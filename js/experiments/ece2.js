// ECE DESK 2 — EXP. 2: Measurement of Electrical Quantities using Multimeter & Component Testing

window.EceExpBuilders = window.EceExpBuilders || {};

window.EceExpBuilders[2] = function buildEceExp2(surfaceMount) {
  const ctx = {
    id: 2,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    state: {
      supplyV: 12.0,
      dmmMode: "VDC",      // VDC | mADC | OHM | DIODE | CAP
      testTarget: "total", // total | ptA | ptB | ptC | series_mA | res_10k | diode_fwd | diode_rev | cap_100u
      measuredDisplay: "12.00 V",
      expectedDisplay: "12.00 V",
      condition: "Healthy"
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

  // 1. 12V DC Power Supply (Left)
  const ps = EceCommon.createPowerSupply("12V DC SUPPLY", "+12.0 V");
  ps.group.position.set(-0.62, by, -0.16);
  ctx.boardGroup.add(ps.group);

  ApparatusCommon.registerTerminal(ctx, "ps_pos", "+12V DC (+)", new THREE.Vector3(-0.66, by + 0.02, 0.02), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "ps_gnd", "0V GND (-)", new THREE.Vector3(-0.56, by + 0.02, 0.02), ctx.boardGroup, 0x334155);

  // 2. Breadboard with 4 x 10kΩ Voltage Divider + Test Diode & Capacitor (Center)
  const bb = EceCommon.createBreadboard(0.56, 0.34);
  bb.position.set(-0.08, by, -0.02);
  ctx.boardGroup.add(bb);

  const bbTag = ApparatusCommon.makeLabelTag("4×10kΩ DIVIDER & TEST", "#0f172a", "#38bdf8");
  bbTag.position.set(-0.08, by + 0.08, -0.22);
  bbTag.scale.set(0.28, 0.05, 1);
  ctx.boardGroup.add(bbTag);

  // 4 series 10kΩ resistors on breadboard
  for (let i = 0; i < 4; i++) {
    const r = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.06, 12),
      new THREE.MeshStandardMaterial({ color: 0xd6b88d, roughness: 0.5 })
    );
    r.rotation.z = Math.PI / 2;
    r.position.set(-0.26 + i * 0.085, by + 0.032, -0.06);
    ctx.boardGroup.add(r);
  }

  // Test Diode (1N4007)
  const diode = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.05, 12),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 })
  );
  diode.rotation.z = Math.PI / 2;
  diode.position.set(-0.20, by + 0.032, 0.06);
  ctx.boardGroup.add(diode);

  // Test Capacitor (100µF)
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.016, 0.045, 16),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.35 })
  );
  cap.position.set(0.04, by + 0.045, 0.06);
  ctx.boardGroup.add(cap);

  ApparatusCommon.registerTerminal(ctx, "bb_top", "Divider Top (+12V)", new THREE.Vector3(-0.33, by + 0.022, -0.06), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "bb_gnd", "Divider Bottom (0V)", new THREE.Vector3(0.08, by + 0.022, -0.06), ctx.boardGroup, 0x334155);

  // 3. Digital Multimeter (Right) with Live LCD CanvasTexture
  const dmmGroup = new THREE.Group();
  dmmGroup.position.set(0.48, by, -0.02);
  ctx.boardGroup.add(dmmGroup);

  const dmmBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.06, 0.38),
    new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45 })
  );
  dmmBody.position.y = 0.03;
  dmmBody.castShadow = true;
  dmmGroup.add(dmmBody);

  const dmmCanvas = document.createElement("canvas");
  dmmCanvas.width = 256;
  dmmCanvas.height = 128;
  const dmmCtx = dmmCanvas.getContext("2d");
  const dmmTex = new THREE.CanvasTexture(dmmCanvas);

  const dmmLcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 0.09),
    new THREE.MeshBasicMaterial({ map: dmmTex })
  );
  dmmLcd.rotation.x = -Math.PI / 2;
  dmmLcd.position.set(0, 0.062, -0.11);
  dmmGroup.add(dmmLcd);

  // Rotary Selector Dial
  const dialPivot = new THREE.Group();
  dialPivot.position.set(0, 0.065, 0.01);
  dmmGroup.add(dialPivot);
  const dial = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.06, 0.02, 20),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
  );
  dialPivot.add(dial);
  const dialPtr = new THREE.Mesh(
    new THREE.BoxGeometry(0.01, 0.024, 0.05),
    new THREE.MeshBasicMaterial({ color: 0xf8fafc })
  );
  dialPtr.position.set(0, 0.005, -0.02);
  dialPivot.add(dialPtr);

  const dmmTag = ApparatusCommon.makeLabelTag("DIGITAL MULTIMETER", "#0f172a", "#facc15");
  dmmTag.position.set(0, 0.12, -0.22);
  dmmTag.scale.set(0.25, 0.05, 1);
  dmmGroup.add(dmmTag);

  ApparatusCommon.registerTerminal(ctx, "dmm_v", "DMM mAVΩ Port (Red)", new THREE.Vector3(0.42, by + 0.06, 0.14), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "dmm_com", "DMM COM Port (Black)", new THREE.Vector3(0.54, by + 0.06, 0.14), ctx.boardGroup, 0x334155);
  ApparatusCommon.registerTerminal(ctx, "probe_red", "Red Test Probe Tip", new THREE.Vector3(0.14, by + 0.022, 0.12), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "probe_blk", "Black Test Probe Tip", new THREE.Vector3(0.14, by + 0.022, 0.04), ctx.boardGroup, 0x334155);

  ELECTRONICS_MANUAL_DATA[2].wires.forEach(w => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.032);
  });

  function isCircuitComplete() {
    return ELECTRONICS_MANUAL_DATA[2].wires.every(w => ctx.connectedWires.has(w.id));
  }

  function evaluate() {
    const s = ctx.state;
    const wired = isCircuitComplete();
    ps.setDisplay(`+${s.supplyV.toFixed(1)} V`, true);

    const dialAngles = { VDC: -0.9, mADC: -0.4, OHM: 0.2, DIODE: 0.7, CAP: 1.2 };
    dialPivot.rotation.y = dialAngles[s.dmmMode] || 0;

    if (!wired) {
      s.measuredDisplay = "---";
      s.expectedDisplay = "Wire probes";
      s.condition = "Incomplete Wiring";
    } else {
      if (s.dmmMode === "VDC") {
        const map = {
          total: { exp: `${s.supplyV.toFixed(2)} V`, meas: `${s.supplyV.toFixed(2)} V`, cond: "Supply OK" },
          ptA:   { exp: `${(s.supplyV * 0.75).toFixed(2)} V`, meas: `${(s.supplyV * 0.748).toFixed(2)} V`, cond: "3/4 Vcc" },
          ptB:   { exp: `${(s.supplyV * 0.50).toFixed(2)} V`, meas: `${(s.supplyV * 0.501).toFixed(2)} V`, cond: "1/2 Vcc" },
          ptC:   { exp: `${(s.supplyV * 0.25).toFixed(2)} V`, meas: `${(s.supplyV * 0.249).toFixed(2)} V`, cond: "1/4 Vcc" }
        };
        const r = map[s.testTarget] || map.total;
        s.expectedDisplay = r.exp; s.measuredDisplay = r.meas; s.condition = r.cond;
      } else if (s.dmmMode === "mADC") {
        const iMa = s.supplyV / 40.0; // 40kΩ total -> mA
        s.expectedDisplay = `${iMa.toFixed(2)} mA`;
        s.measuredDisplay = `${(iMa * 0.997).toFixed(2)} mA`;
        s.condition = "Series Current OK";
      } else if (s.dmmMode === "OHM") {
        s.expectedDisplay = "10.00 kΩ";
        s.measuredDisplay = "9.96 kΩ";
        s.condition = "Within ±5% Tol.";
      } else if (s.dmmMode === "DIODE") {
        if (s.testTarget === "diode_rev") {
          s.expectedDisplay = "OL (Open)";
          s.measuredDisplay = "OL";
          s.condition = "Reverse Blocked OK";
        } else {
          s.expectedDisplay = "0.68 V";
          s.measuredDisplay = "0.674 V";
          s.condition = "Forward Bias OK";
        }
      } else if (s.dmmMode === "CAP") {
        s.expectedDisplay = "100.0 µF";
        s.measuredDisplay = "98.4 µF";
        s.condition = "Capacitor Good";
      }
    }

    dmmCtx.fillStyle = "#9ca3af";
    dmmCtx.fillRect(0, 0, 256, 128);
    dmmCtx.strokeStyle = "#1f2937";
    dmmCtx.lineWidth = 6;
    dmmCtx.strokeRect(3, 3, 250, 122);
    dmmCtx.fillStyle = "#0f172a";
    dmmCtx.font = "bold 18px Segoe UI, sans-serif";
    dmmCtx.textAlign = "left";
    dmmCtx.fillText(`MODE: ${s.dmmMode}`, 16, 28);
    dmmCtx.font = "bold 40px Consolas, monospace";
    dmmCtx.textAlign = "center";
    dmmCtx.fillText(s.measuredDisplay, 128, 84);
    dmmTex.needsUpdate = true;
  }

  function toggleSwitch() {}
  function update() {}

  ctx.isCircuitComplete = isCircuitComplete;
  ctx.evaluate = evaluate;
  ctx.toggleSwitch = toggleSwitch;
  ctx.update = update;
  evaluate();

  return ctx;
};
