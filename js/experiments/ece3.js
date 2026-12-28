// ECE DESK 3 — EXP. 3: Study of Logic Gates (AND 7408, OR 7432, NOT 7404, EX-OR 7486)

window.EceExpBuilders = window.EceExpBuilders || {};

window.EceExpBuilders[3] = function buildEceExp3(surfaceMount) {
  const GATES = {
    AND:  { ic: "IC 7408", name: "AND Gate (Y = A·B)",    twoInput: true,  fn: (a, b) => (a & b) },
    OR:   { ic: "IC 7432", name: "OR Gate (Y = A+B)",     twoInput: true,  fn: (a, b) => (a | b) },
    NOT:  { ic: "IC 7404", name: "NOT Gate (Y = A̅)",      twoInput: false, fn: (a) => (a ? 0 : 1) },
    EXOR: { ic: "IC 7486", name: "EX-OR Gate (Y = A⊕B)",  twoInput: true,  fn: (a, b) => (a ^ b) }
  };

  const ctx = {
    id: 3,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    GATES,
    state: {
      kitOn: true,
      gateType: "AND",
      inA: 0,
      inB: 0,
      outY: 0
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

  // Digital IC Trainer Kit Chassis
  const kitBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.08, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x263140, roughness: 0.5, metalness: 0.15 })
  );
  kitBody.position.set(0, by + 0.04, 0);
  kitBody.castShadow = true;
  kitBody.receiveShadow = true;
  ctx.boardGroup.add(kitBody);

  const topY = by + 0.08;

  const kitTag = ApparatusCommon.makeLabelTag("DIGITAL IC TRAINER KIT (+5V)", "#0f172a", "#38bdf8");
  kitTag.position.set(0, topY + 0.09, -0.32);
  kitTag.scale.set(0.34, 0.055, 1);
  ctx.boardGroup.add(kitTag);

  // Power Switch on Trainer Kit
  const pwrSw = ApparatusCommon.createSwitchModule(ctx, "power", "KIT POWER");
  pwrSw.group.position.set(-0.52, topY, -0.22);
  ctx.boardGroup.add(pwrSw.group);

  // +5V & GND Supply Terminals
  ApparatusCommon.registerTerminal(ctx, "tk_vcc", "Trainer +5V VCC", new THREE.Vector3(-0.54, topY, -0.02), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "tk_gnd", "Trainer GND (0V)", new THREE.Vector3(-0.54, topY, 0.22), ctx.boardGroup, 0x334155);

  // Input Toggle Switches A and B + Input LEDs
  const swA = ApparatusCommon.createSwitchModule(ctx, "inA", "INPUT A");
  swA.group.position.set(-0.34, topY, 0.02);
  ctx.boardGroup.add(swA.group);
  const ledA = EceCommon.createLED(0x38bdf8, "A");
  ledA.group.position.set(-0.34, topY, -0.10);
  ctx.boardGroup.add(ledA.group);
  ApparatusCommon.registerTerminal(ctx, "sw_a", "Input A Terminal", new THREE.Vector3(-0.24, topY, 0.02), ctx.boardGroup, 0x38bdf8);

  const swB = ApparatusCommon.createSwitchModule(ctx, "inB", "INPUT B");
  swB.group.position.set(-0.34, topY, 0.20);
  ctx.boardGroup.add(swB.group);
  const ledB = EceCommon.createLED(0xf59e0b, "B");
  ledB.group.position.set(-0.34, topY, 0.31);
  ctx.boardGroup.add(ledB.group);
  ApparatusCommon.registerTerminal(ctx, "sw_b", "Input B Terminal", new THREE.Vector3(-0.24, topY, 0.20), ctx.boardGroup, 0xf59e0b);

  // Center Breadboard & ZIF Socket with 14-pin DIP IC
  const bb = EceCommon.createBreadboard(0.46, 0.32);
  bb.position.set(0.05, topY, 0.04);
  ctx.boardGroup.add(bb);

  const dipIC = EceCommon.createDipIC(14, "IC 7408 (AND)");
  dipIC.group.position.set(0.05, topY + 0.022, 0.04);
  ctx.boardGroup.add(dipIC.group);

  // IC Pins on Breadboard
  ApparatusCommon.registerTerminal(ctx, "ic_vcc", "IC Pin 14 (+5V VCC)", new THREE.Vector3(0.05, topY + 0.022, -0.09), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "ic_gnd", "IC Pin 7 (GND)", new THREE.Vector3(0.05, topY + 0.022, 0.17), ctx.boardGroup, 0x334155);
  ApparatusCommon.registerTerminal(ctx, "ic_in1", "IC Input Pin 1", new THREE.Vector3(-0.08, topY + 0.022, 0.01), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "ic_in2", "IC Input Pin 2", new THREE.Vector3(-0.08, topY + 0.022, 0.08), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "ic_out", "IC Output Pin", new THREE.Vector3(0.18, topY + 0.022, 0.04), ctx.boardGroup, 0x22c55e);

  // Right Side: Output Indicator LED Y
  const outPanel = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.02, 0.28),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
  );
  outPanel.position.set(0.46, topY + 0.01, 0.04);
  ctx.boardGroup.add(outPanel);

  const ledY = EceCommon.createLED(0x22c55e, "OUT Y");
  ledY.group.position.set(0.48, topY + 0.02, 0.04);
  ledY.group.scale.set(1.35, 1.35, 1.35);
  ctx.boardGroup.add(ledY.group);

  ApparatusCommon.registerTerminal(ctx, "led_y", "Output LED Y Terminal", new THREE.Vector3(0.38, topY + 0.02, 0.04), ctx.boardGroup, 0x22c55e);

  // Wires
  ELECTRONICS_MANUAL_DATA[3].wires.forEach(w => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.032);
  });

  function isCircuitComplete() {
    return ELECTRONICS_MANUAL_DATA[3].wires.every(w => ctx.connectedWires.has(w.id));
  }

  function evaluate() {
    const s = ctx.state;
    const gate = GATES[s.gateType] || GATES.AND;
    pwrSw.setState(s.kitOn);
    swA.setState(s.inA === 1);
    swB.setState(s.inB === 1);

    // Update IC sprite label
    const c = document.createElement("canvas");
    c.width = 256; c.height = 72;
    const c2d = c.getContext("2d");
    c2d.fillStyle = "#0f172a"; c2d.fillRect(0, 0, 256, 72);
    c2d.strokeStyle = "#facc15"; c2d.lineWidth = 4; c2d.strokeRect(3, 3, 250, 66);
    c2d.fillStyle = "#facc15"; c2d.font = "bold 26px Segoe UI, sans-serif";
    c2d.textAlign = "center"; c2d.textBaseline = "middle";
    c2d.fillText(`${gate.ic} (${s.gateType})`, 128, 37);
    dipIC.tag.material.map.dispose();
    dipIC.tag.material.map = new THREE.CanvasTexture(c);
    dipIC.tag.material.needsUpdate = true;

    const wired = isCircuitComplete();
    if (s.kitOn && wired) {
      ledA.setOn(s.inA === 1);
      ledB.setOn(gate.twoInput && s.inB === 1);
      s.outY = gate.fn(s.inA, s.inB);
      ledY.setOn(s.outY === 1);
    } else {
      ledA.setOn(false);
      ledB.setOn(false);
      s.outY = 0;
      ledY.setOn(false);
    }
  }

  function toggleSwitch(switchId) {
    if (switchId === "power") ctx.state.kitOn = !ctx.state.kitOn;
    if (switchId === "inA") ctx.state.inA = ctx.state.inA ? 0 : 1;
    if (switchId === "inB") ctx.state.inB = ctx.state.inB ? 0 : 1;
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
