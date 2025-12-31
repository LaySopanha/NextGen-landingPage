import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const BackgroundPattern = () => {
    const { scrollYProgress } = useScroll();

    // Parallax effects
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 500]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

    // REMOVED Color Shift logic to fix "blue hue glitch"
    // Keeping it consistently white/light to match the new design theme

    return (
        <motion.div
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-white"
        >
            {/* Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-[0.03]"
                style={{
                    backgroundImage: `radial-gradient(#0A3D62 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />

            {/* Floating Shapes */}
            <motion.div
                style={{ y: y1, rotate }}
                className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-gradient-to-br from-nextgen-blue/10 to-nextgen-turquoise/10 rounded-full blur-[100px] opacity-60 mix-blend-multiply dark:mix-blend-screen"
            />

            <motion.div
                style={{ y: y2, x: y1 }}
                className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-nextgen-gold/10 to-nextgen-blue/10 rounded-full blur-[80px] opacity-50 mix-blend-multiply dark:mix-blend-screen"
            />

            {/* Antigravity Geometric Elements */}
            <div className="absolute inset-0">
                <svg className="w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <motion.path
                        d="M0,0 Q50,100 100,0"
                        stroke="currentColor"
                        strokeWidth="0.1"
                        fill="none"
                        className="text-nextgen-blue"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 5, ease: "easeInOut" }}
                        style={{ pathLength: scrollYProgress }}
                    />
                    <motion.circle
                        cx="50" cy="50" r="20"
                        stroke="currentColor"
                        strokeWidth="0.1"
                        fill="none"
                        className="text-nextgen-gold"
                        style={{ scale: scrollYProgress, opacity: useTransform(scrollYProgress, [0, 0.5], [0, 0.5]) }}
                    />
                </svg>
            </div>
        </motion.div>
    );
};

export default BackgroundPattern;
