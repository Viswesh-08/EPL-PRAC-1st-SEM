// ECE DESK 6 — EXP. 6: Measurement of Ripple Factor of Half-Wave & Full-Wave Rectifiers

window.EceExpBuilders = window.EceExpBuilders || {};

window.EceExpBuilders[6] = function buildEceExp6(surfaceMount) {
  const ctx = {
    id: 6,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    state: {
      powerOn: true,
      mode: "HWR",       // HWR | FWR
      filterCap: false,  // optional 100µF smoothing capacitor
      vm: 8.48,          // 6V rms * sqrt(2) = 8.485 V peak
      vrms: 4.24,
      vdc: 2.70,
      rippleFactor: 1.21,
      periodMs: 20.0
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

  // 1. 230V / (6-0-6)V Step-Down Transformer (Left)
  const txGroup = new THREE.Group();
  txGroup.position.set(-0.60, by, -0.06);
  ctx.boardGroup.add(txGroup);

  const txCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.18, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.5, roughness: 0.4 })
  );
  txCore.position.y = 0.09;
  txCore.castShadow = true;
  txGroup.add(txCore);

  const txCoil = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.14, 0.25),
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.45 })
  );
  txCoil.position.y = 0.09;
  txGroup.add(txCoil);

  const txTag = ApparatusCommon.makeLabelTag("230V / 6-0-6V XFMR", "#0f172a", "#f59e0b");
  txTag.position.set(0, 0.22, 0);
  txTag.scale.set(0.24, 0.05, 1);
  txGroup.add(txTag);

  ApparatusCommon.registerTerminal(ctx, "tx_a", "Transformer 6V (Top)", new THREE.Vector3(-0.46, by + 0.04, -0.14), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "tx_ct", "Transformer Center-Tap (0V)", new THREE.Vector3(-0.46, by + 0.04, -0.06), ctx.boardGroup, 0x334155);
  ApparatusCommon.registerTerminal(ctx, "tx_b", "Transformer 6V (Bottom)", new THREE.Vector3(-0.46, by + 0.04, 0.02), ctx.boardGroup, 0xf59e0b);

  // 2. Breadboard with D1, D2 (1N4007), and RL (1kΩ) (Center)
  const bb = EceCommon.createBreadboard(0.50, 0.34);
  bb.position.set(-0.10, by, -0.04);
  ctx.boardGroup.add(bb);

  [-0.12, 0.04].forEach((dz, idx) => {
    const dBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011, 0.011, 0.05, 12),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 })
    );
    dBody.rotation.z = Math.PI / 2;
    dBody.position.set(-0.20, by + 0.032, dz);
    ctx.boardGroup.add(dBody);
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0115, 0.0115, 0.008, 12),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })
    );
    band.rotation.z = Math.PI / 2;
    band.position.set(-0.18, by + 0.032, dz);
    ctx.boardGroup.add(band);
  });

  // Load Resistor RL (1kΩ)
  const rlBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.06, 12),
    new THREE.MeshStandardMaterial({ color: 0xd6b88d, roughness: 0.5 })
  );
  rlBody.rotation.x = Math.PI / 2;
  rlBody.position.set(0.04, by + 0.032, -0.04);
  ctx.boardGroup.add(rlBody);

  ApparatusCommon.registerTerminal(ctx, "d1_a", "Diode D1 Anode", new THREE.Vector3(-0.28, by + 0.022, -0.14), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "d2_a", "Diode D2 Anode", new THREE.Vector3(-0.28, by + 0.022, 0.02), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "d_cath", "Common Diode Cathodes", new THREE.Vector3(-0.12, by + 0.022, -0.06), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "rl_top", "Load RL (+) Top", new THREE.Vector3(0.04, by + 0.022, -0.10), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "rl_gnd", "Load RL (-) Ground", new THREE.Vector3(0.04, by + 0.022, 0.04), ctx.boardGroup, 0x334155);

  // Mode Switch (HWR / FWR)
  const modeSw = ApparatusCommon.createSwitchModule(ctx, "mode", "HWR / FWR", true);
  modeSw.group.position.set(-0.10, by, 0.24);
  ctx.boardGroup.add(modeSw.group);

  // 3. CRO (Right)
  const cro = EceCommon.createCRO("CRO (RECTIFIER OUTPUT)");
  cro.group.position.set(0.46, by, -0.02);
  ctx.boardGroup.add(cro.group);

  ApparatusCommon.registerTerminal(ctx, "cro_ch1", "CRO CH1 (+)", new THREE.Vector3(0.32, by + 0.04, 0.16), ctx.boardGroup, 0x22c55e);

  ELECTRONICS_MANUAL_DATA[6].wires.forEach(w => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.032);
  });

  function isCircuitComplete() {
    return ELECTRONICS_MANUAL_DATA[6].wires.every(w => ctx.connectedWires.has(w.id));
  }

  function evaluate() {
    const s = ctx.state;
    modeSw.setState(s.mode === "FWR");
    s.vm = 8.48; // 6V RMS secondary peak

    if (s.mode === "HWR") {
      s.periodMs = 20.0;
      if (s.filterCap) {
        s.vdc = 7.65;
        s.vrms = 7.72;
        s.rippleFactor = 0.135;
      } else {
        s.vrms = +(s.vm / 2).toFixed(2);
        s.vdc = +(s.vm / Math.PI).toFixed(2);
        s.rippleFactor = 1.21;
      }
    } else {
      s.periodMs = 10.0;
      if (s.filterCap) {
        s.vdc = 8.05;
        s.vrms = 8.07;
        s.rippleFactor = 0.068;
      } else {
        s.vrms = +(s.vm / Math.sqrt(2)).toFixed(2);
        s.vdc = +((2 * s.vm) / Math.PI).toFixed(2);
        s.rippleFactor = 0.482;
      }
    }

    const wired = isCircuitComplete();
    cro.drawScreen((c2d, w, h) => {
      if (!s.powerOn || !wired) {
        c2d.strokeStyle = "#22c55e";
        c2d.lineWidth = 2;
        c2d.beginPath(); c2d.moveTo(0, h / 2); c2d.lineTo(w, h / 2); c2d.stroke();
        c2d.fillStyle = "#86efac";
        c2d.font = "bold 15px Consolas, monospace";
        c2d.fillText("CONNECT RECTIFIER WIRES", 18, 28);
        return;
      }

      // Faint Input AC Sine (amber reference)
      c2d.strokeStyle = "rgba(251, 191, 36, 0.45)";
      c2d.lineWidth = 1.5;
      c2d.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const theta = (x / w) * Math.PI * 4;
        const y = h / 2 - Math.sin(theta) * 110;
        if (x === 0) c2d.moveTo(x, y);
        else c2d.lineTo(x, y);
      }
      c2d.stroke();

      // Rectified Output (bright green)
      c2d.strokeStyle = "#4ade80";
      c2d.lineWidth = 3;
      c2d.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const theta = (x / w) * Math.PI * 4;
        const sinV = Math.sin(theta);
        let outNorm = s.mode === "HWR" ? Math.max(0, sinV) : Math.abs(sinV);
        if (s.filterCap) {
          outNorm = Math.max(s.mode === "HWR" ? 0.78 : 0.89, outNorm);
        }
        const y = h / 2 - outNorm * 110;
        if (x === 0) c2d.moveTo(x, y);
        else c2d.lineTo(x, y);
      }
      c2d.stroke();

      c2d.fillStyle = "#bbf7d0";
      c2d.font = "bold 14px Consolas, monospace";
      c2d.fillText(`${s.mode}  Vm=${s.vm}V  Vdc=${s.vdc}V  γ=${s.rippleFactor}`, 12, 22);
    });
  }

  function toggleSwitch(switchId) {
    if (switchId === "mode") {
      ctx.state.mode = ctx.state.mode === "HWR" ? "FWR" : "HWR";
    }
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
