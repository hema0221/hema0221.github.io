// Interactive 3D Hero centerpiece built with Three.js + GPU-accelerated 3D card tilt.
// Respects prefers-reduced-motion and degrades gracefully if WebGL is unavailable.

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initTiltElements() {
  if (prefersReducedMotion || !window.matchMedia("(hover: hover)").matches) return;

  const updateTilt = (el, clientX, clientY) => {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    const maxTilt = parseFloat(el.dataset.tiltMax || "7");
    const rotY = (x - 0.5) * maxTilt * 2;
    const rotX = (0.5 - y) * maxTilt * 2;

    el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`;
    el.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
  };

  const resetTilt = (el) => {
    el.style.transition = "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    window.setTimeout(() => {
      el.style.transition = "";
    }, 520);
  };

  document.addEventListener("pointermove", (e) => {
    const target = e.target.closest("[data-tilt]");
    if (!target) return;
    target.style.transition = "none";
    updateTilt(target, e.clientX, e.clientY);
  });

  document.addEventListener(
    "pointerleave",
    (e) => {
      const target = e.target;
      if (target instanceof HTMLElement && target.hasAttribute("data-tilt")) {
        resetTilt(target);
      }
    },
    true
  );

  // Also reset when leaving any tilt element cleanly
  document.addEventListener("pointerout", (e) => {
    const target = e.target.closest?.("[data-tilt]");
    if (!target) return;
    if (!target.contains(e.relatedTarget)) {
      resetTilt(target);
    }
  });
}

async function initHero3D() {
  const canvas = document.getElementById("scene3d-canvas");
  if (!canvas || prefersReducedMotion) return;

  let THREE;
  try {
    THREE = await import("three");
  } catch (err) {
    // CDN unreachable; graceful CSS ambient fallback stays visible.
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (err) {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 8.2);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  // Studio lighting echoing the Vera Tech warm coral-amber identity
  const ambientLight = new THREE.AmbientLight(0xe4e8f0, 0.65);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xff8c66, 3.1);
  keyLight.position.set(5, 4, 6);
  scene.add(keyLight);

  const warmPoint = new THREE.PointLight(0xf59e0b, 20, 24, 1.4);
  warmPoint.position.set(-2.2, -1.8, 4.5);
  scene.add(warmPoint);

  const rimLight = new THREE.DirectionalLight(0xb6cff2, 2.2);
  rimLight.position.set(-6, 5, -3.5);
  scene.add(rimLight);

  // Main sculptural assembly shifted gently toward the portrait side
  const assembly = new THREE.Group();
  const getHorizontalOffset = () => {
    const isRTL = document.documentElement.dir === "rtl";
    if (window.innerWidth < 860) return 0;
    return isRTL ? -2.35 : 2.35;
  };
  assembly.position.set(getHorizontalOffset(), 0.2, -1.5);
  scene.add(assembly);

  // Satin dark titanium material for clear specular contours
  const obsidianMat = new THREE.MeshPhysicalMaterial({
    color: 0x242936,
    metalness: 0.72,
    roughness: 0.24,
    clearcoat: 0.75,
    clearcoatRoughness: 0.16,
  });

  // Sculpted twisted torus core
  const knotGeo = new THREE.TorusKnotGeometry(1.38, 0.34, 160, 28, 2, 3);
  const knotMesh = new THREE.Mesh(knotGeo, obsidianMat);
  assembly.add(knotMesh);

  // Brushed warm coral-gold outer precision ring
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xff6b4a,
    metalness: 0.85,
    roughness: 0.24,
    emissive: 0x451508,
    emissiveIntensity: 0.35,
  });
  const outerRingGeo = new THREE.TorusGeometry(2.55, 0.028, 18, 140);
  const outerRing = new THREE.Mesh(outerRingGeo, ringMat);
  outerRing.rotation.x = Math.PI * 0.38;
  outerRing.rotation.y = Math.PI * 0.14;
  assembly.add(outerRing);

  // Secondary subtle amber ring
  const innerRingMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.82,
    roughness: 0.3,
    transparent: true,
    opacity: 0.65,
  });
  const innerRingGeo = new THREE.TorusGeometry(2.15, 0.018, 16, 120);
  const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
  innerRing.rotation.x = -Math.PI * 0.3;
  innerRing.rotation.z = Math.PI * 0.2;
  assembly.add(innerRing);

  // Three delicate floating faceted accents orbiting slowly
  const facetGeo = new THREE.OctahedronGeometry(0.18, 0);
  const facetMat = new THREE.MeshStandardMaterial({
    color: 0xe6e8ed,
    metalness: 0.9,
    roughness: 0.16,
  });
  const satellites = [
    { mesh: new THREE.Mesh(facetGeo, facetMat), radius: 2.85, speed: 0.35, yAmp: 0.45, phase: 0 },
    { mesh: new THREE.Mesh(facetGeo, ringMat), radius: 2.35, speed: -0.28, yAmp: 0.55, phase: 2.1 },
    { mesh: new THREE.Mesh(facetGeo, innerRingMat), radius: 3.1, speed: 0.22, yAmp: 0.35, phase: 4.2 },
  ];
  satellites.forEach(({ mesh }) => {
    mesh.scale.setScalar(0.9);
    assembly.add(mesh);
  });

  // Pointer & scroll state for silky damped motion
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollProgress = 0;

  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    },
    { passive: true }
  );

  const updateScroll = () => {
    const heroHeight = Math.max(window.innerHeight, 600);
    scrollProgress = Math.min(window.scrollY / (heroHeight * 1.15), 1.4);
    const fade = Math.max(0.12, 0.9 - scrollProgress * 0.68);
    canvas.style.opacity = fade.toFixed(3);
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  };
  window.addEventListener("resize", onResize);

  // Clean animation loop
  const clock = new THREE.Clock();
  let rafId = 0;

  const animate = () => {
    rafId = window.requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    const targetX = getHorizontalOffset() + pointer.x * 0.35;
    const targetY = 0.25 + pointer.y * 0.22 - scrollProgress * 1.4;
    assembly.position.x += (targetX - assembly.position.x) * 0.04;
    assembly.position.y += (targetY - assembly.position.y) * 0.05;

    knotMesh.rotation.x = t * 0.14 + pointer.y * 0.28;
    knotMesh.rotation.y = t * 0.2 + pointer.x * 0.35;

    outerRing.rotation.z = t * 0.12;
    outerRing.rotation.y = Math.PI * 0.14 + pointer.x * 0.18;

    innerRing.rotation.z = -t * 0.18;
    innerRing.rotation.x = -Math.PI * 0.3 + pointer.y * 0.15;

    satellites.forEach((sat) => {
      const a = t * sat.speed + sat.phase;
      sat.mesh.position.set(
        Math.cos(a) * sat.radius,
        Math.sin(a * 1.3) * sat.yAmp,
        Math.sin(a) * sat.radius * 0.65
      );
      sat.mesh.rotation.x = t * 0.6;
      sat.mesh.rotation.y = t * 0.4;
    });

    const scaleTarget = window.innerWidth < 860 ? 0.72 : 1;
    assembly.scale.setScalar(scaleTarget);

    renderer.render(scene, camera);
  };

  animate();

  // Pause rendering when tab is hidden to save battery
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
    } else {
      clock.getDelta();
      animate();
    }
  });
}

initTiltElements();
initHero3D();
