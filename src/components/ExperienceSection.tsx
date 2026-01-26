import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Experience {
    role: string;
    company: string;
    period: string;
    duration: string;
    description: string;
    highlights: string[];
    tech: string[];
}

const ExperienceSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const progressRef = useRef<HTMLDivElement>(null);
    const progressFillRef = useRef<HTMLDivElement>(null);
    const [activeCard, setActiveCard] = useState<number>(0);
    const [hoveredTech, setHoveredTech] = useState<string | null>(null);

    const experiences: Experience[] = [
        {
            role: "Software Engineer",
            company: "Monocept",
            period: "Nov 2024 — Present",
            duration: "Current",
            description: "Building insurance platforms with dynamic product configurations, rule-driven systems, and microservices architecture.",
            highlights: [
                "Built dynamic product configuration system using Coherent Spark, configuring 13 insurance products with rule-driven approach",
                "Integrated secure OTP-based customer verification using Redis with resend-limit logic and expiry validation",
                "Resolved 600+ SonarQube issues, reducing microservice issues by 60-70%",
                "Leveraged AWS S3 for centralized JSON storage and CloudFront for secure delivery"
            ],
            tech: ["Spring Boot", "AWS S3", "Redis", "MongoDB", "CloudFront", "Kafka"]
        },
        {
            role: "Software Intern",
            company: "Monocept",
            period: "May 2024 — Nov 2024",
            duration: "6 months",
            description: "Developed and deployed full-stack web applications integrating React and Spring Boot.",
            highlights: [
                "Implemented JWT-based authentication and role-based access control with Spring Security",
                "Designed RESTful APIs for banking and insurance modules, optimized for low latency",
                "Deployed apps using Vercel and Railway, following Agile methodology and SOLID principles"
            ],
            tech: ["Java", "React", "Spring Security", "MySQL"]
        }
    ];

    useEffect(() => {
        if (!sectionRef.current || !containerRef.current) return;

        const ctx = gsap.context(() => {
            // Set initial states
            gsap.set(headerRef.current, { opacity: 0, y: 40 });

            cardsRef.current.forEach((card) => {
                if (card) {
                    gsap.set(card, { opacity: 0, x: 100, scale: 0.95 });
                }
            });

            if (progressFillRef.current) {
                gsap.set(progressFillRef.current, { scaleY: 0 });
            }

            // Header animation on enter
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: 'top 80%',
                onEnter: () => {
                    gsap.to(headerRef.current, {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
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

            // Create scrub-based timeline for cards
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 30%',
                    end: 'bottom 70%',
                    scrub: 1.5,
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const numCards = experiences.length;
                        const newIndex = Math.min(
                            Math.floor(progress * numCards),
                            numCards - 1
                        );
                        setActiveCard(newIndex);

                        // Update progress bar
                        if (progressFillRef.current) {
                            gsap.to(progressFillRef.current, {
                                scaleY: progress,
                                duration: 0.1,
                                ease: 'none'
                            });
                        }
                    }
                }
            });

            const segmentDuration = 1 / experiences.length;

            experiences.forEach((_, index) => {
                const card = cardsRef.current[index];
                if (!card) return;

                const segmentStart = index * segmentDuration;

                // Enter animation
                tl.to(card, {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: segmentDuration * 0.4,
                    ease: 'power2.out'
                }, segmentStart);

                // Exit animation (except last)
                if (index < experiences.length - 1) {
                    tl.to(card, {
                        opacity: 0.3,
                        x: -50,
                        scale: 0.98,
                        duration: segmentDuration * 0.3,
                        ease: 'power1.in'
                    }, segmentStart + segmentDuration * 0.7);
                }
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="experience"
            className="relative bg-[#0a0a0a] py-24 md:py-32"
            style={{ minHeight: '150vh' }}
        >
            <div ref={containerRef} className="relative w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">

                {/* Section Header */}
                <div ref={headerRef} className="mb-16 md:mb-20">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-px w-8" style={{ background: '#a83232' }} />
                        <p className="text-[10px] uppercase tracking-[0.3em]" style={{ color: '#a83232' }}>
                            Journey
                        </p>
                    </div>
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[-0.03em] mb-4"
                        style={{
                            color: '#e5e5e5',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                        }}
                    >
                        Experience
                    </h2>
                    <p
                        className="text-base md:text-lg max-w-xl"
                        style={{
                            color: '#505050',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            fontWeight: 300
                        }}
                    >
                        Building scalable systems and growing as an engineer.
                    </p>
                </div>

                {/* Progress indicator */}
                <div
                    ref={progressRef}
                    className="fixed top-1/2 right-8 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-4"
                    style={{ opacity: 0.6 }}
                >
                    {/* Progress dots */}
                    <div className="flex flex-col gap-3">
                        {experiences.map((_, i) => (
                            <div
                                key={i}
                                className="w-2 h-2 rounded-full transition-all duration-300"
                                style={{
                                    background: i === activeCard ? '#a83232' : '#252525',
                                    transform: i === activeCard ? 'scale(1.3)' : 'scale(1)',
                                    boxShadow: i === activeCard ? '0 0 10px rgba(168, 50, 50, 0.5)' : 'none'
                                }}
                            />
                        ))}
                    </div>

                    {/* Progress line */}
                    <div
                        className="w-px h-16 relative overflow-hidden"
                        style={{ background: '#1a1a1a' }}
                    >
                        <div
                            ref={progressFillRef}
                            className="absolute top-0 left-0 w-full h-full origin-top"
                            style={{ background: '#a83232' }}
                        />
                    </div>

                    {/* Counter */}
                    <div className="text-[10px] tracking-wider" style={{ color: '#404040' }}>
                        <span style={{ color: '#a83232' }}>{String(activeCard + 1).padStart(2, '0')}</span>
                        <span className="mx-1">/</span>
                        <span>{String(experiences.length).padStart(2, '0')}</span>
                    </div>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical timeline line */}
                    <div
                        className="absolute left-0 md:left-8 top-0 bottom-0 w-px"
                        style={{
                            background: 'linear-gradient(180deg, #a83232 0%, #a8323220 50%, transparent 100%)'
                        }}
                    />

                    {/* Experience Cards */}
                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <div
                                key={index}
                                ref={(el) => { cardsRef.current[index] = el; }}
                                className="relative pl-8 md:pl-20"
                            >
                                {/* Timeline node */}
                                <div
                                    className="absolute left-0 md:left-8 top-8 -translate-x-1/2 z-10 transition-all duration-500"
                                    style={{
                                        width: activeCard === index ? '16px' : '12px',
                                        height: activeCard === index ? '16px' : '12px',
                                        borderRadius: '50%',
                                        background: activeCard === index ? '#a83232' : '#0a0a0a',
                                        border: `2px solid ${activeCard === index ? '#a83232' : '#303030'}`,
                                        boxShadow: activeCard === index ? '0 0 20px rgba(168, 50, 50, 0.5)' : 'none'
                                    }}
                                />

                                {/* Card */}
                                <div
                                    className="relative overflow-hidden rounded-sm transition-all duration-500"
                                    style={{
                                        background: activeCard === index
                                            ? 'linear-gradient(135deg, rgba(168, 50, 50, 0.08) 0%, rgba(15, 15, 15, 0.95) 40%)'
                                            : 'linear-gradient(135deg, rgba(20, 20, 20, 0.6) 0%, rgba(12, 12, 12, 0.95) 100%)',
                                        border: `1px solid ${activeCard === index ? 'rgba(168, 50, 50, 0.3)' : 'rgba(35, 35, 35, 0.5)'}`,
                                        transform: activeCard === index ? 'scale(1)' : 'scale(0.98)'
                                    }}
                                >
                                    {/* Status badge */}
                                    <div
                                        className="absolute top-6 right-6 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider transition-all duration-300"
                                        style={{
                                            background: index === 0 ? 'rgba(168, 50, 50, 0.15)' : 'rgba(40, 40, 40, 0.5)',
                                            border: `1px solid ${index === 0 ? 'rgba(168, 50, 50, 0.4)' : 'rgba(50, 50, 50, 0.5)'}`,
                                            color: index === 0 ? '#a83232' : '#505050'
                                        }}
                                    >
                                        {exp.duration}
                                    </div>

                                    <div className="p-8 md:p-10">
                                        {/* Period */}
                                        <p
                                            className="text-[11px] uppercase tracking-[0.2em] mb-4"
                                            style={{ color: '#505050' }}
                                        >
                                            {exp.period}
                                        </p>

                                        {/* Role & Company */}
                                        <h3
                                            className="text-2xl md:text-3xl lg:text-4xl font-light tracking-[-0.02em] mb-2 transition-colors duration-300"
                                            style={{
                                                color: activeCard === index ? '#ffffff' : '#e5e5e5',
                                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                fontWeight: 200
                                            }}
                                        >
                                            {exp.role}
                                        </h3>
                                        <p
                                            className="text-lg mb-6 transition-colors duration-300"
                                            style={{ color: activeCard === index ? '#a83232' : '#606060' }}
                                        >
                                            @ {exp.company}
                                        </p>

                                        {/* Description */}
                                        <p
                                            className="text-sm md:text-base leading-relaxed mb-8 max-w-2xl"
                                            style={{
                                                color: '#707070',
                                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                fontWeight: 300
                                            }}
                                        >
                                            {exp.description}
                                        </p>

                                        {/* Highlights */}
                                        <div className="mb-8">
                                            <p
                                                className="text-[10px] uppercase tracking-[0.2em] mb-4 flex items-center gap-2"
                                                style={{ color: '#404040' }}
                                            >
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                                                    style={{ background: activeCard === index ? '#a83232' : '#303030' }}
                                                />
                                                Key Contributions
                                            </p>
                                            <ul className="space-y-3">
                                                {exp.highlights.map((highlight, i) => (
                                                    <li
                                                        key={i}
                                                        className="text-sm flex items-start gap-3"
                                                        style={{
                                                            color: '#606060',
                                                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                            fontWeight: 300
                                                        }}
                                                    >
                                                        <span
                                                            className="mt-2 w-1 h-1 rounded-full flex-shrink-0 transition-colors duration-300"
                                                            style={{ background: activeCard === index ? '#a83232' : '#404040' }}
                                                        />
                                                        {highlight}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Tech Stack */}
                                        <div>
                                            <p
                                                className="text-[10px] uppercase tracking-[0.2em] mb-4 flex items-center gap-2"
                                                style={{ color: '#404040' }}
                                            >
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                                                    style={{ background: activeCard === index ? '#a83232' : '#303030' }}
                                                />
                                                Tech Stack
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {exp.tech.map((tech, i) => (
                                                    <span
                                                        key={i}
                                                        className="px-3 py-1.5 text-[11px] uppercase tracking-wider rounded-full cursor-default transition-all duration-300"
                                                        style={{
                                                            background: hoveredTech === tech
                                                                ? 'rgba(168, 50, 50, 0.15)'
                                                                : activeCard === index
                                                                    ? 'rgba(168, 50, 50, 0.08)'
                                                                    : 'rgba(25, 25, 25, 0.8)',
                                                            border: `1px solid ${hoveredTech === tech
                                                                ? 'rgba(168, 50, 50, 0.5)'
                                                                : activeCard === index
                                                                    ? 'rgba(168, 50, 50, 0.2)'
                                                                    : 'rgba(40, 40, 40, 0.5)'}`,
                                                            color: hoveredTech === tech
                                                                ? '#a83232'
                                                                : activeCard === index
                                                                    ? '#808080'
                                                                    : '#505050'
                                                        }}
                                                        onMouseEnter={() => setHoveredTech(tech)}
                                                        onMouseLeave={() => setHoveredTech(null)}
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Section end marker */}
                <div className="flex justify-center mt-16 md:mt-24">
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

export default ExperienceSection;
