/**
 * Interactive 3D Neural Embedding Constellation for Abinash Selvam's portfolio hero.
 * Uses native ES module CDN loading (zero build step) with graceful static SVG fallback,
 * IntersectionObserver offscreen pausing, pixel-ratio capping, and reduced-motion support.
 */

const THREE_ESM_URL = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const SYSTEM_NODES = [
  {
    id: "ml-pipeline",
    label: "ML Pipeline",
    targetId: "project-ml-fastapi",
    color: 0x60a5fa,
    position: [-1.45, 0.92, 0.45],
    fallback: { left: "26%", top: "30%" },
  },
  {
    id: "nifty-regime",
    label: "Nifty Regime",
    targetId: "project-nifty-regime",
    color: 0x38bdf8,
    position: [1.38, 0.85, -0.22],
    fallback: { left: "73%", top: "28%" },
  },
  {
    id: "rag-evals",
    label: "RAG & Evals",
    targetId: "project-rag-eval",
    color: 0xa78bfa,
    position: [-1.25, -0.98, 0.32],
    fallback: { left: "28%", top: "73%" },
  },
  {
    id: "ai-automation",
    label: "AI Automation",
    targetId: "project-doc-pipeline",
    color: 0x4ade80,
    position: [1.32, -0.88, 0.55],
    fallback: { left: "72%", top: "72%" },
  },
];

const PALETTE_COLORS = [0x60a5fa, 0x38bdf8, 0xa78bfa];

