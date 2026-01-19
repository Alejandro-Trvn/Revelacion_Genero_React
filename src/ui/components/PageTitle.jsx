import React from "react";
import { motion } from "framer-motion";

export default function PageTitle({ children, className = "" }) {
    return (
        <motion.h1 
            className={`text-center mb-5 ${className}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            {children}
        </motion.h1>
    );
}
