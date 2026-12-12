import { vocab } from '../data/vocab'

export type GermanErrorCategory =
  | 'nebensatz-verb-position'
  | 'comma-before-subordinate'
  | 'denn-verb-position'
  | 'verb-second'
  | 'modal-zu'
  | 'um-zu'
  | 'verb-case-dative'
  | 'verb-case-accusative'
  | 'preposition-case-dative'
  | 'preposition-case-accusative'
  | 'separable-verb'
  | 'perfect-auxiliary'
  | 'past-haben-sein'
  | 'negation'
  | 'noun-capitalization'
  | 'sentence-capitalization'
  | 'punctuation'
  | 'target-words'
  | 'required-pattern'

export type GermanTeacherFeedback = {
  errorId: GermanErrorCategory
  category: GermanErrorCategory
  mistakeSnippet: string
  whyWrongBn: string
  whyWrongEn: string
  ruleBn: string
  ruleEn: string
  correctedSuggestion: string
  extraExamples: string[]
  retryPromptBn: string
}

export type GermanAnalysisResult = {
  input: string
  issues: GermanTeacherFeedback[]
  positiveFeedback: Array<{ bn: string; en: string }>
  isCorrect: boolean
}

export type GermanAnalysisContext = {
  targetWords?: string[]
  requiredPattern?: string
}

type RuleCopy = Pick<GermanTeacherFeedback, 'whyWrongBn' | 'whyWrongEn' | 'ruleBn' | 'ruleEn' | 'extraExamples' | 'retryPromptBn'>

