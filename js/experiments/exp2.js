// DESK 2 — EXP. 2: Fluorescent Lamp Wiring

window.ExpBuilders = window.ExpBuilders || {};

window.ExpBuilders[2] = function buildExp2(surfaceMount) {
  const ctx = {
    id: 2,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    state: {
      mainsOn: true,
      switchOn: false,
      starterInserted: true,
      phase: "OFF", // OFF | STARTER_GLOW | PREHEAT | KICK | ON
      timer: 0,
      tubeVoltage: 0,
      tubeCurrent: 0,
      lampCondition: "OFF"
    },
    waveform: [],
    history: []
  };

  surfaceMount.add(ctx.boardGroup);

  const boardTex = ApparatusCommon.makeWoodTexture("#865a34", "#543419", 4);
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.03, 0.94),
    new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.65 })
  );
  board.position.y = 0.015;
  board.castShadow = true;
  board.receiveShadow = true;
  ctx.boardGroup.add(board);

  const by = 0.03;

  // 1. Supply Block (Bottom Center-Left)
  const supBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.035, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x1e293b })
  );
  supBox.position.set(0, by + 0.0175, 0.34);
  ctx.boardGroup.add(supBox);
  const supTag = ApparatusCommon.makeLabelTag("1φ 230V 50Hz", "#7f1d1d", "#fecaca");
  supTag.position.set(0, by + 0.075, 0.39);
  supTag.scale.set(0.21, 0.048, 1);
  ctx.boardGroup.add(supTag);

  ApparatusCommon.registerTerminal(ctx, "sup_p", "Supply Phase (P)", new THREE.Vector3(-0.08, by + 0.035, 0.34), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "sup_n", "Supply Neutral (N)", new THREE.Vector3(0.08, by + 0.035, 0.34), ctx.boardGroup, 0x334155);

  // 2. SPST Switch
  const sw = ApparatusCommon.createSwitchModule(ctx, "sw", "Switch (S)");
  sw.group.position.set(-0.36, by, 0.25);
  ctx.boardGroup.add(sw.group);
  ApparatusCommon.registerTerminal(ctx, "sw_in", "Switch Input", new THREE.Vector3(-0.27, by, 0.25), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "sw_out", "Switch Output", new THREE.Vector3(-0.45, by, 0.25), ctx.boardGroup, 0xdc2626);

  // 3. Choke / Ballast (40W, 230V)
  const chokeGroup = new THREE.Group();
  chokeGroup.position.set(-0.56, by, 0.06);
  ctx.boardGroup.add(chokeGroup);

  const core = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.055, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 })
  );
  core.position.y = 0.0275;
  core.castShadow = true;
  chokeGroup.add(core);

  const coil = new THREE.Mesh(
    new THREE.BoxGeometry(0.10, 0.062, 0.095),
    new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.55, roughness: 0.3 })
  );
  coil.position.y = 0.031;
  chokeGroup.add(coil);

  const chkTag = ApparatusCommon.makeLabelTag("CHOKE 40W 230V", "#0f172a", "#38bdf8");
  chkTag.position.set(0, 0.10, 0);
  chkTag.scale.set(0.24, 0.05, 1);
  chokeGroup.add(chkTag);

  ApparatusCommon.registerTerminal(ctx, "chk_in", "Choke Input", new THREE.Vector3(-0.44, by, 0.06), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "chk_out", "Choke Output", new THREE.Vector3(-0.68, by, 0.06), ctx.boardGroup, 0x38bdf8);

  // 4. 4 ft Fluorescent Lamp Fixture + Glass Tube + Filaments
  const fixt = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 0.035, 0.18),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.2 })
  );
  fixt.position.set(0, by + 0.0175, -0.14);
  fixt.castShadow = true;
  ctx.boardGroup.add(fixt);

  // End Holders
  [-0.68, 0.68].forEach(hx => {
    const holder = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.09, 0.07),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    holder.position.set(hx, by + 0.06, -0.14);
    ctx.boardGroup.add(holder);
  });

  // Glass Tube
  const tubeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity: 0.65,
    roughness: 0.18,
    emissive: new THREE.Color(0xe0f2fe),
    emissiveIntensity: 0
  });
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 1.30, 20),
    tubeMat
  );
  tube.rotation.z = Math.PI / 2;
  tube.position.set(0, by + 0.095, -0.14);
  ctx.boardGroup.add(tube);

  // Visible Tungsten Filaments inside Left & Right ends of Tube
  const filMatL = new THREE.MeshBasicMaterial({ color: 0x475569 });
  const filMatR = new THREE.MeshBasicMaterial({ color: 0x475569 });
  const filL = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0025, 6, 12), filMatL);
  filL.position.set(-0.62, by + 0.095, -0.14);
  filL.rotation.y = Math.PI / 2;
  ctx.boardGroup.add(filL);

  const filR = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0025, 6, 12), filMatR);
  filR.position.set(0.62, by + 0.095, -0.14);
  filR.rotation.y = Math.PI / 2;
  ctx.boardGroup.add(filR);

  const tubeLight = new THREE.PointLight(0xe0f2fe, 0, 2.8, 2);
  tubeLight.position.set(0, by + 0.18, -0.14);
  ctx.boardGroup.add(tubeLight);

  const tubeTag = ApparatusCommon.makeLabelTag("40W FLUORESCENT TUBE", "#1e293b", "#e0f2fe");
  tubeTag.position.set(0, by + 0.175, -0.14);
  tubeTag.scale.set(0.30, 0.055, 1);
  ctx.boardGroup.add(tubeTag);

  // Tube Filament Terminals (outer A, inner B on left & right)
  ApparatusCommon.registerTerminal(ctx, "f1_a", "Left Filament Pin A (from Choke)", new THREE.Vector3(-0.74, by, -0.10), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "f1_b", "Left Filament Pin B (to Starter)", new THREE.Vector3(-0.74, by, -0.19), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "f2_b", "Right Filament Pin B (from Starter)", new THREE.Vector3(0.74, by, -0.19), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "f2_a", "Right Filament Pin A (to Neutral)", new THREE.Vector3(0.74, by, -0.10), ctx.boardGroup, 0x334155);

  // 5. Glow Starter (Top Center, removable!)
  const starterBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.025, 18),
    new THREE.MeshStandardMaterial({ color: 0x334155 })
  );
  starterBase.position.set(0, by + 0.0125, -0.34);
  ctx.boardGroup.add(starterBase);

  const starterGroup = new THREE.Group();
  starterGroup.position.set(0, by + 0.025, -0.34);
  ctx.boardGroup.add(starterGroup);

  const stCan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, 0.055, 18),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
  );
  stCan.position.y = 0.0275;
  stCan.userData = { type: "switch", expId: 2, switchId: "starter", label: "Starter (Click to Remove / Insert)" };
  starterGroup.add(stCan);
  ctx.interactiveMeshes.push(stCan);

  const stGlowMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
  const stGlow = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 10), stGlowMat);
  stGlow.position.y = 0.056;
  starterGroup.add(stGlow);

  const stTag = ApparatusCommon.makeLabelTag("STARTER", "#451a03", "#fcd34d");
  stTag.position.set(0, by + 0.125, -0.34);
  stTag.scale.set(0.16, 0.045, 1);
  ctx.boardGroup.add(stTag);

  ApparatusCommon.registerTerminal(ctx, "st_1", "Starter Terminal 1", new THREE.Vector3(-0.07, by, -0.34), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "st_2", "Starter Terminal 2", new THREE.Vector3(0.07, by, -0.34), ctx.boardGroup, 0xf59e0b);

  // Create Wires
  const wires = MANUAL_DATA[2].wires;
  wires.forEach((w, idx) => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.026 + (idx % 2) * 0.01);
  });

  function hasWire(id) {
    return ctx.connectedWires.has(id);
  }

  ctx.isCircuitComplete = function () {
    return ctx.connectedWires.size === wires.length;
  };

  ctx.toggleSwitch = function (switchId) {
    if (switchId === "sw") {
      ctx.state.switchOn = !ctx.state.switchOn;
      if (!ctx.state.switchOn) {
        ctx.state.phase = "OFF";
        ctx.state.timer = 0;
      } else {
        ctx.state.timer = 0;
      }
    }
    if (switchId === "starter") {
      ctx.state.starterInserted = !ctx.state.starterInserted;
    }
    ctx.evaluate();
  };

  ctx.evaluate = function () {
    sw.setState(ctx.state.switchOn);
    starterGroup.position.y = ctx.state.starterInserted ? by + 0.025 : by + 0.11;
    starterGroup.position.x = ctx.state.starterInserted ? 0 : 0.14;

    const mainPath = ctx.state.mainsOn && ctx.state.switchOn &&
      hasWire("w1") && hasWire("w2") && hasWire("w3") && hasWire("w6");
    const starterPath = mainPath && ctx.state.starterInserted && hasWire("w4") && hasWire("w5");

    if (!mainPath) {
      ctx.state.phase = "OFF";
      ctx.state.timer = 0;
      ctx.state.lampCondition = "OFF";
      ctx.state.tubeVoltage = 0;
      ctx.state.tubeCurrent = 0;
    } else if (ctx.state.phase === "OFF") {
      if (starterPath) {
        ctx.state.phase = "STARTER_GLOW";
        ctx.state.timer = 0;
      } else {
        // Without starter inserted at startup, tube cannot ignite!
        ctx.state.lampCondition = "Cannot Start (Starter missing/open)";
        ctx.state.tubeVoltage = 230;
        ctx.state.tubeCurrent = 0;
      }
    }
  };

  ctx.update = function (dt) {
    const s = ctx.state;
    const mainPath = s.mainsOn && s.switchOn &&
      hasWire("w1") && hasWire("w2") && hasWire("w3") && hasWire("w6");
    const starterPath = mainPath && s.starterInserted && hasWire("w4") && hasWire("w5");

    if (mainPath && s.phase !== "OFF") {
      s.timer += dt;
      if (s.phase === "STARTER_GLOW") {
        s.lampCondition = "Starting: Argon Glow in Starter";
        s.tubeVoltage = 230;
        s.tubeCurrent = 0.02;
        if (s.timer > 0.75) s.phase = "PREHEAT";
      } else if (s.phase === "PREHEAT") {
        if (!starterPath) {
          s.phase = "OFF";
        } else {
          s.lampCondition = "Pre-heating Tube Filaments";
          s.tubeVoltage = 18;
          s.tubeCurrent = 0.58;
          if (s.timer > 1.75) s.phase = "KICK";
        }
      } else if (s.phase === "KICK") {
        s.lampCondition = "Choke ~1000V Inductive Kick!";
        s.tubeVoltage = 980;
        s.tubeCurrent = 0.45;
        if (s.timer > 2.05) s.phase = "ON";
      } else if (s.phase === "ON") {
        // Notice: Even if starter is removed NOW, tube stays ON! (Viva Q4!)
        s.lampCondition = s.starterInserted ? "ON (Steady Glow)" : "ON (Starter Removed — Still Lit!)";
        s.tubeVoltage = 110;
        s.tubeCurrent = 0.36;
      }
    } else {
      s.phase = "OFF";
    }

    // Visual effects matching phase
    if (s.phase === "STARTER_GLOW") {
      stGlowMat.color.setHex(0xfb923c);
      filMatL.color.setHex(0x475569);
      filMatR.color.setHex(0x475569);
      tubeMat.emissiveIntensity = 0;
      tubeLight.intensity = 0;
    } else if (s.phase === "PREHEAT") {
      stGlowMat.color.setHex(0x1e293b);
      filMatL.color.setHex(0xff6b00);
      filMatR.color.setHex(0xff6b00);
      tubeMat.emissiveIntensity = 0.15;
      tubeLight.intensity = 0.25;
    } else if (s.phase === "KICK") {
      stGlowMat.color.setHex(0xfef08a);
      const flick = Math.random() > 0.4 ? 1.8 : 0.2;
      tubeMat.emissiveIntensity = flick;
      tubeLight.intensity = flick * 1.4;
    } else if (s.phase === "ON") {
      stGlowMat.color.setHex(0x1e293b);
      filMatL.color.setHex(0xffedd5);
      filMatR.color.setHex(0xffedd5);
      tubeMat.emissiveIntensity = 1.45;
      tubeMat.opacity = 0.94;
      tubeLight.intensity = 2.0;
    } else {
      stGlowMat.color.setHex(0x1e293b);
      filMatL.color.setHex(0x475569);
      filMatR.color.setHex(0x475569);
      tubeMat.emissiveIntensity = 0;
      tubeMat.opacity = 0.65;
      tubeLight.intensity = 0;
    }

    // Push rolling waveform sample
    if (ctx.waveform.length === 0 || s.timer > 0) {
      s._sampleAcc = (s._sampleAcc || 0) + dt;
      if (s._sampleAcc >= 0.08) {
        s._sampleAcc = 0;
        ctx.waveform.push({ v: s.tubeVoltage, i: s.tubeCurrent, phase: s.phase });
        if (ctx.waveform.length > 60) ctx.waveform.shift();
      }
    }
  };

  ctx.evaluate();
  return ctx;
};
