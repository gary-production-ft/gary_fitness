import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type EquipmentModelId = 'plate' | 'dumbbell' | 'kettlebell' | 'gyro';
export type LightingPreset = 'studio' | 'volt';

interface EquipmentViewer3DProps {
  modelId: EquipmentModelId;
  autoRotate: boolean;
  lightingPreset: LightingPreset;
  resetSignal: number;
}

function createKnurlTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    const step = 8;
    for (let y = 0; y < 256; y += step) {
      for (let x = 0; x < 256; x += step) {
        ctx.fillStyle = (x + y) % (step * 2) === 0 ? '#d8d8d8' : '#3a3a3a';
        ctx.beginPath();
        ctx.moveTo(x + step / 2, y);
        ctx.lineTo(x + step, y + step / 2);
        ctx.lineTo(x + step / 2, y + step);
        ctx.lineTo(x, y + step / 2);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 3);
  return tex;
}

function buildEquipmentGroup(
  modelId: EquipmentModelId,
  knurlTex: THREE.Texture
): THREE.Group {
  const group = new THREE.Group();

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: '#18181e',
    metalness: 0.9,
    roughness: 0.25,
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#eaeaf0',
    metalness: 1.0,
    roughness: 0.08,
  });

  const knurledChromeMat = new THREE.MeshStandardMaterial({
    color: '#d4d4dc',
    metalness: 0.96,
    roughness: 0.3,
    bumpMap: knurlTex,
    bumpScale: 0.025,
  });

  const castIronMat = new THREE.MeshStandardMaterial({
    color: '#1c1c22',
    metalness: 0.78,
    roughness: 0.45,
    bumpMap: knurlTex,
    bumpScale: 0.006,
  });

  const voltMat = new THREE.MeshStandardMaterial({
    color: '#C6FF00',
    emissive: '#8dbb00',
    emissiveIntensity: 0.42,
    metalness: 0.55,
    roughness: 0.22,
  });

  if (modelId === 'plate') {
    const profile = [
      new THREE.Vector2(0.38, -0.2),
      new THREE.Vector2(0.56, -0.2),
      new THREE.Vector2(0.62, -0.11),
      new THREE.Vector2(1.38, -0.11),
      new THREE.Vector2(1.5, -0.24),
      new THREE.Vector2(1.88, -0.24),
      new THREE.Vector2(1.98, -0.15),
      new THREE.Vector2(1.98, 0.15),
      new THREE.Vector2(1.88, 0.24),
      new THREE.Vector2(1.5, 0.24),
      new THREE.Vector2(1.38, 0.11),
      new THREE.Vector2(0.62, 0.11),
      new THREE.Vector2(0.56, 0.2),
      new THREE.Vector2(0.38, 0.2),
    ];
    const plateGeo = new THREE.LatheGeometry(profile, 72);
    plateGeo.rotateX(Math.PI / 2);
    group.add(new THREE.Mesh(plateGeo, titaniumMat));

    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 0.4, 0.42, 48, 1, true).rotateX(Math.PI / 2),
      chromeMat
    );
    group.add(hub);

    const rimFront = new THREE.Mesh(new THREE.TorusGeometry(1.69, 0.028, 16, 72), voltMat);
    rimFront.position.z = 0.245;
    const rimBack = rimFront.clone();
    rimBack.position.z = -0.245;
    group.add(rimFront, rimBack);

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.96, 0.02, 16, 72), chromeMat);
    group.add(outerRing);

    const boltGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.28, 6).rotateX(Math.PI / 2);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const bolt = new THREE.Mesh(boltGeo, chromeMat);
      bolt.position.set(Math.cos(a) * 0.96, Math.sin(a) * 0.96, 0);
      group.add(bolt);
    }
    group.rotation.set(0.25, 0.45, 0);
  } else if (modelId === 'dumbbell') {
    // Ergonomic Chrome Knurled Handle
    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.115, 1.75, 36).rotateZ(Math.PI / 2),
      knurledChromeMat
    );
    group.add(handle);

    // Tapered Grip Collars
    const collarGeo = new THREE.CylinderGeometry(0.16, 0.125, 0.14, 32).rotateZ(Math.PI / 2);
    const leftCollar = new THREE.Mesh(collarGeo, chromeMat);
    leftCollar.position.x = -0.82;
    const rightCollar = new THREE.Mesh(collarGeo, chromeMat);
    rightCollar.position.x = 0.82;
    rightCollar.rotation.z = Math.PI;
    group.add(leftCollar, rightCollar);

    // Machined 10-sided Dumbbell Heads
    [-1, 1].forEach((side) => {
      const headGroup = new THREE.Group();
      headGroup.position.x = side * 1.18;

      const mainBlock = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.68, 0.52, 10).rotateZ(Math.PI / 2),
        titaniumMat
      );
      headGroup.add(mainBlock);

      const bevelIn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.56, 0.12, 10).rotateZ(Math.PI / 2),
        titaniumMat
      );
      bevelIn.position.x = -side * 0.32;
      if (side === -1) bevelIn.rotation.z = Math.PI;
      headGroup.add(bevelIn);

      const endCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.56, 0.68, 0.12, 10).rotateZ(Math.PI / 2),
        titaniumMat
      );
      endCap.position.x = side * 0.32;
      if (side === -1) endCap.rotation.z = Math.PI;
      headGroup.add(endCap);

      const voltBand = new THREE.Mesh(
        new THREE.TorusGeometry(0.66, 0.022, 14, 48).rotateY(Math.PI / 2),
        voltMat
      );
      voltBand.position.x = -side * 0.24;
      headGroup.add(voltBand);

      const endBadge = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.04, 32).rotateZ(Math.PI / 2),
        chromeMat
      );
      endBadge.position.x = side * 0.38;
      headGroup.add(endBadge);

      const badgeCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.05, 32).rotateZ(Math.PI / 2),
        voltMat
      );
      badgeCore.position.x = side * 0.39;
      headGroup.add(badgeCore);

      group.add(headGroup);
    });
    group.rotation.set(0.28, -0.5, 0.15);
  } else if (modelId === 'kettlebell') {
    // Sculpted Cast-Iron Sphere Bell
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.95, 48, 36), castIronMat);
    sphere.position.y = -0.35;
    sphere.scale.set(1, 0.94, 1);
    group.add(sphere);

    // Machined Flat Base Pad
    const basePad = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.16, 40), chromeMat);
    basePad.position.y = -1.16;
    group.add(basePad);

    // Volt Anodized Competition Collar Ring
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.035, 16, 48).rotateX(Math.PI / 2), voltMat);
    collar.position.y = 0.26;
    group.add(collar);

    // Continuous Ergonomic Horn Handle
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.54, 0.24, 0),
      new THREE.Vector3(-0.72, 0.85, 0),
      new THREE.Vector3(-0.36, 1.24, 0),
      new THREE.Vector3(0, 1.3, 0),
      new THREE.Vector3(0.36, 1.24, 0),
      new THREE.Vector3(0.72, 0.85, 0),
      new THREE.Vector3(0.54, 0.24, 0),
    ]);
    const handleGeo = new THREE.TubeGeometry(curve, 64, 0.13, 24, false);
    const handle = new THREE.Mesh(handleGeo, chromeMat);
    group.add(handle);

    // Front Brand Medallion
    const med = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, 0.08, 32).rotateX(Math.PI / 2),
      titaniumMat
    );
    med.position.set(0, -0.35, 0.91);
    const medRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.018, 12, 36), voltMat);
    medRing.position.set(0, -0.35, 0.95);
    group.add(med, medRing);

    group.rotation.set(0.12, -0.4, 0);
  } else {
    // Gary Kinetic Core (Luxury Abstract Sculpture)
    const coreGlass = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.55, 2),
      new THREE.MeshPhysicalMaterial({
        color: '#0e1014',
        metalness: 0.15,
        roughness: 0.08,
        transmission: 0.65,
        thickness: 0.8,
        ior: 1.5,
        clearcoat: 1,
      })
    );
    group.add(coreGlass);

    const innerVolt = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), voltMat);
    group.add(innerVolt);

    const ringSpecs = [
      { r: 1.05, tube: 0.045, rot: [0.4, 0.2, 0], mat: chromeMat },
      { r: 1.35, tube: 0.032, rot: [-0.7, 0.5, 0.2], mat: titaniumMat },
      { r: 1.65, tube: 0.024, rot: [0.2, -0.8, 0.5], mat: voltMat },
      { r: 1.92, tube: 0.018, rot: [1.1, 0.3, -0.4], mat: chromeMat },
    ];
    ringSpecs.forEach((spec, idx) => {
      const mesh = new THREE.Mesh(new THREE.TorusGeometry(spec.r, spec.tube, 20, 96), spec.mat);
      mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
      mesh.name = `gyro-ring-${idx}`;
      group.add(mesh);
    });
  }

  return group;
}

