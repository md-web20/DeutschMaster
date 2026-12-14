import type { GrammarRule } from '../../../types/grammar'


const b1Kapitel28: GrammarRule = {
  id: 'b1-kap-28-feste-praepositionen-da-wo',
  level: 'B1',
  chapter: 'Kapitel 28',
  category: 'Präpositionen',
  titleDe: 'Verben mit festen Präpositionen & Pronominaladverbien (da- / wo-Wörter)',
  titleBn: 'নির্দিষ্ট প্রিপোজিশনযুক্ত ক্রিয়া এবং da- / wo- শব্দ (মানুষ বনাম বস্তুর গোল্ডেন বিভাজন!)',
  titleEn: 'Verbs with Fixed Prepositions & Pronominal Adverbs (da- / wo- Words)',
  formula:
    '১) বস্তু / বিষয় (Thing / Idea): প্রশ্ন = wo(r) + Präposition (Worauf? Womit?)  ||  উত্তর = da(r) + Präposition (Darauf! Damit!)\n' +
    '২) মানুষ / প্রাণী (Person!): প্রশ্ন = Präposition + wen (Akk.) / wem (Dat.)  ||  উত্তর = Präposition + ihn / sie / ihm / ihnen\n' +
    '৩) Nebensatz / Infinitiv-সেতু: ... da(r) + Präposition, + dass ... (বা ... zu + Infinitiv)  [যেমন: Ich freue mich darauf, dich zu sehen!]',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "একটি ক্রিয়া + একটি অদৃশ্য চুম্বক + মানুষ বনাম বস্তুর সীমান্ত":\n' +
    'বাংলায় আমরা বলি "আমি তোমার জন্য অপেক্ষা করছি", ইংরেজিতে "waiting **for**", আর জার্মানে ক্রিয়াগুলো নিজেদের সাথে একটি **চুম্বক-প্রিপোজিশন** আটকে রাখে—যেমন `warten **auf**` (+ Akk.), `träumen **von**` (+ Dat.), `denken **an**` (+ Akk.)!\n\n' +
    '⚖️ **গোল্ডেন বিভাজন: প্রশ্ন বা উত্তর দেওয়ার আগে দেখো—ওটা কি "বস্তু/ঘটনা", নাকি "মানুষ"?**\n' +
    '১) **যদি বস্তু বা ঘটনা হয় (Thing / Topic):** প্রিপোজিশনের সামনে **`wo-`** (প্রশ্ন) আর **`da-`** (উত্তর) জুড়ে দাও!\n' +
    '   • **স্বরবর্ণ ব্রিজ (`-r-`):** প্রিপোজিশনটি যদি স্বরবর্ণ (`a, e, i, o, u`) দিয়ে শুরু হয় (`an, auf, aus, in, über, um`), তবে মাঝখানে উচ্চারণের জন্য একটি **`r`** বসাও (`wo-r-auf = worauf`, `da-r-über = darüber`, `da-r-an = daran`)! ব্যঞ্জনবর্ণ (`mit, von, für, bei, vor`) হলে কোনো `r` নেই (`womit, damit, wofür, dafür, wovon, davon`)!\n' +
    '   • উদাহরণ: "**Worauf** wartest du?" — "Auf den Bus. / Ich warte schon lange **darauf**."\n' +
    '২) **যদি মানুষ হয় (Person!):** 🚫 এখানে ভুলেও `wo-` বা `da-` ব্যবহার করবে না!\n' +
    '   • প্রশ্ন: **প্রিপোজিশন + `wen` (Akkusativ) অথবা `wem` (Dativ)** -> "**Auf wen** wartest du?" / "**Mit wem** sprichst du?"\n' +
    '   • উত্তর: **প্রিপোজিশন + সর্বনাম (`ihn, sie, ihm, ihr, ihnen`)** -> "Auf meine Schwester / **Auf sie**!" (কখনোই `darauf` নয়!)\n\n' +
    '🌉 **B1 Schreiben & Sprechen-এর #১ সুপারপাওয়ার — `da(r)-` যখন পুরো বাক্যকে (`dass / zu + Infinitiv`) টেনে আনে!**\n' +
    'যখন কোনো ক্রিয়ার পর একটি আস্ত `dass`-বাক্য বা `zu + Infinitiv` আসে, তখন জার্মানরা প্রিপোজিশনটিকে ভুলে যায় না—তারা সেটিকে **`darauf / darüber / dafür / daran / davon`** বানিয়ে কমার ঠিক আগে বসিয়ে দেয়!\n' +
    '   • `sich freuen auf` (ভবিষ্যৎ) -> "Ich freue mich **darauf**, bald in Berlin zu arbeiten."\n' +
    '   • `sich freuen über` (বর্তমান/অতীত) -> "Ich freue mich **darüber**, dass du bestanden hast."\n' +
    '   • `danken für` -> "Ich danke Ihnen **dafür**, dass Sie mir geholfen haben."\n' +
    '   • `denken an` -> "Denkst du **daran**, das Fenster zu schließen?"\n' +
    '   • *(দ্রুত টিপস: এই `da-` শব্দটি ছাড়া শুধু `dass` বা `zu` লিখলে অনেক পরীক্ষক B1-এ এটিকে অপূর্ণ ব্যাকরণ ধরেন!)*\n\n' +
    '⚠️ **দৈনন্দিন কথা বনাম প্রমিত লেখা (`Worüber` vs `Über was`):**\n' +
    'কথ্য জার্মানে কেউ কেউ `Über was?` বা `Für was?` বললেও Goethe B1 পরীক্ষায় সবসময় প্রমিত **`Worüber?`**, **`Wofür?`**, **`Woran?`** ব্যবহার করবে!\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Ich warte auf den Zug. Ich denke oft an das Projekt. Danke für Ihre Hilfe."\n' +
    '• B1 (৯০%+ Elite): "Ich danke Ihnen herzlich dafür, dass Sie mir so schnell geholfen haben. Darüber freue ich mich sehr, und ich bereite mich schon intensiv darauf vor, nächste Woche anzufangen."',
  explanationEn:
    'Many German verbs lock onto a fixed preposition with a fixed case (e.g., "warten auf + Akk.", "träumen von + Dat.", "teilnehmen an + Dat."). To ask about or refer back to THINGS, ideas, or whole clauses, combine "wo(r)-" (questions) and "da(r)-" (answers/references)—inserting "-r-" whenever the preposition begins with a vowel ("worauf", "darüber", "daran", vs. "womit", "dafür"). NEVER use "wo-" or "da-" for PEOPLE; instead use "preposition + wen/wem" ("Auf wen?", "Mit wem?") and "preposition + personal pronoun" ("auf ihn", "mit ihr"). Crucially, "da(r)-" words also serve as forward-pointing placeholders before "dass" and "zu + Infinitiv" clauses ("Ich danke Ihnen dafür, dass...", "Ich freue mich darauf, dich zu sehen").',
  tables: [
    {
      title: '১. মানুষ (Person) বনাম বস্তু/ঘটনা (Sache) — গোল্ডেন বিভাজন ছক',
      headers: ['উদ্দেশ্য', 'বস্তু / বিষয় / ঘটনা (Sache)', 'মানুষ / জীবিত প্রাণী (Person!)'],
      rows: [
        [
          'প্রশ্ন (Frage)',
          'Worauf wartest du? / Womit fährst du?',
          'Auf wen wartest du? / Mit wem fährst du?'
        ],
        [
          'উত্তর (Antwort)',
          'Auf den Bus -> Darauf warte ich.',
          'Auf meinen Bruder -> Auf ihn warte ich. (❌ Darauf!)'
        ],
        [
          'পরোক্ষ প্রশ্ন (Nebensatz)',
          'Ich weiß nicht, worauf er wartet.',
          'Ich weiß nicht, auf wen er wartet.'
        ],
        [
          'বাক্য-সেতু (dass / zu + Inf.)',
          'Ich freue mich darauf, dich zu sehen.',
          '— (মানুষের বেলায় শুধু সর্বনাম বসে)'
        ]
      ]
    },
    {
      title: '২. Goethe B1-এর ২৫টি অপরিহার্য Verb + Präposition জুটি (অর্থ ও কেসসহ)',
      headers: ['প্রিপোজিশন + কেস', 'গুরুত্বপূর্ণ B1 ক্রিয়াসমূহ (বাংলা অর্থসহ)'],
      rows: [
        [
          'auf (+ Akkusativ)',
          'warten auf (অপেক্ষা), sich freuen auf (ভবিষ্যতের আনন্দ), achten auf (খেয়াল রাখা), antworten auf (উত্তর দেওয়া), sich vorbereiten auf (প্রস্তুতি নেওয়া), sich konzentrieren auf (মনোযোগ দেওয়া)'
        ],
        [
          'über (+ Akkusativ)',
          'sprechen/diskutieren über (কথা বলা), sich freuen über (বর্তমান/অতীত আনন্দ), sich ärgern über (রাগ করা), sich beschweren über (অভিযোগ), nachdenken über (চিন্তা করা), sich informieren über (তথ্য নেওয়া)'
        ],
        [
          'für (+ Akkusativ)',
          'sich interessieren für (আগ্রহ), danken für (ধন্যবাদ), sich entscheiden für (সিদ্ধান্ত নেওয়া), sorgen für (যত্ন/ব্যবস্থা নেওয়া)'
        ],
        [
          'an (+ Akk. vs Dat.)',
          'Akk: denken an (ভাবা), sich erinnern an (মনে করা), glauben an (বিশ্বাস করা), sich gewöhnen an (অভ্যস্ত হওয়া)  ||  Dat: teilnehmen an (অংশ নেওয়া), arbeiten an (কাজ করা), liegen an (কারণ হওয়া)'
        ],
        [
          'um (+ Akkusativ)',
          'sich bewerben um (আবেদন করা), bitten um (অনুরোধ করা), sich kümmern um (দেখভাল করা), es geht um (বিষয়টি হলো)'
        ],
        [
          'von / mit / vor (+ Dat.)',
          'träumen von (স্বপ্ন দেখা), erzählen von (বলা), abhängen von (নির্ভর করা) | sprechen mit, beginnen/aufhören mit, zufrieden sein mit | Angst haben vor, warnen vor'
        ]
      ]
    },
    {
      title: '৩. „-r-“ সেতু নিয়ম (স্বরবর্ণ vs ব্যঞ্জনবর্ণ)',
      headers: ['শুরুর অক্ষর', 'প্রশ্ন (wo-)', 'উত্তর (da-)'],
      rows: [
        ['স্বরবর্ণ (an, auf, aus, in, über, um)', 'woran, worauf, woraus, worin, worüber, worum', 'daran, darauf, daraus, darin, darüber, darum'],
        ['ব্যঞ্জনবর্ণ (bei, für, mit, nach, von, vor, zu)', 'wobei, wofür, womit, wonach, wovon, wovor, wozu', 'dabei, dafür, damit, danach, davon, davor, dazu']
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Infinitiv / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (darauf + zu Inf.)',
          'Ich',
          'freue',
          'mich schon sehr darauf,',
          'bald in Deutschland eine Ausbildung zu machen.'
        ],
        [
          'হ্যাঁ-বোধক (Darüber Inversion)',
          'Darüber',
          'hat',
          'sich unser Teamleiter gestern wirklich sehr',
          'gefreut.'
        ],
        [
          'না-বোধক (nicht daran + zu)',
          'Bei dem Stress',
          'habe',
          'ich gestern leider nicht daran',
          'gedacht, die Datei zu speichern.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (davon + zu)',
          '∅ (Ja/Nein-Frage)',
          'Träumst',
          'du manchmal davon,',
          'später dein eigenes IT-Unternehmen zu gründen?'
        ],
        [
          'W-প্রশ্ন (Auf wen vs Worauf)',
          'Auf wen',
          'wartest',
          'du denn hier draußen in der Kälte schon seit einer halben',
          'Stunde?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. মানুষ = `wen/wem` ও `ihn/ihm`; বস্তু = `wo(r)-` ও `da(r)-`! কখনোই মানুষের জন্য `Worauf?` বা `Darauf` বলবে না!',
    '২. কমা-পূর্ববর্তী `da(r)-` প্লেসহোল্ডার: যখন `warten auf`, `sich freuen auf/über`, `danken für`, `denken an`, `träumen von`-এর পরে `dass` বা `zu + Infinitiv` বসে, তখন মূল বাক্যের শেষে কমার ঠিক আগে `darauf / darüber / dafür / daran / davon` বসাও ("Ich danke Ihnen **dafür**, dass...")!',
    '৩. `da(r)-` যখন Pos 1 নেয় তখন Inversion: "Wir haben gewonnen. **Darüber** **freuen wir** uns." (কিন্তু `damit` যখন "যাতে" হিসেবে Nebensatz বানায় তখন Verb শেষে যায়—প্রসঙ্গ দেখে পার্থক্য বুঝে নেবে!)।',
    '৪. `sich freuen auf` (ভবিষ্যতের অপেক্ষা) vs `sich freuen über` (বর্তমান বা অতীতের প্রাপ্তি)—তাই পরীক্ষার পাসের পর বলবে **"Ich freue mich darüber"** (`darauf` নয়!)।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (মানুষের জন্য `wo-` বা `da-` ব্যবহার): শিক্ষার্থীরা ইংরেজির মতো লেখে: ❌ "Worauf wartest du? — Auf meinen Bruder, ich warte schon lange **darauf**." সঠিক রূপ: ✅ "**Auf wen** wartest du? — Auf meinen Bruder, ich warte schon lange **auf ihn**."',
    'ভুলের এক্স-রে ২ (`-r-` সেতু ভুলে যাওয়া বা অকারণে `-r-` দেওয়া): ❌ "Woauf wartest du?" / ❌ "Darmit arbeite ich." সঠিক রূপ: ✅ "**Worauf** wartest du?" (`auf` স্বরবর্ণ তাই `r`!) এবং ✅ "**Damit** arbeite ich." (`mit` ব্যঞ্জনবর্ণ তাই `r` নেই!)।',
    'ভুলের এক্স-রে ৩ (`dass`-এর আগে `darauf / dafür / darüber` বাদ দেওয়া): চিঠিতে লেখা হয়: ❌ "Ich danke Ihnen, dass Sie schnell geantwortet haben." (প্রমিত B1 লেখায় `dafür` থাকা উচিত!)। সঠিক রূপ: ✅ "Ich danke Ihnen **dafür**, dass Sie schnell geantwortet haben."',
    'ভুলের এক্স-রে ৪ (`an` ও `auf` কেস ভুল): `warten auf` ও `denken an` নেয় **Akkusativ** (`Auf wen?`, `An wen?`), কিন্তু `teilnehmen an` ও `sprechen mit` নেয় **Dativ** (`An wem?` -> বিরল, সাধারণত `Woran?` ও `Mit wem?`)!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Ich freue mich schon sehr darauf, ab nächstem Herbst in Deutschland eine IT-Ausbildung zu machen.',
      pronunciationBn: 'ইখ ফ্রয়ে মিখ শোন জেয়ার ডারাউফ, আব নেখ্সটেম হ্যার্বস্ট ইন ডয়েশলান্ড আইনে আই-টি-আউসবিল্ডুং সু মাখেন।',
      meaningEn: 'I am already looking forward very much to doing an IT apprenticeship in Germany starting next autumn.',
      meaningBn: 'আগামী শরৎকাল থেকে জার্মানিতে একটি আইটি আউসবিল্ডুং করার জন্য আমি ইতিমধ্যেই ভীষণভাবে উন্মুখ হয়ে আছি।',
      kind: 'affirmative',
      noteBn: 'ভবিষ্যতের প্রত্যাশা বলে `sich freuen auf` -> "darauf," + "zu machen" (প্লেসহোল্ডার হিসেবে `darauf` বসেছে)!',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'freue',
        pos3: 'mich schon sehr darauf,',
        ende: 'ab nächstem Herbst in Deutschland eine IT-Ausbildung zu machen.'
      }
    },
    {
      german: 'Unser Teamleiter hat sich gestern sehr darüber gefreut, dass alle Teilnehmer die Prüfung bestanden haben.',
      pronunciationBn: 'উনজার টিমলাইটার হাট জিখ গেস্টার্ন জেয়ার ডারুবার গেফ্রয়ট, দাস আলে টাইলনেমার ডি প্রুফুং বেশ্টান্ডেন হাবেন।',
      meaningEn: 'Our team leader was very happy yesterday that all participants passed the exam.',
      meaningBn: 'গতকাল আমাদের টিম লিডার এ বিষয়ে খুব খুশি হয়েছিলেন যে সব অংশগ্রহণকারীই পরীক্ষায় পাস করেছেন।',
      kind: 'affirmative',
      noteBn: 'অতীতে ঘটা কোনো ফলাফলে আনন্দ বলে `sich freuen über` -> **"darüber, dass..."**!',
      positionGrid: {
        pos1: 'Unser Teamleiter',
        pos2: 'hat',
        pos3: 'sich gestern sehr darüber',
        ende: 'gefreut, dass alle Teilnehmer die Prüfung bestanden haben.'
      }
    },
    {
      german: 'Ich danke meinem Kollegen herzlich dafür, dass er mir geholfen hat, und gehe heute Mittag mit ihm essen.',
      pronunciationBn: 'ইখ ডাঙ্কে মাইনেম কোলেগেন হ্যার্টসলিখ ডাফ্যুয়ার, দাস এয়ার মিয়ার গেহোলফেন হাট, উন্ড গেয়ে হয়েটে মিটাগ মিট ইম এসেন।',
      meaningEn: 'I sincerely thank my colleague for helping me, and I am going out to eat with him at noon today.',
      meaningBn: 'আমাকে সাহায্য করার জন্য আমি আমার সহকর্মীকে আন্তরিকভাবে ধন্যবাদ জানাই, এবং আজ দুপুরে তাঁর সাথে খেতে যাচ্ছি।',
      kind: 'affirmative',
      noteBn: 'দুটিই একসাথে দেখো: সাহায্যের ঘটনার জন্য **"dafür, dass..."** আর ব্যক্তি সহকর্মীর জন্য **"mit ihm"** (`damit` নয়!)।',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'danke',
        pos3: 'meinem Kollegen herzlich dafür,',
        ende: 'dass er mir geholfen hat, und gehe ... mit ihm essen.'
      }
    },
    {
      german: 'Der neue Chef hat viel internationale Erfahrung; davon kann das gesamte Team im Alltag enorm profitieren.',
      pronunciationBn: 'ডেয়ার নয়ে শেফ হাট ফিল ইন্ট্যারনাটসিওনালে এয়ারফারুং; ডাফন কান দাস গেজাম্টে টিম ইম আল্টাগ এনর্ম প্রফিটিরেন।',
      meaningEn: 'The new boss has a lot of international experience; the entire team can benefit enormously from that in everyday work.',
      meaningBn: 'নতুন বসের অনেক আন্তর্জাতিক অভিজ্ঞতা রয়েছে; পুরো টিম দৈনন্দিন কাজে তা থেকে বিশালভাবে উপকৃত হতে পারে।',
      kind: 'affirmative',
      noteBn: '"profitieren von" + অভিজ্ঞতা (বস্তু/বিষয়) -> **"davon"** (Pos 1, তাই Inversion: "kann das gesamte Team")!',
      positionGrid: {
        pos1: 'Der neue Chef ...; davon',
        pos2: 'kann',
        pos3: 'das gesamte Team im Alltag enorm',
        ende: 'profitieren.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Bei dem ganzen Stress im Büro habe ich gestern leider nicht daran gedacht, die wichtige Datei zu speichern.',
      pronunciationBn: 'বাই ডেম গান্সেন শ্ট্রেস ইম ব্যুরো হাবে ইখ গেস্টার্ন লাইডার নিখট ডারান গেডাখট, ডি ভিখটিগে ডাটাই সু শ্পাইখার্ন।',
      meaningEn: 'With all the stress in the office, I unfortunately did not think of saving the important file yesterday.',
      meaningBn: 'অফিসের এত চাপের মধ্যে গতকাল আমি দুর্ভাগ্যবশত গুরুত্বপূর্ণ ফাইলটি সেভ করার কথা মনে রাখিনি।',
      kind: 'negative',
      noteBn: '"denken an" -> **"nicht daran gedacht, ... zu speichern."** (`nicht` ঠিক `daran`-এর আগে বসেছে)!',
      positionGrid: {
        pos1: 'Bei dem ganzen Stress im Büro',
        pos2: 'habe',
        pos3: 'ich gestern leider nicht daran',
        ende: 'gedacht, die wichtige Datei zu speichern.'
      }
    },
    {
      german: 'Es gibt leider noch keine feste Antwort vom Amt, aber wir können nicht noch länger darauf warten.',
      pronunciationBn: 'এস গিব্ট লাইডার নখ কাইনে ফেস্টে আন্টভর্ট ফম আম্ট, আবার ভিয়ার ক্যোনেন নিখট নখ লেঙ্গার ডারাউফ ভার্টেন।',
      meaningEn: 'Unfortunately, there is still no definite answer from the office, but we cannot wait any longer for it.',
      meaningBn: 'অফিস থেকে এখনো কোনো নির্দিষ্ট উত্তর আসেনি, কিন্তু আমরা এর জন্য আর বেশি অপেক্ষা করতে পারছি না।',
      kind: 'negative',
      noteBn: '"keine feste Antwort" (বিষয়) তাই "warten auf" -> **"darauf"**!',
      positionGrid: {
        pos1: 'Es gibt ... Antwort, aber wir',
        pos2: 'können',
        pos3: 'nicht noch länger darauf',
        ende: 'warten.'
      }
    },
    {
      german: 'Früher wollte ich unbedingt weit reisen, aber heute träume ich nicht mehr davon, fern von meiner Familie zu leben.',
      pronunciationBn: 'ফ্র্যুয়ের ভোল্টে ইখ উনবেডিংট ভাইট রাইজেন, আবার হয়েটে ট্রয়মে ইখ নিখট মেয়ার ডাফন, ফ্যার্ন ফন মাইনার ফামিলিয়ে সু লেবেন।',
      meaningEn: 'In the past I definitely wanted to travel far, but today I no longer dream of living far away from my family.',
      meaningBn: 'আগে আমি অবশ্যই অনেক দূরে ঘুরতে চাইতাম, কিন্তু আজকাল আমি পরিবারের থেকে দূরে বসবাস করার স্বপ্ন আর দেখি না।',
      kind: 'negative',
      noteBn: '"träumen von" -> **"nicht mehr davon, ... zu leben."**!',
      positionGrid: {
        pos1: 'Früher ..., aber heute',
        pos2: 'träume',
        pos3: 'ich nicht mehr davon,',
        ende: 'fern von meiner Familie zu leben.'
      }
    },
    {
      german: 'Ich erinnere mich gut an meine Schulzeit, aber an den sehr strengen Mathelehrer von damals erinnere ich mich nicht gern.',
      pronunciationBn: 'ইখ এয়ারইনেরে মিখ গুট আন মাইনে শুলসাইট, আবার আন ডেন জেয়ার শ্ট্রেঙ্গেন মাটেলেয়ারার ফন ডামাল্স এয়ারইনেরে ইখ মিখ নিখট গ্যার্ন।',
      meaningEn: 'I remember my school days well, but I do not gladly remember the very strict math teacher from back then.',
      meaningBn: 'আমি আমার স্কুলজীবনের কথা ভালোই মনে রাখি, কিন্তু সেই সময়ের খুব কড়া গণিত শিক্ষকের কথা আমি আনন্দের সাথে মনে করি না।',
      kind: 'negative',
      noteBn: 'মানুষ ("den sehr strengen Mathelehrer") বলে এখানে "daran" ব্যবহার না করে "an den ... Mathelehrer" রাখা হয়েছে!',
      positionGrid: {
        pos1: '..., aber an den sehr strengen Mathelehrer von damals',
        pos2: 'erinnere',
        pos3: 'ich mich nicht',
        ende: 'gern.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Freust du dich eigentlich schon darauf, bald deine neuen Kollegen im Betrieb persönlich kennenzulernen?',
      pronunciationBn: 'ফ্রয়স্ট দু ডিখ আইগেন্টলিখ শোন ডারাউফ, বাল্ড ডাইনে নয়েইন কোলেগেন ইম বেট্রিব পেয়ারজ্যোনলিখ কেনেনসুল্যার্নেন?',
      meaningEn: 'Are you actually already looking forward to getting to know your new colleagues at the company in person soon?',
      meaningBn: 'শীঘ্রই কোম্পানিতে তোমার নতুন সহকর্মীদের সাথে সরাসরি পরিচিত হওয়ার জন্য তুমি কি ইতিমধ্যেই উচ্ছ্বসিত?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নেও ভবিষ্যতের কাজ `zu + Infinitiv`-এর আগে প্লেসহোল্ডার **"darauf,"** বসেছে!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Freust',
        pos3: 'du dich eigentlich schon darauf,',
        ende: 'bald deine neuen Kollegen persönlich kennenzulernen?'
      }
    },
    {
      german: 'Denkst du manchmal an deine alten Schulfreunde aus der Heimat und telefonierst du noch regelmäßig mit ihnen?',
      pronunciationBn: 'ডেঙ্কস্ট দু মান্খমাল আন ডাইনে আল্টেন শুলফ্রয়ন্ডে আউস ডেয়ার হাইমাট উন্ড টেলিফোনিয়ার্স্ট দু নখ রেগেলমেসিখ মিট ইনেন?',
      meaningEn: 'Do you sometimes think of your old school friends from your hometown, and do you still call them regularly?',
      meaningBn: 'তুমি কি মাঝে মাঝে দেশের পুরোনো স্কুলবন্ধুদের কথা ভাবো, আর এখনো কি নিয়মিত তাদের সাথে ফোনে কথা বলো?',
      kind: 'yesNoQuestion',
      noteBn: 'মানুষ (বন্ধু) হওয়ায় "telefonieren mit" দিয়ে **"mit ihnen"** বসেছে—কখনোই `damit` নয়!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Denkst',
        pos3: 'du manchmal an deine Schulfreunde und telefonierst du regelmäßig',
        ende: 'mit ihnen?'
      }
    },
    {
      german: 'Nimmst du morgen auch am Workshop teil, oder hast du dich diesmal noch nicht dafür angemeldet?',
      pronunciationBn: 'নিমস্ট দু মরগেন আউখ আম ওয়ার্কশপ টাইল, ওডার হাস্ট দু ডিখ ডিসমাল নখ নিখট ডাফ্যুয়ার আনগেমেল্ডেট?',
      meaningEn: 'Are you also taking part in the workshop tomorrow, or have you not yet registered for it this time?',
      meaningBn: 'তুমি কি আগামীকাল ওয়ার্কশপে অংশ নিচ্ছ, নাকি এবার এখনো এটির জন্য নিবন্ধন করোনি?',
      kind: 'yesNoQuestion',
      noteBn: '"sich anmelden für" + বস্তু (Workshop) -> **"dafür angemeldet"**!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Nimmst',
        pos3: 'du morgen auch am Workshop teil, oder hast du dich noch nicht dafür',
        ende: 'angemeldet?'
      }
    },
    {
      german: 'Träumst du manchmal davon, später einmal dein eigenes kleines IT-Unternehmen in Deutschland zu gründen?',
      pronunciationBn: 'ট্রয়মস্ট দু মান্খমাল ডাফন, শ্পেটার আইনমাল ডাইন আইগেনেস ক্লাইনেস আই-টি-উন্টারনেমেন ইন ডয়েশলান্ড সু গ্র্যুন্ডেন?',
      meaningEn: 'Do you sometimes dream of founding your own small IT company in Germany one day?',
      meaningBn: 'তুমি কি মাঝে মাঝে ভবিষ্যতে কোনো একসময় জার্মানিতে নিজের একটি ছোট আইটি কোম্পানি প্রতিষ্ঠা করার স্বপ্ন দেখো?',
      kind: 'yesNoQuestion',
      noteBn: '"träumen von" -> প্রশ্ন "Träumst du ... **davon**, ... zu gründen?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Träumst',
        pos3: 'du manchmal davon,',
        ende: 'später dein eigenes IT-Unternehmen zu gründen?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Worauf müssen wir bei der Vorbereitung der mündlichen B1-Prüfung eigentlich ganz besonders achten?',
      pronunciationBn: 'ভোরাউফ ম্যুসেন ভিয়ার বাই ডেয়ার ফোরবেরাইটুং ডেয়ার ম্যুন্ডলিখেন বি-আইন্স-প্রুফুং আইগেন্টলিখ গান্স বেজন্ডার্স আখটেন?',
      meaningEn: 'What do we actually need to pay very special attention to when preparing for the oral B1 exam?',
      meaningBn: 'মৌখিক বি১ পরীক্ষার প্রস্তুতির সময় আমাদের আসলে কোন বিষয়ের প্রতি বিশেষভাবে মনোযোগ দেওয়া উচিত?',
      kind: 'wQuestion',
      noteBn: '"achten auf" + বিষয় -> প্রশ্নটি হলো **"Worauf?"** (`auf` স্বরবর্ণ বলে মাঝখানে `-r-`)!',
      positionGrid: {
        pos1: 'Worauf',
        pos2: 'müssen',
        pos3: 'wir bei der Vorbereitung ... ganz besonders',
        ende: 'achten?'
      }
    },
    {
      german: 'Auf wen wartest du denn hier draußen in der Kälte schon seit fast einer halben Stunde?',
      pronunciationBn: 'আউফ ভেন ভার্টেস্ট দু ডেন হিয়ার ড্রাউসেন ইন ডেয়ার কেল্টে শোন জাইট ফাস্ট আইনার হাল্বেন শ্টুন্ডে?',
      meaningEn: 'Who are you waiting for out here in the cold for almost half an hour already?',
      meaningBn: 'এখানে বাইরে ঠান্ডার মধ্যে তুমি প্রায় আধা ঘণ্টা ধরে কার জন্য অপেক্ষা করছ?',
      kind: 'wQuestion',
      noteBn: 'মানুষ সম্পর্কে প্রশ্ন! `warten auf (+ Akk.)` + মানুষ -> **"Auf wen?"** (কখনোই `Worauf` নয়!)।',
      positionGrid: {
        pos1: 'Auf wen',
        pos2: 'wartest',
        pos3: 'du denn hier draußen in der Kälte schon seit einer halben',
        ende: 'Stunde?'
      }
    },
    {
      german: 'Womit beschäftigst du dich in deinem aktuellen Projekt, und worüber habt ihr heute im Meeting diskutiert?',
      pronunciationBn: 'ভোমিট বেশেফটিগস্ট দু ডিখ ইন ডাইনেম আকটুয়েলেন প্রোইয়্যেক্ট, উন্ড ভোরুবার হাবট ইয়ার হয়েটে ইম মিটিং ডিস্কুটিয়ার্ট?',
      meaningEn: 'What are you working on in your current project, and what did you discuss in the meeting today?',
      meaningBn: 'তোমার বর্তমান প্রজেক্টে তুমি কী নিয়ে কাজ করছ, আর আজ মিটিংয়ে তোমরা কী নিয়ে আলোচনা করেছ?',
      kind: 'wQuestion',
      noteBn: 'একই প্রশ্নে দুটির তুলনা: `mit` ব্যঞ্জনবর্ণ বলে **"Womit"** (`r` নেই), আর `über` স্বরবর্ণ বলে **"worüber"** (`r` আছে!)।',
      positionGrid: {
        pos1: 'Womit',
        pos2: 'beschäftigst',
        pos3: 'du dich im Projekt, und worüber habt ihr heute',
        ende: 'diskutiert?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k28-01',
      type: 'fillBlank',
      promptBn: 'বস্তু/বিষয় নিয়ে প্রশ্ন („warten auf“ -> উত্তর হলো „die Antwort“): সঠিক প্রশ্নবোধক শব্দ বেছে নাও:',
      promptDe: '___ wartest du denn so ungeduldig? — Auf die wichtige Antwort der Firma!',
      choices: ['Worauf', 'Auf wen', 'Wofür', 'Darauf'],
      answer: 'Worauf',
      explanationBn:
        '"die wichtige Antwort" একটি বিষয় (মানুষ নয়!), আর ক্রিয়াটি হলো `warten auf` (`auf` স্বরবর্ণ দিয়ে শুরু) -> তাই প্রশ্ন হবে **"Worauf"**!',
      explanationEn:
        '"die Antwort" is a thing, not a person, and "warten auf" begins with a vowel ("auf"), so the question word is "Worauf".'
    },
    {
      id: 'ex-b1-k28-02',
      type: 'fillBlank',
      promptBn: '⚠️ মানুষ নিয়ে প্রশ্ন („Auf meine Schwester“!): শূন্যস্থানে কী বসবে?',
      promptDe: '___ wartest du hier vor dem Kino? — Auf meine jüngere Schwester!',
      choices: ['Auf wen', 'Worauf', 'Auf was', 'Auf wem'],
      answer: 'Auf wen',
      explanationBn:
        'উত্তরটি হলো একজন মানুষ ("meine jüngere Schwester"), আর `warten auf` নেয় **Akkusativ**! তাই মানুষের জন্য প্রশ্ন হবে **"Auf wen"** (`Worauf` বা `Auf wem` নয়)!',
      explanationEn:
        'When asking about a person with an accusative preposition ("warten auf"), never use "worauf"—use "Auf wen".'
    },
    {
      id: 'ex-b1-k28-03',
      type: 'fillBlank',
      promptBn: '„sich freuen auf“ (ভবিষ্যৎ) নাকি „sich freuen über“ (ঘটে যাওয়া)? „dass du bestanden hast“ দেখো:',
      promptDe: 'Ich freue mich wirklich sehr ___, dass du deine B1-Prüfung bestanden hast!',
      choices: ['darüber', 'darauf', 'dafür', 'davon'],
      answer: 'darüber',
      explanationBn:
        'পরীক্ষা ইতিমধ্যেই পাস হয়ে গেছে! বর্তমান বা অতীতের কোনো ভালো ঘটনায় আনন্দ প্রকাশ করতে `sich freuen über` বসে -> তাই **"darüber"**!',
      explanationEn:
        'Passing the exam has already happened; being happy about a present/past fact takes "sich freuen über" -> "darüber".'
    },
    {
      id: 'ex-b1-k28-04',
      type: 'fillBlank',
      promptBn: 'মানুষকে নির্দেশ করতে উত্তর („sprechen mit“ + „der neue Chef“): শূন্যস্থানে কী বসবে?',
      promptDe: 'Kennst du unseren neuen Chef schon? — Ja, ich habe heute Morgen schon ___ gesprochen.',
      choices: ['mit ihm', 'damit', 'mit ihn', 'dabei'],
      answer: 'mit ihm',
      explanationBn:
        '"der neue Chef" একজন মানুষ! তাই `damit` নয়, বরং `mit` (+ Dativ) + সর্বনাম = **"mit ihm"** বসবে!',
      explanationEn:
        'Because "der neue Chef" is a person, never use "damit"; "mit" takes the dative personal pronoun "mit ihm".'
    },
    {
      id: 'ex-b1-k28-05',
      type: 'transform',
      promptBn: 'Error X-Ray (মানুষের বেলায় „Worauf“ এবং „damit“ ব্যবহারের মারাত্মক ভুল!): সঠিক সংলাপটি বেছে নাও:',
      promptDe: 'ভুল বাক্য: „Worauf wartest du? — Auf meinen Kollegen, ich arbeite gern damit.“',
      choices: [
        'Auf wen wartest du? — Auf meinen Kollegen, ich arbeite gern mit ihm.',
        'Worauf wartest du? — Auf meinen Kollegen, ich arbeite gern mit ihm.',
        'Auf wem wartest du? — Auf meinen Kollegen, ich arbeite gern damit.',
        'Auf wen wartest du? — Auf meinen Kollegen, ich arbeite gern mit ihn.'
      ],
      answer: 'Auf wen wartest du? — Auf meinen Kollegen, ich arbeite gern mit ihm.',
      explanationBn:
        'উভয় জায়গায় মানুষ থাকায়: ১) প্রশ্ন হবে "Auf wen wartest du?" (Akk.), ২) উত্তর হবে "mit ihm" (`mit` + Dat.)!',
      explanationEn:
        'For people, replace "Worauf" with "Auf wen" (accusative) and replace "damit" with "mit ihm" (dative).'
    },
    {
      id: 'ex-b1-k28-06',
      type: 'transform',
      promptBn: 'A2 থেকে ৯০%+ B1 রূপান্তর („sich freuen auf“ + „darauf“ প্লেসহোল্ডার): সঠিক রূপ কোনটি?',
      promptDe: 'A2: „Ich will nächste Woche einen Kurs beginnen. Ich freue mich schon sehr.“',
      choices: [
        'Ich freue mich schon sehr darauf, nächste Woche einen Kurs zu beginnen.',
        'Ich freue mich schon sehr darüber, nächste Woche einen Kurs zu beginnen.',
        'Ich freue mich schon sehr auf, nächste Woche einen Kurs zu beginnen.',
        'Ich freue mich schon sehr darauf, dass nächste Woche einen Kurs zu beginnen.'
      ],
      answer: 'Ich freue mich schon sehr darauf, nächste Woche einen Kurs zu beginnen.',
      explanationBn:
        'ভবিষ্যতে কোর্স শুরুর অপেক্ষায় আনন্দ = `sich freuen auf` -> কমার ঠিক আগে **"darauf,"** + **"zu beginnen."**!',
      explanationEn:
        'Anticipating a future event uses "sich freuen auf" -> "darauf," linking cleanly to the "zu + Infinitiv" clause.'
    },
    {
      id: 'ex-b1-k28-07',
      type: 'transform',
      promptBn: 'পরোক্ষ প্রশ্ন (Indirekte Frage mit „wo(r)-“): নিচের দুটি বাক্য যুক্ত করে সঠিক B1 রূপ বেছে নাও:',
      promptDe: 'দুটি বাক্য: „Worüber sprechen die Kollegen? Ich weiß es nicht.“',
      choices: [
        'Ich weiß nicht, worüber die Kollegen sprechen.',
        'Ich weiß nicht, darüber die Kollegen sprechen.',
        'Ich weiß nicht, worüber sprechen die Kollegen.',
        'Ich weiß nicht, über was sprechen die Kollegen.'
      ],
      answer: 'Ich weiß nicht, worüber die Kollegen sprechen.',
      explanationBn:
        'পরোক্ষ প্রশ্নে প্রশ্নবোধক শব্দ **"worüber"** 그대로 থাকবে (কখনো `darüber` হবে না!), এবং Verb ("sprechen") একদম শেষে যাবে!',
      explanationEn:
        'Indirect questions keep the question word "worüber" (never "darüber") and move the finite verb "sprechen" to the very end.'
    },
    {
      id: 'ex-b1-k28-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „denken an“ -> „daran, ... zu + Infinitiv“ বাক্যটি তৈরি করো:',
      promptDe: '„সে শিগগিরই জার্মানিতে চলে যাওয়ার কথা ভাবছে।“',
      tokens: ['umzuziehen.', 'Er', 'bald', 'daran,', 'denkt', 'Deutschland', 'nach'],
      answer: 'Er denkt daran, bald nach Deutschland umzuziehen.',
      explanationBn:
        '"Er denkt daran," (প্লেসহোল্ডার!) + "bald nach Deutschland umzuziehen." (জিপার ক্রিয়া `umziehen` -> `umzuziehen`)।',
      explanationEn:
        '"daran," introduces the infinitive clause ending with the separable verb "umzuziehen.".'
    },
    {
      id: 'ex-b1-k28-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „darüber“ (Pos 1 Inversion!) যুক্ত B1 বাক্য তৈরি করো:',
      promptDe: '„লুকাসের আজ সময় আছে; এ নিয়ে আমরা খুব খুশি।“',
      tokens: ['freuen', 'Lukas', 'uns', 'Zeit;', 'hat', 'sehr.', 'wir', 'darüber', 'heute'],
      answer: 'Lukas hat heute Zeit; darüber freuen wir uns sehr.',
      explanationBn:
        '"Lukas hat heute Zeit;" -> সেমিকোলনের পর "darüber" (Pos 1) -> "freuen" (Pos 2) -> "wir uns sehr."।',
      explanationEn:
        'After the semicolon, "darüber" takes Position 1, triggering inversion ("freuen wir uns").'
    },
    {
      id: 'ex-b1-k28-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Wofür“ দিয়ে একটি প্রশ্নবোধক B1 বাক্য তৈরি করো:',
      promptDe: '„উচ্চমাধ্যমিকের (Abitur) পর তুমি সবচেয়ে বেশি কীসের প্রতি আগ্রহী?“',
      tokens: ['du', 'meisten?', 'dich', 'dem', 'Abitur', 'interessierst', 'nach', 'Wofür', 'am'],
      answer: 'Wofür interessierst du dich nach dem Abitur am meisten?',
      explanationBn:
        '"Wofür" (Pos 1) + "interessierst" (Pos 2) + "du dich nach dem Abitur am meisten?"।',
      explanationEn:
        '"Wofür" stands in Position 1, followed by "interessierst du dich" and the rest of the question.'
    }
  ]
}


