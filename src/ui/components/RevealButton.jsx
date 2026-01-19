import React from "react";
import { motion } from "framer-motion";

export default function RevealButton({ onClick, disabled, buttonRef }) {
    return (
        <motion.button
            ref={buttonRef}
            type="button"
            className="btn-reveal-action btn btn-lg px-5"
            onClick={onClick}
            disabled={disabled}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            🎁 Revelar
        </motion.button>
    );
}
