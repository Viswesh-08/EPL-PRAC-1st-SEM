// ECE DESK 1 — EXP. 1: Study of Electronic Components, Resistor Colour Coding & CRO Signal Measurement

window.EceExpBuilders = window.EceExpBuilders || {};

window.EceExpBuilders[1] = function buildEceExp1(surfaceMount) {
  const COLOR_MAP = {
    black:  { name: "Black",  digit: 0, mult: 1,       hex: "#111827" },
    brown:  { name: "Brown",  digit: 1, mult: 10,      hex: "#78350f" },
    red:    { name: "Red",    digit: 2, mult: 100,     hex: "#dc2626" },
    orange: { name: "Orange", digit: 3, mult: 1000,    hex: "#ea580c" },
    yellow: { name: "Yellow", digit: 4, mult: 10000,   hex: "#eab308" },
    green:  { name: "Green",  digit: 5, mult: 100000,  hex: "#16a34a" },
    blue:   { name: "Blue",   digit: 6, mult: 1000000, hex: "#2563eb" },
    violet: { name: "Violet", digit: 7, mult: 1e7,     hex: "#7c3aed" },
    grey:   { name: "Grey",   digit: 8, mult: 1e8,     hex: "#64748b" },
    white:  { name: "White",  digit: 9, mult: 1e9,     hex: "#f8fafc" }
  };
  const TOL_MAP = {
    gold:   { name: "Gold (±5%)",    tol: "±5%",  hex: "#d4af37" },
    silver: { name: "Silver (±10%)", tol: "±10%", hex: "#cbd5e1" }
  };

  const ctx = {
    id: 1,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    COLOR_MAP,
    TOL_MAP,
    state: {
      powerOn: true,
      waveform: "sine",   // sine | square | triangle
      freqHz: 1000,       // 200 to 5000 Hz
      vpp: 4.0,           // 1 to 10 Vp-p
      voltsPerDiv: 1.0,   // 0.5, 1, 2, 5
      timePerDivMs: 0.25, // 0.1, 0.25, 0.5, 1.0 ms
      // Derived CRO readings
      vm: 2.0,
      vrms: 1.414,
      periodMs: 1.0,
      divY: 4.0,
      divX: 4.0,
      // Resistor color bands
      b1: "red",
      b2: "green",
      b3: "red",
      b4: "gold",
      resistorOhms: 2500,
      resistorDisplay: "2.5 kΩ ±5%"
    },
    history: []
  };

  surfaceMount.add(ctx.boardGroup);

  const benchMat = new THREE.Mesh(
    new THREE.BoxGeometry(1.76, 0.014, 0.96),
    new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.85 })
  );
  benchMat.position.y = 0.007;
  benchMat.receiveShadow = true;
  ctx.boardGroup.add(benchMat);

  const by = 0.014;

  // 1. Component Study & Resistor Colour Coding Tray (Front Left)
  const tray = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.025, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x2a3240, roughness: 0.6 })
  );
  tray.position.set(-0.56, by + 0.0125, 0.22);
  tray.castShadow = true;
  ctx.boardGroup.add(tray);

  const trayTag = ApparatusCommon.makeLabelTag("RESISTOR COLOUR CODE", "#0f172a", "#fbbf24");
  trayTag.position.set(-0.56, by + 0.09, 0.08);
  trayTag.scale.set(0.26, 0.05, 1);
  ctx.boardGroup.add(trayTag);

  // Large 3D Axial Resistor Model on Stand
  const resBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.14, 18),
    new THREE.MeshStandardMaterial({ color: 0xd6b88d, roughness: 0.5 })
  );
  resBody.rotation.z = Math.PI / 2;
  resBody.position.set(-0.56, by + 0.06, 0.22);
  resBody.castShadow = true;
  ctx.boardGroup.add(resBody);

  // Axial leads
  const leadMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.85, roughness: 0.2 });
  [-0.11, 0.11].forEach(lx => {
    const lead = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.09, 8), leadMat);
    lead.rotation.z = Math.PI / 2;
    lead.position.set(-0.56 + lx, by + 0.06, 0.22);
    ctx.boardGroup.add(lead);
  });

  // 4 Color Band Rings
  const bandMats = [];
  [-0.042, -0.016, 0.010, 0.042].forEach(bx => {
    const mat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 });
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.012, 18), mat);
    ring.rotation.z = Math.PI / 2;
    ring.position.set(-0.56 + bx, by + 0.06, 0.22);
    ctx.boardGroup.add(ring);
    bandMats.push(mat);
  });

  // 2. Function Generator (Back Left)
  const fgGroup = new THREE.Group();
  fgGroup.position.set(-0.48, by, -0.18);
  ctx.boardGroup.add(fgGroup);

  const fgBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.18, 0.28),
    new THREE.MeshStandardMaterial({ color: 0x2b3442, roughness: 0.5, metalness: 0.2 })
  );
  fgBody.position.y = 0.09;
  fgBody.castShadow = true;
  fgGroup.add(fgBody);

  const fgCanvas = document.createElement("canvas");
  fgCanvas.width = 256;
  fgCanvas.height = 96;
  const fgCtx = fgCanvas.getContext("2d");
  const fgTex = new THREE.CanvasTexture(fgCanvas);
  const fgScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.075),
    new THREE.MeshBasicMaterial({ map: fgTex })
  );
  fgScreen.position.set(-0.05, 0.11, 0.142);
  fgGroup.add(fgScreen);

  const fgTag = ApparatusCommon.makeLabelTag("FUNCTION GENERATOR", "#0f172a", "#38bdf8");
  fgTag.position.set(0, 0.22, 0);
  fgTag.scale.set(0.26, 0.05, 1);
  fgGroup.add(fgTag);

  ApparatusCommon.registerTerminal(ctx, "fg_out", "Func. Gen Signal OUT (+)", new THREE.Vector3(-0.34, by + 0.04, -0.02), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "fg_gnd", "Func. Gen GND (-)", new THREE.Vector3(-0.44, by + 0.04, -0.02), ctx.boardGroup, 0x334155);

  // 3. CRO / DSO (Right Side)
  const cro = EceCommon.createCRO("CRO (0–30 MHz)");
  cro.group.position.set(0.38, by, -0.04);
  ctx.boardGroup.add(cro.group);

  ApparatusCommon.registerTerminal(ctx, "cro_ch1", "CRO CH1 Input (+)", new THREE.Vector3(0.24, by + 0.04, 0.16), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "cro_gnd", "CRO Ground (GND)", new THREE.Vector3(0.34, by + 0.04, 0.16), ctx.boardGroup, 0x334155);

  // Create 3D Wires
  ELECTRONICS_MANUAL_DATA[1].wires.forEach(w => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.035);
  });

  function isCircuitComplete() {
    return ELECTRONICS_MANUAL_DATA[1].wires.every(w => ctx.connectedWires.has(w.id));
  }

  function formatOhms(ohms) {
    if (ohms >= 1e6) return (ohms / 1e6).toFixed(2).replace(/\.00$/, "") + " MΩ";
    if (ohms >= 1e3) return (ohms / 1e3).toFixed(2).replace(/\.00$/, "") + " kΩ";
    return ohms + " Ω";
  }

  function evaluate() {
    const s = ctx.state;
    // Update Resistor Color Bands & Value
    const c1 = COLOR_MAP[s.b1], c2 = COLOR_MAP[s.b2], c3 = COLOR_MAP[s.b3], c4 = TOL_MAP[s.b4];
    bandMats[0].color.set(c1.hex);
    bandMats[1].color.set(c2.hex);
    bandMats[2].color.set(c3.hex);
    bandMats[3].color.set(c4.hex);
    s.resistorOhms = (c1.digit * 10 + c2.digit) * c3.mult;
    s.resistorDisplay = `${formatOhms(s.resistorOhms)} ${c4.tol}`;

    // Signal Calculations
    s.vm = +(s.vpp / 2).toFixed(3);
    s.vrms = +(s.vm / Math.sqrt(2)).toFixed(3);
    s.periodMs = +(1000 / s.freqHz).toFixed(3);
    s.divY = +(s.vpp / s.voltsPerDiv).toFixed(2);
    s.divX = +(s.periodMs / s.timePerDivMs).toFixed(2);

    // Update Function Generator LCD
    fgCtx.fillStyle = "#061826";
    fgCtx.fillRect(0, 0, 256, 96);
    fgCtx.fillStyle = s.powerOn ? "#38bdf8" : "#334155";
    fgCtx.font = "bold 24px Consolas, monospace";
    fgCtx.textAlign = "center";
    if (s.powerOn) {
      fgCtx.fillText(`${s.freqHz} Hz`, 128, 36);
      fgCtx.fillStyle = "#facc15";
      fgCtx.font = "bold 18px Consolas, monospace";
      fgCtx.fillText(`${s.waveform.toUpperCase()} • ${s.vpp.toFixed(1)} Vp-p`, 128, 72);
    } else {
      fgCtx.fillText("POWER OFF", 128, 52);
    }
    fgTex.needsUpdate = true;

    // Update CRO CRT Screen
    const wired = isCircuitComplete();
    cro.drawScreen((c2d, w, h) => {
      if (!s.powerOn || !wired) {
        c2d.strokeStyle = "#22c55e";
        c2d.lineWidth = 2;
        c2d.beginPath();
        c2d.moveTo(0, h / 2);
        c2d.lineTo(w, h / 2);
        c2d.stroke();
        c2d.fillStyle = "#86efac";
        c2d.font = "bold 16px Consolas, monospace";
        c2d.fillText(s.powerOn ? "NO SIGNAL (Connect BNC)" : "CRO OFF", 18, 28);
        return;
      }

      const pxPerDivX = w / 10;
      const pxPerDivY = h / 8;
      const totalTimeMs = 10 * s.timePerDivMs;
      const ampPx = (s.vm / s.voltsPerDiv) * pxPerDivY;

      c2d.strokeStyle = "#4ade80";
      c2d.lineWidth = 3;
      c2d.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const tMs = (x / w) * totalTimeMs;
        const phase = (tMs / s.periodMs) * Math.PI * 2;
        let norm = 0;
        if (s.waveform === "sine") {
          norm = Math.sin(phase);
        } else if (s.waveform === "square") {
          norm = Math.sin(phase) >= 0 ? 1 : -1;
        } else {
          const frac = ((tMs / s.periodMs) % 1 + 1) % 1;
          norm = frac < 0.25 ? frac * 4 : frac < 0.75 ? 2 - frac * 4 : frac * 4 - 4;
        }
        const y = h / 2 - norm * ampPx;
        if (x === 0) c2d.moveTo(x, y);
        else c2d.lineTo(x, y);
      }
      c2d.stroke();

      c2d.fillStyle = "#bbf7d0";
      c2d.font = "bold 15px Consolas, monospace";
      c2d.fillText(`CH1: ${s.voltsPerDiv}V/div  TIME: ${s.timePerDivMs}ms/div`, 12, 24);
    });
  }

  function toggleSwitch(switchId) {
    if (switchId === "power") ctx.state.powerOn = !ctx.state.powerOn;
    evaluate();
  }

  function update() {}

  ctx.isCircuitComplete = isCircuitComplete;
  ctx.evaluate = evaluate;
  ctx.toggleSwitch = toggleSwitch;
  ctx.update = update;
  evaluate();

  return ctx;
};
