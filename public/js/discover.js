// XXV Hub — «Scopri XXV Hub»: catalogo completo delle funzioni e tour guidato interattivo.
// Si carica dopo app.js ed è autonomo (il codice di app.js sta in un blocco, le sue costanti non si vedono da qui).
// Il tour parte da solo al primo accesso (dopo login o registrazione, appena non ci sono
// altre finestre aperte) e si può rifare in qualsiasi momento da Profilo → Scopri XXV Hub.

(function(){
// app.js tiene il suo codice in un blocco: qui servono aiutanti propri
const $=id=>document.getElementById(id);
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const logged=()=>{try{return !!localStorage.getItem("ssh-cvuserid")}catch(e){return false}};
const IC={ // icone delle categorie (tratti stile Lucide)
  oggi:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  sett:'<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M9 4.5v15M15 4.5v15"/>',
  agenda:'<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
  voti:'<path d="M5 20V12M10 20V6M15 20v-9M20 20V9"/>',
  reg:'<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  chat:'<path d="M21 11.5a8.4 8.4 0 0 1-9.8 8.3A9 9 0 0 1 7 19l-4 1.3L4.3 16A8.4 8.4 0 1 1 21 11.5Z"/>',
  prof:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  sec:'<path d="M12 3 5 6v5c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
  fam:'<circle cx="8.5" cy="7" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M2.5 19.5c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6M14.6 19.5c.2-2.6 1.4-4.1 3.3-4.1 1.9 0 3.4 1.5 3.6 4.1"/>',
  help:'<path d="M3 18v-5a9 9 0 0 1 18 0v5"/><rect x="2.5" y="14" width="4.5" height="6.5" rx="2"/><rect x="17" y="14" width="4.5" height="6.5" rx="2"/>',
  priv:'<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  ux:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/>',
  admin:'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>'
};
// [chiave, titolo, colore, [[funzione, spiegazione, dispositivi?], ...]]
// spiegazione: testo unico oppure {m:telefono, t:tablet, d:computer}; dispositivi: "mtd" (default tutti).
// Nei testi {t}/{T} diventano tocca/clicca e {p}/{P} tieni premuto / tieni premuto il clic.
// Da aggiornare ogni volta che si aggiunge o cambia una funzione.
const FEAT=[
 ["oggi","Oggi","#d9822b",[
  ["Lezione in corso viva","Anello del colore della materia che pulsa, un riflesso di luce che scorre sulla scheda, la pillola «In corso · mancano N min» e una barra che si riempie: tutto si aggiorna da solo ogni 30 secondi, e le ore già finite si attenuano."],
  ["Giorni con verifiche segnati","Nella fila dei giorni (da lunedì a sabato, con «Oggi» e «Domani») un pallino rosso segna quelli con una verifica; sotto, quante materie, a che ora esci e quante verifiche ci sono."],
  ["Cartolina dei giorni senza scuola",{m:"Nei giorni senza scuola (presi dal calendario del liceo) al posto dell'orario c'è una cartolina a tutta larghezza: cielo stellato con colline innevate d'inverno, colori della festa nelle altre; anello con il giorno della pausa (es. «Giorno 3 di 13»), durata, inizio e data del rientro. Toccala e esplodono fiocchi di neve, coriandoli, foglie o scintille dal punto toccato, con l'icona che salta.",t:"Nei giorni senza scuola al posto dell'orario c'è una cartolina: cielo stellato con colline innevate d'inverno, colori della festa nelle altre; anello con il giorno della pausa, durata, inizio e rientro. Toccala e esplodono fiocchi, coriandoli, foglie o scintille dal punto toccato.",d:"Nei giorni senza scuola al posto dell'orario c'è una cartolina: cielo stellato con colline innevate d'inverno, colori della festa nelle altre; anello con il giorno della pausa, durata, inizio e rientro. Passandoci col mouse la luce segue il puntatore e le colline si spostano a strati; cliccando esplodono fiocchi, coriandoli, foglie o scintille."}],
  ["Avviso vacanze a tema","Prima di una vacanza compare il conto alla rovescia vestito a tema: neve e lucine a Natale, coriandoli a Carnevale, foglie in autunno, scintille nelle altre feste. Scegli in Profilo quanto prima vederlo."],
  ["Frequenza intelligente","Il riquadro della frequenza distingue assenze, ritardi e uscite anticipate da giustificare («1 assenza e 2 ritardi da giustificare»)."],
  ["Niente falsi allarmi per il badge","ClasseViva segna assente finché non passi il badge: l'assenza di oggi compare solo dalle 9:30, e mai se quel giorno hai già un ritardo o un'uscita anticipata."],
  ["Ore condivise","Nelle ore doppie (Storia/Filosofia, Italiano/Latino, Latino/Greco, Italiano/Geostoria, Matematica/Fisica) {t} la lezione e scegli quale materia aprire; ognuna ha la sua pagina con voti, media, prossima lezione e prof."],
  ["In arrivo",{m:"Sotto le lezioni i prossimi impegni: {t}ne uno e ti porta in Agenda.",t:"I prossimi impegni sotto le lezioni (in orizzontale in una colonna a destra): {t}ne uno e ti porta in Agenda.",d:"Colonna «In arrivo» a destra con i prossimi impegni: {t}ne uno e ti porta in Agenda."}],
  ["Avvisi di ClasseViva","Se la sincronizzazione ha un problema (per esempio la password di ClasseViva cambiata) compare in cima un avviso con cosa fare."]]],
 ["sett","Settimana","#4a7dd8",[
  ["Orario di tutte le 43 classi","Preso dall'orario ufficiale del Liceo XXV Aprile e ricontrollato ogni mattina sul sito della scuola: se cambia, l'app scarica da sola quello nuovo della tua classe."],
  ["Griglia della settimana",{m:"Il pulsante in alto a destra apre la settimana con l'asse delle ore, le date e una legenda con gli orari; le celle strette mostrano l'abbreviazione e l'icona della materia.",t:"Il pulsante in alto a destra (in orizzontale «Settimana» nella barra in alto) apre la settimana con l'asse delle ore, le date e la legenda degli orari.",d:"«Settimana» nella barra in alto apre la griglia con l'asse delle ore, le date e la legenda degli orari, con il nome intero delle materie."}],
  ["Lezione in corso",{m:"Anello pulsante e un puntino rosso che pulsa accanto al nome della materia, pensato per le celle strette del telefono.",t:"Anello pulsante e una barra sottile sul bordo basso che si riempie, con un puntino rosso dove sei arrivato.",d:"Anello pulsante e una barra sottile sul bordo basso che si riempie, con un puntino rosso dove sei arrivato."}],
  ["Bollini su verifiche e compiti","Le lezioni con una verifica o un compito in programma hanno un bollino, così li vedi già nell'orario; {t} una lezione per orario, prof e impegni collegati."],
  ["Stampa e PDF","Orario stampabile o in PDF con la grafica di XXV Hub, orizzontale o verticale, con anteprima prima di stampare."]]],
 ["agenda","Agenda","#3aa676",[
  ["Tutto in un posto","Verifiche, interrogazioni e compiti arrivano da soli da ClasseViva e, se lo colleghi, da Google Classroom; riconosce le verifiche anche dal testo del prof (verifica, compito in classe, interrogazione, prova...)."],
  ["Elenco o calendario","Selettore in alto: l'elenco dei prossimi impegni oppure il calendario del mese in stile Apple, dove {t} un giorno per vederne impegni e lezioni."],
  ["Aggiungi i tuoi impegni",{m:"Il «+» accanto a Filtra apre un foglio: tipo (verifica, interrogazione, compito), materia, giorno e nota, con suggerimenti rapidi. Per i compiti dati a voce c'è lo stesso «+» in Registro → Compiti.",t:"Il «+» accanto a Filtra (in orizzontale la colonna a destra): tipo, materia, giorno e nota, con suggerimenti rapidi.",d:"Nella colonna a destra: tipo, materia, giorno e nota, con suggerimenti rapidi per la nota."}],
  ["Scelta della data","Calendario con giorni rotondi, oggi in rosso, scorciatoie (Oggi, Domani, Lunedì, +7 giorni) e pallini sui giorni che hanno già impegni."],
  ["Stellina e filtri","Stellina per tenere in evidenza gli impegni importanti; «Filtra» per materia e tipo, con l'ordine che preferisci e il numero di filtri attivi sul pulsante."],
  ["Testo del prof in evidenza","{T} un impegno: il testo scritto dal prof su ClasseViva o Classroom è in un riquadro grande colorato come la materia, ed è copiabile."],
  ["Vacanze e festività animate","In fondo al calendario le vacanze del liceo con il conto alla rovescia; ogni festa ha la sua icona animata (cappello di Babbo Natale, calza della Befana, maschera di Carnevale, uovo di Pasqua, tricolore, campana del Patrono)."],
  ["Esporta nel calendario",{m:"Esporta l'agenda (anche con vacanze e festività) in un file .ics e importalo nel Calendario di iPhone o Android, con la guida passo passo per ognuno.",t:"Esporta l'agenda (anche con vacanze e festività) in un file .ics per il calendario di iPad o Android, con la guida passo passo.",d:"Esporta l'agenda (anche con vacanze e festività) in un file .ics da importare nel calendario del computer, con la guida passo passo."}],
  ["Periodi automatici","Trimestre fino al 31 dicembre, pentamestre dal 1 gennaio: ogni voto finisce da solo nel periodo giusto, niente date da impostare."]]],
 ["voti","Voti","#7a5cd6",[
  ["Cerchio della media animato","{T} il cerchio della media (generale o di una materia): rimbalza, fa un'onda, si ridisegna e il voto riconta da zero."],
  ["Andamento",{m:"Prima il selettore Andamento/Consigli/Pagella, poi il periodo (trimestre, pentamestre, tutto l'anno) e la ricerca: medie per materia e voti uno per uno, colorati dal rosso al verde scuro (da 8 in su).",t:"Selettori del periodo e della sezione, ricerca e filtri: medie per materia e voti uno per uno, colorati dal rosso al verde scuro (da 8 in su).",d:"Selettori del periodo e della sezione affiancati, ricerca e filtri: medie per materia e voti uno per uno, colorati dal rosso al verde scuro (da 8 in su)."}],
  ["Periodi che non sono ancora iniziati","Finché il pentamestre non comincia, il suo pulsante è attenuato con un lucchetto; {t}lo e un avviso ti dice da quando parte (anche la lente di vetro non ci si ferma sopra)."],
  ["Grafico dell'andamento",{m:"Voti nel tempo con la media progressiva; {t} un punto per i dettagli del voto.",t:"Voti nel tempo con la media progressiva; {t} un punto per i dettagli del voto.",d:"Voti nel tempo con la media progressiva; passa con il mouse sui punti per i dettagli del voto."}],
  ["Commento dell'intelligenza artificiale","Sotto la media un commento breve su come stai andando, scritto in automatico e aggiornato quando arrivano voti nuovi."],
  ["Consigli","Analisi fatta sul dispositivo: materie da recuperare (sotto il 6), medie in calo o in crescita confrontando gli ultimi voti, il tuo punto di forza e le verifiche dei prossimi 7 giorni."],
  ["Pagella simulata","Medie arrotondate materia per materia come in pagella e la media in pagella accanto a quella reale."],
  ["Voti da assegnare","Se un voto di un'ora condivisa non dice la materia, l'app ti chiede di assegnarlo; puoi anche rimandare. Se sbagli, sotto il voto c'è «Sposta in…» per metterlo nell'altra materia."],
  ["Tutti gli indirizzi","Materie riconosciute per classico, scientifico, scienze applicate e musicale (Latino, Greco, Geostoria, Arte, Tecnologie musicali...), Educazione civica compresa, ognuna con colore e icona."]]],
 ["reg","Registro","#c0563f",[
  ["Assenze, ritardi e uscite anticipate","Ognuno con il suo colore, il motivo, lo stato della giustificazione e quanto tempo fa; filtri per tipo, stato e motivo."],
  ["Frequenza rispetto al limite","Il cerchio della frequenza è verde finché sei lontano dal limite di un terzo di assenze e cambia colore avvicinandoti; sotto, un consiglio su cosa fare (giustificare, parlarne con i prof)."],
  ["Calendario delle assenze","I mesi dell'anno scolastico con i giorni di assenza, ritardo e uscita segnati."],
  ["Lezioni e note","Lo storico degli argomenti spiegati in classe materia per materia e le note del registro, con il testo copiabile."],
  ["Compiti a voce","Accanto ai compiti di ClasseViva e Classroom aggiungi quelli dati a voce, con materia e scadenza facoltative."]]],
 ["chat","Chat con Arco","#c96442",[
  ["Arco, la mascotte","Un arco color mattone come i portici di Portogruaro: sbatte le palpebre, si guarda intorno e saltella mentre pensa alla risposta."],
  ["Sa tutto di te e dell'app","Conosce orario, agenda, voti e medie, assenze, calendario e vacanze, la versione dell'app e lo stato dei tuoi ticket; ti guida passo passo se qualcosa non va."],
  ["Risposte formattate","Grassetto, corsivo, elenchi e titoletti veri al posto degli asterischi, con il testo copiabile."],
  ["Schermata iniziale che sta tutta nello schermo",{m:"Saluto e quattro domande che cambiano ogni volta (anche dai tuoi dati); se lo schermo è piccolo o il testo ingrandito si compatta da sola in più passaggi, fino a mostrare due domande, senza mai dover scorrere.",t:"Saluto e quattro domande che cambiano ogni volta (anche dai tuoi dati), sempre interamente visibili senza scorrere.",d:"Saluto e quattro domande che cambiano ogni volta (anche dai tuoi dati), sempre interamente visibili senza scorrere."}],
  ["Barra di scrittura sempre ferma",{m:"La pagina non scorre mai: scorre solo la conversazione dentro il suo riquadro, con i bordi sfumati. Con la tastiera aperta il riquadro si accorcia fino al bordo della tastiera.",t:"La pagina non scorre mai: scorre solo la conversazione, con i bordi sfumati; la barra si allarga con il testo senza saltare.",d:"La pagina non scorre mai: scorre solo la conversazione, con i bordi sfumati. Invio per mandare il messaggio."}],
  ["Cronologia",{m:"Le chat restano salvate con un titolo scritto in automatico: le ritrovi dall'icona dell'orologio, accanto a «Nuova chat».",t:"Le chat restano salvate con un titolo scritto in automatico: le ritrovi dall'icona dell'orologio (in orizzontale in una colonna a destra).",d:"Colonna «Cronologia» a destra con tutte le chat e il titolo scritto in automatico; «Nuova chat» in alto."}],
  ["Messaggi disponibili","Sotto la barra quanti messaggi ti restano e quando si ricaricano; Arco ricorda i messaggi precedenti della stessa chat."]]],
 ["prof","Profilo e impostazioni","#5f6b7a",[
  ["Immagine del profilo",{m:"Un colore o una foto: la ritagli spostandola e ingrandendola con due dita o con il cursore.",t:"Un colore o una foto: la ritagli spostandola e ingrandendola con due dita o con il cursore.",d:"Un colore o una foto: la ritagli trascinandola e ingrandendola con la rotella del mouse o il cursore."}],
  ["Classe e orario sincronizzati","Scegli la classe con «Conferma»: l'orario si carica da solo e la scelta passa su tutti i tuoi dispositivi, come agenda, compiti, nome e immagine."],
  ["Diviso in pagine",{m:"Come le Impostazioni dell'iPhone: poche voci con il valore accanto (classe, tema, ora dell'ultimo aggiornamento, risposte ai ticket). Toccandone una la pagina entra da destra; si torna con il pulsante di vetro in alto, ritoccando Profilo o, con l'app sulla Home, trascinando dal bordo sinistro.",t:"Come le Impostazioni di iPad: poche voci con il valore accanto; toccandone una si apre la sua pagina e si torna con il pulsante di vetro in alto.",d:"Come le Impostazioni di Sistema del Mac: l'elenco a sinistra e la pagina scelta a destra."}],
  ["Tema","Aspetto → Tema: chiaro, scuro o automatico come il sistema."],
  ["Nativo o Classico",{m:"Aspetto → Stile dell'app: «Nativo» usa elenchi raggruppati, fogli che salgono dal basso e si chiudono trascinandoli giù, e il titolo che sale nella barra mentre scorri; «Classico» è l'aspetto di prima. Si cambia quando vuoi.",t:"Aspetto → Stile dell'app: «Nativo» usa elenchi raggruppati come le app di iPad, «Classico» è l'aspetto di prima.",d:"Aspetto → Stile dell'app: «Nativo» usa elenchi raggruppati e il Profilo a due colonne, «Classico» è l'aspetto di prima."}],
  ["Notifiche a scelta",{m:"Verifiche e interrogazioni, compiti, nuovi voti, nuove circolari, vacanze, ognuna da attivare a parte. Su iPhone funzionano con l'app aggiunta alla Home; se le avevi rifiutate c'è la guida per riattivarle.",t:"Verifiche e interrogazioni, compiti, nuovi voti, nuove circolari, vacanze, ognuna da attivare a parte. Su iPad funzionano con l'app aggiunta alla Home; c'è la guida per riattivarle.",d:"Verifiche e interrogazioni, compiti, nuovi voti, nuove circolari, vacanze, ognuna da attivare a parte, con la guida per riattivarle nel browser."}],
  ["Connessioni","Stato di ClasseViva e Classroom con l'ora dell'ultimo aggiornamento, «Aggiorna tutto ora» e i pulsanti per scollegarli."],
  ["Google Classroom","Lo colleghi in Connessioni con l'account della scuola: compiti e scadenze entrano in Agenda, letti solo dal tuo dispositivo. In alto compare un pulsante solo se dà errore o se i dati sono fermi da più di un giorno."],
  ["Backup",{m:"«Esporta backup» prepara un file con agenda, compiti, note, elementi in evidenza e profilo e apre il foglio Condividi; «Importa backup» lo rilegge e ti dice quanti impegni e compiti contiene prima di ripristinarli.",t:"«Esporta backup» prepara un file con agenda, compiti, note, elementi in evidenza e profilo da salvare o condividere; «Importa backup» lo rilegge e ti dice cosa contiene prima di ripristinarlo.",d:"«Esporta backup» scarica un file con agenda, compiti, note, elementi in evidenza e profilo; «Importa backup» lo rilegge e ti dice cosa contiene prima di ripristinarlo."}],
  ["Funziona anche offline",{m:"Dopo la prima apertura l'app parte anche senza rete, con gli ultimi dati scaricati; un avviso sopra la barra dice che sei offline e sparisce quando torna la connessione. Su Android, tenendo premuta l'icona, vai dritto ad Agenda, Voti o Settimana.",t:"Dopo la prima apertura l'app parte anche senza rete, con gli ultimi dati scaricati; un avviso sopra la barra dice che sei offline e sparisce quando torna la connessione.",d:"Dopo la prima apertura il sito parte anche senza rete, con gli ultimi dati scaricati; un avviso in basso dice che sei offline e sparisce quando torna la connessione."}],
  ["App sulla Home",{m:"Riconosce se usi l'app installata o il sito e ti mostra un avviso in Oggi con la guida per iPhone, Android e Samsung; su Android anche «Installa adesso».",t:"Riconosce se usi l'app installata o il sito e ti mostra la guida per iPad e tablet Android.",d:"Su computer funziona direttamente nel browser; la versione installabile è pensata per telefono e tablet."}]]],
 ["fam","Genitori e tutori","#9a5b36",[
  ["Studente o genitore","Alla registrazione scegli se sei lo studente o un genitore o tutore; le credenziali ClasseViva vengono controllate (quelle da genitore di solito iniziano con G) e, se non corrispondono alla scelta, l'app te lo dice."],
  ["Collegamento automatico","Un genitore o tutore che entra con le proprie credenziali ClasseViva da genitore viene collegato da solo allo studente: non servono codici. Lo studente vede chi è collegato in Profilo → Genitori e tutori, che si apre in una pagina a parte; anche più genitori o tutori insieme."],
  ["Versione per genitori e tutori","Orario, Oggi, agenda, voti e medie, registro e assenze in sola lettura: niente eventi, compiti o elementi in evidenza da aggiungere, niente chat con Arco. La classe è già quella dello studente (con il lucchetto, non si cambia) e Google Classroom non compare. In Agenda c'è «Le tue annotazioni»: note con giorno e materia facoltativi che vede solo il genitore, e ogni verifica o compito ha la sua annotazione privata. Per i voti delle materie accorpate (es. Storia/Filosofia) non serve scegliere la materia: vale quella scelta dallo studente."],
  ["Voti con calma",{m:"Lo studente può far arrivare i nuovi voti a genitori e tutori da 1 a 7 giorni dopo; un interruttore lo accende o lo spegne. I voti non arrivano mai nel weekend (venerdì compreso), in vacanza e alla vigilia, nei giorni speciali e alla vigilia; il ritardo massimo è di 10 giorni. L'anteprima mostra i prossimi 11 giorni a strisce e il giorno di arrivo che pulsa.",t:"Lo studente può far arrivare i nuovi voti a genitori e tutori da 1 a 7 giorni dopo, mai nel weekend, in vacanza o nei giorni speciali (con la vigilia); ritardo massimo 10 giorni. L'anteprima mostra i prossimi 11 giorni e il giorno di arrivo.",d:"Lo studente può far arrivare i nuovi voti a genitori e tutori da 1 a 7 giorni dopo, mai nel weekend, in vacanza o nei giorni speciali (con la vigilia); ritardo massimo 10 giorni. Accanto all'elenco dei genitori, l'anteprima mostra i prossimi 11 giorni e il giorno di arrivo che pulsa."}],
  ["Cosa vedono i genitori","Lo studente sceglie con due interruttori se i genitori e tutori vedono i compiti (di ClasseViva e, se l'ha collegato, di Classroom) e quello che aggiunge a mano in Agenda e Registro. Per il genitore compaiono in sola lettura con l'etichetta «Studente» o «Classroom»."],
  ["Giorni speciali","Compleanni e altre date che si ripetono ogni anno si aggiungono con nome e giorno; insieme agli eventi in evidenza ★ sono giorni in cui (e alla cui vigilia) i voti non arrivano."]]],
 ["sec","Account e sicurezza","#2f7d6d",[
  ["Accesso con email o Google","Account con email e password oppure con Google, collegato a ClasseViva; chi passa da un account a un altro sullo stesso dispositivo non si porta dietro i dati del precedente."],
  ["Credenziali ClasseViva cifrate","Servono solo per scaricare i tuoi dati, sono cifrate sul server e il gestore delle password del telefono non le salva per errore."],
  ["Recupero della password","La reimposti dimostrando di essere tu con le credenziali di ClasseViva; cambiare password o rivedere le credenziali chiede prima di confermare chi sei."],
  ["Sessioni che scadono","L'accesso scade dopo 60 giorni senza usare l'app (al massimo 180), «Esci» lo chiude anche sul server e cambiando password si esce dagli altri dispositivi."],
  ["Dispositivi collegati","Profilo → Account e sicurezza → Dispositivi collegati: l'elenco dei posti dove hai fatto l'accesso, con tipo di dispositivo e ultimo uso; «Esci» ne chiude uno, «Esci da tutti gli altri» lascia collegato solo quello che hai in mano."],
  ["Scarica i miei dati","Profilo → Privacy e dati: un file leggibile con tutto quello che il server conserva sul tuo account, password escluse."],
  ["Protezione delle pagine","Ognuno vede solo i propri dati, salvati cifrati; le pagine eseguono solo il codice dell'app (Content Security Policy rigida)."],
  ["Accesso su invito","XXV Hub può essere aperta solo agli invitati: dopo la registrazione la richiesta resta in attesa finché non viene approvata, con una schermata che si sblocca da sola appena succede (controlla ogni 20 secondi, oppure con «Controlla di nuovo» sotto al pulsante «Esci»); mostra anche sospensioni (con la data di fine) e blocchi."],
  ["Uscita senza tracce","«Esci» cancella dal dispositivo tutto ciò che è tuo (dati di ClasseViva e Classroom, chat con Arco, commenti, foto, note, classe) e ricarica l'app da zero; prima dell'accesso, dietro la schermata sfocata, c'è solo l'orario pubblico di una classe a caso."],
  ["Elimina account","Cancella dal server account, credenziali, sessioni e dati in modo definitivo."]]],
 ["help","Aiuto e assistenza","#3b82c4",[
  ["Tour guidato",{m:"«Inizia il tour» si allarga a coprire lo schermo, l'icona dell'app vola al centro e si accende con anelli e scintille (con una vibrazione leggera), poi si apre come un diaframma e atterra nella scheda di benvenuto. Il tour scurisce lo schermo e illumina una parte dell'app alla volta, spostandosi da solo tra le sezioni e saltando quelle che non ti riguardano; parte al primo accesso e si rifà da qui.",t:"«Inizia il tour» si allarga a coprire lo schermo, l'icona dell'app vola al centro e si accende con anelli e scintille, poi si apre come un diaframma e atterra nella scheda di benvenuto. Il tour scurisce lo schermo e illumina una parte dell'app alla volta, spostandosi da solo tra le sezioni; parte al primo accesso e si rifà da qui.",d:"«Inizia il tour» si allarga a coprire lo schermo, l'icona dell'app vola al centro e si accende con anelli e scintille, poi si apre come un diaframma e atterra nella scheda di benvenuto. Il tour scurisce la pagina e illumina una parte alla volta (frecce e Invio per andare avanti, Esc per uscire); parte al primo accesso e si rifà da qui."}],
  ["Messaggi a tutto schermo","Gli avvisi importanti della scuola o dell'app compaiono una sola volta a tutto schermo appena entri, anche con l'app già aperta, con titolo, testo e colore; se sono più di uno li scorri con «Avanti» e chiudi con «Ho letto»."],
  ["Guida con ricerca","Istruzioni di ogni sezione e soluzioni ai problemi più comuni, con una ricerca che apre le risposte trovate."],
  ["Ticket come una chat","Apri un ticket (problema, idea, privacy o altro) con il conteggio dei caratteri accanto al messaggio, la X o «Annulla» per chiudere; le risposte arrivano in tempo reale, vedi quando l'assistenza sta scrivendo e segui lo stato: Aperto, In lavorazione, Risolto."],
  ["Foto nei ticket","Fino a 3 foto, rimpicciolite prima dell'invio, cifrate e cancellate da sole dopo 30 giorni (7 dopo che il ticket è risolto)."],
  ["Spunte come su WhatsApp","Una spunta grigia inviato, due grigie arrivato, due blu letto."],
  ["Elimina i tuoi messaggi",{m:"Tieni premuto un tuo messaggio e scegli «Elimina»: sparisce per te e al suo posto resta «Messaggio eliminato».",t:"Tieni premuto un tuo messaggio e scegli «Elimina»: sparisce per te e al suo posto resta «Messaggio eliminato».",d:"Clic destro (o tieni premuto) su un tuo messaggio e scegli «Elimina»: sparisce per te e al suo posto resta «Messaggio eliminato»."}],
  ["Avviso delle risposte",{m:"Un pallino sulla scheda Profilo quando arriva una risposta; «I miei ticket» compare accanto ad «Apri un ticket» solo quando ne hai.",t:"Un pallino sulla scheda Profilo quando arriva una risposta; «I miei ticket» compare solo quando ne hai.",d:"Un pallino su Profilo nella barra in alto quando arriva una risposta; «I miei ticket» compare solo quando ne hai."}]]],
 ["priv","Privacy e cookie","#8a6d3b",[
  ["Cookie in due passaggi","Al primo accesso una finestra breve con «Accetta tutti» e «Rifiuta tutti» con lo stesso peso, più «Personalizza» per scegliere categoria per categoria (statistiche anonime e uso delle sezioni); Analytics parte solo dopo il consenso. Da Profilo → Gestisci cookie si apre direttamente sulle preferenze."],
  ["Informativa sempre confermata","Quando l'informativa cambia, a tutti viene chiesto di confermare di nuovo le scelte; la versione completa si legge dentro l'app."]]],
 ["ux","Interfaccia e animazioni","#b0488f",[
  ["Lente di vetro",{m:"Tieni premuto su una scheda o un selettore: l'indicatore diventa una lente di vetro che ingrandisce e piega icone e scritte. Trascinando segue il dito, si allunga con la velocità e al rilascio scivola con una molla sull'opzione più vicina. Il tocco veloce resta un tocco normale.",t:"Tieni premuto su una scheda o un selettore: l'indicatore diventa una lente di vetro che ingrandisce e piega icone e scritte, anche sulla barra in alto in orizzontale. Trascinando segue il dito e si allunga con la velocità; al rilascio scivola sull'opzione più vicina.",d:"La lente di vetro è un effetto pensato per il tocco: con il mouse schede e selettori si usano con un clic, con l'indicatore che scorre fluido."},"mt"],
  ["Interruttori di vetro","Tenendo premuto un interruttore la manopola si allarga e diventa vetro, come su iPhone.","mt"],
  [{m:"Barra che segue lo scorrimento",t:"Barra che segue lo scorrimento",d:"Barra delle schede in alto"},{m:"La barra delle schede in basso si rimpicciolisce gradualmente mentre scorri, con un'animazione a molla come Safari anche scorrendo velocissimo, e si assesta sulla forma più vicina quando ti fermi; l'indicatore la segue senza ritardo.",t:"In verticale la barra in basso si rimpicciolisce mentre scorri con un'animazione a molla; in orizzontale diventa una barra in alto come su computer.",d:"Barra in alto con forme concentriche, ferma mentre le colonne scorrono per conto loro."}],
  ["Indicatore dei selettori","L'indicatore nero scorre insieme alla scritta senza restare indietro, anche cambiando opzione velocemente; con «Riduci movimento» attivo le animazioni diventano più calme."],
  [{m:"Tocchi istantanei",t:"Tocchi istantanei",d:"Clic immediati"},{m:"Pulsanti e schede reagiscono al tocco senza la pausa del browser e senza diventare grigi; anche più tocchi rapidi di fila vengono presi tutti.",t:"Pulsanti e schede reagiscono al tocco senza la pausa del browser e senza diventare grigi; anche più tocchi rapidi di fila vengono presi tutti.",d:"Pulsanti con il loro stato al passaggio del mouse e reazione immediata al clic."}],
  ["Come un'app vera",{m:"Niente selezione del testo tenendo premuto sui pulsanti, ma messaggi, note, appunti, argomenti e testo degli eventi restano copiabili; niente zoom involontario con due dita; lo sfondo dietro una finestra aperta resta fermo; le finestre si aprono lontane dall'ora in alto e dalla barra Home in basso.",t:"Niente selezione del testo tenendo premuto sui pulsanti (i testi utili restano copiabili), niente zoom involontario con due dita o con il trackpad, sfondo fermo dietro le finestre, che si aprono lontane dalla barra di stato.",d:"Colonne che scorrono per conto loro sotto un'intestazione ferma, barre di scorrimento personalizzate (pillola che si ingrossa al passaggio del mouse), uguali in tutte le colonne, la rotella non fa scorrere lo sfondo quando c'è una finestra aperta."}],
  ["Layout per ogni schermo",{m:"Una colonna, barra delle schede in basso alla giusta altezza su ogni iPhone, comandi a portata di pollice.",t:"In verticale come il telefono ma più largo; in orizzontale due colonne e la barra in alto, con la barra di stato di iPad sfocata sotto.",d:"Due colonne, comandi sulla riga del titolo, Profilo su una griglia in cui i blocchi delle due colonne iniziano e finiscono alla stessa altezza, finestre centrate."}],
  ["Pagine vuote illustrate","Ogni sezione vuota ha un'illustrazione animata con il suo colore, alone, ombra e scintille, e una spiegazione di cosa comparirà."],
  ["Messaggi che compaiono morbidi","Messaggi della chat e dei ticket entrano con un'animazione delicata; le conversazioni scorrono da sole fino all'ultimo messaggio quando le apri."],
  ["Aggiornamenti invisibili","I dati si aggiornano in background senza far lampeggiare o ridisegnare la schermata."]]],
 ["admin","Pannello admin","#444",[
  ["Utenti","Elenco degli account con classe, foto, dispositivi e ultimo accesso, filtro per classe, nomi correggibili con storico e password temporanee da cambiare al primo accesso."],
  ["Accesso su invito","Interruttore per aprire l'app a tutti o solo agli invitati, richieste in attesa con Approva/Rifiuta, whitelist e blacklist per email o nome e cognome (anche al contrario, senza badare ad accenti), blacklist a tempo, classi intere abilitate in un tocco, sospensioni da 1 giorno a per sempre con motivo, e chi viene sospeso esce subito da tutti i dispositivi."],
  ["Genitori e tutori",{m:"In Account → «Genitori e tutori»: numeri di studenti, genitori e famiglie collegate, interruttori per registrazione dei genitori, ingresso insieme al figlio, voti con calma, condivisione di compiti e aggiunte e Arco per i genitori; limiti del ritardo, del tetto e dei genitori per studente; elenco dei casi da controllare con «Ricalcola». Nella scheda di ogni utente: ruolo, collegamenti cliccabili e strumenti per ricalcolare, cambiare ruolo, spegnere i voti con calma, consegnare subito i voti trattenuti o scollegare; filtri «Studenti» e «Genitori».",t:"In Account → «Genitori e tutori»: numeri, interruttori (registrazione dei genitori, ingresso col figlio, voti con calma, condivisione, Arco per i genitori), limiti del ritardo e casi da controllare. Nella scheda di ogni utente: collegamenti e strumenti per ricalcolare, cambiare ruolo, spegnere i voti con calma, consegnare subito i voti trattenuti o scollegare.",d:"In Account → «Genitori e tutori»: numeri, interruttori (registrazione dei genitori, ingresso col figlio, voti con calma, condivisione, Arco per i genitori), limiti del ritardo e casi da controllare. Nella scheda laterale di ogni utente: collegamenti cliccabili e strumenti per ricalcolare, cambiare ruolo, spegnere i voti con calma, consegnare subito i voti trattenuti o scollegare; filtri «Studenti» e «Genitori» nell'elenco."}],
  ["Messaggi a tutto schermo","Scrivi titolo e testo, scegli un colore e a chi mandarlo: tutta la scuola, gruppi incrociando anno, indirizzo (classico, scientifico, scienze applicate, musicale) e sezione, classi precise o singole persone cercandole per nome, email o classe. Prima di inviare vedi quanti account lo riceverebbero; scegli per quanti giorni resta attivo, vedi da quante persone è stato visto e puoi ritirarlo."],
  ["Online in tempo reale","Chi sta usando l'app adesso, da quando e (con il consenso) in quale sezione, tramite una connessione sempre aperta."],
  ["Notifiche push","Nuovi ticket e risposte, crediti AI in esaurimento, problemi del server e nuovi account, ognuna attivabile a parte."],
  ["Ticket","Lista compatta che si apre al tocco, risposte in tempo reale, «sta scrivendo», spunte, foto con visore, eliminazione per tutti, messaggi eliminati dall'utente visibili solo all'admin e lunghezza minima e massima regolabile."],
  ["Limiti di Arco","Utilizzo per utente e grafico dei messaggi, limiti standard tarati sui crediti gratuiti, limiti per singolo account (standard, illimitato, personalizzato), ricarica immediata e interruttori della chat per tutti o per un account."],
  ["Da fare","In cima alla Panoramica: persone in attesa, ticket da leggere, ClasseViva fermi, collegamenti e orari da controllare, Arco vicino al limite; un tocco apre la sezione giusta. Se non c'è niente dice «Tutto a posto»."],
  ["Sicurezza e attività","Registro cifrato di quello che è stato fatto dal pannello, conservato 180 giorni senza nomi né contenuti, con quanti accessi al pannello sono aperti e «Chiudi gli altri»."],
  ["Statistiche, orari e versioni","Grafici di utilizzo, stato degli orari delle classi e storico delle versioni."],
  ["Pannello come l'app",{m:"Barra delle schede in basso con lente di vetro e animazione a molla, scheda dell'utente che sale dal basso.",t:"Barra delle schede in basso fino a 1023 pixel di larghezza, con lente di vetro.",d:"Schede in alto e pannelli affiancati."}]]]
];
const DEV=()=>{const c=matchMedia("(pointer:coarse)").matches;return !c?"d":Math.min(innerWidth,innerHeight)<600?"m":"t"};
let devSel=null;const dev=()=>devSel||DEV();
const VERB={m:["tocca","Tocca","tieni premuto","Tieni premuto"],t:["tocca","Tocca","tieni premuto","Tieni premuto"],d:["clicca","Clicca","tieni premuto il clic","Tieni premuto il clic"]};
const tx=(v,d)=>{d=d||dev();const s=typeof v==="string"?v:(v[d]||v.m);const w=VERB[d];return s.replace(/\{t\}/g,w[0]).replace(/\{T\}/g,w[1]).replace(/\{p\}/g,w[2]).replace(/\{P\}/g,w[3])};
const isAdm=()=>{try{return !!JSON.parse(localStorage.getItem("ssh-aiq")||"{}").adm}catch(e){return false}};
// chat con Arco spenta (per tutti o per questo account): la sua sezione non compare
const chatOff=()=>{try{return localStorage.getItem("ssh-chaton")==="0"}catch(e){return false}};
const cats=()=>FEAT.filter(c=>(c[0]!=="admin"||isAdm())&&(c[0]!=="chat"||!chatOff()));
const svg=(k,c)=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c||"currentColor"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;

function renderDisc(){
  const q=$("discQ").value.trim().toLowerCase(),d=dev();
  $("discDev").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.d===d));
  const C=cats().map(([k,t,col,items])=>[k,t,col,items.filter(x=>!x[2]||x[2].includes(d))]);
  const tot=C.reduce((a,c)=>a+c[3].length,0);
  $("discCount").textContent=`${tot} funzioni in ${C.length} sezioni · versione per ${{m:"telefono",t:"tablet",d:"computer"}[d]}`;
  let html="";
  C.forEach(([k,t,col,items])=>{
    const it=items.map(([a,b])=>[tx(a,d),tx(b,d)]).filter(([a,b])=>!q||(t+" "+a+" "+b).toLowerCase().includes(q));if(!it.length)return;
    html+=`<details class="dcat"${q?" open":""} style="--dc:${col}"><summary><span class="dcic">${svg(k)}</span><span class="dct"><b>${esc(t)}</b><span>${it.length} ${it.length>1?"funzioni":"funzione"}</span></span></summary><ul>${it.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul></details>`});
  $("discList").innerHTML=html||`<p class="note">Nessuna funzione trovata per "${esc(q)}".</p>`;
}
function openDisc(){devSel=null;$("discQ").value="";renderDisc();try{$("discDlg").showModal()}catch(e){$("discDlg").setAttribute("open","")};$("discDlg").scrollTop=0}
$("discOpen").addEventListener("click",openDisc);
$("discClose").addEventListener("click",()=>$("discDlg").close());
$("discQ").addEventListener("input",renderDisc);
$("discDev").addEventListener("click",e=>{const b=e.target.closest("button[data-d]");if(!b)return;devSel=b.dataset.d;renderDisc()});
$("discTour").addEventListener("click",()=>tourIntro($("discTour"),$("discDlg").querySelector(".dhart img")));

