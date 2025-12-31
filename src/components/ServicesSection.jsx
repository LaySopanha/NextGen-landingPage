import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Plane, Building, Brain, Code, ArrowRight } from 'lucide-react';

const ServiceCard = ({ title, description, icon: Icon, tags, theme, index }) => {
    const isDark = theme === 'dark';

    return (
        <div className={`relative w-[85vw] md:w-[75vw] h-[65vh] md:h-[75vh] flex-shrink-0 rounded-[3rem] overflow-hidden flex flex-col md:flex-row transition-all duration-500 hover:shadow-2xl ${isDark ? 'bg-[#0A3D62] text-white shadow-blue-900/30' : 'bg-gray-50 text-nextgen-dark border border-gray-100'}`}>

            {/* Left Content Side */}
            <div className="relative z-10 p-8 md:p-16 flex flex-col justify-between w-full md:w-1/2">
                <div>
                    <div className="flex items-center gap-6 mb-10">
                        <span className={`text-6xl md:text-8xl font-black opacity-20 ${isDark ? 'text-white' : 'text-nextgen-blue'}`}>
                            0{index + 1}
                        </span>
                        <div className={`h-[2px] w-20 ${isDark ? 'bg-nextgen-turquoise' : 'bg-nextgen-blue'}`} />
                    </div>

                    <h3 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight">
                        {title}
                    </h3>

                    <p className={`text-xl md:text-2xl leading-relaxed max-w-md ${isDark ? 'text-white/80' : 'text-nextgen-dark/70'}`}>
                        {description}
                    </p>
                </div>

                <div className="mt-12">
                    {tags && (
                        <div className="flex flex-wrap gap-3 mb-10">
                            {tags.map((tag, i) => (
                                <span key={i} className={`px-5 py-2 rounded-full text-sm font-bold tracking-wide uppercase border ${isDark ? 'bg-white/5 border-white/20 text-nextgen-turquoise' : 'bg-white border-gray-200 text-nextgen-blue'}`}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className={`inline-flex items-center gap-4 text-lg font-bold group cursor-pointer ${isDark ? 'text-nextgen-turquoise' : 'text-nextgen-blue'}`}>
                        Explore Case Study
                        <span className="p-4 rounded-full bg-current text-white group-hover:translate-x-2 transition-transform">
                            <ArrowRight className={`w-6 h-6 ${isDark ? 'text-[#0A3D62]' : 'text-white'}`} />
                        </span>
                    </div>
                </div>
            </div>

            {/* Right Art Side */}
            <div className={`relative w-full md:w-1/2 h-full overflow-hidden ${isDark ? 'bg-[#082D4A]' : 'bg-white'}`}>
                {/* Abstract Geometric Art */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <Icon className={`w-[120%] h-[120%] absolute -right-[20%] -bottom-[20%] opacity-10 rotate-12 ${isDark ? 'text-nextgen-turquoise' : 'text-nextgen-blue'}`} />

                    {/* Decorative Circles/Lines */}
                    <div className={`absolute top-20 right-20 w-64 h-64 rounded-full blur-[80px] opacity-60 ${isDark ? 'bg-nextgen-turquoise' : 'bg-nextgen-blue'}`} />
                    <div className={`absolute bottom-20 left-20 w-40 h-40 rounded-full blur-[60px] opacity-40 ${isDark ? 'bg-nextgen-gold' : 'bg-nextgen-turquoise'}`} />

                    {/* Center Piece */}
                    <div className={`relative z-10 w-40 h-40 md:w-64 md:h-64 rounded-[3rem] flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700 ${isDark ? 'bg-white/5 backdrop-blur-md border border-white/10' : 'bg-blue-50 border border-blue-100'}`}>
                        <Icon className={`w-20 h-20 md:w-32 md:h-32 ${isDark ? 'text-nextgen-turquoise' : 'text-nextgen-blue'}`} />
                    </div>
                </div>

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-l ${isDark ? 'from-transparent to-[#0A3D62]' : 'from-transparent to-gray-50'}`} />
            </div>

        </div>
    );
};

const ServicesSection = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef });

    // Adjusted scroll translation to stop cleanly after the last card without overshooting.
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);

    const services = [
        {
            title: "Flight Platforms",
            description: "High-performance booking engines with sub-second latency.",
            icon: Plane,
            tags: ["GDS", "Real-time", "Scale"],
            theme: "light"
        },
        {
            title: "Applied AI",
            description: "Predictive models optimizing routes and demand.",
            icon: Brain,
            tags: ["ML", "Analytics", "Automation"],
            theme: "dark"
        },
        {
            title: "Hotel Systems",
            description: "Unified property management for global hospitality.",
            icon: Building,
            tags: ["PMS", "Channel Manager"],
            theme: "light"
        },
        {
            title: "Enterprise Core",
            description: "Scalable digital infrastructure for growth.",
            icon: Code,
            tags: ["Cloud", "API", "Microservices"],
            theme: "light"
        }
    ];

    return (
        // Increased height to 600vh for longer scroll distance
        <section ref={targetRef} id="solutions" className="relative h-[600vh] bg-white">
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

                {/* Header that fades out or moves slightly */}
                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                    className="absolute top-10 left-6 md:left-20 z-20"
                >
                    <span className="text-nextgen-turquoise font-bold tracking-[0.2em] uppercase block mb-4">
                        The Gallery
                    </span>
                    <h2 className="text-4xl md:text-6xl font-black text-nextgen-dark leading-none">
                        Our Solutions
                    </h2>
                </motion.div>

                {/* Horizontal Scroll Track */}
                <div className="h-full flex items-center">
                    <motion.div style={{ x }} className="flex gap-10 md:gap-20 pl-[5vw] md:pl-[10vw] pr-[20vw] items-center">
                        {/* Add an "Intro" Spacer card to let the header breathe before the content starts */}
                        <div className="w-[10vw] flex-shrink-0" />

                        {services.map((service, index) => (
                            <ServiceCard key={index} {...service} index={index} />
                        ))}
                    </motion.div>
                </div>

                {/* Scroll Progress Bar */}
                <div className="absolute bottom-10 left-10 md:left-20 z-20 w-64">
                    <div className="flex justify-between text-xs font-bold text-gray-300 mb-2">
                        <span>START</span>
                        <span>END</span>
                    </div>
                    <div className="h-[2px] w-full bg-gray-100 overflow-hidden">
                        <motion.div style={{ width: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }} className="h-full bg-nextgen-blue" />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ServicesSection;
