import type { GrammarRule } from '../../../types/grammar'


const b1Kapitel25: GrammarRule = {
  id: 'b1-kap-25-genitiv-praepositionen',
  level: 'B1',
  chapter: 'Kapitel 25',
  category: 'Präpositionen',
  titleDe: 'Genitiv & Genitivpräpositionen: wegen, trotz, während, statt/anstatt, innerhalb, außerhalb',
  titleBn: 'জেনিটিভ কারক ও প্রিপোজিশন: মালিকানা („Wessen?“) এবং ৬টি এলিট B1 প্রিপোজিশন',
  titleEn: 'Genitive Case & Genitive Prepositions',
  formula:
    '১) মালিকানা (Nomen + Nomen): [বস্তু] + des / eines / meines + [Mask/Neut Nomen]-(e)s  ||  der / einer / meiner + [Fem/Pl Nomen]\n' +
    '২) Genitiv-প্রিপোজিশন: wegen / trotz / während / (an)statt / innerhalb / außerhalb + Genitiv-Nomen\n' +
    '৩) বিশেষণের বিভক্তি: আর্টিকেল (des/der/eines/einer) থাকলে বিশেষণ সর্বদা „-en“ নেয় (trotz des starken Regens)!',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "B1-এর আভিজাত্য ও বাক্য-সংকোচনের জাদু":\n' +
    'দৈনন্দিন রাস্তার জার্মানে অনেকে Genitiv এড়িয়ে `von` বা `Dativ` বলে ফেলে ("das Auto **von** meinem Bruder" বা "wegen **dem** Regen")। কিন্তু Goethe B1 পরীক্ষায় (বিশেষত Schreiben ও Lesen-এ) **Genitiv হলো শিক্ষিত ও মার্জিত জার্মানের আসল পরিচয়**!\n\n' +
    '⚙️ **ধাপ ১ — Genitiv কীভাবে তৈরি হয়? (৩টি সহজ আইন):**\n' +
    '১) **Maskulin (`der`) এবং Neutrum (`das`)**: আর্টিকেল হয় **`des / eines / meines / dieses`**, আর Noun-এর শেষে **`-s`** বা **`-es`** বসে!\n' +
    '   • কখন **`-es`** আর কখন **`-s`**? ছোট ১-সিলেবলের শব্দ (যেমন `Tag, Jahr, Haus, Mann, Kind, Arzt, Zug, Wind`) এবং `-s, -ß, -z, -x, -sch` দিয়ে শেষ হওয়া শব্দ প্রায়ই `-es` নেয় (`des Jahres`, `des Tages`, `des Hauses`, `des Stresses`)। একাধিক সিলেবলের শব্দ `-s` নেয় (`des Computers`, `des Wetters`, `des Projekts`, `des Urlaubs`)!\n' +
    '২) **Feminin (`die`) এবং Plural (`die Pl.`)**: আর্টিকেল হয় **`der / einer / meiner / vieler`**, আর Noun-এর শেষে **কিছুই যোগ হয় না**! (`der Arbeit`, `einer Woche`, `der Öffnungszeiten`)।\n' +
    '৩) **বিশেষণ (Adjektiv) সূত্র:** সামনে `des, der, eines, einer, meines` থাকলে বিশেষণ চোখ বন্ধ করে **`-en`** নেবে! (`wegen **des starken** Regens`, `trotz **einer schweren** Krankheit`, `innerhalb **eines halben** Jahres`)।\n' +
    '   • *আর্টিকেল ছাড়া Plural বা Feminin হলে:* তখন বিশেষণ নিজেই `-er` নেয়! (`wegen **technischer** Probleme`, `trotz **großer** Hitze`)।\n' +
    '৪) **ব্যক্তি বা শহরের নাম:** নাম আগে বসে শেষে `-s` নেয় (`Marias Laptop`, `Lukas Büro`, `Berlins Straßen`)।\n\n' +
    '🚀 **ধাপ ২ — ৬টি এলিট B1 Genitiv-প্রিপোজিশন (এরা পুরো Nebensatz-কে ২-৩ শব্দে সংক্ষিপ্ত করে দেয়!):**\n' +
    '• **wegen (কারণে):** *Wegen des Staus...* (= *Weil es einen Stau gab...*) — কমা ছাড়াই Pos 2-এ Verb!\n' +
    '• **trotz (সত্ত্বেও):** *Trotz der Verspätung...* (= *Obwohl der Zug Verspätung hatte...*)।\n' +
    '• **während (চলাকালীন / সময়ে):** *Während des Meetings...* (= *Während das Meeting stattfindet...*)।\n' +
    '• **(an)statt (পরিবর্তে / বদলে):** *Statt eines teuren Laptops kaufe ich ein Tablet.*\n' +
    '• **innerhalb (ভেতরে — সময়সীমা বা এলাকা!):** *Innerhalb einer Woche...* (১ সপ্তাহের ভেতরে!), *innerhalb der Stadt*।\n' +
    '• **außerhalb (বাইরে — সময়সীমা বা এলাকা!):** *Außerhalb der Öffnungszeiten...* (খোলা সময়ের বাইরে!), *außerhalb des Zentrums*।\n\n' +
    '⚠️ **সূক্ষ্ম বাস্তব নিয়ম (কখন Dativ অনুমোদিত?):**\n' +
    '• আর্টিকেলহীন বহুবচনে Genitiv বোঝা যায় না বলে Dativ বসে (`wegen Kindern`, `trotz Problemen`)—কিন্তু বিশেষণ যোগ করলেই আবার Genitiv `-er` ফিরে আসে (`wegen kleiner Kinder`, `trotz großer Probleme`)!\n' +
    '• সর্বনাম (`ich, du`) থাকলে `wegen mir / wegen dir` অথবা একসাথে `meinetwegen / deinetwegen` বলা হয়।\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Es gab einen Sturm. Deshalb kam ich spät. In der Zeit von der Arbeit trinke ich keinen Kaffee."\n' +
    '• B1 (৯০%+ Elite): "Wegen des starken Sturms kam ich leider verspätet an. Während der Arbeitszeit trinke ich keinen Kaffee, und innerhalb von zwei Stunden antworte ich auf jede E-Mail."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen (Teil 1–5): সাইনবোর্ড, অফিস সময়সূচি (`außerhalb der Geschäftszeiten`), ডেলিভারি নিয়ম (`innerhalb von drei Tagen` বা `innerhalb einer Woche`) এবং `aufgrund / wegen / trotz / während` প্রতিদিনই আসে!\n' +
    '• Schreiben: কারণ ও বৈপরীত্য লিখতে বারবার `weil / obwohl` না লিখে একটি `Wegen des ...` বা `Während des ...` বা `Innerhalb einer Woche` লিখলে সরাসরি ৯০%+ মানের ছাপ পড়ে!',
  explanationEn:
    'The Genitive case answers "Wessen?" (whose) and expresses possession between two nouns as well as formal prepositional relationships after six core B1 prepositions: "wegen" (because of), "trotz" (despite), "während" (during), "(an)statt" (instead of), "innerhalb" (within), and "außerhalb" (outside of). Masculine and neuter nouns take "des/eines" + "-s/-es" on the noun, while feminine and plural nouns take "der/einer" with no noun ending. Whenever an article precedes an adjective in the genitive, the adjective ALWAYS takes "-en" ("des starken Regens"); without an article in feminine/plural, the adjective carries "-er" ("trotz großer Hitze", "wegen technischer Probleme"). Avoid colloquial Dative ("wegen dem Regen") in Goethe B1 writing.',
  tables: [
    {
      title: '১. Genitiv ডেক্লিনেশন চার্ট (আর্টিকেল + বিশেষণ + Noun সমাপ্তি)',
      headers: ['লিঙ্গ / বচন', 'নির্দিষ্ট আর্টিকেল + Adj', 'অনির্দিষ্ট / Possessiv + Adj', 'আর্টিকেল ছাড়া Adj (শক্তিশালী)'],
      rows: [
        [
          'Maskulin (der)',
          'des guten Freundes / des Regens',
          'eines / meines guten Freundes',
          '— (প্রায় বিরল: kalten Kaffees)'
        ],
        [
          'Neutrum (das)',
          'des neuen Projekts / des Hauses',
          'eines / unseres neuen Projekts',
          '— (প্রায় বিরল: reinen Wassers)'
        ],
        [
          'Feminin (die)',
          'der hohen Miete / der Prüfung',
          'einer / deiner langen Reise',
          'großer Hitze / intensiver Suche (-er!)'
        ],
        [
          'Plural (die Pl.)',
          'der vielen Probleme / der Zeiten',
          'meiner / vieler neuer Bücher',
          'technischer Probleme (-er!)'
        ]
      ]
    },
    {
      title: '২. ৬টি B1 Genitiv-প্রিপোজিশন ও তাদের Nebensatz যমজ',
      headers: ['Genitiv-প্রিপোজিশন', 'অর্থ (বাংলা)', 'Genitiv উদাহরণ', 'সমার্থক Nebensatz (Lesen রাডার!)'],
      rows: [
        ['wegen', 'কারণে', 'Wegen des Staus kam ich spät.', 'Weil es einen Stau gab, kam ich spät.'],
        ['trotz', 'সত্ত্বেও', 'Trotz der Kälte jogge ich.', 'Obwohl es kalt ist, jogge ich.'],
        ['während', 'চলাকালীন', 'Während des Kurses schweigt man.', 'Während der Kurs läuft, schweigt man.'],
        ['statt / anstatt', 'পরিবর্তে', 'Statt eines Kaffees trinke ich Tee.', 'Anstatt Kaffee zu trinken, trinke ich Tee.'],
        ['innerhalb', 'সময়/এলাকার ভেতরে', 'Innerhalb einer Woche antworten wir.', 'In weniger als einer Woche antworten wir.'],
        ['außerhalb', 'সময়/এলাকার বাইরে', 'Außerhalb der Bürozeiten ist zu.', 'Wenn das Büro geschlossen ist, ...']
      ]
    },
    {
      title: '৩. Nomen-Nomen Genitiv (দুটি Noun জোড়া) ও নাম',
      headers: ['ধরন', 'উদাহরণ', 'বাংলা অর্থ'],
      rows: [
        ['বস্তু + Mask./Neut.', 'das Ergebnis des Tests / die Tür des Büros', 'টেস্টের ফলাফল / অফিসের দরজা'],
        ['বস্তু + Fem./Plural', 'der Beginn der Prüfung / die Namen der Kunden', 'পরীক্ষার শুরু / গ্রাহকদের নাম'],
        ['ব্যক্তি / শহরের নাম', 'Annas Laptop / Berlins Museen', 'আন্নার ল্যাপটপ / বার্লিনের জাদুঘরসমূহ']
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Präfix)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Wegen)',
          'Wegen des starken Schneefalls',
          'fuhren',
          'heute Morgen fast alle Züge',
          'langsamer.'
        ],
        [
          'হ্যাঁ-বোধক (Innerhalb)',
          'Innerhalb einer einzigen Woche',
          'hat',
          'die Firma meine Bewerbung',
          'geprüft.'
        ],
        [
          'না-বোধক (Außerhalb)',
          'Außerhalb der Öffnungszeiten',
          'können',
          'wir Ihre Anfragen leider nicht persönlich',
          'entgegennehmen.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Trotz)',
          '∅ (Ja/Nein-Frage)',
          'Geht',
          'ihr heute Abend trotz des kalten Regens zu Fuß',
          'ins Restaurant?'
        ],
        [
          'W-প্রশ্ন (Warum + wegen)',
          'Warum',
          'wurde',
          'unser Termin wegen eines technischen Fehlers plötzlich',
          'verschoben?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. কমা নিষিদ্ধ নিয়ম: `Wegen des Regens`, `Während des Kurses`, `Innerhalb einer Woche` — এগুলো প্রিপোজিশনাল ফ্রেজ, Nebensatz নয়! তাই এদের শেষে কখনোই কমা বসাবে না—সরাসরি Verb Pos 2-এ আসবে ("Wegen des Regens **bleiben** wir hier.")।',
    '২. ১-সিলেবল শব্দের `-es`: `Tag -> des Tages`, `Jahr -> des Jahres`, `Haus -> des Hauses`, `Stress -> des Stresses` (যেগুলো `s/ß/z` দিয়ে শেষ হয় সেগুলোতে `-es` বাধ্যতামূলক!)।',
    '৩. আর্টিকেল না থাকলে `-er`: `wegen großer Probleme`, `trotz starker Kopfschmerzen`, `trotz intensiver Suche`—খুবই স্বাভাবিক ও প্রমিত রূপ!',
    '৪. Nomen-Nomen Genitiv-এ `von` এড়িয়ে চলো: কথায় `das Büro von meinem Chef` বললেও পরীক্ষায় সবসময় লিখবে **`das Büro meines Chefs`**!'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (কথ্য Dativ পরীক্ষা খাতায় লেখা): শিক্ষার্থীরা লেখে: ❌ "Wegen **dem** schlechten Wetter..." বা ❌ "Während **dem** Unterricht..."। Goethe B1 Schreiben-এ এতে সরাসরি ব্যাকরণের নম্বর কাটা যায়! সঠিক রূপ: ✅ "Wegen **des** schlechten Wetters..." এবং ✅ "Während **des** Unterrichts..."।',
    'ভুলের এক্স-রে ২ (Maskulin/Neutrum-এ `-s` ভুলে যাওয়া): ❌ "Trotz des starken Regen..." বা ❌ "Innerhalb eines Jahr..."। সঠিক রূপ: ✅ "Trotz des starken Regen**s**..." এবং ✅ "Innerhalb eines Jahr**es**..."।',
    'ভুলের এক্স-রে ৩ (Feminin-এ অকারণে `-s` লাগানো): অনেকেই সব Genitiv-এ `-s` লাগিয়ে লেখে: ❌ "Wegen der Verspätung**s**..." অথবা ❌ "Innerhalb einer Woche**s**..."। মনে রেখো: Feminin এবং Plural-এ Noun-এর শেষে কখনোই `-s` বসে না! সঠিক রূপ: ✅ "Wegen der Verspätung..." / ✅ "Innerhalb einer Woche..."।',
    'ভুলের এক্স-রে ৪ (`innerhalb` সময়সীমা vs `nach`): "Innerhalb einer Woche" মানে "এক সপ্তাহ শেষ হওয়ার **ভেতরেই** (১ থেকে ৭ দিনের মধ্যে)", "১ সপ্তাহ **পরে** (`nach einer Woche`)" নয়—Goethe Lesen-এ এটি একটি বিখ্যাত সময়-ফাঁদ!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Wegen des starken Schneefalls fuhren heute Morgen fast alle Züge nach München deutlich langsamer.',
      pronunciationBn: 'ভেগেন ডেস শ্টার্কেন শ্নেফাল্স ফুআরেন হয়েটে মরগেন ফাস্ট আলে স্যুগে নাখ ম্যুনশেন ডয়টলিখ লাংজামার।',
      meaningEn: 'Because of the heavy snowfall, almost all trains to Munich ran significantly slower this morning.',
      meaningBn: 'প্রবল তুষারপাতের কারণে আজ সকালে মিউনিখগামী প্রায় সব ট্রেনই অনেক ধীরগতিতে চলেছে।',
      kind: 'affirmative',
      noteBn: '"der Schneefall" (Mask.) -> "des starken Schneefalls" (`-en` + `-s`), এবং কমা ছাড়াই সরাসরি Verb "fuhren"!',
      positionGrid: {
        pos1: 'Wegen des starken Schneefalls',
        pos2: 'fuhren',
        pos3: 'heute Morgen fast alle Züge nach München deutlich',
        ende: 'langsamer.'
      }
    },
    {
      german: 'Innerhalb einer einzigen Woche hat die Firma meine Bewerbung geprüft und mich direkt zum Gespräch eingeladen.',
      pronunciationBn: 'ইনারহাল্ব আইনার আইনসিগেন ভোখে হাট ডি ফির্মা মাইনে বেভ্যার্বুং গেপ্র্যুফট উন্ড মিখ ডিরেক্ট সুম গেশ্প্রেখ আইনগেলাডেন।',
      meaningEn: 'Within a single week, the company reviewed my application and invited me directly to an interview.',
      meaningBn: 'মাত্র এক সপ্তাহের মধ্যেই কোম্পানিটি আমার আবেদন যাচাই করেছে এবং আমাকে সরাসরি ইন্টারভিউয়ের জন্য আমন্ত্রণ জানিয়েছে।',
      kind: 'affirmative',
      noteBn: 'Feminin "eine einzige Woche" -> Genitiv "einer einzigen Woche" (`-s` নেই, বিশেষণে `-en`)!',
      positionGrid: {
        pos1: 'Innerhalb einer einzigen Woche',
        pos2: 'hat',
        pos3: 'die Firma meine Bewerbung geprüft und mich direkt',
        ende: 'eingeladen.'
      }
    },
    {
      german: 'Während des gesamten Bewerbungsgesprächs blieb Lukas völlig ruhig und beantwortete jede Frage souverän.',
      pronunciationBn: 'ভ্যারেন্ড ডেস গেজাম্টেন বেভ্যার্বুংসগেশ্প্রেখস ব্লিব লুকাস ফ্যোলিখ রুইখ উন্ড বেআন্টভর্টেটে ইয়েডে ফ্রাগে জুভেরেন।',
      meaningEn: 'During the entire job interview, Lukas remained completely calm and answered every question confidently.',
      meaningBn: 'পুরো চাকরির ইন্টারভিউ চলাকালীন লুকাস সম্পূর্ণ শান্ত ছিলেন এবং প্রতিটি প্রশ্নের উত্তর আত্মবিশ্বাসের সাথে দিয়েছেন।',
      kind: 'affirmative',
      noteBn: '"das Gespräch" (Neutrum) -> "des gesamten Bewerbungsgesprächs" + Präteritum "blieb / beantwortete"।',
      positionGrid: {
        pos1: 'Während des gesamten Bewerbungsgesprächs',
        pos2: 'blieb',
        pos3: 'Lukas völlig ruhig und beantwortete jede Frage',
        ende: 'souverän.'
      }
    },
    {
      german: 'Anstatt eines teuren neuen Druckers kaufte die kleine Abteilung ein gebrauchtes Gerät des bekannten Herstellers.',
      pronunciationBn: 'আনশ্টাট আইনেস টয়রেন নয়েইন ড্রুকার্স কাউফটে ডি ক্লাইনে আবটাইলুং আইন গেব্রাউখটেস গেরেট ডেস বেকান্টেন হেয়ারশ্টেলার্স।',
      meaningEn: 'Instead of an expensive new printer, the small department bought a used device from the well-known manufacturer.',
      meaningBn: 'একটি দামি নতুন প্রিন্টারের পরিবর্তে ছোট বিভাগটি পরিচিত নির্মাতার একটি ব্যবহৃত যন্ত্র কিনেছে।',
      kind: 'affirmative',
      noteBn: 'এক বাক্যে দুইটি Genitiv: "Anstatt eines teuren neuen Druckers" এবং Nomen-Nomen "des bekannten Herstellers"!',
      positionGrid: {
        pos1: 'Anstatt eines teuren neuen Druckers',
        pos2: 'kaufte',
        pos3: 'die kleine Abteilung ein gebrauchtes Gerät',
        ende: 'des bekannten Herstellers.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Außerhalb der offiziellen Öffnungszeiten können wir Ihre telefonischen Anfragen leider nicht persönlich entgegennehmen.',
      pronunciationBn: 'আউসারহাল্ব ডেয়ার অফিটসিয়েলেন অফনুংসসাইটেন ক্যোনেন ভিয়ার ইরে টেলিফোনিশেন আনফ্রাগেন লাইডার নিখট পেয়ারজ্যোনলিখ এন্টগেগেননেমেন।',
      meaningEn: 'Outside of official opening hours, we unfortunately cannot answer your telephone inquiries in person.',
      meaningBn: 'আনুষ্ঠানিক খোলা সময়ের বাইরে দুর্ভাগ্যবশত আমরা আপনার ফোনের জিজ্ঞাসাগুলো ব্যক্তিগতভাবে গ্রহণ করতে পারছি না।',
      kind: 'negative',
      noteBn: 'Plural "die Öffnungszeiten" -> Genitiv "der offiziellen Öffnungszeiten" (অফিস নোটিশের প্রমিত ভাষা)।',
      positionGrid: {
        pos1: 'Außerhalb der offiziellen Öffnungszeiten',
        pos2: 'können',
        pos3: 'wir Ihre telefonischen Anfragen leider nicht persönlich',
        ende: 'entgegennehmen.'
      }
    },
    {
      german: 'Trotz intensiver Suche fanden die erfahrenen Techniker den Fehler im alten System gestern Abend leider nicht.',
      pronunciationBn: 'ট্রটস ইন্টেনজিভার জুখে ফান্ডেন ডি এয়ারফারেনেন টেকনিকার ডেন ফেলার ইম আল্টেন সিস্টেম গেস্টার্ন আবেন্ট লাইডার নিখট।',
      meaningEn: 'Despite an intensive search, the experienced technicians unfortunately did not find the error in the old system yesterday evening.',
      meaningBn: 'নিবিড় অনুসন্ধান সত্ত্বেও অভিজ্ঞ টেকনিশিয়ানরা গতকাল সন্ধ্যায় পুরোনো সিস্টেমের ত্রুটিটি দুর্ভাগ্যবশত খুঁজে পাননি।',
      kind: 'negative',
      noteBn: 'আর্টিকেলহীন Feminin Noun "die Suche" -> বিশেষণে শক্তিশালী Genitiv বিভক্তি `-er` ("Trotz intensiver Suche")!',
      positionGrid: {
        pos1: 'Trotz intensiver Suche',
        pos2: 'fanden',
        pos3: 'die erfahrenen Techniker den Fehler im alten System gestern leider',
        ende: 'nicht.'
      }
    },
    {
      german: 'Wegen vieler technischer Probleme bei der alten Software haben wir heute leider keinen stabilen Zugang zum Server.',
      pronunciationBn: 'ভেগেন ফিলার টেকনিশার প্রবলেমে বাই ডেয়ার আল্টেন সফটওয়্যার হাবেন ভিয়ার হয়েটে লাইডার কাইনেন শ্টাবিলেন সুগাং সুম স্যারভার।',
      meaningEn: 'Because of many technical problems with the old software, we unfortunately do not have stable access to the server today.',
      meaningBn: 'পুরোনো সফটওয়্যারের অনেক কারিগরি সমস্যার কারণে আজ দুর্ভাগ্যবশত আমাদের সার্ভারে স্থিতিশীল প্রবেশাধিকার নেই।',
      kind: 'negative',
      noteBn: 'আর্টিকেলহীন Plural -> "vieler technischer Probleme" (উভয় বিশেষণেই Genitiv `-er`!) + "keinen stabilen Zugang"।',
      positionGrid: {
        pos1: 'Wegen vieler technischer Probleme bei der alten Software',
        pos2: 'haben',
        pos3: 'wir heute leider keinen stabilen Zugang',
        ende: 'zum Server.'
      }
    },
    {
      german: 'Während des wichtigen Unterrichts darf man das Mobiltelefon nicht benutzen und keine privaten Nachrichten schreiben.',
      pronunciationBn: 'ভ্যারেন্ড ডেস ভিখটিগেন উন্টাররিখটস ডার্ফ মান দাস মবিলটেলিফোন নিখট বেনুটসেন উন্ড কাইনে প্রিভাটেন নাখরিখটেন শ্রাইবেন।',
      meaningEn: 'During the important class, one is not allowed to use a mobile phone and must not write private messages.',
      meaningBn: 'গুরুত্বপূর্ণ ক্লাস চলাকালীন মোবাইল ফোন ব্যবহার করা এবং ব্যক্তিগত মেসেজ লেখা নিষেধ।',
      kind: 'negative',
      noteBn: '"der Unterricht" (Mask.) -> "Während des wichtigen Unterrichts" + নঞর্থক নিয়ম।',
      positionGrid: {
        pos1: 'Während des wichtigen Unterrichts',
        pos2: 'darf',
        pos3: 'man das Mobiltelefon nicht benutzen und keine privaten Nachrichten',
        ende: 'schreiben.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Kann dieses dringende Paket wirklich innerhalb eines einzigen Tages direkt nach Hamburg geliefert werden?',
      pronunciationBn: 'কান ডিজেস ড্রিঙ্গেন্ডে পাকেট ভিয়ার্কলিখ ইনারহাল্ব আইনেস আইনসিগেন টাগেস ডিরেক্ট নাখ হামবুর্গ গেলিফার্ট ভেয়ার্ডেন?',
      meaningEn: 'Can this urgent package really be delivered directly to Hamburg within a single day?',
      meaningBn: 'এই জরুরি প্যাকেজটি কি সত্যিই মাত্র এক দিনের মধ্যেই সরাসরি হামবুর্গে পৌঁছে দেওয়া যাবে?',
      kind: 'yesNoQuestion',
      noteBn: '১-সিলেবলের শব্দ "Tag" -> "eines einzigen Tages" (`-es`!) + Modal Passiv প্রশ্ন!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Kann',
        pos3: 'dieses dringende Paket wirklich innerhalb eines einzigen Tages nach Hamburg',
        ende: 'geliefert werden?'
      }
    },
    {
      german: 'Geht ihr heute Abend trotz des kalten Regens wirklich zu Fuß vom Bahnhof bis zum Restaurant?',
      pronunciationBn: 'গেট ইয়ার হয়েটে আবেন্ট ট্রটস ডেস কাল্টেন রেগেন্স ভিয়ার্কলিখ সু ফুস ফম বানহফ বিস সুম রেস্টুরান্ট?',
      meaningEn: 'Are you really walking on foot from the train station to the restaurant tonight despite the cold rain?',
      meaningBn: 'ঠান্ডা বৃষ্টি সত্ত্বেও তোমরা কি আজ সন্ধ্যায় সত্যিই স্টেশন থেকে রেস্টুরেন্ট পর্যন্ত হেঁটে যাচ্ছ?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নের মাঝখানে "trotz des kalten Regens" সাবলীলভাবে বসেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Geht',
        pos3: 'ihr heute Abend trotz des kalten Regens zu Fuß ...',
        ende: 'zum Restaurant?'
      }
    },
    {
      german: 'Wohnt deine neue Kollegin eigentlich außerhalb der großen Stadt in einem ruhigen kleinen Dorf?',
      pronunciationBn: 'ভোন্ট ডাইনে নয়ে কোলেগিন আইগেন্টলিখ আউসারহাল্ব ডেয়ার গ্রোসেন শ্টাট ইন আইনেম রুইগেন ক্লাইনেন ডর্ফ?',
      meaningEn: 'Does your new colleague actually live outside the big city in a quiet little village?',
      meaningBn: 'তোমার নতুন সহকর্মী কি আসলে বড় শহরের বাইরে একটি শান্ত ছোট গ্রামে থাকেন?',
      kind: 'yesNoQuestion',
      noteBn: 'এলাকা/স্থান বোঝাতে "außerhalb der großen Stadt" (Feminin Genitiv)!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Wohnt',
        pos3: 'deine neue Kollegin eigentlich außerhalb der großen Stadt',
        ende: 'in einem ruhigen kleinen Dorf?'
      }
    },
    {
      german: 'Nimmst du heute statt des vollen Busses lieber dein eigenes Fahrrad für den Weg zur Arbeit?',
      pronunciationBn: 'নিমস্ট দু হয়েটে শ্টাট ডেস ফলেন বুসেস লিবার ডাইন আইগেনেস ফারর‍্যাড ফ্যুয়ার ডেন ভেগ সুয়ার আরবাইট?',
      meaningEn: 'Are you taking your own bicycle today for the way to work instead of the crowded bus?',
      meaningBn: 'ভিড় বাসের পরিবর্তে আজ কি তুমি কাজের পথে নিজের সাইকেলটাই বরং নিচ্ছ?',
      kind: 'yesNoQuestion',
      noteBn: '"der Bus" (`-s` দিয়ে শেষ) -> তাই Genitiv-এ `-es` যুক্ত হয়ে হয়েছে "des vollen Busses"!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Nimmst',
        pos3: 'du heute statt des vollen Busses lieber dein eigenes Fahrrad',
        ende: 'für den Weg zur Arbeit?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Warum wurde unser geplanter Termin beim Ausländeramt wegen eines technischen Fehlers plötzlich verschoben?',
      pronunciationBn: 'ভারুম ভুর্ডে উনজার গেপ্লান্টার টার্মিন বাইম আউসলেন্ডারআম্ট ভেগেন আইনেস টেকনিশেন ফেলার্স প্ল্যোটসলিখ ফেয়ারশোবেন?',
      meaningEn: 'Why was our scheduled appointment at the immigration office suddenly postponed because of a technical error?',
      meaningBn: 'একটি কারিগরি ত্রুটির কারণে আউসল্যান্ডারআম্টে আমাদের নির্ধারিত অ্যাপয়েন্টমেন্টটি হঠাৎ কেন পিছিয়ে দেওয়া হলো?',
      kind: 'wQuestion',
      noteBn: '"der Fehler" -> "wegen eines technischen Fehlers" + Präteritum Passiv প্রশ্ন।',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'wurde',
        pos3: 'unser geplanter Termin wegen eines technischen Fehlers plötzlich',
        ende: 'verschoben?'
      }
    },
    {
      german: 'Was müssen alle neuen Azubis während der ersten Monate ihrer Ausbildung im Betrieb besonders beachten?',
      pronunciationBn: 'ভাস ম্যুসেন আলে নয়েইন আজুবিস ভ্যারেন্ড ডেয়ার এয়ার্স্টেন মোনাটে ইরার আউসবিল্ডুং ইম বেট্রিব বেজন্ডার্স বেআখটেন?',
      meaningEn: 'What do all new trainees have to pay special attention to during the first months of their apprenticeship at the company?',
      meaningBn: 'কোম্পানিতে প্রশিক্ষণের প্রথম মাসগুলোতে সব নতুন শিক্ষানবিশের কী কী বিষয় বিশেষভাবে খেয়াল রাখা উচিত?',
      kind: 'wQuestion',
      noteBn: 'Plural "während der ersten Monate" + Nomen-Nomen Feminin Genitiv "ihrer Ausbildung"!',
      positionGrid: {
        pos1: 'Was',
        pos2: 'müssen',
        pos3: 'alle neuen Azubis während der ersten Monate ihrer Ausbildung',
        ende: 'besonders beachten?'
      }
    },
    {
      german: 'Wie kann man innerhalb so kurzer Zeit einen so großen Wortschatz für die B1-Prüfung aufbauen?',
      pronunciationBn: 'ভি কান মান ইনারহাল্ব জো কুর্টসার সাইট আইনেন জো গ্রোসেন ভর্টশাটস ফ্যুয়ার ডি বি-আইন্স-প্রুফুং আউফবাউয়েন?',
      meaningEn: 'How can one build up such a large vocabulary for the B1 exam within such a short time?',
      meaningBn: 'এত অল্প সময়ের মধ্যে বি১ পরীক্ষার জন্য এত বড় শব্দভাণ্ডার কীভাবে গড়ে তোলা সম্ভব?',
      kind: 'wQuestion',
      noteBn: 'আর্টিকেলহীন "die Zeit" (Fem.) তাই "innerhalb so kurzer Zeit" (`-er` বিভক্তি)!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'kann',
        pos3: 'man innerhalb so kurzer Zeit einen so großen Wortschatz',
        ende: 'aufbauen?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k25-01',
      type: 'fillBlank',
      promptBn: '„wegen“ + Neutrum (das Wetter): প্রমিত Genitiv রূপটি বেছে নাও:',
      promptDe: 'Wegen ___ fiel der geplante Ausflug an den See leider komplett aus.',
      choices: ['des schlechten Wetters', 'dem schlechten Wetter', 'das schlechte Wetter', 'des schlechten Wetter'],
      answer: 'des schlechten Wetters',
      explanationBn:
        '"das Wetter" হলো Neutrum; তাই Genitiv-এ হবে `des`, বিশেষণে `-en` (`schlechten`), এবং Noun-এ `-s` (`Wetters`)!',
      explanationEn:
        '"das Wetter" is neuter, so after "wegen" it takes the genitive article "des", adjective ending "-en", and noun ending "-s": "des schlechten Wetters".'
    },
    {
      id: 'ex-b1-k25-02',
      type: 'fillBlank',
      promptBn: '„innerhalb“ + Feminin (eine Woche): শূন্যস্থানে সঠিক রূপ বসাও:',
      promptDe: 'Sie erhalten innerhalb ___ eine verbindliche schriftliche Antwort von unserer Personalabteilung.',
      choices: ['einer Woche', 'eine Woche', 'einem Woche', 'eines Woches'],
      answer: 'einer Woche',
      explanationBn:
        '"die Woche" হলো Feminin, তাই Genitiv-এ "eine" বদলে হবে "einer", এবং স্ত্রীলিঙ্গ Noun-এ কখনো `-s` বসে না ("einer Woche")!',
      explanationEn:
        '"die Woche" is feminine, so its genitive form with "innerhalb" is "einer Woche" (never add "-s" to feminine nouns).'
    },
    {
      id: 'ex-b1-k25-03',
      type: 'fillBlank',
      promptBn: '„außerhalb“ + Plural (die Öffnungszeiten): সঠিক Genitiv রূপটি নির্বাচন করো:',
      promptDe: 'Außerhalb ___ ist das moderne Firmengebäude aus Sicherheitsgründen komplett geschlossen.',
      choices: ['der Öffnungszeiten', 'den Öffnungszeiten', 'die Öffnungszeiten', 'des Öffnungszeitens'],
      answer: 'der Öffnungszeiten',
      explanationBn:
        'Plural Genitiv-এ নির্দিষ্ট আর্টিকেল হয় **`der`** ("der Öffnungszeiten", কোনো `-s` নেই)!',
      explanationEn:
        'In the genitive plural, the definite article is "der" with no extra "-s" on the noun ("der Öffnungszeiten").'
    },
    {
      id: 'ex-b1-k25-04',
      type: 'fillBlank',
      promptBn: 'অর্থ ও প্রিপোজিশন যাচাই: „দীর্ঘ ছুটির পরেও আমার এনার্জি ছিল না“ — কী বসবে?',
      promptDe: '___ des langen Urlaubs am Meer hatte ich am Montagmorgen leider überhaupt keine Energie.',
      choices: ['Trotz', 'Wegen', 'Während', 'Innerhalb'],
      answer: 'Trotz',
      explanationBn:
        'দীর্ঘ ছুটি কাটানোর পর স্বাভাবিক আশা ছিল অনেক এনার্জি থাকবে—কিন্তু তা হয়নি (বৈপরীত্য)! তাই "Trotz" সঠিক উত্তর।',
      explanationEn:
        'Having no energy despite a long vacation expresses a contrast/unexpected result, which requires "Trotz".'
    },
    {
      id: 'ex-b1-k25-05',
      type: 'transform',
      promptBn: 'কথ্য Dativ থেকে প্রমিত ৯০%+ Goethe Schreiben Genitiv রূপান্তর: সঠিক বাক্য কোনটি?',
      promptDe: 'কথ্য: „Wegen dem starken Regen bleiben wir heute im Büro.“',
      choices: [
        'Wegen des starken Regens bleiben wir heute im Büro.',
        'Wegen des starken Regen bleiben wir heute im Büro.',
        'Wegen der starke Regen bleiben wir heute im Büro.',
        'Wegen dem starken Regens bleiben wir heute im Büro.'
      ],
      answer: 'Wegen des starken Regens bleiben wir heute im Büro.',
      explanationBn:
        '"der Regen" (Mask.) -> প্রমিত Genitiv-এ "des starken Regens" (`des` + `-en` + `-s`) এবং তারপর Verb "bleiben"।',
      explanationEn:
        'In standard B1 writing, "wegen" governs the genitive case: "Wegen des starken Regens".'
    },
    {
      id: 'ex-b1-k25-06',
      type: 'transform',
      promptBn: 'বাক্য-সংকোচন (Nebensatz -> Genitivpräposition): „Während das Meeting stattfindet“ কে সংক্ষেপে লেখো:',
      promptDe: '„Während das Meeting stattfindet, darf niemand im Raum telefonieren.“',
      choices: [
        'Während des Meetings darf niemand im Raum telefonieren.',
        'Während dem Meeting darf niemand im Raum telefonieren.',
        'Während das Meeting darf niemand im Raum telefonieren.',
        'Während des Meetingen darf niemand im Raum telefonieren.'
      ],
      answer: 'Während des Meetings darf niemand im Raum telefonieren.',
      explanationBn:
        '"das Meeting" (Neutrum) -> Genitiv প্রিপোজিশন দিয়ে সংক্ষিপ্ত রূপ "Während des Meetings" (এবং এরপর কোনো কমা ছাড়াই "darf")!',
      explanationEn:
        'Compressing the clause into a prepositional phrase yields "Während des Meetings" (genitive neuter with "-s", no comma).'
    },
    {
      id: 'ex-b1-k25-07',
      type: 'transform',
      promptBn: 'Error X-Ray (দুটি জায়গায় Genitiv ও বিশেষণ বিভক্তির ভুল!): নিচের ভুল বাক্যটি ঠিক করো:',
      promptDe: 'ভুল বাক্য: „Trotz ein großer Fehler funktioniert die App des neuer Entwickler sehr gut.“',
      choices: [
        'Trotz eines großen Fehlers funktioniert die App des neuen Entwicklers sehr gut.',
        'Trotz eines großer Fehlers funktioniert die App des neuen Entwicklers sehr gut.',
        'Trotz eines großen Fehlers funktioniert die App dem neuen Entwickler sehr gut.',
        'Trotz einem großen Fehler funktioniert die App des neuen Entwickler sehr gut.'
      ],
      answer: 'Trotz eines großen Fehlers funktioniert die App des neuen Entwicklers sehr gut.',
      explanationBn:
        'উভয় দিকেই Maskulin Genitiv (`eines großen Fehlers` এবং `des neuen Entwicklers`)—আর্টিকেল থাকলে বিশেষণে `-en` ও Noun-এ `-s` বসে!',
      explanationEn:
        'Both phrases require masculine genitive endings: "-en" on the adjectives ("großen", "neuen") and "-s" on the nouns ("Fehlers", "Entwicklers").'
    },
    {
      id: 'ex-b1-k25-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Wegen“ + Genitiv + Inversion বাক্য তৈরি করো:',
      promptDe: '„দীর্ঘ ট্রাফিক জ্যামের কারণে সে দেরিতে এসেছিল।“',
      tokens: ['zu', 'kam', 'Staus', 'des', 'spät.', 'Wegen', 'er', 'langen'],
      answer: 'Wegen des langen Staus kam er zu spät.',
      explanationBn:
        '"Wegen des langen Staus" (Pos 1 — কমা নেই!) -> "kam" (Pos 2) -> "er zu spät."।',
      explanationEn:
        '"Wegen des langen Staus" fills Position 1 without a comma, followed directly by the past verb "kam" before "er".'
    },
    {
      id: 'ex-b1-k25-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Innerhalb eines halben Jahres“ বাক্যটি তৈরি করো:',
      promptDe: '„আধা বছরের মধ্যেই লিসা অনর্গল জার্মান শিখে ফেলেছে।“',
      tokens: ['fließend', 'halben', 'Jahres', 'Innerhalb', 'Deutsch.', 'eines', 'Lisa', 'lernte'],
      answer: 'Innerhalb eines halben Jahres lernte Lisa fließend Deutsch.',
      explanationBn:
        '"Innerhalb eines halben Jahres" (`das Jahr` -> `Jahres`!) + "lernte" (Pos 2) + "Lisa fließend Deutsch."।',
      explanationEn:
        '"Innerhalb eines halben Jahres" takes Position 1, triggering inversion ("lernte Lisa").'
    },
    {
      id: 'ex-b1-k25-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Statt“ + Feminin Genitiv বাক্য তৈরি করো:',
      promptDe: '„একটি নতুন বাসার বদলে তারা একটি বাড়ি কিনেছে।“',
      tokens: ['Wohnung', 'sie', 'Haus.', 'Statt', 'ein', 'neuen', 'kauften', 'einer'],
      answer: 'Statt einer neuen Wohnung kauften sie ein Haus.',
      explanationBn:
        '"Statt einer neuen Wohnung" (Feminin Genitiv, `-s` নেই!) + "kauften" (Pos 2) + "sie ein Haus."।',
      explanationEn:
        '"Statt einer neuen Wohnung" is feminine genitive in Position 1, followed directly by "kauften sie".'
    }
  ]
}

