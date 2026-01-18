export function getEnergyZone(energy) {
    if (energy <= 30) return "low";
    if (energy <= 60) return "mid";
    if (energy <= 80) return "good";
    return "high";
}