function supportsWebGL() {
  try {
    const probe = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (probe.getContext("webgl2") || probe.getContext("webgl") || probe.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/** Deterministic PRNG keeps constellation layout balanced on every load. */
function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function createGlowTexture(THREE) {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.28, "rgba(255, 255, 255, 0.85)");
  grad.addColorStop(0.65, "rgba(255, 255, 255, 0.2)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function navigateToProject(targetId) {
  const card = document.getElementById(targetId);
  if (!card) return;
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.classList.remove("is-highlighted");
  // Force reflow so rapid consecutive clicks replay the pulse animation cleanly.
  void card.offsetWidth;
  card.classList.add("is-highlighted");
  window.clearTimeout(card._highlightTimer);
  card._highlightTimer = window.setTimeout(() => {
    card.classList.remove("is-highlighted");
  }, 1800);
}

function initHeroConstellation() {
  const hero = document.getElementById("home");
  const stage = document.getElementById("hero-stage");
  const layer3d = document.getElementById("hero-3d-layer");
  const fallbackSvg = document.getElementById("hero-fallback-svg");
  const tooltipContainer = document.getElementById("hero-tooltips");
  const toggleBtn = document.getElementById("scene-toggle");

  if (!hero || !stage || !layer3d || !fallbackSvg || !tooltipContainer || !toggleBtn) return;

  const pillMap = new Map();
  tooltipContainer.querySelectorAll(".system-node-pill").forEach((btn) => {
    const id = btn.dataset.nodeId;
    if (id) pillMap.set(id, btn);
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      if (targetId) navigateToProject(targetId);
    });
  });

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const webglAvailable = supportsWebGL();

  const state = {
    enabled: webglAvailable && !motionQuery.matches,
    webglReady: false,
    loading: false,
    heroVisible: true,
    hoveredNodeId: null,
    reducedMotion: motionQuery.matches,
    controller: null,
  };

  function applyFallbackPositions() {
    for (const node of SYSTEM_NODES) {
      const pill = pillMap.get(node.id);
      if (!pill) continue;
      pill.style.left = node.fallback.left;
      pill.style.top = node.fallback.top;
    }
  }

  function updateToggleUI() {
    if (!webglAvailable) {
      toggleBtn.disabled = true;
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.dataset.state = "unavailable";
      toggleBtn.querySelector(".toggle-label").textContent = "3D: Off (Static)";
      return;
    }
    toggleBtn.disabled = false;
    toggleBtn.setAttribute("aria-pressed", String(state.enabled));
    toggleBtn.dataset.state = state.enabled ? "on" : "off";
    toggleBtn.querySelector(".toggle-label").textContent = state.enabled ? "3D: On" : "3D: Off";
  }

  function setFallbackMode(useFallback) {
    stage.classList.toggle("is-fallback", useFallback);
    layer3d.hidden = useFallback;
    fallbackSvg.setAttribute("aria-hidden", String(!useFallback));
    if (useFallback) applyFallbackPositions();
  }

  async function mountThreeScene() {
    if (state.controller || state.loading || !webglAvailable) return;
    state.loading = true;

    try {
      const THREE = await import(THREE_ESM_URL);
      const controller = createThreeController(THREE);
      state.controller = controller;
      state.webglReady = true;

      if (state.enabled) {
        controller.resize();
        controller.renderSingleFrame();
        setFallbackMode(false);
        controller.setActive(state.heroVisible && !document.hidden);
      } else {
        setFallbackMode(true);
        controller.setActive(false);
      }
    } catch {
      state.enabled = false;
      setFallbackMode(true);
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.dataset.state = "off";
      toggleBtn.querySelector(".toggle-label").textContent = "3D: Static";
    } finally {
      state.loading = false;
      updateToggleUI();
    }
  }

  function createThreeController(THREE) {
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    layer3d.replaceChildren(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 6.1);

    const root = new THREE.Group();
    scene.add(root);

    const glowTexture = createGlowTexture(THREE);
    const rand = createSeededRandom(202904);

    // Ambient embedding nodes + fixed interactive system nodes share one graph.
    const nodePositions = [];
    const ambientColors = [];
    const ambientPositions = [];
    const ambientCount = 58;

    for (const sys of SYSTEM_NODES) {
      nodePositions.push(new THREE.Vector3(...sys.position));
    }

    for (let i = 0; i < ambientCount; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const radius = 1.05 + rand() * 1.45;
      const v = new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta) * 1.15,
        radius * Math.sin(phi) * Math.sin(theta) * 0.88,
        radius * Math.cos(phi) * 0.9
      );
      nodePositions.push(v);
      ambientPositions.push(v.x, v.y, v.z);

      const c = new THREE.Color(PALETTE_COLORS[i % PALETTE_COLORS.length]);
      ambientColors.push(c.r, c.g, c.b);
    }

    const ambientGeom = new THREE.BufferGeometry();
    ambientGeom.setAttribute("position", new THREE.Float32BufferAttribute(ambientPositions, 3));
    ambientGeom.setAttribute("color", new THREE.Float32BufferAttribute(ambientColors, 3));

    const ambientMat = new THREE.PointsMaterial({
      size: 0.14,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ambientPoints = new THREE.Points(ambientGeom, ambientMat);
    root.add(ambientPoints);

    // Connect nearby nodes into neural constellation edges.
    const edgeVertices = [];
    const edgeColors = [];
    const packetEdges = [];
    const maxDistance = 1.55;

    for (let i = 0; i < nodePositions.length; i++) {
      let connections = 0;
      for (let j = i + 1; j < nodePositions.length; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist > maxDistance) continue;

        edgeVertices.push(
          nodePositions[i].x,
          nodePositions[i].y,
          nodePositions[i].z,
          nodePositions[j].x,
          nodePositions[j].y,
          nodePositions[j].z
        );

        const cA = new THREE.Color(i < SYSTEM_NODES.length ? SYSTEM_NODES[i].color : 0x60a5fa);
        const cB = new THREE.Color(j < SYSTEM_NODES.length ? SYSTEM_NODES[j].color : 0xa78bfa);
        edgeColors.push(cA.r, cA.g, cA.b, cB.r, cB.g, cB.b);

        if (packetEdges.length < 22 && (i < SYSTEM_NODES.length || rand() > 0.55)) {
          packetEdges.push({
            from: nodePositions[i],
            to: nodePositions[j],
            speed: 0.25 + rand() * 0.35,
            offset: rand(),
            color: cA.clone().lerp(cB, 0.5),
          });
        }

        connections++;
        if (connections >= 4) break;
      }
    }

    const edgeGeom = new THREE.BufferGeometry();
    edgeGeom.setAttribute("position", new THREE.Float32BufferAttribute(edgeVertices, 3));
    edgeGeom.setAttribute("color", new THREE.Float32BufferAttribute(edgeColors, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
    });
    root.add(new THREE.LineSegments(edgeGeom, edgeMat));

    // Pulsing data packets streaming along constellation edges.
    const packetPositions = new Float32Array(packetEdges.length * 3);
    const packetColors = new Float32Array(packetEdges.length * 3);
    packetEdges.forEach((edge, idx) => {
      packetColors[idx * 3] = edge.color.r;
      packetColors[idx * 3 + 1] = edge.color.g;
      packetColors[idx * 3 + 2] = edge.color.b;
    });
    const packetGeom = new THREE.BufferGeometry();
    packetGeom.setAttribute("position", new THREE.BufferAttribute(packetPositions, 3));
    packetGeom.setAttribute("color", new THREE.BufferAttribute(packetColors, 3));
    const packetMat = new THREE.PointsMaterial({
      size: 0.18,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const packetPoints = new THREE.Points(packetGeom, packetMat);
    root.add(packetPoints);

    // Build the 4 highlighted interactive System Nodes (core + halo + orbital ring).
    const coreGeom = new THREE.SphereGeometry(0.11, 20, 20);
    const ringGeom = new THREE.RingGeometry(0.16, 0.2, 32);
    const systemMeshes = [];

    for (const sys of SYSTEM_NODES) {
      const group = new THREE.Group();
      group.position.set(...sys.position);
      group.userData.nodeId = sys.id;
      group.userData.targetId = sys.targetId;

      const coreMat = new THREE.MeshBasicMaterial({ color: sys.color });
      const coreMesh = new THREE.Mesh(coreGeom, coreMat);
      coreMesh.userData.nodeId = sys.id;
      coreMesh.userData.targetId = sys.targetId;

      const haloMat = new THREE.SpriteMaterial({
        map: glowTexture,
        color: sys.color,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(0.68, 0.68, 1);

      const ringMat = new THREE.MeshBasicMaterial({
        color: sys.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      });
      const ring = new THREE.Mesh(ringGeom, ringMat);

      group.add(coreMesh, halo, ring);
      root.add(group);
      systemMeshes.push({ id: sys.id, group, coreMesh, halo, ring });

      const pill = pillMap.get(sys.id);
      if (pill) {
        pill.addEventListener("mouseenter", () => {
          state.hoveredNodeId = sys.id;
          if (state.reducedMotion) renderSingleFrame();
        });
        pill.addEventListener("mouseleave", () => {
          if (state.hoveredNodeId === sys.id) state.hoveredNodeId = null;
          if (state.reducedMotion) renderSingleFrame();
        });
        pill.addEventListener("focus", () => {
          state.hoveredNodeId = sys.id;
          if (state.reducedMotion) renderSingleFrame();
        });
        pill.addEventListener("blur", () => {
          if (state.hoveredNodeId === sys.id) state.hoveredNodeId = null;
          if (state.reducedMotion) renderSingleFrame();
        });
      }
    }

    // Parallax & gentle non-blocking touch drag state.
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const targetRot = { x: 0.08, y: 0 };
    const currentRot = { x: 0.08, y: 0 };
    let touchLastX = null;
    let dragOffsetY = 0;
    let rafId = null;
    let isRunning = false;
    let elapsed = 0;
    let lastTs = 0;
    const tempVec = new THREE.Vector3();

    function resize() {
      const rect = stage.getBoundingClientRect();
      const width = Math.max(rect.width, 1);
      const height = Math.max(rect.height, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 440 ? 6.8 : 6.0;
      camera.updateProjectionMatrix();
      projectSystemPills(width, height);
    }

    function projectSystemPills(stageWidth, stageHeight) {
      root.updateMatrixWorld(true);
      camera.updateMatrixWorld(true);

      for (const item of systemMeshes) {
        const pill = pillMap.get(item.id);
        if (!pill) continue;

        item.group.getWorldPosition(tempVec);
        tempVec.project(camera);

        const rawX = (tempVec.x * 0.5 + 0.5) * stageWidth;
        const rawY = (-tempVec.y * 0.5 + 0.5) * stageHeight;

        const padX = Math.min(72, stageWidth * 0.2);
        const padTop = 64;
        const padBottom = 34;

        const clampedX = clamp(rawX, padX, stageWidth - padX);
        const clampedY = clamp(rawY, padTop, stageHeight - padBottom);

        pill.style.left = `${((clampedX / stageWidth) * 100).toFixed(2)}%`;
        pill.style.top = `${((clampedY / stageHeight) * 100).toFixed(2)}%`;
        pill.classList.toggle("is-hovered", state.hoveredNodeId === item.id);
      }
    }

    function updateScene(dt) {
      if (!state.reducedMotion) {
        elapsed += dt;
      }

      const idleDriftY = state.reducedMotion ? 0 : elapsed * 0.16;
      const desiredY = idleDriftY + targetRot.y + dragOffsetY;
      const desiredX = targetRot.x + (state.reducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.06);

      currentRot.y += (desiredY - currentRot.y) * Math.min(1, dt * 5.5);
      currentRot.x += (desiredX - currentRot.x) * Math.min(1, dt * 5.5);

      root.rotation.y = currentRot.y;
      root.rotation.x = currentRot.x;

      // Advance pulsing data packets along active neural edges.
      const attr = packetGeom.getAttribute("position");
      for (let i = 0; i < packetEdges.length; i++) {
        const edge = packetEdges[i];
        const t = state.reducedMotion ? 0.5 : (edge.offset + elapsed * edge.speed) % 1;
        attr.setXYZ(
          i,
          edge.from.x + (edge.to.x - edge.from.x) * t,
          edge.from.y + (edge.to.y - edge.from.y) * t,
          edge.from.z + (edge.to.z - edge.from.z) * t
        );
      }
      attr.needsUpdate = true;

      // Animate ring orientation and hover highlights.
      for (const item of systemMeshes) {
        const isHot = state.hoveredNodeId === item.id;
        const pulse = state.reducedMotion ? 1 : 1 + Math.sin(elapsed * 2.4 + item.group.position.x) * 0.08;
        const targetScale = isHot ? 1.38 : pulse;
        item.coreMesh.scale.setScalar(targetScale);
        item.halo.scale.setScalar(isHot ? 0.96 : 0.68 * pulse);
        item.ring.lookAt(camera.position);
        item.ring.scale.setScalar(isHot ? 1.45 : 1.0);
        item.ring.material.opacity = isHot ? 0.92 : 0.48;
      }

      const rect = stage.getBoundingClientRect();
      renderer.render(scene, camera);
      projectSystemPills(Math.max(rect.width, 1), Math.max(rect.height, 1));
    }

    function renderSingleFrame() {
      updateScene(0.016);
    }

    function frame(timestamp) {
      if (!isRunning) return;
      const dt = lastTs ? Math.min((timestamp - lastTs) / 1000, 0.05) : 0.016;
      lastTs = timestamp;
      updateScene(dt);
      if (!state.reducedMotion) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        isRunning = false;
      }
    }

    function setActive(shouldRun) {
      if (shouldRun) {
        if (state.reducedMotion) {
          renderSingleFrame();
          return;
        }
        if (isRunning) return;
        isRunning = true;
        lastTs = 0;
        rafId = window.requestAnimationFrame(frame);
      } else {
        isRunning = false;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    }

    // Desktop hover parallax + canvas node raycasting.
    stage.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType !== "mouse" || !state.enabled) return;
        const rect = stage.getBoundingClientRect();
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
        targetRot.y = nx * 0.34;
        targetRot.x = 0.08 - ny * 0.22;

        pointerNdc.set(nx, ny);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(
          systemMeshes.map((m) => m.coreMesh),
          false
        );
        const hitId = hits.length ? hits[0].object.userData.nodeId : null;
        if (hitId !== state.hoveredNodeId) {
          state.hoveredNodeId = hitId;
          renderer.domElement.style.cursor = hitId ? "pointer" : "grab";
          if (state.reducedMotion) renderSingleFrame();
        }
      },
      { passive: true }
    );

    stage.addEventListener(
      "pointerleave",
      () => {
        targetRot.y = 0;
        targetRot.x = 0.08;
        state.hoveredNodeId = null;
        renderer.domElement.style.cursor = "grab";
        if (state.reducedMotion) renderSingleFrame();
      },
      { passive: true }
    );

    renderer.domElement.addEventListener("click", (event) => {
      if (!state.enabled) return;
      const rect = stage.getBoundingClientRect();
      pointerNdc.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -(((event.clientY - rect.top) / rect.height) * 2 - 1)
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(
        systemMeshes.map((m) => m.coreMesh),
        false
      );
      if (hits.length && hits[0].object.userData.targetId) {
        navigateToProject(hits[0].object.userData.targetId);
      }
    });

    // Passive horizontal touch drag never calls preventDefault so vertical scroll remains smooth.
    stage.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length === 1) {
          touchLastX = event.touches[0].clientX;
        }
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchmove",
      (event) => {
        if (event.touches.length !== 1 || touchLastX === null || !state.enabled) return;
        const currentX = event.touches[0].clientX;
        const dx = currentX - touchLastX;
        touchLastX = currentX;
        dragOffsetY += dx * 0.0065;
        if (state.reducedMotion) renderSingleFrame();
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchend",
      () => {
        touchLastX = null;
      },
      { passive: true }
    );

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(stage);

    return {
      resize,
      setActive,
      renderSingleFrame,
    };
  }

  // Auto-pause animation loop whenever scrolled past hero or tab is hidden.
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        state.heroVisible = Boolean(entry && entry.isIntersecting);
        if (state.controller) {
          state.controller.setActive(state.enabled && state.heroVisible && !document.hidden);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(hero);
  }

  document.addEventListener("visibilitychange", () => {
    if (state.controller) {
      state.controller.setActive(state.enabled && state.heroVisible && !document.hidden);
    }
  });

  motionQuery.addEventListener("change", (event) => {
    state.reducedMotion = event.matches;
    if (event.matches && state.enabled) {
      state.enabled = false;
      setFallbackMode(true);
      if (state.controller) state.controller.setActive(false);
    }
    updateToggleUI();
  });

  toggleBtn.addEventListener("click", () => {
    if (!webglAvailable) return;
    state.enabled = !state.enabled;
    updateToggleUI();

    if (state.enabled) {
      if (state.controller) {
        setFallbackMode(false);
        state.controller.resize();
        state.controller.setActive(state.heroVisible && !document.hidden);
      } else {
        mountThreeScene();
      }
    } else {
      setFallbackMode(true);
      if (state.controller) state.controller.setActive(false);
    }
  });

  // Keep the static SVG visible until Three.js finishes mounting to avoid an empty flash.
  updateToggleUI();
  setFallbackMode(true);
  if (state.enabled) {
    mountThreeScene();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHeroConstellation);
} else {
  initHeroConstellation();
}
