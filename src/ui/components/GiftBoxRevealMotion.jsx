import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function GiftBoxRevealMotion({
    smokePhase, // "none" | "white" | "colored"
    selectedSex, // "ROSA" | "CELESTE"
}) {
    const smokeColor = useMemo(() => {
        if (smokePhase === "white") return "rgba(255, 255, 255, 0.9)";
        if (smokePhase === "colored" && selectedSex === "ROSA") return "rgba(255, 105, 180, 0.8)";
        if (smokePhase === "colored" && selectedSex === "CELESTE") return "rgba(135, 206, 250, 0.8)";
        return "rgba(255, 255, 255, 0.9)";
    }, [smokePhase, selectedSex]);

    const particleColor = useMemo(() => {
        if (smokePhase === "white") return "255, 255, 255";
        if (smokePhase === "colored" && selectedSex === "ROSA") return "255, 105, 180";
        if (smokePhase === "colored" && selectedSex === "CELESTE") return "135, 206, 250";
        return "255, 255, 255";
    }, [smokePhase, selectedSex]);

    return (
        <AnimatePresence>
            {smokePhase !== "none" && (
                <motion.div
                    className="position-absolute"
                    style={{
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "300px",
                        height: "300px",
                        zIndex: 50,
                        pointerEvents: "none",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Partículas de humo que salen de la caja */}
                    {[...Array(20)].map((_, i) => {
                        const angle = (Math.PI * 2 * i) / 20;
                        const distance = 50 + Math.random() * 100;
                        const endX = Math.cos(angle) * distance;
                        const endY = Math.sin(angle) * distance - 100; // Subir más

                        return (
                            <motion.div
                                key={`particle-${i}`}
                                style={{
                                    position: "absolute",
                                    left: "50%",
                                    top: "50%",
                                    width: `${60 + Math.random() * 80}px`,
                                    height: `${60 + Math.random() * 80}px`,
                                    borderRadius: "50%",
                                    background: `radial-gradient(circle, rgba(${particleColor}, 0.8), rgba(${particleColor}, 0.3), transparent)`,
                                    filter: `blur(${20 + Math.random() * 15}px)`,
                                }}
                                initial={{
                                    scale: 0,
                                    opacity: 0,
                                    x: 0,
                                    y: 0,
                                }}
                                animate={{
                                    scale: [0, 1.5, 2, 2.5],
                                    opacity: [0, 0.9, 0.6, 0],
                                    x: [0, endX * 0.5, endX * 0.8, endX],
                                    y: [0, endY * 0.3, endY * 0.6, endY],
                                }}
                                transition={{
                                    duration: 4 + Math.random() * 2,
                                    repeat: Infinity,
                                    ease: "easeOut",
                                    delay: Math.random() * 1.2,
                                }}
                            />
                        );
                    })}

                    {/* Nube central más densa */}
                    <motion.div
                        style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: "150px",
                            height: "150px",
                            marginLeft: "-75px",
                            marginTop: "-75px",
                            borderRadius: "50%",
                            background: `radial-gradient(circle, ${smokeColor}, rgba(${particleColor}, 0.4), transparent)`,
                            filter: "blur(40px)",
                        }}
                        animate={{
                            scale: [1, 1.4, 1.6, 1.8],
                            opacity: [0.8, 0.6, 0.3, 0],
                            y: [0, -30, -60, -100],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeOut",
                        }}
                    />

                    {/* Más nubes ascendentes */}
                    {[...Array(8)].map((_, i) => {
                        const xOffset = (Math.random() - 0.5) * 100;
                        return (
                            <motion.div
                                key={`cloud-${i}`}
                                style={{
                                    position: "absolute",
                                    left: "50%",
                                    top: "50%",
                                    width: `${100 + Math.random() * 80}px`,
                                    height: `${100 + Math.random() * 80}px`,
                                    marginLeft: `${-50 + xOffset}px`,
                                    marginTop: "-50px",
                                    borderRadius: "50%",
                                    background: `radial-gradient(circle, rgba(${particleColor}, 0.6), rgba(${particleColor}, 0.2), transparent)`,
                                    filter: `blur(${25 + Math.random() * 20}px)`,
                                }}
                                animate={{
                                    scale: [0.5, 1.2, 1.5, 2],
                                    opacity: [0, 0.7, 0.4, 0],
                                    y: [0, -40, -80, -150],
                                    x: [0, xOffset * 0.5, xOffset, xOffset * 1.2],
                                }}
                                transition={{
                                    duration: 4.5 + Math.random() * 2,
                                    repeat: Infinity,
                                    ease: "easeOut",
                                    delay: i * 0.3,
                                }}
                            />
                        );
                    })}

                    {/* Efecto de brillo/resplandor */}
                    <motion.div
                        style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: "200px",
                            height: "200px",
                            marginLeft: "-100px",
                            marginTop: "-100px",
                            borderRadius: "50%",
                            background: `radial-gradient(circle, rgba(${particleColor}, 0.4), transparent)`,
                            filter: "blur(50px)",
                        }}
                        animate={{
                            scale: [0.8, 1.5, 0.8],
                            opacity: [0.6, 0.9, 0.6],
                        }}
                        transition={{
                            duration: 3.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}