// Apertura del tour: dal pulsante si allarga un cerchio che copre lo schermo; l'icona dell'app
// vola al centro e "si accende" con anelli e scintille; poi il cerchio si apre come un
// diaframma sul tour e l'icona atterra nella prima scheda. Con "riduci movimento": dissolvenza.
let introBusy=false;
function tourIntro(btn,icon){
  if(introBusy||T)return;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce||!document.body.animate){$("discDlg").close();setTimeout(()=>startTour(),200);return}
  introBusy=true;
  const W=innerWidth,H=innerHeight,br=btn.getBoundingClientRect(),ir=icon?icon.getBoundingClientRect():{left:W/2-26,top:H/2-26,width:52,height:52};
  const cx=br.left+br.width/2,cy=br.top+br.height/2,R=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))+20;
  // è una finestra modale così sta sopra a "Scopri XXV Hub" (le finestre aperte stanno sempre in cima)
  const fx=document.createElement("dialog");fx.className="tfx";fx.setAttribute("aria-label","Apertura del tour");
  const S=96; // icona al centro
  let sparks="";for(let i=0;i<14;i++){const a=i/14*Math.PI*2+(i%2?.12:0),d=(i%2?118:150);sparks+=`<i style="--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--d:${(i%3)*40}ms"></i>`}
  fx.innerHTML=`<div class="tfxbg"></div><div class="tfxr"></div><div class="tfxr"></div><div class="tfxr"></div><div class="tfxsp">${sparks}</div><img class="tfxic" src="/icon-192.png" alt=""><p class="tfxtx">Il tour di XXV Hub</p>`;
  document.body.appendChild(fx);fx.addEventListener("cancel",e=>e.preventDefault());
  try{fx.showModal()}catch(e){fx.setAttribute("open","")}
  const bg=fx.querySelector(".tfxbg"),ic=fx.querySelector(".tfxic"),tx=fx.querySelector(".tfxtx");
  // 1. il pulsante si "versa" sullo schermo
  btn.animate([{transform:"scale(1)"},{transform:"scale(.94)"},{transform:"scale(1)"}],{duration:260,easing:"ease-out"});
  bg.animate([{clipPath:`circle(${br.height/2}px at ${cx}px ${cy}px)`},{clipPath:`circle(${R}px at ${cx}px ${cy}px)`}],{duration:620,easing:"cubic-bezier(.65,0,.25,1)",fill:"forwards"});
  // 2. l'icona del riquadro vola al centro con una molla
  const x0=ir.left+ir.width/2-W/2,y0=ir.top+ir.height/2-H/2,s0=ir.width/S;
  ic.animate([{transform:`translate(${x0}px,${y0}px) scale(${s0})`,borderRadius:"30%"},{transform:`translate(0,-14px) scale(1.12)`,offset:.62},{transform:"translate(0,4px) scale(.97)",offset:.82},{transform:"translate(0,0) scale(1)"}],{duration:820,delay:120,easing:"cubic-bezier(.3,.7,.3,1)",fill:"both"});
  if(icon)icon.style.visibility="hidden";
  setTimeout(()=>{fx.classList.add("lit");try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}},700);
  tx.animate([{opacity:0,transform:"translateY(10px)",filter:"blur(6px)"},{opacity:1,transform:"none",filter:"blur(0)"}],{duration:420,delay:780,easing:"cubic-bezier(.2,.8,.2,1)",fill:"both"});
  // 3. sotto, mentre lo schermo è coperto, parte il tour
  setTimeout(()=>{$("discDlg").close();if(icon)icon.style.visibility="";startTour()},680);
  // 4. il cerchio si apre come un diaframma e l'icona atterra nella scheda di benvenuto
  setTimeout(()=>{
    const hero=T&&T.root.querySelector(".thero img");
    tx.animate([{opacity:1},{opacity:0,transform:"translateY(-6px)"}],{duration:200,fill:"forwards"});
    fx.classList.remove("lit");fx.classList.add("out");
    bg.animate([{clipPath:`circle(${R}px at 50% 50%)`,opacity:1},{clipPath:`circle(0px at 50% 50%)`,opacity:1}],{duration:560,easing:"cubic-bezier(.7,0,.3,1)",fill:"forwards"});
    if(hero){
      const hr=hero.getBoundingClientRect();hero.style.visibility="hidden";
      const a=ic.animate([{transform:"translate(0,0) scale(1)"},{transform:`translate(${hr.left+hr.width/2-W/2}px,${hr.top+hr.height/2-H/2}px) scale(${hr.width/S})`}],{duration:560,easing:"cubic-bezier(.5,0,.15,1)",fill:"forwards"});
      a.onfinish=()=>{hero.style.visibility="";hero.animate([{transform:"scale(1.08)"},{transform:"scale(1)"}],{duration:260,easing:"ease-out"});fx.close();fx.remove();introBusy=false};
    }else{ic.animate([{opacity:1},{opacity:0,transform:"scale(.6)"}],{duration:300,fill:"forwards"});setTimeout(()=>{fx.close();fx.remove();introBusy=false},560)}
  },1650);
}

