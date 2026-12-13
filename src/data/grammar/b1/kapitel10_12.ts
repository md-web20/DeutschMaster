import type { GrammarRule } from '../../../types/grammar'

const b1Kapitel10: GrammarRule = {
  id: 'b1-kap-10-plusquamperfekt-nachdem',
  level: 'B1',
  chapter: 'Kapitel 10',
  category: 'Verben & Tempora',
  titleDe: 'Plusquamperfekt & nachdem: Vorzeitigkeit in der Vergangenheit',
  titleBn: 'অতীতের অতীত (Plusquamperfekt) এবং „nachdem“-এর সময়ের ধাপ নিয়ম',
  titleEn: 'Past Perfect (Plusquamperfekt) & nachdem: Sequence of Past Events',
  formula:
    '১) Plusquamperfekt গঠন: hatte / war (Präteritum) + ... + Partizip II (Ende)\n' +
    '২) „nachdem“ অতীত ধাপ নিয়ম (সবচেয়ে জরুরি!): Nachdem + [Plusquamperfekt: hatte/war ... Partizip II], [Präteritum / Perfekt] ...\n' +
    '৩) „nachdem“ বর্তমান/ভবিষ্যৎ ধাপ নিয়ম: Nachdem + [Perfekt: habe/bin ... Partizip II], [Präsens / Futur I] ...',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "টাইম মেশিন: অতীতের ভেতরে এক তলা নিচে!":\n' +
    'ধরো, গতকাল দুটি ঘটনা ঘটেছে:\n' +
    '   • সন্ধ্যা ৭:০০ টায়: আমি ফাইলটি সেভ করলাম (বেশি পুরোনো কাজ = "অতীতের অতীত" = **Plusquamperfekt**)।\n' +
    '   • সন্ধ্যা ৭:৩০ টায়: আমি ল্যাপটপ বন্ধ করলাম (পরবর্তী সাধারণ অতীত = **Präteritum** বা **Perfekt**)।\n' +
    'জার্মানরা যখন অতীতের দুই ঘটনার মধ্যে কোনটি **আরও আগে** ঘটেছে তা স্পষ্ট করতে চায়, তখন প্রথম ঘটনাটিকে ১ তলা নিচে নামিয়ে দেয়—এটাই `Plusquamperfekt`!\n\n' +
    '⚙️ গঠন করার ১-সেকেন্ডের জাদু (কোনো নতুন মুখস্থ নেই!):\n' +
    'তুমি তো ইতিমধ্যেই A1/A2-তে `Perfekt` (`habe` / `bin` + Partizip II) শিখেছ! এবার শুধু মাঝখানের `habe`-কে বানিয়ে দাও **`hatte`**, আর `bin`-কে বানিয়ে দাও **`war`** — ব্যস, ১০০% Plusquamperfekt তৈরি!\n' +
    '   • Perfekt: Ich **habe** gegessen. -> Plusquamperfekt: Ich **hatte** gegessen.\n' +
    '   • Perfekt: Der Zug **ist** abgefahren. -> Plusquamperfekt: Der Zug **war** abgefahren.\n' +
    '(মনে রেখো `sein / war` কখন বসে: স্থান পরিবর্তন A->B যেমন `gehen, fahren, kommen, ankommen, umziehen`, অবস্থার পরিবর্তন যেমন `aufwachen, einschlafen, sterben`, এবং বিশেষ ক্রিয়া `sein, bleiben, werden, passieren, geschehen`)।\n\n' +
    '🪜 „nachdem“-এর অকাট্য "১-ধাপ পেছনের নিয়ম" (Zeitenfolge):\n' +
    '`nachdem` (= "... করার পর") একটি Subjunktor, তাই এর Verb একদম শেষে বসে। আর এর ভেতরের ঘটনাটি যেহেতু মূল বাক্যের আগেই শেষ হয়েছে, তাই `nachdem`-এর টেন্স সবসময় মূল বাক্যের টেন্স থেকে **ঠিক এক ধাপ পেছনে** থাকবে!\n' +
    '   • ক) অতীতের গল্প/রিপোর্ট (৮০% পরীক্ষায় এটিই আসে!): মূল বাক্য **Präteritum / Perfekt** হলে -> `nachdem`-বাক্য হবে **Plusquamperfekt**!\n' +
    '     উদাহরণ: "**Nachdem** ich die E-Mail **gelesen hatte**, **antwortete** ich sofort." (বা "...**habe** ich sofort **geantwortet**.")\n' +
    '   • খ) বর্তমান বা ভবিষ্যতের রুটিন (২০%): মূল বাক্য **Präsens / Futur** হলে -> `nachdem`-বাক্য হবে **Perfekt**!\n' +
    '     উদাহরণ: "**Nachdem** du die Datei **gespeichert hast**, **schließt** du das Programm."\n' +
    '   • 🚨 সাবধান (ভুলেও দুদিকেই একই টেন্স নয়!): কখনোই "Nachdem ich las, antwortete ich" লিখবে না—দুদিকে সমান টেন্স দিলে `nachdem`-এর সিঁড়ি ভেঙে যায়!\n\n' +
    '🔺 ত্রিমুখী যুদ্ধ: `nachdem` vs `nach` vs `danach`:\n' +
    '   • **nachdem** (Subjunktor — Verb শেষে): "**Nachdem** wir gegessen **hatten**, gingen wir spazieren."\n' +
    '   • **nach** (Präposition + Dativ Noun, কোনো Verb নেই!): "**Nach** dem Essen gingen wir spazieren."\n' +
    '   • **danach** (Adverb — Pos 1 নিলে Inversion!): "Wir hatten gegessen. **Danach** **gingen** wir spazieren."\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Zuerst habe ich den Text geprüft. Danach habe ich ihn abgeschickt."\n' +
    '• B1 (৯০%+ Elite): "Nachdem ich den Text sorgfältig geprüft hatte, schickte ich ihn ab."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen (ক্রোনোলজি ফাঁদ): টেক্সটে থাকবে "Als wir am Bahnsteig ankamen, **war** der Zug schon **abgefahren**." — অপশনে দেবে: "Wir erreichten den Zug rechtzeitig" (Falsch! কারণ `war abgefahren` মানে আমরা পৌঁছানোর **আগেই** ট্রেন চলে গেছে!)।\n' +
    '• Schreiben (Teil 1 — অতীতের কোনো অভিজ্ঞতা বা দুর্ঘটনার চিঠি): চিঠিতে অন্তত একটি `Nachdem ... hatte/war ..., [Präteritum]` বা `als ..., war ... schon ...` ব্যবহার করলে ব্যাকরণে শীর্ষ নম্বর নিশ্চিত!',
  explanationEn:
    'The Plusquamperfekt (past perfect) expresses an action that occurred earlier than another past event—literally one step deeper into the past. Forming it is effortless if you know the Perfekt: simply replace "haben/sein" in the present with their Präteritum forms "hatte/war" + Partizip II. It is most famously paired with the temporal subordinating conjunction "nachdem" ("after"), which enforces a strict one-step-back tense sequence (Zeitenfolge): if the main clause is in the past (Präteritum or Perfekt), the "nachdem" clause MUST be in the Plusquamperfekt ("hatte/war" at the very end after Partizip II). If the main clause is in the present or future, the "nachdem" clause takes the Perfekt. Never confuse the conjunction "nachdem" with the preposition "nach" (+ Dativ) or the adverb "danach", and never add a redundant "dann" after a "nachdem" clause.',
  tables: [
    {
      title: '১. Plusquamperfekt গঠন (Perfekt থেকে ১ সেকেন্ডে রূপান্তর)',
      headers: ['সহায়ক ক্রিয়া', 'Perfekt (বর্তমান-সম্পর্কিত)', 'Plusquamperfekt (অতীতের অতীত)', 'কখন ব্যবহৃত হয়?'],
      rows: [
        [
          'haben -> hatte',
          'ich habe gearbeitet / du hast gelernt',
          'ich hatte gearbeitet / du hattest gelernt',
          'বেশিরভাগ ক্রিয়া (Akkusativ-যুক্ত, রিফ্লেক্সিভ, সাধারণ)'
        ],
        [
          'sein -> war',
          'er ist gefahren / wir sind angekommen',
          'er war gefahren / wir waren angekommen',
          'গতি (A->B), অবস্থা বদল (aufwachen), sein/bleiben/werden/passieren'
        ],
        [
          'Nebensatz-এ অবস্থান',
          '..., weil ich gearbeitet habe.',
          '..., nachdem ich gearbeitet hatte.',
          'Nebensatz-এ "hatte/war" সবসময় Partizip II-এরও পরে একদম শেষে বসে!'
        ]
      ]
    },
    {
      title: '২. „nachdem“-এর ১-ধাপ পেছনের সময়ের সিঁড়ি (Zeitenfolge Matrix)',
      headers: ['প্রেক্ষাপট', '„nachdem“-বাক্য (১ ধাপ আগে)', 'মূল বাক্য (১ ধাপ পরে)', 'নিখুঁত উদাহরণ'],
      rows: [
        [
          'অতীতের ঘটনা (৮০% কেস)',
          'Plusquamperfekt (hatte/war + Partizip II)',
          'Präteritum (বা Perfekt)',
          'Nachdem er gegessen hatte, ging er zur Arbeit.'
        ],
        [
          'বর্তমান / ভবিষ্যতের কাজ (২০%)',
          'Perfekt (habe/bin + Partizip II)',
          'Präsens (বা Futur I)',
          'Nachdem du bezahlt hast, bekommst du das Ticket.'
        ]
      ]
    },
    {
      title: '৩. ত্রিমুখী যুদ্ধ: „nachdem“ vs „nach“ vs „danach“',
      headers: ['শব্দ', 'ব্যাকরণিক পরিচয়', 'সঠিক উদাহরণ (✅)', 'ভুল উদাহরণ (❌)'],
      rows: [
        [
          'nachdem',
          'Subjunktor (Verb শেষে)',
          'Nachdem ich geduscht hatte, frühstückte ich.',
          'Nachdem dem Duschen frühstückte ich.'
        ],
        [
          'nach',
          'Präposition (+ Dativ Noun)',
          'Nach dem Duschen frühstückte ich.',
          'Nach ich geduscht hatte, frühstückte ich.'
        ],
        [
          'danach',
          'Adverb (আলাদা বাক্যে Pos 1/3)',
          'Ich duschte. Danach frühstückte ich.',
          'Nachdem ich duschte, danach frühstückte ich.'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Partizip II / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Nachdem শুরুতে)',
          'Nachdem er das Backup erstellt hatte,',
          'startete',
          'er den Server',
          'neu.'
        ],
        [
          'হ্যাঁ-বোধক (als + war schon)',
          'Als wir ankamen,',
          'war',
          'der Zug leider schon',
          'abgefahren.'
        ],
        [
          'না-বোধক (Plusquamperfekt)',
          'Wir',
          'bekamen',
          'keine Tickets, weil wir vorher nicht',
          'reserviert hatten.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Hattest / Warst)',
          '∅ (Ja/Nein-Frage)',
          'Hattest',
          'du den Vertrag schon genau',
          'gelesen, bevor du unterschrieben hast?'
        ],
        [
          'W-প্রশ্ন (Was + nachdem)',
          'Was',
          'hast',
          'du gestern noch gemacht,',
          'nachdem du den Kurs beendet hattest?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. „hatte“ বা „war“ সবার শেষে: `nachdem`-বাক্যে কখনোই `...nachdem er hatte gegessen` লিখবে না—`hatte/war` অবশ্যই Partizip II-এর পরে একদম শেষে বসবে (`...nachdem er gegessen hatte`)!',
    '২. টেন্সের সিঁড়ি ভাঙবে না: মূল বাক্যে অতীত (`ging / ist gegangen`) থাকলে `nachdem`-এ অবশ্যই Plusquamperfekt (`hatte / war`) বসাবে। আর মূল বাক্যে বর্তমান (`geht / schickt`) থাকলে `nachdem`-এ Perfekt (`hat / ist`) বসাবে।',
    '৩. অপ্রয়োজনীয় „dann“ বা „danach“ বর্জন: বাংলায় "...করার পর, তারপর..." বললেও জার্মানে `Nachdem ... hatte, dann ging ich` বললে ভুল হবে—কমার পরপরই Verb (`ging ich`) বসাও!',
    '৪. `als` + Plusquamperfekt ম্যাজিক: কেবল `nachdem` নয়, `als` বা `bevor` বা `weil`-এর সাথেও যখন বোঝাতে চাও একটি কাজ আগেই শেষ হয়ে গিয়েছিল, তখন `war/hatte + Partizip II` ব্যবহার করো ("Als ich kam, war sie schon weggegangen.")।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (দুদিকেই সাধারণ অতীত ব্যবহার): শিক্ষার্থীরা লেখে: ❌ "Nachdem ich meine Hausaufgaben machte, sah ich fern." কেন ভুল: `nachdem`-এ ১-ধাপ পেছনের টেন্স বাধ্যতামূলক! সঠিক রূপ: ✅ "Nachdem ich meine Hausaufgaben gemacht hatte, sah ich fern."',
    'ভুলের এক্স-রে ২ (`war` বনাম `hatte` ভুল — বিশেষত `ankommen, einschlafen, bleiben`): ❌ "Nachdem der Zug angekommen hatte, ..." কেন ভুল: `ankommen` স্থান পরিবর্তন বোঝায়, তাই `sein -> war` নেবে! সঠিক রূপ: ✅ "Nachdem der Zug angekommen war, ..."।',
    'ভুলের এক্স-রে ৩ (`nach` ও `nachdem` গুলিয়ে ফেলা এবং `hatte` শেষে না পাঠানো): ❌ "Nach ich hatte gegessen, dann schlief ich." এখানে ৩টি ভুল! সঠিক রূপ: ✅ "Nachdem ich gegessen hatte, schlief ich." (অথবা "Nach dem Essen schlief ich.")।',
    'Goethe B1 Lesen/Hören ফাঁদ: অডিও বা টেক্সটে থাকবে "Er schickte die Bewerbung ab, **nachdem** er das Zeugnis **übersetzt hatte**." প্রশ্নে থাকবে "Er übersetzte das Zeugnis erst nach der Bewerbung" (Falsch! কারণ অনুবাদ আগেই হয়েছিল!)।'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Nachdem der Entwickler den Fehler im Code gefunden hatte, startete er das System sofort neu.',
      pronunciationBn: 'নাখডেম ডেয়ার এন্টভিকলার ডেন ফেলার ইম কোড গেফুন্ডেন হাটে, শ্টার্টেটে এয়ার দাস সিস্টেম জোফর্ট নয়।',
      meaningEn: 'After the developer had found the bug in the code, he immediately restarted the system.',
      meaningBn: 'ডেভেলপার কোডের মধ্যে ত্রুটিটি খুঁজে পাওয়ার পর তিনি সাথে সাথেই সিস্টেমটি রিস্টার্ট করলেন।',
      kind: 'affirmative',
      noteBn: 'ক্লাসিক ১-ধাপ নিয়ম: ১ম কাজ "gefunden hatte" (Plusquamperfekt) -> কমার পরপরই ২য় কাজ "startete er ... neu" (Präteritum)।',
      positionGrid: {
        pos1: 'Nachdem der Entwickler ... gefunden hatte,',
        pos2: 'startete',
        pos3: 'er das System sofort',
        ende: 'neu.'
      }
    },
    {
      german: 'Nachdem meine Kollegin rechtzeitig im Büro angekommen war, hat sie mir direkt bei der Präsentation geholfen.',
      pronunciationBn: 'নাখডেম মাইনে কোলেগিন রেখটসাইটিখ ইম ব্যুরো আনগেকমেন ভার, হাট জি মিয়ার ডিরেক্ট বাই ডেয়ার প্রেজেন্টাটসিওন গেহোলফেন।',
      meaningEn: 'After my colleague had arrived at the office on time, she helped me directly with the presentation.',
      meaningBn: 'আমার সহকর্মী সময়মতো অফিসে পৌঁছানোর পর তিনি সরাসরি আমাকে প্রেজেন্টেশনে সাহায্য করেছেন।',
      kind: 'affirmative',
      noteBn: '"ankommen" ক্রিয়ায় "war" বসেছে এবং মূল বাক্যে Perfekt ("hat ... geholfen")—এটি কথা ও ইমেইলে ১০০% স্বাভাবিক!',
      positionGrid: {
        pos1: 'Nachdem meine Kollegin ... angekommen war,',
        pos2: 'hat',
        pos3: 'sie mir direkt bei der Präsentation',
        ende: 'geholfen.'
      }
    },
    {
      german: 'Als ich gestern um acht Uhr am Bahnhof ankam, war mein Schnellzug leider schon abgefahren.',
      pronunciationBn: 'আল্স ইখ গেস্টার্ন উম আখট উর আম বানহফ আনকাম, ভার মাইন শ্নেলসুগ লাইডার শোন আবগেফারেন।',
      meaningEn: 'When I arrived at the station at eight yesterday, my express train had unfortunately already departed.',
      meaningBn: 'আমি যখন গতকাল আটটায় স্টেশনে পৌঁছালাম, তখন আমার এক্সপ্রেস ট্রেনটি দুর্ভাগ্যবশত আগেই ছেড়ে গিয়েছিল।',
      kind: 'affirmative',
      noteBn: '"nachdem" ছাড়াও "als + schon" দিয়ে অতীতের অতীত! ট্রেন আগে ছেড়েছে ("war abgefahren"), আমি পরে এসেছি ("ankam")।',
      positionGrid: {
        pos1: 'Als ich gestern um acht Uhr am Bahnhof ankam,',
        pos2: 'war',
        pos3: 'mein Schnellzug leider schon',
        ende: 'abgefahren.'
      }
    },
    {
      german: 'Nachdem du alle Formulare vollständig ausgefüllt hast, gibst du den Antrag direkt beim Berater ab.',
      pronunciationBn: 'নাখডেম দু আলে ফর্মুলারে ফলশ্টেন্ডিখ আউসগেফ্যুল্ট হাস্ট, গিবস্ট দু ডেন আনট্রাগ ডিরেক্ট বাইম বেরাটার আব।',
      meaningEn: 'After you have filled out all forms completely, you hand in the application directly to the advisor.',
      meaningBn: 'তুমি সব ফর্ম সম্পূর্ণভাবে পূরণ করার পর সরাসরি পরামর্শদাতার কাছে আবেদনটি জমা দেবে।',
      kind: 'affirmative',
      noteBn: 'বর্তমান/ভবিষ্যতের নির্দেশনা! মূল বাক্যে Präsens ("gibst ... ab") থাকায় "nachdem"-অংশে Perfekt ("ausgefüllt hast") বসেছে।',
      positionGrid: {
        pos1: 'Nachdem du alle Formulare vollständig ausgefüllt hast,',
        pos2: 'gibst',
        pos3: 'du den Antrag direkt beim Berater',
        ende: 'ab.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Nachdem der Bewerber drei Wochen lang keine Antwort erhalten hatte, rief er schließlich selbst in der Firma an.',
      pronunciationBn: 'নাখডেম ডেয়ার বেভ্যার্বার ড্রাই ভোখেন লাং কাইনে আন্টভর্ট এয়ারহাল্টেন হাটে, রিফ এয়ার শ্লিসলিখ জেল্বস্ট ইন ডেয়ার ফির্মা আন।',
      meaningEn: 'After the applicant had received no reply for three weeks, he finally called the company himself.',
      meaningBn: 'তিন সপ্তাহ ধরে কোনো উত্তর না পাওয়ার পর আবেদনকারী অবশেষে নিজেই কোম্পানিতে ফোন করলেন।',
      kind: 'negative',
      noteBn: '"erhalten" অবিভাজ্য হওয়ায় Partizip II-ও "erhalten", এবং "keine Antwort erhalten hatte" শেষে বসেছে।',
      positionGrid: {
        pos1: 'Nachdem der Bewerber ... keine Antwort erhalten hatte,',
        pos2: 'rief',
        pos3: 'er schließlich selbst in der Firma',
        ende: 'an.'
      }
    },
    {
      german: 'Der Teamleiter war gestern ziemlich verärgert, weil der neue Praktikant die wichtigen Dateien vorher nicht gesichert hatte.',
      pronunciationBn: 'ডেয়ার টিমলাইটার ভার গেস্টার্ন সিমলিখ ফেয়ারএয়ারগার্ট, ভাইল ডেয়ার নয়ে প্রাকটিকান্ট ডি ভিখটিগেন ডাটাইন ফোরহেয়ার নিখট গেজিখার্ট হাটে।',
      meaningEn: 'The team leader was quite annoyed yesterday because the new intern had not backed up the important files beforehand.',
      meaningBn: 'টিম লিডার গতকাল বেশ বিরক্ত ছিলেন, কারণ নতুন ইন্টার্ন আগে থেকে গুরুত্বপূর্ণ ফাইলগুলো ব্যাকআপ করে রাখেননি।',
      kind: 'negative',
      noteBn: '"weil"-বাক্যে কারণটি আগে ঘটেছে বলে Plusquamperfekt ("nicht gesichert hatte") অসাধারণভাবে ব্যবহৃত হয়েছে!',
      positionGrid: {
        pos1: 'Der Teamleiter',
        pos2: 'war',
        pos3: 'gestern ziemlich verärgert,',
        ende: 'weil der neue Praktikant ... vorher nicht gesichert hatte.'
      }
    },
    {
      german: 'Nachdem Lukas die ganze Nacht kaum geschlafen hatte, konnte er sich beim Gespräch nicht gut konzentrieren.',
      pronunciationBn: 'নাখডেম লুকাস ডি গান্সে নাখট কাউম গেশ্লাফেন হাটে, কন্টে এয়ার জিখ বাইম গেশ্প্রেখ নিখট গুট কনসেন্ট্রিরেন।',
      meaningEn: 'After Lukas had barely slept all night, he could not concentrate well during the interview.',
      meaningBn: 'লুকাস সারারাত প্রায় না ঘুমানোর পর সাক্ষাৎকারের সময় ভালোভাবে মনোযোগ দিতে পারেনি।',
      kind: 'negative',
      noteBn: '"kaum" ও "nicht" মিলে বাস্তবসম্মত অতীতের বর্ণনা; "konnte" হলো Modalverb-এর Präteritum!',
      positionGrid: {
        pos1: 'Nachdem Lukas die ganze Nacht kaum geschlafen hatte,',
        pos2: 'konnte',
        pos3: 'er sich beim Gespräch nicht gut',
        ende: 'konzentrieren.'
      }
    },
    {
      german: 'Wir bekamen gestern Abend leider keine Konzertkarten mehr, weil wir sie nicht rechtzeitig reserviert hatten.',
      pronunciationBn: 'ভিয়ার বেকামেন গেস্টার্ন আবেন্ট লাইডার কাইনে কনসের্টকার্টেন মেয়ার, ভাইল ভিয়ার জি নিখট রেখটসাইটিখ রেজের্ভিয়ার্ট হাটেন।',
      meaningEn: 'Unfortunately, we did not get any concert tickets yesterday evening because we had not reserved them in time.',
      meaningBn: 'গতকাল সন্ধ্যায় দুর্ভাগ্যবশত আমরা আর কোনো কনসার্টের টিকিট পাইনি, কারণ আমরা সেগুলো সময়মতো রিজার্ভ করিনি।',
      kind: 'negative',
      noteBn: 'টিকিট না পাওয়ার কারণ ("nicht reserviert hatten") তারও আগের ঘটনা, তাই Plusquamperfekt!',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'bekamen',
        pos3: 'gestern Abend leider keine Konzertkarten mehr,',
        ende: 'weil wir sie nicht rechtzeitig reserviert hatten.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Hattest du den langen Arbeitsvertrag schon genau gelesen, bevor du ihn gestern unterschrieben hast?',
      pronunciationBn: 'হাটেস্ট দু ডেন লাঙ্গেন আরবাইটসফেয়ারট্রাগ শোন গেনাউ গেলেজেন, বেফোর দু ইন গেস্টার্ন উন্টারশ্রিবেন হাস্ট?',
      meaningEn: 'Had you already read the long employment contract carefully before you signed it yesterday?',
      meaningBn: 'গতকাল স্বাক্ষর করার আগে তুমি কি দীর্ঘ চাকরির চুক্তিপত্রটি ইতিমধ্যেই ভালোভাবে পড়েছিলে?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে "Hattest" (du-রূপ!) শুরুতে, আর Partizip II ("gelesen") মূল অংশের শেষে বসেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hattest',
        pos3: 'du den langen Arbeitsvertrag schon genau',
        ende: 'gelesen, bevor du ihn gestern unterschrieben hast?'
      }
    },
    {
      german: 'Waren deine Freunde schon nach Hause gegangen, als du gestern spät abends ins Café kamst?',
      pronunciationBn: 'ভারেন ডাইনে ফ্রয়ন্ডে শোন নাখ হাউজে গেগাঙ্গেন, আল্স দু গেস্টার্ন শ্পেট আবেন্টস ইন্স কাফে কামস্ট?',
      meaningEn: 'Had your friends already gone home when you arrived at the café late yesterday evening?',
      meaningBn: 'গতকাল গভীর সন্ধ্যায় তুমি যখন ক্যাফেতে এলে, তখন কি তোমার বন্ধুরা ইতিমধ্যেই বাড়ি চলে গিয়েছিল?',
      kind: 'yesNoQuestion',
      noteBn: '"gehen" -> "waren ... gegangen" (Plural "deine Freunde") + "als ... kamst"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Waren',
        pos3: 'deine Freunde schon nach Hause',
        ende: 'gegangen, als du gestern spät abends ins Café kamst?'
      }
    },
    {
      german: 'Hast du dich sofort viel besser gefühlt, nachdem du endlich mit deiner Ausbilderin darüber gesprochen hattest?',
      pronunciationBn: 'হাস্ট দু ডিখ জোফর্ট ফিল বেসার গেফ্যুল্ট, নাখডেম দু এন্ডলিখ মিট ডাইনার আউসবিল্ডেরিন ডারুবার গেশ্প্রোখেন হাটেস্ট?',
      meaningEn: 'Did you immediately feel much better after you had finally spoken with your instructor about it?',
      meaningBn: 'অবশেষে তোমার প্রশিক্ষকের সাথে বিষয়টি নিয়ে কথা বলার পর কি তোমার সাথে সাথেই অনেক ভালো লেগেছিল?',
      kind: 'yesNoQuestion',
      noteBn: 'প্রশ্নে Perfekt ("Hast ... gefühlt") এবং "nachdem"-এ ঠিক ১ ধাপ পেছনের Plusquamperfekt ("gesprochen hattest")!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hast',
        pos3: 'du dich sofort viel besser',
        ende: 'gefühlt, nachdem du ... darüber gesprochen hattest?'
      }
    },
    {
      german: 'Schickst du mir eine kurze Nachricht, nachdem du sicher am Flughafen in Frankfurt gelandet bist?',
      pronunciationBn: 'শিকস্ট দু মিয়ার আইনে কুর্টসে নাখরিখট, নাখডেম দু জিখার আম ফ্লুগহাফেন ইন ফ্রাঙ্কফুর্ট গেলান্ডেট বিস্ট?',
      meaningEn: 'Will you send me a quick message after you have landed safely at the airport in Frankfurt?',
      meaningBn: 'ফ্রাঙ্কফুর্ট বিমানবন্দরে নিরাপদে অবতরণ করার পর কি তুমি আমাকে একটি ছোট্ট মেসেজ পাঠাবে?',
      kind: 'yesNoQuestion',
      noteBn: 'ভবিষ্যতের হ্যাঁ/না প্রশ্ন ("Schickst du...") + ১ ধাপ আগে সম্পন্ন হওয়ার জন্য "nachdem"-এ Perfekt ("gelandet bist")!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Schickst',
        pos3: 'du mir eine kurze Nachricht,',
        ende: 'nachdem du sicher ... gelandet bist?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Warum hattest du dieses wichtige Projekt nicht vorher auf einer externen Festplatte gespeichert?',
      pronunciationBn: 'ভারুম হাটেস্ট দু ডিজেস ভিখটিগে প্রোইয়্যেক্ট নিখট ফোরহেয়ার আউফ আইনার এক্সটের্নেন ফেস্টপ্লাটে গেশ্পাইখার্ট?',
      meaningEn: 'Why had you not saved this important project on an external hard drive beforehand?',
      meaningBn: 'কেন তুমি এই গুরুত্বপূর্ণ প্রজেক্টটি আগে থেকে একটি এক্সটার্নাল হার্ড ড্রাইভে সেভ করে রাখোনি?',
      kind: 'wQuestion',
      noteBn: '"Warum" (Pos 1) + "hattest" (Pos 2) + "du ... nicht vorher ... gespeichert?"।',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'hattest',
        pos3: 'du dieses wichtige Projekt nicht vorher auf einer externen Festplatte',
        ende: 'gespeichert?'
      }
    },
    {
      german: 'Was hast du gestern Abend eigentlich noch gemacht, nachdem du alle Aufgaben für den Kurs erledigt hattest?',
      pronunciationBn: 'ভাস হাস্ট দু গেস্টার্ন আবেন্ট আইগেন্টলিখ নখ গেমাখট, নাখডেম দু আলে আউফগাবেন ফ্যুয়ার ডেন কুরস এয়ারলেডিগট হাটেস্ট?',
      meaningEn: 'What else did you actually do yesterday evening after you had finished all tasks for the course?',
      meaningBn: 'কোর্সের সব কাজ শেষ করার পর গতকাল সন্ধ্যায় তুমি আসলে আর কী করেছিলে?',
      kind: 'wQuestion',
      noteBn: 'স্বাভাবিক কথোপকথনে W-প্রশ্ন ("hast ... gemacht" + "nachdem ... erledigt hattest")।',
      positionGrid: {
        pos1: 'Was',
        pos2: 'hast',
        pos3: 'du gestern Abend eigentlich noch',
        ende: 'gemacht, nachdem du alle Aufgaben ... erledigt hattest?'
      }
    },
    {
      german: 'Wohin war dein Teamleiter schon gefahren, bevor das dringende Telefonat aus der Zentrale in Berlin kam?',
      pronunciationBn: 'ভোহিন ভার ডাইন টিমলাইটার শোন গেফারেন, বেফোর দাস ড্রিঙ্গেন্ডে টেলিফোনাট আউস ডেয়ার সেন্ট্রালে ইন বার্লিন কাম?',
      meaningEn: 'Where had your team leader already gone before the urgent phone call came from headquarters in Berlin?',
      meaningBn: 'বার্লিনের প্রধান কার্যালয় থেকে জরুরি ফোন কলটি আসার আগেই তোমার টিম লিডার কোথায় চলে গিয়েছিলেন?',
      kind: 'wQuestion',
      noteBn: '"fahren" -> "war ... gefahren" (আগে যাওয়া হয়েছে) এবং "bevor ... kam" (কল পরে এসেছে)।',
      positionGrid: {
        pos1: 'Wohin',
        pos2: 'war',
        pos3: 'dein Teamleiter schon',
        ende: 'gefahren, bevor das dringende Telefonat ... kam?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k10-01',
      type: 'fillBlank',
      promptBn: '„hatte“ নাকি „war“? সঠিক Plusquamperfekt সহায়ক ক্রিয়া বেছে নাও:',
      promptDe: 'Nachdem der Techniker die alte Festplatte ausgetauscht ___, lief der Server wieder stabil.',
      choices: ['hatte', 'war', 'hat', 'ist'],
      answer: 'hatte',
      explanationBn:
        '"austauschen" (পরিবর্তন করা) একটি Akkusativ-যুক্ত ক্রিয়া ("die Festplatte"), তাই এটি "haben" নেয় -> অতীতের অতীতে "hatte" (এবং মূল বাক্যে Präteritum "lief")।',
      explanationEn:
        '"austauschen" takes a direct accusative object and uses "haben", so its Plusquamperfekt auxiliary is "hatte" (matching the past main verb "lief").'
    },
    {
      id: 'ex-b1-k10-02',
      type: 'fillBlank',
      promptBn: 'গতি বোঝানো ক্রিয়া („abfliegen“) দেখে সঠিক সহায়ক ক্রিয়া বসাও:',
      promptDe: 'Als wir um zwölf Uhr am Gate ankamen, ___ das Flugzeug leider schon vor zehn Minuten abgeflogen.',
      choices: ['war', 'hatte', 'ist', 'hat'],
      answer: 'war',
      explanationBn:
        '"abfliegen" স্থান পরিবর্তন (A->B) বোঝায় বলে "sein" নেয়, আর গল্পটি অতীতে ("ankamen") ঘটায় "war" হবে!',
      explanationEn:
        '"abfliegen" expresses movement and uses "sein". Since the arrival ("ankamen") is in the past, the earlier departure requires "war".'
    },
    {
      id: 'ex-b1-k10-03',
      type: 'fillBlank',
      promptBn: 'বর্তমান/ভবিষ্যতের সিঁড়ি টেস্ট: মূল বাক্য Präsens হলে „nachdem“-এ কী বসবে?',
      promptDe: 'Nachdem du alle Unterlagen im Portal hochgeladen ___, bekommst du sofort eine E-Mail-Bestätigung.',
      choices: ['hast', 'hattest', 'bist', 'warst'],
      answer: 'hast',
      explanationBn:
        'মূল বাক্যে Präsens ("bekommst") আছে! বর্তমান বা ভবিষ্যতের সিঁড়িতে "nachdem" ঠিক ১ ধাপ পেছনের Perfekt ("hast") নেয় ("hattest" নয়!)।',
      explanationEn:
        'Because the main clause is in the present tense ("bekommst"), the "nachdem" clause takes one step back to the Perfekt ("hast"), not Plusquamperfekt.'
    },
    {
      id: 'ex-b1-k10-04',
      type: 'fillBlank',
      promptBn: 'ত্রিমুখী যুদ্ধ („nachdem“ vs „nach“ vs „danach“): শূন্যস্থানে Noun দেখে সঠিক উত্তর বেছে নাও:',
      promptDe: '___ dem langen Projektmeeting gingen alle Entwickler zusammen in die Kantine.',
      choices: ['Nach', 'Nachdem', 'Danach', 'Bevor'],
      answer: 'Nach',
      explanationBn:
        '"dem langen Projektmeeting" একটি Dativ Noun Phrase (এখানে কোনো Verb নেই!)। তাই Preposition "Nach" একমাত্র সঠিক উত্তর।',
      explanationEn:
        '"dem langen Projektmeeting" is a dative noun phrase with no verb, so the preposition "Nach" is required.'
    },
    {
      id: 'ex-b1-k10-05',
      type: 'transform',
      promptBn: 'A2 থেকে ৯০%+ B1 রূপান্তর: দুটি সাধারণ অতীত বাক্যকে „Nachdem“ + Plusquamperfekt দিয়ে জোড়া লাগাও:',
      promptDe: 'A2: „Zuerst lernte ich zwei Stunden lang Vokabeln. Danach ging ich schlafen.“',
      choices: [
        'Nachdem ich zwei Stunden lang Vokabeln gelernt hatte, ging ich schlafen.',
        'Nachdem ich zwei Stunden lang Vokabeln lernte, ging ich schlafen.',
        'Nachdem ich zwei Stunden lang Vokabeln gelernt hatte, dann ging ich schlafen.',
        'Nachdem ich zwei Stunden lang Vokabeln gelernt habe, ging ich schlafen.'
      ],
      answer: 'Nachdem ich zwei Stunden lang Vokabeln gelernt hatte, ging ich schlafen.',
      explanationBn:
        '১ম বাক্যে নিখুঁত সময়ের সিঁড়ি আছে ("gelernt hatte" -> "ging"), এবং কোনো অপ্রয়োজনীয় "dann" নেই! ২য় ও ৪র্থ অপশনে টেন্সের ধাপ ভুল, আর ৩য় অপশনে "dann" অতিরিক্ত।',
      explanationEn:
        'Option 1 correctly places the earlier action in Plusquamperfekt ("gelernt hatte") and avoids adding a redundant "dann" after the comma.'
    },
    {
      id: 'ex-b1-k10-06',
      type: 'transform',
      promptBn: 'Error X-Ray („war“ vs „hatte“ ও Verb-এর অবস্থান ভুল): নিচের ভুল বাক্যটির সঠিক B1 রূপ কোনটি?',
      promptDe: 'ভুল বাক্য: „Nachdem meine Freundin hatte in Berlin angekommen, rief sie mich sofort an.“',
      choices: [
        'Nachdem meine Freundin in Berlin angekommen war, rief sie mich sofort an.',
        'Nachdem meine Freundin in Berlin angekommen hatte, rief sie mich sofort an.',
        'Nachdem meine Freundin war in Berlin angekommen, rief sie mich sofort an.',
        'Nachdem meine Freundin in Berlin angekommen war, sie rief mich sofort an.'
      ],
      answer: 'Nachdem meine Freundin in Berlin angekommen war, rief sie mich sofort an.',
      explanationBn:
        'এখানে ৩টি বিষয় ঠিক করা হয়েছে: ১) "ankommen" নেয় "war", ২) Nebensatz-এ "war" বসে "angekommen"-এর পরে একদম শেষে, ৩) কমার পর Verb "rief" Pos 2-এ!',
      explanationEn:
        'Option 1 fixes the auxiliary ("war" for "ankommen"), moves "war" to the very end of the "Nachdem" clause, and applies Verb-Comma-Verb ("rief sie").'
    },
    {
      id: 'ex-b1-k10-07',
      type: 'transform',
      promptBn: 'Goethe B1 Lesen ক্রোনোলজি টেস্ট: নিচের বাক্যটির আসল সময়ের ক্রম কোনটি?',
      promptDe: '„Als ich gestern das Büro betrat, hatte mein Chef das Meeting bereits beendet.“',
      choices: [
        'Zuerst beendete der Chef das Meeting; danach betrat ich das Büro.',
        'Zuerst betrat ich das Büro; danach beendete der Chef das Meeting.',
        'Mein Chef und ich beendeten das Meeting genau im selben Moment.',
        'Mein Chef konnte das Meeting erst beenden, als ich im Büro war.'
      ],
      answer: 'Zuerst beendete der Chef das Meeting; danach betrat ich das Büro.',
      explanationBn:
        '"hatte ... beendet" হলো Plusquamperfekt (অর্থাৎ ১ম ঘটনা = আরও আগে ঘটেছে!), আর "betrat" হলো Präteritum (২য় ঘটনা)। তাই বস মিটিং আগেই শেষ করেছিলেন!',
      explanationEn:
        'Plusquamperfekt ("hatte ... beendet") marks the earlier event: the manager finished the meeting BEFORE I entered the office.'
    },
    {
      id: 'ex-b1-k10-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Nachdem“ + Plusquamperfekt („hatte“) দিয়ে নিখুঁত B1 বাক্য তৈরি করো:',
      promptDe: '„টিম ফাইলটি সেভ করার পর সে প্রোগ্রামটি বন্ধ করল।“',
      tokens: ['er', 'Datei', 'schloss', 'hatte,', 'das', 'Programm.', 'Tim', 'Nachdem', 'gespeichert', 'die'],
      answer: 'Nachdem Tim die Datei gespeichert hatte, schloss er das Programm.',
      explanationBn:
        '"Nachdem Tim die Datei gespeichert hatte," ("hatte," সবার শেষে!) -> কমার পরপরই "schloss" (Pos 2) -> "er das Programm."।',
      explanationEn:
        'The "Nachdem" clause puts "hatte," at the end after "gespeichert", followed immediately by the main verb "schloss" after the comma.'
    },
    {
      id: 'ex-b1-k10-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Als ... war schon abgefahren“ (অতীতের অতীত) বাক্যটি গড়ো:',
      promptDe: '„আমরা যখন স্টেশনে পৌঁছালাম, আমাদের ট্রেনটি তখনই ছেড়ে চলে গিয়েছিল।“',
      tokens: ['war', 'abgefahren.', 'ankamen,', 'Zug', 'Als', 'schon', 'Bahnhof', 'wir', 'unser', 'am'],
      answer: 'Als wir am Bahnhof ankamen, war unser Zug schon abgefahren.',
      explanationBn:
        '"Als wir am Bahnhof ankamen," -> কমার পর "war" (Pos 2) -> "unser Zug schon" -> "abgefahren."।',
      explanationEn:
        'After the "Als" clause, "war" takes Position 2 before "unser Zug", with "abgefahren" at the end.'
    },
    {
      id: 'ex-b1-k10-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে বর্তমানের সিঁড়ি („Nachdem + Perfekt -> Präsens“) বাক্যটি তৈরি করো:',
      promptDe: '„লিসা সবকিছু যাচাই করার পর সে চিঠিটি পোস্ট করে।“',
      tokens: ['Brief', 'sie', 'schickt', 'alles', 'Nachdem', 'hat,', 'ab.', 'den', 'Lisa', 'geprüft'],
      answer: 'Nachdem Lisa alles geprüft hat, schickt sie den Brief ab.',
      explanationBn:
        '"Nachdem Lisa alles geprüft hat," (Perfekt!) -> "schickt" (Pos 2) -> "sie den Brief ab." (বিভাজ্য ক্রিয়া abschicken)।',
      explanationEn:
        'With a present-tense main verb ("schickt ... ab"), the "Nachdem" clause uses Perfekt ("geprüft hat").'
    }
  ]
}



