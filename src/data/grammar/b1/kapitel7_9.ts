import type { GrammarRule } from '../../../types/grammar'




const b1Kapitel7: GrammarRule = {
  id: 'b1-kap-07-woche-1-mega-review',
  level: 'B1',
  chapter: 'Kapitel 7',
  category: 'Satzbau & Syntax',
  titleDe: 'Woche 1 Mega-Review: B1-Konnektoren & Komplexe Satzarchitektur',
  titleBn: 'সপ্তাহ ১ মেগা-রিভিউ: সব B1 কানেক্টর ও জটিল বাক্য নির্মাণের পূর্ণাঙ্গ আর্কিটেকচার',
  titleEn: 'Week 1 Mega Review: B1 Connectors & Complex Sentence Architecture',
  formula:
    '🟢 Pos 0 (সমান্তরাল): und, oder, aber, denn, sondern, (entweder) -> সাবজেক্ট + Verb স্বাভাবিক\n' +
    '🟡 Pos 1 (Inversion): deshalb, deswegen, trotzdem, einerseits/andererseits, trotz/wegen + Genitiv, desto/umso + Komp. -> ঠিক পরের শব্দই Verb (Pos 2)!\n' +
    '🔴 Nebensatz (Verb-Ende): weil, da, sodass, obwohl, damit, dass, ob, je + Komp. -> কনজুগেটেড Verb একদম শেষে! (শুরুতে বসলে: Verb-Komma-Verb)\n' +
    '🔵 Infinitivsatz (একই কর্তা): um ... zu, ohne ... zu, (an)statt ... zu, শুধু zu + Infinitiv -> কোনো কর্তা নেই, জিপার ক্রিয়ায় মাঝখানে „zu“!',
  explanationBn:
    '🧠 ব্রেনের অপারেটিং সিস্টেম — "৪-রঙের জার্মান ট্রাফিক সিগন্যাল (Kapitel 1–6 মহা-সংযোগ)":\n' +
    'আগের ৬টি অধ্যায়ে তুমি আলাদাভাবে ১৪টির বেশি শক্তিশালী কানেক্টর শিখেছ। কিন্তু আসল পরীক্ষা বা জার্মান অফিসে এরা সবাই একসাথে আসে! একটি বাক্য শুরু করার সাথে সাথেই তোমার ব্রেনে ৪টি রঙের সিগন্যাল জ্বলে ওঠা উচিত:\n\n' +
    '🟢 সবুজ জোন (Pos 0 — কোনো ঝামেলা নেই): `und, aber, oder, denn, sondern` (এবং সাধারণত `entweder`)। এরা বাক্যের সিট দখল করে না! তাই এরপর ঠিক A1-এর মতোই `Subjekt + Verb` বসে। (সতর্কতা: B1 Schreiben-এ `denn`-এর বদলে `weil / da` ব্যবহার করলে বেশি নম্বর আসে!)\n\n' +
    '🟡 হলুদ জোন (Pos 1 — বাধ্যতামূলক Inversion!): `deshalb, deswegen, trotzdem, dennoch, einerseits, andererseits, zwar` (শুরুতে থাকলে), `trotz + Genitiv`, এবং `desto/umso + Komparativ`। এরা প্রথম সিট (Vorfeld) দখল করে নেয়—তাই ঠিক এদের গা ঘেঁষেই **Verb (Pos 2)** বসাতে হবে, তারপর Subject!\n' +
    '   • মনে রাখার শর্টকাট: "আগে কানেক্টর, তারপর ক্রিয়া, তারপর কর্তা!" (`Deshalb **lerne ich**...`, `Trotz des Regens **gehe ich**...`, `Einerseits **bietet es**...`, `desto besser **verstehe ich**...`)।\n\n' +
    '🔴 লাল জোন (Nebensatz — ক্রিয়া যাবে কারাগারের শেষ প্রান্তে!): `weil, da, sodass, obwohl, damit, je + Komparativ` (সাথে `dass, ob`)। এরা ভেতরে ঢুকলেই কনজুগেটেড Verb-কে বাক্যের একদম শেষে পাঠিয়ে দেয়!\n' +
    '   • গোল্ডেন কম্বো (যখন লাল জোন বাক্যের শুরুতে বসে): `Da / Obwohl / Je ... [Verb 1], [Verb 2] [Subjekt] ...` -> অর্থাৎ **Verb-Komma-Verb**! কমার দুপাশে দুটি ক্রিয়া মুখোমুখি দাঁড়াবে।\n\n' +
    '🔵 নীল জোন (Infinitivsatz — স্মার্ট শর্টকাট): যখন দুই অংশে একই কর্তা থাকে! `um ... zu` (উদ্দেশ্য), `ohne ... zu` (না করেই), `(an)statt ... zu` (বদলে), এবং ট্রিগার থাকলে শুধু `zu + Infinitiv`। এখানে `wollen/möchten/sollen` উধাও হয়, `ohne`-এর ভেতরে `nicht/kein` নিষিদ্ধ, আর বিভাজ্য ক্রিয়ায় জিপার খুলে মাঝখানে `zu` ঢোকে (`vorzubereiten`, `anzukommen`)।\n\n' +
    '🏗️ ৩-তলা B1 বাক্য নির্মাণের ব্লুপ্রিন্ট (Multi-Clause Architecture):\n' +
    'Schreiben ও Sprechen-এ ৯০%+ পেতে একটি বাক্যেই দুটি ভিন্ন রঙের সিগন্যাল মেশানো শেখো:\n' +
    '   • ব্লুপ্রিন্ট ১ (লাল + মূল + নীল): `[Da / Obwohl ... Verb], [Subjekt + Verb ...], [um / ohne ... zu + Infinitiv].`\n' +
    '     উদাহরণ: "**Da** ich eine IT-Ausbildung machen **möchte**, lerne ich jeden Tag Deutsch, **um** im Gespräch sicher **zu antworten**."\n' +
    '   • ব্লুপ্রিন্ট ২ (স্বীকারোক্তি + ফলাফল): `[... zwar ..., aber ...], [sodass ... Verb].`\n' +
    '     উদাহরণ: "Die Arbeit ist **zwar** schwer, **aber** das Team hilft mir, **sodass** ich schnell **lerne**."\n\n' +
    '🔍 পরীক্ষার খাতা জমা দেওয়ার আগে ৪-সেকেন্ডের "সেল্ফ-অডিট" (Schreiben চেকলিস্ট):\n' +
    '১) আমি কি একই অনুচ্ছেদে দুবার `weil` লিখেছি? (একটিকে `Da ...` বা `deshalb` বানাও!)\n' +
    '২) আমি কি কোনো ডাবল-লক করেছি? (`weil ... deshalb` বা `obwohl ... trotzdem` বা `ohne ... kein` -> সাথে সাথে কাটো!)\n' +
    '৩) `sondern`, `um`, `ohne`, `statt`, `sodass`, `obwohl`, `damit`-এর আগে কি কমা (,) দিয়েছি? (আর `trotz + Genitiv`-এর পর কমা দিইনি তো?)\n' +
    '৪) শুরুতে `Da / Obwohl / Um...zu` থাকলে কমার ঠিক পরের শব্দটিই কি Verb?',
  explanationEn:
    'This Week 1 Mega-Review unifies all B1 connectors from Chapters 1–6 into a single mental operating system using the Four-Color Traffic Light framework: (1) Green / Position 0 ("und, oder, aber, denn, sondern") keeps normal Subject-Verb order; (2) Yellow / Position 1 adverbs & Genitive prepositional phrases ("deshalb, trotzdem, einerseits, andererseits, trotz + Genitiv, desto + comparative") force Verb-Second inversion; (3) Red / Subordinate clauses ("weil, da, sodass, obwohl, damit, je") push the finite verb to the end and trigger Verb-Comma-Verb when placed first; and (4) Blue / Infinitive clauses ("um...zu, ohne...zu, (an)statt...zu, zu + Infinitiv") omit repeated subjects and modal verbs of intention. Mastering how these families paraphrase one another guarantees top scores in Goethe B1 Lesen, Hören, Schreiben, and Sprechen.',
  tables: [
    {
      title: '১. ৪-রঙের ট্রাফিক সিগন্যাল মাস্টার ম্যাট্রিক্স (Word Order Cheat Sheet)',
      headers: ['জোন / রঙ', 'কানেক্টরসমূহ', 'Verb কোথায় বসবে?', 'বিশেষ সতর্কতা'],
      rows: [
        [
          '🟢 Pos 0 (কোনো বদল নয়)',
          'und, aber, oder, denn, sondern, (entweder)',
          'স্বাভাবিক Pos 2 (Subjekt-এর পরে)',
          '„sondern“-এর আগে অবশ্যই কমা; „denn“ লেখায় কম ব্যবহার করবে'
        ],
        [
          '🟡 Pos 1 (Inversion)',
          'deshalb, deswegen, trotzdem, einerseits, andererseits, trotz + Genitiv, desto/umso + Komp.',
          'ঠিক কানেক্টরের পরের শব্দই Verb (Pos 2), তারপর Subjekt!',
          '„Trotz + Genitiv“-এর পর কোনো কমা বসবে না!'
        ],
        [
          '🔴 Nebensatz (Verb-Ende)',
          'weil, da, sodass, obwohl, damit, dass, ob, je + Komp.',
          'কনজুগেটেড Verb একদম বাক্যের শেষে',
          'শুরুতে বসলে কমার দুপাশে দুই Verb (Verb-Komma-Verb)!'
        ],
        [
          '🔵 Infinitivsatz (একই কর্তা)',
          'um ... zu, ohne ... zu, (an)statt ... zu, শুধু zu + Infinitiv',
          'বাক্যের শেষে „zu + Infinitiv“ (কোনো কনজুগেশন নেই)',
          '„wollen/möchten“ বাদ; „ohne“-এ „nicht/kein“ নিষিদ্ধ; বিভাজ্য ক্রিয়ায় জিপার!'
        ]
      ]
    },
    {
      title: '২. Goethe B1 Lesen সিনোনিম রাডার (অর্থ অনুযায়ী সমার্থক পরিবার)',
      headers: ['অর্থের পরিবার', 'Nebensatz (🔴)', 'Hauptsatz-Adverb (🟡/🟢)', 'Preposition / Infinitiv (🟡/🔵)'],
      rows: [
        [
          'কারণ (Kausal)',
          'weil / da',
          'denn (Pos 0)',
          'wegen + Genitiv'
        ],
        [
          'ফলাফল (Konsekutiv)',
          'sodass',
          'deshalb / deswegen / darum',
          'folglich (B2 প্যাসিভ স্বীকৃতি)'
        ],
        [
          'বৈপরীত্য (Konzessiv)',
          'obwohl',
          'trotzdem / dennoch / zwar ... aber',
          'trotz + Genitiv'
        ],
        [
          'উদ্দেশ্য (Final)',
          'damit (ভিন্ন/একই কর্তা)',
          'dafür / zu diesem Zweck',
          'um ... zu + Infinitiv (একই কর্তা)'
        ],
        [
          'ছাড়া / বদলে',
          'ohne dass / (an)statt dass',
          'stattdessen (🟡)',
          'ohne ... zu / (an)statt ... zu'
        ],
        [
          'যোগ ও পছন্দ',
          'je ... desto (আনুপাতিক)',
          'nicht nur ... sondern auch / weder ... noch / einerseits ... andererseits',
          'sowohl ... als auch / entweder ... oder'
        ]
      ]
    },
    {
      title: '৩. Schreiben & Sprechen ৯০%+ বাক্য-স্থাপত্য ব্লুপ্রিন্ট',
      headers: ['পরীক্ষার কাজ (Task)', 'দুর্বল A2 স্টাইল (৬০%)', '৯০%+ B1 আর্কিটেকচার (কানেক্টর মিক্স)'],
      rows: [
        [
          'ইমেইলে কারণ + প্রস্তাব (Schreiben T1/T3)',
          'Ich kann nicht kommen. Ich bin krank. Wir treffen uns später.',
          'Da ich leider krank bin, kann ich heute nicht kommen; deshalb schlage ich vor, das Treffen zu verschieben.'
        ],
        [
          'প্রেজেন্টেশনে সুবিধা-অসুবিধা (Sprechen T2)',
          'Handys sind gut. Aber sie kosten viel. Man spielt zu oft.',
          'Einerseits bieten Smartphones viele Vorteile, andererseits verbringen viele zu viel Zeit damit, anstatt echte Gespräche zu führen.'
        ],
        [
          'উপসংহার / পরামর্শ (Sprechen T2)',
          'Wenn man viel lernt, wird man gut.',
          'Je regelmäßiger man übt, desto sicherer wird man, sodass man ohne große Angst in die Prüfung gehen kann.'
        ]
      ]
    },
    {
      title: '৪. জটিল বহু-ক্লজ বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Nebensatz / Infinitiv)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Da + um...zu)',
          'Da ich Informatik studieren möchte,',
          'lerne',
          'ich intensiv Deutsch,',
          'um alle Fachbücher zu verstehen.'
        ],
        [
          'হ্যাঁ-বোধক (Trotz + nicht nur)',
          'Trotz des hohen Zeitdrucks',
          'hat',
          'unser Team nicht nur den Code geprüft,',
          'sondern auch das Problem gelöst.'
        ],
        [
          'না-বোধক (Obwohl + weder...noch)',
          'Obwohl sie hier arbeitet,',
          'kennt',
          'sie leider weder das Passwort',
          'noch die neuen Büroregeln.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (sowohl + um...zu)',
          '∅ (Ja/Nein-Frage)',
          'Übst',
          'du sowohl Hören als auch Sprechen,',
          'um über neunzig Prozent zu erreichen?'
        ],
        [
          'W-প্রশ্ন (anstatt + obwohl)',
          'Warum',
          'kaufst',
          'du ein neues Gerät,',
          'anstatt das alte zu reparieren, obwohl es läuft?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. একীভূত ডাবল-লক নিষেধাজ্ঞা: কখনোই একই সম্পর্কের দুটি কানেক্টর একসাথে বসাবে না — না `weil ... deshalb`, না `obwohl ... trotzdem`, না `ohne ... kein/nicht`, না `weder ... kein`!',
    '২. ট্রিগার বনাম উদ্দেশ্য ফাইনাল চেক: মূল বাক্যে `hoffen, versuchen, planen, empfehlen, es ist wichtig, Zeit haben` থাকলে শুধু `zu + Infinitiv` বসবে (`um` নয়!)। শুধু উদ্দেশ্য/লক্ষ্য বোঝালেই `um ... zu` বা `damit` বসবে।',
    '৩. ভিন্ন কর্তা রেড-অ্যালার্ট: `um ... zu`, `ohne ... zu`, `(an)statt ... zu` — এই তিনটির ক্ষেত্রেই কর্তা এক হতে হবে! কর্তা আলাদা হলেই (এমনকি `man` হলেও) বাধ্যতামূলকভাবে `damit`, `ohne dass`, `(an)statt dass` ব্যবহার করবে।',
    '৪. বৈচিত্র্যই ৯০%+ নম্বরের চাবিকাঠি: Goethe Schreiben-এ কমপক্ষে ৩টি ভিন্ন রঙের কানেক্টর ব্যবহার করো—একটি `Da / Obwohl` (শুরুতে), একটি `trotz + Genitiv` বা `einerseits ... andererseits`, এবং একটি `um ... zu` বা `sodass`!'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (সিগন্যাল-মিক্সিং — লাল জোনে হলুদ অর্ডার): শিক্ষার্থীরা `weil, da, obwohl, sodass, damit, je`-এর সাথে হঠাৎ Pos 2-এ Verb বসিয়ে দেয় ("Da ich möchte in Berlin arbeiten...") অথবা `deshalb, trotzdem, einerseits, desto`-এর সাথে Verb শেষে পাঠিয়ে দেয় ("...; deshalb ich zu Hause bleibe.")। সমাধান: প্রতিটি কানেক্টর লেখার আগে মনে মনে তার রঙ (লাল না হলুদ) যাচাই করো!',
    'ভুলের এক্স-রে ২ (কমা-ভ্রান্তি — `trotz` vs `obwohl` এবং `sowohl` vs `nicht nur`): শিক্ষার্থীরা "Trotz des Regens, gehe ich raus" (ভুল কমা!), "sowohl Deutsch, als auch Englisch" (ভুল কমা!), এবং "nicht nur Deutsch sondern auch Englisch" (কমা গায়েব!) লেখে। মনে রাখো: `sondern`-এ কমা থাকবেই; `trotz + Nomen`, `sowohl...als auch`, `weder...noch`-এ কমা থাকবে না!',
    'ভুলের এক্স-রে ৩ (`desto` ও `umso`-তে সাবজেক্ট আগে আনা): "...desto besser ich spreche" ভুল! `desto + Komparativ` পুরো Pos 1, তাই Verb-ই আগে আসবে ("...desto besser spreche ich")।',
    'Goethe B1 Lesen ও Hören মহা-ফাঁদ (Negation & Polarity Flip): প্রশ্নে `weder A noch B` থাকলে টেক্সটে `kein A und kein B` খুঁজবে; প্রশ্নে `ohne ... zu` থাকলে টেক্সটে `nicht` খুঁজবে; আর প্রশ্নে `trotz + Genitiv` থাকলে টেক্সটে `obwohl / trotzdem / zwar ... aber` খুঁজবে!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Da ich mich bald für eine Ausbildung bewerben möchte, überarbeite ich meinen Lebenslauf, um einen guten Eindruck zu machen.',
      pronunciationBn: 'দা ইখ মিখ বাল্ড ফ্যুয়ার আইনে আউসবিল্ডুং বেভ্যার্বেন ম্যোখটে, উবারআরবাইটে ইখ মাইনেন লেবেন্সলাউফ, উম আইনেন গুটেন আইনড্রুক সু মাখেন।',
      meaningEn: 'Since I want to apply for an apprenticeship soon, I am revising my resume in order to make a good impression.',
      meaningBn: 'যেহেতু আমি শিগগিরই একটি আউসবিল্ডুংয়ের জন্য আবেদন করতে চাই, তাই ভালো প্রভাব ফেলার উদ্দেশ্যে আমি আমার সিভি সংশোধন করছি।',
      kind: 'affirmative',
      noteBn: 'ব্লুপ্রিন্ট ১ (লাল + মূল + নীল): শুরুতে "Da..." (Verb শেষে -> Verb-Komma-Verb "überarbeite ich") এবং শেষে একই কর্তায় "um ... zu machen"।',
      positionGrid: {
        pos1: 'Da ich mich bald ... bewerben möchte,',
        pos2: 'überarbeite',
        pos3: 'ich meinen Lebenslauf,',
        ende: 'um einen guten Eindruck zu machen.'
      }
    },
    {
      german: 'Trotz des großen Zeitdrucks hat unser Team nicht nur den Fehler gefunden, sondern auch die gesamte Datenbank stabilisiert.',
      pronunciationBn: 'ট্রটস ডেস গ্রোসেন সাইটড্রুক্স হাট উনজার টিম নিখট নুআর ডেন ফেলার গেফুন্ডেন, জন্ডার্ন আউখ ডি গেজাম্টে ডাটেনবাঙ্ক শ্টাবিলিজিয়ার্ট।',
      meaningEn: 'Despite the great time pressure, our team not only found the bug, but also stabilized the entire database.',
      meaningBn: 'তীব্র সময়ের চাপ সত্ত্বেও আমাদের টিম শুধু ত্রুটিটিই খুঁজে বের করেনি, বরং পুরো ডেটাবেসকেও স্থিতিশীল করেছে।',
      kind: 'affirmative',
      noteBn: 'হলুদ জোন "Trotz des großen Zeitdrucks" (কমা ছাড়াই সরাসরি "hat" Pos 2-এ!) + ভেতরে "nicht nur ..., sondern auch" কম্বো!',
      positionGrid: {
        pos1: 'Trotz des großen Zeitdrucks',
        pos2: 'hat',
        pos3: 'unser Team nicht nur den Fehler gefunden,',
        ende: 'sondern auch die gesamte Datenbank stabilisiert.'
      }
    },
    {
      german: 'Die neue Software ist zwar am Anfang etwas kompliziert, aber die Anleitung hilft sehr, sodass man sie schnell beherrscht.',
      pronunciationBn: 'ডি নয়ে সফটওয়্যার ইস্ট সোয়ার আম আনফাং এটভাস কমপ্লিসিয়ার্ট, আবার ডি আনলাইটুং হিল্ফট জেয়ার, জোডাস মান জি শ্নেল বেহেয়ার্শট।',
      meaningEn: 'The new software is admittedly somewhat complicated at the beginning, but the manual helps a lot so that one masters it quickly.',
      meaningBn: 'নতুন সফটওয়্যারটি শুরুতে একটু জটিল বটে, কিন্তু নির্দেশিকাটি বেশ সাহায্য করে, যার ফলে এটি দ্রুত আয়ত্তে চলে আসে।',
      kind: 'affirmative',
      noteBn: 'ব্লুপ্রিন্ট ২: "zwar ... aber" (সীমাবদ্ধতা স্বীকার + সমাধান) এবং শেষে "sodass" দিয়ে ফলাফল!',
      positionGrid: {
        pos1: 'Die neue Software',
        pos2: 'ist',
        pos3: 'zwar ... kompliziert, aber die Anleitung hilft sehr,',
        ende: 'sodass man sie schnell beherrscht.'
      }
    },
    {
      german: 'Je systematischer man den Wortschatz wiederholt, desto sicherer spricht man in der Prüfung, ohne lange nach Wörtern zu suchen.',
      pronunciationBn: 'ইয়ে সিস্টেমাটিশার মান ডেন ভর্টশাটস ভিডারহোল্ট, ডেস্টো জিখেরার শ্প্রিখট মান ইন ডেয়ার প্রুফুং, ওনে লাঙ্গে নাখ ভ্যর্টার্ন সু জুখেন।',
      meaningEn: 'The more systematically one reviews the vocabulary, the more confidently one speaks in the exam without searching for words for long.',
      meaningBn: 'যত নিয়মতান্ত্রিকভাবে শব্দভাণ্ডার রিভিশন দেওয়া হয়, দীর্ঘক্ষণ শব্দ না খুঁজেই পরীক্ষায় তত বেশি আত্মবিশ্বাসের সাথে কথা বলা যায়।',
      kind: 'affirmative',
      noteBn: 'B1-এর চূড়ান্ত এলিট স্ট্রাকচার: "Je ... desto" (যথাক্রমে শেষে "wiederholt" ও কম্পারেটিভের পরেই "spricht man") + শেষে "ohne ... zu suchen"!',
      positionGrid: {
        pos1: 'Je systematischer man den Wortschatz wiederholt,',
        pos2: 'desto sicherer -> spricht',
        pos3: 'man in der Prüfung,',
        ende: 'ohne lange nach Wörtern zu suchen.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Obwohl die neue Kollegin schon zwei Wochen hier arbeitet, kennt sie leider weder das Passwort noch die Büroregeln.',
      pronunciationBn: 'অবভোল ডি নয়ে কোলেগিন শোন সোয়াই ভোখেন হিয়ার আরবাইটেট, কেন্ট জি লাইডার ভেডার দাস পাসভর্ট নখ ডি ব্যুরোরেগেল্ন।',
      meaningEn: 'Although the new colleague has already been working here for two weeks, she unfortunately knows neither the password nor the office rules.',
      meaningBn: 'যদিও নতুন সহকর্মী ইতিমধ্যেই দুসপ্তাহ ধরে এখানে কাজ করছেন, তবুও দুর্ভাগ্যবশত তিনি না পাসওয়ার্ড জানেন, না অফিসের নিয়মকানুন।',
      kind: 'negative',
      noteBn: 'শুরুতে "Obwohl" (Verb শেষে + Verb-Komma-Verb "kennt sie") এবং মূল বাক্যে "weder ... noch" দিয়ে ডাবল নেগেটিভ!',
      positionGrid: {
        pos1: 'Obwohl die neue Kollegin ... arbeitet,',
        pos2: 'kennt',
        pos3: 'sie leider weder das Passwort',
        ende: 'noch die Büroregeln.'
      }
    },
    {
      german: 'Wir können das Projekt heute nicht abschließen, weil der Kunde noch nicht geantwortet hat, anstatt die Dokumente rechtzeitig zu schicken.',
      pronunciationBn: 'ভিয়ার ক্যোনেন দাস প্রোইয়্যেক্ট হয়েটে নিখট আবশ্লিসেন, ভাইল ডেয়ার কুন্ডে নখ নিখট গেআন্টভর্টেট হাট, আনশ্টাট ডি ডকুমেন্টে রেখটসাইটিখ সু শিকেন।',
      meaningEn: 'We cannot finish the project today because the client has not replied yet instead of sending the documents on time.',
      meaningBn: 'আমরা আজ প্রজেক্টটি শেষ করতে পারছি না, কারণ গ্রাহক সময়মতো কাগজপত্র পাঠানোর বদলে এখনো উত্তর দেননি।',
      kind: 'negative',
      noteBn: 'এখানে মূল বাক্য না-বোধক ("nicht abschließen"), "weil"-অংশও না-বোধক ("noch nicht geantwortet hat"), এবং একই কর্তায় ("der Kunde") শেষে "anstatt ... zu schicken" বসেছে!',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'können',
        pos3: 'das Projekt heute nicht',
        ende: 'abschließen, weil der Kunde noch nicht geantwortet hat, anstatt ... zu schicken.'
      }
    },
    {
      german: 'Die Internetverbindung im Zug war extrem instabil; deshalb konnte ich keine E-Mail abschicken, ohne eine Fehlermeldung zu bekommen.',
      pronunciationBn: 'ডি ইন্টারনেটফেয়ারবিন্ডুং ইম সুগ ভার এক্সট্রেম ইনশ্টাবিল; ডেসহাল্ব কন্টে ইখ কাইনে ই-মেইল আবশিকেন, ওনে আইনে ফেলারমেল্ডুং সু বেকমেন।',
      meaningEn: 'The internet connection on the train was extremely unstable; therefore, I could not send an email without getting an error message.',
      meaningBn: 'ট্রেনে ইন্টারনেট সংযোগ ভীষণ অস্থির ছিল; তাই এরর মেসেজ পাওয়া ছাড়া আমি কোনো ইমেইল পাঠাতে পারিনি।',
      kind: 'negative',
      noteBn: '"deshalb" দিয়ে Inversion ("konnte ich keine E-Mail abschicken"), এবং শেষে "ohne eine Fehlermeldung zu bekommen" (ভেতরে পজিটিভ "eine", "keine" নয়!)।',
      positionGrid: {
        pos1: 'Die Internetverbindung ...; deshalb',
        pos2: 'konnte',
        pos3: 'ich keine E-Mail abschicken,',
        ende: 'ohne eine Fehlermeldung zu bekommen.'
      }
    },
    {
      german: 'Einerseits möchte ich meinen aktuellen Job nicht sofort kündigen, andererseits brauche ich mehr Lernzeit, damit die Prüfung nicht scheitert.',
      pronunciationBn: 'আইনার্জাইটস ম্যোখটে ইখ মাইনেন আকটুয়েলেন জব নিখট জোফর্ট ক্যুন্ডিগেন, আন্ডারার্জাইটস ব্রাউখে ইখ মেয়ার ল্যার্নসাইট, ডামিট ডি প্রুফুং নিখট শাইটার্ট।',
      meaningEn: 'On the one hand, I do not want to quit my current job immediately; on the other hand, I need more study time so that the exam does not fail.',
      meaningBn: 'একদিকে আমি এখনই আমার বর্তমান চাকরি ছাড়তে চাই না, অন্যদিকে আমার পড়াশোনার আরও সময় দরকার, যাতে পরীক্ষাটি ভেস্তে না যায়।',
      kind: 'negative',
      noteBn: 'ভিন্ন কর্তা ("ich" ≠ "die Prüfung") থাকায় শেষে "damit ... nicht scheitert" এবং সামনে দুদিকেই "Einerseits/andererseits" Inversion!',
      positionGrid: {
        pos1: 'Einerseits',
        pos2: 'möchte',
        pos3: 'ich ... nicht sofort kündigen, andererseits brauche ich mehr Lernzeit,',
        ende: 'damit die Prüfung nicht scheitert.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Übst du täglich sowohl das Hörverstehen als auch das freie Sprechen, um im März über neunzig Prozent zu erreichen?',
      pronunciationBn: 'উবস্ট দু টেগলিখ জোভোল দাস হ্যোরফেয়ারশ্টেয়েন আল্স আউখ দাস ফ্রাইয়ে শ্প্রেখেন, উম ইম ম্যার্টস উবার নয়নসিখ প্রোসেন্ট সু এয়াররাইখেন?',
      meaningEn: 'Do you practice both listening comprehension and free speaking daily in order to achieve over ninety percent in March?',
      meaningBn: 'মার্চ মাসে নব্বই শতাংশের বেশি নম্বর পাওয়ার জন্য তুমি কি প্রতিদিন শোনা এবং স্বাধীনভাবে কথা বলা দুটোই চর্চা করছ?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নের ভেতর "sowohl ... als auch" এবং উদ্দেশ্য বোঝাতে "um ... zu erreichen" — তোমার মার্চ ২০২৭-এর লক্ষ্যবাক্য!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Übst',
        pos3: 'du täglich sowohl das Hörverstehen als auch das freie Sprechen,',
        ende: 'um im März über neunzig Prozent zu erreichen?'
      }
    },
    {
      german: 'Müssen wir trotz der intensiven Vorbereitung heute entweder den Termin verschieben oder auf ein anderes System wechseln?',
      pronunciationBn: 'ম্যুসেন ভিয়ার ট্রটস ডেয়ার ইন্টেনজিভেন ফোরবেরাইটুং হয়েটে এন্টভেডার ডেন টার্মিন ফেয়ারশিবেন ওডার আউফ আইন আন্ডেরেস সিস্টেম ভেক্সেল্ন?',
      meaningEn: 'Despite the intensive preparation, do we either have to postpone the appointment today or switch to a different system?',
      meaningBn: 'নিবিড় প্রস্তুতি সত্ত্বেও আমাদের কি আজ হয় অ্যাপয়েন্টমেন্টটি পেছাতে হবে, নয়তো অন্য একটি সিস্টেমে চলে যেতে হবে?',
      kind: 'yesNoQuestion',
      noteBn: 'প্রশ্নের ভেতর "trotz + Genitiv" এবং "entweder ... oder" দুটি কাজের বিকল্প জুড়েছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Müssen',
        pos3: 'wir trotz der intensiven Vorbereitung heute entweder den Termin verschieben',
        ende: 'oder auf ein anderes System wechseln?'
      }
    },
    {
      german: 'Hat dir der Kurs nicht nur bei der Grammatik geholfen, sondern auch beim Schreiben, weil ihr viele reale Briefe geübt habt?',
      pronunciationBn: 'হাট ডিয়ার ডেয়ার কুরস নিখট নুআর বাই ডেয়ার গ্রামাটিক গেহোলফেন, জন্ডার্ন আউখ বাইম শ্রাইবেন, ভাইল ইয়ার ফিলে রেয়ালে ব্রিফে গেউবট হাবট?',
      meaningEn: 'Did the course help you not only with grammar, but also with writing because you practiced many real letters?',
      meaningBn: 'কোর্সটি কি তোমাকে শুধু ব্যাকরণেই সাহায্য করেনি, বরং লেখাতেও সাহায্য করেছে, কারণ তোমরা অনেক বাস্তব চিঠি অনুশীলন করেছ?',
      kind: 'yesNoQuestion',
      noteBn: '"nicht nur ..., sondern auch" + শেষে "weil" দিয়ে কারণ—অত্যন্ত সাবলীল ও স্বাভাবিক প্রশ্ন।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hat',
        pos3: 'dir der Kurs nicht nur bei der Grammatik geholfen, sondern auch beim Schreiben,',
        ende: 'weil ihr viele reale Briefe geübt habt?'
      }
    },
    {
      german: 'Kannst du mir das Formular heute schon zuschicken, ohne auf die Unterschrift zu warten, damit ich alles vorbereiten kann?',
      pronunciationBn: 'কানস্ট দু মিয়ার দাস ফর্মুলার হয়েটে শোন সুশিকেন, ওনে আউফ ডি উন্টারশ্রিফট সু ভার্টেন, ডামিট ইখ আলেস ফোরবেরাইটেন কান?',
      meaningEn: 'Can you already send me the form today without waiting for the signature so that I can prepare everything?',
      meaningBn: 'স্বাক্ষরের জন্য অপেক্ষা না করেই তুমি কি আজই আমাকে ফর্মটি পাঠিয়ে দিতে পারবে, যাতে আমি সবকিছু প্রস্তুত করতে পারি?',
      kind: 'yesNoQuestion',
      noteBn: 'অসাধারণ মিশ্রণ: "ohne ... zu warten" (একই কর্তা: du) + "damit ich ... vorbereiten kann" (ভিন্ন কর্তা: ich)!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Kannst',
        pos3: 'du mir das Formular heute schon zuschicken, ohne auf die Unterschrift zu warten,',
        ende: 'damit ich alles vorbereiten kann?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Warum kaufst du ein teures neues Gerät, anstatt deinen alten Laptop zu reparieren, obwohl er eigentlich noch gut funktioniert?',
      pronunciationBn: 'ভারুম কাউফস্ট দু আইন টয়রেস নয়েস গেরেট, আনশ্টাট ডাইনেন আল্টেন ল্যাপটপ সু রেপারিয়েরেন, অবভোল এয়ার আইগেন্টলিখ নখ গুট ফুঙ্কটসিওনিয়ার্ট?',
      meaningEn: 'Why are you buying an expensive new device instead of repairing your old laptop, even though it actually still works well?',
      meaningBn: 'তোমার পুরোনো ল্যাপটপটি মেরামত করার বদলে তুমি কেন একটি দামি নতুন ডিভাইস কিনছ, যদিও ওটি এখনো ভালোই কাজ করছে?',
      kind: 'wQuestion',
      noteBn: 'W-প্রশ্নের ভেতর একসাথে "anstatt ... zu reparieren" (বদলে) এবং "obwohl ... funktioniert" (যদিও)!',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'kaufst',
        pos3: 'du ein teures neues Gerät, anstatt deinen alten Laptop zu reparieren,',
        ende: 'obwohl er eigentlich noch gut funktioniert?'
      }
    },
    {
      german: 'Wie sollen wir den Zeitplan gestalten, damit am Ende weder unnötiger Stress entsteht noch wichtige Aufgaben fehlen?',
      pronunciationBn: 'ভি জোলেন ভিয়ার ডেন সাইটপ্লান গেশ্টাল্টেন, ডামিট আম এন্ডে ভেডার উন্যোটিগার শ্ট্রেস এন্টশ্টেট নখ ভিখটিগে আউফগাবেন ফেলেন?',
      meaningEn: 'How should we design the schedule so that in the end neither unnecessary stress arises nor important tasks are missing?',
      meaningBn: 'আমরা কীভাবে সময়সূচিটি সাজাব, যাতে শেষ পর্যন্ত অযথা চাপও তৈরি না হয় আবার গুরুত্বপূর্ণ কাজগুলোও বাদ না পড়ে?',
      kind: 'wQuestion',
      noteBn: '"damit"-এর ভেতরে "weder ... noch" বসেছে—খেয়াল করো দুটো Verb-ই ("entsteht" এবং "fehlen") বা শেষে ক্রিয়াপুঞ্জ ঠিক নিয়ম মেনেছে!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'sollen',
        pos3: 'wir den Zeitplan',
        ende: 'gestalten, damit ... weder unnötiger Stress entsteht noch wichtige Aufgaben fehlen?'
      }
    },
    {
      german: 'Welche Lernstrategien helfen sowohl beim Lesen als auch beim Schreiben, sodass man sich vor der Prüfung sicherer fühlt?',
      pronunciationBn: 'ভেল্খে ল্যার্নশ্ট্রাটেগিয়েন হেল্ফেন জোভোল বাইম লেজেন আল্স আউখ বাইম শ্রাইবেন, জোডাস মান জিখ ফোর ডেয়ার প্রুফুং জিখেরার ফ্যুল্ট?',
      meaningEn: 'Which learning strategies help with both reading and writing, so that one feels more confident before the exam?',
      meaningBn: 'কোন শেখার কৌশলগুলো পড়া এবং লেখা উভয় ক্ষেত্রেই সাহায্য করে, যার ফলে পরীক্ষার আগে নিজেকে আরও আত্মবিশ্বাসী মনে হয়?',
      kind: 'wQuestion',
      noteBn: '"sowohl beim Lesen als auch beim Schreiben" + "sodass ... fühlt?" দিয়ে একটি পূর্ণাঙ্গ মেগা-রিভিউ প্রশ্ন!',
      positionGrid: {
        pos1: 'Welche Lernstrategien',
        pos2: 'helfen',
        pos3: 'sowohl beim Lesen als auch beim Schreiben,',
        ende: 'sodass man sich vor der Prüfung sicherer fühlt?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k7-01',
      type: 'fillBlank',
      promptBn: 'ট্রাফিক সিগন্যাল ও অর্থ পরীক্ষা (বাধা + Verb শেষে): শূন্যস্থানে কী বসবে?',
      promptDe: '___ der Zug dreißig Minuten Verspätung hatte, erreichte Anna ihr Vorstellungsgespräch pünktlich.',
      choices: ['Obwohl', 'Trotzdem', 'Trotz', 'Weil'],
      answer: 'Obwohl',
      explanationBn:
        'প্রথম অংশের Verb ("hatte") একদম শেষে বসেছে (লাল জোন = Nebensatz!) এবং অর্থ হলো বাধার সত্ত্বেও সফলতা ("যদিও ট্রেন দেরি করেছিল...")। তাই "Obwohl" সঠিক।',
      explanationEn:
        'The verb "hatte" is at the end of the first clause, and the meaning is concessive (despite the delay, she arrived on time). Therefore, "Obwohl" is required.'
    },
    {
      id: 'ex-b1-k7-02',
      type: 'fillBlank',
      promptBn: 'উদ্দেশ্য ও কর্তা যাচাই („Ich“ ≠ „du“): শূন্যস্থানে কোন কানেক্টরটি বসবে?',
      promptDe: 'Ich erkläre dir die neue Funktion Schritt für Schritt, ___ du sie ab morgen selbstständig nutzen kannst.',
      choices: ['damit', 'um', 'trotzdem', 'anstatt'],
      answer: 'damit',
      explanationBn:
        'কাজের উদ্দেশ্য বোঝাচ্ছে ("যাতে তুমি ব্যবহার করতে পারো"), কিন্তু দুই অংশে ভিন্ন কর্তা ("Ich" ≠ "du")! তাই "um" নয়, "damit" বসবে।',
      explanationEn:
        'The second clause expresses the purpose of the explanation, and because the subjects differ ("Ich" vs. "du"), "damit" must be used.'
    },
    {
      id: 'ex-b1-k7-03',
      type: 'fillBlank',
      promptBn: 'হলুদ জোন ও Genitiv-ম্যাচিং: অর্থ ও ব্যাকরণ অনুযায়ী সঠিক শব্দটি বেছে নাও:',
      promptDe: '___ meines großen Zeitmangels schreibe ich dir heute noch eine ausführliche Antwort.',
      choices: ['Trotz', 'Obwohl', 'Trotzdem', 'Wegen'],
      answer: 'Trotz',
      explanationBn:
        '"meines großen Zeitmangels" একটি Genitiv Noun Phrase (কোনো Verb নেই, কমা নেই!) এবং অর্থটি বৈপরীত্যমূলক ("সময়ের তীব্র অভাব সত্ত্বেও...")। তাই "Trotz" সঠিক! ("Wegen" দিলে অর্থ হতো "সময়ের অভাবের কারণে উত্তর লিখছি"—যা অযৌক্তিক!)।',
      explanationEn:
        '"meines großen Zeitmangels" is a genitive noun phrase (no verb, no comma), and the contrast between lack of time and writing a detailed reply requires "Trotz".'
    },
    {
      id: 'ex-b1-k7-04',
      type: 'fillBlank',
      promptBn: '„je ... desto“ পজিশন + Komparativ টেস্ট: Verb-এর অবস্থান দেখে সঠিক অংশটি বেছে নাও:',
      promptDe: 'Je häufiger wir die deutschen Artikel laut wiederholen, ___ bleiben sie im Kopf.',
      choices: ['desto leichter', 'desto leicht', 'umso am leichtesten', 'deshalb leichter'],
      answer: 'desto leichter',
      explanationBn:
        '"je" জোড়ার সাথে "desto / umso + Komparativ" বসে এবং ঠিক তারপরেই Verb ("bleiben") আসে। "leicht"-এর Komparativ হলো "leichter"।',
      explanationEn:
        '"je ... desto" requires the comparative form ("leichter") directly before the inverted main verb ("bleiben").'
    },
    {
      id: 'ex-b1-k7-05',
      type: 'transform',
      promptBn: 'মেগা A2 -> ৯০%+ B1 রূপান্তর: নিচের ৩টি কাঁচা A2 বাক্যকে একটি স্যান্ডউইচ B1 বাক্যে („Da“ + „um ... zu“) পরিণত করো:',
      promptDe: 'A2: „Ich möchte in Deutschland arbeiten. Deshalb lerne ich intensiv Deutsch. Ich will eine gute Stelle finden.“',
      choices: [
        'Da ich in Deutschland arbeiten möchte, lerne ich intensiv Deutsch, um eine gute Stelle zu finden.',
        'Da ich in Deutschland arbeiten möchte, ich lerne intensiv Deutsch, um eine gute Stelle finden zu wollen.',
        'Weil ich in Deutschland arbeiten möchte, deshalb lerne ich intensiv Deutsch, damit eine gute Stelle zu finden.',
        'Trotz meines Wunsches nach Arbeit lerne ich Deutsch, ohne eine gute Stelle zu finden.'
      ],
      answer: 'Da ich in Deutschland arbeiten möchte, lerne ich intensiv Deutsch, um eine gute Stelle zu finden.',
      explanationBn:
        '১ম বাক্যে নিখুঁত আর্কিটেকচার: "Da..." (লাল জোন, শেষে "möchte") -> Verb-Komma-Verb ("lerne ich") -> "um ... zu finden" (নীল জোন, যেখানে "will" বাদ দেওয়া হয়েছে)!',
      explanationEn:
        'Option 1 masterfully combines an introductory "Da"-clause (Verb-Comma-Verb "möchte, lerne") with a concise "um ... zu" purpose clause (dropping "will").'
    },
    {
      id: 'ex-b1-k7-06',
      type: 'transform',
      promptBn: 'মেগা Error X-Ray (৩-টি ভুল একসাথে ধরো!): নিচের চরম ভুলপূর্ণ বাক্যটির ১০০% শুদ্ধ B1 রূপ কোনটি?',
      promptDe: 'ভুল বাক্য: „Obwohl ich bin sehr müde, trotzdem gehe ich heute ohne keinen Fehler zu machen zur Arbeit.“',
      choices: [
        'Obwohl ich sehr müde bin, gehe ich heute zur Arbeit, ohne einen Fehler zu machen.',
        'Obwohl ich sehr müde bin, trotzdem gehe ich heute zur Arbeit, ohne keinen Fehler zu machen.',
        'Obwohl ich sehr müde bin, ich gehe heute zur Arbeit, ohne einen Fehler zu machen.',
        'Trotzdem ich sehr müde bin, gehe ich heute zur Arbeit, um keinen Fehler zu machen.'
      ],
      answer: 'Obwohl ich sehr müde bin, gehe ich heute zur Arbeit, ohne einen Fehler zu machen.',
      explanationBn:
        'এখানে ৩টি বড় ভুল সংশোধন করা হয়েছে: ১) "Obwohl"-এর Verb "bin" শেষে গেছে, ২) ডাবল-লক "trotzdem" বাদ পড়েছে ও Verb-Komma-Verb ("bin, gehe") হয়েছে, ৩) "ohne keinen Fehler" বদলে পজিটিভ "ohne einen Fehler" হয়েছে!',
      explanationEn:
        'Option 1 fixes all three traps: verb-final order after "Obwohl", removing the redundant "trotzdem" (with Verb-Comma-Verb), and replacing the double negative "ohne keinen" with "ohne einen".'
    },
    {
      id: 'ex-b1-k7-07',
      type: 'transform',
      promptBn: 'Goethe B1 Lesen সিনোনিম রাডার: নিচের টেক্সটের বাক্যটির হুবহু অর্থ বহন করে কোনটি?',
      promptDe: 'টেক্সট: „Trotz des schlechten Wetters blieb die Wohnung zwar warm, aber die Fenster ließen sich weder öffnen noch schließen.“',
      choices: [
        'Obwohl das Wetter schlecht war, blieb die Wohnung warm; man konnte die Fenster jedoch nicht öffnen und auch nicht schließen.',
        'Weil das Wetter schlecht war, blieb die Wohnung kalt; deshalb öffnete man die Fenster.',
        'Obwohl die Wohnung warm blieb, war das Wetter gut, sodass man die Fenster öffnen konnte.',
        'Trotz des schlechten Wetters musste man die Fenster sowohl öffnen als auch schließen.'
      ],
      answer: 'Obwohl das Wetter schlecht war, blieb die Wohnung warm; man konnte die Fenster jedoch nicht öffnen und auch nicht schließen.',
      explanationBn:
        '"Trotz des schlechten Wetters" = "Obwohl das Wetter schlecht war"; "zwar warm, aber..." = সীমাবদ্ধ বৈপরীত্য; এবং "weder öffnen noch schließen" = "nicht öffnen und auch nicht schließen"!',
      explanationEn:
        'This tests full B1 synonym recognition: "Trotz + Genitive" equals "Obwohl", and "weder ... noch" equals "nicht ... und auch nicht".'
    },
    {
      id: 'ex-b1-k7-08',
      type: 'wordOrder',
      promptBn: 'ব্লুপ্রিন্ট ১ অনুশীলন (লাল জোন + মূল বাক্য + নীল জোন): শব্দগুলো সাজিয়ে নিখুঁত বাক্য তৈরি করো:',
      promptDe: '„যদিও পরীক্ষাটি কঠিন, তবুও নিরাপদভাবে পাস করার জন্য আমি প্রতিদিন অনুশীলন করি।“',
      tokens: ['täglich,', 'ist,', 'übe', 'Prüfung', 'um', 'Obwohl', 'zu', 'schwer', 'die', 'ich', 'sicher', 'bestehen.'],
      answer: 'Obwohl die Prüfung schwer ist, übe ich täglich, um sicher zu bestehen.',
      explanationBn:
        '"Obwohl die Prüfung schwer ist," (Verb-Komma-Verb!) -> "übe ich täglich," -> "um sicher zu bestehen."।',
      explanationEn:
        'Start with the "Obwohl"-clause ("ist,"), immediately place the main verb "übe" after the comma, and finish with "um sicher zu bestehen.".'
    },
    {
      id: 'ex-b1-k7-09',
      type: 'wordOrder',
      promptBn: 'হলুদ জোন + সমান্তরাল কানেক্টর মিক্স: শব্দগুলো সাজিয়ে „Trotz + Genitiv“ ও „nicht nur ..., sondern auch“ যুক্ত বাক্য গড়ো:',
      promptDe: '„ঠান্ডা সত্ত্বেও সে শুধু শক্তিই নয়, বরং সহনশীলতাও অনুশীলন করে।“',
      tokens: ['Kraft,', 'auch', 'trainiert', 'sondern', 'Trotz', 'er', 'Kälte', 'nicht', 'Ausdauer.', 'der', 'nur'],
      answer: 'Trotz der Kälte trainiert er nicht nur Kraft, sondern auch Ausdauer.',
      explanationBn:
        '"Trotz der Kälte" (Pos 1, কোনো কমা নেই!) -> "trainiert" (Pos 2) -> "er" (Pos 3) -> "nicht nur Kraft, sondern auch Ausdauer."।',
      explanationEn:
        '"Trotz der Kälte" fills Position 1 with no comma, followed by the verb "trainiert" and the parallel pair "nicht nur Kraft, sondern auch Ausdauer".'
    },
    {
      id: 'ex-b1-k7-10',
      type: 'wordOrder',
      promptBn: 'ডাবল নেগেটিভ + ফলাফল ইনভার্সন: শব্দগুলো সাজিয়ে „weder ... noch“ ও „deshalb“-সহ B1 বাক্য তৈরি করো:',
      promptDe: '„লুকাসের না আছে টাকা, না আছে সময়; তাই সে আজ বাড়িতেই থাকছে।“',
      tokens: ['bleibt', 'noch', 'Lukas', 'Geld', 'er', 'hat', 'deshalb', 'heute', 'weder', 'daheim.', 'Zeit;'],
      answer: 'Lukas hat weder Geld noch Zeit; deshalb bleibt er heute daheim.',
      explanationBn:
        '"Lukas hat weder Geld noch Zeit;" (কোনো কমা/kein নেই!) -> "deshalb" (Pos 1) -> "bleibt" (Pos 2) -> "er heute daheim."।',
      explanationEn:
        'The first clause uses "weder ... noch" without extra negation, and after the semicolon "deshalb" triggers inversion ("bleibt er").'
    }
  ]
}