const ruleCopy: Record<GermanErrorCategory, RuleCopy> = {
  'nebensatz-verb-position': {
    whyWrongBn: 'Subordinating conjunction-এর পরে subordinate clause-এ finite verb সাধারণত শেষে যায়।',
    whyWrongEn: 'A subordinating conjunction sends the finite verb to the end of its clause.',
    ruleBn: 'weil, dass, obwohl, wenn ইত্যাদির পরে কর্তা ও অন্যান্য অংশ লিখে finite verb শেষে বসান।',
    ruleEn: 'After weil, dass, obwohl, wenn, and similar conjunctions, place the finite verb at the clause end.',
    extraExamples: ['Ich bleibe zu Hause, weil ich krank bin.', 'Sie sagt, dass sie heute arbeitet.', 'Wenn du Zeit hast, ruf mich an.'],
    retryPromptBn: 'একটি weil-বাক্য লিখুন এবং finite verb-টি clause-এর শেষে রাখুন।',
  },
  'comma-before-subordinate': {
    whyWrongBn: 'জার্মানে subordinate clause শুরু করা conjunction-এর আগে কমা বসে।',
    whyWrongEn: 'German separates a subordinate clause from the main clause with a comma.',
    ruleBn: 'weil/dass/wenn-এর আগে কমা দিন; conjunction দিয়ে বাক্য শুরু হলে তার আগে কমা লাগে না।',
    ruleEn: 'Put a comma before a subordinate clause; no comma is needed before a conjunction at sentence start.',
    extraExamples: ['Ich lerne, weil ich die Prüfung bestehe.', 'Er weiß, dass du hilfst.', 'Wir gehen, wenn der Bus kommt.'],
    retryPromptBn: 'মূল বাক্য ও subordinate clause-এর সীমায় কমা বসিয়ে আবার লিখুন।',
  },
  'denn-verb-position': {
    whyWrongBn: 'denn একটি coordinating conjunction; এটি বাক্যের স্বাভাবিক ক্রম বদলায় না।',
    whyWrongEn: 'Denn is a coordinating conjunction and does not send the verb to the end.',
    ruleBn: 'denn-এর পরে কর্তা + finite verb + বাক্যের বাকি অংশ লিখুন।',
    ruleEn: 'After denn, keep normal main-clause order: subject, finite verb, then the rest.',
    extraExamples: ['Ich gehe, denn ich bin müde.', 'Sie lernt, denn sie hat morgen eine Prüfung.', 'Wir bleiben, denn es regnet.'],
    retryPromptBn: 'denn-এর পরে subject-এর ঠিক পরেই finite verb বসিয়ে বাক্যটি লিখুন।',
  },
  'verb-second': {
    whyWrongBn: 'জার্মান main clause-এ finite verb দ্বিতীয় অবস্থানে থাকে; সময় বা স্থান সামনে এলে কর্তা verb-এর পরে যায়।',
    whyWrongEn: 'A German main clause keeps its finite verb in position two, even when a time or place phrase comes first.',
    ruleBn: 'Heute/Morgen/Deshalb-এর পরে finite verb, তারপর subject লিখুন।',
    ruleEn: 'After an initial adverbial, put the finite verb before the subject.',
    extraExamples: ['Heute fahre ich mit dem Zug.', 'Danach ruft sie ihre Mutter an.', 'Deshalb bleiben wir zu Hause.'],
    retryPromptBn: 'সময়/স্থানবাচক অংশের পরে verb-টি এনে তারপর subject লিখুন।',
  },
  'modal-zu': {
    whyWrongBn: 'Modalverb-এর সঙ্গে মূল infinitive সরাসরি বসে; তার আগে zu দেওয়া হয় না।',
    whyWrongEn: 'A modal verb takes a bare infinitive, not an infinitive with zu.',
    ruleBn: 'Modalverb conjugate করুন এবং মূল verb-টি বাক্যের শেষে zu ছাড়া infinitive রাখুন।',
    ruleEn: 'Conjugate the modal verb and place the bare infinitive at the end.',
    extraExamples: ['Ich kann heute kommen.', 'Wir müssen die Bewerbung schreiben.', 'Sie möchte Deutsch lernen.'],
    retryPromptBn: 'Modalverb রেখে zu বাদ দিন এবং infinitive-টি শেষে বসান।',
  },
  'um-zu': {
    whyWrongBn: 'উদ্দেশ্য বোঝাতে um ... zu ব্যবহৃত হয়; zu-র আগে আলাদা subject বসে না।',
    whyWrongEn: 'An um ... zu purpose clause needs zu before its infinitive and does not introduce a new subject.',
    ruleBn: 'একই subject হলে um + object/অন্যান্য অংশ + zu + infinitive লিখুন।',
    ruleEn: 'With the same subject, use um + any complements + zu + infinitive.',
    extraExamples: ['Ich lerne, um die Prüfung zu bestehen.', 'Sie spart Geld, um ein Auto zu kaufen.', 'Wir treffen uns, um Deutsch zu üben.'],
    retryPromptBn: 'একই subject রেখে um ... zu দিয়ে উদ্দেশ্য প্রকাশ করে বাক্যটি আবার লিখুন।',
  },
  'verb-case-dative': {
    whyWrongBn: 'এই verb-গুলো person/object-কে Dativ নেয়, Akkusativ নয়।',
    whyWrongEn: 'These verbs govern a dative object rather than an accusative one.',
    ruleBn: 'helfen/danken/gefallen-এর পরে mir/dir/ihm/ihr/Ihnen বা dem/der ব্যবহার করুন।',
    ruleEn: 'Use a dative form after helfen, danken, gefallen, gehören, and antworten.',
    extraExamples: ['Kannst du mir helfen?', 'Ich danke Ihnen für die Unterstützung.', 'Der Vorschlag gefällt meiner Kollegin.'],
    retryPromptBn: 'Dativ verb-এর object-টিকে mir/dir/ihm/Ihnen বা সঠিক Dativ article-এ বদলান।',
  },
  'verb-case-accusative': {
    whyWrongBn: 'এই verb-গুলো direct object হিসেবে Akkusativ নেয়।',
    whyWrongEn: 'These verbs take a direct accusative object.',
    ruleBn: 'anrufen/besuchen/fragen/sehen-এর পরে mich/dich/ihn/sie বা den/die/das ব্যবহার করুন।',
    ruleEn: 'Use an accusative object after anrufen, besuchen, fragen, sehen, kennen, suchen, and brauchen.',
    extraExamples: ['Ich rufe dich heute an.', 'Wir besuchen ihn am Samstag.', 'Sie fragt den Lehrer.'],
    retryPromptBn: 'Akkusativ verb-এর object-টিকে Akkusativ রূপে সংশোধন করুন।',
  },
  'preposition-case-dative': {
    whyWrongBn: 'mit/aus/bei/nach/seit/von/zu সবসময় Dativ case নেয়।',
    whyWrongEn: 'The prepositions mit, aus, bei, nach, seit, von, and zu require dative.',
    ruleBn: 'লিঙ্গ ও সংখ্যার সঙ্গে মিলিয়ে dem/der/den, einem/einer বা Dativ pronoun ব্যবহার করুন।',
    ruleEn: 'Choose a matching dative article or pronoun; note that den is also correct with dative plural.',
    extraExamples: ['Ich fahre mit dem Bus.', 'Sie kommt aus der Stadt.', 'Wir sprechen mit den Freunden.'],
    retryPromptBn: 'Preposition-এর পরে noun-এর gender/number অনুযায়ী Dativ form বসান।',
  },
  'preposition-case-accusative': {
    whyWrongBn: 'für/ohne/durch/gegen/um preposition-গুলোর পরে Akkusativ লাগে।',
    whyWrongEn: 'The prepositions für, ohne, durch, gegen, and um require accusative.',
    ruleBn: 'dem/mir/dir/ihm-এর বদলে den/mich/dich/ihn বা সঠিক Akkusativ article ব্যবহার করুন।',
    ruleEn: 'Use an accusative article or pronoun after these prepositions.',
    extraExamples: ['Das Geschenk ist für meinen Bruder.', 'Ohne dich gehe ich nicht.', 'Wir laufen durch den Park.'],
    retryPromptBn: 'Preposition-এর object-টিকে Akkusativ case-এ লিখুন।',
  },
  'separable-verb': {
    whyWrongBn: 'separable verb main clause-এ conjugated অংশ ও prefix-এ ভাগ হয়।',
    whyWrongEn: 'In a main clause, a separable verb splits: the conjugated stem is in position two and the prefix goes to the end.',
    ruleBn: 'Ich rufe dich an / Ich fange heute an—prefix-টি main clause-এর শেষে রাখুন।',
    ruleEn: 'Keep the conjugated stem in position two and move the prefix to the end.',
    extraExamples: ['Ich stehe um sieben Uhr auf.', 'Sie kauft am Samstag ein.', 'Wir laden unsere Freunde ein.'],
    retryPromptBn: 'Verb-টি conjugate করে prefix-কে বাক্যের শেষে আলাদা করে লিখুন।',
  },
  'perfect-auxiliary': {
    whyWrongBn: 'স্থান পরিবর্তন বা অবস্থা পরিবর্তন বোঝানো এই intransitive verb-গুলোর Perfekt-এ sein লাগে।',
    whyWrongEn: 'Many intransitive movement and change-of-state verbs form the perfect with sein.',
    ruleBn: 'habe/hat-এর বদলে subject অনুযায়ী bin/bist/ist/sind/ seid ব্যবহার করুন।',
    ruleEn: 'Replace haben with the matching form of sein for these movement/change-of-state verbs.',
    extraExamples: ['Ich bin gestern nach Hause gegangen.', 'Sie ist mit dem Zug gefahren.', 'Wir sind spät angekommen.'],
    retryPromptBn: 'Subject দেখে sein-এর সঠিক রূপ বসিয়ে participle-টি বাক্যের শেষে রাখুন।',
  },
  'past-haben-sein': {
    whyWrongBn: 'অসুস্থতা বা অবস্থা বোঝাতে কথ্য ও লিখিত সাধারণ বাক্যে sein-এর Präteritum ব্যবহার করা হয়।',
    whyWrongEn: 'For a past state such as being ill, German normally uses war/waren rather than habe ... gewesen.',
    ruleBn: 'Ich habe krank gewesen নয়; লিখুন: Ich war krank.',
    ruleEn: 'Use war/waren for a past state: Ich war krank.',
    extraExamples: ['Gestern war ich müde.', 'Er war letzte Woche krank.', 'Wir waren am Montag zu Hause.'],
    retryPromptBn: 'habe ... gewesen বাদ দিয়ে sein-এর Präteritum ব্যবহার করে বাক্য লিখুন।',
  },
  negation: {
    whyWrongBn: 'নির্দিষ্ট noun-এর আগে সাধারণত nicht ein নয়, kein-এর সঠিক রূপ বসে।',
    whyWrongEn: 'Use kein with an indefinite noun; nicht ein is usually not the correct negation here.',
    ruleBn: 'nicht Zeit/Geld/Lust/Hunger-এর বদলে keine Zeit, kein Geld, keine Lust, keinen Hunger বলুন।',
    ruleEn: 'Use kein/keine/keinen to negate an indefinite noun.',
    extraExamples: ['Ich habe keine Zeit.', 'Er hat keinen Hunger.', 'Wir haben kein Geld.'],
    retryPromptBn: 'Noun-এর gender ও case দেখে nicht ein-কে kein-এর সঠিক রূপে বদলান।',
  },
  'noun-capitalization': {
    whyWrongBn: 'জার্মান ভাষায় সব noun বড় হাতের অক্ষর দিয়ে শুরু হয়।',
    whyWrongEn: 'All German nouns are capitalized, including common nouns in the middle of a sentence.',
    ruleBn: 'Noun-টি বাক্যের মাঝখানেও uppercase দিয়ে লিখুন।',
    ruleEn: 'Capitalize the noun even when it appears in the middle of a sentence.',
    extraExamples: ['Die Entscheidung ist wichtig.', 'Ich schreibe eine Bewerbung.', 'Wir brauchen mehr Unterstützung.'],
    retryPromptBn: 'চিহ্নিত noun-টি বড় হাতের অক্ষর দিয়ে লিখে বাক্যটি আবার পড়ুন।',
  },
  'sentence-capitalization': {
    whyWrongBn: 'জার্মান বাক্যের প্রথম শব্দ বড় হাতের অক্ষর দিয়ে শুরু হয়।',
    whyWrongEn: 'The first word of a German sentence starts with a capital letter.',
    ruleBn: 'বাক্যের শুরুতে প্রথম অক্ষর uppercase করুন; noun-এর capitalization-ও বজায় রাখুন।',
    ruleEn: 'Capitalize the first letter of each sentence.',
    extraExamples: ['Heute lerne ich Deutsch.', 'Morgen bewerbe ich mich.', 'Deshalb bin ich hier.'],
    retryPromptBn: 'বাক্যের প্রথম অক্ষর বড় হাতের করে সম্পূর্ণ বাক্যটি লিখুন।',
  },
  punctuation: {
    whyWrongBn: 'সম্পূর্ণ জার্মান বাক্যের শেষে উপযুক্ত বিরামচিহ্ন থাকা দরকার।',
    whyWrongEn: 'A complete German sentence needs closing punctuation.',
    ruleBn: 'বিবৃতির শেষে ., প্রশ্নে ? এবং বিস্ময়সূচক বাক্যে ! দিন।',
    ruleEn: 'End a statement with a period, a question with a question mark, or an exclamation with !',
    extraExamples: ['Ich lerne heute Deutsch.', 'Wann beginnt der Kurs?', 'Das ist wirklich toll!'],
    retryPromptBn: 'বাক্যের ধরন অনুযায়ী শেষে ., ? অথবা ! যোগ করুন।',
  },
  'target-words': {
    whyWrongBn: 'এই অনুশীলনের নির্দিষ্ট শব্দগুলো বাক্যে এখনো নেই।',
    whyWrongEn: 'The sentence does not yet include all of the lesson’s target words.',
    ruleBn: 'চ্যালেঞ্জে দেওয়া প্রতিটি target word অর্থপূর্ণ জার্মান বাক্যে ব্যবহার করুন।',
    ruleEn: 'Use every target word naturally in a meaningful German sentence.',
    extraExamples: ['Ich treffe eine Entscheidung.', 'Sie bewirbt sich um eine Stelle.', 'Wir vereinbaren einen Termin.'],
    retryPromptBn: 'অনুপস্থিত শব্দগুলো ব্যবহার করে ১–২টি নতুন বাক্য লিখুন।',
  },
  'required-pattern': {
    whyWrongBn: 'এই অনুশীলনের নির্দিষ্ট Satzbau pattern-টি বাক্যে দেখা যাচ্ছে না।',
    whyWrongEn: 'The required sentence pattern is missing from this answer.',
    ruleBn: 'চ্যালেঞ্জে উল্লেখ করা grammar structure-টি সঠিক শব্দক্রমে ব্যবহার করুন।',
    ruleEn: 'Include the requested grammar structure with the correct word order.',
    extraExamples: ['Ich lerne, weil ich die Prüfung bestehen möchte.', 'Sie spart, um ein Fahrrad zu kaufen.', 'Obwohl es regnet, gehen wir spazieren.'],
    retryPromptBn: 'নির্দেশিত pattern-টি ব্যবহার করে বাক্যটি আবার তৈরি করুন।',
  },
}

