// ======================================
// AE Companion - Internazionalizzazione
// ======================================

const I18N_KEY = "aeLang";

const translations = {

    it: {

        appName: "AE Companion",
        tagline: "Track • Plan • Conquer",

        lands: "Terreni",
        income: "Rendita",
        today: "OGGI",
        month: "MESE",
        year: "ANNO",

        boostActive: "Boost attivo x{mult} (+{percent}%)",
        boostCompare: "Senza boost guadagneresti {base}/giorno anziché {boosted}",

        strategy: "Strategia",
        landsLabel: "Terreni",
        costLabel: "Costo",
        abPerDay: "AB/giorno",
        timeLabel: "Tempo",
        nextGoal: "Prossimo obiettivo",

        progressText: "{total} / {next} terreni • Ne manca {remaining}",
        progressTextLast: "{total} terreni • Ultimo breakpoint",

        day: "giorno",
        days: "giorni",
        week: "settimana",
        weeks: "settimane",
        durationMonth: "mese",
        durationMonths: "mesi",
        durationYear: "anno",
        durationYears: "anni",

        tips: "Consigli",
        tipNoData: "Inserisci i tuoi terreni dal pannello Modifica dati per ricevere consigli personalizzati.",
        tipAccumulate: "Al momento acquistare terreni o badge non aumenterebbe la tua rendita in modo significativo: conviene accumulare AB prima di spendere.",
        tipRecommendLand: "Conviene puntare sui terreni: ogni {abCost} AB investiti ti danno circa {gainFormatted} di rendita giornaliera in più — al momento è l'opzione più efficiente rispetto ai badge. Puoi permettertelo: {timeText}.",
        tipRecommendBadge: "Conviene puntare sul passaporto: con {abNeeded} AB raggiungi la soglia dei badge che sblocca il bonus +{percent}%, circa {gainFormatted} di rendita giornaliera in più — più efficiente dei terreni in questo momento. Puoi permettertelo: {timeText}.",
        tipGoalIncomeReached: "Hai già raggiunto il tuo obiettivo di rendita ({targetFormatted}/giorno)! Puoi impostarne uno più ambizioso dal pannello Modifica dati.",
        tipGoalIncomeGap: "Per arrivare a {targetFormatted}/giorno di rendita ti mancano circa {gapFormatted}/giorno. Al ritmo più efficiente attuale servono circa {abNeeded} AB (~{daysText}).",
        tipGoalLandsReached: "Hai già raggiunto il tuo obiettivo di {target} terreni! Impostane uno nuovo dal pannello Modifica dati per continuare a monitorare i progressi.",
        tipGoalLandsGap: "Per arrivare a {target} terreni ti mancano {remaining} terreni (~{abNeeded} AB): circa {daysText} al tuo ritmo attuale.",
        tipBoostUrgent: "Attenzione: ti mancano solo {remaining} terreni prima che il tuo boost scenda da x{current} a x{next}. Puoi permetterteli: {timeText} — comprali appena possibile per restare più a lungo nella fascia ad alto rendimento.",
        tipDeadZoneWarning: "Attenzione, zona morta: superando i {cap} terreni il boost scende da x{current} a x{next}, e la tua rendita scenderebbe temporaneamente. Conviene fermarsi a {cap} e accumulare AB per saltare direttamente a {recoveryLands} terreni in un colpo solo, dove la rendita torna a superare quella attuale. Puoi arrivarci: {timeText}.",
        breakpointWarningInline: "Superati i {cap} terreni il boost scende a x{next} (ora x{current}): conviene fermarsi qui e saltare direttamente a {recoveryLands} terreni per non perdere rendita.",
        tipBoostRelaxed: "Hai ancora {remaining} terreni di margine prima che il boost scenda a x{next}: nessuna fretta, puoi accumulare AB con calma.",
        tipLastBreakpoint: "Hai raggiunto l'ultimo breakpoint disponibile: il tuo boost è ormai fisso, indipendentemente da quanti terreni comprerai ancora.",
        tipRarity: "La rarità di ogni terreno che acquisti è assegnata casualmente: hai circa il {legendaryOdds}% di probabilità di ottenere un Legendary, che rende {mult}x un Common allo stesso costo ({cost} AB). Non puoi scegliere la rarità, ma più terreni compri, più occasioni hai di ottenerne uno di pregio.",
        tipMayorStrategy: "Diventare mayor richiede più terreni di chiunque altro in quella specifica città: prima di accumulare terreni ovunque, valuta se conviene concentrarti su una città con pochi giocatori attivi, dove superare l'attuale mayor costa meno.",
        badgeBonusInfo: "Bonus passaporto: +{percent}% ({badges} badge)",
        perSecondIncome: "Rendita al secondo: {value}",

        assistantGreeting: "Ciao! Chiedimi qualcosa sulla tua situazione — es. \"cosa conviene comprare?\", \"quanto manca al mio obiettivo?\", \"quanti badge mi mancano?\".",
        assistantHelp: "Posso rispondere su: soglie boost, cosa conviene comprare ora, il tuo obiettivo, quanto guadagni, il mayor, i badge mancanti, il Super Potenziamento, il tuo saldo AB, i tuoi terreni, e come guadagnare più AB. Prova a chiedermelo con parole tue!",
        assistantIncomeSummary: "In questo momento guadagni circa {daily} al giorno, {monthly} al mese, {yearly} all'anno (con boost incluso).",
        tipBadgeMaxAssistant: "Hai già il bonus passaporto massimo (+{percent}%): il tuo numero di badge è già ottimale.",
        assistantBadgeProgress: "Ti mancano {remaining} badge per salire dal bonus +{current}% al +{percent}%: ogni badge in più aumenta la tua rendita in modo permanente.",
        assistantSRB: "Stima indicativa: durante un giorno di Super Rent Boost (×50) la rendita del tuo profilo sarebbe di circa {value} al giorno. Vale solo mentre l'evento è attivo; durata e frequenza non sono garantite. Ipotesi: bonus badge incluso, boost ordinario non sommato al ×50 (cumulabilità non confermata ufficialmente). È una stima, non un guadagno garantito.",
        assistantCurrencyNote: "Importi in {currency}: conversione indicativa dalla rendita in USD (1 USD = {rate} {currency}, cambio del {date}), non la rendita erogata dal gioco.",
        assistantCurrencyNoteProvisional: "Importi in {currency}: conversione indicativa con un cambio PROVVISORIO, datato nel futuro ({date}) e non confermato come aggiornato (1 USD = {rate} {currency}), non la rendita erogata dal gioco.",
        assistantCurrencyNoteStale: "Importi in {currency}: conversione indicativa con un cambio NON aggiornato (1 USD = {rate} {currency}, cambio del {date}), non la rendita erogata dal gioco.",
        assistantCurrencyNoteMissing: "Il cambio {currency} non è disponibile in questo momento: gli importi non sono stati convertiti e sono indicati con «—». Riprova più tardi o scegli un'altra valuta.",
        assistantSRBRange: "Stima centrale durante un giorno di Super Rent Boost (×50): {value} al giorno. Intervallo teorico: {low}–{high} al giorno. L'intervallo riflette l'ordine di acquisizione sconosciuto dei terreni (l'app conserva le quantità per rarità, non la cronologia). La stima centrale ripartisce proporzionalmente le rarità; i valori estremi sono scenari teorici, non previsioni garantite né un intervallo statistico. Ipotesi: hai {total} terreni, il ×50 vale per i primi {limit} e gli altri {rest} rendono con il boost ordinario ×{boost} (attivo 24 ore su 24); bonus badge incluso; boost ordinario non sommato al ×50. È una stima, non un guadagno garantito.",
        assistantSRBSplit: "Hai {total} terreni: il ×50 vale per i primi {limit}, gli altri {rest} rendono con il boost ordinario ×{boost}.",
        assistantEventAmbiguous: "Non è chiaro a quale evento ti riferisci, quindi non stimo nessun importo. Se intendi il Super Rent Boost (×50), scrivimi ad esempio «Quanto renderei durante l'SRB?» oppure «Quanto renderei con 200.000 terreni e 15 badge durante l'SRB?». Se parli di un altro evento o di AB, indicamelo.",
        assistantSRBNeedData: "Per stimare il Super Rent Boost mi serve un numero di terreni maggiore di zero, e nel tuo profilo non ce ne sono. Non voglio inventare dati: scrivimi ad esempio «Quanto renderei con 200.000 terreni e 15 badge durante l'SRB?» oppure inserisci i tuoi terreni dal pannello Modifica dati.",
        assistantSRBBadgesProfile: " (dal tuo profilo)",
        assistantSRBRarityOdds: "Rarità ripartite secondo le probabilità di assegnazione usate dall'app (comune {common}%, rara {rare}%, epica {epic}%, leggendaria {legendary}%): è un'ipotesi del modello, non la tua distribuzione reale.",
        assistantSRBRarityScaled: "Rarità ripartite in proporzione a quelle del tuo profilo (ipotesi di proporzionalità).",
        assistantSRBRarityExtended: "Terreni del tuo profilo mantenuti; i {extra} aggiuntivi sono ripartiti secondo le probabilità di assegnazione usate dall'app (comune {common}%, rara {rare}%, epica {epic}%, leggendaria {legendary}%): è un'ipotesi del modello, non la distribuzione reale che avresti.",
        assistantSRBRaritySaved: "Rarità dei terreni del tuo profilo.",
        assistantSRBHypo: "Scenario ipotetico (il profilo salvato non viene modificato): {lands} terreni e {badges} badge{badgeSrc}. {rarity} Stima indicativa per un giorno di Super Rent Boost (×50): circa {value} al giorno. Vale solo mentre l'evento è attivo; durata e frequenza non sono garantite. Ipotesi: bonus badge incluso, boost ordinario non sommato al ×50 (cumulabilità non confermata ufficialmente). È una stima, non un guadagno garantito.",
        assistantSRBHypoSplit: "Con {total} terreni il ×50 vale per i primi {limit}, gli altri {rest} rendono con il boost ordinario ×{boost}.",
        assistantSRBHypoRange: "Scenario ipotetico (il profilo salvato non viene modificato): {lands} terreni e {badges} badge{badgeSrc}. {rarity} Stima centrale per un giorno di Super Rent Boost (×50): {value} al giorno. Intervallo teorico: {low}–{high} al giorno. L'intervallo riflette l'ordine di acquisizione sconosciuto dei terreni; la stima centrale ripartisce proporzionalmente le rarità e i valori estremi sono scenari teorici, non un intervallo statistico né una garanzia. Ipotesi: il ×50 vale per i primi {limit} terreni e gli altri {rest} rendono con il boost ordinario ×{boost} (attivo 24 ore su 24); bonus badge incluso; boost ordinario non sommato al ×50. È una stima, non un guadagno garantito.",
        assistantABBalance: "Hai {balance} AB disponibili al momento (il gruzzolo che hai inserito nel pannello ✏️).",
        assistantLandsBreakdown: "Possiedi {total} terreni in totale: {common} Common, {rare} Rare, {epic} Epic, {legendary} Legendary.",
        assistantABSources: "Le fonti principali di AB extra sono: Arcade, i mini-giochi (Golf, Warship, Bowling, Racer, Fishing), la conversione dell'affitto, i sondaggi, e il Super Potenziamento durante gli eventi. Trovi tutti i dettagli nella card \"Come guadagnare più AB\".",
        assistantWhatIfBadge: "Con {badges} badge (stessi terreni di ora) il bonus passaporto salirebbe a +{percent}%: la rendita diventerebbe circa {daily}/giorno, {monthly}/mese, {yearly}/anno (con boost incluso) — oggi sei a {currentDaily}/giorno.",
        assistantWhatIfLands: "Con {lands} terreni il boost sarebbe x{boost} e la rendita salirebbe a circa {daily}/giorno — oggi sei a {currentDaily}/giorno. È una stima: la rarità dei terreni non ancora posseduti è assegnata a caso.",
        assistantFallback: "Non sono sicuro di aver capito. Prova a chiedermi ad esempio: \"cosa conviene comprare?\", \"quanto manca al mio obiettivo?\", \"quanto guadagno?\", o scrivi \"aiuto\" per la lista completa.",
        assistantTitle: "Assistente",
        assistantDisclaimer: "Riconosce il tipo di domanda e risponde con calcoli reali sui tuoi dati — non è un'AI generica.",
        assistantPlaceholder: "Scrivi una domanda...",
        suggestionBuy: "Cosa conviene comprare?",
        suggestionGoal: "Quanto manca al mio obiettivo?",
        suggestionIncome: "Quanto guadagno?",
        send: "Invia",
        srbBoxTitle: "Con il Super Potenziamento attivo (x50)",
        srbBoxNote: "Stima supplementare giornaliera, non inclusa nella rendita sopra: vale solo durante l'evento. Durata e frequenza degli eventi non sono garantite, quindi l'app non stima un guadagno mensile.",
        srbRangeNote: "L'intervallo riflette l'ordine di acquisizione sconosciuto dei terreni: l'app conserva le quantità per rarità, non la cronologia. La stima centrale ripartisce proporzionalmente le rarità tra i terreni entro e oltre la soglia; i valori estremi sono scenari teorici, non un intervallo statistico di confidenza né una garanzia del guadagno.",
        srbRangeLine: "Intervallo teorico: {low}–{high} / giorno (la cifra sopra è la stima centrale)",

        settingsTitleEdit: "Modifica dati",
        settingsTitleOnboarding: "Benvenuto!",
        settingsIntro: "Inserisci il tuo nome e i tuoi dati di partenza. Resteranno salvati su questo dispositivo.",
        nameLabel: "Nome",
        currencyLabel: "Valuta",
        currencyOptionEUR: "Euro (€)",
        currencyOptionUSD: "Dollaro USA ($)",
        currencySettingNote: "La valuta è indipendente dalla lingua. I tuoi dati restano salvati in dollari e cambia solo come vengono mostrati; il cambio si aggiorna da solo.",
        fxNoteOk: "Importi in {currency} convertiti dalla rendita in USD con il cambio del {date}: 1 USD = {rate} {currency} (fonte: {source}). Stime indicative, non la rendita erogata dal gioco.",
        fxNoteStale: "Cambio NON aggiornato: ultimo dato valido del {date} (1 USD = {rate} {currency}, fonte: {source}). Non è stato possibile aggiornarlo; gli importi in {currency} sono indicativi.",
        fxNoteFutureDate: "Il cambio {currency} ricevuto ha una data nel futuro ({date}) e non è stato usato: gli importi sono indicati con «—». Riprova più tardi o scegli un'altra valuta.",
        fxNoteProvisional: "Cambio PROVVISORIO: la data del tasso ({date}) è nel futuro e non è confermata come aggiornata (1 USD = {rate} {currency}, fonte: {source}). Gli importi in {currency} sono indicativi.",
        fxNoteLoading: "Aggiornamento del cambio {currency} in corso: gli importi compaiono appena il tasso è disponibile.",
        fxNoteUnavailable: "Cambio {currency} non disponibile (rete assente o risposta non valida e nessun tasso salvato): gli importi non sono convertiti e sono indicati con «—». Riprova più tardi o scegli un'altra valuta.",
        fxNoteUnsupported: "La fonte dei cambi ({source}) non fornisce la valuta {currency}: gli importi non possono essere mostrati in questa valuta e sono indicati con «—». Scegli un'altra valuta.",
        fxTargetNeedsRate: "Il cambio {currency} non è disponibile: non posso convertire l'obiettivo digitato. Lascia il campo invariato oppure scegli USD.",
        countrySuggestionRegion: "Suggerimento dal browser: {group}. Si basa sulla lingua/regione del browser, non sulla tua posizione.",
        countrySuggestionLanguage: "Suggerimento debole dalla lingua del browser: {group}. Non indica il tuo Paese di residenza.",
        countrySuggestionNone: "Non riesco a suggerire un gruppo: scegli il tuo Paese dall'elenco.",
        countrySuggestionUnconfirmed: "Non è ancora confermato: finché non lo confermi, i calcoli usano questo valore provvisorio.",
        countrySuggestionPending: "Da salvare con Salva.",
        countrySuggestionConfirm: "Conferma suggerimento",
        countryChoosePlaceholder: "— Scegli il tuo Paese —",
        srbAssumptions: "Ipotesi della stima: rendita base con bonus badge × 50 per i primi 150.000 terreni (limite indicato dall'Help Center ufficiale); i terreni oltre il limite rendono con il boost ordinario del loro scaglione. Il boost ordinario non viene sommato al × 50 (cumulabilità non confermata da una fonte ufficiale verificata). Non è un guadagno garantito né un calcolo ufficiale.",
        srbLimitNote: "Hai {total} terreni: il × 50 è applicato a {srb} terreni, il boost ordinario × {boost} a {rest} terreni.",
        dailyEstimateWarning: "Le stime giornaliere, mensili e annuali assumono il boost ordinario attivo 24 ore su 24. Nel gioco ogni annuncio attiva il boost per 1 ora (fino a 6 annunci impilati), quindi la rendita reale può essere inferiore. Sono stime indicative, non guadagni garantiti.",
        assistantNumberInvalid: "Non riesco a usare quel numero (\"{raw}\"): scrivilo come numero intero positivo, per esempio 1014 o 1.014.",
        assistantNumberAmbiguous: "Il numero \"{raw}\" è ambiguo: intendi {value}? Riscrivilo senza separatori (es. {value}) per confermare.",
        assistantWhatIfBoth: "Con {lands} terreni e {badges} badge il boost sarebbe x{boost} e il bonus passaporto +{percent}%: la rendita salirebbe a circa {daily}/giorno — oggi sei a {currentDaily}/giorno. È una stima: la rarità dei terreni non ancora posseduti è assegnata a caso.",
        countryLabel: "Paese",
        sectionLands: "Terreni",
        sectionGoal: "Il tuo obiettivo",
        goalEfficiency: "Massimizzare l'efficienza generale",
        goalIncome: "Raggiungere una rendita specifica",
        goalLands: "Raggiungere un numero di terreni",
        goalMayor: "Diventare mayor di una città",
        goalIncomeTargetLabel: "Rendita giornaliera obiettivo",
        goalIncomeBoostedLabel: "Includi il boost pubblicità nel calcolo",
        goalLandsTargetLabel: "Numero di terreni obiettivo",
        sectionOther: "Altri dati",
        badgeLabel: "Badge",
        mayorTargetLabel: "Obiettivo Mayor",
        dailyABLabel: "AB guadagnati al giorno",
        abBalanceLabel: "AB disponibili ora (gruzzolo)",
        abAvailableNow: "puoi farlo subito con gli AB che hai già da parte",
        sectionPasses: "I tuoi pass attivi",
        passBadgeExplorerAlt: "Pass Esploratore attivo",
        passBadgeMissionAlt: "Mission Pass attivo",
        explorerPassLabel: "Pass Esploratore (Atlas Explorer Club)",
        missionPassLabel: "Mission Pass (sfide mensili)",
        tipExplorerPassSuggest: "Il Pass Esploratore (Atlas Explorer Club, ~{cost}/mese) aumenta indicativamente il ritmo giornaliero di AB e amplia il boost pubblicità: se vuoi accelerare molto, potrebbe valerne la pena — ma è una spesa reale, valutala in base al tuo budget.",
        tipMissionPassSuggest: "Il Mission Pass (~{cost}/mese) sblocca ricompense premium extra nelle sfide mensili (AB, diamanti, upgrade terreno Legendary): utile se completi già le sfide gratuite regolarmente.",
        tipPassesActive: "Hai già attivo il Pass Esploratore e/o il Mission Pass: ricordati che sono spese ricorrenti reali, tienile in conto nel valutare la convenienza dei tuoi investimenti in gioco.",
        cancel: "Annulla",
        save: "Salva",

        installIOS: "Aggiungi AE Companion alla Home: tocca Condividi (□↑) e poi \"Aggiungi a Home\"",
        installAndroid: "Installa AE Companion sul tuo dispositivo per un accesso più rapido",
        installAction: "Installa",

        abTipsTitle: "Come guadagnare più AB",
        abTipsDisclaimer: "Valori indicativi basati sull'esperienza della community, non dati ufficiali: possono variare.",
        abTipArcade: "Arcade: da 1 a 340 AB a partita, in base al livello e al gioco proposto. Se disponibile, la missione Arcade dà anche punti premio su una scala che va da 5-60 AB (gratis) a 25-260 AB (con Mission Pass).",
        abTipMinigames: "Mini-giochi disponibili: Atlas Golf, Atlas Warship, Atlas Bowling, Atlas Racer, Atlas Fishing — altra fonte di AB oltre all'Arcade.",
        abTipRentConversion: "Conversione affitto: 1 $ di rendita virtuale = 25 AB (tasso fisso, sempre in dollari). La valuta mostrata nell'app non cambia gli AB che ricevi.",
        abTipSurveyBoost: "Potenziamento sondaggi: aumenta gli AB guadagnati completando i sondaggi nella sezione Guadagna.",
        abTipSuperRentBoost: "Super Potenziamento Affitto (SRB): durante l'evento l'affitto si accumula fino a 50x più veloce (durata e frequenza non sono garantite) — pianifica gli acquisti di terreni prima di questo evento per sfruttarlo al massimo.",

        aboutTitle: "Cos'è AE Companion",
        aboutPositioning: "Atlas Earth Calculator, Portfolio Tracker & Strategy Companion",
        aboutText: "AE Companion è uno strumento gratuito e indipendente per i giocatori di Atlas Earth: calcola la rendita dei tuoi terreni con le fasce di boost del tuo Paese, tiene traccia di rarità, badge e obiettivo Mayor e ti propone una strategia in base ai tuoi dati.",
        aboutItem1: "Rendita giornaliera, mensile e annuale, con e senza boost",
        aboutItem2: "Fasce di boost per Paese e avviso sulle «zone morte»",
        aboutItem3: "Pianificazione degli AB, anche con Explorer Club",
        aboutItem4: "Assistente e strategia basati sul tuo obiettivo",
        aboutStart: "Per iniziare tocca la matita in alto e inserisci terreni, badge e obiettivo. I dati restano salvati su questo dispositivo.",
        aboutDisclaimer: "Progetto indipendente: non è affiliato, sponsorizzato né approvato da Atlas Reality o Atlas Earth. I risultati sono stime.",
        footerGuides: "Guide",
        footerAbout: "Informazioni",
        footerPrivacy: "Privacy",

        createdBy: "Creato da",
        igCta: "Richieste o consigli? Scrivimi su Instagram",
        coffeeCta: "Ti è utile? Offrimi un caffè",
        lastUpdate: "Ultimo aggiornamento",
        lastUpdateDate: "9 ottobre 2026",
        metaTitle: "AE Companion – Calcolatore Atlas Earth, Tracker e Strategia",
        metaDescription: "Companion gratuito per Atlas Earth: calcola la rendita dei terreni con le fasce di boost, pianifica gli AB e ricevi una strategia in base al tuo obiettivo.",
        withoutBoost: "senza boost",
        navHome: "Home",
        navStrategy: "Strategia",
        navTips: "Extra AB",
        shareCardCta: "Traccia anche tu i tuoi progressi su Atlas Earth",
        shareCardFooter: "Gratis · Nessuna registrazione",
        shareCardShareText: "Le mie statistiche su Atlas Earth, tracciate con AE Companion!",
        shareCardFeatureAssistant: "Assistente strategico con calcoli reali",
        shareCardFeatureStrategy: "Consigli personalizzati sui tuoi dati",
        shareCardFeatureCommunity: "Tips AB dalla community, sempre aggiornati",

        featureAssistantTitle: "Assistente",
        featureAssistantSub: "Calcoli reali",
        featureAdviceTitle: "Consigli",
        featureAdviceSub: "Sui tuoi dati",
        featureTipsTitle: "Tips AB",
        featureTipsSub: "Sempre aggiornati",
        countryNoteTitle: "Calcoli basati su tabelle per Paese (indicative, non ancora verificate una per una)",
        countryNoteText: "Specifiche per ogni Paese: puoi cambiare il tuo da Modifica dati.",

        strategyEyebrowGoal: "Obiettivo",
        strategyGoalEfficiency: "Efficienza generale",
        strategyGoalIncome: "Rendita specifica",
        strategyGoalLands: "Numero di terreni",
        strategyGoalMayor: "Diventare Mayor",
        strategyDescEfficiency: "Confronto terreni, badge e soglie boost per indicarti la mossa più efficiente adesso.",
        strategyDescIncome: "Raggiungere {target} ({mode}).",
        strategyDescIncomeEmpty: "Nessuna rendita obiettivo impostata.",
        strategyDescLands: "Arrivare a {target} terreni.",
        strategyDescLandsEmpty: "Nessun numero di terreni obiettivo impostato.",
        strategyDescMayor: "Superare il riferimento Mayor di {ref} terreni.",
        strategyDescMayorEmpty: "Nessun riferimento Mayor impostato.",
        strategyModeBoosted: "con boost",
        strategyModePlain: "senza boost",
        strategyStatusActive: "In corso",
        strategyStatusReached: "Obiettivo raggiunto",
        strategyStatusReachedMayor: "Riferimento superato",
        strategyStatusMissing: "Dati mancanti",
        strategyActionTitle: "Azione consigliata",
        strategyNextStepTitle: "Prossimo passo",
        strategyEditData: "Modifica dati",
        strategyNow: "Subito",
        strategyPerDay: "/giorno",
        strategyPriorityLabel: "Priorità attuale",
        strategyPrioLands: "Terreni",
        strategyPrioBadges: "Badge",
        strategyPrioAccumulate: "Accumulo AB",
        strategyHeroEffSub: "Boost x{boost} • {lands} terreni • {badges} badge",
        strategyHeroIncomeLabel: "Rendita attuale",
        strategyHeroIncomeSub: "Obiettivo: {target} ({mode})",
        strategyHeroLandsLabel: "Terreni verso l'obiettivo",
        strategyHeroMayorSub: "Da superare: {ref} • ne servono {target}",
        strategyAbLine: "AB disponibili: {balance} • Guadagno: {daily} AB/giorno",

        // ----- Explorer Club -----
        explorerTitle: "Explorer Club",
        explorerStatusActive: "Attivo",
        explorerStatusNotStarted: "In partenza",
        explorerStatusExpired: "Scaduto",
        explorerStatusSetup: "Da configurare",
        explorerStart: "Inizio: {date}",
        explorerDayOf: "Day {day} / {total}",
        explorerDailyLogin: "Daily Login",
        explorerClubReward: "Explorer Club",
        explorerABPerDay: "AB/day automatici",
        explorerExtra: "Extra Explore",
        explorerExtraIncluded: "Incluso nel pass",
        explorerExtraNote: "Risorsa separata dagli AB: non entra nel calcolo AB/day.",
        explorerAllConfirmed: "Reward confermata",
        explorerConfirmedUpTo: "Confermato fino a Day {day}",
        explorerNoneConfirmed: "Nessuna reward confermata",
        explorerPendingOne: "1 reward da verificare",
        explorerPendingMany: "{count} reward da verificare",
        explorerConfirmOne: "Ho riscosso",
        explorerConfirmAll: "Ho riscosso tutte",
        explorerFix: "Correggi streak",
        explorerAddToBalance: "Aggiungi le reward confermate al saldo AB",
        explorerAddToBalanceHint: "Disattivalo se hai già aggiornato il saldo a mano.",
        explorerFeedbackAdded: "Confermate {days} reward: {ab} aggiunti al saldo AB.",
        explorerFeedbackNotAdded: "Confermate {days} reward ({ab}): saldo AB non modificato.",
        explorerFeedbackRolledBack: "Conferma corretta: AB riscossi aggiornati.",
        explorerNextMilestone: "Prossimo milestone: Day {day} tra {days} • {ab}",
        explorerMilestoneToday: "Oggi è un milestone: Day {day} • {ab}",
        explorerSetupTitle: "Imposta la data di inizio",
        explorerSetupText: "Inserisci il giorno in cui è partito il tuo Explorer Club: il Day e gli AB/day si calcolano da soli.",
        explorerSetupButton: "Imposta data",
        explorerNotStartedText: "Il pass inizia il {date} (tra {days}).",
        explorerExpiredText: "Il pass è scaduto il {date}: non vengono generate altre reward. Rinnovalo o disattivalo da Modifica dati.",
        explorerRenew: "Nuovo pass",
        explorerStartLabel: "Data di inizio (Day 1)",
        explorerEndLabel: "Scadenza pass (facoltativa)",
        explorerSheetStartTitle: "Date Explorer Club",
        explorerFixTitle: "Correggi streak",
        explorerFixIntro: "Per le regole di Atlas Earth, se salti un giorno la streak riparte da Day 1 e il giorno perso non si recupera.",
        explorerFixLastLabel: "Ultimo Day che hai riscosso",
        explorerFixApply: "Applica",
        explorerFixBroken: "Con questo valore la streak risulta interrotta: usa \"La streak è ripartita\" e indica la data di Day 1.",
        explorerFixRestartLabel: "La streak è ripartita da Day 1 il",
        explorerFixRestart: "Riparti da qui",
        explorerBalanceBtn: "Aggiorna saldo AB",
        explorerBalanceTitle: "Saldo AB",
        explorerBalanceHint: "Il saldo è quello reale nel gioco: puoi cambiarlo quando vuoi (minigiochi, missioni, Arcade e bonus non fanno parte degli AB/day).",
        explorerSettingsHint: "Con Explorer Club attivo gli AB/day arrivano dalla ladder: non serve inserirli.",
        explorerDateError: "Data non valida.",
        strategyAbLineExplorer: "AB disponibili: {balance} • AB/day automatici oggi: {daily}",
        strategyExplorerPending: "{count} reward non confermate: non sono incluse nella stima.",
        strategyExplorerVariable: "Minigiochi, missioni e Arcade non sono nella stima: contano quando aggiorni il saldo AB.",
        strategyExplorerExpired: "Pass Explorer scaduto: nessuna reward futura nella stima.",
        strategyExplorerNotStarted: "Explorer Club inizia il {date}: le reward entrano nella stima da quel giorno.",
        strategyMetricMilestone: "Prossimo traguardo",
        strategyMetricABNeeded: "AB necessari",
        strategyMetricABEstimate: "AB stimati",
        strategyMetricABAvailable: "AB disponibili",
        strategyMetricTime: "Tempo stimato",
        strategyMetricYieldLand: "Resa per terreno",
        strategyMetricYieldBadge: "Resa della soglia badge",
        strategyMetricRemaining: "Mancano",
        strategyMetricProgress: "Progresso",
        strategyMetricTarget: "Obiettivo",
        strategyMetricSurplus: "Margine",
        strategyMetricNextThreshold: "Prossima soglia",
        strategyMetricToBeat: "Da superare",
        strategyMetricLandsNow: "Terreni attuali",
        strategyMetricLandsEstimate: "Terreni stimati",
        strategyMetricNextStep: "Prossimo passo",
        strategyLastBreakpoint: "Nessuno: ultimo breakpoint (x{boost})",
        strategyThresholdValue: "{lands} terreni — x{boost}",
        strategyNoThreshold: "Nessuna soglia prima dell'obiettivo (boost x{boost})",
        strategyMilestoneBadgeValue: "{badges} badge (+{percent}%)",
        strategyMilestoneBadgeThenLands: "{badges} badge (+{percent}%) → {lands} terreni",
        strategyMilestoneLandsDelta: "{lands} terreni (+{delta})",
        strategyMilestoneDeadZone: "{lands} terreni (uscita dalla zona morta)",
        strategyMilestoneNextMayor: "+{n} terreni → {target}",
        strategyProgressTitleEfficiency: "Prossimo traguardo",
        strategyProgressTitleIncome: "Progresso verso la rendita",
        strategyProgressTitleLands: "Progresso verso i terreni",
        strategyProgressTitleMayor: "Progresso verso il Mayor",
        strategyProgressBadges: "{badges} / {target} badge • Ne mancano {remaining}",
        strategyProgressLands: "{total} / {target} terreni • Ne mancano {remaining}",
        strategyProgressIncome: "{current} / {target} • {percent}%",
        strategyProgressAB: "{balance} / {needed} AB accumulati",
        strategyProgressAccumulate: "AB disponibili: {balance}",
        strategyActLands: "Acquista terreni",
        strategyActBadges: "Punta ai badge",
        strategyActAccumulate: "Accumula AB",
        strategyActDeadZone: "Salta la zona morta in un solo acquisto",
        strategyActDeadZonePlan: "Pianifica il salto oltre la zona morta",
        strategyActComplete: "Completa i dati",
        strategyActReached: "Obiettivo raggiunto",
        strategyActReachedMayor: "Riferimento superato",
        strategyIncomeViaLands: "Per arrivare a {target} servono circa {lands} terreni in più (~{ab} AB). Tempo stimato: {time}. Stima basata sulla resa media attesa di un terreno e sulle soglie boost che attraverserai.",
        strategyIncomeViaBadges: "Conviene prima salire a {badges} badge (+{percent}% di bonus passaporto) e poi acquistare circa {lands} terreni: in tutto ~{ab} AB, meno che con i soli terreni. Tempo stimato: {time}.",
        strategyIncomeViaBadgesOnly: "Salire a {badges} badge (+{percent}% di bonus passaporto) basta per raggiungere l'obiettivo: ~{ab} AB. Tempo stimato: {time}.",
        strategyIncomeUnreachable: "Con i dati attuali non riesco a stimare un percorso realistico verso questa rendita.",
        strategyMissingIncome: "Imposta una rendita giornaliera obiettivo maggiore di zero dal pannello Modifica dati.",
        strategyMissingLands: "Imposta un numero di terreni obiettivo maggiore di zero dal pannello Modifica dati.",
        strategyMissingMayor: "Per questa strategia serve il numero di terreni del Mayor attuale da superare: inseriscilo in Modifica dati (campo Obiettivo Mayor). L'app non conosce città né Mayor, quindi senza questo dato non stima nulla.",
        strategyReachedIncome: "Hai già raggiunto la rendita obiettivo: {current} su {target}. L'obiettivo resta salvato, puoi cambiarlo da Modifica dati.",
        strategyReachedLands: "Hai già raggiunto l'obiettivo: {total} terreni su {target}. L'obiettivo resta salvato, puoi cambiarlo da Modifica dati.",
        strategyReachedMayor: "Possiedi {total} terreni: superi il riferimento inserito ({ref}). Il dato resta salvato, puoi aggiornarlo da Modifica dati.",
        strategyReachedNext: "Come prossimo passo, la priorità più efficiente adesso è: {priority}.",
        strategyLandsExplain: "Per arrivare a {target} terreni servono ancora {remaining} terreni (~{ab} AB). Tempo stimato: {time}.",
        strategyMayorExplain: "Per superare il riferimento attuale servono ancora {remaining} terreni.",
        strategyMayorCost: "Costo stimato: ~{ab} AB. Tempo stimato: {time}.",
        strategyMayorNote: "Il riferimento è il numero inserito in Modifica dati: l'app non conosce la città né il Mayor e non usa dati esterni.",
        strategyCrossings: "Lungo il percorso attraverserai {count} soglie boost, fino a x{boost}.",
        strategyCrossingsOne: "Lungo il percorso attraverserai 1 soglia boost (x{boost}).",
        strategyPathDeadZoneInside: "Zona morta: oltre i {cap} terreni il boost scende da x{from} a x{to} e fino a {recovery} terreni la rendita resta sotto quella che avresti a {cap}. Il traguardo ({target}) cade in questo intervallo.",
        strategyPathDeadZoneCross: "Lungo il percorso c'è una zona morta: oltre i {cap} terreni il boost scende da x{from} a x{to}. Conviene fermarsi a {cap}, accumulare AB e saltare direttamente a {recovery} terreni."

    },

    en: {

        appName: "AE Companion",
        tagline: "Track • Plan • Conquer",

        lands: "Lands",
        income: "Income",
        today: "TODAY",
        month: "MONTH",
        year: "YEAR",

        boostActive: "Active boost x{mult} (+{percent}%)",
        boostCompare: "Without boost you'd earn {base}/day instead of {boosted}",

        strategy: "Strategy",
        landsLabel: "Lands",
        costLabel: "Cost",
        abPerDay: "AB/day",
        timeLabel: "Time",
        nextGoal: "Next goal",

        progressText: "{total} / {next} lands • {remaining} to go",
        progressTextLast: "{total} lands • Last breakpoint",

        day: "day",
        days: "days",
        week: "week",
        weeks: "weeks",
        durationMonth: "month",
        durationMonths: "months",
        durationYear: "year",
        durationYears: "years",

        tips: "Tips",
        tipNoData: "Enter your lands from the Edit data panel to get personalized tips.",
        tipAccumulate: "Right now buying lands or badges wouldn't meaningfully increase your income: it's worth accumulating AB before spending.",
        tipRecommendLand: "Lands are the better move right now: every {abCost} AB invested gets you about {gainFormatted} more daily income — more efficient than badges at the moment. You can afford it: {timeText}.",
        tipRecommendBadge: "The passport is the better move right now: {abNeeded} AB gets you to the badge threshold that unlocks the +{percent}% bonus, about {gainFormatted} more daily income — more efficient than lands at the moment. You can afford it: {timeText}.",
        tipGoalIncomeReached: "You've already reached your income goal ({targetFormatted}/day)! You can set a more ambitious one from the Edit data panel.",
        tipGoalIncomeGap: "You need about {gapFormatted}/day more to reach {targetFormatted}/day. At the current most efficient pace, that's about {abNeeded} AB (~{daysText}).",
        tipGoalLandsReached: "You've already reached your goal of {target} lands! Set a new one from the Edit data panel to keep tracking your progress.",
        tipGoalLandsGap: "You need {remaining} more lands to reach {target} (~{abNeeded} AB): about {daysText} at your current pace.",
        tipBoostUrgent: "Heads up: only {remaining} more lands before your boost drops from x{current} to x{next}. You can afford it: {timeText} — buy as soon as you can to stay in the high-yield bracket longer.",
        tipDeadZoneWarning: "Dead zone ahead: past {cap} lands your boost drops from x{current} to x{next}, and your income would temporarily go down. It's better to stop at {cap} and save up to jump straight to {recoveryLands} lands in one go, where income overtakes your current level again. You can get there: {timeText}.",
        breakpointWarningInline: "Past {cap} lands the boost drops to x{next} (currently x{current}): it's better to stop here and jump straight to {recoveryLands} lands to avoid losing income.",
        tipBoostRelaxed: "You still have {remaining} lands of margin before your boost drops to x{next}: no rush, take your time accumulating AB.",
        tipLastBreakpoint: "You've reached the last available breakpoint: your boost is now fixed no matter how many more lands you buy.",
        tipRarity: "The rarity of each land you buy is assigned randomly: you have about a {legendaryOdds}% chance of getting a Legendary, which earns {mult}x a Common one at the same cost ({cost} AB). You can't choose the rarity, but the more lands you buy, the more chances you get a valuable one.",
        tipMayorStrategy: "Becoming mayor requires owning more lands than anyone else in that specific city: before buying lands everywhere, consider focusing on a city with few active players, where overtaking the current mayor costs less.",
        badgeBonusInfo: "Passport bonus: +{percent}% ({badges} badges)",
        perSecondIncome: "Income per second: {value}",

        assistantGreeting: "Hi! Ask me anything about your situation — e.g. \"what should I buy?\", \"how far am I from my goal?\", \"how many badges do I need?\".",
        assistantHelp: "I can help with: boost thresholds, what's worth buying right now, your goal, how much you earn, mayor, missing badges, the Super Rent Boost, your AB balance, your lands, and how to earn more AB. Try asking in your own words!",
        assistantIncomeSummary: "Right now you're earning about {daily} per day, {monthly} per month, {yearly} per year (boost included).",
        tipBadgeMaxAssistant: "You already have the maximum passport bonus (+{percent}%): your badge count is already optimal.",
        assistantBadgeProgress: "You need {remaining} more badges to go from +{current}% to +{percent}%: every extra badge permanently boosts your income.",
        assistantSRB: "Rough estimate: during one day of Super Rent Boost (×50) your profile's income would be about {value} per day. It only applies while the event is active; duration and frequency are not guaranteed. Assumptions: badge bonus included, regular boost not added on top of ×50 (stacking is not officially confirmed). This is an estimate, not guaranteed earnings.",
        assistantCurrencyNote: "Amounts in {currency}: indicative conversion of the USD rent (1 USD = {rate} {currency}, rate of {date}), not the rent actually paid by the game.",
        assistantCurrencyNoteProvisional: "Amounts in {currency}: indicative conversion with a PROVISIONAL rate, dated in the future ({date}) and not confirmed as up to date (1 USD = {rate} {currency}), not the rent actually paid by the game.",
        assistantCurrencyNoteStale: "Amounts in {currency}: indicative conversion with an OUT-OF-DATE rate (1 USD = {rate} {currency}, rate of {date}), not the rent actually paid by the game.",
        assistantCurrencyNoteMissing: "The {currency} exchange rate is not available right now: amounts were not converted and are shown as “—”. Try again later or pick another currency.",
        assistantSRBRange: "Central estimate for one day of Super Rent Boost (×50): {value} per day. Theoretical range: {low}–{high} per day. The range reflects the unknown order in which parcels were acquired (the app keeps quantities per rarity, not the history). The central estimate distributes rarities proportionally; the endpoints are theoretical scenarios, not guaranteed outcomes nor a statistical interval. Assumptions: you own {total} parcels, ×50 applies to the first {limit} and the other {rest} earn at the regular ×{boost} boost (active 24 hours a day); badge bonus included; regular boost not added on top of ×50. This is an estimate, not guaranteed earnings.",
        assistantSRBSplit: "You own {total} parcels: ×50 applies to the first {limit}, the other {rest} earn at the regular ×{boost} boost.",
        assistantEventAmbiguous: "It isn't clear which event you mean, so I won't estimate any amount. If you mean the Super Rent Boost (×50), ask me something like “What would I earn during SRB?” or “What would I earn with 200,000 parcels and 15 badges during SRB?”. If you mean another event or AB, please say so.",
        assistantSRBNeedData: "To estimate the Super Rent Boost I need a number of parcels greater than zero, and your profile has none. I don't want to make up data: ask me something like “What would I earn with 200,000 parcels and 15 badges during SRB?” or enter your parcels in the Edit data panel.",
        assistantSRBBadgesProfile: " (from your profile)",
        assistantSRBRarityOdds: "Rarities distributed according to the assignment odds used by the app (common {common}%, rare {rare}%, epic {epic}%, legendary {legendary}%): this is a model assumption, not your real distribution.",
        assistantSRBRarityScaled: "Rarities distributed in proportion to those in your profile (proportionality assumption).",
        assistantSRBRarityExtended: "Your profile's parcels are kept; the {extra} additional ones are distributed according to the assignment odds used by the app (common {common}%, rare {rare}%, epic {epic}%, legendary {legendary}%): this is a model assumption, not the real distribution you would have.",
        assistantSRBRaritySaved: "Rarities of the parcels in your profile.",
        assistantSRBHypo: "Hypothetical scenario (your saved profile is not changed): {lands} parcels and {badges} badges{badgeSrc}. {rarity} Rough estimate for one day of Super Rent Boost (×50): about {value} per day. It only applies while the event is active; duration and frequency are not guaranteed. Assumptions: badge bonus included, regular boost not added on top of ×50 (stacking is not officially confirmed). This is an estimate, not guaranteed earnings.",
        assistantSRBHypoSplit: "With {total} parcels, ×50 applies to the first {limit}; the other {rest} earn at the regular ×{boost} boost.",
        assistantSRBHypoRange: "Hypothetical scenario (your saved profile is not changed): {lands} parcels and {badges} badges{badgeSrc}. {rarity} Central estimate for one day of Super Rent Boost (×50): {value} per day. Theoretical range: {low}–{high} per day. The range reflects the unknown order in which parcels were acquired; the central estimate distributes rarities proportionally and the endpoints are theoretical scenarios, not a statistical interval nor a guarantee. Assumptions: ×50 applies to the first {limit} parcels and the other {rest} earn at the regular ×{boost} boost (active 24 hours a day); badge bonus included; regular boost not added on top of ×50. This is an estimate, not guaranteed earnings.",
        assistantABBalance: "You currently have {balance} AB available (the savings you entered in the ✏️ panel).",
        assistantLandsBreakdown: "You own {total} lands in total: {common} Common, {rare} Rare, {epic} Epic, {legendary} Legendary.",
        assistantABSources: "The main AB sources are: Arcade, mini-games (Golf, Warship, Bowling, Racer, Fishing), rent conversion, surveys, and the Super Rent Boost during events. Check the \"How to earn more AB\" card for details.",
        assistantWhatIfBadge: "With {badges} badges (same lands as now) your passport bonus would rise to +{percent}%: income would become about {daily}/day, {monthly}/month, {yearly}/year (boost included) — today you're at {currentDaily}/day.",
        assistantWhatIfLands: "With {lands} lands your boost would be x{boost} and income would rise to about {daily}/day — today you're at {currentDaily}/day. This is an estimate: the rarity of lands you don't own yet is randomly assigned.",
        assistantFallback: "I'm not sure I understood. Try asking me something like: \"what should I buy?\", \"how far am I from my goal?\", \"how much do I earn?\", or type \"help\" for the full list.",
        assistantTitle: "Assistant",
        assistantDisclaimer: "Recognizes the type of question and answers with real calculations on your data — not a general-purpose AI.",
        assistantPlaceholder: "Type a question...",
        suggestionBuy: "What should I buy?",
        suggestionGoal: "How far am I from my goal?",
        suggestionIncome: "How much do I earn?",
        send: "Send",
        srbBoxTitle: "With Super Rent Boost active (x50)",
        srbBoxNote: "Supplementary daily estimate, not included in the income above: it only applies during the event. Event duration and frequency are not guaranteed, so the app does not estimate monthly earnings.",
        srbRangeNote: "The range reflects the unknown order in which parcels were acquired: the app keeps quantities per rarity, not the history. The central estimate distributes rarities proportionally between the parcels within and beyond the limit; the endpoints are theoretical scenarios, not a statistical confidence interval and not a guarantee of earnings.",
        srbRangeLine: "Theoretical range: {low}–{high} / day (the figure above is the central estimate)",

        settingsTitleEdit: "Edit data",
        settingsTitleOnboarding: "Welcome!",
        settingsIntro: "Enter your name and starting data. It will be saved on this device.",
        nameLabel: "Name",
        currencyLabel: "Currency",
        currencyOptionEUR: "Euro (€)",
        currencyOptionUSD: "US dollar ($)",
        currencySettingNote: "Currency is independent from language. Your data stays saved in dollars; only how it is displayed changes, and the exchange rate updates itself.",
        fxNoteOk: "Amounts in {currency} converted from the USD rent using the rate of {date}: 1 USD = {rate} {currency} (source: {source}). Indicative estimates, not the rent actually paid by the game.",
        fxNoteStale: "Exchange rate NOT up to date: last valid data from {date} (1 USD = {rate} {currency}, source: {source}). It could not be refreshed; {currency} amounts are indicative.",
        fxNoteFutureDate: "The {currency} exchange rate received is dated in the future ({date}) and was not used: amounts are shown as “—”. Try again later or pick another currency.",
        fxNoteProvisional: "PROVISIONAL exchange rate: the rate date ({date}) is in the future and is not confirmed as up to date (1 USD = {rate} {currency}, source: {source}). {currency} amounts are indicative.",
        fxNoteLoading: "Updating the {currency} exchange rate: amounts appear as soon as the rate is available.",
        fxNoteUnavailable: "The {currency} exchange rate is not available (no network or invalid response, and no saved rate): amounts are not converted and are shown as “—”. Try again later or pick another currency.",
        fxNoteUnsupported: "The exchange-rate source ({source}) does not provide {currency}: amounts cannot be shown in this currency and appear as “—”. Pick another currency.",
        fxTargetNeedsRate: "The {currency} exchange rate is not available: I cannot convert the target you typed. Leave the field unchanged or pick USD.",
        countrySuggestionRegion: "Browser suggestion: {group}. It is based on your browser language/region, not on your location.",
        countrySuggestionLanguage: "Weak suggestion from your browser language: {group}. It does not tell where you live.",
        countrySuggestionNone: "I can't suggest a group: please choose your country from the list.",
        countrySuggestionUnconfirmed: "Not confirmed yet: until you confirm it, calculations use this provisional value.",
        countrySuggestionPending: "Will be saved when you press Save.",
        countrySuggestionConfirm: "Confirm suggestion",
        countryChoosePlaceholder: "— Choose your country —",
        srbAssumptions: "Assumptions of this estimate: base rent with badge bonus × 50 for the first 150,000 parcels (limit stated by the official Help Center); parcels beyond the limit earn at the regular boost of their tier. The regular boost is not added on top of × 50 (whether the multipliers stack is not confirmed by a verified official source). It is not guaranteed income nor an official calculation.",
        srbLimitNote: "You own {total} parcels: × 50 is applied to {srb} parcels and the regular × {boost} boost to {rest} parcels.",
        dailyEstimateWarning: "Daily, monthly and yearly estimates assume the regular boost is active 24 hours a day. In the game each ad activates the boost for 1 hour (up to 6 ads stacked), so real income can be lower. These are indicative estimates, not guaranteed earnings.",
        assistantNumberInvalid: "I can't use that number (\"{raw}\"): write it as a positive whole number, for example 1014 or 1,014.",
        assistantNumberAmbiguous: "The number \"{raw}\" is ambiguous: do you mean {value}? Rewrite it without separators (e.g. {value}) to confirm.",
        assistantWhatIfBoth: "With {lands} lands and {badges} badges your boost would be x{boost} and your passport bonus +{percent}%: income would rise to about {daily}/day — today you're at {currentDaily}/day. This is an estimate: the rarity of lands you don't own yet is randomly assigned.",
        countryLabel: "Country",
        sectionLands: "Lands",
        sectionGoal: "Your goal",
        goalEfficiency: "Maximize overall efficiency",
        goalIncome: "Reach a specific income",
        goalLands: "Reach a number of lands",
        goalMayor: "Become mayor of a city",
        goalIncomeTargetLabel: "Target daily income",
        goalIncomeBoostedLabel: "Include ad boost in the calculation",
        goalLandsTargetLabel: "Target number of lands",
        sectionOther: "Other data",
        badgeLabel: "Badges",
        mayorTargetLabel: "Mayor goal",
        dailyABLabel: "AB earned per day",
        abBalanceLabel: "AB available now (savings)",
        abAvailableNow: "you can do it right now with the AB you already have saved",
        sectionPasses: "Your active passes",
        passBadgeExplorerAlt: "Explorer Pass active",
        passBadgeMissionAlt: "Mission Pass active",
        explorerPassLabel: "Explorer Pass (Atlas Explorer Club)",
        missionPassLabel: "Mission Pass (monthly challenges)",
        tipExplorerPassSuggest: "The Explorer Pass (Atlas Explorer Club, ~{cost}/month) roughly increases your daily AB pace and extends the ad boost: if you want to speed up a lot, it might be worth it — but it's a real expense, weigh it against your budget.",
        tipMissionPassSuggest: "The Mission Pass (~{cost}/month) unlocks extra premium rewards in monthly challenges (AB, diamonds, Legendary land upgrade): useful if you already complete the free challenges regularly.",
        tipPassesActive: "You already have the Explorer Pass and/or Mission Pass active: remember these are real recurring costs, factor them in when weighing the value of your in-game investments.",
        cancel: "Cancel",
        save: "Save",

        installIOS: "Add AE Companion to your Home Screen: tap Share (□↑) then \"Add to Home Screen\"",
        installAndroid: "Install AE Companion on your device for quicker access",
        installAction: "Install",

        abTipsTitle: "How to earn more AB",
        abTipsDisclaimer: "Indicative values based on community experience, not official data: they may vary.",
        abTipArcade: "Arcade: 1 to 340 AB per game, depending on your level and the game offered. If available, the Arcade mission also gives reward points on a scale from 5-60 AB (free) to 25-260 AB (with Mission Pass).",
        abTipMinigames: "Available mini-games: Atlas Golf, Atlas Warship, Atlas Bowling, Atlas Racer, Atlas Fishing — another AB source besides Arcade.",
        abTipRentConversion: "Rent conversion: $1 of virtual rent = 25 AB (fixed rate, always in US dollars). The currency shown in the app does not change the AB you receive.",
        abTipSurveyBoost: "Survey boost: increases the AB earned by completing surveys in the Earn section.",
        abTipSuperRentBoost: "Super Rent Boost (SRB): during the event rent accrues up to 50x faster (duration and frequency are not guaranteed) — plan your land purchases ahead of this event to make the most of it.",

        aboutTitle: "What is AE Companion",
        aboutPositioning: "Atlas Earth Calculator, Portfolio Tracker & Strategy Companion",
        aboutText: "AE Companion is a free, independent tool for Atlas Earth players: it calculates your parcel income using your country's boost tiers, tracks rarities, badges and your Mayor goal, and suggests a strategy based on your data.",
        aboutItem1: "Daily, monthly and yearly income, with and without boost",
        aboutItem2: "Boost tiers by country and \"dead zone\" warnings",
        aboutItem3: "AB planning, including Explorer Club",
        aboutItem4: "Assistant and strategy based on your goal",
        aboutStart: "To start, tap the pencil at the top and enter your parcels, badges and goal. Your data stays saved on this device.",
        aboutDisclaimer: "Independent project: not affiliated with, sponsored by or endorsed by Atlas Reality or Atlas Earth. Results are estimates.",
        footerGuides: "Guides",
        footerAbout: "About",
        footerPrivacy: "Privacy",

        createdBy: "Created by",
        igCta: "Requests or feedback? Message me on Instagram",
        coffeeCta: "Find this useful? Buy me a coffee",
        lastUpdate: "Last update",
        lastUpdateDate: "October 9, 2026",
        metaTitle: "AE Companion – Atlas Earth Calculator & Strategy",
        metaDescription: "Free Atlas Earth companion with parcel tracking, rent and boost calculations, AB planning and personalized strategy tools.",
        withoutBoost: "without boost",
        navHome: "Home",
        navStrategy: "Strategy",
        navTips: "AB Extra",
        shareCardCta: "Track your Atlas Earth progress too",
        shareCardFooter: "Free · No sign-up",
        shareCardShareText: "My Atlas Earth stats, tracked with AE Companion!",
        shareCardFeatureAssistant: "Strategic assistant with real calculations",
        shareCardFeatureStrategy: "Personalized tips based on your data",
        shareCardFeatureCommunity: "Community AB tips, always up to date",

        featureAssistantTitle: "Assistant",
        featureAssistantSub: "Real calculations",
        featureAdviceTitle: "Advice",
        featureAdviceSub: "Based on your data",
        featureTipsTitle: "AB Tips",
        featureTipsSub: "Always up to date",
        countryNoteTitle: "Calculations based on per-country tables (indicative, not yet verified one by one)",
        countryNoteText: "Specific to each country: you can change yours in Edit data.",

        strategyEyebrowGoal: "Goal",
        strategyGoalEfficiency: "Overall efficiency",
        strategyGoalIncome: "Specific income",
        strategyGoalLands: "Number of lands",
        strategyGoalMayor: "Become Mayor",
        strategyDescEfficiency: "Compares lands, badges and boost thresholds to show you the most efficient move right now.",
        strategyDescIncome: "Reach {target} ({mode}).",
        strategyDescIncomeEmpty: "No target income set.",
        strategyDescLands: "Reach {target} lands.",
        strategyDescLandsEmpty: "No target number of lands set.",
        strategyDescMayor: "Beat the Mayor reference of {ref} lands.",
        strategyDescMayorEmpty: "No Mayor reference set.",
        strategyModeBoosted: "with boost",
        strategyModePlain: "without boost",
        strategyStatusActive: "In progress",
        strategyStatusReached: "Goal reached",
        strategyStatusReachedMayor: "Reference beaten",
        strategyStatusMissing: "Missing data",
        strategyActionTitle: "Recommended action",
        strategyNextStepTitle: "Next step",
        strategyEditData: "Edit data",
        strategyNow: "Now",
        strategyPerDay: "/day",
        strategyPriorityLabel: "Current priority",
        strategyPrioLands: "Lands",
        strategyPrioBadges: "Badges",
        strategyPrioAccumulate: "Saving AB",
        strategyHeroEffSub: "Boost x{boost} • {lands} lands • {badges} badges",
        strategyHeroIncomeLabel: "Current income",
        strategyHeroIncomeSub: "Goal: {target} ({mode})",
        strategyHeroLandsLabel: "Lands toward the goal",
        strategyHeroMayorSub: "To beat: {ref} • you need {target}",
        strategyAbLine: "AB available: {balance} • Earning: {daily} AB/day",

        // ----- Explorer Club -----
        explorerTitle: "Explorer Club",
        explorerStatusActive: "Active",
        explorerStatusNotStarted: "Starting soon",
        explorerStatusExpired: "Expired",
        explorerStatusSetup: "Setup needed",
        explorerStart: "Start: {date}",
        explorerDayOf: "Day {day} / {total}",
        explorerDailyLogin: "Daily Login",
        explorerClubReward: "Explorer Club",
        explorerABPerDay: "Automatic AB/day",
        explorerExtra: "Extra Explore",
        explorerExtraIncluded: "Included in the pass",
        explorerExtraNote: "Separate from AB: it is not part of the AB/day calculation.",
        explorerAllConfirmed: "Reward confirmed",
        explorerConfirmedUpTo: "Confirmed up to Day {day}",
        explorerNoneConfirmed: "No reward confirmed yet",
        explorerPendingOne: "1 reward to verify",
        explorerPendingMany: "{count} rewards to verify",
        explorerConfirmOne: "I collected it",
        explorerConfirmAll: "I collected them all",
        explorerFix: "Fix streak",
        explorerAddToBalance: "Add confirmed rewards to my AB balance",
        explorerAddToBalanceHint: "Turn it off if you already updated your balance by hand.",
        explorerFeedbackAdded: "{days} rewards confirmed: {ab} added to your AB balance.",
        explorerFeedbackNotAdded: "{days} rewards confirmed ({ab}): AB balance unchanged.",
        explorerFeedbackRolledBack: "Confirmation corrected: collected AB updated.",
        explorerNextMilestone: "Next milestone: Day {day} in {days} • {ab}",
        explorerMilestoneToday: "Today is a milestone: Day {day} • {ab}",
        explorerSetupTitle: "Set your start date",
        explorerSetupText: "Enter the day your Explorer Club started: the Day and AB/day work themselves out.",
        explorerSetupButton: "Set date",
        explorerNotStartedText: "The pass starts on {date} (in {days}).",
        explorerExpiredText: "The pass expired on {date}: no more rewards are generated. Renew it or turn it off from Edit data.",
        explorerRenew: "New pass",
        explorerStartLabel: "Start date (Day 1)",
        explorerEndLabel: "Pass expiry (optional)",
        explorerSheetStartTitle: "Explorer Club dates",
        explorerFixTitle: "Fix streak",
        explorerFixIntro: "By Atlas Earth rules, if you miss a day the streak restarts from Day 1 and the missed day can't be recovered.",
        explorerFixLastLabel: "Last Day you collected",
        explorerFixApply: "Apply",
        explorerFixBroken: "With this value the streak counts as broken: use \"The streak restarted\" and enter the Day 1 date.",
        explorerFixRestartLabel: "The streak restarted from Day 1 on",
        explorerFixRestart: "Restart from here",
        explorerBalanceBtn: "Update AB balance",
        explorerBalanceTitle: "AB balance",
        explorerBalanceHint: "This is your real in-game balance: change it any time (minigames, missions, Arcade and bonuses are not part of AB/day).",
        explorerSettingsHint: "With Explorer Club active, AB/day come from the ladder: no need to enter them.",
        explorerDateError: "Invalid date.",
        strategyAbLineExplorer: "AB available: {balance} • Automatic AB/day today: {daily}",
        strategyExplorerPending: "{count} unconfirmed rewards are not included in the estimate.",
        strategyExplorerVariable: "Minigames, missions and Arcade are not in the estimate: they count when you update your AB balance.",
        strategyExplorerExpired: "Explorer pass expired: no future rewards in the estimate.",
        strategyExplorerNotStarted: "Explorer Club starts on {date}: rewards enter the estimate from that day.",
        strategyMetricMilestone: "Next milestone",
        strategyMetricABNeeded: "AB needed",
        strategyMetricABEstimate: "Estimated AB",
        strategyMetricABAvailable: "AB available",
        strategyMetricTime: "Estimated time",
        strategyMetricYieldLand: "Yield per land",
        strategyMetricYieldBadge: "Badge tier yield",
        strategyMetricRemaining: "To go",
        strategyMetricProgress: "Progress",
        strategyMetricTarget: "Goal",
        strategyMetricSurplus: "Surplus",
        strategyMetricNextThreshold: "Next threshold",
        strategyMetricToBeat: "To beat",
        strategyMetricLandsNow: "Current lands",
        strategyMetricLandsEstimate: "Estimated lands",
        strategyMetricNextStep: "Next step",
        strategyLastBreakpoint: "None: last breakpoint (x{boost})",
        strategyThresholdValue: "{lands} lands — x{boost}",
        strategyNoThreshold: "No threshold before the goal (boost x{boost})",
        strategyMilestoneBadgeValue: "{badges} badges (+{percent}%)",
        strategyMilestoneBadgeThenLands: "{badges} badges (+{percent}%) → {lands} lands",
        strategyMilestoneLandsDelta: "{lands} lands (+{delta})",
        strategyMilestoneDeadZone: "{lands} lands (out of the dead zone)",
        strategyMilestoneNextMayor: "+{n} lands → {target}",
        strategyProgressTitleEfficiency: "Next milestone",
        strategyProgressTitleIncome: "Progress toward income",
        strategyProgressTitleLands: "Progress toward lands",
        strategyProgressTitleMayor: "Progress toward Mayor",
        strategyProgressBadges: "{badges} / {target} badges • {remaining} to go",
        strategyProgressLands: "{total} / {target} lands • {remaining} to go",
        strategyProgressIncome: "{current} / {target} • {percent}%",
        strategyProgressAB: "{balance} / {needed} AB saved",
        strategyProgressAccumulate: "AB available: {balance}",
        strategyActLands: "Buy lands",
        strategyActBadges: "Aim for badges",
        strategyActAccumulate: "Save AB",
        strategyActDeadZone: "Jump the dead zone in one purchase",
        strategyActDeadZonePlan: "Plan the jump past the dead zone",
        strategyActComplete: "Complete your data",
        strategyActReached: "Goal reached",
        strategyActReachedMayor: "Reference beaten",
        strategyIncomeViaLands: "To reach {target} you need about {lands} more lands (~{ab} AB). Estimated time: {time}. Based on the average expected yield of a land and the boost thresholds you will cross.",
        strategyIncomeViaBadges: "Best to first reach {badges} badges (+{percent}% passport bonus) and then buy about {lands} lands: ~{ab} AB in total, less than lands alone. Estimated time: {time}.",
        strategyIncomeViaBadgesOnly: "Reaching {badges} badges (+{percent}% passport bonus) is enough to hit the goal: ~{ab} AB. Estimated time: {time}.",
        strategyIncomeUnreachable: "With the current data I can't estimate a realistic path to this income.",
        strategyMissingIncome: "Set a target daily income above zero in the Edit data panel.",
        strategyMissingLands: "Set a target number of lands above zero in the Edit data panel.",
        strategyMissingMayor: "This strategy needs the current Mayor's land count to beat: enter it in Edit data (Mayor goal field). The app knows no cities or Mayors, so without it nothing can be estimated.",
        strategyReachedIncome: "You've already reached your target income: {current} out of {target}. The goal stays saved; you can change it in Edit data.",
        strategyReachedLands: "You've already reached your goal: {total} out of {target} lands. The goal stays saved; you can change it in Edit data.",
        strategyReachedMayor: "You own {total} lands: more than the reference you entered ({ref}). The value stays saved; you can update it in Edit data.",
        strategyReachedNext: "As a next step, the most efficient priority right now is: {priority}.",
        strategyLandsExplain: "To reach {target} lands you still need {remaining} lands (~{ab} AB). Estimated time: {time}.",
        strategyMayorExplain: "To beat the current reference you still need {remaining} lands.",
        strategyMayorCost: "Estimated cost: ~{ab} AB. Estimated time: {time}.",
        strategyMayorNote: "The reference is the number you entered in Edit data: the app doesn't know the city or the Mayor and uses no external data.",
        strategyCrossings: "Along the way you will cross {count} boost thresholds, up to x{boost}.",
        strategyCrossingsOne: "Along the way you will cross 1 boost threshold (x{boost}).",
        strategyPathDeadZoneInside: "Dead zone: beyond {cap} lands the boost drops from x{from} to x{to}, and until {recovery} lands your income stays below what you'd have at {cap}. Your target ({target}) falls in that range.",
        strategyPathDeadZoneCross: "There is a dead zone on the way: beyond {cap} lands the boost drops from x{from} to x{to}. Best to stop at {cap}, save AB and jump straight to {recovery} lands."

    }

};

