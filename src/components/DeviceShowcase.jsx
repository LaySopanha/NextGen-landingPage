import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Smartphone, Monitor } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: "Flight Booking Engine",
        desc: "A high-performance booking platform handling complex itineraries.",
        type: "desktop",
        color: "bg-blue-600",
        mockupContent: (
            <div className="w-full h-full bg-slate-100 p-4 flex flex-col gap-2">
                <div className="w-full h-8 bg-white rounded shadow-sm" />
                <div className="flex gap-2 h-full">
                    <div className="w-1/4 h-full bg-white rounded shadow-sm" />
                    <div className="w-3/4 h-full bg-white rounded shadow-sm p-4">
                        <div className="w-full h-32 bg-blue-100 rounded mb-4" />
                        <div className="w-full h-32 bg-blue-50 rounded mb-4" />
                        <div className="w-full h-32 bg-blue-50 rounded mb-4" />
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 2,
        title: "Mobile Check-In",
        desc: "Seamless mobile experience for travelers on the go.",
        type: "mobile",
        color: "bg-teal-500",
        mockupContent: (
            <div className="w-full h-full bg-slate-800 p-2 flex flex-col items-center pt-8">
                <div className="w-16 h-16 rounded-full bg-teal-400 mb-4" />
                <div className="w-3/4 h-4 bg-slate-600 rounded mb-2" />
                <div className="w-1/2 h-4 bg-slate-600 rounded mb-8" />

                <div className="w-full h-24 bg-slate-700 rounded-xl mb-2" />
                <div className="w-full h-24 bg-slate-700 rounded-xl mb-2" />
            </div>
        )
    },
    {
        id: 3,
        title: "AI Analytics Dashboard",
        desc: "Real-time insights powered by machine learning.",
        type: "desktop",
        color: "bg-indigo-600",
        mockupContent: (
            <div className="w-full h-full bg-slate-900 p-4 grid grid-cols-2 gap-4">
                <div className="col-span-2 h-16 bg-slate-800 rounded border border-indigo-500/30" />
                <div className="h-40 bg-slate-800 rounded border border-indigo-500/30" />
                <div className="h-40 bg-slate-800 rounded border border-indigo-500/30" />
                <div className="col-span-2 h-40 bg-slate-800 rounded border border-indigo-500/30" />
            </div>
        )
    }
];

const DeviceShowcase = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Map scroll progress to project index (0, 1, 2)
    const activeIndex = useTransform(scrollYProgress, [0, 0.45, 0.9], [0, 1, 2]);
    // Create a stepped version for discrete switching
    const activeIndexStepped = useTransform(scrollYProgress, (value) => {
        if (value < 0.33) return 0;
        if (value < 0.66) return 1;
        return 2;
    });

    return (
        <section ref={containerRef} className="h-[300vh] relative bg-gray-50">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
                <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center h-full">

                    {/* Text Side */}
                    <div className="relative h-64 flex flex-col justify-center">
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                className="absolute inset-x-0 top-0"
                                initial={{ opacity: 0, y: 50 }}
                                style={{
                                    opacity: useTransform(activeIndex, (v) => Math.abs(v - index) < 0.5 ? 1 : 0),
                                    y: useTransform(activeIndex, (v) => (v - index) * -50),
                                    pointerEvents: useTransform(activeIndex, (v) => Math.abs(v - index) < 0.5 ? 'auto' : 'none')
                                }}
                            >
                                <span className={`inline-block px-3 py-1 rounded-full text-white text-sm font-bold mb-4 ${project.color}`}>
                                    Project 0{project.id}
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold text-nextgen-dark mb-4">
                                    {project.title}
                                </h2>
                                <p className="text-xl text-gray-500">
                                    {project.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Device Side */}
                    <div className="flex items-center justify-center relative">
                        {/* Desktop Frame */}
                        <motion.div
                            className="relative bg-gray-900 rounded-xl border-[8px] border-gray-800 shadow-2xl overflow-hidden"
                            style={{
                                width: useTransform(activeIndexStepped, (v) => v === 1 ? '300px' : '600px'),
                                height: useTransform(activeIndexStepped, (v) => v === 1 ? '600px' : '400px'),
                                borderRadius: useTransform(activeIndexStepped, (v) => v === 1 ? '3rem' : '1rem'),
                            }}
                            layout
                            transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        >
                            {/* Device Notch/Camera (Only visible on mobile mode hypothetically, implemented simply here) */}
                            <motion.div
                                className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-20"
                                style={{ opacity: useTransform(activeIndexStepped, (v) => v === 1 ? 1 : 0) }}
                            />

                            {/* Screen Content */}
                            <div className="w-full h-full bg-white relative overflow-hidden">
                                {projects.map((project, index) => (
                                    <motion.div
                                        key={project.id}
                                        className="absolute inset-0 w-full h-full"
                                        initial={{ opacity: 0 }}
                                        style={{
                                            opacity: useTransform(activeIndexStepped, (v) => v === index ? 1 : 0),
                                        }}
                                    >
                                        {project.mockupContent}
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Glow Effect */}
                        <motion.div
                            className="absolute inset-0 -z-10 bg-nextgen-blue/20 blur-[100px] rounded-full"
                            style={{
                                scale: useTransform(activeIndex, [0, 1, 2], [1, 1.2, 1]),
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DeviceShowcase;
