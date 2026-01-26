import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SkillNode {
    id: string;
    label: string;
    category: string;
    level: 'core' | 'advanced' | 'familiar';
}

interface Connection {
    from: string;
    to: string;
}

const SkillsSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const graphRef = useRef<HTMLDivElement>(null);
    const nodesRef = useRef<Map<string, HTMLDivElement | null>>(new Map());
    const [activeNode, setActiveNode] = useState<string | null>(null);
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    const categories = [
        { id: 'backend', label: 'Backend & Languages', color: '#a83232' },
        { id: 'data', label: 'Databases & Messaging', color: '#4a9eff' },
        { id: 'cloud', label: 'Cloud (AWS)', color: '#10b981' },
        { id: 'tools', label: 'Tools & Frontend', color: '#f59e0b' }
    ];

    const nodes: SkillNode[] = [
        // Backend & Languages
        { id: 'java', label: 'Java', category: 'backend', level: 'core' },
        { id: 'spring', label: 'Spring Boot', category: 'backend', level: 'core' },
        { id: 'security', label: 'Spring Security', category: 'backend', level: 'advanced' },
        { id: 'rest', label: 'REST APIs', category: 'backend', level: 'core' },
        { id: 'jwt', label: 'JWT Auth', category: 'backend', level: 'advanced' },
        { id: 'camunda', label: 'Camunda', category: 'backend', level: 'familiar' },

        // Databases & Messaging
        { id: 'mysql', label: 'MySQL', category: 'data', level: 'core' },
        { id: 'mongodb', label: 'MongoDB', category: 'data', level: 'advanced' },
        { id: 'redis', label: 'Redis', category: 'data', level: 'advanced' },
        { id: 'kafka', label: 'Kafka', category: 'data', level: 'advanced' },

        // Cloud (AWS)
        { id: 'ec2', label: 'EC2', category: 'cloud', level: 'advanced' },
        { id: 's3', label: 'S3', category: 'cloud', level: 'core' },
        { id: 'rds', label: 'RDS', category: 'cloud', level: 'advanced' },
        { id: 'dynamodb', label: 'DynamoDB', category: 'cloud', level: 'advanced' },
        { id: 'cloudfront', label: 'CloudFront', category: 'cloud', level: 'advanced' },
        { id: 'cloudwatch', label: 'CloudWatch', category: 'cloud', level: 'advanced' },

        // Tools & Frontend
        { id: 'git', label: 'Git', category: 'tools', level: 'core' },
        { id: 'jenkins', label: 'Jenkins', category: 'tools', level: 'advanced' },
        { id: 'react', label: 'React', category: 'tools', level: 'advanced' },
        { id: 'swagger', label: 'Swagger', category: 'tools', level: 'core' },
        { id: 'kibana', label: 'Kibana', category: 'tools', level: 'advanced' }
    ];

    const connections: Connection[] = [
        { from: 'java', to: 'spring' },
        { from: 'spring', to: 'security' },
        { from: 'spring', to: 'rest' },
        { from: 'spring', to: 'jwt' },
        { from: 'rest', to: 'swagger' },
        { from: 'mysql', to: 'rds' },
        { from: 'redis', to: 'spring' },
        { from: 'kafka', to: 'spring' },
        { from: 's3', to: 'cloudfront' },
        { from: 'ec2', to: 'cloudwatch' },
        { from: 'jenkins', to: 'git' },
        { from: 'react', to: 'spring' },
        { from: 'mongodb', to: 'spring' },
        { from: 'kibana', to: 'cloudwatch' }
    ];

    const getCategoryColor = (categoryId: string) => {
        return categories.find(c => c.id === categoryId)?.color || '#505050';
    };

    const isConnected = (nodeId: string) => {
        if (!activeNode) return false;
        return connections.some(
            c => (c.from === activeNode && c.to === nodeId) ||
                (c.to === activeNode && c.from === nodeId) ||
                c.from === nodeId && c.to === activeNode ||
                c.to === nodeId && c.from === activeNode
        );
    };

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            gsap.set(headerRef.current, { opacity: 0, y: 40 });
            gsap.set(graphRef.current, { opacity: 0, y: 30 });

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
                    gsap.to(graphRef.current, {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        delay: 0.2,
                        ease: 'power2.out'
                    });
                },
                onLeaveBack: () => {
                    gsap.to([headerRef.current, graphRef.current], {
                        opacity: 0,
                        duration: 0.3,
                        ease: 'power2.in'
                    });
                }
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
            <div className="relative w-full max-w-[1200px] mx-auto px-6 md:px-12 lg:px-16">

                {/* Section Header */}
                <div ref={headerRef} className="mb-12 md:mb-16">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-px w-8" style={{ background: '#a83232' }} />
                        <p className="text-[10px] uppercase tracking-[0.3em]" style={{ color: '#a83232' }}>
                            System Architecture
                        </p>
                    </div>
                    <h2
                        className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[-0.03em] mb-6"
                        style={{
                            color: '#e5e5e5',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                        }}
                    >
                        Skills
                    </h2>
                    <p
                        className="text-base md:text-lg max-w-xl"
                        style={{
                            color: '#606060',
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            fontWeight: 300
                        }}
                    >
                        Hover over nodes to explore connections. Click categories to filter.
                    </p>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-3 mb-10">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                            className="px-4 py-2 text-xs uppercase tracking-wider rounded-full transition-all duration-300"
                            style={{
                                background: activeCategory === cat.id ? `${cat.color}20` : 'rgba(30, 30, 30, 0.6)',
                                border: `1px solid ${activeCategory === cat.id ? cat.color : 'rgba(50, 50, 50, 0.5)'}`,
                                color: activeCategory === cat.id ? cat.color : '#606060'
                            }}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Skills Graph */}
                <div
                    ref={graphRef}
                    className="relative p-6 md:p-10 rounded-sm"
                    style={{
                        background: 'linear-gradient(135deg, rgba(20, 20, 20, 0.6) 0%, rgba(10, 10, 10, 0.95) 100%)',
                        border: '1px solid rgba(40, 40, 40, 0.5)'
                    }}
                >
                    {/* Legend */}
                    <div className="flex items-center gap-6 mb-8 pb-6" style={{ borderBottom: '1px solid rgba(40, 40, 40, 0.5)' }}>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ background: '#a83232' }} />
                            <span className="text-[10px] uppercase tracking-wider" style={{ color: '#606060' }}>Core</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ background: '#a8323280' }} />
                            <span className="text-[10px] uppercase tracking-wider" style={{ color: '#606060' }}>Advanced</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ background: '#a8323240' }} />
                            <span className="text-[10px] uppercase tracking-wider" style={{ color: '#606060' }}>Familiar</span>
                        </div>
                    </div>

                    {/* Nodes Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                        {nodes
                            .filter(node => !activeCategory || node.category === activeCategory)
                            .map((node) => {
                                const categoryColor = getCategoryColor(node.category);
                                const isActive = activeNode === node.id;
                                const isRelated = isConnected(node.id);
                                const isDimmed = activeNode && !isActive && !isRelated;

                                return (
                                    <div
                                        key={node.id}
                                        ref={(el) => { nodesRef.current.set(node.id, el); }}
                                        onMouseEnter={() => setActiveNode(node.id)}
                                        onMouseLeave={() => setActiveNode(null)}
                                        className="relative p-4 rounded-sm cursor-pointer transition-all duration-300"
                                        style={{
                                            background: isActive
                                                ? `linear-gradient(135deg, ${categoryColor}15 0%, transparent 100%)`
                                                : isRelated
                                                    ? `linear-gradient(135deg, ${categoryColor}08 0%, transparent 100%)`
                                                    : 'rgba(25, 25, 25, 0.5)',
                                            border: `1px solid ${isActive ? categoryColor : isRelated ? `${categoryColor}50` : 'rgba(40, 40, 40, 0.3)'}`,
                                            opacity: isDimmed ? 0.3 : 1,
                                            transform: isActive ? 'scale(1.02)' : 'scale(1)'
                                        }}
                                    >
                                        {/* Level indicator */}
                                        <div
                                            className="absolute top-2 right-2 w-2 h-2 rounded-full transition-all duration-300"
                                            style={{
                                                background: node.level === 'core'
                                                    ? categoryColor
                                                    : node.level === 'advanced'
                                                        ? `${categoryColor}80`
                                                        : `${categoryColor}40`
                                            }}
                                        />

                                        {/* Skill label */}
                                        <span
                                            className="text-sm font-light transition-colors duration-300"
                                            style={{
                                                color: isActive ? '#ffffff' : isRelated ? '#c0c0c0' : '#808080',
                                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                                            }}
                                        >
                                            {node.label}
                                        </span>

                                        {/* Category tag */}
                                        <div
                                            className="mt-2 text-[9px] uppercase tracking-wider transition-colors duration-300"
                                            style={{ color: isActive ? categoryColor : '#404040' }}
                                        >
                                            {categories.find(c => c.id === node.category)?.label}
                                        </div>

                                        {/* Connection indicator */}
                                        {isRelated && !isActive && (
                                            <div
                                                className="absolute -top-1 -right-1 w-2 h-2 rounded-full animate-pulse"
                                                style={{ background: categoryColor }}
                                            />
                                        )}
                                    </div>
                                );
                            })}
                    </div>

                    {/* Connection hint */}
                    {activeNode && (
                        <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(40, 40, 40, 0.5)' }}>
                            <p className="text-xs" style={{ color: '#505050' }}>
                                <span style={{ color: '#a83232' }}>{nodes.find(n => n.id === activeNode)?.label}</span>
                                {' connects to: '}
                                {connections
                                    .filter(c => c.from === activeNode || c.to === activeNode)
                                    .map(c => c.from === activeNode ? c.to : c.from)
                                    .map(id => nodes.find(n => n.id === id)?.label)
                                    .join(', ') || 'No direct connections'}
                            </p>
                        </div>
                    )}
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

export default SkillsSection;
