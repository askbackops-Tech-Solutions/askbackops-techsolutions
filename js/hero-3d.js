/*
 * Back Ops & Tech Solutions — unified interactive 3D brand ecosystem.
 * All five panels are rendered in one Three.js scene. The official logo is
 * used as an unchanged image texture.
 */
(async function () {
  "use strict";
  var host = document.querySelector("[data-tilt-scene]");
  if (!host) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    var THREE;
    try { THREE = await import("https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js"); }
    catch (primaryError) { THREE = await import("https://unpkg.com/three@0.160.1/build/three.module.js"); }
    var w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    var renderer = new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w,h,false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.domElement.className = "hero-3d-canvas";
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34,w/h,.1,100);
    camera.position.set(0,0,10.8);
    scene.add(new THREE.AmbientLight(0xc9ddf5,1.65));
    var key = new THREE.PointLight(0x369bff,32,20); key.position.set(-3.8,4.4,5.5); scene.add(key);
    var rim = new THREE.PointLight(0x9bcfff,24,18); rim.position.set(4,-3,-1); scene.add(rim);
    var cyan = new THREE.PointLight(0x27d7ef,13,13); cyan.position.set(0,2.8,2.5); scene.add(cyan);
    var world = new THREE.Group(); scene.add(world);

    // The official logo is rendered only by the HTML .ecosystem-core element.
    // Do not create a second logo texture or backing plate in WebGL: the
    // duplicated 3D layer caused the oversized text and dark rectangle
    // to protrude from behind the visible logo card.

    var orbitalMat=new THREE.MeshStandardMaterial({color:0x8fc8f5,metalness:.8,roughness:.2,emissive:0x174b7c,emissiveIntensity:.65});
    var orbitA=new THREE.Mesh(new THREE.TorusGeometry(4.05,.018,10,200),orbitalMat); orbitA.rotation.set(1.02,.2,-.28); world.add(orbitA);
    var orbitB=new THREE.Mesh(new THREE.TorusGeometry(3.72,.012,8,200),orbitalMat); orbitB.rotation.set(.32,1.08,.38); world.add(orbitB);

    var count=190, pos=new Float32Array(count*3);
    for(var i=0;i<count;i++){pos[i*3]=(Math.random()-.5)*8.2;pos[i*3+1]=(Math.random()-.5)*5.4;pos[i*3+2]=(Math.random()-.5)*2.5-.9;}
    var pg=new THREE.BufferGeometry(); pg.setAttribute("position",new THREE.BufferAttribute(pos,3));
    var particles=new THREE.Points(pg,new THREE.PointsMaterial({color:0xb8dcff,size:.022,transparent:true,opacity:.72,sizeAttenuation:true})); world.add(particles);

    host.classList.add("webgl-ready");
    host.setAttribute("data-hero-renderer","webgl-active");
    var px=0,py=0,tx=0,ty=0;
    renderer.domElement.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var r=host.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.12;ty=((e.clientY-r.top)/r.height-.5)*.09;});
    renderer.domElement.addEventListener("pointerleave",function(){tx=0;ty=0;});
    var clock=new THREE.Clock();
    function animate(){
      requestAnimationFrame(animate); var t=clock.getElapsedTime();
      if(!reduced){px+=(tx-px)*.035;py+=(ty-py)*.035;world.rotation.y=Math.sin(t*.22)*.025+px;world.rotation.x=Math.sin(t*.17)*.018+py;orbitA.rotation.z+=.0008;orbitB.rotation.x-=.00055;particles.rotation.y=t*.014;}
      renderer.render(scene,camera);
    }
    animate();
    var ro=new ResizeObserver(function(){var nw=host.clientWidth,nh=host.clientHeight;if(!nw||!nh)return;camera.aspect=nw/nh;camera.updateProjectionMatrix();renderer.setSize(nw,nh,false);});
    ro.observe(host);
  } catch(err) {
    host.setAttribute("data-hero-renderer","fallback");
    console.error("3D hero initialization failed; using accessible HTML fallback.",err);
  }
})();
