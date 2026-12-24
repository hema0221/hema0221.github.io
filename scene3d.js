// Interactive 3D AI Neural Core centerpiece built with Three.js + GPU 3D card tilt.
// Aesthetic: refined architectural titanium + optical ice-cyan glass (no purple slop).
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

    el.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`;
    el.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
  };

  const resetTilt = (el) => {
    el.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    window.setTimeout(() => {
      el.style.transition = "";
    }, 560);
  };

  document.addEventListener("pointermove", (e) => {
    const target = e.target.closest("[data-tilt]");
    if (!target) return;
    target.style.transition = "none";
    updateTilt(target, e.clientX, e.clientY);
  });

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
  } catch {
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
  } catch {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 8.4);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  // Precision studio lighting: platinum ambient + luminous ice-cyan key + cool silver rim
  const ambientLight = new THREE.AmbientLight(0xdce6f5, 0.72);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0x7dd3fc, 2.8);
  keyLight.position.set(5, 4.5, 6);
  scene.add(keyLight);

  const accentPoint = new THREE.PointLight(0x38bdf8, 22, 24, 1.35);
  accentPoint.position.set(-2.4, -1.6, 4.5);
  scene.add(accentPoint);

  const rimLight = new THREE.DirectionalLight(0xf1f5f9, 2.2);
  rimLight.position.set(-6, 4.5, -4);
  scene.add(rimLight);

  // Subtle warm champagne fill for high-fashion metallic contrast
  const warmFill = new THREE.PointLight(0xfde68a, 6.5, 18, 1.6);
  warmFill.position.set(3.5, -2.8, 3.2);
  scene.add(warmFill);

  // Sculpted AI Neural Core Assembly
  const assembly = new THREE.Group();
  const getHorizontalOffset = () => {
    const isRTL = document.documentElement.dir === "rtl";
    if (window.innerWidth < 860) return 0;
    return isRTL ? -2.35 : 2.35;
  };
  assembly.position.set(getHorizontalOffset(), 0.2, -1.35);
  scene.add(assembly);

  // 1. Inner luminous optical nucleus
  const coreGeo = new THREE.IcosahedronGeometry(0.92, 1);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    emissive: 0x0c4a6e,
    emissiveIntensity: 0.75,
    metalness: 0.35,
    roughness: 0.14,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    transmission: 0.35,
    thickness: 1.2,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  assembly.add(coreMesh);

  // 2. Sculptural outer frosted wireframe geodesic shell (AI neural lattice)
  const shellGeo = new THREE.IcosahedronGeometry(1.56, 1);
  const edgesGeo = new THREE.EdgesGeometry(shellGeo);
  const edgesMat = new THREE.LineBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.36,
  });
  const neuralShell = new THREE.LineSegments(edgesGeo, edgesMat);
  assembly.add(neuralShell);

  // 3. Delicate neural nodes placed strictly at the geodesic vertices
  const vertexPositions = shellGeo.attributes.position;
  const uniqueMap = new Map();
  for (let i = 0; i < vertexPositions.count; i++) {
    const x = vertexPositions.getX(i);
    const y = vertexPositions.getY(i);
    const z = vertexPositions.getZ(i);
    const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
    if (!uniqueMap.has(key)) {
      uniqueMap.set(key, new THREE.Vector3(x, y, z));
    }
  }
  const nodeGeo = new THREE.SphereGeometry(0.055, 12, 12);
  const nodeMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
  const accentNodeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const nodesGroup = new THREE.Group();
  let idx = 0;
  uniqueMap.forEach((vec) => {
    const m = new THREE.Mesh(nodeGeo, idx % 3 === 0 ? accentNodeMat : nodeMat);
    m.position.copy(vec);
    nodesGroup.add(m);
    idx++;
  });
  neuralShell.add(nodesGroup);

  // 4. Precision counter-rotating titanium & ice-cyan gimbal rings
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.88,
    roughness: 0.22,
  });
  const cyanRingMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    metalness: 0.78,
    roughness: 0.2,
    emissive: 0x075985,
    emissiveIntensity: 0.55,
  });

  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.52, 0.024, 18, 160), cyanRingMat);
  outerRing.rotation.x = Math.PI * 0.36;
  outerRing.rotation.y = Math.PI * 0.14;
  assembly.add(outerRing);

  const midRing = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.018, 16, 140), titaniumMat);
  midRing.rotation.x = -Math.PI * 0.28;
  midRing.rotation.z = Math.PI * 0.22;
  assembly.add(midRing);

  const innerHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.88, 0.01, 12, 120),
    new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.42 })
  );
  innerHalo.rotation.y = Math.PI * 0.42;
  assembly.add(innerHalo);

  // 5. Three orbiting satin metallic data prisms
  const prismGeo = new THREE.OctahedronGeometry(0.14, 0);
  const satellites = [
    { mesh: new THREE.Mesh(prismGeo, titaniumMat), radius: 2.75, speed: 0.34, yAmp: 0.42, phase: 0 },
    { mesh: new THREE.Mesh(prismGeo, cyanRingMat), radius: 2.32, speed: -0.27, yAmp: 0.52, phase: 2.09 },
    { mesh: new THREE.Mesh(prismGeo, nodeMat), radius: 2.98, speed: 0.21, yAmp: 0.32, phase: 4.18 },
  ];
  satellites.forEach(({ mesh }) => assembly.add(mesh));

  // Pointer & scroll damping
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
    const heroHeight = Math.max(window.innerHeight, 620);
    scrollProgress = Math.min(window.scrollY / (heroHeight * 1.15), 1.4);
    const fade = Math.max(0.14, 0.94 - scrollProgress * 0.68);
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

  const clock = new THREE.Clock();
  let rafId = 0;

  const animate = () => {
    rafId = window.requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    const targetX = getHorizontalOffset() + pointer.x * 0.32;
    const targetY = 0.2 + pointer.y * 0.22 - scrollProgress * 1.35;
    assembly.position.x += (targetX - assembly.position.x) * 0.045;
    assembly.position.y += (targetY - assembly.position.y) * 0.05;

    // Gentle breathing pulse on the optical core
    const pulse = 1 + Math.sin(t * 1.4) * 0.035;
    coreMesh.scale.setScalar(pulse);
    coreMesh.rotation.x = t * 0.2 + pointer.y * 0.35;
    coreMesh.rotation.y = t * 0.28 + pointer.x * 0.4;

    neuralShell.rotation.x = -t * 0.1 + pointer.y * 0.22;
    neuralShell.rotation.y = t * 0.15 + pointer.x * 0.28;

    outerRing.rotation.z = t * 0.14;
    outerRing.rotation.y = Math.PI * 0.14 + pointer.x * 0.18;

    midRing.rotation.z = -t * 0.19;
    midRing.rotation.x = -Math.PI * 0.28 + pointer.y * 0.16;

    innerHalo.rotation.x = t * 0.11;
    innerHalo.rotation.y = Math.PI * 0.42 - t * 0.08;

    satellites.forEach((sat) => {
      const a = t * sat.speed + sat.phase;
      sat.mesh.position.set(
        Math.cos(a) * sat.radius,
        Math.sin(a * 1.25) * sat.yAmp,
        Math.sin(a) * sat.radius * 0.65
      );
      sat.mesh.rotation.x = t * 0.7;
      sat.mesh.rotation.y = t * 0.5;
    });

    assembly.scale.setScalar(window.innerWidth < 860 ? 0.72 : 1);
    renderer.render(scene, camera);
  };

  animate();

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
