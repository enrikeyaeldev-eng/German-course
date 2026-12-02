// Days 1-4. {{tokens}} are replaced with the learner's profile at render time.
export const DAYS_1_4 = [
{
  n: 1,
  title: 'Hallo! — first contact',
  theme: 'Greetings, names, goodbyes',
  goal: 'Greet someone, say your name, ask theirs, and leave politely — without thinking.',
  sounds: ['h', 'ich', 'w', 'ei'],
  grammar: [
    { t: 'du vs. Sie', d: 'Exactly like Spanish tú vs. usted. "du" for friends, family, kids, anyone your age in a bar. "Sie" for strangers, shops, work, anyone older. Default to Sie with adults you do not know — nobody is ever offended by Sie.' },
    { t: 'Verbs end in -e for "ich"', d: 'ich heiße, ich komme, ich wohne. Almost every "I" form ends in -e. That one letter gets you a long way.' }
  ],
  chunks: [
    { id: 'd1-01', de: 'Hallo!', es: '¡Hola!', tip: 'The h is NOT silent — puff of air. "HA-lo", stress on HA.' },
    { id: 'd1-02', de: 'Guten Morgen!', es: '¡Buenos días! (hasta ~11h)', tip: '"GUU-ten MOR-gn" — swallow that final -en.' },
    { id: 'd1-03', de: 'Guten Tag!', es: '¡Buenos días / buenas tardes! (formal, todo el día)', lit: 'good day', tip: 'Final -g hardens: "taak". Your safest formal greeting anywhere.' },
    { id: 'd1-04', de: 'Guten Abend!', es: '¡Buenas noches! (al llegar, a partir de ~18h)', tip: 'Do not glue the words: "guten | AA-bnt". Final d = t.' },
    { id: 'd1-05', de: 'Wie geht es dir?', es: '¿Cómo estás? (informal)', lit: 'how goes it to-you', tip: 'w = buzzing v, ie = long "ii". "vii GEET es DIIa". Spoken fast it becomes "Wie gehts?"' },
    { id: 'd1-06', de: 'Wie geht es Ihnen?', es: '¿Cómo está usted? (formal)', tip: 'Ihnen = "II-nen". Capital I always means the formal you.' },
    { id: 'd1-07', de: 'Mir geht es gut, danke.', es: 'Estoy bien, gracias.', lit: 'to-me goes it well', tip: 'Not "ich bin gut" — that means you are morally good. Always "mir geht es gut".' },
    { id: 'd1-08', de: 'Und dir?', es: '¿Y tú?', tip: 'Three letters that keep a conversation alive. Always bounce the question back.' },
    { id: 'd1-09', de: 'Ich heiße {{name}}.', es: 'Me llamo {{name}}.', lit: 'I am-called {{name}}', tip: 'ich = soft hiss, ei = "ai", ß = sharp s. "ikh HAI-se".' },
    { id: 'd1-10', de: 'Wie heißt du?', es: '¿Cómo te llamas?', tip: '"vii HAIST duu". The -t ending is the "du" form.' },
    { id: 'd1-11', de: 'Freut mich!', es: '¡Encantado/a!', lit: 'it-pleases me', tip: 'eu = "oi": "FROIT mikh". The normal, everyday "nice to meet you".' },
    { id: 'd1-12', de: 'Bitte.', es: 'Por favor. / De nada. / Aquí tienes.', tip: 'The most useful word in German — it is please, you are welcome, and here you go. Final -e is a lazy half-e: "BI-te".' },
    { id: 'd1-13', de: 'Danke!', es: '¡Gracias!', tip: '"DAN-ke". Stronger: Danke schön / Vielen Dank.' },
    { id: 'd1-14', de: 'Entschuldigung!', es: '¡Perdón! / ¡Disculpe!', tip: 'Stress breaks the rule: ent-SCHUL-di-gung. "sch" = sh. Use it to stop a stranger OR to apologise.' },
    { id: 'd1-15', de: 'Tschüss!', es: '¡Chao! (informal)', tip: '"tsch" = Spanish ch with a t in front, then ü (i-tongue, u-lips): "chüss".' },
    { id: 'd1-16', de: 'Auf Wiedersehen!', es: '¡Hasta la vista! (formal)', lit: 'on again-seeing', tip: '"auf VII-da-zeen" — ie = ii, s before vowel buzzes.' },
    { id: 'd1-17', de: 'Bis bald!', es: '¡Hasta pronto!', tip: 'Final d = t: "bis BALT".' },
    { id: 'd1-18', de: 'Ja. / Nein.', es: 'Sí. / No.', tip: 'ja = "ya" (Spanish y, never the j of jamón). nein = "nain".' }
  ],
  drill: [
    { es: '¡Hola! ¿Cómo estás? (informal)', de: 'Hallo! Wie geht es dir?', alts: ['Hallo Wie gehts', 'Hallo! Wie geht es dir', 'Hallo Wie geht es dir?'] },
    { es: 'Estoy bien, gracias. ¿Y tú?', de: 'Mir geht es gut, danke. Und dir?', alts: ['Mir gehts gut danke und dir', 'Danke, gut. Und dir?'] },
    { es: 'Me llamo {{name}}.', de: 'Ich heiße {{name}}.', alts: ['Mein Name ist {{name}}'] },
    { es: '¿Cómo te llamas?', de: 'Wie heißt du?', alts: ['Wie ist dein Name'] },
    { es: '¡Encantado!', de: 'Freut mich!', alts: ['Freut mich sehr', 'Sehr erfreut'] },
    { es: '¿Cómo está usted? (formal)', de: 'Wie geht es Ihnen?', alts: ['Wie gehts Ihnen'] },
    { es: 'Buenas tardes (formal, al entrar en una tienda)', de: 'Guten Tag!', alts: ['Guten Tag'] },
    { es: 'Perdón, ¿cómo se llama usted?', de: 'Entschuldigung, wie heißen Sie?', alts: ['Entschuldigung wie ist Ihr Name'] },
    { es: '¡Chao, hasta pronto!', de: 'Tschüss, bis bald!', alts: ['Tschüss bis bald'] },
    { es: 'Gracias. ¡Hasta la vista! (formal)', de: 'Danke. Auf Wiedersehen!', alts: ['Vielen Dank Auf Wiedersehen'] }
  ],
  roleplay: {
    title: 'At a party in Berlin',
    setting: 'A friend of a friend turns to you with a beer in hand. She is your age, so she uses "du".',
    youAre: 'You. Be friendly, give full sentences, and always ask something back.',
    turns: [
      { who: 'de', de: 'Hallo! Ich heiße Lena.', es: '¡Hola! Me llamo Lena.' },
      { who: 'you', task: 'Greet her and say your name.', model: 'Hallo! Ich heiße {{name}}.', accept: ['hallo ich heiße {{name}}', 'hallo ich bin {{name}}', 'hallo mein name ist {{name}}', 'ich heiße {{name}}'] },
      { who: 'de', de: 'Freut mich, {{name}}! Wie geht es dir?', es: '¡Encantada, {{name}}! ¿Cómo estás?' },
      { who: 'you', task: 'Say you are fine, thank her, and ask her back.', model: 'Mir geht es gut, danke. Und dir?', accept: ['mir geht es gut danke und dir', 'mir gehts gut danke und dir', 'danke gut und dir', 'mir geht es gut danke und du'] },
      { who: 'de', de: 'Auch gut, danke! Sprichst du Deutsch?', es: '¡Bien también, gracias! ¿Hablas alemán?' },
      { who: 'you', task: 'Say yes, a little bit. (New: "ein bisschen" = un poco)', model: 'Ja, ein bisschen.', accept: ['ja ein bisschen', 'ein bisschen', 'ja ein bisschen deutsch', 'ja nur ein bisschen'] },
      { who: 'de', de: 'Super! Das ist schon sehr gut. Also, bis später!', es: '¡Súper! Eso ya está muy bien. ¡Bueno, hasta luego!' },
      { who: 'you', task: 'Say bye and "see you soon".', model: 'Tschüss, bis bald!', accept: ['tschüss bis bald', 'tschüss bis später', 'tschüss', 'ciao bis bald'] }
    ]
  },
  shadow: [
    { label: 'Slow German — any episode, first 60 seconds', what: 'Do not try to understand. Just copy the MELODY. Play 10 seconds, pause, imitate out loud, repeat 5x.', url: 'https://slowgerman.com/' },
    { label: 'Forvo: "Guten Tag", "Tschüss", "Entschuldigung"', what: 'Type each word, hit play, record yourself saying it, compare. 3 minutes total.', url: 'https://forvo.com/languages/de/' }
  ]
},
{
  n: 2,
  title: 'Ich bin… — you in five sentences',
  theme: 'Where you are from, where you live, languages, age',
  goal: 'Deliver five true sentences about yourself without pausing, and ask the same back.',
  sounds: ['z', 's_voiced', 'ie', 'ei', 'j'],
  grammar: [
    { t: 'Verb endings: -e / -st / -t', d: 'ich komme, du kommst, er/sie kommt. Three endings cover almost every conversation. That is the whole present tense you need this week.' },
    { t: 'No "soy un…"', d: 'German drops the article with professions and nationalities: Ich bin Programmierer (not "ein"). Spanish says "soy un programador"; German does not.' }
  ],
  chunks: [
    { id: 'd2-01', de: 'Ich komme aus {{country}}.', es: 'Soy de {{country}}.', lit: 'I come from {{country}}', tip: '"aus" = "aus" like Spanish *aula*. Say it as one unit: ich-komme-aus.' },
    { id: 'd2-02', de: 'Woher kommst du?', es: '¿De dónde eres?', lit: 'from-where come you', tip: '"vo-HEER komst duu". w = buzzing v.' },
    { id: 'd2-03', de: 'Ich wohne in {{city}}.', es: 'Vivo en {{city}}.', tip: '"VOO-ne". Note: wohnen = to live/reside, leben = to be alive. Use wohnen for a city.' },
    { id: 'd2-04', de: 'Wo wohnst du?', es: '¿Dónde vives?', tip: '"voo VOONST duu".' },
    { id: 'd2-05', de: 'Ich bin {{age}} Jahre alt.', es: 'Tengo {{age}} años.', lit: 'I am {{age}} years old', tip: 'German is "I AM x years", never "I have x years" like Spanish. Jahre = "YA-re" — j is Spanish y!' },
    { id: 'd2-06', de: 'Ich spreche Spanisch.', es: 'Hablo español.', tip: '"SHPA-nish" — sp at the start = "shp". The soft ich-hiss in spreche.' },
    { id: 'd2-07', de: 'Ich spreche ein bisschen Deutsch.', es: 'Hablo un poco de alemán.', tip: 'Deutsch = "DOITCH" (eu = oi). Your most honest and most useful sentence.' },
    { id: 'd2-08', de: 'Ich lerne Deutsch.', es: 'Estoy aprendiendo alemán.', tip: 'German has no present continuous — "ich lerne" covers both "I learn" and "I am learning". One less thing to worry about.' },
    { id: 'd2-09', de: 'Sprichst du Englisch?', es: '¿Hablas inglés?', tip: 'The vowel changes in the du-form: spreche -> sprichst. Learn it as a whole chunk.' },
    { id: 'd2-10', de: 'Ich bin seit zwei Jahren hier.', es: 'Llevo dos años aquí.', lit: 'I am since two years here', tip: 'zwei = "tsvai". z is ALWAYS ts.' },
    { id: 'd2-11', de: 'Und du? Woher kommst du?', es: '¿Y tú? ¿De dónde eres?', tip: 'Bouncing the question back is the single habit that makes you sound conversational.' },
    { id: 'd2-12', de: 'Ich bin aus {{country}}, aber ich wohne in {{city}}.', es: 'Soy de {{country}}, pero vivo en {{city}}.', tip: 'Your first compound sentence. "aber" = pero.' },
    { id: 'd2-13', de: 'eins, zwei, drei, vier, fünf', es: 'uno, dos, tres, cuatro, cinco', tip: 'eins="ains", zwei="tsvai", drei="drai", vier="FIIa" (ie=ii, r=a), fünf="fünf" (i-tongue u-lips).' },
    { id: 'd2-14', de: 'sechs, sieben, acht, neun, zehn', es: 'seis, siete, ocho, nueve, diez', tip: 'sechs="zeks" (s buzzes, chs=ks), sieben="ZII-bn", acht="ajt" (Spanish j!), neun="noin", zehn="tseen".' }
  ],
  drill: [
    { es: 'Soy de {{country}}.', de: 'Ich komme aus {{country}}.', alts: ['Ich bin aus {{country}}'] },
    { es: '¿De dónde eres?', de: 'Woher kommst du?', alts: ['Woher kommen Sie'] },
    { es: 'Vivo en {{city}}.', de: 'Ich wohne in {{city}}.', alts: ['Ich lebe in {{city}}'] },
    { es: 'Tengo {{age}} años.', de: 'Ich bin {{age}} Jahre alt.', alts: ['Ich bin {{age}}'] },
    { es: 'Hablo español e inglés.', de: 'Ich spreche Spanisch und Englisch.', alts: ['Ich spreche Spanisch und Englisch'] },
    { es: 'Hablo un poco de alemán.', de: 'Ich spreche ein bisschen Deutsch.', alts: ['Ich spreche nur ein bisschen Deutsch'] },
    { es: 'Estoy aprendiendo alemán.', de: 'Ich lerne Deutsch.', alts: ['Ich lerne gerade Deutsch'] },
    { es: '¿Hablas inglés?', de: 'Sprichst du Englisch?', alts: ['Sprechen Sie Englisch'] },
    { es: 'Soy de {{country}}, pero vivo en {{city}}.', de: 'Ich komme aus {{country}}, aber ich wohne in {{city}}.', alts: ['Ich bin aus {{country}} aber ich wohne in {{city}}'] },
    { es: '[REPASO Día 1] ¡Encantado! ¿Cómo estás?', de: 'Freut mich! Wie geht es dir?', alts: ['Freut mich Wie gehts dir'] },
    { es: '[REPASO Día 1] Me llamo {{name}}.', de: 'Ich heiße {{name}}.', alts: ['Mein Name ist {{name}}'] }
  ],
  roleplay: {
    title: 'The Sprachcafé',
    setting: 'A language-exchange café. Someone sits down opposite you and starts the standard script. This is the conversation you will have 100 times.',
    youAre: 'You. Answer with FULL sentences, then ask back.',
    turns: [
      { who: 'de', de: 'Hallo! Ich bin Jonas. Wie heißt du?', es: '¡Hola! Soy Jonas. ¿Cómo te llamas?' },
      { who: 'you', task: 'Say your name and that you are pleased to meet him.', model: 'Ich heiße {{name}}. Freut mich!', accept: ['ich heiße {{name}} freut mich', 'ich bin {{name}} freut mich', 'ich heiße {{name}}'] },
      { who: 'de', de: 'Freut mich auch! Woher kommst du?', es: '¡Encantado también! ¿De dónde eres?' },
      { who: 'you', task: 'Say where you are from, and ask him back.', model: 'Ich komme aus {{country}}. Und du?', accept: ['ich komme aus {{country}} und du', 'ich bin aus {{country}} und du', 'ich komme aus {{country}}'] },
      { who: 'de', de: 'Ich komme aus Hamburg. Und wo wohnst du jetzt?', es: 'Soy de Hamburgo. ¿Y dónde vives ahora?' },
      { who: 'you', task: 'Say where you live.', model: 'Ich wohne in {{city}}.', accept: ['ich wohne in {{city}}', 'ich lebe in {{city}}'] },
      { who: 'de', de: 'Schön! Sprichst du schon gut Deutsch?', es: '¡Bonito! ¿Ya hablas bien alemán?' },
      { who: 'you', task: 'Say you speak a little German and that you are learning.', model: 'Ich spreche ein bisschen Deutsch. Ich lerne noch.', accept: ['ich spreche ein bisschen deutsch ich lerne noch', 'ich spreche ein bisschen deutsch', 'nein ich spreche nur ein bisschen deutsch'] },
      { who: 'de', de: 'Das ist schon super! Welche Sprachen sprichst du noch?', es: '¡Ya está muy bien! ¿Qué otros idiomas hablas?' },
      { who: 'you', task: 'Say you speak Spanish and English.', model: 'Ich spreche Spanisch und Englisch.', accept: ['ich spreche spanisch und englisch', 'spanisch und englisch'] }
    ]
  },
  shadow: [
    { label: 'Easy German — "Woher kommst du?" street interviews', what: 'Watch with German subtitles ON. Pause after each answer and copy the person out loud, same speed, same melody.', url: 'https://www.youtube.com/@EasyGerman' },
    { label: 'Numbers 1-10 on Forvo', what: 'Listen and repeat each number 3x. Focus: zwei (tsvai), vier (FIIa), sechs (zeks), acht (Spanish j).', url: 'https://forvo.com/languages/de/' }
  ]
},
{
  n: 3,
  title: 'Was machst du? — work & tech',
  theme: 'Your job, your company, talking about computers',
  goal: 'Explain what you do for a living in three sentences and ask someone else about theirs.',
  sounds: ['ue', 'sch', 'r', 'v', 'stress'],
  grammar: [
    { t: 'als = "as a"', d: 'Ich arbeite als Entwickler = I work as a developer. No article after "als". Perfect ready-made frame: Ich arbeite als ___.' },
    { t: 'bei = "at (a company)"', d: 'Ich arbeite bei Google. Use "bei" for employers, "in" for places: Ich arbeite in einem Büro.' }
  ],
  chunks: [
    { id: 'd3-01', de: 'Was machst du?', es: '¿A qué te dedicas?', lit: 'what make you', tip: 'Short for "Was machst du beruflich?". "vas MAKHST duu" — ach-Laut = Spanish j.' },
    { id: 'd3-02', de: 'Was machen Sie beruflich?', es: '¿A qué se dedica usted?', tip: 'The formal version. beruflich = "be-RUUF-likh".' },
    { id: 'd3-03', de: 'Ich arbeite als {{job}}.', es: 'Trabajo como {{job}}.', tip: 'ARbeite — stress the FIRST syllable, always. No article after als.' },
    { id: 'd3-04', de: 'Ich bin Softwareentwickler.', es: 'Soy desarrollador de software.', tip: '"ZOFT-ver-ent-VIK-la". No "ein"! Final -er = "a".' },
    { id: 'd3-05', de: 'Ich arbeite mit Computern.', es: 'Trabajo con ordenadores.', tip: 'Computer keeps English stress: com-PIU-ta. Your safest fallback if the exact job title fails.' },
    { id: 'd3-06', de: 'Ich programmiere.', es: 'Programo.', tip: '"pro-gra-MII-re" — stress on MII, because it is a loanword.' },
    { id: 'd3-07', de: 'Ich arbeite bei {{company}}.', es: 'Trabajo en {{company}}.', tip: '"bei" = "bai". bei + company, in + building.' },
    { id: 'd3-08', de: 'Ich arbeite im Homeoffice.', es: 'Trabajo desde casa.', tip: 'Germans really say "Homeoffice" — and it means WFH, not a room. "im" = in dem.' },
    { id: 'd3-09', de: 'Ich arbeite im Büro.', es: 'Trabajo en la oficina.', tip: 'Büro = "bü-ROO". ü = Spanish i tongue + u lips. Stress on the second syllable.' },
    { id: 'd3-10', de: 'Meine Arbeit ist interessant.', es: 'Mi trabajo es interesante.', tip: 'interessant = "in-te-re-SANT", stress at the end.' },
    { id: 'd3-11', de: 'Das klingt interessant!', es: '¡Suena interesante!', tip: 'Your all-purpose "I am listening" reaction. Use it constantly.' },
    { id: 'd3-12', de: 'Und was machst du?', es: '¿Y tú a qué te dedicas?', tip: 'Bounce it back. Always.' },
    { id: 'd3-13', de: 'Ich arbeite viel.', es: 'Trabajo mucho.', tip: 'viel = "fiil" — v is f, ie is long ii.' },
    { id: 'd3-14', de: 'Ich mag meine Arbeit.', es: 'Me gusta mi trabajo.', tip: '"mag" = "maak". Simple and very reusable: Ich mag + thing.' },
    { id: 'd3-15', de: 'Ich arbeite seit drei Jahren dort.', es: 'Trabajo allí desde hace tres años.', tip: 'seit + time = "since/for". German uses PRESENT tense here, Spanish uses "llevo".' }
  ],
  drill: [
    { es: '¿A qué te dedicas?', de: 'Was machst du?', alts: ['Was machst du beruflich', 'Was machen Sie beruflich'] },
    { es: 'Trabajo como {{job}}.', de: 'Ich arbeite als {{job}}.', alts: ['Ich bin {{job}}'] },
    { es: 'Trabajo con ordenadores.', de: 'Ich arbeite mit Computern.', alts: ['Ich arbeite mit Computer'] },
    { es: 'Trabajo en {{company}}.', de: 'Ich arbeite bei {{company}}.', alts: ['Ich arbeite für {{company}}'] },
    { es: 'Trabajo desde casa.', de: 'Ich arbeite im Homeoffice.', alts: ['Ich arbeite von zu Hause'] },
    { es: 'Me gusta mi trabajo.', de: 'Ich mag meine Arbeit.', alts: ['Meine Arbeit ist gut'] },
    { es: '¡Suena interesante! ¿Y tú?', de: 'Das klingt interessant! Und du?', alts: ['Das klingt interessant und du'] },
    { es: '[REPASO Día 2] Soy de {{country}} y vivo en {{city}}.', de: 'Ich komme aus {{country}} und ich wohne in {{city}}.', alts: ['Ich komme aus {{country}} und wohne in {{city}}'] },
    { es: '[REPASO Día 2] Hablo un poco de alemán.', de: 'Ich spreche ein bisschen Deutsch.', alts: ['Ich spreche nur ein bisschen Deutsch'] },
    { es: '[REPASO Día 1] Perdón, ¿cómo se llama usted?', de: 'Entschuldigung, wie heißen Sie?', alts: ['Entschuldigung wie ist Ihr Name'] }
  ],
  roleplay: {
    title: 'Small talk at a tech meetup',
    setting: 'A Berlin developer meetup. Someone with a laptop sticker collection asks you the inevitable question.',
    youAre: 'You. Keep it simple but complete. Ask back at least once.',
    turns: [
      { who: 'de', de: 'Hi! Ich bin Max. Arbeitest du auch in der Tech-Branche?', es: '¡Hola! Soy Max. ¿Tú también trabajas en el sector tecnológico?' },
      { who: 'you', task: 'Say yes and that you work with computers.', model: 'Ja, ich arbeite mit Computern.', accept: ['ja ich arbeite mit computern', 'ja ich arbeite mit computer', 'ja ich bin {{job}}', 'ja ich arbeite als {{job}}'] },
      { who: 'de', de: 'Cool! Und was genau machst du?', es: '¡Guay! ¿Y qué haces exactamente?' },
      { who: 'you', task: 'Say you work as {{job}}.', model: 'Ich arbeite als {{job}}.', accept: ['ich arbeite als {{job}}', 'ich bin {{job}}'] },
      { who: 'de', de: 'Und wo arbeitest du?', es: '¿Y dónde trabajas?' },
      { who: 'you', task: 'Say you work at {{company}}, from home.', model: 'Ich arbeite bei {{company}}, im Homeoffice.', accept: ['ich arbeite bei {{company}} im homeoffice', 'ich arbeite bei {{company}}', 'ich arbeite im homeoffice'] },
      { who: 'de', de: 'Homeoffice ist super, oder? Magst du deine Arbeit?', es: '¿El teletrabajo está genial, no? ¿Te gusta tu trabajo?' },
      { who: 'you', task: 'Say yes, you like your work, and ask what HE does.', model: 'Ja, ich mag meine Arbeit. Und was machst du?', accept: ['ja ich mag meine arbeit und was machst du', 'ja ich mag meine arbeit', 'ja und was machst du'] },
      { who: 'de', de: 'Ich bin Designer bei einem Startup. Seit zwei Jahren.', es: 'Soy diseñador en una startup. Desde hace dos años.' },
      { who: 'you', task: 'React: say that sounds interesting.', model: 'Das klingt interessant!', accept: ['das klingt interessant', 'das ist interessant', 'interessant'] }
    ]
  },
  shadow: [
    { label: 'Easy German — "Was ist dein Beruf?" / work episodes', what: 'Pick one answer you like. Replay it 5x, then say it along WITH the speaker, not after. That is real shadowing.', url: 'https://www.youtube.com/@EasyGerman' },
    { label: 'Forvo: Büro, über, fünf, müde, Tüte', what: 'Pure ü drill. Say Spanish "i", hold it, round your lips. 2 minutes.', url: 'https://forvo.com/search/B%C3%BCro/de/' }
  ]
},
{
  n: 4,
  title: 'Ich möchte… — café & restaurant',
  theme: 'Ordering, asking prices, paying',
  goal: 'Walk into a café, order, ask the price, and pay — start to finish, no English.',
  sounds: ['oe', 'r', 'ach', 'schwa'],
  grammar: [
    { t: 'Ich möchte… = the magic frame', d: 'möchte = "I would like". Politest, safest way to ask for anything, forever. Ich möchte + thing + bitte. You can bolt any noun on and be correct.' },
    { t: 'Forget der/die/das for now', d: 'Say "Ich möchte ein Kaffee" instead of "einen" and every waiter in Germany understands you perfectly. Wrong article, right sentence = win. We fix articles in month two, not week one.' }
  ],
  chunks: [
    { id: 'd4-01', de: 'Ich möchte einen Kaffee, bitte.', es: 'Quisiera un café, por favor.', tip: 'möchte = "MÖKH-te": ö is e-tongue + o-lips, ch is the soft hiss. Your #1 sentence in Germany.' },
    { id: 'd4-02', de: 'Ein Bier, bitte.', es: 'Una cerveza, por favor.', tip: 'Bier = "BIIa" (ie = long ii, final r = a). Short orders like this are completely normal and polite with "bitte".' },
    { id: 'd4-03', de: 'Ein Wasser, bitte.', es: 'Un agua, por favor.', tip: '"VA-sa". w = buzzing v, -er = "a". They will ask: mit oder ohne Gas? (sparkling or still)' },
    { id: 'd4-04', de: 'Ich nehme die Pizza.', es: 'Tomo la pizza.', lit: 'I take the pizza', tip: '"NEE-me". Use nehmen when choosing off a menu, möchten when requesting.' },
    { id: 'd4-05', de: 'Was empfehlen Sie?', es: '¿Qué recomienda usted?', tip: '"emp-FEE-len". Ask this and you instantly sound several levels better than you are.' },
    { id: 'd4-06', de: 'Haben Sie einen Tisch für zwei?', es: '¿Tienen mesa para dos?', tip: 'Tisch = "tish". für = "füür" (ü again). zwei = "tsvai".' },
    { id: 'd4-07', de: 'Die Speisekarte, bitte.', es: 'La carta, por favor.', tip: '"SHPAI-ze-kar-te" — sp = shp, ei = ai. Literally "food card".' },
    { id: 'd4-08', de: 'Wie viel kostet das?', es: '¿Cuánto cuesta esto?', tip: '"vii FIIL KOS-tet das". Memorise as one block.' },
    { id: 'd4-09', de: 'Die Rechnung, bitte.', es: 'La cuenta, por favor.', tip: 'Rechnung = "REKH-nung" — soft ich-hiss after e. The r is a back-of-throat gargle.' },
    { id: 'd4-10', de: 'Zahlen, bitte!', es: '¡Para pagar, por favor!', tip: '"TSAA-len" — z = ts. The short version locals actually shout across a bar.' },
    { id: 'd4-11', de: 'Zusammen oder getrennt?', es: '¿Junto o separado?', tip: 'YOU WILL HEAR THIS EVERY TIME. Learn to recognise it before you learn to say it. "tsu-ZA-men OO-da ge-TRENT".' },
    { id: 'd4-12', de: 'Zusammen, bitte.', es: 'Junto, por favor.', tip: 'Your answer to the above. Or: Getrennt, bitte.' },
    { id: 'd4-13', de: 'Mit Karte, bitte.', es: 'Con tarjeta, por favor.', tip: 'Warning: many German cafés are cash-only. Expect "Nur Bar" (cash only).' },
    { id: 'd4-14', de: 'Stimmt so!', es: '¡Está bien así! (quédese el cambio)', lit: 'it-is-right so', tip: 'How you leave a tip in German. You say it as you hand over the money.' },
    { id: 'd4-15', de: 'Das war sehr lecker!', es: '¡Estaba muy rico!', tip: 'lecker = "LE-ka" — THE word for tasty. Say this when leaving and you will get a smile.' },
    { id: 'd4-16', de: 'Noch ein Bier, bitte.', es: 'Otra cerveza, por favor.', tip: '"noch ein" = another. noch = ach-Laut = Spanish j: "nokh".' },
    { id: 'd4-17', de: 'elf, zwölf, dreizehn, zwanzig, dreißig', es: 'once, doce, trece, veinte, treinta', tip: 'zwölf = "tsvölf" (ö!). dreizehn = "DRAI-tseen". zwanzig = "TSVAN-tsikh" (-ig = soft ich).' },
    { id: 'd4-18', de: 'Das macht acht Euro fünfzig.', es: 'Son ocho euros cincuenta.', tip: 'What the cashier says. "Das macht…" = that comes to… Learn to RECOGNISE the number pattern.' }
  ],
  drill: [
    { es: 'Quisiera un café, por favor.', de: 'Ich möchte einen Kaffee, bitte.', alts: ['Ich möchte ein Kaffee bitte', 'Einen Kaffee bitte'] },
    { es: 'Una cerveza y un agua, por favor.', de: 'Ein Bier und ein Wasser, bitte.', alts: ['Ein Bier und ein Wasser bitte'] },
    { es: '¿Qué recomienda usted?', de: 'Was empfehlen Sie?', alts: ['Was empfiehlst du'] },
    { es: '¿Cuánto cuesta esto?', de: 'Wie viel kostet das?', alts: ['Was kostet das'] },
    { es: 'La cuenta, por favor.', de: 'Die Rechnung, bitte.', alts: ['Zahlen bitte'] },
    { es: 'Junto, por favor.', de: 'Zusammen, bitte.', alts: ['Zusammen'] },
    { es: '¿Tienen mesa para dos?', de: 'Haben Sie einen Tisch für zwei?', alts: ['Haben Sie ein Tisch für zwei'] },
    { es: '¡Estaba muy rico, gracias!', de: 'Das war sehr lecker, danke!', alts: ['Das war lecker danke'] },
    { es: 'Otro café, por favor.', de: 'Noch einen Kaffee, bitte.', alts: ['Noch ein Kaffee bitte'] },
    { es: '[REPASO Día 3] Trabajo como {{job}}.', de: 'Ich arbeite als {{job}}.', alts: ['Ich bin {{job}}'] },
    { es: '[REPASO Día 1] Buenas tardes. Gracias, hasta la vista.', de: 'Guten Tag. Danke, auf Wiedersehen.', alts: ['Guten Tag Danke auf Wiedersehen'] }
  ],
  roleplay: {
    title: 'Café in Kreuzberg',
    setting: 'You sit down at a small café. The waiter comes over. He uses "Sie" — so do you.',
    youAre: 'You, hungry and thirsty. Order, ask one question, and pay.',
    turns: [
      { who: 'de', de: 'Guten Tag! Was möchten Sie trinken?', es: '¡Buenas tardes! ¿Qué quiere beber?' },
      { who: 'you', task: 'Order a coffee, politely.', model: 'Ich möchte einen Kaffee, bitte.', accept: ['ich möchte einen kaffee bitte', 'ich möchte ein kaffee bitte', 'einen kaffee bitte', 'ein kaffee bitte'] },
      { who: 'de', de: 'Gerne. Und möchten Sie auch etwas essen?', es: 'Con gusto. ¿Y quiere comer algo también?' },
      { who: 'you', task: 'Ask what he recommends.', model: 'Was empfehlen Sie?', accept: ['was empfehlen sie', 'was empfiehlst du', 'was empfehlen sie mir'] },
      { who: 'de', de: 'Der Apfelkuchen ist heute sehr gut.', es: 'La tarta de manzana está muy buena hoy.' },
      { who: 'you', task: 'Say you will take the Apfelkuchen.', model: 'Ich nehme den Apfelkuchen.', accept: ['ich nehme den apfelkuchen', 'ich nehme der apfelkuchen', 'ich nehme das apfelkuchen', 'ich möchte den apfelkuchen', 'den apfelkuchen bitte'] },
      { who: 'de', de: 'Sehr gut. … Hier, bitte schön! … Hat es geschmeckt?', es: 'Muy bien. … ¡Aquí tiene! … ¿Le ha gustado?' },
      { who: 'you', task: 'Say it was very tasty, then ask for the bill.', model: 'Das war sehr lecker! Die Rechnung, bitte.', accept: ['das war sehr lecker die rechnung bitte', 'das war lecker die rechnung bitte', 'ja sehr lecker die rechnung bitte', 'die rechnung bitte'] },
      { who: 'de', de: 'Das macht sieben Euro achtzig. Zusammen oder getrennt?', es: 'Son siete euros ochenta. ¿Junto o separado?' },
      { who: 'you', task: 'Say together, with card.', model: 'Zusammen, mit Karte bitte.', accept: ['zusammen mit karte bitte', 'zusammen bitte', 'zusammen mit karte'] }
    ]
  },
  shadow: [
    { label: 'Easy German — café / restaurant episode', what: 'Target: the staff phrases. You need to RECOGNISE "Zusammen oder getrennt?" at full speed, not produce it.', url: 'https://www.youtube.com/@EasyGerman' },
    { label: 'Forvo: möchte, schön, Größe, können', what: 'Pure ö drill. Spanish "e", hold, round the lips. 2 minutes.', url: 'https://forvo.com/search/m%C3%B6chte/de/' }
  ]
}
];
