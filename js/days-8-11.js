export const DAYS_8_11 = [
{
  n: 8,
  title: 'Wo ist…? — directions',
  theme: 'Finding things, asking the way, understanding the answer',
  goal: 'Stop a stranger, ask the way, and actually understand left/right/straight at normal speed.',
  sounds: ['r', 'ei', 'ig', 'final_d'],
  grammar: [
    { t: 'zum / zur = "to the"', d: 'zum for der/das words (zum Bahnhof), zur for die words (zur Apotheke). If you guess wrong, you are still understood — the frame "Wie komme ich zum ___?" is what matters.' },
    { t: 'Gibt es…? = "is there / are there"', d: 'Gibt es hier einen Supermarkt? One frame covers Spanish "¿hay…?" in every situation.' }
  ],
  chunks: [
    { id: 'd8-01', de: 'Entschuldigung, wo ist der Bahnhof?', es: 'Perdón, ¿dónde está la estación?', tip: 'Bahnhof = "BAAN-hoof". Stress the FIRST part of a compound. The h in the middle IS pronounced.' },
    { id: 'd8-02', de: 'Wie komme ich zum Bahnhof?', es: '¿Cómo llego a la estación?', lit: 'how come I to-the station', tip: 'Better than "wo ist" because the answer comes as directions, not as a vague point. Memorise whole.' },
    { id: 'd8-03', de: 'Wie komme ich zur Apotheke?', es: '¿Cómo llego a la farmacia?', tip: 'Apotheke = "a-po-TEE-ke" — the th is just a t. zur for die-words.' },
    { id: 'd8-04', de: 'Ich suche ein Hotel.', es: 'Busco un hotel.', tip: '"ZUU-khe" — s buzzes, ach-Laut. Simple and very effective.' },
    { id: 'd8-05', de: 'Gibt es hier einen Supermarkt?', es: '¿Hay un supermercado por aquí?', tip: 'Gibt = "gipt" (final b hardens). "Gibt es…?" = ¿hay…?' },
    { id: 'd8-06', de: 'Ist es weit?', es: '¿Está lejos?', tip: '"ist es vait" — ei = ai. Three words, always useful.' },
    { id: 'd8-07', de: 'Nein, fünf Minuten zu Fuß.', es: 'No, cinco minutos a pie.', tip: 'What you will HEAR. zu Fuß = "tsu fuus" = on foot.' },
    { id: 'd8-08', de: 'Geradeaus.', es: 'Todo recto.', tip: '"ge-RAA-de-aus". Do not glue it to the next word.' },
    { id: 'd8-09', de: 'Links. / Rechts.', es: 'Izquierda. / Derecha.', tip: 'Rechts = "rekhts" — throat r, ich-hiss, then "ts". Drill these two until they are reflexes; you have no time to translate in traffic.' },
    { id: 'd8-10', de: 'Die erste Straße links.', es: 'La primera calle a la izquierda.', tip: 'Straße = "SHTRAA-se" — str = "shtr", ß = sharp s.' },
    { id: 'd8-11', de: 'An der Ampel rechts.', es: 'En el semáforo a la derecha.', tip: 'Ampel = traffic light. "AM-pl" — swallow the ending.' },
    { id: 'd8-12', de: 'Es ist gleich um die Ecke.', es: 'Está a la vuelta de la esquina.', tip: 'gleich = "glaikh". Ecke = "E-ke". Very common answer.' },
    { id: 'd8-13', de: 'Können Sie mir helfen?', es: '¿Puede ayudarme?', tip: 'Opens any request for help. Verb at the end again.' },
    { id: 'd8-14', de: 'Ich habe mich verlaufen.', es: 'Me he perdido.', tip: '"fer-LAU-fn". The exact phrase for being lost on foot. Gets instant sympathy.' },
    { id: 'd8-15', de: 'Ist das weit von hier?', es: '¿Está lejos de aquí?', tip: 'von = "fon" (v = f).' },
    { id: 'd8-16', de: 'Danke für die Hilfe!', es: '¡Gracias por la ayuda!', tip: 'für = "füür" (ü). Always close the exchange politely.' },
    { id: 'd8-17', de: 'Können Sie das auf der Karte zeigen?', es: '¿Puede señalarlo en el mapa?', tip: 'Your rescue move when the directions are too fast. zeigen = "TSAI-gn".' }
  ],
  drill: [
    { es: 'Perdón, ¿dónde está la estación?', de: 'Entschuldigung, wo ist der Bahnhof?', alts: ['Entschuldigung wo ist der Bahnhof'] },
    { es: '¿Cómo llego a la farmacia?', de: 'Wie komme ich zur Apotheke?', alts: ['Wie komme ich zum Apotheke'] },
    { es: '¿Hay un supermercado por aquí?', de: 'Gibt es hier einen Supermarkt?', alts: ['Gibt es hier ein Supermarkt'] },
    { es: '¿Está lejos de aquí?', de: 'Ist das weit von hier?', alts: ['Ist es weit von hier', 'Ist es weit'] },
    { es: 'Busco un hotel.', de: 'Ich suche ein Hotel.', alts: ['Ich suche ein Hotel'] },
    { es: '¿Puede ayudarme, por favor?', de: 'Können Sie mir bitte helfen?', alts: ['Können Sie mir helfen bitte', 'Können Sie mir helfen'] },
    { es: 'Me he perdido.', de: 'Ich habe mich verlaufen.', alts: ['Ich habe mich verlaufen'] },
    { es: 'La primera calle a la derecha, luego todo recto.', de: 'Die erste Straße rechts, dann geradeaus.', alts: ['Die erste Straße rechts dann geradeaus'] },
    { es: '¡Gracias por la ayuda!', de: 'Danke für die Hilfe!', alts: ['Vielen Dank für die Hilfe'] },
    { es: '[REPASO Día 5] No he entendido. ¿Puede repetirlo?', de: 'Ich habe das nicht verstanden. Können Sie das wiederholen?', alts: ['Ich habe das nicht verstanden Können Sie das bitte wiederholen'] },
    { es: '[REPASO Día 6] Me gusta cocinar. ¿Y tú?', de: 'Ich koche gern. Und du?', alts: ['Ich koche gern und du'] },
    { es: '[REPASO Día 1] Buenas tardes. ¿Cómo está usted?', de: 'Guten Tag. Wie geht es Ihnen?', alts: ['Guten Tag Wie geht es Ihnen'] }
  ],
  roleplay: {
    title: 'Lost in Munich',
    setting: 'You are on a street corner with no phone battery. You need the main station. An older gentleman is walking past — so you use "Sie".',
    youAre: 'You, lost. Stop him politely, ask, confirm you understood, thank him.',
    turns: [
      { who: 'de', de: '(er geht vorbei)', es: '(pasa de largo)', note: 'You have to stop him first.' },
      { who: 'you', task: 'Stop him politely and ask if he can help you.', model: 'Entschuldigung! Können Sie mir bitte helfen?', accept: ['entschuldigung können sie mir bitte helfen', 'entschuldigung können sie mir helfen', 'entschuldigung'] },
      { who: 'de', de: 'Ja, natürlich. Was brauchen Sie?', es: 'Sí, por supuesto. ¿Qué necesita?' },
      { who: 'you', task: 'Say you are lost and ask how to get to the main station (Hauptbahnhof).', model: 'Ich habe mich verlaufen. Wie komme ich zum Hauptbahnhof?', accept: ['ich habe mich verlaufen wie komme ich zum hauptbahnhof', 'wie komme ich zum hauptbahnhof', 'ich habe mich verlaufen wo ist der hauptbahnhof'] },
      { who: 'de', de: 'Ah, der Hauptbahnhof! Gehen Sie hier geradeaus, dann die zweite Straße links. An der Ampel rechts.', es: '¡Ah, la estación central! Vaya todo recto, luego la segunda calle a la izquierda. En el semáforo a la derecha.' },
      { who: 'you', task: 'That was fast. Ask him to repeat it more slowly.', model: 'Entschuldigung, können Sie das bitte langsamer wiederholen?', accept: ['können sie das bitte langsamer wiederholen', 'können sie bitte langsamer sprechen', 'können sie das wiederholen', 'noch einmal bitte', 'wie bitte'] },
      { who: 'de', de: 'Natürlich. Geradeaus… dann… die zweite Straße… links. Und an der Ampel… rechts.', es: 'Claro. Todo recto… luego… la segunda calle… a la izquierda. Y en el semáforo… a la derecha.' },
      { who: 'you', task: 'Confirm: straight ahead, second street left, then right. (Just say the direction words back.)', model: 'Geradeaus, die zweite Straße links, dann rechts.', accept: ['geradeaus die zweite straße links dann rechts', 'geradeaus zweite straße links dann rechts', 'geradeaus links dann rechts'] },
      { who: 'de', de: 'Genau! Es sind nur zehn Minuten zu Fuß.', es: '¡Exacto! Son solo diez minutos a pie.' },
      { who: 'you', task: 'Ask if it is far — then thank him for his help and say goodbye formally.', model: 'Ist es weit? … Vielen Dank für die Hilfe! Auf Wiedersehen!', accept: ['vielen dank für die hilfe auf wiedersehen', 'danke für die hilfe auf wiedersehen', 'vielen dank auf wiedersehen', 'danke schön auf wiedersehen'] }
    ]
  },
  shadow: [
    { label: 'DW Learn German — Nicos Weg A1, directions episode', what: 'Free structured video course. Watch the directions episode and repeat every direction phrase out loud.', url: 'https://learngerman.dw.com/en/nicos-weg/c-36519789' },
    { label: 'Forvo: rechts, Straße, geradeaus, Bahnhof', what: 'The throat r drill. Spanish j with voice added. 3 minutes.', url: 'https://forvo.com/search/rechts/de/' }
  ]
},
{
  n: 9,
  title: 'Einmal nach… — transport & travel',
  theme: 'Tickets, platforms, times, delays',
  goal: 'Buy a train ticket and understand which platform, without pointing at anything.',
  sounds: ['ae', 'z', 'ie', 'stress'],
  grammar: [
    { t: 'Ich muss nach ___ = "I have to go to ___"', d: 'No verb for "go" needed. muss + nach + city. Ich muss nach Köln. Beautifully economical.' },
    { t: 'nach for cities, zu for things', d: 'nach Berlin, nach Hause (home) — but zum Bahnhof, zur Apotheke. Cities take nach, buildings take zu.' }
  ],
  chunks: [
    { id: 'd9-01', de: 'Eine Fahrkarte nach Berlin, bitte.', es: 'Un billete a Berlín, por favor.', tip: 'Fahrkarte = "FAAR-kar-te". Stress syllable one.' },
    { id: 'd9-02', de: 'Einmal nach München, bitte.', es: 'Uno a Múnich, por favor.', lit: 'one-time to Munich', tip: 'What locals actually say at the counter. Shorter and more native than the full sentence. München = "MÜN-khn".' },
    { id: 'd9-03', de: 'Hin und zurück, bitte.', es: 'Ida y vuelta, por favor.', tip: '"hin unt tsu-RÜK" — z = ts, ü = i-tongue u-lips.' },
    { id: 'd9-04', de: 'Nur einfach, bitte.', es: 'Solo ida, por favor.', tip: 'einfach = simple / one-way. "AIN-fakh".' },
    { id: 'd9-05', de: 'Wann fährt der Zug nach Hamburg?', es: '¿Cuándo sale el tren a Hamburgo?', tip: 'fährt = "feert" (ä = Spanish e). Zug = "tsuuk" — z = ts, final g = k.' },
    { id: 'd9-06', de: 'Von welchem Gleis?', es: '¿De qué vía?', tip: 'Gleis = platform = "glais". You will need this at every German station.' },
    { id: 'd9-07', de: 'Gleis sieben.', es: 'Vía siete.', tip: 'What you will HEAR. Practise recognising Gleis + number more than saying it.' },
    { id: 'd9-08', de: 'Wo ist die Haltestelle?', es: '¿Dónde está la parada?', tip: 'Haltestelle = bus/tram stop. "HAL-te-shte-le" — st in the middle of a compound still gets "sht" because it starts the second part.' },
    { id: 'd9-09', de: 'Wo ist die U-Bahn?', es: '¿Dónde está el metro?', tip: '"UU-baan". U-Bahn = metro, S-Bahn = cercanías, Straßenbahn = tranvía.' },
    { id: 'd9-10', de: 'Hält dieser Bus am Hauptbahnhof?', es: '¿Para este autobús en la estación central?', tip: 'Hält = "helt" (ä = e). Asking the driver this is completely normal.' },
    { id: 'd9-11', de: 'Ich muss nach Köln.', es: 'Tengo que ir a Colonia.', tip: 'No "gehen" or "fahren" needed. Köln = "köln" (ö = e-tongue, o-lips).' },
    { id: 'd9-12', de: 'Wie lange dauert es?', es: '¿Cuánto tarda?', tip: '"vii LAN-ge DAU-at es". lange = long, dauern = to last.' },
    { id: 'd9-13', de: 'Der Zug hat Verspätung.', es: 'El tren lleva retraso.', tip: '"fer-SHPEE-tung" — v = f, sp = shp, ä = e. You will hear this constantly. Sorry.' },
    { id: 'd9-14', de: 'Muss ich umsteigen?', es: '¿Tengo que hacer transbordo?', tip: 'umsteigen = to change trains. "UM-shtai-gn".' },
    { id: 'd9-15', de: 'Ist dieser Platz frei?', es: '¿Está libre este asiento?', tip: '"ist DII-za plats frai". Essential on a full German train.' },
    { id: 'd9-16', de: 'Ich fahre morgen nach Berlin.', es: 'Mañana voy a Berlín.', tip: 'PRESENT tense = future. No special tense needed. "morgen" does the work.' },
    { id: 'd9-17', de: 'Wo kann ich ein Ticket kaufen?', es: '¿Dónde puedo comprar un billete?', tip: 'kaufen = "KAU-fn". Verb at the end after kann.' }
  ],
  drill: [
    { es: 'Un billete a Berlín, ida y vuelta.', de: 'Eine Fahrkarte nach Berlin, hin und zurück.', alts: ['Einmal nach Berlin hin und zurück'] },
    { es: 'Uno a Múnich, solo ida.', de: 'Einmal nach München, nur einfach.', alts: ['Eine Fahrkarte nach München nur einfach'] },
    { es: '¿Cuándo sale el tren a Hamburgo?', de: 'Wann fährt der Zug nach Hamburg?', alts: ['Wann fährt der Zug nach Hamburg'] },
    { es: '¿De qué vía?', de: 'Von welchem Gleis?', alts: ['Welches Gleis', 'Auf welchem Gleis'] },
    { es: 'Tengo que ir a Colonia mañana.', de: 'Ich muss morgen nach Köln.', alts: ['Morgen muss ich nach Köln', 'Ich muss morgen nach Koln'] },
    { es: '¿Cuánto tarda?', de: 'Wie lange dauert es?', alts: ['Wie lange dauert das'] },
    { es: '¿Dónde está la parada del metro?', de: 'Wo ist die U-Bahn-Haltestelle?', alts: ['Wo ist die U-Bahn', 'Wo ist die Haltestelle'] },
    { es: '¿Tengo que hacer transbordo?', de: 'Muss ich umsteigen?', alts: ['Muss ich umsteigen'] },
    { es: '¿Está libre este asiento?', de: 'Ist dieser Platz frei?', alts: ['Ist der Platz frei'] },
    { es: '[REPASO Día 8] ¿Cómo llego a la estación central?', de: 'Wie komme ich zum Hauptbahnhof?', alts: ['Wie komme ich zum Hauptbahnhof'] },
    { es: '[REPASO Día 4] ¿Cuánto cuesta esto?', de: 'Wie viel kostet das?', alts: ['Was kostet das'] },
    { es: '[REPASO Día 2] Tengo {{age}} años y vivo en {{city}}.', de: 'Ich bin {{age}} Jahre alt und ich wohne in {{city}}.', alts: ['Ich bin {{age}} Jahre alt und wohne in {{city}}'] }
  ],
  roleplay: {
    title: 'Ticket counter, Hauptbahnhof',
    setting: 'A real ticket window. There is a queue behind you, so be efficient. Formal "Sie".',
    youAre: 'You, travelling to Hamburg tomorrow and coming back.',
    turns: [
      { who: 'de', de: 'Guten Tag! Wie kann ich Ihnen helfen?', es: '¡Buenas! ¿Cómo puedo ayudarle?' },
      { who: 'you', task: 'Ask for one ticket to Hamburg, return.', model: 'Einmal nach Hamburg, hin und zurück, bitte.', accept: ['einmal nach hamburg hin und zurück bitte', 'eine fahrkarte nach hamburg hin und zurück', 'einmal nach hamburg hin und zuruck bitte', 'eine fahrkarte nach hamburg bitte'] },
      { who: 'de', de: 'Für heute oder für morgen?', es: '¿Para hoy o para mañana?' },
      { who: 'you', task: 'Say for tomorrow. You travel to Hamburg tomorrow.', model: 'Für morgen, bitte. Ich fahre morgen nach Hamburg.', accept: ['für morgen bitte', 'für morgen', 'morgen bitte', 'für morgen bitte ich fahre morgen nach hamburg'] },
      { who: 'de', de: 'Gut. Der ICE um 9:12 Uhr. Das macht achtundsechzig Euro.', es: 'Bien. El ICE a las 9:12. Son sesenta y ocho euros.' },
      { who: 'you', task: 'You did not catch the price. Ask her to repeat it.', model: 'Entschuldigung, können Sie das wiederholen?', accept: ['entschuldigung können sie das wiederholen', 'können sie das bitte wiederholen', 'wie bitte', 'wie viel kostet das', 'noch einmal bitte'] },
      { who: 'de', de: 'Achtundsechzig Euro. Sechs… acht. 68.', es: 'Sesenta y ocho euros. Seis… ocho. 68.' },
      { who: 'you', task: 'Say OK, with card please.', model: 'Okay, mit Karte bitte.', accept: ['okay mit karte bitte', 'mit karte bitte', 'gut mit karte bitte', 'ja mit karte bitte'] },
      { who: 'de', de: 'Danke. Hier ist Ihre Fahrkarte. Gleis elf.', es: 'Gracias. Aquí tiene su billete. Vía once.' },
      { who: 'you', task: 'Confirm by asking: platform eleven? And ask how long the journey takes.', model: 'Gleis elf? Und wie lange dauert es?', accept: ['gleis elf und wie lange dauert es', 'gleis elf', 'wie lange dauert es', 'von welchem gleis wie lange dauert es'] },
      { who: 'de', de: 'Ja, Gleis elf. Die Fahrt dauert eine Stunde und vierzig Minuten.', es: 'Sí, vía once. El viaje dura una hora y cuarenta minutos.' },
      { who: 'you', task: 'Thank her and say goodbye formally.', model: 'Vielen Dank! Auf Wiedersehen.', accept: ['vielen dank auf wiedersehen', 'danke auf wiedersehen', 'danke schön auf wiedersehen', 'vielen dank tschüss'] }
    ]
  },
  shadow: [
    { label: 'DW Nicos Weg A1 — travel / train episodes', what: 'Free and structured. Shadow the station announcements especially — they are the hardest thing to understand in real life.', url: 'https://learngerman.dw.com/en/nicos-weg/c-36519789' },
    { label: 'Forvo: Verspätung, Gleis, fährt, umsteigen', what: 'The ä = Spanish e drill, plus sp = shp. 3 minutes.', url: 'https://forvo.com/search/Versp%C3%A4tung/de/' }
  ]
},
{
  n: 10,
  title: 'Ich nehme es — shopping',
  theme: 'Sizes, prices, trying on, paying',
  goal: 'Buy something in a shop including a question and a complaint about the price.',
  sounds: ['oe', 'ue', 'z', 'eu'],
  grammar: [
    { t: 'zu + adjective = "too ___"', d: 'Exactly like Spanish "demasiado". zu teuer (too expensive), zu klein, zu groß. One word, instantly useful.' },
    { t: 'Kann ich…? = "can I…?"', d: 'Kann ich das anprobieren? Kann ich mit Karte zahlen? Verb to the end, same as können Sie. You now know this pattern cold.' }
  ],
  chunks: [
    { id: 'd10-01', de: 'Ich suche eine Jacke.', es: 'Busco una chaqueta.', tip: 'Jacke = "YA-ke" — j is Spanish y! Never the j of jamón.' },
    { id: 'd10-02', de: 'Haben Sie das in Größe M?', es: '¿Lo tienen en talla M?', tip: 'Größe = "GRÖÖ-se" — ö plus sharp ß. Sizes are said in English letters: M = "em".' },
    { id: 'd10-03', de: 'Kann ich das anprobieren?', es: '¿Puedo probármelo?', tip: '"AN-pro-bii-ren". Verb at the end after kann.' },
    { id: 'd10-04', de: 'Wo ist die Umkleidekabine?', es: '¿Dónde está el probador?', tip: 'Long but say it in parts: UM-klai-de-ka-BII-ne.' },
    { id: 'd10-05', de: 'Wie viel kostet das?', es: '¿Cuánto cuesta?', tip: 'Day 4 phrase, back again. This is spaced repetition doing its job.' },
    { id: 'd10-06', de: 'Das ist zu teuer.', es: 'Es demasiado caro.', tip: 'teuer = "TOI-a" — eu = oi, final -er = a. Say it with a slight wince.' },
    { id: 'd10-07', de: 'Das ist zu klein. / zu groß.', es: 'Es demasiado pequeño. / grande.', tip: 'groß = "groos" (long o, sharp s). klein = "klain".' },
    { id: 'd10-08', de: 'Haben Sie das in einer anderen Farbe?', es: '¿Lo tienen en otro color?', tip: 'Farbe = "FAR-be". Throat r.' },
    { id: 'd10-09', de: 'Ich nehme es.', es: 'Me lo llevo.', tip: 'Three words that close every purchase. "ikh NEE-me es".' },
    { id: 'd10-10', de: 'Ich schaue nur.', es: 'Solo estoy mirando.', tip: '"SHAU-e". Your shield against pushy shop assistants.' },
    { id: 'd10-11', de: 'Einen Moment, ich überlege.', es: 'Un momento, lo estoy pensando.', tip: 'überlege = "ü-ba-LEE-ge". Buys you thinking time politely.' },
    { id: 'd10-12', de: 'Zahlen Sie mit Karte oder bar?', es: '¿Paga con tarjeta o en efectivo?', tip: 'What you will HEAR at every till. bar = cash. Recognise it instantly.' },
    { id: 'd10-13', de: 'Mit Karte, bitte. / Bar, bitte.', es: 'Con tarjeta. / En efectivo.', tip: 'Your two possible answers. Germany loves cash — carry some.' },
    { id: 'd10-14', de: 'Haben Sie eine Tüte?', es: '¿Tiene una bolsa?', tip: 'Tüte = "TÜÜ-te" (ü!). They usually cost money and you must ask.' },
    { id: 'd10-15', de: 'Kann ich das umtauschen?', es: '¿Puedo cambiarlo?', tip: '"UM-tau-shn". Keep the receipt: der Kassenbon.' },
    { id: 'd10-16', de: 'Das gefällt mir!', es: '¡Me gusta!', tip: '"ge-FELT mia" — ä = e. More natural than "ich mag das" for things you see.' },
    { id: 'd10-17', de: 'Nein, danke. Ich überlege noch.', es: 'No, gracias. Todavía lo estoy pensando.', tip: 'The polite exit from any shop.' }
  ],
  drill: [
    { es: 'Busco una chaqueta.', de: 'Ich suche eine Jacke.', alts: ['Ich suche eine Jacke'] },
    { es: '¿Lo tienen en talla M?', de: 'Haben Sie das in Größe M?', alts: ['Haben Sie das in Grösse M', 'Haben Sie das in M'] },
    { es: '¿Puedo probármelo?', de: 'Kann ich das anprobieren?', alts: ['Kann ich das anprobieren'] },
    { es: 'Es demasiado caro.', de: 'Das ist zu teuer.', alts: ['Das ist zu teuer'] },
    { es: 'Es demasiado pequeño. ¿Lo tienen más grande?', de: 'Das ist zu klein. Haben Sie das größer?', alts: ['Das ist zu klein Haben Sie das grösser', 'Das ist zu klein'] },
    { es: 'Me lo llevo. Con tarjeta, por favor.', de: 'Ich nehme es. Mit Karte, bitte.', alts: ['Ich nehme es mit Karte bitte'] },
    { es: 'Solo estoy mirando, gracias.', de: 'Ich schaue nur, danke.', alts: ['Ich schaue nur danke'] },
    { es: '¿Tiene una bolsa?', de: 'Haben Sie eine Tüte?', alts: ['Haben Sie eine Tute'] },
    { es: '¡Me gusta! Un momento, lo estoy pensando.', de: 'Das gefällt mir! Einen Moment, ich überlege.', alts: ['Das gefällt mir Einen Moment ich überlege'] },
    { es: '[REPASO Día 9] Uno a Berlín, ida y vuelta.', de: 'Einmal nach Berlin, hin und zurück.', alts: ['Einmal nach Berlin hin und zurück'] },
    { es: '[REPASO Día 8] ¿Hay un supermercado por aquí?', de: 'Gibt es hier einen Supermarkt?', alts: ['Gibt es hier ein Supermarkt'] },
    { es: '[REPASO Día 3] Trabajo como {{job}}. ¿Y tú?', de: 'Ich arbeite als {{job}}. Und du?', alts: ['Ich arbeite als {{job}} und du'] }
  ],
  roleplay: {
    title: 'Buying a jacket',
    setting: 'A clothes shop. The assistant approaches you. Formal "Sie" throughout.',
    youAre: 'You, who needs a jacket, in M, and thinks the first one is too expensive.',
    turns: [
      { who: 'de', de: 'Guten Tag! Suchen Sie etwas Bestimmtes?', es: '¡Buenas! ¿Busca algo en concreto?' },
      { who: 'you', task: 'Say you are looking for a jacket.', model: 'Ja, ich suche eine Jacke.', accept: ['ja ich suche eine jacke', 'ich suche eine jacke', 'guten tag ich suche eine jacke'] },
      { who: 'de', de: 'Gerne. Welche Größe haben Sie?', es: 'Con gusto. ¿Qué talla tiene?' },
      { who: 'you', task: 'Ask if they have it in size M.', model: 'Haben Sie das in Größe M?', accept: ['haben sie das in größe m', 'haben sie das in grösse m', 'größe m bitte', 'in größe m', 'ich habe größe m'] },
      { who: 'de', de: 'Ja, hier. Diese Jacke kostet hundertneunzig Euro.', es: 'Sí, aquí. Esta chaqueta cuesta ciento noventa euros.' },
      { who: 'you', task: 'Say that is too expensive.', model: 'Oh, das ist zu teuer.', accept: ['oh das ist zu teuer', 'das ist zu teuer', 'das ist mir zu teuer', 'zu teuer'] },
      { who: 'de', de: 'Verstehe. Wir haben auch diese hier für sechzig Euro.', es: 'Entiendo. También tenemos esta por sesenta euros.' },
      { who: 'you', task: 'Say you like it, and ask if you can try it on.', model: 'Das gefällt mir! Kann ich das anprobieren?', accept: ['das gefällt mir kann ich das anprobieren', 'kann ich das anprobieren', 'das gefällt mir kann ich es anprobieren', 'ja kann ich das anprobieren'] },
      { who: 'de', de: 'Natürlich, die Umkleidekabine ist dort hinten. … Und, passt sie?', es: 'Por supuesto, el probador está al fondo. … ¿Y qué, le queda bien?' },
      { who: 'you', task: 'Say yes, it is good — you will take it.', model: 'Ja, sie ist gut. Ich nehme es.', accept: ['ja sie ist gut ich nehme es', 'ja ich nehme es', 'ja sie passt ich nehme es', 'ich nehme es'] },
      { who: 'de', de: 'Sehr gut. Zahlen Sie mit Karte oder bar?', es: 'Muy bien. ¿Paga con tarjeta o en efectivo?' },
      { who: 'you', task: 'Say with card — and ask if they have a bag.', model: 'Mit Karte, bitte. Haben Sie eine Tüte?', accept: ['mit karte bitte haben sie eine tüte', 'mit karte bitte', 'bar bitte haben sie eine tüte', 'mit karte haben sie eine tute'] }
    ]
  },
  shadow: [
    { label: 'Easy German — shopping / Supermarkt episode', what: 'Focus on the staff lines. "Zahlen Sie mit Karte oder bar?" at full speed must become automatic recognition.', url: 'https://www.youtube.com/@EasyGerman' },
    { label: 'Forvo: Größe, teuer, Tüte, gefällt', what: 'ö + eu + ü in one set — the three sounds Spanish does not have. 3 minutes.', url: 'https://forvo.com/search/Gr%C3%B6%C3%9Fe/de/' }
  ]
},
{
  n: 11,
  title: 'Das ist meine Familie — people',
  theme: 'Family, partners, friends, inviting someone',
  goal: 'Introduce the people in your life and invite someone somewhere.',
  sounds: ['ei', 'eu', 'w', 'ich'],
  grammar: [
    { t: 'mein / meine', d: 'meine for die-words and all plurals (meine Frau, meine Freunde), mein for der/das-words (mein Mann, mein Bruder). Same logic as Spanish mi/mis but by gender rather than number.' },
    { t: 'kein = "no / not any"', d: 'Ich habe keine Kinder = I have no children. Use kein with nouns, nicht with everything else. Ich habe keine Zeit = no tengo tiempo.' }
  ],
  chunks: [
    { id: 'd11-01', de: 'Das ist meine Frau.', es: 'Esta es mi mujer.', tip: 'Frau = "frau". Also means "woman" and "Mrs" — context does the work.' },
    { id: 'd11-02', de: 'Das ist mein Mann.', es: 'Este es mi marido.', tip: 'Mann with a short a and a long nn. Mann = husband/man.' },
    { id: 'd11-03', de: 'Das ist mein Freund. / meine Freundin.', es: 'Este es mi novio. / mi novia.', tip: 'Careful: "mein Freund" = my boyfriend. For a male friend without romance, say "ein Freund von mir". Freund = "froint" (eu = oi).' },
    { id: 'd11-04', de: 'Wir sind seit drei Jahren zusammen.', es: 'Llevamos tres años juntos.', tip: 'PRESENT tense with "seit" again. Jahren = "YAA-ren".' },
    { id: 'd11-05', de: 'Ich habe einen Bruder und eine Schwester.', es: 'Tengo un hermano y una hermana.', tip: 'Schwester = "SHVES-ta" — sch = sh, w = v, -er = a.' },
    { id: 'd11-06', de: 'Hast du Geschwister?', es: '¿Tienes hermanos?', tip: 'Geschwister = siblings, one word for both genders. Very common question.' },
    { id: 'd11-07', de: 'Meine Familie wohnt in {{country}}.', es: 'Mi familia vive en {{country}}.', tip: 'Familie = "fa-MII-lie", stress the MII.' },
    { id: 'd11-08', de: 'Hast du Kinder?', es: '¿Tienes hijos?', tip: 'Kinder = "KIN-da".' },
    { id: 'd11-09', de: 'Nein, ich habe keine Kinder.', es: 'No, no tengo hijos.', tip: 'keine, not nicht. With nouns always kein/keine.' },
    { id: 'd11-10', de: 'Meine Eltern wohnen in {{city}}.', es: 'Mis padres viven en {{city}}.', tip: 'Eltern = parents. Plural verb: wohnen.' },
    { id: 'd11-11', de: 'Wie heißt dein Bruder?', es: '¿Cómo se llama tu hermano?', tip: 'dein = your (informal). Day 1 grammar, new slot.' },
    { id: 'd11-12', de: 'Möchtest du mitkommen?', es: '¿Quieres venir?', tip: 'mitkommen = to come along. "MIT-ko-men". Warm and inviting.' },
    { id: 'd11-13', de: 'Komm doch vorbei!', es: '¡Pásate por aquí!', tip: '"doch" adds friendly insistence — untranslatable but very German. "vor-BAI".' },
    { id: 'd11-14', de: 'Wir treffen uns um acht.', es: 'Nos vemos a las ocho.', tip: 'treffen = to meet. "TRE-fn uns um akht".' },
    { id: 'd11-15', de: 'Hast du am Samstag Zeit?', es: '¿Tienes tiempo el sábado?', tip: 'Zeit = "tsait" — z = ts, ei = ai. The standard way to propose plans.' },
    { id: 'd11-16', de: 'Ich habe leider keine Zeit.', es: 'Lo siento, no tengo tiempo.', tip: 'leider = unfortunately = "LAI-da". The polite no.' },
    { id: 'd11-17', de: 'Das ist ein Freund von mir.', es: 'Este es un amigo mío.', tip: 'Use this, not "mein Freund", for platonic male friends — unless you want to surprise people.' }
  ],
  drill: [
    { es: 'Esta es mi mujer. / Este es mi marido.', de: 'Das ist meine Frau. / Das ist mein Mann.', alts: ['Das ist meine Frau', 'Das ist mein Mann'] },
    { es: 'Tengo un hermano y una hermana.', de: 'Ich habe einen Bruder und eine Schwester.', alts: ['Ich habe ein Bruder und eine Schwester'] },
    { es: '¿Tienes hermanos?', de: 'Hast du Geschwister?', alts: ['Haben Sie Geschwister'] },
    { es: 'Mi familia vive en {{country}}.', de: 'Meine Familie wohnt in {{country}}.', alts: ['Meine Familie lebt in {{country}}'] },
    { es: 'No, no tengo hijos.', de: 'Nein, ich habe keine Kinder.', alts: ['Nein ich habe keine Kinder'] },
    { es: 'Llevamos tres años juntos.', de: 'Wir sind seit drei Jahren zusammen.', alts: ['Wir sind seit drei Jahren zusammen'] },
    { es: '¿Tienes tiempo el sábado? ¿Quieres venir?', de: 'Hast du am Samstag Zeit? Möchtest du mitkommen?', alts: ['Hast du am Samstag Zeit Möchtest du mitkommen'] },
    { es: 'Nos vemos a las ocho.', de: 'Wir treffen uns um acht.', alts: ['Wir treffen uns um acht Uhr'] },
    { es: 'Lo siento, no tengo tiempo.', de: 'Ich habe leider keine Zeit.', alts: ['Leider habe ich keine Zeit', 'Ich habe keine Zeit'] },
    { es: '[REPASO Día 10] Es demasiado caro. Solo estoy mirando.', de: 'Das ist zu teuer. Ich schaue nur.', alts: ['Das ist zu teuer Ich schaue nur'] },
    { es: '[REPASO Día 6] Me gusta cocinar con mis amigos.', de: 'Ich koche gern mit meinen Freunden.', alts: ['Ich koche gern mit meinen Freunden'] },
    { es: '[REPASO Día 5] ¿Qué significa esa palabra?', de: 'Was bedeutet das?', alts: ['Was bedeutet dieses Wort', 'Was bedeutet das'] }
  ],
  roleplay: {
    title: 'Meeting your partner\'s mother',
    setting: 'A living room. Coffee and cake on the table. She is older, so you use "Sie" — and she will be charmed that you try.',
    youAre: 'You, making a good impression with simple, complete sentences.',
    turns: [
      { who: 'de', de: 'Guten Tag, {{name}}! Schön, Sie endlich kennenzulernen.', es: '¡Buenas tardes, {{name}}! Qué bien conocerle por fin.' },
      { who: 'you', task: 'Greet her formally and say you are pleased too.', model: 'Guten Tag! Freut mich sehr!', accept: ['guten tag freut mich sehr', 'guten tag freut mich', 'guten tag sehr erfreut', 'freut mich sehr'] },
      { who: 'de', de: 'Mein Deutsch-Tipp: sprechen Sie einfach! Haben Sie Geschwister, {{name}}?', es: 'Mi consejo de alemán: ¡hable sin más! ¿Tiene hermanos, {{name}}?' },
      { who: 'you', task: 'Say you have a brother and a sister.', model: 'Ja, ich habe einen Bruder und eine Schwester.', accept: ['ja ich habe einen bruder und eine schwester', 'ich habe einen bruder und eine schwester', 'ja ich habe ein bruder und eine schwester', 'nein ich habe keine geschwister'] },
      { who: 'de', de: 'Und wo wohnt Ihre Familie?', es: '¿Y dónde vive su familia?' },
      { who: 'you', task: 'Say your family lives in {{country}}.', model: 'Meine Familie wohnt in {{country}}.', accept: ['meine familie wohnt in {{country}}', 'meine familie lebt in {{country}}', 'sie wohnt in {{country}}'] },
      { who: 'de', de: 'Vermissen Sie sie? … Entschuldigung, "vermissen" heißt: fühlen Sie sich traurig ohne sie?', es: '¿Les echa de menos? … Perdón, "vermissen" significa: ¿se siente triste sin ellos?' },
      { who: 'you', task: 'Say ah, you understand — and yes, a little. (Use "Ach so" and "ein bisschen".)', model: 'Ach so, ich verstehe! Ja, ein bisschen.', accept: ['ach so ich verstehe ja ein bisschen', 'ach so ja ein bisschen', 'ja ein bisschen', 'ich verstehe ja ein bisschen'] },
      { who: 'de', de: 'Das ist normal. Möchten Sie noch einen Kaffee?', es: 'Es normal. ¿Quiere otro café?' },
      { who: 'you', task: 'Say yes please, gladly — and that the cake was very tasty.', model: 'Ja, gerne! Der Kuchen war sehr lecker.', accept: ['ja gerne der kuchen war sehr lecker', 'ja gerne', 'ja bitte der kuchen war sehr lecker', 'ja gern der kuchen war lecker'] },
      { who: 'de', de: 'Das freut mich! Kommen Sie doch am Samstag zum Abendessen vorbei?', es: '¡Me alegro! ¿Por qué no se pasa el sábado a cenar?' },
      { who: 'you', task: 'Accept: say yes, you have time on Saturday, with pleasure.', model: 'Ja, am Samstag habe ich Zeit. Sehr gerne!', accept: ['ja am samstag habe ich zeit sehr gerne', 'ja ich habe am samstag zeit', 'ja gerne am samstag habe ich zeit', 'ja sehr gerne'] }
    ]
  },
  shadow: [
    { label: 'Easy German — family / Familie episode', what: 'Collect the family words you personally need. Ignore the rest — you do not need "Schwiegermutter" on day 11.', url: 'https://www.youtube.com/@EasyGerman' },
    { label: 'Forvo: Freund, Freundin, Geschwister, Zeit', what: 'eu = oi plus z = ts. 2 minutes.', url: 'https://forvo.com/search/Geschwister/de/' }
  ]
}
];