const b1Kapitel11: GrammarRule = {
  id: 'b1-kap-11-praeteritum-schriftdeutsch',
  level: 'B1',
  chapter: 'Kapitel 11',
  category: 'Verben & Tempora',
  titleDe: 'Präteritum im B1-Schriftdeutsch: Starke, schwache & gemischte Verben',
  titleBn: 'লিখিত ও প্রমিত জার্মানের অতীত কাল (Präteritum): রিপোর্ট, সংবাদ ও অনিয়মিত ক্রিয়ার ছন্দ',
  titleEn: 'Simple Past (Präteritum) in B1 Written German: Strong, Weak & Mixed Verbs',
  formula:
    '১) নিয়মিত (Schwach): Stamm + -te / -ete  [ich/er/sie/es লগইন এক: machte / arbeitete!]\n' +
    '২) অনিয়মিত (Stark — Ablaut): স্বরবর্ণ বদলায় + কোনো „-te“ নেই!  [ich/er/sie/es-এ শূন্য বিভক্তি: gab, blieb, fuhr, kam!]\n' +
    '৩) মিশ্র (Gemischt) & Modalverben: স্বরবর্ণ বদল (বা Umlaut বাদ) + „-te“  [brachte, dachte, kannte, wusste | konnte, musste, durfte]',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "Perfekt (কথাবার্তা) বনাম Präteritum (খবর, রিপোর্ট ও গল্প)":\n' +
    'A1–A2 লেভেলে তুমি প্রায় সবসময় `Perfekt` (`Ich habe gemacht`) বলতে, আর শুধু `war / hatte / konnte`-তে Präteritum ব্যবহার করতে। কিন্তু B1-এ এসে ছবিটা বদলে যায়!\n' +
    'Goethe B1-এর **Lesen** (খবরের কাগজ, জীবনী, কোম্পানির রিপোর্ট, গল্প), **Hören** (রেডিও সংবাদ) এবং **Schreiben** (অতীতের ঘটনার আনুষ্ঠানিক বর্ণনা বা `nachdem`-এর মূল বাক্য)—এগুলোতে **Präteritum**-ই আসল রাজা! (সতর্কতা: একই অনুচ্ছেদে অকারণে Perfekt আর Präteritum মিশিয়ে ফেলবে না—লিখিত রিপোর্ট পুরোটা Präteritum-এ রাখাই প্রমিত!)।\n\n' +
    '🎵 অনিয়মিত ক্রিয়া মুখস্থ না করে "৫টি স্বরধ্বনির ছন্দে" ব্রেনে গেঁথে নাও (Ablaut Melodies):\n' +
    '১) **ei -> ie / i** (দীর্ঘ/হ্রস্ব ঈ): bl**ei**ben -> bl**ie**b, schr**ei**ben -> schr**ie**b, sch**ei**nen -> sch**ie**n, entsch**ei**den -> entsch**ie**d, st**ei**gen -> st**ie**g, vergl**ei**chen -> vergl**i**ch।\n' +
    '২) **i -> a** (অ্যা/আ): f**i**nden -> f**a**nd, beg**i**nnen -> beg**a**nn, tr**i**nken -> tr**a**nk, gew**i**nnen -> gew**a**nn, s**i**tzen -> s**a**ß।\n' +
    '৩) **e -> a** (সবচেয়ে বড় B1 দল!): g**e**ben -> g**a**b, l**e**sen -> l**a**s, s**e**hen -> s**a**h, spr**e**chen -> spr**a**ch, h**e**lfen -> h**a**lf, tr**e**ffen -> tr**a**f, n**e**hmen -> n**a**hm, verg**e**ssen -> verg**a**ß, st**e**hen -> st**a**nd (ব্যতিক্রম: g**e**hen -> g**i**ng)!।\n' +
    '৪) **ie -> o** (ও): fl**ie**gen -> fl**o**g, verl**ie**ren -> verl**o**r, schl**ie**ßen -> schl**o**ss, b**ie**ten -> b**o**t, z**ie**hen -> z**o**g।\n' +
    '৫) **a -> u / ie** (উ / ঈ): f**a**hren -> f**u**hr, tr**a**gen -> tr**u**g, w**a**chsen -> w**u**chs | schl**a**fen -> schl**ie**f, f**a**llen -> f**ie**l, h**a**lten -> h**ie**lt, l**a**ssen -> l**ie**ß, l**au**fen -> l**ie**f।\n' +
    '   • বিশেষ VIP: k**o**mmen -> k**a**m, r**u**fen -> r**ie**f, t**u**n -> t**a**t।\n\n' +
    '🧬 ২টি সূক্ষ্ম জাদু ও ফর্মুলা (যা ৯০% নম্বর নিশ্চিত করে):\n' +
    '• ১ম ও ৩য় পুরুষ এক! (ich = er/sie/es): নিয়মিত (`ich machte = er machte`), অনিয়মিত (`ich gab = er gab`), মিশ্র (`ich brachte = er brachte`)—সবাইতে `ich` আর `er/sie/es` হুবহু এক!\n' +
    '• নিয়মিত ক্রিয়ায় `-ete`: মূল ধাতু `t` বা `d` বা `chn/ffn` দিয়ে শেষ হলে `-te` নয়, `-ete` হবে (`arbeiten -> arbeit**ete**`, `warten -> wart**ete**`, `öffnen -> öffn**ete**`, `regnen -> regn**ete**`)।\n' +
    '• মিশ্র ক্রিয়া (Gemischte Verben — সবচেয়ে বেশি ব্যবহৃত ৬টি): `bringen -> brachte`, `denken -> dachte`, `kennen -> kannte`, `nennen -> nannte`, `wissen -> wusste`, `brennen -> brannte`।\n' +
    '• Modalverben (সব Umlaut উধাও!): `können -> konnte`, `müssen -> musste`, `dürfen -> durfte`, `mögen -> mochte` (`wollen -> wollte`, `sollen -> sollte`)।\n\n' +
    '🔥 A2 (সাধারণ Perfekt) বনাম B1 (৯০%+ লিখিত রিপোর্ট/গল্প) তুলনা:\n' +
    '• A2: "Im Jahr 2023 bin ich nach Berlin gekommen und habe dort einen Deutschkurs gemacht. Ich habe viele nette Leute getroffen."\n' +
    '• B1 (৯০%+ Elite): "Im Jahr 2023 kam ich nach Berlin und besuchte dort einen Deutschkurs. Schon bald traf ich viele nette Kollegen, die mir sehr halfen."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen (লুক-অ্যালাইক ফাঁদ!): টেক্সটে লেখা থাকবে "**kannte**" (`kennen` = চিনতেন) বা "**konnte**" (`können` = পারতেন) বা "**brachte**" (`bringen` = এনেছিলেন) বা "**wurde**" (Passiv অতীত)। এগুলোকে কখনোই `könnte / bräuchte / würde` (Konjunktiv II) ভেবে ভুল করবে না!\n' +
    '• Hören: রেডিও সংবাদে বা ইন্টারভিউয়ে অতীতের ঘটনায় `fand statt`, `entschied`, `gab es`, `stieg`—এই শব্দগুলো চিনতে পারলে গল্পের আসল ঘটনা ধরা সহজ হবে।',
  explanationEn:
    'While everyday spoken German relies primarily on Perfekt (except for "sein", "haben", "werden", and modal verbs), Präteritum (Simple Past) is the standard tense for written narratives, news articles, biographies, and reports in Goethe B1 Lesen, Hören, and formal Schreiben. Weak verbs add "-te" (or "-ete" after "-t/-d/-chn/-ffn"); strong verbs change their stem vowel (Ablaut) with zero ending in the "ich" and "er/sie/es" forms; and mixed verbs ("bringen -> brachte", "denken -> dachte", "kennen -> kannte", "wissen -> wusste") combine a vowel change with "-te". Modal verbs drop their umlauts ("konnte", "musste", "durfte"). Remember not to mix Perfekt and Präteritum randomly within a single narrative paragraph.',
  tables: [
    {
      title: '১. Präteritum কনজুগেশন প্যাটার্ন (ich ও er/sie/es সর্বদা এক!)',
      headers: ['ব্যক্তি', 'নিয়মিত (machen / arbeiten)', 'অনিয়মিত (geben / fahren)', 'মিশ্র (bringen / wissen)', 'Modal (können / müssen)'],
      rows: [
        ['ich', 'machte / arbeitete', 'gab / fuhr', 'brachte / wusste', 'konnte / musste'],
        ['du', 'machtest / arbeitetest', 'gabst / fuhrst', 'brachtest / wusstest', 'konntest / musstest'],
        ['er / sie / es', 'machte / arbeitete', 'gab / fuhr', 'brachte / wusste', 'konnte / musste'],
        ['wir', 'machten / arbeiteten', 'gaben / fuhren', 'brachten / wussten', 'konnten / mussten'],
        ['ihr', 'machtet / arbeitetet', 'gabt / fuhrt', 'brachtet / wusstet', 'konntet / musstet'],
        ['sie / Sie', 'machten / arbeiteten', 'gaben / fuhren', 'brachten / wussten', 'konnten / mussten']
      ]
    },
    {
      title: '২. B1-এর অপরিহার্য অনিয়মিত ও মিশ্র ক্রিয়া (ছন্দ অনুযায়ী তালিকা)',
      headers: ['স্বরধ্বনি ছন্দ', 'Infinitiv -> Präteritum -> Partizip II', 'B1-এ বাস্তব উদাহরণ'],
      rows: [
        [
          'ei -> ie / i',
          'bleiben->blieb | schreiben->schrieb | entscheiden->entschied',
          'Er blieb zu Hause und schrieb die Bewerbung.'
        ],
        [
          'i -> a',
          'finden->fand | beginnen->begann | sitzen->saß | gewinnen->gewann',
          'Der Kurs begann pünktlich und ich fand ihn super.'
        ],
        [
          'e -> a (+ ging)',
          'geben->gab | helfen->half | sprechen->sprach | treffen->traf | nehmen->nahm',
          'Mein Kollege half mir und gab mir einen Tipp.'
        ],
        [
          'ie -> o',
          'verlieren->verlor | schließen->schloss | ziehen->zog | bieten->bot',
          'Er zog nach Hamburg und verlor keine Zeit.'
        ],
        [
          'a -> u / ie',
          'fahren->fuhr | tragen->trug | schlafen->schlief | halten->hielt | lassen->ließ',
          'Der Zug fuhr ab und hielt erst in Berlin.'
        ],
        [
          'Gemischt (মিশ্র)',
          'bringen->brachte | denken->dachte | kennen->kannte | wissen->wusste',
          'Ich kannte die Regel und wusste die Antwort.'
        ]
      ]
    },
    {
      title: '৩. Goethe B1 Lesen-এর মারাত্মক Look-Alike রাডার (Umlaut সতর্কতা!)',
      headers: ['Präteritum (বাস্তব অতীত)', 'অর্থ', 'Konjunktiv II / অন্য শব্দ (ফাঁদ!)', 'পার্থক্য মনে রাখার উপায়'],
      rows: [
        ['kannte (kennen)', 'চিনত / জানত', 'konnte (পারত) vs könnte (পারতে পারে)', 'a = kennen, o = können, ö = Konjunktiv II'],
        ['musste (müssen)', 'বাধ্য ছিল', 'müsste (করা উচিত হতো)', 'u = অতীত ঘটনা, ü = অবাস্তব/উপদেশ'],
        ['brachte (bringen)', 'এনেছিল', 'brauchte (দরকার ছিল)', 'r এর পর a = আনা, au = প্রয়োজন হওয়া'],
        ['war / hatte / wurde', 'ছিল / হয়েছিল', 'wäre / hätte / würde (হতো/থাকত)', 'Umlaut (ä/ü) মানেই কল্পনা বা ভদ্র অনুরোধ!']
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Präfix / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (বিভাজ্য ক্রিয়া)',
          'Die Firma',
          'lud',
          'mich direkt zum Gespräch',
          'ein.'
        ],
        [
          'হ্যাঁ-বোধক (গল্প/রিপোর্ট)',
          'Im Jahr 2024',
          'zog',
          'Lukas nach Hamburg und begann',
          'seine IT-Ausbildung.'
        ],
        [
          'না-বোধক (wusste/verstand)',
          'Am Anfang',
          'wusste',
          'ich die Lösung leider',
          'nicht.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Fandest/Lief)',
          '∅ (Ja/Nein-Frage)',
          'Fandest',
          'du das Interview schwer oder lief alles',
          'nach Plan?'
        ],
        [
          'W-প্রশ্ন (Wann + trafst)',
          'Wann',
          'trafst',
          'du dich gestern mit dem Berater',
          'im Bürgeramt?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. „ich“ এবং „er/sie/es“ কখনো ভুল করবে না: Präteritum-এ এই দুই রূপ ১০০% একই থাকে (`ich gab / er gab`, `ich machte / sie machte`, `ich wusste / man wusste`)—কখনোই `ich gab-e` বা `er macht` লিখবে না!',
    '২. বিভাজ্য ক্রিয়া Präteritum-এও ভেঙে যায়: মূল বাক্যে উপসর্গ একদম শেষে যায় (`einladen -> Er lud uns ein`, `anrufen -> Sie rief mich an`, `stattfinden -> Das Treffen fand gestern statt`), আর Nebensatz-এ জোড়া লাগে (`...als er uns einlud`)।',
    '৩. Modalverb ও `sein/haben/wissen` সবসময় Präteritum পছন্দ করে: এমনকি মুখের কথায়ও আমরা `Ich habe gekonnt`-এর বদলে বলি `Ich konnte`, `Ich war`, `Ich hatte`, `Ich wusste`, `Ich dachte`!',
    '৪. লেখায় কাল-সামঞ্জস্য (Tempus-Konsistenz): একটি গল্প বা রিপোর্ট Präteritum-এ শুরু করলে পুরো বর্ণনাই Präteritum-এ শেষ করো (অতীতের অতীত ছাড়া, যেখানে Plusquamperfekt বসবে)।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (শক্তিশালী ক্রিয়ায় দুর্বল „-te“ লাগানো): শিক্ষার্থীরা লেখে: ❌ "Er gebte mir das Buch", "Sie gingte nach Hause", "Ich sprechte Deutsch." কেন ভুল: এগুলো শক্তিশালী (Stark) ক্রিয়া—এদের স্বরবর্ণ বদলায় এবং কোনো `-te` লাগে না! সঠিক রূপ: ✅ "gab", "ging", "sprach"।',
    'ভুলের এক্স-রে ২ (`arbeiten / warten`-এ `-e-` ভুলে যাওয়া): ❌ "Ich arbeitte gestern lange." সঠিক রূপ: ✅ "Ich arbeit**ete** gestern lange." (`t` বা `d`-এর পর `-ete`!)।',
    'ভুলের এক্স-রে ৩ (Modalverben-এ ভুল বানান বা Umlaut রেখে দেওয়া): ❌ "Ich muste" (একটি `s`!), ❌ "Ich könnte gestern nicht kommen" (`ö` দিলে অর্থ হয় কল্পনা!). সঠিক রূপ: ✅ "Ich musste", ✅ "Ich konnte gestern nicht kommen."',
    'Goethe B1 Lesen ও Hören ফাঁদ (`kannte` vs `konnte` এবং `brachte` vs `brauchte`): একটি অডিওতে বলা হলো "Ich **kannte** die Stadt nicht, deshalb **brachte** mir mein Freund eine Karte mit." — এখানে প্রথমটি `kennen` (চিনতাম না) ও দ্বিতীয়টি `bringen` (এনে দিয়েছিল); `können` বা `brauchen` নয়!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Nach dem Schulabschluss zog Lukas nach Hamburg und begann dort seine Ausbildung zum Fachinformatiker.',
      pronunciationBn: 'নাখ ডেম শুলআবশ্লুস সোগ লুকাস নাখ হামবুর্গ উন্ড বেগান ডর্ট জাইনে আউসবিল্ডুং সুম ফাখইনফরমাটিকার।',
      meaningEn: 'After finishing school, Lukas moved to Hamburg and began his vocational training as an IT specialist there.',
      meaningBn: 'স্কুল শেষ করার পর লুকাস হামবুর্গে চলে গেলেন এবং সেখানে ফাখইনফরমাটিকার হিসেবে তাঁর আউসবিল্ডুং শুরু করলেন।',
      kind: 'affirmative',
      noteBn: 'জীবনী বা রিপোর্টের প্রমিত স্টাইল: "ziehen -> zog" (ie->o) এবং "beginnen -> begann" (i->a)।',
      positionGrid: {
        pos1: 'Nach dem Schulabschluss',
        pos2: 'zog',
        pos3: 'Lukas nach Hamburg und begann dort',
        ende: 'seine Ausbildung zum Fachinformatiker.'
      }
    },
    {
      german: 'Es gab gestern Abend ein technisches Problem im System, aber ein erfahrener Kollege half uns sofort.',
      pronunciationBn: 'এস গাব গেস্টার্ন আবেন্ট আইন টেকনিশেস প্রবলেম ইম সিস্টেম, আবার আইন এয়ারফারেনার কোলেগে হাল্ফ উন্স জোফর্ট।',
      meaningEn: 'There was a technical problem in the system yesterday evening, but an experienced colleague helped us immediately.',
      meaningBn: 'গতকাল সন্ধ্যায় সিস্টেমে একটি কারিগরি সমস্যা ছিল, কিন্তু একজন অভিজ্ঞ সহকর্মী সাথে সাথেই আমাদের সাহায্য করলেন।',
      kind: 'affirmative',
      noteBn: '"es gibt -> es gab" এবং "helfen -> half" (e->a পরিবার)। অফিস রিপোর্টে অতি প্রয়োজনীয় দুটি ক্রিয়া!',
      positionGrid: {
        pos1: 'Es',
        pos2: 'gab',
        pos3: 'gestern Abend ein technisches Problem, aber ein erfahrener Kollege half uns',
        ende: 'sofort.'
      }
    },
    {
      german: 'Die Personalabteilung rief mich am Dienstagmorgen an und lud mich direkt zum persönlichen Gespräch ein.',
      pronunciationBn: 'ডি পেয়ারজোনালআবটাইলুং রিফ মিখ আম ডিন্সটাগমরগেন আন উন্ড লুড মিখ ডিরেক্ট সুম পেয়ারজ্যোনলিখেন গেশ্প্রেখ আইন।',
      meaningEn: 'The HR department called me on Tuesday morning and invited me directly to a personal interview.',
      meaningBn: 'এইচআর বিভাগ মঙ্গলবার সকালে আমাকে ফোন করেছিল এবং সরাসরি ব্যক্তিগত ইন্টারভিউয়ের জন্য আমন্ত্রণ জানিয়েছিল।',
      kind: 'affirmative',
      noteBn: 'দুটি বিভাজ্য অনিয়মিত ক্রিয়া! "anrufen -> rief ... an" এবং "einladen -> lud ... ein"।',
      positionGrid: {
        pos1: 'Die Personalabteilung',
        pos2: 'rief',
        pos3: 'mich am Dienstagmorgen an und lud mich direkt zum Gespräch',
        ende: 'ein.'
      }
    },
    {
      german: 'Ich brachte alle beglaubigten Zeugnisse zum Termin mit und fand die Atmosphäre im Team sehr angenehm.',
      pronunciationBn: 'ইখ ব্রাখটে আলে বেগ্লাউবিগটেন সয়গনিসে সুম টার্মিন মিট উন্ড ফান্ড ডি আটমস্ফেয়ারে ইম টিম জেয়ার আনগেনেম।',
      meaningEn: 'I brought all certified certificates along to the appointment and found the atmosphere in the team very pleasant.',
      meaningBn: 'আমি অ্যাপয়েন্টমেন্টে সব সত্যায়িত সার্টিফিকেট সাথে নিয়ে গিয়েছিলাম এবং টিমের পরিবেশটি আমার কাছে বেশ ভালো লেগেছিল।',
      kind: 'affirmative',
      noteBn: 'মিশ্র বিভাজ্য ক্রিয়া "mitbringen -> brachte ... mit" + শক্তিশালী ক্রিয়া "finden -> fand"।',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'brachte',
        pos3: 'alle beglaubigten Zeugnisse zum Termin mit und fand die Atmosphäre',
        ende: 'sehr angenehm.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Am Anfang wusste ich die richtige Antwort leider nicht und verstand auch die schwere Frage nicht.',
      pronunciationBn: 'আম আনফাং ভুস্টে ইখ ডি রিখটিগে আন্টভর্ট লাইডার নিখট উন্ড ফেয়ারশ্টান্ড আউখ ডি শ্ভেরে ফ্রাগে নিখট।',
      meaningEn: 'At the beginning, I unfortunately did not know the right answer and also did not understand the difficult question.',
      meaningBn: 'শুরুতে দুর্ভাগ্যবশত আমি সঠিক উত্তরটি জানতাম না এবং কঠিন প্রশ্নটিও বুঝতে পারিনি।',
      kind: 'negative',
      noteBn: '"wissen -> wusste" (মিশ্র) এবং "verstehen -> verstand" (অবিভাজ্য ver- সহ শক্তিশালী ক্রিয়া)।',
      positionGrid: {
        pos1: 'Am Anfang',
        pos2: 'wusste',
        pos3: 'ich die richtige Antwort leider nicht und verstand auch die Frage',
        ende: 'nicht.'
      }
    },
    {
      german: 'Wegen des Streiks fuhr gestern keine S-Bahn, sodass ich mein Büro leider nicht pünktlich erreichen konnte.',
      pronunciationBn: 'ভেগেন ডেস শ্ট্রাইকস ফুআর গেস্টার্ন কাইনে এস-বান, জোডাস ইখ মাইন ব্যুরো লাইডার নিখট প্যুঙ্কটলিখ এয়াররাইখেন কন্টে।',
      meaningEn: 'Because of the strike, no S-Bahn ran yesterday, so that I unfortunately could not reach my office on time.',
      meaningBn: 'ধর্মঘটের কারণে গতকাল কোনো এস-বান চলেনি, যার ফলে আমি দুর্ভাগ্যবশত সময়মতো আমার অফিসে পৌঁছাতে পারিনি।',
      kind: 'negative',
      noteBn: 'Kausal + Konsekutiv-এর সাথে Präteritum: "fahren -> fuhr" এবং শেষে Modalverb "konnte" (Umlaut নেই!)।',
      positionGrid: {
        pos1: 'Wegen des Streiks',
        pos2: 'fuhr',
        pos3: 'gestern keine S-Bahn,',
        ende: 'sodass ich mein Büro leider nicht pünktlich erreichen konnte.'
      }
    },
    {
      german: 'Er vergaß leider das neue Passwort für seinen Laptop und schrieb deshalb seinen Bericht nicht zu Ende.',
      pronunciationBn: 'এয়ার ফেয়ারগাস লাইডার দাস নয়ে পাসভর্ট ফ্যুয়ার জাইনেন ল্যাপটপ উন্ড শ্রিব ডেসহাল্ব জাইনেন বেরিখট নিখট সু এন্ডে।',
      meaningEn: 'Unfortunately, he forgot the new password for his laptop and therefore did not finish writing his report.',
      meaningBn: 'সে দুর্ভাগ্যবশত তার ল্যাপটপের নতুন পাসওয়ার্ডটি ভুলে গিয়েছিল এবং তাই তার রিপোর্টটি লিখে শেষ করতে পারেনি।',
      kind: 'negative',
      noteBn: '"vergessen -> vergaß" (ß-সহ!) এবং "schreiben -> schrieb" (ei->ie)।',
      positionGrid: {
        pos1: 'Er',
        pos2: 'vergaß',
        pos3: 'leider das neue Passwort ... und schrieb deshalb seinen Bericht nicht',
        ende: 'zu Ende.'
      }
    },
    {
      german: 'Trotz der freundlichen Einladung blieb Maria am Wochenende zu Hause und ging nicht mit uns ins Kino.',
      pronunciationBn: 'ট্রটস ডেয়ার ফ্রয়ন্ডলিখেন আইনলাডুং ব্লিব মারিয়া আম ভোখেনএন্ডে সু হাউজে উন্ড গিং নিখট মিট উন্স ইন্স কিনো।',
      meaningEn: 'Despite the friendly invitation, Maria stayed at home on the weekend and did not go to the cinema with us.',
      meaningBn: 'আন্তরিক আমন্ত্রণ সত্ত্বেও মারিয়া সপ্তাহান্তে বাড়িতেই থেকে গিয়েছিল এবং আমাদের সাথে সিনেমায় যায়নি।',
      kind: 'negative',
      noteBn: '"bleiben -> blieb" এবং "gehen -> ging" (বিশেষ অনিয়মিত!) + "trotz + Genitiv" চর্চা!',
      positionGrid: {
        pos1: 'Trotz der freundlichen Einladung',
        pos2: 'blieb',
        pos3: 'Maria am Wochenende zu Hause und ging nicht',
        ende: 'mit uns ins Kino.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Fandest du das Bewerbungsgespräch gestern schwer oder lief alles genau nach deinem Plan?',
      pronunciationBn: 'ফান্ডেস্ট দু দাস বেভ্যার্বুংসগেশ্প্রেখ গেস্টার্ন শ্ভেয়ার ওডার লিফ আলেস গেনাউ নাখ ডাইনেম প্লান?',
      meaningEn: 'Did you find the job interview difficult yesterday, or did everything go strictly according to your plan?',
      meaningBn: 'গতকাল চাকরির ইন্টারভিউটি কি তোমার কাছে কঠিন লেগেছিল, নাকি সবকিছু তোমার পরিকল্পনা অনুযায়ীই চলেছিল?',
      kind: 'yesNoQuestion',
      noteBn: '"finden" -> du-রূপে "Fandest" ("-e-" যুক্ত হয়েছে উচ্চারণের সুবিধার্থে) এবং "laufen -> lief"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Fandest',
        pos3: 'du das Bewerbungsgespräch gestern schwer oder lief alles',
        ende: 'genau nach deinem Plan?'
      }
    },
    {
      german: 'Kamen Sie gestern gut durch den starken Verkehr und sprachen Sie schon mit dem neuen Projektleiter?',
      pronunciationBn: 'কামেন জি গেস্টার্ন গুট ডুর্খ ডেন শ্টার্কেন ফেয়ারকেয়ার উন্ড শ্প্রাখেন জি শোন মিট ডেম নয়েইন প্রোইয়্যেক্টলাইটার?',
      meaningEn: 'Did you get through the heavy traffic well yesterday, and did you already speak with the new project manager?',
      meaningBn: 'গতকাল কি আপনি প্রচণ্ড ট্রাফিকের মধ্য দিয়ে ভালোভাবে আসতে পেরেছিলেন এবং নতুন প্রজেক্ট লিডারের সাথে কথা বলেছিলেন?',
      kind: 'yesNoQuestion',
      noteBn: 'ভদ্র "Sie"-তে Präteritum: "kommen -> kamen" এবং "sprechen -> sprachen"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Kamen',
        pos3: 'Sie gestern gut durch den Verkehr und sprachen Sie schon',
        ende: 'mit dem neuen Projektleiter?'
      }
    },
    {
      german: 'Nahmst du deinen Ausweis gestern eigentlich mit oder blieb er wieder auf deinem Schreibtisch liegen?',
      pronunciationBn: 'নামস্ট দু ডাইনেন আউসভাইস গেস্টার্ন আইগেন্টলিখ মিট ওডার ব্লিব এয়ার ভিডার আউফ ডাইনেম শ্‌রাইবটিশ লিগেন?',
      meaningEn: 'Did you actually take your ID card along yesterday, or did it remain lying on your desk again?',
      meaningBn: 'গতকাল তুমি কি আসলে তোমার পরিচয়পত্রটি সাথে নিয়েছিলে, নাকি সেটি আবার তোমার ডেস্কেই পড়ে ছিল?',
      kind: 'yesNoQuestion',
      noteBn: 'বিভাজ্য ক্রিয়া "mitnehmen -> Nahmst ... mit" এবং স্থির অবস্থা "bleiben -> blieb ... liegen"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Nahmst',
        pos3: 'du deinen Ausweis gestern eigentlich mit oder blieb er wieder',
        ende: 'liegen?'
      }
    },
    {
      german: 'Musstest du am Samstag wirklich bis abends arbeiten oder half dir dein Kollege bei der schwierigen Aufgabe?',
      pronunciationBn: 'মুসটেস্ট দু আম জাম্সটাগ ভিয়ার্কলিখ বিস আবেন্টস আরবাইটেন ওডার হাল্ফ ডিয়ার ডাইন কোলেগে বাই ডেয়ার শ্ভিরিগেন আউফগাবে?',
      meaningEn: 'Did you really have to work until evening on Saturday, or did your colleague help you with the difficult task?',
      meaningBn: 'শনিবার কি তোমাকে সত্যিই সন্ধ্যা পর্যন্ত কাজ করতে হয়েছিল, নাকি তোমার সহকর্মী কঠিন কাজটিতে তোমাকে সাহায্য করেছিলেন?',
      kind: 'yesNoQuestion',
      noteBn: 'Modalverb "müssen -> Musstest" (দুটি s, কোনো Umlaut নয়) + "helfen -> half"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Musstest',
        pos3: 'du am Samstag wirklich bis abends arbeiten oder half dir dein Kollege',
        ende: 'bei der schwierigen Aufgabe?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Wann trafst du dich mit deinem Berater und wie entschied sich die Behörde am Ende des Gesprächs?',
      pronunciationBn: 'ভান ট্রাফস্ট দু ডিখ মিট ডাইনেম বেরাটার উন্ড ভি এন্টশিড জিখ ডি বেহ্যোর্ডে আম এন্ডে ডেস গেশ্প্রেখস?',
      meaningEn: 'When did you meet with your advisor, and how did the authority decide at the end of the conversation?',
      meaningBn: 'তুমি তোমার পরামর্শদাতার সাথে কবে দেখা করেছিলে এবং আলোচনার শেষে কর্তৃপক্ষ কী সিদ্ধান্ত নিয়েছিল?',
      kind: 'wQuestion',
      noteBn: '"treffen -> trafst" এবং "entscheiden -> entschied" (ei->ie, অবিভাজ্য ent-)।',
      positionGrid: {
        pos1: 'Wann',
        pos2: 'trafst',
        pos3: 'du dich mit deinem Berater und wie entschied sich',
        ende: 'die Behörde am Ende des Gesprächs?'
      }
    },
    {
      german: 'Warum schloss das beliebte Café in unserer Straße plötzlich und verlor dadurch so viele treue Stammgäste?',
      pronunciationBn: 'ভারুম শ্লোস দাস বেলিব্টে কাফে ইন উনজেরার শ্ট্রাসে প্ল্যোটসলিখ উন্ড ফেয়ারলোর ডাডুর্খ জো ফিলে ট্রয়ে শ্টামগেস্টে?',
      meaningEn: 'Why did the popular café on our street suddenly close and thereby lose so many loyal regular customers?',
      meaningBn: 'আমাদের রাস্তার জনপ্রিয় ক্যাফেটি হঠাৎ কেন বন্ধ হয়ে গেল এবং এর ফলে এতজন নিয়মিত গ্রাহক হারাল?',
      kind: 'wQuestion',
      noteBn: 'দুটোই "ie -> o" পরিবারের ক্রিয়া: "schließen -> schloss" এবং "verlieren -> verlor"!',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'schloss',
        pos3: 'das beliebte Café plötzlich und verlor dadurch',
        ende: 'so viele treue Stammgäste?'
      }
    },
    {
      german: 'Wie fanden die Teilnehmer den neuen Workshop und welche praktischen Ideen brachten sie aus dem Kurs mit?',
      pronunciationBn: 'ভি ফান্ডেন ডি টাইলনেমার ডেন নয়েইন ওয়ার্কশপ উন্ড ভেল্খে প্রাকটিশেন ইডিয়েন ব্রাখটেন জি আউস ডেম কুরস মিট?',
      meaningEn: 'How did the participants find the new workshop, and what practical ideas did they bring back from the course?',
      meaningBn: 'অংশগ্রহণকারীদের কাছে নতুন ওয়ার্কশপটি কেমন লেগেছিল এবং তাঁরা কোর্সটি থেকে কী কী বাস্তবধর্মী ধারণা নিয়ে ফিরেছিলেন?',
      kind: 'wQuestion',
      noteBn: 'Plural রূপ: "fanden" (finden) এবং "brachten ... mit" (mitbringen)।',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'fanden',
        pos3: 'die Teilnehmer den Workshop und welche Ideen brachten sie',
        ende: 'mit?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k11-01',
      type: 'fillBlank',
      promptBn: '„i -> a“ ছন্দ অনুযায়ী „beginnen“-এর সঠিক Präteritum রূপ বেছে নাও:',
      promptDe: 'Im September 2025 ___ mein jüngerer Bruder seine neue IT-Ausbildung in München.',
      choices: ['begann', 'beginnte', 'beginnt', 'begonnen'],
      answer: 'begann',
      explanationBn:
        '"beginnen" একটি শক্তিশালী ক্রিয়া (`i -> a` পরিবার)। এর ৩য় পুরুষ singular (mein Bruder) রূপ হলো "begann" (কোনো `-te` নেই)।',
      explanationEn:
        '"beginnen" is a strong verb following the "i -> a" pattern; its third-person singular Präteritum form is "begann".'
    },
    {
      id: 'ex-b1-k11-02',
      type: 'fillBlank',
      promptBn: 'লুক-অ্যালাইক ফাঁদ („kennen“ vs „können“)! অর্থ অনুযায়ী সঠিক ক্রিয়াটি বসাও:',
      promptDe: 'Als ich neu nach Deutschland kam, ___ ich leider noch niemanden in meiner neuen Stadt.',
      choices: ['kannte', 'konnte', 'könnte', 'kennte'],
      answer: 'kannte',
      explanationBn:
        '"কাউকে চেনা" (jemanden kennen) ক্রিয়ার Präteritum হলো "kannte" (a দিয়ে)! "konnte" মানে "পারতাম" (können), যা এখানে অর্থ দেয় না।',
      explanationEn:
        'Knowing a person ("jemanden kennen") uses the mixed verb form "kannte", whereas "konnte" means "could" (from "können").'
    },
    {
      id: 'ex-b1-k11-03',
      type: 'fillBlank',
      promptBn: '„-t / -d“ দিয়ে শেষ হওয়া নিয়মিত ক্রিয়া („arbeiten“): সঠিক Präteritum রূপ কোনটি?',
      promptDe: 'Vor zwei Jahren ___ Frau Weber noch in einer kleinen Softwarefirma in Köln.',
      choices: ['arbeitete', 'arbeite', 'arbeitet', 'gearbeitet'],
      answer: 'arbeitete',
      explanationBn:
        '"arbeiten"-এর মূল ধাতু "t" দিয়ে শেষ হওয়ায় Präteritum-এ অতিরিক্ত "-e-" বসে হয় "arbeitete" (er/sie/es-রূপ)।',
      explanationEn:
        'Because the stem "arbeit-" ends in "-t", weak verbs add "-ete" in the Präteritum: "arbeitete".'
    },
    {
      id: 'ex-b1-k11-04',
      type: 'fillBlank',
      promptBn: '„ie -> o“ ছন্দ অনুযায়ী „verlieren“-এর সঠিক Präteritum রূপ বসাও:',
      promptDe: 'Bei dem schweren Sturm ___ unser gesamtes Büro leider für zwei Stunden die Internetverbindung.',
      choices: ['verlor', 'verlierte', 'verloren', 'verliert'],
      answer: 'verlor',
      explanationBn:
        '"verlieren" (`ie -> o` ছন্দ: verlieren -> verlor) এর singular রূপ "verlor" ("unser gesamtes Büro" হলো Singular)।',
      explanationEn:
        '"verlieren" follows the "ie -> o" strong verb pattern, giving the third-person singular form "verlor".'
    },
    {
      id: 'ex-b1-k11-05',
      type: 'transform',
      promptBn: 'কথ্য Perfekt থেকে প্রমিত লিখিত Präteritum (Schreiben বুস্টার): সঠিক রূপ কোনটি?',
      promptDe: 'Perfekt: „Gestern habe ich eine wichtige E-Mail geschrieben und bin dann zum Arzt gegangen.“',
      choices: [
        'Gestern schrieb ich eine wichtige E-Mail und ging dann zum Arzt.',
        'Gestern schreibte ich eine wichtige E-Mail und gehte dann zum Arzt.',
        'Gestern schreibe ich eine wichtige E-Mail und gehe dann zum Arzt.',
        'Gestern schrieb ich eine wichtige E-Mail und bin dann zum Arzt gegangen.'
      ],
      answer: 'Gestern schrieb ich eine wichtige E-Mail und ging dann zum Arzt.',
      explanationBn:
        '"schreiben -> schrieb" (`ei -> ie`) এবং "gehen -> ging" (বিশেষ অনিয়মিত)। ৪র্থ অপশনে এক বাক্যে Präteritum ও Perfekt মিশিয়ে ভুল করা হয়েছে!',
      explanationEn:
        '"schreiben" becomes "schrieb" and "gehen" becomes "ging" in Präteritum, maintaining consistent past tense throughout the sentence.'
    },
    {
      id: 'ex-b1-k11-06',
      type: 'transform',
      promptBn: 'Error X-Ray (Modalverb বানান + শক্তিশালী ক্রিয়ায় „-te“ ভুল): সঠিক বাক্যটি বেছে নাও:',
      promptDe: 'ভুল বাক্য: „Ich muste gestern lange warten und er gebte mir kein Dokument.“',
      choices: [
        'Ich musste gestern lange warten und er gab mir kein Dokument.',
        'Ich müsste gestern lange warten und er gab mir kein Dokument.',
        'Ich musste gestern lange warten und er gebte mir kein Dokument.',
        'Ich muste gestern lange warten und er gibt mir kein Dokument.'
      ],
      answer: 'Ich musste gestern lange warten und er gab mir kein Dokument.',
      explanationBn:
        '"müssen"-এর Präteritum হলো "musste" (দুটি s, কোনো Umlaut নয়; `müsste` হলো Konjunktiv II!) এবং "geben"-এর Präteritum হলো "gab" (`gebte` ভুল)।',
      explanationEn:
        '"müssen" forms "musste" (double s, no umlaut) in Präteritum, and the strong verb "geben" forms "gab".'
    },
    {
      id: 'ex-b1-k11-07',
      type: 'transform',
      promptBn: 'Goethe B1 Lesen লুক-অ্যালাইক রাডার: নিচের Präteritum ক্রিয়া দুটির মূল Infinitiv কী?',
      promptDe: '„Er brachte seine Unterlagen mit und konnte jede Frage sofort beantworten.“',
      choices: [
        'mitbringen und können',
        'brauchen und kennen',
        'mitbringen und kennen',
        'brechen und können'
      ],
      answer: 'mitbringen und können',
      explanationBn:
        '"brachte ... mit" এসেছে "mitbringen" (সাথে আনা) থেকে ("brauchte" নয়!), আর "konnte" এসেছে "können" থেকে ("kannte" নয়!)।',
      explanationEn:
        '"brachte ... mit" is the past tense of "mitbringen" (not "brauchen"), and "konnte" is the past tense of "können" (not "kennen").'
    },
    {
      id: 'ex-b1-k11-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে বিভাজ্য অনিয়মিত ক্রিয়া („einladen -> lud ... ein“) দিয়ে নিখুঁত Präteritum বাক্য তৈরি করো:',
      promptDe: '„কোম্পানিটি আবেদনকারীকে ব্যক্তিগতভাবে ইন্টারভিউয়ের জন্য আমন্ত্রণ জানিয়েছিল।“',
      tokens: ['zum', 'Bewerber', 'ein.', 'persönlich', 'Firma', 'lud', 'Die', 'Gespräch', 'den'],
      answer: 'Die Firma lud den Bewerber persönlich zum Gespräch ein.',
      explanationBn:
        '"Die Firma" + "lud" (Pos 2) + "den Bewerber persönlich zum Gespräch" + বিভাজ্য উপসর্গ "ein." (Ende)।',
      explanationEn:
        'In a main clause, the separable verb "einladen" splits in Präteritum: "lud" takes Position 2 and "ein" goes to the very end.'
    },
    {
      id: 'ex-b1-k11-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „gab“ ও „half“ দিয়ে একটি ছোট গল্প/রিপোর্ট বাক্য তৈরি করো:',
      promptDe: '„গতকাল একটি সমস্যা ছিল, কিন্তু লুকাস আমাদের সাহায্য করেছিলেন।“',
      tokens: ['Lukas', 'es', 'Problem,', 'gab', 'aber', 'Gestern', 'uns.', 'ein', 'half'],
      answer: 'Gestern gab es ein Problem, aber Lukas half uns.',
      explanationBn:
        '"Gestern" (Pos 1) -> "gab" (Pos 2) -> "es ein Problem," -> "aber Lukas half uns."।',
      explanationEn:
        '"Gestern" in Position 1 triggers inversion ("gab es"), followed by "aber" and the strong past verb "half".'
    },
    {
      id: 'ex-b1-k11-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „als“-যুক্ত অতীতের বাক্য তৈরি করো („begann“, „blieben“):',
      promptDe: '„যখন শীত শুরু হলো, অনেক পাখি আর এখানে থাকল না।“',
      tokens: ['blieben', 'Als', 'hier.', 'begann,', 'Winter', 'nicht', 'der', 'viele', 'Vögel'],
      answer: 'Als der Winter begann, blieben viele Vögel nicht hier.',
      explanationBn:
        '"Als der Winter begann," (Verb শেষে + কমা) -> কমার পরপরই "blieben" (Pos 2) -> "viele Vögel nicht hier."।',
      explanationEn:
        'The "Als" clause ends with "begann,", immediately followed by the inverted main verb "blieben" and the plural subject "viele Vögel".'
    }
  ]
}