const b1Kapitel26: GrammarRule = {
  id: 'b1-kap-26-n-deklination-adjektive-nomen',
  level: 'B1',
  chapter: 'Kapitel 26',
  category: 'Nomen, Artikel & Kasus',
  titleDe: 'n-Deklination (der Kollege -> den Kollegen) & Adjektive als Nomen (der/ein Angestellte)',
  titleBn: 'বিশেষ পুংলিঙ্গের n-ডেক্লিনেশন (Kollegen, Kunden, Herrn) এবং বিশেষণ থেকে তৈরি বিশেষ্য',
  titleEn: 'n-Declension & Adjectival Nouns',
  formula:
    '১) n-Deklination (শুধুমাত্র নির্দিষ্ট Maskulin Noun!): Nom. Sg. = মূল রূপ (der Kollege)  ||  Akk. / Dat. / Gen. Sg. & Plural = মূল রূপ + -n / -en! (den/dem/des Kollegen)\n' +
    '২) বিশেষ্য-বিশেষণ (Adjektive als Nomen): বড় হাতের অক্ষর + সাধারণ বিশেষণের বিভক্তি! [der Angestellte vs ein Angestellter!]\n' +
    '৩) ক্লীব অনির্দিষ্ট (etwas / nichts / viel): সবসময় বড় হাতে + „-es“ (etwas Neues, nichts Schlimmes)  ||  „alles“ হলে „-e“ (alles Gute)',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার দুটি মেমোরি হুক:\n' +
    'এই অধ্যায়ে দুটি খুব কাছাকাছি কিন্তু আলাদা নিয়ম আছে—যা Goethe B1 Lesen ও Schreiben-এ প্রায়ই ধরা পড়ে:\n\n' +
    '🎩 **ভাগ ১ — n-Deklination ("দুর্বল পুরুষদের `-n/-en` টুপি!"):**\n' +
    'সাধারণ জার্মান শব্দ (যেমন `der Lehrer, der Arzt, der Freund`) Akkusativ ও Dativ-এ কখনোই বদলায় না (`den Lehrer, dem Arzt`)। কিন্তু **কেবলমাত্র কিছু নির্দিষ্ট Maskulin (`der`) শব্দ** (প্রধানত পুরুষ মানুষ বা প্রাণী) নিজের সিংহাসন অর্থাৎ **Nominativ Singular** ছেড়ে নিচে নামলেই (Akkusativ, Dativ, Genitiv-এ, এমনকি Plural-এও) শেষে একটি **`-n`** বা **`-en`** টুপি পরে ফেলে!\n' +
    '   • 🚨 **গোল্ডেন Genitiv সতর্কতা:** এদের Genitiv-এ শেষে **`-s` বসে না**—শুধু **`-n/-en`** বসে! যেমন: `des Kollege**n**`, `des Kunde**n**`, `des Praktikant**en**`, `des Patient**en**` (ভুলেও ❌ `des Kollegens` বা `des Praktikants` লিখবে না!)।\n' +
    '   • 🔍 **মুখস্থ না করেই চেনার ৪টি সহজ দল:**\n' +
    '     ১) **`-e` দিয়ে শেষ হওয়া পুরুষ/প্রাণী (`+ -n`):** `der Kollege, der Kunde, der Junge, der Experte, der Neffe, der Löwe`, এবং `-e` শেষের জাতীয়তা (`der Franzose, der Türke, der Brite, der Pole, der Grieche`)!\n' +
    '     ২) **আন্তর্জাতিক প্রত্যয় `-ant, -ent, -ist, -oge, -at` (`+ -en`):** `der Praktikant, der Lieferant, der Student, der Patient, der Präsident, der Assistent, der Polizist, der Journalist, der Spezialist, der Biologe, der Psychologe, der Kandidat, der Automat`!\n' +
    '     ৩) **৫টি বিশেষ VIP শব্দ:** `der Mensch -> den Mensch**en**`, `der Nachbar -> den Nachbar**n**`, `der Bauer -> den Bauer**n**`, এবং **`der Herr -> den/dem/des Herr**n**`** (একবচনে শুধু `-n`, কিন্তু বহুবচনে `die Herr**en**`!)।\n' +
    '     ৪) **অজীবন্ত ব্যতিক্রম (`-ns` Genitiv):** `der Name` (den/dem Namen, কিন্তু Genitiv **`des Namens`**!), `der Gedanke` (`des Gedankens`), `das Herz` (`dem Herzen, des Herzens`)।\n' +
    '   • 🚫 **সাবধান:** এই নিয়ম কখনোই **স্ত্রীলিঙ্গ** (`die Kollegin, die Studentin` — একবচনে কখনো `-en` নয়!) বা সাধারণ পুংলিঙ্গে (`der Chef, der Lehrer, der Mitarbeiter`) খাটে না!\n\n' +
    '🎭 **ভাগ ২ — Adjektive als Nomen ("বড় হাতের বিশেষণ — ভেতরে লুকানো আর্টিকেল নিয়ম!"):**\n' +
    'অনেক জার্মান Noun আসলে দেখতে Noun হলেও ভেতরে ভেতরে তারা **Adjektiv**! যেমন: `der/die Angestellte` (কর্মচারী), `der/die Bekannte` (পরিচিত জন), `der/die Verwandte` (আত্মীয়), `der/die Arbeitslose` (বেকার), `der/die Erwachsene` (প্রাপ্তবয়স্ক), `der/die Jugendliche` (কিশোর), `der/die Kranke`, `der/die Deutsche`!\n' +
    '   • 🚨 **#১ ফাঁদ (`der` বনাম `ein` এবং `die` বনাম `viele`):** এরা দেখতে Noun হলেও এদের বিভক্তি চলে **Adjektivdeklination**-এর নিয়মে!\n' +
    '     – `der Angestellt**e**` (নিজস্ব `der` আছে বলে `-e`), কিন্তু `ein Angestellt**er**` (`ein`-এ লিঙ্গ বোঝা যায় না, তাই `-er`!)।\n' +
    '     – `den/einen Angestellt**en**` (Akk. Mask.), `dem/einem Angestellt**en**` (Dat. Mask.)।\n' +
    '     – `die/eine Angestellt**e**` (Fem. Nom./Akk. `-e`), `der/einer Angestellt**en**` (Fem. Dat./Gen. `-en`)।\n' +
    '     – Plural: `die Angestellt**en**` (`-en`), কিন্তু `viele / zwei Angestellt**e**` (আর্টিকেল নেই, তাই **`-e`**!)।\n' +
    '   • ✨ **অনির্দিষ্ট ক্লীব রূপ (`etwas / nichts / viel / wenig` + বড় হাতের `-es`):**\n' +
    '     – `etwas Neu**es**` (নতুন কিছু), `nichts Schlimm**es**` (খারাপ কিছু নয়), `viel Interessant**es**` (অনেক আকর্ষণীয় কিছু), `wenig Gut**es**`!\n' +
    '     – কিন্তু **`alles`** থাকলে `-e` হবে: `alles Gut**e**`, `alles Wichtig**e**`! আর Dativ প্রিপোজিশনের পর **`-em`**: `mit etwas Neu**em**`!\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Ich frage meine Freundin. Ein Mitarbeiter half mir. Gibt es neue Sachen?"\n' +
    '• B1 (৯০%+ Elite): "Ich frage meinen erfahrenen Kollegen und unseren neuen Praktikanten. Ein freundlicher Angestellter hat mir geholfen. Gibt es heute etwas Neues?"\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Schreiben (Teil 1 & 3): ফরমাল চিঠিতে "Sehr geehrter **Herr** Weber" (Nominativ), কিন্তু ভেতরে লিখলে "Ich habe mit **Herrn** Weber gesprochen" বা "die Antwort **des Kunden / des Kollegen**"! এখানে `-n` দিলে পরীক্ষক বুঝবেন আপনার ব্যাকরণ কতটা নিখুঁত!',
  explanationEn:
    'This chapter tackles two high-error B1 noun systems: (1) n-Declension (weak masculine nouns), where specific masculine nouns—such as nouns ending in "-e" ("der Kollege, Kunde, Experte"), Latin/Greek suffixes "-ant, -ent, -ist, -oge, -at" ("Praktikant, Student, Patient, Polizist"), and key exceptions ("der Mensch, Nachbar, Herr")—add "-n" or "-en" in the Accusative, Dative, and Genitive singular (as well as plural), with NO "-s" in the Genitive ("des Kollegen", "des Herrn", except "des Namens"); and (2) Adjectival Nouns ("der/die Angestellte, Bekannte, Verwandte, Arbeitslose, Deutsche"), which are capitalized like nouns yet follow full adjective declension rules ("der Angestellte" vs. "ein Angestellter"; "die Angestellten" vs. "viele Angestellte"; and neuter "etwas Neues", "nichts Schlimmes", "alles Gute").',
  tables: [
    {
      title: '১. n-Deklination চার্ট (কেবল Nominativ Sg.-এ কোনো „-n/-en“ নেই!)',
      headers: ['কারক (Kasus)', '-e শেষ (der Kollege)', '-ant/-ent/-ist (der Student)', 'বিশেষ VIP (der Herr / Name)'],
      rows: [
        ['Nominativ Sg.', 'der / ein Kollege', 'der / ein Student', 'der Herr / der Name'],
        ['Akkusativ Sg.', 'den / einen Kollegen', 'den / einen Studenten', 'den Herrn / den Namen'],
        ['Dativ Sg.', 'dem / einem Kollegen', 'dem / einem Studenten', 'dem Herrn / dem Namen'],
        ['Genitiv Sg. (কোনো -s নেই!)', 'des / eines Kollegen', 'des / eines Studenten', 'des Herrn / des Namens (-ns!)'],
        ['Plural (সব কারকে)', 'die Kollegen', 'die Studenten', 'die Herren / die Namen']
      ]
    },
    {
      title: '২. n-Deklination চেনার ৪টি গোল্ডেন গ্রুপ (B1 জরুরি তালিকা)',
      headers: ['গ্রুপ / প্রত্যয়', 'উদাহরণ (সতর্কতা: সবাই Maskulin!)'],
      rows: [
        ['-e দিয়ে শেষ (+ -n)', 'der Kollege, der Kunde, der Junge, der Experte, der Neffe, der Franzose, der Türke'],
        ['-ant / -ent (+ -en)', 'der Praktikant, der Lieferant, der Student, der Patient, der Präsident, der Assistent'],
        ['-ist / -oge / -at (+ -en)', 'der Polizist, der Journalist, der Spezialist, der Tourist, der Biologe, der Kandidat, der Automat'],
        ['বিশেষ VIP শব্দ', 'der Mensch (-en), der Nachbar (-n), der Bauer (-n), der Herr (-n Sg. / -en Pl.), der Name (-n / Gen. -ns)']
      ]
    },
    {
      title: '৩. Adjektive als Nomen ডেক্লিনেশন (der/die Angestellte vs ein/viele)',
      headers: ['কারক', 'Maskulin (der vs ein)', 'Feminin (die vs eine)', 'Plural (die vs viele)'],
      rows: [
        ['Nominativ', 'der Angestellte | ein Angestellter (-er!)', 'die Angestellte | eine Angestellte', 'die Angestellten | viele Angestellte (-e!)'],
        ['Akkusativ', 'den / einen Angestellten', 'die Angestellte | eine Angestellte', 'die Angestellten | viele Angestellte (-e!)'],
        ['Dativ', 'dem / einem Angestellten', 'der / einer Angestellten', 'den Angestellten | vielen Angestellten'],
        ['Genitiv', 'des / eines Angestellten', 'der / einer Angestellten', 'der Angestellten | vieler Angestellter']
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Nomen)'],
      rows: [
        [
          'হ্যাঁ-বোধক (ein Angestellter + Dat.)',
          'Ein freundlicher Angestellter',
          'hat',
          'einem alten Bekannten von mir sehr schnell',
          'geholfen.'
        ],
        [
          'হ্যাঁ-বোধক (etwas Neues)',
          'In diesem Fachbuch',
          'gibt',
          'es für Programmierer etwas Neues und viel',
          'Interessantes.'
        ],
        [
          'না-বোধক (n-Deklination Genitiv)',
          'Die Ärztin',
          'konnte',
          'die Akte des neuen Patienten nicht sofort',
          'öffnen.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (dem Nachbarn)',
          '∅ (Ja/Nein-Frage)',
          'Hast',
          'du unserem neuen Nachbarn gestern beim Tragen',
          'geholfen?'
        ],
        [
          'W-প্রশ্ন (Welchen + Kollegen)',
          'Welchen',
          'bekannten Journalisten -> hat',
          'die Redaktion gestern zu dem Interview',
          'eingeladen?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. `der` নাকি `die`? `n-Deklination`-এর নিয়ম **কখনোই স্ত্রীলিঙ্গে (`die Kollegin, die Studentin, die Kundin`) খাটে না**! শুধু `der Kollege` হবে `den Kollegen`; `die Kollegin` সবসময় `die/der Kollegin`-ই থাকবে!',
    '২. ফরমাল চিঠিতে `Herr` বনাম `Herrn`: সম্ভাষণে Nominativ তাই **"Sehr geehrter Herr Weber,"**, কিন্তু বাক্যের ভেতর Akkusativ/Dativ/Genitiv হলেই **"Herrn"** ("Ich danke **Herrn** Weber" / "das Büro **des Herrn** Weber")!',
    '৩. বিশেষণ-বিশেষ্য চেনার ট্রিক: মূল শব্দ যদি একটি বিশেষণ হয় (`bekannt, verwandt, angestellt, arbeitslos, krank, deutsch`), তবে `ein` থাকলে হবে **`ein Bekannter`** (`-er`), আর `der` থাকলে হবে **`der Bekannte`** (`-e`)!',
    '৪. `etwas / nichts / viel / wenig` + বড় হাতের `-es` (`etwas Gutes`, `nichts Neues`), কিন্তু `alles` + বড় হাতের `-e` (`alles Gute`, `alles Neue`)!'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (`n-Deklination`-এ `-n/-en` ভুলে যাওয়া বা Genitiv-এ `-s` লাগানো): শিক্ষার্থীরা লেখে: ❌ "Ich frage den Kollege" অথবা ❌ "das Auto des Student**s**"। সঠিক রূপ: ✅ "Ich frage den Kollege**n**" এবং ✅ "das Auto des Student**en**"!',
    'ভুলের এক্স-রে ২ (`ein Angestellte` লেখা — `-er` ভুলে যাওয়া): ❌ "Ein Bekannte hat mich angerufen." কেন ভুল: `ein`-এর মধ্যে `-r` নেই, তাই বিশেষণ-বিশেষ্যটিকে `-er` দেখাতে হবে! সঠিক রূপ: ✅ "Ein Bekannt**er** hat mich angerufen."',
    'ভুলের এক্স-রে ৩ (`etwas neues` ছোট হাতে লেখা বা `-e` দেওয়া): ❌ "Ich habe etwas neue gehört." কেন ভুল: `etwas/nichts`-এর পরের বিশেষণটি Noun হয়ে যায় (বড় হাতের অক্ষর) এবং Neutrum `-es` নেয়! সঠিক রূপ: ✅ "Ich habe etwas **Neues** gehört."',
    'ভুলের এক্স-রে ৪ (`viele Arbeitslosen` বনাম `viele Arbeitslose`): ❌ "In dieser Stadt gibt es viele Arbeitslos**en**." কেন ভুল: `die Arbeitslosen` (`-en`), কিন্তু `viele`-এর পর আর্টিকেল নেই বলে `-e` বসে! সঠিক রূপ: ✅ "viele Arbeitslos**e**".'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Ich frage heute meinen erfahrenen Kollegen und rufe danach noch einen bekannten Experten für Sicherheitstechnik an.',
      pronunciationBn: 'ইখ ফ্রাগে হয়েটে মাইনেন এয়ারফারেনেন কোলেগেন উন্ড রুফে ডানাখ নখ আইনেন বেকান্টেন এক্সপ্যার্টেন ফ্যুয়ার জিখারহাইটসটেকনিক আন।',
      meaningEn: 'Today I am asking my experienced colleague and afterwards calling a well-known expert in security technology.',
      meaningBn: 'আজ আমি আমার অভিজ্ঞ সহকর্মীকে জিজ্ঞেস করছি এবং তারপর নিরাপত্তা প্রযুক্তির একজন পরিচিত বিশেষজ্ঞকে ফোন করব।',
      kind: 'affirmative',
      noteBn: '"der Kollege" ও "der Experte" দুটোই `-e` শেষের n-Deklination শব্দ -> Akkusativ-এ হয়েছে "meinen ... Kollegen" ও "einen ... Experten"!',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'frage',
        pos3: 'heute meinen erfahrenen Kollegen und rufe danach einen Experten',
        ende: 'an.'
      }
    },
    {
      german: 'Wir schicken dem neuen Kunden und Herrn Weber morgen früh alle Dokumente mit dem genauen Namen der Firma.',
      pronunciationBn: 'ভিয়ার শিকেন ডেম নয়েইন কুন্ডেন উন্ড হ্যার্ন ভেবার মরগেন ফ্র্যু আলে ডকুমেন্টে মিট ডেম গেনাউয়েন নামেন ডেয়ার ফির্মা।',
      meaningEn: 'Tomorrow morning we will send the new customer and Mr. Weber all documents with the exact name of the company.',
      meaningBn: 'আগামীকাল সকালে আমরা নতুন গ্রাহক এবং মিস্টার ভেবারকে কোম্পানির সঠিক নামসহ সব নথিপত্র পাঠাব।',
      kind: 'affirmative',
      noteBn: 'একই বাক্যে ৩টি n-Deklination Dativ রূপ: "dem neuen Kunden", "Herrn Weber", এবং "mit dem genauen Namen"!',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'schicken',
        pos3: 'dem neuen Kunden und Herrn Weber morgen früh alle Dokumente',
        ende: 'mit dem genauen Namen der Firma.'
      }
    },
    {
      german: 'Ein freundlicher Angestellter der Bank hat gestern einem alten Bekannten von mir sehr schnell geholfen.',
      pronunciationBn: 'আইন ফ্রয়ন্ডলিখার আনগেশ্টেল্টার ডেয়ার বাঙ্ক হাট গেস্টার্ন আইনেম আল্টেন বেকান্টেন ফন মিয়ার জেয়ার শ্নেল গেহোলফেন।',
      meaningEn: 'A friendly bank employee helped an old acquaintance of mine very quickly yesterday.',
      meaningBn: 'ব্যাংকের একজন আন্তরিক কর্মচারী গতকাল আমার একজন পুরোনো পরিচিতকে খুব দ্রুত সাহায্য করেছেন।',
      kind: 'affirmative',
      noteBn: 'খেয়াল করো: Nominativ "Ein ... Angestellter" (`-er`!), আর Dativ "einem ... Bekannten" (`-en`!)—দুটোই বড় হাতের বিশেষ্য-বিশেষণ!',
      positionGrid: {
        pos1: 'Ein freundlicher Angestellter der Bank',
        pos2: 'hat',
        pos3: 'gestern einem alten Bekannten von mir sehr schnell',
        ende: 'geholfen.'
      }
    },
    {
      german: 'In diesem modernen Fachbuch gibt es für jeden Programmierer etwas Neues und viel Interessantes zu entdecken.',
      pronunciationBn: 'ইন ডিজেম মডের্নেন ফাখবুখ গিব্ট এস ফ্যুয়ার ইয়েডেন প্রোগ্রামিরার এটভাস নয়েস উন্ড ফিল ইন্টেরেসান্তেস সু এন্টডেকেন।',
      meaningEn: 'In this modern specialist book, there is something new and much of interest for every programmer to discover.',
      meaningBn: 'এই আধুনিক বিশেষায়িত বইটিতে প্রতিটি প্রোগ্রামারের জন্যই নতুন কিছু এবং অনেক আকর্ষণীয় বিষয় আবিষ্কার করার মতো আছে।',
      kind: 'affirmative',
      noteBn: '"etwas Neues" ও "viel Interessantes" — বড় হাতের অক্ষর + ক্লীব `-es` সমাপ্তি!',
      positionGrid: {
        pos1: 'In diesem modernen Fachbuch',
        pos2: 'gibt',
        pos3: 'es für jeden Programmierer etwas Neues und viel Interessantes',
        ende: 'zu entdecken.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Unser Teamleiter hat gestern leider keinen passenden Praktikanten gefunden und den letzten Kandidaten nicht eingeladen.',
      pronunciationBn: 'উনজার টিমলাইটার হাট গেস্টার্ন লাইডার কাইনেন পাসেন্ডেন প্রাকটিকান্টেন গেফুন্ডেন উন্ড ডেন লেটসটেন কানডিডাটেন নিখট আইনগেলাডেন।',
      meaningEn: 'Our team leader unfortunately found no suitable intern yesterday and did not invite the last candidate.',
      meaningBn: 'আমাদের টিম লিডার গতকাল দুর্ভাগ্যবশত কোনো উপযুক্ত ইন্টার্ন পাননি এবং শেষ প্রার্থীটিকেও আমন্ত্রণ জানাননি।',
      kind: 'negative',
      noteBn: '`-ant` ও `-at` গ্রুপের n-Deklination: "keinen ... Praktikanten" এবং "den ... Kandidaten" (দুটোই Akkusativ)!',
      positionGrid: {
        pos1: 'Unser Teamleiter',
        pos2: 'hat',
        pos3: 'gestern leider keinen passenden Praktikanten gefunden und den Kandidaten nicht',
        ende: 'eingeladen.'
      }
    },
    {
      german: 'Die Ärztin konnte die digitale Akte des neuen Patienten wegen eines Fehlers im Computer nicht sofort öffnen.',
      pronunciationBn: 'ডি এয়ার্টসটিন কন্টে ডি ডিজিটালে আকটে ডেস নয়েইন পাটসিয়েন্টেন ভেগেন আইনেস ফেলার্স ইম কম্পিউটার নিখট জোফর্ট অফনেন।',
      meaningEn: 'The doctor could not immediately open the digital file of the new patient due to a computer error.',
      meaningBn: 'কম্পিউটারের একটি ত্রুটির কারণে চিকিৎসক নতুন রোগীর ডিজিটাল ফাইলটি সাথে সাথে খুলতে পারেননি।',
      kind: 'negative',
      noteBn: '"der Patient" (`-ent` গ্রুপ) -> Genitiv-এ হয়েছে **"des neuen Patienten"** (কোনো `-s` নেই!)।',
      positionGrid: {
        pos1: 'Die Ärztin',
        pos2: 'konnte',
        pos3: 'die digitale Akte des neuen Patienten ... nicht sofort',
        ende: 'öffnen.'
      }
    },
    {
      german: 'Zum Glück hat der Arzt bei der Untersuchung nichts Schlimmes gefunden, sodass ich keine Angst mehr haben muss.',
      pronunciationBn: 'সুম গ্ল্যুক হাট ডেয়ার আর্টসট বাই ডেয়ার উন্টারজুখুং নিখটস শ্লিম্মেস গেফুন্ডেন, জোডাস ইখ কাইনে আংস্ট মেয়ার হাবেন মুস।',
      meaningEn: 'Fortunately, the doctor found nothing serious during the examination, so that I no longer have to be afraid.',
      meaningBn: 'সৌভাগ্যবশত চিকিৎসক পরীক্ষায় খারাপ কিছু পাননি, যার ফলে আমাকে আর ভয় পেতে হবে না।',
      kind: 'negative',
      noteBn: '"nichts Schlimmes" (বড় হাতের `S` + `-es`) এবং শেষে "keine Angst mehr"।',
      positionGrid: {
        pos1: 'Zum Glück',
        pos2: 'hat',
        pos3: 'der Arzt ... nichts Schlimmes gefunden,',
        ende: 'sodass ich keine Angst mehr haben muss.'
      }
    },
    {
      german: 'Da Lukas in München leider keinen einzigen Verwandten hat, kennt er in dieser großen Stadt am Anfang niemanden.',
      pronunciationBn: 'দা লুকাস ইন ম্যুনশেন লাইডার কাইনেন আইনসিগেন ফেয়ারভান্টেন হাট, কেন্ট এয়ার ইন ডিজার গ্রোসেন শ্টাট আম আনফাং নিমান্ডেন।',
      meaningEn: 'Since Lukas unfortunately has not a single relative in Munich, he knows nobody in this big city at the beginning.',
      meaningBn: 'যেহেতু মিউনিখে লুকাসের দুর্ভাগ্যবশত একজনও আত্মীয় নেই, তাই শুরুতে এই বড় শহরে তিনি কাউকেই চেনেন না।',
      kind: 'negative',
      noteBn: 'বিশেষ্য-বিশেষণ "der Verwandte" -> Akkusativ-এ "keinen einzigen Verwandten" (`-en`)।',
      positionGrid: {
        pos1: 'Da Lukas in München leider keinen einzigen Verwandten hat,',
        pos2: 'kennt',
        pos3: 'er in dieser großen Stadt am Anfang',
        ende: 'niemanden.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Hast du unserem netten neuen Nachbarn gestern schon beim Tragen der schweren Umzugskartons geholfen?',
      pronunciationBn: 'হাস্ট দু উনজেরেম নেটেন নয়েইন নাখবার্ন গেস্টার্ন শোন বাইম ট্রাগেন ডেয়ার শ্ভেরেন উমসুগ্সকার্টন্স গেহোলফেন?',
      meaningEn: 'Did you already help our nice new neighbor carry the heavy moving boxes yesterday?',
      meaningBn: 'তুমি কি গতকাল ইতিমধ্যেই আমাদের চমৎকার নতুন প্রতিবেশীকে ভারী বাক্সগুলো বহন করতে সাহায্য করেছ?',
      kind: 'yesNoQuestion',
      noteBn: 'VIP n-Deklination "der Nachbar" -> Dativ-এ **"unserem netten neuen Nachbarn"** (`-n`)!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hast',
        pos3: 'du unserem netten neuen Nachbarn gestern ... beim Tragen',
        ende: 'geholfen?'
      }
    },
    {
      german: 'Haben Sie den freundlichen Polizisten am Ausgang des Bahnhofs nach dem schnellsten Weg zum Rathaus gefragt?',
      pronunciationBn: 'হাবেন জি ডেন ফ্রয়ন্ডলিখেন পোলিটসিস্টেন আম আউসগাং ডেস বানহফস নাখ ডেম শ্নেলসটেন ভেগ সুম রাটহাউস গেফ্রাগট?',
      meaningEn: 'Did you ask the friendly police officer at the station exit for the fastest way to the town hall?',
      meaningBn: 'আপনি কি স্টেশনের প্রবেশপথের অমায়িক পুলিশ অফিসারটিকে টাউন হলে যাওয়ার দ্রুততম পথটি জিজ্ঞেস করেছিলেন?',
      kind: 'yesNoQuestion',
      noteBn: '`-ist` গ্রুপের n-Deklination: "der Polizist" -> Akkusativ **"den freundlichen Polizisten"**!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Haben',
        pos3: 'Sie den freundlichen Polizisten ... nach dem schnellsten Weg',
        ende: 'gefragt?'
      }
    },
    {
      german: 'Ist diese sympathische Dame dort drüben eine enge Verwandte oder nur eine alte Bekannte von deiner Familie?',
      pronunciationBn: 'ইস্ট ডিজে জিমপাটিশে ডামে ডর্ট ড্র্যুবেন আইনে এঙ্গে ফেয়ারভান্টে ওডার নুআর আইনে আল্টে বেকান্টে ফন ডাইনার ফামিলিয়ে?',
      meaningEn: 'Is that pleasant lady over there a close relative or just an old acquaintance of your family?',
      meaningBn: 'ওই দিকের ভদ্রমহিলাটি কি আপনার পরিবারের কোনো নিকটাত্মীয় নাকি কেবল একজন পুরোনো পরিচিতা?',
      kind: 'yesNoQuestion',
      noteBn: 'স্ত্রীলিঙ্গ বিশেষ্য-বিশেষণ Nominativ (`eine + -e`): "eine enge Verwandte" এবং "eine alte Bekannte"!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Ist',
        pos3: 'diese sympathische Dame ... eine enge Verwandte oder nur',
        ende: 'eine alte Bekannte von deiner Familie?'
      }
    },
    {
      german: 'Möchtest du uns vor der Mittagspause noch etwas Wichtiges über den neuen Arbeitsplan für nächste Woche mitteilen?',
      pronunciationBn: 'ম্যোখটেস্ট দু উন্স ফোর ডেয়ার মিটাগ্সপাউজে নখ এটভাস ভিখটিগেস উবার ডেন নয়েইন আরবাইটসপ্লান মিটটাইলন?',
      meaningEn: 'Would you like to tell us something important about the new work schedule for next week before the lunch break?',
      meaningBn: 'দুপুরের বিরতির আগে আগামী সপ্তাহের নতুন কাজের রুটিন সম্পর্কে তুমি কি আমাদের গুরুত্বপূর্ণ কিছু জানাতে চাও?',
      kind: 'yesNoQuestion',
      noteBn: '"etwas Wichtiges" + বিভাজ্য ক্রিয়া "mitteilen" একসাথে শেষে বসেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Möchtest',
        pos3: 'du uns vor der Mittagspause noch etwas Wichtiges ...',
        ende: 'mitteilen?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Welchen bekannten Journalisten hat die Redaktion gestern Abend zu dem spannenden Fernsehinterview eingeladen?',
      pronunciationBn: 'ভেল্খেন বেকান্টেন জুর্নালিস্টেন হাট ডি রেডাক্টসিওন গেস্টার্ন আবেন্ট সু ডেম শ্পানেন্ডেন ফেয়ার্নজে-ইন্টারভিউ আইনগেলাডেন?',
      meaningEn: 'Which well-known journalist did the editorial team invite yesterday evening to the exciting television interview?',
      meaningBn: 'সম্পাদকীয় দল গতকাল সন্ধ্যায় কোন পরিচিত সাংবাদিককে আকর্ষণীয় টিভি সাক্ষাৎকারে আমন্ত্রণ জানিয়েছিল?',
      kind: 'wQuestion',
      noteBn: 'Akkusativ W-প্রশ্ন: "Welchen bekannten Journalisten" (`-ist` গ্রুপ -> `-en`)!',
      positionGrid: {
        pos1: 'Welchen bekannten Journalisten',
        pos2: 'hat',
        pos3: 'die Redaktion gestern Abend zu dem Interview',
        ende: 'eingeladen?'
      }
    },
    {
      german: 'Mit welchem erfahrenen Spezialisten haben Sie heute Vormittag ausführlich über das Sicherheitsproblem gesprochen?',
      pronunciationBn: 'মিট ভেল্খেম এয়ারফারেনেন শ্পেটসিয়ালিস্টেন হাবেন জি হয়েটে ফোরমিটাগ আউসফ্যুয়ার্লিখ উবার দাস জিখারহাইটসপ্রবলেম গেশ্প্রোখেন?',
      meaningEn: 'With which experienced specialist did you speak in detail this morning about the security problem?',
      meaningBn: 'আজ সকালে আপনি কোন অভিজ্ঞ বিশেষজ্ঞের সাথে নিরাপত্তা সমস্যাটি নিয়ে বিস্তারিত কথা বলেছেন?',
      kind: 'wQuestion',
      noteBn: '"Mit" (Dativ) + `-ist` গ্রুপ -> **"Mit welchem erfahrenen Spezialisten"**!',
      positionGrid: {
        pos1: 'Mit welchem erfahrenen Spezialisten',
        pos2: 'haben',
        pos3: 'Sie heute Vormittag ausführlich über das Problem',
        ende: 'gesprochen?'
      }
    },
    {
      german: 'Was gibt es denn Neues in deiner neuen Firma, und wie verstehen sich die neuen Angestellten untereinander?',
      pronunciationBn: 'ভাস গিব্ট এস ডেন নয়েস ইন ডাইনার নয়েইন ফির্মা, উন্ড ভি ফেয়ারশ্টেয়েন জিখ ডি নয়েইন আনগেশ্টেল্টেন উন্টারআইনান্ডার?',
      meaningEn: 'What is new at your new company, and how do the new employees get along with one another?',
      meaningBn: 'তোমার নতুন কোম্পানিতে নতুন কী খবর আছে, আর নতুন কর্মীরা পরস্পরের সাথে কেমন মিলেমিশে কাজ করছেন?',
      kind: 'wQuestion',
      noteBn: '"Was gibt es Neues?" (বিখ্যাত বাগধারা!) এবং Plural "die neuen Angestellten" (`-en`)!',
      positionGrid: {
        pos1: 'Was',
        pos2: 'gibt',
        pos3: 'es denn Neues ..., und wie verstehen sich die neuen Angestellten',
        ende: 'untereinander?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k26-01',
      type: 'fillBlank',
      promptBn: '„der Kollege“ (n-Deklination!) + Akkusativ: শূন্যস্থানে কী বসবে?',
      promptDe: 'Ich habe gestern meinen neuen ___ zufällig in der U-Bahn getroffen.',
      choices: ['Kollegen', 'Kollege', 'Kollegens', 'Kollegin'],
      answer: 'Kollegen',
      explanationBn:
        '"meinen neuen" স্পষ্ট করছে যে শব্দটি Maskulin Akkusativ! আর "der Kollege" n-Deklination হওয়ায় শেষে `-n` যুক্ত হয়ে হবে **"Kollegen"**।',
      explanationEn:
        '"meinen neuen" marks masculine accusative singular, and since "der Kollege" belongs to the n-declension, it takes "-n": "Kollegen".'
    },
    {
      id: 'ex-b1-k26-02',
      type: 'fillBlank',
      promptBn: '⚠️ Genitiv-এ `-s` বসে না! „der Kunde“-এর সঠিক Genitiv রূপ বেছে নাও:',
      promptDe: 'Die neue Bestellung ___ liegt seit heute Morgen schon bearbeitet auf dem Tisch.',
      choices: ['des Kunden', 'des Kundes', 'des Kundens', 'dem Kunden'],
      answer: 'des Kunden',
      explanationBn:
        '"der Kunde" n-Deklination শব্দ—তাই Genitiv-এ কেবল `-n` বসবে (**"des Kunden"**), কখনোই `-s` বা `-ns` নয়!',
      explanationEn:
        'As an n-declension noun, "der Kunde" takes only "-n" in the genitive singular ("des Kunden"), never "-s" or "-ns".'
    },
    {
      id: 'ex-b1-k26-03',
      type: 'fillBlank',
      promptBn: 'বিশেষ্য-বিশেষণ (Adjektiv als Nomen) টেস্ট — „ein“ নাকি „der“? ভালো করে দেখো:',
      promptDe: '___ der Firma hat mir beim Ausfüllen des Antrags sofort freundlich geholfen.',
      choices: ['Ein Angestellter', 'Ein Angestellte', 'Ein Angestellten', 'Der Angestellter'],
      answer: 'Ein Angestellter',
      explanationBn:
        'এটি Nominativ Maskulin Singular! "ein"-এর শেষে লিঙ্গের চিহ্ন নেই বলে বিশেষ্য-বিশেষণটি নিজে `-er` নেবে: **"Ein Angestellter"**!',
      explanationEn:
        'In nominative masculine singular after "ein", the adjectival noun must show the masculine marker "-er": "Ein Angestellter".'
    },
    {
      id: 'ex-b1-k26-04',
      type: 'fillBlank',
      promptBn: '„etwas“ + বড় হাতের বিশেষণ: শূন্যস্থানে সঠিক রূপ কোনটি?',
      promptDe: 'Hast du heute bei der Besprechung eigentlich etwas ___ über unser nächstes Projekt gehört?',
      choices: ['Neues', 'neue', 'Neuen', 'Neuer'],
      answer: 'Neues',
      explanationBn:
        '"etwas, nichts, viel, wenig"-এর পরের বিশেষণটি বড় হাতের Noun হয়ে যায় এবং Neutrum বিভক্তি **`-es`** নেয় -> **"Neues"**!',
      explanationEn:
        'After "etwas", the adjective becomes a capitalized neuter noun ending in "-es": "Neues".'
    },
    {
      id: 'ex-b1-k26-05',
      type: 'transform',
      promptBn: 'Error X-Ray („Herr“ ও „des Praktikants“-এর দ্বৈত ভুল!): নিচের ভুল বাক্যটি ঠিক করো:',
      promptDe: 'ভুল বাক্য: „Ich gebe Herr Müller das Buch des Praktikants.“',
      choices: [
        'Ich gebe Herrn Müller das Buch des Praktikanten.',
        'Ich gebe Herr Müller das Buch des Praktikanten.',
        'Ich gebe Herrn Müller das Buch des Praktikants.',
        'Ich gebe Herren Müller das Buch dem Praktikanten.'
      ],
      answer: 'Ich gebe Herrn Müller das Buch des Praktikanten.',
      explanationBn:
        'দুটি সংশোধন: ১) Dativ-এ "Herr" হয়ে যাবে **"Herrn"** (`Herren` নয়—ওটা Plural!), ২) "-ant" শব্দের Genitiv হলো **"des Praktikanten"** (`-s` নয়)!',
      explanationEn:
        'Both n-declension nouns are fixed: dative singular "Herrn" (not "Herren") and genitive singular "des Praktikanten" (never "-s").'
    },
    {
      id: 'ex-b1-k26-06',
      type: 'transform',
      promptBn: 'Error X-Ray (বিশেষ্য-বিশেষণের লিঙ্গ চিহ্ন + „etwas Neues“): সঠিক রূপ কোনটি?',
      promptDe: 'ভুল বাক্য: „Ein Angestellte zeigte mir gestern etwas neues im System.“',
      choices: [
        'Ein Angestellter zeigte mir gestern etwas Neues im System.',
        'Ein Angestellte zeigte mir gestern etwas Neues im System.',
        'Ein Angestellter zeigte mir gestern etwas neue im System.',
        'Ein Angestellten zeigte mir gestern etwas Neues im System.'
      ],
      answer: 'Ein Angestellter zeigte mir gestern etwas Neues im System.',
      explanationBn:
        '১ম বাক্যে "Ein Angestellter" (`-er`) এবং বড় হাতের "etwas Neues" (`N` + `-es`) দুটোই শতভাগ শুদ্ধ!',
      explanationEn:
        'Option 1 uses the correct "-er" ending on "Ein Angestellter" and capitalizes "Neues" after "etwas".'
    },
    {
      id: 'ex-b1-k26-07',
      type: 'transform',
      promptBn: 'Plural ডেক্লিনেশন টেস্ট („die Angestellten“ vs „viele Angestellte“): কোন জোড়াটি ১০০% সঠিক?',
      promptDe: 'আর্টিকেলসহ বহুবচন বনাম আর্টিকেল ছাড়া বহুবচন — সঠিক জোড়া বেছে নাও:',
      choices: [
        'die neuen Angestellten — viele neue Angestellte',
        'die neuen Angestellte — viele neue Angestellten',
        'die neue Angestellten — viele neuen Angestellte',
        'die neuen Angestellten — viele neuen Angestellten'
      ],
      answer: 'die neuen Angestellten — viele neue Angestellte',
      explanationBn:
        'আর্টিকেল `die` থাকলে দুর্বল `-en` (`die neuen Angestellten`), আর `viele`-এর পর আর্টিকেল নেই বলে শক্তিশালী `-e` (`viele neue Angestellte`)!',
      explanationEn:
        'With "die", both words take weak "-en" ("die neuen Angestellten"); after "viele" (no article), both take strong "-e" ("viele neue Angestellte").'
    },
    {
      id: 'ex-b1-k26-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে n-Deklination („einen ... Patienten“) বাক্য গড়ো:',
      promptDe: '„ডাক্তার আজ একজন খুবই নার্ভাস রোগীকে পরীক্ষা করছেন।“',
      tokens: ['nervösen', 'heute', 'Patienten.', 'untersucht', 'Ärztin', 'sehr', 'Die', 'einen'],
      answer: 'Die Ärztin untersucht heute einen sehr nervösen Patienten.',
      explanationBn:
        '"Die Ärztin" + "untersucht" + "heute einen sehr nervösen Patienten." (`-ent` গ্রুপ -> `-en`)।',
      explanationEn:
        '"Die Ärztin untersucht" is followed by the masculine accusative n-declension phrase "einen sehr nervösen Patienten.".'
    },
    {
      id: 'ex-b1-k26-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Mein alter Bekannter“ যুক্ত বাক্য তৈরি করো:',
      promptDe: '„আমার পুরোনো পরিচিত জন মার্চ মাস থেকে সিমেন্সে কাজ করছেন।“',
      tokens: ['bei', 'Bekannter', 'März', 'arbeitet', 'alter', 'Mein', 'Siemens.', 'seit'],
      answer: 'Mein alter Bekannter arbeitet seit März bei Siemens.',
      explanationBn:
        '"Mein alter Bekannter" (Pos 1 — `mein` বলে `-er`!) + "arbeitet" (Pos 2) + "seit März bei Siemens."।',
      explanationEn:
        'Because "mein" carries no masculine marker in the nominative, both "alter" and "Bekannter" take "-er".'
    },
    {
      id: 'ex-b1-k26-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে শুভেচ্ছা বাক্য („alles Gute!“) তৈরি করো:',
      promptDe: '„তোমার পড়াশোনার জন্য সব শুভকামনা (সব ভালো) জানাই!“',
      tokens: ['für', 'alles', 'wünsche', 'Gute!', 'Studium', 'Ich', 'dir', 'dein'],
      answer: 'Ich wünsche dir für dein Studium alles Gute!',
      explanationBn:
        '"Ich wünsche dir" + "für dein Studium" + "alles Gute!" (`alles`-এর পর `-e` ও বড় হাতের `G`!)।',
      explanationEn:
        '"Ich wünsche dir für dein Studium alles Gute!" uses "-e" on the capitalized adjectival noun after "alles".'
    }
  ]
}

