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
            tech: ["Java", "React", "Spring Security", "PostgreSQL"],
            side: 'left'
        }
    ];

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Header fade in animation
            gsap.set(headerRef.current, { opacity: 0, y: 40 });

            gsap.to(headerRef.current, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: 'top 85%',
                    end: 'top 60%',
                    scrub: 1
                }
            });

            // Progress line animation
            gsap.set(progressLineRef.current, { scaleY: 0, transformOrigin: 'top' });

            gsap.to(progressLineRef.current, {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 60%',
                    end: 'bottom 80%',
                    scrub: 1
                }
            });

            // Animate each node
            experiences.forEach((exp, index) => {
                const node = nodesRef.current[index];
                const dot = dotsRef.current[index];
                const connector = connectorsRef.current[index];

                if (!node || !dot) return;

                const isLeft = exp.side === 'left';

                // Initial states
                gsap.set(node, { opacity: 0, x: isLeft ? -60 : 60 });
                gsap.set(dot, { scale: 0, opacity: 0 });
                gsap.set(connector, { scaleX: 0, opacity: 0 });

                // Create timeline for this node
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: node,
                        start: 'top 75%',
                        end: 'top 50%',
                        scrub: 1
                    }
                });

                tl.to(dot, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.3,
                    ease: 'back.out(2)'
                }, 0);

                tl.to(connector, {
                    scaleX: 1,
                    opacity: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                }, 0.1);

                tl.to(node, {
                    opacity: 1,
                    x: 0,
                    duration: 0.4,
                    ease: 'power3.out'
                }, 0.15);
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
                <div ref={headerRef} className="mb-20 md:mb-32">
                    <p
                        className="text-[10px] uppercase tracking-[0.3em] mb-4"
                        style={{ color: '#3a3a3a' }}
                    >
                        Journey
                    </p>
                    <h2
                        className="text-3xl md:text-4xl font-light tracking-[-0.02em]"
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
                        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
                        style={{ background: '#1a1a1a' }}
                    />

                    {/* Animated progress line */}
                    <div
                        ref={progressLineRef}
                        className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
                        style={{ background: '#a83232' }}
                    />

                    {/* Experience nodes */}
                    <div className="relative flex flex-col gap-24 md:gap-32">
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
                                    {/* Timeline dot */}
                                    <div
                                        ref={(el) => { dotsRef.current[index] = el; }}
                                        className="absolute left-1/2 -translate-x-1/2 z-10"
                                        style={{
                                            width: '14px',
                                            height: '14px',
                                            borderRadius: '50%',
                                            background: '#0a0a0a',
                                            border: '2px solid #a83232'
                                        }}
                                    >
                                        <div
                                            className="absolute inset-1 rounded-full"
                                            style={{ background: '#a83232' }}
                                        />
                                    </div>

                                    {/* Connector line with arrow */}
                                    <div
                                        ref={(el) => { connectorsRef.current[index] = el; }}
                                        className="absolute left-1/2 flex items-center z-5"
                                        style={{
                                            transform: isLeft ? 'translateX(-100%)' : 'translateX(7px)',
                                            flexDirection: isLeft ? 'row-reverse' : 'row',
                                            transformOrigin: isLeft ? 'right center' : 'left center'
                                        }}
                                    >
                                        {/* Line */}
                                        <div
                                            style={{
                                                width: '60px',
                                                height: '1px',
                                                background: '#a83232'
                                            }}
                                        />
                                        {/* Arrow */}
                                        <div
                                            style={{
                                                width: 0,
                                                height: 0,
                                                borderTop: '4px solid transparent',
                                                borderBottom: '4px solid transparent',
                                                ...(isLeft
                                                    ? { borderRight: '6px solid #a83232' }
                                                    : { borderLeft: '6px solid #a83232' })
                                            }}
                                        />
                                    </div>

                                    {/* Content card */}
                                    <div
                                        ref={(el) => { nodesRef.current[index] = el; }}
                                        className="relative"
                                        style={{
                                            width: 'calc(50% - 100px)',
                                            textAlign: isLeft ? 'right' : 'left',
                                            marginLeft: isLeft ? '0' : 'auto',
                                            marginRight: isLeft ? 'auto' : '0'
                                        }}
                                    >
                                        {/* Period */}
                                        <p
                                            className="text-[10px] uppercase tracking-[0.25em] mb-3"
                                            style={{ color: '#505050' }}
                                        >
                                            {exp.period}
                                        </p>

                                        {/* Role */}
                                        <h3
                                            className="text-xl md:text-2xl lg:text-3xl font-light tracking-[-0.02em] mb-2"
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
                                            className="text-sm mb-4"
                                            style={{ color: '#a83232' }}
                                        >
                                            @ {exp.company}
                                        </p>

                                        {/* Description */}
                                        <p
                                            className="text-sm md:text-base leading-relaxed mb-5"
                                            style={{
                                                color: '#707070',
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
                                                    className="text-[10px] uppercase tracking-wider px-3 py-1.5"
                                                    style={{
                                                        color: '#606060',
                                                        border: '1px solid #202020',
                                                        background: '#0c0c0c'
                                                    }}
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperienceSection;