// ---------- tour guidato ----------
// Ogni tappa: sezione da aprire, elemento da evidenziare (se manca o è nascosto la tappa si salta),
// titolo e testo. Le tappe senza elemento compaiono al centro.
const STEPS=[
 {t:"Benvenuto in XXV Hub",d:"In un paio di minuti ti mostro come è fatta l'app. Puoi saltare quando vuoi e rifare il tour da Profilo → Scopri XXV Hub.",hero:1},
 {v:"oggi",el:"nav",t:"Le sezioni",d:{m:"Da qui passi da una sezione all'altra. Tieni premuto e trascina: l'indicatore diventa una lente di vetro che segue il dito. Scorrendo, la barra si rimpicciolisce.",t:"Da qui passi da una sezione all'altra. Tieni premuto e trascina: l'indicatore diventa una lente di vetro che segue il dito.",d:"Da qui passi da una sezione all'altra; a destra trovi la Settimana e il collegamento con Classroom."}},
 {v:"oggi",el:"#tabs",t:"La tua giornata",d:"Scegli il giorno: sotto trovi le lezioni con orari e prof. Un pallino rosso segna i giorni con una verifica."},
 {v:"oggi",el:"#list",t:"Lezioni",d:"La lezione in corso pulsa e ti dice quanto manca. {T} una lezione per aprire la pagina della materia con voti e prossima lezione."},
 {v:"oggi",el:"#oggiAbsBtn",t:"Frequenza",d:"Percentuale di presenze e cosa c'è da giustificare. L'assenza di oggi compare solo dalle 9:30, così il badge non ancora passato non ti fa preoccupare."},
 {v:"oggi",el:".dside",t:"In arrivo",d:"Le prossime verifiche, interrogazioni e compiti. {T}ne uno per aprirlo."},
 {v:"oggi",el:"#settBtn",t:"Settimana",d:"Qui c'è l'orario della settimana intera, con bollini su verifiche e compiti. Puoi anche stamparlo o salvarlo in PDF."},
 {v:"agenda",el:"#agSeg",t:"Agenda",d:"Elenco dei prossimi impegni o calendario del mese, con vacanze e festività. Dal calendario esporti tutto nel calendario del {dev}."},
 {v:"agenda",el:"#fPlus,#f",t:"Aggiungi un impegno",d:"Verifiche e compiti arrivano da soli da ClasseViva e Classroom; qui aggiungi i tuoi. Metti la stellina a quelli importanti."},
 {v:"voti",el:"#votiSeg",t:"Voti",d:"Andamento con medie e grafico, Consigli su cosa ripassare e una Pagella simulata. {T} il cerchio della media per vederlo animarsi."},
 {v:"reg",el:"#regSeg",t:"Registro",d:"Assenze, ritardi e uscite anticipate con la frequenza, gli argomenti delle lezioni, le note e i compiti, anche quelli dati a voce."},
 {v:"chat",el:"#cf",t:"Arco",d:{m:"L'assistente che conosce orario, voti, agenda e l'app stessa. La barra resta ferma, scorre solo la conversazione; le chat passate sono sotto l'icona dell'orologio.",t:"L'assistente che conosce orario, voti, agenda e l'app stessa. Chiedigli di organizzarti lo studio o di aiutarti se qualcosa non va.",d:"L'assistente che conosce orario, voti, agenda e l'app stessa. Le chat passate sono nella colonna Cronologia a destra; Invio per mandare."}},
 {v:"prof",el:".nroot .nlist,#classBtn",t:"Profilo",d:"Ogni voce si apre: classe e orario, tema, notifiche a scelta, collegamenti con ClasseViva e Classroom, backup e sicurezza dell'account."},
 {v:"prof",el:'.nrow[data-p="guida"],#helpOpen',t:"Guida e ticket",d:"Risposte alle domande più comuni e, se serve, un ticket all'assistenza: la risposta arriva qui in tempo reale."},
 {v:"prof",el:'.nrow[data-p="disc"],#discOpen',t:"Scopri XXV Hub",d:"Qui ritrovi questo tour e l'elenco completo di tutte le funzioni, nella versione per telefono, tablet o computer."},
 {t:"Tutto pronto",d:"Ora l'app è tua. Buono studio!",hero:2}
];
const stx=v=>tx(v).replace("{dev}",{m:"telefono",t:"tablet",d:"computer"}[dev()]);
let T=null;
function visible(el){if(!el||el.hidden||el.closest("[hidden]"))return false;const r=el.getBoundingClientRect();return r.width>2&&r.height>2}
function goView(v){if(!v)return;const cur=document.querySelector(".view.on");if(cur&&cur.id==="v-"+v)return;
  if(v==="sett")$("settBtn").click();else{const b=document.querySelector(`nav button[data-v="${v}"]`);if(b&&!b.hidden)b.click()}}
