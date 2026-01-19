import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SurpriseBoxCard({
    revealed,
    babyNameFinal,
    selectedSexFinal,
    smokePhase,
    GiftBoxRevealMotion,
}) {
    return (
        <>
            {/* Caja de regalo grande (emoji) con punto de referencia para el humo */}
            <AnimatePresence>
                {!revealed && (
                    <motion.div
                        className="text-center mb-4 position-relative d-flex justify-content-center align-items-center"
                        id="gift-box-container"
                        style={{ minHeight: "12rem" }}
                        animate={{
                            scale: revealed ? [1, 1.2, 1] : 1,
                            rotate: revealed ? [0, -5, 5, 0] : 0
                        }}
                        transition={{ duration: 0.6 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                    >
                        {/* Humo posicionado exactamente sobre el emoji */}
                        {GiftBoxRevealMotion}
                        
                        <motion.div
                            style={{ fontSize: "12rem", position: "relative", zIndex: 10 }}
                            animate={{
                                y: [0, -10, 0]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            🎁
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Card de resultado (solo aparece tras revelar) */}
            <AnimatePresence>
                {revealed && (
                    <motion.div
                        className="result-card-glass mb-4 mx-auto"
                        style={{ maxWidth: "500px" }}
                        initial={{ opacity: 0, scale: 0.5, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.5, type: "spring" }}
                    >
                        <div className="text-center p-5">
                            <h2 className="mb-3" style={{ fontSize: "2.0rem", fontWeight: 800 }}>
                                ¡Felicidades!🎉🎉
                            </h2>
                            <div className="mb-2" style={{ fontSize: "1.5rem" }}>
                                <strong>Nombre:</strong> {babyNameFinal}
                            </div>
                            <div style={{ fontSize: "1.5rem" }}>
                                <strong>Sexo:</strong> {selectedSexFinal === "ROSA" ? "Niña 👧" : "Niño 👶"}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
