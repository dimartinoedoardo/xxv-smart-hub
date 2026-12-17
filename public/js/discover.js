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
  help:'<path d="M3 18v-5a9 9 0 0 1 18 0v5"/><rect x="2.5" y="14" width="4.5" height="6.5" rx="2"/><rect x="17" y="14" width="4.5" height="6.5" rx="2"/>',
  priv:'<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  ux:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/>',
  admin:'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>'
};
// [chiave, titolo, colore, [[funzione, spiegazione], ...]]
const FEAT=[
 ["oggi","Oggi","#d9822b",[
  ["Lezioni del giorno","L'orario di oggi (o del prossimo giorno di scuola) con orari, materia, prof e un'icona per ogni materia."],
  ["Lezione in corso","La lezione in corso ha un anello del colore della materia che pulsa, un riflesso che scorre, la pillola «In corso · mancano N min» e una barra che si riempie con il passare del tempo. Si aggiorna da sola."],
  ["Lezioni già finite","Le ore passate si attenuano, così vedi a colpo d'occhio a che punto sei della giornata."],
  ["Giorni della settimana","In alto scegli il giorno da lunedì a sabato; sotto il nome c'è «Oggi» o «Domani», e un pallino rosso segna i giorni con una verifica."],
  ["Riepilogo del giorno","Sotto i giorni: quante materie, a che ora esci e quante verifiche ci sono."],
  ["Giorni senza scuola","Nei giorni di vacanza o festa non compare l'orario ma «Niente scuola» con il motivo."],
  ["In arrivo","I prossimi impegni dell'agenda (verifiche, interrogazioni, compiti): toccane uno per aprirlo in Agenda."],
  ["Frequenza in un colpo d'occhio","Un riquadro con la percentuale di frequenza e cosa c'è da giustificare, distinguendo assenze, ritardi e uscite anticipate. Toccalo per andare al Registro."],
  ["Niente falsi allarmi per il badge","ClasseViva segna assente finché non passi il badge all'ingresso: l'assenza di oggi compare solo dalle 9:30, e mai se quel giorno hai già un ritardo o un'uscita anticipata."],
  ["Avviso delle vacanze","Prima di una vacanza compare un avviso con il conto alla rovescia, vestito a tema: neve e lucine a Natale, coriandoli a Carnevale, foglie in autunno. Scegli tu quanto prima vederlo."],
  ["Scheda della materia","Tocca una lezione: si apre la pagina della materia con voti, media, prossima lezione e prof."],
  ["Ore condivise","Nelle ore condivise (Storia/Filosofia, Italiano/Latino, Latino/Greco, Italiano/Geostoria, Matematica/Fisica) scegli quale delle due materie aprire."],
  ["Avvisi di ClasseViva","Se la sincronizzazione con ClasseViva ha un problema (per esempio la password cambiata) compare un avviso con cosa fare."],
  ["Logo che riporta a Oggi","Da qualsiasi sezione, tocca il logo o il nome XXV Hub in alto per tornare a Oggi."]]],
 ["sett","Settimana","#4a7dd8",[
  ["Orario settimanale","Il pulsante accanto al logo apre la settimana intera, con l'asse delle ore, le date di ogni giorno e una legenda con gli orari."],
  ["Orario di tutte le classi","Gli orari di tutte le 43 classi del Liceo XXV Aprile, presi dall'orario ufficiale della scuola."],
  ["Orari sempre aggiornati","Ogni mattina gli orari vengono ricontrollati sul sito della scuola: se cambiano, l'app scarica da sola quello nuovo della tua classe."],
  ["Lezione in corso","La lezione in corso ha un anello pulsante; su computer anche una barra del tempo con un puntino, su telefono un puntino accanto al nome."],
  ["Bollini su verifiche e compiti","Le lezioni con una verifica o un compito in programma hanno un bollino, così li vedi già nell'orario."],
  ["Simbolo della materia","Ogni lezione ha l'icona della sua materia, anche quelle corte."],
  ["Info complete","Tocca una lezione per vederne orario, prof e impegni collegati."],
  ["Stampa e PDF","Stampa l'orario o salvalo in PDF con la grafica di XXV Hub, orizzontale o verticale, con anteprima."]]],
 ["agenda","Agenda","#3aa676",[
  ["Elenco e Calendario","In alto scegli tra l'elenco dei prossimi impegni e il calendario del mese."],
  ["Tutto in un posto","Verifiche, interrogazioni e compiti arrivano da soli da ClasseViva e, se lo colleghi, da Google Classroom."],
  ["Aggiungi i tuoi impegni","Aggiungi una verifica, un'interrogazione o un compito scegliendo tipo, materia, giorno e una nota."],
  ["Scelta della data","Un calendario con giorni rotondi, oggi in rosso, scorciatoie (Oggi, Domani, Lunedì, +7 giorni) e pallini sui giorni già pieni."],
  ["Stellina","Metti la stellina a verifiche e compiti importanti per tenerli in evidenza."],
  ["Filtra e ordina","Filtra per materia e tipo e scegli l'ordine."],
  ["Scheda dell'evento","Tocca un impegno: il testo scritto dal prof su ClasseViva o Classroom è in un riquadro grande, colorato come la materia."],
  ["Calendario del mese","Un calendario in stile Apple: tocca un giorno per vederne impegni e lezioni."],
  ["Vacanze e festività","In fondo al calendario le vacanze del liceo con il conto alla rovescia; ogni festa ha la sua icona animata (cappello di Babbo Natale, calza della Befana, maschera di Carnevale, uovo di Pasqua, tricolore...)."],
  ["Periodi uguali per tutti","Trimestre e pentamestre arrivano da ClasseViva o dal calendario del liceo: niente da impostare."],
  ["Esporta nel calendario del telefono","Esporta l'agenda (anche con vacanze e festività) in un file .ics per il calendario di iPhone, Android o Google, con la guida passo passo per importarlo."]]],
 ["voti","Voti","#7a5cd6",[
  ["Andamento","Medie di ogni materia e voti uno per uno, per trimestre, pentamestre o tutto l'anno."],
  ["Cerca e filtra","Cerca una materia e filtra i voti."],
  ["Cerchio della media","Toccando il cerchio della media (generale o di una materia) rimbalza, fa un'onda e il voto riconta da zero."],
  ["Grafico dell'andamento","Il grafico dei voti nel tempo, con la media progressiva e i dettagli di ogni voto al tocco."],
  ["Commento automatico","Sotto la media un breve commento scritto dall'intelligenza artificiale su come stai andando."],
  ["Colori dei voti","Dal rosso al verde, con il verde scuro per i voti da 8 in su."],
  ["Pagina della materia","Ogni materia ha la sua pagina con voti, media, prossima lezione e prof."],
  ["Consigli","Analisi dei tuoi voti e dell'agenda: materie da recuperare, medie in calo o in crescita, il tuo punto di forza e le verifiche della settimana."],
  ["Pagella","Una pagella simulata con le medie arrotondate di ogni materia e la media in pagella."],
  ["Voti da assegnare","Se un voto di un'ora condivisa (per esempio Storia/Filosofia) non dice la materia, l'app te lo chiede e lo assegni tu."],
  ["Materie riconosciute","Riconosce le materie di tutti gli indirizzi (classico, scientifico, scienze applicate, musicale), Educazione civica compresa."]]],
 ["reg","Registro","#c0563f",[
  ["Assenze, ritardi e uscite","Tutto quello che c'è su ClasseViva, con il tipo, il motivo e lo stato della giustificazione."],
  ["Frequenza","Il cerchio con la percentuale di frequenza, colorato in base alla distanza dal limite di un terzo di assenze, e un consiglio su come stai messo."],
  ["Calendario delle assenze","I mesi dell'anno scolastico con i giorni di assenza, ritardo e uscita segnati."],
  ["Filtri","Filtra per tipo, per «da giustificare» o «giustificate» e per motivo."],
  ["Lezioni","Lo storico degli argomenti spiegati in classe, materia per materia."],
  ["Note","Le note del registro."],
  ["Compiti","I compiti di ClasseViva e Classroom, più quelli dati a voce che aggiungi tu."]]],
 ["chat","Chat con Arco","#c96442",[
  ["Arco","L'assistente di XXV Hub: un arco color mattone come i portici di Portogruaro, che sbatte le palpebre, si guarda intorno e saltella mentre pensa."],
  ["Conosce i tuoi dati","Sa orario, agenda, voti e medie, assenze, calendario e vacanze, e li usa per aiutarti a organizzarti e a ripassare."],
  ["Conosce l'app","Sa come funziona ogni sezione, ti guida passo passo se qualcosa non va e ti dice come aprire un ticket (conosce anche lo stato dei tuoi)."],
  ["Risposte formattate","Grassetto, corsivo, elenchi e titoletti, invece degli asterischi."],
  ["Domande suggerite","La schermata iniziale ha un saluto e quattro domande che cambiano ogni volta, prese anche dai tuoi dati."],
  ["Cronologia","Le chat precedenti restano salvate, con un titolo scritto in automatico; ne inizi una nuova quando vuoi."],
  ["Memoria della conversazione","Arco ricorda i messaggi precedenti della stessa chat."],
  ["Barra sempre ferma","La barra di scrittura resta ferma, scorre solo la conversazione; la schermata iniziale entra tutta nello schermo."],
  ["Messaggi disponibili","Sotto la chat vedi quanti messaggi ti restano e quando si ricaricano."]]],
 ["prof","Profilo e impostazioni","#5f6b7a",[
  ["Immagine del profilo","Scegli un colore o una foto, con ritaglio, spostamento e zoom (cursore, due dita o rotella)."],
  ["Nome","Modifica il nome che compare nell'app."],
  ["Classe e orario","Scegli la tua classe: l'orario si carica da solo e la scelta si sincronizza su tutti i tuoi dispositivi."],
  ["Tema","Chiaro, scuro o automatico come il telefono."],
  ["Avviso vacanze","Scegli quando vedere l'avviso della prossima vacanza in Oggi: mai, 1 settimana, 2 settimane o 1 mese prima."],
  ["Notifiche a scelta","Verifiche e interrogazioni, compiti, nuovi voti, nuove circolari, vacanze: attivi solo quello che vuoi. C'è anche la guida per riattivarle se le avevi rifiutate."],
  ["Connessioni","Lo stato di ClasseViva e Classroom, «Aggiorna tutto ora» e i pulsanti per scollegarli."],
  ["Google Classroom","Collegalo con l'account della scuola: compiti e scadenze compaiono in Agenda."],
  ["Backup","Esporta e importa un backup dei tuoi dati, o cancella agenda e compiti salvati sul dispositivo."],
  ["Sincronizzato ovunque","Agenda, compiti, profilo, immagine e classe sono salvati sul tuo account e li ritrovi su ogni dispositivo."],
  ["Versione e novità","La versione dell'app è in fondo al Profilo; gli aggiornamenti arrivano da soli."]]],
 ["sec","Account e sicurezza","#2f7d6d",[
  ["Accesso con email o Google","Crea l'account con email e password oppure con Google; nome e cognome sono obbligatori."],
  ["ClasseViva collegato in modo sicuro","Le credenziali di ClasseViva servono solo per scaricare i tuoi dati e sono salvate cifrate sul server."],
  ["Password dimenticata","La reimposti dimostrando di essere tu con le credenziali di ClasseViva."],
  ["Cambia password e credenziali","Cambi la password o rivedi le credenziali di ClasseViva solo dopo aver confermato chi sei."],
  ["Sessioni che scadono","L'accesso scade dopo 60 giorni senza usare l'app, «Esci» lo chiude davvero e cambiando password si esce dagli altri dispositivi."],
  ["Elimina account","Cancella dal server account, credenziali e dati in modo definitivo."],
  ["Dati protetti","Ognuno vede solo i propri dati, salvati cifrati; le pagine eseguono solo il codice dell'app."]]],
 ["help","Aiuto e assistenza","#3b82c4",[
  ["Scopri XXV Hub","Questo elenco e il tour guidato, che puoi rifare quando vuoi."],
  ["Guida","Le istruzioni di ogni sezione e i problemi più comuni, con una ricerca."],
  ["Ticket","Apri una richiesta (problema, idea, privacy o altro) e segui lo stato: Aperto, In lavorazione, Risolto."],
  ["Foto nei ticket","Allega fino a 3 foto: vengono rimpicciolite e si cancellano da sole dopo 30 giorni."],
  ["Risposte in tempo reale","Le risposte compaiono subito, come in una chat, e vedi quando l'assistenza sta scrivendo."],
  ["Spunte","Una spunta grigia inviato, due grigie arrivato, due blu letto."],
  ["Elimina i tuoi messaggi","Tieni premuto un tuo messaggio per eliminarlo."],
  ["Avviso delle risposte","Un pallino sul Profilo ti avvisa quando arriva una risposta; «I miei ticket» compare quando ne hai."],
  ["Contatto","Puoi anche scrivere a info.xxvhub@gmail.com."]]],
 ["priv","Privacy e cookie","#8a6d3b",[
  ["Cookie a scelta","Consenti solo quello che vuoi: statistiche anonime e uso delle sezioni, separatamente."],
  ["Niente statistiche senza consenso","Google Analytics parte solo se lo accetti."],
  ["Informativa nell'app","L'informativa completa si legge direttamente dal Profilo, insieme a «Gestisci cookie»."],
  ["Sempre aggiornata","Quando l'informativa cambia, ti viene chiesto di confermare di nuovo le tue scelte."],
  ["Almeno 14 anni","Alla registrazione dichiari di avere almeno 14 anni o il consenso di un genitore."]]],
 ["ux","Esperienza e design","#b0488f",[
  ["Lente di vetro","Tieni premuto su una scheda o un selettore e trascina: l'indicatore diventa una lente di vetro che ingrandisce e piega icone e scritte, segue il dito e si allunga con la velocità."],
  ["Interruttori come su iPhone","Tenendo premuto, la manopola si allarga e diventa vetro."],
  ["Barra delle schede viva","Su telefono la barra in basso si rimpicciolisce mentre scorri, con un'animazione a molla anche scorrendo velocissimo."],
  ["Tocchi istantanei","Pulsanti e selettori reagiscono subito, anche toccando velocemente più volte di fila."],
  ["Chiudi toccando fuori","Tocca lo sfondo sfocato attorno a una finestra per chiuderla (tranne quelle obbligatorie, come accesso e cookie)."],
  ["Finestre comode","Il titolo e la X restano fermi in alto mentre scorri, e lo sfondo dietro non si muove."],
  ["Come un'app vera","Niente selezione del testo tenendo premuto sui pulsanti, ma i testi utili (messaggi, note, testo degli eventi, argomenti) restano copiabili. Niente zoom involontario."],
  ["Pagine vuote illustrate","Quando una sezione è vuota trovi un'illustrazione animata con un colore per sezione e una spiegazione."],
  ["Animazioni morbide","Messaggi che compaiono con delicatezza, selettori che scorrono, cerchi che si ridisegnano; con «Riduci movimento» attivo diventano più calme."],
  ["Telefono, tablet e computer","Layout pensato per ogni schermo: su computer due colonne e la barra in alto, su iPad e telefono la barra in basso."],
  ["Sulla schermata Home","Riconosce se usi l'app o il sito e ti spiega come aggiungerla alla Home su iPhone, Android e Samsung (su Android anche con «Installa adesso»)."],
  ["Aggiornamenti invisibili","I dati si aggiornano in background senza far lampeggiare la schermata."]]],
 ["admin","Pannello admin","#444",[
  ["Utenti","Elenco degli account con classe, foto, dispositivi e ultimo accesso; filtro per classe."],
  ["Nomi e storico","Correggi nome e cognome degli utenti, con lo storico dei nomi."],
  ["Password temporanee","Dai una password temporanea da cambiare al primo accesso (gli altri dispositivi dell'utente escono)."],
  ["Statistiche","Grafici di utilizzo e, con il consenso, delle sezioni più usate."],
  ["Online in tempo reale","Chi sta usando l'app adesso, da quando e in quale sezione."],
  ["Notifiche push","Nuovi ticket e risposte, crediti AI in esaurimento, problemi del server e nuovi account, ognuna attivabile a parte."],
  ["Ticket","Lista compatta, risposte in tempo reale, spunte, foto allegate, «sta scrivendo», eliminazione per tutti e lunghezza minima e massima regolabile."],
  ["Limiti di Arco","Utilizzo per utente, grafico dei messaggi, limiti standard e per singolo account (standard, illimitato, personalizzato) e ricarica immediata."],
  ["Interruttori della chat","Spegni la chat con Arco per tutti o per un singolo account."],
  ["Orari delle classi","Stato degli orari e classi da controllare."],
  ["Versioni","Lo storico delle versioni dell'app."]]]
];
const isAdm=()=>{try{return !!JSON.parse(localStorage.getItem("ssh-aiq")||"{}").adm}catch(e){return false}};
const cats=()=>FEAT.filter(c=>c[0]!=="admin"||isAdm());
const svg=(k,c)=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c||"currentColor"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;

