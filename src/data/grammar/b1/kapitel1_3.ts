import type { GrammarRule } from '../../../types/grammar'

export const b1Kapitel1: GrammarRule = {
  id: 'b1-kap-01-kausal-konsekutiv',
  level: 'B1',
  chapter: 'Kapitel 1',
  category: 'Satzbau & Syntax',
  titleDe: 'Kausale & Konsekutive Nebensätze: weil, da, sodass, deshalb',
  titleBn: 'কারণ ও ফলাফলের জটিল বাক্য: weil, da, sodass এবং deshalb/deswegen',
  titleEn: 'Causal & Consecutive Clauses: weil, da, sodass, deshalb/deswegen',
  formula:
    'Kausal (কারণ): [HS], weil / da + Subjekt + ... + Verb (Ende)  |  Da + Subjekt + ... + Verb (Ende), Verb (Pos 2) + Subjekt ... || Konsekutiv (ফলাফল): [HS], sodass + Subjekt + ... + Verb (Ende)  |  [HS1]; deshalb / deswegen + Verb (Pos 2) + Subjekt ...',
  explanationBn:
    'গল্প ও লজিক (জার্মানরা কেন এভাবে বলে?): কল্পনা করো, তোমার ল্যাপটপ হঠাৎ বন্ধ হয়ে গেল (কারণ) আর তুমি কাজ শেষ করতে পারলে না (ফলাফল)। A1–A2 লেভেলে তুমি দুটি আলাদা ছোট বাক্য বলতে বা মাঝে শুধু "denn" বসাতে। কিন্তু B1-এ জার্মানরা যুক্তিকে একটি শক্তিশালী সেতুতে বাঁধে! এখানে দুটি দল কাজ করে:\n\n' +
    '১) "বাক্স-বন্ধ দল" (Nebensatz-Konnektoren — weil, da, sodass): এরা বাক্যের ভেতরে ঢুকলেই আসল ক্রিয়াটিকে (Verb) টেনে একদম বাক্যের শেষে পাঠিয়ে দেয় (Verb am Ende)।\n' +
    '   • weil vs da (সোনালী পার্থক্য): দুটোরই অর্থ "কারণ/যেহেতু"। কিন্তু "da" সাধারণত বাক্যের একদম শুরুতে (Pos 1 / Vorfeld) বসে, যখন কারণটি শ্রোতা আগে থেকেই জানে বা তুমি যুক্তিটি ভদ্র ও প্রফেশনালভাবে সাজাতে চাও। এটি শুনতে অনেক বেশি মার্জিত ও B1-মানের!\n' +
    '   • sodass: এটি দেখায় ফলাফল ("যার ফলে / এতটাই যে...")। এটি প্রায় সবসময় মূল বাক্যের পরে বসে।\n\n' +
    '২) "ভিআইপি পজিশন-১ দল" (Konjunktionaladverbien — deshalb, deswegen): এরা কোনো সাব-ক্লজ বানায় না! এরা দ্বিতীয় মূল বাক্যের শুরুতে (Pos 1) বসে। আর জার্মান ভাষার কঠোর নিয়ম—Pos 2-এ যেকোনো মূল্যে Verb থাকবেই! তাই Subject বাধ্য হয়ে Pos 3-এ সরে যায় (Inversion)।\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2 স্টাইল: "Ich lerne Deutsch. Ich möchte in Deutschland eine IT-Ausbildung machen. Deshalb besuche ich einen Kurs."\n' +
    '• B1 (৯০%+) স্টাইল: "Da ich in Deutschland eine IT-Ausbildung machen möchte, lerne ich intensiv Deutsch, sodass ich im Vorstellungsgespräch sicher antworten kann."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার কৌশল:\n' +
    '• Lesen: প্রশ্নে থাকবে "Warum...?" বা "deshalb", কিন্তু টেক্সটে লুকানো থাকবে "da" বা "sodass"! কারণ ও ফলাফল উল্টে দিয়ে অপশনে ফাঁদ পাতা হয়।\n' +
    '• Hören: বক্তা প্রথমে "Weil..." দিয়ে কারণ বলেই থেমে গিয়ে "Deswegen..." বলে আসল সিদ্ধান্ত দেয়। শেষের কানেক্টরটি মন দিয়ে শুনতে হবে।\n' +
    '• Schreiben & Sprechen: শুধু "weil" ব্যবহার করলে গড় নম্বর আসে। কিন্তু বাক্যের শুরুতে "Da ..., [Verb] ...", মাঝে "..., sodass ..." এবং "; deshalb [Verb] ..." ব্যবহার করলে Struktur ও Kohärenz অংশে প্রায় পূর্ণ নম্বর নিশ্চিত হয়!',
  explanationEn:
    'At the B1 level, connecting cause (Kausal: weil, da) and consequence (Konsekutiv: sodass, deshalb, deswegen) transforms choppy A2 sentences into cohesive, exam-ready German. Subordinating conjunctions ("weil", "da", "sodass") push the conjugated verb to the very end of the clause (Nebensatz). While "weil" usually answers "Warum?" after the main clause, "da" typically opens the sentence in the Vorfeld (Pos 1) to present known or logical context—a hallmark of high-scoring Schreiben and Sprechen. By contrast, conjunctive adverbs ("deshalb", "deswegen") link two main clauses (Hauptsätze), occupy Position 1 (or Position 3), and force Subject-Verb inversion so the finite verb stays strictly in Position 2. In Goethe B1 Lesen and Hören, examiners frequently paraphrase "weil/da" with "deshalb/sodass" (and vice versa) by reversing clause order.',
  tables: [
    {
      title: '১. কানেক্টরের পূর্ণাঙ্গ তুলনা (Kausal vs. Konsekutiv)',
      headers: ['Konnektor', 'অর্থ (বাংলা)', 'ধরন (Typ)', 'Verb-এর অবস্থান', 'B1 এক্সাম টিপস'],
      rows: [
        [
          'weil',
          'কারণ',
          'Subjunktor (Nebensatz)',
          'বাক্যের শেষে (Ende)',
          'সরাসরি "Warum?" প্রশ্নের উত্তরে কেবল weil বসে, da বসে না।'
        ],
        [
          'da',
          'যেহেতু / যে কারণে',
          'Subjunktor (Nebensatz)',
          'বাক্যের শেষে (Ende)',
          'প্রায়ই বাক্যের শুরুতে বসে। Schreiben-এ ৯০%+ ইমপ্রেশন তৈরি করে।'
        ],
        [
          'sodass (so dass)',
          'যার ফলে / ফলাফলস্বরূপ',
          'Subjunktor (Nebensatz)',
          'বাক্যের শেষে (Ende)',
          'মূল বাক্যের পরে বসে ফলাফল দেখায়; আগে কমা (,) বাধ্যতামূলক।'
        ],
        [
          'deshalb / deswegen',
          'তাই / সে কারণে',
          'Konjunktionaladverb (Hauptsatz)',
          'Pos 2 (Subject যাবে Pos 3-এ)',
          'দুটি মূল বাক্য জোড়ে। আগে ফুলস্টপ (.) বা সেমিকোলন (;) বা und বসে।'
        ]
      ]
    },
    {
      title: '২. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Da শুরুতে)',
          'Da ich krank bin, (পুরো NS)',
          'bleibe',
          'ich heute',
          'im Homeoffice.'
        ],
        [
          'হ্যাঁ-বোধক (deshalb)',
          'Es regnet; deshalb',
          'nehme',
          'ich heute',
          'die S-Bahn.'
        ],
        [
          'না-বোধক (weil / sodass)',
          'Wir',
          'starten',
          'das Update nicht,',
          'weil ein Fehler vorliegt.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Ja/Nein)',
          '∅ (Ja/Nein-Frage)',
          'Bleibst',
          'du heute länger,',
          'sodass wir fertig werden?'
        ],
        [
          'W-প্রশ্ন (W-Frage)',
          'Warum',
          'fällt',
          'der Server aus,',
          'da alles neu ist?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    'গোল্ডেন রুল ১ (Verb-Komma-Verb সূত্র): যখনই "Da..." বা "Weil..." দিয়ে বাক্য শুরু করবে, প্রথম অংশের একদম শেষে Verb বসিয়ে কমা (,) দেবে, আর কমার ঠিক পরের শব্দটিই হবে দ্বিতীয় বাক্যের Verb! (যেমন: Da ich Zeit habe, lerne ich...)।',
    'গোল্ডেন রুল ২ (deshalb বনাম sodass): একই অর্থের দুটি বাক্য, কিন্তু স্ট্রাকচার উল্টো! "..., sodass ich müde bin." (Verb শেষে) = "...; deshalb bin ich müde." (Verb Pos 2-এ)।',
    'গোল্ডেন রুল ৩ (কমা নিয়ম): "weil", "da", "sodass"-এর আগে অবশ্যই কমা (,) বসবে। কিন্তু "deshalb / deswegen"-এর আগে কমা নয়—হয় সেমিকোলন (;), নয়তো ফুলস্টপ (.) অথবা "und" বসবে।',
    'গোল্ডেন রুল ৪ (Double-Connector নিষিদ্ধ): বাংলায় আমরা বলি "যেহেতু বৃষ্টি হচ্ছে, তাই আমি যাব না।" জার্মানে ভুলেও "Weil es regnet, deshalb gehe ich nicht" লিখবে না! যেকোনো একটি ব্যবহার করবে।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (ইংরেজি/বাংলা অনুবাদ ফাঁদ — weil + Pos 2): কথ্য জার্মানে অনেকে বললেও, পরীক্ষায় "Ich bleibe hier, weil ich bin krank" লিখলে সরাসরি ব্যাকরণে নম্বর কাটা যায়। কেন হয়: ইংরেজি "because I am sick"-এর অনুকরণ। সঠিক রূপ: "Ich bleibe hier, weil ich krank bin."',
    'ভুলের এক্স-রে ২ (কমা-ক্রিয়া সংঘর্ষ — Da-এর পরে Subject): শিক্ষার্থীরা লেখে "Da der Server kaputt ist, wir können nicht arbeiten." কেন ভুল: জার্মানে পুরো "Da..." অংশটিই Pos 1 দখল করে আছে, তাই কমার পর Pos 2-এ অবশ্যই Verb বসবে! সঠিক রূপ: "Da der Server kaputt ist, können wir nicht arbeiten."',
    'ভুলের এক্স-রে ৩ (deshalb-কে Nebensatz ভাবা): অনেকেই লেখে "...; deshalb ich zu spät komme." কেন ভুল: "deshalb" কোনো Nebensatz-কানেক্টর নয়, তাই Verb শেষে যাবে না। সঠিক রূপ: "...; deshalb komme ich zu spät."',
    'Goethe Lesen/Hören ফাঁদ (Cause-Effect উল্টে দেওয়া): টেক্সটে লেখা থাকবে "Der Bus kam zu spät, sodass Anna den Termin verpasste." অপশনে লেখা থাকবে "Anna kam zum Termin, weil der Bus pünktlich war" বা কারণ-ফলাফল উল্টে দিয়ে "Der Bus kam zu spät, weil Anna den Termin verpasste।" সবসময় তীর চিহ্ন দিয়ে মাথায় মিলিয়ে নাও: কোনটি কারণ (weil/da), কোনটি ফলাফল (sodass/deshalb)!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Da der Server am Morgen abgestürzt ist, muss das IT-Team das Backup sofort wiederherstellen.',
      pronunciationBn: 'দা ডেয়ার স্যারভার আম মরগেন আবগেশ্ট্যুর্টস্ট ইস্ট, মুস দাস আই-টি-টিম দাস ব্যাকআপ জোফর্ট ভিডারহেয়ারশ্টেলেন।',
      meaningEn: 'Since the server crashed in the morning, the IT team has to restore the backup immediately.',
      meaningBn: 'যেহেতু সকালে সার্ভার ক্র্যাশ করেছে, তাই আইটি টিমকে এখনই ব্যাকআপ রিস্টোর করতে হবে।',
      kind: 'affirmative',
      noteBn: 'বাক্যের শুরুতে "Da..." (পুরোটা Pos 1) এবং কমার ঠিক পরেই "muss" (Pos 2) বসেছে—এটাই B1-এর নিখুঁত Verb-Komma-Verb কাঠামো।',
      positionGrid: {
        pos1: 'Da der Server am Morgen abgestürzt ist,',
        pos2: 'muss',
        pos3: 'das IT-Team das Backup sofort',
        ende: 'wiederherstellen.'
      }
    },
    {
      german: 'Ich mache eine Ausbildung zum Fachinformatiker, weil ich beruflich mit moderner Software arbeiten möchte.',
      pronunciationBn: 'ইখ মাখে আইনে আউসবিল্ডুং সুম ফাখইনফরমাটিকার, ভাইল ইখ বেরুফলিখ মিট মডের্নার সফটওয়্যার আরবাইটেন ম্যোখটে।',
      meaningEn: 'I am doing vocational training as an IT specialist because I want to work professionally with modern software.',
      meaningBn: 'আমি ফাখইনফরমাটিকার (IT) হিসেবে আউসবিল্ডুং করছি, কারণ আমি পেশাগতভাবে আধুনিক সফটওয়্যার নিয়ে কাজ করতে চাই।',
      kind: 'affirmative',
      noteBn: '"weil"-এর পরে দুটি ক্রিয়া ("arbeiten" + "möchte") থাকায় মূল মোডাল ক্রিয়া "möchte" একদম শেষে বসেছে।',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'mache',
        pos3: 'eine Ausbildung zum Fachinformatiker,',
        ende: 'weil ich ... arbeiten möchte.'
      }
    },
    {
      german: 'Die neue Lern-App erklärt die Grammatik sehr anschaulich, sodass viele Teilnehmer die B1-Prüfung bestehen.',
      pronunciationBn: 'ডি নয়ে ল্যার্ন-অ্যাপ এয়ারক্লেয়ার্ট ডি গ্রামাটিক জেয়ার আনশাউলিখ, জোডাস ফিলে টাইলনেমার ডি বি-আইন্স-প্রুফুং বেশ্টেয়েন।',
      meaningEn: 'The new learning app explains the grammar very clearly, so that many participants pass the B1 exam.',
      meaningBn: 'নতুন লার্নিং অ্যাপটি ব্যাকরণ খুব স্পষ্টভাবে বুঝিয়ে দেয়, যার ফলে অনেক শিক্ষার্থী বি১ পরীক্ষায় পাস করে।',
      kind: 'affirmative',
      noteBn: 'এখানে "sodass" মূল বাক্যের ফলাফল প্রকাশ করছে এবং Nebensatz হওয়ায় "bestehen" একদম শেষে গেছে।',
      positionGrid: {
        pos1: 'Die neue Lern-App',
        pos2: 'erklärt',
        pos3: 'die Grammatik sehr anschaulich,',
        ende: 'sodass viele Teilnehmer die B1-Prüfung bestehen.'
      }
    },
    {
      german: 'Der ICE hatte heute Morgen wegen eines Unwetters Verspätung; deshalb kam ich erst um zehn Uhr ins Büro.',
      pronunciationBn: 'ডেয়ার ই-সে-এ হাটে হয়েটে মরগেন ভেগেন আইনেস উনভেটার্স ফেয়ারশ্পেটুং; ডেসহাল্ব কাম ইখ এয়ার্স্ট উম সেন উর ইন্স ব্যুরো।',
      meaningEn: 'The ICE train was delayed this morning due to a storm; therefore, I did not arrive at the office until ten oclock.',
      meaningBn: 'ঝড়ের কারণে আজ সকালে আইসিই ট্রেনটি দেরি করেছিল; তাই আমি দশটার দিকে অফিসে পৌঁছেছি।',
      kind: 'affirmative',
      noteBn: 'সেমিকোলনের পর "deshalb" Pos 1 নিয়েছে, তাই "kam" (Verb) Pos 2-এ এবং "ich" (Subject) Pos 3-এ গেছে।',
      positionGrid: {
        pos1: 'Der ICE hatte ... Verspätung; deshalb',
        pos2: 'kam',
        pos3: 'ich erst um zehn Uhr',
        ende: 'ins Büro.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Wir können das Meeting heute nicht pünktlich beginnen, weil der Projektleiter noch im Stau steht.',
      pronunciationBn: 'ভিয়ার ক্যোনেন দাস মিটিং হয়েটে নিখট প্যুঙ্কটলিখ বেগিনেন, ভাইল ডেয়ার প্রোইয়্যেক্টলাইটার নখ ইম শ্টাউ শ্টেট।',
      meaningEn: 'We cannot start the meeting on time today because the project manager is still stuck in traffic.',
      meaningBn: 'আমরা আজ মিটিংটি সময়মতো শুরু করতে পারছি না, কারণ প্রজেক্ট লিডার এখনো ট্রাফিক জ্যামে আটকে আছেন।',
      kind: 'negative',
      noteBn: 'মূল বাক্যে "nicht" মোডাল ক্রিয়ার ফ্রেমের ভেতরে বসেছে, আর কারণটি "weil" দিয়ে পরে যুক্ত হয়েছে।',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'können',
        pos3: 'das Meeting heute nicht pünktlich',
        ende: 'beginnen, weil der Projektleiter noch im Stau steht.'
      }
    },
    {
      german: 'Da die Bewerberin kein gültiges Sprachzertifikat eingereicht hat, lädt die Firma sie nicht zum Gespräch ein.',
      pronunciationBn: 'দা ডি বেভ্যার্বেরিন কাইন গ্যুল্টিগেস শ্প্রাখসের্টিফিকাট আইনগেরাইখট হাট, লেট ডি ফির্মা জি নিখট সুম গেশ্প্রেখ আইন।',
      meaningEn: 'Since the applicant has not submitted a valid language certificate, the company is not inviting her for an interview.',
      meaningBn: 'যেহেতু আবেদনকারী কোনো বৈধ ভাষার সার্টিফিকেট জমা দেননি, তাই কোম্পানি তাকে ইন্টারভিউয়ের জন্য ডাকছে না।',
      kind: 'negative',
      noteBn: 'খেয়াল করো: "einladen" একটি বিভাজ্য ক্রিয়া (trennbares Verb)! তাই কমার পর Pos 2-এ "lädt" এবং একদম শেষে "ein" বসেছে।',
      positionGrid: {
        pos1: 'Da die Bewerberin kein ... eingereicht hat,',
        pos2: 'lädt',
        pos3: 'die Firma sie nicht zum Gespräch',
        ende: 'ein.'
      }
    },
    {
      german: 'Mein Laptop ist schon sehr alt, sodass er die neuen Programme nicht mehr flüssig ausführen kann.',
      pronunciationBn: 'মাইন ল্যাপটপ ইস্ট শোন জেয়ার আল্ট, জোডাস এয়ার ডি নয়েইন প্রোগ্রামে নিখট মেয়ার ফ্ল্যুসিখ আউসফ্যুয়েরেন কান।',
      meaningEn: 'My laptop is already very old, so that it can no longer run the new programs smoothly.',
      meaningBn: 'আমার ল্যাপটপটি ইতিমধ্যেই বেশ পুরোনো, যার ফলে এটি আর নতুন প্রোগ্রামগুলো মসৃণভাবে চালাতে পারে না।',
      kind: 'negative',
      noteBn: '"nicht mehr" (আর নয়) এবং শেষে Infinitiv + Modalverb ("ausführen kann")।',
      positionGrid: {
        pos1: 'Mein Laptop',
        pos2: 'ist',
        pos3: 'schon sehr alt,',
        ende: 'sodass er die neuen Programme nicht mehr flüssig ausführen kann.'
      }
    },
    {
      german: 'Er hat die täglichen Sicherheitswarnungen ignoriert; deswegen funktioniert sein Benutzerkonto jetzt nicht mehr.',
      pronunciationBn: 'এয়ার হাট ডি টেগলিখেন জিখারহাইটসভার্নুঙ্গেন ইগনোরিয়ার্ট; ডেসভ্যেগেন ফুঙ্কটসিওনিয়ার্ট জাইন বেনুটসারকনটো ইয়েটসট নিখট মেয়ার।',
      meaningEn: 'He ignored the daily security warnings; therefore, his user account no longer works now.',
      meaningBn: 'সে প্রতিদিনের সিকিউরিটি ওয়ার্নিংগুলো উপেক্ষা করেছে; সেজন্যই তার ইউজার অ্যাকাউন্ট এখন আর কাজ করছে না।',
      kind: 'negative',
      noteBn: '"deswegen" এবং "deshalb" অর্থ ও পজিশনে প্রায় একই; উভয়ের পর Pos 2-এ Verb ("funktioniert") বসে।',
      positionGrid: {
        pos1: 'Er hat ... ignoriert; deswegen',
        pos2: 'funktioniert',
        pos3: 'sein Benutzerkonto jetzt',
        ende: 'nicht mehr.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Bleibst du heute Abend länger im Büro, weil die Präsentation für den Kunden noch nicht fertig ist?',
      pronunciationBn: 'ব্লাইবস্ট দু হয়েটে আবেন্ট লেঙ্গার ইম ব্যুরো, ভাইল ডি প্রেজেন্টাটসিওন ফ্যুয়ার ডেন কুন্ডেন নখ নিখট ফের্টিখ ইস্ট?',
      meaningEn: 'Are you staying longer in the office this evening because the presentation for the client is not ready yet?',
      meaningBn: 'তুমি কি আজ সন্ধ্যায় অফিসে বেশি সময় থাকছ, কারণ ক্লায়েন্টের জন্য প্রেজেন্টেশনটি এখনো তৈরি হয়নি?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে মূল বাক্যের Verb ("Bleibst") শুরুতে বসে, কিন্তু "weil"-অংশে ঠিকই Verb শেষে ("ist") থাকে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Bleibst',
        pos3: 'du heute Abend länger im Büro,',
        ende: 'weil die Präsentation ... noch nicht fertig ist?'
      }
    },
    {
      german: 'War der Zug heute überfüllt, sodass du keinen Sitzplatz bekommen konntest?',
      pronunciationBn: 'ভার ডেয়ার সুগ হয়েটে উবারফ্যুল্ট, জোডাস দু কাইনেন জিটসপ্লাটস বেকমেন কন্টেস্ট?',
      meaningEn: 'Was the train overcrowded today, so that you could not get a seat?',
      meaningBn: 'ট্রেনটি কি আজ অতিরিক্ত ভিড় ছিল, যার ফলে তুমি কোনো বসার সিট পাওনি?',
      kind: 'yesNoQuestion',
      noteBn: 'অতীত কাল (Präteritum) দিয়ে হ্যাঁ/না প্রশ্ন এবং "sodass"-এর শেষে "bekommen konntest"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'War',
        pos3: 'der Zug heute überfüllt,',
        ende: 'sodass du keinen Sitzplatz bekommen konntest?'
      }
    },
    {
      german: 'Ist der Drucker kaputt und müssen wir das Dokument deshalb digital verschicken?',
      pronunciationBn: 'ইস্ট ডেয়ার ড্রুকার কাপুট উন্ড ম্যুসেন ভিয়ার দাস ডকুমেন্ট ডেসহাল্ব ডিজিটাল ফেয়ারশিকেন?',
      meaningEn: 'Is the printer broken, and do we therefore have to send the document digitally?',
      meaningBn: 'প্রিন্টারটি কি নষ্ট, আর আমাদের কি তাই ডকুমেন্টটি ডিজিটালি পাঠাতে হবে?',
      kind: 'yesNoQuestion',
      noteBn: 'যখন প্রশ্নবোধক বাক্যে "deshalb" ভেতরে (Pos 3 / Mitte) ঢুকে যায়, তখনও প্রশ্নের Verb-ই আগে বসে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage ... und)',
        pos2: 'müssen',
        pos3: 'wir das Dokument deshalb digital',
        ende: 'verschicken?'
      }
    },
    {
      german: 'Nimmst du morgen am Deutschkurs teil, da die Prüfung schon nächsten Monat stattfindet?',
      pronunciationBn: 'নিমস্ট দু মরগেন আম ডয়েশকুরস টাইল, দা ডি প্রুফুং শোন নেখ্সটেন মোনাট শ্টাটফিন্ডেট?',
      meaningEn: 'Are you attending the German course tomorrow, as the exam is already taking place next month?',
      meaningBn: 'তুমি কি আগামীকাল জার্মান কোর্সে অংশ নিচ্ছ, যেহেতু পরীক্ষা আগামী মাসেই অনুষ্ঠিত হচ্ছে?',
      kind: 'yesNoQuestion',
      noteBn: 'প্রশ্নের শেষে কারণ জানাতেও মার্জিত "da" ব্যবহার করা যায়; এবং বিভাজ্য ক্রিয়া "stattfinden" একসাথে শেষে বসে ("stattfindet")।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Nimmst',
        pos3: 'du morgen am Deutschkurs',
        ende: 'teil, da die Prüfung schon nächsten Monat stattfindet?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Wann fährt der nächste Zug nach Hamburg, weil mein ursprünglicher Zug ausgefallen ist?',
      pronunciationBn: 'ভান ফেয়ার্ট ডেয়ার নেখ্সটে সুগ নাখ হামবুর্গ, ভাইল মাইন উরশ্প্যুংলিখার সুগ আউসগেফালেন ইস্ট?',
      meaningEn: 'When does the next train to Hamburg leave, since my original train was canceled?',
      meaningBn: 'হামবুর্গের পরের ট্রেনটি কখন ছাড়বে, কারণ আমার আগের ট্রেনটি বাতিল হয়ে গেছে?',
      kind: 'wQuestion',
      noteBn: 'স্টেশনে সাহায্য চাওয়ার বাস্তব W-প্রশ্ন: "Wann" (Pos 1), "fährt" (Pos 2), এবং কারণ অংশ শেষে।',
      positionGrid: {
        pos1: 'Wann',
        pos2: 'fährt',
        pos3: 'der nächste Zug nach Hamburg,',
        ende: 'weil mein ursprünglicher Zug ausgefallen ist?'
      }
    },
    {
      german: 'Wie können wir die Software verbessern, sodass auch ältere Menschen sie problemlos bedienen können?',
      pronunciationBn: 'ভি ক্যোনেন ভিয়ার ডি সফটওয়্যার ফেয়ারবেসার্ন, জোডাস আউখ এল্টেরে মেনশেন জি প্রবলেমলোস বেডিনেন ক্যোনেন?',
      meaningEn: 'How can we improve the software so that older people can also operate it without problems?',
      meaningBn: 'আমরা কীভাবে সফটওয়্যারটি উন্নত করতে পারি, যাতে বয়স্ক মানুষেরাও এটি কোনো সমস্যা ছাড়াই ব্যবহার করতে পারেন?',
      kind: 'wQuestion',
      noteBn: 'IT টিম মিটিংয়ের দারুণ B1 প্রশ্ন! "Wie" (Pos 1) দিয়ে শুরু এবং "sodass" দিয়ে উদ্দেশ্যময় ফলাফল।',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'können',
        pos3: 'wir die Software',
        ende: 'verbessern, sodass auch ältere Menschen sie problemlos bedienen können?'
      }
    },
    {
      german: 'Der Termin wurde kurzfristig verschoben; warum müssen wir deshalb jetzt das ganze Formular neu ausfüllen?',
      pronunciationBn: 'ডেয়ার টার্মিন ভুর্ডে কুর্টসফ্রিস্টিখ ফেয়ারশোবেন; ভারুম ম্যুসেন ভিয়ার ডেসহাল্ব ইয়েটসট দাস গান্সে ফর্মুলার নয় আউসফ্যুলেন?',
      meaningEn: 'The appointment was postponed at short notice; why do we therefore have to fill out the entire form again now?',
      meaningBn: 'অ্যাপয়েন্টমেন্টটি স্বল্প সময়ের নোটিশে পিছিয়ে দেওয়া হয়েছে; সে কারণে আমাদের কেন এখন পুরো ফর্মটি আবার নতুন করে পূরণ করতে হবে?',
      kind: 'wQuestion',
      noteBn: 'W-প্রশ্নে প্রশ্নবোধক শব্দ ("warum") Pos 1 নেয়, তাই "deshalb" বাক্যের ভেতরে (Pos 3 / Mitte) চলে যায়।',
      positionGrid: {
        pos1: '...; warum',
        pos2: 'müssen',
        pos3: 'wir deshalb jetzt das ganze Formular neu',
        ende: 'ausfüllen?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k1-01',
      type: 'fillBlank',
      promptBn: 'শূন্যস্থানে সঠিক কানেক্টর বসাও (কমা ও Verb-এর অবস্থান খেয়াল করো):',
      promptDe: 'Tim ist heute sehr müde, ___ er gestern Nacht bis zwei Uhr programmiert hat.',
      choices: ['weil', 'deshalb', 'deswegen', 'denn'],
      answer: 'weil',
      explanationBn:
        'বাক্যের শেষে "programmiert hat" (Verb am Ende) আছে, এবং এটি কারণ বোঝাচ্ছে। তাই এখানে Subjunktor "weil" বসবে। "deshalb/deswegen" ও "denn"-এ Verb একদম শেষে যায় না।',
      explanationEn:
        'The conjugated verb "hat" is at the very end of the clause, and it expresses a reason. Therefore, the subordinating conjunction "weil" is required.'
    },
    {
      id: 'ex-b1-k1-02',
      type: 'fillBlank',
      promptBn: 'শূন্যস্থানে সঠিক কানেক্টর বেছে নাও (Inversion খেয়াল করো):',
      promptDe: 'Der Akku meines Laptops ist fast leer; ___ muss ich sofort mein Ladegerät suchen.',
      choices: ['deshalb', 'weil', 'da', 'sodass'],
      answer: 'deshalb',
      explanationBn:
        'সেমিকোলনের পরপরই "muss" (Verb Pos 2) এবং তারপর "ich" (Subject Pos 3) বসেছে। অর্থাৎ এটি Inversion! তাই কেবল Konjunktionaladverb "deshalb" বসতে পারে।',
      explanationEn:
        'Immediately after the blank, we have the finite verb "muss" followed by the subject "ich" (inversion). This structure requires a conjunctive adverb like "deshalb".'
    },
    {
      id: 'ex-b1-k1-03',
      type: 'fillBlank',
      promptBn: 'ফলাফল (Consequence) বোঝাতে সঠিক কানেক্টর বসাও:',
      promptDe: 'Die Erklärung des Ausbilders war sehr klar, ___ alle Azubis die Aufgabe sofort verstanden haben.',
      choices: ['sodass', 'weil', 'da', 'deswegen'],
      answer: 'sodass',
      explanationBn:
        'দ্বিতীয় অংশটি প্রথম অংশের ফলাফল ("যার ফলে সব শিক্ষানবিশ কাজটি বুঝে ফেলেছে") এবং Verb ("haben") একদম শেষে আছে। তাই "sodass" সঠিক উত্তর।',
      explanationEn:
        'The second clause expresses the result of the first clause, and its finite verb ("haben") is at the end. Thus, the consecutive conjunction "sodass" fits.'
    },
    {
      id: 'ex-b1-k1-04',
      type: 'fillBlank',
      promptBn: 'Goethe B1-এর সবচেয়ে বড় ফাঁদ—কমার পর সঠিক অংশটি বেছে নাও:',
      promptDe: 'Da die S-Bahn heute dreißig Minuten Verspätung hat, ___ meinen Anschlussbus.',
      choices: ['verpasse ich', 'ich verpasse', 'verpassen ich', 'ich habe verpasst'],
      answer: 'verpasse ich',
      explanationBn:
        'Verb-Komma-Verb নিয়ম! পুরো "Da..." অংশটি Pos 1 দখল করেছে। তাই কমার ঠিক পরেই Pos 2-এ Verb ("verpasse") এবং তারপরে Subject ("ich") বসবে।',
      explanationEn:
        'The entire introductory "Da"-clause occupies Position 1 (Vorfeld). Therefore, the finite verb ("verpasse") must immediately follow the comma in Position 2, ahead of the subject ("ich").'
    },
    {
      id: 'ex-b1-k1-05',
      type: 'transform',
      promptBn: 'A2-কে ৯০%+ B1 বাক্যে রূপান্তর: নিচের দুটি সাধারণ A2 বাক্যকে "Da" দিয়ে শুরু করে একটি মার্জিত B1 বাক্যে পরিণত করো।',
      promptDe: 'A2: „Ich möchte in Deutschland arbeiten. Ich lerne jeden Tag intensiv Deutsch.“',
      choices: [
        'Da ich in Deutschland arbeiten möchte, lerne ich jeden Tag intensiv Deutsch.',
        'Da ich in Deutschland arbeiten möchte, ich lerne jeden Tag intensiv Deutsch.',
        'Da ich möchte arbeiten in Deutschland, lerne ich jeden Tag intensiv Deutsch.',
        'Ich lerne jeden Tag intensiv Deutsch, sodass ich in Deutschland arbeiten möchte.'
      ],
      answer: 'Da ich in Deutschland arbeiten möchte, lerne ich jeden Tag intensiv Deutsch.',
      explanationBn:
        '১ম বাক্যটিতে প্রথমত "Da"-অংশে Verb ("möchte") শেষে গেছে, এবং দ্বিতীয়ত কমার পরপরই "lerne ich" (Verb-Komma-Verb) নিয়ম মানা হয়েছে। শেষের অপশনে "sodass" কারণ ও ফলাফলকে উল্টে দিয়েছে!',
      explanationEn:
        'The first option correctly puts the finite verb ("möchte") at the end of the "Da"-clause and places the main clause verb ("lerne") immediately after the comma.'
    },
    {
      id: 'ex-b1-k1-06',
      type: 'transform',
      promptBn: 'Error X-Ray (ভুল সংশোধন): নিচের B1 শিক্ষার্থীর ভুল বাক্যটির সঠিক রূপ বেছে নাও।',
      promptDe: 'ভুল বাক্য: „Weil die Software hat einen Fehler, deshalb stürzt sie oft ab.“',
      choices: [
        'Weil die Software einen Fehler hat, stürzt sie oft ab.',
        'Weil die Software einen Fehler hat, deshalb stürzt sie oft ab.',
        'Weil die Software hat einen Fehler, stürzt sie oft ab.',
        'Die Software hat einen Fehler, weil sie oft abstürzt.'
      ],
      answer: 'Weil die Software einen Fehler hat, stürzt sie oft ab.',
      explanationBn:
        'এখানে দুটি মারাত্মক ভুল ছিল: ১) "Weil"-এর সাথে Verb শেষে যায়নি, ২) "Weil" ও "deshalb" একসাথে বসেছে (Double-Connector ভুল)। সঠিক বাক্যে "hat" শেষে গেছে এবং "deshalb" বাদ পড়েছে।',
      explanationEn:
        'The flawed sentence contained two classic errors: verb-second order after "weil" and a redundant double connector ("weil ... deshalb"). Removing "deshalb" and moving "hat" to the end fixes both.'
    },
    {
      id: 'ex-b1-k1-07',
      type: 'transform',
      promptBn: 'Lesen/Schreiben সিনোনিম ট্রান্সফর্মেশন: "deshalb"-যুক্ত বাক্যটিকে অর্থ ঠিক রেখে "sodass" দিয়ে লেখো।',
      promptDe: '„Das Internet im Zug war extrem langsam; deshalb konnte ich die E-Mail nicht abschicken.“',
      choices: [
        'Das Internet im Zug war extrem langsam, sodass ich die E-Mail nicht abschicken konnte.',
        'Das Internet im Zug war extrem langsam, sodass konnte ich die E-Mail nicht abschicken.',
        'Sodass das Internet im Zug extrem langsam war, konnte ich die E-Mail nicht abschicken.',
        'Das Internet im Zug war extrem langsam, weil ich die E-Mail nicht abschicken konnte.'
      ],
      answer: 'Das Internet im Zug war extrem langsam, sodass ich die E-Mail nicht abschicken konnte.',
      explanationBn:
        '"deshalb" থেকে "sodass"-এ নিলে দ্বিতীয় অংশের মোডাল ক্রিয়া ("konnte") Pos 2 থেকে সরে একদম শেষে চলে যাবে। "weil" ব্যবহার করলে কারণ-ফলাফল উল্টে যেত।',
      explanationEn:
        'Converting "deshalb" to "sodass" changes the second main clause into a subordinate clause, moving the conjugated verb "konnte" to the end while keeping the exact cause-and-effect relationship.'
    },
    {
      id: 'ex-b1-k1-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে "Da" দিয়ে একটি নিখুঁত B1 বাক্য তৈরি করো (Verb-Komma-Verb মনে রেখো):',
      promptDe: '„যেহেতু আজ আবহাওয়া খারাপ, তাই আমরা হোমঅফিসে কাজ করছি।“',
      tokens: ['wir', 'ist,', 'heute', 'Da', 'arbeiten', 'schlecht', 'im', 'das', 'Wetter', 'Homeoffice.'],
      answer: 'Da das Wetter heute schlecht ist, arbeiten wir im Homeoffice.',
      explanationBn:
        '"Da das Wetter heute schlecht ist," (পুরোটা Pos 1, "ist" শেষে) + কমার পরপরই "arbeiten" (Pos 2) + "wir" (Pos 3) + "im Homeoffice." (Ende)।',
      explanationEn:
        'The "Da"-clause goes first with "ist" at its end, followed immediately after the comma by the finite verb "arbeiten" and subject "wir".'
    },
    {
      id: 'ex-b1-k1-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে "sodass"-সহ একটি পূর্ণাঙ্গ ফলাফলমূলক বাক্য তৈরি করো:',
      promptDe: '„কোর্সটি ভালোভাবে সাজানো, যার ফলে আমি দ্রুত উন্নতি করতে পারছি।“',
      tokens: ['machen', 'gut', 'ich', 'kann.', 'Der', 'Fortschritte', 'sodass', 'strukturiert,', 'Kurs', 'schnell', 'ist'],
      answer: 'Der Kurs ist gut strukturiert, sodass ich schnell Fortschritte machen kann.',
      explanationBn:
        'মূল বাক্য "Der Kurs ist gut strukturiert," এবং ফলাফল "sodass ich schnell Fortschritte machen kann." (শেষে Infinitiv + Modalverb)।',
      explanationEn:
        'The main clause comes first, followed by the consecutive "sodass" clause with the verb cluster "machen kann" at the very end.'
    },
    {
      id: 'ex-b1-k1-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে "deswegen"-সহ একটি সঠিক B1 বাক্য গঠন করো:',
      promptDe: '„আমার অ্যালার্ম বাজেনি; সেজন্য আমি বাসটি মিস করেছি।“',
      tokens: ['ich', 'nicht', 'habe', 'Mein', 'verpasst.', 'deswegen', 'Bus', 'geklingelt;', 'den', 'hat', 'Wecker'],
      answer: 'Mein Wecker hat nicht geklingelt; deswegen habe ich den Bus verpasst.',
      explanationBn:
        'প্রথম বাক্য "Mein Wecker hat nicht geklingelt;" — এরপর "deswegen" (Pos 1), তাই "habe" (Pos 2) + "ich" (Pos 3) + "den Bus verpasst." (Ende)।',
      explanationEn:
        'After the semicolon, "deswegen" occupies Position 1, triggering inversion so the auxiliary verb "habe" takes Position 2 before "ich".'
    }
  ]
}


