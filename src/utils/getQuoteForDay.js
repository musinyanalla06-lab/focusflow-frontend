import { isDayFinal } from "./isDayFinal";
import { shouldUpdateQuote } from "./shouldUpdateQuote";
import { getUniqueQuote } from "./getUniqueQuote";
import { getEnergyZone } from "./energyUtils";

export function getQuoteForDay(prevDay, nextDay, energy) {
    if (!isDayFinal(nextDay)) return null;

    const energyZone = getEnergyZone(energy);

    if (
        prevDay &&
        !shouldUpdateQuote(prevDay, {...nextDay, energyZone })
    ) {
        return prevDay.quote || null;
    }

    const usedIds =
        JSON.parse(localStorage.getItem("usedQuoteIds")) || [];

    const quote = getUniqueQuote(usedIds);
    if (!quote) return null;

    localStorage.setItem(
        "usedQuoteIds",
        JSON.stringify([...usedIds, quote.id])
    );

    return {
        ...quote,
        energyZone,
        quoteId: quote.id
    };
}