function renderDisc(){
  const q=$("discQ").value.trim().toLowerCase();
  const C=cats(),tot=C.reduce((a,c)=>a+c[3].length,0);
  $("discCount").textContent=`${tot} funzioni in ${C.length} sezioni`;
  let html="";
  C.forEach(([k,t,col,items])=>{
    const it=items.filter(([a,b])=>!q||(t+" "+a+" "+b).toLowerCase().includes(q));if(!it.length)return;
    html+=`<details class="dcat"${q?" open":""} style="--dc:${col}"><summary><span class="dcic">${svg(k)}</span><span class="dct"><b>${esc(t)}</b><span>${it.length} ${it.length>1?"funzioni":"funzione"}</span></span></summary><ul>${it.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul></details>`});
  $("discList").innerHTML=html||`<p class="note">Nessuna funzione trovata per "${esc(q)}".</p>`;
}
function openDisc(){$("discQ").value="";renderDisc();try{$("discDlg").showModal()}catch(e){$("discDlg").setAttribute("open","")};$("discDlg").scrollTop=0}
$("discOpen").addEventListener("click",openDisc);
$("discClose").addEventListener("click",()=>$("discDlg").close());
$("discQ").addEventListener("input",renderDisc);
$("discTour").addEventListener("click",()=>{$("discDlg").close();setTimeout(()=>startTour(),250)});