export const EquipmentViewer3D: React.FC<EquipmentViewer3DProps> = ({
  modelId,
  autoRotate,
  lightingPreset,
  resetSignal,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const activeGroupRef = useRef<THREE.Group | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const lightsRef = useRef<{
    key: THREE.DirectionalLight;
    volt: THREE.PointLight;
    cool: THREE.PointLight;
  } | null>(null);
  const knurlTexRef = useRef<THREE.CanvasTexture | null>(null);
  const autoRotateRef = useRef(autoRotate);
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || 500, container.clientHeight || 420);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 500) / (container.clientHeight || 420),
      0.1,
      100
    );
    camera.position.set(0, 0.45, 6.2);
    cameraRef.current = camera;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const ambient = new THREE.AmbientLight('#ffffff', 0.4);
    const keyLight = new THREE.DirectionalLight('#ffffff', 2.4);
    keyLight.position.set(4, 6, 5);
    const voltRim = new THREE.PointLight('#C6FF00', 18, 20, 1.5);
    voltRim.position.set(-3.5, -1.5, 3.5);
    const coolRim = new THREE.PointLight('#9CC4FF', 12, 18, 1.5);
    coolRim.position.set(3.5, 2.5, -3);
    scene.add(ambient, keyLight, voltRim, coolRim);
    lightsRef.current = { key: keyLight, volt: voltRim, cool: coolRim };

    // Subtle Studio Floor Grid Disc
    const floorRingGeo = new THREE.RingGeometry(1.7, 1.73, 72);
    floorRingGeo.rotateX(-Math.PI / 2);
    const floorRingMat = new THREE.MeshBasicMaterial({
      color: '#C6FF00',
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
    });
    const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
    floorRing.position.y = -1.65;
    scene.add(floorRing);

    const knurlTex = createKnurlTexture();
    knurlTexRef.current = knurlTex;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.78;
    controlsRef.current = controls;

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const startTime = performance.now();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = (performance.now() - startTime) * 0.001;
      if (activeGroupRef.current && !prefersReducedMotion) {
        if (autoRotateRef.current) {
          activeGroupRef.current.rotation.y += 0.0055;
        }
        activeGroupRef.current.position.y = Math.sin(t * 1.1) * 0.06;

        activeGroupRef.current.children.forEach((child, idx) => {
          if (child.name.startsWith('gyro-ring-')) {
            child.rotation.z += (idx % 2 === 0 ? 1 : -1) * 0.006;
          }
        });
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      io.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      knurlTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRef.current = null;
      activeGroupRef.current = null;
    };
  }, []);

  // Swap 3D Equipment Mesh cleanly when modelId changes
  useEffect(() => {
    const scene = sceneRef.current;
    const knurlTex = knurlTexRef.current;
    if (!scene || !knurlTex) return;

    if (activeGroupRef.current) {
      scene.remove(activeGroupRef.current);
      activeGroupRef.current.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    }

    const nextGroup = buildEquipmentGroup(modelId, knurlTex);
    scene.add(nextGroup);
    activeGroupRef.current = nextGroup;
  }, [modelId]);

  // Lighting preset adjustment
  useEffect(() => {
    const lights = lightsRef.current;
    if (!lights) return;
    if (lightingPreset === 'volt') {
      lights.key.intensity = 1.6;
      lights.volt.intensity = 34;
      lights.cool.intensity = 6;
    } else {
      lights.key.intensity = 2.6;
      lights.volt.intensity = 16;
      lights.cool.intensity = 14;
    }
  }, [lightingPreset]);

  // Camera reset
  useEffect(() => {
    if (resetSignal === 0) return;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (camera && controls) {
      camera.position.set(0, 0.45, 6.2);
      controls.target.set(0, 0, 0);
      controls.update();
    }
  }, [resetSignal]);

  if (webglFailed) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#0C0C0F] text-[#9898A4] font-mono-tech text-xs uppercase tracking-widest">
        3D Studio Preview Requires WebGL
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label={`Interactive 3D model viewer for ${modelId}`}
      className="w-full h-full cursor-grab active:cursor-grabbing touch-pan-y select-none"
    />
  );
};