export const b1Kapitel2: GrammarRule = {
  id: 'b1-kap-02-konzessiv',
  level: 'B1',
  chapter: 'Kapitel 2',
  category: 'Satzbau & Syntax',
  titleDe: 'Konzessive Strukturen: obwohl, trotzdem und trotz (+ Genitiv)',
  titleBn: 'বৈপরীত্য ও "বিদ্রোহী যুক্তি"-র ৩ স্টাইল: obwohl, trotzdem এবং trotz (+ Genitiv)',
  titleEn: 'Concessive Structures: obwohl, trotzdem, and trotz (+ Genitive)',
  formula:
    '১) obwohl (বাধার বাক্য): [HS], obwohl + Subjekt + ... + Verb (Ende)  ||  Obwohl + Subjekt + ... + Verb (Ende), Verb (Pos 2) + Subjekt ...\n' +
    '২) trotzdem (বিদ্রোহী ফলাফল): [HS1 (বাধা)]; trotzdem + Verb (Pos 2) + Subjekt ... (অথবা: ... Verb + Subjekt + trotzdem ...)\n' +
    '৩) trotz (সবচেয়ে স্মার্ট সংক্ষিপ্ত রূপ): Trotz + Genitiv-Nomen (Pos 1), Verb (Pos 2) + Subjekt ...',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "বিদ্রোহী কারণ-ফলাফল (The Rebel Logic)":\n' +
    'Kapitel 1-এ আমরা স্বাভাবিক লজিক শিখেছি: বৃষ্টি হচ্ছে (কারণ) -> তাই আমি ঘরে থাকব (স্বাভাবিক ফলাফল = weil / deshalb)।\n' +
    'এবার কল্পনা করো, লজিক বিদ্রোহ করে বসল! বৃষ্টি হচ্ছে (বাধা), তবুও আমি বাইরে হাঁটতে গেলাম (অপ্রত্যাশিত প্লট টুইস্ট)! জার্মান ব্যাকরণে এই "অপ্রত্যাশিত বাধাকে পাত্তা না দেওয়া"-কেই বলে Konzessiv। আর মনে রাখার সোনালী জোড়া হলো:\n' +
    '   • Kausal (স্বাভাবিক): weil  <--->  deshalb  <--->  wegen (+ Genitiv)\n' +
    '   • Konzessiv (বিদ্রোহী): obwohl <---> trotzdem <---> trotz (+ Genitiv)\n\n' +
    '🔍 জার্মানরা কেন ৩টি আলাদা স্টাইলে এটি বলে? (গভীর বিশ্লেষণ):\n' +
    '১) obwohl (সবজান্তা বাধা — Nebensatz): এটি সবসময় "বাধা বা সমস্যার" গায়ে লেগে থাকে ("যদিও...")। এটি একটি Subjunktor, তাই এর নিজের বাক্যের Verb একদম শেষে চলে যায়। তুমি যদি বাধাটিকে হাইলাইট করতে চাও, তবে "Obwohl..." দিয়েই বাক্য শুরু করো (কমার পরপরই দ্বিতীয় বাক্যের Verb!)।\n' +
    '২) trotzdem (অপ্রত্যাশিত অ্যাকশন — Hauptsatz): বাংলায় আমরা বলি "যদিও X, তবুও Y"। জার্মানে "trotzdem" হলো সেই "তবুও / তা সত্ত্বেও"! এটি কখনো বাধার সাথে বসে না, সবসময় অপ্রত্যাশিত কাজের বাক্যে বসে। এটি কোনো Nebensatz বানায় না—নিজে Pos 1 দখল করে, তাই Verb বাধ্য হয়ে Pos 2-এ বসে (Inversion)। (লিখিত জার্মানে এর আরেক ভদ্র যমজ ভাই হলো "dennoch")।\n' +
    '৩) trotz + Genitiv (৯০%+ প্রফেশনাল মাস্টারস্ট্রোক — Präposition): পুরো একটি ক্রিয়াযুক্ত বাক্য না লিখে, বাধাটিকে একটি ছোট্ট Noun-এ চ্যাপ্টা করে ফেলার জাদু! যেমন: "Obwohl es stark regnet" (৪ শব্দ + Verb শেষে) না বলে স্মার্ট জার্মানরা বলে: "Trotz des starken Regens" (একটি প্রিপোজিশনাল ফ্রেজ, যা পুরো Pos 1 নেয়; তারপর সরাসরি Verb Pos 2-এ আসে, কোনো কমা ছাড়াই!)।\n\n' +
    '🧬 Genitiv-এর মাইক্রো-অ্যানাটমি (trotz-এর পর Noun কীভাবে বদলায়?):\n' +
    '• পুংলিঙ্গ (der) ও ক্লীবলিঙ্গ (das) -> আর্টিকেল হয় "des / eines / meines", আর Noun-এর শেষে "-s" বা "-es" যোগ হয় (১ সিলেবল হলে "-es", একাধিক হলে "-s"): trotz des starken Regens, trotz eines großen Fehlers, trotz meines Stresses।\n' +
    '• স্ত্রীলিঙ্গ (die) ও বহুবচন (die Pl.) -> আর্টিকেল হয় "der / einer / meiner", আর Noun-এর শেষে কিছুই যোগ হয় না: trotz der Verspätung, trotz vieler Probleme।\n' +
    '• বিশেষণ (Adjektiv) সূত্র: "trotz"-এর পর Genitiv-এ আর্টিকেল (des/der/eines/einer/meines) থাকলে বিশেষণের শেষে চোখ বন্ধ করে "-en" বসিয়ে দাও! (যেমন: trotz der hohen Miete, trotz des schlechten Wetters)।\n' +
    '• বাস্তব জীবনের সূক্ষ্ম ব্যতিক্রম (কখন trotz + Dativ হয়?): কথা বলার সময় বা প্রবন্ধে যখন বহুবচন Noun-এর আগে কোনো আর্টিকেল থাকে না (যেমন: "trotz Kindern" বা "trotz Problemen"), তখন Genitiv বোঝা যায় না বলে Dativ "-n" ব্যবহৃত হয়, আর "trotz allem" (সবকিছু সত্ত্বেও) একটি স্থায়ী Dativ এক্সপ্রেশন।\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Die Aufgabe war schwer, aber ich habe sie gelöst."\n' +
    '• B1 (ভালো): "Obwohl die Aufgabe schwer war, habe ich sie gelöst." অথবা "Die Aufgabe war schwer; trotzdem habe ich sie gelöst."\n' +
    '• B1 (৯০%+ Elite): "Trotz der schweren Aufgabe habe ich eine gute Lösung gefunden."\n\n' +
    '🎯 Goethe B1 পরীক্ষার চারটি অংশে সরাসরি প্রভাব:\n' +
    '• Lesen (Synonym-Radar): টেক্সটে থাকবে "Trotz des Staus...", কিন্তু প্রশ্নে থাকবে "...obwohl es einen Stau gab" বা "Es gab einen Stau; dennoch..."। এই ৩টিকে এক সুতোয় গাঁথতে পারলে Lesen-এ কেউ আটকাতে পারবে না!\n' +
    '• Hören: বক্তা প্রথমে পজিটিভ বা নেগেটিভ কিছু বলেই হঠাৎ "trotzdem" বা "allerdings/obwohl" দিয়ে আসল সিদ্ধান্ত উল্টে দেয়। প্রশ্নগুলো ঠিক এই টুইস্ট থেকেই আসে।\n' +
    '• Schreiben & Sprechen: একটি ইমেইল বা প্রেজেন্টেশনে একবার "Obwohl...", একবার "; trotzdem ..." এবং একবার "Trotz + Genitiv" ব্যবহার করলে পরীক্ষক সরাসরি বুঝে নেন তুমি B1-এর উচ্চস্তরের ব্যাকরণ নিয়ন্ত্রণ করতে পারো!',
  explanationEn:
    'Concessive structures express an unexpected contrast or "broken cause-and-effect" (despite an obstacle, an action still happens). Think of them as the rebellious counterparts to Chapter 1: "weil -> obwohl", "deshalb -> trotzdem", and "wegen -> trotz". The subordinating conjunction "obwohl" attaches to the obstacle and sends the finite verb to the end of its clause. The conjunctive adverb "trotzdem" (and its formal twin "dennoch") attaches to the surprising result, occupies Position 1 (or 3), and triggers Subject-Verb inversion. Most powerfully, the preposition "trotz" compresses an entire obstacle clause into a compact Genitive noun phrase (e.g., "Trotz des starken Regens..."), taking no comma before the main verb in Position 2. Mastering how these three forms paraphrase each other is one of the highest-yield strategies for Goethe B1 Lesen, Hören, Schreiben, and Sprechen.',
  tables: [
    {
      title: '১. Konzessive Strukturen-এর ৩ স্তম্ভ ও পূর্ণাঙ্গ তুলনা',
      headers: ['কাঠামো', 'বাংলা অর্থ', 'কীসের সাথে বসে?', 'Verb ও কমার নিয়ম', 'উদাহরণ (একই অর্থ)'],
      rows: [
        [
          'obwohl (Subjunktor)',
          'যদিও',
          'বাধা বা সমস্যার বাক্যের সাথে',
          'Verb একদম শেষে; দুটি বাক্যের মাঝে কমা (,) বাধ্যতামূলক',
          'Obwohl er müde ist, arbeitet er.'
        ],
        [
          'trotzdem (Adverb)',
          'তা সত্ত্বেও / তবুও',
          'অপ্রত্যাশিত ফলাফল/অ্যাকশনের সাথে',
          'Pos 2-এ Verb (Inversion); আগে ফুলস্টপ (.) বা সেমিকোলন (;)',
          'Er ist müde; trotzdem arbeitet er.'
        ],
        [
          'trotz + Genitiv (Präp.)',
          'সত্ত্বেও (+ বিশেষ্য)',
          'বাধাকে Noun-এ রূপান্তর করে',
          'কোনো Nebensatz নেই! "Trotz + Nomen" পুরোটা Pos 1; কমা ছাড়াই Pos 2-এ Verb',
          'Trotz seiner Müdigkeit arbeitet er.'
        ]
      ]
    },
    {
      title: '২. „trotz + Genitiv“ ডেক্লিনেশন চার্ট (মাইক্রো-গাইড)',
      headers: ['লিঙ্গ (Genus)', 'নির্দিষ্ট আর্টিকেল + Adj', 'অনির্দিষ্ট / Possessiv + Adj', 'বাস্তব উদাহরণ'],
      rows: [
        [
          'Maskulin (der)',
          'trotz des ...-en Nomen-(e)s',
          'trotz eines / meines ...-en Nomen-(e)s',
          'trotz des starken Regens / trotz meines langen Arbeitstages'
        ],
        [
          'Neutrum (das)',
          'trotz des ...-en Nomen-(e)s',
          'trotz eines / seines ...-en Nomen-(e)s',
          'trotz des schlechten Wetters / trotz eines kleinen Problems'
        ],
        [
          'Feminin (die)',
          'trotz der ...-en Nomen',
          'trotz einer / ihrer ...-en Nomen',
          'trotz der großen Verspätung / trotz einer schweren Krankheit'
        ],
        [
          'Plural (die Pl.)',
          'trotz der ...-en Nomen',
          'trotz meiner / vieler ...-en/-er Nomen',
          'trotz der hohen Kosten / trotz vieler technischer Fehler'
        ]
      ]
    },
    {
      title: '৩. Clause-to-Noun জাদু (বাক্যকে স্মার্ট Noun বানানোর চার্ট)',
      headers: ['সাধারণ A2/B1 বাক্য (obwohl)', '৯০%+ Elite B1 রূপ (trotz + Genitiv)'],
      rows: [
        ['Obwohl es stark regnet, ...', 'Trotz des starken Regens ...'],
        ['Obwohl der Zug Verspätung hat, ...', 'Trotz der Verspätung des Zuges ...'],
        ['Obwohl ich viel Stress habe, ...', 'Trotz meines großen Stresses ...'],
        ['Obwohl die Miete sehr hoch ist, ...', 'Trotz der sehr hohen Miete ...'],
        ['Obwohl es viele Schwierigkeiten gibt, ...', 'Trotz vieler Schwierigkeiten ...']
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (obwohl শুরুতে)',
          'Obwohl der Bus ausfiel,',
          'kam',
          'sie pünktlich',
          'ins Büro.'
        ],
        [
          'হ্যাঁ-বোধক (trotz + Gen.)',
          'Trotz des schlechten Wetters',
          'machen',
          'wir heute einen langen',
          'Spaziergang.'
        ],
        [
          'না-বোধক (trotzdem)',
          'Er lernt wenig; trotzdem',
          'hat',
          'er die Prüfung nicht',
          'abgesagt.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (trotz + Gen.)',
          '∅ (Ja/Nein-Frage)',
          'Gehst',
          'du trotz deiner Erkältung heute',
          'zur Arbeit?'
        ],
        [
          'W-প্রশ্ন (obwohl)',
          'Warum',
          'kaufst',
          'du das Gerät,',
          'obwohl es so teuer ist?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. ডাবল-লক নিষিদ্ধ সূত্র (Bangla Trap): বাংলায় "যদিও সে অসুস্থ, তবুও সে কাজ করছে" শুনে মনে হতে পারে দুটোই লাগবে—কিন্তু জার্মানে "Obwohl er krank ist, trotzdem arbeitet er" বলা ব্যাকরণগতভাবে সম্পূর্ণ ভুল! যেকোনো একটি নেবে: হয় "Obwohl...", নয়তো "...; trotzdem..."।',
    '২. "বাধা না কাজ?" শনাক্তকরণ টেস্ট: যে অংশটি সমস্যা বা বাধা, তার গায়ে বসবে "obwohl" বা "trotz + Genitiv"। আর যে অংশটি বাধাকে বুড়ো আঙুল দেখিয়ে কাজ করে, তার গায়ে বসবে "trotzdem"। (ভুল জায়গায় বসালে অর্থ পুরো উল্টে যাবে!)।',
    '৩. কমা-সতর্কতা ("trotz" vs "obwohl"): "Obwohl..."-এর শেষে অবশ্যই কমা (,) বসবে, কারণ ওটা একটি Nebensatz। কিন্তু "Trotz des Regens..." কোনো Nebensatz নয়, শুধুই একটি Phrase—তাই এর শেষে কমা বসবে না! সরাসরি Verb বসবে: "Trotz des Regens gehe ich raus."',
    '৪. কথায় বনাম লেখায় "obwohl": জার্মানরা বন্ধুবান্ধবের সাথে আড্ডায় কখনো কখনো বলে "Ich komme, obwohl... ich habe eigentlich keine Zeit" (একটু থেমে Hauptsatz)। এটি কেবল কথ্য ভাষা; Goethe B1 Schreiben-এ ভুলেও এটি করবে না—সবসময় Verb শেষে পাঠাবে।',
    '৫. "trotzdem" কি সবসময় Pos 1-এ থাকে? না! তুমি চাইলে একে বাক্যের ভেতরেও (Pos 3 / Mitte) বসাতে পারো: "Er hat trotzdem geholfen."—তবে পরীক্ষার লেখা ও বলায় সেমিকোলনের পর Pos 1-এ বসানো সবচেয়ে পরিষ্কার দেখায়।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (সবচেয়ে বেশি নম্বর কাটা যায় — "obwohl ... trotzdem" একসাথে লেখা): বাঙালি শিক্ষার্থীরা বাংলা অনুবাদ ("যদিও... তবুও") করতে গিয়ে লেখে: "Obwohl ich müde bin, trotzdem lerne ich weiter." কেন ভুল: জার্মানে দুটি বিপরীতধর্মী কানেক্টর একসাথে বসে না। সঠিক রূপ: "Obwohl ich müde bin, lerne ich weiter." অথবা "Ich bin müde; trotzdem lerne ich weiter."',
    'ভুলের এক্স-রে ২ ("trotz"-কে ক্রিয়াযুক্ত বাক্যের সাথে বসানো): ইংরেজি "despite / even though" গুলিয়ে অনেকে লেখে: "Trotz ich habe keine Zeit, helfe ich dir." কেন ভুল: "trotz" একটি Präposition (শুধু Noun নেয়), Subjunktor নয়! সঠিক রূপ: "Trotz meines Zeitmangels helfe ich dir." অথবা "Obwohl ich keine Zeit habe, helfe ich dir."',
    'ভুলের এক্স-রে ৩ ("trotz"-এর পর Nominativ বা ভুল কমা): "Trotz der Regen, ich gehe spazieren." এখানে দুটি ভুল—এক) "der Regen" Genitiv হয়নি, দুই) কমা বসেছে ও Verb Pos 2-এ আসেনি! সঠিক রূপ: "Trotz des Regens gehe ich spazieren."',
    'Goethe B1 Lesen/Hören ফাঁদ (বাধা আর ফলাফল উল্টে দেওয়া): টেক্সটে আছে "Obwohl die Wohnung klein ist, gefällt sie Anna." অপশনে লেখা থাকবে "Die Wohnung gefällt Anna; trotzdem ist sie klein" (অর্থ বিকৃত!) বা "Anna mag die Wohnung nicht, weil sie klein ist" (বিপরীত অর্থ!)। মনে রাখবে: প্রশ্ন সমাধানের সময় "বাধা" ও "সিদ্ধান্ত"-কে আলাদা মার্ক করে নেবে।'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Obwohl der Code am Anfang einen kritischen Fehler hatte, startete das Testsystem ohne Absturz.',
      pronunciationBn: 'অবভোল ডেয়ার কোড আম আনফাং আইনেন ক্রিটিশেন ফেলার হাটে, শ্টার্টেটে দাস টেস্টসিস্টেম ওনে আবশ্ট্যুর্টস।',
      meaningEn: 'Although the code had a critical error at the beginning, the test system booted without crashing.',
      meaningBn: 'যদিও শুরুতে কোডটিতে একটি গুরুতর ত্রুটি ছিল, তবুও টেস্ট সিস্টেমটি ক্র্যাশ ছাড়াই চালু হয়েছিল।',
      kind: 'affirmative',
      noteBn: '"Obwohl..."-অংশটি শুরুতে বসে পুরো Pos 1 নিয়েছে, তাই কমার পরপরই "startete" (Verb Pos 2) বসেছে—আর কোনো "trotzdem" লাগেনি!',
      positionGrid: {
        pos1: 'Obwohl der Code ... einen kritischen Fehler hatte,',
        pos2: 'startete',
        pos3: 'das Testsystem ohne',
        ende: 'Absturz.'
      }
    },
    {
      german: 'Die Zugverbindung nach München war heute extrem unpünktlich; trotzdem erreichte ich mein Vorstellungsgespräch rechtzeitig.',
      pronunciationBn: 'ডি সুগফেয়ারবিন্ডুং নাখ ম্যুনশেন ভার হয়েটে এক্সট্রেম উনপ্যুঙ্কটলিখ; ট্রটসডেম এয়াররাইখটে ইখ মাইন ফোরশ্টেলুংসগেশ্প্রেখ রেখটসাইটিখ।',
      meaningEn: 'The train connection to Munich was extremely unpunctual today; nevertheless, I reached my job interview on time.',
      meaningBn: 'মিউনিখের ট্রেন সংযোগ আজ ভীষণ অনিয়মিত ছিল; তা সত্ত্বেও আমি সময়মতো আমার চাকরির ইন্টারভিউতে পৌঁছেছি।',
      kind: 'affirmative',
      noteBn: 'সেমিকোলনের পর "trotzdem" (Pos 1) বসেছে, তাই "erreichte" (Verb Pos 2) ও "ich" (Subject Pos 3) হয়েছে।',
      positionGrid: {
        pos1: 'Die Zugverbindung ...; trotzdem',
        pos2: 'erreichte',
        pos3: 'ich mein Vorstellungsgespräch',
        ende: 'rechtzeitig.'
      }
    },
    {
      german: 'Trotz des starken Regens fuhr mein Kollege heute Morgen mit dem Fahrrad zur Arbeit.',
      pronunciationBn: 'ট্রটস ডেস শ্টার্কেন রেগেন্স ফুআর মাইন কোলেগে হয়েটে মরগেন মিট ডেম ফারর‍্যাড সুয়ার আরবাইট।',
      meaningEn: 'Despite the heavy rain, my colleague rode his bicycle to work this morning.',
      meaningBn: 'প্রবল বৃষ্টি সত্ত্বেও আমার সহকর্মী আজ সকালে সাইকেল চালিয়ে কাজে গেছেন।',
      kind: 'affirmative',
      noteBn: 'খেয়াল করো: Maskulin Genitiv ("des starken Regens" = "-en" + "-s") এবং "Regens"-এর পর কোনো কমা নেই—সরাসরি Verb "fuhr"!',
      positionGrid: {
        pos1: 'Trotz des starken Regens',
        pos2: 'fuhr',
        pos3: 'mein Kollege heute Morgen mit dem Fahrrad',
        ende: 'zur Arbeit.'
      }
    },
    {
      german: 'Wir haben das IT-Projekt trotz der knappen Frist und vieler Überstunden erfolgreich abgeschlossen.',
      pronunciationBn: 'ভিয়ার হাবেন দাস আই-টি-প্রোইয়্যেক্ট ট্রটস ডেয়ার ক্নাপেন ফ্রিস্ট উন্ড ফিলার উবারশ্টুন্ডেন এয়ারফোলগ্রাইখ আবগেশ্লোসেন।',
      meaningEn: 'We successfully completed the IT project despite the tight deadline and many overtime hours.',
      meaningBn: 'স্বল্প সময়সীমা এবং অনেক ওভারটাইম সত্ত্বেও আমরা আইটি প্রজেক্টটি সফলভাবে শেষ করেছি।',
      kind: 'affirmative',
      noteBn: '"trotz" সবসময় শুরুতে বসতে হবে এমন নয়! এটি বাক্যের মাঝখানেও (Pos 3) বসতে পারে—এখানে Feminin Genitiv ("der knappen Frist") এবং Plural ("vieler Überstunden")।',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'haben',
        pos3: 'das IT-Projekt trotz der knappen Frist ... erfolgreich',
        ende: 'abgeschlossen.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Obwohl der Bewerber noch keine lange Berufserfahrung hat, lehnt die Firma seine Bewerbung nicht ab.',
      pronunciationBn: 'অবভোল ডেয়ার বেভ্যার্বার নখ কাইনে লাঙ্গে বেরুফ্সএয়ারফারুং হাট, লেন্ট ডি ফির্মা জাইনে বেভ্যার্বুং নিখট আব।',
      meaningEn: 'Although the applicant does not yet have long work experience, the company does not reject his application.',
      meaningBn: 'যদিও আবেদনকারীর এখনো দীর্ঘ কাজের অভিজ্ঞতা নেই, তবুও কোম্পানি তার আবেদন প্রত্যাখ্যান করছে না।',
      kind: 'negative',
      noteBn: 'মূল বাক্যে বিভাজ্য ক্রিয়া "ablehnen"-এর "lehnt" কমার পর Pos 2-এ এবং "nicht ab" একদম শেষে বসেছে।',
      positionGrid: {
        pos1: 'Obwohl der Bewerber noch keine ... hat,',
        pos2: 'lehnt',
        pos3: 'die Firma seine Bewerbung nicht',
        ende: 'ab.'
      }
    },
    {
      german: 'Der Ausbilder hat die neue Regel zweimal erklärt; trotzdem verstehen einige Teilnehmer sie noch nicht.',
      pronunciationBn: 'ডেয়ার আউসবিল্ডার হাট ডি নয়ে রেগেল সোয়াইমাল এয়ারক্লেয়ার্ট; ট্রটসডেম ফেয়ারশ্টেয়েন আইনিগে টাইলনেমার জি নখ নিখট।',
      meaningEn: 'The instructor explained the new rule twice; nevertheless, some participants still do not understand it.',
      meaningBn: 'প্রশিক্ষক নতুন নিয়মটি দুবার বুঝিয়ে বলেছেন; তা সত্ত্বেও কয়েকজন অংশগ্রহণকারী এখনো সেটি বুঝতে পারছেন না।',
      kind: 'negative',
      noteBn: 'নঞর্থক "noch nicht" বাক্যের শেষে বসেছে এবং "trotzdem"-এর পর Inversion ("verstehen einige Teilnehmer") হয়েছে।',
      positionGrid: {
        pos1: 'Der Ausbilder ... erklärt; trotzdem',
        pos2: 'verstehen',
        pos3: 'einige Teilnehmer sie',
        ende: 'noch nicht.'
      }
    },
    {
      german: 'Trotz des hohen Gehalts möchte Jonas diesen stressigen Job in der Großstadt nicht annehmen.',
      pronunciationBn: 'ট্রটস ডেস হোয়েন গেহাল্টস ম্যোখটে ইয়োনাস ডিজেন শ্ট্রেসিগেন জব ইন ডেয়ার গ্রোসশ্টাট নিখট আননেমেন।',
      meaningEn: 'Despite the high salary, Jonas does not want to accept this stressful job in the big city.',
      meaningBn: 'উচ্চ বেতন সত্ত্বেও ইয়োনাস বড় শহরের এই চাপযুক্ত চাকরিটি গ্রহণ করতে চায় না।',
      kind: 'negative',
      noteBn: 'Neutrum Genitiv: "das Gehalt" -> "des hohen Gehalts"! (শেষে "-s", বিশেষণে "-en")।',
      positionGrid: {
        pos1: 'Trotz des hohen Gehalts',
        pos2: 'möchte',
        pos3: 'Jonas diesen stressigen Job in der Großstadt nicht',
        ende: 'annehmen.'
      }
    },
    {
      german: 'Trotz meiner intensiven Vorbereitung habe ich im Probetest leider keine volle Punktzahl erreicht.',
      pronunciationBn: 'ট্রটস মাইনার ইন্টেনজিভেন ফোরবেরাইটুং হাবে ইখ ইম প্রোবেটেস্ট লাইডার কাইনে ফলে পুঙ্কটসাল এয়াররাইখট।',
      meaningEn: 'Despite my intensive preparation, I unfortunately did not achieve a full score in the mock test.',
      meaningBn: 'আমার নিবিড় প্রস্তুতি সত্ত্বেও দুর্ভাগ্যবশত আমি মক টেস্টে পূর্ণ নম্বর পাইনি।',
      kind: 'negative',
      noteBn: 'Possessivartikel + Feminin Genitiv: "meiner intensiven Vorbereitung" (একটি অতি প্রচলিত ও চমৎকার B1 বাক্য!)।',
      positionGrid: {
        pos1: 'Trotz meiner intensiven Vorbereitung',
        pos2: 'habe',
        pos3: 'ich im Probetest leider keine volle Punktzahl',
        ende: 'erreicht.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Gehst du heute Abend noch ins Fitnessstudio, obwohl du den ganzen Tag am Computer gearbeitet hast?',
      pronunciationBn: 'গেস্ট দু হয়েটে আবেন্ট নখ ইন্স ফিটনেসশ্টুডিও, অবভোল দু ডেন গান্সেন টাগ আম কম্পিউটার গেআরবাইটেট হাস্ট?',
      meaningEn: 'Are you still going to the gym this evening even though you worked at the computer all day?',
      meaningBn: 'তুমি কি আজ সন্ধ্যায় এখনো জিমে যাচ্ছ, যদিও তুমি সারাদিন কম্পিউটারে কাজ করেছ?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে মূল Verb ("Gehst") শুরুতে বসে, এবং "obwohl"-অংশের Perfekt ক্রিয়া ("gearbeitet hast") শেষে যায়।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Gehst',
        pos3: 'du heute Abend noch ins Fitnessstudio,',
        ende: 'obwohl du den ganzen Tag ... gearbeitet hast?'
      }
    },
    {
      german: 'War die B1-Prüfung wirklich so anspruchsvoll und hast du sie trotzdem beim ersten Versuch bestanden?',
      pronunciationBn: 'ভার ডি বি-আইন্স-প্রুফুং ভিয়ার্কলিখ জো আনশ্প্রুখ্সফল উন্ড হাস্ট দু জি ট্রটসডেম বাইম এয়ার্স্টেন ফেয়ারসুখ বেশ্টান্ডেন?',
      meaningEn: 'Was the B1 exam really that demanding, and did you pass it on the first attempt anyway?',
      meaningBn: 'বি১ পরীক্ষা কি আসলেই এতটা কঠিন ছিল, আর তুমি কি তা সত্ত্বেও প্রথম চেষ্টাতেই পাস করেছ?',
      kind: 'yesNoQuestion',
      noteBn: 'দ্বিতীয় হ্যাঁ/না প্রশ্নে "trotzdem" বাক্যের ভেতরে (Pos 3) ঢুকে সুন্দর প্রশ্ন তৈরি করেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage ... und)',
        pos2: 'hast',
        pos3: 'du sie trotzdem beim ersten Versuch',
        ende: 'bestanden?'
      }
    },
    {
      german: 'Musst du trotz deiner starken Erkältung morgen früh persönlich ins Büro fahren?',
      pronunciationBn: 'মুস্ট দু ট্রটস ডাইনার শ্টার্কেন এয়ারকেল্টুং মরগেন ফ্র্যু পেয়ারজ্যোনলিখ ইন্স ব্যুরো ফারেন?',
      meaningEn: 'Do you have to drive to the office in person tomorrow morning despite your bad cold?',
      meaningBn: 'তোমার প্রচণ্ড ঠান্ডা লাগা সত্ত্বেও কি আগামীকাল সকালে তোমাকে সশরীরে অফিসে যেতে হবে?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নের ভেতরে "trotz deiner starken Erkältung" (Possessiv + Feminin Genitiv) সাবলীলভাবে বসেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Musst',
        pos3: 'du trotz deiner starken Erkältung morgen früh persönlich ins Büro',
        ende: 'fahren?'
      }
    },
    {
      german: 'Bleibt der Weihnachtsmarkt trotz des kalten Windes heute bis Mitternacht geöffnet?',
      pronunciationBn: 'ব্লাইব্ট ডেয়ার ভাইনাখটসমার্কট ট্রটস ডেস কাল্টেন ভিন্ডেস হয়েটে বিস মিটারনাখট গেঅফনেট?',
      meaningEn: 'Does the Christmas market stay open until midnight today despite the cold wind?',
      meaningBn: 'ঠান্ডা বাতাস সত্ত্বেও ক্রিসমাস মার্কেট কি আজ মধ্যরাত পর্যন্ত খোলা থাকবে?',
      kind: 'yesNoQuestion',
      noteBn: '"der Wind" -> Genitiv "des kalten Windes" (১ সিলেবলের শব্দ "Wind", তাই শেষে "-es" যুক্ত হয়েছে!)।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Bleibt',
        pos3: 'der Weihnachtsmarkt trotz des kalten Windes heute bis Mitternacht',
        ende: 'geöffnet?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Warum bewirbst du dich bei diesem Betrieb, obwohl der Arbeitsweg jeden Tag über eine Stunde dauert?',
      pronunciationBn: 'ভারুম বেভিয়ার্বস্ট দু ডিখ বাই ডিজেম বেট্রিব, অবভোল ডেয়ার আরবাইটসভেগ ইয়েডেন টাগ উবার আইনে শ্টুন্ডে ডাউয়ার্ট?',
      meaningEn: 'Why are you applying to this company even though the commute takes over an hour every day?',
      meaningBn: 'তুমি কেন এই কোম্পানিতে আবেদন করছ, যদিও প্রতিদিন অফিসে যাতায়াতে এক ঘণ্টার বেশি সময় লাগে?',
      kind: 'wQuestion',
      noteBn: 'W-প্রশ্নে "Warum" Pos 1 নেয় এবং "obwohl"-যুক্ত কারণহীন বাধাটি কমা দিয়ে শেষে বসে।',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'bewirbst',
        pos3: 'du dich bei diesem Betrieb,',
        ende: 'obwohl der Arbeitsweg ... über eine Stunde dauert?'
      }
    },
    {
      german: 'Wie schaffst du es, trotz des großen Zeitdrucks vor der Prüfung so ruhig zu bleiben?',
      pronunciationBn: 'ভি শাফস্ট দু এস, ট্রটস ডেস গ্রোসেন সাইটড্রুক্স ফোর ডেয়ার প্রুফুং জো রুইখ সু ব্লাইবেন?',
      meaningEn: 'How do you manage to stay so calm despite the huge time pressure before the exam?',
      meaningBn: 'পরীক্ষার আগে এত বড় সময়ের চাপ সত্ত্বেও তুমি কীভাবে এত শান্ত থাকতে পারো?',
      kind: 'wQuestion',
      noteBn: '"der Zeitdruck" -> Genitiv "des großen Zeitdrucks"। বাস্তবসম্মত উচ্চমানের W-প্রশ্ন!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'schaffst',
        pos3: 'du es, trotz des großen Zeitdrucks vor der Prüfung',
        ende: 'so ruhig zu bleiben?'
      }
    },
    {
      german: 'Die Mieten in Berlin steigen jedes Jahr; weshalb ziehen trotzdem so viele junge IT-Fachkräfte dorthin?',
      pronunciationBn: 'ডি মিটেন ইন বার্লিন শ্টাইগেন ইয়েডেস ইয়ার; ভেসহাল্ব সিয়েন ট্রটসডেম জো ফিলে ইয়ুঙ্গে আই-টি-ফাখক্রেফটে ডর্টহিন?',
      meaningEn: 'Rents in Berlin are rising every year; why do so many young IT specialists still move there anyway?',
      meaningBn: 'বার্লিনে বাসাভাড়া প্রতি বছর বাড়ছে; তবুও এত তরুণ আইটি বিশেষজ্ঞ কেন সেখানে চলে যাচ্ছেন?',
      kind: 'wQuestion',
      noteBn: '"weshalb" (কেন/কী কারণে) Pos 1-এ বসেছে, আর "trotzdem" বাক্যের ভেতরে (Pos 3) থেকে বৈপরীত্য তৈরি করেছে।',
      positionGrid: {
        pos1: 'Die Mieten ...; weshalb',
        pos2: 'ziehen',
        pos3: 'trotzdem so viele junge IT-Fachkräfte',
        ende: 'dorthin?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k2-01',
      type: 'fillBlank',
      promptBn: 'বাধার বাক্য ও Verb-এর অবস্থান দেখে সঠিক কানেক্টর বসাও:',
      promptDe: '___ das Gehalt am Anfang niedrig ist, bietet diese Firma hervorragende Weiterbildungen.',
      choices: ['Obwohl', 'Trotzdem', 'Trotz', 'Aber'],
      answer: 'Obwohl',
      explanationBn:
        'শূন্যস্থানের পর একটি পূর্ণাঙ্গ বাক্য আছে যেখানে Verb ("ist") কমার ঠিক আগে (শেষে) বসেছে! অর্থাৎ এটি Nebensatz এবং বাধাকে প্রকাশ করছে—তাই "Obwohl" একমাত্র সঠিক উত্তর।',
      explanationEn:
        'The first clause has its finite verb ("ist") at the end before the comma, indicating a subordinate clause expressing an obstacle. Therefore, "Obwohl" is the only correct choice.'
    },
    {
      id: 'ex-b1-k2-02',
      type: 'fillBlank',
      promptBn: 'অপ্রত্যাশিত ফলাফল ও Inversion দেখে সঠিক শব্দ বেছে নাও:',
      promptDe: 'Der Server war gestern Abend stark überlastet; ___ konnten alle Teilnehmer den Test pünktlich beenden.',
      choices: ['trotzdem', 'obwohl', 'trotz', 'weil'],
      answer: 'trotzdem',
      explanationBn:
        'সেমিকোলনের পরপরই "konnten" (Verb Pos 2) এবং তারপর "alle Teilnehmer" (Subject Pos 3) বসেছে। বাধার পর অপ্রত্যাশিত সফলতা বোঝাতে এখানে Konjunktionaladverb "trotzdem" বসবে।',
      explanationEn:
        'After the semicolon, the verb "konnten" appears in Position 2 ahead of the subject (inversion), expressing an unexpected positive outcome. Thus, "trotzdem" fits.'
    },
    {
      id: 'ex-b1-k2-03',
      type: 'fillBlank',
      promptBn: '„trotz“-এর পর সঠিক Maskulin/Neutrum Genitiv রূপটি বেছে নাও (Das Problem):',
      promptDe: 'Trotz ___ wurde die neue Softwareversion pünktlich ausgeliefert.',
      choices: ['des großen Problems', 'dem großen Problem', 'das große Problem', 'der großen Problems'],
      answer: 'des großen Problems',
      explanationBn:
        '"das Problem" হলো Neutrum। Genitiv-এ "das" হয়ে যায় "des", বিশেষণ পায় "-en" ("großen"), এবং Noun পায় "-s" ("Problems") -> "des großen Problems"।',
      explanationEn:
        '"Problem" is neuter. With "trotz", it takes the genitive form: article "des", adjective ending "-en" ("großen"), and noun ending "-s" ("Problems").'
    },
    {
      id: 'ex-b1-k2-04',
      type: 'fillBlank',
      promptBn: '„trotz“-এর পর সঠিক Feminin Genitiv রূপটি বেছে নাও (die Kälte):',
      promptDe: 'Trotz ___ fahren heute alle S-Bahnen und Busse nach Plan.',
      choices: ['der starken Kälte', 'die starke Kälte', 'dem starken Kälte', 'des starken Kältes'],
      answer: 'der starken Kälte',
      explanationBn:
        '"die Kälte" স্ত্রীলিঙ্গ (Feminin)। Genitiv-এ "die" বদলে হয় "der", বিশেষণে বসে "-en" ("starken"), আর স্ত্রীলিঙ্গ Noun-এ কোনো "-s" যোগ হয় না।',
      explanationEn:
        '"Kälte" is feminine. In the genitive case after "trotz", "die" becomes "der", the adjective takes "-en" ("starken"), and the noun remains unchanged.'
    },
    {
      id: 'ex-b1-k2-05',
      type: 'transform',
      promptBn: 'A2 থেকে ৯০%+ Elite B1 রূপান্তর: „aber“-যুক্ত সাধারণ বাক্যকে „trotz + Genitiv“-এ রূপান্তর করো (কমা ও ইনভার্সন ফাঁদ সাবধান!):',
      promptDe: 'A2: „Es gab heute einen langen Stau, aber ich kam pünktlich zum Termin.“',
      choices: [
        'Trotz des langen Staus kam ich pünktlich zum Termin.',
        'Trotz des langen Staus, ich kam pünktlich zum Termin.',
        'Trotz den langen Stau kam ich pünktlich zum Termin.',
        'Trotz ich im Stau stand, kam ich pünktlich zum Termin.'
      ],
      answer: 'Trotz des langen Staus kam ich pünktlich zum Termin.',
      explanationBn:
        '১ম বাক্যে "der Stau" -> Genitiv "des langen Staus" হয়েছে, এরপর কোনো কমা বসেনি এবং সরাসরি Pos 2-এ Verb ("kam") এসেছে। ২য় অপশনে কমা ও ইনভার্সনের অভাব, ৩য়টিতে Akkusativ এবং ৪র্থটিতে "trotz"-কে বাক্যের সাথে জুড়ে মারাত্মক ভুল করা হয়েছে।',
      explanationEn:
        'Option 1 correctly turns "der Stau" into the genitive phrase "Trotz des langen Staus" (no comma) and places the finite verb "kam" immediately in Position 2.'
    },
    {
      id: 'ex-b1-k2-06',
      type: 'transform',
      promptBn: 'Error X-Ray (বাঙালির #১ ডাবল-কানেক্টর ভুল সংশোধন): সঠিক B1 বাক্যটি বেছে নাও।',
      promptDe: 'ভুল বাক্য: „Obwohl die Aufgabe sehr schwer war, trotzdem habe ich sie gelöst.“',
      choices: [
        'Obwohl die Aufgabe sehr schwer war, habe ich sie gelöst.',
        'Obwohl die Aufgabe sehr schwer war, ich habe sie trotzdem gelöst.',
        'Obwohl war die Aufgabe sehr schwer, trotzdem löste ich sie.',
        'Trotzdem die Aufgabe sehr schwer war, habe ich sie gelöst.'
      ],
      answer: 'Obwohl die Aufgabe sehr schwer war, habe ich sie gelöst.',
      explanationBn:
        'বাংলা "যদিও... তবুও"-এর মতো জার্মানে "obwohl" ও "trotzdem" একসাথে বসে না! "trotzdem" বাদ দিলে "Obwohl"-এর পর Verb-Komma-Verb ("war, habe ich") নিখুঁতভাবে কাজ করে।',
      explanationEn:
        'German forbids combining "obwohl" and "trotzdem" in the same sentence. Removing "trotzdem" leaves a grammatically sound concessive sentence with Verb-Comma-Verb order.'
    },
    {
      id: 'ex-b1-k2-07',
      type: 'transform',
      promptBn: 'Lesen সিনোনিম ট্রান্সফর্মেশন: „obwohl“-বাক্যটির অর্থ ঠিক রেখে „trotzdem“ দিয়ে লেখো (বাধা vs ফলাফল সাবধান!)।',
      promptDe: '„Obwohl mein Laptop schon sehr alt ist, läuft das Programm darauf sehr schnell.“',
      choices: [
        'Mein Laptop ist schon sehr alt; trotzdem läuft das Programm darauf sehr schnell.',
        'Das Programm läuft sehr schnell; trotzdem ist mein Laptop schon sehr alt.',
        'Mein Laptop ist schon sehr alt; trotzdem das Programm läuft darauf sehr schnell.',
        'Trotzdem mein Laptop schon sehr alt ist, läuft das Programm darauf sehr schnell.'
      ],
      answer: 'Mein Laptop ist schon sehr alt; trotzdem läuft das Programm darauf sehr schnell.',
      explanationBn:
        '"trotzdem" সবসময় অপ্রত্যাশিত ফলাফলের বাক্যে বসে ("প্রোগ্রামটি দ্রুত চলে") এবং Pos 2-এ Verb ("läuft") নেয়। ২য় অপশনে অর্থ উল্টে গেছে, আর ৩য়/৪র্থ অপশনে বাক্যের গঠন ভুল।',
      explanationEn:
        '"trotzdem" must introduce the surprising consequence ("the program runs fast") and trigger verb-second inversion ("läuft das Programm").'
    },
    {
      id: 'ex-b1-k2-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Obwohl“ দিয়ে একটি নিখুঁত B1 বাক্য গঠন করো:',
      promptDe: '„যদিও ভাড়া বেশি, তবুও সে বার্লিনে থাকে।“',
      tokens: ['ist,', 'er', 'in', 'hoch', 'Obwohl', 'bleibt', 'die', 'Berlin.', 'Miete'],
      answer: 'Obwohl die Miete hoch ist, bleibt er in Berlin.',
      explanationBn:
        '"Obwohl die Miete hoch ist," (পুরোটা Pos 1, "ist" শেষে) + কমার ঠিক পরেই "bleibt" (Pos 2) + "er" (Pos 3) + "in Berlin." (Ende)।',
      explanationEn:
        'The introductory "Obwohl"-clause places "ist" at the end before the comma, immediately followed by the main clause verb "bleibt" in Position 2.'
    },
    {
      id: 'ex-b1-k2-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „trotz + Genitiv“ দিয়ে ৯০%+ মানের একটি B1 বাক্য তৈরি করো:',
      promptDe: '„প্রচণ্ড গরম সত্ত্বেও সব টেকনিশিয়ান কাজ চালিয়ে যাচ্ছেন।“',
      tokens: ['alle', 'Hitze', 'Trotz', 'weiter.', 'der', 'Techniker', 'großen', 'arbeiten'],
      answer: 'Trotz der großen Hitze arbeiten alle Techniker weiter.',
      explanationBn:
        '"Trotz der großen Hitze" পুরোটা Pos 1 (কমা নেই!), তারপরেই Verb "arbeiten" (Pos 2), তারপর Subject "alle Techniker" (Pos 3) এবং শেষে বিভাজ্য উপসর্গ "weiter."।',
      explanationEn:
        '"Trotz der großen Hitze" occupies Position 1 without a comma, followed directly by the verb "arbeiten" in Position 2 and the separable prefix "weiter" at the end.'
    },
    {
      id: 'ex-b1-k2-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „trotzdem“-যুক্ত একটি নিখুঁত B1 বাক্য তৈরি করো:',
      promptDe: '„তার সময় কম ছিল; তবুও সে আমাদের সাহায্য করেছে।“',
      tokens: ['uns', 'hat', 'Zeit;', 'trotzdem', 'wenig', 'Er', 'geholfen.', 'hatte', 'er'],
      answer: 'Er hatte wenig Zeit; trotzdem hat er uns geholfen.',
      explanationBn:
        'প্রথম বাক্য "Er hatte wenig Zeit;" -> এরপর "trotzdem" (Pos 1) -> সহায়ক ক্রিয়া "hat" (Pos 2) -> "er uns" (Pos 3) -> Partizip II "geholfen." (Ende)।',
      explanationEn:
        'After the semicolon, "trotzdem" takes Position 1, forcing the auxiliary verb "hat" into Position 2 before the subject "er", with "geholfen" at the end.'
    }
  ]
}


