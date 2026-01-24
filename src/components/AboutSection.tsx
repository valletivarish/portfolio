import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FlowElement {
    text: string;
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
    const guidesRef = useRef<(HTMLDivElement | null)[]>([]);

    // Narrative text that tells your story
    const elements: FlowElement[] = [
        {
            text: "I transform complex business problems into scalable backend systems.",
            align: 'left',
            lane: -6,
            horizontalOffset: '8%',
            driftDirection: 1,
            driftAmount: 120
        },
        {
            text: "Designing APIs, optimizing databases, and building systems that handle real-world pressure.",
            align: 'right',
            lane: 5,
            horizontalOffset: '8%',
            driftDirection: -1,
            driftAmount: 100
        },
        {
            text: "Java. Spring Boot. Microservices. Kafka. Redis. AWS.",
            align: 'center',
            lane: -2,
            horizontalOffset: '0',
            driftDirection: 0,
            driftAmount: 15
        },
        {
            text: "I don't just write code — I architect solutions that teams can maintain and scale for years.",
            align: 'left',
            lane: 6,
            horizontalOffset: '10%',
            driftDirection: 1,
            driftAmount: 90
        },
        {
            text: "Let's build something that matters.",
            align: 'right',
            lane: -4,
            horizontalOffset: '10%',
            driftDirection: -1,
            driftAmount: 110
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
                    y: 60
                });
            });

            guidesRef.current.forEach((guide) => {
                if (!guide) return;
                gsap.set(guide, { opacity: 0, scaleX: 0 });
            });

            // Create a master timeline
            // pin: false means section scrolls naturally, animations scrub through
            const masterTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 60%', // Start when section is 60% from top (entering viewport)
                    end: 'bottom bottom',
                    scrub: 1
                }
            });

            // Calculate timing - each element gets equal time
            const segmentDuration = 1 / numElements;

            elements.forEach((config, index) => {
                const element = elementsRef.current[index];
                const guide = guidesRef.current[index];

                if (!element) return;

                const segmentStart = index * segmentDuration;

                // Enter animation
                masterTl.to(element, {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    duration: segmentDuration * 0.35,
                    ease: 'power2.out'
                }, segmentStart);

                // Guide appears briefly
                if (guide) {
                    masterTl.to(guide, {
                        opacity: 0.25,
                        scaleX: 1,
                        duration: segmentDuration * 0.12,
                        ease: 'power2.out'
                    }, segmentStart + segmentDuration * 0.32);

                    masterTl.to(guide, {
                        opacity: 0,
                        duration: segmentDuration * 0.12,
                        ease: 'power1.in'
                    }, segmentStart + segmentDuration * 0.48);
                }

                // Exit animation (not for last element)
                if (index < numElements - 1) {
                    masterTl.to(element, {
                        opacity: 0,
                        x: config.driftAmount * config.driftDirection,
                        y: -40,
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
            transform: 'translateY(-50%)',
            willChange: 'transform, opacity',
            maxWidth: config.align === 'center' ? '800px' : '600px'
        };

        if (config.align === 'left') {
            return { ...baseStyles, left: config.horizontalOffset, textAlign: 'left' };
        } else if (config.align === 'right') {
            return { ...baseStyles, right: config.horizontalOffset, textAlign: 'right' };
        } else {
            return {
                ...baseStyles,
                left: '50%',
                transform: `translate(-50%, -50%) translateY(${config.lane}vh)`,
                textAlign: 'center'
            };
        }
    };

    return (
        <section
            ref={sectionRef}
            className="relative bg-[#0a0a0a]"
            style={{ minHeight: '250vh' }}
        >
            {/* Grain */}
            <div className="grain-overlay" />

            {/* Sticky viewport */}
            <div
                ref={viewportRef}
                className="sticky top-0 h-screen flex items-center justify-center overflow-hidden"
            >
                <div className="relative w-full h-full max-w-[1400px] mx-auto px-8 md:px-16 lg:px-24">

                    {elements.map((config, index) => (
                        <div
                            key={index}
                            ref={(el) => { elementsRef.current[index] = el; }}
                            style={getElementStyles(config)}
                        >
                            <p
                                className="font-light leading-[1.2] tracking-[-0.02em]"
                                style={{
                                    fontSize: 'clamp(1.4rem, 3.2vw, 2.8rem)',
                                    color: '#e5e5e5',
                                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                    fontWeight: 300
                                }}
                            >
                                {config.text}
                            </p>

                            {/* Horizontal guide - appears briefly when text is in focus */}
                            <div
                                ref={(el) => { guidesRef.current[index] = el; }}
                                className="absolute h-px"
                                style={{
                                    bottom: '-1.25rem',
                                    left: config.align === 'right' ? 'auto' : 0,
                                    right: config.align === 'right' ? 0 : 'auto',
                                    width: config.align === 'center' ? '180px' : '120px',
                                    marginLeft: config.align === 'center' ? '-90px' : 0,
                                    background: config.align === 'center'
                                        ? 'linear-gradient(90deg, transparent, #404040 20%, #404040 80%, transparent)'
                                        : config.align === 'left'
                                            ? 'linear-gradient(90deg, #404040, transparent)'
                                            : 'linear-gradient(90deg, transparent, #404040)',
                                    transformOrigin: config.align === 'right' ? 'right' : config.align === 'center' ? 'center' : 'left'
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
