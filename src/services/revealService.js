import { useState, useMemo } from "react";
import { clearEventConfig } from "./storageService";

const TIMINGS = {
    WHITE_SMOKE: 800,
    COLORED_SMOKE: 1600,
    CONFETTI_DURATION: 4600
};

const BG_COLORS = {
    amber: "#f8d15a",
    pink: "#FFB6C1",
    blue: "#89CFF0"
};

export function useRevealSequence(babyNameFinal, selectedSexFinal) {
    const [revealed, setRevealed] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);
    const [smokePhase, setSmokePhase] = useState("none");

    const canReveal = useMemo(() => {
        return (
            babyNameFinal.trim().length > 0 &&
            (selectedSexFinal === "ROSA" || selectedSexFinal === "CELESTE")
        );
    }, [babyNameFinal, selectedSexFinal]);

    const bgColor = useMemo(() => {
        if (!revealed) return BG_COLORS.amber;
        if (selectedSexFinal === "ROSA") return BG_COLORS.pink;
        if (selectedSexFinal === "CELESTE") return BG_COLORS.blue;
        return BG_COLORS.amber;
    }, [revealed, selectedSexFinal]);

    const handleReveal = () => {
        if (!canReveal || revealed) return;

        // Fase 1: Humo blanco
        setSmokePhase("white");

        // Fase 2: Humo cambia a color
        setTimeout(() => setSmokePhase("colored"), TIMINGS.WHITE_SMOKE);

        // Fase 3: Revelar
        setTimeout(() => {
            setRevealed(true);
            setSmokePhase("none");
            setShowConfetti(true);
            clearEventConfig();
        }, TIMINGS.COLORED_SMOKE);

        // Fase 4: Apagar confeti
        setTimeout(() => setShowConfetti(false), TIMINGS.CONFETTI_DURATION);
    };

    const resetState = () => {
        setRevealed(false);
        setShowConfetti(false);
        setSmokePhase("none");
    };

    return {
        revealed,
        showConfetti,
        smokePhase,
        canReveal,
        bgColor,
        handleReveal,
        resetState
    };
}
