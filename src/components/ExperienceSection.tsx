import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TimelineNode {
    role: string;
    company: string;
    period: string;
    description: string;
    tech: string[];
    side: 'left' | 'right';
}

const ExperienceSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const timelineTrackRef = useRef<HTMLDivElement>(null);
    const progressLineRef = useRef<HTMLDivElement>(null);
    const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
    const dotsRef = useRef<(HTMLDivElement | null)[]>([]);
    const connectorsRef = useRef<(HTMLDivElement | null)[]>([]);
    const cardBgRef = useRef<(HTMLDivElement | null)[]>([]);

    const experiences: TimelineNode[] = [
        {
            role: "Software Engineer",
            company: "Monocept",
            period: "Nov 2024 — Present",
            description: "Architecting insurance platforms with dynamic product configurations, rule engines, and microservices at scale.",
            tech: ["Spring Boot", "AWS", "Redis", "MongoDB", "Kafka"],
            side: 'right'
        },
        {
            role: "Software Intern",
            company: "Monocept",
            period: "May 2024 — Nov 2024",
            description: "Built full-stack applications with secure authentication flows and high-performance REST APIs.",
            tech: ["Java", "React", "Spring Security", "MySQL"],
            side: 'left'
        }
    ];

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Header fade in animation - hard/instant
            gsap.set(headerRef.current, { opacity: 0, y: 50 });

            ScrollTrigger.create({
                trigger: headerRef.current,
                start: 'top 80%',
                onEnter: () => {
                    gsap.to(headerRef.current, {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        ease: 'power2.out'
                    });
                },
                onLeaveBack: () => {
                    gsap.to(headerRef.current, {
                        opacity: 0,
                        y: 60,
                        duration: 0.3,
                        ease: 'power2.in'
                    });
                }
            });

            // Progress line animation
            gsap.set(progressLineRef.current, { scaleY: 0, transformOrigin: 'top' });

            gsap.to(progressLineRef.current, {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 40%',
                    end: 'bottom 80%',
                    scrub: 1
                }
            });

            // Animate each node with staggered elements
            experiences.forEach((exp, index) => {
                const node = nodesRef.current[index];
                const dot = dotsRef.current[index];
                const connector = connectorsRef.current[index];
                const cardBg = cardBgRef.current[index];

                if (!node || !dot) return;

                const isLeft = exp.side === 'left';

                // Initial states
                gsap.set(node, { opacity: 0, x: isLeft ? -80 : 80, y: 30 });
                gsap.set(dot, { scale: 0, opacity: 0 });
                gsap.set(connector, { scaleX: 0, opacity: 0 });
                if (cardBg) gsap.set(cardBg, { scaleX: 0, transformOrigin: isLeft ? 'right' : 'left' });

                // Create timeline for this node
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: node,
                        start: 'top 80%',
                        end: 'top 45%',
                        scrub: 1.5
                    }
                });

                // Dot pulses in
                tl.to(dot, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.2,
                    ease: 'back.out(3)'
                }, 0);

                // Connector draws out
                tl.to(connector, {
                    scaleX: 1,
                    opacity: 1,
                    duration: 0.25,
                    ease: 'power2.out'
                }, 0.1);

                // Card background reveals
                if (cardBg) {
                    tl.to(cardBg, {
                        scaleX: 1,
                        duration: 0.3,
                        ease: 'power2.out'
                    }, 0.15);
                }

                // Content slides in
                tl.to(node, {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    duration: 0.4,
                    ease: 'power3.out'
                }, 0.2);
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative bg-[#0a0a0a] py-16 md:py-24"
        >
            {/* Grain */}
            <div className="grain-overlay" />

            <div className="relative w-full max-w-[1200px] mx-auto px-6 md:px-12">

                {/* Section label */}
                <div ref={headerRef} className="mb-16 md:mb-24">
                    <div className="flex items-center gap-4 mb-4">
                        <div
                            className="h-px w-8"
                            style={{ background: '#a83232' }}
                        />
                        <p
                            className="text-[10px] uppercase tracking-[0.3em]"
                            style={{ color: '#a83232' }}
                        >
                            Journey
                        </p>
                    </div>
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[-0.03em]"
                        style={{
                            color: '#e5e5e5',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                        }}
                    >
                        Experience
                    </h2>
                </div>

                {/* Timeline container */}
                <div className="relative">
                    {/* Center timeline track */}
                    <div
                        ref={timelineTrackRef}
                        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0"
                        style={{ width: '2px', background: '#151515' }}
                    />

                    {/* Animated progress line */}
                    <div
                        ref={progressLineRef}
                        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0"
                        style={{
                            width: '2px',
                            background: 'linear-gradient(180deg, #a83232 0%, #5a1a1a 100%)'
                        }}
                    />

                    {/* Experience nodes */}
                    <div className="relative flex flex-col gap-20 md:gap-28">
                        {experiences.map((exp, index) => {
                            const isLeft = exp.side === 'left';

                            return (
                                <div
                                    key={index}
                                    className="relative flex items-center"
                                    style={{
                                        justifyContent: isLeft ? 'flex-start' : 'flex-end'
                                    }}
                                >
                                    {/* Timeline dot with glow */}
                                    <div
                                        ref={(el) => { dotsRef.current[index] = el; }}
                                        className="absolute left-1/2 -translate-x-1/2 z-10"
                                        style={{
                                            width: '18px',
                                            height: '18px',
                                            borderRadius: '50%',
                                            background: '#0a0a0a',
                                            border: '2px solid #a83232',
                                            boxShadow: '0 0 20px rgba(168, 50, 50, 0.3)'
                                        }}
                                    >
                                        <div
                                            className="absolute inset-[3px] rounded-full"
                                            style={{ background: '#a83232' }}
                                        />
                                    </div>

                                    {/* Connector line */}
                                    <div
                                        ref={(el) => { connectorsRef.current[index] = el; }}
                                        className="absolute left-1/2 flex items-center"
                                        style={{
                                            transform: isLeft ? 'translateX(-100%)' : 'translateX(9px)',
                                            transformOrigin: isLeft ? 'right center' : 'left center'
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: '50px',
                                                height: '2px',
                                                background: 'linear-gradient(90deg, transparent 0%, #a83232 100%)',
                                                transform: isLeft ? 'scaleX(-1)' : 'none'
                                            }}
                                        />
                                    </div>

                                    {/* Content card */}
                                    <div
                                        ref={(el) => { nodesRef.current[index] = el; }}
                                        className="relative group"
                                        style={{
                                            width: 'calc(50% - 80px)',
                                            marginLeft: isLeft ? '0' : 'auto',
                                            marginRight: isLeft ? 'auto' : '0'
                                        }}
                                    >
                                        {/* Card background */}
                                        <div
                                            ref={(el) => { cardBgRef.current[index] = el; }}
                                            className="absolute inset-0 -m-6 rounded-lg"
                                            style={{
                                                background: 'linear-gradient(135deg, rgba(168, 50, 50, 0.03) 0%, transparent 50%)',
                                                border: '1px solid rgba(168, 50, 50, 0.08)'
                                            }}
                                        />

                                        <div
                                            className="relative p-1"
                                            style={{ textAlign: isLeft ? 'right' : 'left' }}
                                        >
                                            {/* Period with icon */}
                                            <div
                                                className="flex items-center gap-2 mb-4"
                                                style={{ justifyContent: isLeft ? 'flex-end' : 'flex-start' }}
                                            >
                                                <span
                                                    className="text-[10px] uppercase tracking-[0.25em]"
                                                    style={{ color: '#505050' }}
                                                >
                                                    {exp.period}
                                                </span>
                                            </div>

                                            {/* Role */}
                                            <h3
                                                className="text-2xl md:text-3xl lg:text-4xl font-light tracking-[-0.02em] mb-2"
                                                style={{
                                                    color: '#e5e5e5',
                                                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                    fontWeight: 300
                                                }}
                                            >
                                                {exp.role}
                                            </h3>

                                            {/* Company */}
                                            <p
                                                className="text-base mb-5"
                                                style={{ color: '#a83232' }}
                                            >
                                                @ {exp.company}
                                            </p>

                                            {/* Description */}
                                            <p
                                                className="text-sm md:text-base leading-[1.8] mb-6"
                                                style={{
                                                    color: '#606060',
                                                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                    fontWeight: 300
                                                }}
                                            >
                                                {exp.description}
                                            </p>

                                            {/* Tech tags */}
                                            <div
                                                className="flex flex-wrap gap-2"
                                                style={{ justifyContent: isLeft ? 'flex-end' : 'flex-start' }}
                                            >
                                                {exp.tech.map((tech, i) => (
                                                    <span
                                                        key={i}
                                                        className="text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-sm transition-all duration-300"
                                                        style={{
                                                            color: '#555',
                                                            border: '1px solid #1a1a1a',
                                                            background: 'rgba(168, 50, 50, 0.02)'
                                                        }}
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Timeline end marker */}
                    <div
                        className="absolute left-1/2 -translate-x-1/2 -bottom-4"
                        style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: '#1a1a1a',
                            border: '2px solid #252525'
                        }}
                    />
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;
