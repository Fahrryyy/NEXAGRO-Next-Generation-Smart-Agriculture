import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.2, 5.5);

    // Renderer setup with anti-aliasing and transparent background
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(5, 8, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Soft colored secondary lights (simulating grow lights)
    const violetLight = new THREE.PointLight(0xd8b4fe, 1.5, 10);
    violetLight.position.set(-2, 2, 2);
    scene.add(violetLight);

    // Group to hold the whole hydroponics rack
    const hydroSystem = new THREE.Group();
    scene.add(hydroSystem);

    // PVC Pipes (NFT Rack) - 3 tiers
    const pipeMaterial = new THREE.MeshPhongMaterial({
      color: 0xf1f5f9,
      shininess: 90,
      specular: 0x111111,
    });
    const pipeGeometry = new THREE.CylinderGeometry(0.12, 0.12, 4.2, 32);
    pipeGeometry.rotateZ(Math.PI / 2); // align horizontal

    const pipes: THREE.Mesh[] = [];
    const plantGroups: THREE.Group[] = [];

    for (let i = 0; i < 3; i++) {
      const pipe = new THREE.Mesh(pipeGeometry, pipeMaterial);
      pipe.position.y = (i - 1) * 0.8;
      pipe.castShadow = true;
      pipe.receiveShadow = true;
      hydroSystem.add(pipe);
      pipes.push(pipe);

      // Lettuce Plants inside holes of the pipes
      const numPlants = 5;
      for (let j = 0; j < numPlants; j++) {
        const plantGroup = new THREE.Group();
        // Spaced out horizontally along the pipe
        const xPos = (j / (numPlants - 1)) * 3.4 - 1.7;
        plantGroup.position.set(xPos, (i - 1) * 0.8 + 0.1, 0);

        // Build a lettuce crop with overlapping organic leaves
        const numLeaves = 8;
        const leafColor = new THREE.Color(0x10b981).lerp(new THREE.Color(0x34d399), Math.random() * 0.4);
        const leafMaterial = new THREE.MeshLambertMaterial({
          color: leafColor,
          side: THREE.DoubleSide,
        });

        // Dynamic scale to represent growth/healthy state
        const leafGeom = new THREE.SphereGeometry(0.12, 8, 8);
        leafGeom.scale(1, 1.6, 0.4);

        for (let k = 0; k < numLeaves; k++) {
          const leaf = new THREE.Mesh(leafGeom, leafMaterial);
          // Fan outward
          leaf.rotation.set(
            (Math.random() * 0.4 + 0.2) * (Math.random() > 0.5 ? 1 : -1),
            (k / numLeaves) * Math.PI * 2,
            0.3 + Math.random() * 0.2
          );
          leaf.position.set(0, 0.08, 0);
          plantGroup.add(leaf);
        }

        // Add a cute little net pot at the base of each plant
        const potGeom = new THREE.CylinderGeometry(0.08, 0.06, 0.1, 16);
        const potMat = new THREE.MeshPhongMaterial({ color: 0x1e293b, shininess: 10 });
        const pot = new THREE.Mesh(potGeom, potMat);
        pot.position.y = -0.04;
        plantGroup.add(pot);

        hydroSystem.add(plantGroup);
        plantGroups.push(plantGroup);
      }
    }

    // Water Reservoir Tank at the base
    const tankGeom = new THREE.BoxGeometry(1.6, 0.6, 1.2);
    const tankMat = new THREE.MeshPhongMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.85,
      shininess: 100,
    });
    const tank = new THREE.Mesh(tankGeom, tankMat);
    tank.position.set(0, -1.3, 0);
    hydroSystem.add(tank);

    // Support framework bars (metal rack structure)
    const frameMaterial = new THREE.MeshPhongMaterial({ color: 0x475569, shininess: 80 });
    const frameGeomVertical = new THREE.CylinderGeometry(0.04, 0.04, 2.6, 16);
    const leftFrame = new THREE.Mesh(frameGeomVertical, frameMaterial);
    leftFrame.position.set(-2, -0.1, 0);
    const rightFrame = new THREE.Mesh(frameGeomVertical, frameMaterial);
    rightFrame.position.set(2, -0.1, 0);
    hydroSystem.add(leftFrame);
    hydroSystem.add(rightFrame);

    // Microcontroller Unit (ESP32 Case) on the support framework
    const mcuGeom = new THREE.BoxGeometry(0.24, 0.2, 0.12);
    const mcuMat = new THREE.MeshPhongMaterial({ color: 0x334155, shininess: 20 });
    const mcu = new THREE.Mesh(mcuGeom, mcuMat);
    mcu.position.set(2, 0.8, 0.05);
    hydroSystem.add(mcu);

    // Little glowing LED on ESP32
    const ledGeom = new THREE.SphereGeometry(0.02, 8, 8);
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
    const led = new THREE.Mesh(ledGeom, ledMat);
    led.position.set(2, 0.85, 0.12);
    hydroSystem.add(led);

    // Nutrient / Water tube piping lines
    const tubeMaterial = new THREE.MeshPhongMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.8,
    });
    const tubeGeom = new THREE.CylinderGeometry(0.02, 0.02, 2.2, 8);
    const leftTube = new THREE.Mesh(tubeGeom, tubeMaterial);
    leftTube.position.set(-1.95, -0.3, 0.05);
    hydroSystem.add(leftTube);

    // Floating glowing bio-nutrient particles
    const particlesCount = 80;
    const particlesGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particlesCount * 3);
    const scales = new Float32Array(particlesCount);

    for (let i = 0; i < particlesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
      scales[i] = Math.random() * 0.08 + 0.02;
    }

    particlesGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleTexture = createCircleTexture();
    const particlesMat = new THREE.PointsMaterial({
      size: 0.08,
      color: 0x22c55e,
      transparent: true,
      opacity: 0.7,
      map: particleTexture,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeom, particlesMat);
    scene.add(particles);

    // Simple particle texture generator
    function createCircleTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.5, 'rgba(34, 197, 94, 0.8)');
        grad.addColorStop(1, 'rgba(34, 197, 94, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
      }
      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    }

    // Interactive mouse movement tilt
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      targetX = (x / rect.width - 0.5) * 0.4;
      targetY = (y / rect.height - 0.5) * 0.4;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Clock for time calculations
    const clock = new THREE.Clock();

    // Animation Loop
    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Dynamic floating of particles
      const positionsAttr = particles.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particlesCount; i++) {
        let py = positionsAttr.getY(i);
        py += 0.003; // move upward
        if (py > 2) {
          py = -2; // recycle
          positionsAttr.setX(i, (Math.random() - 0.5) * 4);
          positionsAttr.setZ(i, (Math.random() - 0.5) * 2);
        }
        positionsAttr.setY(i, py);
      }
      positionsAttr.needsUpdate = true;

      // Rotate full rack system gently
      hydroSystem.rotation.y = elapsed * 0.15;

      // Animate plants breathing slightly
      plantGroups.forEach((group, index) => {
        const bounce = Math.sin(elapsed * 1.5 + index) * 0.015;
        group.scale.set(1 + bounce, 1 + bounce, 1 + bounce);
      });

      // Flashing LED to simulate transmitting IoT telemetry packet
      if (Math.sin(elapsed * 4) > 0.8) {
        ledMat.color.setHex(0x38bdf8); // Transmitting blue
      } else {
        ledMat.color.setHex(0x22c55e); // Standard green
      }

      // Smooth mouse follow interpolation
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      camera.position.x = mouseX * 4;
      camera.position.y = 1.2 - mouseY * 3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      animationFrameIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Responsive Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width, height } = entries[0].contentRect;
      
      // Update camera and renderer on container dimension change
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      if (rendererRef.current && container.contains(rendererRef.current.domElement)) {
        container.removeChild(rendererRef.current.domElement);
      }
      // dispose geometries/materials
      pipeGeometry.dispose();
      pipeMaterial.dispose();
      tankGeom.dispose();
      tankMat.dispose();
      frameGeomVertical.dispose();
      frameMaterial.dispose();
      mcuGeom.dispose();
      mcuMat.dispose();
      ledGeom.dispose();
      ledMat.dispose();
      tubeGeom.dispose();
      tubeMaterial.dispose();
      particlesGeom.dispose();
      particlesMat.dispose();
    };
  }, []);

  return (
    <div
      id="threejs-canvas-wrapper"
      ref={containerRef}
      className="w-full h-full min-h-[350px] relative cursor-grab active:cursor-grabbing"
    />
  );
}