// ---------- tour guidato ----------
// Ogni tappa: sezione da aprire, elemento da evidenziare (se manca o è nascosto la tappa si salta),
// titolo e testo. Le tappe senza elemento compaiono al centro.
const STEPS=[
 {t:"Benvenuto in XXV Hub",d:"In un paio di minuti ti mostro come è fatta l'app. Puoi saltare quando vuoi e rifare il tour da Profilo → Scopri XXV Hub.",hero:1},
 {v:"oggi",el:"nav",t:"Le sezioni",d:"Da qui passi da una sezione all'altra. Tieni premuto e trascina: l'indicatore diventa una lente di vetro che segue il dito."},
 {v:"oggi",el:"#tabs",t:"La tua giornata",d:"Scegli il giorno: sotto trovi le lezioni con orari e prof. Un pallino rosso segna i giorni con una verifica."},
 {v:"oggi",el:"#list",t:"Lezioni",d:"La lezione in corso pulsa e ti dice quanto manca. Tocca una lezione per aprire la pagina della materia con voti e prossima lezione."},
 {v:"oggi",el:"#oggiAbsBtn",t:"Frequenza",d:"Percentuale di presenze e cosa c'è da giustificare. L'assenza di oggi compare solo dalle 9:30, così il badge non ancora passato non ti fa preoccupare."},
 {v:"oggi",el:".dside",t:"In arrivo",d:"Le prossime verifiche, interrogazioni e compiti. Toccane uno per aprirlo."},
 {v:"oggi",el:"#settBtn",t:"Settimana",d:"Qui c'è l'orario della settimana intera, con bollini su verifiche e compiti. Puoi anche stamparlo o salvarlo in PDF."},
 {v:"agenda",el:"#agSeg",t:"Agenda",d:"Elenco dei prossimi impegni o calendario del mese, con vacanze e festività. Dal calendario esporti tutto nel calendario del telefono."},
 {v:"agenda",el:"#f",t:"Aggiungi un impegno",d:"Verifiche e compiti arrivano da soli da ClasseViva e Classroom; qui aggiungi i tuoi. Metti la stellina a quelli importanti."},
 {v:"voti",el:"#votiSeg",t:"Voti",d:"Andamento con medie e grafico, Consigli su cosa ripassare e una Pagella simulata. Tocca il cerchio della media per vederlo animarsi."},
 {v:"reg",el:"#regSeg",t:"Registro",d:"Assenze e ritardi con la frequenza, gli argomenti delle lezioni, le note e i compiti, anche quelli dati a voce."},
 {v:"chat",el:"#cf",t:"Arco",d:"L'assistente che conosce orario, voti, agenda e l'app stessa. Chiedigli di organizzarti lo studio, di spiegarti un argomento o di aiutarti se qualcosa non va."},
 {v:"prof",el:"#classBtn",t:"Profilo",d:"Classe e orario, tema, notifiche a scelta, collegamenti con ClasseViva e Classroom, backup e sicurezza dell'account."},
 {v:"prof",el:"#helpOpen",t:"Guida e ticket",d:"Risposte alle domande più comuni e, se serve, un ticket all'assistenza: la risposta arriva qui in tempo reale."},
 {v:"prof",el:"#discOpen",t:"Scopri XXV Hub",d:"Qui ritrovi questo tour e l'elenco completo di tutte le funzioni, anche le più nascoste."},
 {t:"Tutto pronto",d:"Ora l'app è tua. Buono studio!",hero:2}
];
let T=null;
function visible(el){if(!el||el.hidden||el.closest("[hidden]"))return false;const r=el.getBoundingClientRect();return r.width>2&&r.height>2}
function goView(v){if(!v)return;const cur=document.querySelector(".view.on");if(cur&&cur.id==="v-"+v)return;
  if(v==="sett")$("settBtn").click();else{const b=document.querySelector(`nav button[data-v="${v}"]`);if(b&&!b.hidden)b.click()}}