const b1Kapitel27: GrammarRule = {
  id: 'b1-kap-27-adjektivdeklination-master',
  level: 'B1',
  chapter: 'Kapitel 27',
  category: 'Adjektive & Deklination',
  titleDe: 'Adjektivdeklination Masterclass: Typ 1, Typ 2, Typ 3 & Komparativ / Superlativ',
  titleBn: 'বিশেষণ রূপান্তর মাস্টারক্লাস: Typ 1, Typ 2, Typ 3 এবং Komparativ/Superlativ ডেক্লিনেশন',
  titleEn: 'Adjective Declension Masterclass: Types 1, 2, 3 & Comparative / Superlative',
  formula:
    '১) Typ 1 (der, die, das, dieser, jeder, alle): ৫-ঘরের „-e“ দ্বীপ (Nom. Sg. + Akk. Fem/Neut)  ||  বাকি সব ১১ ঘর = „-en“!\n' +
    '২) Typ 2 (ein, kein, mein, dein...): ৩টি শূন্য আর্টিকেল ঘরে আসল চিহ্ন -> ein gut-er Mann | ein gut-es Buch | (eine gut-e Frau)  ||  বাকি সব (Plural সহ!) = „-en“!\n' +
    '৩) Typ 3 (আর্টিকেল ছাড়া ∅ / viele): বিশেষণেই বসবে der/die/das-এর চিহ্ন (r-e-s / n-e-s / m-r-m-n)!\n' +
    '৪) Komparativ / Superlativ: [Komp. -er / Sup. -st] + [Typ 1/2/3 বিভক্তি]  (যেমন: ein schneller-es Auto | der kürzest-e Weg)',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "সিগন্যাল-রিলে সিস্টেম (৪৮টি ঘর মুখস্থ করার দরকার নেই!)":\n' +
    'জার্মান বিশেষণের শেষ অক্ষর (`-e, -en, -er, -es, -em`) মুখস্থ করতে গিয়ে শিক্ষার্থীরা হিমশিম খায়। অথচ এর পেছনে আছে মাত্র **একটিই লজিক**: জার্মান Noun-এর আগে **লিঙ্গ ও কেসের সিগন্যাল** একবার দেখাতেই হবে—যদি আর্টিকেল সিগন্যাল দেখায়, বিশেষণ আরাম করবে (`-e / -en`); আর আর্টিকেল না পারলে বিশেষণ নিজেই কাজটা করবে!\n\n' +
    '🔹 **Typ 1 (নির্দিষ্ট আর্টিকেল: `der, die, das, dieser, jeder, welcher, alle`):**\n' +
    'এদের নিজের গায়েই পূর্ণ সিগন্যাল আছে! তাই বিশেষণে কেবল **`-e`** অথবা **`-en`** বসে:\n' +
    '   • **৫-ঘরের „-e“ দ্বীপ (The 5-Box Pistol):** কেবল Nominativ একবচনের ৩টি ঘর (`der gut**e**`, `die gut**e**`, `das gut**e**`) এবং Akkusativ Feminin (`die gut**e**`) ও Neutrum (`das gut**e**`)—এই ৫টি ঘরে বসে **`-e`**।\n' +
    '   • **বাকি সব ১১টি ঘরে চোখ বন্ধ করে `-en`!** (অর্থাৎ Maskulin Akkusativ `den gut**en**`, সব Dativ `dem/der/den ...-en`, সব Genitiv `des/der ...-en`, এবং সব Plural `die/alle gut**en**`)!\n\n' +
    '🔸 **Typ 2 (অনির্দিষ্ট ও মালিকানা: `ein, kein, mein, dein, sein, ihr, unser`):**\n' +
    'এখানে `ein` বা `mein` ৩টি ঘরে একেবারেই খালি থাকে (কোনো `-r` বা `-s` নেই)—তাই ওই ৩ ঘরে বিশেষণকে শক্তিশালী সিগন্যাল দিতে হয়:\n' +
    '   • Maskulin Nominativ: `ein gut**er** Freund` (`-er`)\n' +
    '   • Neutrum Nominativ & Akkusativ: `ein gut**es** Buch` (`-es`)\n' +
    '   • Feminin Nom./Akk.: `eine gut**e** Idee` (`-e`)\n' +
    '   • **বাকি সব ঘরে (Mask. Akk. `einen`, সব Dativ `einem/einer`, সব Genitiv `eines/einer`, এবং মালিকানা Plural `meine/keine`) বসে `-en`!** (`meine gut**en** Freunde`!)\n\n' +
    '🔺 **Typ 3 (আর্টিকেল নেই: সরাসরি Noun, সংখ্যা `zwei`, বা `viele, einige, mehrere`):**\n' +
    'এখানে কোনো আর্টিকেল নেই! তাই বিশেষণটি নিজেই `der/die/das`-এর শেষ অক্ষরগুলো পরে নেয়:\n' +
    '   • Nom.: `gut**er** Kaffee` (`der`), `gut**e** Musik` (`die`), `gut**es** Wetter` (`das`), `viele gut**e** Freunde` (`die` Pl.!)\n' +
    '   • Akk.: `gut**en** Kaffee` (`den`), `gut**e** Musik`, `gut**es** Wetter`, `viele gut**e** Freunde`!\n' +
    '   • Dat.: `mit gut**em** Kaffee` (`dem`), `mit groß**er** Freude` (`der`), `mit kalt**em** Wasser` (`dem`), `mit vielen gut**en** Freunden` (`den` Pl.)!\n\n' +
    '✨ **B1-এর বিশেষ জাদু — Komparativ, Superlativ ও বানান পরিবর্তন:**\n' +
    '   • **বিশেষ্যের আগে Komparativ:** মূল শব্দের সাথে `-er` + বিভক্তি! (`ein schnell**eres** Auto`, `eine besser**e** Lösung`, `in einer größer**en** Firma`)।\n' +
    '   • **বিশেষ্যের আগে Superlativ:** কখনোই `am` নয়—সর্বদা আর্টিকেল + `-st` + বিভক্তি (`der schnell**ste** Weg`, `das bes**te** Angebot`), আর `t, d, s, ß, z` শেষ হলে `-est` (`der kürz**este** Weg`, `die interessant**este** Frage`)!\n' +
    '   • **বানান ট্র্যাপ:** `hoch` -> `ein ho**h**er Berg` (`c` উধাও!), `teuer` -> `ein teu**res** Auto` (মাঝের `e` উধাও!), `dunkel` -> `ein dunk**les** Zimmer` (মাঝের `e` উধাও!), আর `super / prima / lila / rosa` কখনোই বিভক্তি নেয় না (`eine super Idee`)!\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Ich habe einen Laptop. Er ist schnell. Das Problem ist groß."\n' +
    '• B1 (৯০%+ Elite): "Ich suche ein schnelleres Notebook für meine tägliche Arbeit, damit ich auch größere Projekte ohne lange Wartezeiten bearbeiten kann."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Schreiben: প্রতি অনুচ্ছেদে কমপক্ষে ৩–৪টি নিখুঁত ডেক্লাইন্ড বিশেষণ (`ein wichtiges Thema`, `viele neue Ideen`, `mit großem Interesse`, `die beste Lösung`) লিখলে পরীক্ষক বুঝতে পারেন আপনার ভাষার ভিত্তি পাথরের মতো শক্ত!',
  explanationEn:
    'German adjective declension follows a logical Signal-Relay principle: gender and case must be shown clearly once on either the article or the adjective. In Type 1 (definite articles: "der/die/das/dieser/jeder/alle"), the article carries the full signal, so the adjective takes "-e" in only 5 boxes (Nominative singular + Accusative feminine/neuter) and "-en" in all other 11 boxes (including all Plural). In Type 2 ("ein/kein/mein"), the adjective supplies the missing strong endings in Maskulin Nominative ("ein guter") and Neutrum Nom./Acc. ("ein gutes"), takes "-e" in Feminin Nom./Acc., and "-en" everywhere else (including "meine/keine" Plural!). In Type 3 (no article / "viele, zwei, mehrere"), the adjective takes the strong definite-article endings directly (e.g., "mit großem Erfolg", "viele gute Ideen"). For Comparative and Superlative adjectives before a noun, simply attach the Type 1/2/3 ending after "-er" or "-(e)st" ("ein schnelleres Auto", "der kürzeste Weg").',
  tables: [
    {
      title: '১. Typ 1 & Typ 2 — একীভূত ৪-কারক ডেক্লিনেশন ছক',
      headers: ['কারক (Kasus)', 'Maskulin (der / ein)', 'Feminin (die / eine)', 'Neutrum (das / ein)', 'Plural (die / meine)'],
      rows: [
        [
          'Nominativ',
          'der gute / ein guter (-er!)',
          'die gute / eine gute',
          'das gute / ein gutes (-es!)',
          'die guten / meine guten'
        ],
        [
          'Akkusativ',
          'den guten / einen guten',
          'die gute / eine gute',
          'das gute / ein gutes (-es!)',
          'die guten / meine guten'
        ],
        [
          'Dativ',
          'dem guten / einem guten',
          'der guten / einer guten',
          'dem guten / einem guten',
          'den guten / meinen guten (+ -n)'
        ],
        [
          'Genitiv',
          'des guten / eines guten (+ -s)',
          'der guten / einer guten',
          'des guten / eines guten (+ -s)',
          'der guten / meiner guten'
        ]
      ]
    },
    {
      title: '২. Typ 3 (আর্টিকেল ছাড়া ∅ / viele / einige) — শক্তিশালী বিভক্তি',
      headers: ['কারক', 'Maskulin', 'Feminin', 'Neutrum', 'Plural (viele / zwei / ∅)'],
      rows: [
        ['Nominativ', 'frischer Kaffee', 'warme Milch', 'kaltes Wasser', 'viele neue Kollegen (-e!)'],
        ['Akkusativ', 'frischen Kaffee', 'warme Milch', 'kaltes Wasser', 'viele neue Kollegen (-e!)'],
        ['Dativ', 'mit frischem Kaffee', 'mit warmer Milch', 'mit kaltem Wasser', 'mit vielen neuen Kollegen (-en!)'],
        ['Genitiv', 'kalten Kaffees (-en)', 'großer Hitze (-er)', 'frischen Wassers (-en)', 'vieler neuer Ideen (-er)']
      ]
    },
    {
      title: '৩. Komparativ, Superlativ ও বিশেষ বানান পরিবর্তন (B1 মাস্টার চার্ট)',
      headers: ['ধরন / নিয়ম', 'মূল বিশেষণ', 'বিশেষ্যের আগে সঠিক B1 রূপ'],
      rows: [
        ['Komparativ (+ Typ 1/2/3)', 'schnell / gut / groß', 'ein schnelleres Auto / eine bessere Idee / in einer größeren Firma'],
        ['Superlativ (+ Typ 1/2)', 'schnell / gut / kurz', 'der schnellste Weg / das beste Angebot / der kürzeste (-est!) Weg'],
        ['hoch / teuer / dunkel', 'hoch / teuer / dunkel', 'ein hoher Preis (c বাদ) / ein teures Hotel / ein dunkles Zimmer (e বাদ)'],
        ['অপরিবর্তনীয় (Indeklinabel)', 'super / prima / lila', 'eine super Idee / ein lila Hemd (কোনো বিভক্তি নেই!)']
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Objekt)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Typ 1+2+Komp.)',
          'Der neue Mitarbeiter',
          'hat',
          'heute einen interessanten Vorschlag für ein besseres System',
          'gemacht.'
        ],
        [
          'হ্যাঁ-বোধক (Typ 3 Plural+Dat.)',
          'Viele erfahrene Entwickler',
          'lösen',
          'komplexe technische Probleme mit großer Ruhe und',
          'Konzentration.'
        ],
        [
          'না-বোধক (Typ 2+3)',
          'Bei so schlechtem Wetter',
          'habe',
          'ich heute überhaupt keine große Lust auf einen langen',
          'Spaziergang.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Superlativ)',
          '∅ (Ja/Nein-Frage)',
          'War',
          'das wirklich der kürzeste und einfachste Weg zu unserem neuen',
          'Büro?'
        ],
        [
          'W-প্রশ্ন (Welcher + Komp.)',
          'Mit welchem neuen Programm',
          'können',
          'wir die großen Datenmengen in noch kürzerer Zeit',
          'bearbeiten?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. আর্টিকেলের শেষে কি আসল চিহ্ন আছে? যদি `der/die/das/den/dem/des` নিজের চিহ্ন দেখায় -> বিশেষণে কেবল `-e` বা `-en`। আর যদি `ein/mein/kein` খালি থাকে (`ein` Mask. Nom., `ein` Neut. Nom/Akk) -> বিশেষণ নেবে `-er` বা `-es`!',
    '২. Plural বিভক্তি-চাবি: **`die / meine / keine / alle` থাকলে `-en`** (`die neuen Bücher`, `keine großen Probleme`); কিন্তু **আর্টিকেল না থাকলে বা `viele / einige / zwei` থাকলে `-e`** (`viele neue Bücher`, `gute Freunde`)!',
    '৩. Dativ-এ কখনো `-e` হয় না! কোনো প্রিপোজিশন `mit, bei, von, zu, aus, in` (Wo?) থাকলেই বিশেষণ চোখ বন্ধ করে `-en` (Typ 1/2) অথবা `-em/-er/-en` (Typ 3) নেবে!',
    '৪. বিশেষ্যের আগে `am besten / am schnellsten` ব্যবহার করবে না! বলবে `das bes**te** Angebot` / `der schnell**ste** Weg`!'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (Plural-এ `die` ও `viele` গুলিয়ে ফেলা): শিক্ষার্থীরা লেখে: ❌ "Die neue Kollegen sind nett" অথবা ❌ "Viele neuen Kollegen arbeiten hier." সঠিক রূপ: ✅ "Die neu**en** Kollegen..." (আর্টিকেল `die` -> `-en`) এবং ✅ "Viele neu**e** Kollegen..." (`viele`-তে আর্টিকেল নেই -> `-e`)!',
    'ভুলের এক্স-রে ২ (`ein`-এর পর Neutrum `-es` ভুলে `-e` লেখা): ❌ "Ich habe ein **neue** Handy gekauft." কেন ভুল: `das Handy` Neutrum, আর `ein`-এ `-s` নেই! সঠিক রূপ: ✅ "Ich habe ein **neues** Handy gekauft."',
    'ভুলের এক্স-রে ৩ (`teuer / dunkel / hoch`-এর বানান ভুল): ❌ "ein teuer**es** Auto", ❌ "ein dunk**el**es Zimmer", ❌ "ein hoch**er** Preis"। সঠিক রূপ: ✅ "ein **teures** Auto", ✅ "ein **dunkles** Zimmer", ✅ "ein **hoher** Preis"!',
    'ভুলের এক্স-রে ৪ (`mit dem neuem` — দুবার `-m` দেওয়া!): ❌ "Mit dem neu**em** Laptop..." কেন ভুল: `dem` আগেই `-m` দেখিয়েছে! সঠিক রূপ: ✅ "Mit dem neu**en** Laptop..." (আর্টিকেল থাকলে কেবল `-en`, আর আর্টিকেল না থাকলে `mit neu**em** Laptop`)!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Der neue Mitarbeiter hat heute einen sehr interessanten Vorschlag für ein besseres System gemacht.',
      pronunciationBn: 'ডেয়ার নয়ে মিটআরবাইটার হাট হয়েটে আইনেন জেয়ার ইন্টেরেসান্তেন ফোরশ্লাগ ফ্যুয়ার আইন বেসারেস সিস্টেম গেমাখট।',
      meaningEn: 'The new employee made a very interesting suggestion for a better system today.',
      meaningBn: 'নতুন কর্মী আজ একটি আরও ভালো সিস্টেমের জন্য খুবই আকর্ষণীয় একটি প্রস্তাব দিয়েছেন।',
      kind: 'affirmative',
      noteBn: 'এক বাক্যে Typ 1 ("Der neue" `-e`), Typ 2 ("einen ... interessanten" `-en`), এবং Komparativ ("ein besseres" `-es`)!',
      positionGrid: {
        pos1: 'Der neue Mitarbeiter',
        pos2: 'hat',
        pos3: 'heute einen sehr interessanten Vorschlag für ein besseres System',
        ende: 'gemacht.'
      }
    },
    {
      german: 'Viele erfahrene Entwickler lösen komplexe technische Probleme mit großer Ruhe und starker Konzentration.',
      pronunciationBn: 'ফিলে এয়ারফারেনে এন্টভিকলার ল্যোজেন কমপ্লেক্সে টেকনিশে প্রবলেমে মিট গ্রোসার রুয়ে উন্ড শ্টার্কার কনসেন্ট্রাটসিওন।',
      meaningEn: 'Many experienced developers solve complex technical problems with great calmness and strong concentration.',
      meaningBn: 'অনেক অভিজ্ঞ ডেভেলপার অত্যন্ত ধীরস্থিরতা ও প্রবল মনোযোগের সাথে জটিল কারিগরি সমস্যাগুলো সমাধান করেন।',
      kind: 'affirmative',
      noteBn: 'পুরোটাই Typ 3! Plural Nom./Akk. `-e` ("Viele erfahrene Entwickler", "komplexe technische Probleme") এবং Dativ Fem. `-er` ("mit großer Ruhe")!',
      positionGrid: {
        pos1: 'Viele erfahrene Entwickler',
        pos2: 'lösen',
        pos3: 'komplexe technische Probleme mit großer Ruhe und starker',
        ende: 'Konzentration.'
      }
    },
    {
      german: 'Das ist die schnellste Lösung für ein größeres Projekt, auch bei einem besonders hohen Zeitdruck.',
      pronunciationBn: 'দাস ইস্ট ডি শ্নেলসটে ল্যোজুং ফ্যুয়ার আইন গ্র্যোসেরেস প্রোইয়্যেক্ট, আউখ বাই আইনেম বেজন্ডার্স হোয়েন সাইটড্রুক।',
      meaningEn: 'That is the fastest solution for a larger project, even under particularly high time pressure.',
      meaningBn: 'বিশেষত বেশি সময়ের চাপের মধ্যেও একটি বড়সড় প্রজেক্টের জন্য এটিই সবচেয়ে দ্রুত সমাধান।',
      kind: 'affirmative',
      noteBn: 'Superlativ ("die schnellste") + Komparativ ("ein größeres") + "hoch -> bei einem hohen" (`c` বাদ!)।',
      positionGrid: {
        pos1: 'Das',
        pos2: 'ist',
        pos3: 'die schnellste Lösung für ein größeres Projekt, auch bei hohem',
        ende: 'Zeitdruck.'
      }
    },
    {
      german: 'Meine Schwester hat sich gestern ein teures neues Fahrrad und eine dunkle Winterjacke gekauft.',
      pronunciationBn: 'মাইনে শ্ভেস্টার হাট জিখ গেস্টার্ন আইন টয়রেস নয়েস ফারর‍্যাড উন্ড আইনে ডুঙ্ক্লে ভিন্টারইয়্যাকে গেকাউফট।',
      meaningEn: 'My sister bought herself an expensive new bicycle and a dark winter jacket yesterday.',
      meaningBn: 'আমার বোন গতকাল নিজের জন্য একটি দামি নতুন সাইকেল এবং একটি গাঢ় রঙের শীতের জ্যাকেট কিনেছে।',
      kind: 'affirmative',
      noteBn: '"teuer" ও "dunkel"-এর মাঝের `e` উধাও হয়ে হয়েছে "ein teures neues Fahrrad" ও "eine dunkle Winterjacke"!',
      positionGrid: {
        pos1: 'Meine Schwester',
        pos2: 'hat',
        pos3: 'sich gestern ein teures neues Fahrrad und eine dunkle Winterjacke',
        ende: 'gekauft.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Ich habe im Moment leider keinen freien Platz in meinem vollen Terminkalender für die nächste Woche.',
      pronunciationBn: 'ইখ হাবে ইম মোমেন্ট লাইডার কাইনেন ফ্রাইয়েন প্লাটস ইন মাইনেম ফলেন টার্মিনকালেন্ডার ফ্যুয়ার ডি নেখ্সটে ভোখে।',
      meaningEn: 'Unfortunately, I currently have no free slot in my full schedule for next week.',
      meaningBn: 'আগামী সপ্তাহের জন্য আমার ব্যস্ত সময়সূচিতে দুর্ভাগ্যবশত এই মুহূর্তে কোনো খালি জায়গা নেই।',
      kind: 'negative',
      noteBn: 'Maskulin Akkusativ ("keinen freien Platz") এবং Maskulin Dativ ("in meinem vollen Terminkalender")—উভয়ই `-en`!',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'habe',
        pos3: 'im Moment leider keinen freien Platz in meinem vollen Kalender',
        ende: 'für nächste Woche.'
      }
    },
    {
      german: 'Für diesen günstigen Preis findest du in der ganzen großen Stadt kein besseres Angebot als dieses.',
      pronunciationBn: 'ফ্যুয়ার ডিজেন গ্যুন্সটিগেন প্রাইস ফিন্ডেস্ট দু ইন ডেয়ার গান্সেন গ্রোসেন শ্টাট কাইন বেসারেস আনগেবোট আল্স ডিজেস।',
      meaningEn: 'For this reasonable price, you will not find a better offer anywhere in the whole big city than this one.',
      meaningBn: 'এই সাশ্রয়ী দামে পুরো বড় শহরে তুমি এটির চেয়ে ভালো কোনো অফার পাবে না।',
      kind: 'negative',
      noteBn: 'Neutrum Akkusativ Komparativ: "kein besseres Angebot" (`gut -> besser + -es`)!',
      positionGrid: {
        pos1: 'Für diesen günstigen Preis',
        pos2: 'findest',
        pos3: 'du in der ganzen großen Stadt kein besseres Angebot',
        ende: 'als dieses.'
      }
    },
    {
      german: 'Die neuen Azubis haben den schwierigen Test am Anfang nicht ohne die hilfreiche Unterstützung geschafft.',
      pronunciationBn: 'ডি নয়েইন আজুবিস হাবেন ডেন শ্ভিরিগেন টেস্ট আম আনফাং নিখট ওনে ডি হিল্ফ্রাইখে উন্টারশ্ট্যুটসুং গেশাফট।',
      meaningEn: 'The new trainees did not pass the difficult test at the beginning without the helpful support.',
      meaningBn: 'নতুন শিক্ষানবিশেরা শুরুতে সহায়ক সহযোগিতা ছাড়া কঠিন টেস্টটি পাস করতে পারেননি।',
      kind: 'negative',
      noteBn: 'Typ 1 Plural ("Die neuen") + Mask. Akk. ("den schwierigen") + Fem. Akk. ("die hilfreiche" `-e`!)।',
      positionGrid: {
        pos1: 'Die neuen Azubis',
        pos2: 'haben',
        pos3: 'den schwierigen Test am Anfang nicht ohne die hilfreiche Unterstützung',
        ende: 'geschafft.'
      }
    },
    {
      german: 'Bei so schlechtem Wetter habe ich heute überhaupt keine große Lust auf einen langen Spaziergang im Park.',
      pronunciationBn: 'বাই জো শ্লেখটেম ভেটার হাবে ইখ হয়েটে উবারহাউপ্ট কাইনে গ্রোসে লুস্ট আউফ আইনেন লাঙ্গেন শ্পাটসিয়ারগাং ইম পার্ক।',
      meaningEn: 'In such bad weather, I have absolutely no great desire today for a long walk in the park.',
      meaningBn: 'এমন খারাপ আবহাওয়ায় আজ পার্কে দীর্ঘ হাঁটাহাঁটি করার আমার একদমই কোনো আগ্রহ নেই।',
      kind: 'negative',
      noteBn: 'Typ 3 Dativ Neutrum ("Bei so schlechtem Wetter" `-em`!), সাথে Typ 2 Fem. ("keine große Lust") ও Mask. Akk. ("einen langen")।',
      positionGrid: {
        pos1: 'Bei so schlechtem Wetter',
        pos2: 'habe',
        pos3: 'ich heute überhaupt keine große Lust auf einen langen',
        ende: 'Spaziergang.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Ist das dort drüben ein neuer Kollege aus der IT-Abteilung oder ein erfahrener Gast aus München?',
      pronunciationBn: 'ইস্ট দাস ডর্ট ড্র্যুবেন আইন নয়ার কোলেগে আউস ডেয়ার আই-টি-আবটাইলুং ওডার আইন এয়ারফারেনার গাস্ট আউস ম্যুনশেন?',
      meaningEn: 'Is that over there a new colleague from the IT department or an experienced guest from Munich?',
      meaningBn: 'ওই দিকের জন কি আইটি বিভাগের একজন নতুন সহকর্মী নাকি মিউনিখ থেকে আসা একজন অভিজ্ঞ অতিথি?',
      kind: 'yesNoQuestion',
      noteBn: 'Typ 2 Maskulin Nominativ: "ein" খালি বলে দুদিকেই `-er` ("ein neuer Kollege", "ein erfahrener Gast")!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Ist',
        pos3: 'das dort drüben ein neuer Kollege ... oder ein erfahrener Gast',
        ende: 'aus München?'
      }
    },
    {
      german: 'Fährst du am langen Wochenende mit deinen alten Freunden in ein kleines Hotel am schönen Bodensee?',
      pronunciationBn: 'ফেয়ার্স্ট দু আম লাঙ্গেন ভোখেনএন্ডে মিট ডাইনেন আল্টেন ফ্রয়ন্ডেন ইন আইন ক্লাইনেস হোটেল আম শ্যোনেন বোডেনজে?',
      meaningEn: 'Are you traveling on the long weekend with your old friends to a small hotel at beautiful Lake Constance?',
      meaningBn: 'দীর্ঘ সপ্তাহান্তে তুমি কি তোমার পুরোনো বন্ধুদের সাথে সুন্দর বোডেনজের তীরের একটি ছোট হোটেলে ঘুরতে যাচ্ছ?',
      kind: 'yesNoQuestion',
      noteBn: 'একই প্রশ্নে: "mit deinen alten Freunden" (Typ 2 Dat. Pl. `-en`) + "in ein kleines Hotel" (Typ 2 Akk. Neut. `-es`)!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Fährst',
        pos3: 'du am langen Wochenende mit deinen alten Freunden in ein kleines',
        ende: 'Hotel am schönen Bodensee?'
      }
    },
    {
      german: 'War das wirklich der kürzeste und einfachste Weg vom großen Hauptbahnhof zu unserem neuen Büro?',
      pronunciationBn: 'ভার দাস ভিয়ার্কলিখ ডেয়ার ক্যুর্টসেস্টে উন্ড আইনফাখসটে ভেগ ফম গ্রোসেন হাউপ্টবানহফ সু উনজেরেম নয়েইন ব্যুরো?',
      meaningEn: 'Was that really the shortest and simplest way from the big main station to our new office?',
      meaningBn: 'বড় প্রধান রেলস্টেশন থেকে আমাদের নতুন অফিসে যাওয়ার এটিই কি আসলেই সবচেয়ে সংক্ষিপ্ত ও সহজ পথ ছিল?',
      kind: 'yesNoQuestion',
      noteBn: '"kurz" (`z` দিয়ে শেষ!) -> Superlativ-এ `-est` + `-e` = **"der kürzeste"**!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'War',
        pos3: 'das wirklich der kürzeste und einfachste Weg vom Hauptbahnhof',
        ende: 'zu unserem neuen Büro?'
      }
    },
    {
      german: 'Haben Sie für die morgige Besprechung schon konkrete neue Zahlen und aktuelle Grafiken vorbereitet?',
      pronunciationBn: 'হাবেন জি ফ্যুয়ার ডি মরগিগে বেশ্প্রেখুং শোন কংক্রেটে নয়ে সালেন উন্ড আকটুয়েলে গ্রাফিকেন ফোরবেরাইটেট?',
      meaningEn: 'Have you already prepared concrete new figures and current charts for tomorrow s meeting?',
      meaningBn: 'আগামীকালের মিটিংয়ের জন্য আপনি কি ইতিমধ্যেই সুনির্দিষ্ট নতুন পরিসংখ্যান ও হালনাগাদ চার্ট প্রস্তুত করেছেন?',
      kind: 'yesNoQuestion',
      noteBn: 'আর্টিকেলহীন বহুবচন Akkusativ (Typ 3): "konkrete neue Zahlen und aktuelle Grafiken" (`-e`)!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Haben',
        pos3: 'Sie für die morgige Besprechung schon konkrete neue Zahlen ...',
        ende: 'vorbereitet?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Welcher moderne Laptop bietet eigentlich das beste Verhältnis zwischen günstigem Preis und hoher Leistung?',
      pronunciationBn: 'ভেল্খার মডের্নে ল্যাপটপ বিটেট আইগেন্টলিখ দাস বেস্টে ফেয়ারহেল্টনিস সভিশেন গ্যুন্সটিগেম প্রাইস উন্ড হোয়ার লাইস্টুং?',
      meaningEn: 'Which modern laptop actually offers the best ratio between a reasonable price and high performance?',
      meaningBn: 'কোন আধুনিক ল্যাপটপটি আসলে সাশ্রয়ী দাম ও উচ্চ ক্ষমতার মধ্যে সেরা ভারসাম্য দেয়?',
      kind: 'wQuestion',
      noteBn: '"Welcher" Typ 1-এর মতো কাজ করে ("Welcher moderne"), আর "das beste" Superlativ, এবং Typ 3 Dativ ("günstigem Preis" / "hoher Leistung")!',
      positionGrid: {
        pos1: 'Welcher moderne Laptop',
        pos2: 'bietet',
        pos3: 'eigentlich das beste Verhältnis zwischen günstigem Preis und',
        ende: 'hoher Leistung?'
      }
    },
    {
      german: 'Mit welchem neuen Programm können wir die großen Datenmengen in noch kürzerer Zeit sauber bearbeiten?',
      pronunciationBn: 'মিট ভেল্খেম নয়েইন প্রোগ্রাম ক্যোনেন ভিয়ার ডি গ্রোসেন ডাটেনমেঙ্গেন ইন নখ ক্যুর্টসেরার সাইট জাউবার বেআরবাইটেন?',
      meaningEn: 'With which new program can we cleanly process the large amounts of data in an even shorter time?',
      meaningBn: 'কোন নতুন প্রোগ্রামের মাধ্যমে আমরা বিশাল ডেটাগুলো আরও কম সময়ে নিখুঁতভাবে প্রক্রিয়াজাত করতে পারি?',
      kind: 'wQuestion',
      noteBn: '"in noch kürzerer Zeit" = Komparativ (`kürzer`) + Typ 3 Dativ Feminin (`-er`) = `kürzerer`!',
      positionGrid: {
        pos1: 'Mit welchem neuen Programm',
        pos2: 'können',
        pos3: 'wir die großen Datenmengen in noch kürzerer Zeit sauber',
        ende: 'bearbeiten?'
      }
    },
    {
      german: 'Was für ein interessantes Fachbuch liest du da gerade während deiner kurzen Mittagspause?',
      pronunciationBn: 'ভাস ফ্যুয়ার আইন ইন্টেরেসান্তেস ফাখবুখ লিস্ট দু ডা গেরাডে ভ্যারেন্ড ডাইনার কুর্টসেন মিটাগ্সপাউজে?',
      meaningEn: 'What kind of an interesting specialist book are you reading there during your short lunch break?',
      meaningBn: 'তোমার সংক্ষিপ্ত দুপুরের বিরতির সময় ওখানে ওটা কী ধরনের আকর্ষণীয় বিশেষায়িত বই পড়ছ?',
      kind: 'wQuestion',
      noteBn: 'Neutrum Akkusativ Typ 2 ("ein interessantes Fachbuch" `-es`) + Feminin Genitiv ("während deiner kurzen Mittagspause" `-en`)!',
      positionGrid: {
        pos1: 'Was für ein interessantes Fachbuch',
        pos2: 'liest',
        pos3: 'du da gerade während deiner kurzen',
        ende: 'Mittagspause?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k27-01',
      type: 'fillBlank',
      promptBn: 'Typ 1 (নির্দিষ্ট আর্টিকেল + Maskulin Akkusativ „den“): শূন্যস্থানে কী বসবে?',
      promptDe: 'Ich habe gestern Abend den ___ Film im Kino zusammen mit meinen Freunden gesehen.',
      choices: ['neuen', 'neuer', 'neue', 'neues'],
      answer: 'neuen',
      explanationBn:
        '"den" ৫-ঘরের `-e` দ্বীপের বাইরে (Maskulin Akkusativ)! তাই Typ 1-এ অবশ্যই **"neuen"** (`-en`) বসবে।',
      explanationEn:
        '"den" marks masculine accusative singular (outside the 5-box "-e" island), so Type 1 takes "-en": "neuen".'
    },
    {
      id: 'ex-b1-k27-02',
      type: 'fillBlank',
      promptBn: 'Typ 2 („ein“ + Neutrum Akkusativ „das Notebook“): সঠিক বিভক্তি বেছে নাও:',
      promptDe: 'Für meine Ausbildung habe ich mir endlich ein ___ Notebook für die Arbeit gekauft.',
      choices: ['schnelles', 'schnelle', 'schnellen', 'schneller'],
      answer: 'schnelles',
      explanationBn:
        '"das Notebook" হলো Neutrum Akkusativ, আর "ein"-এর গায়ে কোনো `-s` নেই বলে বিশেষণ নিজে `-es` নেবে: **"schnelles"**!',
      explanationEn:
        '"Notebook" is neuter accusative after "ein", which lacks a gender marker, so the adjective adds "-es": "schnelles".'
    },
    {
      id: 'ex-b1-k27-03',
      type: 'fillBlank',
      promptBn: 'Typ 3 (আর্টিকেল ছাড়া „viele“ + Plural Nominativ): শূন্যস্থানে কোনটি সঠিক?',
      promptDe: 'In unserer neuen IT-Abteilung arbeiten viele ___ Entwickler aus verschiedenen Ländern.',
      choices: ['junge', 'jungen', 'junger', 'junges'],
      answer: 'junge',
      explanationBn:
        '"viele"-এর পরে আর্টিকেল (`die`) নেই! তাই Typ 3 অনুযায়ী Plural Nominativ-এ বিশেষণ `-e` নেবে: **"junge"** (যদি `die` থাকত, তবে হতো `jungen`)।',
      explanationEn:
        'After "viele" (no definite article), the plural nominative adjective takes the strong "-e" ending: "junge".'
    },
    {
      id: 'ex-b1-k27-04',
      type: 'fillBlank',
      promptBn: 'Komparativ + Typ 2 Feminin Akkusativ („eine Lösung“): সঠিক রূপটি বেছে নাও:',
      promptDe: 'Wir brauchen für dieses komplizierte Problem unbedingt eine ___ Lösung.',
      choices: ['bessere', 'besser', 'besseren', 'besseres'],
      answer: 'bessere',
      explanationBn:
        '"gut"-এর Komparativ হলো "besser", আর Feminin Akkusativ ("eine Lösung")-এ Typ 2 বিভক্তি হলো `-e` -> একসাথে **"bessere"**!',
      explanationEn:
        'Combine the comparative stem "besser-" with the feminine accusative Type 2 ending "-e": "bessere".'
    },
    {
      id: 'ex-b1-k27-05',
      type: 'transform',
      promptBn: 'Error X-Ray („teuer“ বানান ফাঁদ + লিঙ্গ/কারক ভুল): নিচের ভুল বাক্যটির ১০০% শুদ্ধ রূপ কোনটি?',
      promptDe: 'ভুল বাক্য: „Ein junger Frau kauft ein teueres Auto für ihr neu Job.“',
      choices: [
        'Eine junge Frau kauft ein teures Auto für ihren neuen Job.',
        'Eine junge Frau kauft ein teueres Auto für ihren neuen Job.',
        'Ein junge Frau kauft ein teures Auto für ihren neuen Job.',
        'Eine junger Frau kauft ein teures Auto für ihr neuen Job.'
      ],
      answer: 'Eine junge Frau kauft ein teures Auto für ihren neuen Job.',
      explanationBn:
        '৩টি সংশোধন: ১) "die Frau" (Fem.) -> "Eine junge Frau", ২) "teuer"-এর মাঝের `e` বাদ গিয়ে "ein teures Auto", ৩) "für (+ Akk.)" + "der Job" -> "für ihren neuen Job"!',
      explanationEn:
        'Option 1 fixes feminine "Eine junge Frau", drops the middle "e" in "teures", and applies masculine accusative "für ihren neuen Job".'
    },
    {
      id: 'ex-b1-k27-06',
      type: 'transform',
      promptBn: 'Error X-Ray (৫-ঘরের „-e“ দ্বীপের বাইরে ভুল!): Dativ ও Plural-এর ভুলগুলো ঠিক করো:',
      promptDe: 'ভুল বাক্য: „Mit dem neue Laptop schreibe ich die wichtige E-Mails an mein nette Chef.“',
      choices: [
        'Mit dem neuen Laptop schreibe ich die wichtigen E-Mails an meinen netten Chef.',
        'Mit dem neuen Laptop schreibe ich die wichtige E-Mails an meinen netten Chef.',
        'Mit dem neuem Laptop schreibe ich die wichtigen E-Mails an meinen netten Chef.',
        'Mit den neuen Laptop schreibe ich die wichtigen E-Mails an meinen netten Chef.'
      ],
      answer: 'Mit dem neuen Laptop schreibe ich die wichtigen E-Mails an meinen netten Chef.',
      explanationBn:
        'সবগুলোই ৫-ঘরের `-e` দ্বীপের বাইরে: "mit dem neuen" (Dat.), "die wichtigen" (Pl.), এবং "an meinen netten Chef" (Mask. Akk.)—সবাইতে **`-en`**!',
      explanationEn:
        'Dative singular ("dem neuen"), plural ("die wichtigen"), and masculine accusative ("meinen netten") all take "-en".'
    },
    {
      id: 'ex-b1-k27-07',
      type: 'transform',
      promptBn: 'Superlativ-কে বিশেষ্যের আগে বসানো („am besten“ -> „das beste“): সঠিক B1 বাক্য কোনটি?',
      promptDe: 'A2: „Dieses Angebot ist am besten. Ich wähle es.“',
      choices: [
        'Ich wähle das beste Angebot.',
        'Ich wähle das am besten Angebot.',
        'Ich wähle das bester Angebot.',
        'Ich wähle ein beste Angebot.'
      ],
      answer: 'Ich wähle das beste Angebot.',
      explanationBn:
        'বিশেষ্যের আগে কখনোই `am besten` বসে না! বসে নির্দিষ্ট আর্টিকেল + `best-` + Typ 1 বিভক্তি `-e`: **"das beste Angebot"**!',
      explanationEn:
        'Before a noun, replace "am besten" with the definite article plus the Type 1 superlative ending: "das beste Angebot".'
    },
    {
      id: 'ex-b1-k27-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে Typ 2 („Ein guter Freund ... meinem neuen Projekt“) বাক্য তৈরি করো:',
      promptDe: '„একজন ভালো বন্ধু আমাকে আমার নতুন প্রজেক্টে সাহায্য করে।“',
      tokens: ['neuen', 'mir', 'Ein', 'bei', 'guter', 'Projekt.', 'hilft', 'meinem', 'Freund'],
      answer: 'Ein guter Freund hilft mir bei meinem neuen Projekt.',
      explanationBn:
        '"Ein guter Freund" (Typ 2 Nom. Mask. `-er`) + "hilft mir" + "bei meinem neuen Projekt." (Typ 2 Dat. `-en`)।',
      explanationEn:
        '"Ein guter Freund" uses "-er" in the nominative, and "bei meinem neuen Projekt" uses "-en" in the dative.'
    },
    {
      id: 'ex-b1-k27-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে আর্টিকেলহীন Typ 3 („starken Kaffee ohne weißen Zucker“) বাক্য গড়ো:',
      promptDe: '„সকালে আমি সাদা চিনি ছাড়াই কড়া কফি পান করতে পছন্দ করি।“',
      tokens: ['Zucker.', 'ich', 'Morgens', 'starken', 'trinke', 'ohne', 'gern', 'Kaffee', 'weißen'],
      answer: 'Morgens trinke ich gern starken Kaffee ohne weißen Zucker.',
      explanationBn:
        '"Morgens" (Pos 1) -> "trinke ich gern" -> "starken Kaffee" (Mask. Akk. Typ 3 `-en`) -> "ohne weißen Zucker." (Akk. Typ 3 `-en`)।',
      explanationEn:
        'Both article-less masculine accusative phrases take "-en": "starken Kaffee" and "weißen Zucker".'
    },
    {
      id: 'ex-b1-k27-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে Superlativ („der kürzeste Weg“) যুক্ত B1 বাক্য তৈরি করো:',
      promptDe: '„এটি আমার পুরোনো অফিসে যাওয়ার সবচেয়ে সংক্ষিপ্ত পথ।“',
      tokens: ['Büro.', 'Weg', 'zu', 'kürzeste', 'ist', 'alten', 'Das', 'meinem', 'der'],
      answer: 'Das ist der kürzeste Weg zu meinem alten Büro.',
      explanationBn:
        '"Das ist" + "der kürzeste Weg" (`-est` + `-e`) + "zu meinem alten Büro." (`zu` + Dativ -> `-en`)।',
      explanationEn:
        '"der kürzeste Weg" uses "-est + -e" in the nominative, and "zu meinem alten Büro" takes "-en" in the dative.'
    }
  ]
}


export const b1Kapitel25_27: GrammarRule[] = [b1Kapitel25, b1Kapitel26, b1Kapitel27]
