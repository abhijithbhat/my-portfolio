import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProofEngineFallback from './ProofEngineFallback';
import ScrollNarrativeHUD from './ScrollNarrativeHUD';

gsap.registerPlugin(ScrollTrigger);

export interface ProofEngineSceneProps {
  currentStage: number;
  onStageChange?: (stage: number) => void;
  interactive?: boolean;
}

export const ProofEngineScene: React.FC<ProofEngineSceneProps> = ({
  onStageChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webGlSupported, setWebGlSupported] = useState<boolean>(true);
  const [activeStage, setActiveStage] = useState<number>(1);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // References to preserve Three.js state across rerenders
  const threeState = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    engineGroup: THREE.Group;
    nucleus: THREE.Mesh;
    nucleusWire: THREE.LineSegments;
    innerCore: THREE.Mesh;
    outerRing: THREE.Group;
    midRing: THREE.Group;
    innerRing: THREE.Group;
    verificationGate: THREE.Group;
    actionMarker: THREE.Group;
    signalPaths: THREE.Line[];
    nodesGroup: THREE.Group;
    particles: THREE.Points;
    reqId: number | null;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // 1. Detect WebGL capability safely
    try {
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) {
        setWebGlSupported(false);
        return;
      }
    } catch {
      setWebGlSupported(false);
      return;
    }

    // 2. Initialize Three.js Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F6F5F0');
    scene.fog = new THREE.FogExp2('#F6F5F0', 0.04);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 7.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
    } catch {
      setWebGlSupported(false);
      return;
    }

    // 3. Precision Architectural Lighting
    const ambientLight = new THREE.AmbientLight('#FFFFFF', 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.8);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const cobaltFill = new THREE.DirectionalLight('#3156C8', 0.8);
    cobaltFill.position.set(-6, -2, -4);
    scene.add(cobaltFill);

    const warmRim = new THREE.DirectionalLight('#F6EAD8', 0.9);
    warmRim.position.set(0, -6, 4);
    scene.add(warmRim);

    // 4. Construct the Proof Engine Spatial Mechanism
    const engineGroup = new THREE.Group();
    scene.add(engineGroup);

    // --- Palette Materials ---
    const ceramicMaterial = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.25,
      metalness: 0.1,
    });

    const wireframeGrayMat = new THREE.LineBasicMaterial({
      color: '#D9D8D0',
      transparent: true,
      opacity: 0.85,
    });

    const cobaltWireMat = new THREE.LineBasicMaterial({
      color: '#3156C8',
      linewidth: 2,
    });

    const verificationMat = new THREE.MeshStandardMaterial({
      color: '#54745A',
      roughness: 0.3,
      metalness: 0.2,
      emissive: '#54745A',
      emissiveIntensity: 0.2,
    });

    const actionAmberMat = new THREE.MeshStandardMaterial({
      color: '#A96F36',
      roughness: 0.2,
      metalness: 0.4,
      emissive: '#A96F36',
      emissiveIntensity: 0.35,
    });

    // 4a. Sculpted Computational Nucleus (Icosahedral Core)
    const nucleusGeom = new THREE.IcosahedronGeometry(0.9, 1);
    const nucleus = new THREE.Mesh(nucleusGeom, ceramicMaterial);
    engineGroup.add(nucleus);

    const nucleusWireGeom = new THREE.WireframeGeometry(nucleusGeom);
    const nucleusWire = new THREE.LineSegments(nucleusWireGeom, cobaltWireMat);
    engineGroup.add(nucleusWire);

    // Inner glowing kernel
    const innerKernelGeom = new THREE.OctahedronGeometry(0.45, 0);
    const innerCore = new THREE.Mesh(
      innerKernelGeom,
      new THREE.MeshStandardMaterial({
        color: '#3156C8',
        emissive: '#3156C8',
        emissiveIntensity: 0.6,
        roughness: 0.1,
      })
    );
    engineGroup.add(innerCore);

    // 4b. Nested Architectural Gimbal Frames
    const createPrecisionRing = (radius: number, tubeRadius: number, radialSegments: number) => {
      const ringGroup = new THREE.Group();
      const geom = new THREE.TorusGeometry(radius, tubeRadius, 8, radialSegments);
      const mesh = new THREE.Mesh(geom, ceramicMaterial);
      ringGroup.add(mesh);

      // Add vernier scale ticks along circumference
      const tickCount = 24;
      const tickGeom = new THREE.BoxGeometry(0.02, 0.08, 0.02);
      const tickMat = new THREE.MeshBasicMaterial({ color: '#73736C' });
      for (let i = 0; i < tickCount; i++) {
        const angle = (i / tickCount) * Math.PI * 2;
        const tick = new THREE.Mesh(tickGeom, tickMat);
        tick.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
        tick.rotation.z = angle;
        ringGroup.add(tick);
      }
      return ringGroup;
    };

    const innerRing = createPrecisionRing(1.4, 0.025, 48);
    const midRing = createPrecisionRing(1.85, 0.028, 64);
    const outerRing = createPrecisionRing(2.35, 0.032, 80);

    engineGroup.add(innerRing);
    engineGroup.add(midRing);
    engineGroup.add(outerRing);

    // 4c. The Verification Gate (Dual Iris Lock)
    const verificationGate = new THREE.Group();
    const gateSegmentGeom = new THREE.CylinderGeometry(1.6, 1.6, 0.08, 12, 1, true, 0, Math.PI * 0.4);
    const gateMesh1 = new THREE.Mesh(gateSegmentGeom, verificationMat);
    const gateMesh2 = new THREE.Mesh(gateSegmentGeom, verificationMat);
    gateMesh2.rotation.z = Math.PI;
    verificationGate.add(gateMesh1);
    verificationGate.add(gateMesh2);
    verificationGate.scale.set(1.4, 1.4, 1.4);
    verificationGate.visible = false;
    engineGroup.add(verificationGate);

    // 4d. The Human-Action Threshold Marker
    const actionMarker = new THREE.Group();
    const needleGeom = new THREE.ConeGeometry(0.12, 0.6, 8);
    const needle = new THREE.Mesh(needleGeom, actionAmberMat);
    needle.position.set(0, 2.35, 0);
    needle.rotation.x = Math.PI;

    const amberRingGeom = new THREE.TorusGeometry(0.24, 0.03, 8, 24);
    const amberRing = new THREE.Mesh(amberRingGeom, actionAmberMat);
    amberRing.position.set(0, 2.7, 0);

    actionMarker.add(needle);
    actionMarker.add(amberRing);
    actionMarker.visible = false;
    engineGroup.add(actionMarker);

    // 4e. Signal Pathways & Peripheral Evidence Nodes
    const nodesGroup = new THREE.Group();
    engineGroup.add(nodesGroup);

    const nodePositions = [
      new THREE.Vector3(-3.2, 1.4, -0.8),
      new THREE.Vector3(-2.8, -1.8, 0.6),
      new THREE.Vector3(2.9, 1.6, -1.1),
      new THREE.Vector3(3.3, -1.2, 0.4),
      new THREE.Vector3(-1.4, 2.8, 1.2),
      new THREE.Vector3(1.2, -2.6, -1.4),
      new THREE.Vector3(0.3, 3.4, -0.5),
      new THREE.Vector3(-2.4, 0.4, 2.2),
    ];

    const signalPaths: THREE.Line[] = [];
    const sourceNodeGeom = new THREE.OctahedronGeometry(0.16, 0);

    nodePositions.forEach((pos, idx) => {
      // Source node mesh
      const nodeMesh = new THREE.Mesh(sourceNodeGeom, ceramicMaterial);
      nodeMesh.position.copy(pos);
      nodesGroup.add(nodeMesh);

      // Curved pathway to core
      const midPoint = pos.clone().multiplyScalar(0.5).add(new THREE.Vector3(
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.8,
        (Math.random() - 0.5) * 0.8
      ));
      const curve = new THREE.QuadraticBezierCurve3(pos, midPoint, new THREE.Vector3(0, 0, 0));
      const points = curve.getPoints(24);
      const lineGeom = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(
        lineGeom,
        idx % 2 === 0 ? cobaltWireMat : wireframeGrayMat
      );
      line.visible = false; // Becomes visible in Stage 02
      engineGroup.add(line);
      signalPaths.push(line);
    });

    // 4f. Ambient Micro-Dust Particles (Restrained ivory/titanium sparks)
    const particleCount = 120;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 10;
      particlePositions[i + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i + 2] = (Math.random() - 0.5) * 8;
    }
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: '#73736C',
      size: 0.035,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // Save Three.js objects
    threeState.current = {
      scene,
      camera,
      renderer,
      engineGroup,
      nucleus,
      nucleusWire,
      innerCore,
      outerRing,
      midRing,
      innerRing,
      verificationGate,
      actionMarker,
      signalPaths,
      nodesGroup,
      particles,
      reqId: null,
    };

    // 5. Master GSAP ScrollTrigger Choreography
    // Coordinates camera, gimbals, pathways, and stages across the scroll narrative section
    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: '#proof-engine-narrative-section',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2,
      onUpdate: (self) => {
        const p = self.progress;
        setScrollProgress(p);

        // Map scroll progress to 5 distinct narrative stages
        let stage = 1;
        if (p < 0.22) stage = 1;
        else if (p < 0.45) stage = 2;
        else if (p < 0.68) stage = 3;
        else if (p < 0.88) stage = 4;
        else stage = 5;

        setActiveStage(stage);
        if (onStageChange) onStageChange(stage);

        // Continuous Choreographed Spatial Transformations
        // Stage 1 -> 2: Camera moves closer, connections form
        if (p < 0.25) {
          const subP = p / 0.25;
          camera.position.set(0, 1.2 + subP * 0.4, 7.5 - subP * 1.5);
          engineGroup.rotation.y = subP * 0.6;
          engineGroup.rotation.x = subP * 0.2;
          innerRing.rotation.x = subP * 0.4;
          midRing.rotation.y = subP * 0.3;
          outerRing.rotation.z = subP * 0.2;

          signalPaths.forEach((path) => {
            path.visible = subP > 0.4;
          });
          verificationGate.visible = false;
          actionMarker.visible = false;
        }
        // Stage 2 -> 3: Orchestration & Component Alignment
        else if (p < 0.50) {
          const subP = (p - 0.25) / 0.25;
          camera.position.set(Math.sin(subP * 0.8) * 2.2, 1.6, 6.0 - subP * 0.8);
          camera.lookAt(0, 0, 0);

          engineGroup.rotation.y = 0.6 + subP * 1.2;
          engineGroup.rotation.x = 0.2 + subP * 0.4;

          innerRing.rotation.x = 0.4 + subP * 1.8;
          midRing.rotation.y = 0.3 - subP * 1.4;
          outerRing.rotation.z = 0.2 + subP * 1.1;

          signalPaths.forEach((path) => {
            path.visible = true;
          });
          verificationGate.visible = false;
          actionMarker.visible = false;
        }
        // Stage 3 -> 4: The Verification Gate Closes
        else if (p < 0.75) {
          const subP = (p - 0.50) / 0.25;
          camera.position.set(2.2 - subP * 2.2, 1.6 - subP * 0.4, 5.2 - subP * 0.6);
          camera.lookAt(0, 0, 0);

          engineGroup.rotation.y = 1.8 + subP * 0.8;
          engineGroup.rotation.x = 0.6 - subP * 0.2;

          verificationGate.visible = true;
          const gateScale = 1.8 - subP * 0.7; // Closes from 1.8 to 1.1
          verificationGate.scale.set(gateScale, gateScale, gateScale);
          verificationGate.rotation.z = subP * Math.PI * 0.5;

          // Non-verified lines turn off, verified lines turn green
          signalPaths.forEach((path, idx) => {
            if (idx % 2 === 1) {
              path.visible = subP < 0.5; // Terminates ungrounded paths
            } else {
              (path.material as THREE.LineBasicMaterial).color.set(
                subP > 0.4 ? '#54745A' : '#3156C8'
              );
            }
          });
          actionMarker.visible = false;
        }
        // Stage 4 -> 5: Responsible Action & Human Boundary
        else {
          const subP = (p - 0.75) / 0.25;
          camera.position.set(0, 1.2, 4.6 + subP * 0.8);
          camera.lookAt(0, 0, 0);

          engineGroup.rotation.y = 2.6 + subP * 0.5;
          engineGroup.rotation.x = 0.4;

          verificationGate.visible = true;
          verificationGate.scale.set(1.1, 1.1, 1.1);

          actionMarker.visible = true;
          actionMarker.scale.set(subP, subP, subP);
          actionMarker.rotation.y = subP * Math.PI * 2;

          innerCore.scale.set(1 + subP * 0.35, 1 + subP * 0.35, 1 + subP * 0.35);
        }
      },
    });

    // 6. Smooth RAF Animation Loop with Subtle Idle Breathing
    let clock = new THREE.Clock();
    const animate = () => {
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Subtle mechanical breathing (never spins wildly)
      if (threeState.current) {
        const { nucleus, innerCore, particles } = threeState.current;
        nucleus.rotation.y += delta * 0.08;
        nucleus.rotation.x += delta * 0.05;
        innerCore.rotation.y -= delta * 0.12;

        // Subtle particle drift
        particles.rotation.y = time * 0.015;
      }

      renderer.render(scene, camera);
      threeState.current!.reqId = requestAnimationFrame(animate);
    };
    animate();

    // 7. Responsive Viewport Handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 8. Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (scrollTriggerInstance) scrollTriggerInstance.kill();
      if (threeState.current?.reqId) cancelAnimationFrame(threeState.current.reqId);
      renderer.dispose();
    };
  }, [onStageChange]);

  // Jump to specific narrative stage on user click
  const handleJumpToStage = (targetStage: number) => {
    const section = document.getElementById('proof-engine-narrative-section');
    if (!section) return;

    const stageOffsets = [0, 0.15, 0.38, 0.60, 0.82, 0.98];
    const targetScroll = section.offsetTop + (section.offsetHeight * stageOffsets[targetStage]);
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  if (!webGlSupported) {
    return <ProofEngineFallback activeStage={activeStage} onJumpStage={handleJumpToStage} />;
  }

  return (
    <div
      ref={containerRef}
      className="proof-engine-viewport"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        id="proof-engine-3d-canvas"
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          outline: 'none',
        }}
        aria-label="3D Proof Engine interactive computational sculpture representing retrieval, reasoning, verification, and action"
        role="img"
      />

      {/* Floating Spatial HUD with Stage Navigation */}
      <ScrollNarrativeHUD
        activeStage={activeStage}
        scrollProgress={scrollProgress}
        onJumpStage={handleJumpToStage}
      />
    </div>
  );
};

export default ProofEngineScene;
