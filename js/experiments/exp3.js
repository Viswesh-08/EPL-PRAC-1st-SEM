// DESK 3 — EXP. 3: Staircase Wiring (2-Way SPDT Control)

window.ExpBuilders = window.ExpBuilders || {};

window.ExpBuilders[3] = function buildExp3(surfaceMount) {
  const ctx = {
    id: 3,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    state: {
      mainsOn: true,
      s1Up: true, // true => connected to terminal 1 (UP), false => terminal 3 (DOWN)
      s2Up: true, // true => connected to terminal 1' (UP), false => terminal 3' (DOWN)
      lampOn: false,
      activePath: "1 - 1'"
    },
    history: []
  };

  surfaceMount.add(ctx.boardGroup);

  const boardTex = ApparatusCommon.makeWoodTexture("#895c34", "#55351a", 4);
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(1.70, 0.03, 0.94),
    new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.65 })
  );
  board.position.y = 0.015;
  board.castShadow = true;
  board.receiveShadow = true;
  ctx.boardGroup.add(board);

  const by = 0.03;

  // Miniature 3D Wooden Staircase Steps in Back-Center (visual context!)
  const stairMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.72 });
  for (let i = 0; i < 6; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.035 * (i + 1), 0.24), stairMat);
    step.position.set(-0.275 + i * 0.11, by + (0.035 * (i + 1)) / 2, -0.26);
    step.castShadow = true;
    step.receiveShadow = true;
    ctx.boardGroup.add(step);
  }

  // Lamp Post / Bracket above staircase
  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.26, 10),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 })
  );
  post.position.set(0, by + 0.13, -0.34);
  ctx.boardGroup.add(post);

  const lamp = ApparatusCommon.createIncandescentLamp("STAIR LAMP (40W)");
  lamp.group.position.set(0, by + 0.24, -0.28);
  ctx.boardGroup.add(lamp.group);

  ApparatusCommon.registerTerminal(ctx, "lamp_p", "Lamp Phase Terminal", new THREE.Vector3(0.09, by, -0.14), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "lamp_n", "Lamp Neutral Terminal", new THREE.Vector3(-0.09, by, -0.14), ctx.boardGroup, 0x334155);

  // Supply Terminal Block (Left)
  const supBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.04, 0.30),
    new THREE.MeshStandardMaterial({ color: 0x1e293b })
  );
  supBox.position.set(-0.72, by + 0.02, 0.14);
  ctx.boardGroup.add(supBox);
  const supTag = ApparatusCommon.makeLabelTag("230V AC", "#7f1d1d", "#fecaca");
  supTag.position.set(-0.72, by + 0.08, -0.04);
  supTag.scale.set(0.18, 0.048, 1);
  ctx.boardGroup.add(supTag);

  ApparatusCommon.registerTerminal(ctx, "sup_p", "Supply Phase (P)", new THREE.Vector3(-0.70, by + 0.04, 0.22), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "sup_n", "Supply Neutral (N)", new THREE.Vector3(-0.70, by + 0.04, 0.06), ctx.boardGroup, 0x334155);

  // Two-Way Switch 1 (Lower Stair Landing - Left)
  const sw1 = ApparatusCommon.createSwitchModule(ctx, "s1", "S1 (2-Way Bottom)", true);
  sw1.group.position.set(-0.36, by, 0.22);
  ctx.boardGroup.add(sw1.group);
  ApparatusCommon.registerTerminal(ctx, "s1_2", "S1 Common (2)", new THREE.Vector3(-0.46, by, 0.22), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "s1_1", "S1 Top Throw (1)", new THREE.Vector3(-0.26, by, 0.14), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "s1_3", "S1 Bottom Throw (3)", new THREE.Vector3(-0.26, by, 0.30), ctx.boardGroup, 0xf59e0b);

  // Two-Way Switch 2 (Upper Stair Landing - Right)
  const sw2 = ApparatusCommon.createSwitchModule(ctx, "s2", "S2 (2-Way Top)", true);
  sw2.group.position.set(0.36, by, 0.22);
  ctx.boardGroup.add(sw2.group);
  ApparatusCommon.registerTerminal(ctx, "s2_1", "S2 Top Throw (1')", new THREE.Vector3(0.26, by, 0.14), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "s2_3", "S2 Bottom Throw (3')", new THREE.Vector3(0.26, by, 0.30), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "s2_2", "S2 Common (2')", new THREE.Vector3(0.46, by, 0.22), ctx.boardGroup, 0x38bdf8);

  // Create Wires
  const wires = MANUAL_DATA[3].wires;
  wires.forEach((w, idx) => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.025 + (idx % 2) * 0.008);
  });

  function hasWire(id) {
    return ctx.connectedWires.has(id);
  }

  ctx.isCircuitComplete = function () {
    return ctx.connectedWires.size === wires.length;
  };

  ctx.toggleSwitch = function (switchId) {
    if (switchId === "s1") ctx.state.s1Up = !ctx.state.s1Up;
    if (switchId === "s2") ctx.state.s2Up = !ctx.state.s2Up;
    ctx.evaluate();
  };

  ctx.evaluate = function () {
    const s = ctx.state;
    sw1.setState(s.s1Up);
    sw2.setState(s.s2Up);

    const supplyOk = s.mainsOn && hasWire("w1") && hasWire("w4") && hasWire("w5");
    const topMatch = s.s1Up && s.s2Up && hasWire("w2");
    const botMatch = !s.s1Up && !s.s2Up && hasWire("w3");

    s.lampOn = supplyOk && (topMatch || botMatch);
    if (topMatch) s.activePath = "2 → 1 → 1' → 2' (Closed)";
    else if (botMatch) s.activePath = "2 → 3 → 3' → 2' (Closed)";
    else s.activePath = s.s1Up ? "2 → 1 ≠ 3' → 2' (Open)" : "2 → 3 ≠ 1' → 2' (Open)";

    lamp.setLit(s.lampOn);

    // Highlight active traveler wire in 3D when live
    if (ctx.wireMeshes.w2) {
      ctx.wireMeshes.w2.mat.emissive.setHex(supplyOk && topMatch ? 0x38bdf8 : 0x000000);
      ctx.wireMeshes.w2.mat.emissiveIntensity = supplyOk && topMatch ? 0.65 : 0;
    }
    if (ctx.wireMeshes.w3) {
      ctx.wireMeshes.w3.mat.emissive.setHex(supplyOk && botMatch ? 0xf59e0b : 0x000000);
      ctx.wireMeshes.w3.mat.emissiveIntensity = supplyOk && botMatch ? 0.65 : 0;
    }
  };

  ctx.update = function () {};
  ctx.evaluate();
  return ctx;
};
