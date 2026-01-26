import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Project {
    title: string;
    period: string;
    description: string;
    highlights: string[];
    index: string;
    techStack: string[];
    links?: { github?: string; demo?: string };
}

const ProjectsSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const projectsRef = useRef<(HTMLDivElement | null)[]>([]);
    const progressRef = useRef<HTMLDivElement>(null);
    const progressFillRef = useRef<HTMLDivElement>(null);
    const [activeProject, setActiveProject] = useState<number>(0);

    const projects: Project[] = [
        {
            title: "Buyzaar",
            period: "May 2025 — Present",
            description: "A modular e-commerce platform designed with microservices architecture, focused on scalability, performance, and secure payments.",
            highlights: [
                "Developing a production-grade e-commerce platform using Spring Boot, Microservices, MySQL, and MongoDB",
                "Architecting independent services (User, Product, Order, Cart, Payment) ensuring modularity and service isolation",
                "Optimizing performance by caching frequently accessed data using Redis",
                "Integrating Apache Kafka for asynchronous communication between services"
            ],
            index: "01",
            techStack: ["Spring Boot", "Microservices", "MySQL", "MongoDB", "Redis", "Kafka", "AWS LocalStack"]
        },
        {
            title: "Guardian Life Assurance",
            period: "Aug 2024 — Sep 2024",
            description: "A complete insurance management system that automates policies, claims, and payments while offering role-based access and real-time analytics.",
            highlights: [
                "Built a full insurance management system using Spring Boot, React, MySQL, and Redis",
                "Implemented role-based access control for Admins, Employees, Customers, and Agents",
                "Automated workflows for claims, commissions, and policy handling to reduce manual intervention",
                "Developed analytics dashboards to monitor financial and operational metrics"
            ],
            index: "02",
            techStack: ["Spring Boot", "React", "MySQL", "Redis", "Spring Security", "JWT"],
            links: {
                github: "https://github.com/valletivarish",
                demo: "#"
            }
        }
    ];

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Set initial states
            gsap.set(headerRef.current, { opacity: 0, y: 40 });

            projectsRef.current.forEach((project) => {
                if (project) {
                    gsap.set(project, { opacity: 0, y: 80, scale: 0.95 });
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

            // Create scrub-based timeline for projects
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 30%',
                    end: 'bottom 70%',
                    scrub: 1.5,
                    onUpdate: (self) => {
                        const progress = self.progress;
                        const numProjects = projects.length;
                        const newIndex = Math.min(
                            Math.floor(progress * numProjects),
                            numProjects - 1
                        );
                        setActiveProject(newIndex);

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

            const segmentDuration = 1 / projects.length;

            projects.forEach((_, index) => {
                const project = projectsRef.current[index];
                if (!project) return;

                const segmentStart = index * segmentDuration;

                // Enter animation
                tl.to(project, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: segmentDuration * 0.4,
                    ease: 'power2.out'
                }, segmentStart);

                // Exit animation (except last)
                if (index < projects.length - 1) {
                    tl.to(project, {
                        opacity: 0.3,
                        y: -40,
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
            id="projects"
            className="relative bg-[#0a0a0a] py-24 md:py-32"
            style={{ minHeight: '150vh' }}
        >
            <div className="relative w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">

                {/* Section Header */}
                <div ref={headerRef} className="mb-16 md:mb-24">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-px w-8" style={{ background: '#a83232' }} />
                        <p className="text-[10px] uppercase tracking-[0.3em]" style={{ color: '#a83232' }}>
                            Case Studies
                        </p>
                    </div>
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[-0.03em] mb-4"
                        style={{
                            color: '#e5e5e5',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                        }}
                    >
                        Projects
                    </h2>
                    <p
                        className="text-base md:text-lg max-w-xl"
                        style={{
                            color: '#505050',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            fontWeight: 300
                        }}
                    >
                        Real-world applications built with scalability and performance in mind.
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
                        {projects.map((_, i) => (
                            <div
                                key={i}
                                className="w-2 h-2 rounded-full transition-all duration-300"
                                style={{
                                    background: i === activeProject ? '#a83232' : '#252525',
                                    transform: i === activeProject ? 'scale(1.3)' : 'scale(1)',
                                    boxShadow: i === activeProject ? '0 0 10px rgba(168, 50, 50, 0.5)' : 'none'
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
                        <span style={{ color: '#a83232' }}>{String(activeProject + 1).padStart(2, '0')}</span>
                        <span className="mx-1">/</span>
                        <span>{String(projects.length).padStart(2, '0')}</span>
                    </div>
                </div>

                {/* Projects */}
                <div className="space-y-12">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            ref={(el) => { projectsRef.current[index] = el; }}
                            className="relative"
                        >
                            {/* Project Card */}
                            <div
                                className="relative overflow-hidden rounded-sm transition-all duration-500"
                                style={{
                                    background: activeProject === index
                                        ? 'linear-gradient(135deg, rgba(168, 50, 50, 0.08) 0%, rgba(10, 10, 10, 0.95) 50%)'
                                        : 'linear-gradient(135deg, rgba(20, 20, 20, 0.6) 0%, rgba(10, 10, 10, 0.95) 100%)',
                                    border: `1px solid ${activeProject === index ? 'rgba(168, 50, 50, 0.3)' : 'rgba(40, 40, 40, 0.5)'}`,
                                    transform: activeProject === index ? 'scale(1)' : 'scale(0.98)'
                                }}
                            >
                                {/* Index Badge */}
                                <div
                                    className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300"
                                    style={{
                                        background: activeProject === index ? 'rgba(168, 50, 50, 0.15)' : 'rgba(30, 30, 30, 0.8)',
                                        border: `1px solid ${activeProject === index ? 'rgba(168, 50, 50, 0.4)' : 'rgba(50, 50, 50, 0.5)'}`
                                    }}
                                >
                                    <span
                                        className="text-xs font-mono tracking-wider"
                                        style={{ color: activeProject === index ? '#a83232' : '#505050' }}
                                    >
                                        {project.index}
                                    </span>
                                </div>

                                <div className="p-8 md:p-10">
                                    {/* Period */}
                                    <p
                                        className="text-[11px] uppercase tracking-[0.2em] mb-4"
                                        style={{ color: '#505050' }}
                                    >
                                        {project.period}
                                    </p>

                                    {/* Title */}
                                    <h3
                                        className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[-0.02em] mb-4 transition-colors duration-300"
                                        style={{
                                            color: activeProject === index ? '#ffffff' : '#e5e5e5',
                                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                            fontWeight: 200
                                        }}
                                    >
                                        {project.title}
                                    </h3>

                                    {/* Description */}
                                    <p
                                        className="text-sm md:text-base leading-relaxed mb-6 max-w-3xl"
                                        style={{
                                            color: '#707070',
                                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                            fontWeight: 300
                                        }}
                                    >
                                        {project.description}
                                    </p>

                                    {/* Tech Stack Pills */}
                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.techStack.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 text-[11px] uppercase tracking-wider rounded-full transition-all duration-300"
                                                style={{
                                                    background: activeProject === index ? 'rgba(168, 50, 50, 0.1)' : 'rgba(30, 30, 30, 0.8)',
                                                    border: `1px solid ${activeProject === index ? 'rgba(168, 50, 50, 0.3)' : 'rgba(50, 50, 50, 0.5)'}`,
                                                    color: activeProject === index ? '#a83232' : '#606060'
                                                }}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Highlights */}
                                    <div className="mb-6">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div
                                                className="w-1.5 h-1.5 rounded-full transition-colors duration-300"
                                                style={{ background: activeProject === index ? '#a83232' : '#303030' }}
                                            />
                                            <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: '#505050' }}>
                                                Key Features
                                            </p>
                                        </div>
                                        <ul className="space-y-2">
                                            {project.highlights.map((highlight, i) => (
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
                                                        style={{ background: activeProject === index ? '#a83232' : '#404040' }}
                                                    />
                                                    {highlight}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Links */}
                                    {project.links && (
                                        <div className="flex items-center gap-6 pt-4" style={{ borderTop: '1px solid rgba(40, 40, 40, 0.5)' }}>
                                            {project.links.github && (
                                                <a
                                                    href={project.links.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-sm transition-colors duration-300 flex items-center gap-2"
                                                    style={{ color: '#505050' }}
                                                    onMouseEnter={(e) => e.currentTarget.style.color = '#a83232'}
                                                    onMouseLeave={(e) => e.currentTarget.style.color = '#505050'}
                                                >
                                                    <span>GitHub</span>
                                                    <span>→</span>
                                                </a>
                                            )}
                                            {project.links.demo && project.links.demo !== '#' && (
                                                <a
                                                    href={project.links.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-sm transition-colors duration-300 flex items-center gap-2"
                                                    style={{ color: '#505050' }}
                                                    onMouseEnter={(e) => e.currentTarget.style.color = '#a83232'}
                                                    onMouseLeave={(e) => e.currentTarget.style.color = '#505050'}
                                                >
                                                    <span>Live Demo</span>
                                                    <span>→</span>
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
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

export default ProjectsSection;
