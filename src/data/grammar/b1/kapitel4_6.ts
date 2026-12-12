import type { GrammarRule } from '../../../types/grammar'

const b1Kapitel4: GrammarRule = {
  id: 'b1-kap-04-infinitiv-ohne-statt-zu',
  level: 'B1',
  chapter: 'Kapitel 4',
  category: 'Satzbau & Syntax',
  titleDe: 'Infinitivkonstruktionen II: ohne ... zu, (an)statt ... zu & zu + Infinitiv',
  titleBn: 'ইনফিনিটিভের ৩ মহাস্তম্ভ: ohne ... zu, (an)statt ... zu এবং শুধু zu + Infinitiv',
  titleEn: 'Infinitive Constructions II: ohne ... zu, (an)statt ... zu, and zu + Infinitiv',
  formula:
    '১) শুধু zu + Infinitiv: [HS (Trigger-Verb / es ist + Adj / Nomen + haben)], ... + (nicht) zu + Infinitiv\n' +
    '২) ohne ... zu ("... না করেই"): [HS], ohne + ... + zu + Infinitiv  ||  Ohne + ... + zu + Infinitiv, Verb (Pos 2) + Subjekt ...\n' +
    '৩) (an)statt ... zu ("... করার বদলে"): [HS], (an)statt + ... + zu + Infinitiv  ||  (An)statt + ... + zu + Infinitiv, Verb (Pos 2) + Subjekt ...',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "একটি ক্রিয়া, অনেকগুলো সেতু":\n' +
    'Kapitel 3-এ তুমি দেখেছ, উদ্দেশ্য ("যাতে/জন্য") বোঝালে দুটি ক্রিয়াকে "um ... zu" দিয়ে জোড়া হয়। কিন্তু জার্মান ভাষায় শুধু উদ্দেশ্য নয়—বাক্যে আরও ৩টি বিখ্যাত জায়গায় একইভাবে ক্রিয়াকে "zu + Infinitiv"-এ পরিণত করা হয়:\n\n' +
    '১) শুধু „zu + Infinitiv“ (যখন প্রথম বাক্যটি দ্বিতীয় ক্রিয়ার জন্য দরজা খুলে দেয়):\n' +
    'ইংরেজিতে যেমন আমরা বলি "I try **to learn**" বা "It is important **to sleep**", জার্মানেও ঠিক তিনটি "ট্রিগার" থাকলে পরের ক্রিয়ায় শুধু `zu + Infinitiv` বসে (ভুলেও এখানে `um` বসাবে না!):\n' +
    '   • ক) কিছু বিশেষ Verb: versuchen (চেষ্টা করা), anfangen/beginnen (শুরু করা), aufhören (থামানো), vergessen (ভুলে যাওয়া), hoffen (আশা করা), planen/vorhaben (পরিকল্পনা করা), empfehlen/raten (পরামর্শ দেওয়া), verbieten/erlauben (নিষেধ/অনুমতি দেওয়া), helfen (সাহায্য করা)।\n' +
    '   • খ) „es ist / war + Adjektiv“: Es ist wichtig / leicht / schwer / sinnvoll / verboten / gesund, ... zu + Infinitiv.\n' +
    '   • গ) „Nomen + haben“: Ich habe Zeit / Lust / keine Angst / die Möglichkeit / das Ziel, ... zu + Infinitiv.\n' +
    '   • ⚠️ মনে রেখো ("um ... zu" বনাম শুধু "zu"): "Ich versuche, Deutsch **zu lernen**" (চেষ্টা করছি = শুধু zu) বনাম "Ich besuche einen Kurs, **um** Deutsch **zu lernen**" (কেন কোর্স করছি? উদ্দেশ্য = um ... zu)! অর্থাৎ প্রথম অংশে ট্রিগার থাকলে শুধু `zu`, আর আলাদা কাজের উদ্দেশ্য বোঝালে `um ... zu`!\n\n' +
    '২) „ohne ... zu + Infinitiv“ ("... না করেই / ছাড়াই"):\n' +
    'কাজটি করার পথে যা তুমি এড়িয়ে গেলে বা করলে না! যেমন: "সে কোনো কথা না বলেই চলে গেল" -> "Er ging weg, **ohne** ein Wort **zu sagen**."।\n' +
    '   • ⚠️ সাবধান (ভুলের জায়গা): `ohne`-এর ভেতরেই "না" অর্থটি লুকিয়ে আছে! তাই এর ভেতরে কখনোই `nicht` বা `kein` বসাবে না! বলতে হবে `ohne einen Fehler zu machen` (একটিও ভুল না করে), কখনোই `ohne keinen Fehler` নয়!\n\n' +
    '৩) „(an)statt ... zu + Infinitiv“ ("... করার পরিবর্তে / বদলে"):\n' +
    'দুটি কাজের মধ্যে একটি বেছে নিয়ে অন্যটি বাদ দেওয়া! `statt` এবং `anstatt` ১০০% সমার্থক (`anstatt` একটু বেশি জোরালো ও ফরমাল)। যেমন: "ঘুমানোর বদলে আমি পড়াশোনা করছি" -> "**Anstatt** zu schlafen, lerne ich."\n\n' +
    '🚫 "No-zu VIP ক্লাব" (কখন ভুলেও „zu“ বসবে না?):\n' +
    'Modalverben (können, müssen, dürfen, sollen, wollen, möchten), `werden` (Futur), এবং `sehen, hören, lassen, gehen, fahren, bleiben`-এর সাথে কখনোই `zu` বসে না! ("Ich muss lernen" — কখনোই "Ich muss zu lernen" নয়!)।\n\n' +
    '👥 ভিন্ন কর্তা হলে কী হবে? (B1 -> 90%+ Secret Weapon):\n' +
    '`um ... zu`-এর মতো `ohne ... zu` এবং `(an)statt ... zu`-ও কেবল দুই অংশে **একই কর্তা** থাকলেই বসে! কর্তা আলাদা হলে (যেমন: "আমি চলে গেলাম, অথচ সে টের পেল না") বসবে **`ohne dass`** অথবা **`(an)statt dass`** + Verb শেষে!\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Er hat das Dokument nicht gelesen und hat es unterschrieben."\n' +
    '• B1 (৯০%+ Elite): "Er hat das Dokument unterschrieben, ohne es vorher zu lesen." অথবা "Anstatt das Dokument vorher zu lesen, hat er es sofort unterschrieben."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen: প্রশ্নে থাকবে "Er kaufte das Gerät, **ohne** den Preis **zu prüfen**" — আর টেক্সটে লেখা থাকবে "Er prüfte den Preis **nicht** und kaufte das Gerät"! এই নেগেটিভ সিনোনিম বুঝতে পারলে Lesen-এ ভুল হবে না।\n' +
    '• Schreiben & Sprechen: পরামর্শ বা মতামত দিতে (Teil 2/3) বলো: "Es ist sehr sinnvoll, ... zu ..." এবং "Anstatt viel Geld auszugeben, könnten wir ..."—এতেই আপনার বাক্যগুলো নেটিভ জার্মানের মতো শোনাবে!',
  explanationEn:
    'Beyond purpose clauses ("um ... zu"), German uses "zu + Infinitiv" in three high-frequency B1 structures when both parts share the same subject (or the main clause object performs the action): (1) bare "zu + Infinitiv" after trigger verbs ("versuchen", "hoffen", "empfehlen", "vergessen"), "es ist + adjective" ("Es ist wichtig, ..."), and "noun + haben" ("Ich habe keine Zeit, ..."); (2) "ohne ... zu + Infinitiv" ("without doing something"); and (3) "(an)statt ... zu + Infinitiv" ("instead of doing something"). Crucially, "ohne" already carries negative meaning, so never add "nicht" or "kein" inside an "ohne ... zu" clause (say "ohne einen Fehler", never "ohne keinen Fehler"). Remember that modal verbs and verbs like "gehen", "lassen", "sehen", and "hören" never take "zu". If the subjects differ, replace "ohne ... zu" / "(an)statt ... zu" with "ohne dass" / "(an)statt dass".',
  tables: [
    {
      title: '১. চার ধরনের Infinitiv-বাক্যের পূর্ণাঙ্গ তুলনা (Kap 3 + Kap 4 মাস্টার ম্যাপ)',
      headers: ['কাঠামো', 'বাংলা অর্থ', 'কখন ব্যবহৃত হয়?', 'উদাহরণ'],
      rows: [
        [
          'শুধু ... zu + Infinitiv',
          '... করতে / করার',
          'Trigger-Verb / es ist + Adj / Nomen + haben-এর পর',
          'Ich habe vor, bald in Berlin zu arbeiten.'
        ],
        [
          'um ... zu + Infinitiv (Kap 3)',
          '... করার জন্য / উদ্দেশ্যে',
          'কাজের লক্ষ্য বা উদ্দেশ্য বোঝাতে (Wozu?)',
          'Ich lerne Deutsch, um in Berlin zu arbeiten.'
        ],
        [
          'ohne ... zu + Infinitiv',
          '... না করেই / ছাড়াই',
          'কোনো কাজ না করেই অন্য কাজ ঘটলে',
          'Er ging weg, ohne sich zu verabschieden.'
        ],
        [
          '(an)statt ... zu + Infinitiv',
          '... করার বদলে / পরিবর্তে',
          'একটি কাজের বদলে অন্য কাজ করলে',
          'Anstatt zu schlafen, programmiert er weiter.'
        ]
      ]
    },
    {
      title: '২. „zu“ বসবে নাকি বসবে না? (VIP No-zu ক্লাব vs zu-ট্রিগার)',
      headers: ['„zu + Infinitiv“ বসে (✅)', 'কখনোই „zu“ বসে না (❌ No-zu VIP)'],
      rows: [
        [
          'versuchen, hoffen, planen, vorhaben, anfangen',
          'Modalverben: können, müssen, dürfen, sollen, wollen, möchten'
        ],
        [
          'vergessen, aufhören, empfehlen, raten, versprechen',
          'Futur-Hilfsverb: werden ("Es wird bald regnen.")'
        ],
        [
          'es ist wichtig / schwer / leicht / möglich / sinnvoll',
          'গতি/ইন্দ্রিয় ক্রিয়া: gehen, fahren, kommen, bleiben, sehen, hören, lassen'
        ],
        [
          'Zeit / Lust / Angst / die Chance / das Ziel + haben',
          'উদাহরণ তুলনা: "Ich gehe einkaufen." vs "Ich habe vor einzukaufen."'
        ]
      ]
    },
    {
      title: '৩. একই কর্তা vs ভিন্ন কর্তা + দ্বৈত নঞর্থকের ফাঁদ',
      headers: ['অর্থ', 'একই কর্তা (Infinitivsatz)', 'ভিন্ন কর্তা (Nebensatz mit dass)', 'সাবধানতা'],
      rows: [
        [
          'না করেই',
          'Er geht, ohne ein Wort zu sagen.',
          'Er geht, ohne dass ich es merke.',
          'কখনোই "ohne kein Wort" বা "ohne nicht zu sagen" লিখবে না!'
        ],
        [
          'পরিবর্তে',
          'Sie liest, anstatt fernzusehen.',
          'Sie liest, anstatt dass er ihr hilft.',
          'ভিন্ন কর্তা হলে Verb কনজুগেট হয়ে একদম শেষে বসে।'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Infinitivsatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (ohne Vorfeld)',
          'Ohne lange nachzudenken,',
          'unterschrieb',
          'er sofort',
          'den Vertrag.'
        ],
        [
          'হ্যাঁ-বোধক (es ist + Adj)',
          'Es',
          'ist',
          'sehr sinnvoll,',
          'jeden Tag dreißig Minuten zu lesen.'
        ],
        [
          'না-বোধক (keine Zeit + zu)',
          'Ich',
          'habe',
          'heute keine Zeit,',
          'mit dir ins Kino zu gehen.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (anstatt)',
          '∅ (Ja/Nein-Frage)',
          'Lernst',
          'du heute,',
          'anstatt den ganzen Abend zu zocken?'
        ],
        [
          'W-প্রশ্ন (ohne ... zu)',
          'Wie',
          'konnte',
          'er das lösen,',
          'ohne jemanden um Hilfe zu bitten?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. „um“ কখন বাদ পড়বে? যদি মূল বাক্যে আগেই „versuchen, hoffen, planen, vorhaben, empfehlen, es ist wichtig, Zeit haben“ থাকে, তবে পরের অংশে শুধু „zu + Infinitiv“ বসবে—ভুলেও „um“ যোগ করবে না! ("Ich versuche, pünktlich zu kommen", কখনোই "um pünktlich zu kommen" নয়)।',
    '২. „ohne“-এর ভেতরে „ein/etwas/jemand“ ব্যবহার: যেহেতু "ohne" নিজেই নেগেটিভ, তাই এর ভেতরে "kein/nichts/niemand" নয়—বরং পজিটিভ শব্দ বসে! যেমন: "ohne einen Fehler" (একটিও ভুল না করে), "ohne etwas zu sagen" (কিছু না বলেই), "ohne jemanden zu fragen" (কাউকে জিজ্ঞেস না করেই)।',
    '৩. জিপার নিয়ম এখানেও প্রযোজ্য! বিভাজ্য ক্রিয়া হলে `zu` মাঝখানে ঢুকবে: `ohne nachzudenken`, `anstatt fernzusehen`, `es ist wichtig, früh aufzustehen`।',
    '৪. Vorfeld-এ `Ohne ... zu` বা `Anstatt ... zu` বসালে কমার ঠিক পরেই Verb Pos 2-এ আসবে (Verb-Komma-Verb সূত্র)! এটি B1 Schreiben-এ দারুণ বৈচিত্র্য আনে।',
    '৫. কমা নিয়ম: `ohne ... zu` এবং `(an)statt ... zu`-এর আগে অবশ্যই কমা বসবে। আর সাধারণ `zu + Infinitiv`-এর সাথে একাধিক শব্দ থাকলে (যেমন: `Es ist gut, viel Wasser zu trinken.`) কমা দেওয়া সবচেয়ে নিরাপদ ও প্রমিত।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (ডাবল নেগেটিভ ফাঁদ — "ohne ... kein / nicht"): শিক্ষার্থীরা বাংলা অনুবাদ ("কোনো ভুল না করেই") করতে গিয়ে লেখে: "Er hat den Text ohne keinen Fehler zu machen geschrieben." অথবা "ohne nicht zu fragen"। কেন ভুল: "ohne" নিজেই নঞর্থক! দুটি নেগেটিভ মিলে অর্থ নষ্ট হয়। সঠিক রূপ: "Er hat den Text geschrieben, ohne einen Fehler zu machen." এবং "ohne zu fragen"।',
    'ভুলের এক্স-রে ২ (অকারণে "um" ঢুকিয়ে দেওয়া): "Ich habe vergessen, um das Fenster zu schließen." কেন ভুল: "vergessen" নিজের সাথে সরাসরি `zu + Infinitiv` নেয়, `um` নয় (এখানে কোনো উদ্দেশ্য নেই)! সঠিক রূপ: "Ich habe vergessen, das Fenster zu schließen."',
    'ভুলের এক্স-রে ৩ (No-zu VIP ক্রিয়ায় `zu` লাগানো): "Wir müssen heute noch viel zu arbeiten." অথবা "Ich gehe heute zu einkaufen." কেন ভুল: `müssen` এবং `gehen`-এর সাথে কখনোই `zu` বসে না! সঠিক রূপ: "Wir müssen heute noch viel arbeiten." এবং "Ich gehe heute einkaufen."',
    'ভুলের এক্স-রে ৪ (ভিন্ন কর্তায় `ohne ... zu` ব্যবহার): "Ich bin weggegangen, ohne mein Chef zu merken." কেন ভুল: "আমি" চলে গেলাম আর "বস" টের পেল—দুজন ভিন্ন মানুষ! সঠিক রূপ: "Ich bin weggegangen, ohne dass mein Chef es gemerkt hat."'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Es ist für jede Bewerbung sehr wichtig, alle Zeugnisse rechtzeitig und vollständig einzureichen.',
      pronunciationBn: 'এস ইস্ট ফ্যুয়ার ইয়েডে বেভ্যার্বুং জেয়ার ভিখটিখ, আলে সয়গনিসে রেখটসাইটিখ উন্ড ফলশ্টেন্ডিখ আইনসুরাইখেন।',
      meaningEn: 'It is very important for every application to submit all certificates on time and completely.',
      meaningBn: 'প্রতিটি চাকরির আবেদনের জন্যই সব সার্টিফিকেট সময়মতো ও সম্পূর্ণভাবে জমা দেওয়া অত্যন্ত গুরুত্বপূর্ণ।',
      kind: 'affirmative',
      noteBn: '"Es ist ... wichtig" একটি clássico B1 ট্রিগার! আর "einreichen" বিভাজ্য ক্রিয়া হওয়ায় "zu" ভেতরে ঢুকে "einzureichen" হয়েছে।',
      positionGrid: {
        pos1: 'Es',
        pos2: 'ist',
        pos3: 'für jede Bewerbung sehr wichtig,',
        ende: 'alle Zeugnisse rechtzeitig und vollständig einzureichen.'
      }
    },
    {
      german: 'Ohne lange nachzudenken, akzeptierte der junge Softwareentwickler das interessante Jobangebot aus Hamburg.',
      pronunciationBn: 'ওনে লাঙ্গে নাখসুডেঙ্কেন, আকসেপ্টিয়ার্টে ডেয়ার ইয়ুঙ্গে সফটওয়্যারএন্টভিকলার দাস ইন্টেরেসান্তে জবআনগেবোট আউস হামবুর্গ।',
      meaningEn: 'Without thinking for long, the young software developer accepted the interesting job offer from Hamburg.',
      meaningBn: 'বেশি সময় চিন্তা না করেই তরুণ সফটওয়্যার ডেভেলপার হামবুর্গের আকর্ষণীয় চাকরির প্রস্তাবটি গ্রহণ করলেন।',
      kind: 'affirmative',
      noteBn: 'বাক্যের শুরুতে "Ohne lange nachzudenken," (Pos 1 — জিপার ক্রিয়া nachdenken!) এবং কমার পরপরই Verb "akzeptierte" (Pos 2)!',
      positionGrid: {
        pos1: 'Ohne lange nachzudenken,',
        pos2: 'akzeptierte',
        pos3: 'der junge Softwareentwickler das interessante Jobangebot',
        ende: 'aus Hamburg.'
      }
    },
    {
      german: 'Lukas fragte sofort seine erfahrene Teamleiterin, anstatt stundenlang alleine nach dem Fehler zu suchen.',
      pronunciationBn: 'লুকাস ফ্রাগটে জোফর্ট জাইনে এয়ারফারেনে টিমলাইটেরিন, আনশ্টাট শ্টুন্ডেনলাং আলাইনে নাখ ডেম ফেলার সু জুখেন।',
      meaningEn: 'Lukas asked his experienced team leader immediately instead of searching for the bug alone for hours.',
      meaningBn: 'ঘণ্টার পর ঘণ্টা একা বাগ খোঁজার পরিবর্তে লুকাস সাথে সাথে তার অভিজ্ঞ টিম লিডারকে জিজ্ঞেস করল।',
      kind: 'affirmative',
      noteBn: 'অফিস ও আইটি জীবনের দারুণ বাস্তব উদাহরণ! "anstatt ... zu suchen" দিয়ে সুন্দর বৈপরীত্য দেখানো হয়েছে।',
      positionGrid: {
        pos1: 'Lukas',
        pos2: 'fragte',
        pos3: 'sofort seine erfahrene Teamleiterin,',
        ende: 'anstatt stundenlang alleine nach dem Fehler zu suchen.'
      }
    },
    {
      german: 'Mein Ausbilder hat mir empfohlen, jeden Tag mindestens dreißig Minuten lang Fachvokabeln zu wiederholen.',
      pronunciationBn: 'মাইন আউসবিল্ডার হাট মিয়ার এম্পফোলেন, ইয়েডেন টাগ মিন্ডেস্টেন্স ড্রাইসিখ মিনুটেন লাং ফাখভোকাবেল্ন সু ভিডারহোলেন।',
      meaningEn: 'My instructor recommended that I review technical vocabulary for at least thirty minutes every day.',
      meaningBn: 'আমার প্রশিক্ষক আমাকে প্রতিদিন অন্তত ত্রিশ মিনিট করে টেকনিক্যাল শব্দভাণ্ডার রিভিশন দেওয়ার পরামর্শ দিয়েছেন।',
      kind: 'affirmative',
      noteBn: '"empfehlen" (পরামর্শ দেওয়া) + Dativ ("mir") থাকলে সরাসরি "zu + Infinitiv" বসে। আর "wiederholen" এখানে অবিভাজ্য, তাই "zu wiederholen"।',
      positionGrid: {
        pos1: 'Mein Ausbilder',
        pos2: 'hat',
        pos3: 'mir',
        ende: 'empfohlen, jeden Tag ... Fachvokabeln zu wiederholen.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Ich habe heute Abend leider keine Zeit, die neue Software auf meinem Laptop zu installieren.',
      pronunciationBn: 'ইখ হাবে হয়েটে আবেন্ট লাইডার কাইনে সাইট, ডি নয়ে সফটওয়্যার আউফ মাইনেম ল্যাপটপ সু ইনস্টালিয়েরেন।',
      meaningEn: 'Unfortunately, I have no time this evening to install the new software on my laptop.',
      meaningBn: 'আজ সন্ধ্যায় দুর্ভাগ্যবশত আমার ল্যাপটপে নতুন সফটওয়্যারটি ইনস্টল করার সময় নেই।',
      kind: 'negative',
      noteBn: '"keine Zeit haben" ট্রিগার থাকায় সরাসরি "zu installieren" বসেছে (কোনো "um" লাগেনি!)।',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'habe',
        pos3: 'heute Abend leider keine Zeit,',
        ende: 'die neue Software auf meinem Laptop zu installieren.'
      }
    },
    {
      german: 'Man darf keinen Arbeitsvertrag unterschreiben, ohne jede einzelne Seite zuvor sorgfältig zu lesen.',
      pronunciationBn: 'মান ডার্ফ কাইনেন আরবাইটসফেয়ারট্রাগ উন্টারশ্রাইবেন, ওনে ইয়েডে আইনসেল্নে জাইটে সুফোর জর্গফেল্টিখ সু লেজেন।',
      meaningEn: 'One must not sign an employment contract without carefully reading every single page beforehand.',
      meaningBn: 'আগে থেকে প্রতিটি পাতা মনোযোগ দিয়ে না পড়েই কারও চাকরির চুক্তিপত্রে স্বাক্ষর করা উচিত নয়।',
      kind: 'negative',
      noteBn: 'মূল বাক্যে "keinen" আছে, কিন্তু "ohne"-অংশে পজিটিভ "jede einzelne Seite" আছে (কারণ "ohne"-এ দ্বিতীয় নেগেটিভ বসে না!)।',
      positionGrid: {
        pos1: 'Man',
        pos2: 'darf',
        pos3: 'keinen Arbeitsvertrag',
        ende: 'unterschreiben, ohne jede einzelne Seite ... zu lesen.'
      }
    },
    {
      german: 'Der Azubi hat es gestern leider nicht geschafft, den langen Fehlerbericht rechtzeitig fertigzustellen.',
      pronunciationBn: 'ডেয়ার আজুবি হাট এস গেস্টার্ন লাইডার নিখট গেশাফট, ডেন লাঙ্গেন ফেলারবেরিখট রেখটসাইটিখ ফের্টিখসুশ্টেলেন।',
      meaningEn: 'Unfortunately, the trainee did not manage to finish the long error report on time yesterday.',
      meaningBn: 'শিক্ষানবিশ গতকাল দুর্ভাগ্যবশত দীর্ঘ এরর রিপোর্টটি সময়মতো শেষ করতে পারেননি।',
      kind: 'negative',
      noteBn: '"nicht schaffen" + "zu + Infinitiv"! আর "fertigstellen" বিভাজ্য ক্রিয়া হওয়ায় হয়েছে "fertigzustellen"।',
      positionGrid: {
        pos1: 'Der Azubi',
        pos2: 'hat',
        pos3: 'es gestern leider nicht',
        ende: 'geschafft, den langen Fehlerbericht ... fertigzustellen.'
      }
    },
    {
      german: 'Es ist nicht sinnvoll, deutsche Wörter nur isoliert zu lernen, anstatt sie direkt in ganzen Sätzen anzuwenden.',
      pronunciationBn: 'এস ইস্ট নিখট জিনফল, ডয়েশে ভ্যর্টার নুআর ইজোলিয়ার্ট সু ল্যার্নেন, আনশ্টাট জি ডিরেক্ট ইন গান্সেন জেটসেন আনসুভেন্ডেন।',
      meaningEn: 'It does not make sense to learn German words only in isolation instead of applying them directly in full sentences.',
      meaningBn: 'সরাসরি পূর্ণ বাক্যে প্রয়োগ করার বদলে জার্মান শব্দগুলো কেবল বিচ্ছিন্নভাবে মুখস্থ করা যুক্তিযুক্ত নয়।',
      kind: 'negative',
      noteBn: 'চমৎকার দ্বৈত কাঠামো! প্রথমে "Es ist nicht sinnvoll, ... zu lernen", এবং শেষে "anstatt ... anzuwenden" (বিভাজ্য ক্রিয়া anwenden)।',
      positionGrid: {
        pos1: 'Es',
        pos2: 'ist',
        pos3: 'nicht sinnvoll,',
        ende: 'deutsche Wörter ... zu lernen, anstatt sie ... anzuwenden.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Hast du wirklich vor, im nächsten Jahr eine Ausbildung als Fachinformatiker in Deutschland zu beginnen?',
      pronunciationBn: 'হাস্ট দু ভিয়ার্কলিখ ফোর, ইম নেখ্সটেন ইয়ার আইনে আউসবিল্ডুং আল্স ফাখইনফরমাটিকার ইন ডয়েশলান্ড সু বেগিনেন?',
      meaningEn: 'Do you really intend to start an apprenticeship as an IT specialist in Germany next year?',
      meaningBn: 'তোমার কি আসলেই আগামী বছর জার্মানিতে ফাখইনফরমাটিকার হিসেবে আউসবিল্ডুং শুরু করার পরিকল্পনা আছে?',
      kind: 'yesNoQuestion',
      noteBn: '"vorhaben" (পরিকল্পনা থাকা) একটি বিভাজ্য ক্রিয়া, তাই প্রশ্নে "Hast ... vor" মূল বাক্যে, এবং উদ্দেশ্যবাক্যে "zu beginnen"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hast',
        pos3: 'du wirklich',
        ende: 'vor, im nächsten Jahr eine Ausbildung ... zu beginnen?'
      }
    },
    {
      german: 'Kann man eine Fremdsprache überhaupt fließend lernen, ohne regelmäßig mit Muttersprachlern zu sprechen?',
      pronunciationBn: 'কান মান আইনে ফ্রেমডশ্প্রাখে উবারহাউপ্ট ফ্লিসেন্ড ল্যার্নেন, ওনে রেগেলমেসিখ মিট মুটারশ্প্রাখলার্ন সু শ্প্রেখেন?',
      meaningEn: 'Can one even learn a foreign language fluently without speaking regularly with native speakers?',
      meaningBn: 'স্থানীয় ভাষাভাষীদের সাথে নিয়মিত কথা না বলেই কি কোনো বিদেশি ভাষা অনর্গল শেখা আদৌ সম্ভব?',
      kind: 'yesNoQuestion',
      noteBn: '"ohne ... zu sprechen" — সাধারণত এটি আলোচনা বা বিতর্ক (Sprechen Teil 2/3) শুরু করার দারুণ প্রশ্ন!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Kann',
        pos3: 'man eine Fremdsprache überhaupt fließend',
        ende: 'lernen, ohne regelmäßig mit Muttersprachlern zu sprechen?'
      }
    },
    {
      german: 'Sollten wir das Problem heute direkt im Team besprechen, anstatt nur endlos lange E-Mails zu schreiben?',
      pronunciationBn: 'জোল্টেন ভিয়ার দাস প্রবলেম হয়েটে ডিরেক্ট ইম টিম বেশ্প্রেখেন, আনশ্টাট নুআর এন্ডলোস লাঙ্গে ই-মেইল্স সু শ্রাইবেন?',
      meaningEn: 'Should we discuss the problem directly in the team today instead of just writing endlessly long emails?',
      meaningBn: 'শুধু অন্তহীন দীর্ঘ ইমেইল লেখার পরিবর্তে আমাদের কি আজ সরাসরি টিমের সাথে সমস্যাটি নিয়ে আলোচনা করা উচিত?',
      kind: 'yesNoQuestion',
      noteBn: 'মূল প্রশ্নে "Sollten ... besprechen" (Modalverb তাই "zu" নেই!), এবং বিকল্প হিসেবে "anstatt ... zu schreiben" (এখানে "zu" আছে!)।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Sollten',
        pos3: 'wir das Problem heute direkt im Team',
        ende: 'besprechen, anstatt nur endlos lange E-Mails zu schreiben?'
      }
    },
    {
      german: 'Ist es in deiner Firma erlaubt, während der Arbeitszeit kurz private Telefonate zu führen?',
      pronunciationBn: 'ইস্ট এস ইন ডাইনার ফির্মা এয়ার্লাউবট, ভ্যারেন্ড ডেয়ার আরবাইটসসাইট কুর্টস প্রিভাটে টেলিফোনাটে সু ফ্যুয়েরেন?',
      meaningEn: 'Is it allowed in your company to make brief personal phone calls during working hours?',
      meaningBn: 'তোমার কোম্পানিতে কি কাজের সময়ে সংক্ষেপে ব্যক্তিগত ফোন কল করার অনুমতি আছে?',
      kind: 'yesNoQuestion',
      noteBn: '"Ist es erlaubt, ... zu führen?" — অফিসের নিয়মকানুন জিজ্ঞেস করার অত্যন্ত ভদ্র ও স্বাভাবিক প্রশ্ন।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Ist',
        pos3: 'es in deiner Firma',
        ende: 'erlaubt, während der Arbeitszeit ... zu führen?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Warum versuchst du nicht, das neue Programm erst einmal selbst auf deinem Laptop zu testen?',
      pronunciationBn: 'ভারুম ফেয়ারজুখস্ট দু নিখট, দাস নয়ে প্রোগ্রাম এয়ার্স্ট আইনমাল জেল্বস্ট আউফ ডাইনেম ল্যাপটপ সু টেস্টেন?',
      meaningEn: 'Why do you not try testing the new program yourself on your laptop first?',
      meaningBn: 'তুমি কেন প্রথমেই নিজে নিজের ল্যাপটপে নতুন প্রোগ্রামটি টেস্ট করে দেখার চেষ্টা করছ না?',
      kind: 'wQuestion',
      noteBn: '"versuchen" ট্রিগার ক্রিয়ার সাথে সরাসরি "zu testen" বসেছে।',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'versuchst',
        pos3: 'du nicht,',
        ende: 'das neue Programm ... auf deinem Laptop zu testen?'
      }
    },
    {
      german: 'Wieso spielst du schon wieder am Handy, anstatt dich auf das wichtige Gespräch morgen vorzubereiten?',
      pronunciationBn: 'ভিজো শ্পিলস্ট দু শোন ভিডার আম হ্যান্ডি, আনশ্টাট ডিখ আউফ দাস ভিখটিগে গেশ্প্রেখ মরগেন ফোরসুবেরাইটেন?',
      meaningEn: 'Why are you playing on your phone again instead of preparing for the important meeting tomorrow?',
      meaningBn: 'আগামীকালের গুরুত্বপূর্ণ মিটিংয়ের জন্য প্রস্তুতি নেওয়ার বদলে তুমি আবার কেন ফোনে গেম খেলছ?',
      kind: 'wQuestion',
      noteBn: '"sich vorbereiten" বিভাজ্য + রিফ্লেক্সিভ ক্রিয়া! তাই হয়েছে "anstatt dich ... vorzubereiten"।',
      positionGrid: {
        pos1: 'Wieso',
        pos2: 'spielst',
        pos3: 'du schon wieder am Handy,',
        ende: 'anstatt dich auf das wichtige Gespräch morgen vorzubereiten?'
      }
    },
    {
      german: 'Wie hat es dein Kollege geschafft, den gesamten Server neu zu starten, ohne laufende Prozesse zu unterbrechen?',
      pronunciationBn: 'ভি হাট এস ডাইন কোলেগে গেশাফট, ডেন গেজাম্টেন স্যারভার নয় সু শ্টার্টেন, ওনে লাউফেন্ডে প্রোসেসে সু উন্টারব্রেখেন?',
      meaningEn: 'How did your colleague manage to restart the entire server without interrupting running processes?',
      meaningBn: 'চলমান প্রসেসগুলোকে বাধাগ্রস্ত না করেই তোমার সহকর্মী কীভাবে পুরো সার্ভারটি রিস্টার্ট করতে সক্ষম হলেন?',
      kind: 'wQuestion',
      noteBn: 'একই বাক্যে "schaffen + zu starten" এবং "ohne + zu unterbrechen"! (unterbrechen এখানে অবিভাজ্য, তাই "zu unterbrechen")।',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'hat',
        pos3: 'es dein Kollege',
        ende: 'geschafft, den Server neu zu starten, ohne ... zu unterbrechen?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k4-01',
      type: 'fillBlank',
      promptBn: 'কোনো কাজ না করেই কিছু ঘটা বোঝাতে সঠিক শব্দটি বেছে নাও:',
      promptDe: 'Er verließ gestern Abend wütend das Büro, ___ ein einziges Wort zu sagen.',
      choices: ['ohne', 'statt', 'um', 'damit'],
      answer: 'ohne',
      explanationBn:
        'একটি কথাও না বলেই সে অফিস ছেড়ে চলে গেল ("without saying a single word")। তাই এখানে "ohne" বসবে (ভেতরে "ein einziges Wort" পজিটিভ রূপে আছে)।',
      explanationEn:
        'Leaving the office without saying a single word requires "ohne ... zu". Notice that "ein einziges Wort" stays positive because "ohne" already supplies the negation.'
    },
    {
      id: 'ex-b1-k4-02',
      type: 'fillBlank',
      promptBn: 'একটি কাজের বদলে অন্য কাজ করা বোঝাতে শূন্যস্থানে কী বসবে?',
      promptDe: '___ den ganzen Nachmittag Serien zu schauen, räumte Tim endlich seinen Schreibtisch auf.',
      choices: ['Anstatt', 'Ohne', 'Um', 'Weil'],
      answer: 'Anstatt',
      explanationBn:
        'সারা বিকেল সিরিজ দেখার "পরিবর্তে" টিম নিজের ডেস্ক গুছিয়েছে—এবং শেষে "zu schauen" আছে। তাই বাক্যের শুরুতে "Anstatt" (বা "Statt") বসবে।',
      explanationEn:
        'Cleaning up instead of watching series all afternoon expresses substitution, so "Anstatt" fits at the start of the "zu + Infinitiv" clause.'
    },
    {
      id: 'ex-b1-k4-03',
      type: 'fillBlank',
      promptBn: 'No-zu VIP ক্লাব টেস্ট: মোডাল ভার্ব „sollten“-এর সাথে সঠিক রূপটি বেছে নাও:',
      promptDe: 'Bei diesem starken Gewitter sollten wir heute lieber sicher zu Hause ___.',
      choices: ['bleiben', 'zu bleiben', 'geblieben', 'zu geblieben'],
      answer: 'bleiben',
      explanationBn:
        '"sollten" একটি Modalverb! আর মোডাল ভার্বের সাথে কখনোই "zu" বসে না। তাই সরাসরি মূল Infinitiv "bleiben" বসবে।',
      explanationEn:
        '"sollten" is a modal verb. Modal verbs never take "zu" before the dependent infinitive, so the bare infinitive "bleiben" is correct.'
    },
    {
      id: 'ex-b1-k4-04',
      type: 'fillBlank',
      promptBn: 'দ্বৈত নঞর্থক ফাঁদ সাবধান! „ohne“-এর পর সঠিক অংশটি বেছে নাও:',
      promptDe: 'Die Bewerberin hat den schwierigen Diktat-Text geschrieben, ___ zu machen.',
      choices: [
        'ohne einen Fehler',
        'ohne keinen Fehler',
        'ohne nicht einen Fehler',
        'statt keinen Fehler'
      ],
      answer: 'ohne einen Fehler',
      explanationBn:
        '"ohne"-এর ভেতরেই নঞর্থক অর্থ আছে! তাই জার্মানে কখনোই "ohne keinen Fehler" হয় না, বরং পজিটিভ আর্টিকেল দিয়ে "ohne einen Fehler" ("একটিও ভুল না করে") লিখতে হয়।',
      explanationEn:
        'Because "ohne" is inherently negative, adding "kein" or "nicht" creates an ungrammatical double negative. Use the positive indefinite article: "ohne einen Fehler".'
    },
    {
      id: 'ex-b1-k4-05',
      type: 'transform',
      promptBn: 'A2 থেকে ৯০%+ B1 রূপান্তর: „dass“-যুক্ত একই কর্তার বাক্যটিকে সংক্ষিপ্ত „zu + Infinitiv“-এ রূপান্তর করো („um“ লাগবে কি না ভেবে দেখো!):',
      promptDe: 'A2: „Ich hoffe, dass ich die B1-Prüfung schon beim ersten Versuch bestehe.“',
      choices: [
        'Ich hoffe, die B1-Prüfung schon beim ersten Versuch zu bestehen.',
        'Ich hoffe, die B1-Prüfung schon beim ersten Versuch bestehen.',
        'Ich hoffe, um die B1-Prüfung schon beim ersten Versuch zu bestehen.',
        'Ich hoffe, dass die B1-Prüfung schon beim ersten Versuch zu bestehen.'
      ],
      answer: 'Ich hoffe, die B1-Prüfung schon beim ersten Versuch zu bestehen.',
      explanationBn:
        '"hoffen" (আশা করা) সরাসরি "zu + Infinitiv" ট্রিগার করে! এখানে কোনো উদ্দেশ্য বোঝাচ্ছে না, তাই "um" বসবে না, আর "dass"-ও বাদ যাবে।',
      explanationEn:
        '"hoffen" directly takes a "zu + Infinitiv" clause when both subjects match, dropping "dass" and requiring no "um".'
    },
    {
      id: 'ex-b1-k4-06',
      type: 'transform',
      promptBn: 'Error X-Ray (দ্বৈত নেগেটিভ + বিভাজ্য ক্রিয়া ভুল): নিচের ভুল বাক্যটির সঠিক B1 রূপ বেছে নাও:',
      promptDe: 'ভুল বাক্য: „Er fuhr mit dem Auto los, ohne sich nicht zu anschnallen.“',
      choices: [
        'Er fuhr mit dem Auto los, ohne sich anzuschnallen.',
        'Er fuhr mit dem Auto los, ohne sich nicht anzuschnallen.',
        'Er fuhr mit dem Auto los, ohne sich zu anschnallen.',
        'Er fuhr mit dem Auto los, ohne er sich anschnallte.'
      ],
      answer: 'Er fuhr mit dem Auto los, ohne sich anzuschnallen.',
      explanationBn:
        'এখানে দুটি মারাত্মক ভুল ছিল: ১) "ohne"-এর পর অহেতুক "nicht" বসেছিল, ২) বিভাজ্য ক্রিয়া "anschnallen"-এর মাঝে "zu" ঢোকেনি। সঠিক রূপ: "ohne sich anzuschnallen."।',
      explanationEn:
        'Two errors are fixed: removing the redundant "nicht" after "ohne", and inserting "zu" inside the separable verb "anschnallen" ("anzuschnallen").'
    },
    {
      id: 'ex-b1-k4-07',
      type: 'transform',
      promptBn: '৯০%+ Schreiben বুস্টার: নিচের A2 বাক্যটিকে Vorfeld-এ „Anstatt ... zu“ বসিয়ে B1-এ রূপান্তর করো:',
      promptDe: 'A2: „Du solltest nicht nur Videos schauen, sondern selbst laut sprechen üben.“',
      choices: [
        'Anstatt nur Videos zu schauen, solltest du selbst laut sprechen üben.',
        'Anstatt nur Videos zu schauen, du solltest selbst laut sprechen üben.',
        'Anstatt du nur Videos schaust, solltest du selbst laut sprechen üben.',
        'Anstatt nur Videos schauen, solltest du selbst laut sprechen üben.'
      ],
      answer: 'Anstatt nur Videos zu schauen, solltest du selbst laut sprechen üben.',
      explanationBn:
        '১ম বাক্যে "Anstatt nur Videos zu schauen," (Pos 1) হওয়ার পরপরই কমার পর Verb "solltest" (Pos 2) এসেছে! ২য়টিতে Inversion নেই, ৩য়টিতে "dass" নেই, ৪র্থটিতে "zu" নেই।',
      explanationEn:
        'Option 1 correctly forms the introductory "Anstatt ... zu" clause and places the finite verb "solltest" immediately after the comma in Position 2.'
    },
    {
      id: 'ex-b1-k4-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Es ist ... zu + Infinitiv“ (জিপার ক্রিয়া „ausschalten“) বাক্যটি তৈরি করো:',
      promptDe: '„বজ্রপাতের আগে কম্পিউটারটি বন্ধ করা খুবই জরুরি।“',
      tokens: ['vor', 'sehr', 'Computer', 'wichtig,', 'ist', 'Es', 'den', 'auszuschalten.', 'dem', 'Gewitter'],
      answer: 'Es ist sehr wichtig, den Computer vor dem Gewitter auszuschalten.',
      explanationBn:
        'প্রথম অংশ "Es ist sehr wichtig," -> কমা -> "den Computer vor dem Gewitter auszuschalten." ("ausschalten" বিভাজ্য তাই "auszuschalten")।',
      explanationEn:
        'After the trigger phrase "Es ist sehr wichtig,", the infinitive clause places the separable verb "auszuschalten" at the very end.'
    },
    {
      id: 'ex-b1-k4-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে বাক্যের শুরুতে „Ohne ... nachzudenken“ বসিয়ে নিখুঁত B1 বাক্য গড়ো:',
      promptDe: '„বেশি চিন্তা না করেই সে সাথে সাথে প্রতিটি কঠিন প্রশ্নের উত্তর দিল।“',
      tokens: ['sofort', 'Ohne', 'sie', 'schwierige', 'lange', 'beantwortete', 'jede', 'nachzudenken,', 'Frage.'],
      answer: 'Ohne lange nachzudenken, beantwortete sie sofort jede schwierige Frage.',
      explanationBn:
        '"Ohne lange nachzudenken," (Pos 1) -> কমার পরপরই Verb "beantwortete" (Pos 2) -> Subject "sie" (Pos 3) -> "sofort jede schwierige Frage."।',
      explanationEn:
        'The introductory "Ohne ... zu" clause occupies Position 1, so the conjugated verb "beantwortete" immediately follows the comma before "sie".'
    },
    {
      id: 'ex-b1-k4-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „statt ... fernzusehen“ দিয়ে একটি B1 বাক্য তৈরি করো:',
      promptDe: '„সে সন্ধ্যায় অর্থহীনভাবে টিভি দেখার বদলে বরং একটি বিশেষায়িত বই পড়ে।“',
      tokens: ['ein', 'statt', 'fernzusehen.', 'abends', 'Fachbuch,', 'Er', 'sinnlos', 'liest', 'lieber'],
      answer: 'Er liest lieber ein Fachbuch, statt abends sinnlos fernzusehen.',
      explanationBn:
        'মূল বাক্য "Er liest lieber ein Fachbuch," -> কমা -> "statt abends sinnlos fernzusehen." ("fernsehen" বিভাজ্য ক্রিয়া তাই "fernzusehen")।',
      explanationEn:
        'Following the main clause and comma, "statt" introduces the alternative action ending with the separable verb "fernzusehen".'
    }
  ]
}




