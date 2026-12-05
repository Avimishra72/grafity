"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const PARTICLE_COUNT = 3200;
const SHAPE_SIZE = 520;
const MORPH_DURATION = 2000;
const MORPH_INTERVAL = 8000;

type Point = { x: number; y: number; z: number; opacity?: number };

function createMask(
  draw: (context: CanvasRenderingContext2D) => void,
  lineWidth = 9,
) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Unable to create particle shape canvas");
  context.fillStyle = "#ffffff";
  context.strokeStyle = "#ffffff";
  context.lineWidth = lineWidth;
  context.lineCap = "round";
  context.lineJoin = "round";
  draw(context);

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const points: Point[] = [];
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      if (data[(y * canvas.width + x) * 4 + 3] > 80) {
        points.push({
          x: ((x / canvas.width) * 2 - 1) * SHAPE_SIZE * 0.46,
          y: (1 - (y / canvas.height) * 2) * SHAPE_SIZE * 0.46,
          z: (Math.random() - 0.5) * 10,
        });
      }
    }
  }
  return points;
}

function createFacePoints(): Point[] {
  const points = createMask((context) => {
    context.beginPath();
    context.moveTo(176, 54);
    context.bezierCurveTo(286, 27, 351, 74, 368, 151);
    context.lineTo(382, 190);
    context.lineTo(434, 210);
    context.quadraticCurveTo(460, 226, 427, 239);
    context.lineTo(382, 242);
    context.quadraticCurveTo(397, 252, 383, 260);
    context.lineTo(368, 262);
    context.quadraticCurveTo(378, 276, 361, 284);
    context.quadraticCurveTo(350, 301, 329, 298);
    context.lineTo(298, 345);
    context.quadraticCurveTo(296, 373, 267, 386);
    context.lineTo(189, 386);
    context.quadraticCurveTo(178, 333, 145, 309);
    context.quadraticCurveTo(103, 278, 99, 215);
    context.quadraticCurveTo(91, 126, 128, 83);
    context.quadraticCurveTo(148, 61, 176, 54);
    context.closePath();
    context.fill();

    context.beginPath();
    context.moveTo(291, 178);
    context.quadraticCurveTo(315, 164, 339, 177);
    context.stroke();
    context.beginPath();
    context.moveTo(305, 195);
    context.quadraticCurveTo(324, 187, 337, 194);
    context.stroke();
    context.beginPath();
    context.ellipse(194, 224, 25, 38, 0, 0, Math.PI * 2);
    context.stroke();
    context.beginPath();
    context.moveTo(194, 205);
    context.quadraticCurveTo(212, 224, 193, 244);
    context.stroke();
  });

  const volume = points.map((point) => {
    const horizontal = Math.max(-1, Math.min(1, (point.x + 8) / 180));
    const vertical = Math.max(-1, Math.min(1, point.y / 225));
    const depth = 165 * Math.sqrt(1 - horizontal * horizontal) *
      Math.sqrt(1 - vertical * vertical);
    return {
      ...point,
      z: (Math.random() * 2 - 1) * depth,
    };
  });

  const addCurve = (count: number, curve: (progress: number) => Point) => {
    for (let index = 0; index < count; index += 1) {
      volume.push(curve(index / (count - 1)));
    }
  };
  addCurve(110, (t) => ({ x: 42 + t * 50, y: 63 + Math.sin(t * Math.PI) * 10, z: 158 }));
  addCurve(80, (t) => ({ x: 40 + t * 46, y: 47 + Math.sin(t * Math.PI) * 5, z: 158 }));
  addCurve(110, (t) => ({ x: 130 + Math.sin(t * Math.PI) * 45, y: 32 - t * 59, z: 86 }));
  addCurve(75, (t) => ({ x: 137 + Math.sin(t * Math.PI) * 33, y: -47 - Math.sin(t * Math.PI) * 11, z: 92 }));
  return volume.map((point) => ({ ...point, x: -point.x }));
}

