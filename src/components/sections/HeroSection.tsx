"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<THREE.Object3D | null>(null);
  const [textVisible, setTextVisible] = useState(false);
  const fadeInDelay = 1.5;

  useEffect(() => {
    // 텍스트 페이드인 애니메이션 시작
    setTimeout(() => setTextVisible(true), 100);

    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(
      container.clientWidth * 1.2 - 50,
      container.clientHeight * 1.2 - 50
    );
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0.5, 1.7, 1.7);
    camera.lookAt(new THREE.Vector3(0, 0, 0));
    camera.up.set(0, 1, 0);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(ambientLight, directionalLight);

    // GLTF 모델 로더 설정
    const loader = new GLTFLoader();

    // DRACOLoader 설정 (압축된 모델용)
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");
    dracoLoader.preload();
    loader.setDRACOLoader(dracoLoader);

    // scene.glb 모델 로드
    loader.load(
      "/models/scene.glb",
      (gltf) => {
        const model = gltf.scene;
        model.scale.set(2, 2, 2);
        model.position.set(0, 0, 0);

        // 모델의 모든 메시에 투명도 설정 (페이드인 효과용)
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const materials = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            materials.forEach((mat) => {
              mat.transparent = true;
              mat.opacity = 0;
            });
          }
        });

        modelRef.current = model;
        scene.add(model);
        camera.lookAt(model.position);
      },
      undefined,
      (error) => {
        console.error("모델 로딩 에러:", error);
      }
    );

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (modelRef.current) {
        // 페이드인 효과
        modelRef.current.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const materials = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            materials.forEach((mat) => {
              if (elapsed > fadeInDelay && mat.opacity < 1) {
                mat.opacity = Math.min(1, mat.opacity + 0.02);
              }
            });
          }
        });

        // 플로팅 애니메이션
        if (elapsed > fadeInDelay) {
          modelRef.current.position.y =
            Math.sin((elapsed - fadeInDelay) * 1.2) * 0.05;
          // 회전 애니메이션은 주석 처리 (필요시 활성화)
          // modelRef.current.rotation.y += 0.0015;
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section className="snap-start w-screen h-screen relative overflow-hidden">
      {/* 배경 그라데이션 및 패턴 */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>

      {/* 바둑판 격자 패턴 */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      {/* 장식적 원형 요소들 */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full opacity-20 blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-20 w-48 h-48 bg-gradient-to-br from-slate-500 to-slate-600 rounded-full opacity-20 blur-xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-10 w-24 h-24 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full opacity-20 blur-xl animate-pulse delay-500"></div>

      {/* 메인 콘텐츠 */}
      <div className="relative z-10 h-full flex items-center justify-between max-w-max mx-auto px-0 gap-20">
        {/* 왼쪽 텍스트 영역 */}
        <div
          className={`flex-1 max-w-2xl space-y-8 transition-all duration-1000 ${
            textVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          {/* 프로필 이미지 */}
          <div className="relative inline-block">
            <img
              src="/profile.jpg"
              alt="profile"
              className="w-100 h-80 object-cover rounded-full shadow-2xl transform hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* 메인 타이틀 */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
              한 수 앞을 생각하는
              <span className="block text-slate-300">개발자</span>
            </h1>
          </div>

          {/* 서브타이틀 */}
          <p className="text-xl md:text-2xl text-slate-300 leading-relaxed max-w-xl">
            전략적 사고와 끈기를 겸비한 개발자,
            <span className="text-amber-400 font-semibold"> 이명재</span>입니다.
          </p>

          {/* 액션 버튼들 */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-8 py-4 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-900 font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 hover:from-amber-300 hover:to-orange-400">
              프로젝트 보기
            </button>
            <button className="px-8 py-4 border-2 border-slate-400 text-slate-300 font-bold rounded-full hover:bg-slate-800 hover:border-amber-400 hover:text-amber-400 transition-all duration-300">
              연락하기
            </button>
          </div>

          {/* 스킬 태그들 */}
          <div className="flex flex-wrap gap-3 pt-6">
            {["React", "TypeScript", "Three.js", "TailwindCSS"].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-600 hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* 오른쪽 3D 모델 영역 */}
        <div className="flex-1 flex justify-center items-center -translate-y-[-50px]">
          <div ref={containerRef} className="w-[700px] h-[700px]" />
        </div>
      </div>

      {/* 스크롤 인디케이터 */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-slate-400 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm font-medium">SCROLL</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-amber-400 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
