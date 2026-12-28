// ECE DESK 4 — EXP. 4: Generation of Clock Signal (IC 555 Timer in Astable Mode)

window.EceExpBuilders = window.EceExpBuilders || {};

window.EceExpBuilders[4] = function buildEceExp4(surfaceMount) {
  const ctx = {
    id: 4,
    boardGroup: new THREE.Group(),
    terminals: {},
    wireMeshes: {},
    interactiveMeshes: [],
    connectedWires: new Set(),
    state: {
      powerOn: true,
      r1KOhm: 1.0,  // 1 kΩ
      r2KOhm: 10.0, // 10 kΩ
      capUF: 0.1,   // 0.1 µF
      tonMs: 0.759,
      toffMs: 0.690,
      periodMs: 1.449,
      freqHz: 690.1,
      ampV: 5.0,
      blinkAcc: 0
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

  // 1. +5V Regulated Power Supply (Left)
  const ps = EceCommon.createPowerSupply("+5V DC SUPPLY", "+5.0 V");
  ps.group.position.set(-0.62, by, -0.14);
  ctx.boardGroup.add(ps.group);

  const pwrSw = ApparatusCommon.createSwitchModule(ctx, "power", "5V POWER");
  pwrSw.group.position.set(-0.62, by, 0.20);
  ctx.boardGroup.add(pwrSw.group);

  ApparatusCommon.registerTerminal(ctx, "ps_vcc", "+5V VCC", new THREE.Vector3(-0.56, by + 0.02, 0.02), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "ps_gnd", "0V GND", new THREE.Vector3(-0.66, by + 0.02, 0.02), ctx.boardGroup, 0x334155);

  // 2. Breadboard with IC 555, R1, R2, C, and Clock Pulse LED (Center)
  const bb = EceCommon.createBreadboard(0.52, 0.34);
  bb.position.set(-0.12, by, 0.02);
  ctx.boardGroup.add(bb);

  const ic555 = EceCommon.createDipIC(8, "IC 555");
  ic555.group.position.set(-0.14, by + 0.022, 0.02);
  ctx.boardGroup.add(ic555.group);

  const clkLed = EceCommon.createLED(0x22c55e, "CLK");
  clkLed.group.position.set(0.05, by + 0.022, 0.02);
  ctx.boardGroup.add(clkLed.group);

  ApparatusCommon.registerTerminal(ctx, "ic_p8", "IC 555 Pin 8 & 4 (+5V)", new THREE.Vector3(-0.14, by + 0.022, -0.10), ctx.boardGroup, 0xdc2626);
  ApparatusCommon.registerTerminal(ctx, "ic_p1", "IC 555 Pin 1 (GND)", new THREE.Vector3(-0.14, by + 0.022, 0.14), ctx.boardGroup, 0x334155);
  ApparatusCommon.registerTerminal(ctx, "ic_p7", "IC 555 Pin 7 (Disch.)", new THREE.Vector3(-0.24, by + 0.022, -0.02), ctx.boardGroup, 0xf59e0b);
  ApparatusCommon.registerTerminal(ctx, "ic_p6", "IC 555 Pin 6 (Thresh.)", new THREE.Vector3(-0.24, by + 0.022, 0.06), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "ic_p2", "IC 555 Pin 2 (Cap.)", new THREE.Vector3(-0.02, by + 0.022, 0.10), ctx.boardGroup, 0x38bdf8);
  ApparatusCommon.registerTerminal(ctx, "ic_p3", "IC 555 Pin 3 (Output)", new THREE.Vector3(0.02, by + 0.022, -0.06), ctx.boardGroup, 0x22c55e);

  // 3. Dual-Trace CRO (Right)
  const cro = EceCommon.createCRO("CRO (CH1: CLK, CH2: CAP)");
  cro.group.position.set(0.46, by, -0.02);
  ctx.boardGroup.add(cro.group);

  ApparatusCommon.registerTerminal(ctx, "cro_ch1", "CRO CH1 (Pin 3 Out)", new THREE.Vector3(0.32, by + 0.04, 0.16), ctx.boardGroup, 0x22c55e);
  ApparatusCommon.registerTerminal(ctx, "cro_ch2", "CRO CH2 (Pin 2 Cap)", new THREE.Vector3(0.42, by + 0.04, 0.16), ctx.boardGroup, 0x38bdf8);

  ELECTRONICS_MANUAL_DATA[4].wires.forEach(w => {
    ApparatusCommon.createWireMesh(ctx, w, ctx.boardGroup, 0.032);
  });

  function isCircuitComplete() {
    return ELECTRONICS_MANUAL_DATA[4].wires.every(w => ctx.connectedWires.has(w.id));
  }

  function evaluate() {
    const s = ctx.state;
    pwrSw.setState(s.powerOn);
    ps.setDisplay("+5.0 V", s.powerOn);

    // Ton = 0.69 * (R1 + R2) * C  (with R in kOhm, C in uF -> ms directly!)
    s.tonMs = +(0.69 * (s.r1KOhm + s.r2KOhm) * s.capUF).toFixed(3);
    s.toffMs = +(0.69 * s.r2KOhm * s.capUF).toFixed(3);
    s.periodMs = +(s.tonMs + s.toffMs).toFixed(3);
    s.freqHz = +(1000 / s.periodMs).toFixed(1);
    s.ampV = s.powerOn && isCircuitComplete() ? 5.0 : 0.0;

    const wired = isCircuitComplete();
    cro.drawScreen((c2d, w, h) => {
      if (!s.powerOn || !wired) {
        c2d.strokeStyle = "#22c55e";
        c2d.lineWidth = 2;
        c2d.beginPath(); c2d.moveTo(0, h / 2); c2d.lineTo(w, h / 2); c2d.stroke();
        c2d.fillStyle = "#86efac";
        c2d.font = "bold 15px Consolas, monospace";
        c2d.fillText(s.powerOn ? "CONNECT WIRES TO VIEW CLOCK" : "SUPPLY OFF", 16, 28);
        return;
      }

      // Draw ~2.5 cycles across width
      const totalMs = s.periodMs * 2.5;
      const duty = s.tonMs / s.periodMs;

      // CH1: Square wave (Top half, green)
      c2d.strokeStyle = "#4ade80";
      c2d.lineWidth = 3;
      c2d.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const t = (x / w) * totalMs;
        const phase = (t % s.periodMs) / s.periodMs;
        const isHigh = phase < duty;
        const y = isHigh ? 64 : 156;
        if (x === 0) c2d.moveTo(x, y);
        else c2d.lineTo(x, y);
      }
      c2d.stroke();

      // CH2: Capacitor exponential charge/discharge (Bottom half, cyan) between 1/3 VCC and 2/3 VCC
      c2d.strokeStyle = "#38bdf8";
      c2d.lineWidth = 2.5;
      c2d.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const t = (x / w) * totalMs;
        const phase = (t % s.periodMs) / s.periodMs;
        let vNorm;
        if (phase < duty) {
          const p = phase / duty;
          vNorm = 0.33 + 0.34 * (1 - Math.exp(-2.6 * p)) / (1 - Math.exp(-2.6));
        } else {
          const p = (phase - duty) / (1 - duty);
          vNorm = 0.67 - 0.34 * (1 - Math.exp(-2.6 * p)) / (1 - Math.exp(-2.6));
        }
        const y = 345 - vNorm * 145;
        if (x === 0) c2d.moveTo(x, y);
        else c2d.lineTo(x, y);
      }
      c2d.stroke();

      c2d.fillStyle = "#bbf7d0";
      c2d.font = "bold 14px Consolas, monospace";
      c2d.fillText(`CH1 CLK: f=${s.freqHz}Hz  Ton=${s.tonMs}ms  Toff=${s.toffMs}ms`, 12, 22);
      c2d.fillStyle = "#7dd3fc";
      c2d.fillText(`CH2 CAP: 1/3 Vcc ↔ 2/3 Vcc`, 12, 212);
    });
  }

  function toggleSwitch(switchId) {
    if (switchId === "power") ctx.state.powerOn = !ctx.state.powerOn;
    evaluate();
  }

  function update(dt) {
    const s = ctx.state;
    if (s.powerOn && isCircuitComplete()) {
      s.blinkAcc += dt;
      // Visual pulse blink at visible rate
      const visualPeriod = Math.max(0.25, Math.min(1.5, s.periodMs * 0.4));
      const phase = (s.blinkAcc % visualPeriod) / visualPeriod;
      clkLed.setOn(phase < (s.tonMs / s.periodMs));
    } else {
      clkLed.setOn(false);
    }
  }

  ctx.isCircuitComplete = isCircuitComplete;
  ctx.evaluate = evaluate;
  ctx.toggleSwitch = toggleSwitch;
  ctx.update = update;
  evaluate();

  return ctx;
};
