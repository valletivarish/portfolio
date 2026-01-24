import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const nameContainerRef = useRef<HTMLDivElement>(null);
    const roleRef = useRef<HTMLParagraphElement>(null);
    const taglineRef = useRef<HTMLParagraphElement>(null);
    const subtextRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLAnchorElement>(null);
    const servicesRef = useRef<HTMLDivElement>(null);
    const scrollHintRef = useRef<HTMLDivElement>(null);
    const gridOverlayRef = useRef<HTMLDivElement>(null);
    const baselineRef = useRef<HTMLDivElement>(null);

    // Construction state tracked for potential future use

    // Name split into characters for construction effect
    const firstName = "VARISH";
    const lastName = "VALLETI";

    useEffect(() => {
        if (!sectionRef.current || !nameContainerRef.current) return;

        const ctx = gsap.context(() => {
            const letterEls = nameContainerRef.current?.querySelectorAll('.letter');
            const firstNameLetters = nameContainerRef.current?.querySelectorAll('.first-name .letter');
            const lastNameLetters = nameContainerRef.current?.querySelectorAll('.last-name .letter');

            // Initial state - structure forming
            if (letterEls) {
                gsap.set(letterEls, {
                    opacity: 0,
                    y: 8,
                    x: () => (Math.random() - 0.5) * 4, // Micro imperfection
                    rotateZ: () => (Math.random() - 0.5) * 1.5,
                });
            }

            gsap.set([roleRef.current, taglineRef.current, subtextRef.current, servicesRef.current, scrollHintRef.current], {
                opacity: 0,
                y: 20
            });
            gsap.set(ctaRef.current, {
                opacity: 0,
                y: 12
            });

            // Grid overlay - appears then fades (invisible structure cue)
            gsap.set(gridOverlayRef.current, { opacity: 0 });
            gsap.set(baselineRef.current, { opacity: 0, scaleX: 0 });

            // === CONSTRUCTION SEQUENCE ===
            const masterTimeline = gsap.timeline({
                delay: 0.3
            });

            // Phase 1: Grid briefly appears (structure revealing)
            masterTimeline
                .to(gridOverlayRef.current, {
                    opacity: 0.08,
                    duration: 0.8,
                    ease: 'power2.out'
                })
                .to(baselineRef.current, {
                    opacity: 0.15,
                    scaleX: 1,
                    duration: 0.6,
                    ease: 'power2.out'
                }, '-=0.5');

            // Phase 2: Letters construct - first name
            masterTimeline.add(() => {
                if (firstNameLetters) {
                    gsap.to(firstNameLetters, {
                        opacity: 1,
                        y: 0,
                        x: 0,
                        rotateZ: 0,
                        duration: 0.6,
                        ease: 'power3.out',
                        stagger: {
                            each: 0.04,
                            from: 'start'
                        }
                    });
                }
            }, '-=0.2');

            // Phase 3: Letters construct - last name (slight delay for hierarchy)
            masterTimeline.add(() => {
                if (lastNameLetters) {
                    gsap.to(lastNameLetters, {
                        opacity: 1,
                        y: 0,
                        x: 0,
                        rotateZ: 0,
                        duration: 0.6,
                        ease: 'power3.out',
                        stagger: {
                            each: 0.035, // Slightly different timing (controlled imperfection)
                            from: 'start'
                        }
                    });
                }
            }, '-=0.3');

            // Phase 4: Grid fades as structure stabilizes
            masterTimeline
                .to(gridOverlayRef.current, {
                    opacity: 0,
                    duration: 1.2,
                    ease: 'power2.inOut'
                }, '+=0.4')
                .to(baselineRef.current, {
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power2.inOut'
                }, '-=1');

            // Phase 5: Role and tagline settle in sequentially
            masterTimeline
                .to(roleRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: 'power3.out'
                }, '-=0.8')
                .to(taglineRef.current, {
                    opacity: 0.65, // Slight opacity difference (controlled imperfection)
                    y: 0,
                    duration: 0.7,
                    ease: 'power3.out'
                }, '-=0.5');

            // Phase 6: Secondary content
            masterTimeline
                .to(subtextRef.current, {
                    opacity: 0.9, // Micro opacity variation
                    y: 0,
                    duration: 0.6,
                    ease: 'power3.out'
                }, '-=0.4')
                .to(ctaRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.45,
                    ease: 'power2.out'
                }, '-=0.35')
                .to(servicesRef.current, {
                    opacity: 0.95, // Micro variation
                    y: 0,
                    duration: 0.55,
                    ease: 'power3.out'
                }, '-=0.3');

            // Phase 7: Scroll hint last
            masterTimeline.to(scrollHintRef.current, {
                opacity: 0.35,
                y: 0,
                duration: 0.5,
                ease: 'power2.out'
            }, '-=0.2');

            // === SCROLL INTERACTION - Revealing Logic ===
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 2.5, // Slower, more deliberate
                onUpdate: (self) => {
                    const progress = self.progress;

                    // Name: Letters exit with purpose, sequential feeling
                    if (letterEls) {
                        letterEls.forEach((letter, i) => {
                            const offset = i * 0.008; // Staggered exit
                            const letterProgress = Math.max(0, Math.min(1, (progress - offset) / (0.7 - offset)));

                            gsap.to(letter, {
                                y: -letterProgress * 80,
                                opacity: 1 - letterProgress * 0.85,
                                letterSpacing: `${-letterProgress * 0.02}em`,
                                duration: 0.1
                            });
                        });
                    }

                    // Role: exits with deliberate delay
                    if (roleRef.current) {
                        const roleProgress = Math.max(0, (progress - 0.08) / 0.72);
                        gsap.to(roleRef.current, {
                            y: -roleProgress * 55,
                            opacity: 1 - roleProgress * 0.92,
                            duration: 0.12
                        });
                    }

                    // Tagline: exits with more delay (hierarchy)
                    if (taglineRef.current) {
                        const taglineProgress = Math.max(0, (progress - 0.12) / 0.68);
                        gsap.to(taglineRef.current, {
                            y: -taglineProgress * 45,
                            opacity: 0.65 - taglineProgress * 0.65,
                            duration: 0.12
                        });
                    }

                    // Subtext
                    if (subtextRef.current) {
                        const subProgress = Math.max(0, (progress - 0.15) / 0.65);
                        gsap.to(subtextRef.current, {
                            y: -subProgress * 50,
                            opacity: 0.9 - subProgress * 0.9,
                            duration: 0.12
                        });
                    }

                    // CTA
                    if (ctaRef.current) {
                        const ctaProgress = Math.max(0, (progress - 0.18) / 0.62);
                        gsap.to(ctaRef.current, {
                            y: -ctaProgress * 40,
                            opacity: 1 - ctaProgress,
                            duration: 0.1
                        });
                    }

                    // Services
                    if (servicesRef.current) {
                        const servProgress = Math.max(0, (progress - 0.16) / 0.64);
                        gsap.to(servicesRef.current, {
                            y: -servProgress * 45,
                            opacity: 0.95 - servProgress * 0.95,
                            duration: 0.12
                        });
                    }

                    // Scroll hint - fades first
                    if (scrollHintRef.current) {
                        gsap.to(scrollHintRef.current, {
                            opacity: Math.max(0, 0.35 - progress * 1.5),
                            duration: 0.08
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
            className="relative min-h-screen flex flex-col bg-[#0a0a0a] overflow-hidden"
        >
            {/* Grain texture overlay */}
            <div className="grain-overlay" />

            {/* Invisible Structure Cue - Grid that appears briefly */}
            <div
                ref={gridOverlayRef}
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, #505050 1px, transparent 1px),
                        linear-gradient(to bottom, #505050 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px',
                    maskImage: 'radial-gradient(ellipse 70% 50% at 50% 45%, black, transparent)'
                }}
            />

            {/* Baseline guide - appears during construction */}
            <div
                ref={baselineRef}
                className="absolute left-[10%] right-[10%] top-[42%] h-px bg-[#404040] pointer-events-none origin-left"
            />

            {/* Vertical rhythm lines - subtle, always present */}
            <div className="absolute left-[8%] md:left-[6%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#252525] to-transparent opacity-30 pointer-events-none" />
            <div className="absolute right-[8%] md:right-[6%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#252525] to-transparent opacity-30 pointer-events-none" />

            {/* Top Navigation */}
            <nav className="relative z-20 w-full px-8 md:px-12 lg:px-16 py-6 flex items-center justify-between">
                <div className="text-sm font-semibold text-[#e5e5e5] tracking-tight flex items-center gap-2">
                    <span className="text-lg text-[#a83232]">✱</span>
                    <span>VARISH</span>
                </div>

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

                <div className="flex items-center gap-2 text-sm text-[#e5e5e5]">
                    <span className="w-2 h-2 bg-[#22c55e] rounded-full animate-pulse" />
                    <span className="hidden sm:inline font-medium">Open to work</span>
                </div>
            </nav>

            {/* Hero Content */}
            <div className="relative z-10 flex-1 flex items-center justify-center w-full px-8 md:px-12 lg:px-16">
                <div className="w-full max-w-[1600px] mx-auto">
                    {/* Name Block - System Constructing */}
                    <div className="text-center mb-14 md:mb-18">
                        {/* Main Name - Letters construct individually */}
                        <div
                            ref={nameContainerRef}
                            className="mb-5 md:mb-7"
                        >
                            <div className="first-name inline-block">
                                {firstName.split('').map((char, i) => (
                                    <span
                                        key={`first-${i}`}
                                        className="letter inline-block text-[13vw] md:text-[11vw] lg:text-[9vw] xl:text-[8.5rem] font-bold leading-[0.95] tracking-[-0.03em] text-[#a83232]"
                                        style={{
                                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                        }}
                                    >
                                        {char}
                                    </span>
                                ))}
                            </div>
                            <span className="inline-block w-[3vw] md:w-[2.5vw] lg:w-[2vw]" /> {/* Space */}
                            <div className="last-name inline-block">
                                {lastName.split('').map((char, i) => (
                                    <span
                                        key={`last-${i}`}
                                        className="letter inline-block text-[13vw] md:text-[11vw] lg:text-[9vw] xl:text-[8.5rem] font-bold leading-[0.95] tracking-[-0.03em] text-[#a83232]"
                                        style={{
                                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                        }}
                                    >
                                        {char}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Role */}
                        <p
                            ref={roleRef}
                            className="text-xl md:text-2xl lg:text-3xl font-medium text-[#e5e5e5] tracking-wide mb-3"
                            style={{
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            }}
                        >
                            Backend Developer
                        </p>

                        {/* Tagline */}
                        <p
                            ref={taglineRef}
                            className="text-base md:text-lg text-[#a3a3a3] font-light tracking-wide"
                            style={{
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            }}
                        >
                            Where logic meets elegance.
                        </p>
                    </div>

                    {/* Content */}
                    <div className="max-w-5xl mx-auto">
                        <div className="flex flex-col md:flex-row justify-between items-start gap-10 md:gap-16">
                            <div className="flex-1 max-w-md">
                                <p
                                    ref={subtextRef}
                                    className="text-base md:text-lg text-[#b4b4b4] font-normal leading-relaxed mb-8"
                                    style={{
                                        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                                    }}
                                >
                                    Hey there! I'm a Java Backend Developer who loves turning complex problems
                                    into elegant solutions. Currently building systems that scale globally.
                                </p>

                                <a
                                    ref={ctaRef}
                                    href="#contact"
                                    className="inline-flex items-center gap-2 text-sm md:text-base text-[#e5e5e5] font-semibold hover:gap-3 transition-[gap] duration-300"
                                >
                                    // HIRE ME
                                    <span>→</span>
                                </a>
                            </div>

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

            {/* Scroll Indicator - Highly Visible */}
            <div
                ref={scrollHintRef}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4"
            >
                {/* Mouse icon */}
                <div className="relative w-6 h-10 rounded-full border-2 border-[#e5e5e5] flex justify-center">
                    {/* Animated scroll dot */}
                    <div
                        className="w-1 h-2 bg-[#e5e5e5] rounded-full mt-2"
                        style={{
                            animation: 'scrollDot 1.5s ease-in-out infinite'
                        }}
                    />
                </div>

                {/* Text label */}
                <p className="text-sm text-[#e5e5e5] font-light tracking-[0.25em] uppercase">
                    Scroll
                </p>
            </div>
        </section>
    );
};

export default HeroSection;
