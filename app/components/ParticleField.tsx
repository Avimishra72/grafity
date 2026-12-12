"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const PARTICLE_COUNT = 3200;
const MORPH_DURATION = 2000;

type Point = {
  x: number;
  y: number;
  z: number;
  opacity?: number;
};

function createGlobePoints() {
  const continents = [
    [[119, 133], [147, 101], [196, 108], [209, 137], [188, 156], [178, 183], [152, 187], [140, 216], [118, 198], [108, 169]],
    [[194, 210], [225, 222], [239, 251], [226, 284], [235, 313], [217, 353], [198, 329], [190, 293], [171, 267], [178, 237]],
    [[264, 117], [299, 106], [327, 126], [352, 121], [385, 145], [372, 168], [339, 166], [327, 187], [302, 181], [289, 204], [271, 181], [254, 158]],
    [[292, 201], [321, 193], [346, 207], [354, 230], [341, 245], [333, 272], [318, 300], [299, 277], [290, 247], [274, 227]],
    [[353, 316], [375, 305], [393, 322], [383, 344], [361, 341]],
  ];

  const landCanvas = document.createElement("canvas");
  landCanvas.width = 512;
  landCanvas.height = 512;
  const landContext = landCanvas.getContext("2d");
  if (!landContext) throw new Error("Unable to create globe map canvas");
  landContext.fillStyle = "#ffffff";
  for (const points of continents) {
    landContext.beginPath();
    points.forEach(([x, y], pointIndex) => {
      if (pointIndex === 0) landContext.moveTo(x, y);
      else landContext.lineTo(x, y);
    });
    landContext.closePath();
    landContext.fill();
  }
  const landData = landContext.getImageData(0, 0, 512, 512).data;
  const globePoints: Point[] = [];
  const radius = 178;
  const sampleCount = PARTICLE_COUNT;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let index = 0; index < sampleCount; index += 1) {
    const vertical = 1 - (2 * (index + 0.5)) / sampleCount;
    const ringRadius = Math.sqrt(1 - vertical * vertical);
    const longitude = index * goldenAngle;
    const latitude = Math.asin(vertical);
    const normalizedLongitude = Math.atan2(
      Math.sin(longitude),
      Math.cos(longitude),
    );
    const mapX = Math.round(256 + (normalizedLongitude / Math.PI) * 198);
    const mapY = Math.round(256 - (latitude / (Math.PI / 2)) * 198);
    const isLand = landData[(mapY * 512 + mapX) * 4 + 3] > 0;
    const depth = ringRadius * Math.cos(longitude);
    globePoints.push({
      x: ringRadius * Math.sin(longitude) * radius,
      y: vertical * radius,
      z: depth * radius,
      opacity: isLand ? 0.96 : 0.12,
    });
  }

  return globePoints;
}

