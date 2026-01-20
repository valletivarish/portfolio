import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingIntroProps {
    onComplete: () => void;
}

const textSequence = [
    "Building scalable systems.",
    "Designing clean architectures.",
    "Java Developer.",
    "Scroll to begin"
];

const LoadingIntro: React.FC<LoadingIntroProps> = ({ onComplete }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Disable scrolling during the intro
        document.body.classList.add('no-scroll');

        const timer = setTimeout(() => {
            if (currentIndex < textSequence.length - 1) {
                // Fade out current text
                setIsVisible(false);

                // Wait for fade out, then show next text
                setTimeout(() => {
                    setCurrentIndex(currentIndex + 1);
                    setIsVisible(true);
                }, 800); // Match fade-out duration
            } else {
                // On last text, wait a bit longer then complete
                setTimeout(() => {
                    setIsVisible(false);
                    setTimeout(() => {
                        document.body.classList.remove('no-scroll');
                        onComplete();
                    }, 800);
                }, 2000); // Show "Scroll to begin" longer
            }
        }, 1500); // Display duration for each text

        return () => clearTimeout(timer);
    }, [currentIndex, onComplete]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
            {/* Grain overlay */}
            <div className="grain-overlay" />

            {/* Text animation */}
            <AnimatePresence mode="wait">
                {isVisible && (
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{
                            duration: 0.8,
                            ease: [0.43, 0.13, 0.23, 0.96] // Custom ease-in-out
                        }}
                        className="relative z-10"
                    >
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-mono font-light text-[#eaeaea] tracking-wider text-center px-8">
                            {textSequence[currentIndex]}
                        </h1>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LoadingIntro;
