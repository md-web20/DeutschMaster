import type { GrammarRule } from '../../../types/grammar'

function makeExample(
  kind: NonNullable<GrammarRule['examples'][number]['kind']>,
  german: string,
  pronunciationBn: string,
  meaningEn: string,
  meaningBn: string,
  pos1: string,
  pos2: string,
  pos3: string,
  ende: string,
) {
  return {
    kind,
    german,
    pronunciationBn,
    meaningEn,
    meaningBn,
    positionGrid: { pos1, pos2, pos3, ende },
  }
}

function makeExercise(
  id: string,
  type: 'fillBlank' | 'transform' | 'wordOrder',
  promptBn: string,
  promptDe: string,
  answer: string,
  explanationBn: string,
  explanationEn: string,
  options: { choices?: string[]; tokens?: string[] } = {},
) {
  return { id, type, promptBn, promptDe, answer, explanationBn, explanationEn, ...options }
}

const a2Kapitel22: GrammarRule = {
  id: 'a2-kapitel-22-komparativ-superlativ',
  level: 'A2',
  chapter: 'Kapitel 22',
  category: 'Adjektive & Deklination',
  titleDe: 'Komparativ und Superlativ (so...wie, als, am ...-sten & unregelmäßige Formen)',
  titleBn: 'অধ্যায় ২২: তুলনামূলক ও সর্বোচ্চ বিশেষণ — Komparativ & Superlativ',
  titleEn: 'Comparative & Superlative (so...wie, als, am ...-sten & Irregulars)',
  formula:
    'Positiv (সমান): so + Adjektiv + wie | Komparativ (অসম): Adjektiv + -er + als | Superlativ (সর্বোচ্চ): am + Adjektiv + -(e)sten',
  explanationBn: `জার্মান ভাষায় দুটি জিনিস বা ব্যক্তির মধ্যে তুলনা করার জন্য বিশেষণের **৩টি ধাপ (Stufen der Steigerung)** রয়েছে:
১. **Positiv (সাধারণ অবস্থা):** যখন দুটি জিনিস সমান বা একই রকম।
২. **Komparativ (অপেক্ষাকৃত বেশি):** যখন একটি অন্যটির চেয়ে বেশি বা কম।
৩. **Superlativ (সবার চেয়ে সেরা/সর্বোচ্চ):** যখন কোনো একটি জিনিস গোটা দলের মধ্যে সবচেয়ে এগিয়ে।

**১. সমান তুলনা (Gleichheit): „so ... wie“ („মতো“)**
- দুজন যদি সমান হয়, তবে বিশেষণের কোনো রূপ বদলায় না—সামনে **so** এবং পেছনে **wie** বসে:
  - *Peter ist **so groß wie** sein Bruder.* (পিটার তার ভাইয়ের মতো লম্বা।)
  - সমান না হলে সামনে *nicht* বসান: *Er ist **nicht so alt wie** ich.* (সে আমার মতো বয়স্ক নয়।)

**২. অসম তুলনা (Ungleichheit): „Komparativ + als“ („চেয়ে বেশি“)**
- একজনের চেয়ে আরেকজন বেশি বোঝালে বিশেষণের শেষে **-er** যোগ হয় এবং পরে **als** („চেয়ে“) বসে:
  - *schnell → schnell**er als*** (*Der Zug ist schneller als der Bus.*)
  - *klein → klein**er als***

**৩. সর্বোচ্চ ধাপ (Höchste Stufe): „am ...-sten“ („সবচেয়ে“)**
- সবার সেরা বোঝাতে সামনে **am** এবং বিশেষণের শেষে **-sten** যুক্ত হয়:
  - *schnell → **am schnellsten*** (সবচেয়ে দ্রুত)
  - *klein → **am kleinsten*** (সবচেয়ে ছোট)
- **উচ্চারণের খাতিরে বাড়তি -e-:** যদি বিশেষণের শেষ অক্ষর **-d, -t, -s, -ß, -z, -x** হয়, তবে উচ্চারণের সুবিধার্থে শেষে **-esten** বসে:
  - *alt → älter → am ält**est**en*
  - *heiß → heißer → am heiß**est**en*
  - *interessant → interessanter → am interessant**est**en*

**বিশেষ Umlaut নিয়ম (একমাত্রার ছোট শব্দে ä, ö, ü):**
যেসব বিশেষণ এক সিলেবলের (ছোট) এবং মাঝে **a, o, u** আছে, তাদের প্রায় সবগুলোতে তুলনামূলক ধাপে **Umlaut** বসে:
- *alt → **ä**lter → am **ä**ltesten*
- *groß → gr**ö**ßer → am gr**ö**ßten* (এখানে ß থাকায় শুধু -ten বসে!)
- *warm → w**ä**rmer → am w**ä**rmsten*
- *jung → j**ü**nger → am j**ü**ngsten*
- *kalt → k**ä**lter → am k**ä**ltesten*

**Goethe পরীক্ষার টপ ৫টি অনিয়মিত হিরো (অবশ্য-মুখস্থ!):**
১. **gut → besser → am besten** (ভালো → অপেক্ষাকৃত ভালো → সবচেয়ে ভালো)
২. **viel → mehr → am meisten** (অনেক → বেশি → সবচেয়ে বেশি)
৩. **gern → lieber → am liebsten** (পছন্দ → অধিকতর পছন্দ → সবচেয়ে বেশি পছন্দ)
৪. **hoch → höher → am höchsten** (Komparativ-এ **c** উধাও হয়ে যায়!)
৫. **nah → näher → am nächsten** (Superlativ-এ **h** বদলে **ch** হয়!)
*(বোনাস: **teuer → teurer → am teuersten** এবং **dunkel → dunkler → am dunkelsten**—এদের Komparativ-এ ভেতরের -e- ঝরে পড়ে!)*`,
  explanationEn:
    'German adjectives have three degrees of comparison: Positiv (baseline), Komparativ (comparative), and Superlativ (superlative). For equal comparisons, use so + basic adjective + wie (e.g. so groß wie). For unequal comparisons, add the suffix -er to the adjective followed by als (e.g. größer als). For the superlative predicate, use am + adjective + -sten (or -esten after stems ending in -d, -t, -s, -ß, -z, -x). Short one-syllable adjectives with stem vowels a, o, or u regularly take an umlaut (alt -> älter -> am ältesten). Five high-frequency irregulars must be memorized: gut/besser/am besten, viel/mehr/am meisten, gern/lieber/am liebsten, hoch/höher/am höchsten (c drops), and nah/näher/am nächsten (h becomes ch). Also note stem contractions in teuer -> teurer and dunkel -> dunkler.',
  tables: [
    {
      title: 'বিশেষণের তুলনামূলক রূপান্তর মাস্টার ম্যাট্রিক্স (নিয়মিত, Umlaut ও অনিয়মিত)',
      headers: ['ধরন (Typ)', 'Positiv (সাধারণ)', 'Komparativ (-er als)', 'Superlativ (am ...-sten)'],
      rows: [
        ['নিয়মিত (Regelmäßig)', 'schnell / billig', 'schneller als / billiger als', 'am schnellsten / am billigsten'],
        ['বাড়তি -e- (-d/-t/-s/-ß)', 'alt / heiß / interessant', 'älter als / heißer als', 'am ältesten / am heißesten'],
        ['Umlaut পরিবর্তন (a/o/u)', 'groß / warm / jung', 'größer als / wärmer als', 'am größten / am wärmsten'],
        ['অনিয়মিত ১ (gut)', 'gut (ভালো)', 'besser als (অপেক্ষাকৃত ভালো)', 'am besten (সবচেয়ে ভালো)'],
        ['অনিয়মিত ২ (viel)', 'viel (অনেক)', 'mehr als (আরও বেশি)', 'am meisten (সবচেয়ে বেশি)'],
        ['অনিয়মিত ৩ (gern)', 'gern (পছন্দ সহকারে)', 'lieber als (অধিক পছন্দ)', 'am liebsten (সবচেয়ে পছন্দ)'],
        ['অনিয়মিত ৪ (hoch)', 'hoch (উঁচু)', 'höher als (c বাদ!)', 'am höchsten (সবচেয়ে উঁচু)'],
        ['অনিয়মিত ৫ (nah)', 'nah (কাছের)', 'näher als', 'am nächsten (h বদলে ch!)'],
        ['ভেতরের -e- বাদ (teuer)', 'teuer / dunkel', 'teurer als / dunkler als', 'am teuersten / am dunkelsten'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (তুলনার বাক্য গঠন)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte', 'Ende (তুলনামূলক অংশ)'],
      rows: [
        ['হ্যাঁ-বোধক (Komparativ als)', 'Mein neues Auto', 'fährt', 'deutlich', 'schneller als mein altes.'],
        ['হ্যাঁ-বোধক (Superlativ)', 'Im Sommer', 'trinke', 'ich kalten Eistee', 'am liebsten.'],
        ['না-বোধক (nicht so ... wie)', 'Der Winter in Berlin', 'ist', 'überhaupt', 'nicht so kalt wie in Moskau.'],
        ['হ্যাঁ-না প্রশ্ন (Komparativ)', 'Lernst', 'du', 'heute wirklich', 'fleißiger als gestern?'],
        ['W-প্রশ্ন (Superlativ am höchsten)', 'Welcher Berg', 'ist', 'in ganz Deutschland', 'am höchsten?'],
        ['Nebensatz-এ (weil + besser)', '..., weil', 'dieser Zug', 'viel bequemer als der Bus', 'ist.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'তুলনার সোনালী জুটি: সমান হলে **so ... wie** (কখনোই *so ... als* নয়); আর বেশি/কম হলে **Komparativ + als** (কখনোই *größer wie* নয়)! এটি Goethe পরীক্ষায় সবচেয়ে বেশি কাটা পড়া নম্বর।',
    'ইংরেজির অনুকরণে „mehr“ নিষিদ্ধ: ইংরেজিতে "more expensive" বলা হলেও জার্মানে কখনোই *mehr teuer* বা *mehr gut* বলবেন না! জার্মানে শব্দে প্রত্যয় জুড়ে রূপ বদলাতে হয়: **teurer** এবং **besser**।',
    'Superlativ-এ am এর ভূমিকা: বাক্যে যখন কোনো বিশেষ্য থাকে না এবং শুধু বলা হয় "সবচেয়ে ভালো / সবচেয়ে দ্রুত", তখন অবশ্যই **am ...-sten** বসে (*Er läuft am schnellsten* / *Das schmeckt am besten*)।',
    'gern → lieber → am liebsten: খাবার, পানীয় বা পছন্দের কাজে gern-এর এই রূপান্তরটি ব্যবহার করুন: *Ich trinke gern Tee, aber Kaffee trinke ich lieber, und Wasser trinke ich am liebsten.*',
  ],
  examTrapsBn: [
    'ভুল #১ (Komparativ-এর পর als-এর জায়গায় wie ব্যবহার করা): ভুল: Ich bin älter wie du. / Das Auto ist schneller wie der Bus. | কেন ভুল হয়: দক্ষিণ জার্মান কথ্য ভাষায় ভুল করে wie বলে ফেলে। কিন্তু প্রমিত লিখিত জার্মান ও Goethe পরীক্ষায় এটি সরাসরি ভুল হিসেবে চিহ্নিত হয়! | সঠিক: Ich bin älter als du. / schneller als der Bus.',
    'ভুল #২ (so-এর পর wie-এর জায়গায় als ব্যবহার করা): ভুল: Er ist so groß als ich. | কেন ভুল হয়: als ও wie গুলিয়ে ফেলা। সমান হলে wie, অসমান হলে als! | সঠিক: Er ist so groß wie ich.',
    'ভুল #৩ (অনিয়মিত শব্দে নিয়মিত ফর্মুলা জোর করে চাপানো): ভুল: am gutesten, am vielsten, am höhesten, am nahesten. | কেন ভুল হয়: মুখস্থ না থাকা। | সঠিক: am besten, am meisten, am höchsten, am nächsten.',
    'ভুল #৪ (teuer-এ ডাবল -e- রেখে দেওয়া): ভুল: teuerer als mein Handy. | কেন ভুল হয়: teuer-এর মূল রূপের সাথে সরাসরি -er জুড়ে দেওয়া। মনে রাখবেন: teuer থেকে মাঝের -e- উঠে গিয়ে **teurer** হয়! | সঠিক: teurer als mein Handy.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Peter ist heute genauso groß wie sein älterer Bruder.',
      'পেটার ইস্ট হয়টে গেনাউজো গ্রোস ভি জাইন এলটেরার ব্রুডার।',
      'Peter is just as tall as his older brother today.',
      'পিটার আজ তার বড় ভাইয়ের সমান লম্বা।',
      'Peter',
      'ist',
      'heute genauso groß',
      'wie sein älterer Bruder.',
    ),
    makeExample(
      'affirmative',
      'Mein neues Smartphone ist deutlich schneller als mein alter Computer.',
      'মাইন নয়এস স্মার্টফোন ইস্ট ডয়টলিখ শ্নেলার আল্স মাইন আল্টার কম্পিউটার।',
      'My new smartphone is significantly faster than my old computer.',
      'আমার নতুন স্মার্টফোনটি আমার পুরোনো কম্পিউটারের চেয়ে অনেক বেশি দ্রুত।',
      'Mein neues Smartphone',
      'ist',
      'deutlich schneller',
      'als mein alter Computer.',
    ),
    makeExample(
      'affirmative',
      'Im heißen Sommer trinke ich frische Limonade am liebsten.',
      'ইম হাইসেন জমার ট্রিঙ্কে ইখ ফ্রিশে লিমোনাডে আম লিবস্টেন।',
      'In the hot summer I like drinking fresh lemonade best of all.',
      'তপ্ত গ্রীষ্মে আমি তাজা লেবুর শরবত সবচেয়ে বেশি পছন্দ করে পান করি।',
      'Im heißen Sommer',
      'trinke',
      'ich frische Limonade',
      'am liebsten.',
    ),
    makeExample(
      'affirmative',
      'Dieses Hotel ist zwar teurer als das andere, aber am besten bewertet.',
      'ডিজেস হোটেল ইস্ট ৎসভার তয়রার আল্স দাস আন্দেরে, আবার আম বেস্টেন বেভেয়ার্টেট।',
      'This hotel is indeed more expensive than the other, but rated best.',
      'এই হোটেলটি অন্যটির চেয়ে বেশি দামি হলেও সবচেয়ে ভালো রেটিং পাওয়া।',
      'Dieses Hotel',
      'ist',
      'zwar teurer als das andere,',
      'aber am besten bewertet.',
    ),
    makeExample(
      'negative',
      'Der Winter in Berlin ist überhaupt nicht so kalt wie in Moskau.',
      'ডেয়ার ভিন্টার ইন বেরলিন ইস্ট উবারহাউপট নিখট জো কাল্ট ভি ইন মস্কৌ।',
      'Winter in Berlin is not nearly as cold as in Moscow.',
      'বার্লিনের শীত মস্কোর মতো অতটা ঠান্ডাই নয়।',
      'Der Winter in Berlin',
      'ist',
      'überhaupt nicht so kalt',
      'wie in Moskau.',
    ),
    makeExample(
      'negative',
      'Paul lernt vor den Prüfungen leider nicht fleißiger als seine Mitschüler.',
      'পাউল লার্নট ফোর ডেন প্র্যুফুঙেন লাইডার নিখট ফ্লাইসিগার আল্স জাইনে মিটশ্যুলার।',
      'Unfortunately, Paul does not study harder than his classmates before exams.',
      'দুঃখজনকভাবে পল পরীক্ষার আগে তার সহপাঠীদের চেয়ে বেশি পরিশ্রম করে পড়ে না।',
      'Paul',
      'lernt',
      'vor den Prüfungen leider nicht',
      'fleißiger als seine Mitschüler.',
    ),
    makeExample(
      'negative',
      'Unser Haus liegt nicht am weitesten vom Stadtzentrum entfernt.',
      'উনজার হাউস লিগট নিখট আম ভাইটেস্টেন ফম শ্টাটৎসেন্ট্রুম এন্টফেয়ার্নট।',
      'Our house is not located the furthest away from the city center.',
      'আমাদের বাড়িটি শহরের কেন্দ্র থেকে সবচেয়ে দূরে অবস্থিত নয়।',
      'Unser Haus',
      'liegt',
      'nicht am weitesten',
      'vom Stadtzentrum entfernt.',
    ),
    makeExample(
      'negative',
      'Diese Grammatikaufgabe ist keineswegs schwieriger als der gestrige Text.',
      'ডিজে গ্রামাটিকআউফগাবে ইস্ট কাইনেসভেগস শ্ভিরিগার আল্স ডেয়ার গেস্টার্গে টেক্সট।',
      'This grammar task is by no means more difficult than yesterday text.',
      'এই ব্যাকরণের কাজটি কোনোভাবেই গতকালের লেখার চেয়ে বেশি কঠিন নয়।',
      'Diese Grammatikaufgabe',
      'ist',
      'keineswegs schwieriger',
      'als der gestrige Text.',
    ),
    makeExample(
      'yesNoQuestion',
      'Ist dein neuer Kollege im Büro wirklich älter als du?',
      'ইস্ট ডাইন নয়ার কোলেগে ইম ব্যুরো ভির্কলিখ এলটার আল্স দু?',
      'Is your new colleague in the office really older than you?',
      'অফিসে তোমার নতুন সহকর্মী কি সত্যিই তোমার চেয়ে বয়সে বড়?',
      'Ist',
      'dein neuer Kollege im Büro',
      'wirklich älter',
      'als du?',
    ),
    makeExample(
      'yesNoQuestion',
      'Trinkst du deinen Kaffee morgens lieber mit Milch als schwarz?',
      'ট্রিংকস্ট দু ডাইনেন কাফে মর্গেনস লিবার মিট মিলখ আল্স শ্ভার্তস?',
      'Do you prefer drinking your coffee with milk rather than black in the morning?',
      'তুমি কি সকালে ব্ল্যাক কফির চেয়ে দুধসহ কফি বেশি পছন্দ করো?',
      'Trinkst',
      'du',
      'deinen Kaffee morgens lieber mit Milch',
      'als schwarz?',
    ),
    makeExample(
      'yesNoQuestion',
      'Fährt dieser moderne ICE-Zug schneller als das Auto?',
      'ফেয়ার্ট ডিজার মডের্নে ই-ৎসে-এ-ৎসুগ শ্নেলার আল্স দাস আউটো?',
      'Does this modern ICE train travel faster than the car?',
      'এই আধুনিক দ্রুতগতির ট্রেনটি কি গাড়ির চেয়ে দ্রুত চলে?',
      'Fährt',
      'dieser moderne ICE-Zug',
      'schneller',
      'als das Auto?',
    ),
    makeExample(
      'yesNoQuestion',
      'Schmeckt dir die hausgemachte Pizza in diesem Restaurant am besten?',
      'শমেকট ডিয়ার ডি হাউসগেমাখটে পিৎসা ইন ডিজেম রেস্তোরাঁ আম বেস্টেন?',
      'Do you like the homemade pizza best in this restaurant?',
      'এই রেস্তোরাঁর ঘরে তৈরি পিৎজা কি তোমার কাছে সবচেয়ে বেশি সুস্বাদু লাগে?',
      'Schmeckt',
      'dir',
      'die hausgemachte Pizza hier',
      'am besten?',
    ),
    makeExample(
      'wQuestion',
      'Welcher Berg in ganz Deutschland ist eigentlich am höchsten?',
      'ভেলখার বের্গ ইন গানৎস ডয়চলান্ট ইস্ট আইগেন্টলিখ আম হ্যোখস্টেন?',
      'Which mountain in all of Germany is actually the highest?',
      'পুরো জার্মানির মধ্যে কোন পাহাড়টি আসলে সবচেয়ে উঁচু?',
      'Welcher Berg in ganz Deutschland',
      'ist',
      'eigentlich',
      'am höchsten?',
    ),
    makeExample(
      'wQuestion',
      'Warum lernst du jeden Tag viel fleißiger als die anderen?',
      'ভারুম লার্নস্ট দু ইয়েডেন টাগ ফিল ফ্লাইসিগার আল্স ডি আন্দারেন?',
      'Why do you study much harder every day than the others?',
      'তুমি প্রতিদিন অন্যদের চেয়ে অনেক বেশি পরিশ্রম করে পড়ো কেন?',
      'Warum',
      'lernst',
      'du jeden Tag viel fleißiger',
      'als die anderen?',
    ),
    makeExample(
      'wQuestion',
      'Wer von euch beiden kann beim Sport eigentlich weiter springen?',
      'ভেয়ার ফন অয়খ বাইডেন কান বাইম শ্পোর্ট আইগেন্টলিখ ভাইটার শ্প্রিঙেন?',
      'Who of you two can actually jump further in sports?',
      'তোমাদের দুজনের মধ্যে খেলাধুলায় আসলে কে বেশি দূর লাফাতে পারো?',
      'Wer von euch beiden',
      'kann',
      'beim Sport weiter',
      'springen?',
    ),
  ],
  exercises: [
    makeExercise(
      'komp-01',
      'fillBlank',
      'সমান তুলনা (Gleichheit)-র ক্ষেত্রে সঠিক সংযোগ শব্দটি বেছে নিন।',
      'Mein Bruder ist genauso alt ___ ich.',
      'wie',
      'সমান তুলনা (genauso alt...) বোঝাতে সবসময় wie বসে। als শুধুমাত্র অসম তুলনামূলক রূপ (Komparativ)-এ বসে।',
      'Equal comparisons (so / genauso + adjective) strictly take wie, never als.',
      { choices: ['wie', 'als', 'so'] },
    ),
    makeExercise(
      'komp-02',
      'fillBlank',
      'অসম তুলনা (Ungleichheit)-র ক্ষেত্রে সঠিক তুলনামূলক শব্দটি বাছুন।',
      'Ein Flugzeug fliegt viel schneller ___ ein Zug.',
      'als',
      'Komparativ (schneller)-এর পর সবসময় als বসে („চেয়ে দ্রুত“)। wie শুধুমাত্র সমান তুলনায় ব্যবহৃত হয়।',
      'Comparative forms ending in -er (schneller) strictly require als ("faster than"), not wie.',
      { choices: ['als', 'wie', 'denn'] },
    ),
    makeExercise(
      'komp-03',
      'fillBlank',
      '„gut“-এর সঠিক Superlativ রূপ বেছে শূন্যস্থান পূরণ করুন।',
      'Dieser Arzt hat mir von allen am ___ geholfen.',
      'besten',
      'gut-এর Superlativ হলো am besten (gut → besser → am besten)। am gutesten বলে কোনো জার্মান শব্দ নেই।',
      'The superlative of the irregular adjective gut is am besten.',
      { choices: ['besten', 'gutesten', 'besseren'] },
    ),
    makeExercise(
      'komp-04',
      'fillBlank',
      '„gern“-এর সঠিক তুলনামূলক (Komparativ) রূপ বেছে নিন।',
      'Ich trinke gern Tee, aber Kaffee trinke ich noch viel ___.',
      'lieber',
      'gern-এর Komparativ রূপ হলো lieber (gern → lieber → am liebsten)। gerner ব্যাকরণগতভাবে ভুল।',
      'The comparative form of gern is the irregular form lieber.',
      { choices: ['lieber', 'gerner', 'mehr gern'] },
    ),
    makeExercise(
      'komp-05',
      'fillBlank',
      '„hoch“-এর সঠিক Superlativ রূপ বেছে নিন।',
      'Die Zugspitze ist der ___ Berg in Deutschland.',
      'höchste',
      'hoch-এর Superlativ হলো am höchsten / der höchste (hoch → höher → am höchsten)। am höhesten ভুল রূপ।',
      'Hoch drops the c in comparative (höher) and becomes am höchsten / der höchste in the superlative.',
      { choices: ['höchste', 'hoheste', 'höchere'] },
    ),
    makeExercise(
      'komp-06',
      'transform',
      'সমান বাক্যটিকে Komparativ-এ রূপান্তর করুন: „Anna ist so alt wie Paul.“',
      'Wandeln Sie um: „Anna ist jünger als Paul.“ bedeutet:',
      'Paul ist älter als Anna.',
      'আনা যদি পলের চেয়ে ছোট হয়, তার মানে পল আনার চেয়ে বয়সে বড় (Paul ist älter als Anna)।',
      'If Anna is younger than Paul, Paul is older than Anna: Paul ist älter als Anna.',
      {
        choices: [
          'Paul ist älter als Anna.',
          'Paul ist so alt wie Anna.',
          'Paul ist jünger als Anna.',
        ],
      },
    ),
    makeExercise(
      'komp-07',
      'transform',
      'সবচেয়ে সাধারণ ভুলটি সংশোধন করুন: „Er ist viel größer wie sein Vater.“',
      'Korrigieren Sie: „Er ist viel größer wie sein Vater.“',
      'Er ist viel größer als sein Vater.',
      'Komparativ (größer)-এর পর wie বসানো সম্পূর্ণ ভুল—এখানে als বসবে: größer als।',
      'A comparative adjective (größer) must be followed by als, never wie.',
      {
        choices: [
          'Er ist viel größer als sein Vater.',
          'Er ist viel größer so sein Vater.',
          'Er ist viel mehr groß als sein Vater.',
        ],
      },
    ),
    makeExercise(
      'komp-08',
      'transform',
      '„teuer“-এর সঠিক Komparativ রূপযুক্ত বাক্যটি বেছে নিন।',
      'Welcher Satz mit „teuer“ ist grammatisch völlig richtig?',
      'Das neue Auto ist teurer als das alte.',
      'teuer-এর Komparativ-এ মাঝের -e- বাদ গিয়ে teurer হয় (teuerer নয়, এবং mehr teuer ইংরেজি অনুকরণে ভুল)।',
      'The adjective teuer drops the stem -e- in the comparative: teurer als.',
      {
        choices: [
          'Das neue Auto ist teurer als das alte.',
          'Das neue Auto ist teuerer als das alte.',
          'Das neue Auto ist mehr teuer als das alte.',
        ],
      },
    ),
    makeExercise(
      'komp-09',
      'wordOrder',
      '„Im Sommer“ দিয়ে শুরু করে Superlativ বাক্যটি সাজান।',
      'Start with „Im Sommer“.',
      'Im Sommer trinke ich am liebsten kaltes Wasser.',
      'Im Sommer (Pos 1) → trinke (Pos 2) → ich (Pos 3) → am liebsten → kaltes Wasser.।',
      'Put Im Sommer in Position 1, verb trinke in Position 2, subject ich in Position 3, followed by am liebsten and kaltes Wasser.',
      { tokens: ['kaltes Wasser.', 'ich', 'am liebsten', 'Im Sommer', 'trinke'] },
    ),
    makeExercise(
      'komp-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে সঠিক W-প্রশ্ন তৈরি করুন।',
      'Make a W-question with Superlativ.',
      'Welcher Berg ist in Deutschland am höchsten?',
      'Welcher Berg (Pos 1) → ist (Pos 2) → in Deutschland → am höchsten?।',
      'Place Welcher Berg first, verb ist second, in Deutschland third, and am höchsten? at the end.',
      { tokens: ['am höchsten?', 'ist', 'Welcher Berg', 'in Deutschland'] },
    ),
  ],
}



const a2Kapitel23: GrammarRule = {
  id: 'a2-kapitel-23-adjektivdeklination-1-bestimmter-artikel',
  level: 'A2',
  chapter: 'Kapitel 23',
  category: 'Adjektive & Deklination',
  titleDe: 'Adjektivdeklination I — nach bestimmtem Artikel (der, die, das)',
  titleBn: 'অধ্যায় ২৩: বিশেষণ রূপান্তর ১ — নির্দিষ্ট আর্টিকেলের পর (der/die/das + Adjektiv)',
  titleEn: 'Adjective Declension I — After Definite Articles (Weak Declension)',
  formula:
    '৫টি জায়গায় -e (পিস্তল নিয়ম: Nom. Masc/Neut/Fem + Akk. Neut/Fem) | বাকি সব জায়গায় (All Dativ + All Plural + Akk. Masc) = IMMER -en!',
  explanationBn: `জার্মান ভাষায় যখন কোনো বিশেষণ সরাসরি কোনো বিশেষ্যের **আগে** বসে (Attributives Adjektiv), তখন তার লেজে একটি বাড়তি এন্ডিং লাগাতে হয়—যেমন *das schön**e** Haus*, *mit dem neu**en** Auto*।
নির্দিষ্ট আর্টিকেলের পর বিশেষণের রূপান্তরকে ব্যাকরণে বলে **দুর্বল রূপান্তর (Schwache Deklination)**।

**১. সহজ যুক্তি — „সংকেত বাতি (Signal-Theorie)“ কেন -e আর -en হয়?**
একটি জার্মান বাক্যে কে কর্তা, কে কর্ম আর কে পুরুষ/স্ত্রী—তা বোঝাতে **একটিমাত্র শক্ত সংকেত বাতি (Signal)** দরকার।
নির্দিষ্ট আর্টিকেলগুলোতে (*der, die, das, den, dem, der*) লিঙ্গ ও কারকের সিগন্যাল আগে থেকেই ১০০% স্পষ্ট হয়ে আছে!
যেহেতু আর্টিকেল একাই দায়িত্ব নিয়ে ফেলেছে, তাই পেছনের বিশেষণটিকে আর কোনো ভারী সিগন্যাল দিতে হয় না। সে খুব অলস ও দুর্বল হয়ে যায়—তার লেজে কেবল দুটি এন্ডিংয়ের যেকোনো একটি বসে: **হয় -e, নতুবা -en**!

**২. বিখ্যাত ভিজ্যুয়াল কৌশল — „পিস্তল নিয়ম (Die Pistolen-Regel)“:**
একটি ৪×৩ ছক (পুংলিঙ্গ, ক্লীবলিঙ্গ, স্ত্রীলিঙ্গ, বহুবচন × Nominativ, Akkusativ, Dativ) কল্পনা করুন।
এই ছকের ঠিক **৫টি খোপ মিলে একটি পিস্তলের আকার** তৈরি করে, আর সেই **৫টি জায়গায় বিশেষণ শুধু -e নেয়**:
১. Nominativ Maskulin: *d**er** alt**e** Mann* (-e)
২. Nominativ Neutrum: *d**as** neu**e** Auto* (-e)
৩. Nominativ Feminin: *d**ie** schön**e** Frau* (-e)
৪. Akkusativ Neutrum: *d**as** neu**e** Auto* (-e)
৫. Akkusativ Feminin: *d**ie** schön**e** Frau* (-e)

**৩. বাকি সব জায়গায় চোখ বন্ধ করে „-en“ (বাকি ১১টি খোপ!):**
পিস্তলের এই ৫টি খোপের বাইরে পুরো ছকের আর যেখানেই যাবেন, বিশেষণ সবসময় **-en** নেবে:
- **সকল Dativ (১০০% গ্যারান্টি):** Dativ হলেই আর্টিকেল *dem/der/den* হয়, আর পেছনের বিশেষণ সবসময় **-en** হয়! (*mit dem neu**en** Auto*, *in der groß**en** Stadt*, *von dem alt**en** Mann*)।
- **সকল বহুবচন (Plural):** নির্দিষ্ট আর্টিকেলের পর বহুবচনে বিশেষণ সবসময় **-en** হয়! (*die neu**en** Bücher*, *die schön**en** Blumen*)।
- **Akkusativ Maskulin:** পুংলিঙ্গ কর্মে *den* হয়, তাই বিশেষণও **-en** হয়! (*Ich sehe den neu**en** Wagen.*)।

**৪. ডের-গ্রুপের অন্যান্য শব্দ (Der-Wörter):**
শুধুমাত্র *der, die, das* নয়—নিচের শব্দগুলোর পরেও বিশেষণ হুবহু এই একই দুর্বল নিয়ম মেনে চলে:
- **dieser / diese / dieses** (এইটি) → *dieser neu**e** Wagen*, *mit diesem neu**en** Wagen*
- **jeder / jede / jedes** (প্রতিটি) → *jeder neu**e** Tag*
- **welcher / welche / welches** (কোনটি?) → *welches schön**e** Haus?*
- **alle** (সবাই — বহুবচন) → বহুবচন মানেই -en: *alle neu**en** Studenten*!`,
  explanationEn:
    'When an adjective sits directly in front of a noun following a definite article (der, die, das) or a der-word (dieser, jeder, welcher, alle), it follows the weak declension. Because the definite article already carries the primary grammatical signal for gender, number, and case, the following adjective requires only one of two endings: -e or -en. Visualized on a grid, only five positions form an L-shaped "pistol" that takes -e: Nominative singular for all genders (der alte Mann, das neue Auto, die schöne Frau) and Accusative singular for neuter and feminine (das neue Auto, die schöne Frau). Every other position in the entire paradigm strictly takes -en: all Dativ forms without exception, all plural forms without exception, and the masculine Accusative (den neuen Wagen).',
  tables: [
    {
      title: 'নির্দিষ্ট আর্টিকেলের পর বিশেষণের রূপান্তর ছক (পিস্তল নিয়ম: ৫টি -e বনাম বাকি সব -en)',
      headers: ['Kasus (কারক)', 'Maskulin (der)', 'Neutrum (das)', 'Feminin (die)', 'Plural (die) — IMMER -en!'],
      rows: [
        ['Nominativ (কর্তা)', 'der alte Mann (-e)', 'das neue Auto (-e)', 'die schöne Frau (-e)', 'die kleinen Kinder (-en!)'],
        ['Akkusativ (কর্ম)', 'den alten Mann (-en!)', 'das neue Auto (-e)', 'die schöne Frau (-e)', 'die kleinen Kinder (-en!)'],
        ['Dativ (ব্যক্তি/স্থান)', 'dem alten Mann (-en!)', 'dem neuen Auto (-en!)', 'der schönen Frau (-en!)', 'den kleinen Kindern (-en!)'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (বিশেষণের রূপান্তর)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte (আর্টিকেল + বিশেষণ + বিশেষ্য)', 'Ende (বাকি অংশ)'],
      rows: [
        ['হ্যাঁ-বোধক (Nom. Masc. -e)', 'Der alte Mann', 'wohnt', 'schon seit fünfzig Jahren', 'in diesem Haus.'],
        ['হ্যাঁ-বোধক (Akk. Masc. -en)', 'Ich', 'kaufe', 'den teuren Laptop', 'heute Nachmittag.'],
        ['না-বোধক (Dativ Fem. -en)', 'Wir', 'wohnen', 'nicht in der lauten Stadt', '.'],
        ['হ্যাঁ-না প্রশ্ন (Plural -en)', 'Gefallen', 'dir', 'die bunten Blumen', 'im Garten?'],
        ['W-প্রশ্ন (Dativ Neutrum -en)', 'Mit welchem neuen Auto', 'bist', 'du gestern nach Berlin', 'gefahren?'],
        ['Nebensatz-এ (Dativ -en)', '..., weil', 'ich', 'dem netten Nachbarn geholfen', 'habe.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'Dativ মানেই চোখ বন্ধ করে -en: Dativ-এ আর্টিকেল দেখলেই (dem, der, den, im, am, zum, beim) পেছনের বিশেষণে আর কিচ্ছু ভাববেন না—সরাসরি -en বসিয়ে দিন (*im neuen Haus*, *mit der schnellen Bahn*)!',
    'Plural মানেই চোখ বন্ধ করে -en: নির্দিষ্ট আর্টিকেলের পর বহুবচনে কোনো -e নেই, সব -en (*die alten Fotos*, *alle fleißigen Schüler*)!',
    'পিস্তলের ৫টি খোপ (শুধু -e): der gute (Nom), das gute (Nom/Akk), die gute (Nom/Akk)—এই পাঁচটি ছাড়া বাকি পুরো জার্মান ভাষায় নির্দিষ্ট আর্টিকেলের পর আর কোথাও -e বসবে না!',
    'সংক্ষিপ্ত প্রিপোজিশন ট্র্যাপ (im, am, zum, beim): মনে রাখবেন im = in dem, am = an dem, zum = zu dem। যেহেতু এদের ভেতরে লুকানো dem আছে (Dativ), তাই এদের পেছনের বিশেষণ সবসময় -en নেবে: *im groß**en** Park*, *am letzt**en** Tag*!',
  ],
  examTrapsBn: [
    'ভুল #১ (Dativ-এ আর্টিকেলের এন্ডিং বিশেষণে নকল করা): ভুল: mit dem neuem Auto / zu der schönem Stadt | কেন ভুল হয়: শিক্ষার্থীরা ভাবে আর্টিকেলে m আছে তাই বিশেষণেও m হবে। কিন্তু নির্দিষ্ট আর্টিকেলে সিগন্যাল একবার দেওয়া হয়ে গেছে, তাই Dativ বিশেষণে সবসময় -en বসে! | সঠিক: mit dem neuen Auto / zu der schönen Stadt.',
    'ভুল #২ (বহুবচনে -e দিয়ে দেওয়া): ভুল: Ich mag die neue Bücher. / Die schöne Blumen sind teuer. | কেন ভুল হয়: একবচন স্ত্রীলিঙ্গ die দেখে বহুবচনেও -e ভেবে নেওয়া। মনে রাখবেন: নির্দিষ্ট আর্টিকেলের পর বহুবচনে সবসময় -en! | সঠিক: die neuen Bücher / Die schönen Blumen.',
    'ভুল #৩ (Akkusativ পুংলিঙ্গে -er বসিয়ে দেওয়া): ভুল: Ich kenne den netter Mann. | কেন ভুল হয়: der-এর টান অনুভব করা। কিন্তু Akkusativ পুংলিঙ্গে আর্টিকেল den হয় এবং বিশেষণও -en হয়! | সঠিক: Ich kenne den netten Mann.',
    'ভুল #৪ (dieser / alle-এর পর নিয়ম ভুলে যাওয়া): ভুল: dieser netter Mann / alle nette Kollegen | কেন ভুল হয়: der না দেখে নিয়ম আলাদা ভাবা। dieser / alle শব্দগুলো der-এর যমজ ভাই—তাই এদের পরেও দুর্বল নিয়ম খাটে! | সঠিক: dieser nette Mann (-e) / alle netten Kollegen (-en).',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Der alte Mann geht jeden Morgen pünktlich im Stadtpark spazieren.',
      'ডেয়ার আল্টে মান গেট ইয়েডেন মর্গেন প্যুংকটলিখ ইম শ্টাটপার্ক শ্পাৎসিরেন।',
      'The old man goes for a walk punctually every morning in the city park.',
      'বৃদ্ধ লোকটি প্রতিদিন সকালে নিয়ম করে শহরের পার্কে হাঁটতে যান।',
      'Der alte Mann',
      'geht',
      'jeden Morgen pünktlich',
      'im Stadtpark spazieren.',
    ),
    makeExample(
      'affirmative',
      'Ich kaufe mir heute Nachmittag den schwarzen Rucksack.',
      'ইখ কাউফে মিয়ার হয়টে নাখমিটটাগ ডেন শ্ভারৎসেন রুকজাক।',
      'I am buying the black backpack for myself this afternoon.',
      'আমি আজ বিকেলে কালো ব্যাকপ্যাকটি নিজের জন্য কিনছি।',
      'Ich',
      'kaufe',
      'mir heute Nachmittag',
      'den schwarzen Rucksack.',
    ),
    makeExample(
      'affirmative',
      'Das neue Restaurant im Stadtzentrum bietet sehr leckeres Essen an.',
      'দাস নয়এ রেস্তোরাঁ ইম শ্টাটৎসেন্ট্রুম বিটেট জেয়ার লেকেরেস এসেন আন।',
      'The new restaurant in the city center offers very delicious food.',
      'শহরের কেন্দ্রের নতুন রেস্তোরাঁটি খুব সুস্বাদু খাবার পরিবেশন করে।',
      'Das neue Restaurant',
      'bietet',
      'sehr leckeres Essen',
      'an.',
    ),
    makeExample(
      'affirmative',
      'Wir haben dem freundlichen Vermieter gestern die Miete überwiesen.',
      'ভিয়ার হাবেন ডেম ফ্রয়ন্টলিখেন ফেয়ারমিটার গেস্টার্ন ডি মিটে উবারভিজেন।',
      'We transferred the rent to the friendly landlord yesterday.',
      'আমরা গতকাল ভদ্র বাড়িওয়ালাকে ভাড়া ট্রান্সফার করেছি।',
      'Wir',
      'haben',
      'dem freundlichen Vermieter gestern',
      'die Miete überwiesen.',
    ),
    makeExample(
      'negative',
      'Ich kenne den neuen Nachbarn aus dem dritten Stock noch nicht.',
      'ইখ কেনে ডেন নয়েন নাখবার্ন আউস ডেম ড্রিটেন শ্টক নখ নিখট।',
      'I do not know the new neighbour from the third floor yet.',
      'আমি তিন তলার নতুন প্রতিবেশীকে এখনো চিনি না।',
      'Ich',
      'kenne',
      'den neuen Nachbarn aus dem dritten Stock',
      'noch nicht.',
    ),
    makeExample(
      'negative',
      'Wir wohnen zurzeit leider nicht in der ruhigen Straße.',
      'ভিয়ার ভোনেন ৎসুরৎসাইট লাইডার নিখট ইন ডেয়ার রুহিঙেন শ্ট্রাসে।',
      'Unfortunately, we are not living in the quiet street at present.',
      'দুঃখজনকভাবে বর্তমানে আমরা শান্ত রাস্তাটিতে থাকি না।',
      'Wir',
      'wohnen',
      'zurzeit leider nicht',
      'in der ruhigen Straße.',
    ),
    makeExample(
      'negative',
      'Der Chef akzeptiert die verspätete Entschuldigung des Mitarbeiters nicht.',
      'ডেয়ার শেফ আকৎসেপটিয়ার্ট ডি ফেয়ারশ্পেটেটে এন্টশুলডিগুং ডেস মিটআরবাইটার্স নিখট।',
      'The boss does not accept the employee delayed apology.',
      'বস কর্মচারীর দেরিতে দেওয়া ক্ষমা প্রার্থনা গ্রহণ করছেন না।',
      'Der Chef',
      'akzeptiert',
      'die verspätete Entschuldigung',
      'nicht.',
    ),
    makeExample(
      'negative',
      'Sie liest die langweiligen Bücher aus der Bibliothek überhaupt nicht gern.',
      'জি লিস্ট ডি লাঙভাইলিগেন ব্যুখার আউস ডেয়ার বিবলিওটেক উবারহাউপট নিখট গেয়ার্ন।',
      'She does not like reading the boring books from the library at all.',
      'সে লাইব্রেরির বিরক্তিকর বইগুলো একদমই পড়তে পছন্দ করে না।',
      'Sie',
      'liest',
      'die langweiligen Bücher überhaupt',
      'nicht gern.',
    ),
    makeExample(
      'yesNoQuestion',
      'Gefällt dir das moderne Sofa im Wohnzimmer meiner Eltern?',
      'গেফেল্ট ডিয়ার দাস মডের্নে জোফা ইম ভোনৎসিমার মাইনার এলটার্ন?',
      'Do you like the modern sofa in my parents living room?',
      'আমার মা-বাবার বসার ঘরের আধুনিক সোফাটি কি তোমার পছন্দ হয়েছে?',
      'Gefällt',
      'dir',
      'das moderne Sofa',
      'im Wohnzimmer?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du gestern mit der netten Kollegin aus der IT-Abteilung gesprochen?',
      'হাস্ট দু গেস্টার্ন মিট ডেয়ার নেটটেন কোলেগিন আউস ডেয়ার ই-টে-আবটাইলুং গেশ্প্রখেন?',
      'Did you speak with the kind colleague from the IT department yesterday?',
      'তুমি কি গতকাল আইটি বিভাগের ভদ্র নারী সহকর্মীর সাথে কথা বলেছ?',
      'Hast',
      'du',
      'gestern mit der netten Kollegin',
      'gesprochen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Möchtest du diesen leckeren Apfelkuchen jetzt probieren?',
      'ম্যোখটেস্ট দু ডিজেন লেকেরেন আপফেলকুখেন ইয়েটস্ট প্রবিয়ারেন?',
      'Would you like to try this delicious apple pie now?',
      'তুমি কি এই সুস্বাদু আপেল পাইটি এখন চেখে দেখতে চাও?',
      'Möchtest',
      'du',
      'diesen leckeren Apfelkuchen',
      'probieren?',
    ),
    makeExample(
      'yesNoQuestion',
      'Haben die fleißigen Studenten alle Prüfungen erfolgreich bestanden?',
      'হাবেন ডি ফ্লাইসিগেন শ্টুডেন্টেন আলে প্র্যুফুঙেন এয়ারফল্গ্রাইখ বেশ্টান্ডেন?',
      'Did the hard-working students pass all exams successfully?',
      'পরিশ্রমী শিক্ষার্থীরা কি সব পরীক্ষায় সফলভাবে পাস করেছে?',
      'Haben',
      'die fleißigen Studenten',
      'alle Prüfungen erfolgreich',
      'bestanden?',
    ),
    makeExample(
      'wQuestion',
      'Mit welchem neuen Kollegen fährst du morgen zur Konferenz?',
      'মিট ভেলখেম নয়েন কোলেগেন ফেয়ার্স্ট দু মর্গেন ৎসুর কনফেরেনৎস?',
      'With which new colleague are you driving to the conference tomorrow?',
      'কোন নতুন সহকর্মীর সাথে তুমি কাল কনফারেন্সে যাচ্ছ?',
      'Mit welchem neuen Kollegen',
      'fährst',
      'du morgen',
      'zur Konferenz?',
    ),
    makeExample(
      'wQuestion',
      'Woher hast du die wunderschönen Blumen für das Zimmer?',
      'ভোহেয়ার হাস্ট দু ডি ভুন্ডারশ্যোনেন ব্লুমেন ফ্যুয়ার দাস ৎসিমার?',
      'Where did you get the wonderful flowers for the room from?',
      'ঘরের এই চমৎকার সুন্দর ফুলগুলো তুমি কোথা থেকে পেয়েছ?',
      'Woher',
      'hast',
      'du die wunderschönen Blumen',
      'für das Zimmer?',
    ),
    makeExample(
      'wQuestion',
      'Warum nimmst du heute den schweren Koffer mit auf die Reise?',
      'ভারুম নিমস্ট দু হয়টে ডেন শ্ভেরেন কফার মিট আউফ ডি রাইজে?',
      'Why are you taking the heavy suitcase along on the trip today?',
      'তুমি আজ ভ্রমণের জন্য এই ভারী স্যুটকেসটি সাথে নিচ্ছ কেন?',
      'Warum',
      'nimmst',
      'du heute den schweren Koffer',
      'mit?',
    ),
  ],
  exercises: [
    makeExercise(
      'adj1-01',
      'fillBlank',
      'Nominativ পুংলিঙ্গ (পিস্তল নিয়ম: der + -e) অনুযায়ী সঠিক রূপ বাছুন।',
      '___ alte Mann (der) geht im Park spazieren.',
      'Der',
      'Mann পুংলিঙ্গ এবং বাক্যের কর্তা (Nominativ), তাই der alte Mann হবে। পিস্তল নিয়মে বিশেষণের শেষে -e বসে।',
      'Subject in masculine Nominativ takes der plus adjective ending -e (Der alte Mann).',
      { choices: ['Der', 'Den', 'Dem'] },
    ),
    makeExercise(
      'adj1-02',
      'fillBlank',
      'Akkusativ পুংলিঙ্গ (den + -en) অনুযায়ী বিশেষণের সঠিক রূপ বেছে নিন।',
      'Ich kaufe heute den ___ Laptop (der Laptop).',
      'neuen',
      'পুংলিঙ্গ কর্ম (Akkusativ)-এ আর্টিকেল হয় den, আর এর পেছনের বিশেষণ সবসময় -en নেয়: den neuen Laptop। neue হলো Nominativ-এর জন্য।',
      'In masculine Accusative with den, the adjective strictly takes -en: den neuen Laptop.',
      { choices: ['neuen', 'neue', 'neuem'] },
    ),
    makeExercise(
      'adj1-03',
      'fillBlank',
      'Dativ নিয়ম: নির্দিষ্ট আর্টিকেলের পর Dativ-এ বিশেষণ সবসময় কী নেয়?',
      'Wir wohnen seit zwei Jahren in dem ___ Haus (das Haus).',
      'großen',
      'Dativ হলেই (dem / im) পেছনের বিশেষণ সবসময় -en নেয়: in dem großen Haus। großem বা große এখানে মারাত্মক ভুল।',
      'Every adjective following a Dativ definite article (dem/der) strictly takes -en: dem großen Haus.',
      { choices: ['großen', 'großem', 'große'] },
    ),
    makeExercise(
      'adj1-04',
      'fillBlank',
      'নির্দিষ্ট আর্টিকেলের পর বহুবচনে (Plural) বিশেষণের সঠিক রূপ বাছুন।',
      'Die ___ Kinder (Plural) spielen im Garten.',
      'kleinen',
      'নির্দিষ্ট আর্টিকেলের পর বহুবচনে বিশেষণ সবসময় -en নেয় (পিস্তল নিয়মে বহুবচনে কোনো -e নেই!): Die kleinen Kinder।',
      'Plural adjectives after definite die always take -en without exception: Die kleinen Kinder.',
      { choices: ['kleinen', 'kleine', 'kleiner'] },
    ),
    makeExercise(
      'adj1-05',
      'fillBlank',
      '„dieser“-গ্রুপের পর Dativ স্ত্রীলিঙ্গের সঠিক রূপ বেছে নিন।',
      'Ich helfe dieser ___ Frau (die Frau) sehr gern.',
      'alten',
      'helfen Dativ নেয় এবং dieser Dativ স্ত্রীলিঙ্গ নির্দেশ করছে। Dativ মানেই বিশেষণে -en: dieser alten Frau।',
      'Dativ feminine with dieser requires adjective ending -en: dieser alten Frau.',
      { choices: ['alten', 'alte', 'alter'] },
    ),
    makeExercise(
      'adj1-06',
      'transform',
      'Akkusativ ক্লীবলিঙ্গ (পিস্তল নিয়ম: das + -e) অনুযায়ী সঠিক বাক্যটি বাছুন।',
      'Wählen Sie den richtigen Akkusativ: (ich sehe / das / schön / Bild)',
      'Ich sehe das schöne Bild.',
      'das Bild ক্লীবলিঙ্গ এবং Akkusativ-এ das অপরিবর্তিত থাকে। পিস্তল নিয়মে ক্লীবলিঙ্গ Akkusativ-এ বিশেষণে -e বসে: das schöne Bild।',
      'Neuter Accusative is one of the five pistol positions taking -e: das schöne Bild.',
      {
        choices: [
          'Ich sehe das schöne Bild.',
          'Ich sehe das schönen Bild.',
          'Ich sehe den schönen Bild.',
        ],
      },
    ),
    makeExercise(
      'adj1-07',
      'transform',
      'সবচেয়ে সাধারণ Goethe Dativ ভুলটি সংশোধন করুন: „Ich fahre mit dem neuem Auto.“',
      'Korrigieren Sie: „Ich fahre mit dem neuem Auto.“',
      'Ich fahre mit dem neuen Auto.',
      'আর্টিকেল dem আগেই সিগন্যাল দিয়ে দিয়েছে, তাই Dativ বিশেষণে m নয়, সবসময় -en বসে: mit dem neuen Auto।',
      'Do not duplicate the -m from dem onto the adjective; Dativ weak declension strictly takes -en: dem neuen Auto.',
      {
        choices: [
          'Ich fahre mit dem neuen Auto.',
          'Ich fahre mit dem neue Auto.',
          'Ich fahre mit das neue Auto.',
        ],
      },
    ),
    makeExercise(
      'adj1-08',
      'transform',
      'বহুবচনের ভুল বাক্যটি সংশোধন করুন: „Wo sind die rote Äpfel?“',
      'Korrigieren Sie den Plural: „Wo sind die rote Äpfel?“',
      'Wo sind die roten Äpfel?',
      'নির্দিষ্ট আর্টিকেলের পর বহুবচনে কখনো -e বসে না—সবসময় -en বসে: die roten Äpfel।',
      'Plurals after definite die must take -en, never -e: die roten Äpfel.',
      {
        choices: [
          'Wo sind die roten Äpfel?',
          'Wo sind die roter Äpfel?',
          'Wo sind den roten Äpfel?',
        ],
      },
    ),
    makeExercise(
      'adj1-09',
      'wordOrder',
      '„Ich kenne“ দিয়ে শুরু করে Akkusativ পুংলিঙ্গ বাক্যটি সাজান।',
      'Start with „Ich kenne“.',
      'Ich kenne den neuen Lehrer noch nicht.',
      'Ich kenne (Pos 1 ও 2) → den neuen Lehrer (Akk. Masc. -en) → noch nicht.।',
      'Put Ich kenne first, followed by den neuen Lehrer and noch nicht.',
      { tokens: ['Lehrer', 'den neuen', 'noch nicht.', 'Ich kenne'] },
    ),
    makeExercise(
      'adj1-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে Dativ স্ত্রীলিঙ্গের সঠিক বাক্য তৈরি করুন।',
      'Make a sentence with Dativ feminine (-en).',
      'Er wohnt in der ruhigen Straße.',
      'Er (Pos 1) → wohnt (Pos 2) → in der ruhigen Straße (Dativ Fem. -en)।',
      'Place Er first, verb wohnt second, and in der ruhigen Straße at the end.',
      { tokens: ['der ruhigen', 'Straße.', 'Er', 'wohnt', 'in'] },
    ),
  ],
}



// পরবর্তীতে এখানে a2Kapitel23 ও a2Kapitel24 যোগ হবে
export const a2Kapitel22_24: GrammarRule[] = [a2Kapitel22, a2Kapitel23, //a2Kapitel24
    ]