const subordinateConjunctions = ['weil', 'da', 'dass', 'obwohl', 'wenn', 'als', 'damit', 'bevor', 'nachdem', 'während', 'sodass', 'falls', 'ob']
const finiteVerbs = new Set((
  'bin bist ist sind seid war warst waren wart wäre wären habe hast hat haben habt hatte hattest hatten kann kannst können könnt konnte konnten muss musst müssen müsst musste mussten will willst wollen wollt wollte wollten darf darfst dürfen dürft durfte durften soll sollst sollen sollt sollte sollten möchte möchtest möchten möchtet werde wirst wird werden werdet würde würdest würden hätte hättest hätten lerne lernst lernt lernen lernte arbeite arbeitest arbeitet arbeiten gehe gehst geht gehen mache machst macht machen wohne wohnst wohnt wohnen komme kommst kommt kommen fahre fährst fährt fahren rufe rufst ruft rufen sehe siehst sieht sehen lese liest lesen spreche sprichst spricht sprechen schreibe schreibst schreibt schreiben finde findest findet finden trinke trinkst trinkt trinken esse isst essen gebe gibst gibt geben nehme nimmst nimmt nehmen bringe bringst bringt bringen denke denkst denkt denken fühle fühlst fühlt fühlen spiele spielst spielt spielen schaue schaust schaut schauen zeige zeigst zeigt zeigen bleibe bleibst bleibt bleiben sage sagst sagt sagen erzähle erzählst erzählt erzählen kenne kennst kennt kennen frage fragst fragt fragen besuche besuchst besucht besuchen brauche brauchst braucht brauchen helfe hilfst hilft helfen danke dankst dankt danken gefalle gefällst gefällt gefallen gehöre gehört gehören antworte antwortest antwortet antworten stehe stehst steht stehen fange fängst fängt anfangen kaufe kaufst kauft kaufen lade lädst lädt laden hole holst holt holen entscheide entscheidest entscheidet entscheiden bewerbe bewirbst bewirbt bewerben empfehle empfiehlst empfiehlt empfehlen erfahre erfährst erfährt erfahren unterstütze unterstützt unterstützen vergleiche vergleichst vergleicht vergleichen begründe begründest begründet begründen überzeuge überzeugst überzeugt überzeugen vereinbare vereinbarst vereinbart vereinbaren schlage schlägst schlägt vorschlage vorschlägst vorschlägt vorschlagen verbessere verbesserst verbessert verbessern verstehe verstehst versteht verstehen'
).split(' '))
const finiteVerbList = [...finiteVerbs].sort((a, b) => b.length - a.length)
const subjectForms = ['ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'man', 'Sie']
const dativeVerbs = ['helfe', 'hilfst', 'hilft', 'helfen', 'half', 'halfen', 'geholfen', 'danke', 'dankst', 'dankt', 'danken', 'dankte', 'gedankt', 'gefalle', 'gefällst', 'gefällt', 'gefallen', 'gefiel', 'gehöre', 'gehörst', 'gehört', 'gehören', 'gehörte', 'antworte', 'antwortest', 'antwortet', 'antworten', 'antwortete']
const accusativeVerbs = ['anrufe', 'anrufst', 'anruft', 'anrufen', 'besuche', 'besuchst', 'besucht', 'besuchen', 'frage', 'fragst', 'fragt', 'fragen', 'sehe', 'siehst', 'sieht', 'sehen', 'kenne', 'kennst', 'kennt', 'kennen', 'suche', 'suchst', 'sucht', 'suchen', 'brauche', 'brauchst', 'braucht', 'brauchen']
const separableForms: Record<string, string> = {
  anrufe: 'rufe ... an', anrufst: 'rufst ... an', anruft: 'ruft ... an',
  anfange: 'fange ... an', anfängst: 'fängst ... an', anfängt: 'fängt ... an',
  aufstehe: 'stehe ... auf', aufstehst: 'stehst ... auf', aufsteht: 'steht ... auf',
  einkaufe: 'kaufe ... ein', einkaufst: 'kaufst ... ein', einkauft: 'kauft ... ein',
  mitkomme: 'komme ... mit', mitkommst: 'kommst ... mit', mitkommt: 'kommt ... mit',
  einlade: 'lade ... ein', einlädst: 'lädst ... ein', einlädt: 'lädt ... ein',
  abhole: 'hole ... ab', abholst: 'holst ... ab', abholt: 'holt ... ab',
}
const perfectParticiples = ['gegangen', 'gefahren', 'gekommen', 'geflogen', 'gelaufen', 'aufgestanden', 'eingestiegen', 'ausgestiegen', 'geblieben', 'passiert', 'gewesen']
const infinitiveVerbs = [
  'arbeiten', 'ankommen', 'aufstehen', 'bleiben', 'bestehen', 'besuchen', 'brauchen', 'bringen', 'denken',
  'entscheiden', 'erfahren', 'erklären', 'erzählen', 'essen', 'fahren', 'finden', 'fliegen', 'fragen',
  'geben', 'gehen', 'helfen', 'hören', 'kaufen', 'klären', 'kommen', 'lernen', 'machen', 'nehmen',
  'schreiben', 'sehen', 'sein', 'sammeln', 'sprechen', 'treffen', 'trinken', 'tun', 'üben', 'vergleichen',
  'verstehen', 'vermeiden', 'verbessern', 'überzeugen', 'unterstützen', 'vereinbaren', 'vorschlagen', 'wohnen',
]
const dativePrepositions = ['mit', 'aus', 'bei', 'nach', 'seit', 'von', 'zu']
const accusativePrepositions = ['für', 'ohne', 'durch', 'gegen', 'um']
const commonNouns = new Set([
  'zeit', 'geld', 'lust', 'hunger', 'durst', 'arbeit', 'schule', 'buch', 'haus', 'auto', 'zug', 'bus',
  'freund', 'freundin', 'familie', 'stadt', 'straße', 'bahn', 'prüfung', 'frage', 'antwort', 'sprache',
  'entscheidung', 'bewerbung', 'empfehlung', 'erfahrung', 'unterstützung', 'vergleich', 'begründung',
  'überzeugung', 'vereinbarung', 'vorschlag', 'verbesserung', 'missverständnis', 'termin', 'stelle',
  'kollege', 'kollegin', 'lehrer', 'lehrerin', 'kind', 'mutter', 'vater', 'essen', 'wasser', 'kaffee',
  'wohnung', 'kurs', 'problem', 'idee', 'meinung', 'woche', 'tag', 'abend', 'projekt',
])
for (const item of vocab) {
  if (item.article) commonNouns.add(item.word.toLocaleLowerCase('de-DE'))
}
for (const ambiguousLowercaseWord of ['bitte', 'morgen', 'heute', 'gestern', 'vielleicht', 'leider', 'gut', 'schön']) {
  commonNouns.delete(ambiguousLowercaseWord)
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function regexAlternation(words: string[]): string {
  return words.map(escapeRegExp).sort((a, b) => b.length - a.length).join('|')
}

function addFeedback(
  issues: GermanTeacherFeedback[],
  category: GermanErrorCategory,
  mistakeSnippet: string,
  correctedSuggestion: string,
): void {
  const copy = ruleCopy[category]
  if (issues.some((issue) =>
    issue.category === category
    && issue.mistakeSnippet === mistakeSnippet
    && issue.correctedSuggestion === correctedSuggestion
  )) return
  issues.push({
    errorId: category,
    category,
    mistakeSnippet,
    correctedSuggestion,
    ...copy,
  })
}

function finiteVerbAfterSubjectPattern(): RegExp {
  return new RegExp(`\\b(${regexAlternation(subordinateConjunctions)})\\s+(${regexAlternation(subjectForms)})\\s+(${regexAlternation(finiteVerbList)})\\b`, 'giu')
}

function replaceMatchedClause(input: string, match: RegExpMatchArray, replacement: string): string {
  const index = match.index ?? 0
  return `${input.slice(0, index)}${replacement}${input.slice(index + match[0].length)}`
}

function moveFiniteVerbToSubordinateEnd(
  input: string,
  match: RegExpMatchArray,
  conjunction: string,
  subject: string,
  verb: string,
): string {
  const index = match.index ?? 0
  const tail = input.slice(index + match[0].length)
  const delimiterIndex = tail.search(/[,.!?;]|\b(?:und|aber|denn|sondern)\b/i)
  const clauseTail = delimiterIndex < 0 ? tail : tail.slice(0, delimiterIndex)
  const delimiterAndRest = delimiterIndex < 0 ? '' : tail.slice(delimiterIndex)
  const between = clauseTail.trim()
  return `${input.slice(0, index)}${conjunction} ${subject}${between ? ` ${between}` : ''} ${verb}${delimiterAndRest}`
}

function runWordOrderRules(input: string, issues: GermanTeacherFeedback[]): void {
  const subordinatePattern = finiteVerbAfterSubjectPattern()
  for (const match of input.matchAll(subordinatePattern)) {
    const [whole, conjunction, subject, verb] = match
    if (/^(ich|du|er|sie|es)$/i.test(subject) && /en$/i.test(verb)) continue
    const corrected = moveFiniteVerbToSubordinateEnd(input, match, conjunction, subject, verb)
    addFeedback(issues, 'nebensatz-verb-position', whole, corrected)
  }

  const missingCommaPattern = new RegExp(`\\s+(${regexAlternation(subordinateConjunctions)})\\b`, 'giu')
  for (const match of input.matchAll(missingCommaPattern)) {
    const index = match.index ?? 0
    const before = input.slice(0, index).trimEnd()
    if (!before || /[.!?]$/.test(before) || /,$/.test(before)) continue
    const conjunction = match[1]
    const clauseTail = input.slice(index + match[0].length).split(/[,.!?;]/, 1)[0]
    if (!new RegExp(`\\b(?:${regexAlternation(finiteVerbList)})\\b`, 'iu').test(clauseTail)) continue
    const commaIndex = index + match[0].indexOf(conjunction)
    const corrected = `${input.slice(0, commaIndex).trimEnd()}, ${input.slice(commaIndex).trimStart()}`
    addFeedback(issues, 'comma-before-subordinate', match[0].trim(), corrected)
  }

  const dennPattern = new RegExp(`\\bdenn\\s+(${regexAlternation(subjectForms)})\\s+([^.!?,;]+?)\\s+(${regexAlternation(finiteVerbList)})\\b`, 'giu')
  for (const match of input.matchAll(dennPattern)) {
    const [whole, subject, middle, verb] = match
    if (/^(ich|du|er|sie|es)$/i.test(subject) && /en$/i.test(verb)) continue
    const corrected = replaceMatchedClause(input, match, `denn ${subject} ${verb} ${middle.trim()}`)
    addFeedback(issues, 'denn-verb-position', whole, corrected)
  }

  const adverbials = [
    'Am Montag', 'Am Dienstag', 'Am Mittwoch', 'Am Donnerstag', 'Am Freitag', 'Am Samstag', 'Am Sonntag',
    'Am Wochenende', 'Heute Morgen', 'Heute', 'Morgen', 'Gestern', 'Danach', 'Deshalb', 'Deswegen',
    'Trotzdem', 'Dann', 'Außerdem', 'Leider', 'Vielleicht', 'Meiner Meinung nach', 'In Berlin', 'Zu Hause',
  ]
  const subjectAlternation = regexAlternation(subjectForms)
  for (const adverbial of adverbials) {
    const pattern = new RegExp(`(^|[.!?]\\s+)(${escapeRegExp(adverbial)})\\s+(${subjectAlternation})\\b`, 'giu')
    for (const match of input.matchAll(pattern)) {
      const [whole, boundary, start, subject] = match
      const body = input.slice((match.index ?? 0) + whole.length)
      const finiteMatch = body.match(new RegExp(`\\b(${regexAlternation(finiteVerbList)})\\b`, 'iu'))
      if (!finiteMatch) continue
      const corrected = replaceMatchedClause(input, match, `${boundary}${start} ${finiteMatch[1]} ${subject}`)
      addFeedback(issues, 'verb-second', whole.trim(), corrected)
    }
  }
}

function runInfinitiveRules(input: string, issues: GermanTeacherFeedback[]): void {
  const modalPattern = /\b(kann|kannst|können|könnt|muss|musst|müssen|müsst|will|willst|wollen|wollt|darf|darfst|dürfen|dürft|soll|sollst|sollen|sollt|möchte|möchtest|möchten|möchtet)\s+zu\s+([a-zäöüß]+(?:en|n))\b/giu
  for (const match of input.matchAll(modalPattern)) {
    const corrected = replaceMatchedClause(input, match, `${match[1]} ${match[2]}`)
    addFeedback(issues, 'modal-zu', match[0], corrected)
  }

  const umSubjectPattern = /\bum\s+(ich|du|er|sie|es|wir|ihr|Sie)\b([\s\S]{0,60}?)\bzu\s+([a-zäöüß]+(?:en|n))\b/giu
  for (const match of input.matchAll(umSubjectPattern)) {
    const correctedClause = `um${match[2]}zu ${match[3]}`
    addFeedback(issues, 'um-zu', match[0], replaceMatchedClause(input, match, correctedClause))
  }

  const umZuPattern = new RegExp(`\\bum\\b((?:\\s+[\\p{L}\\p{M}-]+){0,7})\\s+(${regexAlternation(infinitiveVerbs)})\\b`, 'giu')
  for (const match of input.matchAll(umZuPattern)) {
    const prefix = match[1].trim()
    if (/\bzu\b/i.test(prefix) || /^(ich|du|er|sie|es|wir|ihr|Sie)\b/i.test(prefix)) continue
    const whole = match[0]
    const corrected = replaceMatchedClause(input, match, `${whole.slice(0, whole.lastIndexOf(match[2])).trimEnd()} zu ${match[2]}`)
    addFeedback(issues, 'um-zu', whole, corrected)
  }
}

function runCaseRules(input: string, issues: GermanTeacherFeedback[]): void {
  const dativeObjectPattern = new RegExp(`\\b(${regexAlternation(dativeVerbs)})\\s+(mich|dich|ihn|sie|es|einen|den|eine|das|Sie)\\b`, 'giu')
  for (const match of input.matchAll(dativeObjectPattern)) {
    const replacements: Record<string, string> = { mich: 'mir', dich: 'dir', ihn: 'ihm', sie: 'ihr', es: 'ihm', einen: 'einem', den: 'dem', eine: 'einer', das: 'dem', Sie: 'Ihnen' }
    const object = match[2]
    addFeedback(issues, 'verb-case-dative', match[0], replaceMatchedClause(input, match, `${match[1]} ${replacements[object] ?? 'mir'}`))
  }

  const modalDativePattern = new RegExp(
    `\\b(kannst|kann|können|könnt|muss|musst|müssen|müsst|will|willst|wollen|wollt|darf|darfst|dürfen|dürft|soll|sollst|sollen|sollt|möchte|möchtest|möchten|möchtet)\\s+(ich|du|er|sie|es|wir|ihr|Sie)\\s+(mich|dich|ihn|sie|es|einen|den|eine|das|Sie)((?:\\s+[\\p{L}\\p{M}-]+){0,2})\\s+(${regexAlternation(dativeVerbs)})\\b`,
    'giu',
  )
  for (const match of input.matchAll(modalDativePattern)) {
    const replacements: Record<string, string> = { mich: 'mir', dich: 'dir', ihn: 'ihm', sie: 'ihr', es: 'ihm', einen: 'einem', den: 'dem', eine: 'einer', das: 'dem', Sie: 'Ihnen' }
    addFeedback(issues, 'verb-case-dative', match[0], replaceMatchedClause(input, match, match[0].replace(match[3], replacements[match[3]] ?? 'mir')))
  }

  const accusativeObjectPattern = new RegExp(`\\b(${regexAlternation(accusativeVerbs)})\\s+(mir|dir|ihm|ihr|Ihnen|dem|der|einem|einer)\\b`, 'giu')
  for (const match of input.matchAll(accusativeObjectPattern)) {
    const replacements: Record<string, string> = { mir: 'mich', dir: 'dich', ihm: 'ihn', ihr: 'sie', Ihnen: 'Sie', dem: 'den', der: 'die', einem: 'einen', einer: 'eine' }
    const object = match[2]
    addFeedback(issues, 'verb-case-accusative', match[0], replaceMatchedClause(input, match, `${match[1]} ${replacements[object] ?? 'mich'}`))
  }

  const modalAccusativePattern = new RegExp(
    `\\b(kannst|kann|können|könnt|muss|musst|müssen|müsst|will|willst|wollen|wollt|darf|darfst|dürfen|dürft|soll|sollst|sollen|sollt|möchte|möchtest|möchten|möchtet)\\s+(ich|du|er|sie|es|wir|ihr|Sie)\\s+(mir|dir|ihm|ihr|Ihnen|dem|der|einem|einer)((?:\\s+[\\p{L}\\p{M}-]+){0,2})\\s+(${regexAlternation(accusativeVerbs)})\\b`,
    'giu',
  )
  for (const match of input.matchAll(modalAccusativePattern)) {
    const replacements: Record<string, string> = { mir: 'mich', dir: 'dich', ihm: 'ihn', ihr: 'sie', Ihnen: 'Sie', dem: 'den', der: 'die', einem: 'einen', einer: 'eine' }
    addFeedback(issues, 'verb-case-accusative', match[0], replaceMatchedClause(input, match, match[0].replace(match[3], replacements[match[3]] ?? 'mich')))
  }

  const esGehtPattern = /\bes\s+geht\s+(mich|dich|ihn|Sie)\b/giu
  for (const match of input.matchAll(esGehtPattern)) {
    const replacements: Record<string, string> = { mich: 'mir', dich: 'dir', ihn: 'ihm', Sie: 'Ihnen' }
    const subjectCapitalized = match[0].startsWith('Es')
    const correctedPhrase = `${subjectCapitalized ? 'Es' : 'es'} geht ${replacements[match[1]] ?? 'mir'}`
    addFeedback(issues, 'verb-case-dative', match[0], replaceMatchedClause(input, match, correctedPhrase))
  }

  const dativePrepPattern = new RegExp(`\\b(${regexAlternation(dativePrepositions)})\\s+(mich|dich|ihn|das|ein|eine|einen|mein|meine|meinen|dein|deine|deinen|den)\\b`, 'giu')
  for (const match of input.matchAll(dativePrepPattern)) {
    if (match[2].toLocaleLowerCase('de-DE') === 'den') {
      const noun = input.slice((match.index ?? 0) + match[0].length).match(/^\s+([\p{L}\p{M}-]+)/u)?.[1]
      if (noun && /n$/i.test(noun)) continue
    }
    const article = match[2].toLocaleLowerCase('de-DE')
    const replacements: Record<string, string> = { mich: 'mir', dich: 'dir', ihn: 'ihm', das: 'dem', ein: 'einem', eine: 'einer', einen: 'einem', mein: 'meinem', meine: 'meiner', meinen: 'meinem', dein: 'deinem', deine: 'deiner', deinen: 'deinem', den: 'dem' }
    addFeedback(issues, 'preposition-case-dative', match[0], replaceMatchedClause(input, match, `${match[1]} ${replacements[article] ?? 'dem'}`))
  }

  const accusativePrepPattern = new RegExp(`\\b(${regexAlternation(accusativePrepositions)})\\s+(dem|mir|dir|ihm|ihr|Ihnen|einem|einer)\\b`, 'giu')
  for (const match of input.matchAll(accusativePrepPattern)) {
    const replacements: Record<string, string> = { dem: 'den', mir: 'mich', dir: 'dich', ihm: 'ihn', ihr: 'sie', Ihnen: 'Sie', einem: 'einen', einer: 'eine' }
    addFeedback(issues, 'preposition-case-accusative', match[0], replaceMatchedClause(input, match, `${match[1]} ${replacements[match[2]] ?? 'den'}`))
  }
}

function runVerbRules(input: string, issues: GermanTeacherFeedback[]): void {
  const separableEntries = Object.entries(separableForms).sort(([a], [b]) => b.length - a.length)
  const separablePattern = new RegExp(`\\b(${regexAlternation(subjectForms)})\\s+(${regexAlternation(separableEntries.map(([form]) => form))})\\b`, 'giu')
  for (const match of input.matchAll(separablePattern)) {
    const [whole, subject, form] = match
    const splitForm = separableForms[form.toLocaleLowerCase('de-DE')]
    const [stem, prefix] = splitForm.split(' ... ')
    const corrected = replaceMatchedClause(input, match, `${subject} ${stem}`)
    const punctuation = corrected.match(/[.!?]$/)?.[0] ?? ''
    const sentenceBody = punctuation ? corrected.slice(0, -1).trimEnd() : corrected.trimEnd()
    const correctedWithPrefix = `${sentenceBody} ${prefix}${punctuation}`
    addFeedback(issues, 'separable-verb', whole, correctedWithPrefix)
  }

  const auxiliaryPattern = new RegExp(`\\b(habe|hast|hat|haben|habt)\\b((?:\\s+[\\p{L}\\p{M}-]+){0,5})\\s+(${regexAlternation(perfectParticiples)})\\b`, 'giu')
  const auxiliaryBySubject: Record<string, string> = { ich: 'bin', du: 'bist', er: 'ist', sie: 'ist', es: 'ist', wir: 'sind', ihr: 'seid', Sie: 'sind' }
  for (const match of input.matchAll(auxiliaryPattern)) {
    const [whole, , middle, participle] = match
    if (participle.toLocaleLowerCase('de-DE') === 'gewesen' && /\bkrank\b/i.test(middle)) continue
    const subjectMatch = input.slice(0, match.index).match(/\b(ich|du|er|sie|es|wir|ihr|Sie)\b(?![\s\S]*\b(ich|du|er|sie|es|wir|ihr|Sie)\b)/i)
    const subject = subjectMatch?.[1] ?? 'ich'
    const correctedAuxiliary = auxiliaryBySubject[subject] ?? 'bin'
    const corrected = replaceMatchedClause(input, match, `${correctedAuxiliary}${middle} ${participle}`)
    addFeedback(issues, 'perfect-auxiliary', whole, corrected)
  }

  const pastStatePattern = /\b(habe|hast|hat|haben|habt)\s+((?:[\p{L}\p{M}-]+\s+){0,3})krank\s+gewesen\b/giu
  for (const match of input.matchAll(pastStatePattern)) {
    const before = input.slice(0, match.index)
    const subject = before.match(/\b(ich|du|er|sie|es|wir|ihr|Sie)\b(?![\s\S]*\b(ich|du|er|sie|es|wir|ihr|Sie)\b)/i)?.[1] ?? 'ich'
    const pastForms: Record<string, string> = { ich: 'war', du: 'warst', er: 'war', sie: 'war', es: 'war', wir: 'waren', ihr: 'wart', Sie: 'waren' }
    const corrected = replaceMatchedClause(input, match, `${pastForms[subject] ?? 'war'} ${match[2].trim()} krank`.trim())
    addFeedback(issues, 'past-haben-sein', match[0], corrected)
  }
}

function runWritingRules(input: string, issues: GermanTeacherFeedback[]): void {
  const negationPattern = /\bnicht\s+(ein|eine|einen|einem|einer|zeit|geld|lust|hunger|durst)\b/giu
  for (const match of input.matchAll(negationPattern)) {
    const target = match[1].toLocaleLowerCase('de-DE')
    const replacement: Record<string, string> = { ein: 'kein', eine: 'keine', einen: 'keinen', einem: 'keinem', einer: 'keiner', zeit: 'keine Zeit', geld: 'kein Geld', lust: 'keine Lust', hunger: 'keinen Hunger', durst: 'keinen Durst' }
    const corrected = replaceMatchedClause(input, match, replacement[target] ?? `kein ${target}`)
    addFeedback(issues, 'negation', match[0], corrected)
  }

  const trimmed = input.trim()
  const sentenceStarts = /(^|[.!?]\s+)([\p{Ll}][\p{L}\p{M}]*)/gu
  for (const match of input.matchAll(sentenceStarts)) {
    const word = match[2]
    const wordIndex = (match.index ?? 0) + match[1].length
    const corrected = `${input.slice(0, wordIndex)}${word[0].toLocaleUpperCase('de-DE')}${word.slice(1)}${input.slice(wordIndex + word.length)}`
    addFeedback(issues, 'sentence-capitalization', word, corrected)
  }

  const nounPattern = /[\p{Ll}][\p{L}\p{M}]*/gu
  for (const match of input.matchAll(nounPattern)) {
    const word = match[0]
    if (!commonNouns.has(word.toLocaleLowerCase('de-DE'))) continue
    const index = match.index ?? 0
    const before = input.slice(0, index).trimEnd()
    if (!before || /[.!?]$/.test(before)) continue
    const corrected = `${input.slice(0, index)}${word[0].toLocaleUpperCase('de-DE')}${word.slice(1)}${input.slice(index + word.length)}`
    addFeedback(issues, 'noun-capitalization', word, corrected)
  }

  if (trimmed && !/[.!?]$/.test(trimmed)) {
    addFeedback(issues, 'punctuation', trimmed.slice(-Math.min(trimmed.length, 32)), `${trimmed}.`)
  }
}

function runContextRules(input: string, context: GermanAnalysisContext | undefined, issues: GermanTeacherFeedback[], positiveFeedback: GermanAnalysisResult['positiveFeedback']): void {
  const normalized = input.toLocaleLowerCase('de-DE').normalize('NFC')
  const targetVerbPatterns: Record<string, RegExp> = {
    entscheiden: /\b(?:entscheide|entscheidest|entscheidet|entscheiden|entschied|entschieden)\b/iu,
    bewerben: /\b(?:bewerb(?!ung)[\p{L}\p{M}]*|bewirb[\p{L}\p{M}]*|beworb[\p{L}\p{M}]*)\b/iu,
    empfehlen: /\b(?:empfehl(?!ung)[\p{L}\p{M}]*|empfiehl[\p{L}\p{M}]*|empfahl[\p{L}\p{M}]*)\b/iu,
    erfahren: /\b(?:erfahr(?!ung)[\p{L}\p{M}]*|erfähr[\p{L}\p{M}]*|erfuhr[\p{L}\p{M}]*)\b/iu,
    vergleichen: /\b(?:vergleiche|vergleichst|vergleicht|vergleichen|verglichen|verglich)\b/iu,
    vorschlagen: /\b(?:vorschlage|vorschlägst|vorschlägt|vorschlagen|vorgeschlagen|vorschlug|schlage[\s\S]{0,20}\bvor|schlägst[\s\S]{0,20}\bvor|schlägt[\s\S]{0,20}\bvor)\b/iu,
  }
  const hasTarget = (target: string): boolean => {
    const term = target.toLocaleLowerCase('de-DE').normalize('NFC')
    if (normalized.includes(term)) return true
    const verbPattern = targetVerbPatterns[term]
    if (verbPattern) return verbPattern.test(normalized)
    if (!/(?:en|n)$/.test(term)) return false
    const stem = term.replace(/(?:en|n)$/, '')
    const words = normalized.match(/[\p{L}\p{M}]+/gu) ?? []
    return words.some((word) => word.startsWith(stem) && !/(?:ung|nis)$/.test(word))
  }
  const missingTargets = (context?.targetWords ?? []).filter((word) => !hasTarget(word))
  if (missingTargets.length) {
    addFeedback(issues, 'target-words', missingTargets.join(', '), input.trim() ? `${input.trim()} ${missingTargets.join(' ')}` : missingTargets.join(' '))
  } else if (context?.targetWords?.length) {
    positiveFeedback.push({ bn: 'সব লক্ষ্য শব্দ ব্যবহার করেছেন—দারুণ কাজ!', en: 'You used all target words — great work!' })
  }

  const requiredPattern = context?.requiredPattern?.trim()
  if (requiredPattern) {
    const patternKey = requiredPattern.toLocaleLowerCase('de-DE')
    const patternFound = patternKey === 'um ... zu' || patternKey === 'um zu'
      ? /\bum\b[\s\S]{0,100}\bzu\s+[\p{L}\p{M}]+(?:en|n)\b/iu.test(input)
      : patternKey === 'verb second' || patternKey === 'v2'
        ? !issues.some((issue) => issue.category === 'verb-second')
        : normalized.includes(patternKey)
    if (!patternFound) {
      addFeedback(issues, 'required-pattern', requiredPattern, `${input.trim()} ${requiredPattern}`.trim())
    } else {
      positiveFeedback.push({
        bn: `“${requiredPattern}” pattern-টি সঠিকভাবে ব্যবহার করেছেন।`,
        en: `You used the “${requiredPattern}” pattern correctly.`,
      })
    }
  }
}

export function analyzeGermanSentence(input: string, context?: GermanAnalysisContext): GermanAnalysisResult {
  const issues: GermanTeacherFeedback[] = []
  const positiveFeedback: GermanAnalysisResult['positiveFeedback'] = []

  if (input.trim()) {
    runWordOrderRules(input, issues)
    runInfinitiveRules(input, issues)
    runCaseRules(input, issues)
    runVerbRules(input, issues)
    runWritingRules(input, issues)
  }
  runContextRules(input, context, issues, positiveFeedback)

  return {
    input,
    issues,
    positiveFeedback,
    isCorrect: input.trim().length > 0 && issues.length === 0,
  }
}
