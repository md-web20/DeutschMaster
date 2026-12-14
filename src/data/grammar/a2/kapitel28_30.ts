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

const a2Kapitel28: GrammarRule = {
  id: 'a2-kapitel-28-relativsaetze-nominativ-akkusativ',
  level: 'A2',
  chapter: 'Kapitel 28',
  category: 'Relativsätze & Pronomen',
  titleDe: 'Relativsätze Einstieg — Nominativ & Akkusativ (der, die, das, den)',
  titleBn: 'অধ্যায় ২৮: সম্পর্কসূচক বাক্য — Relativsätze (Nominativ ও Akkusativ)',
  titleEn: 'Relative Clauses — Nominativ & Akkusativ (der, die, das, den)',
  formula:
    'Hauptsatz [Bezugswort], (Komma) + Relativpronomen + Mitte + Verb (ENDE)! | Eingeschoben: Subjekt, [Relativsatz (Verb Ende)], Verb (Pos 2) + Rest.',
  explanationBn: `জার্মান ভাষায় কথা বলা ও লেখাকে সুন্দর, সাবলীল ও বড় বাক্যে রূপ দিতে **Relativsatz (সম্পর্কসূচক বাক্য)** সবচেয়ে গুরুত্বপূর্ণ ভূমিকা পালন করে। বাংলায় আমরা যেমন বলি: *"লোকটি, **যে** ওখানে দাঁড়িয়ে আছে..."* অথবা *"বইটি, **যা** আমি গতকাল কিনেছি..."*—জার্মানে ঠিক এই কাজটিই করে Relativsätze!

**A1-এর সাথে তুলনা (ভাঙা বাক্য থেকে আধুনিক জার্মান বাক্য):**
A1-এ আপনি দুটি ছোট ছোট আলাদা বাক্যে বলতেন:
- *Das ist ein Mann. Er wohnt in Berlin.* (এটি একটি লোক। সে বার্লিনে থাকে।)
A2-তে আপনি মাঝখানে একটি কমা দিয়ে এবং **Relativpronomen (যে / যা / যাকে)** বসিয়ে একটি পরিচ্ছন্ন বাক্য বানাবেন:
- *Das ist der Mann, **der** in Berlin **wohnt**.*

**১. Relativsatz-এর সোনার ৩টি নিয়ম:**
১. **কমা বাধ্যতামূলক:** মূল বাক্য (Hauptsatz) এবং Relativsatz-এর মাঝখানে একটি কমা (,) বসানো ১০০% বাধ্যতামূলক!
২. **Verb am Ende:** Relativsatz হলো একটি **Nebensatz**। তাই কমার পর Relativpronomen দিয়ে শুরু হওয়া বাক্যাংশের **সমাপিকা ক্রিয়াটি একদম বাক্যের শেষে (Ende)** চলে যাবে!
৩. **বিচ্ছেদ্য ক্রিয়া জোড়া লাগে:** অন্য সব Nebensatz-এর মতোই বিচ্ছেদ্য ক্রিয়া শেষে গিয়ে একসাথে জোড়া লেগে বসে (*den ich heute **anrufe***)।

**২. সঠিক Relativpronomen বাছার ২-ধাপের Decision Tree:**

অনেকেই না বুঝে আন্দাজে প্রোনাউন বসাতে গিয়ে ভুল করেন। নিজেকে মাত্র দুটি প্রশ্ন করুন:
- **ধাপ ১: লিঙ্গ ও বচন (Genus & Numerus) কোথা থেকে আসবে?**
  মূল বাক্যের যে বিশেষ্যটিকে (Bezugswort) নিয়ে কথা বলা হচ্ছে, প্রোনাউনের লিঙ্গ ও বচন হুবহু তার মতোই হবে!
  - বিশেষ্যটি কি পুংলিঙ্গ (*der Mann*), ক্লীবলিঙ্গ (*das Kind*), স্ত্রীলিঙ্গ (*die Frau*), নাকি বহুবচন (*die Leute*)?
- **ধাপ ২: কারক বা কেস (Kasus: Nominativ নাকি Akkusativ) কোথা থেকে আসবে?**
  Relativsatz-এর ভেতরের ক্রিয়াটির দিকে তাকান—সেই বাক্যাংশে এই প্রোনাউনটির ভূমিকা কী?
  - সে কি কাজটি নিজে করছে (কে করছে? = **Nominativ**)?
  - নাকি তাকে কেউ কিছু করছে (কাকে / কী করা হচ্ছে? = **Akkusativ**)?

**৩. রূপান্তর ছক (মহা-স্বস্তির খবর — সবই der/die/das!):**
Nominativ ও Akkusativ-এ Relativpronomen দেখতে হুবহু নির্দিষ্ট আর্টিকেল *der, die, das*-এর মতোই!
**পুরো ছকে মাত্র একটিমাত্র পরিবর্তন ঘটে: Akkusativ Maskulin-এ der বদলে „den“ হয়!**
- **Nominativ (যে / যা / যারা):**
  - পুংলিঙ্গ (der): *Der Mann, **der** dort steht...*
  - ক্লীবলিঙ্গ (das): *Das Kind, **das** dort spielt...*
  - স্ত্রীলিঙ্গ (die): *Die Frau, **die** dort lacht...*
  - বহুবচন (die): *Die Leute, **die** hier wohnen...*
- **Akkusativ (যাকে / যা / যাদেরকে):**
  - পুংলিঙ্গ (den!): *Der Mann, **den** ich gestern gesehen habe...* (শুধু der বদলে **den** হয়!)
  - ক্লীবলিঙ্গ (das): *Das Buch, **das** ich lese...*
  - স্ত্রীলিঙ্গ (die): *Die Tasche, **die** sie sucht...*
  - বহুবচন (die): *Die Freunde, **die** wir besuchen...*

**৪. মাঝখানে ঢুকে পড়া বাক্য (Eingeschobener Relativsatz):**
Relativsatz যদি মূল বাক্যের কর্তাকে (Subject) নিয়ে তথ্য দেয়, তবে সেটি মূল বাক্যের মাঝখানে ঢুকে পড়ে এবং তাকে দুই টুকরো করে দেয়:
- সূত্র: *[Subjekt], [Relativsatz (Verb Ende)], [Hauptsatz Verb (Pos 2)] + [Rest].*
- উদাহরণ: *Der Mann, der dort drüben steht, **heißt** Thomas.* (কমার ঠিক পরেই মূল বাক্যের সমাপিকা ক্রিয়া *heißt* বসেছে!)`,
  explanationEn:
    'A relative clause (Relativsatz) provides additional information about a preceding noun (Bezugswort) in the main clause. Because it functions as a subordinate clause (Nebensatz), it is set off by a comma and its conjugated verb must move to the very end (Ende). The correct relative pronoun is determined in two steps: (1) Its gender and number are dictated by the antecedent noun in the main clause; (2) Its case (Nominativ or Akkusativ) is dictated by its grammatical role inside the relative clause. In Nominativ and Akkusativ, German relative pronouns are identical to the definite articles (der, das, die, die). Only one single form changes: the masculine Akkusativ becomes "den" (e.g. Der Mann, den ich kenne). If the relative clause describes the subject of the main clause, it interrupts the main clause, and the main clause finite verb follows immediately after the closing comma.',
  tables: [
    {
      title: 'Relativpronomen মাস্টার ছক (Nominativ ও Akkusativ)',
      headers: ['Kasus (কারক)', 'Maskulin (der)', 'Neutrum (das)', 'Feminin (die)', 'Plural (die)'],
      rows: [
        ['Nominativ (যে / যা / যারা)', 'der (Der Mann, der kommt...)', 'das (Das Auto, das fährt...)', 'die (Die Frau, die hilft...)', 'die (Die Leute, die hier sind...)'],
        ['Akkusativ (যাকে / যা / যাদের)', 'den! (Der Mann, den ich sehe...)', 'das (Das Auto, das ich kaufe...)', 'die (Die Frau, die ich kenne...)', 'die (Die Leute, die wir treffen...)'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (Relativsatz-এ ক্রিয়া শেষে যাওয়া)',
      headers: ['Satztyp', 'Hauptsatz (Bezugswort)', 'Relativpronomen (Pos 1 des NS)', 'Mitte des Relativsatzes', 'Ende (Verb des NS)'],
      rows: [
        ['হ্যাঁ-বোধক (Nom. Masc. der)', 'Das ist der neue Lehrer,', 'der', 'uns heute Deutsch', 'unterrichtet.'],
        ['হ্যাঁ-বোধক (Akk. Masc. den)', 'Ich kenne den netten Mann,', 'den', 'du gestern im Café', 'getroffen hast.'],
        ['না-বোধক (Nom. Plural die)', 'Wir mögen die Nachbarn nicht,', 'die', 'am Wochenende immer laute Musik', 'machen.'],
        ['হ্যাঁ-না প্রশ্ন (Akk. Neut. das)', 'Hast du das neue Buch schon,', 'das', 'der Professor uns empfohlen', 'hat?'],
        ['W-প্রশ্ন (Nom. Masc. der)', 'Wer ist eigentlich der Mann,', 'der', 'dort drüben so laut', 'telefoniert?'],
        ['মাঝখানে ঢুকে পড়া বাক্য', 'Der Zug,', 'der', 'jetzt auf Gleis 4', 'einfährt, hat Verspätung.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'ব্যক্তি হলেও কখনো wer নয়: বাংলায় "যে" বা ইংরেজিতে "who" দেখে অনেকেই ভুল করে *Der Mann, wer dort steht* লিখে ফেলেন। জার্মানে নির্দিষ্ট ব্যক্তির ক্ষেত্রে wer সম্পূর্ণ নিষিদ্ধ—সবসময় der/die/das বসবে!',
    'একমাত্র পরিবর্তন den: Nominativ ও Akkusativ-এ প্রোনাউন খোঁজার সময় শুধু ভাবুন: "শব্দটি কি পুংলিঙ্গ এবং সে কি বাক্যাংশের কর্ম?" যদি হ্যাঁ হয়, তবে **den** বসবে; বাকি সব ক্ষেত্রে আর্টিকেলের সাধারণ রূপ (der, das, die) থাকবে!',
    'কমার পর সমাপিকা ক্রিয়া: যদি Relativsatz মূল বাক্যের মাঝখানে ঢুকে পড়ে (*Der Mann, der dort steht, ist mein Lehrer*), তবে দ্বিতীয় কমার ঠিক পরেই মূল বাক্যের ক্রিয়া (*ist*) বসবে!',
    'Perfekt ও Modalverb-এ নিয়ম: Nebensatz-এর সাধারণ নিয়ম মেনে সমাপিকা ক্রিয়াটি (habe, hat, kann, muss) সবার শেষে থাকবে: *den ich **gesehen habe*** / *das ich heute **lesen muss***।',
  ],
  examTrapsBn: [
    'ভুল #১ (der/die/das-এর জায়গায় wer বা was ব্যবহার করা): ভুল: Der Mann, wer dort steht... / Das Buch, was ich lese... | কেন ভুল হয়: ইংরেজি who/what অনুবাদ করা। নির্দিষ্ট বিশেষ্য থাকলে wer/was কখনোই বসে না! | সঠিক: Der Mann, der dort steht... / Das Buch, das ich lese...',
    'ভুল #২ (Akkusativ পুংলিঙ্গে der রেখে দেওয়া): ভুল: Der Mann, der ich gestern gesehen habe, ist mein Arzt. | কেন ভুল হয়: Hauptsatz-এ der Mann দেখে হুবহু der বসিয়ে দেওয়া। কিন্তু Relativsatz-এ আমি তাকে দেখেছি (Akkusativ), তাই den বসবে! | সঠিক: Der Mann, den ich gestern gesehen habe...',
    'ভুল #৩ (ক্রিয়া শেষে না নেওয়া): ভুল: Das ist das Buch, das ich habe gestern gekauft. | কেন ভুল হয়: সাধারণ বাক্যের মতো ক্রিয়া মাঝখানে রেখে দেওয়া। Relativsatz একটি Nebensatz, তাই ক্রিয়া সবার শেষে যাবে! | সঠিক: Das ist das Buch, das ich gestern gekauft habe.',
    'ভুল #৪ (মাঝখানের বাক্যে দ্বিতীয় কমার পর পদক্রম ভুল করা): ভুল: Der Mann, der dort steht, er ist mein Lehrer. | কেন ভুল হয়: কমার পর er বসিয়ে দেওয়া। কমার ঠিক পরেই Hauptsatz-এর সমাপিকা ক্রিয়া বসবে! | সঠিক: Der Mann, der dort steht, ist mein Lehrer.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Der Mann, der dort drüben an der Ecke steht, ist mein neuer Deutschlehrer.',
      'ডেয়ার মান, ডেয়ার ডর্ট ড্রিউবেন আন ডেয়ার একে শ্টেট, ইস্ট মাইন নয়ার ডয়চলেয়ারার।',
      'The man who is standing over there on the corner is my new German teacher.',
      'যে লোকটি ওপাশে মোড়ে দাঁড়িয়ে আছেন, তিনি আমার নতুন জার্মান শিক্ষক।',
      'Der Mann, der an der Ecke steht,',
      'ist',
      'mein neuer',
      'Deutschlehrer.',
    ),
    makeExample(
      'affirmative',
      'Den alten Laptop, den ich gestern im Internet gekauft habe, finde ich super.',
      'ডেন আল্টেন ল্যাপটপ, ডেন ইখ গেস্টার্ন ইম ইন্টারনেট গেকাউফট হাবে, ফিন্ডে ইখ জুপার।',
      'The old laptop that I bought on the internet yesterday, I find great.',
      'পুরোনো যে ল্যাপটপটি আমি গতকাল ইন্টারনেটে কিনেছি, সেটি আমার কাছে দারুণ লেগেছে।',
      'Den alten Laptop, den ich gekauft habe,',
      'finde',
      'ich',
      'super.',
    ),
    makeExample(
      'affirmative',
      'Das moderne Hotel, das direkt am sonnigen Strand liegt, gefällt uns sehr.',
      'দাস মডের্নে হোটেল, দাস ডিরেক্ট আম জনিগেন শ্ট্রান্ট লিগট, গেফেল্ট উন্স জেয়ার।',
      'The modern hotel that is located directly on the sunny beach pleases us a lot.',
      'আধুনিক যে হোটেলটি ঠিক রৌদ্রোজ্জ্বল সমুদ্রের পাড়ে অবস্থিত, সেটি আমাদের খুব পছন্দ হয়েছে।',
      'Das moderne Hotel, das am Strand liegt,',
      'gefällt',
      'uns',
      'sehr.',
    ),
    makeExample(
      'affirmative',
      'Die neue Kollegin, die wir gestern kennengelernt haben, spricht fließend Spanisch.',
      'ডি নয়ে কোলেগিন, ডি ভিয়ার গেস্টার্ন কেনেনগেলার্নট হাবেন, শ্প্রিকট ফ্লিসেন্ট শ্পানিশ।',
      'The new female colleague whom we met yesterday speaks fluent Spanish.',
      'যে নতুন নারী সহকর্মীর সাথে গতকাল আমাদের পরিচয় হয়েছে, তিনি অনর্গল স্প্যানিশ বলেন।',
      'Die Kollegin, die wir kennengelernt haben,',
      'spricht',
      'fließend',
      'Spanisch.',
    ),
    makeExample(
      'negative',
      'Die Studenten, die heute nicht zum Kurs kommen, verpassen die wichtige Grammatik.',
      'ডি শ্টুডেন্টেন, ডি হয়টে নিখট ৎসুম কুর্স কমেন, ফেয়ারপাসেন ডি ভিখটিগে গ্রামাটিক।',
      'The students who do not come to the course today miss the important grammar.',
      'যে শিক্ষার্থীরা আজ কোর্সে আসছে না, তারা গুরুত্বপূর্ণ ব্যাকরণ মিস করছে।',
      'Die Studenten, die heute nicht kommen,',
      'verpassen',
      'die wichtige',
      'Grammatik.',
    ),
    makeExample(
      'negative',
      'Das teure Smartphone, das mein Bruder sich gewünscht hat, kauft er heute nicht.',
      'দাস তয়রে স্মার্টফোন, দাস মাইন ব্রুডার জিখ গেভ্যুনশট হাট, কাউফট এয়ার হয়টে নিখট।',
      'The expensive smartphone that my brother wished for, he is not buying today.',
      'যে দামি স্মার্টফোনটি আমার ভাই চেয়েছিল, সেটি সে আজ কিনছে না।',
      'Das Smartphone, das mein Bruder gewünscht hat,',
      'kauft',
      'er heute',
      'nicht.',
    ),
    makeExample(
      'negative',
      'Den schwierigen Text, den der Lehrer uns gestern gegeben hat, verstehe ich leider nicht.',
      'ডেন শ্ভিরিগেন টেক্সট, ডেন ডেয়ার লেয়ারার উন্স গেস্টার্ন গেগেবেন হাট, ফেয়ারশ্টেহে ইখ লাইডার নিখট।',
      'The difficult text that the teacher gave us yesterday, I unfortunately do not understand.',
      'যে কঠিন টেক্সটটি শিক্ষক গতকাল আমাদের দিয়েছিলেন, দুর্ভাগ্যবশত আমি সেটি বুঝতে পারছি না।',
      'Den Text, den der Lehrer gegeben hat,',
      'verstehe',
      'ich leider',
      'nicht.',
    ),
    makeExample(
      'negative',
      'Meine Nachbarin, die über meiner Wohnung wohnt, macht am Wochenende nie laute Musik.',
      'মাইনে নাখবারিন, ডি উবার মাইনার ভোনুং ভোন্ট, মাখট আম ভখেনএন্ডে নি লাউটে মুজিক।',
      'My neighbour who lives above my apartment never plays loud music on the weekend.',
      'আমার যে প্রতিবেশী আমার অ্যাপার্টমেন্টের ওপরে থাকেন, তিনি সপ্তাহান্তে কখনোই জোরে গান বাজান না।',
      'Meine Nachbarin, die über mir wohnt,',
      'macht',
      'am Wochenende nie laute',
      'Musik.',
    ),
    makeExample(
      'yesNoQuestion',
      'Kennst du den jungen Mann, den Lisa gestern zur Party mitgebracht hat?',
      'কেনস্ট দু ডেন ইয়ুঙেন মান, ডেন লিজা গেস্টার্ন ৎসুর পার্টি মিটগেব্রাখট হাট?',
      'Do you know the young man whom Lisa brought along to the party yesterday?',
      'যে তরুণ ছেলেটিকে লিসা গতকাল পার্টিতে সাথে নিয়ে এসেছিল, তুমি কি তাকে চেনো?',
      'Kennst du den jungen Mann,',
      'den',
      'Lisa gestern zur Party',
      'mitgebracht hat?',
    ),
    makeExample(
      'yesNoQuestion',
      'Ist das dort das neue Restaurant, das gestern im Stadtzentrum eröffnet hat?',
      'ইস্ট দাস ডর্ট দাস নয়ে রেস্তোরাঁ, দাস গেস্টার্ন ইম শ্টাটৎসেন্ট্রুম এয়ারঅফনেট হাট?',
      'Is that over there the new restaurant that opened yesterday in the city center?',
      'ওপাশের ওটি কি সেই নতুন রেস্তোরাঁ, যেটি গতকাল শহরের কেন্দ্রে উদ্বোধন হয়েছে?',
      'Ist das dort das neue Restaurant,',
      'das',
      'gestern im Stadtzentrum',
      'eröffnet hat?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du die wichtige E-Mail schon gelesen, die der Chef uns heute geschickt hat?',
      'হাস্ট দু ডি ভিখটিগে ই-মেইল শোন গেলেজেন, ডি ডেয়ার শেফ উন্স হয়টে গেশিকট হাট?',
      'Have you already read the important email that the boss sent us today?',
      'বস আজ যে গুরুত্বপূর্ণ ই-মেইলটি আমাদের পাঠিয়েছেন, তুমি কি ইতিমধ্যে সেটি পড়েছ?',
      'Hast du die wichtige E-Mail schon gelesen,',
      'die',
      'der Chef uns heute',
      'geschickt hat?',
    ),
    makeExample(
      'yesNoQuestion',
      'Sind das die netten Touristen, die gestern am Bahnhof nach dem Weg gefragt haben?',
      'জিন্ট দাস ডি নেটটেন টুরিস্টেন, ডি গেস্টার্ন আম বানহোফ নাখ ডেম ভেগ গেফ্রাগট হাবেন?',
      'Are those the kind tourists who asked for the way yesterday at the station?',
      'এঁরাই কি সেই ভদ্র পর্যটক, যাঁরা গতকাল রেলস্টেশনে পথের সন্ধান জানতে চেয়েছিলেন?',
      'Sind das die netten Touristen,',
      'die',
      'gestern am Bahnhof nach dem Weg',
      'gefragt haben?',
    ),
    makeExample(
      'wQuestion',
      'Wer ist eigentlich der Mann, der dort drüben seit einer Stunde so laut telefoniert?',
      'ভেয়ার ইস্ট আইগেন্টলিখ ডেয়ার মান, ডেয়ার ডর্ট ড্রিউবেন জাইট আইনার শ্টুন্ডে জো লাউট টেলিফনিয়ার্ট?',
      'Who actually is the man who has been phoning so loudly over there for an hour?',
      'যে লোকটি ওপাশে এক ঘণ্টা ধরে এত জোরে ফোনে কথা বলছেন, তিনি আসলে কে?',
      'Wer ist eigentlich der Mann,',
      'der',
      'dort seit einer Stunde laut',
      'telefoniert?',
    ),
    makeExample(
      'wQuestion',
      'Wo hast du eigentlich den schönen Pullover gekauft, den du heute im Kurs trägst?',
      'ভো হাস্ট দু আইগেন্টলিখ ডেন শ্যোネン পুলোভার গেকাউফট, ডেন দু হয়টে ইম কুর্স ট্রেগস্ট?',
      'Where did you actually buy the nice sweater that you are wearing today in the course?',
      'আজ ক্লাসে যে সুন্দর সোয়েটারটি তুমি পরে আছ, সেটি তুমি আসলে কোথা থেকে কিনেছ?',
      'Wo hast du den schönen Pullover gekauft,',
      'den',
      'du heute im Kurs',
      'trägst?',
    ),
    makeExample(
      'wQuestion',
      'Was machst du jetzt mit dem alten Fahrrad, das du gar nicht mehr brauchst?',
      'ভাস মাখস্ট দু ইয়েটস্ট মিট ডেম আল্টেন ফাররাট, দাস দু গার নিখট মেয়ার ব্রাউখস্ট?',
      'What are you doing now with the old bicycle that you do not need at all anymore?',
      'যে পুরোনো সাইকেলটি তোমার আর একেবারেই প্রয়োজন নেই, সেটি দিয়ে এখন তুমি কী করছ?',
      'Was machst du mit dem alten Fahrrad,',
      'das',
      'du gar nicht mehr',
      'brauchst?',
    ),
  ],
  exercises: [
    makeExercise(
      'rel1-01',
      'fillBlank',
      'Nominativ পুংলিঙ্গ (der Mann, যে দাঁড়িয়ে আছে) অনুযায়ী সঠিক Relativpronomen বাছুন।',
      'Der Mann, ___ dort an der Haltestelle steht, ist mein Onkel.',
      'der',
      'der Mann পুংলিঙ্গ এবং সে নিজেই দাঁড়িয়ে থাকার কাজটি করছে (Nominativ)। তাই Nominativ Maskulin প্রোনাউন der বসবে। wer এখানে সম্পূর্ণ ভুল।',
      'Der Mann is masculine and acts as the subject (Nominativ) in the relative clause, so the relative pronoun is der.',
      { choices: ['der', 'den', 'wer'] },
    ),
    makeExercise(
      'rel1-02',
      'fillBlank',
      'Akkusativ পুংলিঙ্গ (যাকে আমি দেখছি/চিনি) অনুযায়ী সঠিক প্রোনাউন বেছে নিন।',
      'Das ist der Kollege, ___ ich gestern im Supermarkt getroffen habe.',
      'den',
      'der Kollege পুংলিঙ্গ, কিন্তু Relativsatz-এ সে কর্ম (কাকে দেখা হয়েছে? → Akkusativ)। তাই পুংলিঙ্গ Akkusativ-এ den বসবে! der দেওয়া সবচেয়ে সাধারণ ভুল।',
      'Der Kollege is masculine, but functions as the direct object (Akkusativ) of treffen inside the relative clause: den.',
      { choices: ['den', 'der', 'dem'] },
    ),
    makeExercise(
      'rel1-03',
      'fillBlank',
      'Nominativ ক্লীবলিঙ্গ (das Kind, যে খেলছে) অনুযায়ী সঠিক প্রোনাউন বেছে নিন।',
      'Das kleine Kind, ___ im Garten spielt, ist meine Nichte.',
      'das',
      'das Kind ক্লীবলিঙ্গ এবং সে নিজে খেলছে (Nominativ)। ক্লীবলিঙ্গে Nominativ রূপ হলো das।',
      'Das Kind is neuter and the subject of spielen in the relative clause, taking the relative pronoun das.',
      { choices: ['das', 'die', 'was'] },
    ),
    makeExercise(
      'rel1-04',
      'fillBlank',
      'Akkusativ স্ত্রীলিঙ্গ (die Tasche, যা সে খুঁজছে) অনুযায়ী সঠিক রূপ বাছুন।',
      'Wo ist die rote Tasche, ___ meine Schwester überall sucht?',
      'die',
      'die Tasche স্ত্রীলিঙ্গ এবং খোঁজার কর্ম (Akkusativ)। স্ত্রীলিঙ্গে Akkusativ রূপ die অপরিবর্তিত থাকে।',
      'Die Tasche is feminine and the direct object in the relative clause: feminine Akkusativ remains die.',
      { choices: ['die', 'der', 'das'] },
    ),
    makeExercise(
      'rel1-05',
      'fillBlank',
      'Akkusativ বহুবচন (die Freunde, যাদেরকে আমরা আমন্ত্রণ জানিয়েছি) বাছুন।',
      'Die Freunde, ___ wir zur Geburtstagsparty eingeladen haben, kommen alle.',
      'die',
      'die Freunde বহুবচন। বহুবচনে Nominativ ও Akkusativ উভয়তেই Relativpronomen হয় die। denen হলো Dativ Plural।',
      'Die Freunde is plural direct object (Akkusativ), requiring the relative pronoun die (denen is Dativ).',
      { choices: ['die', 'denen', 'den'] },
    ),
    makeExercise(
      'rel1-06',
      'transform',
      'দুটি আলাদা বাক্যকে „der“ দিয়ে একটি সম্পর্কসূচক বাক্যে রূপান্তর করুন।',
      'Verbinden Sie: „Ich kenne einen Mann. Er spricht fünf Sprachen.“',
      'Ich kenne einen Mann, der fünf Sprachen spricht.',
      'দ্বিতীয় বাক্যের Er তুলে দিয়ে কমার পর der বসবে এবং সমাপিকা ক্রিয়া spricht বাক্যের একদম শেষে যাবে।',
      'Combine the clauses with a comma and relative pronoun der, sending the finite verb spricht to the very end.',
      {
        choices: [
          'Ich kenne einen Mann, der fünf Sprachen spricht.',
          'Ich kenne einen Mann, er spricht fünf Sprachen.',
          'Ich kenne einen Mann, der spricht fünf Sprachen.',
        ],
      },
    ),
    makeExercise(
      'rel1-07',
      'transform',
      'Goethe পরীক্ষার সবচেয়ে বড় ভুলটি সংশোধন করুন: „Der Mann, wer dort steht, ist mein Lehrer.“',
      'Korrigieren Sie: „Der Mann, wer dort steht, ist mein Lehrer.“',
      'Der Mann, der dort steht, ist mein Lehrer.',
      'নির্দিষ্ট বিশেষ্য (der Mann)-এর ক্ষেত্রে কখনো wer বসে না—সবসময় নির্দিষ্ট রূপ der বসবে: Der Mann, der dort steht...।',
      'Never use wer for a specific antecedent noun; the correct masculine Nominativ relative pronoun is der.',
      {
        choices: [
          'Der Mann, der dort steht, ist mein Lehrer.',
          'Der Mann, welcher steht dort, ist mein Lehrer.',
          'Der Mann, den dort steht, ist mein Lehrer.',
        ],
      },
    ),
    makeExercise(
      'rel1-08',
      'transform',
      'Akkusativ পুংলিঙ্গযুক্ত দুটি বাক্যকে Relativsatz-এ যুক্ত করুন।',
      'Verbinden Sie: „Das ist der Film. Ich habe ihn gestern gesehen.“',
      'Das ist der Film, den ich gestern gesehen habe.',
      'der Film পুংলিঙ্গ এবং ihn দিয়ে নির্দেশ করায় এটি Akkusativ। তাই কমার পর den বসবে এবং gesehen habe শেষে যাবে।',
      'Der Film is referred to by accusative pronoun ihn, so the relative pronoun is den, with gesehen habe at the end.',
      {
        choices: [
          'Das ist der Film, den ich gestern gesehen habe.',
          'Das ist der Film, der ich gestern gesehen habe.',
          'Das ist der Film, das ich gestern gesehen habe.',
        ],
      },
    ),
    makeExercise(
      'rel1-09',
      'wordOrder',
      '„Der Mann,“ দিয়ে শুরু করে মাঝখানে ঢুকে পড়া সম্পর্কসূচক বাক্যটি সাজান।',
      'Start with „Der Mann,“.',
      'Der Mann, der dort steht, ist mein Lehrer.',
      'Der Mann, (Subjekt) → der dort steht, (Relativsatz mit Verb am Ende) → ist (Pos 2 des Hauptsatzes) → mein Lehrer.।',
      'Place Der Mann, first, followed by the relative clause der dort steht,, main verb ist, and mein Lehrer.',
      { tokens: ['mein Lehrer.', 'der dort steht,', 'Der Mann,', 'ist'] },
    ),
    makeExercise(
      'rel1-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে Akkusativ Relativsatz তৈরি করুন।',
      'Make a sentence with a relative clause.',
      'Das ist das Buch, das ich gestern gelesen habe.',
      'Das ist das Buch, (Hauptsatz) → das ich gestern (Relativsatz) → gelesen habe. (Verb am Ende)।',
      'Put Das ist das Buch, first, followed by das ich gestern, and gelesen habe at the end.',
      { tokens: ['gelesen habe.', 'das ich gestern', 'Das ist das Buch,'] },
    ),
  ],
}

const a2Kapitel29: GrammarRule = {
  id: 'a2-kapitel-29-tekamolo-wortbildung',
  level: 'A2',
  chapter: 'Kapitel 29',
  category: 'Satzbau & Syntax',
  titleDe: 'TeKaMoLo (Angaben-Reihenfolge im Mittelfeld) & A2 Wortbildung',
  titleBn: 'অধ্যায় ২৯: TeKaMoLo পদক্রম ও শব্দ গঠন কৌশল (Wortbildung)',
  titleEn: 'TeKaMoLo Word Order & A2 Word Formation (Prefixes & Suffixes)',
  formula:
    'TeKaMoLo: Subjekt + Verb (Pos 2) + Temporal (কখন) + Kausal (কেন) + Modal (কীভাবে) + Lokal (কোথায়/কোন্দিকে) + Verb (Ende)! | Wortbildung: Stamm + -ung/-er/-in/-los/-bar',
  explanationBn: `জার্মান বাক্যে যখন সময়, কারণ, মাধ্যম ও স্থান—একের অধিক তথ্য একসাথে আসে, তখন সেগুলোকে এলোমেলোভাবে বসানো যায় না। বাক্যের ভেতরে (Mittelfeld) তথ্য সাজানোর জন্য জার্মান ব্যাকরণে একটি অত্যন্ত বিখ্যাত ও কঠোর ট্রাফিক রুল রয়েছে, যার নাম **TeKaMoLo (তে-কা-মো-লো)**!

**১. TeKaMoLo-এর ৪টি ট্রাফিক সিগন্যাল (মুখস্থ করুন!):**

১. **Te = Temporal (সময় / Zeit — Wann? Wie lange? Wie oft?):**
   - কখন? কতক্ষণ? কত ঘন ঘন? (*heute, gestern, um 8 Uhr, jeden Tag, seit zwei Wochen*)
২. **Ka = Kausal (কারণ / Grund — Warum? Weshalb?):**
   - কেন ঘটনাটি ঘটেছে? (*wegen des Regens, aus Liebe, vor Freude, wegen der Verspätung*)
৩. **Mo = Modal (ধরন বা মাধ্যম / Art und Weise — Wie? Womit?):**
   - কীভাবে? কিসে করে? কার সাথে? (*mit dem Bus, zu Fuß, gerne, schnell, alleine, mit Freunden*)
৪. **Lo = Lokal (স্থান বা দিক / Ort und Richtung — Wo? Wohin? Woher?):**
   - কোথায়? কোনদিকে? কোথা থেকে? (*nach Berlin, im Park, nach Hause, zur Arbeit, ins Büro*)

**আদর্শ গাণিতিক বাক্য:**
- *Ich fahre **[heute]** (Te) **[wegen des Termins]** (Ka) **[mit dem Zug]** (Mo) **[nach Hamburg]** (Lo).*
- *(মনে রাখার শর্টকাট: **সময় → কারণ → ধরন → স্থান**)*

**২. A2 শব্দ গঠনের জাদু (Wortbildung — নতুন শব্দ মুখস্থ ছাড়া তৈরির কৌশল!):**
জার্মানরা নতুন শব্দ মুখস্থ করার চেয়ে উপসর্গ (Prefix) ও প্রত্যয় (Suffix) দিয়ে খেলনা জোড়া লাগানোর মতো শব্দ তৈরি করতে পছন্দ করে:

- **নিয়ম ১: যৌথ বিশেষ্য (Komposita — শেষ শব্দটিই আসল রাজা!):**
  দুটি বা তিনটি বিশেষ্য জোড়া লাগালে **শেষ বিশেষ্যটির লিঙ্গ (der/die/das) ও বহুবচনই পুরো শব্দের লিঙ্গ হয়**:
  - *die Arbeit* + *der Tisch* = ***der** Arbeitstisch* (টেবিলটি পুংলিঙ্গ বলে)
  - *das Auto* + *die Bahn* = ***die** Autobahn* (হাইওয়ে)

- **নিয়ম ২: ক্রিয়া থেকে বিশেষ্য বানানো:**
  - ধাতু + **-er** (পুরুষ কর্মী / যন্ত্র): *lehren → der Lehrer*, *fahren → der Fahrer*, *wecken → der Wecker*.
  - নারী কর্মী করতে শেষে **-in**: *die Lehrerin*, *die Fahrerin*.
  - ধাতু + **-ung** (সবসময় **die**!): *wohnen → die Wohnung*, *zahlen → die Zahlung*, *bestellen → die Bestellung*.
  - পুরো Infinitiv-কে বিশেষ্য বানালে সবসময় **das**!: *das Essen* (খাবার), *das Leben* (জীবন).

- **নিয়ম ৩: বিশেষণে রূপান্তর (-los ও -bar):**
  - **-los** = "ছাড়া / হীন" (ইংরেজি -less): *arbeitslos* (বেকার), *kinderlos* (সন্তানহীন), *kostenlos* (বিনা মূল্যে), *schlaflos* (নির্ঘুম).
  - **-bar** = "করার যোগ্য / -able": *trinkbar* (পানযোগ্য), *machbar* (সম্ভব / করার মতো), *bezahlbar* (পরিশোধযোগ্য).
  - **un-** = বিপরীত শব্দ: *glücklich → unglücklich*, *höflich → unhöflich*, *möglich → unmöglich*.`,
  explanationEn:
    'In the German middle field (Mittelfeld), multiple adverbial phrases strictly follow the TeKaMoLo hierarchy: Temporal (When? -> heute, um 10 Uhr), Kausal (Why? -> wegen des Regens), Modal (How? With what? -> mit dem Zug, gerne), and Lokal (Where? Where to? -> nach Berlin, im Büro). If one adverbial moves to Position 1 for stylistic emphasis, the remaining ones in the Mittelfeld still obey the relative TeKaMoLo sequence. Furthermore, A2 Wortbildung (word formation) expands vocabulary rapidly: in compound nouns (Komposita), the last element determines the gender and plural; verbs form masculine agents with -er (der Lehrer) and feminine with -in (die Lehrerin); abstract action nouns formed with -ung are always feminine die (die Wohnung); nominalized infinitives are always neuter das (das Essen); the suffix -los means "-less / without" (arbeitslos, kostenlos); and -bar denotes "-able" (machbar, trinkbar).',
  tables: [
    {
      title: 'TeKaMoLo পদক্রম মাস্টার ছক (Mittelfeld-এ তথ্যের সঠিক ক্রম)',
      headers: ['Te (Temporal: কখন?)', 'Ka (Kausal: কেন?)', 'Mo (Modal: কীভাবে?)', 'Lo (Lokal: কোথায়/কোন্দিকে?)', 'উদাহরণ বাক্য'],
      rows: [
        ['heute Morgen', 'wegen der Kälte', 'mit dem Bus', 'zur Arbeit', 'Ich fahre heute wegen der Kälte mit dem Bus zur Arbeit.'],
        ['am Wochenende', 'aus Neugier', 'allein', 'ins Museum', 'Er geht am Wochenende aus Neugier allein ins Museum.'],
        ['jeden Tag', '—', 'sehr fleißig', 'in der Bibliothek', 'Wir lernen jeden Tag sehr fleißig in der Bibliothek.'],
        ['gestern Abend', 'vor Freude', 'schnell', 'nach Hause', 'Sie lief gestern vor Freude schnell nach Hause.'],
      ],
    },
    {
      title: 'A2 শব্দ গঠন (Wortbildung) ফর্মুলা ও জেন্ডার ছক',
      headers: ['প্রত্যয় / উপসর্গ', 'মূল শব্দ (Basis)', 'নতুন শব্দ (Neues Wort)', 'অর্থ ও নিশ্চিত লিঙ্গ'],
      rows: [
        ['Verb + -ung (সবসময় die!)', 'wohnen / zahlen / bestellen', 'die Wohnung / die Zahlung / die Bestellung', 'বাসা / পরিশোধ / অর্ডার (die)'],
        ['Verb + -er (পুরুষ ব্যক্তি)', 'lehren / fahren / kochen', 'der Lehrer / der Fahrer / der Koch', 'পেশা / ব্যক্তি (der)'],
        ['Person + -in (নারী ব্যক্তি)', 'Lehrer / Fahrer / Arzt', 'die Lehrerin / die Fahrerin / die Ärztin', 'নারী পেশাজীবী (die)'],
        ['Infinitiv groß (সবসময় das!)', 'essen / leben / lernen', 'das Essen / das Leben / das Lernen', 'খাবার / জীবন / শেখা (das)'],
        ['Nomen + -los (ছাড়া/হীন)', 'die Arbeit / die Kosten', 'arbeitslos / kostenlos', 'বেকার / বিনামূল্যে (Adjektiv)'],
        ['Verb + -bar (-যোগ্য)', 'machen / trinken / bezahlen', 'machbar / trinkbar / bezahlbar', 'সম্ভব / পানযোগ্য (Adjektiv)'],
        ['un- (বিপরীত অর্থ)', 'höflich / möglich / glücklich', 'unhöflich / unmöglich / unglücklich', 'অভদ্র / অসম্ভব / অসুখী'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'তে-কা-মো-লো ক্রম কখনোই উল্টাবেন না: স্থান (Lokal) সবসময় সবশেষে থাকে! কখনোই *Ich fahre nach Berlin heute* বলবেন না—সময় (Temporal) আগে আসবে: *Ich fahre **heute** nach Berlin.*',
    'Pos 1-এ কোনো একটি উপাদান নিলে বাকিদের নিয়ম: আপনি যদি জোর দেওয়ার জন্য শুরুতে *Heute* (Pos 1) নেন, তবুও বাকিগুলো Ka-Mo-Lo মেনে চলবে: *Heute fahre ich wegen des Termins mit dem Zug nach Berlin.*',
    '-ung দেখলেই ১০০% die: যে শব্দের শেষেই -ung দেখবেন, চোখ বন্ধ করে তার আর্টিকেল **die** ধরবেন (*die Hoffnung, die Meinung, die Einladung*)।',
    '-los বনাম -bar: -los কোনো কিছুর অনুপস্থিতি বোঝায় (*kabellos* = তারবিহীন, *kostenlos* = ফ্রি); আর -bar কোনো কিছু করার সামর্থ্য বা যোগ্যতা বোঝায় (*machbar* = doable, *lesbar* = readable)।',
  ],
  examTrapsBn: [
    'ভুল #১ (স্থানকে সময়ের আগে রেখে ফেলা): ভুল: Ich gehe ins Kino heute Abend. | কেন ভুল হয়: ইংরেজির "I go to the cinema tonight" সরাসরি অনুকরণ করা। জার্মানে Temporal সবসময় Lokal-এর আগে বসে! | সঠিক: Ich gehe heute Abend ins Kino.',
    'ভুল #২ (যৌথ শব্দের লিঙ্গ প্রথম শব্দ দেখে ঠিক করা): ভুল: das Arbeitstisch / der Autobahn | কেন ভুল হয়: প্রথম শব্দ die Arbeit বা das Auto-র কথা ভাবা। নিয়ম: শেষ শব্দ der Tisch তাই der Arbeitstisch; শেষ শব্দ die Bahn তাই die Autobahn! | সঠিক: der Arbeitstisch / die Autobahn.',
    'ভুল #৩ (-ung যুক্ত শব্দকে das বা der ভাবা): ভুল: das Wohnung / der Prüfung | কেন ভুল হয়: -ung সাফিক্সের চিরন্তন নিয়ম ভুলে যাওয়া। -ung মানেই ১০০% die! | সঠিক: die Wohnung / die Prüfung.',
    'ভুল #৪ (কর্মে -los যোগের পর ভুল অর্থ করা): kostenlos মানে বিনামূল্যে (free of charge), কিন্তু umsonst মানে অনেক সময় "বৃথা / কোনো লাভ হয়নি" (*Ich habe umsonst gewartet* = আমি বৃথাই অপেক্ষা করেছিলাম)।',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Ich fahre heute Morgen wegen des starken Regens mit der U-Bahn zur Arbeit.',
      'ইখ ফারে হয়টে মর্গেন ভেগেন ডেস শ্টার্কেন রেগেন্স মিট ডেয়ার উ-বান ৎসুর আরবাইট।',
      'I am traveling to work by subway this morning because of the heavy rain.',
      'প্রবল বৃষ্টির কারণে আজ সকালে আমি পাতালরেলে করে কাজে যাচ্ছি।',
      'Ich',
      'fahre',
      'heute wegen des Regens mit der U-Bahn',
      'zur Arbeit.',
    ),
    makeExample(
      'affirmative',
      'Mein Kollege lernt am Wochenende immer sehr fleißig in der Stadtbibliothek.',
      'মাইন কোলেগে লার্নট আম ভখেনএন্ডে ইমার জেয়ার ফ্লাইসিখ ইন ডেয়ার শ্টাটবিবলিওটেক।',
      'My colleague always studies very hard in the city library on weekends.',
      'আমার সহকর্মী সপ্তাহান্তে সবসময় খুব পরিশ্রম করে শহরের লাইব্রেরিতে পড়াশোনা করেন।',
      'Mein Kollege',
      'lernt',
      'am Wochenende sehr fleißig',
      'in der Stadtbibliothek.',
    ),
    makeExample(
      'affirmative',
      'Das Leitungswasser in Deutschland ist fast überall absolut bedenkenlos trinkbar.',
      'দাস লাইটুংসভাসার ইন ডয়চলান্ট ইস্ট ফাস্ট উবারআল আবজোলুট বেডেংকেনলোস ট্রিঙ্কবার।',
      'Tap water in Germany is safely drinkable almost everywhere.',
      'জার্মানিতে পাইপলাইনের পানি প্রায় সর্বত্রই কোনো দ্বিধা ছাড়াই পানযোগ্য।',
      'Das Leitungswasser in Deutschland',
      'ist',
      'fast überall bedenkenlos',
      'trinkbar.',
    ),
    makeExample(
      'affirmative',
      'Wir haben gestern Abend vor Freude spontan zusammen im Wohnzimmer getanzt.',
      'ভিয়ার হাবেন গেস্টার্ন আবেন্ট ফোর ফ্রয়ডে শ্পনটান ৎসুজামেন ইম ভোনৎসিমার গেটানৎস্ট।',
      'Yesterday evening we spontaneously danced together in the living room out of joy.',
      'গতকাল সন্ধ্যায় আনন্দের চোটে আমরা বসার ঘরে স্বতঃস্ফূর্তভাবে একসাথে নেচেছিলাম।',
      'Wir',
      'haben',
      'gestern vor Freude spontan zusammen',
      'im Wohnzimmer getanzt.',
    ),
    makeExample(
      'negative',
      'Er fährt heute wegen der Glätte nicht mit dem schnellen Motorrad zur Schule.',
      'এয়ার ফেয়ার্ট হয়টে ভেগেন ডেয়ার গ্লেটে নিখট মিট ডেম শ্নেলেন মোটোররাট ৎসুর শুলে।',
      'He is not riding to school on his fast motorcycle today because of the icy roads.',
      'রাস্তা পিচ্ছিল থাকায় সে আজ তার দ্রুতগতির মোটরসাইকেলে স্কুলে যাচ্ছে না।',
      'Er',
      'fährt',
      'heute wegen der Glätte nicht mit dem Motorrad',
      'zur Schule.',
    ),
    makeExample(
      'negative',
      'Diese schwierige Programmieraufgabe ist für Anfänger keineswegs unlösbar.',
      'ডিজে শ্ভিরিগে প্রোগ্রামিয়ারআউফগাবে ইস্ট ফ্যুয়ার আনফেঙ্গার কাইনেসভেগস উনল্যোজবার।',
      'This difficult programming task is by no means unsolvable for beginners.',
      'এই কঠিন প্রোগ্রামিং কাজটি নতুনদের জন্য কোনোভাবেই সমাধানের অযোগ্য নয়।',
      'Diese schwierige Aufgabe',
      'ist',
      'für Anfänger keineswegs',
      'unlösbar.',
    ),
    makeExample(
      'negative',
      'Wir fliegen diesen Sommer aus finanziellen Gründen leider nicht nach Spanien.',
      'ভিয়ার ফ্লিগেন ডিজেন জমার আউস ফিনানৎসিয়েলেন গ্র্যূন্ডেন লাইডার নিখট নাখ শ্পানিয়েন।',
      'Unfortunately, we are not flying to Spain this summer for financial reasons.',
      'আর্থিক কারণে দুর্ভাগ্যবশত এই গ্রীষ্মে আমরা স্পেনে উড়ে যাচ্ছি না।',
      'Wir',
      'fliegen',
      'diesen Sommer aus finanziellen Gründen nicht',
      'nach Spanien.',
    ),
    makeExample(
      'negative',
      'Ein unhöflicher Mitarbeiter kann im Kundenservice auf Dauer nicht erfolgreich sein.',
      'আইন উনহ্যোফলিখার মিটআরবাইটার কান ইম কুন্ডেনসার্ভিস আউফ ডাউয়ার নিখট এয়ারফল্গ্রাইখ জাইন।',
      'An impolite employee cannot be successful in customer service in the long run.',
      'একজন অভদ্র কর্মী গ্রাহকসেবায় দীর্ঘদিন সফল হতে পারেন না।',
      'Ein unhöflicher Mitarbeiter',
      'kann',
      'im Kundenservice auf Dauer nicht',
      'erfolgreich sein.',
    ),
    makeExample(
      'yesNoQuestion',
      'Fährst du morgen früh mit deinen beiden Kollegen nach Frankfurt?',
      'ফেয়ার্স্ট দু মর্গেন ফ্র্যু মিট ডাইনেন বাইডেন কোলেগেন নাখ ফ্রাংকফুর্ট?',
      'Are you driving to Frankfurt tomorrow morning with your two colleagues?',
      'কাল সকালে তুমি কি তোমার দুই সহকর্মীর সাথে ফ্রাংকফুর্টে যাচ্ছ?',
      'Fährst',
      'du',
      'morgen früh mit deinen Kollegen',
      'nach Frankfurt?',
    ),
    makeExample(
      'yesNoQuestion',
      'Ist das neue WLAN-Netzwerk im gesamten Hotel für alle Gäste kostenlos?',
      'ইস্ট দাস নয়ে ভে-লান-নেটসভের্ক ইম গেজামটেন হোটেল ফ্যুয়ার আলে গেস্টে কস্টেনলোস?',
      'Is the new Wi-Fi network in the entire hotel free of charge for all guests?',
      'পুরো হোটেলের নতুন ওয়াই-ফাই নেটওয়ার্ক কি সব অতিথির জন্য বিনামূল্যে?',
      'Ist',
      'das neue WLAN-Netzwerk',
      'im gesamten Hotel für alle Gäste',
      'kostenlos?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du gestern wegen der schlechten Bahnverbindung den Anschlusszug verpasst?',
      'হাস্ট দু গেস্টার্ন ভেগেন ডেয়ার শ্লেখটেন বানফেয়ারবিন্ডুং ডেন আনশ্লুসৎসুগ ফেয়ারপাস্ট?',
      'Did you miss the connecting train yesterday because of the poor rail connection?',
      'খারাপ ট্রেন সংযোগের কারণে তুমি কি গতকাল কানেক্টিং ট্রেনটি মিস করেছিলে?',
      'Hast',
      'du',
      'gestern wegen der Bahnverbindung',
      'den Zug verpasst?',
    ),
    makeExample(
      'yesNoQuestion',
      'Sind diese handgemachten Holzstühle für den Garten wirklich wetterfest?',
      'জিন্ট ডিজে হান্টগেমাখটেন হোল্টসশ্ট্যূলে ফ্যুয়ার ডেন গার্টেন ভির্কলিখ ভেটারফেস্ট?',
      'Are these handmade wooden chairs really weatherproof for the garden?',
      'বাগানের জন্য হাতে তৈরি এই কাঠের চেয়ারগুলো কি সত্যিই আবহাওয়া-সহনশীল?',
      'Sind',
      'diese Holzstühle',
      'für den Garten wirklich',
      'wetterfest?',
    ),
    makeExample(
      'wQuestion',
      'Warum fährst du jeden Tag so ungeduldig mit dem Auto zur Universität?',
      'ভারুম ফেয়ার্স্ট দু ইয়েডেন টাগ জো উনগেদুলডিখ মিট ডেম আউটো ৎসুর উনিভের্জিটেট?',
      'Why do you drive by car to university so impatiently every day?',
      'প্রতিদিন এত অধৈর্য হয়ে তুমি গাড়িতে করে বিশ্ববিদ্যালয়ে যাও কেন?',
      'Warum',
      'fährst',
      'du jeden Tag ungeduldig mit dem Auto',
      'zur Universität?',
    ),
    makeExample(
      'wQuestion',
      'Wie bildet man aus dem Verb „bezahlen“ eigentlich das richtige Nomen?',
      'ভি বিল্ডেট মান আউস ডেম ভের্ব বেৎসালDoc আইগেন্টলিখ দাস রিখটিগে নোমেন?',
      'How does one actually form the correct noun from the verb „bezahlen“?',
      '„bezahlen“ ক্রিয়াটি থেকে আসলে সঠিক বিশেষ্য কীভাবে গঠন করা হয়?',
      'Wie',
      'bildet',
      'man aus dem Verb bezahlen',
      'das Nomen?',
    ),
    makeExample(
      'wQuestion',
      'Wann kommst du heute Abend nach dem langen Arbeitstag endlich nach Hause?',
      'ভান কমস্ট দু হয়টে আবেন্ট নাখ ডেম লাঙেন আরবাইটস্টাগ এন্ডলিখ নাখ হাউজে?',
      'When are you finally coming home tonight after the long workday?',
      'আজ সন্ধ্যায় দীর্ঘ কর্মদিবসের পর অবশেষে তুমি কখন বাসায় আসছ?',
      'Wann',
      'kommst',
      'du heute nach dem Arbeitstag',
      'nach Hause?',
    ),
  ],
  exercises: [
    makeExercise(
      'tek-01',
      'fillBlank',
      'TeKaMoLo পদক্রম অনুযায়ী সঠিক বাক্যাংশটি বেছে শূন্যস্থান পূরণ করুন।',
      'Ich fahre morgen ___ nach Berlin.',
      'mit dem Zug',
      'TeKaMoLo অনুযায়ী সময় (morgen) আগে বসেছে, এরপর ধরন/মাধ্যম (Mo: mit dem Zug), এবং স্থান (Lo: nach Berlin) সবার শেষে।',
      'Following TeKaMoLo, the modal phrase (mit dem Zug) sits before the local destination (nach Berlin).',
      { choices: ['mit dem Zug', 'nach Hause', 'gestern'] },
    ),
    makeExercise(
      'tek-02',
      'fillBlank',
      'Verb + „-ung“ দিয়ে গঠিত বিশেষ্যের সঠিক আর্টিকেলটি বেছে নিন।',
      'Wo finde ich ___ neue Wohnung (wohnen + ung)?',
      'die',
      '-ung দিয়ে শেষ হওয়া সকল জার্মান বিশেষ্য ১০০% স্ত্রীলিঙ্গ (die Wohnung, die Zeitung, die Rechnung)।',
      'All German nouns ending in the suffix -ung are strictly feminine (die).',
      { choices: ['die', 'der', 'das'] },
    ),
    makeExercise(
      'tek-03',
      'fillBlank',
      'যৌথ বিশেষ্য (Komposita)-র সঠিক আর্টিকেল বাছুন: „Arbeit“ (die) + „Tisch“ (der)।',
      'Mein Vater kauft ___ neuen Arbeitstisch.',
      'den',
      'Komposita-তে শেষ শব্দটি (der Tisch) পুরো শব্দের লিঙ্গ নির্ধারণ করে। Akkusativ-এ der Tisch বদলে den Arbeitstisch হয়।',
      'In compound nouns, the final element (der Tisch) determines the gender: masculine Accusative den Arbeitstisch.',
      { choices: ['den', 'die', 'das'] },
    ),
    makeExercise(
      'tek-04',
      'fillBlank',
      'কোনো কিছু „বিনা মূল্যে“ বোঝাতে সঠিক বিশেষণ রূপ বেছে নিন।',
      'Das Internet im Hotel ist für alle Gäste komplett ___ (Kosten + los).',
      'kostenlos',
      '-los প্রত্যয় কোনো কিছুর অনুপস্থিতি বোঝায় (Kosten + los = kostenlos = বিনামূল্যে)। kostenbar বা unkosten ভুল শব্দ।',
      'The suffix -los denotes the absence of something: kostenlos means free of charge.',
      { choices: ['kostenlos', 'kostenbar', 'unkosten'] },
    ),
    makeExercise(
      'tek-05',
      'fillBlank',
      '„করার যোগ্য বা সম্ভব“ বোঝাতে „machen“-এর সাথে সঠিক প্রত্যয় বাছুন।',
      'Keine Sorge, diese kleine Aufgabe ist absolut ___ (machen + bar).',
      'machbar',
      '-bar প্রত্যয় কোনো কাজ করার সামর্থ্য বা যোগ্যতা বোঝায় (machbar = feasible / doable)। machlos বা unmach ভুল।',
      'The suffix -bar forms adjectives meaning "-able": machbar means feasible or doable.',
      { choices: ['machbar', 'machlos', 'gemacht'] },
    ),
    makeExercise(
      'tek-06',
      'transform',
      'TeKaMoLo নিয়ম মেনে এলোমেলো অংশগুলো দিয়ে সঠিক পদক্রমের বাক্যটি বেছে নিন।',
      'Ordnen Sie nach TeKaMoLo: (wir / heute / nach München / mit dem Auto / fahren)',
      'Wir fahren heute mit dem Auto nach München.',
      'সঠিক TeKaMoLo ক্রম: Temporal (heute) → Modal (mit dem Auto) → Lokal (nach München)। বাকি অপশনগুলোতে স্থান সময়ের আগে এসে নিয়ম ভেঙেছে।',
      'Correct TeKaMoLo sequence: Temporal (heute) precedes Modal (mit dem Auto) precedes Lokal (nach München).',
      {
        choices: [
          'Wir fahren heute mit dem Auto nach München.',
          'Wir fahren nach München heute mit dem Auto.',
          'Wir fahren mit dem Auto nach München heute.',
        ],
      },
    ),
    makeExercise(
      'tek-07',
      'transform',
      'বিপরীতার্থক উপসর্গ „un-“ ব্যবহার করে বাক্যটির অর্থ বিপরীত করুন।',
      '„Er ist ein sehr höflicher Kollege.“ → Gegenteil mit „un-“:',
      'Er ist ein sehr unhöflicher Kollege.',
      'höflich (ভদ্র)-এর বিপরীত হলো unhöflich (অভদ্র)। un- উপসর্গ দিয়ে সহজেই বিপরীত বিশেষণ গঠিত হয়।',
      'The prefix un- inverts the meaning of the adjective: höflich becomes unhöflich.',
      {
        choices: [
          'Er ist ein sehr unhöflicher Kollege.',
          'Er ist ein sehr höflichloser Kollege.',
          'Er ist ein sehr nicht höflicher Kollege.',
        ],
      },
    ),
    makeExercise(
      'tek-08',
      'transform',
      'ক্রিয়ার Infinitiv-কে বিশেষ্যে রূপান্তর করে সঠিক বাক্যটি বেছে নিন।',
      'Bilden Sie ein Nomen aus „leben“ (সবসময় das!):',
      'Das Leben in Deutschland gefällt mir sehr.',
      'যেকোনো সমাপিকা ক্রিয়ার মূল রূপ (Infinitiv) বড় হাতের অক্ষরে লিখলে তা বিশেষ্য হয় এবং তার আর্টিকেল সবসময় das (das Leben, das Essen)।',
      'Any verb infinitive capitalized as a noun is strictly neuter das: das Leben.',
      {
        choices: [
          'Das Leben in Deutschland gefällt mir sehr.',
          'Die Leben in Deutschland gefällt mir sehr.',
          'Der Leben in Deutschland gefällt mir sehr.',
        ],
      },
    ),
    makeExercise(
      'tek-09',
      'wordOrder',
      'TeKaMoLo নিয়ম মেনে শব্দগুলো সাজিয়ে সঠিক বাক্য তৈরি করুন।',
      'Ordnen Sie nach TeKaMoLo (Te -> Mo -> Lo).',
      'Ich fahre heute mit dem Bus zur Schule.',
      'Ich (Pos 1) → fahre (Pos 2) → heute (Te) → mit dem Bus (Mo) → zur Schule (Lo)।',
      'Put Ich first, verb fahre second, heute (Te), mit dem Bus (Mo), and zur Schule (Lo) at the end.',
      { tokens: ['zur Schule.', 'heute', 'mit dem Bus', 'Ich fahre'] },
    ),
    makeExercise(
      'tek-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে সঠিক কারণসহ (Kausal) TeKaMoLo বাক্য তৈরি করুন।',
      'Make a sentence: Te -> Ka -> Lo.',
      'Er bleibt heute wegen der Grippe im Bett.',
      'Er (Pos 1) → bleibt (Pos 2) → heute (Te) → wegen der Grippe (Ka) → im Bett (Lo)।',
      'Place Er first, verb bleibt second, heute (Te), wegen der Grippe (Ka), and im Bett (Lo) at the end.',
      { tokens: ['wegen der Grippe', 'im Bett.', 'heute', 'Er', 'bleibt'] },
    ),
  ],
}


const a2Kapitel30: GrammarRule = {
  id: 'a2-kapitel-30-gesamtpruefung-b1-brueckentest',
  level: 'A2',
  chapter: 'Kapitel 30',
  category: 'Satzbau & Syntax',
  titleDe: 'A2-Gesamtprüfung & B1-Brückentest (Synthese der 30 Kapitel)',
  titleBn: 'অধ্যায় ৩০: A2 চূড়ান্ত পরীক্ষা ও B1 সেতু-টেস্ট (৩০টি অধ্যায়ের সমন্বিত রিভিশন)',
  titleEn: 'A2 Final Exam & Bridge to B1 (Comprehensive Synthesis & Readiness)',
  formula:
    'A2-Erfolgsformel: Perfekt/Präteritum (Tempora) + 3 Konnektoren-Boxen (Satzbau) + Wechselpräpositionen (Wo/Wohin) + Deklination (Adjektive) = 80%+ im Goethe-Zertifikat!',
  explanationBn: `অভিনন্দন! আপনি DeutschMaster-এর সম্পূর্ণ **৩০টি A2 অধ্যায়** সফলভাবে সম্পন্ন করেছেন।
এখন আপনি আর প্রাথমিক স্তরে নেই—মার্চ ২০২৭-এ আপনার লক্ষ্য **Goethe-Zertifikat B1 পরীক্ষায় ৮০%+ নম্বর** নিয়ে পাস করা এবং পরবর্তীতে জার্মানিতে **IT Ausbildung** শুরু করা। এই অধ্যায়টি আপনার সেই স্বপ্নের মজবুত সেতু!

B1 পরীক্ষায় আলাদা কোনো ভিনগ্রহের ব্যাকরণ আসে না—বরং এই ৩০টি অধ্যায়ে আপনি যা শিখেছেন, সেগুলোকে কথা বলা (Sprechen) ও চিঠিপত্রে (Schreiben) আত্মবিশ্বাসের সাথে প্রয়োগ করাই হলো B1-এর মূল শক্তি।

**১. সম্পূর্ণ A2 ব্যাকরণের ১০টি সোনার স্তম্ভ (এক নজরে B1 রেডি চেকলিস্ট):**

১. **Perfekt (Kap 1–4):** ৯৫% কথ্য ভাষায় ব্যবহৃত হয়। *haben/sein* Pos 2-এ, এবং *Partizip II* সবার শেষে (*Ende*)।
   - গতির স্থানান্তর (A → B) ও অবস্থা পরিবর্তন = **sein** (*ist gefahren, ist aufgestanden*);
   - বিচ্ছেদ্য = *-ge-* মাঝে (*eingekauft*); অবিচ্ছেদ্য ও *-ieren* = **ge- নিষিদ্ধ** (*besucht, repariert*)!
২. **Präteritum (Kap 5–6):** কথ্য ভাষায় *war, hatte, es gab* এবং মোডাল ভার্ব (*konnte, musste, wollte, durfte, sollte*) Präteritum-এ থাকে।
৩. **৩টি সংযোগ-কক্ষ (Kap 8, 9, 12, 14):**
   - কক্ষ ১ (ADUSO: *denn, aber, und*): Position 0 (ক্রিয়া Pos 2-এ)।
   - কক্ষ ২ (Adverb: *deshalb, trotzdem, sonst*): Position 1 (Inversion: ক্রিয়া Pos 2-এ, কর্তা Pos 3-এ)।
   - কক্ষ ৩ (Nebensatz: *weil, dass, wenn, als, ob*): সমাপিকা ক্রিয়া একদম **শেষে (Ende)**!
৪. **als বনাম wenn (Kap 10, 13):** অতীতে মাত্র ১ বার / শৈশব = **als**; বর্তমান, ভবিষ্যৎ ও বারবার = **wenn**; সময়ের প্রশ্ন = **wann**!
৫. **Wechselpräpositionen (Kap 15–17):**
   - স্থির অবস্থান / কোথায়? = **Wo? → Dativ** (*liegt/steht/sitzt auf dem Tisch*);
   - স্থানান্তর / কোনদিকে? = **Wohin? → Akkusativ** (*legt/stellt auf den Tisch*)!
৬. **Reflexive Verben (Kap 18–19):** বস্তু না থাকলে Akkusativ (*Ich wasche mich*); কিন্তু বস্তু বা অঙ্গ থাকলে Dativ (*Ich wasche mir die Hände*)!
৭. **Verben mit festen Präpositionen (Kap 20):** *warten auf (+ Akk.)*, *denken an (+ Akk.)*, *träumen von (+ Dat.)*। মানুষ = *Auf wen?*, বস্তু = *Worauf? → darauf*!
৮. **Satzgliedstellung (Kap 21):** দুটি বিশেষ্য = Dativ আগে (*dem Mann das Buch*); দুটি সর্বনাম = Akkusativ আগে (*es ihm*)!
৯. **Adjektivdeklination (Kap 22–25):**
   - নির্দিষ্ট আর্টিকেলে পিস্তল নিয়ম (৫টি -e, বাকি সব -en);
   - অনির্দিষ্ট আর্টিকেলে উদ্ধারকারী সংকেত (*ein alter Mann, ein neues Auto*);
   - আর্টিকেল ছাড়া (Nullartikel) = বিশেষণে der/die/das-এর আসল সংকেত (*kaltes Wasser, mit frischem Brot*)!
১০. **Konjunktiv II ও Infinitiv mit „zu“ (Kap 26–27):** ভদ্র অনুরোধে *Könnten/Würden Sie bitte...*, এবং মূল্যায়নে *Es ist wichtig, Deutsch zu lernen*!

**২. Goethe B1 পরীক্ষায় পাস মার্কস নয়, ৮০%+ পাওয়ার গোপন কৌশল:**
- চিঠিতে (Brief/E-Mail) কখনোই ছোট ছোট সাধারণ বাক্য লিখবেন না। সবসময় *weil, dass, obwohl, wenn, deshalb, Infinitiv mit zu* এবং *Relativsatz* দিয়ে বাক্যকে দীর্ঘ ও বৈচিত্র্যময় করবেন।
- স্পিকিংয়ে রেস্তোরাঁ বা দোকানে কখনোই *„Ich will“* বলবেন না—সবসময় মার্জিত *„Ich hätte gern...“* বা *„Könnten Sie mir bitte...“* ব্যবহার করবেন।`,
  explanationEn:
    'Chapter 30 serves as the comprehensive synthesis of all thirty A2 grammar chapters and acts as the decisive bridge to Goethe-Zertifikat B1. Achieving an 80%+ score on the B1 exam requires flawless mastery of the core pillars established throughout A2: (1) Perfekt with haben vs. sein and prefix rules; (2) Präteritum of core verbs (war, hatte, es gab) and modal verbs; (3) The three connector classes (Position 0 coordinators, Position 1 adverbs with inversion, and verb-final subordinators); (4) The temporal split between single past events (als) and present/repeated actions (wenn); (5) Two-way prepositions (Wo? + Dativ vs. Wohin? + Akkusativ); (6) Reflexive pronouns (Akkusativ vs. Dativ); (7) Verbs with fixed prepositions and pronominal adverbs; (8) Double object sequence (Dativ before Akkusativ for nouns; Akkusativ before Dativ for pronouns); (9) Complete adjective declension across definite, indefinite, and zero articles; and (10) Konjunktiv II for politeness alongside infinitive clauses with zu. Deploying varied, complex sentence structures elevates writing and speaking modules directly into the 80%+ bracket.',
  tables: [
    {
      title: 'A2 ডায়াগনস্টিক চেকলিস্ট ও B1 সেতু ম্যাট্রিক্স (সবচেয়ে দরকারি ১০টি ব্যাকরণ ক্ষেত্র)',
      headers: ['বিষয় (Grammatikbereich)', 'নিয়ম / সূত্র', 'A2 উদাহরণ বাক্য', 'B1-এ কেন জরুরি?'],
      rows: [
        ['১. Perfekt (haben/sein)', 'haben/sein (Pos 2) + Partizip II (Ende)', 'Ich bin gestern nach Köln gefahren.', 'Sprechen ও Schreiben-এর ৯০% অতীত কাল'],
        ['২. Modal Präteritum', 'konnte, musste, wollte, sollte + Infinitiv', 'Ich musste gestern lange arbeiten.', 'অতীতের বাধ্যবাধকতা ও সামর্থ্য সহজ প্রকাশ'],
        ['৩. Nebensatz (weil/dass)', 'Konnektor + Subjekt + ... + Verb (ENDE)', 'Ich lerne, weil ich in Berlin leben will.', 'জটিল বাক্য গঠন ও নম্বর বৃদ্ধির মূল চাবিকাঠি'],
        ['৪. Adverbiale (Inversion)', 'Deshalb/Trotzdem + Verb (Pos 2) + Subjekt', 'Es regnet. Deshalb bleibe ich hier.', 'যুক্তিনির্ভর চিঠিপত্র লেখার প্রাতিষ্ঠানিক রূপ'],
        ['৫. Wechselpräposition', 'Wo? = Dativ | Wohin? = Akkusativ', 'Das Buch liegt auf dem Tisch.', 'দৈনন্দিন সঠিক স্থান ও গতি প্রকাশ'],
        ['৬. Reflexiv (Dativ/Akk.)', 'mich vs. mir die Hände', 'Ich wasche mir gründlich die Hände.', 'দৈনন্দিন ব্যক্তিগত অভ্যাস নির্ভুল বলা'],
        ['৭. Feste Präpositionen', 'warten auf / Worauf? / darauf', 'Ich freue mich riesig auf das Wochenende.', 'B1 স্পিকিং ও রাইটিংয়ের অবিচ্ছেদ্য অংশ'],
        ['৮. Satzgliedstellung', 'es ihm / dem Freund das Buch', 'Ich habe es ihm gestern gegeben.', 'ন্যাচারাল পদক্রম যা দুর্বল শিক্ষার্থী থেকে আলাদা করে'],
        ['৯. Adjektivdeklination', 'পিস্তল নিয়ম (-e/-en) / Nullartikel (-em/-es)', 'Er trinkt gern kaltes Wasser mit Zitrone.', 'বর্ণনামূলক চিঠি ও উপস্থাপনায় নির্ভুলতা'],
        ['১০. Konjunktiv II & Inf. zu', 'Könnten Sie... / wichtig, ... zu lernen', 'Es ist toll, neue Freunde zu finden.', 'ভদ্রতা প্রদর্শন ও মার্জিত বাক্যশৈলী'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (সম্পূর্ণ A2 ব্যাকরণের সমন্বিত মডেল বাক্য)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte', 'Ende (ক্রিয়া / পরিপূরক)'],
      rows: [
        ['হ্যাঁ-বোধক (TeKaMoLo + Perfekt)', 'Wir', 'sind', 'heute wegen des Termins mit dem Zug', 'nach Hamburg gefahren.'],
        ['হ্যাঁ-বোধক (Relativsatz ভিতরে)', 'Der Mann, der dort drüben steht,', 'ist', 'mein neuer Kollege aus Wien', '.'],
        ['না-বোধক (Infinitiv mit zu)', 'Ich', 'habe', 'heute leider keine Zeit, dich', 'anzurufen.'],
        ['হ্যাঁ-না ভদ্র প্রশ্ন (Konjunktiv II)', 'Könnten', 'Sie', 'mir bitte den genauen Weg zum Bahnhof', 'erklären?'],
        ['W-প্রশ্ন (Feste Präposition)', 'Worauf', 'freust', 'du dich in Deutschland', 'am meisten?'],
        ['Nebensatz-এ (weil + Dativ)', '..., weil', 'ich', 'dem netten Nachbarn geholfen', 'habe.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'বাক্য-বন্ধনী (Satzklammer) কখনো ভাঙবেন না: মূল বাক্যে সমাপিকা ক্রিয়া Position 2-এ থাকলে তার সঙ্গী (Partizip II, Infinitiv, বা বিচ্ছেদ্য উপসর্গ) বাক্যের একেবারে শেষে (Ende) বসবে!',
    'Nebensatz মানেই Verb am Ende: কমার পরে weil, dass, wenn, als, ob, oder Relativpronomen থাকলে সমাপিকা ক্রিয়া সবার শেষে চলে যায়।',
    'ইনভার্সন (Inversion) মনে রাখুন: Deshalb, trotzdem, sonst, danach দিয়ে নতুন বাক্য শুরু করলে ঠিক ২ নম্বর আসনেই সমাপিকা ক্রিয়া বসবে!',
    'আত্মবিশ্বাসের সাথে B1-এ প্রবেশ করুন: আপনি যদি এই ৩০টি অধ্যায়ের সূত্র ও ছকগুলো নিয়মিত চর্চায় রাখেন, মার্চ ২০২৭-এর Goethe B1 পরীক্ষায় ৮০%+ স্কোর পাওয়া আপনার জন্য শতভাগ সম্ভব!',
  ],
  examTrapsBn: [
    'মহা-ফাঁদ ১: weil-এর পর ক্রিয়া মাঝখানে রাখা বা deshalb-এর পর Inversion না করা। Goethe পরীক্ষায় এতে সবচেয়ে বেশি গ্রামার পয়েন্ট কাটা যায়!',
    'মহা-ফাঁদ ২: als ও wenn গুলিয়ে ফেলা। অতীতে নির্দিষ্ট একবার ঘটনা বা শৈশবে সবসময় als বসে; বর্তমান বা ভবিষ্যতে কখনোই als বসে না!',
    'মহা-ফাঁদ ৩: Wo? ও Wohin?-এর কেস উল্টে দেওয়া। স্থির অবস্থানে Dativ (auf dem Tisch), আর স্থানান্তরে Akkusativ (auf den Tisch)!',
    'মহা-ফাঁদ ৪: মোডাল ভার্বের সাথে ভুল করে zu ব্যবহার করা (Ich muss zu lernen - চরম ভুল!)। মোডালে zu সম্পূর্ণ নিষিদ্ধ।',
    'মহা-ফাঁদ ৫: Dativ-এ dem-এর পর বিশেষণে m নকল করা (mit dem gutem Freund)। Dativ-এ নির্দিষ্ট বা অনির্দিষ্ট আর্টিকেলের পর বিশেষণে সবসময় -en বসে (mit dem guten Freund)!',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Wir sind heute Morgen wegen des wichtigen Termins mit dem ICE nach Hamburg gefahren.',
      'ভিয়ার জিন্ট হয়টে মর্গেন ভেগেন ডেস ভিখটিগেন টেয়ার্মিন্স মিট ডেম ই-ৎসে-এ নাখ হামবুর্গ গেফারেন।',
      'We traveled to Hamburg by ICE train this morning because of the important appointment.',
      'গুরুত্বপূর্ণ অ্যাপয়েন্টমেন্টের কারণে আজ সকালে আমরা দ্রুতগতির ট্রেনে করে হামবুর্গে গিয়েছিলাম।',
      'Wir',
      'sind',
      'heute wegen des Termins mit dem ICE',
      'nach Hamburg gefahren.',
    ),
    makeExample(
      'affirmative',
      'Der freundliche Kollege, der mir gestern geholfen hat, kommt ursprünglich aus Österreich.',
      'ডেয়ার ফ্রয়ন্টলিখ কোলেগে, ডেয়ার মিয়ার গেস্টার্ন গেহলফেন হাট, কমট উরশ্প্রুংলিখ আউস ওস্টারেখ।',
      'The friendly colleague who helped me yesterday originally comes from Austria.',
      'ভদ্র যে সহকর্মীটি গতকাল আমাকে সাহায্য করেছিলেন, তিনি মূলত অস্ট্রিয়া থেকে এসেছেন।',
      'Der Kollege, der mir geholfen hat,',
      'kommt',
      'ursprünglich aus',
      'Österreich.',
    ),
    makeExample(
      'affirmative',
      'Ich habe fest vor, mich jeden Tag intensiv auf die B1-Prüfung vorzubereiten.',
      'ইখ হাবে ফেস্ট ফোর, মিখ ইয়েডেন টাগ ইন্টেনসিভ আউফ ডি বে-আইন্স-প্র্যুফুং ফোরৎসুবেবাইটায়টেন।',
      'I firmly intend to prepare myself intensively for the B1 exam every day.',
      'প্রতিদিন গভীর মনোযোগ দিয়ে বি১ পরীক্ষার জন্য নিজেকে প্রস্তুত করার দৃঢ় পরিকল্পনা আমার আছে।',
      'Ich habe fest vor,',
      'mich jeden Tag auf die B1-Prüfung',
      'intensiv',
      'vorzubereiten.',
    ),
    makeExample(
      'affirmative',
      'Als ich zwanzig Jahre alt war, träumte ich schon lange von einer IT-Ausbildung in Deutschland.',
      'আল্স ইখ ৎসভানৎসিখ ইয়ার আল্ট ভার, ট্রয়মটে ইখ শোন লাঙে ফন আইনার ই-টে-আউসবিল্ডুং ইন ডয়চলান্ট।',
      'When I was twenty years old, I had already long been dreaming of an IT apprenticeship in Germany.',
      'যখন আমার বয়স বিশ বছর ছিল, আমি অনেক আগে থেকেই জার্মানিতে আইটি আউসবিল্ডুঙের স্বপ্ন দেখতাম।',
      'Als ich zwanzig Jahre alt war,',
      'träumte',
      'ich schon lange von einer IT-Ausbildung',
      'in Deutschland.',
    ),
    makeExample(
      'negative',
      'Er hat sich heute vor dem Mittagessen leider nicht gründlich die Hände gewaschen.',
      'এয়ার হাট জিখ হয়টে ফোর ডেম মিটটাগএসেন লাইডার নিখট গ্র্যূন্টলিখ ডি হেন্দে গেভাশেন।',
      'Unfortunately, he did not wash his hands thoroughly today before lunch.',
      'দুঃখজনকভাবে সে আজ দুপুরের খাবারের আগে ভালোভাবে হাত ধোয়নি।',
      'Er',
      'hat',
      'sich heute vor dem Essen nicht die Hände',
      'gewaschen.',
    ),
    makeExample(
      'negative',
      'Das Wetter war gestern sehr schlecht, trotzdem sind wir nicht zu Hause geblieben.',
      'দাস ভেটার ভার গেস্টার্ন জেয়ার শ্লেখট, ট্রটসডেম জিন্ট ভিয়ার নিখট ৎসু হাউজে গেবলিবেন।',
      'The weather was very bad yesterday, nevertheless we did not stay at home.',
      'গতকাল আবহাওয়া খুব খারাপ ছিল, তবুও আমরা বাড়িতে বসে থাকিনি।',
      'Das Wetter war schlecht, trotzdem',
      'sind',
      'wir gestern nicht zu Hause',
      'geblieben.',
    ),
    makeExample(
      'negative',
      'Ich habe heute Nachmittag leider überhaupt keine Zeit, dich vom Hauptbahnhof abzuholen.',
      'ইখ হাবে হয়টে নাখমিটটাগ লাইডার উবারহাউপট কাইনে ৎসাইট, ডিখ ফম হাউপ্টবানহোফ আবৎসুহোলেন।',
      'Unfortunately, I have no time at all this afternoon to pick you up from the main station.',
      'দুঃখজনকভাবে আজ বিকেলে তোমাকে কেন্দ্রীয় রেলস্টেশন থেকে আনার মতো সময় আমার একেবারেই নেই।',
      'Ich habe leider keine Zeit,',
      'dich heute Nachmittag vom Bahnhof',
      '',
      'abzuholen.',
    ),
    makeExample(
      'negative',
      'Ohne fleißiges tägliches Lernen kann man eine fremde Sprache niemals fließend beherrschen.',
      'ওনে ফ্লাইসিগেস টেগলিখেস লার্নেন কান মান আইনে ফ্রেমডে শ্পাখে নিমাল্স ফ্লিসেন্ট বেহেরশেন।',
      'Without diligent daily study, one can never master a foreign language fluently.',
      'প্রতিদিনের পরিশ্রমী পড়াশোনা ছাড়া কখনোই একটি বিদেশি ভাষায় অনর্গল দক্ষতা অর্জন করা যায় না।',
      'Ohne fleißiges Lernen',
      'kann',
      'man eine Sprache niemals fließend',
      'beherrschen.',
    ),
    makeExample(
      'yesNoQuestion',
      'Könnten Sie mir freundlicherweise sagen, wo ich hier frische deutsche Brötchen kaufen kann?',
      'ক্যোনটেন জি মিয়ার ফ্রয়ন্টলিখারভাইজে জাগেন, ভো ইখ হিয়ার ফ্রিশে ডয়চে ব্র্যোটশেন কাউফেন কান?',
      'Could you kindly tell me where I can buy fresh German bread rolls here?',
      'আপনি কি অনুগ্রহপূর্বক আমাকে বলতে পারবেন এখানে তাজা জার্মান ছোট রুটি আমি কোথায় কিনতে পারব?',
      'Könnten Sie mir sagen,',
      'wo',
      'ich hier frische Brötchen kaufen',
      'kann?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du gestern Abend wirklich den interessanten Film gesehen, von dem alle sprechen?',
      'হাস্ট দু গেস্টার্ন আবেন্ট ভির্কলিখ ডেন ইন্টেরেসান্টেন ফিল্ম গেজেহেন, ফন ডেম আলে শ্প্রেখেন?',
      'Did you really watch the interesting movie yesterday evening that everyone is talking about?',
      'যে মজার সিনেমাটির কথা সবাই বলছে, তুমি কি সত্যিই গতকাল সন্ধ্যায় সেটি দেখেছিলে?',
      'Hast',
      'du',
      'den Film gestern Abend wirklich',
      'gesehen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Wohnst du zurzeit lieber in einer modernen Großstadt oder in einem ruhigen Dorf?',
      'ভোনস্ট দু ৎসুরৎসাইট লিবার ইন আইনার মডের্নেন গ্রোসশ্টাট ওডার ইন আইনেম রুহিঙেন ডর্ফ?',
      'Do you prefer living in a modern big city or in a quiet village at present?',
      'বর্তমানে তুমি কি কোনো আধুনিক বড় শহরে থাকতে বেশি পছন্দ করো নাকি কোনো শান্ত গ্রামে?',
      'Wohnst',
      'du',
      'lieber in einer Großstadt oder im',
      'Dorf?',
    ),
    makeExample(
      'yesNoQuestion',
      'Freust du dich schon sehr auf deinen geplanten Sprachkurs in Berlin im nächsten Jahr?',
      'ফ্রয়স্ট দু ডিখ শোন জেয়ার আউফ ডাইনেন গেপ্লান্টেন শ্পাখকুর্স ইন বেরলিন ইম নেখসটেন ইয়ার?',
      'Are you already looking forward very much to your planned language course in Berlin next year?',
      'আগামী বছর বার্লিনে তোমার পরিকল্পিত ভাষা কোর্সের জন্য তুমি কি ইতিমধ্যে আনন্দ নিয়ে অপেক্ষা করছ?',
      'Freust',
      'du',
      'dich schon sehr auf deinen Kurs',
      'in Berlin?',
    ),
    makeExample(
      'wQuestion',
      'Worauf freust du dich eigentlich bei deiner zukünftigen Ausbildung in Deutschland am meisten?',
      'ভোরআউফ ফ্রয়স্ট দু ডিখ আইগেন্টলিখ বাই ডাইনার ৎসুকুনফটিগেন আউসবিল্ডুং ইন ডয়চলান্ট আম লিবস্টেন?',
      'What are you actually looking forward to the most regarding your future apprenticeship in Germany?',
      'জার্মানিতে তোমার ভবিষ্যৎ আউসবিল্ডুঙের ব্যাপারে আসলে কোন জিনিসটির জন্য তুমি সবচেয়ে বেশি আগ্রহী?',
      'Worauf',
      'freust',
      'du dich bei deiner Ausbildung',
      'am meisten?',
    ),
    makeExample(
      'wQuestion',
      'Warum ist es für viele Deutschlerner so wichtig, jeden Tag feste Grammatikregeln zu üben?',
      'ভারুম ইস্ট এস ফ্যুয়ার ফিলে ডয়চলার্নার জো ভিখটিখ, ইয়েডেন টাগ ফেস্টে গ্রামাটিকরেগেলন ৎসু উ্যবেন?',
      'Why is it so important for many German learners to practice fixed grammar rules every day?',
      'প্রতিদিন নির্দিষ্ট ব্যাকরণ নিয়মগুলো অনুশীলন করা অনেক জার্মান শিক্ষার্থীদের জন্য এত জরুরি কেন?',
      'Warum ist es wichtig,',
      'jeden Tag feste Regeln',
      '',
      'zu üben?',
    ),
    makeExample(
      'wQuestion',
      'Wie viel Zeit hast du in den letzten Monaten für deine gründliche Prüfungsvorbereitung investiert?',
      'ভি ফিল ৎসাইট হাস্ট দু ইন ডেন লেটসটেন মোনাটেন ফ্যুয়ার ডাইনে গ্র্যূন্টলিখ প্র্যুফুংসফোরবেরাইটয়টুং ইনভেস্টিয়ার্ট?',
      'How much time have you invested in your thorough exam preparation over the past months?',
      'গত মাসগুলোতে তোমার নিখুঁত পরীক্ষার প্রস্তুতির জন্য তুমি কতটা সময় ব্যয় করেছ?',
      'Wie viel Zeit',
      'hast',
      'du für deine Vorbereitung',
      'investiert?',
    ),
  ],
  exercises: [
    makeExercise(
      'ges-01',
      'fillBlank',
      'A2 গ্র্যান্ড টেস্ট: স্থানান্তরের ক্রিয়া (Wohin?) এবং প্রিপোজিশন কেস বাছুন।',
      'Er legt das Buch ___ Tisch (der Tisch).',
      'auf den',
      'legen হলো রাখার কাজ (Wohin? Akkusativ), তাই auf + Akkusativ পুংলিঙ্গ der Tisch বদলে auf den Tisch হবে। auf dem Dativ স্থির অবস্থানের জন্য।',
      'Legen expresses placement (Wohin?), requiring the Akkusativ: auf den Tisch.',
      { choices: ['auf den', 'auf dem', 'in dem'] },
    ),
    makeExercise(
      'ges-02',
      'fillBlank',
      'A2 গ্র্যান্ড টেস্ট: অতীতের একক নির্দিষ্ট ঘটনা (একবার) বোঝাতে সঠিক সংযোগ শব্দ বাছুন।',
      '___ ich gestern nach Hause kam, schliefen schon alle.',
      'Als',
      'গতকাল একবার ঘটে যাওয়া অতীত ঘটনায় সবসময় Als বসে। Wenn বর্তমান, ভবিষ্যৎ বা বারবার হওয়া ঘটনায় বসে; Wann শুধুই প্রশ্নের জন্য।',
      'For a single, completed past event (gestern), German strictly uses Als, never Wenn or Wann.',
      { choices: ['Als', 'Wenn', 'Wann'] },
    ),
    makeExercise(
      'ges-03',
      'fillBlank',
      'A2 গ্র্যান্ড টেস্ট: নির্দিষ্ট আর্টিকেলের পর Dativ বিশেষণের রূপ বাছুন।',
      'Ich fahre heute mit dem ___ Zug (der Zug).',
      'schnellen',
      'Dativ-এ নির্দিষ্ট আর্টিকেলের (dem) পর বিশেষণ সবসময় -en নেয়: mit dem schnellen Zug। দ্রুত সিগন্যাল dem-এ চলে এসেছে।',
      'Dativ weak declension following dem strictly requires the adjective ending -en: dem schnellen Zug.',
      { choices: ['schnellen', 'schnellem', 'schneller'] },
    ),
    makeExercise(
      'ges-04',
      'fillBlank',
      'A2 গ্র্যান্ড টেস্ট: „warten auf“-এর জড়বস্তু সংক্রান্ত সঠিক প্রশ্নবোধক শব্দ বাছুন।',
      '___ wartest du denn hier draußen? — Auf den Bus.',
      'Worauf',
      'উত্তর der Bus একটি বস্তু বা যানবাহন, তাই Wo(r) + auf = Worauf? হবে। Auf wen মানুষের জন্য ব্যবহৃত হয়।',
      'The object of waiting is an inanimate thing (der Bus), requiring the pronominal question word Worauf.',
      { choices: ['Worauf', 'Auf wen', 'Auf was'] },
    ),
    makeExercise(
      'ges-05',
      'fillBlank',
      'A2 গ্র্যান্ড টেস্ট: দুটি সর্বনামের সঠিক পদক্রম (Akkusativ vor Dativ) বাছুন।',
      'Das Buch ist toll. Ich gebe ___ morgen zurück.',
      'es dir',
      'দুটোই সর্বনাম হলে Akkusativ সর্বনাম (es) Dativ সর্বনাম (dir)-এর আগে বসে: es dir। dir es মারাত্মক পদক্রম ভুল।',
      'When both objects are pronouns, Akkusativ precedes Dativ: es dir.',
      { choices: ['es dir', 'dir es', 'es dich'] },
    ),
    makeExercise(
      'ges-06',
      'transform',
      'A2 গ্র্যান্ড টেস্ট: „weil“-যুক্ত Nebensatz-কে সঠিক পদক্রমে রূপান্তর করুন।',
      'Verbinden Sie mit „weil“: „Er kommt nicht. Er ist krank.“',
      'Er kommt nicht, weil er krank ist.',
      'weil একটি Subjunktor, তাই কমার পর সমাপিকা ক্রিয়া ist একদম বাক্যের শেষে যাবে: weil er krank ist।',
      'Weil kicks the conjugated verb ist to the very end of the subordinate clause.',
      {
        choices: [
          'Er kommt nicht, weil er krank ist.',
          'Er kommt nicht, weil er ist krank.',
          'Er kommt nicht, denn er krank ist.',
        ],
      },
    ),
    makeExercise(
      'ges-07',
      'transform',
      'A2 গ্র্যান্ড টেস্ট: কড়া আদেশসূচক বাক্যটিকে মার্জিত Konjunktiv II-এ রূপান্তর করুন।',
      'Imperativ: „Helfen Sie mir!“ → Höflich mit Konjunktiv II',
      'Könnten Sie mir bitte helfen?',
      'মার্জিত Konjunktiv II অনুরোধের সূত্র: Könnten Sie mir bitte + Infinitiv am Ende (helfen)।',
      'Transforming a harsh command into a polite request: Könnten Sie mir bitte helfen?.',
      {
        choices: [
          'Könnten Sie mir bitte helfen?',
          'Konnten Sie mir bitte helfen?',
          'Würden Sie mir geholfen?',
        ],
      },
    ),
    makeExercise(
      'ges-08',
      'transform',
      'A2 গ্র্যান্ড টেস্ট: সঠিক বিচ্ছেদ্য Infinitiv mit „zu“ রূপযুক্ত বাক্যটি বাছুন।',
      'Welcher Satz mit „aufstehen“ und „zu“ ist grammatisch völlig richtig?',
      'Es ist schwer, jeden Morgen früh aufzustehen.',
      'বিচ্ছেদ্য ক্রিয়ায় zu উপসর্গ ও মূল ধাতুর মাঝখানে স্যান্ডউইচ হয়ে এক শব্দে লেখা হয়: aufzustehen। zu aufstehen ভুল।',
      'Separable verbs insert -zu- as an infix between the prefix and the stem: aufzustehen.',
      {
        choices: [
          'Es ist schwer, jeden Morgen früh aufzustehen.',
          'Es ist schwer, jeden Morgen früh zu aufstehen.',
          'Es ist schwer, jeden Morgen früh aufzu stehen.',
        ],
      },
    ),
    makeExercise(
      'ges-09',
      'wordOrder',
      'A2 গ্র্যান্ড টেস্ট: TeKaMoLo নিয়ম মেনে শব্দগুলো সাজিয়ে সঠিক বাক্য তৈরি করুন।',
      'Ordnen Sie nach TeKaMoLo: Te -> Mo -> Lo.',
      'Wir fahren morgen mit dem Zug nach Berlin.',
      'Wir (Pos 1) → fahren (Pos 2) → morgen (Te) → mit dem Zug (Mo) → nach Berlin (Lo)।',
      'Put Wir first, verb fahren second, followed by morgen (Te), mit dem Zug (Mo), and nach Berlin (Lo).',
      { tokens: ['nach Berlin.', 'morgen', 'mit dem Zug', 'Wir fahren'] },
    ),
    makeExercise(
      'ges-10',
      'wordOrder',
      'A2 গ্র্যান্ড টেস্ট: শব্দগুলো সাজিয়ে Akkusativ Relativsatz তৈরি করুন।',
      'Make a sentence with a relative clause (Akkusativ Maskulin).',
      'Das ist der Mann, den ich gestern gesehen habe.',
      'Das ist der Mann, (Hauptsatz) → den ich gestern (Relativsatz) → gesehen habe. (Verb am Ende)।',
      'Place Das ist der Mann, first, followed by relative pronoun den ich gestern, and gesehen habe at the end.',
      { tokens: ['gesehen habe.', 'Das ist der Mann,', 'den ich gestern'] },
    ),
  ],
}

export const a2Kapitel28_30: GrammarRule[] = [a2Kapitel28, a2Kapitel29, a2Kapitel30]

