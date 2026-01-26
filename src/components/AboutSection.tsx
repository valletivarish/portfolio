import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FlowElement {
    type: 'statement' | 'tech' | 'highlight' | 'cta';
    text: string;
    subtext?: string;
    align: 'left' | 'right' | 'center';
    lane: number;
    horizontalOffset: string;
    driftDirection: number;
    driftAmount: number;
}

const AboutSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const elementsRef = useRef<(HTMLDivElement | null)[]>([]);
    const decorRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const progressFillRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLDivElement>(null);

    const [activeIndex, setActiveIndex] = useState(0);

    // Calculate total experience from May 2024 to current date
    const calculateExperience = (): string => {
        const startDate = new Date(2024, 4, 1); // May 2024 (months are 0-indexed)
        const currentDate = new Date();

        const totalMonths = (currentDate.getFullYear() - startDate.getFullYear()) * 12
            + (currentDate.getMonth() - startDate.getMonth());

        const years = Math.floor(totalMonths / 12);
        const months = totalMonths % 12;

        if (years >= 1) {
            return `${years}.${Math.floor(months / 1.2)}+ years`;
        }
        return `${months}+ months`;
    };

    const elements: FlowElement[] = [
        {
            type: 'statement',
            text: `${calculateExperience()} of experience`,
            subtext: "in backend and full-stack development",
            align: 'left',
            lane: -4,
            horizontalOffset: '8%',
            driftDirection: 1,
            driftAmount: 120
        },
        {
            type: 'highlight',
            text: "Building scalable applications",
            subtext: "Strong problem-solving skills with Agile team experience and a proven ability to adapt quickly to new technologies.",
            align: 'right',
            lane: 3,
            horizontalOffset: '8%',
            driftDirection: -1,
            driftAmount: 100
        },
        {
            type: 'tech',
            text: "Java • Spring Boot • SQL • NoSQL • Kafka • React • AWS",
            align: 'center',
            lane: 0,
            horizontalOffset: '0',
            driftDirection: 0,
            driftAmount: 15
        },
        {
            type: 'statement',
            text: "Skilled in building and deploying",
            subtext: "scalable applications with expertise in backend systems",
            align: 'left',
            lane: 4,
            horizontalOffset: '10%',
            driftDirection: 1,
            driftAmount: 90
        },
        {
            type: 'cta',
            text: "Let's build something",
            subtext: "scalable together",
            align: 'center',
            lane: 0,
            horizontalOffset: '0',
            driftDirection: 0,
            driftAmount: 30
        }
    ];

    useEffect(() => {
        if (!sectionRef.current || !viewportRef.current) return;

        const ctx = gsap.context(() => {
            const numElements = elements.length;

            // Set ALL elements to hidden initially
            elementsRef.current.forEach((element, index) => {
                if (!element) return;
                const config = elements[index];
                gsap.set(element, {
                    opacity: 0,
                    x: config.driftDirection * -80,
                    y: 60,
                    scale: 0.95
                });
            });

            // Decorative orb
            if (decorRef.current) {
                gsap.set(decorRef.current, { opacity: 0, scale: 0.5 });
            }

            // Progress bar
            if (progressFillRef.current) {
                gsap.set(progressFillRef.current, { scaleX: 0 });
            }

            // Create a master timeline
            const masterTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 50%',
                    end: 'bottom bottom',
                    scrub: 2,
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const newIndex = Math.min(
                            Math.floor(progress * numElements),
                            numElements - 1
                        );
                        setActiveIndex(newIndex);

                        // Update progress bar
                        if (progressFillRef.current) {
                            gsap.to(progressFillRef.current, {
                                scaleX: progress,
                                duration: 0.1,
                                ease: 'none'
                            });
                        }
                    }
                }
            });

            // Decorative orb animation throughout
            if (decorRef.current) {
                masterTl.to(decorRef.current, {
                    opacity: 0.6,
                    scale: 1,
                    duration: 0.2,
                    ease: 'power2.out'
                }, 0);

                masterTl.to(decorRef.current, {
                    x: 200,
                    y: -100,
                    duration: 0.5,
                    ease: 'none'
                }, 0);

                masterTl.to(decorRef.current, {
                    x: -150,
                    y: 150,
                    duration: 0.5,
                    ease: 'none'
                }, 0.5);
            }

            // Calculate timing - each element gets equal time
            const segmentDuration = 1 / numElements;

            elements.forEach((config, index) => {
                const element = elementsRef.current[index];

                if (!element) return;

                const segmentStart = index * segmentDuration;

                // Enter animation
                masterTl.to(element, {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    duration: segmentDuration * 0.35,
                    ease: 'power2.out'
                }, segmentStart);

                // Exit animation (not for last element)
                if (index < numElements - 1) {
                    masterTl.to(element, {
                        opacity: 0,
                        x: config.driftAmount * config.driftDirection,
                        y: -40,
                        scale: 0.98,
                        duration: segmentDuration * 0.35,
                        ease: 'power1.in'
                    }, segmentStart + segmentDuration * 0.65);
                } else {
                    // Last element drifts slightly but stays
                    masterTl.to(element, {
                        x: config.driftAmount * config.driftDirection * 0.25,
                        duration: segmentDuration * 0.3,
                        ease: 'power1.out'
                    }, segmentStart + segmentDuration * 0.7);
                }
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const getElementStyles = (config: FlowElement): React.CSSProperties => {
        const baseStyles: React.CSSProperties = {
            position: 'absolute',
            top: `calc(50% + ${config.lane}vh)`,
            transform: 'translateY(-50%) translateZ(0)',
            backfaceVisibility: 'hidden',
            maxWidth: config.align === 'center' ? '900px' : '700px'
        };

        if (config.align === 'left') {
            return { ...baseStyles, left: config.horizontalOffset, textAlign: 'left' };
        } else if (config.align === 'right') {
            return { ...baseStyles, right: config.horizontalOffset, textAlign: 'right' };
        } else {
            return {
                ...baseStyles,
                left: '50%',
                transform: `translate(-50%, -50%) translateY(${config.lane}vh) translateZ(0)`,
                textAlign: 'center'
            };
        }
    };

    const renderElement = (config: FlowElement, _index: number) => {
        switch (config.type) {
            case 'tech':
                return (
                    <div className="space-y-4">
                        <p
                            className="text-[10px] uppercase tracking-[0.3em] mb-6"
                            style={{ color: '#a83232' }}
                        >
                            Core Technologies
                        </p>
                        <p
                            className="font-light leading-[1.4] tracking-[0.1em]"
                            style={{
                                fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)',
                                color: '#808080',
                                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                                fontWeight: 300
                            }}
                        >
                            {config.text}
                        </p>
                        <div className="flex justify-center gap-3 mt-6">
                            {['Backend', 'Cloud', 'Data'].map((tag, i) => (
                                <span
                                    key={i}
                                    className="px-3 py-1 text-[9px] uppercase tracking-wider rounded-full"
                                    style={{
                                        background: 'rgba(168, 50, 50, 0.1)',
                                        border: '1px solid rgba(168, 50, 50, 0.3)',
                                        color: '#a83232'
                                    }}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                );

            case 'highlight':
                return (
                    <div>
                        <p
                            className="font-light leading-[1.1] tracking-[-0.02em] mb-3"
                            style={{
                                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                                color: '#a83232',
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                fontWeight: 200
                            }}
                        >
                            {config.text}
                        </p>
                        {config.subtext && (
                            <p
                                className="font-light leading-[1.4]"
                                style={{
                                    fontSize: 'clamp(1rem, 2vw, 1.4rem)',
                                    color: '#606060',
                                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                    fontWeight: 300
                                }}
                            >
                                {config.subtext}
                            </p>
                        )}
                    </div>
                );

            case 'cta':
                return (
                    <div className="space-y-2">
                        <p
                            className="font-light leading-[1.1] tracking-[-0.03em]"
                            style={{
                                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                                color: '#e5e5e5',
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                fontWeight: 200
                            }}
                        >
                            {config.text}
                        </p>
                        {config.subtext && (
                            <p
                                className="font-light leading-[1.1] tracking-[-0.03em]"
                                style={{
                                    fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                                    color: '#a83232',
                                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                    fontWeight: 200,
                                    textShadow: '0 0 60px rgba(168, 50, 50, 0.4)'
                                }}
                            >
                                {config.subtext}
                            </p>
                        )}
                        <div className="pt-8 flex justify-center">
                            <a
                                href="#experience"
                                className="group flex items-center gap-3 text-sm transition-colors duration-300"
                                style={{ color: '#505050' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = '#a83232'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#505050'}
                            >
                                <span className="uppercase tracking-[0.2em]">Continue</span>
                                <span className="group-hover:translate-y-1 transition-transform duration-300">↓</span>
                            </a>
                        </div>
                    </div>
                );

            case 'statement':
            default:
                return (
                    <div>
                        <p
                            className="font-light leading-[1.15] tracking-[-0.02em]"
                            style={{
                                fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                                color: '#e5e5e5',
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                fontWeight: 300
                            }}
                        >
                            {config.text}
                        </p>
                        {config.subtext && (
                            <p
                                className="font-light leading-[1.15] tracking-[-0.02em] mt-2"
                                style={{
                                    fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                                    color: '#606060',
                                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                    fontWeight: 300
                                }}
                            >
                                {config.subtext}
                            </p>
                        )}
                        {/* Accent line */}
                        <div
                            className="mt-6 h-px"
                            style={{
                                width: '60px',
                                background: config.align === 'right'
                                    ? 'linear-gradient(90deg, transparent, #a83232)'
                                    : 'linear-gradient(90deg, #a83232, transparent)',
                                marginLeft: config.align === 'right' ? 'auto' : 0
                            }}
                        />
                    </div>
                );
        }
    };

    return (
        <section
            ref={sectionRef}
            id="about"
            className="relative bg-[#0a0a0a]"
            style={{ minHeight: '400vh' }}
        >
            {/* Fixed progress indicator */}
            <div
                ref={progressRef}
                className="fixed top-1/2 left-8 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-4"
                style={{ opacity: 0.6 }}
            >
                {/* Progress dots */}
                <div className="flex flex-col gap-3">
                    {elements.map((_, i) => (
                        <div
                            key={i}
                            className="w-2 h-2 rounded-full transition-all duration-300"
                            style={{
                                background: i === activeIndex ? '#a83232' : '#252525',
                                transform: i === activeIndex ? 'scale(1.3)' : 'scale(1)',
                                boxShadow: i === activeIndex ? '0 0 10px rgba(168, 50, 50, 0.5)' : 'none'
                            }}
                        />
                    ))}
                </div>

                {/* Progress line */}
                <div
                    className="w-px h-20 relative overflow-hidden"
                    style={{ background: '#1a1a1a' }}
                >
                    <div
                        ref={progressFillRef}
                        className="absolute top-0 left-0 w-full h-full origin-top"
                        style={{ background: '#a83232' }}
                    />
                </div>

                {/* Counter */}
                <div
                    ref={counterRef}
                    className="text-[10px] tracking-wider"
                    style={{ color: '#404040' }}
                >
                    <span style={{ color: '#a83232' }}>{String(activeIndex + 1).padStart(2, '0')}</span>
                    <span className="mx-1">/</span>
                    <span>{String(elements.length).padStart(2, '0')}</span>
                </div>
            </div>

            {/* Section label - top right */}
            <div
                className="fixed top-8 right-8 z-20 hidden md:flex items-center gap-4"
                style={{ opacity: 0.4 }}
            >
                <div className="h-px w-8" style={{ background: '#a83232' }} />
                <span
                    className="text-[10px] uppercase tracking-[0.3em]"
                    style={{ color: '#a83232' }}
                >
                    About
                </span>
            </div>

            {/* Sticky viewport */}
            <div
                ref={viewportRef}
                className="sticky top-0 h-screen flex items-center justify-center overflow-hidden"
                style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
            >
                {/* Decorative floating orb */}
                <div
                    ref={decorRef}
                    className="absolute pointer-events-none"
                    style={{
                        width: '500px',
                        height: '500px',
                        background: 'radial-gradient(circle, rgba(168, 50, 50, 0.06) 0%, transparent 70%)',
                        filter: 'blur(40px)'
                    }}
                />

                {/* Corner decorations */}
                <div
                    className="absolute top-16 left-16 w-24 h-24 pointer-events-none hidden lg:block"
                    style={{
                        borderLeft: '1px solid rgba(168, 50, 50, 0.2)',
                        borderTop: '1px solid rgba(168, 50, 50, 0.2)'
                    }}
                />
                <div
                    className="absolute bottom-16 right-16 w-24 h-24 pointer-events-none hidden lg:block"
                    style={{
                        borderRight: '1px solid rgba(168, 50, 50, 0.2)',
                        borderBottom: '1px solid rgba(168, 50, 50, 0.2)'
                    }}
                />

                {/* Main content area */}
                <div className="relative w-full h-full max-w-[1400px] mx-auto px-8 md:px-16 lg:px-24">
                    {elements.map((config, index) => (
                        <div
                            key={index}
                            ref={(el) => { elementsRef.current[index] = el; }}
                            style={getElementStyles(config)}
                        >
                            {renderElement(config, index)}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
