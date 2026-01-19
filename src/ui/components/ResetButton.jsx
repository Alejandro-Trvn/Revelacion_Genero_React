import React from "react";
import { motion } from "framer-motion";

export default function ResetButton({ onClick }) {
    return (
        <motion.button
            type="button"
            className="btn-reset-action btn btn-lg px-5"
            onClick={onClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
        >
            🔄 Reiniciar Evento
        </motion.button>
    );
}
