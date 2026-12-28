// DESK 4 — EXP. 4: Measurement of Voltage, Current, Power & Power Factor in RL Circuit

window.ExpBuilders = window.ExpBuilders || {};

window.ExpBuilders[4] = function buildExp4(surfaceMount) {
  const ctx = {
    id: 4,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    state: {
      mainsOn: true,
      dpstOn: false,
      fuseOk: true,
      variacV: 0, // 0 to 270 V
      loadStep: 1, // 1..5
      mf: 2,       // Multiplication Factor (1 or 2)
      voltageV: 0,
      currentA: 0,
      obsWatts: 0,
      actWatts: 0,
      apparentVA: 0,
      pf: 0,
      phiDeg: 0,
      safetyWarning: ""
    },
    history: []
  };

  const RL_STEPS = {
    1: { label: "Step 1 (Light RL)", R: 110, L: 0.22 },
    2: { label: "Step 2 (Medium-Low RL)", R: 75, L: 0.20 },
    3: { label: "Step 3 (Medium RL)", R: 55, L: 0.18 },
    4: { label: "Step 4 (Heavy RL)", R: 42, L: 0.16 },
    5: { label: "Step 5 (Max RL Load)", R: 34, L: 0.15 }
  };
  ctx.RL_STEPS = RL_STEPS;

  surfaceMount.add(ctx.boardGroup);

  // Clean rubberized bench mat on Desk 4
  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, 0.014, 0.98),
    new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.85 })
  );
  benchBase.position.y = 0.007;
  benchBase.receiveShadow = true;
  ctx.boardGroup.add(benchBase);

  const by = 0.014;

  // 1. Supply Block (Far Left)
  const supBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.04, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x0f172a })
  );
  supBox.position.set(-0.79, by + 0.02, 0);
  ctx.boardGroup.add(supBox);
  const supTag = ApparatusCommon.makeLabelTag("230V AC", "#7f1d1d", "#fecaca");
  supTag.position.set(-0.79, by + 0.09, -0.22);
  supTag.scale.set(0.17, 0.046, 1);
  ctx.boardGroup.add(supTag);

  ApparatusCommon.registerTerminal(ctx, "sup_p", "Supply Phase (P)", new THREE.Vector3(-0.77, by + 0.04, -0.10), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "sup_n", "Supply Neutral (N)", new THREE.Vector3(-0.77, by + 0.04, 0.10), ctx.boardGroup, 0x334155);

  // 2. DPST Main Switch & Fuse
  const dpstGroup = new THREE.Group();
  dpstGroup.position.set(-0.62, by, -0.14);
  ctx.boardGroup.add(dpstGroup);
  const dpBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.045, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.5 })
  );
  dpBox.position.y = 0.0225;
  dpBox.castShadow = true;
  dpstGroup.add(dpBox);

  const dpLeverPivot = new THREE.Group();
  dpLeverPivot.position.set(0, 0.045, 0);
  dpstGroup.add(dpLeverPivot);
  const dpLeverMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 });
  const dpLever = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.055, 0.10), dpLeverMat);
  dpLever.position.y = 0.025;
  dpLever.userData = { type: "switch", expId: 4, switchId: "dpst", label: "DPST Main Switch (Click to Toggle)" };
  dpLeverPivot.add(dpLever);
  ctx.interactiveMeshes.push(dpLever);

  const dpTag = ApparatusCommon.makeLabelTag("DPST", "#1e293b", "#f8fafc");
  dpTag.position.set(0, 0.125, 0);
  dpTag.scale.set(0.14, 0.042, 1);
  dpstGroup.add(dpTag);

  ApparatusCommon.registerTerminal(ctx, "dp_p_in", "DPST Phase In", new THREE.Vector3(-0.67, by, -0.22), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "dp_n_in", "DPST Neutral In", new THREE.Vector3(-0.67, by, -0.06), ctx.boardGroup, 0x334155);
  ApparatusCommon.registerTerminal(ctx, "dp_p_out", "DPST Phase Out", new THREE.Vector3(-0.57, by, -0.22), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "dp_n_out", "DPST Neutral Out", new THREE.Vector3(-0.57, by, -0.06), ctx.boardGroup, 0x334155);

  const fuse = ApparatusCommon.createFuseUnit(ctx);
  fuse.group.position.set(-0.62, by, 0.24);
  ctx.boardGroup.add(fuse.group);
  ApparatusCommon.registerTerminal(ctx, "fuse_in", "Fuse Input", new THREE.Vector3(-0.66, by, 0.16), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "fuse_out", "Fuse Output", new THREE.Vector3(-0.58, by, 0.16), ctx.boardGroup, 0xdc2626);

  // 3. 1φ Autotransformer / Variac (1 kVA, 230 / 0-270V)
  const varGroup = new THREE.Group();
  varGroup.position.set(-0.36, by, 0.16);
  ctx.boardGroup.add(varGroup);

  const varDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.135, 0.14, 0.17, 24),
    new THREE.MeshStandardMaterial({ color: 0x1f242c, roughness: 0.45, metalness: 0.35 })
  );
  varDrum.position.y = 0.085;
  varDrum.castShadow = true;
  varGroup.add(varDrum);

  const varDial = new THREE.Mesh(
    new THREE.CylinderGeometry(0.10, 0.10, 0.01, 20),
    new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.7, roughness: 0.3 })
  );
  varDial.position.y = 0.172;
  varGroup.add(varDial);

  const varKnobGroup = new THREE.Group();
  varKnobGroup.position.y = 0.195;
  varGroup.add(varKnobGroup);
  const varKnob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.055, 0.04, 16),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.35 })
  );
  varKnobGroup.add(varKnob);
  const knobPointer = new THREE.Mesh(
    new THREE.BoxGeometry(0.01, 0.01, 0.055),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  knobPointer.position.set(0, 0.022, -0.025);
  varKnobGroup.add(knobPointer);

  const varTag = ApparatusCommon.makeLabelTag("VARIAC (0-270V)", "#0f172a", "#f59e0b");
  varTag.position.set(0, 0.27, 0);
  varTag.scale.set(0.24, 0.052, 1);
  varGroup.add(varTag);

  ApparatusCommon.registerTerminal(ctx, "var_p_in", "Variac Input P", new THREE.Vector3(-0.47, by, 0.04), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "var_n", "Variac Common Neutral (NL)", new THREE.Vector3(-0.36, by, 0.34), ctx.boardGroup, 0x334155);
  ApparatusCommon.registerTerminal(ctx, "var_p_out", "Variac Variable Output (0-270V)", new THREE.Vector3(-0.24, by, 0.04), ctx.boardGroup, 0xdc2626);

  // 4. MI Voltmeter (0-300V)
  const vm = ApparatusCommon.createAnalogPanelMeter({
    title: "VOLTMETER",
    unit: "V",
    min: 0,
    max: 300,
    ticks: 6,
    subLabel: "0-300V MI"
  });
  vm.group.position.set(-0.04, by, 0.24);
  ctx.boardGroup.add(vm.group);
  ApparatusCommon.registerTerminal(ctx, "vm_p", "Voltmeter (+)", new THREE.Vector3(-0.11, by, 0.11), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "vm_n", "Voltmeter (-)", new THREE.Vector3(0.03, by, 0.11), ctx.boardGroup, 0x334155);

  // 5. MI Ammeter (0-10A)
  const am = ApparatusCommon.createAnalogPanelMeter({
    title: "AMMETER",
    unit: "A",
    min: 0,
    max: 10,
    ticks: 5,
    subLabel: "0-10A MI"
  });
  am.group.position.set(-0.04, by, -0.25);
  ctx.boardGroup.add(am.group);
  ApparatusCommon.registerTerminal(ctx, "am_in", "Ammeter In", new THREE.Vector3(-0.11, by, -0.12), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "am_out", "Ammeter Out", new THREE.Vector3(0.03, by, -0.12), ctx.boardGroup, 0x38bdf8);

  // 6. Dynamometer Wattmeter (300V, 10A, UPF) with M, C, L, V terminals!
  const wm = ApparatusCommon.createAnalogPanelMeter({
    title: "WATTMETER",
    unit: "W",
    min: 0,
    max: 750,
    ticks: 5,
    subLabel: "300V 10A UPF",
    bodyColor: 0x3b2718 // classic teak-cased lab wattmeter!
  });
  wm.group.position.set(0.32, by, -0.05);
  ctx.boardGroup.add(wm.group);

  ApparatusCommon.registerTerminal(ctx, "wm_m", "Wattmeter M (Mains)", new THREE.Vector3(0.22, by, -0.18), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "wm_l", "Wattmeter L (Load)", new THREE.Vector3(0.42, by, -0.18), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "wm_c", "Wattmeter C (Common)", new THREE.Vector3(0.22, by, 0.08), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "wm_v", "Wattmeter V (Voltage)", new THREE.Vector3(0.42, by, 0.08), ctx.boardGroup, 0x334155);

  // Small brass label tags next to M, L, C, V so students learn Wattmeter terminals!
  [
    ["M", 0.22, -0.22],
    ["L", 0.42, -0.22],
    ["C", 0.22, 0.13],
    ["V", 0.42, 0.13]
  ].forEach(([txt, tx, tz]) => {
    const t = ApparatusCommon.makeLabelTag(txt, "#1e293b", "#fde047");
    t.position.set(tx, by + 0.045, tz);
    t.scale.set(0.065, 0.036, 1);
    ctx.boardGroup.add(t);
  });

  // 7. RL Load Bank (Right Side)
  const loadGroup = new THREE.Group();
  loadGroup.position.set(0.69, by, 0.04);
  ctx.boardGroup.add(loadGroup);

  const loadBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.20, 0.44),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.4, roughness: 0.5 })
  );
  loadBox.position.y = 0.10;
  loadBox.castShadow = true;
  loadGroup.add(loadBox);

  // Visible Inductor Coil & Resistor Tubes on top of Load Bank
  const indCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, 0.14, 16),
    new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.6, roughness: 0.3 })
  );
  indCore.rotation.z = Math.PI / 2;
  indCore.position.set(0, 0.23, -0.09);
  loadGroup.add(indCore);

  const resTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.16, 14),
    new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.45 })
  );
  resTube.rotation.z = Math.PI / 2;
  resTube.position.set(0, 0.22, 0.09);
  loadGroup.add(resTube);

  const loadTag = ApparatusCommon.makeLabelTag("RL LOAD BANK", "#2e1065", "#e9d5ff");
  loadTag.position.set(0, 0.30, 0);
  loadTag.scale.set(0.24, 0.052, 1);
  loadGroup.add(loadTag);

  ApparatusCommon.registerTerminal(ctx, "load_in", "RL Load Input", new THREE.Vector3(0.56, by, -0.10), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "load_out", "RL Load Return", new THREE.Vector3(0.56, by, 0.18), ctx.boardGroup, 0x334155);

  // Create Wires
  const wires = MANUAL_DATA[4].wires;
  wires.forEach((w, idx) => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.028 + (idx % 3) * 0.008);
  });

  function hasWire(id) {
    return ctx.connectedWires.has(id);
  }

  ctx.isCircuitComplete = function () {
    return ctx.connectedWires.size === wires.length;
  };

  ctx.toggleSwitch = function (switchId) {
    if (switchId === "dpst") {
      if (!ctx.state.dpstOn && ctx.state.variacV > 15) {
        ctx.state.safetyWarning = "Bring Variac to 0V before switching ON DPST!";
      } else if (ctx.state.dpstOn && ctx.state.variacV > 15) {
        ctx.state.safetyWarning = "Procedure Step 4: Bring Variac to minimum (0V) before switching OFF!";
      } else {
        ctx.state.safetyWarning = "";
      }
      ctx.state.dpstOn = !ctx.state.dpstOn;
    }
    if (switchId === "fuse") {
      ctx.state.fuseOk = !ctx.state.fuseOk;
    }
    ctx.evaluate();
  };

  ctx.evaluate = function () {
    const s = ctx.state;
    dpLeverPivot.rotation.x = s.dpstOn ? 0.45 : -0.45;
    dpLeverMat.color.setHex(s.dpstOn ? 0x16a34a : 0xdc2626);
    fuse.setFuseState(s.fuseOk, s.fuseOk);
    varKnobGroup.rotation.y = -(s.variacV / 270) * Math.PI * 1.65;

    const supplyToVariac = s.mainsOn && s.dpstOn && s.fuseOk &&
      hasWire("w1") && hasWire("w2") && hasWire("w3") && hasWire("w4") && hasWire("w5");

    const vOut = supplyToVariac ? s.variacV : 0;
    const voltmeterOk = supplyToVariac && hasWire("w6") && hasWire("w11");
    s.voltageV = voltmeterOk ? vOut : 0;

    // Load circuit closed: w6, w7, w8, w10, w11, w12, w13
    const loadLoopOk = supplyToVariac && hasWire("w6") && hasWire("w7") && hasWire("w8") &&
      hasWire("w10") && hasWire("w11") && hasWire("w12") && hasWire("w13");

    const step = RL_STEPS[s.loadStep];
    const xl = 2 * Math.PI * 50 * step.L;
    const z = Math.hypot(step.R, xl);
    const cosPhi = step.R / z;
    const phiRad = Math.acos(cosPhi);

    if (loadLoopOk && vOut > 0) {
      s.currentA = +(vOut / z).toFixed(2);
      s.apparentVA = +(vOut * s.currentA).toFixed(1);
      // Wattmeter reads ONLY if Pressure coil circuit is complete including M-C short link (w9) and V return (w12)!
      const wattmeterCoilOk = hasWire("w9") && hasWire("w12");
      const realPower = wattmeterCoilOk ? (vOut * s.currentA * cosPhi) : 0;
      s.actWatts = +realPower.toFixed(1);
      s.obsWatts = +(realPower / s.mf).toFixed(1);
      s.pf = wattmeterCoilOk ? +cosPhi.toFixed(3) : 0;
      s.phiDeg = +(phiRad * (180 / Math.PI)).toFixed(1);
    } else {
      s.currentA = 0;
      s.apparentVA = 0;
      s.actWatts = 0;
      s.obsWatts = 0;
      s.pf = 0;
      s.phiDeg = 0;
    }

    vm.setValue(s.voltageV);
    am.setValue(s.currentA);
    wm.setValue(s.obsWatts);
  };

  ctx.update = function () {};
  ctx.evaluate();
  return ctx;
};
