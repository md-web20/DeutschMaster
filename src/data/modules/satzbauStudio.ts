import type { GermanErrorCategory } from '../../utils/germanErrorAnalyzer'

export type StudioText = { bn: string; en: string }

export type StudioWordForm = {
  text: string
  meaningBn: string
  meaningEn: string
}

export type StudioLadderLevel = {
  level: number
  title: StudioText
  pattern: string
  sentence: string
  explanation: StudioText
}

export type SatzbauUnit = {
  id: string
  title: string
  level: string
  wordFamily: {
    noun: StudioWordForm
    verb: StudioWordForm
    construction: StudioWordForm
    collocation: StudioWordForm
  }
  examples: Array<{ german: string; meaningBn: string; meaningEn: string }>
  ladder: StudioLadderLevel[]
  challenge: {
    targetWords: string[]
    requiredPattern: string
    prompt: StudioText
  }
}

const ladderStages: Array<{ title: StudioText; pattern: string; explanation: StudioText }> = [
  {
    title: { bn: 'স্তর ১ · সহজ বাক্য', en: 'Level 1 · Simple sentence' },
    pattern: 'A1 · Subject + Verb + Object',
    explanation: { bn: 'একটি main clause-এ কর্তা, conjugated verb এবং object-এর সহজ ক্রম অনুশীলন করুন।', en: 'Practise the basic subject, conjugated verb, and object order in a main clause.' },
  },
  {
    title: { bn: 'স্তর ২ · সময় ও স্থান', en: 'Level 2 · Add time and place' },
    pattern: 'A1–A2 · Time/Place + Verb + Subject',
    explanation: { bn: 'সময় বা স্থান সামনে আনলেও finite verb দ্বিতীয় অবস্থানে থাকে; কর্তা verb-এর পরে আসে।', en: 'When a time or place phrase comes first, the finite verb stays second and the subject follows it.' },
  },
  {
    title: { bn: 'স্তর ৩ · কারণ বা শর্ত', en: 'Level 3 · Reason or condition' },
    pattern: 'A2–B1 · weil / dass / wenn + verb-final clause',
    explanation: { bn: 'Subordinating conjunction subordinate clause শুরু করে; finite verb clause-এর শেষে বসে।', en: 'A subordinating conjunction starts a subordinate clause and sends its finite verb to the end.' },
  },
  {
    title: { bn: 'স্তর ৪ · মতামত', en: 'Level 4 · Give an opinion' },
    pattern: 'B1 · Ich denke, dass … / Meiner Meinung nach …',
    explanation: { bn: 'dass-clause-এ finite verb শেষে রাখুন; Meiner Meinung nach-এর পরে main-clause V2 বজায় রাখুন।', en: 'Keep the finite verb at the end of a dass-clause; use main-clause V2 after Meiner Meinung nach.' },
  },
  {
    title: { bn: 'স্তর ৫ · দ্বৈত সংযোজক', en: 'Level 5 · Double connector' },
    pattern: 'B1 · nicht nur … sondern auch / sowohl … als auch',
    explanation: { bn: 'জোড়ার দুই অংশকে সমান্তরাল রাখুন এবং প্রতিটি finite verb-এর অবস্থান ঠিক রাখুন।', en: 'Keep the paired elements parallel and preserve the correct finite-verb position in each clause.' },
  },
  {
    title: { bn: 'স্তর ৬ · উদ্দেশ্য বা বৈপরীত্য', en: 'Level 6 · Purpose or contrast' },
    pattern: 'B1 · um … zu / obwohl + verb-final clause',
    explanation: { bn: 'একই কর্তা হলে উদ্দেশ্যে um … zu ব্যবহার করুন; obwohl subordinate clause-এ verb শেষে যায়।', en: 'Use um … zu for a purpose with the same subject; obwohl sends the subordinate-clause verb to the end.' },
  },
  {
    title: { bn: 'স্তর ৭ · Konjunktiv II', en: 'Level 7 · Konjunktiv II' },
    pattern: 'B1+ · hätte / wäre / würde + infinitive',
    explanation: { bn: 'ইচ্ছা বা কাল্পনিক পরিস্থিতি বলতে hätte/wäre/würde ব্যবহার করুন; würde-এর সঙ্গে infinitive শেষে রাখুন।', en: 'Use hätte, wäre, or würde for hypothetical situations; place the infinitive at the end with würde.' },
  },
]

type UnitSeed = Omit<SatzbauUnit, 'ladder'> & { ladderSentences: string[] }

function createUnit(seed: UnitSeed): SatzbauUnit {
  return {
    id: seed.id,
    title: seed.title,
    level: seed.level,
    wordFamily: seed.wordFamily,
    examples: seed.examples,
    challenge: seed.challenge,
    ladder: ladderStages.map((stage, index) => ({
      level: index + 1,
      title: stage.title,
      pattern: stage.pattern,
      sentence: seed.ladderSentences[index],
      explanation: stage.explanation,
    })),
  }
}

