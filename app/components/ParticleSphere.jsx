'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const ParticleSphere = ({ scrollProgress }) => {
  const mountRef = useRef(null);
  const currentScroll = useRef(0);

  useEffect(() => {
    if (!scrollProgress) return;
    const unsubscribe = scrollProgress.on("change", (v) => currentScroll.current = v);
    return () => unsubscribe();
  }, [scrollProgress]);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const count = 15000;
    const geometry = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const spherePos = new Float32Array(count * 3);
    const blastPos = new Float32Array(count * 3);
    const playerPos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorBrown = new THREE.Color('#D2B48C');
    const colorBlack = new THREE.Color('#000000');
    const colorRed = new THREE.Color('#ff0000');

    // --- MATHEMATICAL UI MAPPING ---
    for (let i = 0; i < count; i++) {
      // 1. Sphere Group
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      spherePos[i*3] = 4.5 * Math.cos(theta) * Math.sin(phi);
      spherePos[i*3+1] = 4.5 * Math.sin(theta) * Math.sin(phi);
      spherePos[i*3+2] = 4.5 * Math.cos(phi);

      // 2. Blast Group
      blastPos[i*3] = (Math.random() - 0.5) * 60;
      blastPos[i*3+1] = (Math.random() - 0.5) * 60;
      blastPos[i*3+2] = (Math.random() - 0.5) * 60;

      // 3. Player UI Group (Redistributing particles to form the image)
      let px, py, pz = 0;

      if (i < 8000) { 
        // Circular Album Art (Center)
        const angle = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(Math.random()) * 3.5;
        px = Math.cos(angle) * rad;
        py = Math.sin(angle) * rad + 4; // Offset up
      } else if (i < 11000) { 
        // Outer Progress Ring
        const angle = (i / 3000) * Math.PI * 2;
        const rad = 4.2;
        px = Math.cos(angle) * rad;
        py = Math.sin(angle) * rad + 4;
      } else if (i < 13000) {
        // Play Button (Large Circle at bottom)
        const angle = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(Math.random()) * 1.2;
        px = Math.cos(angle) * rad;
        py = Math.sin(angle) * rad - 5; // Offset down
      } else {
        // Skip Buttons (Triangles/Arrows)
        const side = i % 2 === 0 ? 1 : -1;
        px = (Math.random() * 1.5 + 3.5) * side;
        py = (Math.random() * 1.5) - 5;
      }

      playerPos[i*3] = px;
      playerPos[i*3+1] = py;
      playerPos[i*3+2] = pz;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.ShaderMaterial({
      vertexShader: `
        attribute vec3 color;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = 28.0 * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          if (length(gl_PointCoord - vec2(0.5, 0.5)) > 0.5) discard;
          gl_FragColor = vec4(vColor, 1.0);
        }
      `,
      transparent: true, depthTest: false,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const animate = () => {
      const s = currentScroll.current;
      const posAttr = geometry.attributes.position;
      const colAttr = geometry.attributes.color;

      for (let i = 0; i < count; i++) {
        let tx, ty, tz, r, g, b;

        if (s < 0.6) {
          // PHASE 1: Sphere to Blast
          const t = s / 0.6;
          tx = spherePos[i*3] + (blastPos[i*3] - spherePos[i*3]) * t;
          ty = spherePos[i*3+1] + (blastPos[i*3+1] - spherePos[i*3+1]) * t;
          tz = spherePos[i*3+2] + (blastPos[i*3+2] - spherePos[i*3+2]) * t;
          r = colorBrown.r + (colorBlack.r - colorBrown.r) * t;
          g = colorBrown.g + (colorBlack.g - colorBrown.g) * t;
          b = colorBrown.b + (colorBlack.b - colorBrown.b) * t;
        } else {
          // PHASE 2: Blast to UI Player (Red)
          const t = (s - 0.6) / 0.4;
          tx = blastPos[i*3] + (playerPos[i*3] - blastPos[i*3]) * t;
          ty = blastPos[i*3+1] + (playerPos[i*3+1] - blastPos[i*3+1]) * t;
          tz = blastPos[i*3+2] + (playerPos[i*3+2] - blastPos[i*3+2]) * t;
          r = colorBlack.r + (colorRed.r - colorBlack.r) * t;
          g = colorBlack.g + (colorRed.g - colorBlack.g) * t;
          b = colorBlack.b + (colorRed.b - colorBlack.b) * t;
        }

        posAttr.setXYZ(i, tx, ty, tz);
        colAttr.setXYZ(i, r, g, b);
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      
      // Stop rotation in Phase 2 to keep the player steady
      if (s < 0.7) points.rotation.y += 0.001;
      
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();
    return () => renderer.dispose();
  }, []);

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />;
};

export default ParticleSphere;