export default function ParticleField() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-320, 320, 320, -320, 0.1, 2000);
    camera.position.z = 1000;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    let viewWidth = 640;
    let viewHeight = 640;
    let activeShape = -1;
    const resize = () => {
      if (!mount) return;
      const aspect = mount.clientWidth / mount.clientHeight;
      viewHeight = Math.max(640, 520 / aspect);
      viewWidth = viewHeight * aspect;
      camera.left = -viewWidth / 2;
      camera.right = viewWidth / 2;
      camera.top = viewHeight / 2;
      camera.bottom = -viewHeight / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    resize();

    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const targets = new Float32Array(PARTICLE_COUNT * 3);
    const transitionFrom = new Float32Array(PARTICLE_COUNT * 3);
    const scatter = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const introSizes = new Float32Array(PARTICLE_COUNT);
    const transitionFromSizes = new Float32Array(PARTICLE_COUNT);
    const opacities = new Float32Array(PARTICLE_COUNT);
    const introOpacities = new Float32Array(PARTICLE_COUNT);
    const transitionFromOpacities = new Float32Array(PARTICLE_COUNT);
    const targetOpacities = new Float32Array(PARTICLE_COUNT);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const particleColor = new THREE.Color("#cafc01");

    for (let index = 0; index < PARTICLE_COUNT; index += 1) {
      positions[index * 3] = (Math.random() - 0.5) * viewWidth;
      positions[index * 3 + 1] = (Math.random() - 0.5) * viewHeight;
      positions[index * 3 + 2] = (Math.random() - 0.5) * 120;
      scatter.set(positions.subarray(index * 3, index * 3 + 3), index * 3);
      targets.set(positions.slice(index * 3, index * 3 + 3), index * 3);
      introSizes[index] = 1.1 + Math.random() * 3.2;
      sizes[index] = introSizes[index];
      introOpacities[index] = 0.12 + Math.random() * 0.34;
      opacities[index] = introOpacities[index];
      targetOpacities[index] = introOpacities[index];
      colors[index * 3] = particleColor.r;
      colors[index * 3 + 1] = particleColor.g;
      colors[index * 3 + 2] = particleColor.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aOpacity", new THREE.BufferAttribute(opacities, 1));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aOpacity;
        varying float vOpacity;
        varying vec3 vColor;
        uniform float uPixelRatio;
        void main() {
          vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
          vec3 viewNormal = normalize(
            (modelViewMatrix * vec4(position, 0.0)).xyz +
            vec3(0.0001, 0.0001, 0.0001)
          );
          vec3 lightDirection = normalize(vec3(-0.45, 0.55, 0.8));
          float diffuse = max(dot(viewNormal, lightDirection), 0.0);
          float facingLight = smoothstep(-0.1, 0.2, viewNormal.z);
          float depthLight = 0.45 + 0.35 * facingLight + 0.2 * diffuse;
          vOpacity = aOpacity * depthLight;
          vColor = color * depthLight;
          gl_PointSize = aSize * uPixelRatio;
          gl_Position = projectionMatrix * viewPosition;
        }
      `,
      fragmentShader: `
        varying float vOpacity;
        varying vec3 vColor;
        void main() {
          float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
          float edge = 1.0 - smoothstep(0.28, 0.5, distanceFromCenter);
          gl_FragColor = vec4(vColor, vOpacity * edge);
        }
      `,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;
    let animationFrame = 0;
    let transitionStartedAt = 0;
    let transitionFromOffsetX = 0;
    let transitionFromOffsetY = 0;
    const globePoints = createGlobePoints();
    const startedAt = performance.now();

    const setTarget = (points: Point[], rotationOffset: number) => {
      const cosine = Math.cos(rotationOffset);
      const sine = Math.sin(rotationOffset);
      points.forEach((point, index) => {
        targets[index * 3] = point.x * cosine + point.z * sine;
        targets[index * 3 + 1] = point.y;
        targets[index * 3 + 2] = -point.x * sine + point.z * cosine;
        targetOpacities[index] = point.opacity ?? 0.92;
      });
    };

    const setShape = (now: number) => {
      activeShape = 0;
      transitionFrom.set(positions);
      transitionFromSizes.set(sizes);
      transitionFromOpacities.set(opacities);
      transitionFromOffsetX = particles.position.x;
      transitionFromOffsetY = particles.position.y;
      const rotationAtMorphEnd =
        (now - startedAt + MORPH_DURATION) / 1000 * 0.28;
      setTarget(globePoints, -rotationAtMorphEnd);
      transitionStartedAt = now;
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = mount.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * viewWidth;
      pointerY = (0.5 - (event.clientY - bounds.top) / bounds.height) * viewHeight;
      pointerActive =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;
    };
    const onPointerLeave = () => {
      pointerActive = false;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);

    const animate = () => {
      const now = performance.now();
      const elapsed = (now - startedAt) / 1000;
      if (activeShape < 0 && now - startedAt >= 1100) {
        setShape(now);
      }
      const rawProgress = activeShape < 0
        ? 0
        : Math.min((now - transitionStartedAt) / MORPH_DURATION, 1);
      const morphProgress = rawProgress * rawProgress * (3 - 2 * rawProgress);

      const positionAttribute = geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let index = 0; index < PARTICLE_COUNT; index += 1) {
        const offset = index * 3;
        if (activeShape === -1) {
          positions[offset] = scatter[offset] + Math.sin(elapsed + index) * 3;
          positions[offset + 1] = scatter[offset + 1] + Math.cos(elapsed * 0.8 + index) * 3;
        } else {
          positions[offset] = transitionFrom[offset] +
            (targets[offset] - transitionFrom[offset]) * morphProgress;
          positions[offset + 1] = transitionFrom[offset + 1] +
            (targets[offset + 1] - transitionFrom[offset + 1]) * morphProgress;
          positions[offset + 2] = transitionFrom[offset + 2] +
            (targets[offset + 2] - transitionFrom[offset + 2]) * morphProgress;
        }

        if (activeShape === -1) {
          sizes[index] = introSizes[index];
          opacities[index] = introOpacities[index];
        } else {
          sizes[index] = transitionFromSizes[index] +
            (3.3 - transitionFromSizes[index]) * morphProgress;
          opacities[index] = transitionFromOpacities[index] +
            (targetOpacities[index] - transitionFromOpacities[index]) * morphProgress;
        }

        if (pointerActive) {
          const dx = positions[offset] + particles.position.x - pointerX;
          const dy = positions[offset + 1] - pointerY;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared < 90 * 90 && distanceSquared > 0) {
            const force = ((90 - Math.sqrt(distanceSquared)) / 90) * 18;
            positions[offset] += (dx / Math.sqrt(distanceSquared)) * force;
            positions[offset + 1] += (dy / Math.sqrt(distanceSquared)) * force;
          }
        }
      }

      positionAttribute.needsUpdate = true;
      (geometry.getAttribute("aSize") as THREE.BufferAttribute).needsUpdate = true;
      (geometry.getAttribute("aOpacity") as THREE.BufferAttribute).needsUpdate = true;
      const targetOffsetX = activeShape >= 0 && viewWidth > 640 ? viewWidth / 4 : 0;
      const targetOffsetY = activeShape >= 0 && viewWidth <= 640 ? -viewHeight * 0.3 : 0;
      particles.position.x = transitionFromOffsetX +
        (targetOffsetX - transitionFromOffsetX) * morphProgress;
      particles.position.y = transitionFromOffsetY +
        (targetOffsetY - transitionFromOffsetY) * morphProgress;
      particles.rotation.y = elapsed * 0.28;
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="Animated green particles form a rotating globe"
      className="absolute inset-0 h-full w-full"
      role="img"
    />
  );
}
