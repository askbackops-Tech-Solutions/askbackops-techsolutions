/*
 * Back Ops & Tech Solutions — interactive 3D brand ecosystem.
 * Three.js is loaded as a small ES module from jsDelivr. If WebGL or the CDN
 * is unavailable, the existing CSS-built hero remains visible as a fallback.
 * The official logo is loaded as an unchanged image texture on a flat plane.
 */
(async function () {
  "use strict";
  var host = document.querySelector("[data-tilt-scene]");
  if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setupScrollStory();
    return;
  }

  try {
    var THREE = await import("https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js");
    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = "hero-3d-canvas";
    renderer.domElement.setAttribute("aria-label", "Three-dimensional interactive model connecting digital marketing, marketplace management, local SEO and business operations.");
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34, host.clientWidth / host.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 10.8);

    scene.add(new THREE.AmbientLight(0xc8ddf5, 1.45));
    var key = new THREE.PointLight(0x6db8ff, 24, 18);
    key.position.set(-3.5, 4, 5);
    scene.add(key);
    var rim = new THREE.PointLight(0xdcecff, 17, 16);
    rim.position.set(4, -2, -1);
    scene.add(rim);

    var world = new THREE.Group();
    world.scale.setScalar(0.98);
    scene.add(world);

    var metal = new THREE.MeshPhysicalMaterial({
      color: 0x16395f, metalness: 0.72, roughness: 0.27,
      clearcoat: 0.9, clearcoatRoughness: 0.2
    });
    var brightMetal = new THREE.MeshStandardMaterial({
      color: 0x9fc9f0, metalness: 0.78, roughness: 0.22,
      emissive: 0x102d4a, emissiveIntensity: 0.4
    });

    // Floating orbital framework.
    var orbitA = new THREE.Mesh(new THREE.TorusGeometry(2.28, 0.018, 10, 180), brightMetal);
    orbitA.rotation.set(1.02, 0.24, -0.28);
    world.add(orbitA);
    var orbitB = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.012, 8, 180), metal);
    orbitB.rotation.set(0.28, 1.12, 0.42);
    world.add(orbitB);
    var orbitC = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.009, 8, 160), brightMetal);
    orbitC.rotation.set(1.48, -0.35, 0.12);
    world.add(orbitC);

    // Central glass-metal frame with the original, unmodified brand lockup.
    var core = new THREE.Group();
    world.add(core);
    var frame = new THREE.Mesh(new THREE.BoxGeometry(3.82, 1.48, 0.18), metal);
    core.add(frame);
    var face = new THREE.Mesh(
      new THREE.BoxGeometry(3.72, 1.38, 0.04),
      new THREE.MeshPhysicalMaterial({ color: 0xf7faff, metalness: 0.12, roughness: 0.24, clearcoat: 1 })
    );
    face.position.z = 0.115;
    core.add(face);

    var logoTexture = await new THREE.TextureLoader().loadAsync("assets/img/logo-lockup.webp");
    logoTexture.colorSpace = THREE.SRGBColorSpace;
    logoTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    logoTexture.minFilter = THREE.LinearMipmapLinearFilter;
    logoTexture.magFilter = THREE.LinearFilter;
    logoTexture.generateMipmaps = true;
    var logo = new THREE.Mesh(
      new THREE.PlaneGeometry(3.52, 3.52 / (1100 / 361)),
      new THREE.MeshBasicMaterial({ map: logoTexture, transparent: true, toneMapped: false })
    );
    logo.position.z = 0.145;
    core.add(logo);

    // Crisp label panels: their text is rendered to canvas, not approximated with icons.
    function labelTexture(title, subtitle) {
      var canvas = document.createElement("canvas");
      canvas.width = 2048; canvas.height = 960;
      var ctx = canvas.getContext("2d");
      var grad = ctx.createLinearGradient(0, 0, 2048, 960);
      grad.addColorStop(0, "#173b62"); grad.addColorStop(1, "#091a30");
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.roundRect(20, 20, 2008, 920, 68); ctx.fill();
      ctx.strokeStyle = "rgba(178,215,250,.78)"; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.roundRect(22, 22, 2004, 916, 66); ctx.stroke();
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#bfe0ff"; ctx.font = "700 68px Arial";
      ctx.fillText("BACK OPS  /  CONNECTED SUPPORT", 116, 210, 1800);
      ctx.fillStyle = "#ffffff"; ctx.font = "700 116px Arial";
      ctx.fillText(title, 116, 476, 1800);
      ctx.fillStyle = "#d7e5f5"; ctx.font = "400 72px Arial";
      ctx.fillText(subtitle, 116, 640, 1800);
      ctx.fillStyle = "#58b0ff"; ctx.fillRect(116, 756, 280, 14);
      var texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = true;
      return texture;
    }

    var specs = [
      { title: "DIGITAL MARKETING", sub: "Reach. Engage. Grow.", pos: [-2.22, 1.42, 0.25], color: 0x53a9ff },
      { title: "MARKETPLACE", sub: "List. Manage. Convert.", pos: [2.22, 1.35, -0.15], color: 0x8fc5f5 },
      { title: "LOCAL SEO", sub: "Be found nearby.", pos: [2.22, -1.42, 0.25], color: 0x66d2c2 },
      { title: "OPERATIONS", sub: "Organized daily support.", pos: [-2.22, -1.35, -0.15], color: 0xc0d7f0 }
    ];
    var nodes = [];
    specs.forEach(function (spec) {
      var group = new THREE.Group();
      group.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      var panel = new THREE.Mesh(
        new THREE.BoxGeometry(1.92, 0.94, 0.13),
        new THREE.MeshPhysicalMaterial({ color: spec.color, metalness: 0.48, roughness: 0.3, clearcoat: 1 })
      );
      group.add(panel);
      var label = new THREE.Mesh(
        new THREE.PlaneGeometry(1.86, 0.88),
        new THREE.MeshBasicMaterial({ map: labelTexture(spec.title, spec.sub), toneMapped: false })
      );
      label.position.z = 0.071;
      group.add(label);
      var bead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 14), new THREE.MeshBasicMaterial({ color: spec.color }));
      bead.position.set(0.62, 0.43, 0.1);
      group.add(bead);
      world.add(group);
      nodes.push(group);

      var start = new THREE.Vector3(0, 0, 0);
      var end = new THREE.Vector3(spec.pos[0], spec.pos[1], spec.pos[2]);
      var curve = new THREE.QuadraticBezierCurve3(start, new THREE.Vector3(spec.pos[0] * 0.45, spec.pos[1] * 0.45, 0.65), end);
      var link = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 48, 0.012, 6, false),
        new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: 0.65 })
      );
      world.add(link);
    });

    // A restrained field of metallic particles adds depth without visual clutter.
    var particleCount = 150;
    var particlePositions = new Float32Array(particleCount * 3);
    for (var p = 0; p < particleCount; p++) {
      particlePositions[p * 3] = (Math.random() - 0.5) * 7.8;
      particlePositions[p * 3 + 1] = (Math.random() - 0.5) * 5.5;
      particlePositions[p * 3 + 2] = (Math.random() - 0.5) * 2.8 - 0.8;
    }
    var particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    var particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
      color: 0x9bcfff, size: 0.018, transparent: true, opacity: 0.55, sizeAttenuation: true
    }));
    world.add(particles);

    host.classList.add("webgl-ready");
    var pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
    var scrollProgress = 0;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.domElement.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var rect = host.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.16;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.12;
    });
    renderer.domElement.addEventListener("pointerleave", function () { targetX = 0; targetY = 0; });

    function onScroll() {
      var rect = host.getBoundingClientRect();
      scrollProgress = Math.max(0, Math.min(1, (window.innerHeight * 0.72 - rect.top) / (window.innerHeight * 0.9)));
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var resizeObserver = new ResizeObserver(function () {
      var w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(host);

    var clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      var t = clock.getElapsedTime();
      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;
      world.rotation.y = pointerX * 0.65 + Math.sin(t * 0.22) * 0.018 + scrollProgress * 0.08;
      world.rotation.x = pointerY * 0.65 + Math.cos(t * 0.18) * 0.009 - scrollProgress * 0.04;
      world.rotation.z = Math.sin(t * 0.13) * 0.01 + scrollProgress * 0.035;
      core.position.y = Math.sin(t * 0.75) * 0.018;
      nodes.forEach(function (node, i) {
        node.position.y = specs[i].pos[1] + Math.sin(t * 0.7 + i * 1.4) * 0.045;
        node.rotation.y = Math.sin(t * 0.35 + i) * 0.006;
      });
      orbitA.rotation.z += 0.00055;
      orbitB.rotation.x += 0.00035;
      particles.rotation.y = t * 0.012;
      camera.position.z = 10.8 + scrollProgress * 0.12;
      renderer.render(scene, camera);
    }
    animate();
  } catch (error) {
    // Keep the original CSS illustration available as a resilient fallback.
    console.warn("Interactive 3D hero unavailable; showing the lightweight fallback.", error);
  }

  setupScrollStory();

  function setupScrollStory() {
    var targets = document.querySelectorAll(".service, .challenge-card, .about-fact, .process-step, .industry-card");
    if (!targets.length || !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal-ready");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    targets.forEach(function (target) { observer.observe(target); });
  }
})();
