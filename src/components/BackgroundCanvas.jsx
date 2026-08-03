import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const vertexCount = 2800;

    // Helper: generate compact scale point positions for 3D morphing shapes
    const generateShapePositions = (shapeType) => {
      const positions = new Float32Array(vertexCount * 3);
      let tempGeo;

      if (shapeType === 'torusKnot') {
        tempGeo = new THREE.TorusKnotGeometry(7, 2.5, 140, 24);
      } else if (shapeType === 'sphere') {
        tempGeo = new THREE.IcosahedronGeometry(8.5, 8);
      } else if (shapeType === 'dodecahedron') {
        tempGeo = new THREE.DodecahedronGeometry(8.5, 5);
      } else {
        tempGeo = new THREE.TorusGeometry(8, 2.8, 30, 70);
      }

      const tempPos = tempGeo.attributes.position.array;
      const tempCount = tempGeo.attributes.position.count;

      for (let i = 0; i < vertexCount; i++) {
        const sourceIndex = (i % tempCount) * 3;
        positions[i * 3] = tempPos[sourceIndex];
        positions[i * 3 + 1] = tempPos[sourceIndex + 1];
        positions[i * 3 + 2] = tempPos[sourceIndex + 2];
      }

      tempGeo.dispose();
      return positions;
    };

    // Pre-generate compact positions for 4 morphable 3D shapes
    const shapes = [
      generateShapePositions('torusKnot'),
      generateShapePositions('sphere'),
      generateShapePositions('dodecahedron'),
      generateShapePositions('torus'),
    ];

    let currentShapeIndex = 0;
    let nextShapeIndex = 1;
    let morphProgress = 1;
    const morphDuration = 1.2;
    let morphStartTime = 0;

    // Buffer Geometries for Morphing
    const baseGeometry = new THREE.BufferGeometry();
    const currentPositions = new Float32Array(shapes[0]);
    const displayPositions = new Float32Array(shapes[0]);

    baseGeometry.setAttribute('position', new THREE.BufferAttribute(displayPositions, 3));

    // Senthora Purplish-Blue Palette (Lavender Violet -> Purplish Blue Indigo -> Royal Violet)
    const colors = new Float32Array(vertexCount * 3);
    const colorTop = new THREE.Color('#a78bfa');       // Lavender / Violet
    const colorMid = new THREE.Color('#818cf8');       // Purplish Blue Indigo
    const colorBottom = new THREE.Color('#6366f1');    // Royal Deep Violet

    for (let i = 0; i < vertexCount; i++) {
      const y = shapes[0][i * 3 + 1];
      const mixRatio = (y + 9) / 18;

      let vertexColor = new THREE.Color();
      if (mixRatio > 0.5) {
        vertexColor.copy(colorMid).lerp(colorTop, (mixRatio - 0.5) * 2);
      } else {
        vertexColor.copy(colorBottom).lerp(colorMid, mixRatio * 2);
      }

      colors[i * 3] = vertexColor.r;
      colors[i * 3 + 1] = vertexColor.g;
      colors[i * 3 + 2] = vertexColor.b;
    }

    baseGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Points Mesh
    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const meshPoints = new THREE.Points(baseGeometry, pointsMaterial);
    meshPoints.position.set(2, 0, 0);
    scene.add(meshPoints);

    // Wireframe Mesh Lines Overlay
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#818cf8'),
      wireframe: true,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
    });
    const meshWireframe = new THREE.Mesh(baseGeometry, wireframeMaterial);
    meshWireframe.position.set(2, 0, 0);
    scene.add(meshWireframe);

    // Background Starfield Particles
    const particlesCount = 350;
    const particlesGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particlesCount * 3);
    const particleColors = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 80;
      particlePositions[i + 1] = (Math.random() - 0.5) * 80;
      particlePositions[i + 2] = (Math.random() - 0.5) * 40 - 10;

      const pColor = Math.random() > 0.5 ? new THREE.Color('#818cf8') : new THREE.Color('#cfc4ff');
      particleColors[i] = pColor.r;
      particleColors[i + 1] = pColor.g;
      particleColors[i + 2] = pColor.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });

    const starfield = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(starfield);

    // Click Event Listener to Trigger Shape Morphing
    const triggerMorph = () => {
      currentShapeIndex = nextShapeIndex;
      nextShapeIndex = (nextShapeIndex + 1) % shapes.length;
      morphProgress = 0;
      morphStartTime = clock.getElapsedTime();
    };

    const handleCanvasClick = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA'
      ) {
        return;
      }
      triggerMorph();
    };

    window.addEventListener('pointerdown', handleCanvasClick);

    // Mouse Movement Reaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 1.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth Cubic Morph Interpolation
      if (morphProgress < 1) {
        const timeSinceMorph = elapsedTime - morphStartTime;
        morphProgress = Math.min(timeSinceMorph / morphDuration, 1);
        const ease =
          morphProgress < 0.5
            ? 4 * morphProgress * morphProgress * morphProgress
            : 1 - Math.pow(-2 * morphProgress + 2, 3) / 2;

        const fromPos = shapes[currentShapeIndex];
        const toPos = shapes[nextShapeIndex];

        for (let i = 0; i < vertexCount * 3; i++) {
          currentPositions[i] = fromPos[i] + (toPos[i] - fromPos[i]) * ease;
        }
      }

      // Sine & Cosine Wave Ripple Deformation
      const posAttr = baseGeometry.attributes.position.array;
      for (let i = 0; i < vertexCount; i++) {
        const x = currentPositions[i * 3];
        const y = currentPositions[i * 3 + 1];
        const z = currentPositions[i * 3 + 2];

        const wave =
          Math.sin(x * 0.4 + elapsedTime * 1.6) *
          Math.cos(y * 0.4 + elapsedTime * 1.6) *
          0.5;

        posAttr[i * 3] = x + (x / 10) * wave;
        posAttr[i * 3 + 1] = y + (y / 10) * wave;
        posAttr[i * 3 + 2] = z + (z / 10) * wave;
      }
      baseGeometry.attributes.position.needsUpdate = true;

      // Rotations
      meshPoints.rotation.y = elapsedTime * 0.12 + mouseX * 0.08;
      meshPoints.rotation.x = elapsedTime * 0.07 + mouseY * 0.08;
      meshWireframe.rotation.y = elapsedTime * 0.12 + mouseX * 0.08;
      meshWireframe.rotation.x = elapsedTime * 0.07 + mouseY * 0.08;

      starfield.rotation.y = elapsedTime * 0.02;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    // Handle Window Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);

      if (window.innerWidth < 900) {
        meshPoints.position.set(0, 5, -5);
        meshWireframe.position.set(0, 5, -5);
      } else {
        meshPoints.position.set(2, 0, 0);
        meshWireframe.position.set(2, 0, 0);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerdown', handleCanvasClick);
      renderer.dispose();
      baseGeometry.dispose();
      pointsMaterial.dispose();
      wireframeMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="senthora-bg-canvas"
      aria-hidden="true"
    />
  );
}
