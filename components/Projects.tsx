'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'アーバンドリームス',
        category: 'コマーシャル',
        image: '/images/project1.jpg',
        gradient: 'from-purple-600 to-blue-600',
    },
    {
        title: 'ネオンナイツ',
        category: 'ミュージックビデオ',
        image: '/images/project2.jpg',
        gradient: 'from-pink-600 to-purple-600',
    },
    {
        title: 'ゴールデンアワー',
        category: 'ドキュメンタリー',
        image: '/images/project3.jpg',
        gradient: 'from-orange-600 to-pink-600',
    },
    {
        title: 'コーポレートビジョン',
        category: '企業VP',
        image: '/images/project4.jpg',
        gradient: 'from-blue-600 to-purple-600',
    },
    {
        title: 'ブランドストーリー',
        category: 'ブランディング',
        image: '/images/project5.jpg',
        gradient: 'from-purple-600 to-pink-600',
    },
    {
        title: 'イベントハイライト',
        category: 'イベント撮影',
        image: '/images/project6.jpg',
        gradient: 'from-yellow-600 to-orange-600',
    },
];

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Title animation
            gsap.from(titleRef.current, {
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: 'power3.out',
            });

            // Cards stagger animation
            const cards = cardsRef.current?.children;
            if (cards) {
                gsap.from(cards, {
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: 'top 75%',
                        toggleActions: 'play none none reverse',
                    },
                    opacity: 0,
                    y: 80,
                    scale: 0.9,
                    stagger: 0.15,
                    duration: 0.8,
                    ease: 'power3.out',
                });
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="min-h-screen py-32 px-4 bg-black/50">
            <div className="max-w-7xl mx-auto">
                <h2
                    ref={titleRef}
                    className="text-5xl md:text-7xl font-black text-center mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent"
                >
                    制作実績
                </h2>
                <p className="text-center text-gray-400 text-xl mb-20">
                    クリエイティブの限界に挑戦し続ける
                </p>

                <div
                    ref={cardsRef}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            gsap.to(card, {
                rotationX: rotateX,
                rotationY: rotateY,
                duration: 0.5,
                ease: 'power2.out',
                transformPerspective: 1000,
            });
        };

        const handleMouseLeave = () => {
            gsap.to(card, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.5,
                ease: 'power2.out',
            });
        };

        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            card.removeEventListener('mousemove', handleMouseMove);
            card.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <div
            ref={cardRef}
            className="group relative aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer"
            style={{ transformStyle: 'preserve-3d' }}
        >
            {/* Gradient background as placeholder */}
            <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80`}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {project.title}
                </h3>
                <p className="text-purple-300 text-sm uppercase tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    {project.category}
                </p>
            </div>

            {/* Glow effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-purple-500/20 blur-xl" />
            </div>
        </div>
    );
}
