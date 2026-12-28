// Shared 3D Electronics Apparatus Builders:
// CRO / DSO with live CRT CanvasTexture, Solderless Breadboard, DC Power Supply, DIP ICs, LEDs.

window.EceCommon = (function () {
  function createCRO(title = "CRO 30 MHz") {
    const g = new THREE.Group();

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.28, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x3b4252, roughness: 0.45, metalness: 0.15 })
    );
    body.position.y = 0.14;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Front face bezel
    const face = new THREE.Mesh(
      new THREE.BoxGeometry(0.44, 0.26, 0.02),
      new THREE.MeshStandardMaterial({ color: 0xd8dee9, roughness: 0.5 })
    );
    face.position.set(0, 0.14, 0.168);
    g.add(face);

    // Live CRT Canvas Screen
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 384;
    const ctx = canvas.getContext("2d");
    const tex = new THREE.CanvasTexture(canvas);

    const screenBezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.19, 0.015),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3 })
    );
    screenBezel.position.set(-0.08, 0.15, 0.176);
    g.add(screenBezel);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.21, 0.16),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    screen.position.set(-0.08, 0.15, 0.185);
    g.add(screen);

    // Control Knobs on right side of CRO
    const knobMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.4 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 });
    [
      [0.08, 0.21], [0.16, 0.21],
      [0.08, 0.14], [0.16, 0.14],
      [0.08, 0.07], [0.16, 0.07]
    ].forEach(([kx, ky]) => {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.024, 14), knobMat);
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, ky, 0.188);
      g.add(knob);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.026, 12), capMat);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(kx, ky, 0.189);
      g.add(cap);
    });

    const tag = ApparatusCommon.makeLabelTag(title, "#0f172a", "#4ade80");
    tag.position.set(0, 0.31, 0.08);
    tag.scale.set(0.24, 0.055, 1);
    g.add(tag);

    function drawScreen(drawCallback) {
      ctx.fillStyle = "#041b11";
      ctx.fillRect(0, 0, 512, 384);

      // Graticule Grid (10 cols x 8 rows)
      ctx.strokeStyle = "rgba(74, 222, 128, 0.22)";
      ctx.lineWidth = 1;
      for (let c = 0; c <= 10; c++) {
        const x = (c / 10) * 512;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 384);
        ctx.stroke();
      }
      for (let r = 0; r <= 8; r++) {
        const y = (r / 8) * 384;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
      }
      // Center axes
      ctx.strokeStyle = "rgba(74, 222, 128, 0.48)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 192);
      ctx.lineTo(512, 192);
      ctx.moveTo(256, 0);
      ctx.lineTo(256, 384);
      ctx.stroke();

      if (drawCallback) drawCallback(ctx, 512, 384);
      tex.needsUpdate = true;
    }

    drawScreen(null);
    return { group: g, drawScreen };
  }

  function createBreadboard(w = 0.46, d = 0.28) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 320;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, 0, 512, 320);

    // Power rails
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(24, 22); ctx.lineTo(488, 22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, 298); ctx.lineTo(488, 298); ctx.stroke();

    ctx.strokeStyle = "#2563eb";
    ctx.beginPath(); ctx.moveTo(24, 42); ctx.lineTo(488, 42); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24, 278); ctx.lineTo(488, 278); ctx.stroke();

    // Center IC trench
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(18, 152, 476, 16);

    // Tie point grid
    ctx.fillStyle = "#334155";
    for (let x = 28; x <= 484; x += 14) {
      for (let y = 66; y <= 140; y += 14) {
        ctx.fillRect(x - 2, y - 2, 4, 4);
      }
      for (let y = 180; y <= 254; y += 14) {
        ctx.fillRect(x - 2, y - 2, 4, 4);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.022, d),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 })
    );
    mesh.position.y = 0.011;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }

  function createPowerSupply(title = "DC SUPPLY +5V", voltageText = "+5.0 V") {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.16, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.2 })
    );
    body.position.y = 0.08;
    body.castShadow = true;
    g.add(body);

    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);

    function setDisplay(txt, isOn = true) {
      ctx.fillStyle = "#090d14";
      ctx.fillRect(0, 0, 256, 128);
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, 248, 120);
      ctx.fillStyle = isOn ? "#ef4444" : "#3f3f46";
      ctx.font = "bold 44px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(isOn ? txt : "OFF", 128, 66);
      tex.needsUpdate = true;
    }
    setDisplay(voltageText, true);

    const disp = new THREE.Mesh(
      new THREE.PlaneGeometry(0.16, 0.075),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    disp.position.set(0, 0.105, 0.112);
    g.add(disp);

    const tag = ApparatusCommon.makeLabelTag(title, "#1e293b", "#f8fafc");
    tag.position.set(0, 0.19, 0);
    tag.scale.set(0.20, 0.048, 1);
    g.add(tag);

    return { group: g, setDisplay };
  }

  function createDipIC(pins = 14, labelText = "IC 7408") {
    const g = new THREE.Group();
    const len = pins <= 8 ? 0.055 : 0.095;
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(len, 0.016, 0.042),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 })
    );
    body.position.y = 0.012;
    body.castShadow = true;
    g.add(body);

    const half = pins / 2;
    const pinMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.85, roughness: 0.25 });
    for (let i = 0; i < half; i++) {
      const px = -len / 2 + 0.008 + (i / Math.max(1, half - 1)) * (len - 0.016);
      [-0.024, 0.024].forEach(pz => {
        const pin = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.016, 0.005), pinMat);
        pin.position.set(px, 0.008, pz);
        g.add(pin);
      });
    }

    const tag = ApparatusCommon.makeLabelTag(labelText, "#0f172a", "#facc15");
    tag.position.set(0, 0.045, 0);
    tag.scale.set(0.14, 0.038, 1);
    g.add(tag);
    return { group: g, tag };
  }

  function createLED(colorHex = 0x22c55e, labelText = "Y") {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.02, 0.01, 14),
      new THREE.MeshStandardMaterial({ color: 0x1f2937 })
    );
    base.position.y = 0.005;
    g.add(base);

    const domeMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.05,
      transparent: true,
      opacity: 0.78,
      roughness: 0.2
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.015, 14, 12), domeMat);
    dome.position.y = 0.018;
    g.add(dome);

    const tag = ApparatusCommon.makeLabelTag(labelText, "#0f172a", "#f8fafc");
    tag.position.set(0, 0.05, 0);
    tag.scale.set(0.10, 0.034, 1);
    g.add(tag);

    function setOn(on) {
      domeMat.emissiveIntensity = on ? 1.8 : 0.05;
      domeMat.opacity = on ? 1.0 : 0.65;
    }

    return { group: g, setOn };
  }

  return {
    createCRO,
    createBreadboard,
    createPowerSupply,
    createDipIC,
    createLED
  };
})();