const b1Kapitel8: GrammarRule = {
  id: 'b1-kap-08-temporal-1',
  level: 'B1',
  chapter: 'Kapitel 8',
  category: 'Satzbau & Syntax',
  titleDe: 'Temporale Nebensätze I: während, solange, bis, seitdem',
  titleBn: 'সময়ের জটিল বাক্য ১: একই সময়ে (während), যতক্ষণ (solange), পর্যন্ত (bis) এবং তখন থেকে (seitdem)',
  titleEn: 'Temporal Clauses I: während, solange, bis, seitdem',
  formula:
    '১) সমান্তরাল / বৈপরীত্য (während): Während + Subjekt + ... + Verb (Ende), Verb (Pos 2) + Subjekt ...\n' +
    '২) সীমা-ব্যাপ্তি (solange — ১ শব্দ): Solange + Subjekt + ... + Verb (Ende), Verb (Pos 2) + Subjekt ...\n' +
    '৩) শেষ সীমানা (bis — কোনো „nicht“ নেই!): [HS], bis + Subjekt + ... + Verb (Ende)\n' +
    '৪) শুরুর বিন্দু থেকে এখন পর্যন্ত (seitdem / seit): Seitdem + Subjekt + ... + Verb (Ende), Verb (Pos 2) + Subjekt ...',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "সময়ের ৪টি ক্যামেরা অ্যাঙ্গেল":\n' +
    'সবাই জানে এই ৪টিই Subjunktor (অর্থাৎ এরা ঢুকলেই কনজুগেটেড Verb বাক্যের একদম শেষে চলে যাবে, আর শুরুতে বসলে হবে Verb-Komma-Verb!)। কিন্তু আসল ৮০–৯০%+ দক্ষতা হলো এদের **সময়ের জ্যামিতি ও টেন্সের সূক্ষ্ম পার্থক্য** বোঝা:\n\n' +
    '১) während (দুই দিকের ক্যামেরা — সমান্তরাল কাজ + গোপন বৈপরীত্য!):\n' +
    '   • Temporal (একই সময়ে চলা): দুটি কাজ ঠিক একই সময়ে পাশাপাশি চলছে। যেমন: "যখন আমি কোড লিখছি, আমার সহকর্মী কফি বানাচ্ছে।" (উভয় দিকেই একই কাল—হয় Präsens+Präsens, নয়তো অতীত+অতীত)।\n' +
    '   • Adversative (বৈপরীত্যমূলক — B1 Lesen-এর প্রিয় অস্ত্র!): অনেক সময় `während` সময় নয়, বরং দুই পরিস্থিতির তুলনা বা বৈপরীত্য দেখায় ("অন্যদিকে / যেখানে...")! যেমন: "Während es im Norden regnet, scheint im Süden die Sonne." (এক জায়গায় বৃষ্টি, অন্যদিকে রোদ!)।\n' +
    '   • সাবধান: `während` যখন Noun-এর আগে বসে (যেমন: "während **der Arbeit**"), তখন সেটি **Genitiv Präposition** (Kap 25)—সেখানে কোনো Verb থাকে না!\n\n' +
    '২) solange (দম-ধরে-রাখা সীমা — "যতক্ষণ পর্যন্ত ... ততক্ষণ"):\n' +
    'মনে রেখো এটি সবসময় **একটি শব্দ (`solange`)**! প্রথম অবস্থাটি যতক্ষণ চালু থাকবে, দ্বিতীয় কাজটিও ঠিক ততক্ষণই চলবে বা টিকে থাকবে। যেমন: "যতক্ষণ ট্রাফিক লাইট লাল আছে, গাড়ি থেমে থাকবে।" (`während` দুটি সমান্তরাল ঘটনা বলে, আর `solange` বলে শর্তযুক্ত সময়সীমা!)\n\n' +
    '৩) bis (সমাপ্তির দেয়াল — "... হওয়া পর্যন্ত / যতক্ষণ না"):\n' +
    'একটি কাজ চলতে থাকে ঠিক ততক্ষণ, যতক্ষণ না অন্য একটি ঘটনা ঘটে কাজটি শেষ হয়!\n' +
    '   • 🚨 বাঙালি শিক্ষার্থীদের #১ মারাত্মক ফাঁদ: বাংলায় আমরা বলি "আমি অপেক্ষা করব, **যতক্ষণ না** সে আসে।" এই "না" শুনে শিক্ষার্থীরা লেখে: ❌ "Ich warte, bis er **nicht** kommt." — এটি ১০০% ভুল! জার্মানে `bis`-এর ভেতরেই সীমা শেষ হওয়ার অর্থ আছে, তাই `bis`-অংশে কখনোই `nicht` বসাবে না! সঠিক: ✅ "Ich warte, bis er kommt."\n' +
    '   • ভবিষ্যতের কাজ শেষ হওয়া বোঝাতে `bis`-এর ভেতরে কখনো Präsens, কখনো Perfekt বসে ("...bis er angekommen ist.")।\n\n' +
    '৪) seitdem / seit (অতীতের শুরুর বিন্দু থেকে বর্তমানের তীর!):\n' +
    'অতীতে কোনো কিছু শুরু হয়ে **আজও চলছে**! (Subjunktor হিসেবে `seitdem` ও `seit` সমার্থক, তবে `seitdem` ব্যবহার করলে কোনো কনফিউশন থাকে না)।\n' +
    '   • 🚨 টেন্সের গোল্ডেন আইন (ইংরেজি থেকে অনুবাদ করলে ভুল হবেই!):\n' +
    '     ক) `seitdem`-অংশের অবস্থা যদি **এখনো চলমান** থাকে (যেমন: বার্লিনে থাকা, চাকরিতে থাকা): জার্মানে **উভয় অংশেই PRÄSENS** বসে! ✅ "Seitdem ich in Berlin **wohne**, **arbeite** ich hier." (ইংরেজির মতো অতীত বা Have-been নয়!)\n' +
    '     খ) `seitdem`-অংশের ঘটনাটি যদি অতীতে **একবার ঘটে শেষ** হয়ে গেছে (যেমন: বাসা বদলানো, পরীক্ষা পাস করা), কিন্তু তার ফল এখন চলছে: `seitdem`-অংশে **Perfekt/Präteritum**, আর মূল বাক্যে **Präsens**! ✅ "Seitdem ich nach Berlin **umgezogen bin**, **fühle** ich mich wohl."\n' +
    '   • 🚨 ইংরেজি "Since" ফাঁদ: ইংরেজিতে "since" মানে সময়ও হয় আবার "কারণ"-ও হয়। জার্মানে `seitdem` **একমাত্র সময়ের জন্য** বসে—কারণ বোঝাতে ভুলেও `seitdem` দেবে না (`weil` বা `da` দেবে)!',
  explanationEn:
    'These four temporal subordinating conjunctions send the finite verb to the end of their clause and trigger Verb-Comma-Verb inversion when placed first. "während" expresses two simultaneous actions or a sharp contrast ("whereas"). "solange" (one word) marks a duration condition ("as long as"). "bis" marks an endpoint ("until")—never add "nicht" inside a "bis"-clause to translate "until ... not". "seitdem" (or "seit") connects a past starting point to the ongoing present: use Präsens in both clauses if the state continues now ("Seitdem ich hier wohne, ..."), or Perfekt in the "seitdem"-clause for a completed starting event ("Seitdem ich umgezogen bin, ..."). Never use "seitdem" to mean "because".',
  tables: [
    {
      title: '১. সময়ের ৪ কানেক্টর — টাইমলাইন ও টেন্সের পূর্ণাঙ্গ ছক',
      headers: ['Konnektor', 'বাংলা অর্থ', 'সময়ের জ্যামিতি (Timeline)', 'টেন্স (Tempus) নিয়ম'],
      rows: [
        [
          'während',
          'যখন / যে সময় (অথবা অন্যদিকে)',
          'দুটি কাজ একই সাথে সমান্তরাল চলছে (===)',
          'দুদিকেই সাধারণত একই কাল (Präsens+Präsens বা অতীত+অতীত)'
        ],
        [
          'solange',
          'যতক্ষণ পর্যন্ত',
          'A চালু থাকা পর্যন্ত B চালু থাকে (A[====] -> B[====])',
          'উভয় দিকে সাধারণত Präsens বা Präteritum'
        ],
        [
          'bis',
          'পর্যন্ত / যতক্ষণ না',
          'A চলতে থাকে B ঘটা পর্যন্ত (A----->|B)',
          'B ভবিষ্যতে হলে Präsens (বা Perfekt); „nicht“ নিষিদ্ধ!'
        ],
        [
          'seitdem (seit)',
          'তখন থেকে / যখন থেকে',
          'অতীতে শুরু হয়ে এখনো চলছে (A|-----> এখন)',
          'চলমান অবস্থায় উভয় দিকে Präsens; এককালীন শুরুতে Perfekt + Präsens'
        ]
      ]
    },
    {
      title: '২. এক-শব্দের প্রিপোজিশন বনাম Subjunktor (Lesen-এ চেনার উপায়)',
      headers: ['শব্দ', 'Subjunktor (পুরো বাক্য + Verb শেষে)', 'Präposition (শুধু Noun, কোনো Verb নেই)'],
      rows: [
        [
          'während',
          'Während ich arbeite, ...',
          'Während der Arbeit ... (+ Genitiv)'
        ],
        [
          'bis',
          'Warte, bis der Zug kommt.',
          'Warte bis Montag / bis zum Ende.'
        ],
        [
          'seit / seitdem',
          'Seit(dem) ich hier lerne, ...',
          'Seit einem Jahr lerne ich hier. (+ Dativ)'
        ]
      ]
    },
    {
      title: '৩. „seitdem“-এ টেন্স বাছাইয়ের মাইক্রো-গাইড (১০০% নির্ভুল হতে)',
      headers: ['ঘটনার ধরন', '„seitdem“-অংশের টেন্স', 'মূল বাক্যের টেন্স', 'উদাহরণ'],
      rows: [
        [
          'অবস্থা এখনো চলছে (State)',
          'Präsens',
          'Präsens',
          'Seitdem ich Deutsch lerne, lese ich viel.'
        ],
        [
          'এককালীন ঘটনা অতীতে শেষ (Event)',
          'Perfekt / Präteritum',
          'Präsens',
          'Seitdem ich das Buch gekauft habe, lese ich viel.'
        ],
        [
          'অবস্থা অতীতে শুরু ও অতীতেই শেষ',
          'Präteritum / Perfekt',
          'Präteritum / Perfekt',
          'Seitdem er dort wohnte, trafen wir uns oft.'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Während)',
          'Während ich das Update installiere,',
          'prüft',
          'mein Kollege die',
          'Serverdaten.'
        ],
        [
          'হ্যাঁ-বোধক (Seitdem)',
          'Seitdem er in Berlin wohnt,',
          'fährt',
          'er täglich mit der',
          'S-Bahn.'
        ],
        [
          'না-বোধক (bis — NO nicht!)',
          'Der Computer',
          'startet',
          'heute nicht neu,',
          'bis das Backup fertig ist.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (solange)',
          '∅ (Ja/Nein-Frage)',
          'Kann',
          'ich deinen Laptop nutzen,',
          'solange du im Meeting bist?'
        ],
        [
          'W-প্রশ্ন (bis)',
          'Wie lange',
          'dauert',
          'es noch,',
          'bis der neue Vertrag unterschrieben ist?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. „bis“-এ „nicht“ নিষিদ্ধ সূত্র: বাংলায় "যতক্ষণ না সে আসে" বললেও জার্মানে কখনো "bis er nicht kommt" বলবে না—বলবে "bis er kommt"।',
    '২. „seitdem“-এ Präsens প্রেম: ইংরেজিতে "Since I have been living..." বললেও, জার্মানে অবস্থাটা এখনো চললে দুদিকেই সাধারণ Präsens ব্যবহার করো ("Seitdem ich hier wohne, bin ich glücklich.")।',
    '৩. „während“-এর দ্বৈত রূপ: সময় বোঝানোর পাশাপাশি দুটো বিপরীত তথ্য তুলনা করতে ("যেখানে আমি চা খাই, সে কফি খায়") `Während` শুরুতে বসিয়ে দাও—Schreiben-এ দারুণ বৈচিত্র্য আসে!',
    '৪. „solange“ সবসময় এক শব্দে লিখবে (কখনোই `so lange` নয় যখন এটি বাক্য জোড়ে)। যেমন: "Solange es regnet, bleiben wir drin."'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (বাংলা অনুবাদ ফাঁদ — `bis + nicht`): শিক্ষার্থীরা লেখে: "Ich warte hier, bis der Techniker nicht kommt." কেন ভুল: জার্মানে এর অর্থ দাঁড়ায় "যতক্ষণ সে না আসে (অর্থাৎ সে অনুপস্থিত থাকা পর্যন্ত)"—পুরো উল্টো! সঠিক রূপ: "Ich warte hier, bis der Techniker kommt."',
    'ভুলের এক্স-রে ২ (ইংরেজি "Since" থেকে `seitdem` = কারণ): "Seitdem ich kein Geld habe, bleibe ich zu Hause." কেন ভুল: `seitdem` কখনোই কারণ বোঝায় না, শুধুই সময় বোঝায়! সঠিক রূপ: "Da ich kein Geld habe, bleibe ich zu Hause."',
    'ভুলের এক্স-রে ৩ (ইংরেজি Present Perfect অনুকরণ): "Seitdem ich bin in Deutschland, ich habe viel gelernt." এখানে দুটি ভুল—প্রথমত এখন থাকা বোঝালে `bin` (Präsens) হবে (`Seitdem ich in Deutschland bin, lerne ich...` বা এককালীন আসা বোঝালে `Seitdem ich nach Deutschland gekommen bin, ...`), দ্বিতীয়ত কমার পর Verb Pos 2-এ আসেনি!',
    'Goethe B1 Lesen ফাঁদ: টেক্সটে থাকতে পারে "**Während** die ältere Generation Zeitungen liest, nutzen junge Leute Apps." পরীক্ষার্থী ভাবতে পারে এটি সময়ের কথা বলছে—আসলে এটি দুটি প্রজন্মের মধ্যে **বৈপরীত্য (Contrast)** দেখাচ্ছে!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Während ich das neue Programm auf dem Laptop installiere, liest mein Kollege die technische Anleitung.',
      pronunciationBn: 'ভ্যারেন্ড ইখ দাস নয়ে প্রোগ্রাম আউফ ডেম ল্যাপটপ ইনস্টালিয়েরে, লিস্ট মাইন কোলেগে ডি টেকনিশে আনলাইটুং।',
      meaningEn: 'While I am installing the new program on the laptop, my colleague is reading the technical manual.',
      meaningBn: 'আমি যখন ল্যাপটপে নতুন প্রোগ্রামটি ইনস্টল করছি, সেই সময়ে আমার সহকর্মী টেকনিক্যাল নির্দেশিকাটি পড়ছেন।',
      kind: 'affirmative',
      noteBn: 'দুটো কাজ ঠিক একই সময়ে পাশাপাশি চলছে; "Während"-অংশ শুরুতে থাকায় কমার পরপরই Verb "liest" এসেছে।',
      positionGrid: {
        pos1: 'Während ich das neue Programm ... installiere,',
        pos2: 'liest',
        pos3: 'mein Kollege die technische',
        ende: 'Anleitung.'
      }
    },
    {
      german: 'Während in Süddeutschland heute den ganzen Tag die Sonne scheint, regnet es in Hamburg ununterbrochen.',
      pronunciationBn: 'ভ্যারেন্ড ইন জ্যুডডয়েশলান্ড হয়েটে ডেন গান্সেন টাগ ডি জনে শাইন্ট, রেগনেট এস ইন হামবুর্গ উনউন্টারব্রোখেন।',
      meaningEn: 'Whereas the sun is shining all day today in southern Germany, it is raining continuously in Hamburg.',
      meaningBn: 'দক্ষিণ জার্মানিতে আজ সারাদিন রোদ ঝলমল করছে, অন্যদিকে হামবুর্গে বিরতিহীনভাবে বৃষ্টি হচ্ছে।',
      kind: 'affirmative',
      noteBn: 'এখানে "Während" সময় নয়, বরং দুটি বিপরীত অবস্থার তুলনা ("অন্যদিকে") বোঝাচ্ছে—Lesen ও Schreiben-এর সুপারহিট ব্যবহার!',
      positionGrid: {
        pos1: 'Während in Süddeutschland ... die Sonne scheint,',
        pos2: 'regnet',
        pos3: 'es in Hamburg',
        ende: 'ununterbrochen.'
      }
    },
    {
      german: 'Solange die kostenlose Testphase läuft, dürfen alle neuen Nutzer sämtliche Funktionen der App ausprobieren.',
      pronunciationBn: 'জোলাঙ্গে ডি কস্টেনলোজে টেস্টফাজে লয়ফট, ড্যুর্ফেন আলে নয়েইন নুটসার জেম্টলিখে ফুঙ্কটসিওনেন ডেয়ার অ্যাপ আউসপ্রোবিরেন।',
      meaningEn: 'As long as the free trial period is running, all new users are allowed to try out every feature of the app.',
      meaningBn: 'ফ্রি ট্রায়াল পর্বটি যতক্ষণ চালু থাকবে, ততক্ষণ সব নতুন ব্যবহারকারী অ্যাপটির সব ফিচার পরখ করে দেখতে পারবেন।',
      kind: 'affirmative',
      noteBn: '"Solange" (১ শব্দ!) দিয়ে শর্তসাপেক্ষ সময়সীমা ও "dürfen ... ausprobieren" (Verb-Komma-Verb) দেখানো হয়েছে।',
      positionGrid: {
        pos1: 'Solange die kostenlose Testphase läuft,',
        pos2: 'dürfen',
        pos3: 'alle neuen Nutzer sämtliche Funktionen der App',
        ende: 'ausprobieren.'
      }
    },
    {
      german: 'Seitdem Lukas jeden Abend zwanzig Minuten laut auf Deutsch liest, versteht er lange Hörtexte deutlich besser.',
      pronunciationBn: 'জাইটডেম লুকাস ইয়েডেন আবেন্ট সোয়ানসিখ মিনুটেন লাউট আউফ ডয়েশ লিস্ট, ফেয়ারশ্টেট এয়ার লাঙ্গে হ্যোরটেক্সটে ডয়টলিখ বেসার।',
      meaningEn: 'Since Lukas has been reading aloud in German for twenty minutes every evening, he understands long audio texts much better.',
      meaningBn: 'লুকাস যখন থেকে প্রতিদিন সন্ধ্যায় বিশ মিনিট জোরে জার্মান পড়ছে, তখন থেকে সে দীর্ঘ অডিওগুলো অনেক ভালো বুঝতে পারছে।',
      kind: 'affirmative',
      noteBn: 'যেহেতু পড়া ও বোঝা দুটোই এখনো চলছে, তাই দুদিকেই **Präsens** ("liest" ও "versteht") বসেছে!',
      positionGrid: {
        pos1: 'Seitdem Lukas jeden Abend ... laut auf Deutsch liest,',
        pos2: 'versteht',
        pos3: 'er lange Hörtexte',
        ende: 'deutlich besser.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Der Computer startet heute nicht neu, bis das wichtige Sicherheitsupdate vollständig gespeichert ist.',
      pronunciationBn: 'ডেয়ার কম্পিউটার শ্টার্টেট হয়েটে নিখট নয়, বিস দাস ভিখটিগে জিখারহাইটসআপডেট ফলশ্টেন্ডিখ গেশ্পাইখার্ট ইস্ট।',
      meaningEn: 'The computer will not restart today until the important security update is completely saved.',
      meaningBn: 'গুরুত্বপূর্ণ সিকিউরিটি আপডেটটি সম্পূর্ণভাবে সেভ না হওয়া পর্যন্ত কম্পিউটারটি আজ রিস্টার্ট হবে না।',
      kind: 'negative',
      noteBn: 'ভালো করে লক্ষ্য করো: "nicht" মূল বাক্যে আছে, কিন্তু "bis"-অংশে কোনো "nicht" নেই ("...gespeichert ist")!',
      positionGrid: {
        pos1: 'Der Computer',
        pos2: 'startet',
        pos3: 'heute nicht neu,',
        ende: 'bis das wichtige Sicherheitsupdate vollständig gespeichert ist.'
      }
    },
    {
      german: 'Solange du deine E-Mail-Adresse nicht bestätigst, kannst du kein Benutzerkonto auf dieser Plattform erstellen.',
      pronunciationBn: 'জোলাঙ্গে দু ডাইনে ই-মেইল-আড্রেসে নিখট বেশ্টেটিখস্ট, কানস্ট দু কাইন বেনুটসারকনটো আউফ ডিজার প্ল্যাটফর্ম এয়ারশ্টেলেন।',
      meaningEn: 'As long as you do not confirm your email address, you cannot create a user account on this platform.',
      meaningBn: 'যতক্ষণ তুমি তোমার ইমেইল ঠিকানা কনফার্ম না করছ, ততক্ষণ এই প্ল্যাটফর্মে কোনো অ্যাকাউন্ট তৈরি করতে পারবে না।',
      kind: 'negative',
      noteBn: 'এখানে "solange"-এ "nicht" সম্পূর্ণ যৌক্তিক ("যতক্ষণ না কনফার্ম করছ"), কারণ এটি সীমা/শর্ত বোঝাচ্ছে।',
      positionGrid: {
        pos1: 'Solange du deine E-Mail-Adresse nicht bestätigst,',
        pos2: 'kannst',
        pos3: 'du kein Benutzerkonto auf dieser Plattform',
        ende: 'erstellen.'
      }
    },
    {
      german: 'Seitdem unsere Firma eine moderne Cloud-Lösung nutzt, verlieren wir keine wichtigen Projektdaten mehr.',
      pronunciationBn: 'জাইটডেম উনজেরে ফির্মা আইনে মডের্নে ক্লাউড-ল্যোজুং নুটসট, ফেয়ারলিরেন ভিয়ার কাইনে ভিখটিগেন প্রোইয়্যেক্টডাটেন মেয়ার।',
      meaningEn: 'Ever since our company has been using a modern cloud solution, we no longer lose any important project data.',
      meaningBn: 'আমাদের কোম্পানি যখন থেকে আধুনিক ক্লাউড সল্যুশন ব্যবহার করছে, তখন থেকে আমরা আর কোনো গুরুত্বপূর্ণ প্রজেক্ট ডেটা হারাই না।',
      kind: 'negative',
      noteBn: 'চলমান অভ্যাস বোঝাতে দুদিকেই Präsens ("nutzt" ও "verlieren") + নঞর্থক "keine ... mehr"।',
      positionGrid: {
        pos1: 'Seitdem unsere Firma eine moderne Cloud-Lösung nutzt,',
        pos2: 'verlieren',
        pos3: 'wir keine wichtigen Projektdaten',
        ende: 'mehr.'
      }
    },
    {
      german: 'Während meine Kollegen in der Pause oft Kaffee trinken, habe ich nach zwölf Uhr leider keine Lust mehr auf Koffein.',
      pronunciationBn: 'ভ্যারেন্ড মাইনে কোলেগেন ইন ডেয়ার পাউজে অফট কাফে ট্রিঙ্কেন, হাবে ইখ নাখ সোয়েল্ফ উর লাইডার কাইনে লুস্ট মেয়ার আউফ কফেয়িন।',
      meaningEn: 'Whereas my colleagues often drink coffee during the break, I unfortunately no longer feel like having caffeine after twelve oclock.',
      meaningBn: 'বিরতিতে আমার সহকর্মীরা যখন প্রায়ই কফি পান করেন, অন্যদিকে বারোটার পর আমার আর ক্যাফেইনের প্রতি কোনো আগ্রহ থাকে না।',
      kind: 'negative',
      noteBn: '"Während" দিয়ে দুই ভিন্ন অভ্যাসের তুলনা এবং মূল বাক্যে "keine Lust mehr" দিয়ে নঞর্থক রূপ।',
      positionGrid: {
        pos1: 'Während meine Kollegen in der Pause oft Kaffee trinken,',
        pos2: 'habe',
        pos3: 'ich nach zwölf Uhr leider keine Lust mehr',
        ende: 'auf Koffein.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Hörst du eigentlich gern ruhige Instrumentalmusik, während du abends für die B1-Prüfung lernst?',
      pronunciationBn: 'হ্যোরস্ট দু আইগেন্টলিখ গ্যার্ন রুইগে ইনশ্ট্রুমেন্টালমুজিক, ভ্যারেন্ড দু আবেন্টস ফ্যুয়ার ডি বি-আইন্স-প্রুফুং ল্যার্নস্ট?',
      meaningEn: 'Do you actually like listening to calm instrumental music while you study for the B1 exam in the evening?',
      meaningBn: 'সন্ধ্যায় বি১ পরীক্ষার জন্য পড়াশোনা করার সময় তুমি কি আসলে শান্ত ইন্সট্রুমেন্টাল মিউজিক শুনতে পছন্দ করো?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নের Verb ("Hörst") শুরুতে এবং "während"-অংশে Verb ("lernst") একদম শেষে বসেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hörst',
        pos3: 'du eigentlich gern ruhige Instrumentalmusik,',
        ende: 'während du abends für die B1-Prüfung lernst?'
      }
    },
    {
      german: 'Darf ich deinen zweiten Monitor benutzen, solange du nächste Woche auf deiner Geschäftsreise bist?',
      pronunciationBn: 'ডার্ফ ইখ ডাইনেন সোয়াইটেন মনিটর বেনুটসেন, জোলাঙ্গে দু নেখ্সটে ভোখে আউফ ডাইনার গেশেফটসরাইজে বিস্ট?',
      meaningEn: 'May I use your second monitor as long as you are away on your business trip next week?',
      meaningBn: 'আগামী সপ্তাহে তুমি যতক্ষণ তোমার বিজনেস ট্রিপে থাকবে, আমি কি তোমার দ্বিতীয় মনিটরটি ব্যবহার করতে পারি?',
      kind: 'yesNoQuestion',
      noteBn: 'অফিসে ভদ্রভাবে সময়-সীমিত অনুমতি চাওয়ার দারুণ B1 প্রশ্ন ("Darf ich ..., solange ...?")।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Darf',
        pos3: 'ich deinen zweiten Monitor',
        ende: 'benutzen, solange du nächste Woche ... bist?'
      }
    },
    {
      german: 'Bleibst du heute Abend noch im Büro, bis der Kunde endlich auf unser letztes Angebot antwortet?',
      pronunciationBn: 'ব্লাইবস্ট দু হয়েটে আবেন্ট নখ ইম ব্যুরো, বিস ডেয়ার কুন্ডে এন্ডলিখ আউফ উনজার লেটসটেস আনগেবোট আন্টভর্টেট?',
      meaningEn: 'Are you still staying in the office this evening until the client finally replies to our latest offer?',
      meaningBn: 'গ্রাহক আমাদের সর্বশেষ অফারের উত্তর দেওয়া পর্যন্ত কি তুমি আজ সন্ধ্যায় এখনো অফিসে থাকছ?',
      kind: 'yesNoQuestion',
      noteBn: '"bis"-অংশে বর্তমান/ভবিষ্যৎ প্রেক্ষাপটে সাধারণ Präsens ("antwortet") ব্যবহৃত হয়েছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Bleibst',
        pos3: 'du heute Abend noch im Büro,',
        ende: 'bis der Kunde endlich auf unser letztes Angebot antwortet?'
      }
    },
    {
      german: 'Fühlst du dich im Alltag viel sicherer, seitdem du regelmäßig mit deinen deutschen Nachbarn sprichst?',
      pronunciationBn: 'ফ্যুলস্ট দু ডিখ ইম আল্টাগ ফিল জিখেরার, জাইটডেম দু রেগেলমেসিখ মিট ডাইনেন ডয়েশেন নাখবার্ন শ্প্রিখস্ট?',
      meaningEn: 'Do you feel much more confident in everyday life since you have been speaking regularly with your German neighbors?',
      meaningBn: 'তুমি যখন থেকে নিয়মিত তোমার জার্মান প্রতিবেশীদের সাথে কথা বলছ, তখন থেকে কি দৈনন্দিন জীবনে নিজেকে অনেক বেশি আত্মবিশ্বাসী মনে হয়?',
      kind: 'yesNoQuestion',
      noteBn: 'রিফ্লেক্সিভ ক্রিয়া "sich fühlen" + "seitdem" উভয় দিকেই চলমান অবস্থার জন্য Präsens!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Fühlst',
        pos3: 'du dich im Alltag viel sicherer,',
        ende: 'seitdem du regelmäßig mit deinen deutschen Nachbarn sprichst?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Wer kümmert sich eigentlich um die dringenden Kundenanfragen, während die Teamleiterin im Urlaub ist?',
      pronunciationBn: 'ভেয়ার ক্যুমার্ট জিখ আইগেন্টলিখ উম ডি ড্রিঙ্গেন্ডেন কুন্ডেনআনফ্রাগেন, ভ্যারেন্ড ডি টিমলাইটেরিন ইম উরলাউব ইস্ট?',
      meaningEn: 'Who actually takes care of the urgent customer inquiries while the team leader is on vacation?',
      meaningBn: 'টিম লিডার ছুটিতে থাকাকালীন জরুরি কাস্টমার প্রশ্নগুলোর দায়িত্ব আসলে কে নেবে?',
      kind: 'wQuestion',
      noteBn: 'W-শব্দ "Wer" নিজেই Subject ও Pos 1; শেষে "während"-যুক্ত সময়ের অংশ।',
      positionGrid: {
        pos1: 'Wer',
        pos2: 'kümmert',
        pos3: 'sich eigentlich um die dringenden Kundenanfragen,',
        ende: 'während die Teamleiterin im Urlaub ist?'
      }
    },
    {
      german: 'Wie lange dauert es ungefähr, bis die Ausländerbehörde den neuen Antrag vollständig bearbeitet hat?',
      pronunciationBn: 'ভি লাঙ্গে ডাউয়ার্ট এস উনগেফেয়ার, বিস ডি আউসলেন্ডারবেহ্যোর্ডে ডেন নয়েইন আনট্রাগ ফলশ্টেন্ডিখ বেআরবাইটেট হাট?',
      meaningEn: 'Approximately how long does it take until the immigration office has completely processed the new application?',
      meaningBn: 'আউসল্যান্ডারআম্টের নতুন আবেদনটি সম্পূর্ণভাবে প্রক্রিয়াজাত করতে আনুমানিক কত সময় লাগে?',
      kind: 'wQuestion',
      noteBn: 'লক্ষ্য করো: "bis"-অংশে কাজটি সম্পূর্ণ শেষ হওয়া বোঝাতে **Perfekt** ("bearbeitet hat") ব্যবহার করা হয়েছে—খুবই স্বাভাবিক জার্মান!',
      positionGrid: {
        pos1: 'Wie lange',
        pos2: 'dauert',
        pos3: 'es ungefähr,',
        ende: 'bis die Ausländerbehörde den neuen Antrag vollständig bearbeitet hat?'
      }
    },
    {
      german: 'Was hat sich in deinem Tagesablauf am meisten verändert, seitdem du vor drei Monaten nach Frankfurt gezogen bist?',
      pronunciationBn: 'ভাস হাট জিখ ইন ডাইনেম টাগেসআবলাউফ আম মাইস্টেন ফেয়ারএন্ডার্ট, জাইটডেম দু ফোর ড্রাই মোনাটেন নাখ ফ্রাঙ্কফুর্ট গেসোগেন বিস্ট?',
      meaningEn: 'What has changed the most in your daily routine since you moved to Frankfurt three months ago?',
      meaningBn: 'তিন মাস আগে ফ্রাঙ্কফুর্টে চলে আসার পর থেকে তোমার দৈনন্দিন রুটিনে সবচেয়ে বেশি কী পরিবর্তন এসেছে?',
      kind: 'wQuestion',
      noteBn: 'এখানে ফ্রাঙ্কফুর্টে "চলে আসা" (umziehen/ziehen) অতীতে একবার ঘটে শেষ হয়েছে, তাই "seitdem"-অংশে Perfekt ("gezogen bist") বসেছে!',
      positionGrid: {
        pos1: 'Was',
        pos2: 'hat',
        pos3: 'sich in deinem Tagesablauf am meisten',
        ende: 'verändert, seitdem du vor drei Monaten nach Frankfurt gezogen bist?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k8-01',
      type: 'fillBlank',
      promptBn: 'সমাপ্তির সীমানা ("আসা পর্যন্ত") বোঝাতে সঠিক কানেক্টর বসাও:',
      promptDe: 'Wir warten hier am Haupteingang des Bahnhofs, ___ der nächste Regionalzug aus Köln ankommt.',
      choices: ['bis', 'während', 'seitdem', 'weil'],
      answer: 'bis',
      explanationBn:
        'ট্রেনটি আসা পর্যন্ত অপেক্ষা করা হচ্ছে—একটি নির্দিষ্ট সমাপ্তি বিন্দু বোঝাচ্ছে। তাই "bis" সঠিক।',
      explanationEn:
        'Waiting up to a specific endpoint (when the train arrives) requires "bis".'
    },
    {
      id: 'ex-b1-k8-02',
      type: 'fillBlank',
      promptBn: '„seitdem“ টেন্স পরীক্ষা (অবস্থাটি এখনো চলমান!): সঠিক Verb রূপ বেছে নাও:',
      promptDe: 'Seitdem ich jetzt im Zentrum von Hamburg ___, brauche ich kein eigenes Auto mehr.',
      choices: ['wohne', 'habe gewohnt', 'werde wohnen', 'wohnte'],
      answer: 'wohne',
      explanationBn:
        '"jetzt" শব্দটি স্পষ্ট করছে যে হামবুর্গে বসবাস করার অবস্থাটি এখনো চলছে! তাই জার্মানে "seitdem"-অংশে অবশ্যই Präsens ("wohne") বসবে।',
      explanationEn:
        'Because the speaker still lives in Hamburg right now ("jetzt"), German uses the simple present ("wohne") in the "seitdem" clause.'
    },
    {
      id: 'ex-b1-k8-03',
      type: 'fillBlank',
      promptBn: 'দুটি কাজ একই সময়ে পাশাপাশি চলা বোঝাতে শূন্যস্থানে কী বসবে?',
      promptDe: '___ die Kinder im Garten zusammen spielen, bereitet der Vater in der Küche das Abendessen vor.',
      choices: ['Während', 'Bis', 'Seitdem', 'Trotzdem'],
      answer: 'Während',
      explanationBn:
        'বাচ্চারা খেলা করছে এবং ঠিক সেই একই সময়ে বাবা রান্না করছেন (সমান্তরাল দুটি কাজ)। তাই "Während" সঠিক।',
      explanationEn:
        'Two simultaneous, parallel actions happening at the same time call for "Während".'
    },
    {
      id: 'ex-b1-k8-04',
      type: 'fillBlank',
      promptBn: 'অবস্থা চালু থাকা পর্যন্ত সীমাবদ্ধতা বোঝাতে সঠিক শব্দটি বেছে নাও:',
      promptDe: '___ die rote Ampel noch leuchtet, müssen alle Fußgänger und Radfahrer geduldig stehen bleiben.',
      choices: ['Solange', 'Bis', 'Seitdem', 'Obwohl'],
      answer: 'Solange',
      explanationBn:
        'লাল বাতি যতক্ষণ পর্যন্ত জ্বলতে থাকবে, ঠিক ততক্ষণ সবাইকে দাঁড়িয়ে থাকতে হবে ("as long as")। তাই "Solange" সঠিক। ("Bis" দিলে অর্থ পুরো উল্টে যেত!)।',
      explanationEn:
        'Stopping for the entire duration that the red light remains on means "as long as", which requires "Solange".'
    },
    {
      id: 'ex-b1-k8-05',
      type: 'transform',
      promptBn: 'Error X-Ray (বাঙালির #১ „bis“-ফাঁদ — যতক্ষণ „না“!): নিচের ভুল বাক্যটির সঠিক রূপ বেছে নাও:',
      promptDe: 'ভুল বাক্য: „Ich bleibe heute im Büro, bis mein Chef nicht zurückkommt.“',
      choices: [
        'Ich bleibe heute im Büro, bis mein Chef zurückkommt.',
        'Ich bleibe heute im Büro, bis mein Chef nicht zurückkommt.',
        'Ich bleibe heute im Büro, bis kommt mein Chef zurück.',
        'Ich bleibe heute im Büro, solange mein Chef zurückkommt.'
      ],
      answer: 'Ich bleibe heute im Büro, bis mein Chef zurückkommt.',
      explanationBn:
        'বাংলায় "যতক্ষণ না আসে" বললেও জার্মান "bis"-এ কখনোই "nicht" বসে না! আর "bis" একটি Nebensatz-কানেক্টর হওয়ায় "zurückkommt" একদম শেষে যাবে।',
      explanationEn:
        'Never place "nicht" inside a "bis" clause to mean "until". Removing "nicht" and keeping the verb at the end gives the exact German meaning.'
    },
    {
      id: 'ex-b1-k8-06',
      type: 'transform',
      promptBn: 'Error X-Ray (ইংরেজি „Since“ থেকে জন্ম নেওয়া ভুল!): কারণ বোঝাতে গিয়ে „seitdem“ ব্যবহার হয়ে গেছে—সঠিক রূপ কোনটি?',
      promptDe: 'ভুল বাক্য: „Seitdem ich heute leider starke Kopfschmerzen habe, kann ich nicht zum Training kommen.“',
      choices: [
        'Da ich heute leider starke Kopfschmerzen habe, kann ich nicht zum Training kommen.',
        'Seitdem ich heute leider starke Kopfschmerzen habe, ich kann nicht zum Training kommen.',
        'Bis ich heute leider starke Kopfschmerzen habe, kann ich nicht zum Training kommen.',
        'Solange ich heute leider starke Kopfschmerzen habe, komme ich zum Training.'
      ],
      answer: 'Da ich heute leider starke Kopfschmerzen habe, kann ich nicht zum Training kommen.',
      explanationBn:
        'ইংরেজিতে "Since I have a headache..." বললেও, জার্মানে "seitdem" শুধুমাত্র সময়ের জন্য বসে—কারণের জন্য নয়! কারণ বোঝাতে "Da" (বা "Weil") বসাতে হবে।',
      explanationEn:
        'Unlike English "since", German "seitdem" is strictly temporal, never causal. Use "Da" or "Weil" to express a reason.'
    },
    {
      id: 'ex-b1-k8-07',
      type: 'transform',
      promptBn: 'A2 থেকে ৯০%+ B1 রূপান্তর: সমান্তরাল দুটি সাধারণ বাক্যকে „Während“ দিয়ে Vorfeld-এ সাজাও:',
      promptDe: 'A2: „Ich lerne jeden Abend deutsche Wörter. Gleichzeitig kocht mein Bruder das Essen.“',
      choices: [
        'Während ich jeden Abend deutsche Wörter lerne, kocht mein Bruder das Essen.',
        'Während ich jeden Abend deutsche Wörter lerne, mein Bruder kocht das Essen.',
        'Während lerne ich jeden Abend deutsche Wörter, kocht mein Bruder das Essen.',
        'Während ich jeden Abend deutsche Wörter lernte, kocht mein Bruder das Essen.'
      ],
      answer: 'Während ich jeden Abend deutsche Wörter lerne, kocht mein Bruder das Essen.',
      explanationBn:
        '১ম অপশনে "Während"-অংশে Verb ("lerne") শেষে বসেছে, এবং কমার পরপরই মূল বাক্যের Verb ("kocht") Pos 2-এ এসেছে। ৪র্থ অপশনে টেন্সের অসামঞ্জস্য (অতীত + বর্তমান) আছে।',
      explanationEn:
        'Option 1 keeps both clauses in the present tense, places "lerne" at the end of the "Während" clause, and triggers Verb-Comma-Verb inversion ("kocht mein Bruder").'
    },
    {
      id: 'ex-b1-k8-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Seitdem“ দিয়ে একটি নিখুঁত B1 বাক্য গঠন করো (টেন্স ও Verb-Komma-Verb খেয়াল রেখো):',
      promptDe: '„লুকাস যখন থেকে প্রতিদিন অনুশীলন করছে, সে অনেক বেশি সাবলীলভাবে কথা বলে।“',
      tokens: ['übt,', 'Lukas', 'flüssiger.', 'er', 'Seitdem', 'viel', 'spricht', 'täglich'],
      answer: 'Seitdem Lukas täglich übt, spricht er viel flüssiger.',
      explanationBn:
        '"Seitdem Lukas täglich übt," (Verb শেষে + কমা) -> "spricht" (Verb Pos 2) -> "er viel flüssiger."।',
      explanationEn:
        'The "Seitdem" clause ends with "übt,", followed immediately after the comma by the verb "spricht" and subject "er".'
    },
    {
      id: 'ex-b1-k8-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „bis“-যুক্ত বাক্য তৈরি করো (কোনো „nicht“ নেই!):',
      promptDe: '„আমরা ক্যাফেতে অপেক্ষা করছি, যতক্ষণ না প্রবল বৃষ্টি থামে।“',
      tokens: ['starke', 'aufhört.', 'im', 'bis', 'Café,', 'warten', 'der', 'Wir', 'Regen'],
      answer: 'Wir warten im Café, bis der starke Regen aufhört.',
      explanationBn:
        '"Wir warten im Café," + "bis der starke Regen aufhört." (বিভাজ্য ক্রিয়া "aufhören" Nebensatz-এর শেষে একসাথে "aufhört" হয়ে বসেছে)।',
      explanationEn:
        'After the main clause, "bis" sends the separable verb "aufhört" together as one word to the very end.'
    },
    {
      id: 'ex-b1-k8-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Solange“ দিয়ে একটি আইটি-সংক্রান্ত B1 বাক্য তৈরি করো:',
      promptDe: '„যতক্ষণ প্রোগ্রামটি লোড হচ্ছে, তোমার কিছু ক্লিক করা উচিত নয়।“',
      tokens: ['nichts', 'lädt,', 'Programm', 'du', 'Solange', 'anklicken.', 'das', 'darfst'],
      answer: 'Solange das Programm lädt, darfst du nichts anklicken.',
      explanationBn:
        '"Solange das Programm lädt," (Pos 1) -> কমার পরপরই Modalverb "darfst" (Pos 2) -> "du nichts anklicken."।',
      explanationEn:
        'The "Solange" clause takes Position 1, so the modal verb "darfst" immediately follows the comma before "du".'
    }
  ]
}


const b1Kapitel9: GrammarRule = {
  id: 'b1-kap-09-temporal-2',
  level: 'B1',
  chapter: 'Kapitel 9',
  category: 'Satzbau & Syntax',
  titleDe: 'Temporale Nebensätze II: bevor / ehe und sobald',
  titleBn: 'সময়ের জটিল বাক্য ২: ঘটনার ক্রম ও তাৎক্ষণিকতা (bevor / ehe এবং sobald)',
  titleEn: 'Temporal Clauses II: bevor / ehe and sobald',
  formula:
    '১) আগে (bevor / ehe): Bevor + [যে কাজটি ২য় নম্বরে ঘটবে] + Verb (Ende), Verb (Pos 2) + [যে কাজটি ১ম নম্বরে ঘটেছে] ...\n' +
    '২) যেইমাত্র / সাথে সাথেই (sobald): Sobald + [১ম কাজ / Perfekt বা Präsens] + Verb (Ende), Verb (Pos 2) + [সাথে সাথে ঘটে যাওয়া ২য় কাজ] ...',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "ক্রোনোলজিক্যাল ঘড়ি ও ডোমিনো ইফেক্ট":\n' +
    'আগের অধ্যায়ে তুমি সময়ের ব্যাপ্তি শিখেছ; এবার শিখবে দুটি ঘটনার **ধারাবাহিকতা (আগে-পরে)**! এখানেই শিক্ষার্থীরা প্রায়ই সময় উল্টে ফেলে—তাই এই লজিকটা মাথায় গেঁথে নাও:\n\n' +
    '১) bevor এবং ehe ("... করার আগে" — টাইমলাইন সতর্কতা!):\n' +
    '   • শব্দ দুটোর অর্থ **১০০% এক**! দৈনন্দিন কথায় ও লেখায় ৯৫% ক্ষেত্রে `bevor` ব্যবহৃত হয়, আর বই-পত্রিকা বা Goethe Lesen-এ একটু সাহিত্যিক/ফরমাল বিকল্প হিসেবে `ehe` দেখা যায়।\n' +
    '   • ⚠️ ঘড়ির কাঁটা উল্টে যাওয়ার লজিক (সবচেয়ে জরুরি বিশ্লেষণ!): "ঘুমাতে যাওয়ার **আগে** আমি দাঁত ব্রাশ করি" -> **Bevor** ich schlafen gehe, putze ich mir die Zähne. খেয়াল করো: কোন কাজটা আসলেই **প্রথমে** ঘটে? দাঁত ব্রাশ করা (#১)! আর ঘুমানো ঘটে **পরে** (#২)! অর্থাৎ `bevor`-এর গায়ে সবসময় **পরবর্তী কাজটি (#২)** লেগে থাকে!\n' +
    '   • 🚨 ৩টি সমার্থক শব্দের ত্রিমুখী যুদ্ধ (`bevor` vs `vor` vs `vorher`):\n' +
    '     – **bevor** = Subjunktor (পুরো বাক্য + Verb শেষে): "**Bevor** ich zur Arbeit **fahre**, trinke ich Kaffee."\n' +
    '     – **vor** = Präposition (+ Dativ Noun, কোনো Verb নেই!): "**Vor** der Arbeit trinke ich Kaffee." (ভুলেও বলবে না: ❌ "Vor ich zur Arbeit fahre"!)\n' +
    '     – **vorher** = Adverb ("এর আগে" — আগের বাক্যের সাথে যুক্ত হয়): "Ich fahre um acht Uhr los. **Vorher** **trinke** ich Kaffee." (Pos 1 নিলে Inversion!)\n\n' +
    '২) sobald ("যেইমাত্র / সাথে সাথেই" — ডোমিনো ইফেক্ট!):\n' +
    'কল্পনা করো দুটি ডোমিনো পাশাপাশি রাখা: প্রথমটি পড়া মাত্রই কোনো দেরি ছাড়াই দ্বিতীয়টি পড়ে যাবে! `wenn` সাধারণ সময় বা শর্ত বোঝায়, কিন্তু `sobald` বোঝায় **শূন্য-বিলম্ব (Zero Delay / Immediate Trigger)**!\n' +
    '   • 💎 B1 90%+ সিক্রেট — `sobald`-এর ভেতরে **Perfekt** ব্যবহার (Vorzeitigkeit Lite):\n' +
    '     যখন প্রথম কাজটি পুরোপুরি **শেষ হওয়ার পরপরই** দ্বিতীয় কাজ শুরু হবে, তখন জার্মানরা `sobald`-অংশে **Perfekt** এবং মূল বাক্যে **Präsens** ব্যবহার করে!\n' +
    '     উদাহরণ: "**Sobald** ich die B1-Prüfung **bestanden habe**, **suche** ich eine Ausbildung." (অর্থাৎ পরীক্ষা পাস করার কাজটা শেষ হওয়া মাত্রই আমি আবেদন শুরু করব!)। সাধারণ ভবিষ্যতে দুদিকেই Präsens-ও চলে ("Sobald er ankommt, rufe ich dich an")—তবে Perfekt দিলে B1 পরীক্ষকের চোখে অসম্ভব ন্যাচারাল শোনায়!\n' +
    '   • ⚠️ বানান সতর্কতা: সংযোগকারী হিসেবে সবসময় এক শব্দ **`sobald`** (কখনো `so bald` নয়; কেবল "যত দ্রুত সম্ভব" অর্থে `so bald wie möglich` ৩/৪ শব্দে আলাদা বসে)।\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Zuerst speichere ich die Datei. Dann schalte ich den Laptop aus. Danach gehe ich nach Hause."\n' +
    '• B1 (৯০%+ Elite): "Bevor ich den Laptop ausschalte, speichere ich alle Dateien. Sobald das System heruntergefahren ist, gehe ich nach Hause."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen (সবচেয়ে সাধারণ ফাঁদ!): টেক্সটে লেখা থাকবে "Bevor Frau Meier den Vertrag unterschrieb, las sie ihn genau." — প্রশ্নে অপশন দেবে: "Frau Meier unterschrieb zuerst und las danach." (Falsch!) বা "Ehe sie unterschrieb, prüfte sie den Text." (Richtig! এখানে `ehe` = `bevor`!)।\n' +
    '• Schreiben (Teil 1 & 3 — ফরমাল ইমেইল ক্লোজিং): চিঠির শেষে লিখুন: "**Sobald** ich eine Antwort von Ihnen **erhalte**, **gebe** ich Ihnen Bescheid." — এটি প্রফেশনাল জার্মান ইমেইলের গোল্ড স্ট্যান্ডার্ড!\n' +
    '• Hören: ট্রেন, ডেলিভারি বা পরীক্ষার সময়সূচি নিয়ে অডিওতে "Sobald..." দিয়ে আসল শর্ত ও সময় বলে—কখন থেকে কাজ শুরু হবে তা খেয়াল রাখবে।',
  explanationEn:
    'Chapter 9 focuses on chronological sequence and immediate succession. "bevor" and its more formal twin "ehe" mean "before": the clause introduced by "bevor/ehe" always describes the event that happens SECOND in real time, while the main clause describes what happens FIRST. Never confuse the subordinating conjunction "bevor" (full clause, verb at the end) with the preposition "vor" (+ Dativ noun) or the adverb "vorher". "sobald" (written as one word) means "as soon as" and triggers an immediate follow-up action. To emphasize that the first action must be completely finished before the next starts, German very naturally uses Perfekt inside the "sobald" clause paired with Präsens in the main clause ("Sobald ich das Projekt beendet habe, ...").',
  tables: [
    {
      title: '১. „bevor / ehe“ বনাম „sobald“ — সময়-ক্রম ও কাঠামো চার্ট',
      headers: ['Konnektor', 'বাংলা অর্থ', 'ঘটনার আসল ক্রম (Timeline)', 'টেন্স ও স্টাইল নোট'],
      rows: [
        [
          'bevor (সাধারণ/সর্বজনীন)',
          '... করার আগে',
          'মূল বাক্য (১ম) ---> bevor-বাক্য (২য়)',
          '৯৫% ব্যবহারে প্রমিত; Verb একদম শেষে'
        ],
        [
          'ehe (লিখিত/ফরমাল)',
          '... করার পূর্বে (= bevor)',
          'মূল বাক্য (১ম) ---> ehe-বাক্য (২য়)',
          'Goethe Lesen-এ „bevor“-এর সিনোনিম হিসেবে প্রায়ই আসে!'
        ],
        [
          'sobald (১ শব্দ)',
          'যেইমাত্র / সাথে সাথেই',
          'sobald-বাক্য (১ম) ===> মূল বাক্য (২য়, শূন্য দেরি!)',
          '১ম কাজ শেষ হওয়া বোঝাতে ভেতরে Perfekt + মূল বাক্যে Präsens অসাধারণ!'
        ]
      ]
    },
    {
      title: '২. ত্রিমুখী যুদ্ধ: „bevor“ vs „vor“ vs „vorher“ (আর কখনো ভুল নয়!)',
      headers: ['শব্দ', 'ব্যাকরণিক পরিচয়', 'সঠিক ব্যবহার (✅)', 'ভুল ব্যবহার (❌)'],
      rows: [
        [
          'bevor',
          'Subjunktor (পুরো বাক্য + Verb শেষে)',
          'Bevor ich esse, wasche ich meine Hände.',
          'Bevor dem Essen wasche ich meine Hände.'
        ],
        [
          'vor',
          'Präposition (+ Dativ Noun)',
          'Vor dem Essen wasche ich meine Hände.',
          'Vor ich esse, wasche ich meine Hände.'
        ],
        [
          'vorher',
          'Adverb (আগের বাক্যের সাথে, Pos 1/3)',
          'Ich esse gleich. Vorher wasche ich meine Hände.',
          'Vorher ich esse, wasche ich meine Hände.'
        ]
      ]
    },
    {
      title: '৩. A2 ধারাবাহিকতা („zuerst ... dann“) বনাম B1 ৯০%+ রূপান্তর',
      headers: ['A2 (আলাদা ছোট বাক্য)', 'B1 „bevor“ (আগে কী করলে?)', 'B1 „sobald“ (শেষ হওয়ামাত্র কী করবে?)'],
      rows: [
        [
          'Zuerst speichere ich die Datei. Dann schließe ich das Programm.',
          'Bevor ich das Programm schließe, speichere ich die Datei.',
          'Sobald ich die Datei gespeichert habe, schließe ich das Programm.'
        ],
        [
          'Ich bekomme das Zertifikat. Sofort danach bewerbe ich mich.',
          'Bevor ich mich bewerbe, brauche ich das Zertifikat.',
          'Sobald ich das Zertifikat bekommen habe, bewerbe ich mich.'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Bevor শুরুতে)',
          'Bevor ich schlafen gehe,',
          'stelle',
          'ich meinen Wecker',
          'für morgen.'
        ],
        [
          'হ্যাঁ-বোধক (Sobald + Perfekt)',
          'Sobald der Zug angekommen ist,',
          'rufe',
          'ich dich sofort',
          'an.'
        ],
        [
          'না-বোধক (bevor)',
          'Wir',
          'veröffentlichen',
          'die Seite noch nicht,',
          'bevor alle Fehler korrigiert sind.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (sobald)',
          '∅ (Ja/Nein-Frage)',
          'Schickst',
          'du mir das PDF,',
          'sobald du den Text geprüft hast?'
        ],
        [
          'W-প্রশ্ন (bevor)',
          'Was',
          'muss',
          'man alles prüfen,',
          'bevor man einen Mietvertrag unterschreibt?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. „bevor“ ঘড়ি-পরীক্ষা: নিজেকে প্রশ্ন করো—"দুটি কাজের মধ্যে আগে কোনটি করতে হবে?" যে কাজটি আগে করতে হবে, সেটি থাকবে মূল বাক্যে; আর যে কাজটি পরে ঘটবে, সেটি বসবে `bevor`-এর ভেতরে!',
    '২. „vor“ নাকি „bevor“? শূন্যস্থানের পর যদি Verb থাকে, তবে চোখ বন্ধ করে `bevor` (বা `ehe`) বসাবে। আর যদি শুধু আর্টিকেল+Noun থাকে (যেমন: `dem Kurs`, `der Prüfung`), তবে বসাবে `vor`!',
    '৩. „sobald“ + Perfekt বুস্টার: ভবিষ্যতে একটি কাজ সম্পূর্ণ শেষ হলেই আরেকটি শুরু হবে—এমন অবস্থায় `sobald`-অংশে Perfekt (`habe/bin + Partizip II`) বসালে বাক্যটি ৯০%+ প্রমিত শোনায়!',
    '৪. দুটোতেই Verb-Komma-Verb সূত্র: শুরুতে `Bevor...`, `Ehe...` বা `Sobald...` বসলে কমার ঠিক পরের শব্দটিই হবে মূল বাক্যের Verb (Pos 2)!'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ („bevor“-এর ভেতরে ১ম কাজ ঢুকিয়ে সময় উল্টে দেওয়া): শিক্ষার্থী লিখে ফেলে: ❌ "Bevor ich den Vertrag genau lese, unterschreibe ich ihn." কেন ভুল: এর মানে দাঁড়ায় চুক্তি পড়ার আগেই স্বাক্ষর করে ফেলা! সঠিক রূপ: ✅ "Bevor ich den Vertrag unterschreibe, lese ich ihn genau."',
    'ভুলের এক্স-রে ২ („vor“ দিয়ে বাক্য জোড়া): ইংরেজিতে "Before" Preposition ও Conjunction দুই-ই হয় বলে শিক্ষার্থীরা লেখে: ❌ "Vor ich ins Bett gehe, putze ich mir die Zähne." কেন ভুল: জার্মানে `vor` কখনো Verb-সহ বাক্য জোড়ে না! সঠিক রূপ: ✅ "Bevor ich ins Bett gehe, ..." অথবা Noun দিয়ে ✅ "Vor dem Schlafengehen..."।',
    'ভুলের এক্স-রে ৩ (কমার পর Inversion ভুলে যাওয়া): ❌ "Sobald ich zu Hause ankomme, ich koche mir einen Tee." কেন ভুল: পুরো "Sobald..." অংশ Pos 1, তাই কমার পর `koche` (Pos 2) আগে আসবে! সঠিক রূপ: ✅ "Sobald ich zu Hause ankomme, koche ich mir einen Tee."',
    'Goethe B1 Lesen ফাঁদ (`ehe` সিনোনিম ও `vorher` পরিবর্তন): টেক্সটে থাকবে "Ehe man sich bewirbt, sollte man ein Praktikum machen." অপশনে লেখা থাকবে "Man sollte **zuerst** sich bewerben und **danach** ein Praktikum machen" (Falsch!) বা "**Vor** der Bewerbung ist ein Praktikum sinnvoll" (Richtig!)।'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Bevor ich jeden Abend schlafen gehe, wiederhole ich zehn Minuten lang meine neuen deutschen Vokabeln.',
      pronunciationBn: 'বেফোর ইখ ইয়েডেন আবেন্ট শ্লাফেন গেয়ে, ভিডারহোলে ইখ সেন মিনুটেন লাং মাইনে নয়েইন ডয়েশেন ভোকাবেল্ন।',
      meaningEn: 'Before I go to sleep every evening, I review my new German vocabulary for ten minutes.',
      meaningBn: 'প্রতিদিন সন্ধ্যায় ঘুমাতে যাওয়ার আগে আমি দশ মিনিট ধরে আমার নতুন জার্মান শব্দগুলো রিভিশন দিই।',
      kind: 'affirmative',
      noteBn: 'ভোকাবুলারি রিভিশন (#১) আগে ঘটে, আর ঘুমাতে যাওয়া (#২) পরে ঘটে বলে সেটি "Bevor"-এর ভেতরে বসেছে!',
      positionGrid: {
        pos1: 'Bevor ich jeden Abend schlafen gehe,',
        pos2: 'wiederhole',
        pos3: 'ich zehn Minuten lang meine neuen',
        ende: 'deutschen Vokabeln.'
      }
    },
    {
      german: 'Man sollte alle Bewerbungsunterlagen zweimal sorgfältig prüfen, ehe man sie per E-Mail an die Firma schickt.',
      pronunciationBn: 'মান জোল্টে আলে বেভ্যার্বুংসউন্টারলাগেন সোয়াইমাল জর্গফেল্টিখ প্র্যুফেন, এয়ে মান জি প্যার ই-মেইল আন ডি ফির্মা শিকট।',
      meaningEn: 'One should carefully check all application documents twice before sending them to the company by email.',
      meaningBn: 'কোম্পানিতে ইমেইল করে পাঠানোর পূর্বে সবারই সব আবেদনের কাগজপত্র দুবার মনোযোগ দিয়ে যাচাই করা উচিত।',
      kind: 'affirmative',
      noteBn: 'এখানে "ehe" ফরমাল/লিখিত রূপে ঠিক "bevor"-এর জায়গায় বসেছে—Goethe Lesen-এ এটি চেনার জন্য দারুণ উদাহরণ!',
      positionGrid: {
        pos1: 'Man',
        pos2: 'sollte',
        pos3: 'alle Bewerbungsunterlagen zweimal sorgfältig',
        ende: 'prüfen, ehe man sie per E-Mail an die Firma schickt.'
      }
    },
    {
      german: 'Sobald das Wetter am Wochenende endlich besser wird, machen wir einen langen Ausflug in die Berge.',
      pronunciationBn: 'জোবাল্ড দাস ভেটার আম ভোখেনএন্ডে এন্ডলিখ বেসার ভিয়ার্ড, মাখেন ভিয়ার আইনেন লাঙ্গেন আউসফ্লুগ ইন ডি ব্যার্গে।',
      meaningEn: 'As soon as the weather finally gets better on the weekend, we will take a long trip to the mountains.',
      meaningBn: 'সপ্তাহান্তে আবহাওয়া ভালো হওয়ামাত্রই আমরা পাহাড়ে একটি দীর্ঘ ভ্রমণে বের হব।',
      kind: 'affirmative',
      noteBn: '"Sobald" (১ শব্দ!) + Verb "wird" শেষে, আর কমার ঠিক পরেই মূল Verb "machen" (Pos 2)!',
      positionGrid: {
        pos1: 'Sobald das Wetter am Wochenende endlich besser wird,',
        pos2: 'machen',
        pos3: 'wir einen langen Ausflug',
        ende: 'in die Berge.'
      }
    },
    {
      german: 'Sobald ich meine B1-Prüfung erfolgreich bestanden habe, bewerbe ich mich sofort um eine IT-Ausbildung.',
      pronunciationBn: 'জোবাল্ড ইখ মাইনে বি-আইন্স-প্রুফুং এয়ারফোলগ্রাইখ বেশ্টান্ডেন হাবে, বেভ্যার্বে ইখ মিখ জোফর্ট উম আইনে আই-টি-আউসবিল্ডুং।',
      meaningEn: 'As soon as I have successfully passed my B1 exam, I will immediately apply for an IT apprenticeship.',
      meaningBn: 'আমি সফলভাবে আমার বি১ পরীক্ষা পাস করামাত্রই সাথে সাথে একটি আইটি আউসবিল্ডুংয়ের জন্য আবেদন করব।',
      kind: 'affirmative',
      noteBn: '৯০%+ গোল্ড স্ট্যান্ডার্ড: "sobald"-এ কাজের সমাপ্তি বোঝাতে Perfekt ("bestanden habe") এবং মূল বাক্যে Präsens ("bewerbe ich mich")!',
      positionGrid: {
        pos1: 'Sobald ich meine B1-Prüfung erfolgreich bestanden habe,',
        pos2: 'bewerbe',
        pos3: 'ich mich sofort',
        ende: 'um eine IT-Ausbildung.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Wir können die neue Webseite heute noch nicht veröffentlichen, bevor unser Team alle kleinen Fehler korrigiert hat.',
      pronunciationBn: 'ভিয়ার ক্যোনেন ডি নয়ে ওয়েবজাইটে হয়েটে নখ নিখট ফেয়ারঅফেন্টলিখেন, বেফোর উনজার টিম আলে ক্লাইনেন ফেলার করিগিয়ার্ট হাট।',
      meaningEn: 'We cannot publish the new website today yet before our team has fixed all the small bugs.',
      meaningBn: 'আমাদের টিম সব ছোটখাটো ত্রুটি ঠিক করার আগে আমরা আজ নতুন ওয়েবসাইটটি প্রকাশ করতে পারছি না।',
      kind: 'negative',
      noteBn: 'মূল বাক্যে "noch nicht veröffentlichen" এবং "bevor"-এ কাজ শেষ হওয়ার Perfekt ("korrigiert hat")।',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'können',
        pos3: 'die neue Webseite heute noch nicht',
        ende: 'veröffentlichen, bevor unser Team ... korrigiert hat.'
      }
    },
    {
      german: 'Du bekommst leider keinen Zugang zum Firmennetzwerk, bevor du den kurzen Sicherheitskurs komplett absolviert hast.',
      pronunciationBn: 'দু বেকমস্ট লাইডার কাইনেন সুগাং সুম ফির্মেননেটসভ্যার্ক, বেফোর দু ডেন কুর্টসেন জিখারহাইটসকুরস কমপ্লেট আবজলভিয়ার্ট হাস্ট।',
      meaningEn: 'Unfortunately, you do not get access to the company network before you have completely finished the short security course.',
      meaningBn: 'সংক্ষিপ্ত সিকিউরিটি কোর্সটি পুরোপুরি শেষ করার আগে দুর্ভাগ্যবশত তুমি কোম্পানির নেটওয়ার্কে প্রবেশাধিকার পাবে না।',
      kind: 'negative',
      noteBn: 'জার্মান কর্পোরেট/আইটি অনবোর্ডিংয়ের বাস্তব বাক্য—"keinen Zugang" এবং শেষে "absolviert hast"।',
      positionGrid: {
        pos1: 'Du',
        pos2: 'bekommst',
        pos3: 'leider keinen Zugang zum Firmennetzwerk,',
        ende: 'bevor du den kurzen Sicherheitskurs ... absolviert hast.'
      }
    },
    {
      german: 'Sobald der Techniker das Netzwerkproblem gelöst hat, zeigt der Bildschirm keine rote Warnung mehr an.',
      pronunciationBn: 'জোবাল্ড ডেয়ার টেকনিকার দাস নেটসভ্যার্কপ্রবলেম গেল্যোজট হাট, সাইগট ডেয়ার বিল্ডশির্ম কাইনে রোটে ভার্নুং মেয়ার আন।',
      meaningEn: 'As soon as the technician has solved the network problem, the screen no longer displays a red warning.',
      meaningBn: 'টেকনিশিয়ান নেটওয়ার্ক সমস্যাটি সমাধান করামাত্রই স্ক্রিনে আর কোনো লাল সতর্কবার্তা দেখা যাবে না।',
      kind: 'negative',
      noteBn: 'বিভাজ্য ক্রিয়া "anzeigen"-এর "zeigt" কমার পর Pos 2-এ এবং "an" একদম শেষে বসেছে; মাঝে "keine ... mehr"।',
      positionGrid: {
        pos1: 'Sobald der Techniker das Netzwerkproblem gelöst hat,',
        pos2: 'zeigt',
        pos3: 'der Bildschirm keine rote Warnung mehr',
        ende: 'an.'
      }
    },
    {
      german: 'Sobald der kalte Winter in Deutschland beginnt, sitzen die Gäste abends nicht mehr draußen vor dem Café.',
      pronunciationBn: 'জোবাল্ড ডেয়ার কাল্টে ভিন্টার ইন ডয়েশলান্ড বেগিন্ট, জিটসেন ডি গেস্টে আবেন্টস নিখট মেয়ার ড্রাউসেন ফোর ডেম কাফে।',
      meaningEn: 'As soon as the cold winter begins in Germany, the guests no longer sit outside in front of the café in the evening.',
      meaningBn: 'জার্মানিতে কনকনে শীত শুরু হওয়ামাত্রই অতিথিরা সন্ধ্যায় আর ক্যাফের বাইরে বসেন না।',
      kind: 'negative',
      noteBn: 'জার্মান দৈনন্দিন জীবনের চমৎকার পর্যবেক্ষণমূলক বাক্য, যেখানে "nicht mehr" বসেছে।',
      positionGrid: {
        pos1: 'Sobald der kalte Winter in Deutschland beginnt,',
        pos2: 'sitzen',
        pos3: 'die Gäste abends nicht mehr draußen',
        ende: 'vor dem Café.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Hast du auch wirklich alle Lichter ausgeschaltet, bevor wir heute Morgen die Wohnung verlassen haben?',
      pronunciationBn: 'হাস্ট দু আউখ ভিয়ার্কলিখ আলে লিখটার আউসগেশাল্টেট, বেফোর ভিয়ার হয়েটে মরগেন ডি ভোনুং ফেয়ার্লাসেন হাবেন?',
      meaningEn: 'Did you really turn off all the lights before we left the apartment this morning?',
      meaningBn: 'আজ সকালে আমরা বাসা থেকে বের হওয়ার আগে তুমি কি সত্যিই সব লাইট নিভিয়েছিলে?',
      kind: 'yesNoQuestion',
      noteBn: 'দুটো কাজই অতীতের Perfekt কালে! লাইট নেভানো (#১) হয়েছে বাসা ছাড়ার (#২) আগে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hast',
        pos3: 'du auch wirklich alle Lichter',
        ende: 'ausgeschaltet, bevor wir ... die Wohnung verlassen haben?'
      }
    },
    {
      german: 'Prüfst du immer alle Zahlen zweimal, bevor du den monatlichen Bericht an deinen Vorgesetzten sendest?',
      pronunciationBn: 'প্র্যুফস্ট দু ইমার আলে সালেন সোয়াইমাল, বেফোর দু ডেন মোনাটলিখেন বেরিখট আন ডাইনেন ফোরগেজেটসটেন জেন্ডেস্ট?',
      meaningEn: 'Do you always check all numbers twice before you send the monthly report to your supervisor?',
      meaningBn: 'তোমার উর্ধ্বতন কর্মকর্তাকে মাসিক রিপোর্ট পাঠানোর আগে তুমি কি সবসময় সব সংখ্যা দুবার যাচাই করো?',
      kind: 'yesNoQuestion',
      noteBn: 'নিয়মিত অভ্যাস বোঝাতে দুদিকেই Präsens ("Prüfst" ও "sendest")।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Prüfst',
        pos3: 'du immer alle Zahlen zweimal,',
        ende: 'bevor du den monatlichen Bericht ... sendest?'
      }
    },
    {
      german: 'Rufst du mich bitte kurz auf dem Handy an, sobald dein Zug heute Nachmittag in Frankfurt angekommen ist?',
      pronunciationBn: 'রুফস্ট দু মিখ বিটে কুর্টস আউফ ডেম হ্যান্ডি আন, জোবাল্ড ডাইন সুগ হয়েটে নাখমিটাগ ইন ফ্রাঙ্কফুর্ট আনগেকমেন ইস্ট?',
      meaningEn: 'Will you please give me a quick call on my mobile as soon as your train arrives in Frankfurt this afternoon?',
      meaningBn: 'আজ বিকেলে তোমার ট্রেন ফ্রাঙ্কফুর্টে পৌঁছানোমাত্রই অনুগ্রহ করে আমাকে মোবাইলে একটু কল করবে কি?',
      kind: 'yesNoQuestion',
      noteBn: 'ভবিষ্যতের অনুরোধের জন্য "Rufst ... an" (Präsens) এবং "sobald"-এ পৌঁছানো শেষ হওয়া বোঝাতে Perfekt ("angekommen ist")!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Rufst',
        pos3: 'du mich bitte kurz auf dem Handy',
        ende: 'an, sobald dein Zug ... angekommen ist?'
      }
    },
    {
      german: 'Können wir direkt mit dem Online-Test beginnen, sobald alle Teilnehmer sich im System angemeldet haben?',
      pronunciationBn: 'ক্যোনেন ভিয়ার ডিরেক্ট মিট ডেম অনলাইন-টেস্ট বেগিনেন, জোবাল্ড আলে টাইলনেমার জিখ ইম সিস্টেম আনগেমেল্ডেট হাবেন?',
      meaningEn: 'Can we start the online test right away as soon as all participants have logged into the system?',
      meaningBn: 'সব অংশগ্রহণকারী সিস্টেমে লগ-ইন করা মাত্রই কি আমরা সরাসরি অনলাইন টেস্টটি শুরু করতে পারি?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে "Können" শুরুতে, "beginnen" মূল অংশের শেষে, আর "sobald"-এ Perfekt ("angemeldet haben")।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Können',
        pos3: 'wir direkt mit dem Online-Test',
        ende: 'beginnen, sobald alle Teilnehmer sich ... angemeldet haben?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Was muss man alles genau beachten, bevor man in Deutschland einen unbefristeten Mietvertrag unterschreibt?',
      pronunciationBn: 'ভাস মুস মান আলেস গেনাউ বেআখটেন, বেফোর মান ইন ডয়েশলান্ড আইনেন উনবেফ্রিস্টেটেন মিটফেয়ারট্রাগ উন্টারশ্রাইবট?',
      meaningEn: 'What does one have to pay close attention to before signing an open-ended rental contract in Germany?',
      meaningBn: 'জার্মানিতে অনির্দিষ্ট মেয়াদের একটি বাড়ি ভাড়ার চুক্তিপত্রে স্বাক্ষর করার আগে কী কী বিষয় ভালোভাবে খেয়াল রাখতে হয়?',
      kind: 'wQuestion',
      noteBn: 'জার্মানিতে বাসা খোঁজার সময়ের অতি গুরুত্বপূর্ণ বাস্তব W-প্রশ্ন!',
      positionGrid: {
        pos1: 'Was',
        pos2: 'muss',
        pos3: 'man alles genau',
        ende: 'beachten, bevor man ... einen unbefristeten Mietvertrag unterschreibt?'
      }
    },
    {
      german: 'Wohin möchtest du nach dem intensiven Kurs zuerst reisen, sobald du dein Zertifikat in den Händen hältst?',
      pronunciationBn: 'ভোহিন ম্যোখটেস্ট দু নাখ ডেম ইন্টেনজিভেন কুরস সুএয়ার্স্ট রাইজেন, জোবাল্ড দু ডাইন সের্টিফিকাট ইন ডেন হেন্ডেন হেল্টস্ট?',
      meaningEn: 'Where would you like to travel first after the intensive course as soon as you hold your certificate in your hands?',
      meaningBn: 'নিবিড় কোর্সটির পর তোমার হাতে সার্টিফিকেট আসামাত্রই তুমি প্রথমে কোথায় ঘুরতে যেতে চাও?',
      kind: 'wQuestion',
      noteBn: '"halten"-এর du-রূপ হলো "hältst" (Umlaut সহ!)—যা "sobald"-অংশের একদম শেষে বসেছে।',
      positionGrid: {
        pos1: 'Wohin',
        pos2: 'möchtest',
        pos3: 'du nach dem intensiven Kurs zuerst',
        ende: 'reisen, sobald du dein Zertifikat ... hältst?'
      }
    },
    {
      german: 'Wie lange müssen die Kunden normalerweise warten, sobald sie eine Bestellung in unserem Shop abgeschickt haben?',
      pronunciationBn: 'ভি লাঙ্গে ম্যুসেন ডি কুন্ডেন নর্মা্লারভাইজে ভার্টেন, জোবাল্ড জি আইনে বেশ্টেলুং ইন উনজেরেম শপ আবগেশিকট হাবেন?',
      meaningEn: 'How long do customers normally have to wait as soon as they have placed an order in our shop?',
      meaningBn: 'আমাদের শপে একটি অর্ডার পাঠানোর পরপরই গ্রাহকদের সাধারণত কতক্ষণ অপেক্ষা করতে হয়?',
      kind: 'wQuestion',
      noteBn: 'অর্ডার দেওয়া ("abgeschickt haben") হয়ে যাওয়া মাত্রই অপেক্ষা করার সময়—সুন্দর ই-কমার্স/অফিস প্রশ্ন!',
      positionGrid: {
        pos1: 'Wie lange',
        pos2: 'müssen',
        pos3: 'die Kunden normalerweise',
        ende: 'warten, sobald sie eine Bestellung ... abgeschickt haben?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k9-01',
      type: 'fillBlank',
      promptBn: '„vor“ নাকি „bevor“? শূন্যস্থানের পর Verb আছে কি না দেখে সঠিক উত্তর বেছে নাও:',
      promptDe: '___ du heute Abend den Laptop ausschaltest, musst du unbedingt alle geöffneten Dateien speichern.',
      choices: ['Bevor', 'Vor', 'Vorher', 'Seitdem'],
      answer: 'Bevor',
      explanationBn:
        'শূন্যস্থানের পর একটি পূর্ণাঙ্গ বাক্য আছে যার Verb ("ausschaltest") শেষে বসেছে। তাই এখানে Preposition "Vor" বা Adverb "Vorher" নয়, অবশ্যই Subjunktor "Bevor" বসবে।',
      explanationEn:
        'The clause has a subject ("du") and a conjugated verb at the end ("ausschaltest"), so only the subordinating conjunction "Bevor" is grammatically valid.'
    },
    {
      id: 'ex-b1-k9-02',
      type: 'fillBlank',
      promptBn: 'কোনো দেরি ছাড়াই তাৎক্ষণিক কাজ („যেইমাত্র ... সাথে সাথেই“) বোঝাতে কী বসবে?',
      promptDe: '___ ich nächste Woche in Berlin ankomme, rufe ich dich sofort vom Bahnhof aus an.',
      choices: ['Sobald', 'Bevor', 'Bis', 'Während'],
      answer: 'Sobald',
      explanationBn:
        'বার্লিনে পৌঁছানোমাত্রই (সাথে সাথেই) কল করার কথা বলা হয়েছে—শূন্য-বিলম্ব ও তাৎক্ষণিক ক্রম বোঝাতে "Sobald" সঠিক।',
      explanationEn:
        'Calling immediately upon arrival expresses zero-delay succession ("as soon as"), which requires "Sobald".'
    },
    {
      id: 'ex-b1-k9-03',
      type: 'fillBlank',
      promptBn: '„sobald“-এ কাজ সম্পন্ন হওয়ার সংকেত (Perfekt): শূন্যস্থানে সঠিক অংশটি বসাও:',
      promptDe: 'Wir schicken das Paket noch heute los, sobald der Kunde die Rechnung online ___ hat.',
      choices: ['bezahlt', 'bezahlen', 'bezahlte', 'zu bezahlen'],
      answer: 'bezahlt',
      explanationBn:
        '"hat" সাহায্যকারী ক্রিয়া আগেই শেষে দেওয়া আছে, এবং "bezahlen" অবিভাজ্য (be-) হওয়ায় এর Partizip II রূপ হলো "bezahlt" (কোনো "ge-" নেই!)।',
      explanationEn:
        'Because the auxiliary verb "hat" is at the end, the past participle (Partizip II) is needed. Inseparable verbs like "bezahlen" do not add "ge-": "bezahlt".'
    },
    {
      id: 'ex-b1-k9-04',
      type: 'fillBlank',
      promptBn: 'ত্রিমুখী যুদ্ধ („bevor“ vs „vor“ vs „vorher“): শূন্যস্থানে Noun দেখে সঠিক শব্দ বেছে নাও:',
      promptDe: '___ dem wichtigen Vorstellungsgespräch war Lukas ein wenig nervös, aber danach fühlte er sich sicher.',
      choices: ['Vor', 'Bevor', 'Ehe', 'Sobald'],
      answer: 'Vor',
      explanationBn:
        '"dem wichtigen Vorstellungsgespräch" একটি Dativ Noun Phrase (এখানে কোনো Verb নেই!)। তাই Preposition "Vor" একমাত্র সঠিক উত্তর।',
      explanationEn:
        '"dem wichtigen Vorstellungsgespräch" is a dative noun phrase with no verb, so the preposition "Vor" is required.'
    },
    {
      id: 'ex-b1-k9-05',
      type: 'transform',
      promptBn: 'টাইমলাইন ফাঁদ সতর্কতা! A2 বাক্যদুটিকে „Bevor“ দিয়ে ৯০%+ B1 বাক্যে রূপান্তর করো (কোন কাজটি আগে ঘটছে খেয়াল রেখো!):',
      promptDe: 'A2: „Zuerst lese ich den Vertrag genau. Danach unterschreibe ich ihn.“',
      choices: [
        'Bevor ich den Vertrag unterschreibe, lese ich ihn genau.',
        'Bevor ich den Vertrag genau lese, unterschreibe ich ihn.',
        'Vor ich den Vertrag unterschreibe, lese ich ihn genau.',
        'Bevor ich den Vertrag unterschreibe, ich lese ihn genau.'
      ],
      answer: 'Bevor ich den Vertrag unterschreibe, lese ich ihn genau.',
      explanationBn:
        'পড়া (#১) আগে, স্বাক্ষর করা (#২) পরে! তাই ২য় কাজটি ("unterschreibe") "Bevor"-এর ভেতরে বসবে এবং কমার পর Verb "lese" Pos 2-এ আসবে। ২য় অপশনে অর্থ উল্টে গেছে!',
      explanationEn:
        'Reading happens first and signing happens second, so signing belongs inside the "Bevor" clause, followed by Verb-Comma-Verb ("lese ich").'
    },
    {
      id: 'ex-b1-k9-06',
      type: 'transform',
      promptBn: 'Error X-Ray („Vor“ + missing Inversion): নিচের দ্বৈত ভুলপূর্ণ বাক্যটির সঠিক B1 রূপ কোনটি?',
      promptDe: 'ভুল বাক্য: „Vor wir in den Urlaub fahren, wir müssen noch die Koffer packen.“',
      choices: [
        'Bevor wir in den Urlaub fahren, müssen wir noch die Koffer packen.',
        'Vor wir in den Urlaub fahren, müssen wir noch die Koffer packen.',
        'Bevor wir in den Urlaub fahren, wir müssen noch die Koffer packen.',
        'Vorher wir in den Urlaub fahren, müssen wir noch die Koffer packen.'
      ],
      answer: 'Bevor wir in den Urlaub fahren, müssen wir noch die Koffer packen.',
      explanationBn:
        'এখানে দুটি ভুল ঠিক করা হয়েছে: ১) Verb-সহ বাক্য জোড়ার জন্য "Vor" নয়, "Bevor" হবে, ২) কমার পর Pos 2-এ অবশ্যই Modalverb "müssen" আগে আসবে!',
      explanationEn:
        'Two errors are corrected: replacing the preposition "Vor" with the conjunction "Bevor", and inverting the main clause ("müssen wir") after the comma.'
    },
    {
      id: 'ex-b1-k9-07',
      type: 'transform',
      promptBn: 'A2 থেকে ৯০%+ B1 রূপান্তর: „Sobald“ + Perfekt দিয়ে তাৎক্ষণিক সমাপ্তি প্রকাশ করো:',
      promptDe: 'A2: „Ich bestehe bald meine B1-Prüfung. Direkt danach suche ich eine Ausbildungsstelle.“',
      choices: [
        'Sobald ich meine B1-Prüfung bestanden habe, suche ich eine Ausbildungsstelle.',
        'Sobald ich meine B1-Prüfung bestanden habe, ich suche eine Ausbildungsstelle.',
        'Sobald wie möglich ich meine B1-Prüfung bestehe, suche ich eine Ausbildungsstelle.',
        'Bevor ich meine B1-Prüfung bestanden habe, suche ich eine Ausbildungsstelle.'
      ],
      answer: 'Sobald ich meine B1-Prüfung bestanden habe, suche ich eine Ausbildungsstelle.',
      explanationBn:
        '১ম অপশনে নিখুঁতভাবে "sobald"-এ Perfekt ("bestanden habe") ব্যবহৃত হয়েছে এবং কমার পরপরই "suche ich" (Verb-Komma-Verb) বসেছে।',
      explanationEn:
        'Option 1 uses the natural Perfekt completion structure inside the "Sobald" clause and places the main verb "suche" directly after the comma.'
    },
    {
      id: 'ex-b1-k9-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Bevor“ দিয়ে একটি সঠিক অফিসের B1 বাক্য তৈরি করো:',
      promptDe: '„অফিস ছাড়ার আগে আন্না সব জানালা বন্ধ করে।“',
      tokens: ['alle', 'verlässt,', 'sie', 'schließt', 'Bevor', 'Büro', 'Fenster.', 'Anna', 'das'],
      answer: 'Bevor Anna das Büro verlässt, schließt sie alle Fenster.',
      explanationBn:
        '"Bevor Anna das Büro verlässt," (Verb শেষে + কমা) -> "schließt" (Verb Pos 2) -> "sie alle Fenster."।',
      explanationEn:
        'The "Bevor" clause ends with "verlässt,", immediately triggering the main verb "schließt" after the comma before "sie".'
    },
    {
      id: 'ex-b1-k9-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Sobald“ + Perfekt দিয়ে একটি নিখুঁত B1 বাক্য গঠন করো:',
      promptDe: '„টিম পৌঁছানোমাত্রই সে আমাকে সাথে সাথে মেসেজ/লিখে জানাবে।“',
      tokens: ['mir', 'ist,', 'sofort.', 'Sobald', 'schreibt', 'angekommen', 'Tim', 'er'],
      answer: 'Sobald Tim angekommen ist, schreibt er mir sofort.',
      explanationBn:
        '"Sobald Tim angekommen ist," (Perfekt শেষে!) -> কমার পর "schreibt" (Verb Pos 2) -> "er mir sofort."।',
      explanationEn:
        'The introductory "Sobald" clause ends with "angekommen ist,", followed immediately by the main verb "schreibt" and subject "er".'
    },
    {
      id: 'ex-b1-k9-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „ehe“ (= bevor) দিয়ে একটি ফরমাল/প্রফেশনাল B1 বাক্য গড়ো:',
      promptDe: '„আমাদের গ্রাহকেরা ব্যবহার করার পূর্বে আমরা নতুন সিস্টেমটি টেস্ট করি।“',
      tokens: ['nutzen.', 'neue', 'Kunden', 'Wir', 'es', 'das', 'ehe', 'System,', 'testen', 'unsere'],
      answer: 'Wir testen das neue System, ehe unsere Kunden es nutzen.',
      explanationBn:
        '"Wir testen das neue System," -> কমা -> "ehe unsere Kunden es nutzen." ("ehe" মানে ঠিক "bevor", তাই Verb "nutzen" শেষে গেছে!)।',
      explanationEn:
        'Following the main clause, "ehe" acts exactly like "bevor" and sends the finite verb "nutzen" to the end of the clause.'
    }
  ]
}

export const b1Kapitel7_9: GrammarRule[] = [
  b1Kapitel7,
  b1Kapitel8,
  b1Kapitel9
]