// ECE DESK 5 — EXP. 5: Soldering & Desoldering Practice on General Purpose PCB

window.EceExpBuilders = window.EceExpBuilders || {};

window.EceExpBuilders[5] = function buildEceExp5(surfaceMount) {
  const ctx = {
    id: 5,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    state: {
      ironHeated: true,
      ironTempC: 350,
      solderedCount: 0,
      joints: {
        R1: true,
        R2: true,
        R3: false,
        R4: false,
        C1: false,
        C2: false
      },
      lastAction: "Ready — Click components or Operate buttons to Solder/Desolder"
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

  // 1. General Purpose PCB Board (Center)
  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.018, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.55 })
  );
  pcb.position.set(-0.08, by + 0.009, 0.02);
  pcb.castShadow = true;
  pcb.receiveShadow = true;
  ctx.boardGroup.add(pcb);

  const pcbTag = ApparatusCommon.makeLabelTag("GENERAL PURPOSE PCB", "#0f172a", "#4ade80");
  pcbTag.position.set(-0.08, by + 0.08, -0.26);
  pcbTag.scale.set(0.28, 0.05, 1);
  ctx.boardGroup.add(pcbTag);

  // Copper Pads & Components (R1..R4, C1..C2)
  const padMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.3 });
  const solderMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.15 });

  const compDefs = [
    { key: "R1", type: "R", x: -0.26, z: -0.08, label: "R1 (10kΩ)" },
    { key: "R2", type: "R", x: -0.06, z: -0.08, label: "R2 (10kΩ)" },
    { key: "C1", type: "C", x:  0.12, z: -0.08, label: "C1 (0.01µF)" },
    { key: "R3", type: "R", x: -0.26, z:  0.10, label: "R3 (10kΩ)" },
    { key: "R4", type: "R", x: -0.06, z:  0.10, label: "R4 (10kΩ)" },
    { key: "C2", type: "C", x:  0.12, z:  0.10, label: "C2 (0.01µF)" }
  ];

  const jointMeshes = {};
  compDefs.forEach(cd => {
    const cg = new THREE.Group();
    cg.position.set(cd.x, by + 0.018, cd.z);
    ctx.boardGroup.add(cg);

    // Copper pads
    [-0.045, 0.045].forEach(px => {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.003, 14), padMat);
      pad.position.set(px, 0.002, 0);
      cg.add(pad);
    });

    // Shiny solder fillet cones
    const s1 = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.014, 14), solderMat);
    s1.position.set(-0.045, 0.009, 0);
    const s2 = s1.clone();
    s2.position.set(0.045, 0.009, 0);
    cg.add(s1, s2);

    // Component body
    let body;
    if (cd.type === "R") {
      body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.056, 14),
        new THREE.MeshStandardMaterial({ color: 0xd6b88d, roughness: 0.5 })
      );
      body.rotation.z = Math.PI / 2;
      body.position.y = 0.022;
    } else {
      body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, 0.012, 16),
        new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.4 })
      );
      body.rotation.x = Math.PI / 2;
      body.position.y = 0.024;
    }
    body.userData = { type: "switch", expId: 5, switchId: cd.key, label: `${cd.label} (Click to Solder / Desolder)` };
    cg.add(body);
    ctx.interactiveMeshes.push(body);

    const lbl = ApparatusCommon.makeLabelTag(cd.key, "#0f172a", "#fde047");
    lbl.position.set(0, 0.055, 0);
    lbl.scale.set(0.09, 0.032, 1);
    cg.add(lbl);

    jointMeshes[cd.key] = { body, s1, s2 };
  });

  // Register PCB track terminals for wiring trainer
  ApparatusCommon.registerTerminal(ctx, "pcb_r1a", "R1 Pad", new THREE.Vector3(-0.215, by + 0.02, -0.08), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "pcb_r2a", "R2 In Pad", new THREE.Vector3(-0.105, by + 0.02, -0.08), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "pcb_r2b", "R2 Out Pad", new THREE.Vector3(-0.015, by + 0.02, -0.08), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "pcb_c1a", "C1 Pad", new THREE.Vector3(0.075, by + 0.02, -0.08), ctx.boardGroup, 0x38bdf8);

  ApparatusCommon.registerTerminal(ctx, "pcb_r3a", "R3 Pad", new THREE.Vector3(-0.215, by + 0.02, 0.10), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "pcb_r4a", "R4 In Pad", new THREE.Vector3(-0.105, by + 0.02, 0.10), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "pcb_r4b", "R4 Out Pad", new THREE.Vector3(-0.015, by + 0.02, 0.10), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "pcb_c2a", "C2 Pad", new THREE.Vector3(0.075, by + 0.02, 0.10), ctx.boardGroup, 0x38bdf8);

  // 2. Soldering Iron & Stand (Right)
  const standGroup = new THREE.Group();
  standGroup.position.set(0.50, by, 0.0);
  ctx.boardGroup.add(standGroup);

  const standBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.025, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.5, metalness: 0.4 })
  );
  standBase.position.y = 0.0125;
  standBase.castShadow = true;
  standGroup.add(standBase);

  const ironPivot = new THREE.Group();
  ironPivot.position.set(0, 0.10, 0);
  ironPivot.rotation.x = -0.45;
  standGroup.add(ironPivot);

  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.016, 0.16, 14),
    new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 })
  );
  handle.position.y = 0.08;
  ironPivot.add(handle);

  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.007, 0.007, 0.11, 12),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 })
  );
  barrel.position.y = -0.055;
  ironPivot.add(barrel);

  const tipMat = new THREE.MeshStandardMaterial({
    color: 0xd1d5db,
    metalness: 0.8,
    roughness: 0.25,
    emissive: 0xff6b00,
    emissiveIntensity: 0.7
  });
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.007, 0.035, 12), tipMat);
  tip.rotation.x = Math.PI;
  tip.position.y = -0.125;
  ironPivot.add(tip);

  const ironTag = ApparatusCommon.makeLabelTag("35W SOLDERING IRON", "#0f172a", "#fb923c");
  ironTag.position.set(0, 0.26, 0);
  ironTag.scale.set(0.24, 0.05, 1);
  standGroup.add(ironTag);

  // Solder Wire Spool (Back Left)
  const spool = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.07, 18),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7, roughness: 0.3 })
  );
  spool.position.set(-0.62, by + 0.035, -0.16);
  spool.castShadow = true;
  ctx.boardGroup.add(spool);
  const spoolTag = ApparatusCommon.makeLabelTag("60/40 SOLDER", "#0f172a", "#e2e8f0");
  spoolTag.position.set(-0.62, by + 0.10, -0.16);
  spoolTag.scale.set(0.18, 0.045, 1);
  ctx.boardGroup.add(spoolTag);

  ELECTRONICS_MANUAL_DATA[5].wires.forEach(w => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.016);
  });

  function isCircuitComplete() {
    return ELECTRONICS_MANUAL_DATA[5].wires.every(w => ctx.connectedWires.has(w.id));
  }

  function evaluate() {
    const s = ctx.state;
    tipMat.emissiveIntensity = s.ironHeated ? 0.75 : 0.0;
    s.ironTempC = s.ironHeated ? 350 : 28;

    let count = 0;
    Object.entries(s.joints).forEach(([k, isSoldered]) => {
      const jm = jointMeshes[k];
      if (!jm) return;
      jm.s1.visible = isSoldered;
      jm.s2.visible = isSoldered;
      jm.body.position.y = isSoldered ? 0.022 : 0.045; // lifted slightly when desoldered
      if (isSoldered) count++;
    });
    s.solderedCount = count;
  }

  function toggleSwitch(switchId) {
    if (switchId === "iron") {
      ctx.state.ironHeated = !ctx.state.ironHeated;
    } else if (ctx.state.joints.hasOwnProperty(switchId)) {
      if (!ctx.state.ironHeated) {
        ctx.state.lastAction = "Heat the Soldering Iron first before soldering/desoldering!";
        return;
      }
      ctx.state.joints[switchId] = !ctx.state.joints[switchId];
      ctx.state.lastAction = ctx.state.joints[switchId]
        ? `Soldered ${switchId} cleanly with 60/40 solder.`
        : `Desoldered & removed ${switchId} using heated tip.`;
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
