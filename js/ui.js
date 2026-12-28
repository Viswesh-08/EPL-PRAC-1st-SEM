// Manages the interactive Side Panel, Wiring Trainer, 2D SVG Sync,
// Operate Controls, Tabular Columns, Live Graphs, and Manual/Viva Guide.

window.LabUI = (function () {
  let activeExpId = 0; // 0 = Classroom Overview, 1..5 = Desk 1..5
  let wiringMode = "guided"; // "guided" | "practice"
  let guidedIdx = 0;
  let selectedTerminalId = null;
  let hoveredWireId = null;
  let expContexts = {};

  const els = {};

  function init(contexts, onSelectDesk, onResetCamera) {
    expContexts = contexts;

    els.panel = document.getElementById("lab-panel");
    els.banner = document.getElementById("classroom-banner");
    els.expBadge = document.getElementById("exp-badge");
    els.expTitle = document.getElementById("exp-title");
    els.expAim = document.getElementById("exp-aim");
    els.wireCount = document.getElementById("wire-count");
    els.statusBadge = document.getElementById("circuit-status-badge");
    els.progressBar = document.getElementById("wire-progress-bar");
    els.feedback = document.getElementById("wiring-feedback");
    els.guidedControls = document.getElementById("guided-controls");
    els.guidedStepLabel = document.getElementById("guided-step-label");
    els.guidedInstruction = document.getElementById("guided-instruction");
    els.schematicContainer = document.getElementById("schematic-container");
    els.wireChecklist = document.getElementById("wire-checklist");
    els.operateWarning = document.getElementById("operate-warning");
    els.operateControls = document.getElementById("operate-controls");
    els.tableFormulaBox = document.getElementById("table-formula-box");
    els.obsThead = document.getElementById("obs-thead");
    els.obsTbody = document.getElementById("obs-tbody");
    els.obsTfoot = document.getElementById("obs-tfoot");
    els.graphTitle = document.getElementById("graph-title");
    els.graphSubtitle = document.getElementById("graph-subtitle");
    els.graphCanvas = document.getElementById("exp-graph-canvas");
    els.graphLegend = document.getElementById("graph-legend");
    els.graph2Card = document.getElementById("graph-secondary-card");
    els.graph2Title = document.getElementById("graph2-title");
    els.graph2Canvas = document.getElementById("exp-graph2-canvas");
    els.manualContent = document.getElementById("manual-content");
    els.btnTogglePanel = document.getElementById("btn-toggle-panel");

    // Top desk nav buttons
    document.querySelectorAll(".desk-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.desk);
        onSelectDesk(id);
      });
    });

    document.getElementById("btn-reset-cam").addEventListener("click", onResetCamera);

    els.btnTogglePanel.addEventListener("click", () => {
      const isCol = els.panel.classList.toggle("collapsed");
      els.btnTogglePanel.textContent = isCol ? "◧ Show Panel" : "◧ Hide Panel";
    });

    // Panel tabs
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Wiring mode pills
    document.getElementById("mode-guided").addEventListener("click", () => setWiringMode("guided"));
    document.getElementById("mode-practice").addEventListener("click", () => setWiringMode("practice"));

    document.getElementById("btn-auto-wire").addEventListener("click", autoWireAll);
    document.getElementById("btn-quick-autowire-op").addEventListener("click", autoWireAll);
    document.getElementById("btn-clear-wires").addEventListener("click", clearAllWires);
    document.getElementById("btn-prev-wire").addEventListener("click", prevGuidedWire);
    document.getElementById("btn-next-wire").addEventListener("click", connectAndNextGuided);

    // Table actions
    document.getElementById("btn-record-row").addEventListener("click", recordCurrentReading);
    document.getElementById("btn-populate-sample").addEventListener("click", fillSampleTable);
    document.getElementById("btn-clear-table").addEventListener("click", clearTable);
  }

  function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
    document.querySelectorAll(".tab-pane").forEach(p => p.classList.toggle("active", p.id === `tab-${tabName}`));
    if (tabName === "graph") drawGraphs();
    if (tabName === "operate") renderOperateControls();
    if (tabName === "table") renderTable();
  }

  function setActiveDesk(deskId) {
    activeExpId = deskId;
    selectedTerminalId = null;
    hoveredWireId = null;

    document.querySelectorAll(".desk-btn").forEach(b => {
      b.classList.toggle("active", Number(b.dataset.desk) === deskId);
    });

    if (deskId === 0) {
      els.panel.classList.add("collapsed");
      els.banner.classList.remove("hidden");
      els.btnTogglePanel.textContent = "◧ Show Panel";
      updateAllTerminalHighlights();
      return;
    }

    els.banner.classList.add("hidden");
    els.panel.classList.remove("collapsed");
    els.btnTogglePanel.textContent = "◧ Hide Panel";

    const data = MANUAL_DATA[deskId];
    els.expBadge.textContent = `DESK ${deskId} • EXP ${deskId}`;
    els.expTitle.textContent = data.title.replace(/^EXP\.\s*\d+:\s*/i, "");
    els.expAim.textContent = data.aim;

    // Jump guidedIdx to first unconnected wire
    const ctx = expContexts[deskId];
    const firstUn = data.wires.findIndex(w => !ctx.connectedWires.has(w.id));
    guidedIdx = firstUn >= 0 ? firstUn : 0;

    renderWiringSection();
    renderOperateControls();
    renderTable();
    renderManualTab();
    drawGraphs();
    updateAllTerminalHighlights();
  }

  function setWiringMode(mode) {
    wiringMode = mode;
    selectedTerminalId = null;
    document.getElementById("mode-guided").classList.toggle("active", mode === "guided");
    document.getElementById("mode-practice").classList.toggle("active", mode === "practice");
    els.guidedControls.classList.toggle("hidden", mode !== "guided");

    if (mode === "practice") {
      setFeedback("info", "Click-to-Wire Mode: Click a brass terminal on the 3D desk apparatus, then click its destination terminal to lay the wire.");
    } else {
      setFeedback("info", "Guided Mode: Step through each wire, inspect the highlighted terminals in 3D & schematic, then click 'Connect & Next'.");
    }
    updateAllTerminalHighlights();
  }

  function setFeedback(kind, msg) {
    els.feedback.className = `feedback-box ${kind}`;
    els.feedback.innerHTML = msg;
  }

  function connectWire(expId, wireId) {
    const ctx = expContexts[expId];
    if (!ctx) return;
    ctx.connectedWires.add(wireId);
    if (ctx.wireMeshes[wireId]) {
      ctx.wireMeshes[wireId].mesh.visible = true;
    }
    ctx.evaluate();
  }

  function disconnectWire(expId, wireId) {
    const ctx = expContexts[expId];
    if (!ctx) return;
    ctx.connectedWires.delete(wireId);
    if (ctx.wireMeshes[wireId]) {
      ctx.wireMeshes[wireId].mesh.visible = false;
    }
    ctx.evaluate();
  }

  function autoWireAll() {
    if (!activeExpId) return;
    const data = MANUAL_DATA[activeExpId];
    data.wires.forEach(w => connectWire(activeExpId, w.id));
    selectedTerminalId = null;
    setFeedback("success", "All connections completed as per the REC GE23123 circuit diagram! Switch to the <strong>Operate</strong> tab or click switches directly in 3D.");
    renderWiringSection();
    renderOperateControls();
    updateAllTerminalHighlights();
  }

  function clearAllWires() {
    if (!activeExpId) return;
    const data = MANUAL_DATA[activeExpId];
    data.wires.forEach(w => disconnectWire(activeExpId, w.id));
    guidedIdx = 0;
    selectedTerminalId = null;
    setFeedback("info", "All wires cleared. Follow the guided steps or click terminals in 3D to practice wiring.");
    renderWiringSection();
    renderOperateControls();
    updateAllTerminalHighlights();
  }

  function prevGuidedWire() {
    if (!activeExpId) return;
    const len = MANUAL_DATA[activeExpId].wires.length;
    guidedIdx = (guidedIdx - 1 + len) % len;
    renderWiringSection();
    updateAllTerminalHighlights();
  }

  function connectAndNextGuided() {
    if (!activeExpId) return;
    const wires = MANUAL_DATA[activeExpId].wires;
    const w = wires[guidedIdx];
    connectWire(activeExpId, w.id);
    if (guidedIdx < wires.length - 1) {
      guidedIdx++;
    }
    const ctx = expContexts[activeExpId];
    if (ctx.isCircuitComplete()) {
      setFeedback("success", "All wires connected! Circuit is ready to energize in the <strong>Operate</strong> tab.");
    } else {
      setFeedback("success", `Connected: <strong>${w.label}</strong>`);
    }
    renderWiringSection();
    renderOperateControls();
    updateAllTerminalHighlights();
  }

  // Called when user clicks a 3D terminal on the current desk
  function handleTerminalClick(expId, terminalId) {
    if (expId !== activeExpId) return;
    const ctx = expContexts[expId];
    const data = MANUAL_DATA[expId];
    const term = ctx.terminals[terminalId];
    if (!term) return;

    // Ensure wiring tab is visible or give feedback
    if (!selectedTerminalId) {
      selectedTerminalId = terminalId;
      setFeedback("info", `Selected <strong>${term.label}</strong>. Now click the destination terminal in 3D to connect.`);
      updateAllTerminalHighlights();
      return;
    }

    if (selectedTerminalId === terminalId) {
      selectedTerminalId = null;
      setFeedback("info", "Terminal selection cancelled.");
      updateAllTerminalHighlights();
      return;
    }

    // Check if (selectedTerminalId, terminalId) matches any wire in either direction
    const match = data.wires.find(w =>
      (w.from === selectedTerminalId && w.to === terminalId) ||
      (w.to === selectedTerminalId && w.from === terminalId)
    );

    if (match) {
      if (ctx.connectedWires.has(match.id)) {
        setFeedback("warn", `Wire <strong>${match.label}</strong> is already connected!`);
      } else {
        connectWire(expId, match.id);
        setFeedback("success", `Correct! Connected <strong>${match.label}</strong>.`);
        const nextIdx = data.wires.findIndex(w => !ctx.connectedWires.has(w.id));
        if (nextIdx >= 0) guidedIdx = nextIdx;
        if (ctx.isCircuitComplete()) {
          setFeedback("success", "Circuit 100% wired! Open the <strong>Operate</strong> tab or click switches in 3D.");
        }
      }
      selectedTerminalId = null;
      renderWiringSection();
      renderOperateControls();
      updateAllTerminalHighlights();
      return;
    }

    // Wrong pair — give helpful engineering explanation!
    const aTerm = ctx.terminals[selectedTerminalId];
    if ((selectedTerminalId.includes("_p") && terminalId.includes("_n")) ||
        (selectedTerminalId.includes("_n") && terminalId.includes("_p"))) {
      setFeedback("error", `Short-Circuit Hazard! Do not connect <strong>${aTerm.label}</strong> directly to <strong>${term.label}</strong> without a load in between.`);
    } else {
      const hintWire = data.wires.find(w => !ctx.connectedWires.has(w.id) && (w.from === selectedTerminalId || w.to === selectedTerminalId));
      const hintMsg = hintWire ? ` (Hint: Try connecting it as part of <em>${hintWire.label}</em>)` : "";
      setFeedback("error", `Incorrect connection between <strong>${aTerm.label}</strong> and <strong>${term.label}</strong>.${hintMsg}`);
    }
    selectedTerminalId = null;
    updateAllTerminalHighlights();
  }

  function renderWiringSection() {
    if (!activeExpId) return;
    const data = MANUAL_DATA[activeExpId];
    const ctx = expContexts[activeExpId];
    const total = data.wires.length;
    const done = ctx.connectedWires.size;

    els.wireCount.textContent = `${done} / ${total}`;
    els.progressBar.style.width = `${Math.round((done / total) * 100)}%`;
    els.statusBadge.textContent = done === total ? "Circuit Ready" : "Incomplete";
    els.statusBadge.className = `status-pill ${done === total ? "ready" : "pending"}`;

    const curWire = data.wires[guidedIdx];
    if (curWire) {
      els.guidedStepLabel.textContent = `Wire ${guidedIdx + 1} of ${total}: ${curWire.label}`;
      els.guidedInstruction.textContent = curWire.instruction;
      const btnNext = document.getElementById("btn-next-wire");
      btnNext.textContent = ctx.connectedWires.has(curWire.id) ? "Next Wire ▶" : "Connect & Next ▶";
    }

    // Render SVG Schematic
    els.schematicContainer.innerHTML = data.getSchematicSVG();
    const svgPaths = els.schematicContainer.querySelectorAll("[data-wire]");
    svgPaths.forEach(p => {
      const wid = p.dataset.wire;
      const isConn = ctx.connectedWires.has(wid);
      const isActive = (wiringMode === "guided" && curWire && curWire.id === wid) || hoveredWireId === wid;
      p.style.opacity = isConn ? "1" : isActive ? "0.95" : "0.25";
      p.style.strokeDasharray = isConn ? "none" : "5 3";
      p.style.strokeWidth = isActive ? "4.5" : isConn ? "2.8" : "2";
      p.style.cursor = "pointer";
      p.addEventListener("mouseenter", () => highlightWire(wid));
      p.addEventListener("mouseleave", () => highlightWire(null));
      p.addEventListener("click", () => {
        if (ctx.connectedWires.has(wid)) {
          disconnectWire(activeExpId, wid);
        } else {
          connectWire(activeExpId, wid);
        }
        renderWiringSection();
        renderOperateControls();
        updateAllTerminalHighlights();
      });
    });

    // Render Wire Checklist
    els.wireChecklist.innerHTML = "";
    data.wires.forEach((w, idx) => {
      const isConn = ctx.connectedWires.has(w.id);
      const isActive = wiringMode === "guided" && idx === guidedIdx;
      const li = document.createElement("li");
      li.className = `wire-item ${isConn ? "connected" : ""} ${isActive ? "active" : ""}`;
      li.innerHTML = `
        <div class="wire-item-left">
          <span class="wire-dot" style="background:${w.color}"></span>
          <span>${idx + 1}. ${w.label}</span>
        </div>
        <span class="wire-badge">${isConn ? "✓ Connected" : "Connect"}</span>
      `;
      li.addEventListener("mouseenter", () => highlightWire(w.id));
      li.addEventListener("mouseleave", () => highlightWire(null));
      li.addEventListener("click", () => {
        guidedIdx = idx;
        if (isConn) {
          disconnectWire(activeExpId, w.id);
        } else {
          connectWire(activeExpId, w.id);
        }
        renderWiringSection();
        renderOperateControls();
        updateAllTerminalHighlights();
      });
      els.wireChecklist.appendChild(li);
    });
  }

  function highlightWire(wireId) {
    hoveredWireId = wireId;
    if (!activeExpId) return;
    const ctx = expContexts[activeExpId];
    Object.entries(ctx.wireMeshes).forEach(([id, obj]) => {
      if (id === wireId) {
        obj.mat.emissive.setHex(0xfacc15);
        obj.mat.emissiveIntensity = 0.85;
      } else if (activeExpId !== 3) {
        obj.mat.emissive.setHex(0x000000);
        obj.mat.emissiveIntensity = 0;
      }
    });
    if (activeExpId === 3) ctx.evaluate();
    updateAllTerminalHighlights();
  }

  function updateAllTerminalHighlights() {
    Object.values(expContexts).forEach(ctx => {
      const isCurrent = ctx.id === activeExpId;
      const data = MANUAL_DATA[ctx.id];
      const curWire = isCurrent && wiringMode === "guided" ? data.wires[guidedIdx] : null;
      const hoverWire = isCurrent && hoveredWireId ? data.wires.find(w => w.id === hoveredWireId) : null;

      Object.values(ctx.terminals).forEach(t => {
        let show = false;
        let color = 0xfacc15;
        if (isCurrent) {
          if (selectedTerminalId === t.id) {
            show = true;
            color = 0x38bdf8;
          } else if (hoverWire && (hoverWire.from === t.id || hoverWire.to === t.id)) {
            show = true;
            color = 0xfde047;
          } else if (curWire && (curWire.from === t.id || curWire.to === t.id)) {
            show = true;
            color = 0xfacc15;
          }
        }
        t.ringMat.opacity = show ? 0.92 : 0;
        t.ringMat.color.setHex(color);
      });
    });
  }

  // Operate Controls per Experiment
  function renderOperateControls() {
    if (!activeExpId) return;
    const ctx = expContexts[activeExpId];
    const s = ctx.state;
    const ready = ctx.isCircuitComplete();
    els.operateWarning.classList.toggle("hidden", ready);

    let html = "";
    if (activeExpId === 1) {
      html = `
        <div class="ctrl-group">
          <h3>Supply, Fuse &amp; Switches</h3>
          <div class="switch-row">
            <div class="switch-label"><strong>230V AC Mains Supply</strong><span>1φ 50Hz Input</span></div>
            <button class="toggle-btn ${s.mainsOn ? "on" : ""}" data-act="exp1-mains">${s.mainsOn ? "ON" : "OFF"}</button>
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>Kit-Kat Fuse (16A)</strong><span>Phase Line Protection</span></div>
            <button class="toggle-btn ${s.fuseOk ? "on" : "danger"}" data-act="exp1-fuse">${s.fuseOk ? "INSERTED" : "REMOVED"}</button>
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>Switch S1 → Lamp 1 (40W)</strong><span>Controlled via Junction Box</span></div>
            <button class="toggle-btn ${s.s1 ? "on" : ""}" data-act="exp1-s1">${s.s1 ? "ON" : "OFF"}</button>
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>Switch S2 → Lamp 2 (40W)</strong><span>Controlled via Junction Box</span></div>
            <button class="toggle-btn ${s.s2 ? "on" : ""}" data-act="exp1-s2">${s.s2 ? "ON" : "OFF"}</button>
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>Switch S3 → Indicator &amp; Socket</strong><span>Powers Neon Indicator &amp; 3-Pin Socket</span></div>
            <button class="toggle-btn ${s.s3 ? "on" : ""}" data-act="exp1-s3">${s.s3 ? "ON" : "OFF"}</button>
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>3-Pin Socket Test Load</strong><span>Simulate plugging in an appliance</span></div>
            <select id="exp1-sock-load" class="lab-select" style="width:155px">
              <option value="0" ${s.socketLoadW === 0 ? "selected" : ""}>Unplugged (0W)</option>
              <option value="100" ${s.socketLoadW === 100 ? "selected" : ""}>Table Lamp (100W)</option>
              <option value="500" ${s.socketLoadW === 500 ? "selected" : ""}>Electric Iron (500W)</option>
            </select>
          </div>
        </div>
        <div class="ctrl-group">
          <h3>Live Energy Meter Readout (750 rev/kWh)</h3>
          <div class="meter-grid">
            <div class="meter-readout"><div class="m-label">Total Load</div><div class="m-val" id="e1-watts">${s.powerW} W</div></div>
            <div class="meter-readout"><div class="m-label">Line Current</div><div class="m-val" id="e1-curr">${s.currentA} A</div></div>
            <div class="meter-readout"><div class="m-label">Disc Speed</div><div class="m-val" id="e1-rpm">${s.rpm} RPM</div></div>
            <div class="meter-readout"><div class="m-label">Energy Used</div><div class="m-val" id="e1-kwh">${s.energyKWh.toFixed(5)} kWh</div></div>
          </div>
        </div>`;
    } else if (activeExpId === 2) {
      html = `
        <div class="ctrl-group">
          <h3>Fluorescent Lamp Controls</h3>
          <div class="switch-row">
            <div class="switch-label"><strong>SPST Wall Switch (S)</strong><span>S = 0 (OFF) / S = 1 (ON)</span></div>
            <button class="toggle-btn ${s.switchOn ? "on" : ""}" data-act="exp2-sw">${s.switchOn ? "S = 1 (ON)" : "S = 0 (OFF)"}</button>
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>Glow Starter</strong><span>Test Viva Q4: Remove after lamp glows!</span></div>
            <button class="toggle-btn ${s.starterInserted ? "on" : "danger"}" data-act="exp2-st">${s.starterInserted ? "INSERTED" : "REMOVED"}</button>
          </div>
        </div>
        <div class="ctrl-group">
          <h3>Live Ignition Status</h3>
          <div class="meter-grid">
            <div class="meter-readout" style="grid-column: span 2;"><div class="m-label">Lamp Condition</div><div class="m-val" id="e2-cond" style="font-size:14px">${s.lampCondition}</div></div>
            <div class="meter-readout"><div class="m-label">Tube Voltage</div><div class="m-val" id="e2-v">${s.tubeVoltage} V</div></div>
            <div class="meter-readout"><div class="m-label">Circuit Current</div><div class="m-val" id="e2-i">${s.tubeCurrent} A</div></div>
          </div>
        </div>`;
    } else if (activeExpId === 3) {
      html = `
        <div class="ctrl-group">
          <h3>2-Way Staircase Switches</h3>
          <div class="switch-row">
            <div class="switch-label"><strong>Switch S1 (Bottom of Stairs)</strong><span>Common (2) → Throw 1 or 3</span></div>
            <button class="toggle-btn ${s.s1Up ? "on" : ""}" data-act="exp3-s1">${s.s1Up ? "UP (Pos 1)" : "DOWN (Pos 3)"}</button>
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>Switch S2 (Top of Stairs)</strong><span>Common (2') → Throw 1' or 3'</span></div>
            <button class="toggle-btn ${s.s2Up ? "on" : ""}" data-act="exp3-s2">${s.s2Up ? "UP (Pos 1')" : "DOWN (Pos 3')"}</button>
          </div>
        </div>
        <div class="ctrl-group">
          <h3>Circuit State</h3>
          <div class="meter-grid">
            <div class="meter-readout"><div class="m-label">Stair Lamp (40W)</div><div class="m-val" id="e3-lamp">${s.lampOn ? "GLOWING (ON)" : "OFF"}</div></div>
            <div class="meter-readout"><div class="m-label">Traveler Path</div><div class="m-val" id="e3-path" style="font-size:12px">${s.activePath}</div></div>
          </div>
        </div>`;
    } else if (activeExpId === 4) {
      const warnHtml = s.safetyWarning ? `<div class="feedback-box error">${s.safetyWarning}</div>` : "";
      html = `${warnHtml}
        <div class="ctrl-group">
          <h3>RL Circuit Bench Controls</h3>
          <div class="switch-row">
            <div class="switch-label"><strong>DPST Main Switch</strong><span>Switch ON/OFF only with Variac at 0V</span></div>
            <button class="toggle-btn ${s.dpstOn ? "on" : ""}" data-act="exp4-dpst">${s.dpstOn ? "ON" : "OFF"}</button>
          </div>
          <div class="slider-row">
            <div class="slider-header"><span>1φ Variac Output Voltage</span><strong id="e4-var-lbl">${s.variacV} V</strong></div>
            <input type="range" id="exp4-variac" min="0" max="270" step="10" value="${s.variacV}" />
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>RL Load Step</strong><span>Select Resistive + Inductive Load</span></div>
            <select id="exp4-load" class="lab-select" style="width:170px">
              ${Object.entries(ctx.RL_STEPS).map(([k, v]) => `<option value="${k}" ${Number(k) === s.loadStep ? "selected" : ""}>${v.label}</option>`).join("")}
            </select>
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>Wattmeter Multiplication Factor (MF)</strong><span>Act. Power = OR × MF</span></div>
            <select id="exp4-mf" class="lab-select" style="width:100px">
              <option value="1" ${s.mf === 1 ? "selected" : ""}>MF = 1</option>
              <option value="2" ${s.mf === 2 ? "selected" : ""}>MF = 2</option>
            </select>
          </div>
        </div>
        <div class="ctrl-group">
          <h3>Live Analog Meter Readings</h3>
          <div class="meter-grid">
            <div class="meter-readout"><div class="m-label">Voltmeter (MI)</div><div class="m-val" id="e4-v">${s.voltageV} V</div></div>
            <div class="meter-readout"><div class="m-label">Ammeter (MI)</div><div class="m-val" id="e4-i">${s.currentA} A</div></div>
            <div class="meter-readout"><div class="m-label">Obs. Wattmeter (OR)</div><div class="m-val" id="e4-or">${s.obsWatts} W</div></div>
            <div class="meter-readout"><div class="m-label">Actual Power (OR×MF)</div><div class="m-val" id="e4-act">${s.actWatts} W</div></div>
            <div class="meter-readout"><div class="m-label">Apparent Power (VI)</div><div class="m-val" id="e4-va">${s.apparentVA} VA</div></div>
            <div class="meter-readout"><div class="m-label">Power Factor (cosφ)</div><div class="m-val" id="e4-pf">${s.pf}</div></div>
          </div>
        </div>`;
    } else if (activeExpId === 5) {
      html = `
        <div class="ctrl-group">
          <h3>Megger Hand Generator &amp; Equipment</h3>
          <div class="slider-row">
            <div class="slider-header"><span>Hand Crank Speed (DC Test Voltage)</span><strong id="e5-crank-lbl">${Math.round((s.crankSpeed / 100) * 500)} V DC</strong></div>
            <input type="range" id="exp5-crank" min="0" max="100" step="20" value="${s.crankSpeed}" />
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>Quick Crank Handle</strong><span>Spin at full rated 500V DC</span></div>
            <button class="toggle-btn ${s.crankSpeed > 0 ? "on" : ""}" data-act="exp5-crank">${s.crankSpeed > 0 ? "CRANKING" : "STOPPED"}</button>
          </div>
          <div class="switch-row">
            <div class="switch-label"><strong>Equipment Under Test</strong><span>Select Insulation Condition</span></div>
            <select id="exp5-equip" class="lab-select" style="width:185px">
              ${Object.entries(ctx.EQUIP_PROFILES).map(([k, v]) => `<option value="${k}" ${k === s.equipmentType ? "selected" : ""}>${v.name}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="ctrl-group">
          <h3>Live Instrument Readings</h3>
          <div class="meter-grid">
            <div class="meter-readout"><div class="m-label">MC Voltmeter (0–600V)</div><div class="m-val" id="e5-v">${s.voltageV} V</div></div>
            <div class="meter-readout"><div class="m-label">Megger Scale (MΩ)</div><div class="m-val" id="e5-r" style="font-size:15px">${s.resistanceDisplay}</div></div>
          </div>
        </div>`;
    }

    els.operateControls.innerHTML = html;
    bindOperateEvents();
  }

  function bindOperateEvents() {
    const ctx = expContexts[activeExpId];
    if (!ctx) return;

    els.operateControls.querySelectorAll("[data-act]").forEach(btn => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.act;
        if (act === "exp1-mains") ctx.state.mainsOn = !ctx.state.mainsOn;
        if (act === "exp1-fuse") ctx.toggleSwitch("fuse");
        if (act === "exp1-s1") ctx.toggleSwitch("s1");
        if (act === "exp1-s2") ctx.toggleSwitch("s2");
        if (act === "exp1-s3") ctx.toggleSwitch("s3");
        if (act === "exp2-sw") ctx.toggleSwitch("sw");
        if (act === "exp2-st") ctx.toggleSwitch("starter");
        if (act === "exp3-s1") ctx.toggleSwitch("s1");
        if (act === "exp3-s2") ctx.toggleSwitch("s2");
        if (act === "exp4-dpst") ctx.toggleSwitch("dpst");
        if (act === "exp5-crank") ctx.toggleSwitch("crank");
        ctx.evaluate();
        renderOperateControls();
        drawGraphs();
      });
    });

    const e1Load = document.getElementById("exp1-sock-load");
    if (e1Load) {
      e1Load.addEventListener("change", () => {
        ctx.state.socketLoadW = Number(e1Load.value);
        ctx.evaluate();
        renderOperateControls();
      });
    }

    const e4Var = document.getElementById("exp4-variac");
    if (e4Var) {
      e4Var.addEventListener("input", () => {
        ctx.state.variacV = Number(e4Var.value);
        ctx.state.safetyWarning = "";
        ctx.evaluate();
        document.getElementById("e4-var-lbl").textContent = `${ctx.state.variacV} V`;
        updateLiveMeters();
        drawGraphs();
      });
    }

    const e4Load = document.getElementById("exp4-load");
    if (e4Load) {
      e4Load.addEventListener("change", () => {
        ctx.state.loadStep = Number(e4Load.value);
        ctx.evaluate();
        updateLiveMeters();
        drawGraphs();
      });
    }

    const e4Mf = document.getElementById("exp4-mf");
    if (e4Mf) {
      e4Mf.addEventListener("change", () => {
        ctx.state.mf = Number(e4Mf.value);
        ctx.evaluate();
        updateLiveMeters();
      });
    }

    const e5Crank = document.getElementById("exp5-crank");
    if (e5Crank) {
      e5Crank.addEventListener("input", () => {
        ctx.state.crankSpeed = Number(e5Crank.value);
        ctx.evaluate();
        document.getElementById("e5-crank-lbl").textContent = `${Math.round((ctx.state.crankSpeed / 100) * 500)} V DC`;
        updateLiveMeters();
      });
    }

    const e5Equip = document.getElementById("exp5-equip");
    if (e5Equip) {
      e5Equip.addEventListener("change", () => {
        ctx.state.equipmentType = e5Equip.value;
        ctx.evaluate();
        updateLiveMeters();
      });
    }
  }

  // Lightweight live readout updater called every animation frame for smooth timers/kWh/Exp2 startup
  function updateLiveMeters() {
    if (!activeExpId) return;
    const ctx = expContexts[activeExpId];
    const s = ctx.state;

    if (activeExpId === 1) {
      const w = document.getElementById("e1-watts");
      if (w) {
        w.textContent = `${s.powerW} W`;
        document.getElementById("e1-curr").textContent = `${s.currentA} A`;
        document.getElementById("e1-rpm").textContent = `${s.rpm} RPM`;
        document.getElementById("e1-kwh").textContent = `${s.energyKWh.toFixed(5)} kWh`;
      }
    } else if (activeExpId === 2) {
      const c = document.getElementById("e2-cond");
      if (c) {
        c.textContent = s.lampCondition;
        document.getElementById("e2-v").textContent = `${s.tubeVoltage} V`;
        document.getElementById("e2-i").textContent = `${s.tubeCurrent} A`;
      }
    } else if (activeExpId === 3) {
      const l = document.getElementById("e3-lamp");
      if (l) {
        l.textContent = s.lampOn ? "GLOWING (ON)" : "OFF";
        document.getElementById("e3-path").textContent = s.activePath;
      }
    } else if (activeExpId === 4) {
      const v = document.getElementById("e4-v");
      if (v) {
        v.textContent = `${s.voltageV} V`;
        document.getElementById("e4-i").textContent = `${s.currentA} A`;
        document.getElementById("e4-or").textContent = `${s.obsWatts} W`;
        document.getElementById("e4-act").textContent = `${s.actWatts} W`;
        document.getElementById("e4-va").textContent = `${s.apparentVA} VA`;
        document.getElementById("e4-pf").textContent = `${s.pf}`;
      }
    } else if (activeExpId === 5) {
      const v = document.getElementById("e5-v");
      if (v) {
        v.textContent = `${s.voltageV} V`;
        document.getElementById("e5-r").textContent = s.resistanceDisplay;
      }
    }
  }

  // Tabular Column Management
  function recordCurrentReading() {
    if (!activeExpId) return;
    const ctx = expContexts[activeExpId];
    const s = ctx.state;
    const sno = ctx.history.length + 1;

    if (activeExpId === 1) {
      ctx.history.push([sno, s.s1 ? "ON" : "OFF", s.s2 ? "ON" : "OFF", s.s3 ? "ON" : "OFF", s.powerW, s.currentA, s.rpm]);
    } else if (activeExpId === 2) {
      ctx.history.push([sno, s.switchOn ? "S = 1" : "S = 0", s.starterInserted ? "Inserted" : "Removed", s.lampCondition]);
    } else if (activeExpId === 3) {
      ctx.history.push([sno, s.s1Up ? "UP (1)" : "DOWN (3)", s.s2Up ? "UP (1')" : "DOWN (3')", s.activePath, s.lampOn ? "ON" : "OFF"]);
    } else if (activeExpId === 4) {
      ctx.history.push([sno, s.voltageV, s.currentA, s.obsWatts, s.actWatts, s.pf]);
    } else if (activeExpId === 5) {
      const rVal = isFinite(s.resistanceMOhm) ? s.resistanceMOhm : "∞";
      ctx.history.push([sno, s.voltageV, rVal]);
    }
    renderTable();
    drawGraphs();
  }

  function fillSampleTable() {
    if (!activeExpId) return;
    const ctx = expContexts[activeExpId];
    if (activeExpId === 1) {
      ctx.history = [
        [1, "OFF", "OFF", "OFF", 0, 0, 0],
        [2, "ON", "OFF", "OFF", 40, 0.174, 0.5],
        [3, "ON", "ON", "OFF", 80, 0.348, 1.0],
        [4, "ON", "ON", "ON", 182, 0.791, 2.28]
      ];
    } else if (activeExpId === 2) {
      ctx.history = [
        [1, "S = 0", "Inserted", "OFF"],
        [2, "S = 1", "Inserted", "ON (Steady Glow)"],
        [3, "S = 1", "Removed", "ON (Starter Removed — Still Lit!)"]
      ];
    } else if (activeExpId === 3) {
      ctx.history = [
        [1, "UP (1)", "UP (1')", "2 → 1 → 1' → 2' (Closed)", "ON"],
        [2, "UP (1)", "DOWN (3')", "2 → 1 ≠ 3' → 2' (Open)", "OFF"],
        [3, "DOWN (3)", "UP (1')", "2 → 3 ≠ 1' → 2' (Open)", "OFF"],
        [4, "DOWN (3)", "DOWN (3')", "2 → 3 → 3' → 2' (Closed)", "ON"]
      ];
    } else if (activeExpId === 4) {
      ctx.history = [
        [1, 230, 1.77, 172.5, 345.0, 0.847],
        [2, 230, 2.35, 207.3, 414.6, 0.767],
        [3, 230, 2.91, 233.3, 466.6, 0.697],
        [4, 230, 3.51, 258.7, 517.4, 0.641],
        [5, 230, 3.96, 266.4, 532.8, 0.585]
      ];
    } else if (activeExpId === 5) {
      ctx.history = [
        [1, 100, 151.6],
        [2, 200, 150.7],
        [3, 300, 149.8],
        [4, 400, 148.9],
        [5, 500, 148.0]
      ];
    }
    renderTable();
    drawGraphs();
  }

  function clearTable() {
    if (!activeExpId) return;
    expContexts[activeExpId].history = [];
    renderTable();
    drawGraphs();
  }

  function renderTable() {
    if (!activeExpId) return;
    const data = MANUAL_DATA[activeExpId];
    const ctx = expContexts[activeExpId];

    if (data.formulae) {
      els.tableFormulaBox.classList.remove("hidden");
      els.tableFormulaBox.innerHTML = data.formulae;
    } else {
      els.tableFormulaBox.classList.add("hidden");
    }

    els.obsThead.innerHTML = `<tr>${data.tableColumns.map(c => `<th>${c}</th>`).join("")}</tr>`;
    if (ctx.history.length === 0) {
      els.obsTbody.innerHTML = `<tr><td colspan="${data.tableColumns.length}" style="text-align:center;color:#64748b;padding:14px;">No readings recorded yet. Click "Record Current Reading" or "Fill Sample Set".</td></tr>`;
    } else {
      els.obsTbody.innerHTML = ctx.history.map(row => `<tr>${row.map(v => `<td>${v}</td>`).join("")}</tr>`).join("");
    }

    // Footer Average Resistance for Exp 5
    if (activeExpId === 5 && ctx.history.length > 0) {
      const nums = ctx.history.map(r => Number(r[2])).filter(n => !isNaN(n) && isFinite(n));
      const avg = nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2) + " MΩ" : "∞ MΩ";
      els.obsTfoot.innerHTML = `<tr><td colspan="2" style="text-align:right">Avg. Resistance =</td><td>${avg}</td></tr>`;
    } else {
      els.obsTfoot.innerHTML = "";
    }
  }

  // Live Canvas Graphs
  function drawGraphs() {
    if (!activeExpId) return;
    const ctx = expContexts[activeExpId];
    const canvas = els.graphCanvas;
    const g = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    g.clearRect(0, 0, W, H);
    g.fillStyle = "#0b1017";
    g.fillRect(0, 0, W, H);

    els.graph2Card.classList.add("hidden");
    els.graphLegend.innerHTML = "";

    const pad = { l: 48, r: 18, t: 22, b: 34 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;

    function drawGrid(yLabel, maxVal, steps = 4) {
      g.strokeStyle = "rgba(255,255,255,0.08)";
      g.lineWidth = 1;
      g.fillStyle = "#94a3b8";
      g.font = "11px Segoe UI, sans-serif";
      g.textAlign = "right";
      for (let i = 0; i <= steps; i++) {
        const y = pad.t + ph - (i / steps) * ph;
        g.beginPath();
        g.moveTo(pad.l, y);
        g.lineTo(W - pad.r, y);
        g.stroke();
        const val = ((i / steps) * maxVal).toFixed(maxVal < 5 ? 2 : 0);
        g.fillText(val, pad.l - 6, y + 4);
      }
      g.strokeStyle = "#475569";
      g.beginPath();
      g.moveTo(pad.l, pad.t);
      g.lineTo(pad.l, pad.t + ph);
      g.lineTo(W - pad.r, pad.t + ph);
      g.stroke();
      g.textAlign = "left";
      g.fillStyle = "#f0b44c";
      g.fillText(yLabel, pad.l + 4, pad.t - 7);
    }

    if (activeExpId === 1) {
      els.graphTitle.textContent = "Load Power (W) & Current Across Observations";
      els.graphSubtitle.textContent = "House Wiring";
      const rows = ctx.history.length ? ctx.history : [[1, "-", "-", "-", ctx.state.powerW, ctx.state.currentA, ctx.state.rpm]];
      const maxP = Math.max(200, ...rows.map(r => Number(r[4]) || 0));
      drawGrid("Power (Watts)", maxP, 4);

      const barW = Math.min(44, (pw / rows.length) * 0.55);
      rows.forEach((r, i) => {
        const x = pad.l + ((i + 0.5) / rows.length) * pw - barW / 2;
        const p = Number(r[4]) || 0;
        const bh = (p / maxP) * ph;
        g.fillStyle = "#f0b44c";
        g.fillRect(x, pad.t + ph - bh, barW, bh);
        g.fillStyle = "#e2e8f0";
        g.font = "10.5px Segoe UI, sans-serif";
        g.textAlign = "center";
        g.fillText(`${p}W`, x + barW / 2, pad.t + ph - bh - 5);
        g.fillStyle = "#94a3b8";
        g.fillText(`Obs ${r[0]}`, x + barW / 2, H - 12);
      });
      els.graphLegend.innerHTML = `<div class="legend-item"><span class="legend-swatch" style="background:#f0b44c"></span> Total Load Power (W)</div>`;
    } else if (activeExpId === 2) {
      els.graphTitle.textContent = "Fluorescent Ignition Voltage (Choke 1000V Kick)";
      els.graphSubtitle.textContent = "Real-Time";
      drawGrid("Tube Voltage (V)", 1000, 5);
      const wf = ctx.waveform.length > 1 ? ctx.waveform : [{ v: 0 }, { v: 230 }, { v: 20 }, { v: 980 }, { v: 110 }, { v: 110 }];
      g.strokeStyle = "#38bdf8";
      g.lineWidth = 2.5;
      g.beginPath();
      wf.forEach((pt, idx) => {
        const x = pad.l + (idx / Math.max(1, wf.length - 1)) * pw;
        const y = pad.t + ph - (Math.min(1000, pt.v) / 1000) * ph;
        if (idx === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      });
      g.stroke();
      g.fillStyle = "#94a3b8";
      g.font = "11px Segoe UI, sans-serif";
      g.textAlign = "center";
      g.fillText("Time (Starter Glow → Preheat → ~1000V Choke Kick → 110V Steady Glow)", W / 2, H - 10);
      els.graphLegend.innerHTML = `<div class="legend-item"><span class="legend-swatch" style="background:#38bdf8"></span> Tube Voltage (V)</div>`;
    } else if (activeExpId === 3) {
      els.graphTitle.textContent = "Staircase 2-Way Logic State Chart (S1, S2 → Lamp)";
      els.graphSubtitle.textContent = "Truth Waveform";
      const rows = ctx.history.length ? ctx.history : [
        [1, "UP (1)", "UP (1')", "", "ON"],
        [2, "UP (1)", "DOWN (3')", "", "OFF"],
        [3, "DOWN (3)", "UP (1')", "", "OFF"],
        [4, "DOWN (3)", "DOWN (3')", "", "ON"]
      ];
      const lanes = [
        { label: "S1 (1/3)", color: "#38bdf8", fn: r => String(r[1]).includes("UP") ? 1 : 0 },
        { label: "S2 (1'/3')", color: "#f59e0b", fn: r => String(r[2]).includes("UP") ? 1 : 0 },
        { label: "Lamp", color: "#34d399", fn: r => r[4] === "ON" ? 1 : 0 }
      ];
      const laneH = ph / 3;
      lanes.forEach((ln, li) => {
        const yBase = pad.t + li * laneH + laneH * 0.78;
        const yHigh = pad.t + li * laneH + laneH * 0.22;
        g.fillStyle = ln.color;
        g.font = "bold 11px Segoe UI, sans-serif";
        g.textAlign = "left";
        g.fillText(ln.label, 6, (yBase + yHigh) / 2 + 4);

        g.strokeStyle = ln.color;
        g.lineWidth = 2.5;
        g.beginPath();
        rows.forEach((r, ri) => {
          const x0 = pad.l + (ri / rows.length) * pw;
          const x1 = pad.l + ((ri + 1) / rows.length) * pw;
          const y = ln.fn(r) ? yHigh : yBase;
          if (ri === 0) g.moveTo(x0, y);
          else g.lineTo(x0, y);
          g.lineTo(x1, y);
        });
        g.stroke();
      });
      els.graphLegend.innerHTML = lanes.map(l => `<div class="legend-item"><span class="legend-swatch" style="background:${l.color}"></span> ${l.label}</div>`).join("");
    } else if (activeExpId === 4) {
      els.graphTitle.textContent = "Actual Power (W) & Power Factor (cosφ) vs Load";
      els.graphSubtitle.textContent = "RL Load Curve";
      const rows = ctx.history.length ? ctx.history : [[1, ctx.state.voltageV, ctx.state.currentA, ctx.state.obsWatts, ctx.state.actWatts, ctx.state.pf]];
      const maxW = Math.max(600, ...rows.map(r => Number(r[4]) || 0));
      drawGrid("Power (W) / cosφ (×600)", maxW, 4);

      // Power curve
      g.strokeStyle = "#f0b44c";
      g.lineWidth = 2.5;
      g.beginPath();
      rows.forEach((r, i) => {
        const x = pad.l + ((i + 0.5) / rows.length) * pw;
        const y = pad.t + ph - ((Number(r[4]) || 0) / maxW) * ph;
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      });
      g.stroke();

      // PF curve scaled across full chart height (0 to 1.0)
      g.strokeStyle = "#34d399";
      g.lineWidth = 2.5;
      g.beginPath();
      rows.forEach((r, i) => {
        const x = pad.l + ((i + 0.5) / rows.length) * pw;
        const y = pad.t + ph - Math.min(1, Math.max(0, Number(r[5]) || 0)) * ph;
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      });
      g.stroke();

      rows.forEach((r, i) => {
        const x = pad.l + ((i + 0.5) / rows.length) * pw;
        g.fillStyle = "#94a3b8";
        g.font = "10.5px Segoe UI, sans-serif";
        g.textAlign = "center";
        g.fillText(`#${r[0]} (${r[1]}V)`, x, H - 11);
      });

      els.graphLegend.innerHTML = `
        <div class="legend-item"><span class="legend-swatch" style="background:#f0b44c"></span> Actual Power (W)</div>
        <div class="legend-item"><span class="legend-swatch" style="background:#34d399"></span> Power Factor (cosφ)</div>`;

      // Secondary Waveform Graph: Voltage & Lagging Current!
      els.graph2Card.classList.remove("hidden");
      els.graph2Title.textContent = `AC Waveforms: Current lags Voltage by φ = ${ctx.state.phiDeg}°`;
      const g2 = els.graph2Canvas.getContext("2d");
      const W2 = els.graph2Canvas.width, H2 = els.graph2Canvas.height;
      g2.fillStyle = "#0b1017";
      g2.fillRect(0, 0, W2, H2);
      g2.strokeStyle = "rgba(255,255,255,0.12)";
      g2.beginPath();
      g2.moveTo(20, H2 / 2);
      g2.lineTo(W2 - 20, H2 / 2);
      g2.stroke();

      const phiRad = (ctx.state.phiDeg * Math.PI) / 180;
      const ampV = (ctx.state.voltageV / 270) * (H2 * 0.36);
      const ampI = Math.min(H2 * 0.32, (ctx.state.currentA / 5) * (H2 * 0.30));

      g2.strokeStyle = "#f0b44c";
      g2.lineWidth = 2.2;
      g2.beginPath();
      for (let x = 20; x <= W2 - 20; x += 3) {
        const th = ((x - 20) / (W2 - 40)) * Math.PI * 4;
        const y = H2 / 2 - Math.sin(th) * ampV;
        if (x === 20) g2.moveTo(x, y); else g2.lineTo(x, y);
      }
      g2.stroke();

      g2.strokeStyle = "#38bdf8";
      g2.lineWidth = 2.2;
      g2.beginPath();
      for (let x = 20; x <= W2 - 20; x += 3) {
        const th = ((x - 20) / (W2 - 40)) * Math.PI * 4 - phiRad;
        const y = H2 / 2 - Math.sin(th) * ampI;
        if (x === 20) g2.moveTo(x, y); else g2.lineTo(x, y);
      }
      g2.stroke();
    } else if (activeExpId === 5) {
      els.graphTitle.textContent = "DC Test Voltage (V) vs Insulation Resistance (MΩ)";
      els.graphSubtitle.textContent = "Megger Profile";
      const rows = ctx.history.filter(r => isFinite(Number(r[2])));
      const maxR = Math.max(200, ...rows.map(r => Number(r[2]) || 0));
      drawGrid("Resistance (MΩ)", maxR, 4);

      if (rows.length > 0) {
        g.strokeStyle = "#34d399";
        g.lineWidth = 2.5;
        g.beginPath();
        rows.forEach((r, i) => {
          const v = Number(r[1]) || 0;
          const res = Number(r[2]) || 0;
          const x = pad.l + (v / 550) * pw;
          const y = pad.t + ph - (res / maxR) * ph;
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        });
        g.stroke();
        rows.forEach(r => {
          const x = pad.l + ((Number(r[1]) || 0) / 550) * pw;
          const y = pad.t + ph - ((Number(r[2]) || 0) / maxR) * ph;
          g.fillStyle = "#facc15";
          g.beginPath();
          g.arc(x, y, 4, 0, Math.PI * 2);
          g.fill();
        });
      }
      g.fillStyle = "#94a3b8";
      g.font = "11px Segoe UI, sans-serif";
      g.textAlign = "center";
      g.fillText("Generator Voltage (0 – 500V DC)", W / 2, H - 10);
      els.graphLegend.innerHTML = `<div class="legend-item"><span class="legend-swatch" style="background:#34d399"></span> Insulation Resistance (MΩ)</div>`;
    }
  }

  function renderManualTab() {
    if (!activeExpId) return;
    const d = MANUAL_DATA[activeExpId];
    els.manualContent.innerHTML = `
      <div class="manual-section">
        <h3>Aim</h3>
        <p>${d.aim}</p>
        <p style="margin-top:6px;color:#9aa7b8;"><strong>Tools Required:</strong> ${d.tools}</p>
      </div>
      <div class="manual-section">
        <h3>Apparatus Required</h3>
        <table class="apparatus-table">
          <thead><tr><th>S.No</th><th>Component</th><th>Range / Type</th><th>Qty</th></tr></thead>
          <tbody>
            ${d.apparatus.map(a => `<tr><td>${a.sno}</td><td>${a.name}</td><td>${a.range}</td><td>${a.qty}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="manual-section">
        <h3>Step-by-Step Procedure</h3>
        <ol>${d.procedure.map(p => `<li>${p}</li>`).join("")}</ol>
      </div>
      <div class="manual-section">
        <h3>Working Principle &amp; Theory</h3>
        <ul>${d.theory.map(t => `<li>${t}</li>`).join("")}</ul>
      </div>
      <div class="manual-section">
        <h3>Safety Precautions</h3>
        <ul>${d.safety.map(s => `<li>${s}</li>`).join("")}</ul>
      </div>
      <div class="manual-section">
        <h3>Viva Questions &amp; Answers</h3>
        ${d.viva.map((v, i) => `
          <div class="viva-item">
            <div class="viva-q">Q${i + 1}. ${v.q}</div>
            <div class="viva-a">${v.a}</div>
          </div>`).join("")}
      </div>
    `;
  }

  return {
    init,
    setActiveDesk,
    handleTerminalClick,
    updateLiveMeters,
    drawGraphs,
    renderOperateControls
  };
})();
