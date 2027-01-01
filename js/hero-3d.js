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

    var metal = new THREE.MeshPhysicalMaterial({color:0x16395f,metalness:.82,roughness:.22,clearcoat:1,clearcoatRoughness:.16,emissive:0x061a32,emissiveIntensity:.55});
    var faceMat = new THREE.MeshPhysicalMaterial({color:0x0b2340,metalness:.48,roughness:.24,clearcoat:1,clearcoatRoughness:.14,emissive:0x09294a,emissiveIntensity:.32});
    var core = new THREE.Group(); world.add(core);
    core.add(new THREE.Mesh(new THREE.BoxGeometry(4.42,1.58,.34),metal));
    var coreFace = new THREE.Mesh(new THREE.BoxGeometry(4.30,1.46,.055),faceMat); coreFace.position.z=.16; core.add(coreFace);

    var tex = await new THREE.TextureLoader().loadAsync("assets/img/logo-lockup.webp");
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = true;
    var logo = new THREE.Mesh(new THREE.PlaneGeometry(4.12,4.12/(1100/361)),new THREE.MeshBasicMaterial({map:tex,transparent:true,toneMapped:false}));
    logo.position.z=.198; core.add(logo);
    var halo = new THREE.Mesh(new THREE.TorusGeometry(2.04,.018,10,160),new THREE.MeshBasicMaterial({color:0x55b5ff,transparent:true,opacity:.82}));
    halo.scale.y=.39; halo.position.z=-.02; core.add(halo);

    function labelTexture(title,subtitle,accent){
      var c=document.createElement("canvas"); c.width=2048; c.height=1024;
      var x=c.getContext("2d"), g=x.createLinearGradient(0,0,2048,1024);
      g.addColorStop(0,"#183f67"); g.addColorStop(1,"#07182d");
      x.fillStyle=g; x.beginPath(); x.roundRect(18,18,2012,988,74); x.fill();
      x.strokeStyle=accent; x.lineWidth=12; x.beginPath(); x.roundRect(26,26,1996,972,68); x.stroke();
      x.fillStyle=accent; x.fillRect(112,140,250,18);
      x.textAlign="left"; x.textBaseline="alphabetic"; x.fillStyle="#fff";
      x.font="800 252px Arial,sans-serif"; x.fillText(title,112,520,1810);
      x.fillStyle="#e5f1ff"; x.font="600 142px Arial,sans-serif"; x.fillText(subtitle,112,735,1810);
      var t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace;
      t.anisotropy=renderer.capabilities.getMaxAnisotropy(); t.minFilter=THREE.LinearMipmapLinearFilter; t.magFilter=THREE.LinearFilter; t.generateMipmaps=true;
      return t;
    }

    // HTML service panels are the single visible set. Removing duplicate
    // canvas-rendered panels prevents misaligned cards peeking out behind them.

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
      if(!reduced){px+=(tx-px)*.035;py+=(ty-py)*.035;world.rotation.y=Math.sin(t*.22)*.025+px;world.rotation.x=Math.sin(t*.17)*.018+py;orbitA.rotation.z+=.0008;orbitB.rotation.x-=.00055;particles.rotation.y=t*.014;core.position.y=Math.sin(t*.8)*.025;}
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