export const satzbauUnits: SatzbauUnit[] = [
  createUnit({
    id: 'entscheidung',
    title: 'die Entscheidung / entscheiden',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'die Entscheidung', meaningBn: 'সিদ্ধান্ত', meaningEn: 'decision' },
      verb: { text: 'entscheiden', meaningBn: 'সিদ্ধান্ত নেওয়া', meaningEn: 'to decide' },
      construction: { text: 'sich für/gegen etwas entscheiden', meaningBn: 'কোনো কিছুর পক্ষে/বিপক্ষে সিদ্ধান্ত নেওয়া', meaningEn: 'to decide for/against something' },
      collocation: { text: 'eine Entscheidung treffen', meaningBn: 'একটি সিদ্ধান্ত নেওয়া', meaningEn: 'to make a decision' },
    },
    examples: [
      { german: 'Ich treffe heute eine wichtige Entscheidung.', meaningBn: 'আজ আমি একটি গুরুত্বপূর্ণ সিদ্ধান্ত নিচ্ছি।', meaningEn: 'I am making an important decision today.' },
      { german: 'Sie entscheidet sich für die neue Stelle.', meaningBn: 'সে নতুন চাকরিটির পক্ষে সিদ্ধান্ত নিচ্ছে।', meaningEn: 'She is deciding in favour of the new position.' },
    ],
    ladderSentences: [
      'Ich treffe eine Entscheidung.',
      'Heute treffe ich die Entscheidung zu Hause.',
      'Ich entscheide mich, weil die Stelle gut ist.',
      'Ich denke, dass diese Entscheidung richtig ist.',
      'Die Entscheidung ist nicht nur schnell, sondern auch gut begründet.',
      'Ich vergleiche die Angebote, um eine gute Entscheidung zu treffen.',
      'Wenn ich mehr Zeit hätte, würde ich die Entscheidung gründlicher prüfen.',
    ],
    challenge: { targetWords: ['Entscheidung', 'entscheiden'], requiredPattern: 'weil', prompt: { bn: 'Entscheidung ও entscheiden ব্যবহার করে ১–২টি বাক্য লিখুন। অন্তত একটি বাক্যে weil-clause ব্যবহার করুন।', en: 'Write 1–2 sentences using Entscheidung and entscheiden. Include at least one weil-clause.' } },
  }),
  createUnit({
    id: 'bewerbung',
    title: 'die Bewerbung / sich bewerben',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'die Bewerbung', meaningBn: 'চাকরির আবেদন', meaningEn: 'job application' },
      verb: { text: 'sich bewerben', meaningBn: 'আবেদন করা', meaningEn: 'to apply' },
      construction: { text: 'sich bei einer Firma um eine Stelle bewerben', meaningBn: 'কোনো প্রতিষ্ঠানে একটি পদের জন্য আবেদন করা', meaningEn: 'to apply to a company for a position' },
      collocation: { text: 'eine Bewerbung schreiben/einreichen', meaningBn: 'আবেদনপত্র লেখা/জমা দেওয়া', meaningEn: 'to write/submit an application' },
    },
    examples: [
      { german: 'Ich schreibe eine Bewerbung für die Stelle.', meaningBn: 'আমি পদটির জন্য একটি আবেদনপত্র লিখছি।', meaningEn: 'I am writing an application for the position.' },
      { german: 'Sie bewirbt sich bei einer internationalen Firma.', meaningBn: 'সে একটি আন্তর্জাতিক প্রতিষ্ঠানে আবেদন করছে।', meaningEn: 'She is applying to an international company.' },
    ],
    ladderSentences: [
      'Ich schreibe eine Bewerbung.',
      'Heute sende ich meine Bewerbung an die Firma.',
      'Ich bewerbe mich, weil ich die Stelle interessant finde.',
      'Ich denke, dass eine gute Bewerbung wichtig ist.',
      'Meine Bewerbung enthält nicht nur einen Lebenslauf, sondern auch ein Anschreiben.',
      'Ich überarbeite meine Bewerbung, um einen guten Eindruck zu machen.',
      'Wenn ich mehr Erfahrung hätte, würde ich mich sofort bewerben.',
    ],
    challenge: { targetWords: ['Bewerbung', 'bewerben'], requiredPattern: 'um ... zu', prompt: { bn: 'Bewerbung ও bewerben ব্যবহার করে ১–২টি বাক্য লিখুন। একটি um … zu উদ্দেশ্য clause যোগ করুন।', en: 'Write 1–2 sentences using Bewerbung and bewerben. Add an um … zu purpose clause.' } },
  }),
  createUnit({
    id: 'empfehlung',
    title: 'die Empfehlung / empfehlen',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'die Empfehlung', meaningBn: 'সুপারিশ / পরামর্শ', meaningEn: 'recommendation' },
      verb: { text: 'empfehlen', meaningBn: 'সুপারিশ করা', meaningEn: 'to recommend' },
      construction: { text: 'jemandem etwas empfehlen', meaningBn: 'কাউকে কোনো কিছু সুপারিশ করা (Dativ)', meaningEn: 'to recommend something to someone (dative)' },
      collocation: { text: 'eine Empfehlung aussprechen', meaningBn: 'একটি সুপারিশ জানানো', meaningEn: 'to make a recommendation' },
    },
    examples: [
      { german: 'Meine Lehrerin empfiehlt mir dieses Buch.', meaningBn: 'আমার শিক্ষিকা আমাকে এই বইটি সুপারিশ করেন।', meaningEn: 'My teacher recommends this book to me.' },
      { german: 'Kannst du mir ein gutes Restaurant empfehlen?', meaningBn: 'তুমি কি আমাকে একটি ভালো রেস্তোরাঁর পরামর্শ দিতে পারো?', meaningEn: 'Can you recommend a good restaurant to me?' },
    ],
    ladderSentences: [
      'Ich gebe eine Empfehlung.',
      'Heute empfehle ich dir ein gutes Buch.',
      'Ich empfehle das Buch, weil es sehr hilfreich ist.',
      'Ich denke, dass diese Empfehlung sinnvoll ist.',
      'Sie empfiehlt nicht nur Bücher, sondern auch Sprachkurse.',
      'Ich frage meine Lehrerin, um eine Empfehlung zu bekommen.',
      'Wenn ich du wäre, würde ich diese Empfehlung annehmen.',
    ],
    challenge: { targetWords: ['Empfehlung', 'empfehlen'], requiredPattern: 'dass', prompt: { bn: 'Empfehlung ও empfehlen ব্যবহার করুন। dass-clause দিয়ে আপনার মতামত বা কারণ যোগ করুন।', en: 'Use Empfehlung and empfehlen. Add your opinion or reason with a dass-clause.' } },
  }),
  createUnit({
    id: 'erfahrung',
    title: 'die Erfahrung / erfahren',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'die Erfahrung', meaningBn: 'অভিজ্ঞতা', meaningEn: 'experience' },
      verb: { text: 'erfahren', meaningBn: 'জানা / জানতে পারা', meaningEn: 'to find out / learn' },
      construction: { text: 'Erfahrung mit + Dativ sammeln', meaningBn: 'কোনো কিছুর সঙ্গে অভিজ্ঞতা অর্জন করা', meaningEn: 'to gain experience with something' },
      collocation: { text: 'erste Berufserfahrung sammeln', meaningBn: 'প্রথম পেশাগত অভিজ্ঞতা অর্জন করা', meaningEn: 'to gain first professional experience' },
    },
    examples: [
      { german: 'Ich habe Erfahrung mit digitalem Lernen.', meaningBn: 'ডিজিটাল শিক্ষায় আমার অভিজ্ঞতা আছে।', meaningEn: 'I have experience with digital learning.' },
      { german: 'Sie hat erfahren, dass der Kurs beginnt.', meaningBn: 'সে জানতে পেরেছে যে কোর্সটি শুরু হচ্ছে।', meaningEn: 'She found out that the course is starting.' },
    ],
    ladderSentences: [
      'Ich sammle Erfahrung.',
      'Dieses Jahr sammle ich Erfahrung in Berlin.',
      'Ich lerne viel, weil ich neue Erfahrungen mache.',
      'Ich denke, dass Erfahrung sehr wichtig ist.',
      'Die Arbeit bietet nicht nur Erfahrung, sondern auch neue Kontakte.',
      'Ich übe jeden Tag, um mehr Erfahrung zu sammeln.',
      'Wenn ich mehr Erfahrung hätte, würde ich die Aufgabe schneller lösen.',
    ],
    challenge: { targetWords: ['Erfahrung', 'erfahren'], requiredPattern: 'weil', prompt: { bn: 'Erfahrung ও erfahren দিয়ে বাক্য লিখুন। অন্তত একটি বাক্যে weil ব্যবহার করুন।', en: 'Write sentences with Erfahrung and erfahren. Use weil in at least one sentence.' } },
  }),
  createUnit({
    id: 'unterstuetzung',
    title: 'die Unterstützung / unterstützen',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'die Unterstützung', meaningBn: 'সহায়তা', meaningEn: 'support' },
      verb: { text: 'unterstützen', meaningBn: 'সহায়তা করা', meaningEn: 'to support' },
      construction: { text: 'jemanden bei etwas unterstützen', meaningBn: 'কাউকে কোনো কাজে সহায়তা করা', meaningEn: 'to support someone with something' },
      collocation: { text: 'Unterstützung anbieten/erhalten', meaningBn: 'সহায়তা দেওয়া/পাওয়া', meaningEn: 'to offer/receive support' },
    },
    examples: [
      { german: 'Meine Kollegin unterstützt mich bei der Bewerbung.', meaningBn: 'আমার সহকর্মী আবেদন করতে আমাকে সহায়তা করেন।', meaningEn: 'My colleague supports me with the application.' },
      { german: 'Wir erhalten Unterstützung von der Schule.', meaningBn: 'আমরা স্কুল থেকে সহায়তা পাই।', meaningEn: 'We receive support from the school.' },
    ],
    ladderSentences: [
      'Meine Familie unterstützt mich.',
      'Heute unterstützt meine Familie mich zu Hause.',
      'Ich bin dankbar, weil meine Familie mich unterstützt.',
      'Ich denke, dass Unterstützung sehr wichtig ist.',
      'Sie bietet nicht nur Unterstützung, sondern auch gute Ideen.',
      'Wir treffen uns, um einander bei der Arbeit zu unterstützen.',
      'Wenn ich mehr Zeit hätte, würde ich dich stärker unterstützen.',
    ],
    challenge: { targetWords: ['Unterstützung', 'unterstützen'], requiredPattern: 'weil', prompt: { bn: 'Unterstützung ও unterstützen ব্যবহার করে সহায়তার একটি অভিজ্ঞতা লিখুন; weil-clause যোগ করুন।', en: 'Describe a time someone helped you using Unterstützung and unterstützen; include a weil-clause.' } },
  }),
  createUnit({
    id: 'vergleich',
    title: 'der Vergleich / vergleichen',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'der Vergleich', meaningBn: 'তুলনা', meaningEn: 'comparison' },
      verb: { text: 'vergleichen', meaningBn: 'তুলনা করা', meaningEn: 'to compare' },
      construction: { text: 'etwas mit etwas vergleichen', meaningBn: 'কোনো কিছুর সঙ্গে অন্য কিছুর তুলনা করা', meaningEn: 'to compare something with something' },
      collocation: { text: 'im Vergleich zu + Dativ', meaningBn: 'কোনো কিছুর তুলনায়', meaningEn: 'in comparison with' },
    },
    examples: [
      { german: 'Ich vergleiche die Preise im Internet.', meaningBn: 'আমি ইন্টারনেটে দামগুলো তুলনা করি।', meaningEn: 'I compare the prices online.' },
      { german: 'Im Vergleich zum letzten Jahr ist die Wohnung günstiger.', meaningBn: 'গত বছরের তুলনায় ফ্ল্যাটটি সস্তা।', meaningEn: 'Compared with last year, the apartment is cheaper.' },
    ],
    ladderSentences: [
      'Ich vergleiche die Angebote.',
      'Heute vergleiche ich die Angebote im Büro.',
      'Ich vergleiche die Preise, weil ich Geld sparen möchte.',
      'Ich denke, dass ein Vergleich hilfreich ist.',
      'Wir vergleichen nicht nur Preise, sondern auch die Qualität.',
      'Ich lese die Bewertungen, um die Produkte besser zu vergleichen.',
      'Wenn ich mehr Informationen hätte, würde ich die Angebote genauer vergleichen.',
    ],
    challenge: { targetWords: ['Vergleich', 'vergleichen'], requiredPattern: 'weil', prompt: { bn: 'Vergleich ও vergleichen দিয়ে দুটি বিকল্প তুলনা করুন এবং weil ব্যবহার করুন।', en: 'Compare two options with Vergleich and vergleichen, and include weil.' } },
  }),
  createUnit({
    id: 'begruendung',
    title: 'die Begründung / begründen',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'die Begründung', meaningBn: 'কারণ / যুক্তি', meaningEn: 'reason / justification' },
      verb: { text: 'begründen', meaningBn: 'কারণ দেখানো / যুক্তি দিয়ে ব্যাখ্যা করা', meaningEn: 'to justify / give reasons' },
      construction: { text: 'etwas mit + Dativ begründen', meaningBn: 'কোনো কিছুর কারণ দিয়ে ব্যাখ্যা করা', meaningEn: 'to justify something with a reason' },
      collocation: { text: 'eine Begründung für etwas geben', meaningBn: 'কোনো কিছুর পক্ষে কারণ দেওয়া', meaningEn: 'to give a reason for something' },
    },
    examples: [
      { german: 'Bitte begründen Sie Ihre Entscheidung.', meaningBn: 'অনুগ্রহ করে আপনার সিদ্ধান্তের কারণ ব্যাখ্যা করুন।', meaningEn: 'Please justify your decision.' },
      { german: 'Die Begründung für den Vorschlag ist klar.', meaningBn: 'প্রস্তাবটির কারণটি পরিষ্কার।', meaningEn: 'The reason for the proposal is clear.' },
    ],
    ladderSentences: [
      'Ich begründe meine Entscheidung.',
      'Heute begründe ich meine Entscheidung im Kurs.',
      'Ich begründe den Vorschlag, weil er praktisch ist.',
      'Ich denke, dass eine klare Begründung wichtig ist.',
      'Er nennt nicht nur eine Begründung, sondern auch ein Beispiel.',
      'Ich schreibe die Gründe auf, um meine Entscheidung zu begründen.',
      'Wenn ich mehr Zeit hätte, würde ich meine Begründung genauer formulieren.',
    ],
    challenge: { targetWords: ['Begründung', 'begründen'], requiredPattern: 'dass', prompt: { bn: 'Begründung ও begründen দিয়ে একটি মতামত দিন এবং dass-clause-এ কারণ ব্যাখ্যা করুন।', en: 'Give an opinion with Begründung and begründen, and explain it in a dass-clause.' } },
  }),
  createUnit({
    id: 'ueberzeugung',
    title: 'die Überzeugung / überzeugen',
    level: 'B1',
    wordFamily: {
      noun: { text: 'die Überzeugung', meaningBn: 'বিশ্বাস / দৃঢ় মত', meaningEn: 'conviction / belief' },
      verb: { text: 'überzeugen', meaningBn: 'বিশ্বাস করানো / রাজি করানো', meaningEn: 'to convince' },
      construction: { text: 'jemanden von + Dativ überzeugen', meaningBn: 'কাউকে কোনো বিষয়ে বিশ্বাস করানো', meaningEn: 'to convince someone of something' },
      collocation: { text: 'fest davon überzeugt sein, dass …', meaningBn: 'দৃঢ়ভাবে বিশ্বাস করা যে …', meaningEn: 'to be firmly convinced that …' },
    },
    examples: [
      { german: 'Sie überzeugt mich mit guten Argumenten.', meaningBn: 'সে ভালো যুক্তি দিয়ে আমাকে বিশ্বাস করায়।', meaningEn: 'She convinces me with good arguments.' },
      { german: 'Ich bin davon überzeugt, dass Übung hilft.', meaningBn: 'আমি নিশ্চিত যে অনুশীলন কাজে দেয়।', meaningEn: 'I am convinced that practice helps.' },
    ],
    ladderSentences: [
      'Ich bin überzeugt.',
      'Heute bin ich von der Idee überzeugt.',
      'Ich bin überzeugt, weil die Ergebnisse gut sind.',
      'Ich denke, dass gute Argumente überzeugen.',
      'Sie nutzt nicht nur Zahlen, sondern auch Beispiele, um zu überzeugen.',
      'Er übt seine Präsentation, um das Team von der Idee zu überzeugen.',
      'Wenn ich an deiner Stelle wäre, würde ich ruhig argumentieren.',
    ],
    challenge: { targetWords: ['Überzeugung', 'überzeugen'], requiredPattern: 'dass', prompt: { bn: 'Überzeugung ও überzeugen ব্যবহার করে নিজের একটি বিশ্বাস ব্যাখ্যা করুন; dass-clause যোগ করুন।', en: 'Explain a belief using Überzeugung and überzeugen; include a dass-clause.' } },
  }),
  createUnit({
    id: 'vereinbarung',
    title: 'die Vereinbarung / vereinbaren',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'die Vereinbarung', meaningBn: 'চুক্তি / সমঝোতা', meaningEn: 'agreement / arrangement' },
      verb: { text: 'vereinbaren', meaningBn: 'সম্মত হওয়া / ঠিক করা', meaningEn: 'to agree / arrange' },
      construction: { text: 'mit jemandem einen Termin vereinbaren', meaningBn: 'কারও সঙ্গে সাক্ষাতের সময় ঠিক করা', meaningEn: 'to arrange an appointment with someone' },
      collocation: { text: 'eine klare Vereinbarung treffen', meaningBn: 'একটি স্পষ্ট সমঝোতায় পৌঁছানো', meaningEn: 'to make a clear agreement' },
    },
    examples: [
      { german: 'Wir vereinbaren einen Termin für Montag.', meaningBn: 'আমরা সোমবারের জন্য একটি সময় ঠিক করি।', meaningEn: 'We arrange an appointment for Monday.' },
      { german: 'Die Vereinbarung gilt ab nächster Woche.', meaningBn: 'সমঝোতাটি আগামী সপ্তাহ থেকে কার্যকর।', meaningEn: 'The agreement is valid from next week.' },
    ],
    ladderSentences: [
      'Wir vereinbaren einen Termin.',
      'Morgen vereinbare ich einen Termin mit der Ärztin.',
      'Wir vereinbaren den Termin, weil alle Zeit haben.',
      'Ich denke, dass eine klare Vereinbarung hilfreich ist.',
      'Wir vereinbaren nicht nur einen Termin, sondern auch die Aufgaben.',
      'Sie schreibt die Details auf, um ein Missverständnis zu vermeiden.',
      'Wenn ich früher Bescheid wüsste, würde ich einen anderen Termin vereinbaren.',
    ],
    challenge: { targetWords: ['Vereinbarung', 'vereinbaren'], requiredPattern: 'wenn', prompt: { bn: 'Vereinbarung ও vereinbaren দিয়ে একটি পরিকল্পনা লিখুন; wenn-clause ব্যবহার করুন।', en: 'Write about an arrangement using Vereinbarung and vereinbaren; use a wenn-clause.' } },
  }),
  createUnit({
    id: 'vorschlag',
    title: 'der Vorschlag / vorschlagen',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'der Vorschlag', meaningBn: 'প্রস্তাব', meaningEn: 'proposal / suggestion' },
      verb: { text: 'vorschlagen', meaningBn: 'প্রস্তাব করা', meaningEn: 'to suggest / propose' },
      construction: { text: 'jemandem etwas vorschlagen', meaningBn: 'কাউকে কোনো প্রস্তাব দেওয়া (Dativ)', meaningEn: 'to suggest something to someone (dative)' },
      collocation: { text: 'einen Vorschlag machen', meaningBn: 'একটি প্রস্তাব দেওয়া', meaningEn: 'to make a suggestion' },
    },
    examples: [
      { german: 'Ich schlage meiner Kollegin einen neuen Termin vor.', meaningBn: 'আমি আমার সহকর্মীকে নতুন একটি সময়ের প্রস্তাব দিই।', meaningEn: 'I suggest a new time to my colleague.' },
      { german: 'Dein Vorschlag klingt sehr gut.', meaningBn: 'তোমার প্রস্তাবটি খুব ভালো শোনাচ্ছে।', meaningEn: 'Your suggestion sounds very good.' },
    ],
    ladderSentences: [
      'Ich mache einen Vorschlag.',
      'Heute mache ich im Büro einen Vorschlag.',
      'Ich schlage einen Termin vor, weil alle Zeit haben.',
      'Ich denke, dass dein Vorschlag gut ist.',
      'Sie macht nicht nur einen Vorschlag, sondern erklärt auch den Vorteil.',
      'Wir treffen uns, um einen gemeinsamen Vorschlag zu entwickeln.',
      'Wenn wir früher anfangen würden, könnten wir den Vorschlag heute vorstellen.',
    ],
    challenge: { targetWords: ['Vorschlag', 'vorschlagen'], requiredPattern: 'weil', prompt: { bn: 'Vorschlag ও vorschlagen দিয়ে একটি বাস্তবসম্মত পরিকল্পনা প্রস্তাব করুন এবং weil ব্যবহার করুন।', en: 'Suggest a practical plan with Vorschlag and vorschlagen, and use weil.' } },
  }),
  createUnit({
    id: 'verbesserung',
    title: 'die Verbesserung / verbessern',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'die Verbesserung', meaningBn: 'উন্নতি / উন্নয়ন', meaningEn: 'improvement' },
      verb: { text: 'verbessern', meaningBn: 'উন্নত করা / আরও ভালো হওয়া', meaningEn: 'to improve' },
      construction: { text: 'sich in etwas verbessern', meaningBn: 'কোনো বিষয়ে নিজের উন্নতি করা', meaningEn: 'to improve in something' },
      collocation: { text: 'eine deutliche Verbesserung erreichen', meaningBn: 'উল্লেখযোগ্য উন্নতি অর্জন করা', meaningEn: 'to achieve a clear improvement' },
    },
    examples: [
      { german: 'Ich verbessere mein Deutsch jeden Tag.', meaningBn: 'আমি প্রতিদিন আমার জার্মান উন্নত করি।', meaningEn: 'I improve my German every day.' },
      { german: 'Wir sehen eine deutliche Verbesserung.', meaningBn: 'আমরা স্পষ্ট উন্নতি দেখতে পাচ্ছি।', meaningEn: 'We can see a clear improvement.' },
    ],
    ladderSentences: [
      'Ich verbessere mein Deutsch.',
      'Jeden Abend verbessere ich mein Deutsch zu Hause.',
      'Ich übe, weil ich mich verbessern möchte.',
      'Ich denke, dass regelmäßiges Üben eine Verbesserung bringt.',
      'Wir verbessern nicht nur die Aussprache, sondern auch den Satzbau.',
      'Ich lese laut, um meine Aussprache zu verbessern.',
      'Wenn ich jeden Tag üben würde, würde ich mich schneller verbessern.',
    ],
    challenge: { targetWords: ['Verbesserung', 'verbessern'], requiredPattern: 'um ... zu', prompt: { bn: 'Verbesserung ও verbessern দিয়ে আপনার শেখার লক্ষ্য লিখুন; um … zu ব্যবহার করুন।', en: 'Describe a learning goal with Verbesserung and verbessern; use um … zu.' } },
  }),
  createUnit({
    id: 'missverstaendnis',
    title: 'das Missverständnis / verstehen',
    level: 'A2–B1',
    wordFamily: {
      noun: { text: 'das Missverständnis', meaningBn: 'ভুল বোঝাবুঝি', meaningEn: 'misunderstanding' },
      verb: { text: 'verstehen', meaningBn: 'বোঝা', meaningEn: 'to understand' },
      construction: { text: 'etwas falsch verstehen', meaningBn: 'কোনো কিছু ভুলভাবে বোঝা', meaningEn: 'to misunderstand something' },
      collocation: { text: 'ein Missverständnis klären', meaningBn: 'ভুল বোঝাবুঝি পরিষ্কার করা', meaningEn: 'to clear up a misunderstanding' },
    },
    examples: [
      { german: 'Wir klären das Missverständnis sofort.', meaningBn: 'আমরা ভুল বোঝাবুঝিটি সঙ্গে সঙ্গে পরিষ্কার করি।', meaningEn: 'We clear up the misunderstanding immediately.' },
      { german: 'Ich habe die Frage falsch verstanden.', meaningBn: 'আমি প্রশ্নটি ভুল বুঝেছিলাম।', meaningEn: 'I misunderstood the question.' },
    ],
    ladderSentences: [
      'Ich verstehe die Frage.',
      'Heute verstehe ich die Aufgabe im Kurs besser.',
      'Es gibt ein Missverständnis, weil die Nachricht unklar ist.',
      'Ich denke, dass wir das Missverständnis klären können.',
      'Wir erklären nicht nur den Plan, sondern beantworten auch Fragen.',
      'Sie spricht langsam, um ein Missverständnis zu vermeiden.',
      'Wenn ich genauer zugehört hätte, wäre das Missverständnis nicht passiert.',
    ],
    challenge: { targetWords: ['Missverständnis', 'verstehen'], requiredPattern: 'obwohl', prompt: { bn: 'Missverständnis ও verstehen ব্যবহার করে একটি সমস্যা কীভাবে সমাধান করবেন লিখুন; obwohl-clause যোগ করুন।', en: 'Explain how you would resolve a problem using Missverständnis and verstehen; include an obwohl-clause.' } },
  }),
]

