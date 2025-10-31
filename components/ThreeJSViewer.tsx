'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// @ts-ignore
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
// @ts-ignore
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

function SceneContent() {
  const { scene, camera, gl } = useThree();
  const modelRef = useRef<THREE.Group | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const [showHint, setShowHint] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  let zoomTimeout: NodeJS.Timeout;

  useEffect(() => {
    if (!gl.domElement.parentElement) return;

    containerRef.current = gl.domElement.parentElement as HTMLDivElement;
    canvasRef.current = gl.domElement as HTMLCanvasElement;

    // Setup controls
    controlsRef.current = new OrbitControls(camera, gl.domElement);
    controlsRef.current.enableDamping = true;
    controlsRef.current.dampingFactor = 0.05;
    controlsRef.current.minDistance = 1.5;
    controlsRef.current.maxDistance = 8;
    controlsRef.current.autoRotate = true;
    controlsRef.current.autoRotateSpeed = 1.5;
    controlsRef.current.target.set(0, 0.8, 0);
    controlsRef.current.maxPolarAngle = Math.PI / 1.5;
    controlsRef.current.minPolarAngle = Math.PI / 3;
    controlsRef.current.enableZoom = false; // Disabled by default

    // Setup lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const blueLight = new THREE.DirectionalLight(0x00aaff, 0.5);
    blueLight.position.set(-5, 2, -3);
    scene.add(blueLight);

    const pinkLight = new THREE.DirectionalLight(0xff0088, 0.4);
    pinkLight.position.set(5, 2, -3);
    scene.add(pinkLight);

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(50, 50);
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.8,
      metalness: 0.2,
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    scene.add(ground);

    // Load model
    const loader = new GLTFLoader();
    loader.load(
      'https://models.readyplayer.me/68f3308a27500575cbbbb94f.glb',
      (gltf: any) => {
        const model = gltf.scene;
        model.traverse((node: any) => {
          if (node instanceof THREE.Mesh) {
            node.castShadow = true;
            node.receiveShadow = true;
          }
        });

        // Calculate bounding box
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        // Scale model
        const viewportHeight = containerRef.current?.clientHeight || window.innerHeight;
        const desiredHeight = viewportHeight * 0.8;
        const scale = desiredHeight / (size.y * 100);

        model.scale.setScalar(scale);

        // Recalculate after scaling
        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledSize = scaledBox.getSize(new THREE.Vector3());

        // Position model
        model.position.x = -scaledBox.getCenter(new THREE.Vector3()).x;
        model.position.z = -scaledBox.getCenter(new THREE.Vector3()).z;
        model.position.y = -scaledBox.min.y;

        scene.add(model);
        modelRef.current = model;

        // Adjust camera
        const perspectiveCamera = camera as THREE.PerspectiveCamera;
        const fov = perspectiveCamera.fov * (Math.PI / 180);
        const modelWidth = Math.max(scaledSize.x, scaledSize.z);
        const paddingMultiplier = 1.25;
        const verticalFit = (scaledSize.y * paddingMultiplier) / (2 * Math.tan(fov / 2));
        const aspectRatio = window.innerWidth / window.innerHeight;
        const horizontalFit = (modelWidth * paddingMultiplier) / (2 * aspectRatio * Math.tan(fov / 2));
        const optimalDistance = Math.max(verticalFit, horizontalFit);

        const targetY = (scaledBox.min.y + scaledBox.max.y) / 2;
        camera.position.set(0, targetY, optimalDistance);
        if (controlsRef.current) {
          controlsRef.current.target.set(0, targetY, 0);
          controlsRef.current.minDistance = optimalDistance * 0.7;
          controlsRef.current.maxDistance = optimalDistance * 2;
          controlsRef.current.update();
        }
      }
    );

    // Event listeners for zoom control
    const handleCanvasClick = () => {
      if (controlsRef.current) {
        controlsRef.current.enableZoom = true;
        if (containerRef.current) {
          containerRef.current.classList.add('zoom-active');
        }
        setShowHint(false);
        setHasInteracted(true);
      }
    };

    const handleDocumentClick = (e: MouseEvent) => {
      if (e.target !== gl.domElement && controlsRef.current) {
        controlsRef.current.enableZoom = false;
        if (containerRef.current) {
          containerRef.current.classList.remove('zoom-active');
        }
      }
    };

    const handleMouseLeave = () => {
      if (controlsRef.current) {
        controlsRef.current.enableZoom = false;
        if (containerRef.current) {
          containerRef.current.classList.remove('zoom-active');
        }
      }
    };

    const handleWheel = () => {
      clearTimeout(zoomTimeout);
      if (controlsRef.current && controlsRef.current.enableZoom) {
        zoomTimeout = setTimeout(() => {
          if (controlsRef.current) {
            controlsRef.current.enableZoom = false;
            if (containerRef.current) {
              containerRef.current.classList.remove('zoom-active');
            }
          }
        }, 2000);
      }
    };

    gl.domElement.addEventListener('mousedown', handleCanvasClick);
    document.addEventListener('mousedown', handleDocumentClick);
    gl.domElement.addEventListener('mouseleave', handleMouseLeave);
    gl.domElement.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      gl.domElement.removeEventListener('mousedown', handleCanvasClick);
      document.removeEventListener('mousedown', handleDocumentClick);
      gl.domElement.removeEventListener('mouseleave', handleMouseLeave);
      gl.domElement.removeEventListener('wheel', handleWheel);
      controlsRef.current?.dispose();
    };
  }, [scene, camera, gl]);

  useFrame(() => {
    if (controlsRef.current) {
      controlsRef.current.update();
    }
  });

  return null;
}

export default function ThreeJSViewer() {
  return (
    <div id="canvas-container" style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 1 }}>
      <Canvas
        camera={{
          position: [0, 1, 3],
          fov: 45,
          near: 0.1,
          far: 1000,
        }}
        gl={{
          antialias: true,
          alpha: false,
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <SceneContent />
      </Canvas>
      <div className="canvas-hint">Click to enable zoom</div>
    </div>
  );
}
