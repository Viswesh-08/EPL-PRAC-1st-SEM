// Builds the Main Entrance Lobby with Two Interactive Doors:
// Left Door -> Electrical Lab (GE23123)
// Right Door -> Electronics Lab (GE23122)

window.LobbyBuilder = (function () {
  function makeDoorPlaqueTexture(title, subtitle, accentColor = "#f5d061") {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 192;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#16211c";
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = accentColor;
    ctx.font = "bold 42px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(title, 256, 84);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 24px Segoe UI, sans-serif";
    ctx.fillText(subtitle, 256, 138);

    return new THREE.CanvasTexture(c);
  }

  function makeHallSignTexture() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 256;
    const ctx = c.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 1024, 256);
    grad.addColorStop(0, "#1a2f24");
    grad.addColorStop(1, "#122119");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 256);

    ctx.strokeStyle = "#d4a853";
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, 1004, 236);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 38px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("RAJALAKSHMI ENGINEERING COLLEGE", 512, 78);

    ctx.fillStyle = "#f5d061";
    ctx.font = "bold 32px Segoe UI, sans-serif";
    ctx.fillText("ENGINEERING PRACTICES LABORATORY", 512, 134);

    ctx.fillStyle = "#9ae6b4";
    ctx.font = "24px Segoe UI, sans-serif";
    ctx.fillText("Click either Laboratory Door below to enter and perform experiments", 512, 194);

    return new THREE.CanvasTexture(c);
  }

  function buildLobby(scene) {
    const root = new THREE.Group();
    scene.add(root);

    // Same warm vintage wood floor & plaster walls as the labs
    const floorTex = ApparatusCommon.makeWoodTexture("#5d3e27", "#362011", 8);
    floorTex.repeat.set(5, 4);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 9.0),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.78 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    root.add(floor);

    const plasterMat = new THREE.MeshStandardMaterial({ color: 0xd8cbb2, roughness: 0.9 });
    const wainscotTex = ApparatusCommon.makeWoodTexture("#4f331e", "#311d0f", 8);
    wainscotTex.repeat.set(4, 1);
    const wainscotMat = new THREE.MeshStandardMaterial({ map: wainscotTex, roughness: 0.75 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x3b2313, roughness: 0.7 });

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

      const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, 0.09), trimMat);
      rail.position.set(0, -h / 2 + 1.16, 0.03);
      wg.add(rail);
      root.add(wg);
    }

    addWall(11.5, 4.3, 0, 2.15, -3.4, 0);             // Front wall with 2 doors
    addWall(11.5, 4.3, 0, 2.15, 5.2, Math.PI);        // Back wall
    addWall(9.0, 4.3, -5.7, 2.15, 0.9, Math.PI / 2);  // Left wall
    addWall(9.0, 4.3, 5.7, 2.15, 0.9, -Math.PI / 2);  // Right wall

    // Ceiling & beams
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 9.0),
      new THREE.MeshStandardMaterial({ color: 0xc9beaa, roughness: 0.95 })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 4.3, 0.9);
    root.add(ceiling);

    [-2.8, 0, 2.8].forEach(bx => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 8.8), trimMat);
      beam.position.set(bx, 4.18, 0.9);
      root.add(beam);
    });

    // Overhead Main Hall Signboard
    const signFrame = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 1.05, 0.08),
      trimMat
    );
    signFrame.position.set(0, 3.42, -3.34);
    root.add(signFrame);

    const signFace = new THREE.Mesh(
      new THREE.PlaneGeometry(4.42, 0.92),
      new THREE.MeshBasicMaterial({ map: makeHallSignTexture() })
    );
    signFace.position.set(0, 3.42, -3.29);
    root.add(signFace);

    // Pendant lamps in hallway
    [[-1.85, -1.6], [1.85, -1.6], [0, 0.8]].forEach(([lx, lz]) => {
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

    // Helper to build each interactive laboratory door
    const clickableDoors = [];
    const doors = {};

    function createLabDoor(cfg) {
      const doorGroup = new THREE.Group();
      doorGroup.position.set(cfg.x, 0, -3.32);

      // Dark recess behind door so opening it reveals depth
      const recess = new THREE.Mesh(
        new THREE.PlaneGeometry(1.36, 2.32),
        new THREE.MeshBasicMaterial({ color: 0x0b0f14 })
      );
      recess.position.set(0, 1.16, -0.05);
      doorGroup.add(recess);

      // Outer wooden frame
      const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.46, 0.16), trimMat);
      frameLeft.position.set(-0.74, 1.23, 0.02);
      doorGroup.add(frameLeft);

      const frameRight = frameLeft.clone();
      frameRight.position.x = 0.74;
      doorGroup.add(frameRight);

      const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.14, 0.18), trimMat);
      frameTop.position.set(0, 2.39, 0.02);
      doorGroup.add(frameTop);

      // Hinged Door Leaf Pivot (hinged on left edge x = -0.68)
      const hingePivot = new THREE.Group();
      hingePivot.position.set(-0.68, 0, 0.02);
      doorGroup.add(hingePivot);

      const leafTex = ApparatusCommon.makeWoodTexture("#6b3f22", "#3e210e", 4);
      const leafMat = new THREE.MeshStandardMaterial({ map: leafTex, roughness: 0.62 });
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.36, 2.32, 0.07), leafMat);
      leaf.position.set(0.68, 1.16, 0);
      leaf.castShadow = true;
      leaf.receiveShadow = true;
      leaf.userData = {
        type: "door",
        lab: cfg.lab,
        label: cfg.hoverLabel
      };
      hingePivot.add(leaf);
      clickableDoors.push(leaf);

      // Upper Frosted Glass Window in Door
      const glassMat = new THREE.MeshStandardMaterial({
        color: cfg.glassTint,
        emissive: cfg.glassTint,
        emissiveIntensity: 0.18,
        roughness: 0.25,
        metalness: 0.1
      });
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.68, 0.08), glassMat);
      glass.position.set(0.68, 1.72, 0);
      glass.userData = leaf.userData;
      hingePivot.add(glass);
      clickableDoors.push(glass);

      // Decorative recessed lower wood panel
      const lowerPanel = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.86, 0.09),
        new THREE.MeshStandardMaterial({ color: 0x4b2a14, roughness: 0.7 })
      );
      lowerPanel.position.set(0.68, 0.68, 0);
      lowerPanel.userData = leaf.userData;
      hingePivot.add(lowerPanel);
      clickableDoors.push(lowerPanel);

      // Brass Door Handle & Lock Plate
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xe6b85c, metalness: 0.85, roughness: 0.22 });
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.09), brassMat);
      plate.position.set(1.22, 1.05, 0);
      hingePivot.add(plate);

      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 12), brassMat);
      handle.rotation.z = Math.PI / 2;
      handle.position.set(1.16, 1.08, 0.07);
      hingePivot.add(handle);

      // Plaque on Door (below window)
      const plaqueTex = makeDoorPlaqueTexture(cfg.title, cfg.subtitle, cfg.accent);
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(0.96, 0.36),
        new THREE.MeshBasicMaterial({ map: plaqueTex })
      );
      plaque.position.set(0.68, 1.24, 0.045);
      plaque.userData = leaf.userData;
      hingePivot.add(plaque);
      clickableDoors.push(plaque);

      // Welcome Floor Mat in front of each door
      const mat = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 0.015, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x1e242b, roughness: 0.92 })
      );
      mat.position.set(0, 0.008, 0.55);
      mat.receiveShadow = true;
      doorGroup.add(mat);

      root.add(doorGroup);
      doors[cfg.lab] = {
        cfg,
        doorGroup,
        hingePivot,
        openAngle: 0
      };
    }

    createLabDoor({
      lab: "electrical",
      x: -1.85,
      title: "ELECTRICAL LAB",
      subtitle: "GE23123 • EEE Dept (Exp 1–5)",
      accent: "#f5d061",
      glassTint: 0xfef3c7,
      hoverLabel: "Click to Enter Electrical Lab (GE23123 — 5 Experiments)"
    });

    createLabDoor({
      lab: "electronics",
      x: 1.85,
      title: "ELECTRONICS LAB",
      subtitle: "GE23122 • ECE Dept (Exp 1–6)",
      accent: "#38bdf8",
      glassTint: 0xe0f2fe,
      hoverLabel: "Click to Enter Electronics Lab (GE23122 — 6 Experiments)"
    });

    function resetDoors() {
      Object.values(doors).forEach(d => {
        d.openAngle = 0;
        d.hingePivot.rotation.y = 0;
      });
    }

    return { root, doors, clickableDoors, resetDoors };
  }

  return { buildLobby };
})();