function stepOk(s){if(!s.el)return true;if(s.v&&s.v!=="sett"){const b=document.querySelector(`nav button[data-v="${s.v}"]`);if(!b||b.hidden)return false}
  goView(s.v);return visible(pick(s.el))}
function pick(q){const L=[...document.querySelectorAll(q)];return L.find(visible)||L[0]||null} // il primo visibile: lo stile nativo e il classico hanno elementi diversi
function startTour(){
  if(T)return;devSel=null;document.querySelectorAll("dialog[open]:not(.tfx)").forEach(d=>{try{d.close()}catch(e){}});
  const root=document.createElement("div");root.id="tour";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label","Tour guidato");
  root.innerHTML=`<div class="thole"></div><div class="tcard" tabindex="-1"><button type="button" class="tskip">Salta</button><div class="thero"></div><p class="tnum"></p><h3></h3><p class="ttx"></p><div class="tfoot"><div class="tdots"></div><div class="tbtns"><button type="button" class="ghost tprev">Indietro</button><button type="button" class="go tnext">Avanti</button></div></div></div>`;
  document.body.appendChild(root);
  T={root,i:-1,list:STEPS.slice()};
  root.querySelector(".tskip").onclick=()=>endTour();
  root.querySelector(".tprev").onclick=()=>show(T.i-1,-1);
  root.querySelector(".tnext").onclick=()=>T.i>=T.list.length-1?endTour():show(T.i+1,1);
  root.addEventListener("click",e=>{if(e.target===root)root.querySelector(".tcard").focus()});
  addEventListener("resize",place);addEventListener("scroll",place,true);addEventListener("keydown",key);
  requestAnimationFrame(()=>root.classList.add("on"));
  show(0,1);
}
function key(e){if(!T)return;if(e.key==="Escape"){e.preventDefault();endTour()}else if(e.key==="ArrowRight"||e.key==="Enter"){e.preventDefault();T.root.querySelector(".tnext").click()}else if(e.key==="ArrowLeft"){e.preventDefault();if(T.i>0)show(T.i-1,-1)}}
function show(i,dir){
  // salta le tappe il cui elemento non c'è (per esempio la chat spenta o nessuna assenza)
  while(i>0&&i<T.list.length-1&&!stepOk(T.list[i]))i+=dir||1;
  i=Math.max(0,Math.min(T.list.length-1,i));T.i=i;const s=T.list[i],R=T.root,card=R.querySelector(".tcard");
  if(s.v)goView(s.v);else if(s.hero===2)goView("oggi");
  card.classList.remove("in");
  const real=T.list.filter((x,j)=>j===0||j===T.list.length-1||stepOk2(x));
  setTimeout(()=>{
    const el=s.el&&pick(s.el);
    if(el){const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-110)el.scrollIntoView({block:"center",behavior:"instant"})}
    R.querySelector(".thero").innerHTML=s.hero===1?`<img src="/icon-192.png" alt="">`:s.hero===2?`<span class="tdone">${svg("sec")}</span>`:"";
    R.querySelector(".thero").hidden=!s.hero;
    R.querySelector(".tnum").textContent=s.hero?"":`${real.indexOf(s)} di ${real.length-2}`;
    R.querySelector("h3").textContent=s.t;R.querySelector(".ttx").textContent=stx(s.d);
    R.querySelector(".tdots").innerHTML=real.map(x=>`<i${x===s?' class="on"':""}></i>`).join("");
    R.querySelector(".tprev").hidden=i===0;
    R.querySelector(".tnext").textContent=i===0?"Iniziamo":i===T.list.length-1?"Inizia a usare l'app":"Avanti";
    R.querySelector(".tskip").hidden=i===T.list.length-1;
    T.el=el;place();requestAnimationFrame(()=>{card.classList.add("in");R.querySelector(".tnext").focus({preventScroll:true})});
  },s.v?260:60);
}
// come stepOk ma senza cambiare sezione: serve solo a contare le tappe per i puntini
function stepOk2(s){if(!s.el)return true;if(s.v&&s.v!=="sett"){const b=document.querySelector(`nav button[data-v="${s.v}"]`);if(!b||b.hidden)return false}
  return [...document.querySelectorAll(s.el)].some(el=>!el.hidden&&!el.closest("[hidden]"))}
