// Main Three.js Application:
// - Main Entrance Lobby with 2 Interactive Doors (Electrical Lab & Electronics Lab)
// - Electrical Lab Classroom (GE23123, Desks 1-5)
// - Electronics Lab Classroom (GE23122, Desks 1-6)
// - Smooth Door Swing + Camera Fly-To, OrbitControls, 3D Raycasting, & Animation Loop

(function () {
  if (typeof THREE === "undefined" || typeof THREE.OrbitControls === "undefined") {
    const banner = document.getElementById("classroom-banner");
    if (banner) {
      banner.innerHTML = `<div class="banner-content" style="color:#fca5a5;">⚠️ Could not load Three.js from CDN. Please ensure you have internet access when opening index.html, then refresh.</div>`;
    }
    return;
  }

  const container = document.getElementById("canvas-container");
  const tooltip = document.getElementById("hover-tooltip");

  // 1. Scene, Camera, Renderer
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x16191e);
  scene.fog = new THREE.FogExp2(0x16191e, 0.030);

  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.05, 45);
  camera.position.set(0, 2.2, 4.2);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minDistance = 0.55;
  controls.maxDistance = 12.0;
  controls.target.set(0, 1.45, -2.5);

  // 2. Warm Vintage Classroom Lighting
  const hemi = new THREE.HemisphereLight(0xfff4d9, 0x3b2d22, 0.85);
  scene.add(hemi);

  const sunLight = new THREE.DirectionalLight(0xffe8bd, 1.15);
  sunLight.position.set(-6.5, 4.0, 1.5);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 0.5;
  sunLight.shadow.camera.far = 18;
  sunLight.shadow.camera.left = -7;
  sunLight.shadow.camera.right = 7;
  sunLight.shadow.camera.top = 6;
  sunLight.shadow.camera.bottom = -6;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  const fillLight = new THREE.DirectionalLight(0xcbd5e1, 0.35);
  fillLight.position.set(4, 3.5, 4);
  scene.add(fillLight);

  // 3. Build Lobby + Both Classrooms & Mount All Experiments
  const lobby = LobbyBuilder.buildLobby(scene);
  const elecClassroom = ClassroomBuilder.buildClassroom(scene);
  const eceClassroom = EceClassroomBuilder.buildClassroom(scene);

  const elecContexts = {};
  for (let id = 1; id <= 5; id++) {
    elecContexts[id] = window.ExpBuilders[id](elecClassroom.desks[id].surfaceMount);
  }

  const eceContexts = {};
  for (let id = 1; id <= 6; id++) {
    eceContexts[id] = window.EceExpBuilders[id](eceClassroom.desks[id].surfaceMount);
  }

  // Camera Presets
  const LOBBY_PRESET = {
    pos: new THREE.Vector3(0, 2.05, 3.9),
    target: new THREE.Vector3(0, 1.45, -2.5)
  };

  const ELEC_CAMERA_PRESETS = {
    0: { pos: new THREE.Vector3(0, 3.45, 5.15), target: new THREE.Vector3(0, 1.12, -1.1) },
    1: { pos: new THREE.Vector3(-3.35, 2.02, -0.15), target: new THREE.Vector3(-3.35, 0.86, -1.62) },
    2: { pos: new THREE.Vector3(0.24, 2.02, -0.15), target: new THREE.Vector3(0.24, 0.86, -1.62) },
    3: { pos: new THREE.Vector3(3.84, 2.02, -0.15), target: new THREE.Vector3(3.84, 0.86, -1.62) },
    4: { pos: new THREE.Vector3(-1.66, 2.02, 3.45), target: new THREE.Vector3(-1.66, 0.86, 1.98) },
    5: { pos: new THREE.Vector3(2.14, 2.02, 3.45), target: new THREE.Vector3(2.14, 0.86, 1.98) }
  };

  const ECE_CAMERA_PRESETS = {
    0: { pos: new THREE.Vector3(0, 3.45, 5.15), target: new THREE.Vector3(0, 1.12, -1.1) },
    1: { pos: new THREE.Vector3(-3.60, 2.02, -0.15), target: new THREE.Vector3(-3.60, 0.86, -1.62) },
    2: { pos: new THREE.Vector3(0.00, 2.02, -0.15), target: new THREE.Vector3(0.00, 0.86, -1.62) },
    3: { pos: new THREE.Vector3(3.60, 2.02, -0.15), target: new THREE.Vector3(3.60, 0.86, -1.62) },
    4: { pos: new THREE.Vector3(-3.60, 2.02, 3.45), target: new THREE.Vector3(-3.60, 0.86, 1.98) },
    5: { pos: new THREE.Vector3(0.00, 2.02, 3.45), target: new THREE.Vector3(0.00, 0.86, 1.98) },
    6: { pos: new THREE.Vector3(3.60, 2.02, 3.45), target: new THREE.Vector3(3.60, 0.86, 1.98) }
  };

  let activeLab = "lobby"; // "lobby" | "electrical" | "electronics"
  let activeDesk = 0;
  let camAnim = null;
  let doorAnim = null;

  function applyVisibility() {
    lobby.root.visible = activeLab === "lobby";
    elecClassroom.root.visible = activeLab === "electrical";
    eceClassroom.root.visible = activeLab === "electronics";
  }
  applyVisibility();

  function enterLabDirect(lab) {
    activeLab = lab;
    activeDesk = 0;
    doorAnim = null;
    applyVisibility();

    const preset = lab === "lobby"
      ? LOBBY_PRESET
      : (lab === "electrical" ? ELEC_CAMERA_PRESETS[0] : ECE_CAMERA_PRESETS[0]);

    camAnim = {
      startPos: camera.position.clone(),
      endPos: preset.pos.clone(),
      startTarget: controls.target.clone(),
      endTarget: preset.target.clone(),
      t: 0
    };

    if (lab === "lobby") {
      lobby.resetDoors();
    }
    LabUI.setActiveLab(lab);
  }

  function enterLabViaDoor(lab) {
    if (activeLab !== "lobby") {
      enterLabDirect(lab);
      return;
    }
    const doorObj = lobby.doors[lab];
    if (!doorObj) {
      enterLabDirect(lab);
      return;
    }
    // Swing door open & glide camera towards doorway, then switch into the lab
    const dx = doorObj.cfg.x;
    doorAnim = {
      lab,
      doorObj,
      t: 0
    };
    camAnim = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(dx, 1.55, -2.05),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(dx, 1.35, -3.8),
      t: 0
    };
  }

  function flyToDesk(deskId) {
    if (activeLab === "lobby") return;
    activeDesk = deskId;
    const presets = activeLab === "electrical" ? ELEC_CAMERA_PRESETS : ECE_CAMERA_PRESETS;
    const preset = presets[deskId] || presets[0];
    camAnim = {
      startPos: camera.position.clone(),
      endPos: preset.pos.clone(),
      startTarget: controls.target.clone(),
      endTarget: preset.target.clone(),
      t: 0
    };
    LabUI.setActiveDesk(deskId);
  }

  function resetCamera() {
    if (activeLab === "lobby") {
      enterLabDirect("lobby");
    } else {
      flyToDesk(activeDesk);
    }
  }

  // Initialize UI
  LabUI.init(
    {
      electrical: { contexts: elecContexts, manual: MANUAL_DATA },
      electronics: { contexts: eceContexts, manual: ELECTRONICS_MANUAL_DATA }
    },
    enterLabViaDoor,
    flyToDesk,
    resetCamera
  );
  LabUI.setActiveLab("lobby");

  // 4. Raycasting for Hover Tooltips & Clicks (Doors, Desks, Terminals, Switches)
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  function getInteractables() {
    if (activeLab === "lobby") {
      return lobby.clickableDoors;
    }
    const classroom = activeLab === "electrical" ? elecClassroom : eceClassroom;
    const contexts = activeLab === "electrical" ? elecContexts : eceContexts;
    if (activeDesk === 0) {
      return classroom.clickableDesks;
    }
    const ctx = contexts[activeDesk];
    return [...(ctx ? ctx.interactiveMeshes : []), ...classroom.clickableDesks];
  }

  function updatePointer(ev) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
  }

  renderer.domElement.addEventListener("pointerdown", ev => {
    downPos = { x: ev.clientX, y: ev.clientY };
    if (!doorAnim) camAnim = null;
  });

  renderer.domElement.addEventListener("pointermove", ev => {
    updatePointer(ev);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(getInteractables(), false);

    if (hits.length > 0) {
      const hitObj = hits[0].object;
      const ud = hitObj.userData;
      if (ud.type === "desk" && ud.expId === activeDesk) {
        tooltip.classList.add("hidden");
        renderer.domElement.style.cursor = "grab";
        return;
      }
      renderer.domElement.style.cursor = "pointer";
      tooltip.textContent = ud.label || "";
      tooltip.style.left = `${ev.clientX + 14}px`;
      tooltip.style.top = `${ev.clientY + 14}px`;
      tooltip.classList.remove("hidden");
    } else {
      renderer.domElement.style.cursor = "grab";
      tooltip.classList.add("hidden");
    }
  });

  renderer.domElement.addEventListener("pointerup", ev => {
    const moveDist = Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y);
    if (moveDist > 6 || doorAnim) return;

    updatePointer(ev);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(getInteractables(), false);
    if (hits.length === 0) return;

    const ud = hits[0].object.userData;
    if (ud.type === "door") {
      enterLabViaDoor(ud.lab);
    } else if (ud.type === "terminal") {
      LabUI.handleTerminalClick(ud.expId, ud.terminalId);
    } else if (ud.type === "switch") {
      const contexts = activeLab === "electrical" ? elecContexts : eceContexts;
      const ctx = contexts[ud.expId];
      if (ctx) {
        ctx.toggleSwitch(ud.switchId);
        LabUI.renderOperateControls();
        LabUI.drawGraphs();
      }
    } else if (ud.type === "desk" && ud.expId !== activeDesk) {
      flyToDesk(ud.expId);
    }
  });

  // 5. Resize Handling
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // 6. Main Animation Loop
  let lastTime = performance.now();
  let graphTickAcc = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // Ceiling fan rotation in active classroom
    if (activeLab === "electrical") {
      elecClassroom.ceilingFans.forEach((fan, idx) => {
        fan.rotation.y += (1.8 + idx * 0.25) * dt;
      });
    } else if (activeLab === "electronics") {
      eceClassroom.ceilingFans.forEach((fan, idx) => {
        fan.rotation.y += (1.8 + idx * 0.25) * dt;
      });
    }

    // Door swing animation when entering a lab
    if (doorAnim) {
      doorAnim.t += dt * 1.45;
      const ease = 1 - Math.pow(1 - Math.min(1, doorAnim.t), 3);
      doorAnim.doorObj.hingePivot.rotation.y = -1.35 * ease;
      if (doorAnim.t >= 1) {
        const targetLab = doorAnim.lab;
        doorAnim = null;
        enterLabDirect(targetLab);
        // Snap camera immediately to overview start then ease slightly
        camera.position.set(0, 3.2, 5.4);
        controls.target.set(0, 1.12, -1.1);
      }
    }

    // Smooth camera fly-to interpolation
    if (camAnim) {
      camAnim.t += dt * 2.1;
      const ease = 1 - Math.pow(1 - Math.min(1, camAnim.t), 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (camAnim.t >= 1) camAnim = null;
    }

    // Pulse terminal highlight rings gently
    const pulseScale = 1 + 0.16 * Math.sin(now * 0.006);
    if (activeLab !== "lobby" && activeDesk > 0) {
      const contexts = activeLab === "electrical" ? elecContexts : eceContexts;
      const ctx = contexts[activeDesk];
      if (ctx) {
        Object.values(ctx.terminals).forEach(t => {
          if (t.ringMat.opacity > 0.05) {
            t.ring.scale.set(pulseScale, pulseScale, 1);
          }
        });
      }
    }

    // Update experiments in active lab
    if (activeLab === "electrical") {
      for (let id = 1; id <= 5; id++) elecContexts[id].update(dt);
      if (activeDesk > 0) {
        LabUI.updateLiveMeters();
        if (activeDesk === 2 && elecContexts[2].state.phase !== "OFF") {
          graphTickAcc += dt;
          if (graphTickAcc > 0.15) {
            graphTickAcc = 0;
            LabUI.drawGraphs();
          }
        }
      }
    } else if (activeLab === "electronics") {
      for (let id = 1; id <= 6; id++) eceContexts[id].update(dt);
      if (activeDesk > 0) {
        LabUI.updateLiveMeters();
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
})();
