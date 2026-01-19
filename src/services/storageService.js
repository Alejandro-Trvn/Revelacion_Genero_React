const LS_KEY = "gender_reveal_config_v1";

export function saveEventConfig({ babyNameFinal, selectedSexFinal }) {
    const payload = {
        babyNameFinal: babyNameFinal ?? "",
        selectedSexFinal: selectedSexFinal ?? "",
        savedAt: new Date().toISOString(),
    };
    localStorage.setItem(LS_KEY, JSON.stringify(payload));
    return payload;
}

export function loadEventConfig() {
    try {
        const raw = localStorage.getItem(LS_KEY);
        if (!raw) return { babyNameFinal: "", selectedSexFinal: "" };
        const parsed = JSON.parse(raw);
        return {
            babyNameFinal: parsed?.babyNameFinal ?? "",
            selectedSexFinal: parsed?.selectedSexFinal ?? "",
        };
    } catch {
        return { babyNameFinal: "", selectedSexFinal: "" };
    }
}

export function clearEventConfig() {
    localStorage.removeItem(LS_KEY);
}
