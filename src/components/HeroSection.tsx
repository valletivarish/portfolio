import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const nameRef = useRef<HTMLDivElement>(null);
    const roleRef = useRef<HTMLDivElement>(null);
    const taglineRef = useRef<HTMLParagraphElement>(null);
    const descRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const navRef = useRef<HTMLElement>(null);
    const decorRef = useRef<HTMLDivElement>(null);

    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const firstName = "VARISH";
    const lastName = "VALLETI";

    // Calculate total experience from May 2024 to current date
    const calculateExperience = (): string => {
        const startDate = new Date(2024, 4, 1); // May 2024 (months are 0-indexed)
        const currentDate = new Date();

        const totalMonths = (currentDate.getFullYear() - startDate.getFullYear()) * 12
            + (currentDate.getMonth() - startDate.getMonth());

        const years = Math.floor(totalMonths / 12);
        const months = totalMonths % 12;

        if (years >= 1) {
            return `${years}.${Math.floor(months / 1.2)}+`;
        }
        return `${months}+ months`;
    };

    const experienceValue = calculateExperience();

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            setMousePos({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useEffect(() => {
        if (!sectionRef.current || !nameRef.current) return;

        const ctx = gsap.context(() => {
            const firstNameLetters = nameRef.current!.querySelectorAll('.first-letter');
            const lastNameLetters = nameRef.current!.querySelectorAll('.last-letter');

            // Initial states
            gsap.set([navRef.current], { opacity: 0, y: -20 });
            if (firstNameLetters.length > 0) {
                gsap.set(firstNameLetters, { opacity: 0, y: 100, rotateX: -90 });
            }
            if (lastNameLetters.length > 0) {
                gsap.set(lastNameLetters, { opacity: 0, y: 100, rotateX: -90 });
            }
            gsap.set(roleRef.current, { opacity: 0, y: 30, clipPath: 'inset(0 100% 0 0)' });
            gsap.set(taglineRef.current, { opacity: 0, x: -50 });
            gsap.set(descRef.current, { opacity: 0, y: 30 });
            gsap.set(ctaRef.current, { opacity: 0, scale: 0.9 });
            gsap.set(statsRef.current, { opacity: 0, y: 40 });
            gsap.set(scrollRef.current, { opacity: 0 });
            gsap.set(decorRef.current, { opacity: 0, scale: 0.8 });

            // Master entrance timeline
            const tl = gsap.timeline({ delay: 0.2 });

            // Nav fades in
            tl.to(navRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out'
            }, 0);

            // First name letters cascade in
            if (firstNameLetters.length > 0) {
                tl.to(firstNameLetters, {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    duration: 0.8,
                    stagger: 0.05,
                    ease: 'power3.out'
                }, 0.2);
            }

            // Last name letters cascade in
            if (lastNameLetters.length > 0) {
                tl.to(lastNameLetters, {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    duration: 0.8,
                    stagger: 0.05,
                    ease: 'power3.out'
                }, 0.4);
            }

            // Role reveals
            tl.to(roleRef.current, {
                opacity: 1,
                y: 0,
                clipPath: 'inset(0 0% 0 0)',
                duration: 0.8,
                ease: 'power2.out'
            }, 0.7);

            // Tagline slides in
            tl.to(taglineRef.current, {
                opacity: 0.7,
                x: 0,
                duration: 0.6,
                ease: 'power2.out'
            }, 0.9);

            // Description fades in
            tl.to(descRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out'
            }, 1);

            // CTA appears
            tl.to(ctaRef.current, {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                ease: 'back.out(1.5)'
            }, 1.1);

            // Stats fade in
            tl.to(statsRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out'
            }, 1.2);

            // Scroll indicator
            tl.to(scrollRef.current, {
                opacity: 0.4,
                duration: 0.5,
                ease: 'power2.out'
            }, 1.4);

            // Decorative element
            tl.to(decorRef.current, {
                opacity: 0.15,
                scale: 1,
                duration: 1,
                ease: 'power2.out'
            }, 0.5);

            // Scroll exit animation
            const exitTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 1.5
                }
            });

            exitTl.to(scrollRef.current, { opacity: 0, y: -30, duration: 0.1 }, 0);
            exitTl.to(decorRef.current, { opacity: 0, scale: 1.2, duration: 0.3 }, 0);
            if (firstNameLetters.length > 0) {
                exitTl.to(firstNameLetters, {
                    opacity: 0,
                    y: -80,
                    x: (i) => -30 - i * 15,
                    stagger: 0.02,
                    duration: 0.3
                }, 0.05);
            }
            if (lastNameLetters.length > 0) {
                exitTl.to(lastNameLetters, {
                    opacity: 0,
                    y: -80,
                    x: (i) => 30 + i * 15,
                    stagger: 0.02,
                    duration: 0.3
                }, 0.05);
            }
            exitTl.to(roleRef.current, { opacity: 0, y: -50, duration: 0.25 }, 0.1);
            exitTl.to(taglineRef.current, { opacity: 0, x: -100, duration: 0.25 }, 0.15);
            exitTl.to(descRef.current, { opacity: 0, x: 80, duration: 0.25 }, 0.2);
            exitTl.to(ctaRef.current, { opacity: 0, scale: 0.8, duration: 0.2 }, 0.25);
            exitTl.to(statsRef.current, { opacity: 0, y: 50, duration: 0.25 }, 0.2);
            exitTl.to(navRef.current, { opacity: 0, y: -40, duration: 0.2 }, 0.1);

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-screen flex flex-col bg-[#0a0a0a] overflow-hidden"
        >
            {/* Decorative background element */}
            <div
                ref={decorRef}
                className="absolute pointer-events-none"
                style={{
                    top: '50%',
                    left: '50%',
                    transform: `translate(calc(-50% + ${mousePos.x}px), calc(-50% + ${mousePos.y}px))`,
                    width: '800px',
                    height: '800px',
                    background: 'radial-gradient(circle, rgba(168, 50, 50, 0.08) 0%, transparent 70%)',
                    transition: 'transform 0.3s ease-out'
                }}
            />

            {/* Navigation */}
            <nav
                ref={navRef}
                className="relative z-20 w-full px-8 md:px-12 lg:px-16 py-6 flex items-center justify-between"
            >
                <div className="flex items-center gap-3">
                    <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{
                            background: 'linear-gradient(135deg, rgba(168, 50, 50, 0.2) 0%, transparent 100%)',
                            border: '1px solid rgba(168, 50, 50, 0.3)'
                        }}
                    >
                        <span className="text-[#a83232] font-bold text-lg">V</span>
                    </div>
                    <span className="text-sm font-medium text-[#e5e5e5] tracking-wide hidden sm:inline">
                        VARISH VALLETI
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item, i) => (
                        <a
                            key={i}
                            href={`#${item.toLowerCase()}`}
                            className="text-sm text-[#606060] hover:text-[#e5e5e5] transition-colors duration-300 relative group"
                        >
                            {item}
                            <span
                                className="absolute -bottom-1 left-0 w-0 h-px bg-[#a83232] group-hover:w-full transition-all duration-300"
                            />
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <span
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{ background: '#22c55e', boxShadow: '0 0 10px rgba(34, 197, 94, 0.5)' }}
                    />
                    <span className="text-sm text-[#808080]">Available</span>
                </div>
            </nav>

            {/* Main Content */}
            <div
                ref={containerRef}
                className="relative z-10 flex-1 flex items-center justify-center w-full px-6 md:px-12 lg:px-16"
            >
                <div className="w-full max-w-[1400px] mx-auto">
                    {/* Name Section */}
                    <div ref={nameRef} className="text-center mb-8">
                        {/* First Name */}
                        <div className="overflow-hidden mb-2">
                            <div className="flex justify-center items-center gap-1 md:gap-2" style={{ perspective: '1000px' }}>
                                {firstName.split('').map((char, i) => (
                                    <span
                                        key={`first-${i}`}
                                        className="first-letter inline-block text-[15vw] md:text-[12vw] lg:text-[10vw] xl:text-[9rem] font-bold leading-none tracking-[-0.04em]"
                                        style={{
                                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                            color: '#a83232',
                                            textShadow: '0 0 80px rgba(168, 50, 50, 0.3)'
                                        }}
                                    >
                                        {char}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Last Name */}
                        <div className="overflow-hidden">
                            <div className="flex justify-center items-center gap-1 md:gap-2" style={{ perspective: '1000px' }}>
                                {lastName.split('').map((char, i) => (
                                    <span
                                        key={`last-${i}`}
                                        className="last-letter inline-block text-[15vw] md:text-[12vw] lg:text-[10vw] xl:text-[9rem] font-bold leading-none tracking-[-0.04em]"
                                        style={{
                                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                            color: 'transparent',
                                            WebkitTextStroke: '1px #a83232',
                                            textShadow: '0 0 80px rgba(168, 50, 50, 0.2)'
                                        }}
                                    >
                                        {char}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Role */}
                    <div ref={roleRef} className="text-center mb-6">
                        <div className="inline-flex items-center gap-4">
                            <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, transparent, #a83232)' }} />
                            <span
                                className="text-lg md:text-xl lg:text-2xl font-light tracking-[0.2em] uppercase"
                                style={{ color: '#e5e5e5' }}
                            >
                                Backend Developer
                            </span>
                            <div className="w-12 h-px" style={{ background: 'linear-gradient(90deg, #a83232, transparent)' }} />
                        </div>
                    </div>

                    {/* Tagline */}
                    <p
                        ref={taglineRef}
                        className="text-center text-base md:text-lg mb-12"
                        style={{
                            color: '#606060',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            fontWeight: 300
                        }}
                    >
                        Building systems that scale. Architecting solutions that last.
                    </p>

                    {/* Content Grid */}
                    <div className="grid md:grid-cols-2 gap-12 md:gap-16 max-w-4xl mx-auto">
                        {/* Left - Description */}
                        <div>
                            <p
                                ref={descRef}
                                className="text-base md:text-lg leading-relaxed mb-8"
                                style={{
                                    color: '#909090',
                                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                    fontWeight: 300
                                }}
                            >
                                Software Engineer with {experienceValue} years of experience in backend and full-stack development.
                                Skilled in Java, Spring Boot, SQL, NoSQL, Kafka, React, and AWS.
                            </p>

                            {/* CTA */}
                            <div ref={ctaRef} className="flex items-center gap-6">
                                <a
                                    href="#contact"
                                    className="group inline-flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(168, 50, 50, 0.2) 0%, rgba(168, 50, 50, 0.1) 100%)',
                                        border: '1px solid rgba(168, 50, 50, 0.4)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(168, 50, 50, 0.3) 0%, rgba(168, 50, 50, 0.15) 100%)';
                                        e.currentTarget.style.boxShadow = '0 0 30px rgba(168, 50, 50, 0.2)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(168, 50, 50, 0.2) 0%, rgba(168, 50, 50, 0.1) 100%)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    <span className="text-sm font-medium text-[#e5e5e5]">Let's Connect</span>
                                    <span className="text-[#a83232] group-hover:translate-x-1 transition-transform duration-300">→</span>
                                </a>

                                <a
                                    href="#projects"
                                    className="text-sm text-[#606060] hover:text-[#e5e5e5] transition-colors duration-300"
                                >
                                    View Work
                                </a>
                            </div>
                        </div>

                        {/* Right - Stats */}
                        <div ref={statsRef} className="grid grid-cols-2 gap-6">
                            {[
                                { value: experienceValue, label: 'Years Experience' },
                                { value: '10+', label: 'AWS Services Used' },
                                { value: '5+', label: 'Projects Built' },
                                { value: '60%', label: 'Code Quality Improved' }
                            ].map((stat, i) => (
                                <div
                                    key={i}
                                    className="p-4 rounded-sm transition-all duration-300"
                                    style={{
                                        background: 'rgba(20, 20, 20, 0.5)',
                                        border: '1px solid rgba(40, 40, 40, 0.5)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = 'rgba(168, 50, 50, 0.3)';
                                        e.currentTarget.style.background = 'rgba(168, 50, 50, 0.05)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = 'rgba(40, 40, 40, 0.5)';
                                        e.currentTarget.style.background = 'rgba(20, 20, 20, 0.5)';
                                    }}
                                >
                                    <div
                                        className="text-2xl md:text-3xl font-light mb-1"
                                        style={{ color: '#a83232' }}
                                    >
                                        {stat.value}
                                    </div>
                                    <div
                                        className="text-[10px] uppercase tracking-wider"
                                        style={{ color: '#505050' }}
                                    >
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div
                ref={scrollRef}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
            >
                <div
                    className="w-6 h-10 rounded-full flex justify-center pt-2"
                    style={{ border: '1px solid #404040' }}
                >
                    <div
                        className="w-1 h-2 rounded-full"
                        style={{
                            background: '#a83232',
                            animation: 'scrollDot 1.5s ease-in-out infinite'
                        }}
                    />
                </div>
                <span
                    className="text-[10px] uppercase tracking-[0.3em]"
                    style={{ color: '#404040' }}
                >
                    Scroll
                </span>
            </div>
        </section>
    );
};

export default HeroSection;
