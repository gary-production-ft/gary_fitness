import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Hero3DStageProps {
  className?: string;
}

/**
 * Generates a subtle procedural brushed-metal bump/roughness canvas texture
 * so metallic surfaces catch realistic radial & linear studio highlights.
 */
function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      const y = Math.random() * 256;
      const alpha = 0.04 + Math.random() * 0.1;
      ctx.strokeStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

export const Hero3DStage: React.FC<Hero3DStageProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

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
    renderer.setSize(container.clientWidth || 500, container.clientHeight || 500);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 500) / (container.clientHeight || 500),
      0.1,
      100
    );
    camera.position.set(0, 0.15, 8.45);

    // Studio Reflection Environment (critical for realistic chrome/titanium)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Key & Rim Lights
    const ambient = new THREE.AmbientLight('#ffffff', 0.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.4);
    keyLight.position.set(4.5, 5.5, 5);
    scene.add(keyLight);

    const voltRim = new THREE.PointLight('#D4D4D8', 18, 18, 1.5);
    voltRim.position.set(-3.2, -1.8, 3.2);
    scene.add(voltRim);

    const coolRim = new THREE.PointLight('#9CC4FF', 10, 16, 1.5);
    coolRim.position.set(3.6, 2.8, -2.5);
    scene.add(coolRim);

    const brushedTex = createBrushedMetalTexture();

    // Materials
    const darkTitaniumMat = new THREE.MeshStandardMaterial({
      color: '#17171c',
      metalness: 0.92,
      roughness: 0.22,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.008,
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: '#e8e8ee',
      metalness: 1.0,
      roughness: 0.08,
      roughnessMap: brushedTex,
    });

    const voltAnodizedMat = new THREE.MeshStandardMaterial({
      color: '#D4D4D8',
      emissive: '#71717A',
      emissiveIntensity: 0.48,
      metalness: 0.65,
      roughness: 0.22,
    });

    const frostedGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#101215',
      metalness: 0.1,
      roughness: 0.14,
      transmission: 0.6,
      thickness: 0.4,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    // Root Assembly Group
    const rootGroup = new THREE.Group();
    rootGroup.rotation.set(0.18, -0.35, 0.06);
    scene.add(rootGroup);

    // 1. Machined Olympic Calibration Plate (Lathe Profile)
    const lathePoints = [
      new THREE.Vector2(0.42, -0.18),
      new THREE.Vector2(0.58, -0.18),
      new THREE.Vector2(0.62, -0.11),
      new THREE.Vector2(1.42, -0.11),
      new THREE.Vector2(1.52, -0.22),
      new THREE.Vector2(1.88, -0.22),
      new THREE.Vector2(1.98, -0.14),
      new THREE.Vector2(1.98, 0.14),
      new THREE.Vector2(1.88, 0.22),
      new THREE.Vector2(1.52, 0.22),
      new THREE.Vector2(1.42, 0.11),
      new THREE.Vector2(0.62, 0.11),
      new THREE.Vector2(0.58, 0.18),
      new THREE.Vector2(0.42, 0.18),
    ];
    const plateGeo = new THREE.LatheGeometry(lathePoints, 72);
    plateGeo.rotateX(Math.PI / 2);
    const plateMesh = new THREE.Mesh(plateGeo, darkTitaniumMat);
    rootGroup.add(plateMesh);

    // Chrome inner collar sleeve
    const hubCollarGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.4, 48, 1, true);
    hubCollarGeo.rotateX(Math.PI / 2);
    const hubCollar = new THREE.Mesh(hubCollarGeo, chromeMat);
    rootGroup.add(hubCollar);

    // Hub machined flange rings (front & back)
    const flangeGeo = new THREE.TorusGeometry(0.54, 0.032, 16, 48);
    const frontFlange = new THREE.Mesh(flangeGeo, chromeMat);
    frontFlange.position.z = 0.18;
    const backFlange = new THREE.Mesh(flangeGeo, chromeMat);
    backFlange.position.z = -0.18;
    rootGroup.add(frontFlange, backFlange);

    // 6 Precision Hex Bolts around the hub
    const boltGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.28, 6);
    boltGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const bolt = new THREE.Mesh(boltGeo, chromeMat);
      bolt.position.set(Math.cos(angle) * 0.88, Math.sin(angle) * 0.88, 0);
      rootGroup.add(bolt);
    }

    // Embedded Volt Accent Rings on Plate Rim
    const voltRimGeo = new THREE.TorusGeometry(1.7, 0.025, 16, 72);
    const voltFrontRing = new THREE.Mesh(voltRimGeo, voltAnodizedMat);
    voltFrontRing.position.z = 0.225;
    const voltBackRing = new THREE.Mesh(voltRimGeo, voltAnodizedMat);
    voltBackRing.position.z = -0.225;
    rootGroup.add(voltFrontRing, voltBackRing);

    // Outer Sculpted Chrome Bezel Ring
    const outerChromeGeo = new THREE.TorusGeometry(1.96, 0.022, 16, 80);
    const outerChrome = new THREE.Mesh(outerChromeGeo, chromeMat);
    rootGroup.add(outerChrome);

    // 2. Orbiting Gyroscopic Rings (Luxury kinetic framing)
    const gyroRing1Geo = new THREE.TorusGeometry(2.38, 0.018, 16, 96);
    const gyroRing1 = new THREE.Mesh(gyroRing1Geo, chromeMat);
    gyroRing1.rotation.set(0.65, 0.4, 0);
    rootGroup.add(gyroRing1);

    const gyroRing2Geo = new THREE.TorusGeometry(2.62, 0.012, 12, 96);
    const gyroRing2 = new THREE.Mesh(gyroRing2Geo, voltAnodizedMat);
    gyroRing2.rotation.set(-0.55, 0.75, 0.3);
    rootGroup.add(gyroRing2);

    // Suspended Glassmorphic Core Crystal inside plate center
    const coreGeo = new THREE.OctahedronGeometry(0.24, 1);
    const coreMesh = new THREE.Mesh(coreGeo, frostedGlassMat);
    rootGroup.add(coreMesh);

    const innerVoltOrbGeo = new THREE.IcosahedronGeometry(0.11, 1);
    const innerVoltOrb = new THREE.Mesh(innerVoltOrbGeo, voltAnodizedMat);
    rootGroup.add(innerVoltOrb);

    // 3. Ambient Floating Micro-Particles
    const particleCount = isMobile ? 45 : 90;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      positions[i * 3] = r * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = r * Math.sin(phi) * 0.8;
      positions[i * 3 + 2] = r * Math.sin(theta) * Math.cos(phi);
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: '#D4D4D8',
      size: 0.032,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Pointer Parallax State
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Visibility & IntersectionObserver pause
    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    const startTime = performance.now();

    const renderStatic = () => {
      renderer.render(scene, camera);
    };

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      const t = (performance.now() - startTime) * 0.001;
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      rootGroup.rotation.y = -0.35 + Math.sin(t * 0.45) * 0.22 + pointer.x * 0.32;
      rootGroup.rotation.x = 0.18 + Math.cos(t * 0.38) * 0.08 + pointer.y * 0.22;
      rootGroup.position.y = Math.sin(t * 1.15) * 0.09;

      gyroRing1.rotation.z = t * 0.28;
      gyroRing1.rotation.x = 0.65 + Math.sin(t * 0.4) * 0.1;

      gyroRing2.rotation.z = -t * 0.36;
      gyroRing2.rotation.y = 0.75 + Math.cos(t * 0.35) * 0.12;

      coreMesh.rotation.y = t * 0.65;
      coreMesh.rotation.x = t * 0.4;
      innerVoltOrb.rotation.y = -t * 0.9;

      particles.rotation.y = t * 0.04;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderStatic();
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      resizeObserver.disconnect();
      io.disconnect();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      brushedTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <div className="w-64 h-64 rounded-full border-2 border-[#D4D4D8]/40 bg-[#121216] flex items-center justify-center shadow-[0_0_80px_rgba(212,212,216,0.18)]">
          <span className="font-display text-5xl text-[#D4D4D8] tracking-widest">GF // 25KG</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`w-full h-full relative select-none ${className}`}
    />
  );
};
