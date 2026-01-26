import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Project {
    title: string;
    problem: string;
    architecture: string;
    outcome: string;
    index: string;
}

const ProjectsSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const projectsRef = useRef<(HTMLDivElement | null)[]>([]);
    const titlesRef = useRef<(HTMLHeadingElement | null)[]>([]);
    const problemsRef = useRef<(HTMLParagraphElement | null)[]>([]);
    const architecturesRef = useRef<(HTMLParagraphElement | null)[]>([]);
    const outcomesRef = useRef<(HTMLParagraphElement | null)[]>([]);
    const linesRef = useRef<(HTMLDivElement | null)[]>([]);
    const flowLinesRef = useRef<(HTMLDivElement | null)[]>([]);

    const projects: Project[] = [
        {
            title: "Buyzaar",
            problem: "Building a scalable e-commerce platform that handles concurrent transactions across distributed services.",
            architecture: "Event-driven microservices with Kafka message queues, Redis caching layer, and isolated service boundaries.",
            outcome: "Modular system supporting independent scaling and zero-downtime deployments.",
            index: "01"
        },
        {
            title: "Guardian Life Assurance",
            problem: "Complex insurance workflows requiring strict data consistency and audit compliance.",
            architecture: "Domain-driven design with CQRS pattern, role-based access control, and real-time analytics pipeline.",
            outcome: "Reduced policy processing time with complete audit trail visibility.",
            index: "02"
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

            // Each project animation - trigger-based for "hard" feel
            projects.forEach((_, index) => {
                const project = projectsRef.current[index];
                const title = titlesRef.current[index];
                const problem = problemsRef.current[index];
                const architecture = architecturesRef.current[index];
                const outcome = outcomesRef.current[index];
                const line = linesRef.current[index];
                const flowLine = flowLinesRef.current[index];

                if (!project || !title) return;

                const isEven = index % 2 === 0;

                // Initial states
                gsap.set(title, { opacity: 0, y: 30 });
                gsap.set(problem, { opacity: 0, x: isEven ? -40 : 40 });
                gsap.set(architecture, { opacity: 0, x: isEven ? 40 : -40 });
                gsap.set(outcome, { opacity: 0, x: isEven ? -40 : 40 });
                gsap.set(line, { scaleX: 0, transformOrigin: isEven ? 'left' : 'right' });
                gsap.set(flowLine, { scaleY: 0, transformOrigin: 'top' });

                // Trigger-based enter animation
                ScrollTrigger.create({
                    trigger: project,
                    start: 'top 75%',
                    onEnter: () => {
                        const tl = gsap.timeline();

                        // Title fades in first
                        tl.to(title, {
                            opacity: 1,
                            y: 0,
                            duration: 0.4,
                            ease: 'power2.out'
                        }, 0);

                        // Line draws
                        tl.to(line, {
                            scaleX: 1,
                            duration: 0.3,
                            ease: 'power2.out'
                        }, 0.1);

                        // Flow line animates
                        tl.to(flowLine, {
                            scaleY: 1,
                            duration: 0.5,
                            ease: 'power2.out'
                        }, 0.15);

                        // Problem slides in
                        tl.to(problem, {
                            opacity: 1,
                            x: 0,
                            duration: 0.4,
                            ease: 'power2.out'
                        }, 0.2);

                        // Architecture slides in from opposite side
                        tl.to(architecture, {
                            opacity: 1,
                            x: 0,
                            duration: 0.4,
                            ease: 'power2.out'
                        }, 0.35);

                        // Outcome slides in
                        tl.to(outcome, {
                            opacity: 1,
                            x: 0,
                            duration: 0.4,
                            ease: 'power2.out'
                        }, 0.5);
                    },
                    onLeaveBack: () => {
                        const tl = gsap.timeline();

                        tl.to([title, problem, architecture, outcome], {
                            opacity: 0,
                            duration: 0.3,
                            ease: 'power2.in'
                        }, 0);

                        tl.to(title, { y: 30 }, 0);
                        tl.to(problem, { x: isEven ? -40 : 40 }, 0);
                        tl.to(architecture, { x: isEven ? 40 : -40 }, 0);
                        tl.to(outcome, { x: isEven ? -40 : 40 }, 0);

                        tl.to(line, {
                            scaleX: 0,
                            duration: 0.2,
                            ease: 'power2.in'
                        }, 0);

                        tl.to(flowLine, {
                            scaleY: 0,
                            duration: 0.2,
                            ease: 'power2.in'
                        }, 0);
                    }
                });
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="projects"
            className="relative bg-[#0a0a0a] py-24 md:py-32"
        >
            {/* Grain */}
            <div className="grain-overlay" />

            <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">

                {/* Section Header */}
                <div ref={headerRef} className="mb-24 md:mb-32">
                    <div className="flex items-center gap-4 mb-4">
                        <div
                            className="h-px w-8"
                            style={{ background: '#a83232' }}
                        />
                        <p
                            className="text-[10px] uppercase tracking-[0.3em]"
                            style={{ color: '#a83232' }}
                        >
                            Case Studies
                        </p>
                    </div>
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[-0.03em]"
                        style={{
                            color: '#e5e5e5',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                        }}
                    >
                        Projects
                    </h2>
                </div>

                {/* Projects */}
                <div className="space-y-32 md:space-y-48">
                    {projects.map((project, index) => {
                        const isEven = index % 2 === 0;

                        return (
                            <div
                                key={index}
                                ref={(el) => { projectsRef.current[index] = el; }}
                                className="relative min-h-[60vh] flex flex-col justify-center"
                            >
                                {/* Flow line - vertical structural element */}
                                <div
                                    ref={(el) => { flowLinesRef.current[index] = el; }}
                                    className="absolute top-0 h-full w-px"
                                    style={{
                                        left: isEven ? '10%' : 'auto',
                                        right: isEven ? 'auto' : '10%',
                                        background: 'linear-gradient(180deg, transparent 0%, #a8323230 20%, #a8323230 80%, transparent 100%)'
                                    }}
                                />

                                {/* Project index */}
                                <div
                                    className="absolute top-0"
                                    style={{
                                        left: isEven ? '10%' : 'auto',
                                        right: isEven ? 'auto' : '10%',
                                        transform: isEven ? 'translateX(-50%)' : 'translateX(50%)'
                                    }}
                                >
                                    <span
                                        className="text-[10px] tracking-[0.2em]"
                                        style={{ color: '#303030' }}
                                    >
                                        {project.index}
                                    </span>
                                </div>

                                {/* Content container */}
                                <div
                                    className="relative"
                                    style={{
                                        marginLeft: isEven ? '15%' : '10%',
                                        marginRight: isEven ? '10%' : '15%'
                                    }}
                                >
                                    {/* Title */}
                                    <h3
                                        ref={(el) => { titlesRef.current[index] = el; }}
                                        className="text-4xl md:text-5xl lg:text-7xl font-light tracking-[-0.03em] mb-12 md:mb-16"
                                        style={{
                                            color: '#e5e5e5',
                                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                            fontWeight: 200
                                        }}
                                    >
                                        {project.title}
                                    </h3>

                                    {/* Horizontal structural line */}
                                    <div
                                        ref={(el) => { linesRef.current[index] = el; }}
                                        className="h-px mb-12 md:mb-16"
                                        style={{
                                            width: '120px',
                                            background: '#a83232',
                                            marginLeft: isEven ? 0 : 'auto'
                                        }}
                                    />

                                    {/* Problem statement */}
                                    <div
                                        className="mb-8 md:mb-10"
                                        style={{ maxWidth: '600px', marginLeft: isEven ? 0 : 'auto' }}
                                    >
                                        <p
                                            className="text-[10px] uppercase tracking-[0.25em] mb-3"
                                            style={{ color: '#404040', textAlign: isEven ? 'left' : 'right' }}
                                        >
                                            Challenge
                                        </p>
                                        <p
                                            ref={(el) => { problemsRef.current[index] = el; }}
                                            className="text-base md:text-lg leading-[1.7]"
                                            style={{
                                                color: '#808080',
                                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                fontWeight: 300,
                                                textAlign: isEven ? 'left' : 'right'
                                            }}
                                        >
                                            {project.problem}
                                        </p>
                                    </div>

                                    {/* Architecture statement */}
                                    <div
                                        className="mb-8 md:mb-10"
                                        style={{ maxWidth: '600px', marginLeft: isEven ? 'auto' : 0 }}
                                    >
                                        <p
                                            className="text-[10px] uppercase tracking-[0.25em] mb-3"
                                            style={{ color: '#404040', textAlign: isEven ? 'right' : 'left' }}
                                        >
                                            Architecture
                                        </p>
                                        <p
                                            ref={(el) => { architecturesRef.current[index] = el; }}
                                            className="text-base md:text-lg leading-[1.7]"
                                            style={{
                                                color: '#909090',
                                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                fontWeight: 300,
                                                textAlign: isEven ? 'right' : 'left'
                                            }}
                                        >
                                            {project.architecture}
                                        </p>
                                    </div>

                                    {/* Outcome statement */}
                                    <div
                                        style={{ maxWidth: '500px', marginLeft: isEven ? 0 : 'auto' }}
                                    >
                                        <p
                                            className="text-[10px] uppercase tracking-[0.25em] mb-3"
                                            style={{ color: '#404040', textAlign: isEven ? 'left' : 'right' }}
                                        >
                                            Outcome
                                        </p>
                                        <p
                                            ref={(el) => { outcomesRef.current[index] = el; }}
                                            className="text-sm md:text-base leading-[1.7]"
                                            style={{
                                                color: '#606060',
                                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                                fontWeight: 300,
                                                textAlign: isEven ? 'left' : 'right'
                                            }}
                                        >
                                            {project.outcome}
                                        </p>
                                    </div>

                                    {/* Decorative data flow nodes */}
                                    <div
                                        className="absolute"
                                        style={{
                                            top: '50%',
                                            left: isEven ? '-5%' : 'auto',
                                            right: isEven ? 'auto' : '-5%',
                                            transform: 'translateY(-50%)'
                                        }}
                                    >
                                        <div className="flex flex-col gap-8">
                                            {[...Array(3)].map((_, i) => (
                                                <div
                                                    key={i}
                                                    className="w-1 h-1 rounded-full"
                                                    style={{
                                                        background: i === 1 ? '#a83232' : '#252525',
                                                        opacity: i === 1 ? 0.6 : 0.3
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Section end marker */}
                <div className="flex justify-center mt-24 md:mt-32">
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