export type ErrorDrill = {
  id: string
  title: StudioText
  sentence: string
  category: GermanErrorCategory
}

export const errorDrills: ErrorDrill[] = [
  { id: 'drill-nebensatz', title: { bn: 'weil-clause: verb শেষে', en: 'weil clause: verb at the end' }, sentence: 'Ich bleibe zu Hause, weil ich bin krank.', category: 'nebensatz-verb-position' },
  { id: 'drill-comma', title: { bn: 'Subordinate clause-এর কমা', en: 'Comma before a subordinate clause' }, sentence: 'Ich lerne Deutsch weil ich in Berlin wohne.', category: 'comma-before-subordinate' },
  { id: 'drill-denn', title: { bn: 'denn-এর পরে স্বাভাবিক ক্রম', en: 'Normal order after denn' }, sentence: 'Ich gehe nach Hause, denn ich müde bin.', category: 'denn-verb-position' },
  { id: 'drill-inversion', title: { bn: 'সময় আগে এলে V2', en: 'V2 after a fronted time phrase' }, sentence: 'Heute ich fahre mit dem Bus.', category: 'verb-second' },
  { id: 'drill-modal-zu', title: { bn: 'Modalverb + infinitive', en: 'Modal verb + infinitive' }, sentence: 'Ich muss zu arbeiten.', category: 'modal-zu' },
  { id: 'drill-missing-zu', title: { bn: 'উদ্দেশ্য: um … zu', en: 'Purpose: um … zu' }, sentence: 'Sie lernt viel, um die Prüfung bestehen.', category: 'um-zu' },
  { id: 'drill-subject-um-zu', title: { bn: 'um … zu-তে subject নয়', en: 'No new subject in um … zu' }, sentence: 'Ich spare Geld, um ich ein Auto zu kaufen.', category: 'um-zu' },
  { id: 'drill-dative-verb', title: { bn: 'helfen + Dativ', en: 'helfen + dative' }, sentence: 'Kannst du mich bitte helfen?', category: 'verb-case-dative' },
  { id: 'drill-accusative-verb', title: { bn: 'besuchen + Akkusativ', en: 'besuchen + accusative' }, sentence: 'Wir besuchen ihm am Wochenende.', category: 'verb-case-accusative' },
  { id: 'drill-dative-preposition', title: { bn: 'mit + Dativ', en: 'mit + dative' }, sentence: 'Ich fahre mit den Zug nach Berlin.', category: 'preposition-case-dative' },
  { id: 'drill-accusative-preposition', title: { bn: 'für + Akkusativ', en: 'für + accusative' }, sentence: 'Das Geschenk ist für dem Lehrer.', category: 'preposition-case-accusative' },
  { id: 'drill-separable', title: { bn: 'separable verb আলাদা করা', en: 'Split the separable verb' }, sentence: 'Ich aufstehe um sieben Uhr.', category: 'separable-verb' },
  { id: 'drill-perfect-aux', title: { bn: 'Perfekt: sein', en: 'Perfect tense: sein' }, sentence: 'Wir haben nach Hause gegangen.', category: 'perfect-auxiliary' },
  { id: 'drill-past-state', title: { bn: 'অবস্থার অতীত', en: 'Past state' }, sentence: 'Ich habe gestern krank gewesen.', category: 'past-haben-sein' },
  { id: 'drill-negation', title: { bn: 'kein + noun', en: 'kein + noun' }, sentence: 'Ich habe heute nicht Zeit.', category: 'negation' },
  { id: 'drill-noun-capitalization', title: { bn: 'Noun বড় হাতের অক্ষরে', en: 'Capitalize the noun' }, sentence: 'Ich schreibe eine bewerbung für die stelle.', category: 'noun-capitalization' },
  { id: 'drill-sentence-capitalization', title: { bn: 'বাক্যের শুরু', en: 'Capitalize the sentence start' }, sentence: 'morgen besuche ich meine familie.', category: 'sentence-capitalization' },
  { id: 'drill-punctuation', title: { bn: 'বাক্যের শেষের চিহ্ন', en: 'Sentence-ending punctuation' }, sentence: 'Ich lerne heute Deutsch', category: 'punctuation' },
  { id: 'drill-dative-thanks', title: { bn: 'danken + Dativ', en: 'danken + dative' }, sentence: 'Ich danke dich für deine Hilfe.', category: 'verb-case-dative' },
  { id: 'drill-accusative-see', title: { bn: 'sehen + Akkusativ', en: 'sehen + accusative' }, sentence: 'Ich sehe ihm im Bahnhof.', category: 'verb-case-accusative' },
]

