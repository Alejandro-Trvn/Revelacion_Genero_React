import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { calculateDistanceToElement, getEmotionByDistance } from "../../services/mouseService";

export default function MouseSensorPanel({
    buttonRef,
    children,
}) {
    const [hoverEmotion, setHoverEmotion] = useState(null);
    const containerRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!buttonRef?.current) return;

        const rect = buttonRef.current.getBoundingClientRect();
        const distance = calculateDistanceToElement(e.clientX, e.clientY, rect);
        setHoverEmotion(getEmotionByDistance(distance));
    };

    const handleMouseLeave = () => {
        setHoverEmotion(null);
    };

    return (
        <div 
            ref={containerRef}
            className="d-flex flex-column align-items-center gap-3"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ minHeight: "150px" }}
        >
            {/* Renderizar children (botones) */}
            {typeof children === 'function' ? children(hoverEmotion) : children}

            {/* Badge de emoción */}
            <AnimatePresence>
                {hoverEmotion && (
                    <motion.span 
                        className={`badge ${hoverEmotion.badgeClass}`}
                        style={{ fontSize: "1.2rem", padding: "0.5rem 1rem" }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                    >
                        {hoverEmotion.label}
                    </motion.span>
                )}
            </AnimatePresence>
        </div>
    );
}
