export function getEmotionByDistance(distance) {
    // Distancia del mouse al botón
    // Sobre el botón: distance será muy pequeño (0-50px aprox)
    // Cerca: 50-150px
    // Lejos: >150px
    
    if (distance <= 50) {
        return { label: "¡YA CASI!", badgeClass: "bg-danger" };
    }
    if (distance <= 150) {
        return { label: "Nervios", badgeClass: "bg-warning text-dark" };
    }
    return { label: "Tranquilos", badgeClass: "bg-success" };
}

export function calculateDistanceToElement(mouseX, mouseY, elementRect) {
    if (!elementRect) return Infinity;

    const cx = elementRect.left + elementRect.width / 2;
    const cy = elementRect.top + elementRect.height / 2;

    const dx = mouseX - cx;
    const dy = mouseY - cy;

    return Math.sqrt(dx * dx + dy * dy);
}

export function getEmotionByPosition(x, y, maxX, maxY) {
    // Considera tanto X como Y para determinar la emoción
    // Calcula un porcentaje de proximidad basado en ambas dimensiones
    
    const percentX = (x / maxX) * 100;
    const percentY = (y / maxY) * 100;
    
    // Promedio de ambos para tener una métrica combinada
    const combinedPercent = (percentX + percentY) / 2;
    
    if (combinedPercent < 33) {
        return { label: "Tranquilos", badgeClass: "bg-success", emotion: "calm" };
    }
    if (combinedPercent < 66) {
        return { label: "Nervios", badgeClass: "bg-warning text-dark", emotion: "nervous" };
    }
    return { label: "¡YA CASI!", badgeClass: "bg-danger", emotion: "excited" };
}
