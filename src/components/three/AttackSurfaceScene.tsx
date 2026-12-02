"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";

interface SurfaceNodeMeta {
  id: string;
  label: string;
  vector: string;
  position: [number, number, number];
}

const SURFACE_NODES: SurfaceNodeMeta[] = [
  {
    id: "api",
    label: "API Gateway",
    vector: "BOLA / AuthZ / Rate-Limit Bypass",
    position: [2.2, 0.85, 0.6],
  },
  {
    id: "iam",
    label: "Identity & IAM",
    vector: "Token Forgery / Privilege Escalation",
    position: [-2.1, 1.05, 0.7],
  },
  {
    id: "web",
    label: "Web Application",
    vector: "Business Logic / SSRF / Injection",
    position: [0.3, 2.05, -0.8],
  },
  {
    id: "cloud",
    label: "Cloud Control Plane",
    vector: "Misconfigured Storage / Role Assumption",
    position: [-1.8, -1.25, -0.7],
  },
  {
    id: "net",
    label: "Internal Network",
    vector: "Lateral Movement / Service Enumeration",
    position: [2.05, -1.1, -0.6],
  },
  {
    id: "data",
    label: "Data Layer",
    vector: "Exposure Paths / Access Isolation",
    position: [0.0, -2.05, 0.9],
  },
];

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function AttackSurfaceScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState<SurfaceNodeMeta | null>(null);
  const [webglSupported] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const testCanvas = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext &&
          (testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl"))
      );
    } catch {
      return false;
    }
  });
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (!webglSupported) return;
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 440;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.4);

    // Subtle lighting
    const ambientLight = new THREE.AmbientLight(0xf1f5f2, 0.65);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xb5ff45, 2.2, 18);
    pointLight.position.set(3, 3, 4);
    scene.add(pointLight);
    const rimLight = new THREE.PointLight(0x76c94b, 1.4, 16);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Central system core
    const coreGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x101613,
      roughness: 0.55,
      metalness: 0.4,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const coreWireGeo = new THREE.EdgesGeometry(coreGeo);
    const coreWireMat = new THREE.LineBasicMaterial({
      color: 0x76c94b,
      transparent: true,
      opacity: 0.55,
    });
    const coreWire = new THREE.LineSegments(coreWireGeo, coreWireMat);
    coreWire.scale.setScalar(1.015);
    rootGroup.add(coreWire);

    // Outer orbital ring
    const ringGeo = new THREE.RingGeometry(2.55, 2.57, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x29332c,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.4;
    ringMesh.rotation.y = 0.25;
    rootGroup.add(ringMesh);

    // Interactive attack-surface nodes & connecting lines
    const nodeMeshes: THREE.Mesh[] = [];
    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];
    const nodeGeo = new THREE.OctahedronGeometry(0.16, 0);
    const haloGeo = new THREE.RingGeometry(0.24, 0.27, 24);

    SURFACE_NODES.forEach((meta) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x141c17,
        emissive: 0x76c94b,
        emissiveIntensity: 0.35,
        roughness: 0.3,
        metalness: 0.6,
      });
      disposableMats.push(mat);
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.set(...meta.position);
      mesh.userData = { meta };
      rootGroup.add(mesh);
      nodeMeshes.push(mesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0x76c94b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35,
      });
      disposableMats.push(haloMat);
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.copy(mesh.position);
      halo.lookAt(camera.position);
      rootGroup.add(halo);

      // Edge from center to node
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(...meta.position),
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x29332c,
        transparent: true,
        opacity: 0.8,
      });
      disposableGeos.push(lineGeo);
      disposableMats.push(lineMat);
      rootGroup.add(new THREE.Line(lineGeo, lineMat));
    });

    // Cross-node attack path edges
    const crossPairs: [number, number][] = [
      [0, 2],
      [1, 2],
      [0, 4],
      [1, 3],
      [3, 5],
      [4, 5],
    ];
    crossPairs.forEach(([a, b]) => {
      const pA = new THREE.Vector3(...SURFACE_NODES[a].position);
      const pB = new THREE.Vector3(...SURFACE_NODES[b].position);
      const lineGeo = new THREE.BufferGeometry().setFromPoints([pA, pB]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x29332c,
        transparent: true,
        opacity: 0.45,
      });
      disposableGeos.push(lineGeo);
      disposableMats.push(lineMat);
      rootGroup.add(new THREE.Line(lineGeo, lineMat));
    });

    // Controlled ambient telemetry particles
    const particleCount = 65;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xb5ff45,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particles);

    // Mouse parallax & raycasting
    const pointer = new THREE.Vector2(99, 99);
    const targetRot = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    let hoveredMesh: THREE.Mesh | null = null;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      targetRot.y = nx * 0.28;
      targetRot.x = -ny * 0.18;
    };

    const onPointerLeave = () => {
      pointer.set(99, 99);
      targetRot.x = 0;
      targetRot.y = 0;
      setActiveNode(null);
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);

    // Pause when off-screen
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        rootGroup.rotation.y += (targetRot.y + elapsed * 0.08 - rootGroup.rotation.y) * 0.03;
        rootGroup.rotation.x += (targetRot.x - rootGroup.rotation.x) * 0.04;
        coreMesh.rotation.y = -elapsed * 0.12;
        coreWire.rotation.y = -elapsed * 0.12;
        particles.rotation.y = elapsed * 0.04;
      }

      // Raycast hover detection
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes, false);

      if (intersects.length > 0) {
        const hit = intersects[0].object as THREE.Mesh;
        if (hoveredMesh !== hit) {
          if (hoveredMesh) {
            const prevMat = hoveredMesh.material as THREE.MeshStandardMaterial;
            prevMat.emissive.setHex(0x76c94b);
            prevMat.emissiveIntensity = 0.35;
            hoveredMesh.scale.setScalar(1);
          }
          hoveredMesh = hit;
          const nextMat = hit.material as THREE.MeshStandardMaterial;
          nextMat.emissive.setHex(0xb5ff45);
          nextMat.emissiveIntensity = 1.1;
          hit.scale.setScalar(1.35);
          setActiveNode(hit.userData.meta as SurfaceNodeMeta);
          renderer.domElement.style.cursor = "pointer";
        }
      } else if (hoveredMesh) {
        const prevMat = hoveredMesh.material as THREE.MeshStandardMaterial;
        prevMat.emissive.setHex(0x76c94b);
        prevMat.emissiveIntensity = 0.35;
        hoveredMesh.scale.setScalar(1);
        hoveredMesh = null;
        setActiveNode(null);
        renderer.domElement.style.cursor = "default";
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      coreGeo.dispose();
      coreMat.dispose();
      coreWireGeo.dispose();
      coreWireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      nodeGeo.dispose();
      haloGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [reducedMotion, webglSupported]);

  if (!webglSupported) {
    return (
      <div className="relative flex h-[380px] lg:h-[460px] w-full items-center justify-center border border-[#29332C] bg-[#101613] rounded-sm p-6">
        <div className="text-center space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-[#B5FF45]">
            Attack Surface Topology
          </p>
          <p className="text-sm text-[#929C95]">
            Web Applications • APIs • Cloud IAM • Internal Networks
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[380px] sm:h-[420px] lg:h-[470px] w-full border border-[#29332C] bg-[#0B0F0D] rounded-sm overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid-fine opacity-40 pointer-events-none" />

      {/* Top HUD */}
      <div className="absolute top-3.5 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#B5FF45]" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#929C95]">
            Interactive Attack-Surface Model
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#5F6B63]">
          HOVER NODES TO INSPECT
        </span>
      </div>

      {/* Three.js Canvas Mount */}
      <div ref={containerRef} className="h-full w-full" aria-label="3D Interactive Attack Surface Visualization" />

      {/* Bottom Node Telemetry Readout */}
      <div className="absolute bottom-3.5 left-4 right-4 z-10 pointer-events-none">
        <div className="border border-[#29332C] bg-[#080B0A]/90 backdrop-blur-sm px-3.5 py-2.5 rounded-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
          {activeNode ? (
            <>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#B5FF45]">
                  [{activeNode.id.toUpperCase()}]
                </span>
                <span className="text-xs font-medium text-[#F1F5F2]">
                  {activeNode.label}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#929C95]">
                Focus: {activeNode.vector}
              </span>
            </>
          ) : (
            <>
              <span className="font-mono text-xs text-[#929C95]">
                Core Architecture & Perimeter Nodes
              </span>
              <span className="font-mono text-[11px] text-[#76C94B]">
                6 Attack-Surface Domains Mapped
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
