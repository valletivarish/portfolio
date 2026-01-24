
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const nameContainerRef = useRef<HTMLDivElement>(null);
    const roleContainerRef = useRef<HTMLDivElement>(null);
    const taglineRef = useRef<HTMLParagraphElement>(null);
    const subtextRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLAnchorElement>(null);
    const servicesRef = useRef<HTMLDivElement>(null);
    const scrollHintRef = useRef<HTMLDivElement>(null);
    const navRef = useRef<HTMLElement>(null);

    const firstName = "VARISH";
    const lastName = "VALLETI";
    const roleText = "Backend Developer";

    useEffect(() => {
        if (!sectionRef.current || !nameContainerRef.current) return;

        const ctx = gsap.context(() => {
            const letterEls = nameContainerRef.current?.querySelectorAll('.letter');
            const roleLetters = roleContainerRef.current?.querySelectorAll('.role-letter');

            // Initial state - hidden
            if (letterEls) {
                gsap.set(letterEls, {
                    opacity: 0,
                    y: 8,
                    x: () => (Math.random() - 0.5) * 4,
                    rotateZ: () => (Math.random() - 0.5) * 1.5,
                });
            }

            gsap.set([taglineRef.current, subtextRef.current, servicesRef.current, scrollHintRef.current], {
                opacity: 0,
                y: 20
            });
            gsap.set(ctaRef.current, {
                opacity: 0,
                y: 12
            });

            // ===== ENTRANCE ANIMATION =====
            const masterTimeline = gsap.timeline({ delay: 0.3 });

            masterTimeline.add(() => {
                if (letterEls) {
                    letterEls.forEach((letter, i) => {
                        const randomDelay = Math.random() * 0.15;
                        const randomDuration = 0.5 + Math.random() * 0.25;
                        const randomY = 5 + Math.random() * 10;

                        gsap.fromTo(letter,
                            {
                                opacity: 0,
                                y: randomY,
                                x: (Math.random() - 0.5) * 6,
                                rotateZ: (Math.random() - 0.5) * 3,
                                scale: 0.95 + Math.random() * 0.1
                            },
                            {
                                opacity: 1,
                                y: 0,
                                x: 0,
                                rotateZ: 0,
                                scale: 1,
                                duration: randomDuration,
                                delay: i * 0.025 + randomDelay,
                                ease: 'power3.out'
                            }
                        );
                    });
                }
            }, '+=0.1');

            masterTimeline.add(() => {
                if (roleLetters) {
                    roleLetters.forEach((letter, i) => {
                        const randomDelay = Math.random() * 0.1;
                        const randomDuration = 0.4 + Math.random() * 0.2;

                        gsap.fromTo(letter,
                            {
                                opacity: 0,
                                y: 5 + Math.random() * 8,
                                x: (Math.random() - 0.5) * 4,
                                rotateZ: (Math.random() - 0.5) * 2
                            },
                            {
                                opacity: 1,
                                y: 0,
                                x: 0,
                                rotateZ: 0,
                                duration: randomDuration,
                                delay: i * 0.02 + randomDelay,
                                ease: 'power3.out'
                            }
                        );
                    });
                }
            }, '-=0.3');

            masterTimeline
                .to(taglineRef.current, { opacity: 0.65, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
                .to(subtextRef.current, { opacity: 0.9, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
                .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '-=0.35')
                .to(servicesRef.current, { opacity: 0.95, y: 0, duration: 0.55, ease: 'power3.out' }, '-=0.3')
                .to(scrollHintRef.current, { opacity: 0.35, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.2');

            // ===== SCROLL EXIT ANIMATION =====
            const exitTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 2 // Higher value = more drag/smoothing
                }
            });

            // Scroll hint fades first
            exitTl.to(scrollHintRef.current, {
                opacity: 0,
                y: -20,
                duration: 0.1
            }, 0);

            // Name letters scatter and fade
            if (letterEls) {
                exitTl.to(letterEls, {
                    opacity: 0,
                    y: -60,
                    x: (i) => (i < 6 ? -50 - i * 10 : 50 + (i - 6) * 10), // First name left, last name right
                    stagger: 0.01,
                    duration: 0.4
                }, 0.05);
            }

            // Role letters fade up
            if (roleLetters) {
                exitTl.to(roleLetters, {
                    opacity: 0,
                    y: -40,
                    stagger: 0.005,
                    duration: 0.3
                }, 0.15);
            }

            // Tagline drifts left
            exitTl.to(taglineRef.current, {
                opacity: 0,
                x: -80,
                duration: 0.3
            }, 0.2);

            // Nav fades
            exitTl.to(navRef.current, {
                opacity: 0,
                y: -30,
                duration: 0.25
            }, 0.1);

            // Subtext drifts right
            exitTl.to(subtextRef.current, {
                opacity: 0,
                x: 100,
                duration: 0.35
            }, 0.25);

            // CTA fades
            exitTl.to(ctaRef.current, {
                opacity: 0,
                x: 60,
                duration: 0.25
            }, 0.3);

            // Services drift left
            exitTl.to(servicesRef.current, {
                opacity: 0,
                x: -80,
                duration: 0.3
            }, 0.35);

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

            {/* Top Navigation */}
            <nav
                ref={navRef}
                className="relative z-20 w-full px-8 md:px-12 lg:px-16 py-6 flex items-center justify-between"
            >
                <div className="text-sm font-semibold text-[#e5e5e5] tracking-tight flex items-center gap-2">
                    <img src="/logo.svg" alt="Logo" className="w-6 h-6 object-contain" />
                    <span>VARISH</span>
                </div>

                <div className="hidden md:flex items-center gap-10 text-sm text-[#a3a3a3]">
                    <a href="#about" className="hover:text-[#e5e5e5] transition-colors duration-300">
                        About
                    </a>
                    <a href="#projects" className="hover:text-[#e5e5e5] transition-colors duration-300">
                        Projects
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
                    {/* Name Block */}
                    <div className="text-center mb-14 md:mb-18">
                        <div ref={nameContainerRef} className="mb-5 md:mb-7">
                            <div className="first-name inline-block">
                                {firstName.split('').map((char, i) => (
                                    <span
                                        key={`first-${i}`}
                                        className="letter inline-block text-[13vw] md:text-[11vw] lg:text-[9vw] xl:text-[8.5rem] font-bold leading-[0.95] tracking-[-0.03em] text-[#a83232]"
                                        style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
                                    >
                                        {char}
                                    </span>
                                ))}
                            </div>
                            <span className="inline-block w-[3vw] md:w-[2.5vw] lg:w-[2vw]" />
                            <div className="last-name inline-block">
                                {lastName.split('').map((char, i) => (
                                    <span
                                        key={`last-${i}`}
                                        className="letter inline-block text-[13vw] md:text-[11vw] lg:text-[9vw] xl:text-[8.5rem] font-bold leading-[0.95] tracking-[-0.03em] text-[#a83232]"
                                        style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
                                    >
                                        {char}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div ref={roleContainerRef} className="mb-3">
                            {roleText.split('').map((char, i) => (
                                <span
                                    key={`role-${i}`}
                                    className="role-letter inline-block text-xl md:text-2xl lg:text-3xl font-medium text-[#e5e5e5] tracking-wide"
                                    style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
                                >
                                    {char === ' ' ? '\u00A0' : char}
                                </span>
                            ))}
                        </div>

                        <p
                            ref={taglineRef}
                            className="text-base md:text-lg text-[#a3a3a3] font-light tracking-wide"
                            style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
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
                                    style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}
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

            {/* Scroll Indicator */}
            <div
                ref={scrollHintRef}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4"
            >
                <div className="relative w-6 h-10 rounded-full border-2 border-[#e5e5e5] flex justify-center">
                    <div
                        className="w-1 h-2 bg-[#e5e5e5] rounded-full mt-2"
                        style={{ animation: 'scrollDot 1.5s ease-in-out infinite' }}
                    />
                </div>
                <p className="text-sm text-[#e5e5e5] font-light tracking-[0.25em] uppercase">
                    Scroll
                </p>
            </div>
        </section>
    );
};

export default HeroSection;
