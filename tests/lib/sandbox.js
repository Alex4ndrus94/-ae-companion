// Helper di test: carica i JS di logica dell'app in una sandbox (vm) con localStorage,
// navigator, Date e DOM minimi finti. Nessuna dipendenza esterna.
const fs = require("fs"), path = require("path"), vm = require("vm");

const ALL_FILES = ["config", "locales", "prefs", "i18n", "fx", "money", "countries", "player", "explorer", "storage",
    "playerEngine", "strategy", "calculator", "income", "advice", "assistant", "abtips", "components"];
const FIXED = Date.UTC(2026, 9, 9, 10, 0, 0);

// v0.10.0: il cambio non e' piu' una costante del codice. Per mantenere deterministici (e senza rete) i test che
// confrontano importi in EUR, la sandbox pre-carica in localStorage una cache dei cambi FRESCA con un tasso SIMULATO
// (USD->EUR 0,86, il valore che le versioni precedenti avevano nel codice). opts.fx = false: nessuna cache;
// opts.fx = { rates, dates, fetchedAt }: cache personalizzata; opts.fetch = funzione fetch simulata (nessuna rete reale).
const FX_KEY = "aeFxRates.v1";
const FX_DEFAULT = { rates: { EUR: 0.86 }, dates: { EUR: "2026-10-09" } };
function seedFx(store, fx, now) {
    if (fx === false || FX_KEY in store) return;
    const f = Object.assign({}, FX_DEFAULT, fx || {});
    store[FX_KEY] = JSON.stringify({ v: 1, base: "USD", source: "Frankfurter", fetchedAt: f.fetchedAt !== undefined ? f.fetchedAt : now, rates: f.rates, dates: f.dates });
}

// opts: { store: {chiave: valore}, navLang: "it-IT", root: cartella progetto, extra: codice da eseguire in coda }
function load(opts) {
    const root = opts.root || path.join(__dirname, "..", "..");
    const store = Object.assign({}, opts.store || {});
    const NOW = opts.now !== undefined ? opts.now : FIXED;   // v0.10.2: orologio simulato opzionale
    seedFx(store, opts.fx, NOW);
    const writes = [];
    class FD extends Date { constructor(...a) { super(...(a.length ? a : [NOW])); } static now() { return NOW; } }
    const nodes = {};
    const el = (id) => nodes[id] || (nodes[id] = { id, style: {}, children: [], value: "", textContent: "", innerHTML: "",
        classList: { toggle() {}, add() {}, remove() {} }, setAttribute() {}, appendChild(c) { this.children.push(c); } });
    const ctx = {
        console: { log() {}, error() {}, warn() {} }, setInterval() {}, setTimeout() {}, clearInterval() {}, Date: FD, Intl, Math, JSON, Object, Array, Number, String, parseInt, parseFloat, isNaN, isFinite, Infinity, RegExp,
        navigator: { language: opts.navLang === undefined ? "en-US" : opts.navLang, languages: opts.navLanguages || [opts.navLang === undefined ? "en-US" : opts.navLang] },
        localStorage: {
            getItem: k => (k in store ? store[k] : null),
            setItem(k, v) { store[k] = String(v); writes.push(k); }
        },
        document: { documentElement: {}, title: "", querySelectorAll: sel => (opts.elements && opts.elements[sel]) || [], querySelector: () => null,
            getElementById: id => (opts.noDom ? null : el(id)), createElement: () => el("_" + Math.random()), addEventListener() {} },
        window: { addEventListener() {}, matchMedia: () => ({ matches: false }) }
    };
    if (opts.fetch) ctx.fetch = opts.fetch;
    vm.createContext(ctx);
    const files = (opts.files || ALL_FILES).filter(f => fs.existsSync(path.join(root, "js", f + ".js")));
    const code = files.map(f => fs.readFileSync(path.join(root, "js", f + ".js"), "utf8")).join("\n;\n");
    vm.runInContext(code + "\n;" + (opts.extra || ""), ctx);
    return { ctx, store, writes, nodes };
}

// Esegue un'espressione nel contesto e restituisce il risultato (serializzato JSON)
function evalIn(h, expr) { return JSON.parse(vm.runInContext("JSON.stringify(" + expr + ")", h.ctx) || "null"); }
function runIn(h, code) { return vm.runInContext(code, h.ctx); }

// Esecutore di test minimale
function suite(name) {
    let pass = 0, fail = 0;
    return {
        ok(cond, msg) { if (cond) { pass++; console.log("PASS " + msg); } else { fail++; console.log("FAIL " + msg); } },
        eq(a, b, msg) { const x = JSON.stringify(a), y = JSON.stringify(b); this.ok(x === y, msg + (x === y ? "" : "  (atteso " + y + ", ottenuto " + x + ")")); },
        done() { console.log("\n" + name + ": " + pass + " ok, " + fail + " falliti"); process.exit(fail ? 1 : 0); }
    };
}

module.exports = { load, evalIn, runIn, suite, ALL_FILES, FIXED, FX_KEY };
