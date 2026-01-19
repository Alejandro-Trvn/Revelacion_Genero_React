import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import SurpriseBoxCard from "../components/SurpriseBoxCard";
import GiftBoxRevealMotion from "../components/GiftBoxRevealMotion";
import MouseSensorPanel from "../components/MouseSensorPanel";
import ConfettiEffect from "../components/ConfettiEffect";
import RevealButton from "../components/RevealButton";
import ResetButton from "../components/ResetButton";
import PageTitle from "../components/PageTitle";

import { loadEventConfig, clearEventConfig } from "../../services/storageService";
import { useRevealSequence } from "../../services/revealService";

export default function SurpriseRevealPage() {
    const navigate = useNavigate();
    const buttonRef = useRef(null);

    const [babyNameFinal, setBabyNameFinal] = useState("");
    const [selectedSexFinal, setSelectedSexFinal] = useState("");

    const {
        revealed,
        showConfetti,
        smokePhase,
        canReveal,
        bgColor,
        handleReveal,
        resetState
    } = useRevealSequence(babyNameFinal, selectedSexFinal);

    useEffect(() => {
        const cfg = loadEventConfig();
        setBabyNameFinal(cfg.babyNameFinal);
        setSelectedSexFinal(cfg.selectedSexFinal);
        resetState();
    }, []);

    const handleResetEvent = () => {
        clearEventConfig();
        setBabyNameFinal("");
        setSelectedSexFinal("");
        resetState();
        navigate("/evento");
    };

    return (
        <motion.div 
            className="min-vh-100 position-relative overflow-hidden"
            animate={{ backgroundColor: bgColor }}
            transition={{ duration: 1 }}
        >
            <div className="container py-4">
                <PageTitle className="page-title-reveal">
                    Caja Sorpresa
                </PageTitle>

                <ConfettiEffect show={showConfetti} />

                <div className="position-relative" style={{ minHeight: "400px" }}>
                    <SurpriseBoxCard
                        revealed={revealed}
                        babyNameFinal={babyNameFinal}
                        selectedSexFinal={selectedSexFinal}
                        smokePhase={smokePhase}
                        GiftBoxRevealMotion={
                            <GiftBoxRevealMotion
                                smokePhase={smokePhase}
                                selectedSex={selectedSexFinal}
                            />
                        }
                    />
                </div>

                <MouseSensorPanel buttonRef={buttonRef}>
                    {(hoverEmotion) => (
                        <>
                            <div className="d-flex justify-content-center align-items-center gap-3 flex-wrap">
                                {!revealed && (
                                    <RevealButton 
                                        onClick={handleReveal}
                                        disabled={!canReveal}
                                        buttonRef={buttonRef}
                                    />
                                )}

                                {revealed && (
                                    <ResetButton onClick={handleResetEvent} />
                                )}
                            </div>

                            {!canReveal && (
                                <motion.div 
                                    className="alert alert-warning mt-3"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    No hay configuración guardada. Vuelve al formulario y guarda nombre + sexo.
                                </motion.div>
                            )}
                        </>
                    )}
                </MouseSensorPanel>
            </div>
        </motion.div>
    );
}
