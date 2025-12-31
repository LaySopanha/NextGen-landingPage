import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield, Cpu, Zap, Radio } from 'lucide-react';

const StorySection = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

    const features = [
        {
            icon: <Shield className="w-6 h-6 text-nextgen-gold" />,
            title: "Regulated",
            desc: "Full compliance"
        },
        {
            icon: <Cpu className="w-6 h-6 text-nextgen-blue" />,
            title: "Engineered",
            desc: "Complex architecture"
        },
        {
            icon: <Zap className="w-6 h-6 text-nextgen-turquoise" />,
            title: "Accelerated",
            desc: "Fast performance"
        }
    ];

    return (
        <section ref={containerRef} id="about" className="py-24 relative overflow-visible">
            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col items-center text-center">

                    {/* Animated Heading */}
                    <motion.div
                        style={{ opacity, scale }}
                        className="mb-16 max-w-4xl mx-auto"
                    >
                        <h2 className="text-5xl md:text-7xl font-bold mb-8 text-nextgen-dark tracking-tight leading-tight">
                            Built for <span className="text-nextgen-blue inline-block relative">
                                Scale.
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-nextgen-gold opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="5" fill="none" />
                                </svg>
                            </span> <br />
                            Engineered for <span className="text-nextgen-dark">Trust.</span>
                        </h2>
                        <p className="text-xl md:text-2xl text-nextgen-dark/60 leading-relaxed font-light">
                            We don't just write code. We build digital gravity—systems so robust and essential they pull the industry forward.
                        </p>
                    </motion.div>

                    {/* Magnetic Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
                        {features.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 100 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, margin: "-100px" }}
                                transition={{
                                    duration: 0.8,
                                    delay: index * 0.15,
                                    type: "spring",
                                    bounce: 0.4
                                }}
                                whileHover={{ y: -10, scale: 1.05 }}
                                className="bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-slate-100 flex flex-col items-center text-center group"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-nextgen-blue/5 transition-colors duration-300">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-nextgen-blue mb-2">{item.title}</h3>
                                <p className="text-slate-500 font-medium">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default StorySection;
