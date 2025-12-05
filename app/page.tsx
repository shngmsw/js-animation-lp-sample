'use client';

import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const aboutRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // About section animation
      gsap.from('.about-title', {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        x: -50,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.about-text', {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.stat-card', {
        scrollTrigger: {
          trigger: '.stats-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        scale: 0.8,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: 'back.out(1.7)',
      });

      // Contact section animation
      gsap.from('.contact-title', {
        scrollTrigger: {
          trigger: contactRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="relative">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            VISIONHAUS
          </div>
          <ul className="flex gap-8 text-sm font-medium">
            <li>
              <a href="#hero" className="text-gray-300 hover:text-white transition-colors">
                ホーム
              </a>
            </li>
            <li>
              <a href="#projects" className="text-gray-300 hover:text-white transition-colors">
                制作実績
              </a>
            </li>
            <li>
              <a href="#about" className="text-gray-300 hover:text-white transition-colors">
                会社概要
              </a>
            </li>
            <li>
              <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
                お問い合わせ
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <div id="hero">
        <Hero />
      </div>

      {/* Projects Section */}
      <div id="projects">
        <Projects />
      </div>

      {/* About Section */}
      <section
        id="about"
        ref={aboutRef}
        className="min-h-screen py-32 px-4 bg-gradient-to-b from-black/50 to-black"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="about-title text-5xl md:text-6xl font-black mb-8 text-white">
                2015年から続く
                <br />
                映像制作の追求
              </h2>
              <p className="about-text text-gray-300 text-lg mb-6 leading-relaxed">
                私たちは情熱的な映像作家、ストーリーテラー、ビジュアルアーティストのチームです。
                最先端のテクノロジーとクリエイティブな専門知識で、あなたのビジョンを実現します。
              </p>
              <p className="about-text text-gray-300 text-lg leading-relaxed">
                コンセプトから最終カットまで、細部へのこだわりと芸術的センスで、
                映像制作のあらゆる側面を丁寧に扱います。
              </p>

              <div className="stats-grid grid grid-cols-2 gap-6 mt-12">
                <div className="stat-card p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center">
                  <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    500+
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">
                    制作実績
                  </div>
                </div>
                <div className="stat-card p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center">
                  <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    50+
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">
                    受賞歴
                  </div>
                </div>
                <div className="stat-card p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center">
                  <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    200+
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">
                    クライアント
                  </div>
                </div>
                <div className="stat-card p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl text-center">
                  <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                    10年
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider">
                    実績
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[500px] rounded-2xl overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 opacity-80">
              {/* Placeholder for visual element */}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        ref={contactRef}
        className="min-h-screen flex items-center justify-center px-4 bg-black"
      >
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="contact-title text-5xl md:text-7xl font-black mb-8 text-white">
            一緒に素晴らしい
            <br />
            作品を創りましょう
          </h2>
          <p className="text-gray-300 text-xl mb-12">
            あなたのビジョンを実現する準備ができています。
            <br />
            次のプロジェクトについてお話ししましょう。
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-semibold text-lg hover:scale-105 transition-transform duration-300 shadow-lg shadow-purple-500/50">
              プロジェクトを始める
            </button>
            <button className="px-8 py-4 border-2 border-white/30 rounded-full text-white font-semibold text-lg hover:bg-white/10 hover:scale-105 transition-all duration-300 backdrop-blur-sm">
              お電話する
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex gap-8 justify-center mb-6 text-2xl">
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
              📷
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
              ▶️
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
              🎬
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
              🐦
            </a>
          </div>
          <p className="text-gray-500">
            &copy; 2024 VISIONHAUS. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
