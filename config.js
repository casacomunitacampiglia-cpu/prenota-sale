/* ============================================================
   CONFIGURAZIONE – è l'UNICO file da modificare per:
   numeri di telefono, orari, nomi delle stanze, posizione sulla mappa.
   Lo usano sia index.html sia admin.html.
   ============================================================ */

const CONFIG = {
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbz5e2B7WZKY4_cDc75aOnWyf4-k0mkrzybOgQJ-uiCpUYmtK2rpeZ-8VkkbvSW7PIFh/exec',       // incolla qui l'URL dell'app web di Google Apps Script (finisce con /exec)
  PHONE: '0444 000000',      // numero da chiamare (modifica!)
  WHATSAPP: '393401457103',  // numero WhatsApp con prefisso, senza + (es. 39333123456)
  OPEN_HOUR: 8,              // prima fascia oraria
  SLOT_MINUTES: 30, 
  CLOSE_HOUR: 23,            // chiusura: l'ultima fascia finisce alle 23:00
  MAX_DAYS_AHEAD: 90         // quanti giorni in avanti si può prenotare
};

/* ------------------------------------------------------------
   STANZE
   - La CHIAVE (A11, C12, TEATRO...) è il codice interno: deve essere
     identica a quella in Code.gs e NON va cambiata dopo aver creato i calendari.
   - name  = nome mostrato a tutti: puoi cambiarlo quando vuoi.
   - mode  = 'direct' (si prenota online) oppure 'phone' (su richiesta: telefono/WhatsApp).
   - note  = scritta piccola sotto il nome sulla mappa (facoltativa).
   ------------------------------------------------------------ */
const ROOMS = {
  A11: {name:'A11', floor:'1° piano', mode:'direct'},
  A12: {name:'A12', floor:'1° piano', mode:'direct'},
  A13: {name:'A13', floor:'1° piano', mode:'direct'},
  C11: {name:'C11', floor:'1° piano', note:'ex-Scout', mode:'direct'},
  C12: {name:'C12', floor:'1° piano', mode:'direct'},
  C13: {name:'C13', floor:'1° piano', mode:'direct'},
  C14: {name:'C14', floor:'1° piano', mode:'direct'},
  C15: {name:'C15', floor:'1° piano', mode:'direct'},

  TEATRO: {name:'Teatro', floor:'1° piano', mode:'phone'},
  CUCINA: {name:'Cucina', floor:'1° piano', mode:'phone'},

  MANSARDA_CAPPELLINA: {name:'Mansarda – Cappellina', floor:'2° piano', mode:'direct'},
  MANSARDA_TERRAZZO:   {name:'Mansarda – Terrazzo',   floor:'2° piano', mode:'direct'},

  A03: {name:'Sala prove (A03)',        floor:'Piano terra', mode:'direct'},
  A01: {name:'Ufficio stampante (A01)', floor:'Piano terra', mode:'direct'}
};

/* Stanze disegnate sulla mappa del 1° piano: [x, y, larghezza, altezza] */
const LAYOUT = {
  A13:[75,222,117,192], A12:[75,414,117,198], A11:[267,447,111,165],
  C14:[468,225,111,189], C15:[579,222,81,78], C13:[381,483,210,129],
  C12:[672,483,186,117], C11:[696,69,135,195]
};

/* Stanze mostrate come pulsanti nella sezione "Altre stanze" (nell'ordine voluto) */
const OTHERS = ['TEATRO','CUCINA','MANSARDA_CAPPELLINA','MANSARDA_TERRAZZO','A03','A01'];
