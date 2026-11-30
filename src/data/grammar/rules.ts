import type { GrammarRule } from '../../types/app'

type GrammarSeed = Omit<GrammarRule, 'examples'> & {
  examples: { german: string; pronunciationBn: string; meaningEn: string; meaningBn: string }[]
}

function rule(seed: GrammarSeed): GrammarRule {
  const { examples, ...content } = seed
  return {
    ...content,
    examples: examples.map((example) => ({
      segments: [{ text: example.german }],
      pronunciationBn: example.pronunciationBn,
      meaningEn: example.meaningEn,
      meaningBn: example.meaningBn,
    })),
  }
}

export const grammarRules: GrammarRule[] = [
  rule({
    id: 'a1-praesens-haben-sein-praeteritum', level: 'A1', chapter: 'Kapitel 1',
    titleEn: 'Präsens and Präteritum of haben / sein', titleBn: 'Präsens এবং haben / sein-এর Präteritum',
    explanationEn: 'Use Präsens for current facts and routines. Haben and sein commonly use the simple past in everyday speech: hatte and war.',
    explanationBn: 'বর্তমানের ঘটনা ও অভ্যাসে Präsens ব্যবহার করুন। দৈনন্দিন কথায় haben ও sein-এর সরল অতীত hatte এবং war খুব প্রচলিত।',
    examples: [
      { german: 'Ich habe heute viel Zeit.', pronunciationBn: 'ইখ হাবে হয়টে ফিল ৎসাইট', meaningEn: 'I have a lot of time today.', meaningBn: 'আজ আমার অনেক সময় আছে।' },
      { german: 'Gestern war ich zu Hause.', pronunciationBn: 'গেস্টার্ন ভার ইখ ৎসু হাউজে', meaningEn: 'Yesterday I was at home.', meaningBn: 'গতকাল আমি বাড়িতে ছিলাম।' },
    ],
    fillBlank: { prompt: 'Letzte Woche ___ ich krank.', choices: ['bin', 'war', 'habe'], answer: 'war', explanationEn: 'For the past state with sein, use war.', explanationBn: 'sein-এর অতীত অবস্থা বোঝাতে war ব্যবহার হয়।' },
    wordOrder: { tokens: ['zu Hause.', 'Gestern', 'war', 'ich'], answer: ['Gestern', 'war', 'ich', 'zu Hause.'], explanationEn: 'A time phrase can start the sentence; the conjugated verb remains in position two.', explanationBn: 'সময়ের শব্দ দিয়ে বাক্য শুরু হলেও পরিবর্তিত ক্রিয়া দ্বিতীয় স্থানে থাকে।' },
  }),
  rule({
    id: 'a1-modalverben-trennbare-verben', level: 'A1', chapter: 'Kapitel 2',
    titleEn: 'Modal verbs and separable verbs', titleBn: 'Modalverb ও বিচ্ছিন্ন উপসর্গযুক্ত ক্রিয়া',
    explanationEn: 'A modal verb takes the conjugated position and sends the infinitive to the end. In a main clause, a separable prefix moves to the end.',
    explanationBn: 'Modalverb পরিবর্তিত হয়ে বাক্যে থাকে এবং infinitive-কে শেষে পাঠায়। মূল বাক্যে বিচ্ছিন্ন উপসর্গটি ক্রিয়ার শেষে যায়।',
    examples: [
      { german: 'Ich muss heute lange arbeiten.', pronunciationBn: 'ইখ মুস হয়টে লাঙ্গে আরবাইটেন', meaningEn: 'I have to work for a long time today.', meaningBn: 'আজ আমাকে অনেকক্ষণ কাজ করতে হবে।' },
      { german: 'Am Abend rufe ich meine Mutter an.', pronunciationBn: 'আম আবেন্ট রুফে ইখ মাইনে মুটার আন', meaningEn: 'In the evening I call my mother.', meaningBn: 'সন্ধ্যায় আমি আমার মাকে ফোন করি।' },
    ],
    fillBlank: { prompt: 'Wir ___ am Samstag einkaufen.', choices: ['müssen', 'müssen wir', 'muss'], answer: 'müssen', explanationEn: 'The conjugated modal verb is in position two; einkaufen stays at the end.', explanationBn: 'পরিবর্তিত modalverb দ্বিতীয় স্থানে থাকে; einkaufen শেষে যায়।' },
    wordOrder: { tokens: ['ich', 'Heute', 'an.', 'rufe', 'meine Freundin'], answer: ['Heute', 'rufe', 'ich', 'meine Freundin', 'an.'], explanationEn: 'The finite verb is second and the separable prefix closes the clause.', explanationBn: 'পরিবর্তিত ক্রিয়া দ্বিতীয় স্থানে এবং বিচ্ছিন্ন উপসর্গ উপবাক্যের শেষে থাকে।' },
  }),
  rule({
    id: 'a1-nominativ-akkusativ-dativ', level: 'A1', chapter: 'Kapitel 3',
    titleEn: 'Nominativ, Akkusativ and Dativ', titleBn: 'Nominativ, Akkusativ ও Dativ',
    explanationEn: 'Nominativ marks the subject, Akkusativ the direct object, and Dativ often the recipient. Learn each verb with the case it requires.',
    explanationBn: 'Nominativ subject, Akkusativ সরাসরি object এবং Dativ প্রাপককে বোঝায়। প্রতিটি ক্রিয়ার সঙ্গে তার case শিখুন।',
    examples: [
      { german: 'Der Vater gibt dem Kind einen Ball.', pronunciationBn: 'ডেয়া ফাটার গিব্ট ডেম কিন্ট আইনেন বাল', meaningEn: 'The father gives the child a ball.', meaningBn: 'বাবা শিশুটিকে একটি বল দেন।' },
      { german: 'Ich sehe den neuen Lehrer.', pronunciationBn: 'ইখ জেহে ডেন নয়েন লেয়ারার', meaningEn: 'I see the new teacher.', meaningBn: 'আমি নতুন শিক্ষককে দেখি।' },
    ],
    fillBlank: { prompt: 'Sie hilft ___ alten Frau.', choices: ['die', 'der', 'den'], answer: 'der', explanationEn: 'Helfen requires Dativ; die Frau becomes der Frau.', explanationBn: 'helfen-এর পরে Dativ হয়; die Frau বদলে der Frau হয়।' },
    wordOrder: { tokens: ['dem Gast', 'einen Tee.', 'bringt', 'Der Kellner'], answer: ['Der Kellner', 'bringt', 'dem Gast', 'einen Tee.'], explanationEn: 'The subject is Nominativ, the recipient Dativ, and the thing served Akkusativ.', explanationBn: 'subject Nominativ, প্রাপক Dativ এবং পরিবেশিত বস্তু Akkusativ হয়।' },
  }),
  rule({
    id: 'a1-praepositionen-temporal-lokal-modal', level: 'A1', chapter: 'Kapitel 4',
    titleEn: 'Temporal, local and manner prepositions', titleBn: 'সময়, স্থান ও পদ্ধতি বোঝানো Präposition',
    explanationEn: 'Use prepositions to show when, where, and how. Common patterns are am Montag, um acht Uhr, in der Stadt, and mit dem Bus.',
    explanationBn: 'কখন, কোথায় ও কীভাবে—তা বোঝাতে Präposition লাগে। প্রচলিত রূপ: am Montag, um acht Uhr, in der Stadt এবং mit dem Bus।',
    examples: [
      { german: 'Am Montag fahre ich mit dem Bus zur Arbeit.', pronunciationBn: 'আম মোনটাক ফারে ইখ মিট ডেম বুস ৎসুর আরবাইট', meaningEn: 'On Monday I go to work by bus.', meaningBn: 'সোমবার আমি বাসে করে কাজে যাই।' },
      { german: 'Der Kurs beginnt um neun Uhr in der Schule.', pronunciationBn: 'ডেয়া কুর্স বেগিন্ট উম নয়ন উয়া ইন ডেয়া শুলে', meaningEn: 'The course starts at nine at the school.', meaningBn: 'কোর্সটি স্কুলে নয়টায় শুরু হয়।' },
    ],
    fillBlank: { prompt: 'Der Zug kommt ___ acht Uhr.', choices: ['am', 'um', 'mit'], answer: 'um', explanationEn: 'Use um with a specific clock time.', explanationBn: 'নির্দিষ্ট ঘড়ির সময়ের আগে um বসে।' },
    wordOrder: { tokens: ['mit dem Zug.', 'fahre', 'Morgen', 'ich'], answer: ['Morgen', 'fahre', 'ich', 'mit dem Zug.'], explanationEn: 'A time phrase may lead; the conjugated verb stays in second position.', explanationBn: 'সময়ের শব্দ আগে এলেও পরিবর্তিত ক্রিয়া দ্বিতীয় স্থানে থাকে।' },
  }),
  rule({
    id: 'a1-verbzweit-satzklammer', level: 'A1', chapter: 'Kapitel 5',
    titleEn: 'Verb-second order and the sentence bracket', titleBn: 'Verbzweitstellung ও Satzklammer',
    explanationEn: 'In a main clause, the conjugated verb is in position two. With a modal or a separable verb, the second verb part closes the sentence.',
    explanationBn: 'মূল বাক্যে পরিবর্তিত ক্রিয়া দ্বিতীয় স্থানে থাকে। Modalverb বা separable verb থাকলে দ্বিতীয় ক্রিয়াংশ বাক্যের শেষে যায়।',
    examples: [
      { german: 'Heute stehe ich um sechs Uhr auf.', pronunciationBn: 'হয়টে শ্টেয়ে ইখ উম জেক্স উয়া আউফ', meaningEn: 'Today I get up at six o’clock.', meaningBn: 'আজ আমি ছয়টায় উঠি।' },
      { german: 'Ich kann am Abend Deutsch lernen.', pronunciationBn: 'ইখ কান আম আবেন্ট ডয়চ লেয়ারনেন', meaningEn: 'I can study German in the evening.', meaningBn: 'আমি সন্ধ্যায় জার্মান শিখতে পারি।' },
    ],
    fillBlank: { prompt: 'Heute ___ wir unsere Großeltern ___.', choices: ['besuchen ... —', '— ... besuchen', 'besuchen ... besuchen'], answer: 'besuchen ... —', explanationEn: 'For this present-tense verb, besuchen is finite and stays in position two.', explanationBn: 'এখানে বর্তমান কালের besuchen পরিবর্তিত ক্রিয়া, তাই দ্বিতীয় স্থানে থাকে।' },
    wordOrder: { tokens: ['lange arbeiten.', 'Wir', 'müssen'], answer: ['Wir', 'müssen', 'lange arbeiten.'], explanationEn: 'The modal is second and the infinitive closes the sentence.', explanationBn: 'Modalverb দ্বিতীয় স্থানে এবং infinitive বাক্যের শেষে থাকে।' },
  }),
  rule({
    id: 'a1-imperativ-negation', level: 'A1', chapter: 'Kapitel 6',
    titleEn: 'Imperative and nicht / kein', titleBn: 'Imperativ এবং nicht / kein দিয়ে না-বোধক',
    explanationEn: 'Use the imperative for instructions. Use kein to negate a noun with an indefinite article; use nicht to negate other sentence parts.',
    explanationBn: 'নির্দেশ দিতে Imperativ ব্যবহার করুন। অনির্দিষ্ট article-সহ বিশেষ্য অস্বীকারে kein, অন্য অংশ অস্বীকারে nicht ব্যবহার হয়।',
    examples: [
      { german: 'Mach bitte die Tür zu!', pronunciationBn: 'মাখ বিটে ডি ট্যুর ৎসু', meaningEn: 'Please close the door!', meaningBn: 'দয়া করে দরজাটি বন্ধ করো!' },
      { german: 'Ich habe heute keine Zeit.', pronunciationBn: 'ইখ হাবে হয়টে কাইনে ৎসাইট', meaningEn: 'I have no time today.', meaningBn: 'আজ আমার কোনো সময় নেই।' },
    ],
    fillBlank: { prompt: 'Ich trinke ___ Kaffee.', choices: ['nicht', 'kein', 'keinen'], answer: 'keinen', explanationEn: 'Kaffee is masculine Akkusativ, so kein becomes keinen.', explanationBn: 'Kaffee পুংলিঙ্গ Akkusativ, তাই kein-এর রূপ keinen।' },
    wordOrder: { tokens: ['bitte', 'nicht', 'Sei', 'so laut!'], answer: ['Sei', 'bitte', 'nicht', 'so laut!'], explanationEn: 'The imperative verb begins the request; nicht negates the description.', explanationBn: 'অনুরোধে Imperativ ক্রিয়া শুরুতে আসে; nicht বর্ণনাটিকে অস্বীকার করে।' },
  }),
  rule({
    id: 'a2-perfekt-haben-sein', level: 'A2', chapter: 'Kapitel 7',
    titleEn: 'Perfekt with haben and sein', titleBn: 'haben ও sein দিয়ে Perfekt',
    explanationEn: 'Build the spoken past with haben or sein plus Partizip II at the end. Many movement or change-of-state verbs use sein.',
    explanationBn: 'কথ্য অতীত গঠনে haben বা sein-এর সঙ্গে Partizip II বাক্যের শেষে বসে। চলাচল বা অবস্থার পরিবর্তন বোঝানো অনেক ক্রিয়ায় sein লাগে।',
    examples: [
      { german: 'Wir haben gestern lange gearbeitet.', pronunciationBn: 'ভিয়া হাবেন গেস্টার্ন লাঙ্গে আরবাইটেট', meaningEn: 'We worked for a long time yesterday.', meaningBn: 'আমরা গতকাল অনেকক্ষণ কাজ করেছি।' },
      { german: 'Mina ist nach Dhaka gefahren.', pronunciationBn: 'মিনা ইস্ট নাখ ঢাকা গেফারেন', meaningEn: 'Mina went to Dhaka.', meaningBn: 'মিনা ঢাকায় গিয়েছে।' },
    ],
    fillBlank: { prompt: 'Er ___ am Sonntag früh aufgestanden.', choices: ['hat', 'ist', 'war'], answer: 'ist', explanationEn: 'Aufstehen forms the Perfekt with sein.', explanationBn: 'aufstehen-এর Perfekt sein দিয়ে গঠিত হয়।' },
    wordOrder: { tokens: ['hat', 'den Film', 'gesehen.', 'Sie', 'gestern'], answer: ['Sie', 'hat', 'gestern', 'den Film', 'gesehen.'], explanationEn: 'The auxiliary is second; the participle is at the end.', explanationBn: 'সহায়ক ক্রিয়া দ্বিতীয় স্থানে এবং Partizip শেষে থাকে।' },
  }),
  rule({
    id: 'a2-modalverben-praeteritum', level: 'A2', chapter: 'Kapitel 8',
    titleEn: 'Modal verbs in Präteritum', titleBn: 'Präteritum-এ Modalverb',
    explanationEn: 'Modal verbs commonly use Präteritum in the past: konnte, musste, wollte, durfte, sollte. The infinitive stays at the end.',
    explanationBn: 'অতীতের কথা বলতে Modalverb-এর Präteritum খুব প্রচলিত: konnte, musste, wollte, durfte, sollte। Infinitive শেষে থাকে।',
    examples: [
      { german: 'Als Kind musste ich früh aufstehen.', pronunciationBn: 'আল্স কিন্ট মুসটে ইখ ফ্র্যু আউফশ্টেয়েন', meaningEn: 'As a child, I had to get up early.', meaningBn: 'শিশু অবস্থায় আমাকে ভোরে উঠতে হতো।' },
      { german: 'Wir konnten am Wochenende nicht kommen.', pronunciationBn: 'ভিয়া কোনটেন আম ভোখেনএন্ডে নিখ্ট কোমেন', meaningEn: 'We could not come at the weekend.', meaningBn: 'আমরা সপ্তাহান্তে আসতে পারিনি।' },
    ],
    fillBlank: { prompt: 'Früher ___ meine Schwester gut schwimmen.', choices: ['kann', 'konnte', 'gekonnt'], answer: 'konnte', explanationEn: 'Können in Präteritum is konnte.', explanationBn: 'können-এর Präteritum হলো konnte।' },
    wordOrder: { tokens: ['lange arbeiten.', 'musste', 'Ich', 'gestern'], answer: ['Ich', 'musste', 'gestern', 'lange arbeiten.'], explanationEn: 'The past modal is second and the infinitive phrase goes to the end.', explanationBn: 'অতীত Modalverb দ্বিতীয় স্থানে এবং infinitive phrase শেষে যায়।' },
  }),
  rule({
    id: 'a2-wechselpraepositionen', level: 'A2', chapter: 'Kapitel 9',
    titleEn: 'Wechselpräpositionen: Wo or Wohin?', titleBn: 'Wechselpräposition: Wo নাকি Wohin?',
    explanationEn: 'With an, auf, in and other two-way prepositions, use Dativ for location (Wo?) and Akkusativ for direction or destination (Wohin?).',
    explanationBn: 'an, auf, in-সহ দুই-দিকে ব্যবহৃত Präposition-এর সঙ্গে অবস্থান (Wo?) বোঝালে Dativ, গন্তব্য/দিকে (Wohin?) বোঝালে Akkusativ হয়।',
    examples: [
      { german: 'Das Buch liegt auf dem Tisch.', pronunciationBn: 'দাস বুখ লিগ্ট আউফ ডেম টিশ', meaningEn: 'The book is lying on the table.', meaningBn: 'বইটি টেবিলের ওপর আছে।' },
      { german: 'Ich lege das Buch auf den Tisch.', pronunciationBn: 'ইখ লেগে দাস বুখ আউফ ডেন টিশ', meaningEn: 'I put the book onto the table.', meaningBn: 'আমি বইটি টেবিলের ওপর রাখি।' },
    ],
    fillBlank: { prompt: 'Die Kinder gehen ___ den Park.', choices: ['im', 'in', 'ins'], answer: 'in', explanationEn: 'Wohin? expresses direction and takes Akkusativ: in den Park.', explanationBn: 'Wohin? দিক বোঝায়, তাই Akkusativ: in den Park।' },
    wordOrder: { tokens: ['an der Wand.', 'Das Bild', 'hängt'], answer: ['Das Bild', 'hängt', 'an der Wand.'], explanationEn: 'Wo? asks about a fixed location, so the preposition takes Dativ.', explanationBn: 'Wo? স্থির অবস্থান জানতে চায়, তাই Präposition-এর পরে Dativ হয়।' },
  }),
  rule({
    id: 'a2-nebensaetze-weil-dass-wenn', level: 'A2', chapter: 'Kapitel 10',
    titleEn: 'Subordinate clauses: weil, dass and wenn', titleBn: 'weil, dass ও wenn দিয়ে উপবাক্য',
    explanationEn: 'Weil gives a reason, dass introduces reported information, and wenn means if/whenever. In each subordinate clause, the conjugated verb goes last.',
    explanationBn: 'weil কারণ, dass বলা তথ্য এবং wenn শর্ত/যখন বোঝায়। প্রতিটি উপবাক্যে পরিবর্তিত ক্রিয়া শেষে যায়।',
    examples: [
      { german: 'Ich bleibe zu Hause, weil ich krank bin.', pronunciationBn: 'ইখ ব্লাইবে ৎসু হাউজে ভাইল ইখ ক্রাঙ্ক বিন', meaningEn: 'I am staying home because I am ill.', meaningBn: 'আমি বাড়িতে থাকছি, কারণ আমি অসুস্থ।' },
      { german: 'Ich weiß, dass der Bus später kommt.', pronunciationBn: 'ইখ ভাইস দাস ডেয়া বুস শ্পেটার কোম্ট', meaningEn: 'I know that the bus is coming later.', meaningBn: 'আমি জানি যে বাসটি পরে আসবে।' },
    ],
    fillBlank: { prompt: 'Ruf mich an, ___ du Zeit hast.', choices: ['wenn', 'denn', 'aber'], answer: 'wenn', explanationEn: 'Wenn introduces the condition “if you have time”.', explanationBn: '“তোমার সময় থাকলে” শর্ত বোঝাতে wenn বসে।' },
    wordOrder: { tokens: ['weil', 'ich', 'müde bin.', 'Ich', 'früh ins Bett,', 'gehe'], answer: ['Ich', 'gehe', 'früh ins Bett,', 'weil', 'ich', 'müde bin.'], explanationEn: 'The main verb is second; the subordinate verb bin is last.', explanationBn: 'মূল বাক্যের ক্রিয়া দ্বিতীয় স্থানে; উপবাক্যের bin শেষে থাকে।' },
  }),
  rule({
    id: 'a2-komparativ-superlativ', level: 'A2', chapter: 'Kapitel 11',
    titleEn: 'Komparativ and Superlativ', titleBn: 'Komparativ ও Superlativ',
    explanationEn: 'Compare two things with adjective + -er and als. Use am + adjective + -sten to say something is the most.',
    explanationBn: 'দুটি বিষয় তুলনায় adjective + -er এবং als ব্যবহার করুন। সবচেয়ে বোঝাতে am + adjective + -sten হয়।',
    examples: [
      { german: 'Der Zug ist schneller als der Bus.', pronunciationBn: 'ডেয়া ৎসুগ ইস্ট শ্নেলার আল্স ডেয়া বুস', meaningEn: 'The train is faster than the bus.', meaningBn: 'ট্রেনটি বাসের চেয়ে দ্রুত।' },
      { german: 'Am Sonntag schlafe ich am längsten.', pronunciationBn: 'আম জোনটাক শ্লাফে ইখ আম লেংস্টেন', meaningEn: 'I sleep the longest on Sunday.', meaningBn: 'রবিবার আমি সবচেয়ে বেশি সময় ঘুমাই।' },
    ],
    fillBlank: { prompt: 'Heute ist es ___ als gestern.', choices: ['kalt', 'kälter', 'am kältesten'], answer: 'kälter', explanationEn: 'A comparison with als uses the Komparativ kälter.', explanationBn: 'als দিয়ে তুলনা করতে Komparativ kälter ব্যবহৃত হয়।' },
    wordOrder: { tokens: ['als mein Bruder.', 'ist', 'Meine Schwester', 'größer'], answer: ['Meine Schwester', 'ist', 'größer', 'als mein Bruder.'], explanationEn: 'The comparative adjective follows the verb; als introduces the comparison.', explanationBn: 'তুলনামূলক adjective ক্রিয়ার পরে এবং als তুলনার অংশের আগে বসে।' },
  }),
  rule({
    id: 'a2-reflexive-verben', level: 'A2', chapter: 'Kapitel 12',
    titleEn: 'Reflexive verbs', titleBn: 'Reflexive verb',
    explanationEn: 'A reflexive verb uses a reflexive pronoun that refers back to the subject. The pronoun is usually Akkusativ; some verbs take Dativ.',
    explanationBn: 'Reflexive verb-এ subject-কে ফিরে নির্দেশ করে reflexive pronoun বসে। pronoun সাধারণত Akkusativ; কিছু ক্রিয়ায় Dativ হয়।',
    examples: [
      { german: 'Ich interessiere mich für Musik.', pronunciationBn: 'ইখ ইন্টারেসিরে মিখ ফ্যুর মুজিক', meaningEn: 'I am interested in music.', meaningBn: 'আমি সংগীতে আগ্রহী।' },
      { german: 'Er hat sich für den Kurs angemeldet.', pronunciationBn: 'এয়া hat জিখ ফ্যুর ডেন কুর্স আনগেমেলডেট', meaningEn: 'He registered for the course.', meaningBn: 'সে কোর্সে নাম লিখিয়েছে।' },
    ],
    fillBlank: { prompt: 'Wir freuen ___ auf die Ferien.', choices: ['uns', 'sich', 'euch'], answer: 'uns', explanationEn: 'With the subject wir, the reflexive pronoun is uns.', explanationBn: 'wir subject-এর সঙ্গে reflexive pronoun uns হয়।' },
    wordOrder: { tokens: ['mich', 'Ich', 'ruhe', 'nach der Arbeit', 'aus.'],
      answer: ['Ich', 'ruhe', 'mich', 'nach der Arbeit', 'aus.'], explanationEn: 'The reflexive pronoun follows the conjugated verb; separable ausruhen places aus last.', explanationBn: 'Reflexive pronoun পরিবর্তিত ক্রিয়ার পরে বসে; ausruhen-এর aus শেষে যায়।' },
  }),
  rule({
    id: 'b1-komplexe-nebensaetze', level: 'B1', chapter: 'Kapitel 7',
    titleEn: 'Complex clauses: obwohl, damit, um...zu, nachdem', titleBn: 'জটিল উপবাক্য: obwohl, damit, um...zu, nachdem',
    explanationEn: 'Obwohl marks contrast, damit a purpose with a different subject, um...zu a purpose with the same subject, and nachdem an earlier event. Subordinate verbs go last.',
    explanationBn: 'obwohl বিপরীত ভাব, damit ভিন্ন subject-এর উদ্দেশ্য, um...zu একই subject-এর উদ্দেশ্য এবং nachdem আগের ঘটনা বোঝায়। উপবাক্যের ক্রিয়া শেষে যায়।',
    examples: [
      { german: 'Obwohl es regnet, gehen wir spazieren.', pronunciationBn: 'অপভোল এস রেগনেট গেয়েন ভিয়া শ্পাৎসিরেন', meaningEn: 'Although it is raining, we are going for a walk.', meaningBn: 'বৃষ্টি হলেও আমরা হাঁটতে যাচ্ছি।' },
      { german: 'Ich lerne viel, damit ich die Prüfung bestehe.', pronunciationBn: 'ইখ লেয়ারনে ফিল দামিট ইখ ডি প্রুফুং বেশ্টেয়ে', meaningEn: 'I study a lot so that I pass the exam.', meaningBn: 'পরীক্ষায় পাস করার জন্য আমি অনেক পড়ি।' },
    ],
    fillBlank: { prompt: 'Sie spart Geld, ___ ein Fahrrad zu kaufen.', choices: ['damit', 'um', 'obwohl'], answer: 'um', explanationEn: 'The subject is the same in both clauses, so use um...zu + infinitive.', explanationBn: 'দুই অংশের subject একই, তাই um...zu + infinitive ব্যবহার করুন।' },
    wordOrder: { tokens: ['wir', 'einen Spaziergang.', 'Nachdem', 'machten', 'sie', 'gegessen hatte,'], answer: ['Nachdem', 'sie', 'gegessen hatte,', 'machten', 'wir', 'einen Spaziergang.'], explanationEn: 'The nachdem clause places its verb at the end; the main clause then follows verb-second order.', explanationBn: 'nachdem উপবাক্যে ক্রিয়া শেষে যায়; এরপর মূল বাক্যে verb-second ক্রম থাকে।' },
  }),
  rule({
    id: 'b1-zweiteilige-konnektoren', level: 'B1', chapter: 'Kapitel 8',
    titleEn: 'Paired connectors: sowohl...als auch / weder...noch', titleBn: 'জোড়া সংযোজক: sowohl...als auch / weder...noch',
    explanationEn: 'Use sowohl...als auch to include two items and weder...noch to exclude both. Keep parallel sentence elements in the same grammatical form.',
    explanationBn: 'দুটি বিষয় একসঙ্গে অন্তর্ভুক্ত করতে sowohl...als auch এবং দুটিই বাদ দিতে weder...noch ব্যবহার করুন। সমান্তরাল অংশের ব্যাকরণিক রূপ একই রাখুন।',
    examples: [
      { german: 'Sie spricht sowohl Deutsch als auch Englisch.', pronunciationBn: 'জি শ্প্রিখ্ট জোভোল ডয়চ আল্স আউখ ইংলিশ', meaningEn: 'She speaks both German and English.', meaningBn: 'সে জার্মান ও ইংরেজি—দুটিই বলে।' },
      { german: 'Weder der Chef noch die Kollegin ist heute da.', pronunciationBn: 'ভেডার ডেয়া শেফ নোখ ডি কোলেগিন ইস্ট হয়টে দা', meaningEn: 'Neither the boss nor the colleague is here today.', meaningBn: 'আজ বস বা সহকর্মী—কেউই এখানে নেই।' },
    ],
    fillBlank: { prompt: 'Er trinkt ___ Kaffee ___ Tee.', choices: ['sowohl ... als auch', 'weder ... noch', 'entweder ... oder'], answer: 'weder ... noch', explanationEn: 'The sentence excludes both drinks, so use weder...noch.', explanationBn: 'বাক্যে দুটো পানীয়ই বাদ দেওয়া হয়েছে, তাই weder...noch হবে।' },
    wordOrder: { tokens: ['Englisch.', 'spricht', 'als auch', 'Sie', 'Deutsch', 'sowohl'], answer: ['Sie', 'spricht', 'sowohl', 'Deutsch', 'als auch', 'Englisch.'], explanationEn: 'Use the paired connector around parallel elements; keep the main clause in verb-second order.', explanationBn: 'সমান্তরাল অংশের চারপাশে জোড়া সংযোজক বসে; মূল বাক্যে verb-second বজায় থাকে।' },
  }),
  rule({
    id: 'b1-passiv-praesens-praeteritum', level: 'B1', chapter: 'Kapitel 9',
    titleEn: 'Passive voice: Präsens and Präteritum', titleBn: 'Passiv: Präsens ও Präteritum',
    explanationEn: 'Form the process passive with werden + Partizip II. Use the present or past form of werden to show when the action happens.',
    explanationBn: 'কাজের Passiv গঠনে werden + Partizip II ব্যবহার করুন। কাজের সময় বোঝাতে werden-এর বর্তমান বা অতীত রূপ বসে।',
    examples: [
      { german: 'Die Straße wird gerade repariert.', pronunciationBn: 'ডি শ্ট্রাসে ভির্ট গেরাডে রেপারির্ট', meaningEn: 'The road is being repaired right now.', meaningBn: 'রাস্তাটি এখন মেরামত করা হচ্ছে।' },
      { german: 'Das Museum wurde 1990 eröffnet.', pronunciationBn: 'দাস মুজেয়ুম ভুর্ডে নাইনৎসেনহুন্ডার্ট নয়নৎসিখ এরয়েফনেট', meaningEn: 'The museum was opened in 1990.', meaningBn: 'জাদুঘরটি ১৯৯০ সালে খোলা হয়েছিল।' },
    ],
    fillBlank: { prompt: 'Die Pakete ___ heute geliefert.', choices: ['werden', 'haben', 'sind'], answer: 'werden', explanationEn: 'Present passive uses werden + geliefert.', explanationBn: 'বর্তমান Passiv-এ werden + geliefert হয়।' },
    wordOrder: { tokens: ['wurde', 'Das Rathaus', 'letztes Jahr', 'renoviert.'], answer: ['Das Rathaus', 'wurde', 'letztes Jahr', 'renoviert.'], explanationEn: 'The finite form of werden is second and the participle is last.', explanationBn: 'werden-এর পরিবর্তিত রূপ দ্বিতীয় স্থানে, Partizip শেষে থাকে।' },
  }),
  rule({
    id: 'b1-konjunktiv-ii', level: 'B1', chapter: 'Kapitel 10',
    titleEn: 'Konjunktiv II: polite requests and hypotheticals', titleBn: 'Konjunktiv II: ভদ্র অনুরোধ ও কাল্পনিক অবস্থা',
    explanationEn: 'Use könnte, würde, hätte and wäre for polite requests, wishes, or unreal situations. In würde-forms, the infinitive goes to the end.',
    explanationBn: 'ভদ্র অনুরোধ, ইচ্ছা বা অবাস্তব পরিস্থিতিতে könnte, würde, hätte ও wäre ব্যবহার করুন। würde-রূপে infinitive শেষে যায়।',
    examples: [
      { german: 'Könnten Sie mir bitte helfen?', pronunciationBn: 'ক্যোনটেন জি মিয়া বিটে হেলফেন', meaningEn: 'Could you please help me?', meaningBn: 'আপনি কি দয়া করে আমাকে সাহায্য করতে পারেন?' },
      { german: 'Wenn ich mehr Zeit hätte, würde ich öfter kochen.', pronunciationBn: 'ভেন ইখ মেয়া ৎসাইট হেটে ভুর্ডে ইখ ওইফটার কোখেন', meaningEn: 'If I had more time, I would cook more often.', meaningBn: 'আমার বেশি সময় থাকলে আমি আরও বেশি রান্না করতাম।' },
    ],
    fillBlank: { prompt: '___ du mir bitte das Fenster öffnen?', choices: ['Kannst', 'Könntest', 'Konntest'], answer: 'Könntest', explanationEn: 'Könntest is the polite Konjunktiv II form.', explanationBn: 'ভদ্রভাবে অনুরোধে Konjunktiv II Könntest ব্যবহার হয়।' },
    wordOrder: { tokens: ['würde', 'Wenn', 'ich', 'mehr Geld hätte,', 'ich', 'eine Reise machen.'], answer: ['Wenn', 'ich', 'mehr Geld hätte,', 'würde', 'ich', 'eine Reise machen.'], explanationEn: 'The wenn-clause verb goes last; the main clause starts with würde in position two.', explanationBn: 'wenn-উপবাক্যের ক্রিয়া শেষে যায়; মূল বাক্যে würde দ্বিতীয় স্থানে থাকে।' },
  }),
  rule({
    id: 'b1-relativsaetze', level: 'B1', chapter: 'Kapitel 11',
    titleEn: 'Relative clauses', titleBn: 'Relative clause',
    explanationEn: 'The relative pronoun agrees in gender and number with its noun. Its case depends on its role in the relative clause, whose verb goes last.',
    explanationBn: 'Relative pronoun বিশেষ্যের gender ও number অনুসরণ করে। clause-এ তার ভূমিকা case নির্ধারণ করে এবং ক্রিয়া শেষে যায়।',
    examples: [
      { german: 'Das ist die Frau, die nebenan wohnt.', pronunciationBn: 'দাস ইস্ট ডি ফ্রাউ ডি নেবেনআন ভোন্ট', meaningEn: 'That is the woman who lives next door.', meaningBn: 'ইনি সেই নারী, যিনি পাশের বাড়িতে থাকেন।' },
      { german: 'Ich kenne den Mann, dem du geholfen hast.', pronunciationBn: 'ইখ কেনে ডেন মান ডেম ডু গেহোলফেন হাস্ট', meaningEn: 'I know the man whom you helped.', meaningBn: 'আমি সেই পুরুষকে চিনি, যাকে তুমি সাহায্য করেছ।' },
    ],
    fillBlank: { prompt: 'Das ist der Kollege, ___ ich gestern getroffen habe.', choices: ['der', 'den', 'dem'], answer: 'den', explanationEn: 'The pronoun is the Akkusativ object of getroffen, so use den.', explanationBn: 'pronoun-টি getroffen-এর Akkusativ object, তাই den হবে।' },
    wordOrder: { tokens: ['arbeitet.', 'Das ist der Mann,', 'der', 'hier'], answer: ['Das ist der Mann,', 'der', 'hier', 'arbeitet.'], explanationEn: 'The relative clause follows its noun and sends the conjugated verb to the end.', explanationBn: 'বিশেষ্যের পরে relative clause আসে এবং পরিবর্তিত ক্রিয়া শেষে যায়।' },
  }),
  rule({
    id: 'b1-adjektivdeklination-genitiv', level: 'B1', chapter: 'Kapitel 12',
    titleEn: 'Adjective endings and wegen / trotz + Genitiv', titleBn: 'Adjective ending এবং wegen / trotz + Genitiv',
    explanationEn: 'Adjective endings depend on article, gender, case, and number. In formal standard German, wegen and trotz often take Genitiv.',
    explanationBn: 'Article, gender, case ও number অনুযায়ী adjective-এর ending বদলায়। প্রমিত আনুষ্ঠানিক জার্মানে wegen ও trotz-এর পরে প্রায়ই Genitiv হয়।',
    examples: [
      { german: 'Wegen des starken Regens bleiben wir zu Hause.', pronunciationBn: 'ভেগেন ডেস শ্টার্কেন রেগেন্স ব্লাইবেন ভিয়া ৎসু হাউজে', meaningEn: 'Because of the heavy rain, we are staying home.', meaningBn: 'ভারী বৃষ্টির কারণে আমরা বাড়িতে থাকছি।' },
      { german: 'Trotz der langen Wartezeit blieb sie ruhig.', pronunciationBn: 'ট্রোট্স ডেয়া লাঙ্গেন ভার্টেৎসাইট ব্লিব জি রুউইখ', meaningEn: 'Despite the long wait, she stayed calm.', meaningBn: 'দীর্ঘ অপেক্ষা সত্ত্বেও সে শান্ত ছিল।' },
    ],
    fillBlank: { prompt: 'Trotz ___ Wetters gingen wir spazieren.', choices: ['das schlechte', 'des schlechten', 'dem schlechten'], answer: 'des schlechten', explanationEn: 'Trotz takes Genitiv here: des Wetters; the adjective ending is -en.', explanationBn: 'এখানে trotz-এর পরে Genitiv des Wetters, আর adjective ending -en হয়।' },
    wordOrder: { tokens: ['Fahrplans', 'Wegen', 'der Bus', 'bleibt', 'des neuen', 'heute'], answer: ['Wegen', 'des neuen', 'Fahrplans', 'bleibt', 'der Bus', 'heute'], explanationEn: 'The Genitiv phrase begins with wegen; the finite verb remains second in the main clause.', explanationBn: 'wegen দিয়ে Genitiv phrase শুরু হয়েছে; মূল বাক্যে পরিবর্তিত ক্রিয়া দ্বিতীয় স্থানে থাকে।' },
  }),
  rule({
    id: 'b1-verben-mit-praepositionen', level: 'B1', chapter: 'Kapitel 12',
    titleEn: 'Verbs with fixed prepositions', titleBn: 'নির্দিষ্ট Präposition-সহ verb',
    explanationEn: 'Some verbs require a fixed preposition and case. Memorize the combination as one unit, such as warten auf + Akkusativ.',
    explanationBn: 'কিছু verb-এর সঙ্গে নির্দিষ্ট Präposition ও case লাগে। warten auf + Akkusativ-এর মতো জোড়া একসঙ্গে শিখুন।',
    examples: [
      { german: 'Wir warten auf den Bus.', pronunciationBn: 'ভিয়া ভার্টেন আউফ ডেন বুস', meaningEn: 'We are waiting for the bus.', meaningBn: 'আমরা বাসের জন্য অপেক্ষা করছি।' },
      { german: 'Sie interessiert sich für Musik.', pronunciationBn: 'জি ইন্টারেসির্ট জিখ ফ্যুর মুজিক', meaningEn: 'She is interested in music.', meaningBn: 'তিনি সংগীতে আগ্রহী।' },
    ],
    fillBlank: { prompt: 'Ich interessiere mich ___ moderne Kunst.', choices: ['für', 'auf', 'mit'], answer: 'für', explanationEn: 'The fixed phrase is sich interessieren für + Akkusativ.', explanationBn: 'নির্দিষ্ট phrase হলো sich interessieren für + Akkusativ।' },
    wordOrder: { tokens: ['auf den Zug.', 'Wir', 'warten'], answer: ['Wir', 'warten', 'auf den Zug.'], explanationEn: 'Keep the verb and its preposition together; the conjugated verb is second.', explanationBn: 'verb ও Präposition একসঙ্গে রাখুন; পরিবর্তিত verb দ্বিতীয় স্থানে থাকে।' },
  }),
]