export const b1Kapitel3: GrammarRule = {
  id: 'b1-kap-03-finalsatz',
  level: 'B1',
  chapter: 'Kapitel 3',
  category: 'Satzbau & Syntax',
  titleDe: 'Finalsätze (Zweck & Ziel): damit vs. um ... zu + Infinitiv',
  titleBn: 'উদ্দেশ্য ও লক্ষ্যের বাক্য: damit (ভিন্ন কর্তা) বনাম um ... zu + Infinitiv (একই কর্তা)',
  titleEn: 'Final Clauses (Purpose): damit vs. um ... zu + Infinitiv',
  formula:
    '১) একই কর্তা (Subjekt A = Subjekt A): [HS], um + ... + (nicht) zu + Infinitiv  ||  Um + ... + zu + Infinitiv, Verb (Pos 2) + Subjekt ...\n' +
    '২) ভিন্ন কর্তা (Subjekt A ≠ Subjekt B): [HS], damit + Subjekt B + ... + Verb (Ende)  ||  Damit + Subjekt B + ... + Verb (Ende), Verb (Pos 2) + Subjekt A ...',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "Push বনাম Pull" এবং "এক নায়কের সিনেমা":\n' +
    '১) কারণ (weil) vs উদ্দেশ্য (damit / um...zu): আগে পার্থক্যটা অনুভব করো! "weil" হলো পেছন থেকে ধাক্কা (Push — কেন এমন হলো? যেমন: বৃষ্টি পড়ছে তাই ছাতা নিয়েছি)। আর "damit / um...zu" হলো সামনের লক্ষ্য বা টান (Pull — কী পাওয়ার আশায় কাজটা করছি? প্রশ্ন: Wozu? / Mit welchem Ziel?)।\n\n' +
    '২) কোনটি বেছে নেবে — "এক ছাদের নিচে কজন নায়ক?" টেস্ট:\n' +
    '   • একই নায়ক (Subject A = Subject A): আমি জার্মান শিখছি (কে? আমি), জার্মানিতে কাজ করতে (কে কাজ করবে? আমিই!)। দুদিকেই একই মানুষ থাকলে জার্মানরা দ্বিতীয়বার "ich" ও ক্রিয়ার কনজুগেশন না করে শর্টকাট নেয়: "um ... zu + Infinitiv"! (নোট: একই কর্তায় "damit" ব্যাকরণগতভাবে ভুল নয়, তবে B1-এ "um...zu" অনেক বেশি স্বাভাবিক ও স্মার্ট)।\n' +
    '   • দুই ভিন্ন নায়ক (Subject A ≠ Subject B): আমি ধীরে বলছি (কে? আমি), যাতে তুমি ভালো বুঝতে পারো (কে বুঝবে? তুমি!)। যেহেতু দ্বিতীয় কাজের নায়ক বদলে গেছে, তাই এখানে "um...zu" অচল—বাধ্যতামূলকভাবে "damit" বসাতে হবে, এবং এর ক্রিয়া Subjekt B অনুযায়ী রূপান্তরিত হয়ে শেষে বসবে!\n' +
    '   • সাবধান "man"! "আমি জোরে বলছি যাতে সবাই (man) শুনতে পায়" -> এখানে "ich" ≠ "man", তাই অবশ্যই "damit man alles hört" হবে!\n\n' +
    '🤐 জিপার বনাম ওয়েল্ডিং ট্রিক (বিভাজ্য ক্রিয়ায় „zu“ কোথায় বসে?):\n' +
    '   • Trennbare Verben (জিপার লাগানো ক্রিয়া: aufstehen, ankommen, einreichen, vorbereiten): উপসর্গ আর মূল ক্রিয়ার মাঝে একটি জিপার আছে! "zu" ঠিক সেই জিপার খুলে মাঝখানে ঢুকে একসাথে একটি শব্দ হয়ে যায় -> auf-zu-stehen (aufzustehen), vor-zu-bereiten (vorzubereiten), an-zu-kommen (anzukommen)! ("um zu aufstehen" বললে মারাত্মক ভুল!)\n' +
    '   • Untrennbare Verben (ওয়েল্ডিং করা ক্রিয়া: be-, emp-, ent-, er-, ge-, miss-, ver-, zer-): এগুলো লোহা দিয়ে ওয়েল্ডিং করা, ভেতরে ঢোকা যায় না! তাই "zu" আলাদা সামনে বসে -> zu verstehen, zu bestehen, zu bezahlen।\n\n' +
    '👻 মোডাল ভার্ব উধাও হওয়ার রহস্য (৯০%+ পরীক্ষার্থীরাও এখানে ভুল করে!):\n' +
    'A2-এ আমরা লিখি: "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte/will." এবার যখন এটাকে "um...zu" বা "damit" বানাবে, তখন "möchte/will/soll" উধাও হয়ে যাবে! কেন? কারণ "um...zu" এবং "damit"-এর ভেতরেই "ইচ্ছা বা উদ্দেশ্য" লুকানো আছে! "um arbeiten zu wollen" বললে অর্থ দাঁড়ায় "কাজ করতে চাওয়ার জন্য"—যা হাস্যকর! তবে "können" (পারার সক্ষমতা) রাখা যায় এবং খুব সুন্দর শোনায়: "...um gut sprechen zu können" বা "...damit ich alles verstehen kann"।\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Ich mache eine Pause. Ich will später konzentriert arbeiten."\n' +
    '• B1 (ভালো): "Ich mache eine Pause, um später konzentriert zu arbeiten."\n' +
    '• B1 (৯০%+ Elite — Vorfeld): "Um später wieder konzentriert arbeiten zu können, lege ich jetzt eine kurze Pause ein."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen (Synonym-Radar): টেক্সটে থাকবে "um die Kosten zu senken", আর প্রশ্নে থাকবে "damit das Unternehmen Geld spart" অথবা "zur Kostensenkung / für niedrigere Kosten"! এই রূপান্তরগুলো ধরতে পারলে Lesen অনেক সহজ হয়।\n' +
    '• Hören: কোনো বিজ্ঞাপন বা সাক্ষাৎকারে "Wozu braucht man das?" প্রশ্নের উত্তর ঠিক "um ... zu" বা "damit"-এর পরের অংশে লুকানো থাকে।\n' +
    '• Schreiben & Sprechen: কোনো প্রস্তাব বা পরিকল্পনায় (Sprechen Teil 3: Gemeinsam planen) যদি শুরুতে বলো: "Um Zeit zu sparen, könnten wir..." বা "Damit alle informiert sind, schlage ich vor, dass...", তবে সাথে সাথে B1-এর শীর্ষ গ্রেডে পৌঁছে যাবে!',
  explanationEn:
    'Final clauses ("damit" and "um ... zu + Infinitiv") express purpose, goal, or intention (answering "Wozu?"). Think of "weil" as a push from behind (cause) and "damit / um...zu" as a pull from the future (goal). When both clauses share the exact same subject, German strongly prefers the concise "um ... zu + Infinitiv" construction (with no repeated subject and no conjugated verb). When the subjects differ (even if the second subject is "man"), you must use "damit", which creates a standard subordinate clause with the conjugated verb at the end. Crucially, modal verbs of intention ("wollen", "möchten", "sollen") are dropped inside final clauses because purpose already implies intention, whereas "können" (ability) is often kept. For separable verbs, "zu" slides like a zipper between the prefix and stem ("vorzubereiten").',
  tables: [
    {
      title: '১. „um ... zu“ বনাম „damit“ — পূর্ণাঙ্গ তুলনামূলক ছক',
      headers: ['বৈশিষ্ট্য', 'um ... zu + Infinitiv', 'damit + Nebensatz'],
      rows: [
        [
          'কর্তা (Subjekt)',
          'দুই অংশে একই কর্তা (Subjekt A = Subjekt A)',
          'দুই অংশে ভিন্ন কর্তা (Subjekt A ≠ Subjekt B)'
        ],
        [
          'দ্বিতীয় বাক্যে কর্তা থাকে?',
          'না! কর্তা উহ্য থাকে (উদাহরণ: ...um zu lernen)',
          'হ্যাঁ! নতুন কর্তা বসাতেই হবে (...damit du lernst)'
        ],
        [
          'ক্রিয়ার রূপ (Verbform)',
          'zu + Infinitiv (কোনো কনজুগেশন নেই)',
          'Konjugiertes Verb (কর্তা অনুযায়ী শেষে বসে)'
        ],
        [
          'Modalverben (wollen/möchten)',
          'বাদ যাবে! ("können" রাখা যায়: ...lernen zu können)',
          'বাদ যাবে! ("kann/könnte" রাখা যায়: ...verstehen kann)'
        ],
        [
          'নঞর্থক (Negation)',
          'nicht / kein সরাসরি "zu + Infinitiv"-এর আগে বসে',
          'সাধারণ Nebensatz-এর মতো Verb-এর আগে বসে'
        ]
      ]
    },
    {
      title: '২. „zu + Infinitiv“ মাইক্রো-অ্যানাটমি (জিপার বনাম ওয়েল্ডিং)',
      headers: ['ক্রিয়ার ধরন', 'উদাহরণ (Infinitiv)', '„um ... zu“ রূপ', 'ব্যাখ্যা'],
      rows: [
        [
          'সাধারণ ক্রিয়া',
          'arbeiten / lernen',
          'um ... zu arbeiten',
          '"zu" আলাদাভাবে মূল ক্রিয়ার ঠিক আগে বসে।'
        ],
        [
          'বিভাজ্য (Trennbar — জিপার)',
          'anfangen / vorbereiten / teilnehmen',
          'um ... anzufangen / vorzubereiten / teilzunehmen',
          'উপসর্গ ও ক্রিয়ার মাঝে "zu" ঢুকে এক শব্দ হয়!'
        ],
        [
          'অবিভাজ্য (Untrennbar — ওয়েল্ডিং)',
          'verstehen / bestehen / besuchen',
          'um ... zu verstehen / zu bestehen',
          'be-/ver-/er-/ent- ওয়েল্ডিং করা, তাই "zu" বাইরে আগে বসে।'
        ],
        [
          'Modalverb „können“ সহ',
          'sprechen können',
          'um ... sprechen zu können',
          'দুটি ক্রিয়া থাকলে "zu" একদম শেষের Modalverb-এর আগে বসে।'
        ],
        [
          'নঞর্থক (nicht + trennbar)',
          'nicht zu spät ankommen',
          'um nicht zu spät anzukommen',
          '"nicht" বসে এবং বিভাজ্য ক্রিয়ার মাঝে "zu" ঢোকে।'
        ]
      ]
    },
    {
      title: '৩. মোডাল ভার্ব উধাও ও Lesen সিনোনিম রাডার',
      headers: ['A2 (কারণ + ইচ্ছা)', 'B1 (৯০%+ উদ্দেশ্য — Finalsatz)', 'Lesen-এ Noun সিনোনিম'],
      rows: [
        [
          'Ich übe viel, weil ich gut Deutsch sprechen will.',
          'Ich übe viel, um gut Deutsch zu sprechen. ("will" বাদ!)',
          'für gute Deutschkenntnisse'
        ],
        [
          'Ich schreibe langsam, weil du es lesen sollst.',
          'Ich schreibe langsam, damit du es lesen kannst. ("sollst" বাদ!)',
          'für bessere Lesbarkeit'
        ],
        [
          'Ich kaufe ein Buch, weil ich kochen lernen möchte.',
          'Ich kaufe ein Buch, um kochen zu lernen. ("möchte" বাদ!)',
          'ein Buch zum Kochenlernen'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Finalsatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Um শুরুতে)',
          'Um pünktlich anzukommen,',
          'nehme',
          'ich heute den ersten',
          'Zug.'
        ],
        [
          'হ্যাঁ-বোধক (damit শেষে)',
          'Ich',
          'schicke',
          'dir den Code,',
          'damit du ihn testen kannst.'
        ],
        [
          'না-বোধক (um ... nicht zu)',
          'Er',
          'spricht',
          'leise,',
          'um das schlafende Baby nicht zu wecken.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (damit)',
          '∅ (Ja/Nein-Frage)',
          'Öffnest',
          'du das Fenster,',
          'damit frische Luft reinkommt?'
        ],
        [
          'W-প্রশ্ন (um ... zu)',
          'Was',
          'musst',
          'du noch tun,',
          'um das Zertifikat zu erhalten?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. ইংরেজি „for ... to“ মারাত্মক নিষিদ্ধ: বাংলায় "কেনার জন্য" বা ইংরেজিতে "for buying / to buy" শুনে ভুলেও "für ein Auto zu kaufen" বলবে না! জার্মানে "für" শুধু Noun নেয় ("für das Auto"), আর ক্রিয়ার উদ্দেশ্য বোঝাতে সবসময় "um ... zu" বসে!',
    '২. কমা (,) বাধ্যতামূলক: মূল বাক্য ও "um ... zu" বা "damit"-অংশের মাঝে সবসময় কমা বসবে! (বিশেষত "um"-এর ঠিক আগে কমা দিতে শিক্ষার্থীরা ভুলে যায়)।',
    '৩. দুই ক্রিয়ার শেষে "zu"-এর আসন: যদি "um ... zu"-এর ভেতরে মূল ক্রিয়া + "können" থাকে (যেমন: পড়া + পারা), তবে "zu" মাঝখানে না বসে শেষের "können"-এর ঠিক আগে বসবে -> "um das Buch lesen zu können" (ভুলেও "um das Buch zu lesen können" লিখবে না!)।',
    '৪. "Um ... zu" দিয়ে বাক্য শুরু করার জাদু: চিঠি বা প্রেজেন্টেশনে "Um das Problem zu lösen, schlage ich vor..." দিয়ে শুরু করলে Verb-Komma-Verb নিয়মে পুরো প্রথম অংশ Pos 1 হয় এবং কমার পরপরই "schlage" (Pos 2) বসে—এটি পরীক্ষকের চোখে ৯০%+ মানের প্রমাণ দেয়।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (অহেতুক "wollen / möchten / sollen" রেখে দেওয়া): শিক্ষার্থীরা লেখে: "Ich fahre nach Berlin, um dort arbeiten zu wollen." অথবা "Ich gebe dir das Geld, damit du ein Ticket kaufen sollst." কেন ভুল: "um...zu" ও "damit"-এর ভেতরেই ইচ্ছা/উদ্দেশ্য আছে। সঠিক রূপ: "...um dort zu arbeiten." এবং "...damit du ein Ticket kaufst / kaufen kannst."',
    'ভুলের এক্স-রে ২ (ভিন্ন কর্তায় "um ... zu" বসানো): "Ich erkläre es langsam, um du alles verstehst." কেন ভুল: "আমি" আর "তুমি" দুটি আলাদা মানুষ! "um ... zu"-তে কখনোই কর্তা থাকতে পারে না। সঠিক রূপ: "Ich erkläre es langsam, damit du alles verstehst."',
    'ভুলের এক্স-রে ৩ (বিভাজ্য ক্রিয়ার জিপার ভুল): "Ich stehe früh auf, um den Bus nicht zu verpassen und pünktlich zu ankommen." কেন ভুল: "ankommen" বিভাজ্য ক্রিয়া, তাই "zu" ভেতরে ঢুকবে! সঠিক রূপ: "...und pünktlich anzukommen."',
    'ভুলের এক্স-রে ৪ ("damit"-এর সাথে "zu + Infinitiv" মিশিয়ে ফেলা): অনেকেই গুলিয়ে লিখে ফেলে: "...damit das Team besser zu arbeiten." কেন ভুল: "damit"-এ কখনো "zu" বসে না, কনজুগেটেড Verb বসে! সঠিক রূপ: "...damit das Team besser arbeitet."'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Um eine Ausbildung als Fachinformatiker zu beginnen, verbessert Lukas jeden Tag seine Deutschkenntnisse.',
      pronunciationBn: 'উম আইনে আউসবিল্ডুং আল্স ফাখইনফরমাটিকার সু বেগিনেন, ফেয়ারবেসার্ট লুকাস ইয়েডেন টাগ জাইনে ডয়েশকেন্টনিসে।',
      meaningEn: 'In order to start vocational training as an IT specialist, Lukas improves his German skills every day.',
      meaningBn: 'ফাখইনফরমাটিকার (IT) হিসেবে আউসবিল্ডুং শুরু করার জন্য লুকাস প্রতিদিন তার জার্মান ভাষার দক্ষতা উন্নত করছে।',
      kind: 'affirmative',
      noteBn: '"Um ... zu" দিয়ে বাক্য শুরু হয়েছে (পুরোটা Pos 1), তাই কমার পরপরই Verb ("verbessert") Pos 2-এ বসেছে! দুই অংশের কর্তাই Lukas।',
      positionGrid: {
        pos1: 'Um eine Ausbildung ... zu beginnen,',
        pos2: 'verbessert',
        pos3: 'Lukas jeden Tag seine',
        ende: 'Deutschkenntnisse.'
      }
    },
    {
      german: 'Wir treffen uns um neun Uhr im Besprechungsraum, um die neue Präsentation gemeinsam vorzubereiten.',
      pronunciationBn: 'ভিয়ার ট্রেফেন উন্স উম নয়ন উর ইম বেশ্প্রেখুংসরউম, উম ডি নয়ে প্রেজেন্টাটসিওন গেমাইনজাম ফোরসুবেরাইটেন।',
      meaningEn: 'We are meeting at nine oclock in the meeting room to prepare the new presentation together.',
      meaningBn: 'আমরা নয়টায় মিটিং রুমে দেখা করছি, নতুন প্রেজেন্টেশনটি একসাথে প্রস্তুত করার জন্য।',
      kind: 'affirmative',
      noteBn: 'খেয়াল করো: "vorbereiten" একটি বিভাজ্য ক্রিয়া (জিপার ক্রিয়া)! তাই "zu" মাঝখানে ঢুকে এক শব্দ "vorzubereiten" হয়েছে।',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'treffen',
        pos3: 'uns um neun Uhr im Besprechungsraum,',
        ende: 'um die neue Präsentation gemeinsam vorzubereiten.'
      }
    },
    {
      german: 'Der Ausbilder erklärt den Programmcode Schritt für Schritt, damit alle neuen Azubis die Logik verstehen.',
      pronunciationBn: 'ডেয়ার আউসবিল্ডার এয়ারক্লেয়ার্ট ডেন প্রোগ্রামকোড শ্রিট ফ্যুয়ার শ্রিট, ডামিট আলে নয়েইন আজুবিস ডি লজিক ফেয়ারশ্টেয়েন।',
      meaningEn: 'The instructor explains the program code step by step so that all new trainees understand the logic.',
      meaningBn: 'প্রশিক্ষক ধাপে ধাপে প্রোগ্রাম কোডটি বুঝিয়ে দিচ্ছেন, যাতে সব নতুন শিক্ষানবিশ লজিকটি বুঝতে পারে।',
      kind: 'affirmative',
      noteBn: 'ভিন্ন কর্তা ("Der Ausbilder" ≠ "alle neuen Azubis")! তাই "damit" বসেছে এবং "verstehen" plural অনুযায়ী শেষে বসেছে।',
      positionGrid: {
        pos1: 'Der Ausbilder',
        pos2: 'erklärt',
        pos3: 'den Programmcode Schritt für Schritt,',
        ende: 'damit alle neuen Azubis die Logik verstehen.'
      }
    },
    {
      german: 'Damit der Server auch bei vielen gleichzeitigen Besuchern stabil bleibt, optimieren wir heute die Datenbank.',
      pronunciationBn: 'ডামিট ডেয়ার স্যারভার আউখ বাই ফিলেন গ্লাইখসাইটিগেন বেজুখার্ন শ্টাবিল ব্লাইব্ট, অপটিমিয়েরেন ভিয়ার হয়েটে ডি ডাটেনবাঙ্ক।',
      meaningEn: 'So that the server remains stable even with many simultaneous visitors, we are optimizing the database today.',
      meaningBn: 'অনেক ভিজিটর একসাথে এলেও সার্ভার যেন স্থিতিশীল থাকে, সেজন্য আমরা আজ ডেটাবেস অপ্টিমাইজ করছি।',
      kind: 'affirmative',
      noteBn: 'ভিন্ন কর্তা ("der Server" ≠ "wir") এবং "Damit..." বাক্যের শুরুতে (Pos 1) থাকায় কমার পরপরই "optimieren" (Pos 2) এসেছে।',
      positionGrid: {
        pos1: 'Damit der Server ... stabil bleibt,',
        pos2: 'optimieren',
        pos3: 'wir heute die',
        ende: 'Datenbank.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Ich nehme heute Morgen einen früheren Zug, um meinen wichtigen Termin beim Ausländeramt nicht zu verpassen.',
      pronunciationBn: 'ইখ নেমে হয়েটে মরগেন আইনেন ফ্র্যুয়েরেন সুগ, উম মাইনেন ভিখটিগেন টার্মিন বাইম আউসলেন্ডারআম্ট নিখট সু ফেয়ারপাসেন।',
      meaningEn: 'I am taking an earlier train this morning in order not to miss my important appointment at the immigration office.',
      meaningBn: 'আউসল্যান্ডারআম্টের গুরুত্বপূর্ণ অ্যাপয়েন্টমেন্টটি যেন মিস না হয়, সেজন্য আমি আজ সকালে আগের একটি ট্রেন ধরছি।',
      kind: 'negative',
      noteBn: 'নঞর্থক "um ... zu"-তে "nicht" সরাসরি "zu verpassen"-এর আগে বসে। আর "verpassen" অবিভাজ্য (ver-), তাই "zu" আলাদা বসেছে।',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'nehme',
        pos3: 'heute Morgen einen früheren Zug,',
        ende: 'um meinen wichtigen Termin ... nicht zu verpassen.'
      }
    },
    {
      german: 'Man sollte das Passwort regelmäßig ändern, um fremden Personen keinen Zugang zu den Daten zu geben.',
      pronunciationBn: 'মান জোল্টে দাস পাসভর্ট রেগেলমেসিখ এন্ডার্ন, উম ফ্রেমডেন পেয়ারজোনেন কাইনেন সুগাং সু ডেন ডাটেন সু গেবেন।',
      meaningEn: 'One should change the password regularly in order not to give strangers access to the data.',
      meaningBn: 'অপরিচিত ব্যক্তিদের ডেটায় প্রবেশাধিকার না দেওয়ার জন্য নিয়মিত পাসওয়ার্ড পরিবর্তন করা উচিত।',
      kind: 'negative',
      noteBn: 'আইটি সিকিউরিটির চমৎকার B1 বাক্য! "kein Zugang" -> Akkusativ "keinen Zugang ... zu geben"।',
      positionGrid: {
        pos1: 'Man',
        pos2: 'sollte',
        pos3: 'das Passwort regelmäßig',
        ende: 'ändern, um fremden Personen keinen Zugang ... zu geben.'
      }
    },
    {
      german: 'Die Firma speichert alle Dateien automatisch in der Cloud, damit wichtige Projekte nicht verloren gehen.',
      pronunciationBn: 'ডি ফির্মা শ্পাইখার্ট আলে ডাটাইন আউটোমাটিশ ইন ডেয়ার ক্লাউড, ডামিট ভিখটিগে প্রোইয়্যেক্টে নিখট ফেয়ারলোরেন গেয়েন।',
      meaningEn: 'The company automatically saves all files in the cloud so that important projects do not get lost.',
      meaningBn: 'কোম্পানি সব ফাইল স্বয়ংক্রিয়ভাবে ক্লাউডে সংরক্ষণ করে, যাতে গুরুত্বপূর্ণ প্রজেক্টগুলো হারিয়ে না যায়।',
      kind: 'negative',
      noteBn: 'ভিন্ন কর্তা ("Die Firma" ≠ "wichtige Projekte")! "nicht" বসেছে "verloren gehen"-এর আগে।',
      positionGrid: {
        pos1: 'Die Firma',
        pos2: 'speichert',
        pos3: 'alle Dateien automatisch in der Cloud,',
        ende: 'damit wichtige Projekte nicht verloren gehen.'
      }
    },
    {
      german: 'Wir schalten den alten Server heute Nacht noch nicht ab, damit die Kunden morgen früh keine Fehlermeldung bekommen.',
      pronunciationBn: 'ভিয়ার শাল্টেন ডেন আল্টেন স্যারভার হয়েটে নাখট নখ নিখট আব, ডামিট ডি কুন্ডেন মরগেন ফ্র্যু কাইনে ফেলারমেল্ডুং বেকমেন।',
      meaningEn: 'We are not shutting down the old server tonight yet so that the customers do not receive an error message tomorrow morning.',
      meaningBn: 'আমরা আজ রাতে এখনো পুরোনো সার্ভারটি বন্ধ করছি না, যাতে গ্রাহকেরা আগামীকাল সকালে কোনো এরর মেসেজ না পান।',
      kind: 'negative',
      noteBn: 'মূল বাক্যে "noch nicht ab" (বিভাজ্য ক্রিয়া abschalten) এবং "damit"-অংশে "keine Fehlermeldung" ব্যবহৃত হয়েছে।',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'schalten',
        pos3: 'den alten Server heute Nacht noch nicht',
        ende: 'ab, damit die Kunden ... keine Fehlermeldung bekommen.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Lernst du jeden Abend eine Stunde lang, um das Goethe-Zertifikat B1 mit über neunzig Prozent zu bestehen?',
      pronunciationBn: 'ল্যার্নস্ট দু ইয়েডেন আবেন্ট আইনে শ্টুন্ডে লাং, উম দাস গ্যোটে-সের্টিফিকাট বি-আইন্স মিট উবার নয়নসিখ প্রোসেন্ট সু বেশ্টেয়েন?',
      meaningEn: 'Do you study for an hour every evening in order to pass the Goethe-Zertifikat B1 with over ninety percent?',
      meaningBn: 'নব্বই শতাংশের বেশি নম্বর নিয়ে গ্যোটে বি১ সার্টিফিকেট পাস করার জন্য কি তুমি প্রতিদিন সন্ধ্যায় এক ঘণ্টা পড়াশোনা করো?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে "Lernst" শুরুতে বসেছে, আর একই কর্তা ("du") হওয়ায় উদ্দেশ্যে "um ... zu bestehen" এসেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Lernst',
        pos3: 'du jeden Abend eine Stunde lang,',
        ende: 'um das Goethe-Zertifikat B1 ... zu bestehen?'
      }
    },
    {
      german: 'Machst du dieses Praktikum in Berlin, um den deutschen Arbeitsalltag besser kennenzulernen?',
      pronunciationBn: 'মাখস্ট দু ডিজেস প্রাকটিকুম ইন বার্লিন, উম ডেন ডয়েশেন আরবাইটসআল্টাগ বেসার কেনেনসুল্যার্নেন?',
      meaningEn: 'Are you doing this internship in Berlin to get to know everyday working life in Germany better?',
      meaningBn: 'জার্মানির দৈনন্দিন কর্মপরিবেশ আরও ভালোভাবে জানার জন্য কি তুমি বার্লিনে এই ইন্টার্নশিপটি করছ?',
      kind: 'yesNoQuestion',
      noteBn: '"kennenlernen" একটি অত্যন্ত গুরুত্বপূর্ণ B1 বিভাজ্য ক্রিয়া! এর মাঝে "zu" ঢুকে হয় "kennenzulernen"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Machst',
        pos3: 'du dieses Praktikum in Berlin,',
        ende: 'um den deutschen Arbeitsalltag besser kennenzulernen?'
      }
    },
    {
      german: 'Kannst du mir die Datei bitte als PDF schicken, damit ich sie bequem auf meinem Tablet öffnen kann?',
      pronunciationBn: 'কানস্ট দু মিয়ার ডি ডাটাই বিটে আল্স পে-ডে-এফ শিকেন, ডামিট ইখ জি বেকোয়েম আউফ মাইনেম ট্যাবলেট অফনেন কান?',
      meaningEn: 'Can you please send me the file as a PDF so that I can open it conveniently on my tablet?',
      meaningBn: 'তুমি কি অনুগ্রহ করে আমাকে ফাইলটি পিডিএফ হিসেবে পাঠাতে পারবে, যাতে আমি এটি আরামে আমার ট্যাবলেটে খুলতে পারি?',
      kind: 'yesNoQuestion',
      noteBn: 'দুই ভিন্ন কর্তা ("du" ≠ "ich")! "damit"-অংশে সক্ষমতা বোঝাতে "öffnen kann" রাখা হয়েছে—এটি একেবারে স্বাভাবিক ও ভদ্র।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Kannst',
        pos3: 'du mir die Datei bitte als PDF',
        ende: 'schicken, damit ich sie ... öffnen kann?'
      }
    },
    {
      german: 'Habt ihr die Einladungen schon verschickt, damit alle Kollegen ihren Dienstplan rechtzeitig anpassen können?',
      pronunciationBn: 'হাবট ইয়ার ডি আইনলাডুঙ্গেন শোন ফেয়ারশিকট, ডামিট আলে কোলেগেন ইরেন ডিন্সটপ্লান রেখটসাইটিখ আনপাসেন ক্যোনেন?',
      meaningEn: 'Have you already sent out the invitations so that all colleagues can adjust their shift schedules in time?',
      meaningBn: 'তোমরা কি ইতিমধ্যেই আমন্ত্রণগুলো পাঠিয়ে দিয়েছ, যাতে সব সহকর্মী সময়মতো তাদের ডিউটি রুটিন ঠিক করে নিতে পারেন?',
      kind: 'yesNoQuestion',
      noteBn: 'ভিন্ন কর্তা ("ihr" ≠ "alle Kollegen"), তাই "damit" এবং শেষে Infinitiv + Modalverb ("anpassen können")।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Habt',
        pos3: 'ihr die Einladungen schon',
        ende: 'verschicken -> verschickt, damit alle Kollegen ... anpassen können?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Was musst du noch erledigen, um deine Bewerbung für die Ausbildung noch heute abzuschicken?',
      pronunciationBn: 'ভাস মুস্ট দু নখ এয়ারলেডিগেন, উম ডাইনে বেভ্যার্বুং ফ্যুয়ার ডি আউসবিল্ডুং নখ হয়েটে আবসুশিকেন?',
      meaningEn: 'What else do you need to take care of in order to send off your application for the apprenticeship today?',
      meaningBn: 'আজই আউসবিল্ডুংয়ের জন্য তোমার আবেদনপত্রটি পাঠাতে তোমাকে আর কী কী কাজ সম্পন্ন করতে হবে?',
      kind: 'wQuestion',
      noteBn: '"abschicken" বিভাজ্য ক্রিয়া, তাই "um ... zu"-তে এটি হয়েছে "abzuschicken"।',
      positionGrid: {
        pos1: 'Was',
        pos2: 'musst',
        pos3: 'du noch',
        ende: 'erledigen, um deine Bewerbung ... noch heute abzuschicken?'
      }
    },
    {
      german: 'Wie können wir die Anleitung einfacher formulieren, damit auch ältere Kunden jeden Schritt sofort verstehen?',
      pronunciationBn: 'ভি ক্যোনেন ভিয়ার ডি আনলাইটুং আইনফাখার ফর্মুলিয়েরেন, ডামিট আউখ এল্টেরে কুন্ডেন ইয়েডেন শ্রিট জোফর্ট ফেয়ারশ্টেয়েন?',
      meaningEn: 'How can we formulate the instructions more simply so that older customers also understand every step immediately?',
      meaningBn: 'আমরা কীভাবে নির্দেশিকাটি আরও সহজভাবে লিখতে পারি, যাতে বয়স্ক গ্রাহকেরাও প্রতিটি ধাপ সাথে সাথে বুঝতে পারেন?',
      kind: 'wQuestion',
      noteBn: '"wir" বনাম "ältere Kunden" (ভিন্ন কর্তা) -> "damit"-সহ দারুণ একটি প্রোজেক্ট মিটিং প্রশ্ন!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'können',
        pos3: 'wir die Anleitung einfacher',
        ende: 'formulieren, damit auch ältere Kunden ... verstehen?'
      }
    },
    {
      german: 'Welche Unterlagen muss man beim Bürgeramt mitbringen, um den neuen Reisepass problemlos zu beantragen?',
      pronunciationBn: 'ভেল্খে উন্টারলাগেন মুস মান বাইম ব্যুর্গারআম্ট মিটব্রিঙ্গেন, উম ডেন নয়েইন রাইজেপাস প্রবলেমলোস সু বেআনট্রাগেন?',
      meaningEn: 'Which documents does one have to bring to the citizens office in order to apply for the new passport without problems?',
      meaningBn: 'নতুন পাসপোর্টের জন্য ঝামেলাহীনভাবে আবেদন করতে হলে নাগরিক অফিসে কী কী কাগজপত্র সাথে নিয়ে যেতে হয়?',
      kind: 'wQuestion',
      noteBn: 'দুই অংশেই কর্তা "man" (একই কর্তা!), আর "beantragen" অবিভাজ্য (be-) হওয়ায় হয়েছে "zu beantragen"।',
      positionGrid: {
        pos1: 'Welche Unterlagen',
        pos2: 'muss',
        pos3: 'man beim Bürgeramt',
        ende: 'mitbringen, um den neuen Reisepass ... zu beantragen?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k3-01',
      type: 'fillBlank',
      promptBn: 'একই কর্তা ও „zu + Infinitiv“ দেখে সঠিক উদ্দেশ্যবাচক কানেক্টর বসাও:',
      promptDe: 'Ich besuche jeden Tag einen Deutschkurs, ___ meine Aussprache schnell zu verbessern.',
      choices: ['um', 'damit', 'für', 'weil'],
      answer: 'um',
      explanationBn:
        'প্রথম অংশের কর্তা "Ich" এবং দ্বিতীয় অংশেও সেই একই ব্যক্তি নিজের উচ্চারণ উন্নত করবে, সাথে শেষে আছে "zu verbessern" (Infinitiv)। তাই কেবল "um" সঠিক! ("für" কখনো "zu + Infinitiv"-এর সাথে বসে না)।',
      explanationEn:
        'Both parts share the same subject ("Ich") and the second clause ends with "zu verbessern" (Infinitiv). Therefore, "um" is required. ("für" never introduces a "zu + Infinitiv" clause).'
    },
    {
      id: 'ex-b1-k3-02',
      type: 'fillBlank',
      promptBn: 'ভিন্ন কর্তা (Der Lehrer ≠ alle Teilnehmer) দেখে সঠিক শব্দ বেছে নাও:',
      promptDe: 'Der Lehrer wiederholt die Regel noch einmal, ___ auch alle neuen Teilnehmer sie gut verstehen.',
      choices: ['damit', 'um', 'für', 'obwohl'],
      answer: 'damit',
      explanationBn:
        'এখানে দুটি ভিন্ন কর্তা আছে ("Der Lehrer" এবং "alle neuen Teilnehmer") এবং শেষে কনজুগেটেড ক্রিয়া "verstehen" বসেছে। তাই "damit" একমাত্র সঠিক উত্তর।',
      explanationEn:
        'There are two different subjects ("Der Lehrer" vs. "alle neuen Teilnehmer") and a conjugated verb at the end ("verstehen"). Thus, "damit" must be used.'
    },
    {
      id: 'ex-b1-k3-03',
      type: 'fillBlank',
      promptBn: 'জিপার ট্রিক টেস্ট (বিভাজ্য ক্রিয়া „ankommen“): সঠিক রূপ কোনটি?',
      promptDe: 'Wir nehmen heute ein Taxi, um rechtzeitig am Flughafen ___.',
      choices: ['anzukommen', 'zu ankommen', 'ankommen zu', 'angekommen'],
      answer: 'anzukommen',
      explanationBn:
        '"ankommen" একটি বিভাজ্য (trennbares) ক্রিয়া ("an" + "kommen")। তাই "zu" উপসর্গ "an"-এর পরেই মাঝখানে ঢুকে এক শব্দ "anzukommen" তৈরি করে।',
      explanationEn:
        '"ankommen" is a separable verb ("an" + "kommen"), so "zu" inserts itself directly between the prefix and the verb stem to form one word: "anzukommen".'
    },
    {
      id: 'ex-b1-k3-04',
      type: 'fillBlank',
      promptBn: 'ওয়েল্ডিং ট্রিক ও Modalverb লোপ নিয়ম („verstehen“): শূন্যস্থানে কী বসবে?',
      promptDe: 'Er liest jeden Morgen die Nachrichten auf Deutsch, um politische Themen besser ___.',
      choices: ['zu verstehen', 'verstehen zu', 'verstehe zu', 'verstehen zu wollen'],
      answer: 'zu verstehen',
      explanationBn:
        '"verstehen"-এর উপসর্গ "ver-" অবিভাজ্য (ওয়েল্ডিং করা), তাই "zu" আলাদা সামনে বসে ("zu verstehen")। আর "um...zu"-এ "wollen" বসে না!',
      explanationEn:
        '"ver-" is an inseparable prefix, so "zu" stays separate in front of the verb ("zu verstehen"). Furthermore, modal verbs like "wollen" are omitted in final clauses.'
    },
    {
      id: 'ex-b1-k3-05',
      type: 'transform',
      promptBn: 'A2 থেকে ৯০%+ B1 রূপান্তর (Modalverb লোপ নিয়ম!): „weil ... möchte“ যুক্ত বাক্যটিকে „um ... zu“ দিয়ে লেখো:',
      promptDe: 'A2: „Ich spare jeden Monat Geld, weil ich mir bald einen neuen Laptop kaufen möchte.“',
      choices: [
        'Ich spare jeden Monat Geld, um mir bald einen neuen Laptop zu kaufen.',
        'Ich spare jeden Monat Geld, um mir bald einen neuen Laptop kaufen zu möchten.',
        'Ich spare jeden Monat Geld, für mir bald einen neuen Laptop zu kaufen.',
        'Ich spare jeden Monat Geld, damit mir bald einen neuen Laptop zu kaufen.'
      ],
      answer: 'Ich spare jeden Monat Geld, um mir bald einen neuen Laptop zu kaufen.',
      explanationBn:
        '১ম বাক্যে সঠিকভাবে "möchte" বাদ দেওয়া হয়েছে এবং একই কর্তা ("Ich") থাকায় "um ... zu kaufen" ব্যবহৃত হয়েছে। ২য়টিতে "möchten" রেখে ভুল করা হয়েছে, ৩য়টিতে "für", আর ৪র্থটিতে "damit + zu" ভুল!',
      explanationEn:
        'Option 1 correctly drops the redundant modal verb "möchte" and uses "um ... zu kaufen" for the shared subject "Ich".'
    },
    {
      id: 'ex-b1-k3-06',
      type: 'transform',
      promptBn: 'Error X-Ray (ভিন্ন কর্তায় „um...zu“ মারাত্মক ভুল সংশোধন): সঠিক B1 বাক্যটি বেছে নাও:',
      promptDe: 'ভুল বাক্য: „Ich schicke dir den Link, um du das Programm herunterladen kannst.“',
      choices: [
        'Ich schicke dir den Link, damit du das Programm herunterladen kannst.',
        'Ich schicke dir den Link, um das Programm herunterzuladen kannst.',
        'Ich schicke dir den Link, für du das Programm herunterladen kannst.',
        'Ich schicke dir den Link, damit du das Programm herunterzuladen.'
      ],
      answer: 'Ich schicke dir den Link, damit du das Programm herunterladen kannst.',
      explanationBn:
        '"Ich" এবং "du" ভিন্ন কর্তা—তাই "um" নয়, "damit" বসবে! ৪র্থ অপশনে "damit"-এর সাথে "zu"-Infinitiv দিয়ে আরেকটি বড় ভুল করা হয়েছে।',
      explanationEn:
        'Because "Ich" and "du" are different subjects, "damit" must be used instead of "um", followed by a standard subordinate clause ending with the conjugated verb "kannst".'
    },
    {
      id: 'ex-b1-k3-07',
      type: 'transform',
      promptBn: '৯০%+ Schreiben স্টাইল (Vorfeld বুস্টার): „Um ... zu“ দিয়ে বাক্য শুরু করো (কমা ও Verb অবস্থান সাবধান!):',
      promptDe: '„Man braucht eine gute Strategie, um die B1-Prüfung sicher zu bestehen.“',
      choices: [
        'Um die B1-Prüfung sicher zu bestehen, braucht man eine gute Strategie.',
        'Um die B1-Prüfung sicher zu bestehen, man braucht eine gute Strategie.',
        'Um die B1-Prüfung sicher bestehen zu, braucht man eine gute Strategie.',
        'Damit die B1-Prüfung sicher zu bestehen, braucht man eine gute Strategie.'
      ],
      answer: 'Um die B1-Prüfung sicher zu bestehen, braucht man eine gute Strategie.',
      explanationBn:
        '"Um die B1-Prüfung sicher zu bestehen," পুরোটা Pos 1 দখল করায় কমার ঠিক পরেই Verb "braucht" (Pos 2) ও Subject "man" (Pos 3) বসবে।',
      explanationEn:
        'The introductory "Um ... zu" clause occupies Position 1, requiring the finite verb "braucht" immediately after the comma in Position 2.'
    },
    {
      id: 'ex-b1-k3-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে নঞর্থক „um ... nicht zu“-সহ নিখুঁত B1 বাক্য তৈরি করো:',
      promptDe: '„সকালের ট্রেনটি যেন মিস না করি, সেজন্য আমি আমার অ্যালার্ম সেট করছি।“',
      tokens: ['verpassen.', 'stelle', 'um', 'Ich', 'nicht', 'meinen', 'frühen', 'Zug', 'zu', 'Wecker,', 'den'],
      answer: 'Ich stelle meinen Wecker, um den frühen Zug nicht zu verpassen.',
      explanationBn:
        'মূল বাক্য "Ich stelle meinen Wecker," -> কমা -> "um den frühen Zug nicht zu verpassen." ("nicht" ঠিক "zu verpassen"-এর আগে বসেছে)।',
      explanationEn:
        'After the main clause and comma, the purpose clause places "nicht" directly before "zu verpassen" at the end.'
    },
    {
      id: 'ex-b1-k3-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে ভিন্ন কর্তার „damit“-যুক্ত B1 বাক্য তৈরি করো:',
      promptDe: '„আমি এটি আরও একবার বুঝিয়ে দিচ্ছি, যাতে তুমি সবকিছু নিখুঁতভাবে বুঝতে পারো।“',
      tokens: ['du', 'noch', 'alles', 'kannst.', 'Ich', 'einmal,', 'verstehen', 'damit', 'genau', 'erkläre', 'es'],
      answer: 'Ich erkläre es noch einmal, damit du alles genau verstehen kannst.',
      explanationBn:
        '"Ich erkläre es noch einmal," + "damit" + কর্তা "du" + "alles genau" + শেষে "verstehen kannst."।',
      explanationEn:
        'Because the subjects differ ("Ich" vs. "du"), "damit" introduces a subordinate clause ending with the verb cluster "verstehen kannst".'
    },
    {
      id: 'ex-b1-k3-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে বাক্যের শুরুতে „Um ... vorzubereiten“ বসিয়ে ৯০%+ B1 বাক্য তৈরি করো:',
      promptDe: '„নিজেকে ভালোভাবে প্রস্তুত করার জন্য আমি প্রতিদিন তিনটি অনুশীলন সমাধান করি।“',
      tokens: ['ich', 'gut', 'Übungen.', 'Um', 'löse', 'vorzubereiten,', 'mich', 'täglich', 'drei'],
      answer: 'Um mich gut vorzubereiten, löse ich täglich drei Übungen.',
      explanationBn:
        '"Um mich gut vorzubereiten," (Pos 1 — জিপার ক্রিয়া!) -> কমার পরপরই "löse" (Pos 2) -> "ich" (Pos 3) -> "täglich drei Übungen."।',
      explanationEn:
        'The introductory "Um ... vorzubereiten" clause fills Position 1, so the main verb "löse" immediately follows the comma before "ich".'
    }
  ]
}




export const b1Kapitel1_3: GrammarRule[] = [
  b1Kapitel1,
  b1Kapitel2,
  b1Kapitel3
]