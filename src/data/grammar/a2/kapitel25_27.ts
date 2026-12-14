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

const a2Kapitel25: GrammarRule = {
  id: 'a2-kapitel-25-adjektivdeklination-3-nullartikel',
  level: 'A2',
  chapter: 'Kapitel 25',
  category: 'Adjektive & Deklination',
  titleDe: 'Adjektivdeklination III — ohne Artikel / Nullartikel (kaltes Wasser, mit frischem Brot)',
  titleBn: 'অধ্যায় ২৫: বিশেষণ রূপান্তর ৩ — আর্টিকেল ছাড়া / Nullartikel (শক্তিশালী রূপান্তর)',
  titleEn: 'Adjective Declension III — Without Articles / Zero Article (Strong Declension)',
  formula:
    'Kein Artikel? → Das Adjektiv wird zum Artikel! (Endung von der / das / die: -er, -es, -e, -en, -em)',
  explanationBn: `Kapitel 23 ও 24-এর পর আজ আমরা শিখব বিশেষণের রূপান্তরের চূড়ান্ত ও শেষ ধাপ: **শক্তিশালী রূপান্তর (Starke Deklination / Nullartikel)**।
যখন কোনো বিশেষ্যের আগে **কোনো আর্টিকেলই থাকে না** (না নির্দিষ্ট *der/die/das*, না অনির্দিষ্ট *ein*, না *kein/mein*), তখন বিশেষণ কীভাবে পরিবর্তিত হয়?

**১. বাস্তব জীবনে Nullartikel (আর্টিকেল ছাড়া অবস্থা) কোথায় পাওয়া যায়?**
- **তরল ও খাদ্যদ্রব্য (Unzählbare Nomen):** পানি, দুধ, কফি, চা, রুটি, পনির, মাখন, মাংস (*Wasser, Milch, Kaffee, Tee, Brot, Käse, Butter, Fleisch*)
- **বিমূর্ত গুণ ও অনুভূতি (Abstrakte Nomen):** ধৈর্য, সাহস, সৌভাগ্য, প্রেম, আনন্দ (*Geduld, Mut, Glück, Liebe, Freude*)
- **আর্টিকেলহীন বহুবচন (Plural ohne Artikel):** নতুন বই, সুন্দর শহর, ছোট বাচ্চা (*neue Bücher, schöne Städte, kleine Kinder*)
- **সংখ্যাবাচক ও অনির্দিষ্ট পরিমাপের শব্দ:** *viele* (অনেক), *wenige* (অল্প), *einige* (কিছু), *zwei/drei* (দুই/তিন)-এর পর।

**২. সহজ যুক্তি — „আর্টিকেল নেই, তাই বিশেষণই স্বয়ং আর্টিকেল!“**
যেহেতু বিশেষ্যের সামনে কোনো আর্টিকেল দাঁড়িয়ে নেই, তাই লিঙ্গ ও কারকের পুরো সংকেত বাতিটি (Signal) একা বিশেষণকেই তার মাথায় তুলে নিতে হয়!
সোজা নিয়ম: **নির্দিষ্ট আর্টিকেল der / die / das-এর যে লেজ, বিশেষণেরও হুবহু সেই একই লেজ হবে!**

- **Nominativ (কর্তা):**
  - *de**r*** → *heiß**er** Tee* (গরম চা)
  - *da**s*** → *kalt**es** Wasser* (ঠান্ডা পানি)
  - *di**e*** → *frisch**e** Milch* (তাজা দুধ)
  - *di**e*** (Plural) → *gut**e** Freunde* (ভালো বন্ধুরা — **-e**!)

- **Akkusativ (কর্ম):**
  - *de**n*** → *Ich trinke heiß**en** Tee* (-en)
  - *da**s*** → *Ich trinke kalt**es** Wasser* (-es)
  - *di**e*** → *Ich trinke frisch**e** Milch* (-e)
  - *di**e*** (Plural) → *Ich habe gut**e** Freunde* (-e)

- **Dativ (ব্যক্তি/স্থান — সবচেয়ে সতর্ক থাকুন!):**
  - *de**m*** → *mit heiß**em** Tee* (**-em**!)
  - *de**m*** → *mit frisch**em** Brot* (**-em**!)
  - *de**r*** → *mit frisch**er** Milch* (**-er**!)
  - *de**n*** (Plural) → *mit gut**en** Freunden* (-en)

**৩. আগের অধ্যায়গুলোর সাথে মহা-পার্থক্য (সবচেয়ে বেশি নম্বর কাটার জায়গা!):**
- **Dativ-এ সাবধান:** Kapitel 23 ও 24-এ Dativ মানেই চোখ বন্ধ করে *-en* হতো (*mit dem frischen Brot*, *mit einem frischen Brot*)। কিন্তু Nullartikel-এ কোনো *dem* নেই! তাই আর্টিকেলের সেই **-m** সরাসরি বিশেষণে চলে আসে: **mit frischem Brot** / **bei schlechtem Wetter**!
- **Plural-এ সাবধান:** Kapitel 23 ও 24-এ বহুবচন মানেই *-en* হতো (*die neuen Bücher*, *meine neuen Bücher*)। কিন্তু Nullartikel-এ কোনো *die* নেই! তাই আর্টিকেলের সেই **-e** বিশেষণে বসে: **neue Bücher** / **viele neue Bücher**!`,
  explanationEn:
    'When an adjective precedes a noun without any article (zero article / Nullartikel), it follows the Strong Declension (starke Deklination). Because no article is present to indicate case and gender, the adjective itself must carry the primary grammatical signal. The rule of thumb: the adjective takes the exact ending of the definite article (der, die, das) for that gender and case. This occurs frequently with uncountable nouns, food and drinks (kaltes Wasser, frische Milch, heißer Kaffee), weather conditions (bei schönem Wetter), abstract qualities (mit großer Freude), and bare plurals or after quantifiers like viele, wenige, einige, zwei (viele interessante Bücher). Note the crucial differences from chapters 23 and 24: Dativ masculine/neuter takes -em (mit frischem Brot), Dativ feminine takes -er (mit frischer Milch), and Nominative/Accusative plural takes -e (gute Freunde).',
  tables: [
    {
      title: 'Nullartikel মাস্টার ছক (আর্টিকেল ছাড়া বিশেষণের শক্তিশালী রূপান্তর)',
      headers: ['Kasus (কারক)', 'Maskulin (der Tee)', 'Neutrum (das Wasser)', 'Feminin (die Milch)', 'Plural (die Freunde)'],
      rows: [
        ['Nominativ (কর্তা)', 'heißer Tee (-er wie der)', 'kaltes Wasser (-es wie das)', 'frische Milch (-e wie die)', 'gute Freunde (-e wie die!)'],
        ['Akkusativ (কর্ম)', 'heißen Tee (-en wie den)', 'kaltes Wasser (-es wie das)', 'frische Milch (-e wie die)', 'gute Freunde (-e wie die!)'],
        ['Dativ (mit/bei/in)', 'heißem Tee (-em wie dem!)', 'frischem Brot (-em wie dem!)', 'frischer Milch (-er wie der!)', 'guten Freunden (-en wie den!)'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (Nullartikel বিশেষণের অবস্থান)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte (বিশেষণ + বিশেষ্য)', 'Ende (বাকি অংশ)'],
      rows: [
        ['হ্যাঁ-বোধক (Neut. Nom. -es)', 'Kaltes Wasser', 'erfrischt', 'den Körper an heißen Tagen', 'am besten.'],
        ['হ্যাঁ-বোধক (Masc. Akk. -en)', 'Ich', 'trinke', 'morgens gerne starken Kaffee', '.'],
        ['না-বোধক (Dativ Masc. -em)', 'Bei starkem Regen', 'gehen', 'wir heute natürlich nicht im Park', 'spazieren.'],
        ['হ্যাঁ-না প্রশ্ন (Fem. Dat. -er)', 'Trinkst', 'du', 'deinen schwarzen Tee oft mit frischer', 'Zitrone?'],
        ['W-প্রশ্ন (Neut. Dat. -em)', 'Warum', 'fährst', 'du bei so schlechtem Wetter mit dem', 'Fahrrad?'],
        ['Nebensatz-এ (Plural -e)', '..., weil', 'wir', 'gestern viele interessante Bücher gekauft', 'haben.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'সোনার সূত্র: সামনে আর্টিকেল নেই? → বিশেষণের লেজে der, die, das-এর শেষ অক্ষর বসিয়ে দিন (der → -er, das → -es, die → -e, den → -en, dem → -em, der → -er)!',
    'Dativ-এ -em ও -er সতর্কবার্তা: *mit frischem Brot* (das Brot → dem → -em), *bei kaltem Wetter* (das Wetter → dem → -em), *mit frischer Butter* (die Butter → der → -er)। এখানে ভুলেও -en বসাবেন না!',
    'বহুবচনে -e সতর্কবার্তা: সামনে আর্টিকেল না থাকলে বা viele / wenige / einige / zwei থাকলে বহুবচনে বিশেষণের শেষে -e বসে: *viele fleißige Studenten*, *zwei große Zimmer*!',
    'আবহাওয়া ও প্রিপোজিশন ফ্রেজ: Goethe পরীক্ষায় আবহাওয়া সংক্রান্ত বাক্য প্রচুর আসে: *bei schön**em** Wetter* (Dativ), *trotz stark**en** Regens* (Genitiv), *bei stark**em** Wind* (Dativ)।',
  ],
  examTrapsBn: [
    'ভুল #১ (Dativ-এ Kap 23/24-এর মতো -en বসিয়ে দেওয়া): ভুল: Ich esse Brot mit frischen Käse. / bei schlechten Wetter | কেন ভুল হয়: আগের দুই অধ্যায়ে "Dativ মানেই -en" মুখস্থ করার কারণে। কিন্তু এখানে dem নেই, তাই Dativ-এর আসল সিগন্যাল -em বিশেষণে বসবে! | সঠিক: mit frischem Käse / bei schlechtem Wetter.',
    'ভুল #২ (viele-র পর বহুবচনে -en বসিয়ে দেওয়া): ভুল: Hier wohnen viele netten Leute. | কেন ভুল হয়: alle netten Leute-র সাথে গুলিয়ে ফেলা। alle-র পর -en বসে, কিন্তু viele-র পর শক্তিশালী -e বসে! | সঠিক: viele nette Leute / viele interessante Bücher.',
    'ভুল #৩ (das Wasser-এ die-এর মতো -e দেওয়া): ভুল: Ich trinke kalte Wasser. / Heute haben wir schöne Wetter. | কেন ভুল হয়: পানি বা আবহাওয়া দেখে লিঙ্গ স্ত্রীলিঙ্গ ভেবে নেওয়া। das Wasser এবং das Wetter ক্লীবলিঙ্গ, তাই das-এর সংকেত -es বসবে! | সঠিক: kaltes Wasser / schönes Wetter.',
    'ভুল #৪ (Akkusativ পুংলিঙ্গে -er রেখে দেওয়া): ভুল: Ich trinke heißer Tee. | কেন ভুল হয়: চা যে পান করার কর্ম (Akkusativ den Tee), তা খেয়াল না করা। | সঠিক: Ich trinke heißen Tee.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Kaltes Wasser erfrischt den Körper an heißen Sommertagen am besten.',
      'কাল্টেস ভাসার এয়ারফ্রিশট ডেন ক্যোরপার আন হাইসেন জমারটাগেন আম বেস্টেন।',
      'Cold water refreshes the body best on hot summer days.',
      'তপ্ত গ্রীষ্মের দিনে ঠান্ডা পানি শরীরকে সবচেয়ে ভালো সতেজ করে।',
      'Kaltes Wasser',
      'erfrischt',
      'den Körper an heißen Tagen',
      'am besten.',
    ),
    makeExample(
      'affirmative',
      'Ich trinke morgens nach dem Aufstehen gerne heißen schwarzen Kaffee.',
      'ইখ ট্রিঙ্কে মর্গেনস নাখ ডেম আউফশ্টেহেন গেয়ার্নে হাইসেন শ্ভারৎসেন কাফে।',
      'I like drinking hot black coffee in the morning after getting up.',
      'সকালে ঘুম থেকে ওঠার পর আমি গরম ব্ল্যাক কফি পান করতে পছন্দ করি।',
      'Ich',
      'trinke',
      'morgens gerne heißen schwarzen',
      'Kaffee.',
    ),
    makeExample(
      'affirmative',
      'Zum Frühstück essen wir immer frisches Brot mit deutscher Butter.',
      'ৎসুম ফ্র্যুশ্ট্যুক এসেন ভিয়ার ইমার ফ্রিশেস ব্রোট মিট ডয়চার বুটার।',
      'For breakfast we always eat fresh bread with German butter.',
      'নাশতায় আমরা সবসময় জার্মান মাখন দিয়ে তাজা রুটি খাই।',
      'Zum Frühstück',
      'essen',
      'wir immer frisches Brot mit deutscher',
      'Butter.',
    ),
    makeExample(
      'affirmative',
      'Viele fleißige Studenten lernen jeden Tag stundenlang in der Bibliothek.',
      'ফিলে ফ্লাইসিগে শ্টুডেন্টেন লার্নেন ইয়েডেন টাগ শ্টুন্ডেনলাং ইন ডেয়ার বিবলিওটেক।',
      'Many hard-working students study for hours in the library every day.',
      'অনেক পরিশ্রমী শিক্ষার্থী প্রতিদিন লাইব্রেরিতে ঘণ্টার পর ঘণ্টা পড়াশোনা করে।',
      'Viele fleißige Studenten',
      'lernen',
      'jeden Tag stundenlang in der',
      'Bibliothek.',
    ),
    makeExample(
      'negative',
      'Bei starkem Regen gehen wir heute natürlich nicht im Park spazieren.',
      'বাই শ্টার্কেম রেগেন গেহেন ভিয়ার হয়টে নাট্যুরলিখ নিখট ইম পার্ক শ্পাৎসিরেন।',
      'In heavy rain we naturally do not go for a walk in the park today.',
      'প্রবল বৃষ্টির মধ্যে আজ আমরা অবশ্যই পার্কে হাঁটতে যাচ্ছি না।',
      'Bei starkem Regen',
      'gehen',
      'wir heute natürlich nicht im Park',
      'spazieren.',
    ),
    makeExample(
      'negative',
      'Mit altem trockenem Brot kann man leider kein leckeres Sandwich machen.',
      'মিট আল্টেম ট্রকেনেম ব্রোট কান মান লাইডার কাইন লেকেরেস স্যান্ডউইচ মাখেন।',
      'Unfortunately, one cannot make a delicious sandwich with old dry bread.',
      'পুরোনো শুকনো রুটি দিয়ে দুর্ভাগ্যবশত কোনো সুস্বাদু স্যান্ডউইচ বানানো যায় না।',
      'Mit altem trockenem Brot',
      'kann',
      'man leider kein leckeres Sandwich',
      'machen.',
    ),
    makeExample(
      'negative',
      'Sie hat trotz großer Mühe die schwere Deutschprüfung nicht bestanden.',
      'জি হাট ট্রটস গ্রোসার ম্যূহে ডি শ্ভেরে ডয়চপ্র্যুফুং নিখট বেশ্টান্ডেন।',
      'Despite great effort, she did not pass the difficult German exam.',
      'প্রচণ্ড চেষ্টা সত্ত্বেও সে কঠিন জার্মান পরীক্ষায় পাস করতে পারেনি।',
      'Sie',
      'hat',
      'trotz großer Mühe die Prüfung nicht',
      'bestanden.',
    ),
    makeExample(
      'negative',
      'Ohne frische Milch schmeckt der schwarze Kaffee den Gästen nicht.',
      'ওনে ফ্রিশে মিলখ শমেকট ডেয়ার শ্ভারৎসে কাফে ডেন গেস্টেন নিখট।',
      'Without fresh milk the black coffee does not taste good to the guests.',
      'তাজা দুধ ছাড়া ব্ল্যাক কফি মেহমানদের কাছে ভালো লাগে না।',
      'Ohne frische Milch',
      'schmeckt',
      'der schwarze Kaffee den Gästen',
      'nicht.',
    ),
    makeExample(
      'yesNoQuestion',
      'Trinkst du deinen grünen Tee am liebsten mit frischer Zitrone?',
      'ট্রিংকস্ট দু ডাইনেন গ্র্যূনেন টে আম লিবস্টেন মিট ফ্রিশার ৎসিত্রোনে?',
      'Do you like drinking your green tea best with fresh lemon?',
      'তুমি কি তোমার গ্রিন টি তাজা লেবু দিয়ে পান করতে সবচেয়ে বেশি পছন্দ করো?',
      'Trinkst',
      'du',
      'deinen grünen Tee am liebsten mit frischer',
      'Zitrone?',
    ),
    makeExample(
      'yesNoQuestion',
      'Essen Sie morgens zum Frühstück gerne deutsches Vollkornbrot?',
      'এসেন জি মর্গেনস ৎসুম ফ্র্যুশ্ট্যুক গেয়ার্নে ডয়চেস ফলকর্নব্রোট?',
      'Do you like eating German whole-grain bread for breakfast in the morning?',
      'আপনি কি সকালে নাশতায় জার্মান হোলগ্রেইন রুটি খেতে পছন্দ করেন?',
      'Essen',
      'Sie',
      'morgens gerne deutsches',
      'Vollkornbrot?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du bei dieser Kälte Lust auf heiße Schokolade mit Sahne?',
      'হাস্ট দু বাই ডিজার কেল্টে লুস্ট আউফ হাইসে শোকোলাডে মিট জানে?',
      'Do you feel like hot chocolate with cream in this cold?',
      'এই ঠান্ডার মধ্যে তোমার কি ক্রিমসহ গরম চকোলেট খেতে ইচ্ছা করছে?',
      'Hast',
      'du',
      'bei dieser Kälte Lust auf heiße Schokolade mit',
      'Sahne?',
    ),
    makeExample(
      'yesNoQuestion',
      'Sucht Ihre Firma zurzeit neue Mitarbeiter mit guten IT-Kenntnissen?',
      'জুখট ইরে ফিরমা ৎসুরৎসাইট নয়ে মিটআরবাইটার মিট গুটেন ই-টে-কেনটনিসেন?',
      'Is your company currently looking for new employees with good IT skills?',
      'আপনার কোম্পানি কি বর্তমানে ভালো আইটি দক্ষতা সম্পন্ন নতুন কর্মী খুঁজছে?',
      'Sucht',
      'Ihre Firma',
      'zurzeit neue Mitarbeiter mit guten',
      'IT-Kenntnissen?',
    ),
    makeExample(
      'wQuestion',
      'Wo kann man hier in der Stadt frischen Fisch und gutes Fleisch kaufen?',
      'ভো কান মান হিয়ার ইন ডেয়ার শ্টাট ফ্রিশেন ফিশ উন্ট গুটেস ফ্লাইশ কাউফেন?',
      'Where can one buy fresh fish and good meat here in the city?',
      'শহরের এখানে তাজা মাছ ও ভালো মাংস কোথায় কিনতে পাওয়া যায়?',
      'Wo',
      'kann',
      'man hier frischen Fisch und gutes Fleisch',
      'kaufen?',
    ),
    makeExample(
      'wQuestion',
      'Wie schmeckt dir starker schwarzer Kaffee mit süßem Honig?',
      'ভি শমেকট ডিয়ার শ্টার্কার শ্ভারৎসার কাফে মিট জ্যূসেম হোনিখ?',
      'How does strong black coffee with sweet honey taste to you?',
      'মিষ্টি মধু দিয়ে কড়া ব্ল্যাক কফি তোমার কাছে কেমন লাগে?',
      'Wie',
      'schmeckt',
      'dir starker schwarzer Kaffee mit süßem',
      'Honig?',
    ),
    makeExample(
      'wQuestion',
      'Warum fährst du bei so schlechtem Wetter eigentlich mit dem Fahrrad?',
      'ভারুম ফেয়ার্স্ট দু বাই জো শ্লেখটেম ভেটার আইগেন্টলিখ মিট ডেম ফাররাট?',
      'Why are you actually riding the bicycle in such bad weather?',
      'এত খারাপ আবহাওয়ার মধ্যেও তুমি আসলে সাইকেল চালিয়ে যাচ্ছ কেন?',
      'Warum',
      'fährst',
      'du bei so schlechtem Wetter mit dem',
      'Fahrrad?',
    ),
  ],
  exercises: [
    makeExercise(
      'adj3-01',
      'fillBlank',
      'Nominativ ক্লীবলিঙ্গ (das Wasser → সংকেত -es) অনুযায়ী সঠিক রূপ বাছুন।',
      '___ Wasser (das Wasser) ist an heißen Tagen sehr gesund.',
      'Kaltes',
      'das Wasser ক্লীবলিঙ্গ এবং সামনে কোনো আর্টিকেল নেই। তাই das-এর সংকেত -es বিশেষণে বসবে: Kaltes Wasser। Kalte স্ত্রীলিঙ্গ বা বহুবচনের জন্য।',
      'Neuter Nominative with zero article takes the strong ending -es from das: Kaltes Wasser.',
      { choices: ['Kaltes', 'Kalte', 'Kaltem'] },
    ),
    makeExercise(
      'adj3-02',
      'fillBlank',
      'Dativ ক্লীবলিঙ্গ (das Brot → dem → সংকেত -em) অনুযায়ী সঠিক রূপ বাছুন।',
      'Wir essen die Suppe am liebsten mit ___ Brot (das Brot).',
      'frischem',
      'mit সবসময় Dativ নেয়। das Brot-এর Dativ আর্টিকেল হলো dem, তাই সামনে কোনো আর্টিকেল না থাকায় সেই -m বিশেষণে বসবে: mit frischem Brot! frischen Kap 23/24-এর নিয়ম।',
      'Mit governs Dativ. Without an article, neuter takes the strong ending -em (matching dem): mit frischem Brot.',
      { choices: ['frischem', 'frischen', 'frischer'] },
    ),
    makeExercise(
      'adj3-03',
      'fillBlank',
      'Akkusativ পুংলিঙ্গ (der Tee → den → সংকেত -en) অনুযায়ী সঠিক রূপ বেছে নিন।',
      'Ich trinke jeden Morgen ___ Tee (der Tee).',
      'heißen',
      'পান করার কর্ম (Akkusativ) পুংলিঙ্গে den হয়। আর্টিকেল না থাকায় den-এর -en বিশেষণে চলে আসবে: heißen Tee। heißer Nominativ-এর জন্য।',
      'Masculine Accusative without an article takes the strong ending -en (matching den): heißen Tee.',
      { choices: ['heißen', 'heißer', 'heißes'] },
    ),
    makeExercise(
      'adj3-04',
      'fillBlank',
      'Dativ স্ত্রীলিঙ্গ (die Milch → der → সংকেত -er) অনুযায়ী সঠিক রূপ নিন।',
      'Kaffee schmeckt mir nur mit ___ Milch (die Milch).',
      'warmer',
      'die Milch স্ত্রীলিঙ্গ এবং mit Dativ নেয়। die-এর Dativ রূপ der, তাই আর্টিকেল না থাকায় der-এর সংকেত -er বিশেষণে বসবে: mit warmer Milch।',
      'Feminine Dativ with zero article takes the strong ending -er (matching der): mit warmer Milch.',
      { choices: ['warmer', 'warmem', 'warmen'] },
    ),
    makeExercise(
      'adj3-05',
      'fillBlank',
      '„viele“-র পর বহুবচনে (die Bücher → সংকেত -e) বিশেষণের সঠিক রূপ বেছে নিন।',
      'In der Bibliothek stehen viele ___ Bücher (Plural).',
      'interessante',
      'viele-র পর বহুবচনে শক্তিশালী রূপান্তর হয় এবং die-এর সংকেত -e বিশেষণে বসে: viele interessante Bücher। alle থাকলে interessanten হতো।',
      'After quantifiers like viele, plural adjectives take the strong ending -e: viele interessante Bücher.',
      { choices: ['interessante', 'interessanten', 'interessanter'] },
    ),
    makeExercise(
      'adj3-06',
      'transform',
      'নির্দিষ্ট আর্টিকেলযুক্ত Dativ বাক্যটিকে আর্টিকেলহীন (Nullartikel) বাক্যে রূপান্তর করুন।',
      '„Ich esse mit dem frischen Brot.“ → ohne Artikel (Nullartikel):',
      'Ich esse mit frischem Brot.',
      'dem উঠে গেলে আর্টিকেলের সেই -m সরাসরি বিশেষণে চলে আসে: mit frischem Brot। mit frischen Brot বলা বড় ভুল।',
      'Removing dem transfers the Dativ neuter marker -m directly onto the adjective: mit frischem Brot.',
      {
        choices: [
          'Ich esse mit frischem Brot.',
          'Ich esse mit frischen Brot.',
          'Ich esse mit frische Brot.',
        ],
      },
    ),
    makeExercise(
      'adj3-07',
      'transform',
      'সবচেয়ে প্রচলিত আবহাওয়াজনিত ভুলটি সংশোধন করুন: „Bei schlechten Wetter bleibe ich zu Hause.“',
      'Korrigieren Sie: „Bei schlechten Wetter bleibe ich zu Hause.“ (das Wetter)',
      'Bei schlechtem Wetter bleibe ich zu Hause.',
      'bei Dativ নেয় এবং das Wetter ক্লীবলিঙ্গ (Dativ dem)। আর্টিকেল না থাকায় dem-এর -em বিশেষণে বসবে: Bei schlechtem Wetter।',
      'Dativ neuter with zero article strictly takes -em (from dem): Bei schlechtem Wetter.',
      {
        choices: [
          'Bei schlechtem Wetter bleibe ich zu Hause.',
          'Bei schlechter Wetter bleibe ich zu Hause.',
          'Bei schlechtes Wetter bleibe ich zu Hause.',
        ],
      },
    ),
    makeExercise(
      'adj3-08',
      'transform',
      'Nominativ ক্লীবলিঙ্গ (das Wetter → সংকেত -es) অনুযায়ী সঠিক বাক্যটি বাছুন।',
      'Welcher Satz mit „schön“ und „das Wetter“ ist völlig richtig?',
      'Heute ist wirklich schönes Wetter.',
      'das Wetter ক্লীবলিঙ্গ এবং বাক্যের কর্তা (Nominativ)। আর্টিকেল না থাকায় das-এর সংকেত -es বিশেষণে বসবে: schönes Wetter।',
      'Neuter Nominative with zero article takes the strong ending -es from das: schönes Wetter.',
      {
        choices: [
          'Heute ist wirklich schönes Wetter.',
          'Heute ist wirklich schöne Wetter.',
          'Heute ist wirklich schönem Wetter.',
        ],
      },
    ),
    makeExercise(
      'adj3-09',
      'wordOrder',
      '„Kaltes Wasser“ দিয়ে শুরু করে সঠিক বাক্য তৈরি করুন।',
      'Start with „Kaltes Wasser“.',
      'Kaltes Wasser schmeckt im Sommer am besten.',
      'Kaltes Wasser (Pos 1) → schmeckt (Pos 2) → im Sommer → am besten.।',
      'Put Kaltes Wasser first, verb schmeckt second, im Sommer third, and am besten at the end.',
      { tokens: ['schmeckt', 'Kaltes Wasser', 'am besten.', 'im Sommer'] },
    ),
    makeExercise(
      'adj3-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে Dativ আবহাওয়া ফ্রেজযুক্ত বাক্য তৈরি করুন।',
      'Make a sentence with „Bei starkem Regen“.',
      'Bei starkem Regen bleiben wir zu Hause.',
      'Bei starkem Regen (Pos 1) → bleiben (Pos 2) → wir (Pos 3) → zu Hause.।',
      'Place Bei starkem Regen in Position 1, verb bleiben in Position 2, subject wir in Position 3, and zu Hause at the end.',
      { tokens: ['wir', 'bleiben', 'zu Hause.', 'Bei starkem Regen'] },
    ),
  ],
}


const a2Kapitel26: GrammarRule = {
  id: 'a2-kapitel-26-konjunktiv-2',
  level: 'A2',
  chapter: 'Kapitel 26',
  category: 'Modalität & Konjunktiv',
  titleDe: 'Konjunktiv II — Höfliche Bitte, Wunsch & Ratschlag (könnte, hätte, wäre, würde)',
  titleBn: 'অধ্যায় ২৬: কনজাঙ্কটিভ-২ — ভদ্র অনুরোধ, অবাস্তব ইচ্ছা ও পরামর্শ (könnte, hätte, wäre, würde)',
  titleEn: 'Konjunktiv II — Polite Requests, Wishes & Advice (könnte, hätte, wäre, würde)',
  formula:
    'Höfliche Bitte: Könnten / Würden Sie bitte + Infinitiv (Ende)? | Wunsch: Ich hätte gern ... / Ich wäre gern ... / Ich würde gern + Infinitiv (Ende) | Ratschlag: Du solltest + Infinitiv (Ende)',
  explanationBn: `জার্মান ভাষায় বাস্তব ঘটনা বলতে আমরা Indikativ ব্যবহার করি (*Ich habe kein Geld*, *Ich bin krank*)। কিন্তু আপনি যখন কারো কাছে অত্যন্ত **ভদ্রভাবে কোনো অনুরোধ** করবেন, নিজের কোনো **অবাস্তব বা মিষ্টি ইচ্ছা** প্রকাশ করবেন, কিংবা কাউকে **উপদেশ/পরামর্শ** দেবেন—তখন জার্মানদের সবচেয়ে মার্জিত রূপ হলো **Konjunktiv II**!

Goethe A2 এবং B1 পরীক্ষার স্পিকিং (Sprechen) ও রাইটিং (Schreiben)-এ ভালো নম্বর পাওয়ার সবচেয়ে বড় চাবিকাঠি হলো এই অধ্যায়। কখনোই সরাসরি আদেশসূচক কথা বলবেন না (যেমন *„Geben Sie mir Wasser!“* বা *„Ich will Kaffee!“*)—বরং বলবেন: ***„Könnten Sie mir bitte ein Glas Wasser geben?“*** অথবা ***„Ich hätte gern einen Kaffee.“***

**A2 লেভেলে Konjunktiv II-এর ৪টি প্রধান স্তম্ভ (Decision Tree):**

**স্তম্ভ ১: sein ক্রিয়ার রূপ → „wäre“ (হলে / থাকতাম / হতাম)**
- বাস্তব: *Ich bin nicht in Deutschland.* (আমি জার্মানিতে নেই।)
- কনজাঙ্কটিভ ইচ্ছা: *Ich **wäre** jetzt so gern in Deutschland!* (আমি এখন জার্মানিতে থাকলে কতই না ভালো হতো!)
- রূপ: *ich wäre, du wärst, er/sie/es wäre, wir wären, ihr wärt, sie/Sie wären*.

**স্তম্ভ ২: haben ক্রিয়ার রূপ → „hätte“ (থাকলে / পেতাম — ইচ্ছা প্রকাশে)**
- বাস্তব: *Ich habe keine Zeit.* (আমার সময় নেই।)
- কনজাঙ্কটিভ ইচ্ছা: *Ich **hätte** so gern mehr freie Zeit!* (আমার যদি আরও অবসর সময় থাকত!)
- দোকানে বা রেস্তোরাঁয় অর্ডার করার শ্রেষ্ঠ উপায়: ***Ich hätte gern ...*** (*Ich hätte gern einen Kaffee und ein Stück Kuchen.*)
- রূপ: *ich hätte, du hättest, er/sie/es hätte, wir hätten, ihr hättet, sie/Sie hätten*.

**স্তম্ভ ৩: können ক্রিয়ার রূপ → „könnte“ (ভদ্র অনুরোধ)**
- বাস্তব অতীত: *Ich konnte gestern nicht kommen.* (আমি গতকাল আসতে পারিনি — Kap 5 Präteritum, Umlaut ছাড়া!)
- ভদ্র অনুরোধ (Konjunktiv II): ***Könnten** Sie mir bitte helfen?* (আপনি কি দয়া করে আমাকে একটু সাহায্য করতে পারতেন?)
- রূপ: *ich könnte, du könntest, er/sie/es könnte, wir könnten, ihr könntet, sie/Sie könnten*.

**স্তম্ভ ৪: বাকি সব ক্রিয়ার জন্য → „würde + Infinitiv“ (করতাম / যেতাম / কিনতাম)**
- *sein, haben, können* ছাড়া বাকি ৯৫% সাধারণ ক্রিয়ার জন্য আমরা **würde**-কে Position 2-এ বসাই এবং মূল সমাপিকা ক্রিয়াটিকে মূল রূপে (**Infinitiv**) বাক্যের **সবার শেষে (Ende)** পাঠিয়ে দিই!
  - *Ich **würde** gern nach Japan **reisen**.* (আমি আনন্দের সাথে জাপান ভ্রমণ করতাম।)
  - ***Würden** Sie bitte das Fenster **schließen**?* (আপনি কি দয়া করে জানালাটি বন্ধ করবেন?)
- রূপ: *ich würde, du würdest, er/sie/es würde, wir würden, ihr würdet, sie/Sie würden*.

**বোনাস স্তম্ভ: পরামর্শ দেওয়ার জন্য → „sollte + Infinitiv“ (উচিত)**
- ডাক্তার বা বন্ধুকে পরামর্শ দিতে: *Du siehst müde aus. Du **solltest** früher schlafen **gehen**.* (তোমার আরও তাড়াতাড়ি ঘুমাতে যাওয়া উচিত।)`,
  explanationEn:
    'Konjunktiv II expresses non-real conditions, polite requests, heartfelt wishes, and advice. In everyday spoken and written German at A2/B1 level, learners use five essential forms: (1) wäre (from sein: to wish to be somewhere or something); (2) hätte (from haben: to wish to possess something, frequently used as "Ich hätte gern..."); (3) könnte (from können: the polite standard for asking someone to do something); (4) würde + Infinitive at the end (used for nearly all other action verbs, e.g. "Ich würde gern ein Auto kaufen"); and (5) sollte + Infinitive (used to give advice: "Du solltest zum Arzt gehen"). Note that Konjunktiv II creates a classic verb bracket: the conjugated Konjunktiv auxiliary sits at Position 2 and pairs with a plain infinitive at the very end of the main clause.',
  tables: [
    {
      title: 'A2 কনজাঙ্কটিভ-২ কনজুগেশন মাস্টার ছক (wäre, hätte, könnte, würde, sollte)',
      headers: ['Pronomen', 'sein → wäre (থাকতাম)', 'haben → hätte (পেতাম)', 'können → könnte (পারতাম)', 'werden → würde (+ Inf.)', 'sollen → sollte (উচিত)'],
      rows: [
        ['ich', 'wäre', 'hätte', 'könnte', 'würde', 'sollte'],
        ['du', 'wärst', 'hättest', 'könntest', 'würdest', 'solltest'],
        ['er / sie / es', 'wäre', 'hätte', 'könnte', 'würde', 'sollte'],
        ['wir', 'wären', 'hätten', 'könnten', 'würden', 'sollten'],
        ['ihr', 'wärt', 'hättet', 'könntet', 'würdet', 'solltet'],
        ['sie / Sie', 'wären', 'hätten', 'könnten', 'würden', 'sollten'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (ভদ্র অনুরোধ ও ইচ্ছার বাক্য গঠন)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte', 'Ende (Infinitiv / পরিপূরক)'],
      rows: [
        ['হ্যাঁ-বোধক (Wunsch: hätte gern)', 'Ich', 'hätte', 'heute Abend so gerne', 'eine warme Suppe.'],
        ['হ্যাঁ-বোধক (würde + Infinitiv)', 'An deiner Stelle', 'würde', 'ich sofort zum Arzt', 'gehen.'],
        ['না-বোধক (Ratschlag: sollte nicht)', 'Du', 'solltest', 'bei diesem Fieber wirklich nicht', 'arbeiten.'],
        ['হ্যাঁ-না ভদ্র অনুরোধ (könnten)', 'Könnten', 'Sie', 'mir bitte die Tür', 'öffnen?'],
        ['W-প্রশ্ন (Wunsch: wohin würde)', 'Wohin', 'würdest', 'du jetzt am liebsten', 'fliegen?'],
        ['Nebensatz-এ (wenn + wäre)', 'Wenn ich reich', 'wäre,', 'würde ich ein großes Haus', 'kaufen.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'Umlaut-এর যমজ রহস্য: Kapitel 5 ও 6-এর Präteritum (*konnte, hatte, war*) থেকে Konjunktiv II তৈরি হয় শুধু দুটি ফোঁটা (Umlaut) যোগ করে: *konnte → könnte*, *hatte → hätte*, *war → wäre*! দুটি ফোঁটা দিলেই বাস্তব অতীত থেকে রূপটি ভদ্র অনুরোধ বা অবাস্তব কল্পনায় বদলে যায়।',
    'wäre ও hätte-র সাথে „würde“ নিষিদ্ধ: জার্মানরা কখনোই *ich würde sein* বা *ich würde haben* বলে না! এর বদলে সবসময় সরাসরি সংক্ষেপ রূপ *ich wäre* এবং *ich hätte* ব্যবহার করবেন।',
    'ভদ্রতার দুই হিরো: *Könnten Sie bitte ...?* এবং *Würden Sie bitte ...?*—দুটোই সমান ভদ্র ও প্রাকৃতিক। এগুলোর পর বাক্যের একদম শেষে মূল সমাপিকা ক্রিয়াটি Infinitiv হিসেবে বসে (*öffnen, helfen, wiederholen*)।',
    'পরামর্শের সোনালী সূত্র: কাউকে উপদেশ দিতে সবসময় *Du solltest ...* বা *Ihr solltet ...* ব্যবহার করবেন (*Du solltest mehr Wasser trinken.*)।',
  ],
  examTrapsBn: [
    'ভুল #১ (könnte বনাম konnte গুলিয়ে ফেলা): ভুল: Gestern könnte ich nicht kommen. / Könntest du gestern arbeiten? | কেন ভুল হয়: Umlaut খেয়াল না করা। অতীতে সবসময় konnte (Umlaut ছাড়া) বসে; আর könnte শুধু বর্তমান/ভবিষ্যতের ভদ্র অনুরোধ বা সম্ভাবনায় বসে! | সঠিক: Gestern konnte ich nicht kommen. / Könnten Sie mir heute helfen?',
    'ভুল #২ (রেস্তোরাঁয় „Ich will“ বলা): ভুল: Ich will eine Cola. / Bringen Sie mir die Rechnung! | কেন ভুল হয়: মাতৃভাষার সরাসরি অনুবাদ। জার্মান সংস্কৃতিতে এটি অত্যন্ত অভদ্র শোনায়। Goethe Sprechen পরীক্ষায় এতে নম্বর কাটা যায়। | সঠিক: Ich hätte gern eine Cola. / Könnte ich bitte die Rechnung haben?',
    'ভুল #৩ (würde-র সাথে শেষে Infinitiv দিতে ভুলে যাওয়া): ভুল: Ich würde gern ein neues Auto. | কেন ভুল হয়: মূল ক্রিয়া বাদ দেওয়া। কিনতে চাইলে kaufen বলতেই হবে! | সঠিক: Ich würde gern ein neues Auto kaufen.',
    'ভুল #৪ (wärst বনাম wärt গুলিয়ে ফেলা): ভুল: Du wärt gern da. / Ihr wärst müde. | কেন ভুল হয়: du-এর রূপ wärst (-st), আর ihr-এর রূপ wärt (-t)। | সঠিক: Du wärst ... / Ihr wärt ...',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Ich hätte jetzt so gerne eine heiße Tasse Tee mit Zitrone.',
      'ইখ হেটে ইয়েটস্ট জো গেয়ার্নে আইনে হাইসে টাসে টে মিট ৎসিত্রোনে।',
      'I would so love to have a hot cup of tea with lemon right now.',
      'এই মুহূর্তে লেবু দিয়ে এক কাপ গরম চা পেলে আমার খুব ভালো লাগত।',
      'Ich',
      'hätte',
      'jetzt so gerne eine heiße Tasse Tee',
      'mit Zitrone.',
    ),
    makeExample(
      'affirmative',
      'An deiner Stelle würde ich morgen früh sofort zum Arzt gehen.',
      'আন ডাইনার শ্টেলে ব্যুর্ডে ইখ মর্গেন ফ্র্যু জোফর্ট ৎসুম আর্টসট গেহেন।',
      'In your place, I would go to the doctor immediately tomorrow morning.',
      'তোমার জায়গায় হলে আমি কাল সকালেই তৎক্ষণাৎ ডাক্তারের কাছে যেতাম।',
      'An deiner Stelle',
      'würde',
      'ich morgen früh sofort zum Arzt',
      'gehen.',
    ),
    makeExample(
      'affirmative',
      'Wir wären jetzt bei diesem kalten Winterwetter am liebsten am Strand.',
      'ভিয়ার ভেরেন ইয়েটস্ট বাই ডিজেম কাল্টেন ভিন্টারভেটার আম লিবস্টেন আম শ্ট্রান্ট।',
      'In this cold winter weather we would love to be on the beach right now.',
      'এই তীব্র শীতের মধ্যে আমরা এখন সমুদ্রের পাড়ে থাকলে সবচেয়ে বেশি খুশি হতাম।',
      'Wir',
      'wären',
      'jetzt am liebsten',
      'am Strand.',
    ),
    makeExample(
      'affirmative',
      'Du solltest jeden Tag mindestens zwanzig Minuten deutsche Grammatik wiederholen.',
      'দু জল্টেস্ট ইয়েডেন টাগ মিন্ডেস্টেন্স ৎসভানৎসিখ মিনুটেন ডয়চে গ্রামাটিক ভিডারহোলেন।',
      'You should revise German grammar for at least twenty minutes every day.',
      'তোমার প্রতিদিন অন্তত বিশ মিনিট করে জার্মান ব্যাকরণ রিভিশন দেওয়া উচিত।',
      'Du',
      'solltest',
      'jeden Tag zwanzig Minuten Grammatik',
      'wiederholen.',
    ),
    makeExample(
      'negative',
      'Ich würde an deiner Stelle dieses alte teure Auto nicht kaufen.',
      'ইখ ব্যুর্ডে আন ডাইনার শ্টেলে ডিজেস আল্টে তয়রে আউটো নিখট কাউফেন।',
      'In your place, I would not buy this old expensive car.',
      'তোমার জায়গায় হলে আমি এই পুরোনো দামি গাড়িটি কিনতাম না।',
      'Ich',
      'würde',
      'an deiner Stelle dieses Auto nicht',
      'kaufen.',
    ),
    makeExample(
      'negative',
      'Bei diesem Dauerregen hätte ich heute überhaupt keine Lust auf Joggen.',
      'বাই ডিজেম ডাউয়াররেগেন হেটে ইখ হয়টে উবারহাউপট কাইনে লুস্ট আউফ ইয়গেন।',
      'In this continuous rain, I would have no desire for jogging at all today.',
      'এই অবিরাম বৃষ্টির মধ্যে আজ আমার জগিং করার বিন্দুমাত্র ইচ্ছা থাকত না।',
      'Bei diesem Dauerregen',
      'hätte',
      'ich heute überhaupt keine Lust',
      'auf Joggen.',
    ),
    makeExample(
      'negative',
      'Ohne gültiges Visum könnten wir leider nicht nach Deutschland einreisen.',
      'ওনে গ্যুলটিগেস ভিজুম ক্যোনটেন ভিয়ার লাইডার নিখট নাখ ডয়চলান্ট আইনরাইজেন।',
      'Without a valid visa, we unfortunately could not enter Germany.',
      'বৈধ ভিসা ছাড়া দুর্ভাগ্যবশত আমরা জার্মানিতে প্রবেশ করতে পারতাম না।',
      'Ohne Visum',
      'könnten',
      'wir leider nicht nach Deutschland',
      'einreisen.',
    ),
    makeExample(
      'negative',
      'Man sollte bei starken Zahnschmerzen keinesfalls zu lange warten.',
      'মান জল্টে বাই শ্টার্কেন ৎসআনশমের্ৎসেন কাইনেসফাল্স ৎসু লাঙে ভার্টেন।',
      'One should by no means wait too long in case of severe toothache.',
      'দাঁতের প্রচণ্ড ব্যথায় কোনোভাবেই বেশিদিন অপেক্ষা করা উচিত নয়।',
      'Man',
      'sollte',
      'bei Zahnschmerzen keinesfalls zu lange',
      'warten.',
    ),
    makeExample(
      'yesNoQuestion',
      'Könnten Sie mir bitte den Weg zum nächsten Hauptbahnhof erklären?',
      'ক্যোনটেন জি মিয়ার বিটে ডেন ভেগ ৎসুম নেখসটেন হাউপ্টবানহোফ এয়ারক্লেরেন?',
      'Could you please explain the way to the nearest main station to me?',
      'আপনি কি দয়া করে আমাকে সবচেয়ে কাছের কেন্দ্রীয় রেলস্টেশনের পথটি বুঝিয়ে বলবেন?',
      'Könnten',
      'Sie',
      'mir bitte den Weg zum Bahnhof',
      'erklären?',
    ),
    makeExample(
      'yesNoQuestion',
      'Würden Sie mir freundlicherweise bei diesem schweren Koffer kurz helfen?',
      'ব্যুর্ডেন জি মিয়ার ফ্রয়ন্টলিখারভাইজে বাই ডিজেম শ্ভেরেন কফার কুর্ৎস হেলফেন?',
      'Would you kindly help me briefly with this heavy suitcase?',
      'আপনি কি অনুগ্রহপূর্বক এই ভারী স্যুটকেসটি নিয়ে আমাকে একটু সাহায্য করবেন?',
      'Würden',
      'Sie',
      'mir freundlicherweise beim Koffer',
      'helfen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hättest du heute Abend nach dem Deutschkurs Zeit für ein kurzes Gespräch?',
      'হেটেস্ট দু হয়টে আবেন্ট নাখ ডেম ডয়চকুর্স ৎসাইট ফ্যুয়ার আইন কুর্ৎসেস গেশ্প্রেশ?',
      'Would you have time for a brief talk this evening after the German course?',
      'জার্মান কোর্সের পর আজ সন্ধ্যায় তোমার কি একটু কথা বলার সময় হতো?',
      'Hättest',
      'du',
      'heute Abend nach dem Kurs Zeit',
      'für ein Gespräch?',
    ),
    makeExample(
      'yesNoQuestion',
      'Wärst du im Urlaub lieber in den Bergen oder am sonnigen Meer?',
      'ভের্স্ট দু ইম উরলাউব লিবার ইন ডেন বেরগেন ওডার আম জনিগেন মেয়ার?',
      'Would you rather be in the mountains or by the sunny sea on vacation?',
      'ছুটিতে তুমি কি পাহাড়ে থাকতে বেশি পছন্দ করতে নাকি রৌদ্রোজ্জ্বল সমুদ্রের ধারে?',
      'Wärst',
      'du',
      'im Urlaub lieber in den Bergen oder',
      'am Meer?',
    ),
    makeExample(
      'wQuestion',
      'Was würdest du mit einer Million Euro als Erstes machen?',
      'ভাস ব্যুর্ডেস্ট দু মিট আইনার মিলিয়োন অয়রো আল্স এয়ার্সটেস মাখেন?',
      'What would you do first with one million euros?',
      'দশ লাখ ইউরো পেলে তুমি সবার প্রথমে কী করতে?',
      'Was',
      'würdest',
      'du mit einer Million Euro',
      'machen?',
    ),
    makeExample(
      'wQuestion',
      'Wohin würdest du jetzt am liebsten für ein ganzes Jahr reisen?',
      'ভোহিন ব্যুর্ডেস্ট দু ইয়েটস্ট আম লিবস্টেন ফ্যুয়ার আইন গানৎসেস ইয়ার রাইজেন?',
      'Where would you most like to travel right now for a whole year?',
      'পুরো এক বছরের জন্য এই মুহূর্তে তুমি কোথায় ভ্রমণ করতে সবচেয়ে বেশি পছন্দ করতে?',
      'Wohin',
      'würdest',
      'du jetzt am liebsten',
      'reisen?',
    ),
    makeExample(
      'wQuestion',
      'Wie könnte man dieses technische Problem im Büro am schnellsten lösen?',
      'ভি ক্যোনটে মান ডিজেস টেকনিশে প্রবলেম ইম ব্যুরো আম শ্নেলস্টেন ল্যোজেন?',
      'How could one solve this technical problem in the office fastest?',
      'অফিসে এই কারিগরি সমস্যাটি কীভাবে সবচেয়ে দ্রুত সমাধান করা যেতে পারে?',
      'Wie',
      'könnte',
      'man dieses technische Problem',
      'lösen?',
    ),
  ],
  exercises: [
    makeExercise(
      'konj2-01',
      'fillBlank',
      'ভদ্র অনুরোধের ক্ষেত্রে „Sie“-র সাথে সঠিক Konjunktiv II রূপ বাছুন।',
      'Entschuldigung, ___ Sie mir bitte sagen, wie spät es ist?',
      'könnten',
      'ভদ্রভাবে অনুরোধ করতে können-এর Konjunktiv II রূপ könnten Sie bitte ব্যবহৃত হয়। konnte হলো অতীত কাল, আর können সরাসরি বর্তমান।',
      'For a polite request with Sie, the Konjunktiv II form is könnten (not the past tense konnte).',
      { choices: ['könnten', 'konnte', 'können'] },
    ),
    makeExercise(
      'konj2-02',
      'fillBlank',
      'রেস্তোরাঁয় ভদ্রভাবে কিছু চাওয়ার সঠিক ফর্মুলা বেছে নিন।',
      'Guten Tag, ich ___ gerne eine Tasse Kaffee und ein Wasser.',
      'hätte',
      'রেস্তোরাঁয় অর্ডার করতে সবসময় Ich hätte gern... ব্যবহৃত হয়। habe বাস্তব বর্তমান এবং wollte কম মার্জিত।',
      'To order politely in a restaurant or café, the standard German idiom is Ich hätte gern.',
      { choices: ['hätte', 'habe', 'wollte'] },
    ),
    makeExercise(
      'konj2-03',
      'fillBlank',
      'কোথাও থাকার ইচ্ছা (sein) প্রকাশে কর্তা „ich“-এর সাথে সঠিক রূপ বাছুন।',
      'Es ist so kalt hier. Ich ___ jetzt so gern am warmen Strand.',
      'wäre',
      'sein ক্রিয়ার Konjunktiv II হলো wäre (Ich wäre gern... = আমি থাকতে পারলে খুশি হতাম)। würde sein ব্যাকরণগতভাবে অপ্রচলিত।',
      'The Konjunktiv II of sein for ich is wäre (Germans avoid saying würde sein).',
      { choices: ['wäre', 'war', 'würde sein'] },
    ),
    makeExercise(
      'konj2-04',
      'fillBlank',
      'সাধারণ ক্রিয়া (helfen)-র সাথে ভদ্র অনুরোধের সঠিক রূপ বেছে নিন।',
      '___ du mir bitte kurz bei dieser schweren Aufgabe helfen?',
      'Würdest',
      'helfen-এর সাথে ভদ্র অনুরোধ তৈরি করতে du-এর সাথে Würdest du bitte helfen? ব্যবহৃত হয়। Wirst ভবিষ্যৎ কাল নির্দেশ করে।',
      'To make a polite request with an action verb (helfen) for du, use Würdest du bitte... helfen?.',
      { choices: ['Würdest', 'Wirst', 'Wärst'] },
    ),
    makeExercise(
      'konj2-05',
      'fillBlank',
      'কাউকে ভালো পরামর্শ (Ratschlag) দেওয়ার জন্য সঠিক রূপ বেছে নিন।',
      'Du siehst sehr müde aus. Du ___ heute früher schlafen gehen.',
      'solltest',
      'পরামর্শ দিতে সবসময় sollte / solltest ব্যবহৃত হয়: Du solltest... gehen। musst বাধ্যবাধকতা বোঝায়, পরামর্শ নয়।',
      'To give well-meaning advice, German uses sollte/solltest (You should).',
      { choices: ['solltest', 'musst', 'sollst'] },
    ),
    makeExercise(
      'konj2-06',
      'transform',
      'কড়া আদেশসূচক বাক্যটিকে অত্যন্ত ভদ্র Konjunktiv II অনুরোধে রূপান্তর করুন।',
      'Imperativ: „Schließen Sie das Fenster!“ → Höfliche Bitte mit „könnten“',
      'Könnten Sie bitte das Fenster schließen?',
      'ভদ্র অনুরোধের সূত্র: Könnten Sie bitte + Objekt + Infinitiv am Ende (schließen)। বাকি অপশনগুলোতে ক্রিয়ার অবস্থান বা রূপ ভুল।',
      'Forming a polite request: Könnten Sie bitte + object + infinitive at the end.',
      {
        choices: [
          'Könnten Sie bitte das Fenster schließen?',
          'Könnten Sie das Fenster schließen bitte?',
          'Konnten Sie bitte das Fenster schließen?',
        ],
      },
    ),
    makeExercise(
      'konj2-07',
      'transform',
      'Goethe পরীক্ষার সবচেয়ে বড় ভুলটি সংশোধন করুন: „Gestern könnte ich leider nicht kommen.“',
      'Korrigieren Sie den Satz: „Gestern könnte ich leider nicht kommen.“',
      'Gestern konnte ich leider nicht kommen.',
      'গতকাল (অতীত কাল) বোঝাতে Konjunktiv II (könnte) নয়, Präteritum (konnte — Umlaut ছাড়া) ব্যবহার করতে হবে।',
      'For factual past events (Gestern), use the Präteritum konnte without umlaut, not the Konjunktiv II könnte.',
      {
        choices: [
          'Gestern konnte ich leider nicht kommen.',
          'Gestern kann ich leider nicht kommen.',
          'Gestern würde ich leider nicht kommen.',
        ],
      },
    ),
    makeExercise(
      'konj2-08',
      'transform',
      'অবাস্তব ইচ্ছা বোঝাতে নিচের কোন বাক্যটি ব্যাকরণগতভাবে সম্পূর্ণ সঠিক?',
      'Welcher Satz drückt einen Wunsch grammatisch völlig richtig aus?',
      'Wenn ich mehr Zeit hätte, würde ich jeden Tag Sport machen.',
      'wenn-যুক্ত অংশে hätte শেষে বসে এবং মূল অংশে würde + Infinitiv (machen) নিয়ম মেনে গঠিত হয়েছে।',
      'Condition with hätte in subordinate clause pairs correctly with würde + infinitive in the main clause.',
      {
        choices: [
          'Wenn ich mehr Zeit hätte, würde ich jeden Tag Sport machen.',
          'Wenn ich mehr Zeit habe, würde ich jeden Tag Sport machen.',
          'Wenn ich mehr Zeit hätte, mache ich jeden Tag Sport.',
        ],
      },
    ),
    makeExercise(
      'konj2-09',
      'wordOrder',
      '„Könnten Sie“ দিয়ে শুরু করে ভদ্র অনুরোধটি সাজান।',
      'Start with „Könnten Sie“.',
      'Könnten Sie das bitte noch einmal wiederholen?',
      'Könnten Sie (Pos 1 ও 2) → das bitte noch einmal → Infinitiv wiederholen? (Ende)।',
      'Put Könnten Sie first, followed by das bitte noch einmal, and infinitive wiederholen? at the end.',
      { tokens: ['wiederholen?', 'bitte noch einmal', 'Könnten Sie', 'das'] },
    ),
    makeExercise(
      'konj2-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে সঠিক ইচ্ছাসূচক Konjunktiv II বাক্য তৈরি করুন।',
      'Make a wish sentence with „hätte gern“.',
      'Ich hätte gern ein Glas frisches Wasser.',
      'Ich (Pos 1) → hätte gern (Pos 2) → ein Glas frisches Wasser (Akkusativ-Objekt)।',
      'Place Ich first, verb phrase hätte gern second, and ein Glas frisches Wasser at the end.',
      { tokens: ['ein Glas', 'Ich', 'hätte gern', 'frisches Wasser.'] },
    ),
  ],
}

const a2Kapitel27: GrammarRule = {
  id: 'a2-kapitel-27-infinitiv-mit-zu',
  level: 'A2',
  chapter: 'Kapitel 27',
  category: 'Satzbau & Syntax',
  titleDe: 'Infinitiv mit „zu“ (Es ist wichtig, ... zu lernen / Ich habe vor, ... zu machen)',
  titleBn: 'অধ্যায় ২৭: „zu“ সহ ক্রিয়ার মূল রূপ — Infinitiv mit „zu“',
  titleEn: 'Infinitive Clauses with „zu“ (Structure, Triggers & Separable Verbs)',
  formula:
    'Hauptsatz, (Komma) ... + zu + Infinitiv (Ende) | Trennbare Verben: Präfix + zu + Stamm + -en (einzukaufen, aufzustehen)',
  explanationBn: `জার্মান ভাষায় যখন দুটি কাজকে এক বাক্যে জোড়া লাগানো হয় এবং উভয় কাজের কর্তা একই ব্যক্তি হন, তখন দ্বিতীয় বাক্যটিকে নতুন করে কর্তা না দিয়ে সরাসরি **„zu + Infinitiv“** দিয়ে সংক্ষেপ ও অত্যন্ত প্রাতিষ্ঠানিক রূপ দেওয়া যায়!
যেমন: *Es ist wichtig, dass man Deutsch lernt.*-এর চেয়ে অনেক বেশি প্রাকৃতিক হলো: ***Es ist wichtig, Deutsch zu lernen.***

**১. Infinitiv mit „zu“ কখন বসে? (৩টি প্রধান চালিকাশক্তি বা Triggers):**

- **চালিকাশক্তি ১: „Es ist + Adjektiv“ (মূল্যায়ন বা অভিমত)**
  - *Es ist **wichtig**, jeden Tag Vokabeln **zu wiederholen**.* (প্রতিদিন শব্দার্থ রিভিশন দেওয়া জরুরি।)
  - *Es ist **verboten**, hier **zu rauchen**.* (এখানে ধূমপান করা নিষেধ।)
  - *Es ist **schön**, dich wieder **zu sehen**.* (তোমাকে আবার দেখতে পেয়ে ভালো লাগছে।)
  - *Es ist **schwer / leicht / gesund / interessant**, ...*

- **চালিকাশক্তি ২: „Nomen + haben“ (সুযোগ, ইচ্ছা, সময় বা ভয় থাকা)**
  - *Ich habe **Zeit**, dir **zu helfen**.* (তোমাকে সাহায্য করার সময় আমার আছে।)
  - *Wir haben große **Lust**, ins Kino **zu gehen**.* (সিনেমায় যাওয়ার দারুণ ইচ্ছা আমাদের আছে।)
  - *Er hat **Angst**, Fehler **zu machen**.* (ভুল করার ভয় তার আছে।)
  - *Ich habe die **Absicht / kein Geld**, ...*

- **চালিকাশক্তি ৩: নির্দিষ্ট কিছু ক্রিয়া (Verben mit Infinitivsatz)**
  - **vorhaben:** *Ich habe vor, nach Deutschland **zu reisen**.* (পরিকল্পনা করা)
  - **anfangen / beginnen:** *Er fängt an, die Grammatik **zu verstehen**.* (শুরু করা)
  - **aufhören:** *Hör bitte auf, so laut **zu sprechen**!* (বন্ধ করা)
  - **vergessen:** *Vergiss nicht, die Milch **zu kaufen**!* (ভুলে যাওয়া)
  - **versuchen:** *Ich versuche, pünktlich **zu sein**.* (চেষ্টা করা)
  - **planen / hoffen / versprechen:** *Ich hoffe, die Prüfung **zu bestehen**.*

**২. বিচ্ছেদ্য ক্রিয়া (Trennbare Verben) এবং „zu“-এর স্যান্ডউইচ নিয়ম:**
যদি ক্রিয়াটি বিচ্ছেদ্য হয় (*einkaufen, aufstehen, anrufen, mitbringen*), তবে **zu** ঠিক উপসর্গ এবং মূল ধাতুর মাঝখানে স্যান্ডউইচের মতো ঢুকে যায় এবং শব্দটি একসাথে লেখা হয়:
- *ein + zu + kaufen* → **einzukaufen**
- *auf + zu + stehen* → **aufzustehen**
- *an + zu + rufen* → **anzurufen**
- *mit + zu + bringen* → **mitzubringen**

**৩. সবচেয়ে বড় নিয়ম — কখন „zu“ সম্পূর্ণ নিষিদ্ধ? (৩টি নো-গো জোন!):**
নিচের তিন ক্ষেত্রে কখনোই **zu** বসবে না (Goethe পরীক্ষায় এটিতে সবচেয়ে বেশি নম্বর কাটা যায়):
১. **সকল Modalverben:** *können, müssen, wollen, dürfen, sollen, möchten* (*Ich muss Deutsch lernen*, কখনোই *zu lernen* নয়!)।
২. **চলাচলের ক্রিয়া (Verben der Bewegung):** *gehen, fahren, kommen* (*Ich gehe schlafen / Er fährt einkaufen*)।
৩. **ইন্দ্রিয় ও সাহায্যকারী ক্রিয়া:** *sehen, hören, lassen, bleiben* (*Ich sehe ihn kommen* / *Er bleibt sitzen*)।`,
  explanationEn:
    'An infinitive clause with zu (Infinitiv mit zu) connects a secondary action to the main clause without restating the subject. It is introduced after a comma, with zu directly preceding the infinitive at the very end of the clause. There are three primary triggers: (1) Impersonal adjective expressions (Es ist wichtig/schön/verboten/schwer, ... zu machen); (2) Fixed noun + haben expressions (Lust/Zeit/Angst/die Absicht haben, ... zu tun); and (3) Governing verbs of planning, starting, trying, and promising (vorhaben, anfangen, aufhören, vergessen, versuchen, planen, hoffen). With separable verbs, -zu- is inserted directly between the prefix and the stem as a single written word (aufzustehen, einzukaufen). Never use zu with modal verbs (müssen, können, wollen), verbs of motion (gehen, fahren), or verbs of perception (sehen, hören).',
  tables: [
    {
      title: 'Infinitiv mit „zu“-এর ৩টি প্রধান চালিকাশক্তি ও বিচ্ছেদ্য ক্রিয়া ছক',
      headers: ['ধরন (Kategorie)', 'মূল বাক্যের শুরু (Hauptsatz)', 'Infinitiv-অংশ (zu am Ende)', 'বাংলা অর্থ'],
      rows: [
        ['১. Es ist + Adjektiv', 'Es ist wichtig / gesund,', 'viel Wasser zu trinken.', 'বেশি পানি পান করা গুরুত্বপূর্ণ / স্বাস্থ্যকর।'],
        ['১. Es ist + Adjektiv', 'Es ist streng verboten,', 'hier Fotos zu machen.', 'এখানে ছবি তোলা কঠোরভাবে নিষিদ্ধ।'],
        ['২. Nomen + haben', 'Ich habe heute keine Zeit,', 'dich vom Bahnhof abzuholen.', 'তোমাকে স্টেশন থেকে আনার সময় আজ আমার নেই।'],
        ['২. Nomen + haben', 'Hast du Lust,', 'heute Abend Pizza zu essen?', 'আজ সন্ধ্যায় পিৎজা খাওয়ার ইচ্ছা আছে কি?'],
        ['৩. bestimmte Verben', 'Ich habe fest vor,', 'die B1-Prüfung zu bestehen.', 'আমার বি১ পরীক্ষায় পাস করার দৃঢ় পরিকল্পনা আছে।'],
        ['৩. bestimmte Verben', 'Er hat ganz vergessen,', 'seine Mutter anzurufen.', 'সে তার মাকে ফোন করার কথা একদম ভুলে গেছে।'],
        ['স্যান্ডউইচ (Trennbar)', 'Präfix + zu + Stamm + -en', 'aufzustehen / einzukaufen', 'মাঝখানে zu ঢুকে এক শব্দে লেখা হয়'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (Infinitiv mit „zu“-এর অবস্থান)',
      headers: ['Satztyp', 'Hauptsatz (Pos 1 + Pos 2)', 'Mitte / Ergänzung', 'Ende des Infinitivsatzes (zu + Verb)'],
      rows: [
        ['হ্যাঁ-বোধক (Adjektiv)', 'Es ist wirklich wichtig,', 'jeden Tag neue Wörter', 'zu wiederholen.'],
        ['হ্যাঁ-বোধক (Trennbar: vorhaben)', 'Ich habe fest vor,', 'am Wochenende meine Oma', 'zu besuchen.'],
        ['না-বোধক (keine Zeit haben)', 'Er hat leider keine Zeit,', 'uns bei dem Umzug', 'zu helfen.'],
        ['হ্যাঁ-না প্রশ্ন (Lust haben)', 'Hast du heute Lust,', 'zusammen ins Kino', 'zu gehen?'],
        ['W-প্রশ্ন (Warum schwer)', 'Warum ist es so schwer,', 'jeden Morgen früh', 'aufzustehen?'],
        ['Nebensatz-এ (weil + vorhaben)', '..., weil ich vorhabe,', 'bald nach Deutschland', 'zu fliegen.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'স্যান্ডউইচ বানান নিয়ম: বিচ্ছেদ্য ক্রিয়ায় zu মাঝখানে বসে এবং পুরোটা এক শব্দ হিসেবে জোড়া লেগে থাকে: *einzukaufen* (আলাদা করে *ein zu kaufen* লেখা ভুল!)।',
    'কমা দেওয়া বাধ্যতামূলক: মূল বাক্য ও Infinitivsatz-এর মাঝখানে একটি কমা (,) বসানো আধুনিক প্রমিত জার্মানে স্ট্যান্ডার্ড নিয়ম।',
    'মোডাল ভার্বে zu সম্পূর্ণ নিষিদ্ধ: *Ich muss lernen* (সঠিক) ↔ *Ich muss zu lernen* (চরম ভুল!)। মোডাল ভার্ব দেখলে কখনোই zu বসাবেন না।',
    'dass বনাম Infinitiv mit zu: দুই বাক্যের কর্তা এক হলে Infinitiv mit zu বেশি মার্জিত (*Ich hoffe, dass ich die Prüfung bestehe* → *Ich hoffe, die Prüfung zu bestehen*)। কিন্তু কর্তা ভিন্ন হলে অবশ্যই dass ব্যবহার করতে হবে (*Ich hoffe, dass du kommst*)।',
  ],
  examTrapsBn: [
    'ভুল #১ (মোডাল ভার্বের সাথে zu ব্যবহার করা): ভুল: Ich will nach Berlin zu fahren. / Wir müssen viel zu arbeiten. | কেন ভুল হয়: ইংরেজি "I want to go" দেখে to-এর অনুবাদ হিসেবে zu বসানো। মোডাল ভার্বে zu সম্পূর্ণ নিষিদ্ধ! | সঠিক: Ich will nach Berlin fahren. / Wir müssen viel arbeiten.',
    'ভুল #২ (বিচ্ছেদ্য ক্রিয়ায় zu সামনে রাখা বা আলাদা লেখা): ভুল: zu anrufen / zu aufstehen / an zu rufen | কেন ভুল হয়: স্যান্ডউইচ নিয়ম না জানা। | সঠিক: anzurufen / aufzustehen (মাঝখানে zu এবং এক শব্দে)।',
    'ভুল #৩ (zu-কে বাক্যের শুরুতে বা মাঝে রাখা): ভুল: Ich habe Zeit zu dir helfen. | কেন ভুল হয়: zu + Infinitiv সবসময় বাক্যের একদম শেষে (Ende) একসাথে বসে! | সঠিক: Ich habe Zeit, dir zu helfen.',
    'ভুল #৪ (কর্তা ভিন্ন হওয়া সত্ত্বেও zu ব্যবহার করা): ভুল: Ich möchte, dir zu kommen. | কেন ভুল হয়: আমি চাই তুমি আসো—এখানে কর্তা দুইজন (আমি ও তুমি)। কর্তা ভিন্ন হলে Infinitivsatz হয় না, dass-Satz লাগবে! | সঠিক: Ich möchte, dass du kommst.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Es ist sehr wichtig, jeden Tag mindestens zwanzig neue Vokabeln gründlich zu wiederholen.',
      'এস ইস্ট জেয়ার ভিখটিখ, ইয়েডেন টাগ মিন্ডেস্টেন্স ৎসভানৎসিখ নয়ে ভোকাবেন গ্র্যূন্টলিখ ৎসু ভিডারহোলেন।',
      'It is very important to revise at least twenty new vocabulary words thoroughly every day.',
      'প্রতিদিন অন্তত বিশটি নতুন শব্দার্থ পুঙ্খানুপুঙ্খভাবে রিভিশন দেওয়া অত্যন্ত জরুরি।',
      'Es ist sehr wichtig,',
      'jeden Tag neue Vokabeln',
      'gründlich',
      'zu wiederholen.',
    ),
    makeExample(
      'affirmative',
      'Ich habe fest vor, am kommenden Wochenende meine Großeltern auf dem Land zu besuchen.',
      'ইখ হাবে ফেস্ট ফোর, আম কমেন্ডেন ভখেনএন্ডে মাইনে গ্রোসএলটার্ন আউফ ডেম লান্ট ৎসু বেজুখেন।',
      'I firmly intend to visit my grandparents in the countryside this coming weekend.',
      'আগামী সপ্তাহান্তে গ্রামে আমার দাদা-দাদিকে দেখতে যাওয়ার দৃঢ় পরিকল্পনা আমার আছে।',
      'Ich habe fest vor,',
      'am kommenden Wochenende meine Großeltern',
      'auf dem Land',
      'zu besuchen.',
    ),
    makeExample(
      'affirmative',
      'Wir haben große Lust, heute Abend zusammen in der Stadt eine Pizza essen zu gehen.',
      'ভিয়ার হাবেন গ্রোসে লুস্ট, হয়টে আবেন্ট ৎসুজামেন ইন ডেয়ার শ্টাট আইনে পিৎসা এসেন ৎসু গেহেন।',
      'We really feel like going to eat a pizza together in the city tonight.',
      'আজ সন্ধ্যায় শহরে একসাথে একটি পিৎজা খেতে যাওয়ার দারুণ ইচ্ছা আমাদের আছে।',
      'Wir haben große Lust,',
      'heute Abend zusammen eine Pizza',
      'essen',
      'zu gehen.',
    ),
    makeExample(
      'affirmative',
      'Er hat endlich angefangen, seine unordentliche Wohnung nach dem Umzug gründlich aufzuräumen.',
      'এয়ার হাট এন্ডলিখ আনগেফাঙেন, জাইনে উনঅর্ডেন্টলিখ ভোনুং নাখ ডেম উমৎসুগ গ্র্যূন্টলিখ আউফৎসুরায়মেন।',
      'He has finally started to tidy up his messy apartment thoroughly after the move.',
      'বাড়ি বদলের পর সে অবশেষে তার অগোছালো অ্যাপার্টমেন্ট ভালোভাবে গোছাতে শুরু করেছে।',
      'Er hat endlich angefangen,',
      'seine unordentliche Wohnung',
      'gründlich',
      'aufzuräumen.',
    ),
    makeExample(
      'negative',
      'Ich habe heute Nachmittag leider überhaupt keine Zeit, dich vom Flughafen abzuholen.',
      'ইখ হাবে হয়টে নাখমিটটাগ লাইডার উবারহাউপট কাইনে ৎসাইট, ডিখ ফম ফ্লুগহাফেন আবৎসুহোলেন।',
      'Unfortunately, I have no time at all this afternoon to pick you up from the airport.',
      'দুঃখজনকভাবে আজ বিকেলে তোমাকে বিমানবন্দর থেকে রিসিভ করার মতো সময় আমার একেবারেই নেই।',
      'Ich habe leider keine Zeit,',
      'dich heute Nachmittag vom Flughafen',
      '',
      'abzuholen.',
    ),
    makeExample(
      'negative',
      'Es ist in diesem Raum streng verboten, während der Prüfung mit dem Handy zu telefonieren.',
      'এস ইস্ট ইন ডিজেম রাউম শ্ট্রেং ফেয়ারবোতেন, ভেরেন্ট ডেয়ার প্র্যুফুং মিট ডেম হ্যান্ডি ৎসু টেলিফনিয়ারেন।',
      'It is strictly forbidden in this room to make phone calls with a mobile phone during the exam.',
      'পরীক্ষার সময় এই কক্ষের ভেতর মোবাইল ফোনে কথা বলা কঠোরভাবে নিষিদ্ধ।',
      'Es ist streng verboten,',
      'während der Prüfung mit dem Handy',
      '',
      'zu telefonieren.',
    ),
    makeExample(
      'negative',
      'Sie hat überhaupt keine Angst davor, vor vielen fremden Menschen eine Rede zu halten.',
      'জি হাট উবারহাউপট কাইনে আংস্ট ডাভোর, ফোর ফিলে ফ্রেমডেন মেনশেন আইনে রেড ৎসু হাল্টেন।',
      'She has no fear at all of giving a speech in front of many strange people.',
      'অনেক অপরিচিত মানুষের সামনে বক্তব্য দেওয়ার বিন্দুমাত্র ভয় তার নেই।',
      'Sie hat keine Angst davor,',
      'vor vielen fremden Menschen eine Rede',
      '',
      'zu halten.',
    ),
    makeExample(
      'negative',
      'Wir haben in diesem Jahr nicht vor, im Sommer wieder weit weg in den Urlaub zu fliegen.',
      'ভিয়ার হাবেন ইন ডিজেম ইয়ার নিখট ফোর, ইম জমার ভিডার ভাইট ভেগ ইন ডেন উরলাউব ৎসু ফ্লিগেন।',
      'We do not intend to fly far away on vacation again in the summer this year.',
      'এই বছর গ্রীষ্মে আবার দূরে কোথাও অবকাশ যাপনে উড়ে যাওয়ার পরিকল্পনা আমাদের নেই।',
      'Wir haben nicht vor,',
      'im Sommer weit weg in den Urlaub',
      '',
      'zu fliegen.',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du Lust, heute Abend nach der Arbeit mit mir ins italienische Restaurant zu gehen?',
      'হাস্ট দু লুস্ট, হয়টে আবেন্ট নাখ ডেয়ার আরবাইট মিট মিয়ার ইন্স ইতালিএনিশে রেস্তোরাঁ ৎসু গেহেন?',
      'Do you feel like going to the Italian restaurant with me tonight after work?',
      'কাজের পর আজ সন্ধ্যায় আমার সাথে ইতালীয় রেস্তোরাঁয় যাওয়ার কোনো ইচ্ছা আছে কি?',
      'Hast du Lust,',
      'heute Abend mit mir ins Restaurant',
      '',
      'zu gehen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Ist es hier im Stadtzentrum eigentlich erlaubt, sein Fahrrad direkt vor dem Laden abzustellen?',
      'ইস্ট এস হিয়ার ইম শ্টাটৎসেন্ট্রুম আইগেন্টলিখ এয়ারলাউবট, জাইন ফাররাট ডিরেক্ট ফোর ডেম লাডেন আবৎসুশ্টেলেন?',
      'Is it actually allowed here in the city center to park one bicycle right in front of the shop?',
      'শহরের কেন্দ্রের এখানে দোকানের ঠিক সামনে নিজের সাইকেল রাখা কি আসলে অনুমোদিত?',
      'Ist es erlaubt,',
      'sein Fahrrad direkt vor dem Laden',
      '',
      'abzustellen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du heute Morgen wieder vergessen, die Haustür vor dem Verlassen abzuschließen?',
      'হাস্ট দু হয়টে মর্গেন ভিডার ফেয়ারগেসেন, ডি হাউসট্যুয়ার ফোর ডেম ফেয়ারলাসেন আবৎসুশ্লিসেন?',
      'Did you forget again this morning to lock the front door before leaving?',
      'বেরোনোর আগে সদর দরজায় তালা দেওয়ার কথা কি আজ সকালে তুমি আবারও ভুলে গেছ?',
      'Hast du vergessen,',
      'die Haustür vor dem Verlassen',
      '',
      'abzuschließen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Planst du fest, im nächsten Frühling für deine IT-Ausbildung nach Deutschland zu ziehen?',
      'প্লানস্ট দু ফেস্ট, ইম নেখসটেন ফ্র্যূলিং ফ্যুয়ার ডাইনে ই-টে-আউসবিল্ডুং নাখ ডয়চলান্ট ৎসু ৎসিহেন?',
      'Are you firmly planning to move to Germany next spring for your IT apprenticeship?',
      'তোমার আইটি আউসবিল্ডুঙের জন্য আগামী বসন্তে জার্মানিতে পাড়ি জমানোর পাকা পরিকল্পনা করছ কি?',
      'Planst du,',
      'im nächsten Frühling nach Deutschland',
      '',
      'zu ziehen?',
    ),
    makeExample(
      'wQuestion',
      'Warum ist es für viele Anfänger so schwer, jeden Morgen pünktlich um sechs Uhr aufzustehen?',
      'ভারুম ইস্ট এস ফ্যুয়ার ফিলে আনফেঙ্গার জো শ্ভেয়ার, ইয়েডেন মর্গেন প্যুংকটলিখ উম জেকস উয়ার আউফৎসুশ্টেহেন?',
      'Why is it so difficult for many beginners to get up punctually at six every morning?',
      'প্রতিদিন সকালে ঘড়ির কাঁটায় কাঁটায় ছয়টায় ঘুম থেকে ওঠা অনেক নতুনদের জন্য এত কঠিন কেন?',
      'Warum ist es schwer,',
      'jeden Morgen pünktlich um sechs Uhr',
      '',
      'aufzustehen?',
    ),
    makeExample(
      'wQuestion',
      'Was planst du eigentlich, nach dem erfolgreichen Abschluss deines B1-Kurses zu machen?',
      'ভাস প্লানস্ট দু আইগেন্টলিখ, নাখ ডেম এয়ারফল্গ্রাইখেন আবশ্লুস ডাইনেস বে-আইন্স-কুর্সেস ৎসু মাখেন?',
      'What are you actually planning to do after the successful completion of your B1 course?',
      'তোমার বি১ কোর্স সফলভাবে সম্পন্ন করার পর আসলে তুমি কী করার পরিকল্পনা করছ?',
      'Was planst du,',
      'nach dem Abschluss deines B1-Kurses',
      '',
      'zu machen?',
    ),
    makeExample(
      'wQuestion',
      'Wie schaffst du es eigentlich immer, vor schweren Prüfungen so vollkommen ruhig zu bleiben?',
      'ভি শাফস্ট দু এস আইগেন্টলিখ ইমার, ফোর শ্ভেরেন প্র্যুফুঙেন জো ফলকমেন রুহিখ ৎসু ব্লাইবেন?',
      'How do you actually always manage to stay so completely calm before difficult exams?',
      'কঠিন পরীক্ষার আগেও সবসময় এমন পুরোপুরি শান্ত থাকতে তুমি আসলে কীভাবে সক্ষম হও?',
      'Wie schaffst du es,',
      'vor schweren Prüfungen so ruhig',
      '',
      'zu bleiben?',
    ),
  ],
  exercises: [
    makeExercise(
      'infzu-01',
      'fillBlank',
      '„Es ist wichtig“-এর পর সাধারণ ক্রিয়ার সঠিক Infinitiv mit „zu“ রূপ বাছুন।',
      'Es ist sehr wichtig, jeden Tag deutsche Grammatik ___ (lernen).',
      'zu lernen',
      'Es ist wichtig চালিকাশক্তি হিসেবে zu + Infinitiv দাবি করে: zu lernen। zu gelernt বা lernen এখানে ভুল।',
      'The impersonal expression Es ist wichtig requires an infinitive clause with zu: zu lernen.',
      { choices: ['zu lernen', 'lernen', 'zu gelernt'] },
    ),
    makeExercise(
      'infzu-02',
      'fillBlank',
      'বিচ্ছেদ্য ক্রিয়া „einkaufen“-এর সঠিক স্যান্ডউইচ রূপটি বেছে নিন।',
      'Ich habe heute leider keine Zeit, im Supermarkt ___ (einkaufen).',
      'einzukaufen',
      'বিচ্ছেদ্য ক্রিয়ায় zu উপসর্গ ও ধাতুর মাঝখানে ঢুকে এক শব্দে লেখা হয়: ein + zu + kaufen = einzukaufen। zu einkaufen ভুল।',
      'Separable verbs insert -zu- between prefix and stem as a single written word: einzukaufen.',
      { choices: ['einzukaufen', 'zu einkaufen', 'einkaufenzu'] },
    ),
    makeExercise(
      'infzu-03',
      'fillBlank',
      'বিচ্ছেদ্য ক্রিয়া „anrufen“-এর সঠিক স্যান্ডউইচ রূপ বেছে শূন্যস্থান পূরণ করুন।',
      'Vergiss bitte nicht, deine Mutter heute Abend ___ (anrufen)!',
      'anzurufen',
      'vergessen-এর পর Infinitiv mit zu বসে এবং anrufen বিচ্ছেদ্য হওয়ায় স্যান্ডউইচ হয়ে anzurufen হবে।',
      'After vergessen, separable anrufen inserts -zu- into the middle: anzurufen.',
      { choices: ['anzurufen', 'zu anrufen', 'angerufen zu'] },
    ),
    makeExercise(
      'infzu-04',
      'fillBlank',
      'সাবধান! মোডাল ভার্ব থাকলে কি „zu“ বসবে?',
      'Ich muss heute Abend noch sehr viel für die morgige Prüfung ___ (lernen).',
      'lernen',
      'সবচেয়ে বড় নো-গো জোন! Modalverb (muss) থাকলে zu সম্পূর্ণ নিষিদ্ধ—সরাসরি Infinitiv lernen বসবে! zu lernen লিখলে সরাসরি নম্বর কাটা যায়।',
      'Modal verbs (müssen) strictly prohibit the use of zu; they require a bare infinitive: lernen.',
      { choices: ['lernen', 'zu lernen', 'gelernt'] },
    ),
    makeExercise(
      'infzu-05',
      'fillBlank',
      '„Lust haben“-এর পর সঠিক রূপ বেছে নিন।',
      'Hast du Lust, heute Abend zusammen eine Pizza ___ (essen)?',
      'zu essen',
      'Lust haben একটি Nomen + haben চালিকাশক্তি, তাই zu + Infinitiv (zu essen) বসবে।',
      'The noun expression Lust haben governs an infinitive with zu: zu essen.',
      { choices: ['zu essen', 'essen', 'gegessen zu'] },
    ),
    makeExercise(
      'infzu-06',
      'transform',
      '„dass“-যুক্ত বাক্যটিকে মার্জিত „Infinitiv mit zu“-তে রূপান্তর করুন।',
      'Umformen: „Ich hoffe, dass ich die Prüfung bestehe.“ → mit „zu“',
      'Ich hoffe, die Prüfung zu bestehen.',
      'উভয় বাক্যের কর্তা এক (ich), তাই dass এবং দ্বিতীয় ich তুলে দিয়ে সরাসরি zu bestehen লেখা যায়: Ich hoffe, die Prüfung zu bestehen।',
      'When subjects of both clauses are identical, replace the dass-clause with an elegant infinitive clause: zu bestehen.',
      {
        choices: [
          'Ich hoffe, die Prüfung zu bestehen.',
          'Ich hoffe, die Prüfung zu bestanden.',
          'Ich hoffe, dass die Prüfung zu bestehen.',
        ],
      },
    ),
    makeExercise(
      'infzu-07',
      'transform',
      'Goethe পরীক্ষার মারাত্মক মোডাল ভুলটি সংশোধন করুন: „Ich will heute nach Hause zu gehen.“',
      'Korrigieren Sie: „Ich will heute nach Hause zu gehen.“',
      'Ich will heute nach Hause gehen.',
      'wollen একটি মোডাল ভার্ব, তাই এর সাথে কখনোই zu বসবে না: Ich will heute nach Hause gehen।',
      'Modal verbs like wollen never take zu; use the bare infinitive gehen.',
      {
        choices: [
          'Ich will heute nach Hause gehen.',
          'Ich will heute nach Hause zu gegangen.',
          'Ich habe Lust heute nach Hause gehen.',
        ],
      },
    ),
    makeExercise(
      'infzu-08',
      'transform',
      'বিচ্ছেদ্য ক্রিয়ার স্যান্ডউইচ বানান অনুযায়ী সঠিক বাক্যটি বেছে নিন।',
      'Welcher Satz mit „aufstehen“ ist grammatisch völlig richtig?',
      'Es ist schwer, jeden Morgen um fünf Uhr aufzustehen.',
      'বিচ্ছেদ্য ক্রিয়ায় zu মাঝখানে ঢুকে এক শব্দে aufzustehen হয়। zu aufstehen বা auf stehen zu লেখা ভুল।',
      'Separable verbs insert -zu- as an infix: aufzustehen.',
      {
        choices: [
          'Es ist schwer, jeden Morgen um fünf Uhr aufzustehen.',
          'Es ist schwer, jeden Morgen um fünf Uhr zu aufstehen.',
          'Es ist schwer, jeden Morgen um fünf Uhr auf stehen zu.',
        ],
      },
    ),
    makeExercise(
      'infzu-09',
      'wordOrder',
      '„Ich habe vor,“ দিয়ে শুরু করে সঠিক বাক্য তৈরি করুন।',
      'Start with „Ich habe vor,“.',
      'Ich habe vor, im Sommer nach Berlin zu reisen.',
      'Ich habe vor, (Hauptsatz) → im Sommer nach Berlin → zu reisen. (zu + Infinitiv am Ende)।',
      'Put Ich habe vor, first, followed by im Sommer nach Berlin, and zu reisen at the end.',
      { tokens: ['zu reisen.', 'nach Berlin', 'Ich habe vor,', 'im Sommer'] },
    ),
    makeExercise(
      'infzu-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে সঠিক না-বোধক Infinitivsatz তৈরি করুন।',
      'Make a sentence with „Es ist verboten,“.',
      'Es ist verboten, hier im Gebäude zu rauchen.',
      'Es ist verboten, (Hauptsatz) → hier im Gebäude → zu rauchen. (zu + Infinitiv am Ende)।',
      'Place Es ist verboten, first, followed by hier im Gebäude, and zu rauchen at the end.',
      { tokens: ['zu rauchen.', 'hier im Gebäude', 'Es ist verboten,'] },
    ),
  ],
}


// পরবর্তীতে এখানে a2Kapitel26 ও a2Kapitel27 যোগ হবে
export const a2Kapitel25_27: GrammarRule[] = [a2Kapitel25, a2Kapitel26, a2Kapitel27
    ]