import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Command {
    name: string;
    description: string;
    result: string;
    link?: string;
}

const ContactSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const terminalRef = useRef<HTMLDivElement>(null);
    const promptRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const cursorRef = useRef<HTMLSpanElement>(null);
    const outputRef = useRef<HTMLDivElement>(null);

    const [inputValue, setInputValue] = useState('');
    const [output, setOutput] = useState<{ type: 'command' | 'result' | 'error'; text: string; link?: string }[]>([]);
    const [isActive, setIsActive] = useState(false);

    const commands: Command[] = [
        {
            name: 'email',
            description: 'Get email address',
            result: 'varishvalleti52@gmail.com',
            link: 'mailto:varishvalleti52@gmail.com'
        },
        {
            name: 'github',
            description: 'View GitHub profile',
            result: 'github.com/valletivarish',
            link: 'https://github.com/valletivarish'
        },
        {
            name: 'linkedin',
            description: 'Connect on LinkedIn',
            result: 'linkedin.com/in/valletivarish/',
            link: 'https://www.linkedin.com/in/valletivarish/'
        },
        {
            name: 'resume',
            description: 'Download resume',
            result: 'Downloading resume...',
            link: '/resume.pdf'
        },
        {
            name: 'clear',
            description: 'Clear terminal',
            result: ''
        },
        {
            name: 'help',
            description: 'Show available commands',
            result: ''
        }
    ];

    const handleCommand = useCallback((cmd: string) => {
        const trimmedCmd = cmd.trim().toLowerCase();

        if (!trimmedCmd) return;

        // Add command to output
        setOutput(prev => [...prev, { type: 'command', text: `> ${trimmedCmd}` }]);

        if (trimmedCmd === 'clear') {
            setTimeout(() => setOutput([]), 100);
            return;
        }

        if (trimmedCmd === 'help') {
            const helpText = commands
                .filter(c => c.name !== 'clear' && c.name !== 'help')
                .map(c => `  ${c.name.padEnd(12)} ${c.description}`)
                .join('\n');

            setOutput(prev => [...prev, { type: 'result', text: helpText }]);
            return;
        }

        const command = commands.find(c => c.name === trimmedCmd);

        if (command) {
            setOutput(prev => [...prev, {
                type: 'result',
                text: command.result,
                link: command.link
            }]);

            // Auto-open links after a brief delay (except email - just show the address)
            if (command.link && trimmedCmd !== 'resume' && trimmedCmd !== 'email') {
                setTimeout(() => {
                    window.open(command.link, '_blank', 'noopener,noreferrer');
                }, 300);
            } else if (command.link && trimmedCmd === 'resume') {
                setTimeout(() => {
                    const a = document.createElement('a');
                    a.href = command.link!;
                    a.download = 'Varish_Valleti_Resume.pdf';
                    a.click();
                }, 300);
            }
        } else {
            setOutput(prev => [...prev, {
                type: 'error',
                text: `Command not found: ${trimmedCmd}. Type 'help' for available commands.`
            }]);
        }
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleCommand(inputValue);
            setInputValue('');
        }
    };

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Initial states
            gsap.set(terminalRef.current, { opacity: 0, y: 40 });
            gsap.set(promptRef.current, { opacity: 0 });

            // Terminal fade in - using 'once: false' to handle page refreshes
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: 'top 80%',
                end: 'bottom 20%',
                onEnter: () => {
                    const tl = gsap.timeline();

                    tl.to(terminalRef.current, {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: 'power2.out'
                    }, 0);

                    tl.to(promptRef.current, {
                        opacity: 1,
                        duration: 0.4,
                        ease: 'power2.out'
                    }, 0.3);
                },
                onEnterBack: () => {
                    gsap.to(terminalRef.current, {
                        opacity: 1,
                        y: 0,
                        duration: 0.4,
                        ease: 'power2.out'
                    });
                    gsap.to(promptRef.current, {
                        opacity: 1,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                },
                onLeaveBack: () => {
                    gsap.to([terminalRef.current, promptRef.current], {
                        opacity: 0,
                        duration: 0.3,
                        ease: 'power2.in'
                    });
                }
            });

            // Cursor blink animation
            gsap.to(cursorRef.current, {
                opacity: 0,
                duration: 0.5,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut'
            });

            // Refresh ScrollTrigger after a brief delay to handle late mounting
            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 100);

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Auto-scroll output
    useEffect(() => {
        if (outputRef.current) {
            outputRef.current.scrollTop = outputRef.current.scrollHeight;
        }
    }, [output]);

    return (
        <section
            ref={sectionRef}
            id="contact"
            className="relative bg-[#0a0a0a] min-h-screen flex items-center justify-center py-24 md:py-32"
        >
            <div className="relative w-full max-w-[800px] mx-auto px-6 md:px-12">

                {/* Terminal Container */}
                <div
                    ref={terminalRef}
                    className="relative"
                >
                    {/* Terminal Header */}
                    <div
                        className="flex items-center gap-3 mb-8"
                        style={{ borderBottom: '1px solid #1a1a1a', paddingBottom: '1rem' }}
                    >
                        <div className="flex gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ background: '#3a3a3a' }} />
                            <div className="w-3 h-3 rounded-full" style={{ background: '#3a3a3a' }} />
                            <div className="w-3 h-3 rounded-full" style={{ background: '#3a3a3a' }} />
                        </div>
                        <span
                            className="text-[10px] uppercase tracking-[0.3em] ml-4"
                            style={{ color: '#404040' }}
                        >
                            terminal
                        </span>
                    </div>

                    {/* Opening Message */}
                    <div ref={promptRef} className="mb-8">
                        <p
                            className="text-2xl md:text-3xl lg:text-4xl font-light tracking-[-0.02em] mb-4"
                            style={{
                                color: '#e5e5e5',
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                fontWeight: 300
                            }}
                        >
                            Ready to build something reliable?
                        </p>
                        <p
                            className="text-base md:text-lg"
                            style={{
                                color: '#606060',
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                fontWeight: 300
                            }}
                        >
                            Type a command to connect.
                        </p>
                    </div>

                    {/* Command hints */}
                    <div className="flex flex-wrap gap-4 mb-8">
                        {commands.filter(c => c.name !== 'clear' && c.name !== 'help').map((cmd, i) => (
                            <button
                                key={i}
                                onClick={() => {
                                    setInputValue(cmd.name);
                                    inputRef.current?.focus();
                                }}
                                className="text-sm transition-colors duration-200"
                                style={{
                                    color: '#404040',
                                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace"
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = '#a83232'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#404040'}
                            >
                                {cmd.name}
                            </button>
                        ))}
                    </div>

                    {/* Output Area */}
                    <div
                        ref={outputRef}
                        className="mb-6 max-h-48 overflow-y-auto"
                        style={{
                            fontFamily: "'JetBrains Mono', 'Fira Code', monospace"
                        }}
                    >
                        {output.map((line, i) => (
                            <div
                                key={i}
                                className="text-sm mb-2"
                                style={{
                                    color: line.type === 'command'
                                        ? '#606060'
                                        : line.type === 'error'
                                            ? '#a83232'
                                            : '#808080',
                                    whiteSpace: 'pre-wrap'
                                }}
                            >
                                {line.link && line.type === 'result' ? (
                                    <a
                                        href={line.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:underline"
                                        style={{ color: '#a83232' }}
                                    >
                                        {line.text}
                                    </a>
                                ) : (
                                    line.text
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Input Line */}
                    <div
                        className="flex items-center gap-3"
                        onClick={() => {
                            inputRef.current?.focus();
                            setIsActive(true);
                        }}
                        style={{
                            cursor: 'text',
                            padding: '1rem 0',
                            borderTop: '1px solid #1a1a1a'
                        }}
                    >
                        <span
                            className="text-sm"
                            style={{
                                color: '#a83232',
                                fontFamily: "'JetBrains Mono', 'Fira Code', monospace"
                            }}
                        >
                            &gt;
                        </span>
                        <div className="flex-1 relative">
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                onFocus={() => setIsActive(true)}
                                onBlur={() => setIsActive(false)}
                                className="w-full bg-transparent border-none outline-none text-sm"
                                style={{
                                    color: '#e5e5e5',
                                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                                    caretColor: 'transparent'
                                }}
                                placeholder={isActive ? '' : 'type a command...'}
                                autoComplete="off"
                                spellCheck={false}
                            />
                            {/* Custom cursor */}
                            <span
                                ref={cursorRef}
                                className="absolute top-0 h-full w-2"
                                style={{
                                    left: `${inputValue.length * 8.4}px`,
                                    background: '#a83232',
                                    display: isActive ? 'block' : 'none'
                                }}
                            />
                        </div>
                    </div>

                    {/* Footer hint */}
                    <p
                        className="text-[10px] mt-8 tracking-wide"
                        style={{ color: '#303030' }}
                    >
                        Press Enter to execute • Type 'help' for all commands
                    </p>
                </div>

                {/* Copyright */}
                <div className="mt-20 text-center">
                    <p
                        className="text-[10px] tracking-[0.2em] uppercase"
                        style={{ color: '#303030' }}
                    >
                        © 2024 Varish Valleti
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
