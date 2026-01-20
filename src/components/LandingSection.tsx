import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LandingSection: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        // GSAP ScrollTrigger animation
        const ctx = gsap.context(() => {
            gsap.from('.hero-text', {
                scrollTrigger: {
                    trigger: '.hero-text',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse',
                },
                opacity: 0,
                y: 50,
                duration: 1,
                ease: 'power3.out',
            });

            gsap.from('.hero-subtitle', {
                scrollTrigger: {
                    trigger: '.hero-subtitle',
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse',
                },
                opacity: 0,
                y: 30,
                duration: 1,
                delay: 0.2,
                ease: 'power3.out',
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={sectionRef} className="min-h-screen bg-black relative overflow-hidden">
            {/* Grain overlay */}
            <div className="grain-overlay" />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 py-20 flex flex-col justify-center min-h-screen">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="max-w-4xl"
                >
                    <h1 className="hero-text text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
                        Crafting Robust
                        <br />
                        <span className="text-gray-400">Software Solutions</span>
                    </h1>

                    <p className="hero-subtitle text-xl md:text-2xl text-gray-400 font-light tracking-wide max-w-2xl">
                        Specializing in enterprise-grade Java applications with a focus on
                        scalability, clean code, and architectural excellence.
                    </p>

                    <div className="mt-12 flex gap-6">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-white text-black font-medium rounded-sm hover:bg-gray-200 transition-colors"
                        >
                            View Projects
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 border border-white text-white font-medium rounded-sm hover:bg-white hover:text-black transition-colors"
                        >
                            Get in Touch
                        </motion.button>
                    </div>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                >
                    <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2"
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LandingSection;
