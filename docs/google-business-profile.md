# Profilo dell'attività su Google (GBP) — contenuti pronti

**Bozza pronta per la pubblicazione su GBP — verifiche del medico in sospeso su telefoni, avvertenza clinica del post, lunghezza descrizione.**

Preparata il 25/10/2026 dai testi del sito così com'è su `main`. Le operazioni sul profilo le fa il medico con l'account salvatoresusino.md@gmail.com; nessuna automazione tocca GBP.

## 1. Nome attività

```
Studio Ecografico Dr. Salvatore Susino
```

Coerente con il sito: `name` del JSON-LD in tutte le pagine, `og:site_name` delle pagine italiane, footer di ogni pagina, title di contatti, prenota, privacy e Come arrivare. Nei title delle pagine esame compare la forma corta "Studio Dr. Susino".

## 2. Categorie

I nomi vanno scelti dal menu di GBP, che può usare spelling leggermente diversi: cercare la voce più vicina.

| Ruolo | Categoria | Perché |
|---|---|---|
| Principale | Radiologo | Specialità reale; categoria che Google associa a "ecografia" nelle ricerche locali. Per uno studio di un solo medico pesa più di una categoria da struttura. |
| Secondaria | Centro di diagnostica per immagini | Copre le ricerche "centro ecografie Pozzallo" e descrive il servizio. |
| Secondaria | Studio medico | Dice che è uno studio privato su appuntamento, non un ospedale. |

