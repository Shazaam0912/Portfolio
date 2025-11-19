import { motion, Variants, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";

type AnimatedTextProps = {
    text: string;
    el?: 'h1' | 'h2' | 'p';
    className?: string;
    stagger?: number;
    delay?: number; // Add a delay prop
};

const motionComponents = {
    h1: motion.h1,
    h2: motion.h2,
    p: motion.p,
};

const AnimatedText = ({ text, el = "p", className, stagger = 0.02, delay = 0 }: AnimatedTextProps) => {
    const letters = text.split("");

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: stagger, delayChildren: (delay || 0) + 0.2 * i },
        }),
    };

    const child: Variants = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring" as const,
                damping: 15,
                stiffness: 80,
            },
        },
        hidden: {
            opacity: 0,
            y: 40, // Increased y for more dramatic effect
            transition: {
                type: "spring" as const,
                damping: 15,
                stiffness: 80,
            },
        },
    };

    const MotionComponent = motionComponents[el] || motion.p;

    return (
        <MotionComponent
            variants={container}
            initial="hidden"
            animate="visible"
            className={className}
        >
            {letters.map((letter, index) => (
                <motion.span variants={child} key={index}>
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </MotionComponent>
    );
};

export const Hero = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);


    const sectionVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8, // Slower section fade in
                ease: "easeInOut",
            },
        },
    };

    const headerVariants: Variants = {
        hidden: { opacity: 0, y: -20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8, // Slower header animation
                ease: "easeInOut",
                delay: 0.3, // Delay header animation
            },
        },
    };


    return (
        <motion.section
            ref={sectionRef}
            className="w-full text-black bg-white p-6 sm:p-8 font-satoshi text-sm"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            style={{ backgroundImage: 'url("/noise.png")' }}
        >
            <motion.header
                className="flex justify-between items-center w-full text-sm"
                variants={headerVariants}
            >
                <div>
                    <p className="font-bold text-lg">Shubham.</p>
                </div>
                <div className="flex items-center gap-4">
                    <motion.button
                        className="px-4 py-2 text-sm font-medium text-white bg-black rounded-full shadow-lg"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Start a project
                    </motion.button>
                </div>
            </motion.header>

            <motion.div style={{ y }} className="mt-16 sm:mt-20">
                <div className="w-full max-w-5xl text-5xl md:text-6xl font-general-sans !leading-snug">
                    <div className="grid grid-cols-2">
                        <div></div>
                        <AnimatedText
                            el="h2"
                            text="I design with intelligence from expressive"
                            className="text-right"
                            stagger={0.025}
                            delay={0.8} // Emphasize line-by-line animation
                        />
                    </div>
                    <AnimatedText
                        el="h2"
                        text="animations to advanced AI automation,
from emerging ideas "
                        stagger={0.025}
                        delay={1.4} // Emphasize line-by-line animation
                    />
                    <AnimatedText
                        el="h2"
                        text="to evolving digital brands."
                        stagger={0.025}
                        delay={2.0} // Emphasize line-by-line animation
                    />
                </div>
            </motion.div>
        </motion.section>
    );
};
