import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingIntroProps {
    onComplete: () => void;
}

const textSequence = [
    "Initializing architecture...",
    "Loading scalable services...",
    "Optimizing JVM workflows...",
    "Java Developer online.",
    "Scroll to access system"
];

const LoadingIntro: React.FC<LoadingIntroProps> = ({ onComplete }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [isTyping, setIsTyping] = useState(true);
    const [isFadingOut, setIsFadingOut] = useState(false);
    const [sequenceComplete, setSequenceComplete] = useState(false);
    const [shouldHide, setShouldHide] = useState(false);
    const scrollUnlockedRef = useRef(false);

    // Typing effect
    useEffect(() => {
        if (!isTyping) return;

        const currentText = textSequence[currentIndex];
        let charIndex = 0;

        const typingInterval = setInterval(() => {
            if (charIndex <= currentText.length) {
                setDisplayedText(currentText.slice(0, charIndex));
                charIndex++;
            } else {
                clearInterval(typingInterval);
                setIsTyping(false);
            }
        }, 40); // Typing speed - 40ms per character

        return () => clearInterval(typingInterval);
    }, [currentIndex, isTyping]);

    // Sequence control
    useEffect(() => {
        if (isTyping) return;

        const displayDuration = currentIndex === textSequence.length - 1 ? 2000 : 1200;

        const timer = setTimeout(() => {
            if (currentIndex < textSequence.length - 1) {
                // Fade out current line
                setIsFadingOut(true);

                setTimeout(() => {
                    setIsFadingOut(false);
                    setCurrentIndex(currentIndex + 1);
                    setDisplayedText('');
                    setIsTyping(true);
                }, 800); // Fade out duration
            } else {
                // Last line - mark sequence as complete and unlock scrolling
                setSequenceComplete(true);
                scrollUnlockedRef.current = true;
                document.body.classList.remove('no-scroll');
            }
        }, displayDuration);

        return () => clearTimeout(timer);
    }, [currentIndex, isTyping]);

    // Handle scroll to fade out
    useEffect(() => {
        if (!sequenceComplete) return;

        const handleScroll = () => {
            if (scrollUnlockedRef.current) {
                setShouldHide(true);
                setTimeout(() => {
                    onComplete();
                }, 600); // Match fade-out duration
            }
        };

        const handleWheel = (e: WheelEvent) => {
            if (scrollUnlockedRef.current && Math.abs(e.deltaY) > 10) {
                handleScroll();
            }
        };

        window.addEventListener('wheel', handleWheel);
        window.addEventListener('touchmove', handleScroll);

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('touchmove', handleScroll);
        };
    }, [sequenceComplete, onComplete]);

    // Lock scrolling on mount
    useEffect(() => {
        document.body.classList.add('no-scroll');
        return () => {
            document.body.classList.remove('no-scroll');
        };
    }, []);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
            initial={{ opacity: 1 }}
            animate={{ opacity: shouldHide ? 0 : 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            {/* Grain overlay */}
            <div className="grain-overlay" />

            {/* Text animation container */}
            <div className="relative z-10 w-full max-w-4xl px-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: -2 }}
                        animate={{
                            opacity: isFadingOut ? 0 : 1,
                            x: isFadingOut ? 3 : 0,
                            filter: isFadingOut ? 'blur(4px)' : 'blur(0px)',
                        }}
                        transition={{
                            opacity: { duration: isFadingOut ? 0.8 : 0.3, ease: 'easeOut' },
                            x: { duration: isFadingOut ? 0.8 : 2.5, ease: 'easeOut' },
                            filter: { duration: isFadingOut ? 0.8 : 0.3, ease: 'easeOut' },
                        }}
                        className="relative"
                    >
                        {/* Optional soft glitch effect at start */}
                        <motion.h1
                            initial={{ opacity: 0.7 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.15, ease: 'easeInOut' }}
                            className="text-2xl md:text-3xl lg:text-4xl font-mono font-light text-[#d4d4d4] tracking-[0.15em] select-none"
                            style={{
                                textShadow: '0 0 1px rgba(212, 212, 212, 0.3)',
                            }}
                        >
                            {displayedText}
                            {isTyping && (
                                <motion.span
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                                    className="inline-block w-[2px] h-[0.9em] bg-[#d4d4d4] ml-1 align-middle"
                                />
                            )}
                        </motion.h1>

                        {/* Subtle drift animation */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none"
                            animate={{
                                y: [0, -1.5, 0, 1, 0],
                                x: [0, 0.5, 0, -0.5, 0],
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default LoadingIntro;