function createGlobePoints() {
  const continents = [
    [[119, 133], [147, 101], [196, 108], [209, 137], [188, 156], [178, 183], [152, 187], [140, 216], [118, 198], [108, 169]],
    [[194, 210], [225, 222], [239, 251], [226, 284], [235, 313], [217, 353], [198, 329], [190, 293], [171, 267], [178, 237]],
    [[264, 117], [299, 106], [327, 126], [352, 121], [385, 145], [372, 168], [339, 166], [327, 187], [302, 181], [289, 204], [271, 181], [254, 158]],
    [[292, 201], [321, 193], [346, 207], [354, 230], [341, 245], [333, 272], [318, 300], [299, 277], [290, 247], [274, 227]],
    [[353, 316], [375, 305], [393, 322], [383, 344], [361, 341]],
  ];

  const mapPoints = createMask((context) => {
    context.beginPath();
    context.arc(256, 256, 198, 0, Math.PI * 2);
    context.stroke();
    context.save();
    context.beginPath();
    context.arc(256, 256, 194, 0, Math.PI * 2);
    context.clip();
    for (const [index, points] of continents.entries()) {
      context.beginPath();
      points.forEach(([x, y], pointIndex) => {
        if (pointIndex === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      });
      context.closePath();
      context.fill();
      context.stroke();
      if (index === 0) {
        context.beginPath();
        context.ellipse(157, 145, 35, 18, -0.5, 0, Math.PI * 2);
        context.fill();
      }
    }
    context.restore();
  });

  const gridPoints = createMask((context) => {
    context.save();
    context.beginPath();
    context.arc(256, 256, 194, 0, Math.PI * 2);
    context.clip();
    for (let degrees = -80; degrees <= 80; degrees += 8) {
      const latitude = (degrees * Math.PI) / 180;
      const y = 256 - Math.sin(latitude) * 194;
      const radius = Math.cos(latitude) * 194;
      context.beginPath();
      context.moveTo(256 - radius, y);
      context.lineTo(256 + radius, y);
      context.stroke();
    }
    for (let degrees = 8; degrees < 180; degrees += 8) {
      const longitude = (degrees * Math.PI) / 180;
      context.beginPath();
      context.ellipse(256, 256, Math.sin(longitude) * 194, 194, 0, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();
  }, 1.4);

  const radius = 178;
  const project = (point: Point, opacity: number): Point => ({
    ...point,
    z: Math.sqrt(Math.max(0, radius * radius - point.x * point.x - point.y * point.y)),
    opacity,
  });
  return [
    ...mapPoints.map((point) => project(point, 0.92)),
    ...gridPoints.map((point) => project(point, 0.11)),
  ];
}

function createBulbPoints() {
  const points = createMask((context) => {
    context.beginPath();
    context.moveTo(256, 54);
    context.bezierCurveTo(168, 54, 116, 121, 122, 202);
    context.bezierCurveTo(126, 258, 163, 278, 183, 323);
    context.lineTo(329, 323);
    context.bezierCurveTo(349, 278, 386, 258, 390, 202);
    context.bezierCurveTo(396, 121, 344, 54, 256, 54);
    context.closePath();
    context.fill();

    context.clearRect(219, 323, 74, 112);
    context.fillRect(205, 329, 102, 14);
    context.fillRect(212, 352, 88, 13);
    context.fillRect(218, 375, 76, 13);
    context.fillRect(228, 398, 56, 13);
    context.beginPath();
    context.moveTo(212, 286);
    context.lineTo(243, 244);
    context.lineTo(243, 203);
    context.moveTo(300, 286);
    context.lineTo(269, 244);
    context.lineTo(269, 203);
    context.stroke();
  });
  return points.map((point) => {
    const horizontal = Math.max(-1, Math.min(1, point.x / 170));
    const vertical = Math.max(-1, Math.min(1, point.y / 225));
    const depth = 92 * Math.sqrt(1 - horizontal * horizontal) *
      Math.sqrt(1 - vertical * vertical);
    return { ...point, z: (Math.random() * 2 - 1) * depth };
  });
}

function samplePoints(source: Point[]) {
  if (source.length === 0) {
    throw new Error("Particle shape has no visible points");
  }
  return Array.from({ length: PARTICLE_COUNT }, (_, index) => {
    const point = source[Math.floor(Math.random() * source.length)];
    return {
      x: point.x,
      y: point.y,
      z: point.z + (index % 2 === 0 ? 1 : -1) * Math.random() * 5,
      opacity: point.opacity,
    };
  });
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
          float depthLight = 0.68 + 0.32 * smoothstep(-160.0, 160.0, position.z);
          vOpacity = aOpacity * depthLight;
          vColor = color * depthLight;
          vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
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
    let nextMorphAt = 1100;
    let nextShapeIndex = 0;
    const shapes = [createBulbPoints(), createFacePoints(), createGlobePoints()];
    const startedAt = performance.now();

    const setTarget = (points: Point[]) => {
      const sampled = samplePoints(points);
      sampled.forEach((point, index) => {
        targets[index * 3] = point.x;
        targets[index * 3 + 1] = point.y;
        targets[index * 3 + 2] = point.z;
        targetOpacities[index] = point.opacity ?? 0.92;
      });
    };

    const setShape = (shapeIndex: number, now: number) => {
      activeShape = shapeIndex;
      transitionFrom.set(positions);
      transitionFromSizes.set(sizes);
      transitionFromOpacities.set(opacities);
      transitionFromOffsetX = particles.position.x;
      transitionFromOffsetY = particles.position.y;
      setTarget(shapes[shapeIndex]);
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
      if (now - startedAt >= nextMorphAt) {
        setShape(nextShapeIndex, now);
        nextShapeIndex = (nextShapeIndex + 1) % shapes.length;
        nextMorphAt += MORPH_INTERVAL;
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
      particles.rotation.y = activeShape === 2
        ? elapsed * 0.28
        : Math.sin(elapsed * 0.55) * (activeShape === 1 ? 0.3 : 0.18);
      particles.rotation.z = Math.sin(elapsed * 0.4) *
        (activeShape === 0 ? 0.12 : activeShape === 2 ? 0.025 : 0.035);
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
      aria-label="Animated green particles form a face, globe and light bulb"
      className="absolute inset-0 h-full w-full"
      role="img"
    />
  );
}
