export function validateEventConfig({ babyName, selectedSex }) {
    const errors = {};

    if (!babyName || babyName.trim().length === 0) {
        errors.babyName = "El nombre del bebé es obligatorio.";
    }

    if (!selectedSex || (selectedSex !== "ROSA" && selectedSex !== "CELESTE")) {
        errors.selectedSex = "Debes seleccionar ROSA o CELESTE.";
    }

    return {
        isValid: Object.keys(errors).length === 0,
        errors,
    };
}