const b1Kapitel12: GrammarRule = {
  id: 'b1-kap-12-futur-1',
  level: 'B1',
  chapter: 'Kapitel 12',
  category: 'Verben & Tempora',
  titleDe: 'Futur I (werden + Infinitiv): Pläne, Versprechen & Vermutungen',
  titleBn: 'ভবিষ্যৎ কাল ও অনুমান (Futur I): পরিকল্পনা, দৃঢ় প্রতিশ্রুতি এবং বর্তমানের অনুমান',
  titleEn: 'Future I (werden + Infinitive): Plans, Promises & Assumptions',
  formula:
    '১) মূল বাক্য (Hauptsatz): Subjekt + werden (konjugiert, Pos 2) + ... + Infinitiv (Ende)\n' +
    '২) Nebensatz: ..., weil / dass + Subjekt + ... + Infinitiv + werden (konjugiert, একদম শেষে!)\n' +
    '৩) বর্তমান অনুমান (Vermutung): Subjekt + werden (Pos 2) + wohl / bestimmt / wahrscheinlich + ... + Infinitiv (Ende)',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "Futur I শুধু ভবিষ্যৎ নয়, এটি একটি ৩-ইন-১ মনস্তাত্ত্বিক ইঞ্জিন!":\n' +
    'A1–A2-তে তুমি শিখেছ: "Morgen fahre ich nach Berlin" (সময় উল্লেখ থাকলে Präsens দিয়েই ভবিষ্যৎ বোঝানো যায়!)। তাহলে জার্মানরা কেন `werden + Infinitiv` ব্যবহার করে? B1-এ এর আসল ৪টি শক্তিশালী ব্যবহার আছে:\n\n' +
    '১) দৃঢ় পরিকল্পনা ও সংকল্প (Zukunftsplan / Absicht): যখন ভবিষ্যতের সময় নির্দিষ্ট না থাকে বা তুমি তোমার সংকল্পে জোর দিতে চাও! যেমন: "আমি জার্মানিতে একটি IT-Ausbildung করব।" -> "Ich **werde** in Deutschland eine IT-Ausbildung **machen**."।\n' +
    '২) প্রতিশ্রুতি বা সতর্কবার্তা (Versprechen / Warnung): প্রতিশ্রুতি দেওয়ার সময় `Präsens`-এর চেয়ে `Futur I` অনেক বেশি বিশ্বাসযোগ্য শোনায়: "Ich **werde** dir morgen bestimmt **helfen**!" ("আমি তোমাকে কাল অবশ্যই সাহায্য করব!")।\n' +
    '৩) ভবিষ্যদ্বাণী (Prognose): আবহাওয়া, অর্থনীতি বা ফলাফল অনুমান করতে: "Die Preise **werden** weiter **steigen**."।\n' +
    '৪) 💎 B1-এর সবচেয়ে গোপন ও চমকপ্রদ নিয়ম — **বর্তমান নিয়ে অনুমান (Vermutung über die Gegenwart)!**\n' +
    'ইংরেজি "will" বা বাংলার মতোই জার্মানেও `werden + Infinitiv` প্রায়ই ভবিষ্যৎ নয়, বরং **এই মুহূর্তে কী ঘটছে তার অনুমান** বোঝায়! এর সাথে প্রায়ই `wohl`, `bestimmt`, `sicher`, `wahrscheinlich` থাকে:\n' +
    '   • প্রশ্ন: "Wo ist Lukas?" (লুকাস এখন কোথায়?)\n' +
    '   • উত্তর: "Er **wird wohl** noch im Büro **arbeiten**." (অর্থ: "সে সম্ভবত **এখনো** অফিসে কাজ করছে!" — এটা ভবিষ্যৎ নয়, বর্তমান অনুমান!)\n\n' +
    '⚙️ `werden`-এর কনজুগেশন সতর্কতা (যেখানে সবাই বানান ভুল করে!):\n' +
    '• ich **werde** | du **wirst** (ভুলেও `werdest` বা `wirdst` নয়!) | er/sie/es **wird** (ভুলেও `werdet` নয়!) | wir **werden** | ihr **werdet** | sie/Sie **werden**।\n' +
    '• ⚠️ **Präsens "werden" বনাম Futur I**: যদি বাক্যের শেষে কোনো Infinitiv Verb না থাকে (যেমন: "Es **wird** kalt" বা "Ich **werde** Programmierer"), তবে সেটা Futur I নয়—সেটা সাধারণ বর্তমান কাল ("হওয়া / হয়ে ওঠা")!\n' +
    '• ⚠️ **No-zu নিয়ম**: `werden`-এর সাথে কখনোই `zu` বসে না! ("Ich werde arbeiten", ভুলেও "Ich werde zu arbeiten" নয়)।\n' +
    '• 💎 **Modalverb-এর সাথে Futur I (ডাবল ইনফিনিটিভ)**: "আমি কাল আসতে পারব না" -> "Ich **werde** morgen leider nicht **kommen können**." (`werden` Pos 2-এ, এবং মূল ক্রিয়া + মোডাল ইনফিনিটিভ একদম শেষে!)।\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Ich mache bald eine Ausbildung. Ich helfe dir morgen."\n' +
    '• B1 (৯০%+ Elite): "Sobald ich mein B1-Zertifikat erhalten habe, werde ich mich um eine Ausbildung bewerben. Keine Sorge, ich werde dich bestimmt unterstützen!"\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen (Synonym-Radar): টেক্সটে থাকবে "Der Zug **wird wohl** Verspätung **haben**", আর প্রশ্নে থাকবে "**Wahrscheinlich** verspätet sich der Zug" বা "Der Sprecher **vermutet**, dass der Zug später kommt"! `werden + wohl` = `vermutlich / wahrscheinlich`!\n' +
    '• Hören: দুটি মানুষের কথায় "Wo bleibt Maria? — Sie wird noch beim Arzt sein" — এখানে প্রশ্নটি "এখন মরিয়া কোথায়?" নিয়ে, ভবিষ্যৎ নিয়ে নয়!\n' +
    '• Schreiben & Sprechen: আপনার প্রেজেন্টেশনের উপসংহারে বা চিঠির শেষে প্রতিশ্রুতি/পরিকল্পনা জানাতে ("In Zukunft werde ich...", "Ich bin sicher, dass das gut funktionieren wird") ব্যবহার করলে দারুণ ইমপ্রেশন তৈরি হয়!',
  explanationEn:
    'Futur I is formed with the conjugated auxiliary "werden" in Position 2 and the main verb in the infinitive at the very end of the clause (never with "zu"). While German often uses Präsens with a time adverb for scheduled future events, Futur I is essential at B1 for four communicative functions: (1) firm plans and intentions, (2) promises and warnings, (3) predictions, and (4) assumptions about the PRESENT—often accompanied by particles like "wohl", "bestimmt", or "wahrscheinlich" ("Er wird wohl noch arbeiten" = "He is probably still working right now"). Watch the irregular forms "du wirst" and "er/sie/es wird", and remember that "werden" without an infinitive simply means "to become" in the present tense.',
  tables: [
    {
      title: '১. „werden“ পূর্ণাঙ্গ কনজুগেশন (du ও er/sie/es অনিয়মিত!)',
      headers: ['ব্যক্তি (Person)', 'werden-এর রূপ', 'উদাহরণ (Futur I)', 'সতর্কতা'],
      rows: [
        ['ich', 'werde', 'Ich werde Deutsch lernen.', 'নিয়মিত'],
        ['du', 'wirst', 'Du wirst bald gut sprechen.', '„d“ বাদ! (কখনোই wirdst নয়)'],
        ['er / sie / es / man', 'wird', 'Er wird morgen anrufen.', '„-et“ নেই! (কখনোই werdet নয়)'],
        ['wir', 'werden', 'Wir werden das Projekt schaffen.', 'Infinitiv-এর মতো'],
        ['ihr', 'werdet', 'Ihr werdet viel Erfolg haben.', 'একমাত্র এখানে „werdet“ হয়!'],
        ['sie / Sie', 'werden', 'Sie werden eine Antwort erhalten.', 'বহুবচন ও ভদ্র রূপ']
      ]
    },
    {
      title: '২. Futur I-এর ৪টি আসল অর্থ (শুধু ভবিষ্যৎ নয়!)',
      headers: ['ব্যবহার (Funktion)', 'জার্মান উদাহরণ', 'প্রকৃত অর্থ (বাংলায়)'],
      rows: [
        [
          'পরিকল্পনা / সংকল্প (Plan)',
          'Ich werde nächstes Jahr in Berlin arbeiten.',
          'আমি আগামী বছর বার্লিনে কাজ করব (দৃঢ় পরিকল্পনা)।'
        ],
        [
          'প্রতিশ্রুতি (Versprechen)',
          'Ich werde dir das Buch morgen zurückgeben.',
          'আমি তোমাকে বইটি কাল অবশ্যই ফেরত দেব (কথা দিচ্ছি)।'
        ],
        [
          'ভবিষ্যদ্বাণী (Prognose)',
          'Es wird am Wochenende sicher regnen.',
          'সপ্তাহান্তে নিশ্চয়ই বৃষ্টি হবে।'
        ],
        [
          'বর্তমান অনুমান (Vermutung — wohl)',
          'Wo ist Tim? — Er wird wohl noch schlafen.',
          'টিম এখন কোথায়? — ও সম্ভবত এখনো ঘুমাচ্ছে! (বর্তমান সময়!)'
        ]
      ]
    },
    {
      title: '৩. „werden“ কি Futur I নাকি সাধারণ „হওয়া“? + ডাবল ইনফিনিটিভ',
      headers: ['বাক্য', 'ধরন', 'ব্যাখ্যা'],
      rows: [
        [
          'Das Wetter wird heute schön.',
          'Präsens (অবস্থা বদল = হওয়া)',
          'শেষে কোনো Infinitiv Verb নেই, তাই এটি Futur I নয়!'
        ],
        [
          'Das Wetter wird heute schön bleiben.',
          'Futur I (ভবিষ্যৎ / অনুমান)',
          'শেষে Infinitiv „bleiben“ আছে, তাই এটি Futur I!'
        ],
        [
          'Ich werde morgen nicht kommen können.',
          'Futur I + Modalverb',
          'একদম শেষে মূল Infinitiv („kommen“) + Modal Infinitiv („können“)!'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Infinitiv / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (পরিকল্পনা)',
          'Nach dem B1-Kurs',
          'werde',
          'ich mich um eine Ausbildung',
          'bewerben.'
        ],
        [
          'হ্যাঁ-বোধক (বর্তমান অনুমান)',
          'Lukas',
          'wird',
          'wohl noch in einer langen Besprechung',
          'sitzen.'
        ],
        [
          'না-বোধক (Modalverb সহ)',
          'Wegen der Arbeit',
          'werde',
          'ich heute Abend leider nicht mitkommen',
          'können.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Wirst)',
          '∅ (Ja/Nein-Frage)',
          'Wirst',
          'du im Sommer nach Süddeutschland',
          'reisen?'
        ],
        [
          'W-প্রশ্ন (Wann + wird)',
          'Wann',
          'wird',
          'die neue App endlich verfügbar',
          'sein?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. গোল্ডেন Satzklammer সূত্র: `werden` (কনজুগেটেড) থাকবে Pos 2-এ, আর মূল ক্রিয়ার অপরিবর্তিত `Infinitiv` রূপটি যাবে একদম বাক্যের শেষে (`... werden ... [Infinitiv]`)—বিভাজ্য ক্রিয়াও এখানে একসাথে জোড়া লেগে শেষে বসবে (`teilnehmen`, `ankommen`, `anrufen`)!',
    '২. Nebensatz-এ `werden`-এর অবস্থান: `weil / dass / wenn`-বাক্যে কনজুগেটেড `werden` চলে যাবে মূল Infinitiv-এরও পরে একদম শেষে (`..., dass er bald kommen wird.`)।',
    '৩. `werden` + `wohl / bestimmt` = বর্তমান অনুমান: পরীক্ষার টেক্সট বা অডিওতে `Er wird wohl krank sein` দেখলে বুঝবে বক্তা বর্তমান অবস্থার কথা অনুমান করছে ("সে সম্ভবত এখন অসুস্থ")।',
    '৪. `wollen` vs `werden` ইংরেজি ফাঁদ: ইংরেজিতে "I will help you" মানে ইচ্ছা/প্রতিশ্রুতি, কিন্তু জার্মানে প্রশ্ন করার সময় "Willst du mir helfen?" মানে "তুমি কি আমাকে সাহায্য করতে **চাও**?" আর "Wirst du mir helfen?" মানে "তুমি কি আমাকে সাহায্য **করবে**?"—দুটো এক নয়!'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (`er/sie/es`-এ „werdet“ বা `du`-তে „wirdst“ লেখা): শিক্ষার্থীরা নিয়মিত নিয়ম ভেবে লেখে: ❌ "Mein Bruder werdet bald Arzt werden." সঠিক রূপ: ✅ "Mein Bruder **wird** bald Arzt werden." (আর `ihr`-এ কেবল `werdet` হয়!)।',
    'ভুলের এক্স-রে ২ (`werden`-এর সাথে `zu` বা `Partizip II` ব্যবহার): ❌ "Ich werde morgen nach Berlin zu fahren." অথবা ❌ "Ich werde morgen nach Berlin gefahren." কেন ভুল: Futur I-এ কখনোই `zu` বা `ge-` (Partizip II) বসে না—সবসময় পরিষ্কার Infinitiv বসে! সঠিক রূপ: ✅ "Ich werde morgen nach Berlin fahren."',
    'ভুলের এক্স-রে ৩ (`würde` ও `wird`-এর মধ্যে তালগোল): অনেকেই `wird`-কে `würde` ভেবে বসে! মনে রাখো: `wird` = বাস্তব ভবিষ্যৎ বা বর্তমান অনুমান (Indikativ); `würde` = অবাস্তব কল্পনা বা ভদ্র অনুরোধ (Konjunktiv II)।',
    'Goethe B1 Lesen/Hören ফাঁদ (`wohl` দিয়ে বর্তমানের অনুমান): অডিওতে শোনা গেল "Der Chef ist nicht da. Er wird wohl schon beim Kunden sein." পরীক্ষায় প্রশ্ন এল: "Wo ist der Chef wahrscheinlich gerade?" উত্তর হবে "Beim Kunden" (বর্তমানেই সেখানে আছেন!), ভবিষ্যতের কথা ভেবে বিভ্রান্ত হবে না।'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Nach meinem erfolgreichen B1-Abschluss werde ich mich direkt um eine Ausbildung zum Fachinformatiker bewerben.',
      pronunciationBn: 'নাখ মাইনেম এয়ারফোলগ্রাইখেন বি-আইন্স-আবশ্লুস ভেয়ার্ডে ইখ মিখ ডিরেক্ট উম আইনে আউসবিল্ডুং সুম ফাখইনফরমাটিকার বেভ্যার্বেন।',
      meaningEn: 'After my successful B1 graduation, I will apply directly for an apprenticeship as an IT specialist.',
      meaningBn: 'সফলভাবে আমার বি১ পাস করার পর আমি সরাসরি ফাখইনফরমাটিকার হিসেবে একটি আউসবিল্ডুংয়ের জন্য আবেদন করব।',
      kind: 'affirmative',
      noteBn: 'ভবিষ্যতের দৃঢ় পরিকল্পনা! "werde" Pos 2-এ এবং মূল ক্রিয়া "bewerben" একদম শেষে বসেছে।',
      positionGrid: {
        pos1: 'Nach meinem erfolgreichen B1-Abschluss',
        pos2: 'werde',
        pos3: 'ich mich direkt um eine Ausbildung zum Fachinformatiker',
        ende: 'bewerben.'
      }
    },
    {
      german: 'Ich verspreche dir fest, dass ich dir morgen früh sofort bei der wichtigen Präsentation helfen werde.',
      pronunciationBn: 'ইখ ফেয়ারশ্প্রেখে ডিয়ার ফেস্ট, দাস ইখ ডিয়ার মরগেন ফ্র্যু জোফর্ট বাই ডেয়ার ভিখটিগেন প্রেজেন্টাটসিওন হেল্ফেন ভেয়ার্ডে।',
      meaningEn: 'I firmly promise you that I will help you immediately tomorrow morning with the important presentation.',
      meaningBn: 'আমি তোমাকে দৃঢ়ভাবে কথা দিচ্ছি যে আমি আগামীকাল সকালেই গুরুত্বপূর্ণ প্রেজেন্টেশনটিতে তোমাকে সাহায্য করব।',
      kind: 'affirmative',
      noteBn: 'প্রতিশ্রুতিমূলক বাক্য, আর "dass"-বাক্যে Infinitiv ("helfen")-এর পরে একদম শেষে "werde" বসেছে!',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'verspreche',
        pos3: 'dir fest,',
        ende: 'dass ich dir morgen früh ... helfen werde.'
      }
    },
    {
      german: 'Lukas antwortet nicht am Telefon; er wird wohl noch in einer langen Projektbesprechung sitzen.',
      pronunciationBn: 'লুকাস আন্টভর্টেট নিখট আম টেলিফোন; এয়ার ভিয়ার্ড ভোল নখ ইন আইনার লাঙ্গেন প্রোইয়্যেক্টবেশ্প্রেখুং জিটসেন।',
      meaningEn: 'Lukas is not answering the phone; he is probably still sitting in a long project meeting.',
      meaningBn: 'লুকাস ফোনের উত্তর দিচ্ছে না; সে সম্ভবত এখনো একটি দীর্ঘ প্রজেক্ট মিটিংয়ে বসে আছে।',
      kind: 'affirmative',
      noteBn: '💎 বর্তমান অনুমান (Vermutung)! এখানে ভবিষ্যৎ নয়, "এই মুহূর্তে সে কী করছে" তার যুক্তিসঙ্গত অনুমান করা হয়েছে ("wird wohl ... sitzen")।',
      positionGrid: {
        pos1: 'Lukas antwortet ...; er',
        pos2: 'wird',
        pos3: 'wohl noch in einer langen Projektbesprechung',
        ende: 'sitzen.'
      }
    },
    {
      german: 'Mit dieser neuen Lernstrategie wirst du die schwierigen Grammatikregeln viel schneller verstehen können.',
      pronunciationBn: 'মিট ডিজার নয়েইন ল্যার্নশ্ট্রাটেগি ভিয়ার্স্ট দু ডি শ্ভিরিগেন গ্রামাটিকরেগেল্ন ফিল শ্নেলার ফেয়ারশ্টেয়েন ক্যোনেন।',
      meaningEn: 'With this new learning strategy, you will be able to understand the difficult grammar rules much faster.',
      meaningBn: 'এই নতুন শেখার কৌশলের মাধ্যমে তুমি কঠিন ব্যাকরণের নিয়মগুলো অনেক দ্রুত বুঝতে পারবে।',
      kind: 'affirmative',
      noteBn: '"du wirst" + শেষে ডাবল ইনফিনিটিভ ("verstehen können") — ভবিষ্যদ্বাণী ও সক্ষমতার চমৎকার B1 সমন্বয়!',
      positionGrid: {
        pos1: 'Mit dieser neuen Lernstrategie',
        pos2: 'wirst',
        pos3: 'du die schwierigen Grammatikregeln viel schneller',
        ende: 'verstehen können.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Ich werde diesen ärgerlichen Flüchtigkeitsfehler bei der nächsten Prüfung bestimmt nicht noch einmal machen.',
      pronunciationBn: 'ইখ ভেয়ার্ডে ডিজেন এয়ারগার্লিখেন ফ্ল্যুখটিখকাইটসফেলার বাই ডেয়ার নেখ্সটেন প্রুফুং বেশ্টিম্ট নিখট নখ আইনমাল মাখেন।',
      meaningEn: 'I will definitely not make this annoying careless mistake again in the next exam.',
      meaningBn: 'পরবর্তী পরীক্ষায় আমি এই বিরক্তিকর অসাবধানতাবশত ভুলটি নিশ্চয়ই আর কখনো করব না।',
      kind: 'negative',
      noteBn: 'দৃঢ় সংকল্প ("bestimmt nicht noch einmal") — মূল Infinitiv "machen"-এর আগে "nicht" বসেছে।',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'werde',
        pos3: 'diesen ärgerlichen Flüchtigkeitsfehler ... bestimmt nicht noch einmal',
        ende: 'machen.'
      }
    },
    {
      german: 'Bei diesem starken Schneesturm wird heute Nachmittag wohl kein Regionalzug pünktlich in Berlin ankommen.',
      pronunciationBn: 'বাই ডিজেম শ্টার্কেন শ্নেশ্টুর্ম ভিয়ার্ড হয়েটে নাখমিটাগ ভোল কাইন রেগিওনালসুগ প্যুঙ্কটলিখ ইন বার্লিন আনকমেন।',
      meaningEn: 'In this heavy snowstorm, no regional train will probably arrive on time in Berlin this afternoon.',
      meaningBn: 'এই প্রবল তুষারঝড়ের মধ্যে আজ বিকেলে সম্ভবত কোনো আঞ্চলিক ট্রেনই সময়মতো বার্লিনে পৌঁছাবে না।',
      kind: 'negative',
      noteBn: 'বিভাজ্য ক্রিয়া "ankommen" Futur I-এ ভেঙে যায় না—পুরোটা একসাথে শেষে বসে!',
      positionGrid: {
        pos1: 'Bei diesem starken Schneesturm',
        pos2: 'wird',
        pos3: 'heute Nachmittag wohl kein Regionalzug pünktlich in Berlin',
        ende: 'ankommen.'
      }
    },
    {
      german: 'Wir verschieben den Start der Webseite auf Montag, weil der Techniker das Problem heute nicht mehr lösen wird.',
      pronunciationBn: 'ভিয়ার ফেয়ারশিবেন ডেন শ্টার্ট ডেয়ার ওয়েবজাইটে আউফ মোন্টাগ, ভাইল ডেয়ার টেকনিকার দাস প্রবলেম হয়েটে নিখট মেয়ার ল্যোজেন ভিয়ার্ড।',
      meaningEn: 'We are postponing the launch of the website until Monday because the technician will no longer solve the problem today.',
      meaningBn: 'আমরা ওয়েবসাইটের উদ্বোধন সোমবার পর্যন্ত পিছিয়ে দিচ্ছি, কারণ টেকনিশিয়ান আজ আর সমস্যাটি সমাধান করবেন না।',
      kind: 'negative',
      noteBn: '"weil"-অংশে Futur I থাকায় কনজুগেটেড "wird" বসেছে Infinitiv "lösen"-এরও পরে একদম শেষে!',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'verschieben',
        pos3: 'den Start der Webseite auf Montag,',
        ende: 'weil der Techniker das Problem heute nicht mehr lösen wird.'
      }
    },
    {
      german: 'Wegen der vielen Überstunden im Büro werde ich heute Abend leider nicht mit euch ins Restaurant gehen können.',
      pronunciationBn: 'ভেগেন ডেয়ার ফিলেন উবারশ্টুন্ডেন ইম ব্যুরো ভেয়ার্ডে ইখ হয়েটে আবেন্ট লাইডার নিখট মিট অয়খ ইন্স রেস্টুরান্ট গেয়েন ক্যোনেন।',
      meaningEn: 'Because of the many overtime hours at the office, I will unfortunately not be able to go to the restaurant with you tonight.',
      meaningBn: 'অফিসে অনেক ওভারটাইমের কারণে আজ সন্ধ্যায় দুর্ভাগ্যবশত আমি তোমাদের সাথে রেস্টুরেন্টে যেতে পারব না।',
      kind: 'negative',
      noteBn: 'ভদ্রভাবে দাওয়াত প্রত্যাখ্যান করার দারুণ B1 বাক্য ("werde ... nicht ... gehen können")!',
      positionGrid: {
        pos1: 'Wegen der vielen Überstunden im Büro',
        pos2: 'werde',
        pos3: 'ich heute Abend leider nicht mit euch ins Restaurant',
        ende: 'gehen können.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Wirst du im nächsten Sommer endlich deine lang geplante Zugreise durch Süddeutschland machen?',
      pronunciationBn: 'ভিয়ার্স্ট দু ইম নেখ্সটেন জমার এন্ডলিখ ডাইনে লাং গেপ্লান্টে সুগরাইজে ডুর্খ জ্যুডডয়েশলান্ড মাখেন?',
      meaningEn: 'Will you finally take your long-planned train trip through southern Germany next summer?',
      meaningBn: 'আগামী গ্রীষ্মে তুমি কি অবশেষে দক্ষিণ জার্মানি জুড়ে তোমার দীর্ঘ পরিকল্পিত ট্রেন ভ্রমণটি করবে?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে "Wirst" (du-রূপ, `d` ছাড়া!) একদম শুরুতে এবং "machen" শেষে বসেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Wirst',
        pos3: 'du im nächsten Sommer endlich deine lang geplante Zugreise durch Süddeutschland',
        ende: 'machen?'
      }
    },
    {
      german: 'Werden die Wohnungsmieten in den deutschen Großstädten auch in den nächsten Jahren noch weiter steigen?',
      pronunciationBn: 'ভেয়ার্ডেন ডি ভোনুংসমিটেন ইন ডেন ডয়েশেন গ্রোসশ্টেটেন আউখ ইন ডেন নেখ্সটেন ইয়ারেন নখ ভাইটার শ্টাইগেন?',
      meaningEn: 'Will apartment rents in major German cities continue to rise even more in the coming years?',
      meaningBn: 'জার্মানির বড় শহরগুলোতে বাসাভাড়া কি আগামী বছরগুলোতেও আরও বাড়তে থাকবে?',
      kind: 'yesNoQuestion',
      noteBn: 'Plural Subject ("die Wohnungsmieten") -> "Werden ... steigen?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Werden',
        pos3: 'die Wohnungsmieten in den deutschen Großstädten ... noch weiter',
        ende: 'steigen?'
      }
    },
    {
      german: 'Wird unsere Teamleiterin um diese späte Uhrzeit wohl immer noch konzentriert im Büro arbeiten?',
      pronunciationBn: 'ভিয়ার্ড উনজেরে টিমলাইটেরিন উম ডিজে শ্পেটে উরসাইট ভোল ইমার নখ কনসেন্ট্রিয়ার্ট ইম ব্যুরো আরবাইটেন?',
      meaningEn: 'Could our team leader probably still be working with focus in the office at this late hour?',
      meaningBn: 'এত রাতেও কি আমাদের টিম লিডার সম্ভবত এখনো মনোযোগ দিয়ে অফিসে কাজ করছেন?',
      kind: 'yesNoQuestion',
      noteBn: 'বর্তমান পরিস্থিতি নিয়ে অনুমানমূলক হ্যাঁ/না প্রশ্ন ("Wird ... wohl immer noch ... arbeiten?")!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Wird',
        pos3: 'unsere Teamleiterin um diese späte Uhrzeit wohl immer noch konzentriert im Büro',
        ende: 'arbeiten?'
      }
    },
    {
      german: 'Werdet ihr am Wochenende gemeinsam in der Bibliothek für die mündliche Prüfung am Montag üben?',
      pronunciationBn: 'ভেয়ার্ডেট ইয়ার আম ভোখেনএন্ডে গেমাইনজাম ইন ডেয়ার বিব্লিওটেক ফ্যুয়ার ডি ম্যুন্ডলিখে প্রুফুং আম মোন্টাগ উবেন?',
      meaningEn: 'Will you all practice together in the library on the weekend for the oral exam on Monday?',
      meaningBn: 'সোমবারের মৌখিক পরীক্ষার জন্য তোমরা কি সপ্তাহান্তে লাইব্রেরিতে একসাথে অনুশীলন করবে?',
      kind: 'yesNoQuestion',
      noteBn: 'খেয়াল করো: এখানে Subject "ihr", তাই "Werdet" বসেছে ("er/sie/es"-এ নয়!)।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Werdet',
        pos3: 'ihr am Wochenende gemeinsam in der Bibliothek für die Prüfung',
        ende: 'üben?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Wann wird die neue Version unserer Lern-App endlich für alle Teilnehmer kostenlos verfügbar sein?',
      pronunciationBn: 'ভান ভিয়ার্ড ডি নয়ে ভেয়ারজিওন উনজেরার ল্যার্ন-অ্যাপ এন্ডলিখ ফ্যুয়ার আলে টাইলনেমার কস্টেনলোস ফেয়ারফ্যুগবার জাইন?',
      meaningEn: 'When will the new version of our learning app finally be available free of charge for all participants?',
      meaningBn: 'আমাদের লার্নিং অ্যাপের নতুন সংস্করণটি অবশেষে কবে সব শিক্ষার্থীর জন্য বিনামূল্যে পাওয়া যাবে?',
      kind: 'wQuestion',
      noteBn: '"Wann" (Pos 1) + "wird" (Pos 2) + শেষে "sein?" (Futur I of sein)!',
      positionGrid: {
        pos1: 'Wann',
        pos2: 'wird',
        pos3: 'die neue Version unserer Lern-App endlich für alle Teilnehmer kostenlos verfügbar',
        ende: 'sein?'
      }
    },
    {
      german: 'Wie wirst du deinen Alltag neu organisieren, sobald deine Ausbildung im September in München beginnt?',
      pronunciationBn: 'ভি ভিয়ার্স্ট দু ডাইনেন আল্টাগ নয় অর্গানিজিরেন, জোবাল্ড ডাইনে আউসবিল্ডুং ইম জেপ্টেম্বার ইন ম্যুনশেন বেগিন্ট?',
      meaningEn: 'How will you reorganize your daily routine as soon as your apprenticeship begins in Munich in September?',
      meaningBn: 'সেপ্টেম্বরে মিউনিখে তোমার আউসবিল্ডুং শুরু হওয়ামাত্রই তুমি কীভাবে তোমার দৈনন্দিন রুটিন নতুন করে সাজাবে?',
      kind: 'wQuestion',
      noteBn: 'Futur I ("wirst ... organisieren") + সময়ের বাক্য "sobald ... beginnt" (Kap 9)-এর চমৎকার সংযোগ!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'wirst',
        pos3: 'du deinen Alltag neu',
        ende: 'organisieren, sobald deine Ausbildung ... beginnt?'
      }
    },
    {
      german: 'Welche neuen Aufgaben werden in der IT-Abteilung ab dem nächsten Monat auf mich zukommen?',
      pronunciationBn: 'ভেল্খে নয়েইন আউফগাবেন ভেয়ার্ডেন ইন ডেয়ার আই-টি-আবটাইলুং আব ডেম নেখ্সটেন মোনাট আউফ মিখ সুকমেন?',
      meaningEn: 'Which new tasks will come my way in the IT department starting next month?',
      meaningBn: 'আগামী মাস থেকে আইটি বিভাগে আমার সামনে কী কী নতুন দায়িত্ব আসবে?',
      kind: 'wQuestion',
      noteBn: 'বাগধারা "auf jemanden zukommen" (কারও সামনে আসা)—ভবিষ্যতের প্রশ্ন হিসেবে বিভাজ্য ক্রিয়া একসাথে শেষে বসেছে!',
      positionGrid: {
        pos1: 'Welche neuen Aufgaben',
        pos2: 'werden',
        pos3: 'in der IT-Abteilung ab dem nächsten Monat auf mich',
        ende: 'zukommen?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k12-01',
      type: 'fillBlank',
      promptBn: '„werden“-এর সঠিক ৩য় পুরুষ Singular রূপটি বেছে নাও (বানান সতর্কতা!):',
      promptDe: 'Mein Freund Lukas ___ im nächsten Herbst in Berlin Informatik studieren.',
      choices: ['wird', 'werdet', 'wirst', 'werde'],
      answer: 'wird',
      explanationBn:
        '"Mein Freund Lukas" হলো ৩য় পুরুষ singular (`er`), আর `er/sie/es`-এ `werden`-এর রূপ হলো "wird" (`werdet` হয় কেবল `ihr`-এ!)।',
      explanationEn:
        '"Mein Freund Lukas" is third-person singular ("er"), which takes the irregular form "wird" (never "werdet").'
    },
    {
      id: 'ex-b1-k12-02',
      type: 'fillBlank',
      promptBn: '„du“-এর সাথে „werden“-এর সঠিক রূপটি বসাও:',
      promptDe: 'Mit deiner konsequenten täglichen Übung ___ du die B1-Prüfung bestimmt problemlos bestehen.',
      choices: ['wirst', 'wirdst', 'werdest', 'wird'],
      answer: 'wirst',
      explanationBn:
        '"du"-এর সাথে `werden` বদলে হয়ে যায় "wirst" (`d` থাকে না!)।',
      explanationEn:
        'The second-person singular ("du") form of "werden" is "wirst" (dropping the "d").'
    },
    {
      id: 'ex-b1-k12-03',
      type: 'fillBlank',
      promptBn: 'Nebensatz („weil“) ও Subject „ich“ দেখে শূন্যস্থানে সঠিক রূপটি বেছে নাও:',
      promptDe: 'Ich spare jetzt jeden Monat Geld, weil ich nächstes Jahr eine große Reise machen ___.',
      choices: ['werde', 'wird', 'werden', 'würde'],
      answer: 'werde',
      explanationBn:
        '"weil"-অংশের Subject হলো "ich", তাই শেষে Infinitiv "machen"-এর পর বসবে "werde"। (`würde` হলো কল্পনা, এখানে বাস্তব পরিকল্পনা বোঝাচ্ছে)।',
      explanationEn:
        'The subject of the "weil" clause is "ich", so the matching future auxiliary at the very end is "werde".'
    },
    {
      id: 'ex-b1-k12-04',
      type: 'fillBlank',
      promptBn: 'বর্তমান অনুমান (Vermutung mit „wohl“) প্রকাশ করতে সঠিক Verb রূপ বেছে নাও:',
      promptDe: 'Wo bleibt denn unser Teamleiter? — Er ___ wohl noch im Stau stehen.',
      choices: ['wird', 'werdet', 'hat', 'ist'],
      answer: 'wird',
      explanationBn:
        'শেষে Infinitiv "stehen" আছে ("hat/ist" নয়!) এবং বর্তমান পরিস্থিতি নিয়ে অনুমান করা হচ্ছে—তাই Futur I ("wird wohl ... stehen") সঠিক!',
      explanationEn:
        'With the infinitive "stehen" at the end and "wohl" signaling an assumption about the present, Futur I ("wird") is required.'
    },
    {
      id: 'ex-b1-k12-05',
      type: 'transform',
      promptBn: 'Präsens থেকে Futur I রূপান্তর (বিভাজ্য ক্রিয়া „teilnehmen“ খেয়াল করো!):',
      promptDe: 'Präsens: „Im nächsten Monat nehme ich an einem intensiven B1-Kurs teil.“',
      choices: [
        'Im nächsten Monat werde ich an einem intensiven B1-Kurs teilnehmen.',
        'Im nächsten Monat werde ich an einem intensiven B1-Kurs nehme teil.',
        'Im nächsten Monat ich werde an einem intensiven B1-Kurs teilnehmen.',
        'Im nächsten Monat würde ich an einem intensiven B1-Kurs teilnehmen.'
      ],
      answer: 'Im nächsten Monat werde ich an einem intensiven B1-Kurs teilnehmen.',
      explanationBn:
        'Futur I-এ "werde" বসে Pos 2-এ (Inversion: `werde ich`), আর বিভাজ্য ক্রিয়াটি আর ভেঙে থাকে না—একসাথে "teilnehmen" হয়ে একদম শেষে বসে!',
      explanationEn:
        'In Futur I, "werde" takes Position 2 ("werde ich") and the separable verb reunites as an infinitive ("teilnehmen") at the very end.'
    },
    {
      id: 'ex-b1-k12-06',
      type: 'transform',
      promptBn: 'Error X-Ray (৩টি সাধারণ ভুল একসাথে ধরো!): নিচের ভুল বাক্যটির সঠিক Futur I রূপ কোনটি?',
      promptDe: 'ভুল বাক্য: „Mein Kollege werdet morgen leider nicht ins Büro zu kommen.“',
      choices: [
        'Mein Kollege wird morgen leider nicht ins Büro kommen.',
        'Mein Kollege werdet morgen leider nicht ins Büro kommen.',
        'Mein Kollege wird morgen leider nicht ins Büro zu kommen.',
        'Mein Kollege wird morgen leider nicht ins Büro gekommen.'
      ],
      answer: 'Mein Kollege wird morgen leider nicht ins Büro kommen.',
      explanationBn:
        'এখানে ২টি ভুল ছিল: ১) "Mein Kollege" (er) নেবে "wird" (`werdet` নয়!), ২) `werden`-এর সাথে কখনোই `zu` বা Partizip II (`gekommen`) বসে না—সরাসরি `kommen` বসবে!',
      explanationEn:
        'Option 1 corrects the third-person singular verb to "wird" and removes "zu", leaving the bare infinitive "kommen" at the end.'
    },
    {
      id: 'ex-b1-k12-07',
      type: 'transform',
      promptBn: 'Goethe B1 Lesen/Hören অনুমান-ফাঁদ: নিচের Futur I বাক্যটির আসল অর্থ কী?',
      promptDe: '„Die Ärztin ruft noch nicht zurück; sie wird wohl gerade einen Patienten untersuchen.“',
      choices: [
        'Ich vermute, dass die Ärztin genau jetzt einen Patienten untersucht.',
        'Die Ärztin wird erst nächste Woche einen Patienten untersuchen.',
        'Die Ärztin hat gestern den ganzen Tag Patienten untersucht.',
        'Die Ärztin möchte keinen Patienten mehr untersuchen.'
      ],
      answer: 'Ich vermute, dass die Ärztin genau jetzt einen Patienten untersucht.',
      explanationBn:
        '`wird + wohl + gerade + Infinitiv` এখানে ভবিষ্যৎ নয়, বরং বর্তমান মুহূর্ত নিয়ে অনুমান ("তিনি সম্ভবত ঠিক এখনই একজন রোগীকে দেখছেন") প্রকাশ করছে!',
      explanationEn:
        'Futur I combined with "wohl" and "gerade" expresses a likely assumption about what is happening right now, not the future.'
    },
    {
      id: 'ex-b1-k12-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে Inversion-সহ ভবিষ্যৎ পরিকল্পনার Futur I বাক্য গড়ো:',
      promptDe: '„আগামী বছর আমি জার্মানিতে একটি আউসবিল্ডুং শুরু করব।“',
      tokens: ['in', 'ich', 'Ausbildung', 'Nächstes', 'beginnen.', 'werde', 'eine', 'Deutschland', 'Jahr'],
      answer: 'Nächstes Jahr werde ich eine Ausbildung in Deutschland beginnen.',
      explanationBn:
        '"Nächstes Jahr" (Pos 1) -> "werde" (Pos 2) -> "ich" (Pos 3) -> "eine Ausbildung in Deutschland beginnen." (Infinitiv শেষে)।',
      explanationEn:
        '"Nächstes Jahr" in Position 1 triggers inversion ("werde ich"), with the infinitive "beginnen" at the end.'
    },
    {
      id: 'ex-b1-k12-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „wohl“ দিয়ে অনুমানমূলক Futur I বাক্য তৈরি করো:',
      promptDe: '„আবহাওয়ার কারণে আমাদের ট্রেনটি সম্ভবত দেরি করবে।“',
      tokens: ['haben.', 'wird', 'Wetters', 'Unser', 'des', 'Verspätung', 'wohl', 'Zug', 'wegen'],
      answer: 'Unser Zug wird wegen des Wetters wohl Verspätung haben.',
      explanationBn:
        '"Unser Zug" + "wird" + "wegen des Wetters wohl Verspätung" + "haben."।',
      explanationEn:
        '"Unser Zug" takes Position 1, "wird" takes Position 2, and the infinitive "haben" closes the sentence.'
    },
    {
      id: 'ex-b1-k12-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „dass“-Nebensatz-এর ভেতর Futur I বাক্য তৈরি করো („wird“ কোথায় বসবে?):',
      promptDe: '„আমি আশা করি যে আমার টিম এই প্রজেক্টটি শিগগিরই শেষ করবে।“',
      tokens: ['wird.', 'dass', 'hoffe,', 'dieses', 'Team', 'bald', 'Ich', 'Projekt', 'mein', 'beenden'],
      answer: 'Ich hoffe, dass mein Team dieses Projekt bald beenden wird.',
      explanationBn:
        '"Ich hoffe," + "dass mein Team dieses Projekt bald beenden wird." (Nebensatz-এ `wird` বসবে Infinitiv "beenden"-এরও পরে একদম শেষে!)।',
      explanationEn:
        'Inside the "dass" subordinate clause, the conjugated auxiliary "wird" moves to the very end after the infinitive "beenden".'
    }
  ]
}


export const b1Kapitel10_12: GrammarRule[] = [
  b1Kapitel10,
  b1Kapitel11,
  b1Kapitel12
]