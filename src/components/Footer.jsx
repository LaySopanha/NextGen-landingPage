import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });

    // "Antigravity" Lift Effect: The suffix moves UP as you scroll DOWN to the bottom
    const y = useTransform(scrollYProgress, [0, 1], [300, -100]);

    return (
        <footer ref={containerRef} className="bg-white pt-32 pb-12 relative overflow-hidden">
            <div className="container mx-auto px-6">

                {/* Massive Animated Text */}
                <div className="flex items-baseline justify-center mb-32 relative z-10">
                    <h1 className="text-[15vw] md:text-[20vw] font-black leading-none tracking-tighter text-nextgen-dark flex">
                        <span>Next</span>
                        <motion.span
                            style={{ y }}
                            className="inline-block text-nextgen-blue"
                        >
                            Gen
                        </motion.span>
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-nextgen-dark/60">
                    <div className="space-y-4">
                        <h4 className="font-bold text-nextgen-dark">Product</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-nextgen-blue">Download</a></li>
                            <li><a href="#" className="hover:text-nextgen-blue">Nitro</a></li>
                            <li><a href="#" className="hover:text-nextgen-blue">Status</a></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-nextgen-dark">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-nextgen-blue">About</a></li>
                            <li><a href="#" className="hover:text-nextgen-blue">Careers</a></li>
                            <li><a href="#" className="hover:text-nextgen-blue">Brand</a></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-bold text-nextgen-dark">Resources</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-nextgen-blue">Community</a></li>
                            <li><a href="#" className="hover:text-nextgen-blue">Help Center</a></li>
                            <li><a href="#" className="hover:text-nextgen-blue">Partners</a></li>
                        </ul>
                    </div>

                    <div className="flex flex-col justify-between">
                        <div className="flex gap-4 mb-6">
                            <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-nextgen-blue hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-nextgen-blue hover:text-white transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-slate-100 rounded-full hover:bg-nextgen-blue hover:text-white transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                        <p className="text-xs">© 2025 Cambo NextGen.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
