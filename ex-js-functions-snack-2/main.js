
// -------------- SNACK 1 --------------

// Crea una funzione che somma due numeri.
// Crea una funzione dichiarativa chiamata somma che accetta due numeri e restituisce la loro somma.
// Poi, definisci la stessa funzione somma ma come funzione anonima assegnata a una variabile
// Quindi, riscrivi la funzione somma con la sintassi delle arrow functions.

// function somma(a, b) {
//   return a + b;
// }
// console.log(somma(1, 2));

// const somma = function (a, b) {
//   return a + b;
// }
// console.log(addizione(1, 2))


// const somma = (a, b) => a + b;

// console.log(somma(1, 2))

// -------------- SNACK 2 --------------

//Crea una arrow function che calcola il quadrato di un numero.
// Definisci una funzione chiamata quadrato che accetta un numero e restituisce il suo quadrato in una sola riga.

// const quadrato = (a) => a * a;
// console.log(quadrato(5))

// -------------- SNACK 3 --------------

//Crea una funzione eseguiOperazione
//Definisci una funzione eseguiOperazione che accetta tre parametri: due numeri e una funzione operatore (callback). La funzione deve eseguire l'operazione fornita sui due numeri.

// const add = (a, b) => a + b;
// const sottrazione = (a, b) => a - b;

// function eseguiOperazione(a, b, callback) {
//   return callback(a, b)
// }

// console.log(eseguiOperazione(5, 10, sottrazione))

// -------------- SNACK 4 --------------

//Crea un generatore di funzioni creaTimer
//Scrivi una funzione creaTimer che accetta un tempo (in ms) e restituisce una nuova funzione che avvia un setTimeout per stampare "Tempo scaduto!".

// function creaTimer(ms) {
//   return function () {
//     setTimeout(() => {
//       console.log(`Tempo Scaduto!`)
//     }, ms)
//   }
// };

// const Timer5s = creaTimer(5000);
// Timer5s()


// -------------- SNACK 5 --------------

// Crea una funzione stampaOgniSecondo con setInterval.
//Definisci una funzione che accetta un messaggio e lo stampa ogni secondo.
// Nota: Questa funzione creerà un loop infinito. Interrompilo manualmente o usa clearInterval() in un altro script.


// function stampaOgniSecondo(message) {
//   console.log("inizio della conta")
//   const intervalN = setInterval(() => {
//     console.log(message)
//   }, 1000)

//   setTimeout(() => {
//     clearInterval(intervalN);
//     console.log("sono finiti i secondi a disposizione")
//   }, 5000)

// }

// stampaOgniSecondo("Un secondo è Appena trascorso ");

// -------------- SNACK 6 --------------

//Crea un contatore automatico con setInterval
//Definisci una funzione creaContatoreAutomatico che accetta un intervallo di tempo e restituisce una funzione che avvia un setInterval, incrementando un contatore e stampandolo.

// function creaContatoreAutomatico(interval) {

//   let contatore = 0;
//   return function () {
//     console.log(`${contatore}`)
//     setInterval(() => {
//       contatore++;
//       console.log(`${contatore}`)
//     }, interval)
//   }
// };

// const avvia = creaContatoreAutomatico(500);
// avvia();

// -------------- SNACK 7 --------------

//Crea una funzione che ferma un timer dopo un certo tempo
//Scrivi una funzione eseguiEferma che accetta un messaggio, un tempo di avvio e un tempo di stop. Il messaggio deve essere stampato a intervalli regolari, ma si deve fermare dopo il tempo di stop.

// function eseguiEferma(message, tempoDiAvvio, tempoDiStop) {

//   console.log("E' iniziato il conteggio");
//   const intervalMessage = setInterval(() => {
//     console.log(message)
//   }, tempoDiAvvio)

//   setTimeout(() => {
//     clearInterval(intervalMessage);
//     console.log(`il conteggio è finito, ${message} non verra più visualizzato`)

//   }, tempoDiStop)

// };

// eseguiEferma("oggi è un giorno bellissimo!", 1000, 8000);


// -------------- SNACK 8 --------------
//Scrivi una funzione contoAllaRovescia che accetta un numero n e stampa il conto alla rovescia da n a 0, con un intervallo di 1 secondo tra ogni numero. Quando arriva a 0, stampa "Tempo scaduto!" e interrompe il timer.

// function contoAllaRovescia(n) {
//   let contatore = n;
//   const intervalConto = setInterval(() => {
//     if (contatore === 0) {
//       clearInterval(intervalConto);
//       console.log("Tempo Scaduto!")
//     }
//     else {
//       console.log(`${contatore}`)
//       contatore--;
//     }
//   }, 1000)

// }

// contoAllaRovescia(10);

// -------------- SNACK 9 --------------

//Creare una funzione che esegue una sequenza di operazioni con ritardi
//Scrivi una funzione sequenzaOperazioni che accetta un array di operazioni (funzioni) e un tempo di intervallo.
//Ogni operazione deve essere eseguita in sequenza con un ritardo uguale al tempo di intervallo.

// const operazioniDaSvolgere = [
//   () => console.log("Operazione Eseguita, Attendi per la prossima"),
//   () => console.log("L'operazione precedente si è conclusa, Nuova operazione eseguita, Attendi per la prossima"),
//   () => console.log("Operazione Eseguita, era L'ultima "),
// ]


// function sequenzaOperazioni(arrayOperazioni, tempo) {
//   operazioniDaSvolgere.forEach((operazione, i) => {
//     setTimeout(() => {
//       operazione();
//     }, tempo * i)

//   })
// }
// sequenzaOperazioni([operazioniDaSvolgere], 4000)
// const avviaSequenza = sequenzaOperazioni(operazioniDaSvolgere, 5000);