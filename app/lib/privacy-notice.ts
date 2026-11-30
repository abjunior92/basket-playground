export const privacySections = [
	{
		heading: 'Dati dei giocatori',
		paragraphs: [
			'Nelle pagine pubbliche compaiono nome, cognome e anno di nascita dei giocatori iscritti, insieme a squadra, punti, falli e agli altri dati della partita. Li inseriscono gli organizzatori per gestire il torneo.',
			'Telefono dei referenti, email e stato del pagamento restano nell’area di gestione e non sono pubblicati.',
		],
	},
	{
		heading: 'Visite al sito',
		paragraphs: [
			'Per contare le pagine viste il sito può caricare GoatCounter, un servizio esterno che non usa cookie. Alla richiesta di conteggio possono essere inviati l’indirizzo della pagina, la provenienza, la dimensione dello schermo e l’indirizzo IP.',
			'GoatCounter dichiara di usare questi dati solo per le statistiche di questo sito e di non cederli ad altri. Il conteggio serve a capire se il sito viene usato.',
		],
	},
	{
		heading: 'Mappa',
		paragraphs: [
			'La mappa di Google Maps non si carica insieme alla pagina. Parte solo se scegli «Mostra la mappa» oppure «Apri in Google Maps». In quel momento Google riceve il tuo indirizzo IP e può usare cookie propri.',
		],
	},
	{
		heading: 'Accesso degli organizzatori',
		paragraphs: [
			'Dopo il login viene creato il cookie auth_session. Serve solo a riconoscere gli organizzatori nell’area di gestione: non è presente per chi consulta risultati e calendari, non traccia la navigazione ed è limitato a questo sito.',
		],
	},
	{
		heading: 'Caratteri e link esterni',
		paragraphs: [
			'Il carattere Inter è ospitato su questo sito. I collegamenti a Facebook, Instagram, Google Drive e alle pagine dei partner si aprono solo se li scegli tu.',
		],
	},
	{
		heading: 'Richieste sui dati',
		paragraphs: [
			'Per chiedere accesso, correzione o cancellazione dei dati di un giocatore puoi scrivere agli organizzatori del Torneo 3vs3 Longara dalla pagina Facebook o dal profilo Instagram del torneo.',
		],
	},
] as const

export const privacyNoticeText = privacySections
	.map((section) => [section.heading, ...section.paragraphs].join('\n'))
	.join('\n\n')