let currentLang = "it";

// Lingua iniziale (v0.9): lingua salvata valida; altrimenti quella decisa dalla migrazione
// (prefs.js: utenti esistenti = quella che vedevano prima, nuovi utenti = inglese).
// La lingua del browser NON decide piu' la lingua dei nuovi utenti e la valuta non c'entra.
function detectLanguage() {

    let saved = null;

    try { saved = localStorage.getItem(I18N_KEY); } catch (e) { /* storage non disponibile */ }

    if (saved && translations[saved]) return saved;

    if (typeof prefsMigrationResult !== "undefined" && prefsMigrationResult &&
        translations[prefsMigrationResult.lang]) return prefsMigrationResult.lang;

    return "en";

}

function getCurrentLanguage() {

    return currentLang;

}

function t(key, vars) {

    let str = (translations[currentLang] && translations[currentLang][key])
        || translations.en[key]
        || key;

    if (vars) {

        Object.keys(vars).forEach(function (k) {
            str = str.split("{" + k + "}").join(vars[k]);
        });

    }

    return str;

}

// Formatta le durate in modo leggibile nella lingua corrente.
// Sotto 100 giorni mantiene il formato originale; da 100 in su usa
// equivalenze convenzionali: 1 anno = 365 giorni, 1 mese = 30, 1 settimana = 7.
// La funzione modifica solo la visualizzazione: i calcoli restano in giorni.
function formatDays(n) {

    const value = Number(n);
    if (!Number.isFinite(value)) return "—";

    const total = Math.max(0, Math.floor(value));

    if (total < 100) {
        const unit = total === 1 ? t("day") : t("days");
        return total + " " + unit;
    }

    let remaining = total;
    const units = [
        { size: 365, singular: "durationYear", plural: "durationYears" },
        { size: 30, singular: "durationMonth", plural: "durationMonths" },
        { size: 7, singular: "week", plural: "weeks" },
        { size: 1, singular: "day", plural: "days" }
    ];
    const parts = [];

    units.forEach(function (unit) {
        const amount = Math.floor(remaining / unit.size);
        if (amount > 0) {
            parts.push(amount + " " + t(amount === 1 ? unit.singular : unit.plural));
            remaining %= unit.size;
        }
    });

    if (parts.length <= 1) return parts[0] || ("0 " + t("days"));

    const conjunction = currentLang === "it" ? " e " : " and ";
    return parts.slice(0, -1).join(", ") + conjunction + parts[parts.length - 1];

}

function applyTranslations() {

    document.documentElement.lang = currentLang;

    // Title e meta description seguono la lingua attiva (stessa lingua di <html lang>)
    document.title = t("metaTitle");

    const metaDescriptionEl = document.querySelector('meta[name="description"]');

    if (metaDescriptionEl) metaDescriptionEl.setAttribute("content", t("metaDescription"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {

        el.textContent = t(el.getAttribute("data-i18n"));

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {

        el.placeholder = t(el.getAttribute("data-i18n-placeholder"));

    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {

        btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);

    });

}

function setLanguage(lang) {

    if (!translations[lang]) return;

    currentLang = lang;

    try { localStorage.setItem(I18N_KEY, lang); } catch (e) { /* ignora */ }

    applyTranslations();

    if (typeof populateCountrySelect === "function") populateCountrySelect();

    if (typeof populateCurrencySelect === "function") populateCurrencySelect();

    if (typeof renderDashboard === "function") renderDashboard();

}

currentLang = detectLanguage();
