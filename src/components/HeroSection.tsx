import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const nameRef = useRef<HTMLHeadingElement>(null);
    const subtextRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLAnchorElement>(null);
    const servicesRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current || !nameRef.current || !subtextRef.current || !ctaRef.current) return;

        const ctx = gsap.context(() => {
            // Initial fade-in animation
            gsap.set([nameRef.current, subtextRef.current, servicesRef.current], {
                opacity: 0,
                y: 40
            });
            // CTA gets smaller offset for snappier feel
            gsap.set(ctaRef.current, {
                opacity: 0,
                y: 20
            });

            const fadeInTimeline = gsap.timeline({
                delay: 0.2
            });

            fadeInTimeline
                .to(nameRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 1.4,
                    ease: 'power3.out'
                })
                .to(subtextRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    ease: 'power3.out'
                }, '-=1.2')
                .to(ctaRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    ease: 'power2.out'
                }, '-=1.1')
                .to(servicesRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out'
                }, '-=0.6');

            // Scroll-based exit animation
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.5,
                onUpdate: (self) => {
                    const progress = self.progress;

                    if (nameRef.current) {
                        gsap.to(nameRef.current, {
                            y: -progress * 120,
                            opacity: 1 - progress * 0.6,
                            duration: 0.1
                        });
                    }

                    if (subtextRef.current) {
                        gsap.to(subtextRef.current, {
                            y: -progress * 80,
                            opacity: 1 - progress * 0.8,
                            duration: 0.1
                        });
                    }

                    if (ctaRef.current) {
                        gsap.to(ctaRef.current, {
                            y: -progress * 60,
                            opacity: 1 - progress * 0.9,
                            duration: 0.1
                        });
                    }

                    if (servicesRef.current) {
                        gsap.to(servicesRef.current, {
                            y: -progress * 60,
                            opacity: 1 - progress * 0.9,
                            duration: 0.1
                        });
                    }
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen flex flex-col bg-[#0a0a0a]"
        >
            {/* Grain texture overlay */}
            <div className="grain-overlay" />

            {/* Top Navigation - matching reference exactly */}
            <nav className="relative z-20 w-full px-8 md:px-12 lg:px-16 py-6 flex items-center justify-between">
                {/* Logo/Name - left */}
                <div className="text-sm font-semibold text-[#e5e5e5] tracking-tight flex items-center gap-2">
                    <span className="text-base">✱</span>
                    <span>VARISH</span>
                </div>

                {/* Navigation Links - center */}
                <div className="hidden md:flex items-center gap-10 text-sm text-[#a3a3a3]">
                    <a href="#services" className="hover:text-[#e5e5e5] transition-colors duration-300">
                        Services
                    </a>
                    <a href="#portfolio" className="hover:text-[#e5e5e5] transition-colors duration-300">
                        Portfolio
                    </a>
                    <a href="#contact" className="hover:text-[#e5e5e5] transition-colors duration-300">
                        Contact
                    </a>
                </div>

                {/* Open to work indicator - right */}
                <div className="flex items-center gap-2 text-sm text-[#e5e5e5]">
                    <span className="w-2 h-2 bg-[#22c55e] rounded-full animate-pulse" />
                    <span className="hidden sm:inline font-medium">Open to work</span>
                </div>
            </nav>

            {/* Hero Content - centered vertically like reference */}
            <div className="relative z-10 flex-1 flex items-center justify-center w-full px-8 md:px-12 lg:px-16">
                <div className="w-full max-w-[1600px] mx-auto">
                    {/* Large Name Typography - centered horizontally like reference */}
                    <h1
                        ref={nameRef}
                        className="text-[14vw] md:text-[12vw] lg:text-[10vw] xl:text-[9.5rem] font-bold leading-[0.9] tracking-[-0.03em] text-[#a83232] mb-12 md:mb-16 text-center"
                        style={{
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                        }}
                    >
                        VARISH VALLETI
                    </h1>

                    {/* Content - centralized container with space between elements */}
                    <div className="max-w-5xl mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12">
                            {/* Left: Subtext and CTA */}
                            <div className="flex-1 max-w-md">
                                <p
                                    ref={subtextRef}
                                    className="text-base md:text-lg text-[#b4b4b4] font-normal leading-relaxed mb-8"
                                    style={{
                                        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                                    }}
                                >
                                    Hey there! I'm a Java Backend Developer building scalable systems in the global marketplace.
                                </p>

                                <a
                                    ref={ctaRef}
                                    href="#contact"
                                    className="inline-flex items-center gap-2 text-sm md:text-base text-[#e5e5e5] font-semibold hover:gap-3"
                                >
                                    // HIRE ME
                                    <span>→</span>
                                </a>
                            </div>

                            {/* Right: Services list */}
                            <div
                                ref={servicesRef}
                                className="flex flex-col gap-4 text-sm md:text-base"
                            >
                                <div className="text-[#737373] font-light">Backend Development</div>
                                <div className="text-[#e5e5e5] font-medium">System Architecture</div>
                                <div className="text-[#737373] font-light">API Design</div>
                                <div className="text-[#737373] font-light">Database Optimization</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Subtle dotted pattern background decoration - mimicking reference */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
                <div
                    className="absolute top-1/4 left-1/2 w-[600px] h-[600px] -translate-x-1/2"
                    style={{
                        backgroundImage: 'radial-gradient(circle, #e5e5e5 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                    }}
                />
            </div>
        </section>
    );
};

export default HeroSection;
