'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Canvas setup for liquid effect
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        let animationFrameId: number;
        let time = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        // Liquid blobs configuration
        const blobs = [
            { x: 0, y: 0, dx: 1, dy: 1, r: 0, color: '#a855f7' }, // Purple
            { x: 0, y: 0, dx: -1, dy: 0.5, r: 0, color: '#ec4899' }, // Pink
            { x: 0, y: 0, dx: 0.5, dy: -1, r: 0, color: '#3b82f6' }, // Blue
            { x: 0, y: 0, dx: -0.5, dy: -0.5, r: 0, color: '#f97316' }, // Orange
        ];

        const animate = () => {
            time += 0.005;
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw blobs with blur for liquid effect
            ctx.filter = 'blur(80px)';
            ctx.globalCompositeOperation = 'screen';

            blobs.forEach((blob, i) => {
                const radius = Math.min(canvas.width, canvas.height) * 0.4;
                const x = canvas.width / 2 + Math.sin(time * (i + 1) + i) * (canvas.width * 0.3);
                const y = canvas.height / 2 + Math.cos(time * (i + 1) * 0.8 + i) * (canvas.height * 0.3);

                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                ctx.fillStyle = blob.color;
                ctx.fill();
            });

            ctx.filter = 'none';
            ctx.globalCompositeOperation = 'source-over';

            animationFrameId = requestAnimationFrame(animate);
        };
        animate();

        // GSAP Animations
        const ctx_gsap = gsap.context(() => {
            const tl = gsap.timeline();

            // Initial black screen
            tl.set(textRef.current, { opacity: 0 })
                .to(textRef.current, { opacity: 1, duration: 0.1 })

                // Massive text reveal
                .from('.hero-line', {
                    y: '100%',
                    rotateX: -90,
                    opacity: 0,
                    duration: 1.5,
                    stagger: 0.2,
                    ease: 'power4.out',
                })

                // Scale up effect
                .fromTo('.hero-text-container',
                    { scale: 0.8 },
                    { scale: 1, duration: 2, ease: 'power2.out' },
                    '<'
                )

                // Subtitle reveal
                .from('.hero-subtitle', {
                    opacity: 0,
                    y: 20,
                    duration: 1,
                    ease: 'power2.out',
                }, '-=1');
        }, containerRef);

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
            ctx_gsap.revert();
        };
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black flex flex-col justify-center items-center">
            {/* Liquid Background Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full opacity-60"
            />

            {/* Overlay Mesh Pattern */}
            <div className="absolute inset-0 opacity-20 pointer-events-none z-10"
                style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

            {/* Main Content */}
            <div ref={textRef} className="hero-text-container relative z-20 flex flex-col items-center justify-center w-full px-4 mix-blend-difference">
                {/* Massive Typography */}
                <div className="flex flex-col items-center leading-none tracking-tighter font-black text-white select-none">
                    <div className="overflow-hidden">
                        <h1 className="hero-line text-[15vw] md:text-[18vw] uppercase transform origin-bottom">
                            Beyond
                        </h1>
                    </div>
                    <div className="overflow-hidden -mt-[2vw] md:-mt-[4vw]">
                        <h1 className="hero-line text-[15vw] md:text-[18vw] uppercase transform origin-bottom text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white">
                            Reality
                        </h1>
                    </div>
                </div>

                {/* Japanese Vertical Text */}
                <div className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-8 text-white/80 font-bold writing-vertical-rl text-sm md:text-base tracking-[0.5em] mix-blend-difference">
                    <span className="hero-subtitle inline-block">映像の限界を超える</span>
                    <span className="hero-subtitle inline-block">次世代のクリエイティブ</span>
                </div>

                {/* Bottom Info */}
                <div className="absolute bottom-12 left-0 w-full px-8 md:px-12 flex justify-between items-end text-white mix-blend-difference">
                    <div className="hero-subtitle flex flex-col gap-1 font-mono text-xs md:text-sm">
                        <span>TOKYO, JAPAN</span>
                        <span>EST. 2024</span>
                    </div>

                    <div className="hero-subtitle flex flex-col items-end gap-2">
                        <span className="font-mono text-xs md:text-sm">SCROLL TO EXPLORE</span>
                        <div className="w-24 h-[1px] bg-white animate-pulse" />
                    </div>
                </div>
            </div>

            {/* Vignette */}
            <div className="absolute inset-0 pointer-events-none z-30 bg-gradient-to-b from-black/40 via-transparent to-black/40" />
        </section>
    );
}
