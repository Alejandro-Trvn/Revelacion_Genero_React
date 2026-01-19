import React from "react";
import { motion } from "framer-motion";

export default function EventFormCard({
    babyName,
    selectedSex,
    errors,
    onBabyNameChange,
    onSexChange,
    onSubmit,
    onClear,
}) {
    return (
        <motion.div 
            className="glass-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            <form onSubmit={onSubmit}>
                <div className="mb-4">
                    <label className="form-label">Nombre del bebé</label>
                    <input
                        type="text"
                        className={`form-control glass-input ${errors?.babyName ? "is-invalid" : ""}`}
                        value={babyName}
                        onChange={(e) => onBabyNameChange(e.target.value)}
                        placeholder="Ej: Mateo, Sofia"
                    />
                    {errors?.babyName && (
                        <div className="invalid-feedback">{errors.babyName}</div>
                    )}
                </div>

                <div className="mb-4">
                    <label className="form-label">Sexo del bebé</label>
                    <select
                        className={`form-select glass-input ${errors?.selectedSex ? "is-invalid" : ""}`}
                        value={selectedSex}
                        onChange={(e) => onSexChange(e.target.value)}
                    >
                        <option value="">Seleccionar...</option>
                        <option value="ROSA">Niña (Rosa)</option>
                        <option value="CELESTE">Niño (Celeste)</option>
                    </select>
                    {errors?.selectedSex && (
                        <div className="invalid-feedback">{errors.selectedSex}</div>
                    )}
                </div>

                <div className="d-grid gap-3">
                    <motion.button 
                        type="submit" 
                        className="btn btn-reveal"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🎁 Revelar
                    </motion.button>
                    
                    <motion.button 
                        type="button" 
                        className="btn btn-clear"
                        onClick={onClear}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🔄 Limpiar
                    </motion.button>
                </div>
            </form>
        </motion.div>
    );
}