export type ContextPassage = {
  id: string
  title: StudioText
  strategy: StudioText
  text: string
  targetWord: string
  inference: StudioText
  clue: StudioText
}

export const contextPassages: ContextPassage[] = [
  {
    id: 'prefix-ver',
    title: { bn: 'Prefix ver-: verändern', en: 'Prefix ver-: verändern' },
    strategy: { bn: 'Prefix-এর সঙ্গে মূল শব্দের অর্থ মিলিয়ে পরিবর্তন বা রূপান্তরের ধারণা খুঁজুন।', en: 'Combine the prefix with the base word to infer change or transformation.' },
    text: 'Der alte Platz war leer. Die Stadt baut dort einen Spielplatz und neue Wege. Nach sechs Monaten hat sich der ganze Platz verändert.',
    targetWord: 'verändert',
    inference: { bn: 'বদলে গেছে / পরিবর্তিত হয়েছে', en: 'has changed / been transformed' },
    clue: { bn: 'আগে ও পরে জায়গাটির অবস্থা তুলনা করুন; নতুন নির্মাণের পর ফল বদলেছে।', en: 'Compare the place before and after the construction; its condition is different.' },
  },
  {
    id: 'prefix-ent',
    title: { bn: 'Prefix ent-: entdecken', en: 'Prefix ent-: entdecken' },
    strategy: { bn: 'ent- অনেক সময় কিছু খুঁজে পাওয়া বা কোনো অবস্থা থেকে বেরিয়ে আসার ইঙ্গিত দেয়।', en: 'ent- can suggest uncovering or finding something that was not noticed before.' },
    text: 'Mina wandert durch den Wald. Hinter einem großen Baum sieht sie plötzlich eine kleine Quelle, die auf keiner Karte steht. Sie hat einen besonderen Ort entdeckt.',
    targetWord: 'entdeckt',
    inference: { bn: 'খুঁজে পেয়েছে / আবিষ্কার করেছে', en: 'has discovered / found' },
    clue: { bn: 'জায়গাটি আগে জানা ছিল না; হাঁটার সময় চোখে পড়েছে।', en: 'The place was unknown before and she found it while walking.' },
  },
  {
    id: 'prefix-miss',
    title: { bn: 'Prefix miss-: missverstehen', en: 'Prefix miss-: missverstehen' },
    strategy: { bn: 'miss- সাধারণত ভুল, ব্যর্থ বা প্রত্যাশার বিপরীত অর্থ যোগ করে।', en: 'miss- often adds the sense of wrong, failed, or contrary to expectation.' },
    text: 'Der Chef sagte: „Wir treffen uns um halb acht.“ Sami verstand „halb neun“ und kam eine Stunde später. Er hat die Uhrzeit missverstanden.',
    targetWord: 'missverstanden',
    inference: { bn: 'ভুল বুঝেছিল', en: 'misunderstood' },
    clue: { bn: 'বলা সময় ও শোনা সময় এক ছিল না, তাই সে দেরিতে এসেছে।', en: 'The spoken and understood times differed, which explains why he arrived late.' },
  },
  {
    id: 'prefix-be',
    title: { bn: 'Prefix be-: bearbeiten', en: 'Prefix be-: bearbeiten' },
    strategy: { bn: 'be- verb-কে কোনো object-এর ওপর করা কাজ হিসেবে গঠন করতে পারে।', en: 'be- can turn a verb into an action directed at an object.' },
    text: 'Lina öffnet die Datei, korrigiert die Fehler und ergänzt zwei Beispiele. Danach speichert sie die bearbeitete Aufgabe.',
    targetWord: 'bearbeitet',
    inference: { bn: 'সম্পাদনা করেছে / কাজ করেছে', en: 'has edited / worked on' },
    clue: { bn: 'ফাইল খুলে সংশোধন ও সংযোজন করার কাজের কথা বলা হয়েছে।', en: 'The context describes opening, correcting, and adding to the file.' },
  },
  {
    id: 'prefix-un',
    title: { bn: 'Prefix un-: unklar', en: 'Prefix un-: unklar' },
    strategy: { bn: 'un- অনেক adjective-কে বিপরীত বা নেতিবাচক অর্থ দেয়।', en: 'un- often gives an adjective its opposite or negative meaning.' },
    text: 'Die Nachricht enthält keine genaue Uhrzeit und keinen Treffpunkt. Deshalb weiß niemand, wann und wo das Treffen stattfindet. Die Information ist unklar.',
    targetWord: 'unklar',
    inference: { bn: 'অস্পষ্ট / পরিষ্কার নয়', en: 'unclear' },
    clue: { bn: 'সময় ও স্থান না জানার কারণে কেউ পরিকল্পনাটি বুঝতে পারছে না।', en: 'Without a time or place, nobody can understand the plan.' },
  },
  {
    id: 'compound-bewerbung',
    title: { bn: 'Compound: Bewerbungsgespräch', en: 'Compound: Bewerbungsgespräch' },
    strategy: { bn: 'Compound-এর শেষ অংশ সাধারণত মূল বস্তু/ঘটনা জানায়; আগের অংশ বিষয় নির্দিষ্ট করে।', en: 'The final part of a compound usually names the main thing; earlier parts specify it.' },
    text: 'Am Freitag fährt Noor zu einer Firma. Dort spricht sie mit der Personalabteilung über ihre Bewerbung und beantwortet Fragen zu ihrer Erfahrung. Das Bewerbungsgespräch dauert eine Stunde.',
    targetWord: 'Bewerbungsgespräch',
    inference: { bn: 'চাকরির আবেদন-সংক্রান্ত সাক্ষাৎকার', en: 'job application interview' },
    clue: { bn: 'Firma, Personalabteilung, Bewerbung এবং প্রশ্নের প্রসঙ্গ সাক্ষাৎকার বোঝায়।', en: 'The company, HR department, application, and questions point to an interview.' },
  },
  {
    id: 'compound-arbeitsvertrag',
    title: { bn: 'Compound: Arbeitsvertrag', en: 'Compound: Arbeitsvertrag' },
    strategy: { bn: 'দুই পরিচিত compound অংশ ভেঙে দেখুন: Arbeit + Vertrag।', en: 'Break the compound into familiar parts: Arbeit + Vertrag.' },
    text: 'Nach dem erfolgreichen Gespräch schickt die Firma ein Dokument. Darin stehen Arbeitszeit, Gehalt und Urlaubstage. Beide Seiten unterschreiben den Arbeitsvertrag.',
    targetWord: 'Arbeitsvertrag',
    inference: { bn: 'চাকরির চুক্তি', en: 'employment contract' },
    clue: { bn: 'কাজের সময়, বেতন ও ছুটির নিয়ম থাকা এবং স্বাক্ষর করা—এগুলো চুক্তির বৈশিষ্ট্য।', en: 'It lists hours, pay, and leave, and both sides sign it.' },
  },
  {
    id: 'grammar-erfahrung',
    title: { bn: 'Grammar clue: Erfahrung sammeln', en: 'Grammar clue: Erfahrung sammeln' },
    strategy: { bn: 'Verb-noun collocation এবং বাক্যের ফলাফল থেকেও অজানা শব্দের অর্থ বোঝা যায়।', en: 'Verb–noun collocations and the result in a sentence can reveal an unknown word.' },
    text: 'Im ersten Monat kann Pavel viele Aufgaben noch nicht allein lösen. Er arbeitet mit einer erfahrenen Kollegin und lernt jeden Tag etwas Neues. Nach einem Jahr hat er viel Erfahrung gesammelt und arbeitet selbstständig.',
    targetWord: 'Erfahrung',
    inference: { bn: 'অভিজ্ঞতা / কাজ করে অর্জিত জ্ঞান', en: 'experience / knowledge gained by doing' },
    clue: { bn: 'কাজ, শেখা, সময়ের সঙ্গে দক্ষতা বৃদ্ধি এবং পরে স্বাধীনভাবে কাজ করা—সবই অভিজ্ঞতা অর্জনের ইঙ্গিত।', en: 'Learning through work over time leads to greater skill and independence.' },
  },
]
