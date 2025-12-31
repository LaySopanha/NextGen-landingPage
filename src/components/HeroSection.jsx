import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const HeroSection = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        let width = window.innerWidth;
        let height = window.innerHeight;

        canvas.width = width;
        canvas.height = height;

        const particles = [];
        const colors = ['#0A3D62', '#F1C40F', '#1ABC9C']; // Blue, Gold, Turquoise

        // Create 100 shards
        for (let i = 0; i < 100; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 15 + 2, // Varied sizes
                speedX: (Math.random() - 0.5) * 1, // Slow drift
                speedY: (Math.random() - 0.5) * 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 2,
                shape: Math.random() > 0.5 ? 'triangle' : 'square' // Geometric shards
            });
        }

        let mouse = { x: -1000, y: -1000 };

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        window.addEventListener('mousemove', handleMouseMove);

        const drawShape = (p) => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.6; // Slightly transparent

            if (p.shape === 'square') {
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            } else {
                ctx.beginPath();
                ctx.moveTo(0, -p.size / 2);
                ctx.lineTo(p.size / 2, p.size / 2);
                ctx.lineTo(-p.size / 2, p.size / 2);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        };

        const animate = () => {
            // Use clearRect for transparent background (canvas is on top of white bg)
            ctx.clearRect(0, 0, width, height);

            particles.forEach(p => {
                // Physics: Mouse Repulsion (Antigravity)
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const maxDistance = 200;

                if (distance < maxDistance) {
                    const force = (maxDistance - distance) / maxDistance;
                    const angle = Math.atan2(dy, dx);
                    p.x += Math.cos(angle) * force * 5; // Push away
                    p.y += Math.sin(angle) * force * 5;
                }

                // Normal movement
                p.x += p.speedX;
                p.y += p.speedY;
                p.rotation += p.rotationSpeed;

                // Wrap around screen
                if (p.x < 0) p.x = width;
                if (p.x > width) p.x = 0;
                if (p.y < 0) p.y = height;
                if (p.y > height) p.y = 0;

                drawShape(p);
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
            {/* Canvas Physics Layer */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

            {/* Content Layer */}
            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 leading-none text-nextgen-dark drop-shadow-sm">
                        We Build <br />
                        <span className="text-nextgen-blue">
                            Digital Gravity.
                        </span>
                    </h1>
                </motion.div>

                <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-14 font-medium leading-relaxed">
                    Enterprise ecosystems that pull the future closer. <br />
                    <span className="font-bold text-nextgen-blue">Scalable. Intelligent. Unstoppable.</span>
                </p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-4"
                >
                    {/* Refined Buttons - Reference Style */}

                    {/* Primary: Black Pill */}
                    <button className="px-8 py-4 bg-black text-white rounded-full font-bold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300 flex items-center gap-2">
                        Start Your Project
                        <ArrowRight className="w-5 h-5" />
                    </button>

                    {/* Secondary: White with Gray Outline */}
                    <button className="px-8 py-4 bg-white text-gray-800 border border-gray-200 rounded-full font-bold text-lg hover:scale-105 hover:bg-gray-50 hover:shadow-lg transition-all duration-300">
                        Explore Solutions
                    </button>

                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 1, duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-nextgen-dark/30"
            >
                <ChevronDown className="w-10 h-10" />
            </motion.div>
        </section>
    );
};

export default HeroSection;
