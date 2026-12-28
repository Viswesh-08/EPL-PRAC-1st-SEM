// DESK 1 — EXP. 1: Residential House Wiring Using Switches, Fuse, Indicator, Lamp & Energy Meter

window.ExpBuilders = window.ExpBuilders || {};

window.ExpBuilders[1] = function buildExp1(surfaceMount) {
  const ctx = {
    id: 1,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    state: {
      mainsOn: true,
      fuseOk: true,
      s1: false,
      s2: false,
      s3: false,
      socketLoadW: 0, // 0W or 100W / 500W plug-in load
      energyKWh: 0.000,
      discAngle: 0,
      powerW: 0,
      currentA: 0,
      rpm: 0
    },
    history: []
  };

  surfaceMount.add(ctx.boardGroup);

  // Wooden Wiring Board (as per manual: "wooden board")
  const boardTex = ApparatusCommon.makeWoodTexture("#8c5e35", "#5a381b", 4);
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.03, 0.98),
    new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.65 })
  );
  board.position.y = 0.015;
  board.receiveShadow = true;
  board.castShadow = true;
  ctx.boardGroup.add(board);

  const by = 0.03; // top of wooden board

  // 1. Supply Terminal Block (Left)
  const supBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.04, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
  );
  supBox.position.set(-0.75, by + 0.02, 0);
  ctx.boardGroup.add(supBox);
  const supTag = ApparatusCommon.makeLabelTag("230V AC", "#7f1d1d", "#fecaca");
  supTag.position.set(-0.75, by + 0.09, -0.22);
  supTag.scale.set(0.18, 0.05, 1);
  ctx.boardGroup.add(supTag);

  ApparatusCommon.registerTerminal(ctx, "sup_p", "Supply Phase (P, 230V)", new THREE.Vector3(-0.73, by + 0.04, -0.10), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "sup_n", "Supply Neutral (N)", new THREE.Vector3(-0.73, by + 0.04, 0.10), ctx.boardGroup, 0x334155);

  // 2. Kit-Kat Fuse Carrier
  const fuse = ApparatusCommon.createFuseUnit(ctx);
  fuse.group.position.set(-0.55, by, -0.25);
  ctx.boardGroup.add(fuse.group);
  ApparatusCommon.registerTerminal(ctx, "fuse_in", "Fuse Input", new THREE.Vector3(-0.60, by, -0.25), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "fuse_out", "Fuse Output", new THREE.Vector3(-0.50, by, -0.25), ctx.boardGroup, 0xdc2626);

  // 3. Single-Phase Energy Meter (300V, 16A, 750 rev/kWh)
  const emGroup = new THREE.Group();
  emGroup.position.set(-0.42, by, 0.06);
  ctx.boardGroup.add(emGroup);

  const emBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.12, 0.30),
    new THREE.MeshStandardMaterial({ color: 0x292d36, roughness: 0.45, metalness: 0.2 })
  );
  emBody.position.y = 0.06;
  emBody.castShadow = true;
  emGroup.add(emBody);

  // Transparent glass window showing spinning aluminum disc
  const emWindow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.16, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.2 })
  );
  emWindow.rotation.x = -Math.PI / 2;
  emWindow.position.set(0, 0.122, -0.02);
  emGroup.add(emWindow);

  const discGroup = new THREE.Group();
  discGroup.position.set(0, 0.124, -0.02);
  emGroup.add(discGroup);
  const aluDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.048, 0.004, 24),
    new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.8, roughness: 0.25 })
  );
  discGroup.add(aluDisc);
  const redMark = new THREE.Mesh(
    new THREE.BoxGeometry(0.044, 0.005, 0.009),
    new THREE.MeshBasicMaterial({ color: 0xef4444 })
  );
  redMark.position.x = 0.02;
  discGroup.add(redMark);

  const emTag = ApparatusCommon.makeLabelTag("ENERGY METER", "#0f172a", "#38bdf8");
  emTag.position.set(0, 0.165, -0.11);
  emTag.scale.set(0.22, 0.055, 1);
  emGroup.add(emTag);

  // Energy meter 4 bottom terminals: C1/P1, N_in, N_out, C2
  ApparatusCommon.registerTerminal(ctx, "em_c1", "Energy Meter C1/P1 (Phase In)", new THREE.Vector3(-0.50, by, 0.25), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "em_nin", "Energy Meter N/P2 (Neutral In)", new THREE.Vector3(-0.44, by, 0.25), ctx.boardGroup, 0x334155);
  ApparatusCommon.registerTerminal(ctx, "em_nout", "Energy Meter N (Neutral Out)", new THREE.Vector3(-0.38, by, 0.25), ctx.boardGroup, 0x334155);
  ApparatusCommon.registerTerminal(ctx, "em_c2", "Energy Meter C2 (Phase Out)", new THREE.Vector3(-0.32, by, 0.25), ctx.boardGroup, 0xdc2626);

  // 4. PVC Conduit Pipes, Clamps & 4-Way Junction Box (matches Page 11 Residential Wiring Diagram!)
  const pvcMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.45 });
  const juncBox = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 0.045, 20),
    pvcMat
  );
  juncBox.position.set(0.14, by + 0.022, -0.06);
  juncBox.castShadow = true;
  ctx.boardGroup.add(juncBox);
  const jbTag = ApparatusCommon.makeLabelTag("JUNCTION BOX", "#1e293b", "#cbd5e1");
  jbTag.position.set(0.14, by + 0.09, -0.06);
  jbTag.scale.set(0.18, 0.046, 1);
  ctx.boardGroup.add(jbTag);

  // PVC pipes radiating from Junction Box (Left from meter, Up to L1, Right to L2, Down to Switch Box)
  function addPipe(x1, z1, x2, z2) {
    const dx = x2 - x1, dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, len, 10), pvcMat);
    pipe.position.set((x1 + x2) / 2, by + 0.016, (z1 + z2) / 2);
    pipe.rotation.z = Math.PI / 2;
    pipe.rotation.y = -Math.atan2(dz, dx);
    ctx.boardGroup.add(pipe);
  }
  addPipe(-0.24, -0.06, 0.07, -0.06);  // Left conduit
  addPipe(0.14, -0.13, 0.14, -0.27);   // Up to L1
  addPipe(0.21, -0.06, 0.56, -0.06);   // Right to L2
  addPipe(0.14, 0.01, 0.14, 0.15);     // Down to Switch Box

  // Clamps on pipes
  [[-0.12, -0.06], [0.40, -0.06]].forEach(([cx, cz]) => {
    const clamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 0.036, 0.055),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6 })
    );
    clamp.position.set(cx, by + 0.018, cz);
    ctx.boardGroup.add(clamp);
  });

  // 5. Lamp 1 (Top of Junction Box) & Lamp 2 (Right of Junction Box)
  const lamp1 = ApparatusCommon.createIncandescentLamp("LAMP 1 (40W)");
  lamp1.group.position.set(0.14, by, -0.34);
  ctx.boardGroup.add(lamp1.group);
  ApparatusCommon.registerTerminal(ctx, "l1_p", "Lamp 1 Phase", new THREE.Vector3(0.06, by, -0.34), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "l1_n", "Lamp 1 Neutral", new THREE.Vector3(0.22, by, -0.34), ctx.boardGroup, 0x334155);

  const lamp2 = ApparatusCommon.createIncandescentLamp("LAMP 2 (40W)");
  lamp2.group.position.set(0.64, by, -0.06);
  ctx.boardGroup.add(lamp2.group);
  ApparatusCommon.registerTerminal(ctx, "l2_p", "Lamp 2 Phase", new THREE.Vector3(0.56, by, -0.12), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "l2_n", "Lamp 2 Neutral", new THREE.Vector3(0.56, by, 0.01), ctx.boardGroup, 0x334155);

  // 6. Switch Box (Bottom Right): Switches S1, S2, S3, Indicator, 3-Pin Socket
  const swBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.025, 0.30),
    new THREE.MeshStandardMaterial({ color: 0x374151, roughness: 0.5 })
  );
  swBox.position.set(0.24, by + 0.0125, 0.30);
  swBox.receiveShadow = true;
  ctx.boardGroup.add(swBox);

  const swY = by + 0.025;
  const sw1 = ApparatusCommon.createSwitchModule(ctx, "s1", "S1 (Lamp 1)");
  sw1.group.position.set(-0.08, swY, 0.29);
  ctx.boardGroup.add(sw1.group);
  ApparatusCommon.registerTerminal(ctx, "s1_in", "S1 Input (Phase)", new THREE.Vector3(-0.08, swY, 0.21), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "s1_out", "S1 Output (to L1)", new THREE.Vector3(-0.08, swY, 0.37), ctx.boardGroup, 0x38bdf8);

  const sw2 = ApparatusCommon.createSwitchModule(ctx, "s2", "S2 (Lamp 2)");
  sw2.group.position.set(0.06, swY, 0.29);
  ctx.boardGroup.add(sw2.group);
  ApparatusCommon.registerTerminal(ctx, "s2_in", "S2 Input (Phase)", new THREE.Vector3(0.06, swY, 0.21), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "s2_out", "S2 Output (to L2)", new THREE.Vector3(0.06, swY, 0.37), ctx.boardGroup, 0x38bdf8);

  const sw3 = ApparatusCommon.createSwitchModule(ctx, "s3", "S3 (Socket/Ind)");
  sw3.group.position.set(0.20, swY, 0.29);
  ctx.boardGroup.add(sw3.group);
  ApparatusCommon.registerTerminal(ctx, "s3_in", "S3 Input (Phase)", new THREE.Vector3(0.20, swY, 0.21), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "s3_out", "S3 Output (to Ind/Socket)", new THREE.Vector3(0.20, swY, 0.37), ctx.boardGroup, 0x38bdf8);

  // Red Neon Indicator
  const indBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.03, 0.02, 16),
    new THREE.MeshStandardMaterial({ color: 0xe5e7eb })
  );
  indBase.position.set(0.35, swY + 0.01, 0.29);
  ctx.boardGroup.add(indBase);
  const indLensMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    emissive: new THREE.Color(0xef4444),
    emissiveIntensity: 0
  });
  const indLens = new THREE.Mesh(new THREE.SphereGeometry(0.018, 14, 12), indLensMat);
  indLens.position.set(0.35, swY + 0.026, 0.29);
  ctx.boardGroup.add(indLens);
  const indTag = ApparatusCommon.makeLabelTag("IND", "#450a0a", "#fca5a5");
  indTag.position.set(0.35, swY + 0.068, 0.29);
  indTag.scale.set(0.11, 0.038, 1);
  ctx.boardGroup.add(indTag);

  ApparatusCommon.registerTerminal(ctx, "ind_p", "Indicator Phase", new THREE.Vector3(0.35, swY, 0.22), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "ind_n", "Indicator Neutral", new THREE.Vector3(0.35, swY, 0.36), ctx.boardGroup, 0x334155);

  // 3-Pin 10A Socket
  const sockFace = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.026, 0.15),
    new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.35 })
  );
  sockFace.position.set(0.55, swY + 0.013, 0.29);
  ctx.boardGroup.add(sockFace);
  // 3 Pin Holes (Top E, Left N, Right P)
  [
    [0.55, 0.25, 0.011, 0x16a34a],
    [0.515, 0.315, 0.008, 0x111827],
    [0.585, 0.315, 0.008, 0x111827]
  ].forEach(([hx, hz, hr, hc]) => {
    const hole = new THREE.Mesh(
      new THREE.CylinderGeometry(hr, hr, 0.005, 12),
      new THREE.MeshBasicMaterial({ color: hc })
    );
    hole.position.set(hx, swY + 0.027, hz);
    ctx.boardGroup.add(hole);
  });
  const sockTag = ApparatusCommon.makeLabelTag("3-PIN 10A", "#052e16", "#86efac");
  sockTag.position.set(0.55, swY + 0.072, 0.29);
  sockTag.scale.set(0.16, 0.042, 1);
  ctx.boardGroup.add(sockTag);

  // Plug-in Test Load Indicator Plug (shown when socketLoadW > 0)
  const testPlug = new THREE.Mesh(
    new THREE.BoxGeometry(0.10, 0.045, 0.11),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
  );
  testPlug.position.set(0.55, swY + 0.046, 0.29);
  testPlug.visible = false;
  ctx.boardGroup.add(testPlug);

  ApparatusCommon.registerTerminal(ctx, "soc_e", "Socket Earth (E)", new THREE.Vector3(0.55, swY, 0.19), ctx.boardGroup, 0x16a34a);
  ApparatusCommon.registerTerminal(ctx, "soc_n", "Socket Neutral (N)", new THREE.Vector3(0.47, swY, 0.36), ctx.boardGroup, 0x334155);
  ApparatusCommon.registerTerminal(ctx, "soc_p", "Socket Phase (P)", new THREE.Vector3(0.63, swY, 0.36), ctx.boardGroup, 0x38bdf8);

  // Earth Bus Terminal (Top Right)
  ApparatusCommon.registerTerminal(ctx, "earth_bus", "Earth Pit Terminal (E)", new THREE.Vector3(0.76, by, -0.34), ctx.boardGroup, 0x16a34a);
  const eTag = ApparatusCommon.makeLabelTag("EARTH (E)", "#052e16", "#4ade80");
  eTag.position.set(0.76, by + 0.07, -0.34);
  eTag.scale.set(0.16, 0.042, 1);
  ctx.boardGroup.add(eTag);

  // Create 3D Wire Meshes for all 15 manual wires
  const wires = MANUAL_DATA[1].wires;
  wires.forEach((w, idx) => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.025 + (idx % 3) * 0.008);
  });

  function hasWire(id) {
    return ctx.connectedWires.has(id);
  }

  ctx.isCircuitComplete = function () {
    return ctx.connectedWires.size === wires.length;
  };

  ctx.toggleSwitch = function (switchId) {
    if (switchId === "fuse") ctx.state.fuseOk = !ctx.state.fuseOk;
    if (switchId === "s1") ctx.state.s1 = !ctx.state.s1;
    if (switchId === "s2") ctx.state.s2 = !ctx.state.s2;
    if (switchId === "s3") ctx.state.s3 = !ctx.state.s3;
    ctx.evaluate();
  };

  ctx.evaluate = function () {
    const s = ctx.state;
    sw1.setState(s.s1);
    sw2.setState(s.s2);
    sw3.setState(s.s3);
    fuse.setFuseState(s.fuseOk, s.fuseOk);
    testPlug.visible = s.socketLoadW > 0;

    // Physical path verification (even partial wiring works realistically!)
    const supplyLive = s.mainsOn && s.fuseOk && hasWire("w1") && hasWire("w2") && hasWire("w3");
    const busS1 = supplyLive && hasWire("w4");
    const busS2 = busS1 && hasWire("w5");
    const busS3 = busS2 && hasWire("w6");

    const l1On = busS1 && s.s1 && hasWire("w7") && hasWire("w11");
    const l2On = busS2 && s.s2 && hasWire("w8") && hasWire("w11") && hasWire("w12");
    const indOn = busS3 && s.s3 && hasWire("w9") && hasWire("w13");
    const socLive = busS3 && s.s3 && hasWire("w9") && hasWire("w10") && hasWire("w13") && hasWire("w14");

    lamp1.setLit(l1On);
    lamp2.setLit(l2On);
    indLensMat.emissiveIntensity = indOn ? 2.2 : 0;

    let watts = 0;
    if (l1On) watts += 40;
    if (l2On) watts += 40;
    if (indOn) watts += 2;
    if (socLive && s.socketLoadW > 0) watts += s.socketLoadW;

    s.powerW = watts;
    s.currentA = +(watts / 230).toFixed(3);
    // 750 rev/kWh => rev/min = (watts / 1000) * 750 / 60
    s.rpm = +((watts / 1000) * 750 / 60).toFixed(2);
  };

  ctx.update = function (dt) {
    if (ctx.state.powerW > 0) {
      // Visual disc rotation scaled slightly so 40W/80W is clearly observable in lab
      const visualRadPerSec = (ctx.state.powerW / 80) * 2.2;
      ctx.state.discAngle += visualRadPerSec * dt;
      discGroup.rotation.y = ctx.state.discAngle;
      ctx.state.energyKWh += (ctx.state.powerW / 1000) * (dt / 3600);
    }
  };

  ctx.evaluate();
  return ctx;
};
