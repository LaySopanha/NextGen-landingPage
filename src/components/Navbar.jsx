import React, { useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from '../../image/CAMBO_NEXTGEN_logo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { scrollY } = useScroll();
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        return scrollY.onChange((latest) => {
            // Only show navbar when at the very top (Hero section)
            const isAtTop = latest < 100;
            setIsVisible(isAtTop);
        });
    }, [scrollY]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.nav
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="fixed w-full z-50 py-6 bg-transparent"
                >
                    {/* Changed justify-between to standard flex for left-alignment */}
                    <div className="container mx-auto px-6 flex items-center">

                        {/* Logo - Increased Size */}
                        <a href="#" className="flex items-center gap-2 mr-12">
                            <img src={logo} alt="Cambo NextGen Logo" className="h-12 md:h-16 w-auto object-contain drop-shadow-md" />
                        </a>

                        {/* Desktop Links - Now Next to Logo */}
                        <div className="hidden md:flex items-center gap-8">
                            {['Product', 'Deep Tech', 'About', 'Resources'].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase().replace(' ', '')}`}
                                    className="text-base font-bold text-nextgen-dark hover:text-nextgen-blue transition-colors tracking-wide"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>

                        {/* CTA Button - Pushed to Far Right with ml-auto */}
                        <div className="hidden md:block ml-auto">
                            <button className="px-8 py-3 bg-[#0A3D62] text-white rounded-full font-bold text-sm hover:bg-nextgen-blue hover:scale-105 transition-all shadow-xl shadow-blue-900/20">
                                Contact Us
                            </button>
                        </div>

                        {/* Mobile Menu Button - Pushed Right */}
                        <button
                            className="md:hidden ml-auto text-nextgen-dark p-2 bg-white/50 backdrop-blur rounded-full"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 absolute w-full top-full left-0 shadow-2xl"
                        >
                            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
                                {['Product', 'Deep Tech', 'About', 'Resources'].map((item) => (
                                    <a
                                        key={item}
                                        href="#"
                                        className="text-xl font-bold text-nextgen-dark"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {item}
                                    </a>
                                ))}
                                <button className="w-full py-4 bg-nextgen-blue text-white rounded-2xl font-bold mt-4 text-lg">
                                    Contact Us
                                </button>
                            </div>
                        </motion.div>
                    )}
                </motion.nav>
            )}
        </AnimatePresence>
    );
};

export default Navbar;