Da non usare: Ginecologo, Ostetrica, Centro senologico, Centro di mammografia (esami non offerti), Poliambulatorio, Dentista (descrivono l'ospite, non lo studio).

## 3. Descrizione attività (massimo 750 caratteri)

### Versione istituzionale (747 caratteri)

```
Studio Ecografico Dr. Salvatore Susino, medico chirurgo specialista in Radiologia. Ecografie ed ecocolordoppler su appuntamento a Pozzallo (RG), Via dell'Arno 34, presso Arcobaleno Dentisti. Esami dell'addome, dell'apparato urinario, della tiroide e del collo, muscolo-scheletrici, dei linfonodi, ecografia dell'anca neonatale ed ecocolordoppler vascolari (carotidi, aorta addominale, arterie renali, arti). Ogni esame è eseguito personalmente dal medico radiologo; il referto scritto, con le immagini, è consegnato al termine e spiegato a voce. Onorario unico per ogni esame, con ricevuta valida per la detrazione fiscale. Prenotazione online su studiosusino.it/prenota.html, scegliendo giorno e orario tra quelli disponibili, oppure al telefono.
```

### Versione per il paziente (725 caratteri)

```
Hai bisogno di un'ecografia o di un ecocolordoppler? Nello Studio Ecografico Dr. Salvatore Susino, a Pozzallo in Via dell'Arno 34 (presso Arcobaleno Dentisti), l'esame lo fa direttamente il medico radiologo, con calma e spiegandoti cosa vede. Alla fine esci con il referto scritto e le immagini, senza tornare un'altra volta. Ecografie dell'addome, dei reni e della vescica, della tiroide e del collo, di spalla, ginocchio, anca, gomito, polso e caviglia, dei linfonodi, ecografia dell'anca dei neonati ed ecocolordoppler di carotidi, aorta, arterie renali, gambe e braccia. L'onorario è uno solo per ogni esame. Prenoti online in pochi passaggi su studiosusino.it/prenota.html, vedendo subito i giorni liberi, oppure chiami.
```

GBP non rende cliccabili i link nella descrizione; il sito va comunque nel campo "Sito web".

## 4. Servizi (24 esami del catalogo, nome esatto della pagina | URL)

Sezioni consigliate, come sul sito: Addome, Apparato urinario e urologia, Tiroide e collo, Muscolo-scheletrico, Pediatrica, Vascolare (Doppler), Altro. Prezzo: vuoto oppure 80 € su ciascuno (è l'onorario del sito, non un'offerta).

```
Ecografia addome completo | https://studiosusino.it/ecografia-addome.html
Ecografia addome superiore | https://studiosusino.it/ecografia-addome-superiore.html
Ecografia addome inferiore | https://studiosusino.it/ecografia-addome-inferiore.html
Ecografia apparato urinario | https://studiosusino.it/ecografia-apparato-urinario.html
Ecografia renale | https://studiosusino.it/ecografia-renale.html
Ecografia vescico-prostatica | https://studiosusino.it/ecografia-vescico-prostatica.html
Ecografia scrotale e testicolare | https://studiosusino.it/ecografia-scrotale-testicolare.html
Ecografia tiroide | https://studiosusino.it/ecografia-tiroide.html
Ecografia del collo | https://studiosusino.it/ecografia-collo.html
Ecografia muscolo-scheletrica | https://studiosusino.it/ecografia-muscolo-scheletrica.html
Ecografia spalla | https://studiosusino.it/ecografia-spalla.html
Ecografia ginocchio | https://studiosusino.it/ecografia-ginocchio.html
Ecografia anca | https://studiosusino.it/ecografia-anca.html
Ecografia gomito | https://studiosusino.it/ecografia-gomito.html
Ecografia polso e mano | https://studiosusino.it/ecografia-polso-mano.html
Ecografia caviglia e piede | https://studiosusino.it/ecografia-caviglia-piede.html
Ecografia parti molli | https://studiosusino.it/ecografia-parti-molli.html
Ecografia cute e sottocute | https://studiosusino.it/ecografia-cute-sottocute.html
Ecografia anca neonatale | https://studiosusino.it/ecografia-anca-neonatale.html
Ecografia linfonodi | https://studiosusino.it/ecografia-linfonodi.html
Ecocolordoppler carotidi | https://studiosusino.it/ecocolordoppler-carotidi.html
Ecocolordoppler aorta addominale | https://studiosusino.it/ecocolordoppler-aorta-addominale.html
Ecocolordoppler arterie renali | https://studiosusino.it/ecocolordoppler-arterie-renali.html
Ecocolordoppler arti inferiori | https://studiosusino.it/ecocolordoppler-arti-inferiori.html
Ecocolordoppler arti superiori | https://studiosusino.it/ecocolordoppler-arti-superiori.html
```

## 5. Domande e risposte (6, pubblicate dal titolare)

Testi coerenti con `prenota.html` e `tariffe.html`.

```
D: Serve una preparazione per l'ecografia?
R: Dipende dall'esame. Per l'addome superiore o completo, i reni e gli ecocolordoppler dell'aorta e delle arterie renali serve il digiuno. Per l'addome inferiore e le vie urinarie serve la vescica piena. Per tutti gli altri esami non serve nulla. Le indicazioni per ogni esame sono su studiosusino.it.

D: Devo essere a digiuno?
R: Sì, da 6-8 ore, per l'ecografia dell'addome superiore o completo, l'ecografia renale e gli ecocolordoppler dell'aorta addominale e delle arterie renali. L'acqua è permessa. Per gli altri esami non serve il digiuno.

D: Quando ricevo il referto?
R: Al termine dell'esame. Il referto scritto e le immagini vengono consegnati subito, con la spiegazione a voce di cosa è emerso. Non serve tornare un'altra volta.

D: Quanto costa un'ecografia?
R: L'onorario è di 80 € per ogni esame, ecocolordoppler compresi. Sono compresi il referto, le immagini e la spiegazione. La ricevuta è valida per la detrazione fiscale. Dettagli su studiosusino.it/tariffe.html.

D: Come si prenota?
R: Online su studiosusino.it/prenota.html: scegli l'esame, poi il giorno e l'orario tra quelli liberi. Oppure per telefono al 351 374 6102. Non serve l'impegnativa: se hai la richiesta del medico e gli esami precedenti, portali con te.

D: Quanto si aspetta per avere l'appuntamento?
R: Lo vedi subito dalla prenotazione online, che mostra i giorni e gli orari davvero liberi a partire dal primo disponibile. Si riceve su appuntamento dal lunedì al venerdì.
```

## 6. Primo post (827 caratteri, un solo link)

Tipo: "Novità" o "Aggiornamento". Foto: una foto reale dell'ecografo, non stock.

**DA VERIFICARE (medico):** l'elenco degli organi e la frase "L'acqua è permessa" sono ricavati dalla pagina dell'addome ma non scritti lì in questa forma.

```
Come prepararsi all'ecografia dell'addome completo

L'ecografia dell'addome completo controlla fegato, colecisti, pancreas, milza, reni, aorta addominale e vescica. Per vedere bene questi organi serve una preparazione semplice:

• Digiuno da 6-8 ore: niente cibo prima dell'esame. L'acqua è permessa.
• Niente vescica piena: per l'addome completo non serve bere di più.
• Porta con te la richiesta del medico, se ce l'hai, e gli esami precedenti: aiutano il confronto.
• Vestiti comodi: basta scoprire l'addome.

L'esame dura in genere 15-30 minuti. Non fa male e non usa radiazioni. Al termine ricevi il referto scritto con le immagini e la spiegazione a voce di cosa è emerso.

Nel dubbio sulla tua preparazione, chiama prima dell'appuntamento.

Tutte le informazioni sull'esame: https://studiosusino.it/ecografia-addome.html
```

## 7. Orari e dati

```
Indirizzo: Via dell'Arno, 34 — 97016 Pozzallo (RG)
Orari: lunedì–venerdì 9:00–12:30 e 15:00–19:00; sabato e domenica chiuso
Telefono principale: +39 351 374 6102 (lo 0932 954441 non si usa più, dicembre 2026)
Email: salvatoresusino.md@gmail.com
Sito web: https://studiosusino.it/
Link appuntamenti: https://studiosusino.it/prenota.html
Attributi: su appuntamento; identificazione all'ingresso "presso Arcobaleno Dentisti"
```

Note:
- PEC e partita IVA non compaiono sul sito. GBP non li chiede; per la verifica dell'attività Google può chiedere un documento con partita IVA e indirizzo.
- Nel campo indirizzo non scrivere "c/o Arcobaleno Dentisti": Google rifiuta gli indirizzi con nomi di altre attività. Il riferimento va nella descrizione e nelle foto.
- Non impostare "Area servita" se si riceve solo in sede.
- Se cambiano orari, telefoni o indirizzo, aggiornare anche il sito (`scripts/dati-strutturati-studio.js`, testo delle pagine) nella stessa occasione.

## 8. Foto minime (solo foto reali, niente stock né AI, nessun volto di pazienti)

| Foto | Cosa inquadrare | Didascalia suggerita |
|---|---|---|
| 1. Ingresso | Portone di Via dell'Arno 34 con l'insegna di Arcobaleno Dentisti e il numero civico, di giorno | Ingresso in Via dell'Arno 34: lo studio ecografico è presso Arcobaleno Dentisti |
| 2. Targa | Targa con il nome dello studio o del medico; se manca, "da far fare" | Studio Ecografico Dr. Salvatore Susino |
| 3. Stanza dell'ecografia | Lettino ed ecografo insieme, luce naturale, nessuna persona | La stanza dove si eseguono le ecografie |
| 4. Ecografo | Primo piano con le sonde, schermo spento o schermata iniziale, mai immagini di pazienti | L'ecografo dello studio |
| 5. Sala d'attesa | Sedute e reception, senza persone | La sala d'attesa |
| 6. Il medico | In camice, nella stanza dell'ecografia o davanti all'ingresso | Dr. Salvatore Susino, medico radiologo |

La foto dell'ingresso serve anche per la pagina Come arrivare: file `images/ingresso-arcobaleno-dentisti.jpg` (istruzioni nel commento di `come-arrivare.html`). Copertina della scheda: la stanza dell'ecografia. Logo: `images/logo-mark.png`.

## 9. Da fare sul profilo Google (checklist del medico)

- [ ] Aprire business.google.com con l'account salvatoresusino.md@gmail.com e selezionare la scheda dello studio (place ID `ChIJkV7oUY2NERMRBRtfNdC-_Oo`).
- [ ] Leggere prima gli avvisi in alto nella scheda (sospensione, verifica, "attività chiusa", contenuti rifiutati) e risolverli, se presenti.
- [ ] Informazioni: incollare nome (§1), categorie (§2), una delle due descrizioni (§3) dopo le tre verifiche in sospeso, indirizzo, orari, telefoni, email, sito e link appuntamenti (§7).
- [ ] Servizi: creare le sezioni e incollare i 24 esami con il nome esatto (§4); il link alla pagina va nel campo descrizione del servizio.
- [ ] Foto: caricare le 6 foto reali (§8) con le didascalie; impostare copertina e logo.
- [ ] Post: pubblicare il primo post (§6) dopo la verifica clinica, con la foto dell'ecografo.
- [ ] Recensioni: rispondere a quelle già presenti, in modo breve e cortese, senza citare l'esame fatto né altri dati clinici, anche se li scrive il paziente.
- [ ] Domande e risposte: pubblicare le 6 domande (§5) e rispondere con lo stesso account.
- [ ] Controllare che la scheda non abbia categorie o servizi che suggeriscono mammella, ginecologia o ostetricia.
- [ ] Dopo la pubblicazione: cercare su Google "ecografia Pozzallo" e "Studio Ecografico Susino" e verificare che la scheda compaia con nome, orari e sito corretti.