function stepOk(s){if(!s.el)return true;if(s.v&&s.v!=="sett"){const b=document.querySelector(`nav button[data-v="${s.v}"]`);if(!b||b.hidden)return false}
  goView(s.v);return visible(document.querySelector(s.el))}
function startTour(){
  if(T)return;document.querySelectorAll("dialog[open]").forEach(d=>{try{d.close()}catch(e){}});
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
    const el=s.el&&document.querySelector(s.el);
    if(el){const r=el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-110)el.scrollIntoView({block:"center",behavior:"instant"})}
    R.querySelector(".thero").innerHTML=s.hero===1?`<img src="/icon-192.png" alt="">`:s.hero===2?`<span class="tdone">${svg("sec")}</span>`:"";
    R.querySelector(".thero").hidden=!s.hero;
    R.querySelector(".tnum").textContent=s.hero?"":`${real.indexOf(s)} di ${real.length-2}`;
    R.querySelector("h3").textContent=s.t;R.querySelector(".ttx").textContent=s.d;
    R.querySelector(".tdots").innerHTML=real.map(x=>`<i${x===s?' class="on"':""}></i>`).join("");
    R.querySelector(".tprev").hidden=i===0;
    R.querySelector(".tnext").textContent=i===0?"Iniziamo":i===T.list.length-1?"Inizia a usare l'app":"Avanti";
    R.querySelector(".tskip").hidden=i===T.list.length-1;
    T.el=el;place();requestAnimationFrame(()=>{card.classList.add("in");R.querySelector(".tnext").focus({preventScroll:true})});
  },s.v?260:60);
}
// come stepOk ma senza cambiare sezione: serve solo a contare le tappe per i puntini
function stepOk2(s){if(!s.el)return true;if(s.v&&s.v!=="sett"){const b=document.querySelector(`nav button[data-v="${s.v}"]`);if(!b||b.hidden)return false}
  const el=document.querySelector(s.el);return !!el&&!el.hidden&&!el.closest("[hidden]")}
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
