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

const a2Kapitel16: GrammarRule = {
  id: 'a2-kapitel-16-wechselpraepositionen-wohin-akkusativ',
  level: 'A2',
  chapter: 'Kapitel 16',
  category: 'Präpositionen',
  titleDe: 'Wechselpräpositionen II — Wohin? (Akkusativ) & Aktionsverben',
  titleBn: 'অধ্যায় ১৬: Wechselpräpositionen II — „Wohin?“ (Akkusativ) ও গতির ক্রিয়া',
  titleEn: 'Two-Way Prepositions II — Direction „Wohin?“ (Akkusativ) & Action Verbs',
  formula:
    'Wohin? (গতি / স্থানান্তর A → B) → Wechselpräposition + Akkusativ! | der → den (শুধু পুংলিঙ্গ বদলায়!) | das → das (ins / ans / aufs) | die (Sg. & Pl.) → die',
  explanationBn: `Kapitel 15-এ আমরা শিখেছি: **জিনিসটি কোথায় স্থির আছে (Wo?) → Dativ**।
আজ আমরা সেই ৯টি দ্বিমুখী প্রিপোজিশনের (*in, an, auf, unter, über, vor, hinter, neben, zwischen*) দ্বিতীয় ও বিপরীত দিকটি শিখব: **Wohin? (কোনদিকে যাচ্ছে বা আমি জিনিসটিকে কোনদিকে রাখছি?) → Akkusativ!**

**A1-এর সাথে তুলনা (কেন „ins Kino“ হয়?):**
A1-এ আপনি মুখস্থ করেছিলেন *Ich gehe **ins** Kino* বা *Wir fahren **ans** Meer*। এর আসল কারণ হলো *gehen* এবং *fahren* এখানে জায়গা A থেকে জায়গা B-তে যাওয়া (**Wohin?**) বোঝাচ্ছে—তাই **in + das = ins (Akkusativ)** এবং **an + das = ans (Akkusativ)** হয়েছে!

**ব্রেনে সেভ করার জাদু-কৌশল — ৪ জোড়া „যমজ ক্রিয়া“ (The Verb Twins):**
জার্মানে স্থির থাকা (Wo? = Dativ) এবং রাখা/বসানো (Wohin? = Akkusativ)-এর জন্য জোড়ায় জোড়ায় ৪টি ক্রিয়া আছে:
১. **liegen** (শুয়ে থাকা — Wo?) ↔ **legen** (চ্যাপ্টা করে রাখা — Wohin?): *Ich **lege** das Handy auf **den** Tisch.* (নিয়মিত: *hat gelegt*)
২. **stehen** (দাঁড়িয়ে থাকা — Wo?) ↔ **stellen** (খাড়া করে রাখা — Wohin?): *Sie **stellt** die Flasche in **den** Kühlschrank.* (নিয়মিত: *hat gestellt*)
৩. **sitzen** (বসে থাকা — Wo?) ↔ **setzen** (বসানো / বসা — Wohin?): *Der Vater **setzt** das Kind auf **das** Sofa.* (নিয়মিত: *hat gesetzt*)
৪. **hängen** (ঝুলে থাকা — Wo? | Perfekt: *hat gehangen*) ↔ **hängen** (ঝোলানো — Wohin? | Perfekt: *hat gehängt*): *Ich **hänge** das Foto an **die** Wand.*

**Akkusativ আর্টিকেল পরিবর্তনের শর্টকাট (১টাই বদলায়!):**
Dativ-এ চারটিই বদলাত, কিন্তু **Akkusativ-এ শুধু পুংলিঙ্গ (der) বদলে den / einen হয়**! বাকি তিনটি (das, die, die Plural) **একদমই বদলায় না**:
- **der** Tisch → auf **den** Tisch / auf **einen** Tisch
- **das** Bett → auf **das** Bett (এবং **in + das = ins**, **an + das = ans**, **auf + das = aufs**)
- **die** Wand → an **die** Wand / an **eine** Wand
- **die** Stühle (Pl.) → zwischen **die** Stühle (শেষে কোন **-n** যোগ হবে না!)

**১-সেকেন্ডের Decision Tree:**
বাক্যে কি কোনো **কর্ম (Akkusativ-Objekt: ফোন, বই, ছবি)** আছে যেটাকে হাত দিয়ে এক জায়গা থেকে অন্য জায়গায় রাখা হচ্ছে, অথবা মানুষ নিজে A থেকে B-তে যাচ্ছে (*gehen, fahren, fliegen*)? → তাহলে প্রশ্ন **Wohin? = Akkusativ**!`,
  explanationEn:
    'The nine two-way prepositions (in, an, auf, unter, über, vor, hinter, neben, zwischen) take the Akkusativ case whenever they answer "Wohin?" (Where to?—indicating movement or placement from point A to point B). Action verbs of placement pair directly with the static verbs from Chapter 15: legen (to lay flat, reg. hat gelegt) vs. liegen; stellen (to place upright, reg. hat gestellt) vs. stehen; setzen (to seat, reg. hat gesetzt) vs. sitzen; and hängen (to hang something up, reg. hat gehängt) vs. static hängen (hat gehangen). Movement verbs like gehen, fahren, and fliegen with a destination also take Akkusativ. In the Akkusativ, only masculine der changes to den/einen; das (contracting as in+das=ins, an+das=ans, auf+das=aufs), feminine die, and plural die (with no -n on the noun) remain unchanged.',
  tables: [
    {
      title: '৪ জোড়া যমজ ক্রিয়া (Wo? Dativ বনাম Wohin? Akkusativ ও Perfekt পার্থক্য)',
      headers: ['Wo? (স্থির — Dativ)', 'Perfekt (Wo?)', 'Wohin? (কাজ/রাখা — Akkusativ)', 'Perfekt (Wohin?)'],
      rows: [
        ['liegen (শুয়ে থাকা)', 'hat gelegen (অনিয়মিত)', 'legen (শুইয়ে রাখা)', 'hat gelegt (নিয়মিত)'],
        ['stehen (দাঁড়িয়ে থাকা)', 'hat gestanden (অনিয়মিত)', 'stellen (খাড়া রাখা)', 'hat gestellt (নিয়মিত)'],
        ['sitzen (বসে থাকা)', 'hat gesessen (অনিয়মিত)', 'setzen (বসিয়ে দেওয়া)', 'hat gesetzt (নিয়মিত)'],
        ['hängen (ঝুলে থাকা)', 'hat gehangen (অনিয়মিত)', 'hängen (ঝুলিয়ে দেওয়া)', 'hat gehängt (নিয়মিত)'],
      ],
    },
    {
      title: 'Wohin? (Akkusativ) আর্টিকেল ও সংক্ষিপ্ত রূপ (ins / ans / aufs) ছক',
      headers: ['লিঙ্গ (Genus)', 'Nominativ', 'Akkusativ (শুধু der বদলায়!)', 'Wohin? উদাহরণ ও সংক্ষিপ্ত রূপ'],
      rows: [
        ['পুংলিঙ্গ (Maskulin)', 'der Tisch / ein Tisch', 'den / einen', 'auf den Tisch / in den Park / neben einen Stuhl'],
        ['ক্লীবলিঙ্গ (Neutrum)', 'das Kino / ein Sofa', 'das / ein (অপরিবর্তিত)', 'ins Kino (in+das) / ans Meer (an+das) / aufs Bett (auf+das)'],
        ['স্ত্রীলিঙ্গ (Feminin)', 'die Wand / eine Tasche', 'die / eine (অপরিবর্তিত)', 'an die Wand / in die Tasche / vor die Tür'],
        ['বহুবচন (Plural)', 'die Tische', 'die (অপরিবর্তিত, -n নেই!)', 'zwischen die Tische / auf die Stühle'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (Aktionsverben + Wohin? Akkusativ)',
      headers: ['Satztyp (বাক্যের ধরন)', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte', 'Ende (গন্তব্য / Partizip II)'],
      rows: [
        ['হ্যাঁ-বোধক (legen)', 'Ich', 'lege', 'das neue Handy', 'auf den Schreibtisch.'],
        ['হ্যাঁ-বোধক (gehen + ins)', 'Wir', 'gehen', 'heute Abend zusammen', 'ins Kino.'],
        ['না-বোধক (Modal + stellen)', 'Du', 'darfst', 'die Flasche nicht unter den Tisch', 'stellen.'],
        ['হ্যাঁ-না প্রশ্ন (Perfekt hängen)', 'Hast', 'du', 'deine Jacke schon in den Schrank', 'gehängt?'],
        ['W-প্রশ্ন (Warum + legen)', 'Warum', 'legst', 'du den Schlüssel immer', 'neben das Telefon?'],
        ['Nebensatz-এ (ভবিষ্যৎ যোগ)', '..., weil', 'ich', 'die Blumen in die Vase', 'stelle.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'স্বরবর্ণ ট্রিক (ই বনাম এ): স্থির থাকা ক্রিয়াগুলোতে ভেতরের স্বরবর্ণ „i / e / ä“ লম্বা (l-ie-gen, st-eh-en, s-i-tzen) এবং এরা অনিয়মিত; আর কাজ/রাখার ক্রিয়াগুলোতে „e / ä“ (l-e-gen, st-e-llen, s-e-tzen) এবং এরা সবসময় নিয়মিত (-t দিয়ে শেষ হয়)!',
    'শুধু পুংলিঙ্গ বদলায়: Wohin? (Akkusativ) হলে মাথায় শুধু একটি প্রশ্ন রাখুন—„শব্দটি কি der?“ উত্তর হ্যাঁ হলে den বসান; das বা die হলে একদমই বদলাবেন না!',
    'সংক্ষিপ্ত রূপ (ins, ans, aufs): „in das Kino“ না বলে „ins Kino“, এবং „an das Meer“ না বলে „ans Meer“ বলুন। তবে মনে রাখবেন: „im / am“ হলো Dativ (Wo?), আর „ins / ans“ হলো Akkusativ (Wohin?)!',
    'hängen-এর গোপন রহস্য: ছবি নিজে ঝুলছে → hat an der Wand gehangen (Dativ); কিন্তু আমি ছবিটি ঝুলিয়েছি → habe es an die Wand gehängt (Akkusativ)!',
  ],
  examTrapsBn: [
    'ভুল #১ (যমজ ক্রিয়া গুলিয়ে ফেলা — liegen/legen, stehen/stellen): ভুল: Ich liege das Buch auf den Tisch. / Er steht die Tasse auf den Tisch. | কেন ভুল হয়: কোনো বস্তু রাখাকে ইংরেজি "lie/stand" ভেবে ব্যবহার করা। কোনো বস্তুকে „রাখা“ বোঝাতে সবসময় legen বা stellen বসবে! | সঠিক: Ich lege das Buch auf den Tisch. / Er stellt die Tasse auf den Tisch.',
    'ভুল #২ (Wohin?-এর পর Dativ বসিয়ে দেওয়া): ভুল: Wir gehen heute im Kino. / Sie legt das Handy auf dem Bett. | কেন ভুল হয়: গন্তব্য বা স্থানান্তরে (Wohin?) Dativ বসালে অর্থ ভুল হয়ে যায়। | সঠিক: Wir gehen heute ins Kino. / Sie legt das Handy auf das (aufs) Bett.',
    'ভুল #৩ (বহুবচন Akkusativ-এ অযথা -n যোগ করা): ভুল: Er stellt die Schuhe unter den Betten. (যখন বোঝাতে চান „রাখছে“) | কেন ভুল হয়: Plural Dativ-এর অভ্যাসবশত Akkusativ-এও den ...-n করে দেওয়া। Wohin?-এ বহুবচন শুধু die থাকে! | সঠিক: Er stellt die Schuhe unter die Betten.',
    'ভুল #৪ (Perfekt-এ gehangen ও gehängt গুলিয়ে ফেলা): ভুল: Ich habe das Bild an die Wand gehangen. | কেন ভুল হয়: কাজ (Wohin? + Akkusativ-Objekt) বোঝালে নিয়মিত রূপ gehängt হয়, gehangen নয়। | সঠিক: Ich habe das Bild an die Wand gehängt.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Ich lege das neue Handy auf den Schreibtisch.',
      'ইখ লেগে দাস নয়ে হ্যান্ডি আউফ ডেন শ্‌রাইবটিশ।',
      'I am putting (laying) the new mobile phone onto the desk.',
      'আমি নতুন মোবাইল ফোনটি ডেস্কের ওপর রাখছি।',
      'Ich',
      'lege',
      'das neue Handy',
      'auf den Schreibtisch.',
    ),
    makeExample(
      'affirmative',
      'Meine Mutter stellt die kalte Milch in den Kühlschrank.',
      'মাইনে মুটার শ্টেল্ট ডি কাল্টে মিলখ ইন ডেন ক্যুলশ্‌রাংক।',
      'My mother is putting the cold milk into the refrigerator.',
      'আমার মা ঠান্ডা দুধটি ফ্রিজের ভেতর রাখছেন।',
      'Meine Mutter',
      'stellt',
      'die kalte Milch',
      'in den Kühlschrank.',
    ),
    makeExample(
      'affirmative',
      'Wir gehen heute Abend zusammen ins Kino.',
      'ভিয়ার গেহেন হয়টে আবেন্ট ৎসুজামেন ইন্স কিনো।',
      'We are going to the cinema together this evening.',
      'আমরা আজ সন্ধ্যায় একসাথে সিনেমা হলে যাচ্ছি।',
      'Wir',
      'gehen',
      'heute Abend zusammen',
      'ins Kino.',
    ),
    makeExample(
      'affirmative',
      'Der Vater setzt das kleine Kind auf das Sofa.',
      'ডেয়ার ফাটার জেটসট দাস ক্লাইনে কিন্ট আউফ দাস জোফা।',
      'The father seats the small child onto the sofa.',
      'বাবা ছোট শিশুটিকে সোফার ওপর বসাচ্ছেন।',
      'Der Vater',
      'setzt',
      'das kleine Kind',
      'auf das Sofa.',
    ),
    makeExample(
      'negative',
      'Ich hänge das alte Foto nicht an diese Wand.',
      'ইখ হেঙে দাস আল্টে ফটো নিখট আন ডিজে ভান্ট।',
      'I am not hanging the old photo on this wall.',
      'আমি পুরোনো ছবিটি এই দেয়ালে ঝোলাচ্ছি না।',
      'Ich',
      'hänge',
      'das alte Foto nicht',
      'an diese Wand.',
    ),
    makeExample(
      'negative',
      'Er legt seine schmutzigen Schuhe nie auf den Teppich.',
      'এয়ার লেগট জাইনে শ্মুটসিগেন শুহে নি আউফ ডেন টেপিখ।',
      'He never puts his dirty shoes onto the carpet.',
      'সে কখনোই তার নোংরা জুতা কার্পেটের ওপর রাখে না।',
      'Er',
      'legt',
      'seine schmutzigen Schuhe nie',
      'auf den Teppich.',
    ),
    makeExample(
      'negative',
      'Wir fahren am Wochenende leider nicht ans Meer.',
      'ভিয়ার ফারেন আম ভখেনএন্ডে লাইডার নিখট আন্স মেয়ার।',
      'Unfortunately, we are not driving to the sea on the weekend.',
      'দুঃখজনকভাবে সপ্তাহান্তে আমরা সমুদ্রে যাচ্ছি না।',
      'Wir',
      'fahren',
      'am Wochenende leider nicht',
      'ans Meer.',
    ),
    makeExample(
      'negative',
      'Du darfst die leere Flasche nicht unter den Tisch stellen.',
      'দু ডার্ফস্ট ডি লেরে ফ্লাশে নিখট উন্টার ডেন টিশ শ্টেলেন।',
      'You are not allowed to put the empty bottle under the table.',
      'তোমার খালি বোতলটি টেবিলের নিচে রাখার অনুমতি নেই।',
      'Du',
      'darfst',
      'die leere Flasche nicht unter den Tisch',
      'stellen.',
    ),
    makeExample(
      'yesNoQuestion',
      'Stellst du bitte die Blumen in die rote Vase?',
      'শ্টেল্স্ট দু বিটে ডি ব্লুমেন ইন ডি রোটে ভাজে?',
      'Will you please put the flowers into the red vase?',
      'তুমি কি দয়া করে ফুলগুলো লাল ফুলদানিতে রাখবে?',
      'Stellst',
      'du',
      'bitte die Blumen',
      'in die rote Vase?',
    ),
    makeExample(
      'yesNoQuestion',
      'Legt ihr die schweren Koffer hinter die Tür?',
      'লেগট ইয়ার ডি শ্ভেরেন কফার হিন্টার ডি ট্যুয়ার?',
      'Are you all putting the heavy suitcases behind the door?',
      'তোমরা কি ভারী স্যুটকেসগুলো দরজার পেছনে রাখছ?',
      'Legt',
      'ihr',
      'die schweren Koffer',
      'hinter die Tür?',
    ),
    makeExample(
      'yesNoQuestion',
      'Geht dein Bruder nach der Arbeit noch in den Supermarkt?',
      'গেট ডাইন ব্রুডার নাখ ডেয়ার আরবাইট নখ ইন ডেন জুপারমার্কট?',
      'Is your brother still going to the supermarket after work?',
      'কাজের পর তোমার ভাই কি এখনো সুপারমার্কেটে যাচ্ছে?',
      'Geht',
      'dein Bruder',
      'nach der Arbeit noch',
      'in den Supermarkt?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du deine Winterjacke schon in den Schrank gehängt?',
      'হাস্ট দু ডাইনে ভিন্টারইয়াকে শোন ইন ডেন শ্‌রাংক গেহেংট?',
      'Have you already hung your winter jacket into the wardrobe?',
      'তুমি কি ইতিমধ্যে তোমার শীতের জ্যাকেটটি আলমারিতে ঝুলিয়ে রেখেছ?',
      'Hast',
      'du',
      'deine Winterjacke schon in den Schrank',
      'gehängt?',
    ),
    makeExample(
      'wQuestion',
      'Wohin fährst du am Samstag mit dem Zug?',
      'ভোহিন ফেয়ার্স্ট দু আম জাম্সটাগ মিট ডেম ৎসুগ?',
      'Where are you traveling by train on Saturday?',
      'শনিবারে তুমি ট্রেনে করে কোথায় (কোনদিকে) যাচ্ছ?',
      'Wohin',
      'fährst',
      'du am Samstag',
      'mit dem Zug?',
    ),
    makeExample(
      'wQuestion',
      'Warum legst du deinen Schlüssel immer neben das Telefon?',
      'ভারুম লেগস্ট দু ডাইনেন শ্ল্যুসেল ইমার নেবেন দাস টেলিফোন?',
      'Why do you always put your key next to the telephone?',
      'তুমি সবসময় তোমার চাবিটি টেলিফোনের পাশে রাখো কেন?',
      'Warum',
      'legst',
      'du deinen Schlüssel immer',
      'neben das Telefon?',
    ),
    makeExample(
      'wQuestion',
      'Wer hat die große Lampe über den Esstisch gehängt?',
      'ভেয়ার হাট ডি গ্রোসে লাম্পে উবার ডেন এসটিশ গেহেংট?',
      'Who hung the big lamp above the dining table?',
      'খাবার টেবিলের ওপরে বড় বাতিটি কে ঝুলিয়েছে?',
      'Wer',
      'hat',
      'die große Lampe über den Esstisch',
      'gehängt?',
    ),
  ],
  exercises: [
    makeExercise(
      'wakk-01',
      'fillBlank',
      'রাখা বা স্থানান্তর (Wohin?) বোঝাতে পুংলিঙ্গ „der Tisch“-এর সঠিক Akkusativ আর্টিকেল বেছে নিন।',
      'Ich lege die Zeitung auf ___ Tisch (der).',
      'den',
      'এখানে lege (রাখা = Wohin?) কাজ বোঝাচ্ছে—তাই Akkusativ হবে। আর পুংলিঙ্গ der-এর Akkusativ রূপ হলো den। dem হলো Dativ (Wo?)।',
      'Because legen indicates placement (Wohin?), use Akkusativ: masculine der changes to den.',
      { choices: ['den', 'dem', 'der'] },
    ),
    makeExercise(
      'wakk-02',
      'fillBlank',
      'বাক্যে কর্ম (die sauberen Teller) ও গন্তব্য (auf den Tisch) দেখে সঠিক ক্রিয়া বেছে নিন।',
      'Ich ___ die sauberen Teller jetzt auf den Tisch.',
      'stelle',
      'প্লেটগুলোকে রাখা হচ্ছে (Wohin? + Akkusativ auf den Tisch)—তাই কাজের ক্রিয়া stelle (stellen) বসবে। stehe ও sitze স্থির অবস্থার (Wo?) ক্রিয়া।',
      'Putting plates onto the table requires the action verb stellen (ich stelle) paired with Akkusativ auf den Tisch.',
      { choices: ['stelle', 'stehe', 'sitze'] },
    ),
    makeExercise(
      'wakk-03',
      'fillBlank',
      'গতির দিক (Wohin?) বোঝাতে সঠিক সংক্ষিপ্ত প্রিপোজিশন রূপ বেছে নিন।',
      'Heute Abend gehen wir alle zusammen ___ Kino (das).',
      'ins',
      'gehen এখানে A থেকে সিনেমা হলের দিকে যাওয়া (Wohin?) বোঝাচ্ছে, তাই in + das = ins বসবে। im হলো Dativ (Wo?) এবং in der স্ত্রীলিঙ্গ Dativ।',
      'Going to the cinema answers "Wohin?", so use Akkusativ in + das = ins (not Dativ im).',
      { choices: ['ins', 'im', 'in der'] },
    ),
    makeExercise(
      'wakk-04',
      'fillBlank',
      '„hängen“-এর Perfekt-এ „Wohin?“ (ঝুলিয়েছে) বোঝাতে সঠিক Partizip II বেছে নিন।',
      'Er hat das schöne Bild an die Wand ___.',
      'gehängt',
      'এখানে an die Wand (Akkusativ) থাকায় এটি ছবিটি ঝোলানোর কাজ (Wohin?) বোঝাচ্ছে—তাই নিয়মিত রূপ gehängt বসবে। gehangen বসে স্থির অবস্থায় (an der Wand)।',
      'Because an die Wand is Akkusativ (action of hanging something up), use the regular Partizip II gehängt (not gehangen).',
      { choices: ['gehängt', 'gehangen', 'hängen'] },
    ),
    makeExercise(
      'wakk-05',
      'fillBlank',
      'ক্লীবলিঙ্গ „das Sofa“-এর সঠিক Wohin? (Akkusativ) আর্টিকেল বেছে নিন।',
      'Die Mutter setzt das müde Kind auf ___ Sofa (das).',
      'das',
      'setzt (বসাচ্ছে = Wohin?) বলে Akkusativ হবে, আর ক্লীবলিঙ্গ das-এর Akkusativ রূপ অপরিবর্তিত থাকে (das)। dem হলো Dativ এবং den হলো পুংলিঙ্গ।',
      'Setzen takes Wohin? (Akkusativ), and neuter das stays das in the Akkusativ.',
      { choices: ['das', 'dem', 'den'] },
    ),
    makeExercise(
      'wakk-06',
      'transform',
      'স্থির অবস্থার (Wo?) বাক্যটিকে „Ich stelle ...“ দিয়ে কাজের (Wohin?) বাক্যে রূপান্তর করুন।',
      'Wo? → Wohin?: „Die Flasche steht auf dem Tisch.“ → „Ich stelle ...“',
      'Ich stelle die Flasche auf den Tisch.',
      'যমজ ক্রিয়া stehen বদলে হবে stellen (ich stelle), এবং auf dem Tisch (Dativ) বদলে হয়ে যাবে auf den Tisch (Akkusativ)!',
      'Switch from static stehen + Dativ (auf dem Tisch) to active stellen + Akkusativ (auf den Tisch).',
      {
        choices: [
          'Ich stelle die Flasche auf den Tisch.',
          'Ich stelle die Flasche auf dem Tisch.',
          'Ich stehe die Flasche auf den Tisch.',
        ],
      },
    ),
    makeExercise(
      'wakk-07',
      'transform',
      'নিচের ভুল বাক্যটি সংশোধন করুন: „Sie liegt das Handy in dem Tasche.“',
      'Korrigieren Sie: „Sie liegt das Handy in dem Tasche.“',
      'Sie legt das Handy in die Tasche.',
      'এখানে তিনটি ঠিক করতে হবে: (১) রাখার জন্য ক্রিয়া হবে legt (liegt নয়); (২) die Tasche স্ত্রীলিঙ্গ; (৩) Wohin? বলে Akkusativ-এ in die Tasche হবে।',
      'Fix the verb to legt (action), and use feminine Akkusativ in die Tasche for Wohin?.',
      {
        choices: [
          'Sie legt das Handy in die Tasche.',
          'Sie liegt das Handy in der Tasche.',
          'Sie legt das Handy in der Tasche.',
        ],
      },
    ),
    makeExercise(
      'wakk-08',
      'transform',
      'বহুবচনসহ „Wohin?“ (Akkusativ)-এর কোন বাক্যটি ব্যাকরণগতভাবে সম্পূর্ণ সঠিক?',
      'Welcher Satz mit Plural im Akkusativ (Wohin?) ist richtig?',
      'Wir stellen die Stühle zwischen die Tische.',
      'stellen (Wohin?) থাকায় zwischen-এর পর বহুবচন Akkusativ বসবে: die Tische (কোনো -n নেই এবং den নয়)।',
      'With stellen (Wohin?), plural Akkusativ stays die Tische without den or -n.',
      {
        choices: [
          'Wir stellen die Stühle zwischen die Tische.',
          'Wir stellen die Stühle zwischen den Tischen.',
          'Wir stehen die Stühle zwischen die Tische.',
        ],
      },
    ),
    makeExercise(
      'wakk-09',
      'wordOrder',
      '„Ich lege“ দিয়ে শুরু করে শব্দগুলো সাজিয়ে সঠিক Wohin? বাক্য তৈরি করুন।',
      'Start with „Ich lege“.',
      'Ich lege das Buch auf den Tisch.',
      'Ich lege (Pos 1 ও 2) → কর্ম das Buch → গন্তব্য auf den Tisch. (Akkusativ)।',
      'Place Ich lege first, followed by the object das Buch, and the destination auf den Tisch.',
      { tokens: ['auf', 'den', 'das Buch', 'Tisch.', 'Ich lege'] },
    ),
    makeExercise(
      'wakk-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে „an die Wand“ যুক্ত W-প্রশ্ন তৈরি করুন।',
      'Make a W-question with „an die Wand“.',
      'Warum hängst du das Bild an die Wand?',
      'Warum (Pos 1) → ক্রিয়া hängst (Pos 2) → কর্তা du → কর্ম das Bild → গন্তব্য an die Wand?।',
      'Place Warum first, hängst second, du, das Bild, and an die Wand? at the end.',
      { tokens: ['an', 'du', 'die Wand?', 'hängst', 'das Bild', 'Warum'] },
    ),
  ],
}


const a2Kapitel17: GrammarRule = {
  id: 'a2-kapitel-17-wechselpraepositionen-alle-neun',
  level: 'A2',
  chapter: 'Kapitel 17',
  category: 'Präpositionen',
  titleDe: 'Wechselpräpositionen III — Die 9 Präpositionen im Detail',
  titleBn: 'অধ্যায় ১৭: Wechselpräpositionen III — ৯টি দ্বিমুখী প্রিপোজিশনের পূর্ণাঙ্গ মাস্টারি',
  titleEn: 'Two-Way Prepositions III — Mastering All 9 Prepositions',
  formula:
    'Wo? (স্থির অবস্থান) → an/auf/in/über/unter/vor/hinter/neben/zwischen + Dativ | Wohin? (গতি/গন্তব্য) → an/auf/in/über/unter/vor/hinter/neben/zwischen + Akkusativ',
  explanationBn: `Kapitel 15 ও 16-এ আমরা শিখেছি **Wo? = Dativ** এবং **Wohin? = Akkusativ**। এখন আমরা জার্মানের সবচেয়ে দরকারি **৯টি Wechselpräpositionen**-এর বাস্তব প্রয়োগ শিখব, যেখানে শিক্ষার্থীদের সবচেয়ে বেশি সংশয় তৈরি হয়।

**বাস্তব ছবির সাহায্যে ৯টি প্রিপোজিশন মনে রাখার কৌশল:**

১. **an** (পাশে লেগে থাকা / উল্লম্ব বা খাড়া তল / সীমানা):
   - দেয়ালে ঝোলানো বা লাগানো (*an der Wand / an die Wand*)
   - জানালার ধারে বা দরজার পাশে দাঁড়ানো (*am Fenster, an der Tür*)
   - পানি বা জলাশয়ের ধারে (*am Meer, an den Strand, am Fluss*)

২. **auf** (অনুভূমিক সমতলে স্পর্শ করে ওপরে থাকা):
   - টেবিল, মেঝের ওপর স্পর্শ থাকা (*auf dem Tisch, auf den Boden*)
   - উন্মুক্ত স্থান বা সরকারি প্রতিষ্ঠান (*auf der Straße, auf dem Markt, auf der Post / Bank*)
   - দ্বীপ বা পাহাড়ে (*auf einer Insel, auf den Berg*)

৩. **in** (ত্রিমাত্রিক স্থানের ভেতর বা ঘেরা জায়গায় প্রবেশ):
   - ঘর, কামরা, বাক্সের ভেতর (*im Zimmer, in die Tasche, in den Schrank*)
   - দেশ/শহর যেখানে আর্টিকেল লাগে বা আর্টিকেল ছাড়া (*in Berlin, in die Schweiz, in den Iran*)

৪. **unter** (নিচে বা আচ্ছাদনের তলে / ভিড়ের মধ্যে):
   - টেবিল বা বিছানার নিচে (*unter dem Bett, unter den Tisch*)
   - অনেকের মাঝে (*unter den Leuten*)

৫. **über** (ওপরে ফাঁকা রেখে বা শূন্যে থাকা / পার হওয়া):
   - টেবিলের ওপরে বাতি ঝুলছে (*über dem Tisch*)
   - রাস্তা বা নদী পার হওয়া (*über die Straße gehen, über die Brücke fahren*)

৬. **vor** (সামনে):
   - দরজার বা বাড়ির সামনে (*vor dem Haus, vor die Tür*)

৭. **hinter** (পেছনে):
   - আলমারি বা পর্দার পেছনে (*hinter dem Schrank, hinter den Vorhang*)

৮. **neben** (পাশাপাশি / লাগোয়া কিন্তু স্পর্শ ছাড়া):
   - আমার পাশে বসা (*neben mir sitzen, sich neben mich setzen*)

৯. **zwischen** (দুই বা ততোধিকের মাঝখানে):
   - দুটি চেয়ারের মাঝে (*zwischen den Stühlen, zwischen die Stühle*)

**Goethe পরীক্ষার সবচেয়ে বড় দ্বন্দ্ব — „an“ বনাম „auf“:**
- **auf** মানে সমতল অনুভূমিক তলে স্পর্শ করে থাকা: *Das Buch liegt **auf** dem Tisch.*
- **an** মানে খাড়া/উল্লম্ব তলে বা কিনারায় থাকা: *Das Bild hängt **an** der Wand.* / *Wir stehen **am** Fenster.*`,
  explanationEn:
    'This chapter provides a complete spatial breakdown of all nine two-way prepositions: an (vertical contact, edges, bodies of water), auf (horizontal contact, open public spaces, islands), in (enclosed 3D containers, buildings, rooms), unter (under, beneath, among), über (above without contact, across a bridge/street), vor (in front of), hinter (behind), neben (next to, side-by-side), and zwischen (between two or more). Each preposition strictly follows the case rule: Dativ for static location (Wo?), and Akkusativ for direction/motion from A to B (Wohin?). Remember the key spatial contrast: auf is horizontal top contact, while an is vertical side contact or edge alignment.',
  tables: [
    {
      title: '৯টি দ্বিমুখী প্রিপোজিশনের স্থানিক অর্থ ও কেস ব্যবহারের ম্যাট্রিক্স',
      headers: ['Präposition', 'স্থানিক চিত্র (Spatial Logic)', 'Wo? + Dativ (স্থির)', 'Wohin? + Akkusativ (গতি)'],
      rows: [
        ['in', 'ত্রিমাত্রিক ঘেরা স্থান / পাত্রের ভেতর', 'Er ist im Büro / im Park.', 'Er geht ins Büro / in den Park.'],
        ['an', 'খাড়া তল / কিনারায় / পানির ধারে', 'Das Foto hängt an der Wand.', 'Ich hänge das Foto an die Wand.'],
        ['auf', 'অনুভূমিক তলে স্পর্শ করে ওপরে', 'Die Tasse steht auf dem Tisch.', 'Ich stelle die Tasse auf den Tisch.'],
        ['unter', 'নিচে / তলদেশে / আচ্ছাদনের নিচে', 'Der Hund schläft unter dem Bett.', 'Der Ball rollt unter das Bett.'],
        ['über', 'শূন্যে ওপরে / স্পর্শ ছাড়া / পার হওয়া', 'Die Lampe hängt über dem Tisch.', 'Das Flugzeug fliegt über die Stadt.'],
        ['vor', 'সামনে / প্রবেশপথের আগে', 'Das Auto steht vor der Garage.', 'Er fährt das Auto vor die Garage.'],
        ['hinter', 'পেছনে / দৃষ্টিসীমার আড়ালে', 'Der Besen steht hinter der Tür.', 'Stell den Besen hinter die Tür.'],
        ['neben', 'পাশে / সমান্তরালে স্পর্শ ছাড়া', 'Sie sitzt neben meiner Schwester.', 'Sie setzt sich neben meine Schwester.'],
        ['zwischen', 'দুই বা ততোধিকের ঠিক মাঝে', 'Er sitzt zwischen zwei Freunden.', 'Er setzt sich zwischen zwei Freunde.'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (৯টি প্রিপোজিশনের বাক্য গঠন)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2', 'Pos 3 / Mitte', 'Ende (প্রিপোজিশনাল ফ্রেজ / ভার্ব)'],
      rows: [
        ['হ্যাঁ-বোধক (auf + Akkusativ)', 'Ich', 'lege', 'die Zeitung', 'auf den Küchentisch.'],
        ['হ্যাঁ-বোধক (zwischen + Dativ)', 'Die kleine Katze', 'schläft', 'ruhig', 'zwischen den Kissen.'],
        ['না-বোধক (unter + Akkusativ)', 'Wir', 'werfen', 'den Müll nicht', 'unter das Sofa.'],
        ['হ্যাঁ-না প্রশ্ন (an + Dativ)', 'Stehst', 'du', 'schon', 'an der Haltestelle?'],
        ['W-প্রশ্ন (über + Akkusativ)', 'Warum', 'fliegt', 'der Hubschrauber so tief', 'über die Häuser?'],
        ['Nebensatz-এ (hinter + Dativ)', '..., weil', 'mein Fahrrad', 'hinter dem Haus', 'steht.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'পানি বা জলাশয়ের ধার মানেই an: নদী (*am Fluss*), সমুদ্র (*ans Meer / am Meer*), হ্রদ (*an den See / am See*)—এগুলোতে সবসময় an বসে, auf বা in নয়!',
    'উন্মুক্ত বা অফিশিয়াল জায়গা মানেই auf: বাজারে (*auf dem Markt*), রাস্তায় (*auf der Straße*), পোস্ট অফিসে (*auf der Post*), ব্যাংকে (*auf der Bank*) auf প্রচলিত।',
    'über-এর গতি বনাম স্পর্শ: টেবিলের ওপরে বাতি ঝুলছে স্পর্শ ছাড়া (*über dem Tisch*); আবার রাস্তা পার হওয়া বোঝালেও über বসে (*über die Straße gehen*)।',
    'neben বনাম an: পাশে বসে থাকা স্পর্শ ছাড়া হলে neben (*neben dem Schrank*); কিন্তু দেয়াল বা জানালার কিনারায় লেগে থাকলে an (*an der Wand, am Fenster*)।',
  ],
  examTrapsBn: [
    'ভুল #১ (পানির ধারে in বা auf বসানো): ভুল: Wir fahren auf das Meer. / Ich stehe in dem Strand. | কেন ভুল হয়: ইংরেজির "on the beach" অনুবাদ করা। জার্মানে জলাশয়ের তীর সবসময় an নেয়। | সঠিক: Wir fahren ans Meer. / Ich stehe am Strand.',
    'ভুল #২ (দেয়ালে auf বসানো): ভুল: Das Bild hängt auf der Wand. | কেন ভুল হয়: দেয়ালে টাঙানো জিনিস অনুভূমিক নয়, উল্লম্ব খাড়া তলে থাকে—তাই an বসবে! | সঠিক: Das Bild hängt an der Wand.',
    'ভুল #৩ (über-এর ক্ষেত্রে Dativ বনাম Akkusativ প্যাঁচ): ভুল: Das Flugzeug fliegt über der Stadt. (যখন এক প্রান্ত থেকে অন্য প্রান্তে উড়ে যাওয়া বোঝাচ্ছে) | কেন ভুল হয়: শহরের ওপর দিয়ে উড়ে পার হয়ে যাওয়া একটি গন্তব্য/গতি, তাই Akkusativ হবে। | সঠিক: Das Flugzeug fliegt über die Stadt.',
    'ভুল #৪ (zwischen-এ দুই ব্যক্তির সর্বনাম কেস ভুল করা): ভুল: Setz dich zwischen du und ich! | কেন ভুল হয়: Wohin? হওয়ায় Akkusativ সর্বনাম বসবে। | সঠিক: Setz dich zwischen dich und mich! / Er sitzt zwischen dir und mir (Wo?).',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Ich lege die neue Zeitung auf den Küchentisch.',
      'ইখ লেগে ডি নয়ে ৎসাইটুং আউফ ডেন ক্যুখেনটিশ।',
      'I am putting the new newspaper on the kitchen table.',
      'আমি নতুন খবরের কাগজটি রান্নাঘরের টেবিলের ওপর রাখছি।',
      'Ich',
      'lege',
      'die neue Zeitung',
      'auf den Küchentisch.',
    ),
    makeExample(
      'affirmative',
      'Die kleine Katze schläft sehr ruhig zwischen den Kissen.',
      'ডি ক্লাইনে কাটসে শ্লেফট জেয়ার রুহিখ ৎসভিশেন ডেন কিসেন।',
      'The little cat is sleeping very quietly between the cushions.',
      'ছোট বিড়ালটি বালিশগুলোর মাঝে খুব শান্তভাবে ঘুমাচ্ছে।',
      'Die kleine Katze',
      'schläft',
      'sehr ruhig',
      'zwischen den Kissen.',
    ),
    makeExample(
      'affirmative',
      'Am Wochenende fahren wir zur Erholung ans Meer.',
      'আম ভখেনএন্ডে ফারেন ভিয়ার ৎসুর এয়ারহোলুং আন্স মেয়ার।',
      'On the weekend we are driving to the sea for relaxation.',
      'সপ্তাহান্তে আমরা বিশ্রামের জন্য সমুদ্রের ধারে যাচ্ছি।',
      'Am Wochenende',
      'fahren',
      'wir zur Erholung',
      'ans Meer.',
    ),
    makeExample(
      'affirmative',
      'Mein Bruder stellt das Fahrrad hinter das Haus.',
      'মাইন ব্রুডার শ্টেল্ট দাস ফাররাট হিন্টার দাস হাউস।',
      'My brother puts the bicycle behind the house.',
      'আমার ভাই সাইকেলটি বাড়ির পেছনে রাখছে।',
      'Mein Bruder',
      'stellt',
      'das Fahrrad',
      'hinter das Haus.',
    ),
    makeExample(
      'negative',
      'Wir werfen den Müll natürlich nicht unter das Sofa.',
      'ভিয়ার ভেরফেন ডেন ম্যুল নাট্যুরলিখ নিখট উন্টার দাস জোফা।',
      'We certainly do not throw the garbage under the sofa.',
      'আমরা অবশ্যই আবর্জনা সোফার নিচে ফেলছি না।',
      'Wir',
      'werfen',
      'den Müll natürlich nicht',
      'unter das Sofa.',
    ),
    makeExample(
      'negative',
      'Das alte Plakat hängt nicht mehr an dieser Wand.',
      'দাস আল্টে প্লাকাট হেংট নিখট মেয়ার আন ডিজার ভান্ট।',
      'The old poster is no longer hanging on this wall.',
      'পুরোনো পোস্টারটি আর এই দেয়ালে ঝুলছে না।',
      'Das alte Plakat',
      'hängt',
      'nicht mehr',
      'an dieser Wand.',
    ),
    makeExample(
      'negative',
      'Der Bus hält heute leider nicht vor dem Bahnhof.',
      'ডেয়ার বুস হেল্ট হয়টে লাইডার নিখট ফোর ডেম বানহোফ।',
      'Unfortunately the bus is not stopping in front of the station today.',
      'দুঃখজনকভাবে বাসটি আজ রেলস্টেশনের সামনে থামছে না।',
      'Der Bus',
      'hält',
      'heute leider nicht',
      'vor dem Bahnhof.',
    ),
    makeExample(
      'negative',
      'Niemand sitzt während der Pause neben dem neuen Kollegen.',
      'নিমান্ট জিটসট ভেরেন্ট ডেয়ার পাউজে নেবেন ডেম নয়েন কোলেগেন।',
      'Nobody is sitting next to the new colleague during the break.',
      'বিরতির সময় নতুন সহকর্মীর পাশে কেউ বসে নেই।',
      'Niemand',
      'sitzt',
      'während der Pause',
      'neben dem neuen Kollegen.',
    ),
    makeExample(
      'yesNoQuestion',
      'Stehst du schon an der Haltestelle und wartest auf mich?',
      'শ্টেহস্ট দু শোন আন ডেয়ার হাল্টেশ্টেলে উন্ট ভার্টেস্ট আউফ মিখ?',
      'Are you already standing at the bus stop waiting for me?',
      'তুমি কি ইতিমধ্যে বাস স্টপে দাঁড়িয়ে আমার জন্য অপেক্ষা করছ?',
      'Stehst',
      'du',
      'schon an der Haltestelle',
      'und wartest auf mich?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hängt die neue Lampe genau über dem runden Tisch?',
      'হেংট ডি নয়ে লাম্পে গেনাউ উবার ডেম রুন্ডেন টিশ?',
      'Is the new lamp hanging directly above the round table?',
      'নতুন বাতিটি কি গোল টেবিলটার ঠিক ওপরে ঝুলছে?',
      'Hängt',
      'die neue Lampe',
      'genau',
      'über dem runden Tisch?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du die Autoschlüssel in deine Jackentasche gesteckt?',
      'হাস্ট দু ডি আউটোশ্ল্যুসেল ইন ডাইনে ইয়াকেনটাশে গেশ্টেক্ট?',
      'Did you put the car keys into your jacket pocket?',
      'তুমি কি গাড়ির চাবিগুলো তোমার জ্যাকেটের পকেটে ঢুকিয়ে রেখেছ?',
      'Hast',
      'du',
      'die Autoschlüssel',
      'in deine Jackentasche gesteckt?',
    ),
    makeExample(
      'yesNoQuestion',
      'Sitzen die beiden Chefs zwischen den Mitarbeitern?',
      'জিটসেন ডি বাইডেন শেফস ৎসভিশেন ডেন মিটআরবাইটার্ন?',
      'Are both bosses sitting between the employees?',
      'দুই বস কি কর্মচারীদের মাঝখানে বসে আছেন?',
      'Sitzen',
      'die beiden Chefs',
      '',
      'zwischen den Mitarbeitern?',
    ),
    makeExample(
      'wQuestion',
      'Warum fliegt der Hubschrauber so tief über die Stadt?',
      'ভারুম ফ্লিগট ডেয়ার হুবশ্রাউবার জো টিফ উবার ডি শ্টাট?',
      'Why is the helicopter flying so low over the city?',
      'হেলিকপ্টারটি শহরের ওপর দিয়ে এত নিচু হয়ে উড়ছে কেন?',
      'Warum',
      'fliegt',
      'der Hubschrauber so tief',
      'über die Stadt?',
    ),
    makeExample(
      'wQuestion',
      'Wohin hast du meine Brille vorhin gelegt?',
      'ভোহিন হাস্ট দু মাইনে ব্রিলে ফোরহিন গেলেগট?',
      'Where did you put my glasses earlier?',
      'একটু আগে তুমি আমার চশমাটি কোথায় রেখেছিলে?',
      'Wohin',
      'hast',
      'du meine Brille vorhin',
      'gelegt?',
    ),
    makeExample(
      'wQuestion',
      'Wer wartet dort draußen vor der geschlossenen Tür?',
      'ভেয়ার ভার্টেট ডর্ট ড্রাউসেন ফোর ডেয়ার গেশ্লসেনেন ট্যুয়ার?',
      'Who is waiting out there in front of the closed door?',
      'বন্ধ দরজার সামনে বাইরে ওখানে কে অপেক্ষা করছে?',
      'Wer',
      'wartet',
      'dort draußen',
      'vor der geschlossenen Tür?',
    ),
  ],
  exercises: [
    makeExercise(
      'wex3-01',
      'fillBlank',
      'দেয়ালে টাঙানো (উল্লম্ব তল + স্থির অবস্থান Wo?) বোঝাতে সঠিক রূপ বাছুন।',
      'Die große Uhr hängt ___ Wand (die Wand).',
      'an der',
      'দেয়াল হলো উল্লম্ব খাড়া তল এবং ঘড়িটি ঝুলে আছে (Wo?), তাই an + Dativ (die Wand → an der Wand) হবে। auf der Wand অনুভূমিক তলের জন্য ভুল।',
      'A clock hangs on a vertical wall surface in a static position (Wo?), requiring an + Dativ: an der Wand.',
      { choices: ['an der', 'auf der', 'an die'] },
    ),
    makeExercise(
      'wex3-02',
      'fillBlank',
      'পানির ধারে যাওয়া (Wohin? + Akkusativ) বোঝাতে সঠিক সংক্ষিপ্ত রূপটি নিন।',
      'Im Sommer fahren wir für drei Wochen ___ Meer (das Meer).',
      'ans',
      'জলাশয়ের তীরে যাওয়া (Wohin?) বোঝাতে an + das = ans বসে। am Meer হলো স্থির অবস্থান (Wo?), আর ins Meer মানে পানির ভেতরে ডুবে যাওয়া।',
      'Traveling to the seaside answers Wohin?, requiring an + das = ans. Am Meer is static Wo?, and ins Meer means into the water.',
      { choices: ['ans', 'am', 'ins'] },
    ),
    makeExercise(
      'wex3-03',
      'fillBlank',
      'স্পর্শ ছাড়া শূন্যে ঝুলন্ত অবস্থা (Wo?) বোঝাতে সঠিক প্রিপোজিশন ও কেস বাছুন।',
      'Die Lampe hängt direkt ___ Esstisch (der Esstisch).',
      'über dem',
      'বাতিটি খাবার টেবিলের স্পর্শ ছাড়া ওপরে ঝুলছে এবং স্থির (Wo?), তাই über + Dativ (der Esstisch → dem) = über dem। auf dem স্পর্শ বোঝায়।',
      'A lamp hangs suspended above the table without contact (Wo?), requiring über + Dativ: über dem Esstisch.',
      { choices: ['über dem', 'auf dem', 'über den'] },
    ),
    makeExercise(
      'wex3-04',
      'fillBlank',
      'বিছানার নিচে জুতা রাখা (Wohin? + Akkusativ) বোঝাতে সঠিক রূপ নিন।',
      'Stell bitte deine Schuhe ___ Bett (das Bett)!',
      'unter das',
      'stellen হলো কাজের ক্রিয়া (Wohin?), তাই unter + Akkusativ বসবে। das Bett ক্লীবলিঙ্গ হওয়ায় Akkusativ-এ das অপরিবর্তিত থাকে: unter das।',
      'Stellen indicates direction/placement (Wohin?), so neuter das Bett stays unter das in the Akkusativ.',
      { choices: ['unter das', 'unter dem', 'unter den'] },
    ),
    makeExercise(
      'wex3-05',
      'fillBlank',
      'দুই ভাইয়ের মাঝখানে বসা (Wohin? + Plural Akkusativ) বাছুন।',
      'Das kleine Mädchen setzt sich ___ Brüder (die Brüder).',
      'zwischen die',
      'setzt sich গতি/বসার কাজ (Wohin?) বোঝাচ্ছে, তাই Akkusativ হবে। বহুবচনে Akkusativ হলো die Brüder (কোনো -n যোগ হয় না)। den Brüdern হলো Dativ।',
      'Sich setzen is an action of seating oneself (Wohin?), requiring plural Akkusativ: zwischen die Brüder (no extra -n).',
      { choices: ['zwischen die', 'zwischen den', 'zwischen der'] },
    ),
    makeExercise(
      'wex3-06',
      'transform',
      'ভুল প্রিপোজিশন ঠিক করুন: „Er legt das Buch an den Schreibtisch.“',
      'Korrigieren Sie: „Er legt das Buch an den Schreibtisch.“',
      'Er legt das Buch auf den Schreibtisch.',
      'ডেস্ক বা টেবিলের অনুভূমিক সমতলে জিনিস রাখলে an নয়, auf বসে (Wohin? বলে auf den Schreibtisch)।',
      'Placing an object onto the horizontal surface of a desk requires auf den Schreibtisch, not an.',
      {
        choices: [
          'Er legt das Buch auf den Schreibtisch.',
          'Er legt das Buch an dem Schreibtisch.',
          'Er liegt das Buch auf dem Schreibtisch.',
        ],
      },
    ),
    makeExercise(
      'wex3-07',
      'transform',
      'বাক্যটির অর্থ অনুযায়ী Wo? নাকি Wohin? বুঝে সঠিক রূপটি বেছে নিন।',
      'Wählen Sie: (die Katze / laufen / hinter / das Sofa)',
      'Die Katze läuft hinter das Sofa.',
      'লুকানোর জন্য সোফার পেছনে দৌড়ে যাওয়া একটি দিক/গতি (Wohin?), তাই hinter + Akkusativ (das Sofa) হবে।',
      'Running behind the sofa indicates destination/movement (Wohin?), requiring hinter das Sofa in the Akkusativ.',
      {
        choices: [
          'Die Katze läuft hinter das Sofa.',
          'Die Katze läuft hinter dem Sofa.',
          'Die Katze liegt hinter das Sofa.',
        ],
      },
    ),
    makeExercise(
      'wex3-08',
      'transform',
      'নিচের কোন বাক্যটিতে স্থির অবস্থান (Wo?) এবং Dativ কেস ১০০% সঠিক?',
      'Welcher Satz ist grammatisch völlig richtig?',
      'Das Fahrrad steht vor der roten Tür.',
      'die Tür স্ত্রীলিঙ্গ এবং steht স্থির অবস্থান (Wo?) বোঝায়, তাই Dativ-এ vor der roten Tür হয়েছে। বাকি অপশনগুলোতে Akkusativ (die) বা ভুল ক্রিয়া আছে।',
      'Steht expresses static location (Wo?), so feminine die Tür correctly becomes Dativ vor der roten Tür.',
      {
        choices: [
          'Das Fahrrad steht vor der roten Tür.',
          'Das Fahrrad steht vor die rote Tür.',
          'Das Fahrrad stellt vor der roten Tür.',
        ],
      },
    ),
    makeExercise(
      'wex3-09',
      'wordOrder',
      '„Wir setzen uns“ দিয়ে শুরু করে সঠিক Wohin? বাক্য তৈরি করুন।',
      'Start with „Wir setzen uns“.',
      'Wir setzen uns neben das offene Fenster.',
      'Wir setzen uns (Pos 1 ও 2) → neben + Akkusativ (das offene Fenster)।',
      'Put Wir setzen uns first, followed by destination neben das offene Fenster.',
      { tokens: ['das', 'offene', 'Fenster.', 'Wir setzen uns', 'neben'] },
    ),
    makeExercise(
      'wex3-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে স্থির অবস্থান (Wo? + Dativ)-এর প্রশ্ন তৈরি করুন।',
      'Make a question (Wo? + Dativ).',
      'Liegt der Schlüssel auf dem Regal?',
      'Liegt (Pos 1) → der Schlüssel (Subjekt) → auf dem Regal? (Dativ স্থান)।',
      'Put Liegt first, followed by der Schlüssel, and auf dem Regal? at the end.',
      { tokens: ['dem', 'Liegt', 'Regal?', 'der Schlüssel', 'auf'] },
    ),
  ],
}


const a2Kapitel18: GrammarRule = {
  id: 'a2-kapitel-18-reflexive-verben-akkusativ',
  level: 'A2',
  chapter: 'Kapitel 18',
  category: 'Verben & Tempora',
  titleDe: 'Reflexive Verben im Akkusativ (sich freuen, sich ärgern, sich beeilen)',
  titleBn: 'অধ্যায় ১৮: আত্মবাচক ক্রিয়া — Reflexive Verben (Akkusativ সর্বনাম)',
  titleEn: 'Reflexive Verbs with Akkusativ Pronouns',
  formula:
    'Subjekt + Verb (Pos 2) + Reflexivpronomen im Akkusativ (mich / dich / sich / uns / euch / sich) + Ergänzung | Nebensatz: ..., weil + Subjekt + Reflexivpronomen + ... + Verb (ENDE)',
  explanationBn: `জার্মান ভাষায় অনেকগুলো ক্রিয়া আছে যেখানে কাজটা কর্তার নিজের ওপর ফিরে আসে। এদেরকে বলে **Reflexive Verben (আত্মবাচক ক্রিয়া)**। যেমন বাংলায় আমরা বলি *"আমি প্রস্তুত হচ্ছি"* বা *"সে তাড়াহুড়ো করছে"*—জার্মানে এই বাক্যগুলোতে কর্তার সাথে মিলিয়ে একটি অতিরিক্ত **Reflexivpronomen (আত্মবাচক সর্বনাম)** বসাতে হয়!

**A1-এর সাথে তুলনা:**
A1-এ আপনি হয়তো মুখস্থ করেছেন: *Wie heißen Sie?* অথবা *Ich fühle mich gut.*
A2-তে এটি এখন একটি পূর্ণাঙ্গ ব্যাকরণ ব্যবস্থা! এখানে মূল ধাতুটির আগে একটি **sich** থাকে (*sich freuen, sich ärgern, sich beeilen, sich ausruhen*)।

**Akkusativ Reflexivpronomen তালিকা (১ নজরে মুখস্থ করুন):**
- **ich** → **mich** (*Ich freue mich.* = আমি আনন্দিত/খুশি হচ্ছি)
- **du** → **dich** (*Freust du dich?* = তুমি কি খুশি হচ্ছ?)
- **er / sie / es / man** → **sich** (*Er freut sich.* = সে খুশি হচ্ছে)
- **wir** → **uns** (*Wir freuen uns.* = আমরা খুশি হচ্ছি)
- **ihr** → **euch** (*Freut ihr euch?* = তোমরা কি খুশি হচ্ছ?)
- **sie / Sie** → **sich** (*Sie freuen sich.* = তারা/আপনি খুশি হচ্ছেন)

**Goethe A2 পরীক্ষার সেরা ১০টি Reflexive Verben:**
১. **sich freuen auf / über** (আগাম কিছুর অপেক্ষায় আনন্দিত হওয়া / বর্তমান কোনো কিছুতে খুশি হওয়া)
২. **sich ärgern über** (কোনো কিছুতে বিরক্ত বা রাগান্বিত হওয়া)
৩. **sich beeilen** (তাড়াহুড়ো করা: *Wir müssen uns beeilen!*)
৪. **sich interessieren für** (কোনো বিষয়ে আগ্রহী হওয়া)
৫. **sich fühlen** (কেমন বোধ করা: *Ich fühle mich müde.*)
৬. **sich entspannen / sich ausruhen** (বিশ্রাম নেওয়া / রিল্যাক্স করা)
৭. **sich treffen mit** (কারো সাথে দেখা করা)
৮. **sich erinnern an** (কোনো কিছু মনে করা বা স্মৃতিচারণ করা)
৯. **sich setzen** (কোথাও বসা: *Setzen Sie sich bitte!*)
১০. **sich anziehen / ausziehen** (পোশাক পরা / খোলা: *Ich ziehe mich an.*)

**পদক্রমের গোপন নিয়ম (Reflexivpronomen কোথায় বসবে?):**
- সাধারণ বিবৃতিতে সমাপিকা ক্রিয়ার ঠিক পরেই বসে: *Ich **ärgere mich** über das Wetter.*
- হ্যাঁ-না প্রশ্নে কর্তা যদি সর্বনাম (*du, er, wir*) হয়, তবে কর্তার ঠিক পরে বসে: ***Ärgerst du dich** über den Zug?*
- Nebensatz-এ কমার পর সংযোগ শব্দ ও কর্তার ঠিক পরেই বসে: *..., weil **er sich** verspätet hat.*`,
  explanationEn:
    'Reflexive verbs express actions that reflect back onto the subject. In the dictionary they are listed with "sich" (e.g., sich freuen, sich ärgern, sich beeilen, sich interessieren für). When conjugated, the reflexive pronoun must match the subject in person: ich -> mich, du -> dich, er/sie/es/man -> sich, wir -> uns, ihr -> euch, sie/Sie -> sich. In main clauses, the reflexive pronoun sits immediately after the finite verb (Ich beeile mich); in yes/no questions with pronoun subjects, it sits directly after the subject pronoun (Beeilst du dich?); and in subordinate clauses, it normally sits directly after the subject pronoun right after the conjunction (..., weil wir uns beeilen müssen).',
  tables: [
    {
      title: 'Akkusativ Reflexivpronomen কনজুগেশন ও কোর ভার্বস ছক',
      headers: ['Pronomen', 'Reflexiv (Akk.)', 'sich beeilen (তাড়াহুড়ো করা)', 'sich freuen auf (অপেক্ষায় খুশি থাকা)'],
      rows: [
        ['ich', 'mich', 'ich beeile mich', 'ich freue mich auf den Urlaub'],
        ['du', 'dich', 'du beeilst dich', 'du freust dich auf den Urlaub'],
        ['er / sie / es / man', 'sich', 'er/sie beeilt sich', 'er/sie freut sich auf den Urlaub'],
        ['wir', 'uns', 'wir beeilen uns', 'wir freuen uns auf den Urlaub'],
        ['ihr', 'euch', 'ihr beeilt euch', 'ihr freut euch auf den Urlaub'],
        ['sie / Sie', 'sich', 'sie/Sie beeilen sich', 'sie/Sie freuen sich auf den Urlaub'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (Reflexivpronomen-এর অবস্থান)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte (Pronomen)', 'Ende (অবশিষ্ট অংশ)'],
      rows: [
        ['হ্যাঁ-বোধক (Aussage)', 'Ich', 'ärgere', 'mich heute über den Stau', 'sehr.'],
        ['হ্যাঁ-বোধক (समय শুরুতে Inversion)', 'Am Sonntag', 'ruhe', 'ich mich den ganzen Tag', 'aus.'],
        ['না-বোধক (nicht সহ)', 'Wir', 'interessieren', 'uns überhaupt nicht für Fußball', '.'],
        ['হ্যাঁ-না প্রশ্ন (Pronomen Subject)', 'Fühlst', 'du', 'dich heute wieder ganz', 'gesund?'],
        ['W-প্রশ্ন (Warum)', 'Warum', 'beeilt', 'ihr euch eigentlich so', 'sehr?'],
        ['Nebensatz-এ (weil)', '..., weil', 'wir', 'uns auf die Reise riesig', 'freuen.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'er/sie/es এবং sie/Sie-তে সবসময় sich: ৩য় পুরুষ একবচন ও বহুবচনে রূপ অপরিবর্তিত থাকে—সবক্ষেত্রেই sich (*er freut sich, sie freut sich, Sie freuen sich*)।',
    'sich freuen auf বনাম sich freuen über: ভবিষ্যতের কোনো ঘটনার অপেক্ষায় আনন্দ পেলে auf (*Ich freue mich auf das Wochenende*); আর বর্তমান বা অতীত কোনো উপহার/খবরে খুশি হলে über (*Ich freue mich über das Geschenk*)! Goethe পরীক্ষায় এটি প্রচুর আসে।',
    'বিচ্ছেদ্য ক্রিয়ার সাথে রিফ্লেক্সিভ: *sich ausruhen* বা *sich anziehen*-এ রিফ্লেক্সিভ সর্বনাম মাঝেই থাকে, শুধু উপসর্গ শেষে যায়: *Ich ruhe **mich** aus.* / *Er zieht **sich** an.*',
    'প্রশ্নবোধক বাক্যে অবস্থান: কর্তা যদি সর্বনাম হয়, তবে অর্ডার হবে: *Verb + Subjekt + Reflexivpronomen* (*Beeilst du dich?* / *Freut ihr euch?*)।',
  ],
  examTrapsBn: [
    'ভুল #১ (Reflexivpronomen বাদ দিয়ে সাধারণ বাক্যের মতো লেখা): ভুল: Ich beeile, weil der Bus kommt. / Wir freuen auf die Party. | কেন ভুল হয়: বাংলায় বা ইংরেজিতে "I hurry" বলা যায়, কিন্তু জার্মানে sich beeilen বাধ্যতামূলক রিফ্লেক্সিভ—সর্বনাম বাদ দিলে সরাসরি গ্রামার নম্বর কাটা যায়! | সঠিক: Ich beeile mich. / Wir freuen uns auf die Party.',
    'ভুল #২ (৩য় পুরুষে ihm/ihn/ihr বসিয়ে দেওয়া): ভুল: Er freut ihn. / Sie ärgert ihr. | কেন ভুল হয়: সাধারণ পার্সোনাল প্রোনাউনের সাথে গুলিয়ে ফেলা। ৩য় পুরুষে একমাত্র শব্দ হলো sich! | সঠিক: Er freut sich. / Sie ärgert sich.',
    'ভুল #৩ (ihr-এর সাথে euch-এর জায়গায় uns বা sich বসানো): ভুল: Freut ihr sich auf den Urlaub? | কেন ভুল হয়: ihr-এর রিফ্লেক্সিভ সর্বনাম হলো euch! | সঠিক: Freut ihr euch auf den Urlaub?',
    'ভুল #৪ (sich freuen auf ও über গুলিয়ে ফেলা): ভুল: Ich freue mich über deine morgige Party. | কেন ভুল হয়: পার্টিটি আগামীকাল (ভবিষ্যৎ), তাই auf বসবে! | সঠিক: Ich freue mich auf deine morgige Party.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Ich freue mich schon sehr auf meinen nächsten Urlaub.',
      'ইখ ফ্রয়ে মিখ শোন জেয়ার আউফ মাইনেন নেখসটেন উরলাউব।',
      'I am already looking forward very much to my next vacation.',
      'আমি ইতিমধ্যে আমার পরবর্তী ছুটির জন্য খুব আনন্দ নিয়ে অপেক্ষা করছি।',
      'Ich',
      'freue',
      'mich schon sehr auf meinen nächsten',
      'Urlaub.',
    ),
    makeExample(
      'affirmative',
      'Mein Kollege ärgert sich oft über die schlechte Bahnverbindung.',
      'মাইন কোলেগে এরগার্ট জিখ অফট উবার ডি শ্লেখটে বানফেয়ারবিন্ডুং।',
      'My colleague often gets annoyed about the bad train connection.',
      'আমার সহকর্মী প্রায়ই খারাপ ট্রেন সংযোগ নিয়ে বিরক্ত হন।',
      'Mein Kollege',
      'ärgert',
      'sich oft über die schlechte',
      'Bahnverbindung.',
    ),
    makeExample(
      'affirmative',
      'Wir müssen uns jetzt beeilen, sonst verpassen wir den Bus.',
      'ভিয়ার ম্যুসThumb উন্স ইয়েটস্ট বেআইলেন, জন্সট ফেয়ারপাসেন ভিয়ার ডেন বুস।',
      'We must hurry up now, otherwise we will miss the bus.',
      'আমাদের এখন তাড়াতাড়ি করতে হবে, নতুবা আমরা বাসটি মিস করব।',
      'Wir',
      'müssen',
      'uns jetzt beeilen, sonst verpassen wir',
      'den Bus.',
    ),
    makeExample(
      'affirmative',
      'Am Wochenende ruhe ich mich nach der harten Arbeit aus.',
      'আম ভখেনএন্ডে রুহে ইখ মিখ নাখ ডেয়ার হার্টেন আরবাইট আউস।',
      'On the weekend I rest after the hard work.',
      'সপ্তাহান্তে আমি কঠোর পরিশ্রমের পর বিশ্রাম নিই।',
      'Am Wochenende',
      'ruhe',
      'ich mich nach der harten Arbeit',
      'aus.',
    ),
    makeExample(
      'negative',
      'Ich interessiere mich überhaupt nicht für dieses politische Thema.',
      'ইখ ইন্টেরেসিয়ারে মিখ উবারহাউপট নিখট ফ্যুয়ার ডিজেস পোলিটিশ টেম়া।',
      'I am not interested in this political topic at all.',
      'আমি এই রাজনৈতিক বিষয়ে একেবারেই আগ্রহী নই।',
      'Ich',
      'interessiere',
      'mich überhaupt nicht für dieses politische',
      'Thema.',
    ),
    makeExample(
      'negative',
      'Er fühlt sich heute leider überhaupt nicht gut.',
      'এয়ার ফ্যুল্ট জিখ হয়টে লাইডার উবারহাউপট নিখট গুট।',
      'Unfortunately, he does not feel well at all today.',
      'দুঃখজনকভাবে সে আজ একেবারেই ভালো বোধ করছে না।',
      'Er',
      'fühlt',
      'sich heute leider überhaupt nicht',
      'gut.',
    ),
    makeExample(
      'negative',
      'Ihr ärgert euch hoffentlich nicht über den kleinen Fehler.',
      'ইয়ার এরগার্ট অয়খ হফেন্টলিখ নিখট উবার ডেন ক্লাইনেন ফেলার।',
      'Hopefully you all do not get upset about the small mistake.',
      'আশা করি তোমরা ছোট ভুলটি নিয়ে বিরক্ত হচ্ছ না।',
      'Ihr',
      'ärgert',
      'euch hoffentlich nicht über den kleinen',
      'Fehler.',
    ),
    makeExample(
      'negative',
      'Wir haben uns gestern Abend leider nicht treffen können.',
      'ভিয়ার হাবেন উন্স গেস্টার্ন আবেন্ট লাইডার নিখট ট্রেফেন ক্যোনেন।',
      'Unfortunately, we were not able to meet yesterday evening.',
      'দুঃখজনকভাবে গতকাল সন্ধ্যায় আমাদের দেখা হতে পারেনি।',
      'Wir',
      'haben',
      'uns gestern Abend leider nicht treffen',
      'können.',
    ),
    makeExample(
      'yesNoQuestion',
      'Freust du dich auch auf das große Sommerfest?',
      'ফ্রয়স্ট দু ডিখ আউখ আউফ দাস গ্রোসে জমারফেস্ট?',
      'Are you also looking forward to the big summer festival?',
      'তুমিও কি বড় গ্রীষ্মকালীন উৎসবের অপেক্ষায় খুশি আছ?',
      'Freust',
      'du',
      'dich auch auf das große',
      'Sommerfest?',
    ),
    makeExample(
      'yesNoQuestion',
      'Haben Sie sich nach der langen Reise gut erholt?',
      'হাবেন জি জিখ নাখ ডেয়ার লাঙেন রাইজে গুট এয়ারহোল্ট?',
      'Did you recover well after the long journey?',
      'দীর্ঘ ভ্রমণের পর আপনি কি ভালোভাবে সতেজ বা সুস্থ হয়েছেন?',
      'Haben',
      'Sie',
      'sich nach der langen Reise gut',
      'erholt?',
    ),
    makeExample(
      'yesNoQuestion',
      'Erinnerst du dich noch an unsere alte Schulzeit?',
      'এয়ারইনার্স্ট দু ডিখ নখ আন উনজারে আল্টে শুলৎসাইট?',
      'Do you still remember our old school days?',
      'আমাদের পুরোনো স্কুলজীবনের কথা কি তোমার এখনো মনে পড়ে?',
      'Erinnerst',
      'du',
      'dich noch an unsere alte',
      'Schulzeit?',
    ),
    makeExample(
      'yesNoQuestion',
      'Könnt ihr euch bitte etwas leiser unterhalten?',
      'ক্যোন্ট ইয়ার অয়খ বিটে এটভাস লাইজার উন্টারহাল্টেন?',
      'Could you all please converse a bit more quietly?',
      'তোমরা কি দয়া করে আরেকটু নিচু স্বরে কথাবার্তা বলতে পারো?',
      'Könnt',
      'ihr',
      'euch bitte etwas leiser',
      'unterhalten?',
    ),
    makeExample(
      'wQuestion',
      'Warum ärgerst du dich so sehr über diesen kleinen Fehler?',
      'ভারুম এরগার্স্ট দু ডিখ জো জেয়ার উবার ডিজেন ক্লাইনেন ফেলার?',
      'Why are you getting so annoyed about this small mistake?',
      'এই সামান্য ভুলটি নিয়ে তুমি এত বিরক্ত হচ্ছ কেন?',
      'Warum',
      'ärgerst',
      'du dich so sehr über diesen kleinen',
      'Fehler?',
    ),
    makeExample(
      'wQuestion',
      'Worüber haben sich die Kollegen im Büro so laut beschwert?',
      'ভোরউবার হাবেন জিখ ডি কোলেগেন ইম ব্যুরো জো লাউট বেশ্ভের্ট?',
      'What did the colleagues in the office complain so loudly about?',
      'অফিসে সহকর্মীরা এত উচ্চস্বরে কী নিয়ে অভিযোগ করছিলেন?',
      'Worüber',
      'haben',
      'sich die Kollegen im Büro so laut',
      'beschwert?',
    ),
    makeExample(
      'wQuestion',
      'Wann treffen wir uns morgen vor dem Kino?',
      'ভান ট্রেফেন ভিয়ার উন্স মর্গেন ফোর ডেম কিনো?',
      'When are we meeting tomorrow in front of the cinema?',
      'কাল আমরা সিনেমা হলের সামনে কখন দেখা করছি?',
      'Wann',
      'treffen',
      'wir uns morgen vor dem',
      'Kino?',
    ),
  ],
  exercises: [
    makeExercise(
      'refl-01',
      'fillBlank',
      'কর্তা „ich“-এর সাথে সঠিক Akkusativ Reflexivpronomen বেছে নিন।',
      'Ich muss ___ heute wirklich beeilen, um den Zug zu erreichen.',
      'mich',
      'ich-এর জন্য Akkusativ Reflexivpronomen হলো mich (ich beeile mich)। mir হলো Dativ, আর sich হলো ৩য় পুরুষের জন্য।',
      'The reflexive pronoun for ich in the Akkusativ is mich (sich beeilen takes Akkusativ).',
      { choices: ['mich', 'mir', 'sich'] },
    ),
    makeExercise(
      'refl-02',
      'fillBlank',
      'কর্তা „ihr“-এর সাথে সঠিক Reflexivpronomen বেছে শূন্যস্থান পূরণ করুন।',
      'Freut ___ schon auf die Ferien nächste Woche?',
      'ihr euch',
      'হ্যাঁ-না প্রশ্নে verb-এর পর কর্তা (ihr) এবং তার পরেই ihr-এর Reflexivpronomen (euch) বসবে: Freut ihr euch?। sich ৩য় পুরুষের জন্য।',
      'In a yes/no question with ihr, the subject pronoun ihr is followed by its reflexive pronoun euch.',
      { choices: ['ihr euch', 'ihr sich', 'euch ihr'] },
    ),
    makeExercise(
      'refl-03',
      'fillBlank',
      '৩য় পুরুষ একবচন (er)-এর সাথে সঠিক রূপ বেছে নিন।',
      'Paul ärgert ___ jeden Morgen über den dichten Verkehr.',
      'sich',
      'er/sie/es/man-এর জন্য Reflexivpronomen সবসময় sich হয়। ihn বা ihm পার্সোনাল প্রোনাউন, রিফ্লেক্সিভ নয়।',
      'For third-person subjects (Paul = er), the reflexive pronoun is always sich.',
      { choices: ['sich', 'ihn', 'ihm'] },
    ),
    makeExercise(
      'refl-04',
      'fillBlank',
      'ভবিষ্যতের কোনো ঘটনার অপেক্ষায় আনন্দ বোঝাতে সঠিক প্রিপোজিশন বাছুন।',
      'Wir freuen uns schon riesig ___ das Konzert am Samstag.',
      'auf',
      'ভবিষ্যতের কোনো ভালো ঘটনার অপেক্ষায় আনন্দিত হওয়া বোঝাতে sich freuen auf (+ Akkusativ) বসে। বর্তমানের কোনো উপহার বা প্রাপ্তিতে sich freuen über বসে।',
      'Anticipating a future event (das Konzert am Samstag) requires sich freuen auf.',
      { choices: ['auf', 'über', 'für'] },
    ),
    makeExercise(
      'refl-05',
      'fillBlank',
      '„sich interessieren“-এর সঠিক নির্দিষ্ট প্রিপোজিশন বেছে নিন।',
      'Mein Bruder interessiert sich sehr ___ neue Computerprogramme.',
      'für',
      'sich interessieren সবসময় für (+ Akkusativ) প্রিপোজিশন নেয়। über বা an ভুল।',
      'The verb sich interessieren always governs the preposition für (+ Akkusativ).',
      { choices: ['für', 'über', 'an'] },
    ),
    makeExercise(
      'refl-06',
      'transform',
      'সাধারণ বাক্যটিকে সঠিক Reflexivpronomen যোগ করে রূপান্তর করুন।',
      'Ergänzen Sie: „Wir beeilen (wir), weil es spät ist.“',
      'Wir beeilen uns, weil es spät ist.',
      'sich beeilen-এর জন্য wir কর্তার সাথে uns বসবে: Wir beeilen uns। wir রিফ্লেক্সিভ সর্বনাম নয়।',
      'The reflexive pronoun for wir is uns: Wir beeilen uns.',
      {
        choices: [
          'Wir beeilen uns, weil es spät ist.',
          'Wir beeilen sich, weil es spät ist.',
          'Wir beeilen euch, weil es spät ist.',
        ],
      },
    ),
    makeExercise(
      'refl-07',
      'transform',
      'নিচের ভুল বাক্যটি সংশোধন করুন: „Ich freue sich sehr über das schöne Geschenk.“',
      'Korrigieren Sie: „Ich freue sich sehr über das schöne Geschenk.“',
      'Ich freue mich sehr über das schöne Geschenk.',
      'কর্তা ich হওয়ায় sich নয়, mich বসবে: Ich freue mich। আর উপহারটি বর্তমান/হাতে পাওয়া বিষয় বলে über একদম সঠিক।',
      'Because the subject is ich, the reflexive pronoun must be mich, not sich.',
      {
        choices: [
          'Ich freue mich sehr über das schöne Geschenk.',
          'Ich freue mir sehr über das schöne Geschenk.',
          'Ich freue mich sehr auf das schöne Geschenk.',
        ],
      },
    ),
    makeExercise(
      'refl-08',
      'transform',
      'Nebensatz-এ Reflexivpronomen-এর সঠিক পদক্রমযুক্ত বাক্যটি বেছে নিন।',
      'Welcher Nebensatz mit reflexivem Verb ist richtig?',
      '..., weil sich mein Bruder immer so schnell ärgert.',
      'Nebensatz-এ যদি কর্তা বিশেষ্য (mein Bruder) হয়, তবে রিফ্লেক্সিভ sich সাধারণত কমার পর সংযোগ শব্দের ঠিক পরেই চলে আসে: weil sich mein Bruder...। আর সমাপিকা ক্রিয়া ärgert একদম শেষে যায়।',
      'In a subordinate clause with a noun subject, the reflexive sich frequently precedes the noun subject right after weil, with finite verb ärgert at the end.',
      {
        choices: [
          '..., weil sich mein Bruder immer so schnell ärgert.',
          '..., weil mein Bruder ärgert sich immer so schnell.',
          '..., weil ärgert sich mein Bruder immer so schnell.',
        ],
      },
    ),
    makeExercise(
      'refl-09',
      'wordOrder',
      '„Setzen Sie sich“ দিয়ে শুরু করে ভদ্র অনুরোধের বাক্য সাজান।',
      'Start with „Setzen Sie sich“.',
      'Setzen Sie sich bitte auf diesen bequemen Stuhl!',
      'Setzen Sie sich (Pos 1 ও 2) → bitte → auf diesen bequemen Stuhl! (Wohin? Akkusativ)।',
      'Put Setzen Sie sich first, followed by bitte auf diesen bequemen Stuhl!.',
      { tokens: ['diesen', 'auf', 'Stuhl!', 'bequemen', 'Setzen Sie sich', 'bitte'] },
    ),
    makeExercise(
      'refl-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে সঠিক না-বোধক রিফ্লেক্সিভ বাক্য তৈরি করুন।',
      'Make a negative reflexive sentence.',
      'Ich fühle mich heute leider überhaupt nicht gut.',
      'Ich (Pos 1) → fühle (Pos 2) → mich (Pos 3) → heute leider überhaupt nicht gut. (Ende)।',
      'Place Ich first, finite verb fühle second, reflexive mich third, and the remaining predicate at the end.',
      { tokens: ['nicht gut.', 'mich', 'fühle', 'heute leider', 'überhaupt', 'Ich'] },
    ),
  ],
}

// পরবর্তীতে এখানে a2Kapitel17 ও a2Kapitel18 যোগ হবে
export const a2Kapitel16_18: GrammarRule[] = [a2Kapitel16, a2Kapitel17, a2Kapitel18]