import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createJacketFrontTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Cream border mat
  ctx.fillStyle = '#FFFDF6';
  ctx.fillRect(0, 0, size, size);

  const ink = '#14102A';
  const pink = '#FF4FA3';
  const yellow = '#FFD21F';

  // Top meta bar
  ctx.fillStyle = ink;
  ctx.font = '700 34px "Space Mono", monospace';
  ctx.textBaseline = 'top';
  ctx.fillText('VOL. 1', 38, 30);
  ctx.textAlign = 'right';
  ctx.fillText('SIDE A', size - 38, 30);
  ctx.textAlign = 'left';

  // Artwork window
  const padX = 36;
  const topY = 86;
  const artW = size - padX * 2;
  const artH = 684;

  ctx.save();
  ctx.beginPath();
  ctx.rect(padX, topY, artW, artH);
  ctx.clip();

  // Sunburst alternating pink & yellow rays
  const cx = padX + artW * 0.5;
  const cy = topY + artH * 0.62;
  const radius = size;
  const wedges = 36;
  for (let i = 0; i < wedges; i++) {
    const a0 = (i / wedges) * Math.PI * 2 + 0.17;
    const a1 = ((i + 1) / wedges) * Math.PI * 2 + 0.17;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, a0, a1);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? pink : yellow;
    ctx.fill();
  }
  ctx.restore();

  // Artwork border
  ctx.lineWidth = 10;
  ctx.strokeStyle = ink;
  ctx.strokeRect(padX, topY, artW, artH);

  // Tilted central title placard
  ctx.save();
  ctx.translate(cx, topY + artH * 0.5);
  ctx.rotate(0.055);
  const cardW = 460;
  const cardH = 268;
  ctx.fillStyle = ink;
  ctx.fillRect(-cardW / 2 + 14, -cardH / 2 + 14, cardW, cardH);
  ctx.fillStyle = '#FFFDF6';
  ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH);
  ctx.lineWidth = 10;
  ctx.strokeStyle = ink;
  ctx.strokeRect(-cardW / 2, -cardH / 2, cardW, cardH);

  ctx.fillStyle = ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 106px "Unbounded", system-ui, sans-serif';
  ctx.fillText('THE', 0, -48);
  ctx.fillText('REEL', 0, 56);
  ctx.restore();

  // Danfo stripe bar below art
  const barY = topY + artH + 34;
  const barH = 56;
  ctx.fillStyle = yellow;
  ctx.fillRect(padX, barY, artW, barH);
  ctx.fillStyle = ink;
  ctx.fillRect(padX, barY + barH * 0.28, artW, barH * 0.44);
  ctx.lineWidth = 8;
  ctx.strokeStyle = ink;
  ctx.strokeRect(padX, barY, artW, barH);

  // Bottom footer
  ctx.fillStyle = ink;
  ctx.font = '400 32px "Space Mono", monospace';
  ctx.textBaseline = 'bottom';
  ctx.fillText('EDITED IN NIGERIA', 38, size - 32);

  // Crisp outer jacket frame
  ctx.lineWidth = 12;
  ctx.strokeStyle = ink;
  ctx.strokeRect(6, 6, size - 12, size - 12);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createVinylGrooveTextures(maxAnisotropy: number): {
  colorTex: THREE.CanvasTexture;
  roughTex: THREE.CanvasTexture;
} {
  const size = 1024;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const cCtx = cCanvas.getContext('2d')!;

  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d')!;

  const mid = size / 2;

  // Base dark indigo vinyl
  cCtx.fillStyle = '#14102A';
  cCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#2c2c2c';
  rCtx.fillRect(0, 0, size, size);

  // Micro-grooves
  for (let r = 175; r < 495; r += 3) {
    const shade = r % 9 === 0 ? '#2b2355' : r % 6 === 0 ? '#1c1738' : '#100c22';
    cCtx.beginPath();
    cCtx.arc(mid, mid, r, 0, Math.PI * 2);
    cCtx.lineWidth = 1.6;
    cCtx.strokeStyle = shade;
    cCtx.stroke();

    const roughVal = r % 9 === 0 ? 72 : 34;
    rCtx.beginPath();
    rCtx.arc(mid, mid, r, 0, Math.PI * 2);
    rCtx.lineWidth = 1.5;
    rCtx.strokeStyle = `rgb(${roughVal},${roughVal},${roughVal})`;
    rCtx.stroke();
  }

  // Subtle track break bands
  [255, 345, 435].forEach((bandR) => {
    cCtx.beginPath();
    cCtx.arc(mid, mid, bandR, 0, Math.PI * 2);
    cCtx.lineWidth = 5;
    cCtx.strokeStyle = '#0b0819';
    cCtx.stroke();
  });

  // Pink center label
  cCtx.beginPath();
  cCtx.arc(mid, mid, 168, 0, Math.PI * 2);
  cCtx.fillStyle = '#FF4FA3';
  cCtx.fill();
  cCtx.lineWidth = 8;
  cCtx.strokeStyle = '#14102A';
  cCtx.stroke();

  // Inner lime accent ring
  cCtx.beginPath();
  cCtx.arc(mid, mid, 142, 0, Math.PI * 2);
  cCtx.lineWidth = 3;
  cCtx.strokeStyle = '#14102A';
  cCtx.stroke();

  cCtx.fillStyle = '#14102A';
  cCtx.textAlign = 'center';
  cCtx.textBaseline = 'middle';
  cCtx.font = '700 28px "Space Mono", monospace';
  cCtx.fillText('ISRAEL EDITS', mid, mid - 72);
  cCtx.font = '700 26px "Space Mono", monospace';
  cCtx.fillText('VOL. 1 · 45 RPM', mid, mid + 72);

  // Matte label roughness
  rCtx.beginPath();
  rCtx.arc(mid, mid, 168, 0, Math.PI * 2);
  rCtx.fillStyle = '#a0a0a0';
  rCtx.fill();

  const colorTex = new THREE.CanvasTexture(cCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = maxAnisotropy;

  const roughTex = new THREE.CanvasTexture(rCanvas);
  roughTex.anisotropy = maxAnisotropy;

  return { colorTex, roughTex };
}

function createStarShape(outerR: number, innerR: number, points = 8): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

export function Hero3DStage(): React.JSX.Element {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0.15, 0.35, 6.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Studio 3-point warm/cool lighting
    const hemiLight = new THREE.HemisphereLight(0xfff6e5, 0x261d4a, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4d6, 1.85);
    keyLight.position.set(4.5, 6, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    const d = 3.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff4fa3, 1.15);
    rimLight.position.set(-4.5, -2.5, 3.5);
    scene.add(rimLight);

    const limeFill = new THREE.PointLight(0xc6f432, 2.2, 12, 1.5);
    limeFill.position.set(2.8, -2.2, 2.4);
    scene.add(limeFill);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const jacketFrontTex = createJacketFrontTexture(maxAniso);
    const { colorTex: vinylTex, roughTex: vinylRoughTex } = createVinylGrooveTextures(maxAniso);

    // Master assembly tilted toward viewer like a studio desk display
    const studioRig = new THREE.Group();
    studioRig.rotation.set(0.18, -0.22, 0);
    scene.add(studioRig);

    // 1) Composite 3D Vinyl Record Assembly (emerges from the right edge of sleeve)
    const discAssembly = new THREE.Group();
    discAssembly.position.set(0.68, -0.14, -0.06);
    studioRig.add(discAssembly);

    const discSpinGroup = new THREE.Group();
    discAssembly.add(discSpinGroup);

    const vinylMat = new THREE.MeshPhysicalMaterial({
      map: vinylTex,
      roughnessMap: vinylRoughTex,
      roughness: 0.24,
      metalness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
      anisotropy: 0.7,
    });
    const vinylEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x14102a,
      roughness: 0.35,
      metalness: 0.15,
    });

    // Main grooved LP platter (oriented to face +Z)
    const vinylGeo = new THREE.CylinderGeometry(1.18, 1.18, 0.055, 72);
    vinylGeo.rotateX(Math.PI / 2);
    const vinylMesh = new THREE.Mesh(vinylGeo, [vinylEdgeMat, vinylMat, vinylMat]);
    vinylMesh.castShadow = !isSoftwareGl;
    vinylMesh.receiveShadow = !isSoftwareGl;
    discSpinGroup.add(vinylMesh);

    // Beveled outer rim lip
    const outerLipGeo = new THREE.TorusGeometry(1.17, 0.025, 16, 72);
    const outerLipMesh = new THREE.Mesh(outerLipGeo, vinylEdgeMat);
    discSpinGroup.add(outerLipMesh);

    // Brushed chrome center spindle collar & pin
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xe6e8f0,
      metalness: 0.92,
      roughness: 0.18,
    });
    const spindleBaseGeo = new THREE.CylinderGeometry(0.065, 0.085, 0.09, 28);
    spindleBaseGeo.rotateX(Math.PI / 2);
    const spindleBase = new THREE.Mesh(spindleBaseGeo, metalMat);
    spindleBase.position.z = 0.03;
    discSpinGroup.add(spindleBase);

    const spindleHoleGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.12, 24);
    spindleHoleGeo.rotateX(Math.PI / 2);
    const spindleHole = new THREE.Mesh(spindleHoleGeo, vinylEdgeMat);
    spindleHole.position.z = 0.035;
    discSpinGroup.add(spindleHole);

    // 2) Composite 3D Vinyl Jacket Sleeve (multi-part beveled box + back spine + front art)
    const sleeveGroup = new THREE.Group();
    sleeveGroup.position.set(-0.56, 0.14, 0.22);
    sleeveGroup.rotation.set(0.02, 0.12, -0.09);
    studioRig.add(sleeveGroup);

    const jacketShape = new THREE.Shape();
    const jW = 2.04;
    const jH = 2.04;
    const cr = 0.05;
    jacketShape.moveTo(-jW / 2 + cr, -jH / 2);
    jacketShape.lineTo(jW / 2 - cr, -jH / 2);
    jacketShape.quadraticCurveTo(jW / 2, -jH / 2, jW / 2, -jH / 2 + cr);
    jacketShape.lineTo(jW / 2, jH / 2 - cr);
    jacketShape.quadraticCurveTo(jW / 2, jH / 2, jW / 2 - cr, jH / 2);
    jacketShape.lineTo(-jW / 2 + cr, jH / 2);
    jacketShape.quadraticCurveTo(-jW / 2, jH / 2, -jW / 2, jH / 2 - cr);
    jacketShape.lineTo(-jW / 2, -jH / 2 + cr);
    jacketShape.quadraticCurveTo(-jW / 2, -jH / 2, -jW / 2 + cr, -jH / 2);

    const sleeveGeo = new THREE.ExtrudeGeometry(jacketShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    sleeveGeo.center();

    const sleeveSideMat = new THREE.MeshStandardMaterial({
      color: 0x14102a,
      roughness: 0.52,
      metalness: 0.05,
    });
    const sleeveBodyMesh = new THREE.Mesh(sleeveGeo, sleeveSideMat);
    sleeveBodyMesh.castShadow = !isSoftwareGl;
    sleeveBodyMesh.receiveShadow = !isSoftwareGl;
    sleeveGroup.add(sleeveBodyMesh);

    const sleeveFrontArtMat = new THREE.MeshStandardMaterial({
      map: jacketFrontTex,
      roughness: 0.36,
      metalness: 0.04,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const frontArtGeo = new THREE.PlaneGeometry(1.98, 1.98);
    const frontArtMesh = new THREE.Mesh(frontArtGeo, sleeveFrontArtMat);
    frontArtMesh.position.z = 0.088;
    frontArtMesh.receiveShadow = !isSoftwareGl;
    sleeveGroup.add(frontArtMesh);

    // Cream cardboard pocket edge on right opening
    const pocketMat = new THREE.MeshStandardMaterial({
      color: 0xfffdf6,
      roughness: 0.72,
      metalness: 0.02,
    });
    const pocketSlotGeo = new THREE.BoxGeometry(0.04, 1.88, 0.08);
    const pocketSlot = new THREE.Mesh(pocketSlotGeo, pocketMat);
    pocketSlot.position.set(1.03, 0, 0);
    sleeveGroup.add(pocketSlot);

    // 3) Composite 3D Tonearm (pivot cylinder + counterweight + bent S-tube + headshell)
    const tonearmGroup = new THREE.Group();
    tonearmGroup.position.set(1.56, 0.88, 0.24);
    studioRig.add(tonearmGroup);

    const pivotMat = new THREE.MeshStandardMaterial({
      color: 0x241d46,
      roughness: 0.28,
      metalness: 0.75,
    });
    const pivotBaseGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.14, 32);
    pivotBaseGeo.rotateX(Math.PI / 2);
    const pivotBase = new THREE.Mesh(pivotBaseGeo, pivotMat);
    tonearmGroup.add(pivotBase);

    const turretGeo = new THREE.CylinderGeometry(0.1, 0.11, 0.14, 24);
    turretGeo.rotateX(Math.PI / 2);
    const turret = new THREE.Mesh(turretGeo, metalMat);
    turret.position.z = 0.1;
    tonearmGroup.add(turret);

    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.08, 0.26, 0.12),
      new THREE.Vector3(0.0, 0.0, 0.12),
      new THREE.Vector3(-0.08, -0.45, 0.11),
      new THREE.Vector3(-0.22, -0.82, 0.09),
      new THREE.Vector3(-0.34, -1.04, 0.06),
    ]);
    const armTubeGeo = new THREE.TubeGeometry(armCurve, 28, 0.024, 12, false);
    const armTube = new THREE.Mesh(armTubeGeo, metalMat);
    armTube.castShadow = !isSoftwareGl;
    tonearmGroup.add(armTube);

    const counterWeightGeo = new THREE.CylinderGeometry(0.078, 0.078, 0.13, 24);
    const counterWeight = new THREE.Mesh(counterWeightGeo, pivotMat);
    counterWeight.position.set(0.07, 0.23, 0.12);
    counterWeight.rotation.z = -0.22;
    tonearmGroup.add(counterWeight);

    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xffd21f,
      roughness: 0.25,
      metalness: 0.8,
    });
    const headshellGroup = new THREE.Group();
    headshellGroup.position.set(-0.36, -1.08, 0.04);
    headshellGroup.rotation.z = -0.42;
    tonearmGroup.add(headshellGroup);

    const shellGeo = new THREE.BoxGeometry(0.11, 0.2, 0.07);
    const shell = new THREE.Mesh(shellGeo, vinylEdgeMat);
    headshellGroup.add(shell);

    const stylusGeo = new THREE.BoxGeometry(0.06, 0.09, 0.05);
    const stylus = new THREE.Mesh(stylusGeo, goldAccentMat);
    stylus.position.set(0, -0.05, -0.04);
    headshellGroup.add(stylus);

    // 4) Floating Composite 3D Studio Tokens orbiting around the centerpiece
    // Token A: Lime 8-point bevelled editorial star
    const starToken = new THREE.Group();
    starToken.position.set(1.42, -1.25, 0.55);
    studioRig.add(starToken);

    const starShape = createStarShape(0.32, 0.17, 8);
    const starGeo = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    starGeo.center();
    const limeEnamelMat = new THREE.MeshPhysicalMaterial({
      color: 0xc6f432,
      roughness: 0.25,
      metalness: 0.12,
      clearcoat: 0.8,
    });
    const starMesh = new THREE.Mesh(starGeo, limeEnamelMat);
    starMesh.castShadow = !isSoftwareGl;
    starToken.add(starMesh);

    const starCoreGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.15, 20);
    starCoreGeo.rotateX(Math.PI / 2);
    const starCore = new THREE.Mesh(starCoreGeo, vinylEdgeMat);
    starToken.add(starCore);

    // Token B: Mini 3D Cassette Tape badge (top-right / mid-left accent)
    const cassetteToken = new THREE.Group();
    cassetteToken.position.set(-1.55, -1.16, 0.56);
    cassetteToken.rotation.set(0.18, 0.35, 0.18);
    studioRig.add(cassetteToken);

    const pinkMat = new THREE.MeshPhysicalMaterial({
      color: 0xff4fa3,
      roughness: 0.28,
      metalness: 0.1,
      clearcoat: 0.7,
    });
    const cassBodyGeo = new THREE.BoxGeometry(0.56, 0.36, 0.1);
    const cassBody = new THREE.Mesh(cassBodyGeo, pinkMat);
    cassBody.castShadow = !isSoftwareGl;
    cassetteToken.add(cassBody);

    const cassWindowGeo = new THREE.BoxGeometry(0.42, 0.16, 0.115);
    const cassWindow = new THREE.Mesh(cassWindowGeo, goldAccentMat);
    cassWindow.position.y = 0.02;
    cassetteToken.add(cassWindow);

    const reelGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.125, 16);
    reelGeo.rotateX(Math.PI / 2);
    const reelL = new THREE.Mesh(reelGeo, vinylEdgeMat);
    reelL.position.set(-0.11, 0.02, 0);
    const reelR = new THREE.Mesh(reelGeo, vinylEdgeMat);
    reelR.position.set(0.11, 0.02, 0);
    cassetteToken.add(reelL, reelR);

    // Token C: Top floating cinema aperture ring / clapper dial
    const ringToken = new THREE.Group();
    ringToken.position.set(0.56, 1.44, 0.45);
    ringToken.rotation.set(-0.15, -0.25, -0.14);
    studioRig.add(ringToken);

    const torusMat = new THREE.MeshStandardMaterial({
      color: 0xb79bff,
      roughness: 0.28,
      metalness: 0.2,
    });
    const outerRingGeo = new THREE.TorusGeometry(0.24, 0.06, 18, 36);
    const outerRing = new THREE.Mesh(outerRingGeo, torusMat);
    ringToken.add(outerRing);

    const innerSphereGeo = new THREE.SphereGeometry(0.1, 20, 20);
    const innerSphere = new THREE.Mesh(innerSphereGeo, goldAccentMat);
    ringToken.add(innerSphere);

    // Warm studio glow floor shadow catcher (subtle contact grounding beneath floating assembly)
    const contactGeo = new THREE.PlaneGeometry(5.2, 5.2);
    const contactCanvas = document.createElement('canvas');
    contactCanvas.width = 256;
    contactCanvas.height = 256;
    const gCtx = contactCanvas.getContext('2d')!;
    const grad = gCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, 'rgba(20, 16, 42, 0.28)');
    grad.addColorStop(0.55, 'rgba(20, 16, 42, 0.08)');
    grad.addColorStop(1, 'rgba(20, 16, 42, 0)');
    gCtx.fillStyle = grad;
    gCtx.fillRect(0, 0, 256, 256);
    const contactTex = new THREE.CanvasTexture(contactCanvas);
    const contactMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.75,
    });
    const contactPlane = new THREE.Mesh(contactGeo, contactMat);
    contactPlane.position.set(0.1, -1.78, -0.4);
    contactPlane.rotation.x = -Math.PI / 2 + 0.14;
    scene.add(contactPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax & drag-to-inspect state
    let targetRotX = 0.14;
    let targetRotY = -0.22;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        dragOffsetY = THREE.MathUtils.clamp(dragOffsetY + dx * 0.0085, -0.75, 0.75);
        dragOffsetX = THREE.MathUtils.clamp(dragOffsetX + dy * 0.0065, -0.48, 0.48);
        return;
      }

      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = -0.22 + nx * 0.24;
      targetRotX = 0.14 + ny * 0.16;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      isDragging = false;
      targetRotX = 0.14;
      targetRotY = -0.22;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('pointerleave', onPointerLeave);

    // ResizeObserver handles fluid container growth accurately
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 200);
        const h = Math.max(entry.contentRect.height, 200);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    // Animation loop with scroll-velocity spin & zero GC
    const timer = new THREE.Timer();
    timer.connect(document);
    let frameId = 0;
    let disposed = false;
    let lastScrollY = window.scrollY;
    let scrollVel = 0;
    let discAngle = 0;

    function afterDraw(cb: (timestamp?: number) => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(() => cb(), 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(() => cb(), 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick(timestamp?: number) {
      if (disposed) return;

      timer.update(timestamp);
      const delta = Math.min(timer.getDelta(), 0.08);
      const elapsed = timer.getElapsed();
      const isPaused = reducedMotion || document.documentElement.classList.contains('still');

      // Scroll velocity impulse on turntable
      const currentY = window.scrollY;
      const dy = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      scrollVel = scrollVel * 0.9 + dy * 0.015;

      if (!isPaused) {
        discAngle -= delta * (0.85 + Math.min(scrollVel, 8));
        discSpinGroup.rotation.z = discAngle;

        // Gentle spring-back on drag offset when released
        if (!isDragging) {
          dragOffsetX = THREE.MathUtils.damp(dragOffsetX, 0, 3.2, delta);
          dragOffsetY = THREE.MathUtils.damp(dragOffsetY, 0, 3.2, delta);
        }

        // Orbiting tokens bob in 3D space
        starToken.position.y = -1.25 + Math.sin(elapsed * 1.4) * 0.09;
        starToken.rotation.z = elapsed * 0.45;
        starToken.rotation.y = Math.sin(elapsed * 0.9) * 0.28;

        cassetteToken.position.y = -1.16 + Math.cos(elapsed * 1.2 + 1) * 0.08;
        cassetteToken.rotation.y = 0.35 + Math.sin(elapsed * 0.8) * 0.16;

        ringToken.position.y = 1.44 + Math.sin(elapsed * 1.6 + 2) * 0.08;
        ringToken.rotation.x = -0.15 + elapsed * 0.55;
        ringToken.rotation.y = -0.25 + Math.cos(elapsed * 0.7) * 0.25;

        sleeveGroup.position.y = 0.14 + Math.sin(elapsed * 0.95) * 0.035;
      }

      const desiredX = targetRotX + dragOffsetX;
      const desiredY = targetRotY + dragOffsetY;
      studioRig.rotation.x = THREE.MathUtils.damp(studioRig.rotation.x, desiredX, 6, delta);
      studioRig.rotation.y = THREE.MathUtils.damp(studioRig.rotation.y, desiredY, 6, delta);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      timer.dispose();
      ro.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('pointerleave', onPointerLeave);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      jacketFrontTex.dispose();
      vinylTex.dispose();
      vinylRoughTex.dispose();
      contactTex.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="hero-3d-canvas-mount"
      aria-label="Interactive 3D vinyl record and reel sleeve — move pointer or drag to tilt"
    />
  );
}
