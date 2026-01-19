import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const CONFETTI_COLORS = ["#ff69b4", "#87ceeb", "#ffd700", "#ff1493", "#4682b4"];
const CONFETTI_COUNT = 50;

export default function ConfettiEffect({ show }) {
    return (
        <AnimatePresence>
            {show && (
                <div className="confetti-container">
                    {[...Array(CONFETTI_COUNT)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="confetti-piece"
                            initial={{
                                top: "-10%",
                                left: `${Math.random() * 100}%`,
                                backgroundColor: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
                                rotate: Math.random() * 360
                            }}
                            animate={{
                                top: "110%",
                                rotate: Math.random() * 360 + 720,
                                transition: {
                                    duration: 3 + Math.random() * 2,
                                    ease: "linear"
                                }
                            }}
                            exit={{ opacity: 0 }}
                        />
                    ))}
                </div>
            )}
        </AnimatePresence>
    );
}
