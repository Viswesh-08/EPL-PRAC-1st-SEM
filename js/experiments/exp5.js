// DESK 5 — EXP. 5: Measurement of Earth / Insulation Resistance Using Megger

window.ExpBuilders = window.ExpBuilders || {};

window.ExpBuilders[5] = function buildExp5(surfaceMount) {
  const ctx = {
    id: 5,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    state: {
      crankSpeed: 0, // 0 to 100% -> 0 to 500V DC
      crankingActive: false,
      crankAngle: 0,
      equipmentType: "transformer_healthy",
      voltageV: 0,
      resistanceMOhm: Infinity,
      resistanceDisplay: "∞ MΩ"
    },
    history: []
  };

  const EQUIP_PROFILES = {
    transformer_healthy: { name: "Healthy Transformer (1φ)", baseMOhm: 148 },
    cable_damp: { name: "Aged / Slightly Damp Cable", baseMOhm: 44 },
    motor_poor: { name: "Moist Motor Winding", baseMOhm: 6.2 },
    fault_short: { name: "Earth Fault (Shorted)", baseMOhm: 0.25 },
    open_test: { name: "Open Leads (∞ Test)", baseMOhm: Infinity }
  };
  ctx.EQUIP_PROFILES = EQUIP_PROFILES;

  surfaceMount.add(ctx.boardGroup);

  const benchBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.70, 0.014, 0.94),
    new THREE.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.85 })
  );
  benchBase.position.y = 0.007;
  benchBase.receiveShadow = true;
  ctx.boardGroup.add(benchBase);

  const by = 0.014;

  // 1. Hand-Driven Megger (500V, 0-200 MΩ) — Left Side
  const megMeter = ApparatusCommon.createAnalogPanelMeter({
    title: "MEGGER",
    unit: "MΩ",
    min: 0,
    max: 6, // non-linear scale mapped via 6 major ticks
    ticks: 6,
    subLabel: "500V INSULATION TESTER",
    customLabels: ["0", "2", "10", "50", "100", "200", "∞"],
    bodyColor: 0x4b2e1b // classic mahogany/bakelite Megger case
  });
  megMeter.group.scale.set(1.35, 1.35, 1.35);
  megMeter.group.position.set(-0.46, by, -0.05);
  ctx.boardGroup.add(megMeter.group);

  // Hand-Driven DC Generator Crank Handle on side of Megger
  const crankPivot = new THREE.Group();
  crankPivot.position.set(-0.29, by + 0.06, -0.05);
  ctx.boardGroup.add(crankPivot);

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.06, 10),
    new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.8 })
  );
  shaft.rotation.z = Math.PI / 2;
  shaft.position.x = 0.02;
  crankPivot.add(shaft);

  const arm = new THREE.Mesh(
    new THREE.BoxGeometry(0.012, 0.095, 0.018),
    new THREE.MeshStandardMaterial({ color: 0x9ca3af, metalness: 0.75 })
  );
  arm.position.set(0.05, 0.04, 0);
  crankPivot.add(arm);

  const grip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.014, 0.065, 12),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 })
  );
  grip.rotation.z = Math.PI / 2;
  grip.position.set(0.085, 0.082, 0);
  grip.userData = { type: "switch", expId: 5, switchId: "crank", label: "Megger Hand Crank (Click to Toggle 500V Crank)" };
  crankPivot.add(grip);
  ctx.interactiveMeshes.push(grip);

  const megTag = ApparatusCommon.makeLabelTag("MEGGER 500V", "#451a03", "#fde047");
  megTag.position.set(-0.46, by + 0.22, -0.18);
  megTag.scale.set(0.24, 0.052, 1);
  ctx.boardGroup.add(megTag);

  ApparatusCommon.registerTerminal(ctx, "meg_l", "Megger L (Line)", new THREE.Vector3(-0.30, by, -0.18), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "meg_e", "Megger E (Earth)", new THREE.Vector3(-0.30, by, 0.12), ctx.boardGroup, 0x16a34a);

  // 2. Moving Coil (MC) DC Voltmeter (0-600V) — Center Bottom
  const vm = ApparatusCommon.createAnalogPanelMeter({
    title: "VOLTMETER",
    unit: "V DC",
    min: 0,
    max: 600,
    ticks: 6,
    subLabel: "(0-600)V MC TYPE",
    bodyColor: 0x1e293b
  });
  vm.group.position.set(0.04, by, 0.22);
  ctx.boardGroup.add(vm.group);

  ApparatusCommon.registerTerminal(ctx, "vm_p", "MC Voltmeter (+)", new THREE.Vector3(-0.04, by, 0.08), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "vm_n", "MC Voltmeter (-)", new THREE.Vector3(0.12, by, 0.08), ctx.boardGroup, 0x16a34a);

  // 3. Electrical Equipment Under Test (1φ Distribution Transformer) — Right Side
  const eqGroup = new THREE.Group();
  eqGroup.position.set(0.54, by, -0.04);
  ctx.boardGroup.add(eqGroup);

  const tank = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.24, 0.30),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.45, roughness: 0.5 })
  );
  tank.position.y = 0.12;
  tank.castShadow = true;
  eqGroup.add(tank);

  // Cooling fins on transformer tank
  for (let f = -2; f <= 2; f++) {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.18, 0.015),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 })
    );
    fin.position.set(0, 0.12, f * 0.055);
    eqGroup.add(fin);
  }

  // Porcelain Bushings on top
  [-0.06, 0.06].forEach(bx => {
    const bush = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.025, 0.08, 12),
      new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.25 })
    );
    bush.position.set(bx, 0.28, 0);
    eqGroup.add(bush);
  });

  const eqTag = ApparatusCommon.makeLabelTag("TRANSFORMER (EUT)", "#0c4a6e", "#bae6fd");
  eqTag.position.set(0, 0.37, 0);
  eqTag.scale.set(0.28, 0.055, 1);
  eqGroup.add(eqTag);

  ApparatusCommon.registerTerminal(ctx, "eq_l", "Equipment Line / Winding (L)", new THREE.Vector3(0.36, by, -0.14), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "eq_e", "Equipment Frame / Earth (E)", new THREE.Vector3(0.36, by, 0.10), ctx.boardGroup, 0x16a34a);

  // Create Wires
  const wires = MANUAL_DATA[5].wires;
  wires.forEach((w, idx) => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.026 + (idx % 2) * 0.008);
  });

  function hasWire(id) {
    return ctx.connectedWires.has(id);
  }

  // Map non-linear MΩ to dial scale [0..6] matching customLabels: ["0","2","10","50","100","200","∞"]
  function mohmToDialPos(mohm) {
    if (!isFinite(mohm) || mohm > 400) return 6;
    if (mohm <= 0) return 0;
    const anchors = [0, 2, 10, 50, 100, 200, 400];
    for (let i = 0; i < anchors.length - 1; i++) {
      if (mohm <= anchors[i + 1]) {
        const t = (mohm - anchors[i]) / (anchors[i + 1] - anchors[i]);
        return i + t;
      }
    }
    return 6;
  }

  ctx.isCircuitComplete = function () {
    return ctx.connectedWires.size === wires.length;
  };

  ctx.toggleSwitch = function (switchId) {
    if (switchId === "crank") {
      ctx.state.crankSpeed = ctx.state.crankSpeed > 0 ? 0 : 100;
      ctx.evaluate();
    }
  };

  ctx.evaluate = function () {
    const s = ctx.state;
    const genV = Math.round((s.crankSpeed / 100) * 500);
    const vmConnected = hasWire("w1") && hasWire("w3");
    const eqConnected = hasWire("w1") && hasWire("w2") && hasWire("w3") && hasWire("w4");

    s.voltageV = vmConnected ? genV : 0;
    vm.setValue(s.voltageV);

    if (genV <= 5) {
      s.resistanceMOhm = Infinity;
      s.resistanceDisplay = "Idle (Crank = 0 RPM)";
      megMeter.setValue(6);
      return;
    }

    if (!eqConnected) {
      s.resistanceMOhm = Infinity;
      s.resistanceDisplay = "∞ MΩ (Open Circuit)";
      megMeter.setValue(6);
      return;
    }

    const prof = EQUIP_PROFILES[s.equipmentType];
    if (!isFinite(prof.baseMOhm)) {
      s.resistanceMOhm = Infinity;
      s.resistanceDisplay = "∞ MΩ";
      megMeter.setValue(6);
    } else {
      // Slight realistic insulation voltage coefficient (~2% lower at 500V vs 100V)
      const factor = 1.03 - 0.03 * (genV / 500);
      const val = +(prof.baseMOhm * factor).toFixed(2);
      s.resistanceMOhm = val;
      s.resistanceDisplay = `${val} MΩ`;
      megMeter.setValue(mohmToDialPos(val));
    }
  };

  ctx.update = function (dt) {
    if (ctx.state.crankSpeed > 0) {
      const speedRad = (ctx.state.crankSpeed / 100) * 14;
      ctx.state.crankAngle += speedRad * dt;
      crankPivot.rotation.x = ctx.state.crankAngle;
    }
  };

  ctx.evaluate();
  return ctx;
};
