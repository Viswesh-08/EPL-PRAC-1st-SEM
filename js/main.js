// Main Three.js Application: Old Classroom Scene, Smooth Camera Fly-To,
// OrbitControls, 3D Raycasting (Desks, Terminals, Switches), & Animation Loop.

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
  scene.fog = new THREE.FogExp2(0x16191e, 0.032);

  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.05, 45);
  camera.position.set(0, 3.4, 5.1);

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
  controls.maxDistance = 11.5;
  controls.target.set(0, 1.1, -1.2);

  // 2. Warm Old-Classroom Lighting
  const hemi = new THREE.HemisphereLight(0xfff4d9, 0x3b2d22, 0.85);
  scene.add(hemi);

  // Afternoon Sunlight coming through Left Wall Windows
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

  // 3. Build Old Classroom & Mount All 5 Real 3D Apparatuses
  const classroom = ClassroomBuilder.buildClassroom(scene);
  const expContexts = {};
  for (let id = 1; id <= 5; id++) {
    expContexts[id] = window.ExpBuilders[id](classroom.desks[id].surfaceMount);
  }

  // Camera Presets (Classroom Overview + Desks 1..5)
  const CAMERA_PRESETS = {
    0: { pos: new THREE.Vector3(0, 3.45, 5.15), target: new THREE.Vector3(0, 1.12, -1.1) },
    1: { pos: new THREE.Vector3(-3.35, 2.02, -0.15), target: new THREE.Vector3(-3.35, 0.86, -1.62) },
    2: { pos: new THREE.Vector3(0.24, 2.02, -0.15), target: new THREE.Vector3(0.24, 0.86, -1.62) },
    3: { pos: new THREE.Vector3(3.84, 2.02, -0.15), target: new THREE.Vector3(3.84, 0.86, -1.62) },
    4: { pos: new THREE.Vector3(-1.66, 2.02, 3.45), target: new THREE.Vector3(-1.66, 0.86, 1.98) },
    5: { pos: new THREE.Vector3(2.14, 2.02, 3.45), target: new THREE.Vector3(2.14, 0.86, 1.98) }
  };

  let activeDesk = 0;
  let camAnim = null;

  function flyToDesk(deskId) {
    activeDesk = deskId;
    const preset = CAMERA_PRESETS[deskId] || CAMERA_PRESETS[0];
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
    flyToDesk(activeDesk);
  }

  // Initialize UI
  LabUI.init(expContexts, flyToDesk, resetCamera);

  // 4. Raycasting for Hover Tooltips & Clicks (Terminals, Switches, Desks)
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  function getInteractables() {
    if (activeDesk === 0) {
      return classroom.clickableDesks;
    }
    const ctx = expContexts[activeDesk];
    // Include active desk apparatus interactables + other desks so user can switch desks by clicking
    return [...ctx.interactiveMeshes, ...classroom.clickableDesks];
  }

  function updatePointer(ev) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
  }

  renderer.domElement.addEventListener("pointerdown", ev => {
    downPos = { x: ev.clientX, y: ev.clientY };
    // Cancel camera fly if user grabs orbit
    camAnim = null;
  });

  renderer.domElement.addEventListener("pointermove", ev => {
    updatePointer(ev);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(getInteractables(), false);

    if (hits.length > 0) {
      const hitObj = hits[0].object;
      const ud = hitObj.userData;
      // In active desk mode, ignore clicking the currently focused desk slab itself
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
    if (moveDist > 6) return; // user was orbiting, not clicking

    updatePointer(ev);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(getInteractables(), false);
    if (hits.length === 0) return;

    const ud = hits[0].object.userData;
    if (ud.type === "terminal") {
      LabUI.handleTerminalClick(ud.expId, ud.terminalId);
    } else if (ud.type === "switch") {
      const ctx = expContexts[ud.expId];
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

    // Gentle classroom ceiling fan rotation
    classroom.ceilingFans.forEach((fan, idx) => {
      fan.rotation.y += (1.8 + idx * 0.25) * dt;
    });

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
    if (activeDesk > 0 && expContexts[activeDesk]) {
      Object.values(expContexts[activeDesk].terminals).forEach(t => {
        if (t.ringMat.opacity > 0.05) {
          t.ring.scale.set(pulseScale, pulseScale, 1);
        }
      });
    }

    // Update all 5 experiments (energy meter disc, fluorescent startup, Megger crank)
    for (let id = 1; id <= 5; id++) {
      expContexts[id].update(dt);
    }

    // Live UI readout updates for active desk
    if (activeDesk > 0) {
      LabUI.updateLiveMeters();
      if (activeDesk === 2 && expContexts[2].state.phase !== "OFF") {
        graphTickAcc += dt;
        if (graphTickAcc > 0.15) {
          graphTickAcc = 0;
          LabUI.drawGraphs();
        }
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
})();
