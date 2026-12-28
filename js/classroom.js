// Builds the Old EEE Engineering Practices Lab Classroom with 5 Vintage Wooden Desks

window.ClassroomBuilder = (function () {
  function makeChalkboardTexture() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext("2d");

    // Dusty slate green chalkboard
    const grad = ctx.createLinearGradient(0, 0, 1024, 512);
    grad.addColorStop(0, "#1c3328");
    grad.addColorStop(0.5, "#233d30");
    grad.addColorStop(1, "#182c22");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle chalk dust clouds
    for (let i = 0; i < 45; i++) {
      ctx.fillStyle = "rgba(255,255,255,0.015)";
      ctx.beginPath();
      ctx.arc((i * 97) % 1024, (i * 173) % 512, 35 + (i % 40), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(244, 244, 232, 0.92)";
    ctx.font = "bold 34px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("RAJALAKSHMI ENGINEERING COLLEGE — DEPT. OF EEE", 512, 72);

    ctx.fillStyle = "#f5d061";
    ctx.font = "bold 28px Segoe UI, sans-serif";
    ctx.fillText("ENGINEERING PRACTICES LABORATORY (GE23123)", 512, 118);

    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(90, 142);
    ctx.lineTo(934, 142);
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(235, 242, 238, 0.9)";
    ctx.font = "24px Segoe UI, sans-serif";
    const lines = [
      "Desk 1 : Residential House Wiring (Energy Meter, Fuse, Lamps, Socket)",
      "Desk 2 : Fluorescent Lamp Wiring (40W Tube, Choke, Starter)",
      "Desk 3 : Staircase Wiring (2-Way SPDT Control)",
      "Desk 4 : Measurement of V, I, Power & cosφ in RL Circuit",
      "Desk 5 : Measurement of Earth / Insulation Resistance (Megger)"
    ];
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, 96, 198 + idx * 46);
    });

    ctx.fillStyle = "#9ae6b4";
    ctx.font = "italic 22px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Safety First: Always switch ON/OFF on Phase (P) • Keep Variac at 0V before switching", 512, 466);

    return new THREE.CanvasTexture(c);
  }

  function makeSafetyPosterTexture() {
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#f2e8cf";
    ctx.fillRect(0, 0, 384, 512);
    ctx.strokeStyle = "#991b1b";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, 364, 492);

    ctx.fillStyle = "#991b1b";
    ctx.fillRect(20, 20, 344, 68);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 26px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("LAB SAFETY RULES", 192, 64);

    ctx.fillStyle = "#1f2937";
    ctx.textAlign = "left";
    ctx.font = "bold 19px Segoe UI, sans-serif";
    const rules = [
      "1. Switch OFF mains before",
      "   changing any wire.",
      "2. Stand on dry rubber mat.",
      "3. Remove fuse carrier while",
      "   working on live panel.",
      "4. Switch must always be on",
      "   Phase (Live) wire.",
      "5. Never throw water on an",
      "   electrical fire.",
      "6. Use insulated tools only."
    ];
    rules.forEach((r, i) => ctx.fillText(r, 32, 132 + i * 34));
    return new THREE.CanvasTexture(c);
  }

  function buildClassroom(scene) {
    const root = new THREE.Group();
    scene.add(root);

    const floorTex = ApparatusCommon.makeWoodTexture("#5d3e27", "#362011", 10);
    floorTex.repeat.set(6, 5);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(14.5, 11.5),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.78 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    root.add(floor);

    // Walls
    const plasterMat = new THREE.MeshStandardMaterial({ color: 0xd8cbb2, roughness: 0.9 });
    const wainscotTex = ApparatusCommon.makeWoodTexture("#4f331e", "#311d0f", 8);
    wainscotTex.repeat.set(5, 1);
    const wainscotMat = new THREE.MeshStandardMaterial({ map: wainscotTex, roughness: 0.75 });

    function addWall(w, h, x, y, z, rotY) {
      const wg = new THREE.Group();
      wg.position.set(x, y, z);
      wg.rotation.y = rotY;
      const upper = new THREE.Mesh(new THREE.PlaneGeometry(w, h), plasterMat);
      upper.receiveShadow = true;
      wg.add(upper);

      const lower = new THREE.Mesh(new THREE.BoxGeometry(w, 1.15, 0.06), wainscotMat);
      lower.position.set(0, -h / 2 + 0.575, 0.02);
      lower.receiveShadow = true;
      wg.add(lower);

      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(w, 0.07, 0.09),
        new THREE.MeshStandardMaterial({ color: 0x3b2313, roughness: 0.7 })
      );
      rail.position.set(0, -h / 2 + 1.16, 0.03);
      wg.add(rail);
      root.add(wg);
    }

    addWall(14.5, 4.3, 0, 2.15, -5.6, 0);              // Front wall
    addWall(14.5, 4.3, 0, 2.15, 5.6, Math.PI);         // Back wall
    addWall(11.5, 4.3, -7.2, 2.15, 0, Math.PI / 2);    // Left wall (windows)
    addWall(11.5, 4.3, 7.2, 2.15, 0, -Math.PI / 2);    // Right wall

    // Ceiling & vintage timber beams
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(14.5, 11.5),
      new THREE.MeshStandardMaterial({ color: 0xc9beaa, roughness: 0.95 })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 4.3;
    root.add(ceiling);

    const beamMat = new THREE.MeshStandardMaterial({ color: 0x3e2514, roughness: 0.8 });
    [-3.6, 0, 3.6].forEach(bx => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 11.4), beamMat);
      beam.position.set(bx, 4.18, 0);
      root.add(beam);
    });

    // Front Chalkboard
    const chalkFrame = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 2.25, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x3c2312, roughness: 0.7 })
    );
    chalkFrame.position.set(-0.3, 2.35, -5.54);
    root.add(chalkFrame);

    const chalkBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(5.32, 2.0),
      new THREE.MeshStandardMaterial({ map: makeChalkboardTexture(), roughness: 0.85 })
    );
    chalkBoard.position.set(-0.3, 2.35, -5.49);
    root.add(chalkBoard);

    // Safety Precautions Poster on Front Right Wall
    const posterFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 1.54, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x3c2312, roughness: 0.65 })
    );
    posterFrame.position.set(3.8, 2.35, -5.55);
    root.add(posterFrame);

    const poster = new THREE.Mesh(
      new THREE.PlaneGeometry(1.06, 1.42),
      new THREE.MeshStandardMaterial({ map: makeSafetyPosterTexture(), roughness: 0.7 })
    );
    poster.position.set(3.8, 2.35, -5.52);
    root.add(poster);

    // Teacher's Front Podium
    const podium = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1.05, 0.65),
      wainscotMat
    );
    podium.position.set(-4.6, 0.525, -4.3);
    podium.castShadow = true;
    podium.receiveShadow = true;
    root.add(podium);

    // 3 Tall Vintage Windows on Left Wall
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x3b2415, roughness: 0.7 });
    const glassMat = new THREE.MeshBasicMaterial({ color: 0xfff3d1 });
    [-2.8, 0.2, 3.2].forEach(wz => {
      const win = new THREE.Group();
      win.position.set(-7.14, 2.45, wz);
      win.rotation.y = Math.PI / 2;

      const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 2.1), glassMat);
      win.add(pane);

      const outer = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.08, 0.08), frameMat);
      outer.position.y = 1.05;
      win.add(outer);
      const sill = outer.clone();
      sill.position.y = -1.05;
      win.add(sill);

      [-0.87, 0, 0.87].forEach(mx => {
        const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.1, 0.07), frameMat);
        mullion.position.x = mx;
        win.add(mullion);
      });
      [-0.35, 0.35].forEach(hy => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.04, 0.06), frameMat);
        bar.position.y = hy;
        win.add(bar);
      });
      root.add(win);
    });

    // Two Vintage Ceiling Fans (animated in main loop)
    const ceilingFans = [];
    [-2.2, 2.2].forEach(fx => {
      const fan = new THREE.Group();
      fan.position.set(fx, 4.15, 0.2);

      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 0.55, 10),
        new THREE.MeshStandardMaterial({ color: 0x2c2c2c, metalness: 0.6 })
      );
      rod.position.y = -0.27;
      fan.add(rod);

      const motor = new THREE.Group();
      motor.position.y = -0.56;
      fan.add(motor);

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.1, 18),
        new THREE.MeshStandardMaterial({ color: 0x3f2e21, metalness: 0.3, roughness: 0.5 })
      );
      motor.add(hub);

      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, 0.015, 0.14),
          new THREE.MeshStandardMaterial({ color: 0x5c432d, roughness: 0.6 })
        );
        const angle = (b * Math.PI * 2) / 3;
        blade.position.set(Math.cos(angle) * 0.42, 0, Math.sin(angle) * 0.42);
        blade.rotation.y = -angle;
        blade.rotation.x = 0.12;
        motor.add(blade);
      }
      root.add(fan);
      ceilingFans.push(motor);
    });

    // Hanging vintage pendant lamps
    [[-3.6, -1.6], [0, -1.6], [3.6, -1.6], [-1.9, 2.0], [1.9, 2.0]].forEach(([lx, lz]) => {
      const cord = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.01, 0.9, 8),
        new THREE.MeshStandardMaterial({ color: 0x1a1a1a })
      );
      cord.position.set(lx, 3.85, lz);
      root.add(cord);

      const shade = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.16, 16, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x264134, side: THREE.DoubleSide, roughness: 0.4 })
      );
      shade.position.set(lx, 3.36, lz);
      root.add(shade);

      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.05, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffefc2 })
      );
      bulb.position.set(lx, 3.31, lz);
      root.add(bulb);
    });

    // 5 Vintage Laboratory Workbenches (Desks 1 to 5)
    const deskPositions = [
      { id: 1, x: -3.6, z: -1.6, title: "DESK 1", sub: "House Wiring" },
      { id: 2, x: 0.0, z: -1.6, title: "DESK 2", sub: "Fluorescent Lamp" },
      { id: 3, x: 3.6, z: -1.6, title: "DESK 3", sub: "Staircase Wiring" },
      { id: 4, x: -1.9, z: 2.0, title: "DESK 4", sub: "RL Circuit" },
      { id: 5, x: 1.9, z: 2.0, title: "DESK 5", sub: "Megger Testing" }
    ];

    const deskTopTex = ApparatusCommon.makeWoodTexture("#784d2c", "#472914", 5);
    const deskTopMat = new THREE.MeshStandardMaterial({ map: deskTopTex, roughness: 0.62 });
    const legMat = new THREE.MeshStandardMaterial({ color: 0x4b2d18, roughness: 0.78 });
    const rubberMat = new THREE.MeshStandardMaterial({ color: 0x1e242b, roughness: 0.92 });

    const desks = {};
    const clickableDesks = [];

    deskPositions.forEach(cfg => {
      const deskGroup = new THREE.Group();
      deskGroup.position.set(cfg.x, 0, cfg.z);

      // Desk surface (y = 0.80m top surface)
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.06, 1.16), deskTopMat);
      top.position.y = 0.77;
      top.castShadow = true;
      top.receiveShadow = true;
      top.userData = { type: "desk", expId: cfg.id, label: `Click to focus ${cfg.title}: ${cfg.sub}` };
      deskGroup.add(top);
      clickableDesks.push(top);

      // Apron frame
      const apron = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.11, 1.02), legMat);
      apron.position.y = 0.69;
      deskGroup.add(apron);

      // 4 sturdy legs
      [[-0.86, -0.46], [0.86, -0.46], [-0.86, 0.46], [0.86, 0.46]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.74, 0.075), legMat);
        leg.position.set(lx, 0.37, lz);
        leg.castShadow = true;
        deskGroup.add(leg);
      });

      // Rubber safety mat on floor in front of desk (students stand here!)
      const mat = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.015, 0.72), rubberMat);
      mat.position.set(0, 0.008, 0.92);
      mat.receiveShadow = true;
      deskGroup.add(mat);

      // Vintage wooden lab stool behind mat
      const stool = new THREE.Group();
      stool.position.set(0.55, 0, 1.02);
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 16), deskTopMat);
      seat.position.y = 0.48;
      seat.castShadow = true;
      stool.add(seat);
      [[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]].forEach(([sx, sz]) => {
        const sleg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.016, 0.47, 8), legMat);
        sleg.position.set(sx, 0.235, sz);
        stool.add(sleg);
      });
      deskGroup.add(stool);

      // Front Brass Desk Plaque
      const plaqueTex = ApparatusCommon.makeTextSignTexture(cfg.title, cfg.sub, "#17251d", "#f5d061");
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(0.56, 0.21),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaque.position.set(0, 0.67, 0.59);
      plaque.userData = { type: "desk", expId: cfg.id, label: `Focus ${cfg.title}: ${cfg.sub}` };
      deskGroup.add(plaque);
      clickableDesks.push(plaque);

      // Back plaque (visible when viewing from front)
      const backPlaque = plaque.clone();
      backPlaque.rotation.y = Math.PI;
      backPlaque.position.set(0, 0.67, -0.59);
      deskGroup.add(backPlaque);

      // Apparatus Mount Anchor at exact top surface (y = 0.80m)
      const surfaceMount = new THREE.Group();
      surfaceMount.position.set(0, 0.80, 0);
      deskGroup.add(surfaceMount);

      root.add(deskGroup);
      desks[cfg.id] = { cfg, deskGroup, surfaceMount };
    });

    return { root, desks, clickableDesks, ceilingFans };
  }

  return { buildClassroom };
})();