const b1Kapitel29: GrammarRule = {
  id: 'b1-kap-29-partizip-adjektiv-wortbildung',
  level: 'B1',
  chapter: 'Kapitel 29',
  category: 'Adjektive & Deklination',
  titleDe: 'Partizip I (lachend) & Partizip II (gebraucht) als Adjektive + B1-Wortbildung',
  titleBn: 'বিশেষণরূপে পার্টিসিপ-১ ও ২ (lachend vs. gebraucht) এবং উপসর্গ-প্রত্যয় দিয়ে অজানা শব্দ বোঝার জাদু',
  titleEn: 'Participle I & II as Adjectives + B1 Word Formation',
  formula:
    '১) Partizip I (সক্রিয় ও চলমান): Infinitiv + -d + [Adjektiv-Endung: -e/-en/-er/-es]  (যেমন: der lachend-e Mann = যে হাসছে)\n' +
    '২) Partizip II (সমাপ্ত / কর্মবাচ্য): Partizip II + [Adjektiv-Endung: -e/-en/-er/-es]  (যেমন: das gebraucht-e Auto = যা ব্যবহৃত হয়েছে)\n' +
    '৩) B1-Wortbildung: [Präfix: un-/miss-/ver-] + [Stamm] + [Suffix: -ung/-heit/-keit/-bar/-los/-voll]',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "লাইভ ভিডিও ক্যামেরা (Partizip I) বনাম তোলা হয়ে যাওয়া ফটো (Partizip II)":\n' +
    'জার্মানরা কোনো Noun-কে আরও জীবন্তভাবে বর্ণনা করতে ক্রিয়া থেকেই বিশেষণ বানিয়ে নেয়! আর এখানেই দুটি রূপের পার্থক্য সিনেমাটিক:\n\n' +
    '🎥 **১) Partizip I (`Infinitiv + -d` + বিশেষণ বিভক্তি) — লাইভ ভিডিও (Active & Simultaneous):**\n' +
    '   • গঠন: `lachen` -> `lachen**d**`, `steigen` -> `steigen**d**`, `funktionieren` -> `funktionieren**d**`, `fehlen` -> `fehlen**d**`।\n' +
    '   • অর্থ: Noun-টি **নিজেই এই মুহূর্তে কাজটি করছে**! এটি আসলে একটি সক্রিয় Relativsatz-এর সংক্ষিপ্ত রূপ:\n' +
    '     – *ein **schlafendes** Kind* = *ein Kind, das gerade **schläft*** (একটি ঘুমন্ত শিশু)।\n' +
    '     – *die **steigenden** Preise* = *die Preise, die gerade **steigen*** (বাড়তে থাকা দাম)।\n' +
    '   • 💎 **অবাক করা সংযোগ (Kap 26 + Kap 29):** তোমাদের প্রিয় শব্দ **`der/die Auszubildende` (Azubi)** ও **`der/die Studierende`** আসলে এই Partizip I থেকেই তৈরি বিশেষ্য-বিশেষণ!\n\n' +
    '📸 **২) Partizip II (ক্রিয়ার ৩য় রূপ + বিশেষণ বিভক্তি) — তোলা হয়ে যাওয়া ফটো (Passive & Completed):**\n' +
    '   • গঠন: `gebrauchen` -> `gebraucht`, `reparieren` -> `repariert`, `unterschreiben` -> `unterschrieben`, `schließen` -> `geschlossen`।\n' +
    '   • অর্থ: কাজটি **আগেই শেষ হয়ে গেছে** এবং সাধারণত **অন্য কারও দ্বারা করা হয়েছে** (Passive):\n' +
    '     – *ein **gebrauchtes** Auto* = *ein Auto, das schon **gebraucht wurde*** (একটি ব্যবহৃত গাড়ি)।\n' +
    '     – *der **unterschriebene** Vertrag* = *der Vertrag, der **unterschrieben wurde*** (স্বাক্ষরিত চুক্তিপত্র)।\n' +
    '   • *(ব্যতিক্রম: `sein`-ক্রিয়া যেমন `angekommen` হলে সক্রিয় সমাপ্তি বোঝায়: `der angekommene Zug` = যে ট্রেনটি পৌঁছে গেছে!)*\n' +
    '   • ⚙️ **ডেক্লিনেশন আইন:** Noun-এর আগে বসলেই Partizip I এবং Partizip II হুবহু Kapitel 27-এর মতো **Typ 1 / Typ 2 / Typ 3 বিভক্তি** নেবে! (`ein lachend**es** Kind`, `mit einem gebraucht**en** Laptop`, `wegen fehlend**er** Dokumente`)।\n\n' +
    '🧩 **৩) B1-Wortbildung — অজানা শব্দ দেখেই মানে ও লিঙ্গ বুঝে ফেলার সুপারপাওয়ার (Goethe Lesen-এর জীবনরক্ষাকারী!):**\n' +
    'Goethe B1 Lesen-এ এমন প্রচুর বড় শব্দ থাকবে যেগুলো তুমি আগে কখনো দেখোনি। ভয় না পেয়ে শব্দটিকে **করাত দিয়ে ৩ টুকরো করো**:\n' +
    '   • **লিঙ্গ চেনার প্রত্যয় (Suffix = ১০০% নিশ্চিত আর্টিকেল!):**\n' +
    '     – **সবসময় `die` (Feminin):** `-ung` (`Bewerbung, Lösung`), `-heit / -keit` (`Sicherheit, Möglichkeit, Pünktlichkeit`), `-schaft` (`Freundschaft`), `-tion / -tät` (`Information, Universität`)।\n' +
    '     – **সবসময় `der` (Maskulin ব্যক্তি/যন্ত্র):** `-er` (`Entwickler, Drucker`), `-ant / -ent / -ist` (`Praktikant, Student, Spezialist`)।\n' +
    '     – **সবসময় `das` (Neutrum):** `-chen / -lein`, `-ment` (`Dokument`), এবং Verb থেকে তৈরি Noun (`das Lernen, das Programmieren`)।\n' +
    '   • **বিশেষণের অর্থ বদলের জাদু (`un-` vs `-los` vs `-voll`):**\n' +
    '     – `un-` (নেগেটিভ): `unmöglich` (অসম্ভব), `unpünktlich` (সময়নিষ্ঠ নয়)।\n' +
    '     – `-los` ("ছাড়া / শূন্য"): `kosten**los**` (খরচ ছাড়া = ফ্রি!), `fehler**los**` (ত্রুটিহীন), `arbeits**los**` (বেকার), `sinn**los**` (অর্থহীন)।\n' +
    '     – `-voll` ("পূর্ণ"): `sinn**voll**` (অর্থপূর্ণ!), `wert**voll**` (মূল্যবান), `liebe**voll**`।\n' +
    '   • **জোড়া শব্দ (Komposita):** যত লম্বা শব্দই হোক, **সবসময় শেষের শব্দটিই আসল বস** (লিঙ্গ ও মূল অর্থ সেখান থেকেই আসবে)! যেমন: `die Software-Entwicklung` (শেষ শব্দ `die Entwicklung` = Fem.), `das Bewerbungsgespräch` (`das Gespräch` = Neut.)।\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Ich kaufe ein Handy, das gebraucht ist. Es kostet nichts. Die Preise steigen."\n' +
    '• B1 (৯০%+ Elite): "Wegen der steigenden Preise kaufe ich ein geprüftes gebrauchtes Handy und nutze eine kostenlose Lern-App mit verständlichen Erklärungen."',
  explanationEn:
    'Both Participle I and Participle II function as full adjectives before a noun and follow standard Type 1/2/3 adjective declension rules. Participle I ("Infinitiv + -d", e.g., "lachend", "steigend", "fehlend") expresses an active, ongoing action happening right now ("ein schlafendes Kind" = a child that is sleeping). Participle II ("gebraucht", "repariert", "unterschrieben") expresses a completed, usually passive state ("ein gebrauchtes Auto" = a car that has been used). Alongside participles, B1 Word Formation (Wortbildung) allows you to decode unfamiliar words in Goethe Lesen instantly: recognize gender suffixes ("-ung/-heit/-keit/-schaft/-tion" = always "die"), adjective modifiers ("un-" = not, "-los" = without/free of, "-voll" = full of, "-bar" = -able), and German compound nouns (where the final noun always determines gender and core meaning).',
  tables: [
    {
      title: '১. Partizip I বনাম Partizip II (বিশেষণ হিসেবে গঠন ও অর্থ)',
      headers: ['তুলনার বিষয়', 'Partizip I (সক্রিয় ও চলমান)', 'Partizip II (সমাপ্ত / কর্মবাচ্য)'],
      rows: [
        [
          'গঠন সূত্র',
          'Infinitiv + -d (+ বিভক্তি)',
          'Verb-এর ৩য় রূপ (+ বিভক্তি)'
        ],
        [
          'মূল অর্থ',
          'কাজটি ঠিক এখন ঘটছে (Active)',
          'কাজটি আগেই হয়ে গেছে (Passive / Completed)'
        ],
        [
          'Relativsatz যমজ',
          'der wartende Kunde = der Kunde, der wartet',
          'das reparierte Handy = das Handy, das repariert wurde'
        ],
        [
          'বাস্তব B1 উদাহরণ',
          'ein funktionierendes System / steigende Mieten / fehlende Papiere',
          'ein gebrauchter Laptop / der unterschriebene Vertrag / geschlossene Türen'
        ]
      ]
    },
    {
      title: '২. B1-Wortbildung — অজানা শব্দ ডিকোড করার মাস্টার চার্ট',
      headers: ['উপসর্গ / প্রত্যয়', 'কী তৈরি করে ও লিঙ্গ', 'বাস্তব উদাহরণ ও অর্থ'],
      rows: [
        ['-ung, -heit, -keit, -schaft, -tion', 'Nomen (১০০% die!)', 'die Bewerbung, die Sicherheit, die Pünktlichkeit, die Freundschaft'],
        ['-er / -ant / -ent / -ist', 'Nomen (ব্যক্তি/যন্ত্র — der)', 'der Entwickler, der Drucker, der Praktikant, der Spezialist'],
        ['un- (শব্দের শুরুতে)', 'বিপরীত Adjektiv („না“)', 'unpünktlich (দেরি করা), unhöflich (অভদ্র), unmöglich (অসম্ভব)'],
        ['-los (শব্দের শেষে)', 'Adjektiv („ছাড়া / বিহীন“)', 'kostenlos (ফ্রি), arbeitslos (বেকার), fehlerlos (ত্রুটিহীন), sinnlos (অর্থহীন)'],
        ['-voll / -reich / -bar', 'Adjektiv („পূর্ণ / যোগ্য“)', 'sinnvoll (অর্থপূর্ণ), erfolgreich (সফল), hilfreich (সহায়ক), bezahlbar (সাধ্যের মধ্যে)']
      ]
    },
    {
      title: '৩. বিপরীত জোড়া রাডার (Goethe Lesen-এ প্রায়ই এই জোড়াগুলো দিয়ে ফাঁদ পাতে!)',
      headers: ['পজিটিভ শব্দ', 'নেগেটিভ বিপরীত শব্দ (Wortbildung)', 'প্রশ্ন-উত্তরের অর্থ'],
      rows: [
        ['sinnvoll (অর্থপূর্ণ)', 'sinnlos (অর্থহীন)', 'খুবই জরুরি vs কোনো মানে হয় না'],
        ['fehlerlos / fehlerfrei', 'fehlerhaft (ভুলযুক্ত)', 'একদম নির্ভুল vs অনেক ত্রুটি আছে'],
        ['kostenpflichtig (টাকা লাগে)', 'kostenlos / gratis (ফ্রি)', 'টাকা দিতে হবে vs বিনামূল্যে'],
        ['erreichbar (পাওয়া যায়)', 'unerreichbar (যোগাযোগ করা যায় না)', 'ফোনে ধরা যায় vs সংযোগ নেই']
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verb / Objekt)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Partizip I)',
          'Wegen der steigenden Mietpreise',
          'suchen',
          'viele Studierende eine bezahlbare',
          'Wohnung.'
        ],
        [
          'হ্যাঁ-বোধক (Partizip II)',
          'Der junge Azubi',
          'legte',
          'den unterschriebenen Vertrag ordentlich in seine',
          'Mappe.'
        ],
        [
          'না-বোধক (fehlend + nicht)',
          'Wegen fehlender Unterlagen',
          'konnte',
          'der Antrag vom Amt leider nicht sofort genehmigt',
          'werden.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Partizip II)',
          '∅ (Ja/Nein-Frage)',
          'Hast',
          'du das gestern bestellte Fachbuch schon',
          'erhalten?'
        ],
        [
          'W-প্রশ্ন (Partizip I)',
          'Welche kommenden Aufgaben',
          'erwarten',
          'uns in den nächsten Monaten vor dem',
          'Abschlusstest?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. কখনোই বিভক্তি ছাড়া রাখবে না! Noun-এর ঠিক আগে বসলে `Partizip I` এবং `Partizip II` দুটোতেই `-e, -en, -er, -es, -em` যোগ করতে হবে ("ein lachend**es** Kind", ভুলেও "ein lachend Kind" নয়!)।',
    '২. ক্রিয়া কি নিজেই কাজ করছে না কি অন্য কারও দ্বারা হয়েছে? শিশু ঘুমাচ্ছে = `das schlafende Kind` (Partizip I); গাড়ি মেরামত করা হয়েছে = `das reparierte Auto` (Partizip II)!',
    '৩. `-ieren` ক্রিয়ার Partizip II-তে `ge-` নেই! তাই হবে `der repariert**e** Laptop` বা `ein installiert**es** Programm` (ভুলেও `gereparierte` নয়!)।',
    '৪. `-heit / -keit / -ung` দেখলেই সেটি **`die`**! পরীক্ষার লেখায় বা পড়ায় এই প্রত্যয়গুলো চিনতে পারলে আর্টিকেল ভুল হওয়ার সম্ভাবনা ৯০% কমে যায়!'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (Partizip I ও II উল্টে ফেলা): শিক্ষার্থীরা লেখে: ❌ "Ich kaufe ein **gebrauchendes** Auto" (মানে যে গাড়িটি এখন ব্যবহার করছে—হাস্যকর!) অথবা ❌ "Das **geschlafene** Kind wacht auf" (সক্রিয় ঘুমন্ত শিশু বোঝাতে Partizip I লাগবে!)। সঠিক রূপ: ✅ "ein **gebrauchtes** Auto" এবং ✅ "das **schlafende** Kind"!',
    'ভুলের এক্স-রে ২ (`ge-` যোগ করে ফেলা `-ieren` ও অবিভাজ্য ক্রিয়ায়): ❌ "das **ge**unterschriebene Formular" অথবা ❌ "der **ge**reparierte Drucker"। সঠিক রূপ: ✅ "das **unterschriebene** Formular" এবং ✅ "der **reparierte** Drucker"!',
    'ভুলের এক্স-রে ৩ (বিশেষণ বিভক্তি ভুলে যাওয়া): ❌ "Die lachend Kinder spielen." সঠিক রূপ: ✅ "Die lachend**en** Kinder spielen."',
    'Goethe B1 Lesen ফাঁদ (`-los` vs `-voll` এবং `un-`): প্রশ্নে লেখা থাকবে "Der Kurs ist **gratis**", আর টেক্সটে থাকবে "Die Teilnahme ist **kostenlos**" (Richtig!)। আবার "ein **sinnloser** Versuch" মানে চেষ্টাটি কোনো কাজে আসেনি (`sinnvoll`-এর ঠিক উল্টো!)।'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Eine überzeugende Bewerbung und ein gut funktionierendes Netzwerk sind für wachsende IT-Firmen sehr wichtig.',
      pronunciationBn: 'আইনে উবারসয়গেন্ডে বেভ্যার্বুং উন্ড আইন গুট ফুঙ্কটসিওনিরেন্ডেস নেটসভ্যার্ক জিন্ড ফ্যুয়ার ভাক্সেন্ডে আই-টি-ফির্মেন জেয়ার ভিখটিখ।',
      meaningEn: 'A convincing application and a well-functioning network are very important for growing IT companies.',
      meaningBn: 'একটি প্রভাবশালী আবেদনপত্র এবং একটি ভালোভাবে কার্যকর নেটওয়ার্ক বর্ধনশীল আইটি কোম্পানিগুলোর জন্য খুবই গুরুত্বপূর্ণ।',
      kind: 'affirmative',
      noteBn: 'তিনটি Partizip I বিশেষণ একসাথে: "überzeugende" (`-e`), "funktionierendes" (`-es`), এবং "wachsende" (`-e` Plural)!',
      positionGrid: {
        pos1: 'Eine überzeugende Bewerbung und ein funktionierendes Netzwerk',
        pos2: 'sind',
        pos3: 'für wachsende IT-Firmen sehr',
        ende: 'wichtig.'
      }
    },
    {
      german: 'Der junge Auszubildende kaufte sich einen geprüften gebrauchten Laptop und legte den unterschriebenen Vertrag in die Mappe.',
      pronunciationBn: 'ডেয়ার ইয়ুঙ্গে আউসসুবিল্ডেন্ডে কাউফটে জিখ আইনেন গেপ্র্যুফটেন গেব্রাউখটেন ল্যাপটপ উন্ড লেগটে ডেন উন্টারশ্রিবেনেন ফেয়ারট্রাগ ইন ডি মাপে।',
      meaningEn: 'The young trainee bought himself a tested used laptop and put the signed contract into the folder.',
      meaningBn: 'তরুণ শিক্ষানবিশ নিজের জন্য একটি পরীক্ষিত ব্যবহৃত ল্যাপটপ কিনলেন এবং স্বাক্ষরিত চুক্তিপত্রটি ফোল্ডারে রাখলেন।',
      kind: 'affirmative',
      noteBn: 'একই বাক্যে তিনটি Partizip II বিশেষণ: "geprüften gebrauchten Laptop" এবং "den unterschriebenen Vertrag"!',
      positionGrid: {
        pos1: 'Der junge Auszubildende',
        pos2: 'kaufte',
        pos3: 'sich einen geprüften gebrauchten Laptop und legte den Vertrag',
        ende: 'in die Mappe.'
      }
    },
    {
      german: 'Wegen der steigenden Mietpreise suchen viele Studierende nach einer bezahlbaren Wohnung in sicherer Umgebung.',
      pronunciationBn: 'ভেগেন ডেয়ার শ্টাইগেন্ডেন মিটপ্রাইজে জুখেন ফিলে শ্টুডিরেন্ডে নাখ আইনার বেসালবারেন ভোনুং ইন জিখেরার উমগেবুং।',
      meaningEn: 'Because of the rising rental prices, many university students are looking for an affordable apartment in safe surroundings.',
      meaningBn: 'বাড়তে থাকা বাসাভাড়ার কারণে অনেক শিক্ষার্থী নিরাপদ পরিবেশে সাধ্যের মধ্যে একটি বাসা খুঁজছেন।',
      kind: 'affirmative',
      noteBn: 'Genitiv + Partizip I ("der steigenden Mietpreise") + Partizip I Noun ("Studierende") + Wortbildung ("bezahlbaren", "Umgebung" `-ung`!)।',
      positionGrid: {
        pos1: 'Wegen der steigenden Mietpreise',
        pos2: 'suchen',
        pos3: 'viele Studierende nach einer bezahlbaren Wohnung in sicherer',
        ende: 'Umgebung.'
      }
    },
    {
      german: 'Unsere erfahrene Ausbilderin erklärte die sinnvolle Lernmethode mit einer kostenlosen Checkliste sehr anschaulich.',
      pronunciationBn: 'উনজেরে এয়ারফারেনে আউসবিল্ডেরিন এয়ার্ক্লেয়ার্টে ডি জিনফলে ল্যার্নমেটোডে মিট আইনার কস্টেনলোজেন চেকলিস্টে জেয়ার আনশাউলিখ।',
      meaningEn: 'Our experienced instructor explained the meaningful learning method very clearly with a free checklist.',
      meaningBn: 'আমাদের অভিজ্ঞ প্রশিক্ষক একটি বিনামূল্যের চেকলিস্টের সাহায্যে অর্থপূর্ণ শেখার পদ্ধতিটি খুব স্পষ্টভাবে বুঝিয়ে দিয়েছেন।',
      kind: 'affirmative',
      noteBn: 'Partizip II ("erfahrene") + Wortbildung বিশেষণ ("sinnvolle" এবং "kostenlosen")!',
      positionGrid: {
        pos1: 'Unsere erfahrene Ausbilderin',
        pos2: 'erklärte',
        pos3: 'die sinnvolle Lernmethode mit einer kostenlosen Checkliste sehr',
        ende: 'anschaulich.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Wegen fehlender Unterlagen konnte der unvollständige Antrag vom Amt leider nicht sofort genehmigt werden.',
      pronunciationBn: 'ভেগেন ফেলেন্ডার উন্টারলাগেন কন্টে ডেয়ার উনফলশ্টেন্ডিগে আনট্রাগ ফম আম্ট লাইডার নিখট জোফর্ট গেনেমিগট ভেয়ার্ডেন।',
      meaningEn: 'Due to missing documents, the incomplete application unfortunately could not be approved by the office immediately.',
      meaningBn: 'প্রয়োজনীয় কাগজপত্র না থাকার কারণে অসম্পূর্ণ আবেদনটি অফিসের দ্বারা দুর্ভাগ্যবশত সাথে সাথেই অনুমোদিত হতে পারেনি।',
      kind: 'negative',
      noteBn: 'Typ 3 Genitiv Plural Partizip I ("Wegen fehlender Unterlagen" `-er`!) + Wortbildung `un-` ("unvollständige")!',
      positionGrid: {
        pos1: 'Wegen fehlender Unterlagen',
        pos2: 'konnte',
        pos3: 'der unvollständige Antrag vom Amt leider nicht sofort genehmigt',
        ende: 'werden.'
      }
    },
    {
      german: 'Vor der geschlossenen Tür des Büros stand kein Mitarbeiter, sodass der wartende Kunde das Paket nicht abgeben konnte.',
      pronunciationBn: 'ফোর ডেয়ার গেশ্লোসেনেন ট্যুয়ার ডেস ব্যুরোস শ্টান্ড কাইন মিটআরবাইটার, জোডাস ডেয়ার ভার্টেন্ডে কুন্ডে দাস পাকেট নিখট আবগেবেন কন্টে।',
      meaningEn: 'In front of the closed door of the office stood no employee, so that the waiting customer could not drop off the package.',
      meaningBn: 'অফিসের বন্ধ দরজার সামনে কোনো কর্মী ছিলেন না, যার ফলে অপেক্ষমাণ গ্রাহক প্যাকেজটি জমা দিতে পারেননি।',
      kind: 'negative',
      noteBn: 'এক বাক্যে দুটোই: সমাপ্ত অবস্থা "geschlossenen Tür" (Partizip II) বনাম চলমান কাজ "wartende Kunde" (Partizip I)!',
      positionGrid: {
        pos1: 'Vor der geschlossenen Tür des Büros',
        pos2: 'stand',
        pos3: 'kein Mitarbeiter,',
        ende: 'sodass der wartende Kunde das Paket nicht abgeben konnte.'
      }
    },
    {
      german: 'Ein völlig fehlerloser Code gelingt am Anfang nicht immer, aber sinnloses Raten hilft beim Programmieren überhaupt nicht.',
      pronunciationBn: 'আইন ফ্যোলিখ ফেলারলোজার কোড গেলিংট আম আনফাং নিখট ইমার, আবার জিনলোজেস রাটেন হিল্ফট বাইম প্রোগ্রামিরেন উবারহাউপ্ট নিখট।',
      meaningEn: 'A completely error-free code does not always succeed at the beginning, yet pointless guessing does not help at all when programming.',
      meaningBn: 'শুরুতে সবসময় সম্পূর্ণ ত্রুটিহীন কোড লেখা সম্ভব হয় না, কিন্তু প্রোগ্রামিং করার সময় অর্থহীন অনুমান কোনো সাহায্যই করে না।',
      kind: 'negative',
      noteBn: 'Wortbildung "-los" ("fehlerloser" এবং "sinnloses") + Nominalisiertes Verb ("das Raten", "beim Programmieren")!',
      positionGrid: {
        pos1: 'Ein völlig fehlerloser Code',
        pos2: 'gelingt',
        pos3: 'am Anfang nicht immer, aber sinnloses Raten hilft überhaupt',
        ende: 'nicht.'
      }
    },
    {
      german: 'Die versehentlich gelöschten Dateien auf der kaputten Festplatte ließen sich ohne aktuelles Backup leider nicht mehr retten.',
      pronunciationBn: 'ডি ফেয়ারজেয়েন্টলিখ গেল্যোশটেন ডাটাইন আউফ ডেয়ার কাপুটেন ফেস্টপ্লাটে লিসেন জিখ ওনে আকটুয়েলেস ব্যাকআপ লাইডার নিখট মেয়ার রেটেন।',
      meaningEn: 'The accidentally deleted files on the broken hard drive unfortunately could no longer be saved without a current backup.',
      meaningBn: 'নষ্ট হার্ড ড্রাইভের ভুলবশত মুছে যাওয়া ফাইলগুলো হালনাগাদ ব্যাকআপ ছাড়া দুর্ভাগ্যবশত আর উদ্ধার করা সম্ভব হয়নি।',
      kind: 'negative',
      noteBn: 'Partizip II Plural ("Die versehentlich gelöschten Dateien") + "ließen sich ... nicht mehr retten"!',
      positionGrid: {
        pos1: 'Die versehentlich gelöschten Dateien ...',
        pos2: 'ließen',
        pos3: 'sich ohne aktuelles Backup leider nicht mehr',
        ende: 'retten.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Siehst du dort drüben die lachenden Kinder und die geduldig wartenden Eltern vor der kleinen Bäckerei?',
      pronunciationBn: 'জিস্ট দু ডর্ট ড্র্যুবেন ডি লাখেন্ডেন কিন্ডার উন্ড ডি গেডুলডিখ ভার্টেন্ডেন এল্টার্ন ফোর ডেয়ার ক্লাইনেন বেকারাই?',
      meaningEn: 'Do you see the laughing children and the patiently waiting parents over there in front of the small bakery?',
      meaningBn: 'ছোট বেকারির সামনে ওখানে হাসতে থাকা বাচ্চাদের আর ধৈর্য ধরে অপেক্ষা করতে থাকা বাবা-মায়েদের কি তুমি দেখতে পাচ্ছ?',
      kind: 'yesNoQuestion',
      noteBn: 'দুটোই সক্রিয় চলমান Partizip I ("die lachenden Kinder" এবং "die ... wartenden Eltern")!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Siehst',
        pos3: 'du dort drüben die lachenden Kinder und die wartenden Eltern',
        ende: 'vor der kleinen Bäckerei?'
      }
    },
    {
      german: 'Hast du das gestern online bestellte Fachbuch schon erhalten, oder liegt es noch im großen Paketzentrum?',
      pronunciationBn: 'হাস্ট দু দাস গেস্টার্ন অনলাইন বেশ্টেল্টে ফাখবুখ শোন এয়ারহাল্টেন, ওডার লিগট এস নখ ইম গ্রোসেন পাকেটসেন্ট্রুম?',
      meaningEn: 'Have you already received the specialist book ordered online yesterday, or is it still lying in the big parcel center?',
      meaningBn: 'গতকাল অনলাইনে অর্ডার করা বিশেষায়িত বইটি কি তুমি ইতিমধ্যেই হাতে পেয়েছ, নাকি সেটি এখনো বড় পার্সেল সেন্টারে পড়ে আছে?',
      kind: 'yesNoQuestion',
      noteBn: 'সম্প্রসারিত Partizip II বিশেষণ ("das gestern online bestellte Fachbuch" — অবিভাজ্য `be-` বলে `ge-` নেই!)।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hast',
        pos3: 'du das gestern online bestellte Fachbuch schon',
        ende: 'erhalten, oder liegt es noch im Paketzentrum?'
      }
    },
    {
      german: 'Ist diese kostenlose Lernsoftware eigentlich auch für Anfänger ohne technische Vorkenntnisse gut nutzbar?',
      pronunciationBn: 'ইস্ট ডিজে কস্টেনলোজে ল্যার্নসফটওয়্যার আইগেন্টলিখ আউখ ফ্যুয়ার আনফেঙ্গার ওনে টেকনিশে ফোরকেন্টনিসে গুট নুটসবার?',
      meaningEn: 'Is this free learning software actually also easily usable for beginners without prior technical knowledge?',
      meaningBn: 'এই বিনামূল্যের লার্নিং সফটওয়্যারটি কি আসলে কারিগরি পূর্বজ্ঞান ছাড়াই নতুনদের জন্য সহজে ব্যবহারযোগ্য?',
      kind: 'yesNoQuestion',
      noteBn: 'Wortbildung-এর ত্রিমুখী শক্তি: "kostenlos", "Vorkenntnisse" (vor + Kenntnisse), এবং "nutzbar" (-bar)!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Ist',
        pos3: 'diese kostenlose Lernsoftware auch für Anfänger gut',
        ende: 'nutzbar?'
      }
    },
    {
      german: 'Weckt das laut klingelnde Telefon am frühen Morgen eigentlich das schlafende Baby im ruhigen Nebenzimmer?',
      pronunciationBn: 'ভেক্ট দাস লাউট ক্লিঙ্গেলন্ডে টেলিফোন আম ফ্র্যুয়েন মরগেন আইগেন্টলিখ দাস শ্লাফেন্ডে বেবি ইম রুইগেন নেবেনসিমার?',
      meaningEn: 'Does the loudly ringing telephone early in the morning actually wake up the sleeping baby in the quiet next room?',
      meaningBn: 'ভোরবেলায় জোরে বাজতে থাকা ফোনটি কি আসলে পাশের শান্ত রুমে ঘুমিয়ে থাকা শিশুটিকে জাগিয়ে দেয়?',
      kind: 'yesNoQuestion',
      noteBn: '"klingelnd" (Partizip I of klingeln) + "schlafend" (Partizip I of schlafen) — দুটোই ঠিক এখন ঘটছে!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Weckt',
        pos3: 'das laut klingelnde Telefon am Morgen das schlafende Baby',
        ende: 'im Nebenzimmer?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Wo bewahrst du die unterschriebenen Verträge und die gespeicherten Rechnungen der letzten Monate sicher auf?',
      pronunciationBn: 'ভো বেভার্স্ট দু ডি উন্টারশ্রিবেনেন ফেয়ারট্রেগে উন্ড ডি গেশ্পাইখার্টেন রেখনুঙ্গেন ডেয়ার লেটসটেন মোনাটে জিখার আউফ?',
      meaningEn: 'Where do you safely keep the signed contracts and the saved invoices from recent months?',
      meaningBn: 'গত কয়েক মাসের স্বাক্ষরিত চুক্তিপত্র এবং সেভ করা বিলগুলো তুমি নিরাপদে কোথায় সংরক্ষণ করে রাখো?',
      kind: 'wQuestion',
      noteBn: 'বিভাজ্য ক্রিয়া "aufbewahren" + দুটি Partizip II বিশেষণ ("unterschriebenen" ও "gespeicherten")!',
      positionGrid: {
        pos1: 'Wo',
        pos2: 'bewahrst',
        pos3: 'du die unterschriebenen Verträge und die gespeicherten Rechnungen',
        ende: 'sicher auf?'
      }
    },
    {
      german: 'Welche wichtigen Prüfungsaufgaben erwarten uns in den kommenden Monaten vor dem großen Abschlusstest?',
      pronunciationBn: 'ভেল্খে ভিখটিগেন প্রুফুংসআউফগাবেন এয়ারভার্টেন উন্স ইন ডেন কমেন্ডেন মোনাটেন ফোর ডেম গ্রোসেন আবশ্লুসটেস্ট?',
      meaningEn: 'Which important exam tasks await us in the coming months before the big final test?',
      meaningBn: 'বড় চূড়ান্ত পরীক্ষার আগে আগামী মাসগুলোতে কোন গুরুত্বপূর্ণ পরীক্ষার কাজগুলো আমাদের জন্য অপেক্ষা করছে?',
      kind: 'wQuestion',
      noteBn: 'বহুল ব্যবহৃত Partizip I: "in den kommenden Monaten" (আসন্ন মাসগুলোতে) + Komposita ("Prüfungsaufgaben", "Abschlusstest")!',
      positionGrid: {
        pos1: 'Welche wichtigen Prüfungsaufgaben',
        pos2: 'erwarten',
        pos3: 'uns in den kommenden Monaten vor dem großen',
        ende: 'Abschlusstest?'
      }
    },
    {
      german: 'Warum ist eine klare Kommunikation für die Zufriedenheit und die Zusammenarbeit in jedem Team so entscheidend?',
      pronunciationBn: 'ভারুম ইস্ট আইনে ক্লারে কমুনিক্যাটসিওন ফ্যুয়ার ডি সুফ্রিডেনহাইট উন্ড ডি সুজামেনআরবাইট ইন ইয়েডেম টিম জো এন্টশাইডেন্ড?',
      meaningEn: 'Why is clear communication so decisive for satisfaction and cooperation in every team?',
      meaningBn: 'প্রতিটি টিমে সন্তুষ্টি ও পারস্পরিক সহযোগিতার জন্য স্পষ্ট যোগাযোগ কেন এতটা নির্ণায়ক?',
      kind: 'wQuestion',
      noteBn: 'এক বাক্যে তিনটি `die`-প্রত্যয়: `-tion` ("Kommunikation"), `-heit` ("Zufriedenheit"), এবং "-arbeit" ("Zusammenarbeit") + "entscheidend"!',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'ist',
        pos3: 'eine klare Kommunikation für die Zufriedenheit ... so',
        ende: 'entscheidend?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k29-01',
      type: 'fillBlank',
      promptBn: 'সক্রিয় ও চলমান কাজ („বাচ্চারা ঠিক এখন হাসছে“) -> Partizip I রূপটি বেছে নাও:',
      promptDe: 'Die ___ Kinder spielten am Nachmittag fröhlich im sonnigen Park.',
      choices: ['lachenden', 'gelachten', 'lachende', 'lachen'],
      answer: 'lachenden',
      explanationBn:
        'শিশুরা নিজেরাই হাসছে (সক্রিয় ও চলমান = Partizip I: `lachend`), আর আর্টিকেল `Die` (Plural Typ 1) থাকায় শেষে `-en` বসে হয়েছে **"lachenden"**!',
      explanationEn:
        'Because the children are actively laughing right now, use Participle I ("lachend") with the Plural Type 1 ending "-en": "lachenden".'
    },
    {
      id: 'ex-b1-k29-02',
      type: 'fillBlank',
      promptBn: 'সমাপ্ত / ব্যবহৃত অবস্থা („আগেই ব্যবহৃত হয়েছে“) -> Partizip II + Typ 2 Neutrum রূপটি বসাও:',
      promptDe: 'Für mein erstes Ausbildungsjahr habe ich mir ein günstiges ___ Fahrrad gekauft.',
      choices: ['gebrauchtes', 'gebrauchendes', 'gebrauchte', 'gebrauchten'],
      answer: 'gebrauchtes',
      explanationBn:
        'সাইকেলটি আগেই ব্যবহৃত হয়েছে (Passive/সমাপ্ত = Partizip II: `gebraucht`), আর `ein` + Neutrum Akkusativ হওয়ায় `-es` বসেছে: **"gebrauchtes"**!',
      explanationEn:
        'A bicycle that has already been used requires Participle II ("gebraucht") with the neuter accusative "-es" ending after "ein": "gebrauchtes".'
    },
    {
      id: 'ex-b1-k29-03',
      type: 'fillBlank',
      promptBn: '„ohne ein gut ___ Internet“ (Partizip I + Typ 2 Neutrum): সঠিক উত্তর কোনটি?',
      promptDe: 'Ohne ein gut ___ Internet kann man heute kaum noch effektiv im Homeoffice arbeiten.',
      choices: ['funktionierendes', 'funktioniertes', 'funktionierende', 'funktionierenden'],
      answer: 'funktionierendes',
      explanationBn:
        'ইন্টারনেটটি সক্রিয়ভাবে কাজ করছে (Partizip I: `funktionierend`), আর `ein` + Neutrum (`das Internet`) হওয়ায় `-es` নেবে: **"funktionierendes"**!',
      explanationEn:
        'Working internet is an active ongoing quality (Participle I: "funktionierend") and takes "-es" after "ein" for neuter "das Internet".'
    },
    {
      id: 'ex-b1-k29-04',
      type: 'fillBlank',
      promptBn: 'Wortbildung প্রত্যয় টেস্ট („বিনামূল্যে / খরচ ছাড়া“): শূন্যস্থানে কী বসবে?',
      promptDe: 'In dieser App sind alle Grammatikübungen für alle angemeldeten Lernenden völlig ___.',
      choices: ['kostenlos', 'kostenbar', 'unkosten', 'kostenvoll'],
      answer: 'kostenlos',
      explanationBn:
        '"-los" প্রত্যয় মানে "ছাড়া / বিহীন" -> `Kosten` (খরচ) + `-los` = **"kostenlos"** (বিনামূল্যে / ফ্রি)!',
      explanationEn:
        'The suffix "-los" means "without / free of", so "kostenlos" means "free of charge".'
    },
    {
      id: 'ex-b1-k29-05',
      type: 'transform',
      promptBn: 'Relativsatz (Aktiv) থেকে সংক্ষিপ্ত Partizip I রূপান্তর: সঠিক B1 বাক্য কোনটি?',
      promptDe: 'Relativsatz: „Ein Kind, das schläft, sollte man nicht unnötig wecken.“',
      choices: [
        'Ein schlafendes Kind sollte man nicht unnötig wecken.',
        'Ein geschlafenes Kind sollte man nicht unnötig wecken.',
        'Ein schlafende Kind sollte man nicht unnötig wecken.',
        'Ein schlafendes Kind sollte man nicht unnötig zu wecken.'
      ],
      answer: 'Ein schlafendes Kind sollte man nicht unnötig wecken.',
      explanationBn:
        '"das schläft" = সক্রিয় চলমান ঘুম (Partizip I: `schlafend`) + "Ein Kind" (Neutrum Akkusativ `-es`) = **"Ein schlafendes Kind"**!',
      explanationEn:
        '"that is sleeping" compresses to the active Participle I "schlafend" plus the neuter "-es" ending: "Ein schlafendes Kind".'
    },
    {
      id: 'ex-b1-k29-06',
      type: 'transform',
      promptBn: 'Relativsatz (Passiv) থেকে সংক্ষিপ্ত Partizip II রূপান্তর („reparieren“ -এ „ge-“ সাবধান!):',
      promptDe: 'Relativsatz: „Wir holen heute den Laptop ab, der gestern repariert wurde.“',
      choices: [
        'Wir holen heute den reparierten Laptop ab.',
        'Wir holen heute den reparierenden Laptop ab.',
        'Wir holen heute den reparierte Laptop ab.',
        'Wir holen heute den gereparierten Laptop ab.'
      ],
      answer: 'Wir holen heute den reparierten Laptop ab.',
      explanationBn:
        '"der repariert wurde" = সমাপ্ত প্যাসিভ (Partizip II: `repariert` — কোনো `ge-` নেই!) + `den` (Mask. Akk. `-en`) = **"den reparierten Laptop"**!',
      explanationEn:
        'Past passive "that was repaired" compresses to Participle II "repariert" (no "ge-" on "-ieren" verbs) plus "-en": "den reparierten Laptop".'
    },
    {
      id: 'ex-b1-k29-07',
      type: 'transform',
      promptBn: 'Goethe B1 Lesen Wortbildung ডিকোডিং: নিচের শব্দজোটের সঠিক অর্থ কোনটি?',
      promptDe: 'টেক্সটের ফ্রেজ: „eine unverständliche und fehlerhafte Bedienungsanleitung“',
      choices: [
        'eine Anleitung, die man nicht verstehen kann und die viele Fehler hat',
        'eine Anleitung, die sehr leicht verständlich und ohne Fehler ist',
        'eine Anleitung, die man kostenlos im Internet finden kann',
        'eine Anleitung, die perfekt und vollständig geschrieben wurde'
      ],
      answer: 'eine Anleitung, die man nicht verstehen kann und die viele Fehler hat',
      explanationBn:
        '`un-` + `verständlich` = যা বোঝা যায় না; আর `Fehler` + `-haft` = যা ভুলযুক্ত (`fehlerlos`-এর বিপরীত)!',
      explanationEn:
        '"un-" negates "verständlich" (incomprehensible) and "-haft" on "Fehler" means "full of errors / faulty".'
    },
    {
      id: 'ex-b1-k29-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে Partizip I („steigenden Preise“) যুক্ত Genitiv বাক্য গড়ো:',
      promptDe: '„বাড়তে থাকা দামের কারণে অনেক পরিবার বেশি সঞ্চয় করছে।“',
      tokens: ['viele', 'Preise', 'Wegen', 'sparen', 'mehr.', 'steigenden', 'der', 'Familien'],
      answer: 'Wegen der steigenden Preise sparen viele Familien mehr.',
      explanationBn:
        '"Wegen der steigenden Preise" (Genitiv Plural Partizip I!) + "sparen" (Pos 2) + "viele Familien mehr."।',
      explanationEn:
        '"Wegen der steigenden Preise" occupies Position 1 without a comma, followed directly by the plural verb "sparen".'
    },
    {
      id: 'ex-b1-k29-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে Partizip II („unterschriebenen Vertrag“) বাক্য তৈরি করো:',
      promptDe: '„লুকাস স্বাক্ষরিত চুক্তিপত্রটি সাথে সাথে ডাকযোগে পাঠাচ্ছেন।“',
      tokens: ['Post.', 'den', 'Lukas', 'Vertrag', 'per', 'sofort', 'schickt', 'unterschriebenen'],
      answer: 'Lukas schickt den unterschriebenen Vertrag sofort per Post.',
      explanationBn:
        '"Lukas schickt" + "den unterschriebenen Vertrag" (Mask. Akk. Partizip II `-en`) + "sofort per Post."।',
      explanationEn:
        '"Lukas schickt" is followed by the accusative object "den unterschriebenen Vertrag" and the adverbial phrase.'
    },
    {
      id: 'ex-b1-k29-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে Wortbildung („kostenlose Beratung“) বাক্য তৈরি করো:',
      promptDe: '„এই কোম্পানিটি আবেদনকারীদের জন্য বিনামূল্যে পরামর্শ সেবা দেয়।“',
      tokens: ['für', 'kostenlose', 'Diese', 'Bewerber.', 'eine', 'bietet', 'Firma', 'Beratung'],
      answer: 'Diese Firma bietet eine kostenlose Beratung für Bewerber.',
      explanationBn:
        '"Diese Firma" + "bietet" + "eine kostenlose Beratung" (`-ung` = Feminin `eine`!) + "für Bewerber."।',
      explanationEn:
        '"Beratung" (-ung) is always feminine, taking "eine kostenlose Beratung" in the accusative.'
    }
  ]
}


