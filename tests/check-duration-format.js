// Test delle durate leggibili: soglia, decomposizione e localizzazione IT/EN.
const { load, runIn, suite } = require("./lib/sandbox");
const T = suite("duration format");
const h = load({ store: { aeLang: "it", aeCurrency: "EUR", aePrefsMigration: "1" } });

console.log("== Soglia e conversioni italiane");
T.eq(runIn(h, "formatDays(0)"), "0 giorni", "zero giorni resta nel formato originale");
T.eq(runIn(h, "formatDays(1)"), "1 giorno", "singolare sotto soglia");
T.eq(runIn(h, "formatDays(99)"), "99 giorni", "99 giorni resta nel formato originale");
T.eq(runIn(h, "formatDays(100)"), "3 mesi, 1 settimana e 3 giorni", "la conversione parte da 100 giorni");
T.eq(runIn(h, "formatDays(365)"), "1 anno", "365 giorni = 1 anno");
T.eq(runIn(h, "formatDays(395)"), "1 anno e 1 mese", "30 giorni residui vengono compattati in un mese");
T.eq(runIn(h, "formatDays(396)"), "1 anno, 1 mese e 1 giorno", "396 giorni leggibili senza perdita di precisione");
T.eq(runIn(h, "formatDays(500)"), "1 anno, 4 mesi, 2 settimane e 1 giorno", "scomposizione completa delle unità");
T.eq(runIn(h, "formatDays(730)"), "2 anni", "anni plurali");

console.log("\n== Localizzazione inglese");
runIn(h, "setLanguage('en')");
T.eq(runIn(h, "formatDays(99)"), "99 days", "sotto soglia mantiene l'inglese");
T.eq(runIn(h, "formatDays(100)"), "3 months, 1 week and 3 days", "conversione inglese");
T.eq(runIn(h, "formatDays(395)"), "1 year and 1 month", "30-day remainder is compacted into one month");
T.eq(runIn(h, "formatDays(500)"), "1 year, 4 months, 2 weeks and 1 day", "plurali inglesi");
T.done();