const b1Kapitel5: GrammarRule = {
  id: 'b1-kap-05-zweiteilige-konnektoren-1',
  level: 'B1',
  chapter: 'Kapitel 5',
  category: 'Satzbau & Syntax',
  titleDe: 'Zweiteilige Konnektoren I: sowohl ... als auch, nicht nur ... sondern auch, weder ... noch',
  titleBn: 'দুই-অংশের জোড়া কানেক্টর ১: একসাথে দুটি তথ্য, বাড়তি জোর এবং দ্বৈত না-বোধক',
  titleEn: 'Two-Part Connectors I: sowohl ... als auch, nicht nur ... sondern auch, weder ... noch',
  formula:
    '১) সমান যোগ (Both ... and): sowohl + [A] + als auch + [B]  (কোনো কমা নেই!)\n' +
    '২) বাড়তি জোর (Not only ... but also): nicht nur + [A], sondern auch + [B]  („sondern“-এর আগে কমা বাধ্যতামূলক!)\n' +
    '৩) দ্বৈত না-বোধক (Neither ... nor): weder + [A] + noch + [B]  (ভেতরে কোনো „nicht/kein“ বসবে না, কোনো কমা নেই!)',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "সমান্তরাল ব্রিজ ও ৩টি ইমোশন লেভেল":\n' +
    'A1–A2 লেভেলে আমরা দুটি জিনিস জোড়া দিতে খালি "und" আর "nicht ... und nicht" বলতাম। কিন্তু B1-এ জার্মানরা শ্রোতার মনোযোগ ধরে রাখতে ৩টি জোড়া-কানেক্টর ব্যবহার করে—যেগুলো দেখতে দুই অংশের ব্রিজের মতো:\n\n' +
    '১) sowohl ... als auch (শান্ত ও নিরপেক্ষ ৫০/৫০ যোগ — "এটাও এবং ওটাও"):\n' +
    'দুটো জিনিসই সমানভাবে সত্য! যেমন: "আমি জার্মান এবং ইংরেজি দুটোই বলি" -> "Ich spreche sowohl Deutsch als auch Englisch." (নোট: লেখা বা কথায় `als auch`-এর বদলে মাঝে মাঝে `wie auch` শোনা যায়, তবে Goethe পরীক্ষায় `als auch` সবচেয়ে প্রমিত!)।\n\n' +
    '২) nicht nur ..., sondern auch (বিস্ময় বা সিঁড়ি-ভাঙা জোর — "শুধু এটাই নয়, বরং ওটাও!"):\n' +
    'যখন প্রথম তথ্যের চেয়ে দ্বিতীয় তথ্যে শ্রোতাকে একটু বেশি চমকে দিতে চাও বা বাড়তি গুরুত্ব দিতে চাও! যেমন: "এই কোম্পানি শুধু ভালো বেতনই দেয় না, বরং হোমঅফিসও দেয়!" — এখানে `sondern`-এর আগে কমা বসাতেই হবে (দুটো ছোট শব্দ যোগ করলেও কমা বসবে!)।\n\n' +
    '৩) weder ... noch (জোড়া নেগেটিভ বা ডাবল-ক্রস — "এটাও না, ওটাও না"):\n' +
    'দুটি জিনিসের কোনোটাই না! এর ভেতরেই দুটি "না" লুকানো আছে, তাই বাক্যে আর কখনো `nicht` বা `kein` বসাবে না!\n\n' +
    '⚖️ সবচেয়ে গুরুত্বপূর্ণ ২টি গভীর ব্যাকরণিক নিয়ম (যেখানে ৯০% পরীক্ষার্থী আটকে যায়):\n' +
    '• ক) সমান্তরাল আইন (Parallelismus-Gesetz): ১ম অংশের (যেমন `sowohl / nicht nur / weder`) ঠিক পরে যে ব্যাকরণিক পদ (Noun, Adjektiv, Präposition, Verb) বসবে, ২য় অংশের (`als auch / sondern auch / noch`) ঠিক পরেও হুবহু একই পদ ও একই কারক (Kasus) বসতে হবে!\n' +
    '   ✅ Ich interessiere mich sowohl **für Informatik** als auch **für Musik**.\n' +
    '   ❌ Ich interessiere mich sowohl **für Informatik** als auch **Musik**. (২য় দিকে `für` বাদ পড়েছে!)\n' +
    '   অথবা Präposition বাইরে রাখলে: Ich interessiere mich für sowohl Informatik als auch Musik -> আরও স্বাভাবিক: ... für **sowohl ...** না বলে "sowohl für X als auch für Y" বলাই শ্রেষ্ঠ!\n' +
    '• খ) Verb কি Singular হবে নাকি Plural? (Subject-Verb চুক্তি):\n' +
    '   – **sowohl A als auch B** (Subject হলে): সাধারণত **Plural Verb** বসে! ("Sowohl Tom als auch Lisa **haben** Zeit.")\n' +
    '   – **nicht nur A, sondern auch B** (Subject হলে): Verb সবসময় **নিকটতম Subject (B)** অনুযায়ী বসে! ("Nicht nur Tom, sondern auch **seine Freunde kommen**." বনাম "Nicht nur seine Freunde, sondern auch **Tom kommt**.")\n' +
    '   – **weder A noch B** (Subject হলে): দুটোই Singular হলে ঐতিহ্যগতভাবে **Singular Verb** বসে ("Weder Tom noch Lisa **hat** Zeit"), তবে দুটোর একটি Plural হলে বা দুজনকে একসাথে বোঝালে Plural-ও হয় ("Weder ich noch meine Kollegen **haben**...")।\n\n' +
    '🔥 পূর্ণ দুটি বাক্য জোড়া দেওয়ার সময় Word Order ম্যাজিক:\n' +
    '• `Er hat **nicht nur** den Code geschrieben, **sondern** er hat ihn **auch** getestet.` (সবচেয়ে সহজ রূপ: `nicht nur` থাকে মূল বাক্যের ভেতরে, আর `sondern` Pos 0 নিয়ে পরের বাক্য শুরু করে)।\n' +
    '• `Nicht nur` বা `Weder` একদম শুরুতে এলে Inversion হয়: "**Weder** **hat** er angerufen, **noch** **hat** er eine E-Mail geschrieben."\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Ich spreche Deutsch und Englisch. Ich habe keine Zeit und kein Geld."\n' +
    '• B1 (৯০%+ Elite): "Ich spreche sowohl Deutsch als auch Englisch. Leider habe ich momentan weder Zeit noch Geld."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen (ফাঁদ সাবধান!): প্রশ্নে থাকবে "Er mag **weder** Kaffee **noch** Tee", আর টেক্সটে লেখা থাকবে "Er trinkt **keinen** Kaffee und auch **keinen** Tee"! আবার `nicht nur ... sondern auch`-কে Lesen-এ `außerdem` বা `zusätzlich` দিয়ে প্যারাফ্রেজ করা হয়।\n' +
    '• Schreiben & Sprechen: কোনো প্রোডাক্ট, শহর বা চাকরির সুবিধা বলতে: "Diese Stelle bietet nicht nur ..., sondern auch ..." এবং নেতিবাচক দিক বা সীমাবদ্ধতা বলতে "Wir haben leider weder ... noch ..." ব্যবহার করলে আপনার ভাষা সাথে সাথে B1-এর শীর্ষে উঠে যাবে!',
  explanationEn:
    'Two-part connectors link parallel grammatical structures (nouns, adjectives, prepositional phrases, verbs, or full clauses). "sowohl ... als auch" expresses neutral addition (both ... and) without a comma and usually takes a plural verb when linking subjects. "nicht nur ..., sondern auch" adds emphasis/escalation (not only ... but also), ALWAYS requires a comma before "sondern", and agrees in verb number with the closer subject (B). "weder ... noch" expresses double negation (neither ... nor) with no comma and forbids adding "nicht" or "kein". Crucially, both halves must introduce grammatically parallel elements in the exact same case.',
  tables: [
    {
      title: '১. Zweiteilige Konnektoren I — পূর্ণাঙ্গ তুলনামূলক ছক',
      headers: ['কানেক্টর', 'বাংলা অর্থ', 'কমা (,) নিয়ম', 'Subject হলে Verb চুক্তি', 'উদাহরণ'],
      rows: [
        [
          'sowohl ... als auch',
          'এটাও ... এবং ওটাও (সমান)',
          'কোনো কমা বসে না (❌)',
          'সাধারণত Plural ("...sind / haben")',
          'Sowohl Anna als auch Max lernen Deutsch.'
        ],
        [
          'nicht nur ..., sondern auch',
          'শুধু এটাই নয় ... বরং ওটাও (জোর)',
          '„sondern“-এর আগে কমা বাধ্যতামূলক (✅)',
          'নিকটতম Subject (B) অনুযায়ী হয়',
          'Nicht nur Max, sondern auch Anna kommt.'
        ],
        [
          'weder ... noch',
          'এটাও না ... ওটাও না (দ্বৈত না)',
          'শব্দ/ফ্রেজের মাঝে কমা বসে না (❌)',
          'দুটোই Singular হলে Singular (অথবা B অনুযায়ী)',
          'Weder Max noch Anna hat heute Zeit.'
        ]
      ]
    },
    {
      title: '২. সমান্তরাল আইন (Parallelismus) ও কারক ম্যাচিং চার্ট',
      headers: ['পদের ধরন', 'সঠিক সমান্তরাল গঠন (✅)', 'সাধারণ ভুল (❌)'],
      rows: [
        [
          'Akkusativ-Nomen',
          'Ich brauche sowohl einen Laptop als auch ein Tablet.',
          'Ich brauche sowohl einen Laptop als auch Tablet. (আর্টিকেল বাদ!)'
        ],
        [
          'Präpositionalphrase',
          'Er bewirbt sich nicht nur in Berlin, sondern auch in Hamburg.',
          'Er bewirbt sich nicht nur in Berlin, sondern auch Hamburg. („in“ বাদ!)'
        ],
        [
          'Adjektive',
          'Der neue Kurs ist sowohl praxisnah als auch sehr gut strukturiert.',
          'Der neue Kurs ist sowohl praxisnah als auch eine gute Struktur. (Noun+Adj মিশ্রণ!)'
        ],
        [
          'Verben (বাক্যের শেষে)',
          'Sie hat weder angerufen noch eine Nachricht geschickt.',
          'Sie hat weder angerufen noch hat eine Nachricht geschickt.'
        ]
      ]
    },
    {
      title: '৩. দুইটি পূর্ণ বাক্য (Clauses) জোড়া দেওয়ার Word Order ট্রিক',
      headers: ['কানেক্টর', 'বাক্য ভেতরে রেখে (স্বাভাবিক)', 'একদম শুরুতে রেখে (জোরালো Inversion)'],
      rows: [
        [
          'nicht nur ..., sondern auch',
          'Er lernt nicht nur viel, sondern er hilft auch anderen.',
          'Nicht nur lernt er viel, sondern er hilft auch anderen.'
        ],
        [
          'weder ... noch',
          'Sie hat weder das Buch gelesen noch den Film gesehen.',
          'Weder hat sie das Buch gelesen, noch hat sie den Film gesehen.'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Rest)'],
      rows: [
        [
          'হ্যাঁ-বোধক (sowohl...als auch)',
          'Sowohl der Chef als auch wir',
          'sind',
          'mit dem neuen Ergebnis',
          'sehr zufrieden.'
        ],
        [
          'হ্যাঁ-বোধক (nicht nur...sondern)',
          'Die App',
          'übersetzt',
          'nicht nur Wörter, sondern',
          'erklärt auch die Grammatik.'
        ],
        [
          'না-বোধক (weder...noch)',
          'Im Zug',
          'gab',
          'es heute weder WLAN',
          'noch funktionierende Steckdosen.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (sowohl...als auch)',
          '∅ (Ja/Nein-Frage)',
          'Sprichst',
          'du sowohl Deutsch als auch Englisch',
          'fließend?'
        ],
        [
          'W-প্রশ্ন (weder...noch)',
          'Warum',
          'hast',
          'du weder angerufen noch eine E-Mail',
          'geschrieben?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. „sowohl ... als auch“ = কমা নেই; „weder ... noch“ = কমা নেই; কিন্তু „nicht nur ..., sondern auch“ = „sondern“-এর আগে সবসময় কমা হবেই!',
    '২. „weder ... noch“-এর সাথে ডাবল নেগেটিভ নিষিদ্ধ! কখনোই এর ভেতরে `nicht` বা `kein` বসাবে না ("weder Kaffee noch Tee", কখনোই "weder keinen Kaffee noch keinen Tee" নয়)।',
    '৩. সমান্তরাল (Parallel) ম্যাচিং: কানেক্টরের প্রথম অংশের পর ঠিক যা আছে (`für + Nomen`, `in + Stadt`, `Adjektiv`, `Partizip II`), দ্বিতীয় অংশের পরও ঠিক সেই গঠন রাখো!',
    '৪. দুটো Verb জোড়ার সময় „nicht nur ..., sondern auch“ দিয়ে কাজ করলে, সহায়ক ক্রিয়া (যেমন: hat/kann) একবার বসলেই যথেষ্ট: "Er kann nicht nur gut programmieren, sondern auch im Team arbeiten."',
    '৫. „nicht nur“ যখন Subject-কে জোড়ে, তখন Verb সবসময় ২য় Subject অনুযায়ী বসে—এই সূক্ষ্ম নিয়মটি B1/B2 পরীক্ষায় এক্সট্রা মার্কস এনে দেয়।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ („weder ... noch“-এ `kein` বা `nicht` ঢোকানো): বাঙালি ও আন্তর্জাতিক শিক্ষার্থীরা লেখে: "Ich habe heute weder keine Zeit noch keine Lust." কেন ভুল: `weder...noch` নিজেই নেগেটিভ! সঠিক রূপ: "Ich habe heute weder Zeit noch Lust."',
    'ভুলের এক্স-রে ২ („sowohl ... als auch“-এ অহেতুক কমা বা „und“): "Ich lerne sowohl Deutsch, als auch Englisch." অথবা "sowohl Deutsch und auch Englisch"। কেন ভুল: এখানে কখনো কমা বসে না, আর ২য় অংশটি অবশ্যই `als auch` (অথবা `wie auch`), `und auch` নয়! সঠিক রূপ: "Ich lerne sowohl Deutsch als auch Englisch."',
    'ভুলের এক্স-রে ৩ („nicht nur ..., sondern auch“-এ কমা ভুলে যাওয়া বা Präposition বাদ): "Sie arbeitet nicht nur in Berlin sondern auch München." এখানে দুটি ভুল: `sondern`-এর আগে কমা নেই এবং `München`-এর আগে `in` বাদ পড়েছে! সঠিক রূপ: "Sie arbeitet nicht nur in Berlin, sondern auch in München."',
    'Goethe B1 Lesen ফাঁদ: টেক্সটে থাকবে "Die Firma sucht Mitarbeiter, die **weder** vor Stress **noch** vor Überstunden Angst haben." প্রশ্নে লেখা থাকতে পারে "Die Mitarbeiter dürfen keine Angst vor Überstunden haben" (Richtig!) অথবা উল্টে দিয়ে "Sie arbeiten nicht bei Stress" (Falsch!)।'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Sowohl meine Teamleiterin als auch mein direkter Kollege sprechen fließend Deutsch und Englisch.',
      pronunciationBn: 'জোভোল মাইনে টিমলাইটেরিন আল্স আউখ মাইন ডিরেক্টে কোলেগে শ্প্রেখেন ফ্লিসেন্ড ডয়েশ উন্ড ইংলিশ।',
      meaningEn: 'Both my team leader and my direct colleague speak fluent German and English.',
      meaningBn: 'আমার টিম লিডার এবং আমার সরাসরি সহকর্মী দুজনেই অনর্গল জার্মান ও ইংরেজি বলেন।',
      kind: 'affirmative',
      noteBn: 'দুটি Singular Subject যুক্ত হয়েছে "sowohl ... als auch" দিয়ে, তাই Verb হয়েছে Plural ("sprechen") এবং কোনো কমা নেই!',
      positionGrid: {
        pos1: 'Sowohl meine Teamleiterin als auch mein direkter Kollege',
        pos2: 'sprechen',
        pos3: 'fließend Deutsch',
        ende: 'und Englisch.'
      }
    },
    {
      german: 'Für eine Ausbildung als Fachinformatiker braucht man nicht nur gutes Deutsch, sondern auch logisches Denken.',
      pronunciationBn: 'ফ্যুয়ার আইনে আউসবিল্ডুং আল্স ফাখইনফরমাটিকার ব্রাউখট মান নিখট নুআর গুটেস ডয়েশ, জন্ডার্ন আউখ লজিশেস ডেঙ্কেন।',
      meaningEn: 'For an apprenticeship as an IT specialist, one needs not only good German, but also logical thinking.',
      meaningBn: 'ফাখইনফরমাটিকার হিসেবে আউসবিল্ডুংয়ের জন্য শুধু ভালো জার্মান ভাষাই নয়, বরং যৌক্তিক চিন্তাভাবনারও প্রয়োজন।',
      kind: 'affirmative',
      noteBn: 'সমান্তরাল Akkusativ ("gutes Deutsch" ও "logisches Denken") এবং "sondern"-এর আগে বাধ্যতামূলক কমা!',
      positionGrid: {
        pos1: 'Für eine Ausbildung als Fachinformatiker',
        pos2: 'braucht',
        pos3: 'man nicht nur gutes Deutsch,',
        ende: 'sondern auch logisches Denken.'
      }
    },
    {
      german: 'Die neue Lernplattform hilft den Teilnehmern nicht nur beim Vokabellernen, sondern erklärt auch schwierige Regeln.',
      pronunciationBn: 'ডি নয়ে ল্যার্নপ্ল্যাটফর্ম হিল্ফট ডেন টাইলনেমার্ন নিখট নুআর বাইম ভোকাবেল্ল্যার্নেন, জন্ডার্ন এয়ার্ক্লেয়ার্ট আউখ শ্ভিরিগে রেগেল্ন।',
      meaningEn: 'The new learning platform not only helps the participants with vocabulary learning, but also explains difficult rules.',
      meaningBn: 'নতুন লার্নিং প্ল্যাটফর্মটি শিক্ষার্থীদের শুধু শব্দ শেখাতেই সাহায্য করে না, বরং কঠিন নিয়মগুলোও বুঝিয়ে দেয়।',
      kind: 'affirmative',
      noteBn: 'এখানে দুটি ক্রিয়া ("hilft" ও "erklärt") জোড়া দেওয়া হয়েছে, আর দ্বিতীয় অংশে একই Subject উহ্য রেখে Verb সরাসরি এসেছে।',
      positionGrid: {
        pos1: 'Die neue Lernplattform',
        pos2: 'hilft',
        pos3: 'den Teilnehmern nicht nur beim Vokabellernen,',
        ende: 'sondern erklärt auch schwierige Regeln.'
      }
    },
    {
      german: 'Unser technischer Kundendienst ist sowohl am Wochenende als auch an Feiertagen rund um die Uhr erreichbar.',
      pronunciationBn: 'উনজার টেকনিশার কুন্ডেনডিন্সট ইস্ট জোভোল আম ভোখেনএন্ডে আল্স আউখ আন ফাইয়ার্টাগেন রুন্ড উম ডি উর এয়াররাইখবার।',
      meaningEn: 'Our technical customer service is reachable around the clock both on weekends and on public holidays.',
      meaningBn: 'আমাদের টেকনিক্যাল কাস্টমার সার্ভিস সপ্তাহান্তে এবং সরকারি ছুটির দিনেও চব্বিশ ঘণ্টা পাওয়া যায়।',
      kind: 'affirmative',
      noteBn: 'সমান্তরাল Präposition ব্যবহার: "am Wochenende" এবং "an Feiertagen" — দুদিকেই সঠিক Dativ সময়ের প্রিপোজিশন!',
      positionGrid: {
        pos1: 'Unser technischer Kundendienst',
        pos2: 'ist',
        pos3: 'sowohl am Wochenende als auch an Feiertagen rund um die Uhr',
        ende: 'erreichbar.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Im Schnellzug nach Berlin gab es heute Morgen leider weder WLAN noch funktionierende Steckdosen.',
      pronunciationBn: 'ইম শ্নেলসুগ নাখ বার্লিন গাব এস হয়েটে মরগেন লাইডার ভেডার ভে-লান নখ ফুঙ্কটসিওনিরেন্ডে শ্টেকডোজেন।',
      meaningEn: 'Unfortunately, there was neither Wi-Fi nor working power outlets on the express train to Berlin this morning.',
      meaningBn: 'আজ সকালে বার্লিনগামী এক্সপ্রেস ট্রেনটিতে দুর্ভাগ্যবশত না ছিল ওয়াই-ফাই, না ছিল সচল চার্জিং সকেট।',
      kind: 'negative',
      noteBn: 'দুর্দান্ত বাস্তব B1 বাক্য! "weder ... noch" থাকায় কোনো "kein" বা "nicht" বসেনি, এবং কমাও নেই।',
      positionGrid: {
        pos1: 'Im Schnellzug nach Berlin',
        pos2: 'gab',
        pos3: 'es heute Morgen leider weder WLAN',
        ende: 'noch funktionierende Steckdosen.'
      }
    },
    {
      german: 'Der Bewerber hat weder auf unsere E-Mail geantwortet noch am Nachmittag im Büro zurückgerufen.',
      pronunciationBn: 'ডেয়ার বেভ্যার্বার হাট ভেডার আউফ উনজেরে ই-মেইল গেআন্টভর্টেট নখ আম নাখমিটাগ ইম ব্যুরো সুর্যুকগেরুফেন।',
      meaningEn: 'The applicant neither replied to our email nor called back at the office in the afternoon.',
      meaningBn: 'আবেদনকারী আমাদের ইমেইলের উত্তরও দেননি, আবার বিকেলে অফিসে ফিরতি কলও করেননি।',
      kind: 'negative',
      noteBn: 'Perfekt কালে দুটি Partizip II ("geantwortet" এবং "zurückgerufen") একই সহায়ক ক্রিয়া "hat"-কে শেয়ার করেছে!',
      positionGrid: {
        pos1: 'Der Bewerber',
        pos2: 'hat',
        pos3: 'weder auf unsere E-Mail geantwortet',
        ende: 'noch am Nachmittag im Büro zurückgerufen.'
      }
    },
    {
      german: 'Weder mein alter Laptop noch mein altes Tablet hat genug Speicherplatz für dieses große Systemupdate.',
      pronunciationBn: 'ভেডার মাইন আল্টার ল্যাপটপ নখ মাইন আল্টেস ট্যাবলেট হাট গেনুগ শ্পাইখারপ্লাটস ফ্যুয়ার ডিজেস গ্রোসে সিস্টেমআপডেট।',
      meaningEn: 'Neither my old laptop nor my old tablet has enough storage space for this big system update.',
      meaningBn: 'এই বড় সিস্টেম আপডেটের জন্য আমার পুরোনো ল্যাপটপ কিংবা পুরোনো ট্যাবলেট কোনোটাতেই যথেষ্ট স্টোরেজ নেই।',
      kind: 'negative',
      noteBn: 'খেয়াল করো: "Weder ... noch" দুটি Singular Subject জোড়া দেওয়ায় প্রমিত Singular Verb "hat" বসেছে!',
      positionGrid: {
        pos1: 'Weder mein alter Laptop noch mein altes Tablet',
        pos2: 'hat',
        pos3: 'genug Speicherplatz',
        ende: 'für dieses große Systemupdate.'
      }
    },
    {
      german: 'Der neue Mitarbeiter spricht nicht nur kein Deutsch, sondern versteht am Telefon auch kein einfaches Englisch.',
      pronunciationBn: 'ডেয়ার নয়ে মিটআরবাইটার শ্প্রিখট নিখট নুআর কাইন ডয়েশ, জন্ডার্ন ফেয়ারশ্টেট আম টেলিফোন আউখ কাইন আইনফাখেস ইংলিশ।',
      meaningEn: 'The new employee not only speaks no German, but also understands no simple English on the phone.',
      meaningBn: 'নতুন কর্মী শুধু জার্মানই বলতে পারেন না তা নয়, বরং ফোনে সহজ ইংরেজিও বুঝতে পারেন না।',
      kind: 'negative',
      noteBn: '"nicht nur ..., sondern auch" দিয়ে দ্বৈত নঞর্থক পরিস্থিতি—দুটোতেই "kein" ব্যবহার করে শক্তিশালী নেগেটিভ প্রকাশ করা হয়েছে।',
      positionGrid: {
        pos1: 'Der neue Mitarbeiter',
        pos2: 'spricht',
        pos3: 'nicht nur kein Deutsch,',
        ende: 'sondern versteht am Telefon auch kein einfaches Englisch.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Sprichst du sowohl Deutsch als auch Englisch auf einem sicheren Niveau für das Bewerbungsgespräch?',
      pronunciationBn: 'শ্প্রিখস্ট দু জোভোল ডয়েশ আল্স আউখ ইংলিশ আউফ আইনেম জিখেরেন নিভো ফ্যুয়ার দাস বেভ্যার্বুংসগেশ্প্রেখ?',
      meaningEn: 'Do you speak both German and English at a confident level for the job interview?',
      meaningBn: 'চাকরির ইন্টারভিউয়ের জন্য তুমি কি জার্মান এবং ইংরেজি দুটি ভাষাই নির্ভরযোগ্য মানের সাথে বলতে পারো?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে Verb ("Sprichst") শুরুতে বসে, এবং "sowohl ... als auch" বাক্যের ভেতরে বসে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Sprichst',
        pos3: 'du sowohl Deutsch als auch Englisch auf einem sicheren Niveau',
        ende: 'für das Bewerbungsgespräch?'
      }
    },
    {
      german: 'Bietet diese Firma ihren Azubis nicht nur ein faires Gehalt, sondern auch flexible Arbeitszeiten im Homeoffice?',
      pronunciationBn: 'বিটেট ডিজে ফির্মা ইরেন আজুবিস নিখট নুআর আইন ফ্যারেস গেহাল্ট, জন্ডার্ন আউখ ফ্লেক্সিব্লে আরবাইটসসাইটেন ইম হোমঅফিস?',
      meaningEn: 'Does this company offer its trainees not only a fair salary, but also flexible working hours in the home office?',
      meaningBn: 'এই কোম্পানি কি তাদের শিক্ষানবিশদের শুধু ন্যায্য বেতনই দেয় না, বরং হোমঅফিসে নমনীয় কাজের সময়ও দেয়?',
      kind: 'yesNoQuestion',
      noteBn: 'ইন্টারভিউতে কোম্পানিকে প্রশ্ন করার জন্য দারুণ একটি B1 বাক্য! "sondern"-এর আগে কমাটি লক্ষণীয়।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Bietet',
        pos3: 'diese Firma ihren Azubis nicht nur ein faires Gehalt,',
        ende: 'sondern auch flexible Arbeitszeiten im Homeoffice?'
      }
    },
    {
      german: 'Hast du heute im ganzen Stress wirklich weder Frühstück gegessen noch eine kurze Mittagspause gemacht?',
      pronunciationBn: 'হাস্ট দু হয়েটে ইম গান্সেন শ্ট্রেস ভিয়ার্কলিখ ভেডার ফ্র্যুশ্ট্যুক গেগেসেন নখ আইনে কুর্টসে মিটাগস্পাউজে গেমাখট?',
      meaningEn: 'In all this stress today, did you really eat neither breakfast nor take a short lunch break?',
      meaningBn: 'আজ এত চাপের মধ্যে তুমি কি সত্যিই না সকালের নাস্তা করেছ, না ছোট্ট একটা দুপুরের বিরতি নিয়েছ?',
      kind: 'yesNoQuestion',
      noteBn: 'প্রশ্নের ভেতরে "weder + Partizip II ... noch + Partizip II" সুন্দরভাবে বসেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hast',
        pos3: 'du heute ... weder Frühstück gegessen',
        ende: 'noch eine kurze Mittagspause gemacht?'
      }
    },
    {
      german: 'Sollten wir für die Präsentation sowohl konkrete Zahlen als auch übersichtliche Grafiken vorbereiten?',
      pronunciationBn: 'জোল্টেন ভিয়ার ফ্যুয়ার ডি প্রেজেন্টাটসিওন জোভোল কংক্রেটে সালেন আল্স আউখ উবারজিখটলিখে গ্রাফিকেন ফোরবেরাইটেন?',
      meaningEn: 'Should we prepare both concrete figures and clear charts for the presentation?',
      meaningBn: 'প্রেজেন্টেশনের জন্য আমাদের কি সুনির্দিষ্ট তথ্য-উপাত্ত এবং স্পষ্ট চার্ট উভয়ই প্রস্তুত করা উচিত?',
      kind: 'yesNoQuestion',
      noteBn: 'অফিস/প্রজেক্ট টিম মিটিংয়ের জন্য "Sollten wir sowohl ... als auch ... vorbereiten?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Sollten',
        pos3: 'wir für die Präsentation sowohl konkrete Zahlen als auch übersichtliche Grafiken',
        ende: 'vorbereiten?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Warum hast du weder den Mietvertrag rechtzeitig unterschrieben noch dem Vermieter vorher Bescheid gesagt?',
      pronunciationBn: 'ভারুম হাস্ট দু ভেডার ডেন মিটফেয়ারট্রাগ রেখটসাইটিখ উন্টারশ্রিবেন নখ ডেম ফেয়ার্মিটার ফোরহেয়ার বেশাইড গেজাগট?',
      meaningEn: 'Why did you neither sign the rental contract on time nor inform the landlord beforehand?',
      meaningBn: 'তুমি কেন সময়মতো ভাড়ার চুক্তিপত্রে স্বাক্ষরও করলে না, আবার আগে থেকে বাড়িওয়ালাকে জানালেও না?',
      kind: 'wQuestion',
      noteBn: 'W-প্রশ্নে "Warum" (Pos 1), "hast" (Pos 2), এবং দুই কাজের না-বোধক "weder ... noch" দিয়ে সুন্দরভাবে যুক্ত হয়েছে।',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'hast',
        pos3: 'du weder den Mietvertrag ... unterschrieben',
        ende: 'noch dem Vermieter vorher Bescheid gesagt?'
      }
    },
    {
      german: 'Welche Vorteile bietet ein Sprachzertifikat nicht nur für Studierende, sondern auch für Berufstätige?',
      pronunciationBn: 'ভেল্খে ফোরটাইলে বিটেট আইন শ্প্রাখসের্টিফিকাট নিখট নুআর ফ্যুয়ার শ্টুডিরেন্ডে, জন্ডার্ন আউখ ফ্যুয়ার বেরুফ্সটেটিগে?',
      meaningEn: 'What advantages does a language certificate offer not only for university students, but also for working professionals?',
      meaningBn: 'একটি ভাষা সার্টিফিকেট শুধু বিশ্ববিদ্যালয়ের শিক্ষার্থীদের জন্যই নয়, বরং কর্মজীবীদের জন্যও কী কী সুবিধা দেয়?',
      kind: 'wQuestion',
      noteBn: 'সমান্তরাল প্রিপোজিশন "für Studierende, sondern auch für Berufstätige" — দুদিকেই `für` আছে!',
      positionGrid: {
        pos1: 'Welche Vorteile',
        pos2: 'bietet',
        pos3: 'ein Sprachzertifikat nicht nur für Studierende,',
        ende: 'sondern auch für Berufstätige?'
      }
    },
    {
      german: 'Wie können wir sowohl die Serverkosten senken als auch die Sicherheit unserer Webseite deutlich erhöhen?',
      pronunciationBn: 'ভি ক্যোনেন ভিয়ার জোভোল ডি স্যারভারকস্টেন জেঙ্কেন আল্স আউখ ডি জিখারহাইট উনজেরার ওয়েবজাইটে ডয়টলিখ এয়ারহ্যোয়েন?',
      meaningEn: 'How can we both reduce server costs and significantly increase the security of our website?',
      meaningBn: 'আমরা কীভাবে একই সাথে সার্ভারের খরচ কমাতে পারি এবং আমাদের ওয়েবসাইটের নিরাপত্তা উল্লেখযোগ্যভাবে বাড়াতে পারি?',
      kind: 'wQuestion',
      noteBn: '"Wie können wir..." দিয়ে শুরু করে "sowohl [Objekt+Infinitiv] als auch [Objekt+Infinitiv]" জোড়া হয়েছে!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'können',
        pos3: 'wir sowohl die Serverkosten senken',
        ende: 'als auch die Sicherheit ... deutlich erhöhen?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k5-01',
      type: 'fillBlank',
      promptBn: 'সমান ৫0/৫০ যোগ (কমা নেই!): „sowohl“-এর পর ২য় অংশটি কী হবে?',
      promptDe: 'In diesem Kurs trainieren wir sowohl das Hörverstehen ___ das freie Sprechen.',
      choices: ['als auch', 'sondern auch', 'noch', 'und auch'],
      answer: 'als auch',
      explanationBn:
        '"sowohl"-এর নির্ধারিত জোড়া হলো "als auch" (এবং এদের মাঝে কোনো কমা বসে না)।',
      explanationEn:
        'The fixed partner of "sowohl" is "als auch", with no comma between the two elements.'
    },
    {
      id: 'ex-b1-k5-02',
      type: 'fillBlank',
      promptBn: 'বাড়তি জোর ও কমার সংকেত দেখে „nicht nur“-এর পর সঠিক জোড়াটি বসাও:',
      promptDe: 'Das Praktikum macht mir nicht nur viel Spaß, ___ es bringt mir auch wertvolle Berufserfahrung.',
      choices: ['sondern', 'als auch', 'noch', 'aber'],
      answer: 'sondern',
      explanationBn:
        '"nicht nur ...," থাকলে কমার পরেই "sondern ... auch" বসে! এখানে পরের বাক্যে "auch" আগেই দেওয়া আছে, তাই শুধু "sondern" বসবে।',
      explanationEn:
        '"nicht nur" pairs with "sondern ... auch" after a comma. Because "auch" is already in the second clause, only "sondern" is needed.'
    },
    {
      id: 'ex-b1-k5-03',
      type: 'fillBlank',
      promptBn: 'দ্বৈত না-বোধক (Neither ... nor): „weder“-এর পর ২য় অংশটি বেছে নাও:',
      promptDe: 'Leider habe ich am Montagmorgen weder Zeit ___ Lust auf eine lange Besprechung.',
      choices: ['noch', 'oder', 'nicht', 'als auch'],
      answer: 'noch',
      explanationBn:
        '"weder"-এর একমাত্র জোড়া হলো "noch" ("সময়ও নেই, ইচ্ছাও নেই")।',
      explanationEn:
        '"weder" always pairs with "noch" to mean "neither ... nor".'
    },
    {
      id: 'ex-b1-k5-04',
      type: 'fillBlank',
      promptBn: 'Subject-Verb চুক্তি মাস্টার টেস্ট („nicht nur A, sondern auch B“): শূন্যস্থানে সঠিক Verb রূপ কোনটি?',
      promptDe: 'Nicht nur der Teamleiter, sondern auch alle neuen Azubis ___ heute bis 18 Uhr.',
      choices: ['arbeiten', 'arbeitet', 'arbeitest', 'gearbeitet'],
      answer: 'arbeiten',
      explanationBn:
        '"nicht nur A, sondern auch B" যখন Subject হয়, তখন Verb সবসময় ২য়/নিকটতম Subject অনুযায়ী বসে! এখানে "alle neuen Azubis" হলো Plural, তাই "arbeiten" সঠিক।',
      explanationEn:
        'With "nicht nur A, sondern auch B" as the subject, the verb agrees with the closer subject B ("alle neuen Azubis", plural), so "arbeiten" is correct.'
    },
    {
      id: 'ex-b1-k5-05',
      type: 'transform',
      promptBn: 'A2 থেকে ৯০%+ B1 রূপান্তর: দুটি সাধারণ বাক্যকে „nicht nur ..., sondern auch“ দিয়ে একটি জোরালো B1 বাক্যে রূপান্তর করো:',
      promptDe: 'A2: „Er kann Java programmieren. Er kennt sich auch gut mit Datenbanken aus.“',
      choices: [
        'Er kann nicht nur Java programmieren, sondern kennt sich auch gut mit Datenbanken aus.',
        'Er kann nicht nur Java programmieren sondern auch kennt sich gut mit Datenbanken aus.',
        'Er kann sowohl Java programmieren, sondern kennt sich auch gut mit Datenbanken aus.',
        'Nicht nur er kann Java programmieren, auch kennt er sich gut mit Datenbanken aus.'
      ],
      answer: 'Er kann nicht nur Java programmieren, sondern kennt sich auch gut mit Datenbanken aus.',
      explanationBn:
        '১ম বাক্যে "sondern"-এর আগে সঠিক কমা বসেছে এবং "nicht nur ..., sondern ... auch" কাঠামো নিখুঁতভাবে তৈরি হয়েছে।',
      explanationEn:
        'Option 1 correctly pairs "nicht nur" with "sondern ... auch", including the mandatory comma before "sondern".'
    },
    {
      id: 'ex-b1-k5-06',
      type: 'transform',
      promptBn: 'Error X-Ray (ডাবল নেগেটিভ ভুল সংশোধন): „weder ... noch“-এর মারাত্মক ভুলটি ঠিক করো:',
      promptDe: 'ভুল বাক্য: „Meine Schwester isst weder kein Fleisch noch keinen Fisch.“',
      choices: [
        'Meine Schwester isst weder Fleisch noch Fisch.',
        'Meine Schwester isst weder nicht Fleisch noch nicht Fisch.',
        'Meine Schwester isst weder Fleisch, noch keinen Fisch.',
        'Meine Schwester isst nicht Fleisch noch Fisch.'
      ],
      answer: 'Meine Schwester isst weder Fleisch noch Fisch.',
      explanationBn:
        '"weder ... noch" নিজেই দ্বৈত না-বোধক! এর সাথে কখনোই "kein" বা "nicht" বসে না, এবং মাঝখানে কমাও লাগে না।',
      explanationEn:
        '"weder ... noch" already expresses full negation, so "kein" or "nicht" must be removed completely, and no comma is used.'
    },
    {
      id: 'ex-b1-k5-07',
      type: 'transform',
      promptBn: 'Error X-Ray (সমান্তরাল আইন ও কমা ভুল সংশোধন): নিচের ভুল বাক্যটির ১০০% সঠিক রূপ বেছে নাও:',
      promptDe: 'ভুল বাক্য: „Sie interessiert sich sowohl für Informatik, als auch Musik.“',
      choices: [
        'Sie interessiert sich sowohl für Informatik als auch für Musik.',
        'Sie interessiert sich sowohl für Informatik, als auch für Musik.',
        'Sie interessiert sich sowohl Informatik als auch für Musik.',
        'Sie interessiert sich sowohl für Informatik wie sondern Musik.'
      ],
      answer: 'Sie interessiert sich sowohl für Informatik als auch für Musik.',
      explanationBn:
        'এখানে দুটি ভুল ঠিক করতে হয়েছে: ১) সমান্তরাল নিয়মে ২য় অংশেও "für" বসাতে হবে ("für Informatik als auch für Musik"), ২) "sowohl ... als auch"-এ কোনো কমা বসে না!',
      explanationEn:
        'Both parallelism ("für Informatik ... für Musik") and punctuation (no comma before "als auch") are fixed in the first option.'
    },
    {
      id: 'ex-b1-k5-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Sowohl ... als auch“ দিয়ে সঠিক B1 বাক্য গড়ো (Plural Verb খেয়াল রেখো):',
      promptDe: '„বাস এবং ট্রেন উভয়ই আজ সময়মতো চলছে।“',
      tokens: ['Bahn', 'heute', 'auch', 'der', 'Sowohl', 'pünktlich.', 'als', 'fahren', 'die', 'Bus'],
      answer: 'Sowohl der Bus als auch die Bahn fahren heute pünktlich.',
      explanationBn:
        '"Sowohl der Bus als auch die Bahn" (পুরোটা Pos 1 — Plural!) + "fahren" (Pos 2 Plural Verb) + "heute pünktlich."।',
      explanationEn:
        'The compound subject "Sowohl der Bus als auch die Bahn" takes Position 1 and requires the plural verb "fahren" in Position 2.'
    },
    {
      id: 'ex-b1-k5-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „nicht nur ..., sondern auch“-যুক্ত একটি আইটি-কেন্দ্রিক B1 বাক্য তৈরি করো:',
      promptDe: '„সে শুধু ওয়েবসাইটই প্রোগ্রাম করে না, বরং মোবাইল অ্যাপও তৈরি করে।“',
      tokens: ['sondern', 'Webseiten,', 'auch', 'Er', 'mobile', 'nicht', 'programmiert', 'Apps.', 'entwickelt', 'nur'],
      answer: 'Er programmiert nicht nur Webseiten, sondern entwickelt auch mobile Apps.',
      explanationBn:
        '"Er programmiert nicht nur Webseiten," -> কমা -> "sondern entwickelt auch mobile Apps."।',
      explanationEn:
        'After the comma following "Webseiten,", "sondern" introduces the second verb phrase with "auch".'
    },
    {
      id: 'ex-b1-k5-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „weder ... noch“ দিয়ে নিখুঁত না-বোধক বাক্য তৈরি করো:',
      promptDe: '„সে সকালে না কড়া কফি পান করে, না কালো চা।“',
      tokens: ['Kaffee', 'trinkt', 'Tee.', 'Sie', 'schwarzen', 'noch', 'morgens', 'starken', 'weder'],
      answer: 'Sie trinkt morgens weder starken Kaffee noch schwarzen Tee.',
      explanationBn:
        '"Sie trinkt morgens" + "weder starken Kaffee" + "noch schwarzen Tee." (কমা নেই, কোনো "kein" নেই!)।',
      explanationEn:
        'The parallel accusative noun phrases "starken Kaffee" and "schwarzen Tee" are linked by "weder ... noch" without any comma or extra negation.'
    }
  ]
}



const b1Kapitel6: GrammarRule = {
  id: 'b1-kap-06-zweiteilige-konnektoren-2',
  level: 'B1',
  chapter: 'Kapitel 6',
  category: 'Satzbau & Syntax',
  titleDe: 'Zweiteilige Konnektoren II: entweder ... oder, einerseits ... andererseits, zwar ... aber, je ... desto / umso',
  titleBn: 'দুই-অংশের জোড়া কানেক্টর ২: বিকল্প, দুই দিকের যুক্তি, স্বীকারোক্তি এবং „যত ... তত“',
  titleEn: 'Two-Part Connectors II: entweder ... oder, einerseits ... andererseits, zwar ... aber, je ... desto / umso',
  formula:
    '১) entweder ... oder (বিকল্প): Entweder + [A], oder + [B]  (অথবা Verb-Inversion: Entweder + Verb + Subjekt ..., oder ...)\n' +
    '২) einerseits ... andererseits (দুই দিক): Einerseits + Verb (Pos 2) + Subjekt ..., andererseits + Verb (Pos 2) + Subjekt ...\n' +
    '৩) zwar ... aber ("হ্যাঁ বটে ... কিন্তু"): ... zwar ..., aber + Subjekt + Verb (Pos 2) ...\n' +
    '৪) je ... desto / umso ("যত ... তত"): Je + Komparativ + ... + Verb (ENDE), desto / umso + Komparativ + Verb (POS 2) + Subjekt ...',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "B1 যুক্তি ও বিতর্কের ৪টি মাস্টার টুল":\n' +
    'Goethe B1-এ **Sprechen Teil 2 (প্রেজেন্টেশন)** ও **Schreiben Teil 2 (মতামত লেখা)**-তে ৯০%+ নম্বর পেতে হলে শুধু নিজের কথা বললে হয় না—দুটো দিকের তুলনা করতে হয়! নিচের ৪টি জোড়া কানেক্টর ঠিক সেই কাজটাই করে:\n\n' +
    '১) entweder ... oder ("হয় এটা ... নয়তো ওটা" — চূড়ান্ত বিকল্প):\n' +
    'দুটোর মধ্যে যেকোনো একটি বেছে নিতেই হবে! দুটো সম্পূর্ণ বাক্য জোড়ার সময় `Entweder`-কে একদম Pos 0-এ (স্বাভাবিক: `Entweder du kommst, oder wir fahren`) অথবা Pos 1-এ (`Entweder kommst du, oder wir fahren`)—দুটোই শুদ্ধ! আর `oder` সবসময় Pos 0 (পরে স্বাভাবিক Subject + Verb)।\n\n' +
    '২) einerseits ... andererseits ("একদিকে ... অন্যদিকে" — ভারসাম্যপূর্ণ তর্ক):\n' +
    'কোনো বিষয়ের সুবিধা ও অসুবিধা (Vor- und Nachteile) পাশাপাশি দাঁড় করানোর #১ হাতিয়ার! ⚠️ Word Order সতর্কতা: এরা দুজনেই **Adverb** (Pos 0 নয়!)। তাই `Einerseits` বা `andererseits` দিয়ে বাক্য শুরু করলে **ঠিক পরের শব্দটিই Verb (Pos 2)** হবে! যেমন: "Einerseits **ist** es billig, andererseits **dauert** es lange." (চাইলে মাঝখানে Pos 3-এও রাখা যায়: "Es ist einerseits billig, andererseits dauert es lange.")।\n\n' +
    '৩) zwar ... aber ("স্বীকার করছি বটে ... কিন্তু" — ভদ্র ও বুদ্ধিমানের দ্বিমত):\n' +
    'সরাসরি "না" না বলে আগে অপর পক্ষের ভালো দিকটা স্বীকার করা (`zwar`), তারপর `aber` দিয়ে আসল সীমাবদ্ধতা বা টুইস্ট দেওয়া! এটি আসলে `obwohl`-এর (Kap 2) খুব কাছের বন্ধু:\n' +
    '   • Die Wohnung ist **zwar** klein, **aber** sie liegt sehr zentral. (= **Obwohl** die Wohnung klein ist, liegt sie sehr zentral!)\n' +
    'মনে রেখো: `zwar` সাধারণত Verb-এর পর বসে, আর `aber` হলো Pos 0 (কোনো Inversion নয়)।\n\n' +
    '৪) je ... desto / umso ("যত ... তত" — আনুপাতিক হ্রাস-বৃদ্ধির রাজমুকুট!):\n' +
    'এই নিয়মটি B1 পরীক্ষার পরীক্ষকদের সবচেয়ে প্রিয়—কারণ এতে একসাথে **Komparativ + Nebensatz + Hauptsatz-Inversion** থাকে!\n' +
    '   • `desto` এবং `umso` ১০০% সমার্থক (যেটা খুশি ব্যবহার করতে পারো)।\n' +
    '   • **১ম অংশ (`je` = Nebensatz)**: `Je` + [Komparativ: mehr / länger / öfter / besser] + Subject + ... + **Verb (বাক্যের শেষে!)**।\n' +
    '   • **২য় অংশ (`desto/umso` = Hauptsatz)**: `desto` + [Komparativ] + **Verb (সরাসরি Komparativ-এর ঠিক পরেই!)** + Subject ...!\n' +
    '   • 🔍 কেন Verb ঠিক `desto + Komparativ`-এর পরে আসে? কারণ `desto + Komparativ` (যেমন `desto besser`) পুরোটা মিলে একসাথে **Pos 1 (Vorfeld)** দখল করে! তাই জার্মান নিয়মে Pos 2-এ সাথে সাথেই Verb বসতে বাধ্য ("...desto besser **verstehe ich** die Sprache", ভুলেও "...desto besser ich verstehe" নয়!)।\n' +
    '   • মনে রেখো অনিয়মিত Komparativ: gut -> **besser**, viel -> **mehr**, gern -> **lieber**, hoch -> **höher**, groß -> **größer**, oft -> **öfter/häufiger**!\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Wenn ich mehr übe, dann spreche ich besser. Homeoffice ist gut, aber man ist allein."\n' +
    '• B1 (৯০%+ Elite): "Je mehr ich spreche, desto sicherer fühle ich mich. Einerseits bietet das Homeoffice viel Ruhe, andererseits fehlt mir der direkte Kontakt zu den Kollegen."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen: প্রশ্নে থাকবে "Je teurer, desto besser", আর টেক্সটে থাকতে পারে "Wenn der Preis steigt, steigt auch die Qualität"! আবার `zwar ... aber` ও `obwohl` পরীক্ষায় অদলবদল করে প্রশ্ন আসে।\n' +
    '• Schreiben & Sprechen (Teil 2): আপনার প্রেজেন্টেশনের "Vor- und Nachteile" অংশে একবার `Einerseits ..., andererseits ...`, একটি `... zwar ..., aber ...` এবং উপসংহারে একটি `Je ..., desto ...` বললেই ৯০%+ স্কোর পাকা!',
  explanationEn:
    'This second group of two-part connectors powers B1-level argumentation, weighing pros and cons, and expressing proportional relationships. "entweder ... oder" offers a strict choice (either ... or). "einerseits ... andererseits" contrasts two sides of an argument; since both are adverbs, placing either at the start of a clause forces verb-second inversion. "zwar ... aber" concedes a point ("admittedly ... but") and closely paraphrases "obwohl". Finally, "je ... desto / umso" ("the more ..., the more ...") combines a subordinate "je"-clause (finite verb at the end) with a main "desto/umso"-clause where "desto/umso + comparative" occupies Position 1, pulling the finite verb directly after the comparative before the subject.',
  tables: [
    {
      title: '১. Zweiteilige Konnektoren II — পূর্ণাঙ্গ কাঠামো ও Word Order ছক',
      headers: ['কানেক্টর', 'বাংলা অর্থ', 'Word Order-এর মূল সূত্র', 'উদাহরণ'],
      rows: [
        [
          'entweder ... oder',
          'হয় ... নয়তো',
          'Pos 0 (বা Entweder-এ Inversion অনুমোদিত); কমা ঐচ্ছিক/বাক্যে বসে',
          'Entweder du lernst jetzt, oder wir verschieben den Test.'
        ],
        [
          'einerseits ... andererseits',
          'একদিকে ... অন্যদিকে',
          'দুটোই Adverb! শুরুতে বসলে দুদিকেই Inversion (Verb Pos 2)',
          'Einerseits spart es Zeit, andererseits kostet es viel Geld.'
        ],
        [
          'zwar ... aber',
          'বটে/স্বীকার করছি ... কিন্তু',
          'zwar = ভেতরে/শুরুতে (Inversion); aber = Pos 0 (Verb স্বাভাবিক)',
          'Das Handy ist zwar teuer, aber die Kamera ist perfekt.'
        ],
        [
          'je ... desto / umso',
          'যত ... তত',
          'je-অংশ: Verb শেষে! desto-অংশ: desto + Komparativ + Verb + Subj!',
          'Je mehr man liest, desto schneller wächst der Wortschatz.'
        ]
      ]
    },
    {
      title: '২. „je ... desto / umso“ মাইক্রো-অ্যানাটমি (Komparativ + Noun ডেক্লিনেশন)',
      headers: ['ব্যবহারের ধরন', '„je“-অংশ (Verb শেষে)', '„desto/umso“-অংশ (Verb সরাসরি পরে)'],
      rows: [
        [
          'সাধারণ বিশেষণ/ক্রিয়াবিশেষণ',
          'Je länger ich hier wohne,',
          'desto wohler fühle ich mich.'
        ],
        [
          'অনিয়মিত Komparativ',
          'Je besser die Planung ist,',
          'umso weniger Stress haben wir.'
        ],
        [
          'Noun-এর আগে (Adjektivendung সহ!)',
          'Je größere Fortschritte er macht,',
          'desto bessere Chancen hat er.'
        ]
      ]
    },
    {
      title: '৩. Sprechen & Schreiben সিনোনিম ব্রিজ (৯০%+ ফর্মুলা)',
      headers: ['বৈপরীত্য বোঝাতে', 'বিকল্প / যুক্তি সাজাতে'],
      rows: [
        [
          'zwar ... aber  <--->  obwohl (Kap 2)',
          'Entweder ... oder (চূড়ান্ত পছন্দ)'
        ],
        [
          'einerseits ... andererseits  <--->  Vor- und Nachteile',
          'Je ... desto  <--->  Wenn ..., dann ... (আরও বেশি স্মার্ট রূপ!)'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (einerseits...andererseits)',
          'Einerseits',
          'spart',
          'man Zeit, andererseits fehlt oft',
          'der persönliche Kontakt.'
        ],
        [
          'হ্যাঁ-বোধক (je ... desto)',
          'Je öfter man übt, (NS)',
          'desto sicherer (হিসাবে সাথে Verb ->) spricht',
          'man im Gespräch',
          'auf Deutsch.'
        ],
        [
          'না-বোধক (zwar ... aber)',
          'Der Bewerber',
          'hat',
          'zwar keine Erfahrung, aber er macht',
          'fast keine Fehler.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (entweder...oder)',
          '∅ (Ja/Nein-Frage)',
          'Fährst',
          'du entweder nach Berlin oder bleibst',
          'du hier?'
        ],
        [
          'W-প্রশ্ন (zwar ... aber)',
          'Warum',
          'ist',
          'der Zug zwar pünktlich gestartet,',
          'kommt aber zu spät an?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. „je ... desto / umso“-এর স্বর্ণসূত্র: ১ম অংশে Verb যাবে একদম শেষে, আর ২য় অংশে "desto + Komparativ"-এর ঠিক গা ঘেঁষেই বসবে ২য় বাক্যের Verb! (যেমন: "Je mehr du schläfst, desto fitter **bist** du.")।',
    '২. কখনোই "desto ... je" অর্ডারে সাধারণ বাক্য শুরু করবে না! প্রথমে সবসময় `Je ...`, পরে `desto / umso ...`। (শুধু প্রশ্নের ভেতরে কখনো কখনো উল্টো হয়: "Lernt man umso schneller, je mehr man spricht?")।',
    '৩. „einerseits ... andererseits“ শুরুতে এলে দুদিকেই Inversion হয়: "Einerseits **möchte** ich ..., andererseits **muss** ich ..."। এদের পর কখনোই সরাসরি Subject বসাবে না!',
    '৪. „zwar“-এর অবস্থান: এটি একটি ছোট অ্যাডভার্ব। একে মূল Verb-এর ঠিক পরে রাখাই সবচেয়ে প্রাকৃতিক ("Das Gerät ist **zwar** alt, **aber** es läuft gut.")।',
    '৫. „desto“ ও „umso“-এর মধ্যে কোনো অর্থের পার্থক্য নেই—দুটোই ১০০% শুদ্ধ ও সমার্থক! লেখার সৌন্দর্য বাড়াতে একটি অনুচ্ছেদে একবার `desto`, আরেকবার `umso` ব্যবহার করতে পারো।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ („je ... desto“-তে ২য় অংশে Verb শেষে পাঠানো বা Subject-এর পর বসানো): শিক্ষার্থীরা `je`-কে দেখে `desto`-কেও Nebensatz ভেবে ফেলে বা সাধারণ বাক্যের মতো লেখে: ❌ "Je länger ich warte, desto nervöser ich werde." অথবা ❌ "Je länger ich warte, desto ich werde nervöser." কেন ভুল: `desto + Komparativ` মিলে পুরো Pos 1 দখল করে, তাই Verb Pos 2-এ থাকতে বাধ্য! সঠিক রূপ: ✅ "Je länger ich warte, desto nervöser werde ich."',
    'ভুলের এক্স-রে ২ („je“-অংশে Verb শেষে না পাঠানো): ❌ "Je mehr ich lerne Deutsch, desto besser spreche ich." কেন ভুল: `je`-অংশটি একটি Nebensatz! সঠিক রূপ: ✅ "Je mehr Deutsch ich lerne, desto besser spreche ich."',
    'ভুলের এক্স-রে ৩ („einerseits / andererseits“-এ Inversion ভুলে যাওয়া): ❌ "Einerseits die Wohnung ist schön, andererseits sie ist zu teuer." কেন ভুল: `einerseits` এবং `andererseits` Pos 0 নয়, এরা Pos 1 নেয়! সঠিক রূপ: ✅ "Einerseits ist die Wohnung schön, andererseits ist sie zu teuer."',
    'ভুলের এক্স-রে ৪ („je ... desto“-তে Komparativ ভুলে Positiv রাখা বা "als" লাগানো): ❌ "Je viel ich übe, desto gut werde ich." অথবা ❌ "desto besser als"। সঠিক রূপ: "Je **mehr** ich übe, desto **besser** werde ich."'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Nach dem B1-Kurs mache ich entweder ein kurzes Praktikum in einer IT-Firma oder eine duale Ausbildung.',
      pronunciationBn: 'নাখ ডেম বি-আইন্স-কুরস মাখে ইখ এন্টভেডার আইন কুর্টসেস প্রাকটিকুম ইন আইনার আই-টি-ফির্মা ওডার আইনে ডুয়ালে আউসবিল্ডুং।',
      meaningEn: 'After the B1 course, I will do either a short internship at an IT company or a dual vocational training.',
      meaningBn: 'বি১ কোর্সের পর আমি হয় কোনো আইটি কোম্পানিতে একটি সংক্ষিপ্ত ইন্টার্নশিপ করব, নয়তো একটি ডুয়াল আউসবিল্ডুং করব।',
      kind: 'affirmative',
      noteBn: 'ভবিষ্যৎ পরিকল্পনা জানাতে দুটি Akkusativ বিকল্পকে "entweder ... oder" দিয়ে জোড়া হয়েছে।',
      positionGrid: {
        pos1: 'Nach dem B1-Kurs',
        pos2: 'mache',
        pos3: 'ich entweder ein kurzes Praktikum in einer IT-Firma',
        ende: 'oder eine duale Ausbildung.'
      }
    },
    {
      german: 'Einerseits spart man im Homeoffice viel Fahrzeit, andererseits fehlt den Kollegen oft der direkte Austausch.',
      pronunciationBn: 'আইনার্জাইটস শ্পার্ট মান ইম হোমঅফিস ফিল ফার্সাইট, আন্ডারার্জাইটস ফেল্ট ডেন কোলেগেন অফট ডেয়ার ডিরেক্টে আউসটাউশ।',
      meaningEn: 'On the one hand, one saves a lot of commuting time working from home; on the other hand, colleagues often lack direct exchange.',
      meaningBn: 'একদিকে হোমঅফিসে যাতায়াতের অনেক সময় বাঁচে, অন্যদিকে সহকর্মীদের মাঝে প্রায়ই সরাসরি মতবিনিময়ের অভাব থাকে।',
      kind: 'affirmative',
      noteBn: 'খেয়াল করো: "Einerseits"-এর পরপরই "spart" (Pos 2) এবং কমার পর "andererseits"-এর পরপরই "fehlt" (Pos 2) বসেছে!',
      positionGrid: {
        pos1: 'Einerseits',
        pos2: 'spart',
        pos3: 'man im Homeoffice viel Fahrzeit, andererseits fehlt den Kollegen oft',
        ende: 'der direkte Austausch.'
      }
    },
    {
      german: 'Dieses neue Notebook ist zwar etwas teurer, aber der Akku hält problemlos zwölf Stunden lang.',
      pronunciationBn: 'ডিজেস নয়ে নোটবুক ইস্ট সোয়ার এটভাস টয়রার, আবার ডেয়ার আকু হেল্ট প্রবলেমলোস সোয়েল্ফ শ্টুন্ডেন লাং।',
      meaningEn: 'This new notebook is admittedly somewhat more expensive, but the battery easily lasts twelve hours.',
      meaningBn: 'এই নতুন নোটবুকটি একটু বেশি দামি বটে, কিন্তু এর ব্যাটারি অনায়াসে বারো ঘণ্টা চলে।',
      kind: 'affirmative',
      noteBn: '"zwar" বসেছে Verb "ist"-এর পরে, আর "aber" Pos 0 হওয়ায় পরের বাক্যে স্বাভাবিক order ("der Akku hält") বজায় আছে।',
      positionGrid: {
        pos1: 'Dieses neue Notebook',
        pos2: 'ist',
        pos3: 'zwar etwas teurer, aber',
        ende: 'der Akku hält problemlos zwölf Stunden lang.'
      }
    },
    {
      german: 'Je häufiger man schwierige Wörter im Alltag benutzt, desto schneller bleiben sie dauerhaft im Gedächtnis.',
      pronunciationBn: 'ইয়ে হয়েফিগার মান শ্ভিরিগে ভ্যর্টার ইম আল্টাগ বেনুটসট, ডেস্টো শ্নেলার ব্লাইবেন জি ডাউয়ারহাফট ইম গেডেখটনিস।',
      meaningEn: 'The more frequently one uses difficult words in everyday life, the faster they stay permanently in memory.',
      meaningBn: 'দৈনন্দিন জীবনে কঠিন শব্দগুলো যত বেশি ব্যবহার করা হয়, তত দ্রুত সেগুলো স্থায়ীভাবে স্মৃতিতে থেকে যায়।',
      kind: 'affirmative',
      noteBn: '"je"-অংশে "benutzt" একদম শেষে! আর ২য় অংশে "desto schneller"-এর ঠিক পরেই Verb "bleiben" (Subject "sie"-এর আগে!)।',
      positionGrid: {
        pos1: 'Je häufiger man schwierige Wörter im Alltag benutzt,',
        pos2: 'desto schneller -> bleiben',
        pos3: 'sie dauerhaft',
        ende: 'im Gedächtnis.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Entweder lösen wir das Softwareproblem sofort, oder der neue Online-Shop funktioniert morgen überhaupt nicht.',
      pronunciationBn: 'এন্টভেডার ল্যোজেন ভিয়ার দাস সফটওয়্যারপ্রবলেম জোফর্ট, ওডার ডেয়ার নয়ে অনলাইন-শপ ফুঙ্কটসিওনিয়ার্ট মরগেন উবারহাউপ্ট নিখট।',
      meaningEn: 'Either we solve the software problem immediately, or the new online shop will not work at all tomorrow.',
      meaningBn: 'হয় আমরা এখনই সফটওয়্যার সমস্যাটি সমাধান করব, নয়তো আগামীকাল নতুন অনলাইন শপটি একদমই কাজ করবে না।',
      kind: 'negative',
      noteBn: 'এখানে "Entweder" Pos 1 নিয়েছে বলে "lösen" (Pos 2) আগে এসেছে, আর ২য় অংশে "nicht" দিয়ে সতর্কবার্তা দেওয়া হয়েছে।',
      positionGrid: {
        pos1: 'Entweder',
        pos2: 'lösen',
        pos3: 'wir das Softwareproblem sofort, oder der neue Online-Shop funktioniert morgen',
        ende: 'überhaupt nicht.'
      }
    },
    {
      german: 'Einerseits möchte ich meinen sicheren Job nicht sofort aufgeben, andererseits habe ich dort keine Aufstiegschancen.',
      pronunciationBn: 'আইনার্জাইটস ম্যোখটে ইখ মাইনেন জিখেরেন জব নিখট জোফর্ট আউফগেবেন, আন্ডারার্জাইটস হাবে ইখ ডর্ট কাইনে আউফশ্টিগ্সশানসেন।',
      meaningEn: 'On the one hand, I do not want to give up my secure job immediately; on the other hand, I have no promotion prospects there.',
      meaningBn: 'একদিকে আমি এখনই আমার নিরাপদ চাকরিটি ছাড়তে চাই না, অন্যদিকে সেখানে আমার পদোন্নতির কোনো সুযোগও নেই।',
      kind: 'negative',
      noteBn: 'পেশাগত দ্বিধা প্রকাশের চমৎকার B1 উদাহরণ! দুদিকেই Inversion ("möchte ich" এবং "habe ich")।',
      positionGrid: {
        pos1: 'Einerseits',
        pos2: 'möchte',
        pos3: 'ich meinen sicheren Job nicht sofort aufgeben, andererseits habe ich dort',
        ende: 'keine Aufstiegschancen.'
      }
    },
    {
      german: 'Der neue Praktikant hat zwar noch nicht viel Berufserfahrung, aber er macht fast keine Flüchtigkeitsfehler.',
      pronunciationBn: 'ডেয়ার নয়ে প্রাকটিকান্ট হাট সোয়ার নখ নিখট ফিল বেরুফ্সএয়ারফারুং, আবার এয়ার মাখট ফাস্ট কাইনে ফ্ল্যুখটিখকাইটসফেলার।',
      meaningEn: 'The new intern does not yet have much work experience, admittedly, but he makes almost no careless mistakes.',
      meaningBn: 'নতুন ইন্টার্নটির এখনো তেমন কাজের অভিজ্ঞতা নেই বটে, কিন্তু সে প্রায় কোনো অসাবধানতাবশত ভুল করে না।',
      kind: 'negative',
      noteBn: 'প্রথম অংশে সীমাবদ্ধতা স্বীকার করে ("noch nicht viel") দ্বিতীয় অংশে পজিটিভ প্রশংসা ("fast keine Fehler")!',
      positionGrid: {
        pos1: 'Der neue Praktikant',
        pos2: 'hat',
        pos3: 'zwar noch nicht viel Berufserfahrung, aber',
        ende: 'er macht fast keine Flüchtigkeitsfehler.'
      }
    },
    {
      german: 'Je später ein Kunde seine Rechnung bezahlt, desto länger kann die Firma keine neuen Geräte bestellen.',
      pronunciationBn: 'ইয়ে শ্পেটার আইন কুন্ডে জাইনে রেখনুং বেসাল্ট, ডেস্টো লেঙ্গার কান ডি ফির্মা কাইনে নয়েইন গেরেটে বেশ্টেলেন।',
      meaningEn: 'The later a customer pays their invoice, the longer the company cannot order any new equipment.',
      meaningBn: 'একজন গ্রাহক যত দেরিতে তার বিল পরিশোধ করেন, কোম্পানিটি তত বেশি সময় ধরে নতুন কোনো যন্ত্রপাতি অর্ডার করতে পারে না।',
      kind: 'negative',
      noteBn: 'খেয়াল করো: "desto länger" (Pos 1) -> ঠিক পরেই Modalverb "kann" (Pos 2) -> Subject "die Firma" -> "keine neuen Geräte bestellen."!',
      positionGrid: {
        pos1: 'Je später ein Kunde seine Rechnung bezahlt,',
        pos2: 'desto länger -> kann',
        pos3: 'die Firma keine neuen Geräte',
        ende: 'bestellen.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Möchtest du am langen Wochenende entweder nach Hamburg fahren oder lieber gemütlich zu Hause bleiben?',
      pronunciationBn: 'ম্যোখটেস্ট দু আম লাঙ্গেন ভোখেনএন্ডে এন্টভেডার নাখ হামবুর্গ ফারেন ওডার লিবার গেম্যুটলিখ সু হাউজে ব্লাইবেন?',
      meaningEn: 'On the long weekend, would you like either to go to Hamburg or rather to stay comfortably at home?',
      meaningBn: 'দীর্ঘ সপ্তাহান্তে তুমি কি হয় হামবুর্গে ঘুরতে যেতে চাও, নয়তো আরামে বাড়িতে থাকতে চাও?',
      kind: 'yesNoQuestion',
      noteBn: 'বিকল্প প্রস্তাব দেওয়ার জন্য Sprechen Teil 3-তে দারুণ একটি প্রশ্ন!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Möchtest',
        pos3: 'du am langen Wochenende entweder nach Hamburg fahren',
        ende: 'oder lieber gemütlich zu Hause bleiben?'
      }
    },
    {
      german: 'Ist die Wohnung zwar ziemlich klein, aber liegt sie dafür direkt neben der nächsten U-Bahn-Station?',
      pronunciationBn: 'ইস্ট ডি ভোনুং সোয়ার সিমলিখ ক্লাইন, আবার লিগট জি ডাফ্যুয়ার ডিরেক্ট নেবেন ডেয়ার নেখ্সটেন উ-বান-শ্টাটসিওন?',
      meaningEn: 'Is the apartment admittedly quite small, yet located right next to the nearest subway station?',
      meaningBn: 'বাসাটি বেশ ছোট বটে, কিন্তু এর বিনিময়ে সেটি কি ঠিক পাশের মেট্রো স্টেশনের কাছেই অবস্থিত?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্ন হওয়ায় "aber"-এর পরের অংশটিও প্রশ্নবোধক রূপ ("liegt sie...") ধরে রেখেছে!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Ist',
        pos3: 'die Wohnung zwar ziemlich klein, aber liegt sie dafür direkt neben',
        ende: 'der nächsten U-Bahn-Station?'
      }
    },
    {
      german: 'Findest du es einerseits wichtig, im Team zu arbeiten, andererseits aber auch gut, eigene Aufgaben selbst zu lösen?',
      pronunciationBn: 'ফিন্ডেস্ট দু এস আইনার্জাইটস ভিখটিখ, ইম টিম সু আরবাইটেন, আন্ডারার্জাইটস আবার আউখ গুট, আইগেনে আউফগাবেন জেল্বস্ট সু ল্যোজেন?',
      meaningEn: 'Do you find it important on the one hand to work in a team, yet on the other hand also good to solve your own tasks independently?',
      meaningBn: 'তুমি কি একদিকে টিমে কাজ করাটাকে গুরুত্বপূর্ণ মনে করো, আর অন্যদিকে নিজের কাজগুলো একা সমাধান করাটাকেও ভালো মনে করো?',
      kind: 'yesNoQuestion',
      noteBn: 'প্রশ্নের ভেতরে "einerseits ... andererseits" সুন্দরভাবে দুটি "zu + Infinitiv" ধারণা তুলনা করেছে!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Findest',
        pos3: 'du es einerseits wichtig, ... andererseits aber auch gut,',
        ende: 'eigene Aufgaben selbst zu lösen?'
      }
    },
    {
      german: 'Wird eine ICE-Fahrkarte eigentlich umso teurer, je später man sie vor der Reise online bucht?',
      pronunciationBn: 'ভিয়ার্ড আইনে ই-সে-এ-ফারকার্টে আইগেন্টলিখ উমজো টয়রার, ইয়ে শ্পেটার মান জি ফোর ডেয়ার রাইজে অনলাইন বুখট?',
      meaningEn: 'Does an ICE train ticket actually become all the more expensive the later one books it online before the trip?',
      meaningBn: 'ভ্রমণের আগে যত দেরিতে অনলাইনে বুক করা হয়, আইসিই ট্রেনের টিকিট কি আসলে তত বেশি দামি হয়ে যায়?',
      kind: 'yesNoQuestion',
      noteBn: 'প্রশ্নবোধক বাক্যে (এবং পরোক্ষ বিবৃতিতে) অনেক সময় "umso + Komparativ" আগে ও "je..." পরে বসে—এটি একটি চমৎকার উচ্চস্তরের রীতি!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Wird',
        pos3: 'eine ICE-Fahrkarte eigentlich umso teurer,',
        ende: 'je später man sie vor der Reise online bucht?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Wann entscheiden wir endlich, ob wir entweder die alte Software behalten oder ein neues System kaufen?',
      pronunciationBn: 'ভান এন্টশাইডেন ভিয়ার এন্ডলিখ, অব ভিয়ার এন্টভেডার ডি আল্টে সফটওয়্যার বেহাল্টেন ওডার আইন নয়েস সিস্টেম কাউফেন?',
      meaningEn: 'When will we finally decide whether we will either keep the old software or buy a new system?',
      meaningBn: 'আমরা অবশেষে কবে সিদ্ধান্ত নেব যে আমরা হয় পুরোনো সফটওয়্যারটি রাখব, নয়তো একটি নতুন সিস্টেম কিনব?',
      kind: 'wQuestion',
      noteBn: '"ob"-এর ভেতরে দুটি বিকল্প Verb Phrase কে "entweder ... oder" যুক্ত করেছে—দুদিকেই Verb শেষে!',
      positionGrid: {
        pos1: 'Wann',
        pos2: 'entscheiden',
        pos3: 'wir endlich,',
        ende: 'ob wir entweder die alte Software behalten oder ein neues System kaufen?'
      }
    },
    {
      german: 'Wie kommt es, dass der Zug zwar pünktlich gestartet ist, aber trotzdem mit zwanzig Minuten Verspätung ankommt?',
      pronunciationBn: 'ভি কম্ট এস, দাস ডেয়ার সুগ সোয়ার প্যুঙ্কটলিখ গেশ্টার্টেট ইস্ট, আবার ট্রটসডেম মিট সোয়ানসিখ মিনুটেন ফেয়ারশ্পেটুং আনকম্ট?',
      meaningEn: 'How come the train admittedly departed on time, yet still arrives twenty minutes late?',
      meaningBn: 'এমনটা কীভাবে হলো যে ট্রেনটি সময়মতোই ছেড়েছে বটে, কিন্তু তা সত্ত্বেও বিশ মিনিট দেরিতে পৌঁছাচ্ছে?',
      kind: 'wQuestion',
      noteBn: 'কথাবার্তার স্বাভাবিক W-প্রশ্ন: "zwar ... aber trotzdem" দিয়ে অবাক হওয়া প্রকাশ করা হয়েছে!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'kommt',
        pos3: 'es,',
        ende: 'dass der Zug zwar pünktlich gestartet ist, aber trotzdem ... ankommt?'
      }
    },
    {
      german: 'Warum fällt vielen Lernenden die Grammatik umso leichter, je öfter sie deutsche Podcasts und Dialoge hören?',
      pronunciationBn: 'ভারুম ফেল্ট ফিলেন ল্যার্নেন্ডেন ডি গ্রামাটিক উমজো লাইখটার, ইয়ে অফটার জি ডয়েশে পডকাস্টস উন্ড ডিয়ালোগে হ্যোরেন?',
      meaningEn: 'Why does grammar become all the easier for many learners the more often they listen to German podcasts and dialogues?',
      meaningBn: 'অনেক শিক্ষার্থীর কাছে ব্যাকরণ তত বেশি সহজ মনে হয় কেন, যত বেশি তারা জার্মান পডকাস্ট ও সংলাপ শোনেন?',
      kind: 'wQuestion',
      noteBn: 'W-প্রশ্নে মূল প্রশ্ন কাঠামো ঠিক রাখতে "umso leichter" আগে বসেছে এবং "je öfter ... hören?" শেষে Nebensatz হিসেবে বসেছে।',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'fällt',
        pos3: 'vielen Lernenden die Grammatik umso leichter,',
        ende: 'je öfter sie deutsche Podcasts und Dialoge hören?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k6-01',
      type: 'fillBlank',
      promptBn: 'শূন্যস্থানে বিকল্প বোঝাতে সঠিক জোড়া শব্দটি বসাও:',
      promptDe: 'Entweder wir buchen die Bahntickets noch heute Abend, ___ alle günstigen Plätze sind morgen ausverkauft.',
      choices: ['oder', 'noch', 'aber', 'desto'],
      answer: 'oder',
      explanationBn:
        '"Entweder"-এর জোড়া হলো "oder" ("হয় আজ সন্ধ্যায় বুক করব, নয়তো কাল সব সস্তা সিট শেষ হয়ে যাবে")।',
      explanationEn:
        '"Entweder" always pairs with "oder" to present two mutually exclusive alternatives.'
    },
    {
      id: 'ex-b1-k6-02',
      type: 'fillBlank',
      promptBn: 'দুটি দিকের যুক্তি (Inversion খেয়াল করো!): শূন্যস্থানে কী বসবে?',
      promptDe: 'Einerseits ist das Leben in Berlin sehr spannend, ___ sind die Mieten dort extrem hoch.',
      choices: ['andererseits', 'sondern auch', 'oder', 'aber'],
      answer: 'andererseits',
      explanationBn:
        'প্রথমে "Einerseits" আছে, আর শূন্যস্থানের ঠিক পরেই Verb "sind" (Inversion!) বসেছে। "aber" Pos 0 হওয়ায় Inversion করে না—তাই কেবল "andererseits" সঠিক!',
      explanationEn:
        '"Einerseits" pairs with "andererseits", which also triggers the verb-second inversion ("sind die Mieten") immediately after it.'
    },
    {
      id: 'ex-b1-k6-03',
      type: 'fillBlank',
      promptBn: 'স্বীকারোক্তি ও সীমাবদ্ধতা („... হ্যাঁ বটে, কিন্তু ...“): শূন্যস্থানে সঠিক শব্দ বসাও:',
      promptDe: 'Mein alter Laptop ist ___ schon sechs Jahre alt, aber für das Programmieren reicht er noch aus.',
      choices: ['zwar', 'weder', 'je', 'entweder'],
      answer: 'zwar',
      explanationBn:
        'প্রথম অংশে একটি সীমাবদ্ধতা স্বীকার করে পরে "aber" দিয়ে ইতিবাচক দিক বলা হয়েছে—তাই "zwar ... aber" বসবে।',
      explanationEn:
        '"zwar ... aber" is used to concede a point ("admittedly") before introducing a contrasting statement with "aber".'
    },
    {
      id: 'ex-b1-k6-04',
      type: 'fillBlank',
      promptBn: '„je ... desto“ পরীক্ষায় Komparativ যাচাই: শূন্যস্থানে কোন রূপটি বসবে?',
      promptDe: 'Je mehr du jeden Tag laut auf Deutsch sprichst, desto ___ wirst du im Gespräch.',
      choices: ['sicherer', 'sicher', 'am sichersten', 'mehr sicher'],
      answer: 'sicherer',
      explanationBn:
        '"je ... desto"-এর উভয় অংশেই অবশ্যই **Komparativ** বসে! "sicher"-এর Komparativ হলো "sicherer" (কখনোই Positiv "sicher" বা Superlativ "am sichersten" নয়)।',
      explanationEn:
        'Both halves of "je ... desto" strictly require the comparative form. The comparative of "sicher" is "sicherer".'
    },
    {
      id: 'ex-b1-k6-05',
      type: 'transform',
      promptBn: 'A2 থেকে ৯০%+ B1 রূপান্তর: সাধারণ „Wenn“-বাক্যটিকে „je ... desto“ দিয়ে ৯০%+ মানের B1 বাক্যে রূপান্তর করো:',
      promptDe: 'A2: „Wenn man viel übt, dann wird man auch besser.“',
      choices: [
        'Je mehr man übt, desto besser wird man.',
        'Je mehr man übt, desto besser man wird.',
        'Je viel man übt, desto gut wird man.',
        'Je man mehr übt, umso wird man besser.'
      ],
      answer: 'Je mehr man übt, desto besser wird man.',
      explanationBn:
        '১ম অংশে "Je mehr man übt," (Verb শেষে!) এবং ২য় অংশে "desto besser" (Pos 1)-এর ঠিক পরেই Verb "wird" ও Subject "man" বসেছে। সাথে "viel -> mehr" ও "gut -> besser" সঠিকভাবে ব্যবহৃত হয়েছে।',
      explanationEn:
        'Option 1 correctly uses the irregular comparatives ("mehr", "besser"), places "übt" at the end of the "je"-clause, and puts the verb "wird" immediately after "desto besser".'
    },
    {
      id: 'ex-b1-k6-06',
      type: 'transform',
      promptBn: 'Error X-Ray (Goethe B1-এর #১ „je ... desto“ Word Order ভুল সংশোধন): সঠিক রূপটি বেছে নাও:',
      promptDe: 'ভুল বাক্য: „Je länger ich auf die Antwort warte, desto ich werde nervöser.“',
      choices: [
        'Je länger ich auf die Antwort warte, desto nervöser werde ich.',
        'Je länger ich auf die Antwort warte, desto nervöser ich werde.',
        'Je länger warte ich auf die Antwort, desto nervöser werde ich.',
        'Je länger ich auf die Antwort warte, umso ich nervöser werde.'
      ],
      answer: 'Je länger ich auf die Antwort warte, desto nervöser werde ich.',
      explanationBn:
        '২য় অংশে "desto" একা বসে না—এর সাথেই Komparativ ("desto nervöser") বসে পুরো Pos 1 নেয়, এবং ঠিক তারপরেই Pos 2-এ Verb ("werde") ও Pos 3-এ Subject ("ich") আসে!',
      explanationEn:
        'In the second clause, "desto nervöser" forms one unit in Position 1, so the conjugated verb "werde" must immediately follow it before the subject "ich".'
    },
    {
      id: 'ex-b1-k6-07',
      type: 'transform',
      promptBn: 'Lesen/Schreiben সিনোনিম ট্রান্সফর্মেশন: „obwohl“-বাক্যটিকে অর্থ ঠিক রেখে „zwar ... aber“ দিয়ে লেখো:',
      promptDe: '„Obwohl die Arbeit manchmal anstrengend ist, macht sie mir sehr viel Spaß.“',
      choices: [
        'Die Arbeit ist zwar manchmal anstrengend, aber sie macht mir sehr viel Spaß.',
        'Die Arbeit macht zwar viel Spaß, aber sie ist manchmal anstrengend.',
        'Zwar die Arbeit ist manchmal anstrengend, aber macht sie mir Spaß.',
        'Die Arbeit ist zwar manchmal anstrengend, trotzdem aber macht sie Spaß.'
      ],
      answer: 'Die Arbeit ist zwar manchmal anstrengend, aber sie macht mir sehr viel Spaß.',
      explanationBn:
        '"zwar" সীমাবদ্ধতার সাথে ("anstrengend") বসবে এবং "aber" মূল পজিটিভ অনুভূতির সাথে ("macht sie mir Spaß") বসবে। ২য় অপশনে জোরের দিকটি উল্টে গেছে, আর ৩য় অপশনে Inversion মিস হয়েছে।',
      explanationEn:
        '"zwar" attaches to the conceded obstacle ("anstrengend") and "aber" introduces the main positive point, with standard main-clause word order after "aber".'
    },
    {
      id: 'ex-b1-k6-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Je ... desto“-যুক্ত নিখুঁত B1 বাক্য তৈরি করো (Verb-এর স্থান সাবধান!):',
      promptDe: '„লিসা যত বেশি অঙ্ক/অনুশীলন সমাধান করে, সে তত বেশি আত্মবিশ্বাসী হয়।“',
      tokens: ['wird', 'Aufgaben', 'Je', 'mehr', 'sie.', 'sicherer', 'löst,', 'Lisa', 'desto'],
      answer: 'Je mehr Aufgaben Lisa löst, desto sicherer wird sie.',
      explanationBn:
        '"Je mehr Aufgaben Lisa löst," ("löst" শেষে!) + "desto sicherer" + Verb "wird" + Subject "sie."।',
      explanationEn:
        'The "je"-clause ends with "löst,", and the main clause places the verb "wird" right after "desto sicherer" before "sie".'
    },
    {
      id: 'ex-b1-k6-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „zwar ... aber“ দিয়ে একটি পেশাগত B1 বাক্য তৈরি করো:',
      promptDe: '„আমার নতুন চাকরিটি পরিশ্রমসাধ্য বটে, কিন্তু টিমটি আমাকে সাহায্য করে।“',
      tokens: ['das', 'zwar', 'hilft', 'Mein', 'Job', 'aber', 'mir.', 'ist', 'Team', 'anstrengend,', 'neuer'],
      answer: 'Mein neuer Job ist zwar anstrengend, aber das Team hilft mir.',
      explanationBn:
        '"Mein neuer Job ist zwar anstrengend," -> কমা -> "aber das Team hilft mir." ("aber" Pos 0, তাই "das Team" আগে ও "hilft" Pos 2-এ)।',
      explanationEn:
        '"zwar" follows the verb "ist" in the first clause, while "aber" connects the second main clause with normal subject-verb word order.'
    },
    {
      id: 'ex-b1-k6-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Einerseits ... andererseits“ দিয়ে একটি ৯০%+ বিতর্কের বাক্য গড়ো (দুদিকেই Inversion!):',
      promptDe: '„একদিকে হোমঅফিস সময় বাঁচায়, অন্যদিকে সরাসরি কথোপকথনের অভাব থাকে।“',
      tokens: ['Gespräche.', 'spart', 'Homeoffice', 'Einerseits', 'echte', 'fehlen', 'Zeit,', 'andererseits'],
      answer: 'Einerseits spart Homeoffice Zeit, andererseits fehlen echte Gespräche.',
      explanationBn:
        '"Einerseits" (Pos 1) -> Verb "spart" (Pos 2) -> "Homeoffice Zeit," -> "andererseits" (Pos 1) -> Verb "fehlen" (Pos 2) -> "echte Gespräche."।',
      explanationEn:
        'Both "Einerseits" and "andererseits" occupy Position 1 in their respective clauses, forcing the finite verbs "spart" and "fehlen" into Position 2.'
    }
  ]
}









export const b1Kapitel4_6: GrammarRule[] = [
  b1Kapitel4,
  b1Kapitel5,
  b1Kapitel6
]