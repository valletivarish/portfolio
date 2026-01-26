import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SkillModule {
    category: string;
    skills: string[];
    position: 'left' | 'right' | 'center';
}

const SkillsSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const modulesRef = useRef<(HTMLDivElement | null)[]>([]);
    const connectorsRef = useRef<(HTMLDivElement | null)[]>([]);

    const skillModules: SkillModule[] = [
        {
            category: "Core Backend Systems",
            skills: ["Java", "Spring Boot", "Spring Security", "REST APIs", "GraphQL"],
            position: 'left'
        },
        {
            category: "Data & Persistence",
            skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Hibernate"],
            position: 'right'
        },
        {
            category: "Event-Driven Architecture",
            skills: ["Apache Kafka", "RabbitMQ", "Event Sourcing", "CQRS"],
            position: 'left'
        },
        {
            category: "Infrastructure & DevOps",
            skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Git"],
            position: 'right'
        }
    ];

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Header animation
            gsap.set(headerRef.current, { opacity: 0, y: 40 });

            ScrollTrigger.create({
                trigger: headerRef.current,
                start: 'top 85%',
                onEnter: () => {
                    gsap.to(headerRef.current, {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: 'power2.out'
                    });
                },
                onLeaveBack: () => {
                    gsap.to(headerRef.current, {
                        opacity: 0,
                        y: 40,
                        duration: 0.3,
                        ease: 'power2.in'
                    });
                }
            });

            // Module animations
            skillModules.forEach((module, index) => {
                const moduleEl = modulesRef.current[index];
                const connector = connectorsRef.current[index];

                if (!moduleEl) return;

                const isLeft = module.position === 'left';

                // Initial states
                gsap.set(moduleEl, {
                    opacity: 0,
                    x: isLeft ? -60 : 60,
                    y: 20
                });

                if (connector) {
                    gsap.set(connector, {
                        opacity: 0,
                        scaleX: 0,
                        transformOrigin: isLeft ? 'left' : 'right'
                    });
                }

                // Trigger-based animation
                ScrollTrigger.create({
                    trigger: moduleEl,
                    start: 'top 80%',
                    onEnter: () => {
                        const tl = gsap.timeline();

                        tl.to(moduleEl, {
                            opacity: 1,
                            x: 0,
                            y: 0,
                            duration: 0.5,
                            ease: 'power2.out'
                        }, 0);

                        // Connector appears briefly
                        if (connector && index < skillModules.length - 1) {
                            tl.to(connector, {
                                opacity: 0.3,
                                scaleX: 1,
                                duration: 0.4,
                                ease: 'power2.out'
                            }, 0.2);

                            tl.to(connector, {
                                opacity: 0,
                                duration: 0.6,
                                ease: 'power1.in'
                            }, 0.8);
                        }
                    },
                    onLeaveBack: () => {
                        gsap.to(moduleEl, {
                            opacity: 0,
                            x: isLeft ? -60 : 60,
                            y: 20,
                            duration: 0.3,
                            ease: 'power2.in'
                        });
                    }
                });
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="skills"
            className="relative bg-[#0a0a0a] py-24 md:py-32"
        >
            {/* Grain */}
            <div className="grain-overlay" />

            <div className="relative w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">

                {/* Section Header */}
                <div ref={headerRef} className="mb-20 md:mb-28">
                    <div className="flex items-center gap-4 mb-4">
                        <div
                            className="h-px w-8"
                            style={{ background: '#a83232' }}
                        />
                        <p
                            className="text-[10px] uppercase tracking-[0.3em]"
                            style={{ color: '#a83232' }}
                        >
                            System Components
                        </p>
                    </div>
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[-0.03em]"
                        style={{
                            color: '#e5e5e5',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                        }}
                    >
                        Skills
                    </h2>
                </div>

                {/* Skill Modules */}
                <div className="relative space-y-16 md:space-y-24">
                    {skillModules.map((module, index) => {
                        const isLeft = module.position === 'left';

                        return (
                            <div key={index} className="relative">
                                {/* Module Block */}
                                <div
                                    ref={(el) => { modulesRef.current[index] = el; }}
                                    className="relative"
                                    style={{
                                        maxWidth: '500px',
                                        marginLeft: isLeft ? 0 : 'auto',
                                        marginRight: isLeft ? 'auto' : 0
                                    }}
                                >
                                    {/* Module background */}
                                    <div
                                        className="absolute inset-0 -m-6 rounded-sm"
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(168, 50, 50, 0.02) 0%, transparent 60%)',
                                            border: '1px solid rgba(168, 50, 50, 0.06)'
                                        }}
                                    />

                                    <div className="relative p-2">
                                        {/* Category Title */}
                                        <h3
                                            className="text-xl md:text-2xl lg:text-3xl font-light tracking-[-0.02em] mb-6"
                                            style={{
                                                color: '#e5e5e5',
                                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                fontWeight: 300,
                                                textAlign: isLeft ? 'left' : 'right'
                                            }}
                                        >
                                            {module.category}
                                        </h3>

                                        {/* Skill Labels */}
                                        <div
                                            className="flex flex-wrap gap-x-6 gap-y-3"
                                            style={{
                                                justifyContent: isLeft ? 'flex-start' : 'flex-end'
                                            }}
                                        >
                                            {module.skills.map((skill, i) => (
                                                <span
                                                    key={i}
                                                    className="text-sm md:text-base"
                                                    style={{
                                                        color: i === 0 ? '#808080' : '#505050',
                                                        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                        fontWeight: 300
                                                    }}
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Connector Line to next module */}
                                {index < skillModules.length - 1 && (
                                    <div
                                        ref={(el) => { connectorsRef.current[index] = el; }}
                                        className="absolute w-px"
                                        style={{
                                            height: '60px',
                                            left: isLeft ? '20%' : 'auto',
                                            right: isLeft ? 'auto' : '20%',
                                            bottom: '-40px',
                                            background: 'linear-gradient(180deg, #a8323220 0%, transparent 100%)'
                                        }}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Section end marker */}
                <div className="flex justify-center mt-20 md:mt-28">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-px" style={{ background: '#1a1a1a' }} />
                        <div
                            className="w-2 h-2 rounded-full"
                            style={{ background: '#1a1a1a', border: '1px solid #252525' }}
                        />
                        <div className="w-12 h-px" style={{ background: '#1a1a1a' }} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SkillsSection;