function place(){
  if(!T)return;const R=T.root,hole=R.querySelector(".thole"),card=R.querySelector(".tcard"),el=T.el;
  const W=innerWidth,H=innerHeight,narrow=W<700;
  if(!el){hole.classList.add("none");hole.style.cssText=`left:${W/2}px;top:${H/2}px;width:0;height:0`;
    card.style.cssText=`left:50%;top:50%;transform:translate(-50%,-50%)`;card.classList.add("mid");return}
  card.classList.remove("mid");hole.classList.remove("none");
  const r=el.getBoundingClientRect(),pad=8,rad=Math.min(26,parseFloat(getComputedStyle(el).borderRadius)||14)+pad/2;
  const x=Math.max(6,r.left-pad),y=Math.max(6,r.top-pad),w=Math.min(W-12,r.width+pad*2),h=Math.min(H-12,r.height+pad*2);
  hole.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${rad}px`;
  const cw=narrow?W-24:Math.min(380,W-24),ch=card.offsetHeight||220;
  let left=narrow?12:Math.min(Math.max(12,r.left+r.width/2-cw/2),W-cw-12),top;
  if(y+h+12+ch<=H-12)top=y+h+12;else if(y-12-ch>=12)top=y-12-ch;
  else if(!narrow&&(x-cw-16>=12||x+w+16+cw<=W-12)){ // niente spazio sopra o sotto: di lato, se c'è posto
    left=x-cw-16>=12?x-cw-16:x+w+16;top=Math.min(Math.max(12,r.top+r.height/2-ch/2),H-ch-12)}
  else top=Math.max(12,H-ch-12);
  card.style.cssText=`left:${left}px;top:${top}px;width:${cw}px`;
}
function endTour(){
  if(!T)return;const R=T.root;T=null;
  removeEventListener("resize",place);removeEventListener("scroll",place,true);removeEventListener("keydown",key);
  try{localStorage.setItem("ssh-tour","done");localStorage.removeItem("ssh-tour-pend")}catch(e){}
  R.classList.remove("on");setTimeout(()=>R.remove(),350);goView("oggi");
}
window.startTour=startTour;
// primo accesso: app.js segna "ssh-tour-pend"; il tour parte appena non ci sono finestre aperte
setInterval(()=>{let pend=false;try{pend=localStorage.getItem("ssh-tour-pend")==="1"&&localStorage.getItem("ssh-tour")!=="done"}catch(e){}
  if(!pend||T||!logged()||document.hidden||document.querySelector("dialog[open]"))return;
  try{localStorage.removeItem("ssh-tour-pend")}catch(e){}setTimeout(()=>{if(!document.querySelector("dialog[open]"))startTour();else try{localStorage.setItem("ssh-tour-pend","1")}catch(e){}},700)},1500);
})();
