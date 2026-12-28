// Shared 3D procedural textures, realistic electrical hardware builders,
// terminal registration, and curved 3D wire routing helpers.

window.ApparatusCommon = (function () {
  const texCache = {};

  function makeWoodTexture(base = "#6d482b", grain = "#4a2e19", planks = 6) {
    const key = base + grain + planks;
    if (texCache[key]) return texCache[key];
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 512);

    const plankH = 512 / planks;
    for (let p = 0; p < planks; p++) {
      const y0 = p * plankH;
      ctx.fillStyle = p % 2 === 0 ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.03)";
      ctx.fillRect(0, y0, 512, plankH);

      ctx.strokeStyle = grain;
      ctx.globalAlpha = 0.25;
      for (let i = 0; i < 18; i++) {
        const y = y0 + (i / 18) * plankH;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(170, y + (Math.sin(i + p) * 5), 340, y - (Math.cos(i) * 5), 512, y);
        ctx.lineWidth = 1 + (i % 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = "#2b190c";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      ctx.lineTo(512, y0);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    texCache[key] = tex;
    return tex;
  }

  function makeMeterDialTexture({ title, unit, min = 0, max = 300, ticks = 6, subLabel = "MI", customLabels = null }) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    // Cream aged instrument dial face
    ctx.fillStyle = "#f4efe2";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle circular border
    ctx.strokeStyle = "#2b2b2b";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 320, 215, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    // Inner arc
    ctx.strokeStyle = "#666";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(256, 320, 175, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    const startA = Math.PI * 1.15;
    const endA = Math.PI * 1.85;
    const totalSub = ticks * 5;
    for (let i = 0; i <= totalSub; i++) {
      const t = i / totalSub;
      const a = startA + t * (endA - startA);
      const isMajor = i % 5 === 0;
      const r1 = isMajor ? 172 : 190;
      const r2 = 214;
      ctx.strokeStyle = "#1a1a1a";
      ctx.lineWidth = isMajor ? 3.5 : 1.5;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * r1, 320 + Math.sin(a) * r1);
      ctx.lineTo(256 + Math.cos(a) * r2, 320 + Math.sin(a) * r2);
      ctx.stroke();

      if (isMajor) {
        const majorIdx = i / 5;
        const label = customLabels ? customLabels[majorIdx] : Math.round(min + (majorIdx / ticks) * (max - min));
        ctx.fillStyle = "#111";
        ctx.font = "bold 24px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(label), 256 + Math.cos(a) * 142, 320 + Math.sin(a) * 142);
      }
    }

    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 36px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(unit, 256, 250);

    ctx.fillStyle = "#475569";
    ctx.font = "bold 20px Segoe UI, sans-serif";
    ctx.fillText(title, 256, 290);
    ctx.fillText(subLabel, 256, 385);

    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  function makeTextSignTexture(line1, line2 = "", bg = "#1c2b21", fg = "#f3e9c8") {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 192;
    const ctx = c.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = "#c99a45";
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = fg;
    ctx.font = "bold 40px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(line1, 256, line2 ? 82 : 108);
    if (line2) {
      ctx.fillStyle = "#d9b468";
      ctx.font = "600 28px Segoe UI, sans-serif";
      ctx.fillText(line2, 256, 136);
    }
    return new THREE.CanvasTexture(c);
  }

  function makeLabelTag(text, bg = "#0f172a", fg = "#fbbf24") {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 72;
    const ctx = c.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 256, 72);
    ctx.strokeStyle = fg;
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, 250, 66);
    ctx.fillStyle = fg;
    ctx.font = "bold 30px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 37);

    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(0.24, 0.068, 1);
    return sp;
  }

  // Register an interactive 3D brass binding post terminal
  function registerTerminal(expCtx, id, label, pos, parent, collarColor = 0xd97706) {
    const group = new THREE.Group();
    group.position.copy(pos);

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.017, 0.019, 0.012, 14),
      new THREE.MeshStandardMaterial({ color: collarColor, roughness: 0.45, metalness: 0.1 })
    );
    collar.position.y = 0.006;
    group.add(collar);

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd9a84e,
      metalness: 0.8,
      roughness: 0.25,
      emissive: 0x000000
    });
    const stud = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.009, 0.024, 12),
      brassMat
    );
    stud.position.y = 0.018;
    group.add(stud);

    const nut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.013, 0.013, 0.01, 6),
      brassMat
    );
    nut.position.y = 0.022;
    group.add(nut);

    // Highlight beacon ring for guided/practice wiring
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.0
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.022, 0.036, 20), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.004;
    group.add(ring);

    // Generous invisible hitbox for easy clicking
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 10, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = 0.016;
    hit.userData = {
      type: "terminal",
      expId: expCtx.id,
      terminalId: id,
      label: label
    };
    group.add(hit);

    parent.add(group);
    expCtx.terminals[id] = {
      id,
      label,
      group,
      hit,
      brassMat,
      ringMat,
      ring,
      localPos: pos.clone(),
      worldTipLocal: new THREE.Vector3(pos.x, pos.y + 0.024, pos.z)
    };
    expCtx.interactiveMeshes.push(hit);
    return expCtx.terminals[id];
  }

  // Create smooth PVC-insulated 3D wire between two terminals (with optional waypoint offsets)
  function createWireMesh(expCtx, wireDef, boardGroup, liftY = 0.032) {
    const tA = expCtx.terminals[wireDef.from];
    const tB = expCtx.terminals[wireDef.to];
    if (!tA || !tB) return null;

    // Use localPos relative to boardGroup directly so wire endpoints never depend on stale parent matrixWorld
    const pA = tA.localPos.clone().add(new THREE.Vector3(0, 0.024, 0));
    const pB = tB.localPos.clone().add(new THREE.Vector3(0, 0.024, 0));

    const mid = pA.clone().lerp(pB, 0.5);
    const dist = pA.distanceTo(pB);
    mid.y = Math.max(pA.y, pB.y) + liftY + Math.min(0.06, dist * 0.09);

    const pts = [pA];
    if (wireDef.via && wireDef.via.length) {
      wireDef.via.forEach(v => pts.push(v.clone()));
    } else {
      const q1 = pA.clone().lerp(mid, 0.55);
      q1.y = Math.max(pA.y, pB.y) + liftY * 0.65;
      const q2 = pB.clone().lerp(mid, 0.55);
      q2.y = Math.max(pA.y, pB.y) + liftY * 0.65;
      pts.push(q1, mid, q2);
    }
    pts.push(pB);

    const curve = new THREE.CatmullRomCurve3(pts);
    const geom = new THREE.TubeGeometry(curve, 28, 0.0055, 8, false);
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(wireDef.color),
      roughness: 0.45,
      metalness: 0.1,
      emissive: new THREE.Color(0x000000)
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.castShadow = true;
    mesh.visible = false; // hidden until connected
    mesh.userData = {
      type: "wire",
      expId: expCtx.id,
      wireId: wireDef.id,
      label: wireDef.label
    };
    boardGroup.add(mesh);

    expCtx.wireMeshes[wireDef.id] = { mesh, mat, curve };
    return mesh;
  }

  // Create classic slanted benchtop analog meter (Voltmeter, Ammeter, Wattmeter)
  function createAnalogPanelMeter(opts) {
    const { title, unit, min = 0, max = 300, ticks = 6, subLabel = "MI", customLabels = null, bodyColor = 0x262930 } = opts;
    const g = new THREE.Group();

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.075, 0.22),
      new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.55, metalness: 0.15 })
    );
    base.position.y = 0.0375;
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    // Slanted top bezel
    const faceGroup = new THREE.Group();
    faceGroup.position.set(0, 0.078, -0.01);
    faceGroup.rotation.x = -0.32;
    g.add(faceGroup);

    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.21, 0.015, 0.16),
      new THREE.MeshStandardMaterial({ color: 0x16181d, roughness: 0.4 })
    );
    faceGroup.add(bezel);

    const dialTex = makeMeterDialTexture({ title, unit, min, max, ticks, subLabel, customLabels });
    const dial = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, 0.135),
      new THREE.MeshBasicMaterial({ map: dialTex })
    );
    dial.rotation.x = -Math.PI / 2;
    dial.position.y = 0.0085;
    faceGroup.add(dial);

    // Pivoting Needle
    const needlePivot = new THREE.Group();
    needlePivot.position.set(0, 0.011, 0.028);
    faceGroup.add(needlePivot);

    const needle = new THREE.Mesh(
      new THREE.BoxGeometry(0.003, 0.002, 0.088),
      new THREE.MeshBasicMaterial({ color: 0xdc2626 })
    );
    needle.position.z = -0.044;
    needlePivot.add(needle);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.009, 0.005, 12),
      new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.5 })
    );
    needlePivot.add(cap);

    // Glass cover
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.185, 0.14),
      new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, roughness: 0.1 })
    );
    glass.rotation.x = -Math.PI / 2;
    glass.position.y = 0.015;
    faceGroup.add(glass);

    // Angle mapping: StartA = Math.PI*1.15 -> left (+0.35*PI from -Z), EndA = Math.PI*1.85 -> right (-0.35*PI)
    function setValue(val) {
      const frac = Math.max(0, Math.min(1, (val - min) / (max - min)));
      const maxAngle = Math.PI * 0.35;
      needlePivot.rotation.y = maxAngle - frac * (maxAngle * 2);
    }
    setValue(min);

    return { group: g, setValue };
  }

  // Create incandescent lamp in holder with live filament & PointLight
  function createIncandescentLamp(labelText = "40W") {
    const g = new THREE.Group();

    const baseHolder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.062, 0.025, 20),
      new THREE.MeshStandardMaterial({ color: 0xdfd9cc, roughness: 0.35 })
    );
    baseHolder.position.y = 0.0125;
    baseHolder.castShadow = true;
    g.add(baseHolder);

    const socketCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.036, 0.04, 18),
      new THREE.MeshStandardMaterial({ color: 0xc2933a, metalness: 0.7, roughness: 0.3 })
    );
    socketCollar.position.y = 0.042;
    g.add(socketCollar);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfff8e7,
      transparent: true,
      opacity: 0.42,
      roughness: 0.12,
      emissive: new THREE.Color(0xffb74d),
      emissiveIntensity: 0
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.048, 20, 16), bulbMat);
    bulb.position.y = 0.102;
    g.add(bulb);

    const filMat = new THREE.MeshBasicMaterial({ color: 0x4b5563 });
    const filament = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.0022, 6, 16), filMat);
    filament.position.y = 0.098;
    g.add(filament);

    const light = new THREE.PointLight(0xffb74d, 0, 1.8, 2);
    light.position.set(0, 0.13, 0);
    g.add(light);

    const tag = makeLabelTag(labelText);
    tag.position.set(0, 0.17, 0);
    tag.scale.set(0.16, 0.045, 1);
    g.add(tag);

    function setLit(isOn, intensity = 1.0) {
      if (isOn) {
        bulbMat.emissiveIntensity = 1.5 * intensity;
        bulbMat.opacity = 0.85;
        filMat.color.setHex(0xfffbeb);
        light.intensity = 1.6 * intensity;
      } else {
        bulbMat.emissiveIntensity = 0;
        bulbMat.opacity = 0.42;
        filMat.color.setHex(0x4b5563);
        light.intensity = 0;
      }
    }

    return { group: g, setLit };
  }

  // Create clickable SPST or SPDT switch module
  function createSwitchModule(expCtx, switchId, labelText, twoWay = false) {
    const g = new THREE.Group();

    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.025, 0.11),
      new THREE.MeshStandardMaterial({ color: 0xe6e1d5, roughness: 0.4 })
    );
    plate.position.y = 0.0125;
    plate.castShadow = true;
    g.add(plate);

    const rockerPivot = new THREE.Group();
    rockerPivot.position.y = 0.028;
    g.add(rockerPivot);

    const rockerMat = new THREE.MeshStandardMaterial({
      color: twoWay ? 0x334155 : 0xf5f5f4,
      roughness: 0.35
    });
    const rocker = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.018, 0.046), rockerMat);
    rocker.userData = {
      type: "switch",
      expId: expCtx.id,
      switchId,
      label: labelText + " (Click to Toggle)"
    };
    rockerPivot.add(rocker);
    expCtx.interactiveMeshes.push(rocker);

    const tag = makeLabelTag(labelText, "#1e293b", "#f8fafc");
    tag.position.set(0, 0.068, 0);
    tag.scale.set(0.15, 0.042, 1);
    g.add(tag);

    function setState(on) {
      rockerPivot.rotation.x = on ? 0.28 : -0.28;
      rockerMat.emissive = new THREE.Color(on ? 0x166534 : 0x000000);
      rockerMat.emissiveIntensity = on ? 0.35 : 0;
    }
    setState(false);

    return { group: g, setState };
  }

  // Create ceramic Kit-Kat Fuse unit
  function createFuseUnit(expCtx) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.03, 0.13),
      new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.35 })
    );
    base.position.y = 0.015;
    base.castShadow = true;
    g.add(base);

    const carrierMat = new THREE.MeshStandardMaterial({ color: 0xd6cfc2, roughness: 0.3 });
    const carrier = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.038, 0.08), carrierMat);
    carrier.position.y = 0.044;
    carrier.castShadow = true;
    carrier.userData = { type: "switch", expId: expCtx.id, switchId: "fuse", label: "Kit-Kat Fuse Carrier (Click to Toggle)" };
    g.add(carrier);
    expCtx.interactiveMeshes.push(carrier);

    const tag = makeLabelTag("FUSE 16A", "#451a03", "#fbbf24");
    tag.position.set(0, 0.09, 0);
    tag.scale.set(0.16, 0.044, 1);
    g.add(tag);

    function setFuseState(ok, inserted = true) {
      carrier.position.y = inserted ? 0.044 : 0.085;
      carrierMat.color.setHex(ok ? 0xd6cfc2 : 0x7f1d1d);
    }

    return { group: g, setFuseState };
  }

  return {
    makeWoodTexture,
    makeMeterDialTexture,
    makeTextSignTexture,
    makeLabelTag,
    registerTerminal,
    createWireMesh,
    createAnalogPanelMeter,
    createIncandescentLamp,
    createSwitchModule,
    createFuseUnit
  };
})();