const b1Kapitel30: GrammarRule = {
  id: 'b1-kap-30-goethe-90-grand-synthesis',
  level: 'B1',
  chapter: 'Kapitel 30',
  category: 'Satzbau & Syntax',
  titleDe: 'Goethe-Zertifikat B1 90%+ Grand Synthesis & Exam-Day Grammar Checklist',
  titleBn: 'মিশন ৯০%+ গ্র্যান্ড সিন্থেসিস: সম্পূর্ণ ৩০ অধ্যায়ের মহা-সমন্বয় ও পরীক্ষার দিনের চূড়ান্ত চেকলিস্ট',
  titleEn: 'Goethe B1 90%+ Grand Synthesis & Exam-Day Grammar Checklist',
  formula:
    '🏆 ৯০%+ Schreiben & Sprechen "পঞ্চরত্ন" আর্কিটেকচার:\n' +
    '১) ১টি Vorfeld-Nebensatz (Da / Obwohl / Nachdem / Um ... zu) -> [Verb-Komma-Verb!]\n' +
    '২) ১টি জোড়া কানেক্টর (Einerseits ... andererseits / Nicht nur ... sondern auch / Je ... desto)\n' +
    '৩) ১টি Passiv বা Passiversatz (wird/wurde/muss ... werden বা lässt sich)\n' +
    '৪) ১টি ভদ্র Konjunktiv II (Könnten Sie...? / Ich wäre dankbar, wenn... / An deiner Stelle würde ich...)\n' +
    '৫) ১টি Relativsatz (der/den/dem/denen/dessen/was) + ১টি Genitivpräposition (wegen/trotz/innerhalb)',
  explanationBn:
    '🏆 **অভিনন্দন! তুমি ১ থেকে ৩০ অধ্যায়ের চূড়ান্ত শিখরে পৌঁছে গেছ!**\n' +
    'মার্চ ২০২৭-এ Goethe-Zertifikat B1 পরীক্ষায় **৮০–৯০%+ নম্বর** নিশ্চিত করা এবং জার্মানিতে **IT Ausbildung (Fachinformatiker)**-এর স্বপ্ন পূরণ করার জন্য এখন তোমার সম্পূর্ণ ৩০ অধ্যায়ের জ্ঞানকে একটি **পরীক্ষার দিনের যুদ্ধ-পরিকল্পনায় (Exam-Day Battle Plan)** রূপ দেওয়ার পালা:\n\n' +
    '📖 **১. Lesen (৬৫ মিনিট) — ৯০%+ সিনোনিম ও পোলারিটি রাডার:**\n' +
    'Goethe B1 Lesen-এ কখনোই টেক্সটের হুবহু শব্দ প্রশ্নে থাকে না—ব্যাকরণ বদলে অর্থকে লুকিয়ে রাখা হয়! যে ৪টি পরিবর্তন দেখলেই উত্তর ধরে ফেলবে:\n' +
    '   • **কারণ/বৈপরীত্য অদলবদল:** `weil/da <-> deshalb <-> wegen + Gen.` | `obwohl <-> trotzdem <-> trotz + Gen. <-> zwar ... aber`।\n' +
    '   • **Passiv ছদ্মবেশ:** `kann ... werden <-> lässt sich + Inf. <-> -bar` এবং `darf nicht ... werden <-> un-...-bar / verboten`।\n' +
    '   • **Konjunktiv II পোলারিটি ফ্লিপ:** টেক্সটে *"Wenn ich Geld hätte, würde ich reisen"* থাকলে সত্যি হলো *"আমি টাকা না থাকায় ভ্রমণ করছি না"*!\n' +
    '   • **সময়ের ক্রম ফাঁদ:** `Bevor A, B` = B আগে ঘটেছে; `Nachdem A, B` = A আগে ঘটেছে; `Als A, war B schon...` = B আরও আগে ঘটেছে; `bis` মানে না-হওয়া পর্যন্ত (কোনো `nicht` নেই!)।\n\n' +
    '🎧 **২. Hören (৪০ মিনিট) — টুইস্ট ও সিগন্যাল ওয়ার্ড:**\n' +
    '   • বক্তা শুরুতে যা বলে তা প্রায়ই ফাঁদ! আসল উত্তর আসে **`trotzdem, allerdings, zwar ... aber, stattdessen, eigentlich`** বলার ঠিক পরের বাক্যে!\n' +
    '   • `darf nicht` (নিষেধ) vs `muss nicht` (বাধ্যতামূলক নয়), `wird wohl` (বর্তমান অনুমান), এবং `nicht mehr` vs `noch nicht` মনোযোগ দিয়ে শুনবে।\n\n' +
    '✍️ **৩. Schreiben (৬০ মিনিট — Teil 1, 2, 3) — ৫-মিনিটের "পঞ্চরত্ন" অডিট:**\n' +
    'প্রতিটি লেখা (ইমেইল ও মতামত) শেষ করার পর শেষ ৫ মিনিটে এই **৫টি চূড়ান্ত চেক** করবে:\n' +
    '   ✅ **চেক ১ (Verb পজিশন):** মূল বাক্যে Verb কি ঠিক ২য় জায়গায়? শুরুতে `Da / Obwohl / Um...zu / Wenn` থাকলে কমার ঠিক পরের শব্দটিই কি Verb?\n' +
    '   ✅ **চেক ২ (কমা ও ডাবল-লক):** `weil, dass, obwohl, damit, um...zu, sondern, Relativsatz`-এর আগে কি কমা দিয়েছি? `Trotz des Regens`-এর পর ভুল করে কমা দিইনি তো? কোনো ডাবল-লক (`weil...deshalb`, `obwohl...trotzdem`, `ohne...kein`, `weder...kein`) আছে কি না?\n' +
    '   ✅ **চেক ৩ (Passiv ও Konjunktiv):** `ist ... worden` (`geworden` নয়!), `muss ... werden`, এবং `sein/haben/können`-এ সরাসরি `wäre/hätte/könnte` (`würde` নয়!) লিখেছি তো?\n' +
    '   ✅ **চেক ৪ (কেস ও সর্বনাম):** `sich leisten` -> `mir/dir`, `bewerben um`, `einigen auf`, `n-Deklination` (`den Kollegen, Herrn`), Plural Dativ Relativpronomen `denen` (মালিকানা `dessen/deren`), এবং `da(r)-` প্লেসহোল্ডার (`dafür, dass...`)!\n' +
    '   ✅ **চেক ৫ (বিশেষণ ও বানান):** বড় হাতের অক্ষর (`alle Nomen + etwas Neues + Sie`), `ein gutes / ein guter / viele neue` ঠিক আছে তো?\n\n' +
    '🗣️ **৪. Sprechen (১৫ মিনিট) — ৯০%+ তৈরি ফ্রেজ অস্ত্র:**\n' +
    '   • **Teil 1 (যৌথ পরিকল্পনা):** *"Wann könnten wir...?"*, *"Wäre es dir recht, wenn...?"*, *"Dann haben wir uns darauf geeinigt!"*\n' +
    '   • **Teil 2 (প্রেজেন্টেশন):** *"Einerseits ..., andererseits ..."*, *"Trotz + Genitiv"*, *"Um ... zu ..."*, *"Je konsequenter ..., desto ..."*\n' +
    '   • **Teil 3 (মতামত/প্রতিক্রিয়া):** *"Ich habe mich sehr darüber gefreut, dass..."*, *"An deiner Stelle würde ich..."*, *"Könntest du mir noch sagen, wie...?"*\n\n' +
    '🚀 **চূড়ান্ত প্রেরণা:** ব্যাকরণ কেবল নিয়ম নয়—এটা তোমার চিন্তার কাঠামো! এই ৩০টি অধ্যায়ের অনুশীলন নিয়মিত ঝালাই করলে মার্চ ২০২৭-এর পরীক্ষা এবং জার্মানিতে তোমার IT Ausbildung ইন্টারভিউ—উভয় ক্ষেত্রেই তুমি আত্মবিশ্বাসের সাথে ৯০%+ পারফর্ম করবে। Viel Erfolg auf deinem Weg nach Deutschland!',
  explanationEn:
    'This final synthesis unites all 30 chapters of B1 grammar into an exam-day strategy for achieving 80–90%+ on the Goethe-Zertifikat B1 and excelling in future German IT Ausbildung interviews. For Lesen, master cross-chapter paraphrases (causal, concessive, passive alternatives, Wortbildung, and Konjunktiv II polarity flips). For Hören, track pivot connectors ("trotzdem", "allerdings", "zwar...aber"), modals ("darf nicht" vs. "muss nicht"), and temporal clues. For Schreiben and Sprechen, deploy the Five-Jewel Architecture (one fronted subordinate clause, one two-part connector, one passive/alternative structure, one polite Konjunktiv II form, and one relative clause/genitive preposition), followed by a disciplined 5-minute audit checking verb placement, comma rules, zero double-connectors, case/preposition pairs, and adjective endings.',
  tables: [
    {
      title: '১. Goethe B1 পরীক্ষায় ৯০%+ পাওয়ার „পঞ্চরত্ন“ চেকলিস্ট (Schreiben & Sprechen)',
      headers: ['রত্ন #', 'ব্যাকরণ কাঠামো (অধ্যায়)', 'রেডি-টু-ইউজ ৯০%+ এক্সাম ফ্রেজ'],
      rows: [
        [
          '১. বাক্য শুরু',
          'Vorfeld Nebensatz (Kap 1, 2, 3, 9, 10)',
          'Da ich ... möchte, ... / Obwohl ... ist, ... / Um ... zu ..., ... / Nachdem ich ... hatte, ...'
        ],
        [
          '২. যুক্তি ও ভারসাম্য',
          'Zweiteilige Konnektoren (Kap 5, 6)',
          'Einerseits ..., andererseits ... / Nicht nur ..., sondern auch ... / Je ..., desto ...'
        ],
        [
          '৩. পেশাদারিত্ব',
          'Passiv & Passiversatz (Kap 15–18)',
          'Das Problem konnte gelöst werden. / Das lässt sich leicht ändern. / Es ist bezahlbar.'
        ],
        [
          '৪. ভদ্রতা ও পরামর্শ',
          'Konjunktiv II (Kap 19, 20)',
          'Könnten Sie mir bitte ...? / Ich wäre Ihnen dankbar, wenn ... / An deiner Stelle würde ich ...'
        ],
        [
          '৫. গভীরতা ও সংক্ষিপ্তি',
          'Relativsätze, Genitiv & da- (Kap 22–28)',
          '..., denen ich danke / ..., was mich sehr freut / Trotz des Regens ... / Ich freue mich darauf, ...'
        ]
      ]
    },
    {
      title: '২. শেষ ৫-মিনিটের "ভুল-খোঁজা এক্স-রে" (সবচেয়ে বেশি নম্বর বাঁচায়!)',
      headers: ['অডিট ধাপ', 'নিজেকে কোন প্রশ্ন করবে?', 'সবচেয়ে সাধারণ ভুল (সাথে সাথে ঠিক করো!)'],
      rows: [
        [
          '১. Verb অবস্থান',
          'Nebensatz-এ Verb শেষে গেছে তো? Vorfeld-এর পর Verb Pos 2-এ?',
          '❌ Obwohl es regnet, ich bleibe da. -> ✅ Obwohl es regnet, bleibe ich da.'
        ],
        [
          '২. কমা ও ডাবল-লক',
          'দুটি কানেক্টর বা দুটি নেগেটিভ একসাথে দিইনি তো?',
          '❌ Weil ... deshalb / Obwohl ... trotzdem / ohne keinen -> একটি বাদ দাও!'
        ],
        [
          '৩. Passiv & Konj. II',
          'Perfekt Passiv-এ „worden“ আছে তো? „würde + haben/sein“ দিইনি তো?',
          '❌ hat repariert geworden -> ✅ ist repariert worden | ❌ würde haben -> ✅ hätte'
        ],
        [
          '৪. কেস, প্রিপ. ও বিশেষণ',
          'mir (leisten), um (bewerben), denen vs deren, Typ 1/2/3 ঠিক?',
          '❌ sich mich leisten -> ✅ mir leisten | ❌ Wegen dem Regen -> ✅ Wegen des Regens'
        ]
      ]
    },
    {
      title: '৩. Goethe B1 Lesen & Hören-এর সর্বশেষ সিনোনিম ফ্ল্যাশ-ম্যাপ',
      headers: ['টেক্সট / অডিওতে শুনলে বা দেখলে', 'প্রশ্নে যা থাকবে (লুকানো সমার্থক অর্থ)'],
      rows: [
        ['Trotz des schlechten Wetters / Die Arbeit ist zwar schwer, aber...', 'Obwohl das Wetter schlecht war / Sie arbeiten trotzdem'],
        ['Die Datei lässt sich nicht öffnen / unlesbar / nicht zu ändern', 'Die Datei kann nicht geöffnet / gelesen / geändert werden'],
        ['Wenn er mehr Zeit hätte, käme er mit.', 'Er hat keine Zeit, deshalb kommt er nicht mit.'],
        ['Er wird wohl noch beim Kunden sein.', 'Er ist wahrscheinlich gerade jetzt beim Kunden.'],
        ['Man muss das Formular nicht heute abgeben (muss nicht!).', 'Es ist nicht nötig, das Formular heute abzugeben (কিন্তু নিষেধ নয়!)।']
      ]
    },
    {
      title: '৪. ৪-ধরনের ৯০%+ মাস্টার বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Verbklammer / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Da + um...zu)',
          'Da ich eine IT-Ausbildung beginnen möchte,',
          'trainiere',
          'ich täglich intensiv,',
          'um sicher auf Deutsch zu kommunizieren.'
        ],
        [
          'হ্যাঁ-বোধক (Einerseits + je...desto)',
          'Einerseits',
          'erfordert',
          'Sprache Geduld, andererseits: Je öfter man übt,',
          'desto sicherer wird man.'
        ],
        [
          'না-বোধক (weder + leisten + weil)',
          'Als neuer Azubi',
          'kann',
          'ich mir weder ein Auto noch eine teure Wohnung',
          'leisten, weil mein Gehalt nicht reicht.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Könnten + Rel. + Passiv)',
          '∅ (Ja/Nein-Frage)',
          'Könnten',
          'Sie mir bitte mitteilen,',
          'ob mein Antrag, den ich schickte, bearbeitet worden ist?'
        ],
        [
          'W-প্রশ্ন (Worauf + um...zu)',
          'Worauf',
          'sollte',
          'man bei einem Gespräch besonders',
          'achten, um einen professionellen Eindruck zu hinterlassen?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. গোল্ডেন ৩০-অধ্যায় নিয়ম #১ — **Verb-ই বস**: জার্মান বাক্যের হৃদপিণ্ড হলো Verb। মূল বাক্যে Pos 2, প্রশ্ন ও `Wenn`-ছাড়া কন্ডিশনালে Pos 1, আর যেকোনো Nebensatz-এ (`weil, da, obwohl, sodass, damit, wenn, als, nachdem, bevor, während, sodass, Relativsatz`) একদম শেষে!',
    '২. গোল্ডেন নিয়ম #২ — **Vorfeld মানেই Inversion**: বাক্যের শুরুতে Subject বাদে অন্য যাই বসুক না কেন (সময়, `Deshalb`, `Trotz des Regens`, `Darüber`, বা পুরো `Da / Obwohl / Nachdem`-বাক্য)—তার পরের শব্দটিই হবে কনজুগেটেড Verb!',
    '৩. গোল্ডেন নিয়ম #৩ — **বৈচিত্র্য আনো, রিপিট নয়**: একই লেখায় সবসময় `weil` আর `aber` লিখো না। একবার `Da...`, একবার `Trotz + Genitiv`, একবার `Einerseits... andererseits`, একবার `Relativsatz`, আর একবার `Konjunktiv II` ব্যবহার করো!',
    '৪. গোল্ডেন নিয়ম #৪ — **অডিট ছাড়া খাতা দেবে না**: পরীক্ষার শেষ ৫ মিনিট কেবল নিজের লেখা `Verb-Position`, `Komma`, `Double-Connectors`, আর `Article/Adjective/Case` চেক করার জন্য বরাদ্দ রাখো—এতেই ১০–১৫% বাড়তি নম্বর বেঁচে যায়!'
  ],
  examTrapsBn: [
    'চূড়ান্ত সতর্কতা ১ (টপ ৫ Write-Time এরর): ১) `weil/obwohl`-এর পর Verb শেষে না নেওয়া, ২) `Obwohl ... trotzdem` বা `Weil ... deshalb` ডাবল-লক, ৩) `Trotz des Regens, ich gehe...` কমা+অর্ডার ভুল, ৪) `ohne keinen` / `bis nicht` ডাবল-নেগেটিভ, ৫) `ist gemacht geworden` (`worden`-এর বদলে `geworden`)। এই ৫টি শূন্যে নামাতে পারলে Schreiben-এ ৮৫–৯৫% নিশ্চিত!',
    'চূড়ান্ত সতর্কতা ২ (টপ ৩ Relativsatz ও কেস এরর): ১) `mit dem Mann, dem...` (মূল বাক্যের কেস নকল করা), ২) `den` বনাম `denen` বনাম `deren` (Plural Dativ `denen` vs মালিকানা `deren`), ৩) `sich mich leisten` (সর্বদা `mir/dir`!), এবং `Worauf` মানুষের জন্য ব্যবহার (`Auf wen?`)।',
    'চূড়ান্ত সতর্কতা ৩ (`werden` পরিবারের ৫-রূপ): `wird + Inf.` (Futur/অনুমান), `wird + Part. II` (Präs. Passiv), `wurde + Part. II` (Prät. Passiv), `ist + Part. II + worden` (Perf. Passiv), `würde + Inf.` (Konjunktiv II)।',
    'চূড়ান্ত সতর্কতা ৪ (Lesen সময় ও পোলারিটি): `Bevor A, B` vs `Nachdem A, B` (কখন কোনটি আগে ঘটল?), `darf nicht` vs `muss nicht`, এবং `Konjunktiv II`-এর বিপরীত বাস্তবতা—এই তিনটি পরীক্ষার সময় প্রশ্নের পাশে ছোট তীর/চিহ্ন দিয়ে মিলিয়ে নিলে কখনোই ফাঁদে পা দেবে না!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Da ich im nächsten Jahr eine anspruchsvolle IT-Ausbildung beginnen möchte, trainiere ich täglich, um sicher auf Deutsch zu kommunizieren.',
      pronunciationBn: 'দা ইখ ইম নেখ্সটেন ইয়ার আইনে আনশ্প্রুখ্সফলে আই-টি-আউসবিল্ডুং বেগিনেন ম্যোখটে, ট্রেনিরে ইখ টেগলিখ, উম জিখার আউফ ডয়েশ সু কমুনিসিরেন।',
      meaningEn: 'Since I want to start a demanding IT apprenticeship next year, I train daily in order to communicate confidently in German.',
      meaningBn: 'যেহেতু আগামী বছর আমি একটি চ্যালেঞ্জিং আইটি আউসবিল্ডুং শুরু করতে চাই, তাই আত্মবিশ্বাসের সাথে জার্মান ভাষায় যোগাযোগ করার জন্য আমি প্রতিদিন অনুশীলন করছি।',
      kind: 'affirmative',
      noteBn: 'কম্বো: Kap 1 ("Da..." Vorfeld + Verb-Komma-Verb) + Kap 27 ("eine anspruchsvolle") + Kap 3 ("um ... zu kommunizieren")!',
      positionGrid: {
        pos1: 'Da ich ... eine IT-Ausbildung beginnen möchte,',
        pos2: 'trainiere',
        pos3: 'ich täglich,',
        ende: 'um sicher auf Deutsch zu kommunizieren.'
      }
    },
    {
      german: 'Obwohl der neue Arbeitsvertrag, den ich gestern erhalten habe, ziemlich lang ist, wurde jeder Punkt sehr verständlich formuliert.',
      pronunciationBn: 'অবভোল ডেয়ার নয়ে আরবাইটসফেয়ারট্রাগ, ডেন ইখ গেস্টার্ন এয়ারহাল্টেন হাবে, সিমলিখ লাং ইস্ট, ভুর্ডে ইয়েডার পুঙ্কট জেয়ার ফেয়ারশ্টেন্ডলিখ ফর্মুলিয়ার্ট।',
      meaningEn: 'Although the new employment contract, which I received yesterday, is quite long, every point was formulated very clearly.',
      meaningBn: 'যদিও নতুন চাকরির চুক্তিপত্রটি, যা আমি গতকাল পেয়েছি, বেশ দীর্ঘ, তবুও প্রতিটি পয়েন্ট খুব বোধগম্যভাবে লেখা হয়েছে।',
      kind: 'affirmative',
      noteBn: 'এলিট B1 স্যান্ডউইচ: Kap 2 ("Obwohl") + ভেতরে Kap 22 Relativsatz (", den ich gestern erhalten habe,") + Kap 16 ("wurde ... formuliert") + Kap 18 ("verständlich")!',
      positionGrid: {
        pos1: 'Obwohl der Arbeitsvertrag, den ich erhielt, lang ist,',
        pos2: 'wurde',
        pos3: 'jeder Punkt sehr verständlich',
        ende: 'formuliert.'
      }
    },
    {
      german: 'Einerseits erfordert eine Fremdsprache viel Geduld, andererseits gilt die goldene Regel: Je regelmäßiger man übt, desto sicherer wird man.',
      pronunciationBn: 'আইনার্জাইটস এয়ারফর্ডার্ট আইনে ফ্রেমডশ্প্রাখে ফিল গেডুল্ড, আন্ডারার্জাইটস গিল্ট ডি গোল্ডেনে রেগেল: ইয়ে রেগেলমেসিগার মান উবট, ডেস্টো জিখেরার ভিয়ার্ড মান।',
      meaningEn: 'On the one hand, a foreign language requires a lot of patience; on the other hand, the golden rule applies: the more regularly one practices, the more confident one becomes.',
      meaningBn: 'একদিকে একটি বিদেশি ভাষার জন্য অনেক ধৈর্যের প্রয়োজন, অন্যদিকে সোনালী নিয়মটি প্রযোজ্য: যত নিয়মিত অনুশীলন করা হয়, তত বেশি আত্মবিশ্বাসী হওয়া যায়।',
      kind: 'affirmative',
      noteBn: 'Sprechen Teil 2-এর জন্য নিখুঁত উপসংহার: Kap 6 ("Einerseits ... andererseits" + "Je ..., desto ...")!',
      positionGrid: {
        pos1: 'Einerseits',
        pos2: 'erfordert',
        pos3: 'eine Fremdsprache viel Geduld, andererseits: Je regelmäßiger man übt,',
        ende: 'desto sicherer wird man.'
      }
    },
    {
      german: 'Nachdem wir alle Vorschläge verglichen hatten, haben wir uns auf einen Plan geeinigt, sodass wir uns alle darauf freuen können.',
      pronunciationBn: 'নাখডেম ভিয়ার আলে ফোরশ্লেগে ফেয়ারগ্লিখেন হাটেন, হাবেন ভিয়ার উন্স আউফ আইনেন প্লান গেআইনিগট, জোডাস ভিয়ার উন্স আলে ডারাউফ ফ্রয়েন ক্যোনেন।',
      meaningEn: 'After we had compared all suggestions, we agreed on a plan, so that we can all look forward to it.',
      meaningBn: 'আমরা সব প্রস্তাব তুলনা করার পর একটি পরিকল্পনায় একমত হয়েছি, যার ফলে আমরা সবাই সেটির জন্য আনন্দিত হতে পারি।',
      kind: 'affirmative',
      noteBn: 'কম্বো: Kap 10 ("Nachdem ... hatten") + Kap 13 ("sich einigen auf") + Kap 1 ("sodass") + Kap 28 ("darauf")!',
      positionGrid: {
        pos1: 'Nachdem wir alle Vorschläge verglichen hatten,',
        pos2: 'haben',
        pos3: 'wir uns auf einen Plan geeinigt,',
        ende: 'sodass wir uns alle darauf freuen können.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Als neuer Azubi kann ich mir momentan weder ein eigenes Auto noch eine teure Wohnung leisten, weil mein Gehalt noch nicht reicht.',
      pronunciationBn: 'আল্স নয়ার আজুবি কান ইখ মিয়ার মোমেন্টান ভেডার আইন আইগেনেস আউটো নখ আইনে টয়রে ভোনুং লাইস্টেন, ভাইল মাইন গেহাল্ট নখ নিখট রাইখট।',
      meaningEn: 'As a new trainee, I can currently afford neither my own car nor an expensive apartment because my salary is not enough yet.',
      meaningBn: 'নতুন শিক্ষানবিশ হিসেবে আমি এই মুহূর্তে না নিজের একটি গাড়ি, না একটি দামি বাসার খরচ বহন করতে পারি, কারণ আমার বেতন এখনো যথেষ্ট নয়।',
      kind: 'negative',
      noteBn: 'কম্বো: Kap 27 ("Als neuer Azubi") + Kap 13 ("mir ... leisten") + Kap 5 ("weder ... noch") + Kap 1 ("weil ... noch nicht")!',
      positionGrid: {
        pos1: 'Als neuer Azubi',
        pos2: 'kann',
        pos3: 'ich mir weder ein Auto noch eine Wohnung',
        ende: 'leisten, weil mein Gehalt noch nicht reicht.'
      }
    },
    {
      german: 'Das alte Programm lässt sich nicht mehr starten, ohne eine Fehlermeldung zu zeigen, bis das dringende Update endlich installiert wird.',
      pronunciationBn: 'দাস আল্টে প্রোগ্রাম লেস্ট জিখ নিখট মেয়ার শ্টার্টেন, ওনে আইনে ফেলারমেল্ডুং সু সাইগেন, বিস দাস ড্রিঙ্গেন্ডে আপডেট এন্ডলিখ ইনস্টালিয়ার্ট ভিয়ার্ড।',
      meaningEn: 'The old program can no longer be started without showing an error message until the urgent update is finally installed.',
      meaningBn: 'জরুরি আপডেটটি অবশেষে ইনস্টল না হওয়া পর্যন্ত একটি এরর মেসেজ দেখানো ছাড়া পুরোনো প্রোগ্রামটি আর চালু করা যায় না।',
      kind: 'negative',
      noteBn: 'কম্বো: Kap 18 ("lässt sich nicht mehr") + Kap 4 ("ohne eine ... zu zeigen") + Kap 8 & 15 ("bis ... installiert wird" — কোনো `nicht` নেই!)।',
      positionGrid: {
        pos1: 'Das alte Programm',
        pos2: 'lässt',
        pos3: 'sich nicht mehr starten, ohne eine Fehlermeldung zu zeigen,',
        ende: 'bis das dringende Update ... installiert wird.'
      }
    },
    {
      german: 'Trotz meiner langen Erfahrung könnte ich dieses komplexe System ohne eine genaue Anleitung leider nicht sofort allein bedienen.',
      pronunciationBn: 'ট্রটস মাইনার লাঙ্গেন এয়ারফারুং ক্যোন্টে ইখ ডিজেস কমপ্লেক্সে সিস্টেম ওনে আইনে গেনাউয়ে আনলাইটুং লাইডার নিখট জোফর্ট আলাইন বেডিনেন।',
      meaningEn: 'Despite my long experience, I unfortunately could not immediately operate this complex system alone without precise instructions.',
      meaningBn: 'আমার দীর্ঘ অভিজ্ঞতা সত্ত্বেও সুনির্দিষ্ট নির্দেশিকা ছাড়া দুর্ভাগ্যবশত আমি এখনই একা এই জটিল সিস্টেমটি চালাতে পারতাম না।',
      kind: 'negative',
      noteBn: 'কম্বো: Kap 2 & 25 ("Trotz meiner langen Erfahrung" — কমা নেই!) + Kap 19 ("könnte ich ... nicht ... bedienen")!',
      positionGrid: {
        pos1: 'Trotz meiner langen Erfahrung',
        pos2: 'könnte',
        pos3: 'ich dieses komplexe System ohne Anleitung leider nicht allein',
        ende: 'bedienen.'
      }
    },
    {
      german: 'Während der erfahrene Spezialist dem neuen Kunden alles ruhig erklärte, unterbrach ihn niemand, sodass keine Missverständnisse entstanden.',
      pronunciationBn: 'ভ্যারেন্ড ডেয়ার এয়ারফারেনে শ্পেটসিয়ালিস্ট ডেম নয়েইন কুন্ডেন আলেস রুইখ এয়ার্ক্লেয়ার্টে, উন্টারব্রাখ ইন নিমান্ড, জোডাস কাইনে মিসফেয়ারশ্টেন্ডনিসে এন্টশ্টান্ডেন।',
      meaningEn: 'While the experienced specialist calmly explained everything to the new customer, nobody interrupted him, so that no misunderstandings arose.',
      meaningBn: 'অভিজ্ঞ বিশেষজ্ঞ যখন নতুন গ্রাহককে সবকিছু শান্তভাবে বুঝিয়ে বলছিলেন, তখন কেউ তাঁকে বাধা দেননি, যার ফলে কোনো ভুল বোঝাবুঝি তৈরি হয়নি।',
      kind: 'negative',
      noteBn: 'কম্বো: Kap 8 ("Während") + Kap 26 ("dem neuen Kunden") + Kap 11 ("erklärte / unterbrach / entstanden") + Kap 1 ("sodass keine")!',
      positionGrid: {
        pos1: 'Während der Spezialist dem neuen Kunden alles erklärte,',
        pos2: 'unterbrach',
        pos3: 'ihn niemand,',
        ende: 'sodass keine Missverständnisse entstanden.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Könnten Sie mir bitte kurz mitteilen, ob mein Antrag, den ich letzte Woche abgeschickt habe, schon bearbeitet worden ist?',
      pronunciationBn: 'ক্যোন্টেন জি মিয়ার বিটে কুর্টস মিটটাইলন, অব মাইন আনট্রাগ, ডেন ইখ লেটসটে ভোখে আবগেশিকট হাবে, শোন বেআরবাইটেট ভর্ডেন ইস্ট?',
      meaningEn: 'Could you please briefly let me know whether my application, which I sent last week, has already been processed?',
      meaningBn: 'আপনি কি অনুগ্রহ করে আমাকে সংক্ষেপে জানাতে পারেন, গত সপ্তাহে আমি যে আবেদনটি পাঠিয়েছিলাম সেটি ইতিমধ্যেই প্রক্রিয়াজাত করা হয়েছে কি না?',
      kind: 'yesNoQuestion',
      noteBn: 'Schreiben Teil 1/3-এর ৯০%+ গোল্ডেন বাক্য: Kap 19 ("Könnten Sie...") + Kap 22 (", den ich abgeschickt habe,") + Kap 16 ("bearbeitet worden ist?")!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Könnten',
        pos3: 'Sie mir bitte kurz',
        ende: 'mitteilen, ob mein Antrag, den ich ... habe, bearbeitet worden ist?'
      }
    },
    {
      german: 'Lässt sich unser gemeinsamer Termin vielleicht auf Freitagvormittag verschieben, oder muss die Präsentation schon am Donnerstag stattfinden?',
      pronunciationBn: 'লেস্ট জিখ উনজার গেমাইনজামার টার্মিন ফিলাইখট আউফ ফ্রাইটাগফোরমিটাগ ফেয়ারশিবেন, ওডার মুস ডি প্রেজেন্টাটসিওন শোন আম ডনার্সটাগ শ্টাটফিন্ডেন?',
      meaningEn: 'Can our joint appointment perhaps be postponed to Friday morning, or does the presentation already have to take place on Thursday?',
      meaningBn: 'আমাদের সম্মিলিত অ্যাপয়েন্টমেন্টটি কি অনুগ্রহ করে শুক্রবার সকালে পিছিয়ে দেওয়া যায়, নাকি প্রেজেন্টেশনটি বৃহস্পতিবারেই অনুষ্ঠিত হতে হবে?',
      kind: 'yesNoQuestion',
      noteBn: 'Kap 18 ("Lässt sich ... verschieben") + Kap 27 ("unser gemeinsamer Termin") + চমৎকার অফিস/পরীক্ষা প্রশ্ন!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Lässt',
        pos3: 'sich unser gemeinsamer Termin auf Freitag verschieben,',
        ende: 'oder muss die Präsentation am Donnerstag stattfinden?'
      }
    },
    {
      german: 'Würden Sie ein so gutes Angebot aus Hamburg sofort annehmen, wenn Sie dafür innerhalb eines Monats umziehen müssten?',
      pronunciationBn: 'ভ্যুর্ডেন জি আইন জো গুটেস আনগেবোট আউস হামবুর্গ জোফর্ট আননেমেন, ভেন জি ডাফ্যুয়ার ইনারহাল্ব আইনেস মোনাটস উমসিয়েন ম্যুসটেন?',
      meaningEn: 'Would you accept such a good offer from Hamburg immediately if you had to move within one month for it?',
      meaningBn: 'সেজন্য আপনাকে যদি এক মাসের মধ্যেই বাসা বদলাতে হতো, তাহলে আপনি কি হামবুর্গের এত ভালো একটি প্রস্তাব সাথে সাথেই গ্রহণ করতেন?',
      kind: 'yesNoQuestion',
      noteBn: 'Kap 20 ("Würden Sie ... wenn ... müssten") + Kap 28 ("dafür") + Kap 25 ("innerhalb eines Monats")!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Würden',
        pos3: 'Sie ein so gutes Angebot sofort',
        ende: 'annehmen, wenn Sie dafür innerhalb eines Monats umziehen müssten?'
      }
    },
    {
      german: 'Hast du eigentlich rechtzeitig daran gedacht, alle wichtigen Dateien zu sichern, bevor der Computer gestern neu gestartet wurde?',
      pronunciationBn: 'হাস্ট দু আইগেন্টলিখ রেখটসাইটিখ ডারান গেডাখট, আলে ভিখটিগেন ডাটাইন সু জিখার্ন, বেফোর ডেয়ার কম্পিউটার গেস্টার্ন নয় গেশ্টার্টেট ভুর্ডে?',
      meaningEn: 'Did you actually remember in time to back up all important files before the computer was restarted yesterday?',
      meaningBn: 'গতকাল কম্পিউটারটি রিস্টার্ট করার আগে তুমি কি আসলেই সময়মতো সব গুরুত্বপূর্ণ ফাইল ব্যাকআপ করার কথা মনে রেখেছিলে?',
      kind: 'yesNoQuestion',
      noteBn: 'Kap 28 ("daran gedacht") + Kap 4 ("zu sichern") + Kap 9 & 16 ("bevor ... neu gestartet wurde?")!',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Hast',
        pos3: 'du rechtzeitig daran',
        ende: 'gedacht, alle Dateien zu sichern, bevor der PC ... gestartet wurde?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Worauf sollte man bei einem Vorstellungsgespräch ganz besonders achten, um beim Arbeitgeber einen professionellen Eindruck zu hinterlassen?',
      pronunciationBn: 'ভোরাউফ জোল্টে মান বাই আইনেম ফোরশ্টেলুংসগেশ্প্রেখ গান্স বেজন্ডার্স আখটেন, উম বাইম আরবাইটগেবার আইনেন প্রোফেসিওনেলেন আইনড্রুক সু হিন্টারলাসেন?',
      meaningEn: 'What should one pay particular attention to in a job interview in order to leave a professional impression with the employer?',
      meaningBn: 'নিয়োগকর্তার কাছে একটি পেশাদার প্রভাব ফেলার জন্য চাকরির ইন্টারভিউয়ে কোন বিষয়গুলোর প্রতি বিশেষভাবে মনোযোগ দেওয়া উচিত?',
      kind: 'wQuestion',
      noteBn: 'IT Ausbildung-এর ইন্টারভিউ প্রস্তুতিমূলক প্রশ্ন: Kap 28 ("Worauf") + Kap 19 ("sollte") + Kap 3 ("um ... zu hinterlassen")!',
      positionGrid: {
        pos1: 'Worauf',
        pos2: 'sollte',
        pos3: 'man bei einem Vorstellungsgespräch besonders',
        ende: 'achten, um ... einen professionellen Eindruck zu hinterlassen?'
      }
    },
    {
      german: 'Wie könnte der Informationsaustausch in unserem Unternehmen verbessert werden, damit alle Abteilungen rechtzeitig Bescheid wissen?',
      pronunciationBn: 'ভি ক্যোন্টে ডেয়ার ইনফর্ম্যাটসিওন্সআউসটাউশ ইন উনজেরেম উন্টারনেমেন ফেয়ারবেসার্ট ভেয়ার্ডেন, ডামিট আলে আবটাইলুঙ্গেন রেখটসাইটিখ বেশাইড ভিসেন?',
      meaningEn: 'How could the exchange of information in our company be improved so that all departments know in good time?',
      meaningBn: 'আমাদের প্রতিষ্ঠানে তথ্য আদান-প্রদান কীভাবে উন্নত করা যেতে পারে, যাতে সব বিভাগ সময়মতো বিষয়টি জানতে পারে?',
      kind: 'wQuestion',
      noteBn: 'Kap 17 & 21 ("könnte ... verbessert werden") + Kap 3 ("damit ... wissen")!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'könnte',
        pos3: 'der Informationsaustausch ... verbessert',
        ende: 'werden, damit alle Abteilungen rechtzeitig Bescheid wissen?'
      }
    },
    {
      german: 'Welche bekannte IT-Firma, deren Produkte weltweit genutzt werden, würdest du einem jungen Fachinformatiker als Ausbildungsbetrieb empfehlen?',
      pronunciationBn: 'ভেল্খে বেকান্টে আই-টি-ফির্মা, ডেরেন প্রডুক্টে ভেল্টভাইট গেনুটসট ভেয়ার্ডেন, ভ্যুর্ডেস্ট দু আইনেম ইয়ুঙ্গেন ফাখইনফরমাটিকার আল্স আউসবিল্ডুংসবেট্রিব এম্পফেলেন?',
      meaningEn: 'Which well-known IT company, whose products are used worldwide, would you recommend to a young IT specialist as a training company?',
      meaningBn: 'কোন পরিচিত আইটি কোম্পানিটি, যার পণ্য বিশ্বজুড়ে ব্যবহৃত হয়, তুমি একজন তরুণ ফাখইনফরমাটিকারকে প্রশিক্ষণ প্রতিষ্ঠান হিসেবে সুপারিশ করবে?',
      kind: 'wQuestion',
      noteBn: 'চূড়ান্ত সমন্বয়: Kap 24 ("deren Produkte") + Kap 15 ("genutzt werden") + Kap 19 ("würdest") + Kap 27 ("einem jungen")!',
      positionGrid: {
        pos1: 'Welche IT-Firma, deren Produkte weltweit genutzt werden,',
        pos2: 'würdest',
        pos3: 'du einem jungen Fachinformatiker als Ausbildungsbetrieb',
        ende: 'empfehlen?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k30-01',
      type: 'fillBlank',
      promptBn: 'শুরুতে Genitiv ফ্রেজ (কমা নেই!) ও বৈপরীত্য দেখে সঠিক শব্দ বসাও:',
      promptDe: '___ meines großen Zeitdrucks habe ich den gesamten Bericht pünktlich fertiggestellt.',
      choices: ['Trotz', 'Obwohl', 'Trotzdem', 'Wegen'],
      answer: 'Trotz',
      explanationBn:
        '"meines großen Zeitdrucks" একটি Genitiv ফ্রেজ (কোনো Verb বা কমা নেই!) এবং সময়ের চাপের বিপরীতে কাজ শেষ করার সাফল্য বোঝাচ্ছে -> তাই **"Trotz"**!',
      explanationEn:
        '"meines großen Zeitdrucks" is a genitive noun phrase (no verb, no comma) expressing contrast, which requires "Trotz".'
    },
    {
      id: 'ex-b1-k30-02',
      type: 'fillBlank',
      promptBn: 'Konjunktiv II + Passiv + ৩-ক্রিয়ার Nebensatz ক্রম টেস্ট: শূন্যস্থানে কী বসবে?',
      promptDe: 'Ich bin sicher, dass dieses technische Problem gemeinsam sehr schnell gelöst werden ___.',
      choices: ['könnte', 'worden', 'geworden', 'sollten'],
      answer: 'könnte',
      explanationBn:
        '"dass"-বাক্যে আগে `gelöst werden` (Partizip II + Infinitiv `werden`) রয়েছে! একবচন Subject ("dieses technische Problem") বলে সবার শেষে Konjunktiv II মোডাল **"könnte"** বসবে।',
      explanationEn:
        'In the "dass" clause, the singular subject "dieses technische Problem" requires the singular modal "könnte" at the very end after "gelöst werden".'
    },
    {
      id: 'ex-b1-k30-03',
      type: 'fillBlank',
      promptBn: '„denen“ বনাম „deren“ (Dativ সাহায্য করা vs মালিকানা!): সঠিক Relativpronomen বেছে নাও:',
      promptDe: 'Die neuen Kollegen, ___ wir gestern beim Umzug geholfen haben, kommen heute zum Kaffee.',
      choices: ['denen', 'deren', 'dessen', 'die'],
      answer: 'denen',
      explanationBn:
        'এখানে কোনো মালিকানাধীন Noun নেই, বরং ভেতরে Dativ-Verb `helfen` ("যাঁদেরকে সাহায্য করেছি") আছে! Plural Dativ-এ তাই **"denen"** বসে।',
      explanationEn:
        'Because "helfen" takes a dative plural recipient (and no possessed noun follows), use "denen" (not "deren").'
    },
    {
      id: 'ex-b1-k30-04',
      type: 'fillBlank',
      promptBn: 'Schreiben Teil 1 প্লেসহোল্ডার („danken für“ + „dass“): শূন্যস্থানে কী বসবে?',
      promptDe: 'Ich danke Ihnen vielmals ___, dass Sie meinen Termin so freundlich verschoben haben.',
      choices: ['dafür', 'darüber', 'darauf', 'wofür'],
      answer: 'dafür',
      explanationBn:
        '"jemandem danken **für** (+ Akk.)" -> `dass`-বাক্যের আগে প্লেসহোল্ডার হিসেবে **"dafür"** বসে!',
      explanationEn:
        '"danken für" pairs with the placeholder "dafür" before a "dass" clause.'
    },
    {
      id: 'ex-b1-k30-05',
      type: 'transform',
      promptBn: 'চূড়ান্ত A2 -> ৯০%+ B1 রূপান্তর (Schreiben-এর গোল্ড স্ট্যান্ডার্ড): সঠিক বাক্য কোনটি?',
      promptDe: 'A2: „Ich habe wenig Zeit. Trotzdem lerne ich Deutsch. Ich möchte in Berlin arbeiten.“',
      choices: [
        'Obwohl ich wenig Zeit habe, lerne ich intensiv Deutsch, um später in Berlin arbeiten zu können.',
        'Obwohl ich wenig Zeit habe, trotzdem lerne ich Deutsch, um später in Berlin arbeiten zu wollen.',
        'Trotz meiner wenig Zeit lerne ich Deutsch, damit in Berlin zu arbeiten.',
        'Obwohl ich habe wenig Zeit, ich lerne Deutsch, für in Berlin zu arbeiten.'
      ],
      answer: 'Obwohl ich wenig Zeit habe, lerne ich intensiv Deutsch, um später in Berlin arbeiten zu können.',
      explanationBn:
        '১ম বাক্যে শূন্য এরর: `Obwohl` (Verb-Komma-Verb), কোনো ডাবল-লক `trotzdem` নেই, আর শেষে `um ... zu können` (কোনো `wollen` বা `für` নেই!)।',
      explanationEn:
        'Option 1 combines an introductory "Obwohl" clause (Verb-Comma-Verb, no redundant "trotzdem") with "um ... arbeiten zu können".'
    },
    {
      id: 'ex-b1-k30-06',
      type: 'transform',
      promptBn: 'চূড়ান্ত ৪-ভুল Error X-Ray (Genitiv + সংকোচন + ডাবল-নেগেটিভ + স্থান!): ১০০% শুদ্ধ রূপ বেছে নাও:',
      promptDe: 'ভুল বাক্য: „Wegen dem Regen habe ich ohne keinen Schirm das Büro, im ich arbeite, verlassen.“',
      choices: [
        'Wegen des Regens habe ich das Büro, in dem ich arbeite, ohne einen Schirm verlassen.',
        'Wegen dem Regens habe ich das Büro, in dem ich arbeite, ohne einen Schirm verlassen.',
        'Wegen des Regens habe ich das Büro, im ich arbeite, ohne keinen Schirm verlassen.',
        'Wegen des Regens habe ich das Büro, in das ich arbeite, ohne einen Schirm verlassen.'
      ],
      answer: 'Wegen des Regens habe ich das Büro, in dem ich arbeite, ohne einen Schirm verlassen.',
      explanationBn:
        'সব ৪টি ফাঁদ সমাধান করা হয়েছে: ১) `Wegen des Regens` (Genitiv), ২) `im` ভেঙে `in dem` (Wo? = Dativ), ৩) `ohne keinen` বদলে `ohne einen`!',
      explanationEn:
        'Option 1 fixes all traps: genitive "Wegen des Regens", uncontracted static dative "in dem", and removing the double negative ("ohne einen Schirm").'
    },
    {
      id: 'ex-b1-k30-07',
      type: 'transform',
      promptBn: 'Goethe B1 Lesen ফাইনাল বস (Konjunktiv II পোলারিটি + Passiversatzform): সঠিক অর্থ কোনটি?',
      promptDe: 'টেক্সট: „Wenn der Bewerber ein Zertifikat hätte, ließe sich der Vertrag sofort unterschreiben.“',
      choices: [
        'Der Bewerber hat kein Zertifikat, deshalb kann der Vertrag im Moment nicht unterschrieben werden.',
        'Der Bewerber hat ein Zertifikat, sodass der Vertrag gestern unterschrieben wurde.',
        'Obwohl der Bewerber kein Zertifikat hat, wird der Vertrag sofort unterschrieben.',
        'Der Vertrag lässt sich unterschreiben, sobald der Bewerber kein Zertifikat mehr hat.'
      ],
      answer: 'Der Bewerber hat kein Zertifikat, deshalb kann der Vertrag im Moment nicht unterschrieben werden.',
      explanationBn:
        '"Wenn ... hätte" মানে বাস্তবে সার্টিফিকেট নেই! আর "ließe sich ... unterschreiben" = "könnte unterschrieben werden" -> বাস্তবে তাই এখন স্বাক্ষর করা সম্ভব নয়!',
      explanationEn:
        'The unreal conditional reveals he has no certificate right now, and "ließe sich unterschreiben" equals "could be signed"—meaning it currently cannot be signed.'
    },
    {
      id: 'ex-b1-k30-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে স্যান্ডউইচ Relativsatz + Passiv („wird vom Techniker geprüft“) গড়ো:',
      promptDe: '„আমি যে ল্যাপটপটি ব্যবহার করি, সেটি টেকনিশিয়ানের দ্বারা পরীক্ষা করা হচ্ছে।“',
      tokens: ['Techniker', 'ich', 'den', 'benutze,', 'Der', 'geprüft.', 'vom', 'Laptop,', 'wird'],
      answer: 'Der Laptop, den ich benutze, wird vom Techniker geprüft.',
      explanationBn:
        '"Der Laptop," + "den ich benutze," (স্যান্ডউইচ Relativsatz!) + "wird vom Techniker geprüft." (Präsens Passiv)।',
      explanationEn:
        'Place ", den ich benutze," between "Der Laptop" and the passive verb "wird", ending with "geprüft.".'
    },
    {
      id: 'ex-b1-k30-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „Nachdem“ + Plusquamperfekt + „sich entscheiden“ + „dafür“ তৈরি করো:',
      promptDe: '„টিম সবকিছু যাচাই করার পর তিনি সেটির পক্ষেই সিদ্ধান্ত নিলেন।“',
      tokens: ['entschied', 'alles', 'er', 'dafür.', 'hatte,', 'sich', 'geprüft', 'Nachdem', 'Tim'],
      answer: 'Nachdem Tim alles geprüft hatte, entschied er sich dafür.',
      explanationBn:
        '"Nachdem Tim alles geprüft hatte," (Plusquamperfekt!) -> কমার পর "entschied er sich dafür." (Präteritum + রিফ্লেক্সিভ + `dafür`)।',
      explanationEn:
        'The "Nachdem" clause ends with "geprüft hatte,", followed immediately by "entschied er sich dafür.".'
    },
    {
      id: 'ex-b1-k30-10',
      type: 'wordOrder',
      promptBn: 'ফাইনাল মোটো! শব্দগুলো সাজিয়ে „Je ... desto“ দিয়ে তোমার সাফল্যের সূত্র তৈরি করো:',
      promptDe: '„লুকাস যত ধারাবাহিকভাবে অনুশীলন করে, ততই সফলভাবে সে প্রতিটি পরীক্ষায় পাস করে।“',
      tokens: ['erfolgreicher', 'übt,', 'jede', 'besteht', 'Je', 'Prüfung.', 'konsequenter', 'er', 'Lukas', 'desto'],
      answer: 'Je konsequenter Lukas übt, desto erfolgreicher besteht er jede Prüfung.',
      explanationBn:
        '"Je konsequenter Lukas übt," ("übt" শেষে!) + "desto erfolgreicher" + "besteht er jede Prüfung." (Verb ঠিক কম্পারেটিভের পরে!)।',
      explanationEn:
        '"Je konsequenter Lukas übt," ends with the verb, and the main clause places "besteht" right after "desto erfolgreicher".'
    }
  ]
}



export const b1Kapitel28_30: GrammarRule[] = [b1Kapitel28, b1Kapitel29, b1Kapitel30]
