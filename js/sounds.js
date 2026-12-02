// Spanish-speaker -> German sound map. Referenced by day lessons via id.
export const SOUNDS = {
  ich: {
    sym: 'ch (after i, e, ä, ö, ü, ei, eu, l, n, r)',
    name: 'the "ich-Laut" — soft hiss',
    es: 'NO es la "ch" de *chico*. NO es la "j" de *jamón*.',
    how: 'Put your tongue where it goes for Spanish "y" in *yo*, then blow air without using your voice. A thin hiss, like a cat. Say *hielo* and turn the "hi" into a hiss.',
    ex: ['ich', 'nicht', 'möchte', 'sprechen', 'Rechnung']
  },
  ach: {
    sym: 'ch (after a, o, u, au)',
    name: 'the "ach-Laut" — you already own this one',
    es: 'Es exactamente la "j" española de *jamón*, *ajo*.',
    how: 'Free win. Spanish gives you this sound for nothing. The only trap is using it for *ich* too — that one is the soft hiss instead.',
    ex: ['auch', 'Buch', 'machen', 'Nacht', 'noch']
  },
  w: {
    sym: 'w',
    name: 'buzzing v',
    es: 'NO es la "w" inglesa, y NO es la "b/v" española (que es bilabial).',
    how: 'Top teeth on your bottom lip and buzz — like the "v" in English *very*. Spanish *vaso* uses both lips; German w uses teeth + lip.',
    ex: ['wie', 'was', 'wo', 'wir', 'Wasser']
  },
  v: {
    sym: 'v',
    name: 'v is "f"',
    es: 'La "v" alemana suena como "f".',
    how: 'In native German words v = f. *von* = "fon", *vier* = "fíar". Loanwords keep [v]: *Video*, *Vase*.',
    ex: ['von', 'vier', 'viel', 'verstehen']
  },
  h: {
    sym: 'h',
    name: 'h is NOT silent',
    es: 'En español la "h" es muda. En alemán se oye.',
    how: 'A soft puff of breath, like English *hello*. Not the harsh Spanish "j". Hold your hand in front of your mouth — you should feel warm air on *Hallo*.',
    ex: ['Hallo', 'haben', 'Hotel', 'hier']
  },
  z: {
    sym: 'z',
    name: 'z = "ts"',
    es: 'Siempre "ts", nunca "s" ni "z" castellana.',
    how: 'Spanish has no word-initial "ts". Start from *pizza*, isolate the "tts", then move it to the front: *zwei* = "tsvai".',
    ex: ['zwei', 'zehn', 'Zeit', 'zusammen', 'bezahlen']
  },
  s_voiced: {
    sym: 's (before a vowel)',
    name: 'buzzing s',
    es: 'La "s" española nunca zumba. Esta sí.',
    how: 'Like the "s" in English *rose* or the buzz of a bee. *sie* = "zii", *sagen* = "záagen". At the END of a word it goes back to normal Spanish s: *Haus*.',
    ex: ['sie', 'sagen', 'sehen', 'Sonne']
  },
  sch: {
    sym: 'sch / sp- / st-',
    name: '"sh", and sp/st at the start of a word',
    es: 'El sonido "sh" no existe en español — es el "sh" de *show*.',
    how: 'At the START of a word, sp- and st- become "shp-" and "sht-". *Spanisch* = "SHPA-nish", *Straße* = "SHTRA-se". In the middle of a word they stay normal: *Post*.',
    ex: ['schön', 'sprechen', 'Straße', 'Stadt', 'Entschuldigung']
  },
  j: {
    sym: 'j',
    name: 'j = Spanish "y"',
    es: 'La "j" alemana es la "y" española de *yo*, NO la "j" de *jamón*.',
    how: 'Biggest false friend in the language for you. *ja* = "ya", *Jahre* = "YA-re". If you say "jamón"-j here, nobody understands.',
    ex: ['ja', 'Jahr', 'jetzt', 'Januar']
  },
  ue: {
    sym: 'ü (and y)',
    name: 'rounded i',
    es: 'No existe en español. Es la "u" francesa de *tu*.',
    how: 'Say Spanish "i" (as in *sí*) and HOLD it. Now, without moving your tongue at all, push your lips forward into a kiss. That is ü. Tongue = i, lips = u.',
    ex: ['über', 'Tüte', 'fünf', 'Büro', 'müde']
  },
  oe: {
    sym: 'ö',
    name: 'rounded e',
    es: 'Tampoco existe en español. Es la "eu" francesa de *peu*.',
    how: 'Same trick: say Spanish "e" (as in *mesa*), hold it, then round your lips. Tongue = e, lips = o.',
    ex: ['schön', 'möchte', 'Größe', 'können', 'hören']
  },
  ae: {
    sym: 'ä',
    name: 'easy — it is Spanish "e"',
    es: 'Es prácticamente la "e" española. Regalo.',
    how: 'No work needed. *spät* = "shpeet", *Käse* = "KEE-se". Just a slightly more open e.',
    ex: ['spät', 'Käse', 'fährt', 'Universität']
  },
  r: {
    sym: 'r',
    name: 'the throat r — and the invisible one',
    es: 'NO es la "rr" de *perro* ni la "r" de *caro*.',
    how: 'Two jobs. (1) BEFORE a vowel: a soft gargle at the back of the throat, like French. Easiest route in: say the "j" of *jamón* and add voice to it. (2) AFTER a vowel it almost vanishes into an "a": *Computer* = "kom-PIU-ta", *Bier* = "BII-a", *vier* = "FII-a". Never roll the tip of your tongue.',
    ex: ['rot', 'Reis', 'Bier', 'Computer', 'aber']
  },
  ei: {
    sym: 'ei / ai',
    name: 'ei = "ai"',
    es: 'Se lee "ai" como en *aire*.',
    how: 'Spelled e-i, pronounced "ai". *nein* = "nain", *heiße* = "HAI-se", *Wein* = "vain".',
    ex: ['nein', 'mein', 'heiße', 'eins', 'Zeit']
  },
  ie: {
    sym: 'ie',
    name: 'ie = long "ii"',
    es: 'Se lee "ii" larga, nunca "ie".',
    how: 'The mirror trap of *ei*. *wie* = "vii", *Bier* = "BIIa", *vier* = "FIIa". Spanish speakers read it as "ie" — that is the single most common beginner mispronunciation.',
    ex: ['wie', 'vier', 'Bier', 'sieben', 'Liebe']
  },
  eu: {
    sym: 'eu / äu',
    name: 'eu = "oi"',
    es: 'Se lee "oi" como en *hoy*.',
    how: '*Deutsch* = "DOITCH", *Freund* = "froint", *teuer* = "TOI-a", *Leute* = "LOI-te".',
    ex: ['Deutsch', 'Freund', 'teuer', 'neun', 'Leute']
  },
  length: {
    sym: 'long vs short vowels',
    name: 'vowel length changes the word',
    es: 'En español todas las vocales duran igual. En alemán, no — y cambia el significado.',
    how: 'A vowel is LONG before h or a single consonant, and before a doubled vowel. SHORT before two consonants. *Stadt* (city, short a) vs *Staat* (state, long a). *Bett* (bed) vs *Beet* (flowerbed). Hold the long ones twice as long as feels natural.',
    ex: ['Stadt / Staat', 'Bett / Beet', 'Miete / Mitte', 'ihn / in']
  },
  schwa: {
    sym: 'unstressed -e, -en, -er',
    name: 'swallow the endings',
    es: 'Las terminaciones se comen. No pronuncies cada letra como en español.',
    how: 'Spanish pronounces every vowel clearly; German mumbles unstressed ones. Final *-e* = a lazy half-e. *-en* often collapses to just "n": *sprechen* = "SHPREH-khn", *haben* = "HAA-bn". Final *-er* = "a": *oder* = "OO-da".',
    ex: ['bitte', 'haben', 'sprechen', 'oder', 'Vater']
  },
  stress: {
    sym: 'word stress',
    name: 'hit the first syllable',
    es: 'El español acentúa a menudo al final; el alemán, casi siempre al principio.',
    how: 'Native German words stress syllable one: ARbeiten, FREUNdin, WOchenende, ENTschuldigung is the exception (ent-SCHUL-digung). Compound words stress the FIRST part: HAUPTbahnhof. Loanwords keep foreign stress: CompuTER, StuDENT.',
    ex: ['ARbeiten', 'FREUNdin', 'WOchenende', 'HAUPTbahnhof']
  },
  ig: {
    sym: '-ig at the end',
    name: '-ig = "-ich"',
    es: 'Se pronuncia "-ij" suave, no "-ig".',
    how: 'A final -ig takes the soft ich-hiss, not a hard g. *richtig* = "RICH-tich", *billig* = "BI-lich", *dreißig* = "DRAI-sich".',
    ex: ['richtig', 'billig', 'zwanzig', 'wenig']
  },
  final_d: {
    sym: 'final b, d, g',
    name: 'they harden to p, t, k',
    es: 'Al final de palabra se endurecen.',
    how: '*und* = "unt", *Hund* = "hunt", *Tag* = "taak", *halb* = "halp". Spanish keeps them soft; German does not.',
    ex: ['und', 'Hund', 'Tag', 'Abend', 'halb']
  },
  glottal: {
    sym: 'word boundaries',
    name: 'do not glue words together',
    es: 'El español enlaza las palabras (*los|amigos* -> "losamigos"). El alemán las separa.',
    how: 'German puts a tiny catch in the throat before a word starting with a vowel. *am Abend* is "am | Abend", not "amabend". This single habit makes you sound dramatically more German.',
    ex: ['am Abend', 'ein Ei', 'sie isst', 'be|antworten']
  }
};
