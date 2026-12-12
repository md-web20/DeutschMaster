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

const a2Kapitel7: GrammarRule = {
  id: 'a2-kapitel-7-mega-review-perfekt-vs-praeteritum',
  level: 'A2',
  chapter: 'Kapitel 7',
  category: 'Verben & Tempora',
  titleDe: 'Woche 1 Mega-Review — Perfekt vs. Präteritum (Mündlich vs. Schriftlich)',
  titleBn: 'অধ্যায় ৭: সপ্তাহ ১ মেগা-রিভিউ — Perfekt বনাম Präteritum (কথ্য বনাম লিখিত ভাষা)',
  titleEn: 'Week 1 Mega-Review — Perfekt vs. Präteritum (Spoken vs. Written Past)',
  formula:
    'Mündlich (কথ্য): Perfekt (haben/sein + Partizip II) + Präteritum শুধু war / hatte / gab / Modalverben-এ | Schriftlich (বই/খবর): সব ক্রিয়ায় Präteritum (Pos 2)',
  explanationBn: `সপ্তাহ ১-এর (Kapitel 1 থেকে 6) সবগুলো অধ্যায়কে এখন একটি একক **"অতীত কাল মাস্টার ম্যাপ"**-এ সাজিয়ে নিন!

**১. সবচেয়ে জরুরি সত্য: অর্থ ১০০% এক!**
- *Gestern **habe** ich einen Film **gesehen**.* (Perfekt)
- *Gestern **sah** ich einen Film.* (Präteritum)
এই দুটো বাক্যের মানেই: *"গতকাল আমি একটি সিনেমা দেখেছি / দেখেছিলাম।"* এদের মধ্যে সময়ের বা অর্থের কোনো পার্থক্য নেই—পার্থক্য শুধু **কোথায় কোনটি ব্যবহার হয়**।

**A1 থেকে A2-তে দুই ইঞ্জিনের তুলনা:**
A1-এ আপনি একটিই বর্তমান কাল (Präsens) শিখেছেন। A2-তে অতীতের জন্য দুটি ইঞ্জিন তৈরি হয়েছে:
- **ইঞ্জিন ১ — Perfekt (২ টুকরো, Satzklammer):** Pos 2-এ **haben / sein**, আর বাক্যের শেষে (**Ende**) **Partizip II**।
- **ইঞ্জিন ২ — Präteritum (১ টুকরো, Pos 2):** সরাসরি একক অতীত রূপ (*war, hatte, gab, konnte, ging, sagte*)।

**ব্রেন-সেভার Decision Tree — পরীক্ষা বা বাস্তব কথায় কোনটি বাছবেন?**

**ধাপ ১: আপনি কি গল্প/সংবাদপত্র/বই পড়ছেন, নাকি কথা বলছেন/ই-মেইল লিখছেন?**
- **লিখিত গল্প, খবর বা Goethe Lesen (Reading):** এখানে লেখক প্রায় সব ক্রিয়ায় **Präteritum** ব্যবহার করেন (*ging, kam, sah, las, blieb, sagte*)।
- **কথা বলা (Sprechen), হোয়াটসঅ্যাপ বা ব্যক্তিগত চিঠি (Schreiben):** নিচের ধাপ ২ অনুসরণ করুন!

**ধাপ ২: কথ্য ও দৈনন্দিন ভাষায় ৮০/২০ মিশ্রণ নিয়ম:**
১. **VIP ৪ দল → সবসময় Präteritum বলুন:**
   - *sein* → **war** (*Ich war müde.*)
   - *haben* → **hatte** (*Wir hatten keine Zeit.*)
   - *es gibt* → **es gab** (*Es gab ein Problem.*)
   - **৬টি মোডাল ভার্ব** → **konnte, musste, wollte, durfte, sollte, mochte** (*Ich konnte nicht kommen.*) — মনে রাখবেন, মোডাল ভার্বের সাথে শেষে সবসময় **Infinitiv** বসে!
২. **গতি বা অবস্থার পরিবর্তন (A → B) + VIP (bleiben, passieren) → Perfekt-এ „sein“:**
   - *Ich **bin** nach Berlin **gefahren**.* / *Er **ist** zu Hause **geblieben**.* / *Was **ist passiert**?*
৩. **বাকি সব কাজ ও কর্ম → Perfekt-এ „haben“:**
   - নিয়মিত (**ge-...-t**): *Ich **habe** viel **gearbeitet**.*
   - অনিয়মিত (**ge-...-en** + স্বরবর্ণ বদল): *Wir **haben** Kaffee **getrunken**.*
   - বিচ্ছেদ্য (**-ge-** মাঝখানে): *Sie **hat** Obst **eingekauft**.* / *Ich **bin** früh **aufgestanden**.*
   - অবিচ্ছেদ্য (**be-, emp-, ent-, er-, ge-, miss-, ver-, zer-**) ও **-ieren** (**ge-** নিষিদ্ধ!): *Er **hat** mich **besucht**.* / *Ich **habe** **studiert**.*`,
  explanationEn:
    'In German, Perfekt and Präteritum carry the exact same past-tense meaning; the difference lies in style and context. In everyday conversation, chats, and personal emails (Goethe Sprechen & Schreiben), Germans combine Perfekt for most actions (haben/sein at Position 2 + Partizip II at the end) with Präteritum for sein (war), haben (hatte), es gibt (es gab), and all modal verbs (konnte, musste, wollte, durfte, sollte, mochte + infinitive). By contrast, stories, news articles, and reading passages (Goethe Lesen) normally use Präteritum across all verbs.',
  tables: [
    {
      title: 'সপ্তাহ ১ মাস্টার ডিসিশন ম্যাট্রিক্স (কথ্য Perfekt বনাম লিখিত Präteritum)',
      headers: ['ক্রিয়া / ধরন', 'কথ্য ভাষা (Sprechen / E-Mail)', 'লিখিত ভাষা (Lesen / গল্প)', 'মনে রাখার মূল সূত্র'],
      rows: [
        ['sein (হওয়া/থাকা)', 'Ich war müde.', 'Ich war müde.', 'কথ্য ও লিখিত—উভয়েই Präteritum (war)'],
        ['haben (থাকা)', 'Wir hatten viel Zeit.', 'Wir hatten viel Zeit.', 'কথ্য ও লিখিত—উভয়েই Präteritum (hatte)'],
        ['es gibt (আছে)', 'Es gab viel Arbeit.', 'Es gab viel Arbeit.', 'সবসময় es gab (কখনোই es hatte নয়)'],
        ['Modalverb + Infinitiv', 'Ich musste lernen.', 'Ich musste lernen.', 'Umlaut বাদ + শেষে Infinitiv (lernen)'],
        ['সাধারণ কাজ (haben)', 'Sie hat ein Buch gelesen.', 'Sie las ein Buch.', 'কথ্যে Perfekt (ge-...-en), বইয়ে Präteritum'],
        ['গতি / অবস্থা (sein)', 'Er ist früh aufgestanden.', 'Er stand früh auf.', 'Perfekt-এ aufgestanden, Präteritum-এ আলাদা'],
        ['অবিচ্ছেদ্য ও -ieren', 'Wir haben Oma besucht.', 'Wir besuchten Oma.', 'Perfekt-এ কোনো ge- নেই (besucht / studiert)'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (Perfekt বনাম Präteritum ও Nebensatz তুলনা)',
      headers: ['Satztyp (বাক্যের ধরন)', 'Pos 1', 'Pos 2', 'Pos 3 / Mitte', 'Ende (শেষ অংশ)'],
      rows: [
        ['হ্যাঁ-বোধক (Perfekt)', 'Gestern', 'habe', 'ich ein altes Foto', 'gefunden.'],
        ['হ্যাঁ-বোধক (Präteritum)', 'Am Wochenende', 'waren', 'meine Eltern bei uns', 'zu Besuch.'],
        ['না-বোধক (Modal Prät.)', 'Er', 'konnte', 'den Koffer allein nicht', 'tragen.'],
        ['হ্যাঁ-না প্রশ্ন (Perfekt -ieren)', 'Hast', 'du', 'gestern mit deinem Chef', 'telefoniert?'],
        ['W-প্রশ্ন (es gab)', 'Warum', 'gab', 'es im Zentrum', 'so viel Verkehr?'],
        ['Nebensatz-এ (ভবিষ্যৎ Kap 8)', '..., weil', 'ich', 'keine Zeit', 'hatte / gehabt habe.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'বাস্তব জার্মান কথাবার্তার ৮০/২০ সূত্র: একটি সাধারণ গল্পে জার্মানরা war/hatte/konnte (Präteritum) এবং habe gemacht / bin gefahren (Perfekt) পাশাপাশি ব্যবহার করে। যেমন: „Gestern hatte ich frei. Ich bin in die Stadt gefahren und habe Kaffee getrunken.“',
    'দুই ইঞ্জিন কখনোই মেশাবেন না: Perfekt-এর সহায়ক ক্রিয়া (habe/bin) নিলে শেষে Partizip II বসবে; আর Präteritum (ging, las, musste) নিলে কোনো সহায়ক ক্রিয়া বা ge- আসবে না!',
    'Satzklammer (বাক্য-বন্ধনী) নিয়ম: Perfekt এবং Modalverb-এ মূল ক্রিয়াটি সবসময় বাক্যের একেবারে শেষে (Ende) যায়, এবং nicht তার ঠিক আগে বসে।',
    'রিডিং (Lesen) শর্টকাট: পরীক্ষায় প্যাসেজে যদি ging, kam, fuhr, las, schrieb, sah, nahm, sprach, blieb দেখেন—ভয় পাবেন না, এগুলো কেবল যথাক্রমে gehen, kommen, fahren, lesen, schreiben, sehen, nehmen, sprechen, bleiben-এর লিখিত অতীত রূপ!',
  ],
  examTrapsBn: [
    'ভুল #১ (দুটি অতীত কাল মিশিয়ে „হাইব্রিড ভুল“ তৈরি করা): ভুল: Ich bin gestern nach Köln fuhr. / Er hat ein Buch las. / Wir mussten viel gearbeitet. | কেন ভুল হয়: শিক্ষার্থীরা Perfekt-এর সহায়ক ক্রিয়ার সাথে Präteritum বসিয়ে দেয় বা মোডাল ভার্বের শেষে Partizip II দিয়ে দেয়। | সঠিক: Ich bin nach Köln gefahren. / Er hat ein Buch gelesen. / Wir mussten viel arbeiten.',
    'ভুল #২ (কথ্য পরীক্ষায় war/hatte-এর জায়গায় ভুল গঠন বা মোডালে Umlaut): ভুল: Ich habe krank gewesen. / Ich könnte gestern nicht kommen. | কেন ভুল হয়: sein নিজেই sein নেয় (war সবচেয়ে সহজ), এবং মোডাল ভার্বের Präteritum-এ Umlaut থাকে না। | সঠিক: Ich war krank. / Ich konnte gestern nicht kommen.',
    'ভুল #৩ (ge- এর অবস্থান ভুল করা): ভুল: Ich habe meine Freunde gebesucht. / Ich habe früh geaufgestanden. / Was hat gepassiert? | কেন ভুল হয়: অবিচ্ছেদ্য উপসর্গ (be-, ver-, er-) ও -ieren-এ কোনো ge- নেই; আর বিচ্ছেদ্য ক্রিয়ায় -ge- মাঝখানে বসে। | সঠিক: besucht, bin aufgestanden, ist passiert।',
    'ভুল #৪ (es gibt এবং bekommen/bleiben ট্র্যাপ): ভুল: Es hatte eine Party. / Ich bin ein Paket bekommen. / Er hat zu Hause gebleibt. | কেন ভুল হয়: অর্থগত দিক থেকে গুলিয়ে ফেলা। | সঠিক: Es gab eine Party. / Ich habe ein Paket bekommen. / Er ist zu Hause geblieben.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Gestern habe ich zu Hause ein altes Foto gefunden.',
      'গেস্টার্ন হাবে ইখ ৎসু হাউজে আইন আল্টেস ফটো গেফুন্ডেন।',
      'Yesterday I found an old photo at home.',
      'গতকাল আমি বাসায় একটি পুরোনো ছবি খুঁজে পেয়েছি।',
      'Gestern',
      'habe',
      'ich zu Hause ein altes Foto',
      'gefunden.',
    ),
    makeExample(
      'affirmative',
      'Am Wochenende waren meine Eltern bei uns zu Besuch.',
      'আম ভখেনএন্ডে ভারেন মাইনে এলটার্ন বাই উন্স ৎসু বেজুখ।',
      'On the weekend my parents were visiting us.',
      'সপ্তাহান্তে আমার মা-বাবা আমাদের বাসায় বেড়াতে এসেছিলেন।',
      'Am Wochenende',
      'waren',
      'meine Eltern bei uns',
      'zu Besuch.',
    ),
    makeExample(
      'affirmative',
      'Meine Schwester musste gestern Abend noch eine E-Mail schreiben.',
      'মাইনে শ্ভেস্টার মুসটে গেস্টার্ন আবেন্ট নখ আইনে ই-মেইল শ্‌রাইবেন।',
      'My sister still had to write an email yesterday evening.',
      'গতকাল সন্ধ্যায় আমার বোনকে আরও একটি ই-মেইল লিখতে হয়েছিল।',
      'Meine Schwester',
      'musste',
      'gestern Abend noch eine E-Mail',
      'schreiben.',
    ),
    makeExample(
      'affirmative',
      'Der alte Mann las am Abend ruhig seine Zeitung.',
      'ডেয়ার আল্টে মান লাস আম আবেন্ট রুহিখ জাইনে ৎসাইটুং।',
      'In the evening the old man calmly read his newspaper.',
      'সন্ধ্যায় বৃদ্ধ লোকটি শান্তভাবে তাঁর খবরের কাগজ পড়লেন।',
      'Der alte Mann',
      'las',
      'am Abend ruhig',
      'seine Zeitung.',
    ),
    makeExample(
      'negative',
      'Ich habe meine neue Brille leider nirgendwo gesehen.',
      'ইখ হাবে মাইনে নয়ে ব্রিলে লাইডার নিয়াগেন্ডভো গেজেহেন।',
      'Unfortunately, I have not seen my new glasses anywhere.',
      'দুঃখজনকভাবে আমি আমার নতুন চশমাটি কোথাও দেখিনি।',
      'Ich',
      'habe',
      'meine neue Brille leider nirgendwo',
      'gesehen.',
    ),
    makeExample(
      'negative',
      'Wir hatten am Montag überhaupt keine Lust auf Arbeit.',
      'ভিয়ার হাটেন আম মোনটাগ উবারহাউপট কাইনে লুস্ট আউফ আরবাইট।',
      'On Monday we had no desire to work at all.',
      'সোমবারে আমাদের কাজের প্রতি একদমই কোনো ইচ্ছা ছিল না।',
      'Wir',
      'hatten',
      'am Montag überhaupt keine Lust',
      'auf Arbeit.',
    ),
    makeExample(
      'negative',
      'Er konnte den schweren Koffer allein nicht tragen.',
      'এয়ার কন্টে ডেন শ্ভেরেন কফার আলাইন নিখট ট্রাগেন।',
      'He could not carry the heavy suitcase alone.',
      'সে ভারী স্যুটকেসটি একা বহন করতে পারেনি।',
      'Er',
      'konnte',
      'den schweren Koffer allein nicht',
      'tragen.',
    ),
    makeExample(
      'negative',
      'Die Gäste sind wegen des Wetters nicht lange geblieben.',
      'ডি গেস্টে জিন্ট ভেগেন ডেস ভেটার্স নিখট লাঙে গেবলিবেন।',
      'The guests did not stay long because of the weather.',
      'আবহাওয়ার কারণে অতিথিরা বেশিক্ষণ থাকেননি।',
      'Die Gäste',
      'sind',
      'wegen des Wetters nicht lange',
      'geblieben.',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du gestern schon mit deinem Chef telefoniert?',
      'হাস্ট দু গেস্টার্ন শোন মিট ডাইনেম শেফ টেলিফনিয়ার্ট?',
      'Did you already talk on the phone with your boss yesterday?',
      'তুমি কি গতকাল ইতিমধ্যে তোমার বসের সাথে ফোনে কথা বলেছ?',
      'Hast',
      'du',
      'gestern schon mit deinem Chef',
      'telefoniert?',
    ),
    makeExample(
      'yesNoQuestion',
      'Warst du am Freitagabend auch auf dem Konzert?',
      'ভার্স্ট দু আম ফ্রাইটাগআবেন্ট আউখ আউফ ডেম কনৎসার্ট?',
      'Were you also at the concert on Friday evening?',
      'তুমি কি শুক্রবার সন্ধ্যায় কনসার্টেও ছিলে?',
      'Warst',
      'du',
      'am Freitagabend auch',
      'auf dem Konzert?',
    ),
    makeExample(
      'yesNoQuestion',
      'Seid ihr im Urlaub mit dem Schiff nach Kreta gefahren?',
      'জাইট ইয়ার ইম উরলাউব মিট ডেম শিফ নাখ ক্রেটা গেফারেন?',
      'Did you all travel to Crete by ship during the vacation?',
      'ছুটিতে তোমরা কি জাহাজে করে ক্রিট দ্বীপে গিয়েছিলে?',
      'Seid',
      'ihr',
      'im Urlaub mit dem Schiff nach Kreta',
      'gefahren?',
    ),
    makeExample(
      'yesNoQuestion',
      'Durftet ihr in der Bibliothek wirklich nichts trinken?',
      'ডুর্ফটেট ইয়ার ইন ডেয়ার বিবলিওটেক ভির্কলিখ নিখটস ট্রিঙ্কেন?',
      'Were you all really not allowed to drink anything in the library?',
      'লাইব্রেরিতে কি সত্যিই তোমাদের কিছু পান করার অনুমতি ছিল না?',
      'Durftet',
      'ihr',
      'in der Bibliothek wirklich nichts',
      'trinken?',
    ),
    makeExample(
      'wQuestion',
      'Was ist heute Morgen auf der Autobahn passiert?',
      'ভাস ইস্ট হয়টে মর্গেন আউফ ডেয়ার আউটোবান পাসিয়ার্ট?',
      'What happened on the highway this morning?',
      'আজ সকালে হাইওয়েতে কী ঘটেছে?',
      'Was',
      'ist',
      'heute Morgen auf der Autobahn',
      'passiert?',
    ),
    makeExample(
      'wQuestion',
      'Warum gab es gestern im Stadtzentrum so viel Verkehr?',
      'ভারুম গাব এস গেস্টার্ন ইম শ্টাটৎসেন্ট্রুম জো ফিল ফেয়ারকেয়ার?',
      'Why was there so much traffic in the city center yesterday?',
      'গতকাল শহরের কেন্দ্রে এত জ্যাম (ট্রাফিক) ছিল কেন?',
      'Warum',
      'gab',
      'es gestern im Stadtzentrum',
      'so viel Verkehr?',
    ),
    makeExample(
      'wQuestion',
      'Wann bist du nach der langen Reise wieder eingeschlafen?',
      'ভান বিস্ট দু নাখ ডেয়ার লাঙেন রাইজে ভিডার আইনগেশ্লাফেন?',
      'When did you fall asleep again after the long trip?',
      'দীর্ঘ ভ্রমণের পর তুমি আবার কখন ঘুমিয়ে পড়েছিলে?',
      'Wann',
      'bist',
      'du nach der langen Reise wieder',
      'eingeschlafen?',
    ),
  ],
  exercises: [
    makeExercise(
      'rev1-01',
      'fillBlank',
      'সপ্তাহ ১ রিভিউ: কথ্য অতীতে „sein“-এর সবচেয়ে স্বাভাবিক রূপটি বেছে নিন।',
      'Am Sonntag ___ ich sehr müde und blieb den ganzen Tag im Bett.',
      'war',
      'বাক্যের পরের অংশে Präteritum (blieb) আছে এবং sein ক্রিয়ার জন্য কথ্য ও লিখিত উভয় ভাষাতেই war সবচেয়ে স্বাভাবিক রূপ। wäre হলো কল্পনা (Konjunktiv II) এবং habe এখানে ভুল।',
      'With blieb in the second clause and for sein in general, war is the natural past form. Wäre is Konjunktiv II, and habe is wrong here.',
      { choices: ['war', 'habe', 'wäre'] },
    ),
    makeExercise(
      'rev1-02',
      'fillBlank',
      'বিচ্ছেদ্য ও অবস্থার পরিবর্তনের ক্রিয়া „aufstehen“-এর সাথে সঠিক সহায়ক ক্রিয়া বেছে নিন।',
      'Um wie viel Uhr ___ du heute Morgen aufgestanden?',
      'bist',
      'aufstehen অবস্থার পরিবর্তন বোঝায় বলে Perfekt-এ sein (bist) নেয়। hast (haben) এখানে ভুল, আর warst + aufgestanden একসাথে Perfekt গঠন করে না।',
      'Aufstehen indicates a change of state and forms its Perfekt with sein (bist), not hast or warst.',
      { choices: ['bist', 'hast', 'warst'] },
    ),
    makeExercise(
      'rev1-03',
      'fillBlank',
      'মোডাল ভার্বের সঠিক Präteritum রূপ বেছে নিন (শেষে Infinitiv „reservieren“ লক্ষ করুন)।',
      'Wir ___ gestern leider keinen Tisch im Restaurant reservieren.',
      'konnten',
      'শেষে Infinitiv (reservieren) থাকায় শূন্যস্থানে মোডাল ভার্বের Umlaut-ছাড়া Präteritum রূপ konnten বসবে। könnten হলো Konjunktiv II এবং haben-এর সাথে reserviert লাগতো।',
      'Because the plain infinitive reservieren is at the end, we need konnten (no umlaut). Könnten is Konjunktiv II, and haben would require reserviert.',
      { choices: ['konnten', 'könnten', 'haben'] },
    ),
    makeExercise(
      'rev1-04',
      'fillBlank',
      'লিখিত ভাষা (Lesen/গল্প)-এর জন্য „gehen“-এর সঠিক Präteritum রূপ বেছে নিন।',
      'Im Text steht: „Der Mann ___ langsam durch den Park und dachte nach.“',
      'ging',
      'লিখিত গল্পে gehen-এর Präteritum হলো ging (এবং পরের ক্রিয়া dachte-ও Präteritum-এ আছে)। gegangen হলো সহায়ক ক্রিয়াহীন অসম্পূর্ণ Partizip II, আর gehte ভুল শব্দ।',
      'In narrative Präteritum (matching dachte), gehen becomes ging. Gegangen lacks an auxiliary verb, and gehte does not exist.',
      { choices: ['ging', 'gegangen', 'gehte'] },
    ),
    makeExercise(
      'rev1-05',
      'fillBlank',
      '„passieren“ ক্রিয়ার সাথে সঠিক সহায়ক ক্রিয়া বেছে নিন।',
      'Zum Glück ___ bei dem Unfall niemandem etwas Schlimmes passiert.',
      'ist',
      'passieren সবসময় sein (ist) নেয় এবং এটি -ieren ক্রিয়া বলে কোনো ge- হয় না। hat ও war এখানে ভুল।',
      'Passieren always takes sein (ist) in the Perfekt, never hat or war.',
      { choices: ['ist', 'hat', 'war'] },
    ),
    makeExercise(
      'rev1-06',
      'transform',
      'লিখিত Präteritum বাক্যটিকে কথ্য Perfekt-এ রূপান্তর করুন।',
      'Schriftlich (Präteritum): Sie besuchte am Samstag ihre Eltern. → Mündlich (Perfekt)',
      'Sie hat am Samstag ihre Eltern besucht.',
      'besuchen ক্রিয়াটি haben নেয় এবং অবিচ্ছেদ্য উপসর্গ be- থাকায় কোনো ge- বসে না: Sie hat ... besucht। ist ও gebesucht দুটোই ভুল।',
      'Besuchen takes haben and has the inseparable prefix be-, so there is no ge-: Sie hat am Samstag ihre Eltern besucht.',
      {
        choices: [
          'Sie hat am Samstag ihre Eltern besucht.',
          'Sie ist am Samstag ihre Eltern besucht.',
          'Sie hat am Samstag ihre Eltern gebesucht.',
        ],
      },
    ),
    makeExercise(
      'rev1-07',
      'transform',
      'কথ্য Perfekt বাক্যটিকে লিখিত গল্পের Präteritum-এ রূপান্তর করুন।',
      'Mündlich (Perfekt): Wir sind mit dem Zug nach Bonn gefahren. → Schriftlich (Präteritum)',
      'Wir fuhren mit dem Zug nach Bonn.',
      'fahren একটি অনিয়মিত ক্রিয়া—এর Präteritum ধাতু হলো fuhr (wir fuhren)। fahrten ভুল, এবং তৃতীয় অপশনে sind ও fuhr মিশিয়ে দেওয়া হয়েছে।',
      'Fahren is irregular and forms its Präteritum as fuhr (wir fuhren). Fahrten is invalid, and the third option mixes sind with fuhr.',
      {
        choices: [
          'Wir fuhren mit dem Zug nach Bonn.',
          'Wir fahrten mit dem Zug nach Bonn.',
          'Wir sind mit dem Zug nach Bonn fuhr.',
        ],
      },
    ),
    makeExercise(
      'rev1-08',
      'transform',
      'সপ্তাহ ১-এর তিনটি বড় ভুল একসাথে থাকা বাক্যটি সংশোধন করুন।',
      'Korrigieren Sie: „Gestern müsste ich früh aufstehen, aber es habte keinen Bus.“',
      'Gestern musste ich früh aufstehen, aber es gab keinen Bus.',
      'অতীত কালে müssen থেকে Umlaut উঠে গিয়ে musste হয় (শেষে Infinitiv aufstehen থাকে), এবং es gibt-এর অতীত সবসময় es gab হয় (habte নয়)।',
      'Use musste (without umlaut) plus infinitive aufstehen, and use es gab as the past of es gibt (never habte).',
      {
        choices: [
          'Gestern musste ich früh aufstehen, aber es gab keinen Bus.',
          'Gestern müsste ich früh aufstehen, aber es gab keinen Bus.',
          'Gestern musste ich früh aufgestanden, aber es hatte keinen Bus.',
        ],
      },
    ),
    makeExercise(
      'rev1-09',
      'wordOrder',
      '„Am Nachmittag“ দিয়ে শুরু করে শব্দগুলো সাজিয়ে সঠিক Perfekt বাক্য তৈরি করুন।',
      'Start with „Am Nachmittag“ (Pos 1).',
      'Am Nachmittag hat meine Kollegin frischen Kuchen mitgebracht.',
      'Am Nachmittag (Pos 1), hat (Pos 2), কর্তা meine Kollegin + কর্ম frischen Kuchen (Mitte) এবং বিচ্ছেদ্য মিশ্র ক্রিয়া mitgebracht সবার শেষে (Ende) বসে।',
      'Put Am Nachmittag in Position 1, hat in Position 2, meine Kollegin frischen Kuchen in the middle, and mitgebracht at the end.',
      { tokens: ['mitgebracht.', 'meine Kollegin', 'hat', 'frischen Kuchen', 'Am Nachmittag'] },
    ),
    makeExercise(
      'rev1-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে মোডাল ভার্বের Präteritum দিয়ে W-প্রশ্ন তৈরি করুন।',
      'Make a W-question.',
      'Wen musstest du gestern Abend anrufen?',
      'W-শব্দ Wen (Pos 1), musstest (Pos 2), সর্বনাম du + সময় gestern Abend (Mitte) এবং Infinitiv anrufen? একদম শেষে বসে।',
      'Place Wen first, musstest second, du gestern Abend in the middle, and the infinitive anrufen at the end.',
      { tokens: ['anrufen?', 'du', 'gestern Abend', 'musstest', 'Wen'] },
    ),
  ],
}



const a2Kapitel8: GrammarRule = {
  id: 'a2-kapitel-8-nebensatz-weil-denn',
  level: 'A2',
  chapter: 'Kapitel 8',
  category: 'Satzbau & Syntax',
  titleDe: 'Nebensatz-Grundregel: „weil“ vs. „denn“ (Verb am Ende vs. Position 0)',
  titleBn: 'অধ্যায় ৮: Nebensatz-এর মূল সূত্র — „weil“ বনাম „denn“ (ক্রিয়া শেষে বনাম Position 0)',
  titleEn: 'Subordinate Clause Basics: „weil“ vs. „denn“ (Verb at End vs. Position 0)',
  formula:
    'denn (Pos 0): Hauptsatz, denn + Subjekt (Pos 1) + Verb (Pos 2) | weil (Subjunktor): Hauptsatz, weil + Subjekt + Mitte + Verb (ENDE!) | Vorfeld: Weil ... Verb (Ende), Verb (Pos 2) + Subjekt...',
  explanationBn: `জার্মান A2-তে প্রবেশ করার সাথে সাথেই বাক্য গঠনের সবচেয়ে বড় নিয়মটি বদলে যায়: **Nebensatz (অধীনস্থ বাক্য)**! আজ আমরা শিখব কীভাবে **„কারণ“** বলতে **weil** আর **denn** ব্যবহার করতে হয়—অর্থ এক হলেও এদের ক্রিয়ার অবস্থান সম্পূর্ণ আলাদা!

**A1-এর সাথে তুলনা (ADUSO বনাম Nebensatz):**
A1-এ আপনি ৫টি **Position 0** সংযোগ শব্দ (**ADUSO**: *aber, denn, und, sondern, oder*) শিখেছেন। এরা দুটি সমান বাক্য (Hauptsatz) জুড়ে দেয় এবং ক্রিয়ার জায়গা বদলায় না—ক্রিয়া **Position 2**-এ বসে থাকে (*Ich bleibe zu Hause, denn ich **bin** krank.*)।
কিন্তু A2-এর **weil** হলো একটি **Subjunktor**—এটি একটি অধীনস্থ বাক্য (Nebensatz) তৈরি করে, যা একা দাঁড়াতে পারে না এবং সবসময় একটি **কমা (,)** দিয়ে আলাদা হয়।

**গোল্ডেন „কিক-টু-দ্য-এন্ড“ নিয়ম (Verb am Ende):**
কমার পরে **weil** বসা মাত্রই সেই বাক্যাংশের **সমাপিকা ক্রিয়াটিকে (konjugiertes Verb)** Position 2 থেকে লাথি মেরে একদম **বাক্যের শেষে (Ende)** পাঠিয়ে দেয়!

**৩টি অবস্থায় ক্রিয়া কীভাবে শেষে যায় (Decision Tree):**
১. **একটিই ক্রিয়া থাকলে (Präsens বা Präteritum):**
   - Hauptsatz (denn): *..., denn ich **habe** heute keine Zeit.*
   - Nebensatz (weil): *..., weil ich heute keine Zeit **habe**.*
২. **দুটি ক্রিয়া থাকলে (Perfekt বা Modalverb):**
   - যেটি কর্তা অনুযায়ী বদলায় (**habe, bin, muss, kann**), সেটিই যাবে **সবার শেষে**! তার ঠিক আগে বসবে Partizip II বা Infinitiv:
   - Perfekt: *..., weil ich gut **geschlafen habe**.* (আগে *geschlafen*, একদম শেষে *habe*!)
   - Modalverb: *..., weil ich früh **aufstehen muss**.* (আগে *aufstehen*, একদম শেষে *muss*!)
৩. **বিচ্ছেদ্য ক্রিয়া (Trennbare Verben):**
   - A1-এ *Ich **stehe** früh **auf*** ভেঙে যেত। কিন্তু Nebensatz-এ ক্রিয়া শেষে গিয়ে উপসর্গের সাথে আবার **জোড়া লেগে** যায়: *..., weil ich früh **aufstehe**.*!

**সুপার ট্রিক — „Weil“ দিয়ে বাক্য শুরু করলে (Verb–Komma–Verb নিয়ম):**
আপনি **denn** দিয়ে কখনোই বাক্য শুরু করতে পারবেন না—কিন্তু **Weil** দিয়ে বাক্য শুরু করা খুবই স্বাভাবিক! আর তখন পুরো **Weil**-বাক্যাংশটি **Position 1** দখল করে নেয়, তাই কমার ঠিক পরেই **মূল বাক্যের ক্রিয়া (Pos 2)** বসে:
- **সূত্র: Verb, Verb!** → *Weil ich müde **bin**, **gehe** ich ins Bett.* (কমার আগে ক্রিয়া, কমার ঠিক পরে ক্রিয়া!)`,
  explanationEn:
    'Both denn and weil mean "because", but they follow completely different word-order rules. Denn is a coordinating conjunction at Position 0, so the conjugated verb stays at Position 2 in the second clause (Ich bleibe hier, denn ich bin krank). Weil is a subordinating conjunction (Subjunktor) that starts a Nebensatz after a comma and kicks the conjugated verb to the very end (Ende) of the clause (Ich bleibe hier, weil ich krank bin). In Perfekt or modal constructions, the conjugated auxiliary or modal verb goes last (weil ich gelernt habe / lernen muss), and separable verbs reunite at the end (weil ich früh aufstehe). If a sentence begins with Weil, the entire subordinate clause occupies Position 1, putting the main clause verb immediately after the comma (Verb, Verb!).',
  tables: [
    {
      title: '„denn“ (Pos 0) বনাম „weil“ (Nebensatz / Verb Ende) সরাসরি তুলনা',
      headers: ['ক্রিয়ার ধরন', 'denn (Position 0 → Verb Pos 2)', 'weil (Nebensatz → Verb Ende)', 'গুরুত্বপূর্ণ নোট'],
      rows: [
        ['একক ক্রিয়া (Präsens)', '..., denn ich bin heute krank.', '..., weil ich heute krank bin.', 'weil-এ সমাপিকা ক্রিয়া একদম শেষে যায়'],
        ['একক ক্রিয়া (Präteritum)', '..., denn er hatte keine Zeit.', '..., weil er keine Zeit hatte.', 'Präteritum-এও ক্রিয়া শেষে (hatte)'],
        ['Perfekt (২ ক্রিয়া)', '..., denn wir haben viel gelernt.', '..., weil wir viel gelernt haben.', 'Partizip II আগে, haben/sein সবার শেষে'],
        ['Modalverb (২ ক্রিয়া)', '..., denn sie will hier arbeiten.', '..., weil sie hier arbeiten will.', 'Infinitiv আগে, Modalverb সবার শেষে'],
        ['Trennbar (বিচ্ছেদ্য)', '..., denn der Zug fährt ab.', '..., weil der Zug abfährt.', 'Nebensatz-এ উপসর্গ ও ক্রিয়া জোড়া লাগে'],
        ['বাক্যের শুরুতে (Vorfeld)', '— (denn শুরুতে বসে না!)', 'Weil es regnet, bleibe ich hier.', 'Verb, Verb! (regnet, bleibe)'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (denn বনাম weil-এ ক্রিয়ার অবস্থান)',
      headers: ['Satztyp (বাক্যের ধরন)', 'Pos 1 / শুরু', 'Pos 2', 'Pos 3 / Mitte', 'Ende (Nebensatz ক্রিয়া)'],
      rows: [
        ['হ্যাঁ-বোধক (weil শেষে)', 'Ich bleibe hier, weil', 'ich', 'heute starkes Fieber', 'habe.'],
        ['হ্যাঁ-বোধক (denn = Pos 0)', 'Ich bleibe hier, denn (0) ich', 'habe', 'heute', 'Fieber.'],
        ['হ্যাঁ-বোধক (Weil শুরুতে)', 'Weil der Zug Verspätung hatte,', 'kam', 'ich zu spät', 'zum Kurs.'],
        ['না-বোধক (weil + Perfekt)', 'Sie fehlt heute, weil', 'sie', 'nicht gut', 'geschlafen hat.'],
        ['হ্যাঁ-না প্রশ্ন (weil + Modal)', 'Bleibst du hier, weil', 'du', 'noch arbeiten', 'musst?'],
        ['W-প্রশ্ন (weil সহ)', 'Was kochst du, weil', 'deine Eltern', 'heute zu Besuch', 'kommen?'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'কমা বাধ্যতামূলক: denn এবং weil—দুটোর আগেই সবসময় একটি কমা (,) বসবে।',
    'denn (Position 0) বনাম weil (Ende): denn-এর পর সাধারণ বাক্যের মতো কর্তা (Pos 1) ও ক্রিয়া (Pos 2) থাকে; কিন্তু weil-এর পর ক্রিয়া একদম শেষে চলে যায়।',
    'একদম শেষে কে থাকবে? Perfekt-এ haben/sein (যেমন gelesen habe) আর Modalverb-এ মোডাল ভার্ব নিজেই (যেমন gehen muss) একেবারে শেষ অক্ষরের আগে বসে।',
    '„Weil“ দিয়ে শুরু হলে „Verb, Verb!“ শর্টকাট: „Weil es kalt ist, trinke ich Tee.“ — দেখুন কমার ঠিক আগে ক্রিয়া (ist), কমার ঠিক পরে ক্রিয়া (trinke)! এখানে কখনোই „...ist, ich trinke Tee“ লেখা যাবে না।',
  ],
  examTrapsBn: [
    'ভুল #১ (weil-এর পর ক্রিয়া Pos 2-এ রেখে দেওয়া): ভুল: Ich komme nicht, weil ich habe keine Zeit. | কেন ভুল হয়: ইংরেজি "because I have no time" এবং জার্মান denn-এর অভ্যাসের কারণে শিক্ষার্থীরা ক্রিয়া শেষে নিতে ভুলে যায়। Goethe A2/B1-এ এটি সবচেয়ে বেশি নম্বর কাটার জায়গা! | সঠিক: Ich komme nicht, weil ich keine Zeit habe.',
    'ভুল #২ (Weil শুরুতে বসলে কমার পর কর্তা আগে দেওয়া): ভুল: Weil ich müde bin, ich gehe ins Bett. | কেন ভুল হয়: ইংরেজি "Because I am tired, I go to bed"-এর অনুকরণ করা। মনে রাখবেন: পুরো Weil-বাক্যাংশ Pos 1, তাই কমার পর Pos 2-এ অবশ্যই ক্রিয়া আসবে! | সঠিক: Weil ich müde bin, gehe ich ins Bett.',
    'ভুল #৩ (২ ক্রিয়ার ক্রম উল্টে দেওয়া): ভুল: ..., weil ich habe das Buch gelesen. অথবা ..., weil ich muss arbeiten. | কেন ভুল হয়: শুধু একটি ক্রিয়া নয়, কেবল সমাপিকা (conjugated) ক্রিয়াটিই সবার শেষে যাবে। | সঠিক: ..., weil ich das Buch gelesen habe. / ..., weil ich arbeiten muss.',
    'ভুল #৪ (denn দিয়ে বাক্য শুরু করা বা denn-এ ক্রিয়া শেষে নেওয়া): ভুল: Denn ich krank bin, bleibe ich hier. | কেন ভুল হয়: denn কখনোই বাক্যের শুরুতে বসে না এবং ক্রিয়া শেষে নেয় না। | সঠিক: Weil ich krank bin, bleibe ich hier. অথবা Ich bleibe hier, denn ich bin krank.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Ich bleibe heute zu Hause, weil ich starkes Fieber habe.',
      'ইখ ব্লাইবে হয়টে ৎসু হাউজে, ভাইল ইখ শ্টার্কেস ফিবার হাবে।',
      'I am staying at home today because I have a high fever.',
      'আমি আজ বাসায় থাকছি, কারণ আমার প্রচণ্ড জ্বর আছে।',
      'Ich bleibe heute zu Hause, weil',
      'ich',
      'starkes Fieber',
      'habe.',
    ),
    makeExample(
      'affirmative',
      'Ich bleibe heute zu Hause, denn ich habe starkes Fieber.',
      'ইখ ব্লাইবে হয়টে ৎসু হাউজে, ডেন ইখ হাবে শ্টার্কেস ফিবার।',
      'I am staying at home today, for I have a high fever.',
      'আমি আজ বাসায় থাকছি, কারণ আমার প্রচণ্ড জ্বর আছে (denn = Pos 0)।',
      'Ich bleibe heute zu Hause, denn (0) ich',
      'habe',
      'starkes',
      'Fieber.',
    ),
    makeExample(
      'affirmative',
      'Weil der Zug Verspätung hatte, kam ich zu spät zum Kurs.',
      'ভাইল ডেয়ার ৎসুগ ফেয়ারশ্পেটুং হাটে, কাম ইখ ৎসু শ্পেট ৎসুম কুর্স।',
      'Because the train was delayed, I arrived late to the course.',
      'যেহেতু ট্রেনটি দেরি করেছিল, আমি কোর্সে দেরিতে পৌঁছেছিলাম।',
      'Weil der Zug Verspätung hatte,',
      'kam',
      'ich zu spät',
      'zum Kurs.',
    ),
    makeExample(
      'affirmative',
      'Lisa lernt jeden Tag Deutsch, weil sie in München studieren möchte.',
      'লিজা লার্নট ইয়েডেন টাগ ডয়চ, ভাইল জি ইন ম্যুনশেন শ্টুডিয়ারেন ম্যোখটে।',
      'Lisa learns German every day because she would like to study in Munich.',
      'লিসা প্রতিদিন জার্মান শেখে, কারণ সে মিউনিখে পড়াশোনা করতে চায়।',
      'Lisa lernt jeden Tag Deutsch, weil',
      'sie',
      'in München studieren',
      'möchte.',
    ),
    makeExample(
      'negative',
      'Wir gehen heute nicht spazieren, weil es draußen stark regnet.',
      'ভিয়ার গেহেন হয়টে নিখট শ্পাৎসিরেন, ভাইল এস ড্রাউসেন শ্টর্ক রেগনেট।',
      'We are not going for a walk today because it is raining heavily outside.',
      'আমরা আজ হাঁটতে যাচ্ছি না, কারণ বাইরে প্রবল বৃষ্টি হচ্ছে।',
      'Wir gehen heute nicht spazieren, weil',
      'es',
      'draußen stark',
      'regnet.',
    ),
    makeExample(
      'negative',
      'Er kauft das Auto nicht, denn es ist ihm leider zu teuer.',
      'এয়ার কাউফট দাস আউটো নিখট, ডেন এস ইস্ট ইম লাইডার ৎসু তয়ার।',
      'He is not buying the car because unfortunately it is too expensive for him.',
      'সে গাড়িটি কিনছে না, কারণ দুর্ভাগ্যবশত এটি তার জন্য খুব দামি।',
      'Er kauft das Auto nicht, denn (0) es',
      'ist',
      'ihm leider',
      'zu teuer.',
    ),
    makeExample(
      'negative',
      'Sie kommt heute nicht zur Arbeit, weil sie nicht gut geschlafen hat.',
      'জি কমট হয়টে নিখট ৎসুর আরবাইট, ভাইল জি নিখট গুট গেশ্লাফেন হাট।',
      'She is not coming to work today because she did not sleep well.',
      'সে আজ কাজে আসছে না, কারণ সে ভালো ঘুমায়নি।',
      'Sie kommt heute nicht zur Arbeit, weil',
      'sie',
      'nicht gut',
      'geschlafen hat.',
    ),
    makeExample(
      'negative',
      'Weil ich am Sonntag nicht früh aufstehe, frühstücke ich erst um zehn.',
      'ভাইল ইখ আম জোনটাগ নিখট ফ্র্যু আউফশ্টেহে, ফ্র্যুশ্ট্যুকে ইখ এয়ার্স্ট উম ৎসেন।',
      'Because I do not get up early on Sunday, I only have breakfast at ten.',
      'যেহেতু রবিবারে আমি ভোরে উঠি না, তাই আমি সকাল দশটায় নাশতা করি।',
      'Weil ich am Sonntag nicht früh aufstehe,',
      'frühstücke',
      'ich erst',
      'um zehn.',
    ),
    makeExample(
      'yesNoQuestion',
      'Bleibst du heute im Büro, weil du noch viel Arbeit hast?',
      'ব্লাইবস্ট দু হয়টে ইম ব্যুরো, ভাইল দু নখ ফিল আরবাইট হাস্ট?',
      'Are you staying in the office today because you still have a lot of work?',
      'তুমি কি আজ অফিসে থাকছ, কারণ তোমার এখনো অনেক কাজ আছে?',
      'Bleibst du heute im Büro, weil',
      'du',
      'noch viel Arbeit',
      'hast?',
    ),
    makeExample(
      'yesNoQuestion',
      'Geht ihr heute ins Restaurant, weil deine Mutter Geburtstag hat?',
      'গেট ইয়ার হয়টে ইন্স রেস্তোরাঁ, ভাইল ডাইনে মুটার গেবুর্টসটাগ হাট?',
      'Are you all going to the restaurant today because it is your mother birthday?',
      'তোমরা কি আজ রেস্তোরাঁয় যাচ্ছ, কারণ তোমার মায়ের জন্মদিন?',
      'Geht ihr heute ins Restaurant, weil',
      'deine Mutter',
      'Geburtstag',
      'hat?',
    ),
    makeExample(
      'yesNoQuestion',
      'Lernst du am Abend, weil du tagsüber keine Zeit findest?',
      'লার্নস্ট দু আম আবেন্ট, ভাইল দু টাগসউবার কাইনে ৎসাইট ফিন্ডেস্ট?',
      'Do you study in the evening because you find no time during the day?',
      'তুমি কি সন্ধ্যায় পড়াশোনা করো, কারণ দিনে কোনো সময় পাও না?',
      'Lernst du am Abend, weil',
      'du',
      'tagsüber keine Zeit',
      'findest?',
    ),
    makeExample(
      'yesNoQuestion',
      'Nimmst du heute den Bus, weil dein Fahrrad kaputt ist?',
      'নিমস্ট দু হয়টে ডেন বুস, ভাইল ডাইন ফাররাট কাপুট ইস্ট?',
      'Are you taking the bus today because your bicycle is broken?',
      'তুমি কি আজ বাসে যাচ্ছ, কারণ তোমার সাইকেলটি নষ্ট?',
      'Nimmst du heute den Bus, weil',
      'dein Fahrrad',
      'kaputt',
      'ist?',
    ),
    makeExample(
      'wQuestion',
      'Was kochst du heute Abend, weil deine Eltern zu Besuch kommen?',
      'ভাস কখস্ট দু হয়টে আবেন্ট, ভাইল ডাইনে এলটার্ন ৎসু বেজুখ কমেন?',
      'What are you cooking this evening because your parents are coming to visit?',
      'আজ সন্ধ্যায় তুমি কী রান্না করছ, যেহেতু তোমার মা-বাবা বেড়াতে আসছেন?',
      'Was kochst du heute Abend, weil',
      'deine Eltern',
      'zu Besuch',
      'kommen?',
    ),
    makeExample(
      'wQuestion',
      'Wann fährst du nach Hause, weil du morgen früh aufstehen musst?',
      'ভান ফেয়ার্স্ট দু নাখ হাউজে, ভাইল দু মর্গেন ফ্র্যু আউফশ্টেহেন মুসট?',
      'When are you going home because you have to get up early tomorrow?',
      'তুমি কখন বাসায় ফিরবে, যেহেতু তোমাকে কাল ভোরে উঠতে হবে?',
      'Wann fährst du nach Hause, weil',
      'du',
      'morgen früh aufstehen',
      'musst?',
    ),
    makeExample(
      'wQuestion',
      'Wo wartest du auf mich, weil es draußen so kalt ist?',
      'ভো ভার্টেস্ট দু আউফ মিখ, ভাইল এস ড্রাউসেন জো কাল্ট ইস্ট?',
      'Where are you waiting for me because it is so cold outside?',
      'তুমি আমার জন্য কোথায় অপেক্ষা করছ, যেহেতু বাইরে এত ঠান্ডা?',
      'Wo wartest du auf mich, weil',
      'es',
      'draußen so kalt',
      'ist?',
    ),
  ],
  exercises: [
    makeExercise(
      'weil-01',
      'fillBlank',
      '„weil“-যুক্ত Nebensatz-এ ক্রিয়ার সঠিক রূপ বেছে নিন।',
      'Ich nehme heute einen Regenschirm mit, weil es draußen stark ___.',
      'regnet',
      'Nebensatz-এ সমাপিকা ক্রিয়া একদম শেষে বসে এবং কর্তা es-এর সাথে regnen-এর রূপ হলো regnet। regnen (Infinitiv) বা ist regnen ভুল।',
      'In a weil-clause, the finite verb goes to the end and conjugates for es: regnet. Regnen and ist regnen are wrong.',
      { choices: ['regnet', 'regnen', 'ist regnen'] },
    ),
    makeExercise(
      'weil-02',
      'fillBlank',
      'বাক্যের ক্রিয়ার অবস্থান দেখে সঠিক সংযোগ শব্দ („denn“ বনাম „weil“) বেছে নিন।',
      'Wir fahren mit dem Zug, ___ das Auto ist leider kaputt.',
      'denn',
      'লক্ষ করুন দ্বিতীয় অংশে ক্রিয়া (ist) Position 2-এ আছে (শেষে নয়)! তাই Position 0 সংযোগ শব্দ denn বসবে। weil বা ob বসালে ist-কে শেষে নিতে হতো।',
      'Because the verb ist sits at Position 2 (not at the end), you must use the Position-0 conjunction denn, not weil or ob.',
      { choices: ['denn', 'weil', 'ob'] },
    ),
    makeExercise(
      'weil-03',
      'fillBlank',
      '„weil“-এর সাথে Perfekt-এর সঠিক পদক্রম বেছে নিন।',
      'Anna ist sehr glücklich, weil sie die Prüfung ___.',
      'bestanden hat',
      'Nebensatz-এর Perfekt-এ Partizip II (bestanden) আগে এবং সহায়ক ক্রিয়া (hat) একদম শেষে বসে: bestanden hat। hat bestanden মূল বাক্যের ক্রম, আর besteht hat ভুল গঠন।',
      'In a Perfekt subordinate clause, the Partizip II precedes the conjugated auxiliary at the very end: bestanden hat.',
      { choices: ['bestanden hat', 'hat bestanden', 'besteht hat'] },
    ),
    makeExercise(
      'weil-04',
      'fillBlank',
      '„weil“-এর ভেতর বিচ্ছেদ্য ক্রিয়া „aufstehen“-এর সঠিক রূপ বেছে নিন।',
      'Paul geht sofort ins Bett, weil er morgen um fünf Uhr ___.',
      'aufsteht',
      'Nebensatz-এ বিচ্ছেদ্য ক্রিয়া একদম শেষে গিয়ে আবার জোড়া লেগে যায়: aufsteht (er-এর সাথে)। steht auf মূল বাক্যে বসে এবং aufgestanden সহায়ক ক্রিয়া ছাড়া অসম্পূর্ণ।',
      'In a subordinate clause, separable verbs rejoin at the end and conjugate for er: aufsteht. Steht auf is main-clause order, and aufgestanden needs ist.',
      { choices: ['aufsteht', 'steht auf', 'aufgestanden'] },
    ),
    makeExercise(
      'weil-05',
      'fillBlank',
      '„Weil“ দিয়ে শুরু হওয়া বাক্যে কমার ঠিক পরে কী বসবে? („Verb, Verb!“ সূত্র)',
      'Weil ich heute keine Zeit habe, ___ wir uns morgen.',
      'treffen',
      'পুরো Weil-অংশটি Pos 1, তাই কমার ঠিক পরে (Pos 2) মূল বাক্যের ক্রিয়া treffen বসবে (তারপর কর্তা wir)। wir treffen বসালে Verb-Pos-2 ভেঙে যায়।',
      'Because the initial Weil-clause fills Position 1, the finite verb treffen must immediately follow the comma at Position 2 (Verb, Verb!).',
      { choices: ['treffen', 'wir treffen', 'getroffen'] },
    ),
    makeExercise(
      'weil-06',
      'transform',
      '„denn“-যুক্ত বাক্যটিকে „weil“-এ রূপান্তর করুন।',
      'Umformen: „Ich trinke Tee, denn ich bin krank.“ → mit „weil“',
      'Ich trinke Tee, weil ich krank bin.',
      'denn বদলে weil বসালে সমাপিকা ক্রিয়া bin একদম শেষে চলে যাবে: Ich trinke Tee, weil ich krank bin.। দ্বিতীয় অপশনে bin Pos 2-এ থেকে গেছে, যা ভুল।',
      'Replacing denn with weil sends the conjugated verb bin to the very end: Ich trinke Tee, weil ich krank bin.',
      {
        choices: [
          'Ich trinke Tee, weil ich krank bin.',
          'Ich trinke Tee, weil ich bin krank.',
          'Ich trinke Tee, weil krank ich bin.',
        ],
      },
    ),
    makeExercise(
      'weil-07',
      'transform',
      'নিচের ভুল বাক্যটি সংশোধন করুন: „Weil er müde ist er geht nach Hause.“',
      'Korrigieren Sie: „Weil er müde ist er geht nach Hause.“',
      'Weil er müde ist, geht er nach Hause.',
      'এখানে দুটি কাজ জরুরি: (১) Nebensatz-এর শেষে কমা (,) বসবে; (২) কমার পর Verb-Komma-Verb নিয়মে ক্রিয়া geht আগে এবং কর্তা er পরে বসবে।',
      'Two rules apply: put a comma after the initial subordinate clause, and place the main verb geht immediately after the comma before the subject er.',
      {
        choices: [
          'Weil er müde ist, geht er nach Hause.',
          'Weil er ist müde, er geht nach Hause.',
          'Weil er müde ist, er geht nach Hause.',
        ],
      },
    ),
    makeExercise(
      'weil-08',
      'transform',
      'দুটি বাক্যকে „weil“ দিয়ে একটি সঠিক জটিল বাক্যে জুড়ে দিন।',
      'Verbinden Sie mit „weil“: „Wir bleiben hier. Wir müssen warten.“',
      'Wir bleiben hier, weil wir warten müssen.',
      'weil-এর পরে মোডাল ভার্ব müssen একদম শেষে যাবে (Infinitiv warten-এর পরে): weil wir warten müssen।',
      'In a weil-clause with a modal verb, the conjugated modal müssen moves to the very end after the infinitive warten.',
      {
        choices: [
          'Wir bleiben hier, weil wir warten müssen.',
          'Wir bleiben hier, weil wir müssen warten.',
          'Wir bleiben hier, denn wir warten müssen.',
        ],
      },
    ),
    makeExercise(
      'weil-09',
      'wordOrder',
      '„Ich lache,“ দিয়ে শুরু করে সঠিক „weil“-বাক্য তৈরি করুন।',
      'Start with „Ich lache,“.',
      'Ich lache, weil der Film so lustig ist.',
      'কমার পর weil, তারপর কর্তা der Film + বিশেষণ so lustig এবং শেষে সমাপিকা ক্রিয়া ist. বসে।',
      'After the comma, put weil, then the subject der Film, so lustig, and the conjugated verb ist at the end.',
      { tokens: ['ist.', 'weil', 'so lustig', 'der Film', 'Ich lache,'] },
    ),
    makeExercise(
      'weil-10',
      'wordOrder',
      '„Weil“ দিয়ে শুরু করে শব্দগুলো সাজিয়ে সঠিক বাক্য তৈরি করুন।',
      'Start with „Weil“ (Verb, Verb!).',
      'Weil es regnet, bleibe ich zu Hause.',
      'Weil es regnet, (Pos 1) → কমার ঠিক পরেই ক্রিয়া bleibe (Pos 2) → কর্তা ich (Pos 3) → zu Hause.।',
      'Put Weil es regnet, in Position 1, followed immediately by bleibe (Position 2), ich, and zu Hause.',
      { tokens: ['bleibe', 'ich', 'regnet,', 'es', 'zu Hause.', 'Weil'] },
    ),
  ],
}



const a2Kapitel9: GrammarRule = {
  id: 'a2-kapitel-9-nebensatz-dass',
  level: 'A2',
  chapter: 'Kapitel 9',
  category: 'Satzbau & Syntax',
  titleDe: 'Nebensatz mit „dass“ (Meinung, Information & indirekte Rede)',
  titleBn: 'অধ্যায় ৯: „dass“ দিয়ে Nebensatz — মতামত, তথ্য ও „যে“ যুক্ত বাক্য',
  titleEn: 'Subordinate Clauses with „dass“ (Opinions, Facts & Reporting)',
  formula:
    'Hauptsatz (Meinung / Info / Gefühl), dass + Subjekt + Mitte + Verb (ENDE!) | Achtung: „dass“ (সংযোগ = যে) ≠ „das“ (আর্টিকেল/সর্বনাম = এটি/যেটি)',
  explanationBn: `দৈনন্দিন কথা ও Goethe A2/B1 পরীক্ষায় মতামত (*আমি মনে করি যে...*), তথ্য (*আমি জানি যে...*), আশা (*আমি আশা করি যে...*) বা অনুভূতি (*আমি দুঃখিত যে...*) প্রকাশ করতে জার্মানের সবচেয়ে শক্তিশালী হাতিয়ার হলো **dass**।

**A1 থেকে A2-তে রূপান্তর:**
A1-এ আপনি দুটি আলাদা বাক্যে বলতেন: *Ich glaube: Deutsch ist logisch.*
A2-তে আপনি **dass** („যে“) দিয়ে সুন্দর ও প্রাকৃতিক একটি বাক্য বানাবেন: *Ich glaube, **dass** Deutsch logisch **ist**.*

**গঠনের সূত্র — হুবহু „weil“-এর যমজ ভাই!**
**dass**-ও একটি **Subjunktor**, তাই কমার পর **dass** বসালেই বাক্যের সমাপিকা ক্রিয়াটিকে একদম **বাক্যের শেষে (Ende)** পাঠিয়ে দেয়:
- ১ ক্রিয়া: *Ich weiß, **dass** du heute frei **hast**.*
- Perfekt (২ ক্রিয়া): *Er sagt, **dass** er das Buch schon **gelesen hat**.* (সবার শেষে **hat**!)
- Modalverb (২ ক্রিয়া): *Sie hofft, **dass** sie bald nach Berlin **fliegen kann**.* (সবার শেষে **kann**!)
- বিচ্ছেদ্য ক্রিয়া: *Weißt du, **dass** der Kurs morgen **anfängt**?* (উপসর্গ আবার জোড়া লাগে!)

**সবচেয়ে জরুরি পার্থক্য — „dass“ বনাম „das“ (১০ সেকেন্ডের লিটমাস টেস্ট!):**
দুটোর উচ্চারণ এক (*ডাস*), কিন্তু বানান ও কাজ পুরো আলাদা—Goethe পরীক্ষায় এটিতে প্রচুর নম্বর কাটা যায়:
১. **dass (ডাবল s):** এটি একটি সংযোগ শব্দ (বাংলা **„যে“** / ইংরেজি *that* as conjunction)। এর পরে একটি পূর্ণাঙ্গ Nebensatz থাকে এবং ক্রিয়া শেষে যায়: *Ich hoffe, **dass** du kommst.*
২. **das (এক s):** এটি হয় ক্লীবলিঙ্গ আর্টিকেল (*das Buch, das Haus*) অথবা সর্বনাম (*এটি / ওটি / যেটি*: *Das ist gut.*)।
**জাদু-পরীক্ষা:** আপনি যদি শব্দটির বদলে **„dieses / welches“** (অর্থাৎ *এইটি / যেটি*) বসাতে পারেন, তাহলে এক s (**das**); আর যদি বাংলায় **„যে“** হয়, তাহলে অবশ্যই ডাবল s (**dass**)!

**Goethe A2/B1 রাইটিং ও স্পিকিং গোল্ডেন ফ্রেজ:**
পরীক্ষায় ভালো নম্বর পেতে নিচের ফ্রেজগুলো **dass**-সহ মুখস্থ রাখুন:
- *Es ist wichtig / gut / schade, **dass** ...* (এটা গুরুত্বপূর্ণ / ভালো / দুঃখজনক যে...)
- *Es freut mich / Es tut mir leid, **dass** ...* (আমি খুশি / আমি দুঃখিত যে...)
- *Ich bin sicher, **dass** ...* (আমি নিশ্চিত যে...)`,
  explanationEn:
    'The subordinating conjunction dass ("that") introduces subordinate clauses expressing opinions (ich glaube, ich denke, ich finde), knowledge or reported statements (ich weiß, er sagt, ich habe gehört), hopes (ich hoffe), and feelings or evaluations (es freut mich, es tut mir leid, es ist wichtig). Just like weil, dass follows a comma and sends the conjugated verb to the very end (Ende) of the clause—even in Perfekt (gekommen seid), with modal verbs (beenden können), and with separable verbs (anfängt). Be careful not to confuse the conjunction dass (double s, meaning "that") with the article or pronoun das (single s, meaning "the/this/that thing", which can be replaced by dieses or welches).',
  tables: [
    {
      title: 'Goethe A2/B1-এর জন্য „dass“ স্টার্টার ফ্রেজ (মতামত, তথ্য ও অনুভূতি)',
      headers: ['ধরন (Kategorie)', 'Hauptsatz-এর শুরু', 'dass-অংশের উদাহরণ (Verb Ende)', 'বাংলা অর্থ'],
      rows: [
        ['মতামত (Meinung)', 'Ich glaube / denke / finde,', 'dass die Prüfung leicht ist.', 'আমি মনে করি যে পরীক্ষাটি সহজ।'],
        ['তথ্য / প্রতিবেদন', 'Er sagt / Ich weiß / Ich habe gehört,', 'dass Lisa in Wien arbeitet.', 'সে বলে / আমি জানি যে লিসা ভিয়েনায় কাজ করে।'],
        ['আশা / নিশ্চিততা', 'Ich hoffe / Ich bin sicher,', 'dass wir bald Zeit haben.', 'আমি আশা করি / নিশ্চিত যে আমাদের শিগগিরই সময় হবে।'],
        ['অনুভূতি (Gefühl)', 'Es freut mich / Es tut mir leid,', 'dass du gekommen bist / fehlst.', 'আমি খুশি যে তুমি এসেছ / দুঃখিত যে তুমি নেই।'],
        ['গুরুত্ব / মূল্যায়ন', 'Es ist wichtig / schade,', 'dass man viel Deutsch spricht.', 'এটা গুরুত্বপূর্ণ যে মানুষ বেশি জার্মান বলে।'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (dass-সহ ক্রিয়ার অবস্থান)',
      headers: ['Satztyp (বাক্যের ধরন)', 'Pos 1 / শুরু', 'Pos 2', 'Pos 3 / Mitte', 'Ende (Nebensatz ক্রিয়া)'],
      rows: [
        ['হ্যাঁ-বোধক (১ ক্রিয়া)', 'Ich glaube, dass', 'die Prüfung', 'morgen ziemlich leicht', 'ist.'],
        ['হ্যাঁ-বোধক (Perfekt)', 'Es freut mich, dass', 'ihr', 'heute zu meiner Party', 'gekommen seid.'],
        ['না-বোধক (Modalverb)', 'Es ist schade, dass', 'du', 'am Sonntag nicht mitkommen', 'kannst.'],
        ['হ্যাঁ-না প্রশ্ন (Ja/Nein)', 'Weißt du schon, dass', 'unser Kurs', 'nächste Woche', 'ausfällt?'],
        ['W-প্রশ্ন (W-Frage)', 'Woher weißt du, dass', 'der Zug', 'heute Verspätung', 'hat?'],
        ['Dass শুরুতে (উন্নত)', 'Dass du heute kommst,', 'freut', 'mich', 'sehr!'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'dass = কমা + ক্রিয়া শেষে: কমার পরে dass থাকলে সমাপিকা ক্রিয়া একদম শেষে যাবে (যেমন dass er kommt, dass du gelernt hast, dass wir gehen müssen)।',
    'dass বনাম das পরীক্ষা: বাক্যে „dieses/welches“ বা „এটি/ওটি“ বসাতে পারলে এক s (das), আর বাংলায় „যে“ হলে ডাবল s (dass)! অনেক সময় একই বাক্যে দুটোই থাকে: „Ich weiß, dass das Buch gut ist.“ (প্রথমটি „যে“ = dass, দ্বিতীয়টি আর্টিকেল = das)।',
    'কথ্য ভাষায় বিকল্প: „Ich glaube / Ich denke / Ich hoffe“-এর পর চাইলে dass বাদও দেওয়া যায় (তখন ক্রিয়া Pos 2-এ থাকে: „Ich glaube, er kommt heute.“)—কিন্তু পরীক্ষায় dass ব্যবহার করলে ক্রিয়া অবশ্যই শেষে দেবেন!',
    'প্রতিবেদন (Indirekte Rede): „Er sagt, dass ...“ দিয়ে অন্যের কথা বলার সময় সর্বনাম পরিবর্তন করতে ভুলবেন না! যেমন আপনার বন্ধু বলল „Ich bin müde“ → আপনি বলবেন: „Er sagt, dass er müde ist.“',
  ],
  examTrapsBn: [
    'ভুল #১ (সবচেয়ে বেশি হওয়া বানান ভুল — dass-এর জায়গায় das লেখা): ভুল: Ich hoffe, das du bald kommst. | কেন ভুল হয়: উচ্চারণ এক হওয়ায় বানান গুলিয়ে যায়। এখানে „যে“ বোঝাচ্ছে, কোনো বস্তু বা „এটি“ নয়! | সঠিক: Ich hoffe, dass du bald kommst.',
    'ভুল #২ (dass-এর পর ক্রিয়া Pos 2-এ রেখে দেওয়া): ভুল: Ich denke, dass Deutsch ist eine schöne Sprache. | কেন ভুল হয়: ইংরেজি "I think that German is..." দেখে ক্রিয়া মাঝখানে রাখা। | সঠিক: Ich denke, dass Deutsch eine schöne Sprache ist.',
    'ভুল #৩ (dass-এর সাথে কমার বদলে প্রশ্নবোধক বা কমা না দেওয়া): ভুল: Ich weiß dass du Zeit hast. | কেন ভুল হয়: ইংরেজিতে "I know that..."-এ কমা লাগে না, কিন্তু জার্মানে প্রতিটি dass-এর আগে কমা বাধ্যতামূলক! | সঠিক: Ich weiß, dass du Zeit hast.',
    'ভুল #৪ (প্রতিবেদন করার সময় সর্বনাম না বদলানো): পলা বলল: „Ich habe keine Zeit.“ → ভুল রিপোর্ট: Paula sagt, dass ich keine Zeit habe. | কেন ভুল হয়: „ich“ বললে বক্তা নিজেকে বুঝিয়ে ফেলেন! পলার কথা বলতে sie বসাতে হবে। | সঠিক: Paula sagt, dass sie keine Zeit hat.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Ich glaube, dass die Prüfung morgen ziemlich leicht ist.',
      'ইখ গ্লাউবে, ডাস ডি প্র্যুফুং মর্গেন ৎসিমলিখ লাইখট ইস্ট।',
      'I believe that the exam tomorrow is fairly easy.',
      'আমি বিশ্বাস করি যে আগামীকালের পরীক্ষাটি বেশ সহজ।',
      'Ich glaube, dass',
      'die Prüfung',
      'morgen ziemlich leicht',
      'ist.',
    ),
    makeExample(
      'affirmative',
      'Meine Lehrerin sagt, dass ich schon sehr gut Deutsch spreche.',
      'মাইনে লেয়ারারিন জাগট, ডাস ইখ শোন জেয়ার গুট ডয়চ শ্প্রেখে।',
      'My teacher says that I already speak German very well.',
      'আমার শিক্ষিকা বলেন যে আমি ইতিমধ্যে খুব ভালো জার্মান বলি।',
      'Meine Lehrerin sagt, dass',
      'ich',
      'schon sehr gut Deutsch',
      'spreche.',
    ),
    makeExample(
      'affirmative',
      'Es freut mich sehr, dass ihr heute zu meiner Party gekommen seid.',
      'এস ফ্রয়ট মিখ জেয়ার, ডাস ইয়ার হয়টে ৎসু মাইনার পার্টি গেকমেন জাইট।',
      'I am very glad that you all came to my party today.',
      'আমি খুব খুশি যে তোমরা আজ আমার পার্টিতে এসেছ।',
      'Es freut mich sehr, dass',
      'ihr',
      'heute zu meiner Party',
      'gekommen seid.',
    ),
    makeExample(
      'affirmative',
      'Der Chef hofft, dass alle Mitarbeiter das Projekt pünktlich beenden können.',
      'ডেয়ার শেফ হফট, ডাস আলে মিটআরবাইটার দাস প্রোইয়েকট প্যুংকটলিখ বেএন্ডেন ক্যোনেন।',
      'The boss hopes that all employees can finish the project on time.',
      'বস আশা করেন যে সব কর্মচারী সময়মতো প্রজেক্টটি শেষ করতে পারবেন।',
      'Der Chef hofft, dass',
      'alle Mitarbeiter',
      'das Projekt pünktlich beenden',
      'können.',
    ),
    makeExample(
      'negative',
      'Ich glaube nicht, dass dieses alte Handy noch gut funktioniert.',
      'ইখ গ্লাউবে নিখট, ডাস ডিজেস আল্টে হ্যান্ডি নখ গুট ফুংকৎসিওনিয়ার্ট।',
      'I do not think that this old mobile phone still works well.',
      'আমার মনে হয় না যে এই পুরোনো মোবাইলটি এখনো ভালো কাজ করে।',
      'Ich glaube nicht, dass',
      'dieses alte Handy',
      'noch gut',
      'funktioniert.',
    ),
    makeExample(
      'negative',
      'Es ist schade, dass du am Wochenende nicht mitkommen kannst.',
      'এস ইস্ট শাডে, ডাস দু আম ভখেনএন্ডে নিখট মিটকমেন কানস্ট।',
      'It is a pity that you cannot come along on the weekend.',
      'এটা দুঃখজনক যে তুমি সপ্তাহান্তে সাথে আসতে পারছ না।',
      'Es ist schade, dass',
      'du',
      'am Wochenende nicht mitkommen',
      'kannst.',
    ),
    makeExample(
      'negative',
      'Sie hat mir gesagt, dass sie gestern keine Zeit gehabt hat.',
      'জি হাট মিয়ার গেজাগট, ডাস জি গেস্টার্ন কাইনে ৎসাইট গেহাবট হাট।',
      'She told me that she had no time yesterday.',
      'সে আমাকে বলেছে যে গতকাল তার কোনো সময় ছিল না।',
      'Sie hat mir gesagt, dass',
      'sie',
      'gestern keine Zeit',
      'gehabt hat.',
    ),
    makeExample(
      'negative',
      'Ich wusste gar nicht, dass dein Bruder hier in Berlin wohnt.',
      'ইখ ভুসটে গার নিখট, ডাস ডাইন ব্রুডার হিয়ার ইন বেরলিন ভোন্ট।',
      'I did not know at all that your brother lives here in Berlin.',
      'আমি একদমই জানতাম না যে তোমার ভাই এখানে বার্লিনে থাকে।',
      'Ich wusste gar nicht, dass',
      'dein Bruder',
      'hier in Berlin',
      'wohnt.',
    ),
    makeExample(
      'yesNoQuestion',
      'Glaubst du wirklich, dass er die Wahrheit sagt?',
      'গ্লাউবস্ট দু ভির্কলিখ, ডাস এয়ার ডি ভারহাইট জাগট?',
      'Do you really believe that he is telling the truth?',
      'তুমি কি সত্যিই বিশ্বাস করো যে সে সত্য বলছে?',
      'Glaubst du wirklich, dass',
      'er',
      'die Wahrheit',
      'sagt?',
    ),
    makeExample(
      'yesNoQuestion',
      'Weißt du schon, dass unser Kurs nächste Woche ausfällt?',
      'ভাইস্ট দু শোন, ডাস উনজার কুর্স নেখসটে ভখে আউসফেল্ট?',
      'Do you already know that our course is canceled next week?',
      'তুমি কি ইতিমধ্যে জানো যে আগামী সপ্তাহে আমাদের কোর্স বাতিল হচ্ছে?',
      'Weißt du schon, dass',
      'unser Kurs',
      'nächste Woche',
      'ausfällt?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du gehört, dass Lisa eine neue Arbeit gefunden hat?',
      'হাস্ট দু গেহ্যোয়ার্ট, ডাস লিজা আইনে নয়ে আরবাইট গেফুন্ডেন হাট?',
      'Have you heard that Lisa found a new job?',
      'তুমি কি শুনেছ যে লিসা একটি নতুন চাকরি পেয়েছে?',
      'Hast du gehört, dass',
      'Lisa',
      'eine neue Arbeit',
      'gefunden hat?',
    ),
    makeExample(
      'yesNoQuestion',
      'Finden Sie auch, dass die Mieten in der Stadt zu hoch sind?',
      'ফিন্ডেন জি আউখ, ডাস ডি মিটেন ইন ডেয়ার শ্টাট ৎসু হোখ জিন্ট?',
      'Do you also think that rents in the city are too high?',
      'আপনিও কি মনে করেন যে শহরের বাড়িভাড়া খুব বেশি?',
      'Finden Sie auch, dass',
      'die Mieten',
      'in der Stadt zu hoch',
      'sind?',
    ),
    makeExample(
      'wQuestion',
      'Woher weißt du, dass der Zug heute Verspätung hat?',
      'ভোহেয়ার ভাইস্ট দু, ডাস ডেয়ার ৎসুগ হয়টে ফেয়ারশ্পেটুং হাট?',
      'How do you know that the train is delayed today?',
      'তুমি কীভাবে জানলে যে ট্রেনটি আজ দেরি করছে?',
      'Woher weißt du, dass',
      'der Zug',
      'heute Verspätung',
      'hat?',
    ),
    makeExample(
      'wQuestion',
      'Warum denkst du, dass wir diese Aufgabe nicht schaffen können?',
      'ভারুম ডেংকস্ট দু, ডাস ভিয়ার ডিজে আউফগাবে নিখট শাফেন ক্যোনেন?',
      'Why do you think that we cannot manage this task?',
      'তুমি কেন ভাবছ যে আমরা এই কাজটি করতে পারব না?',
      'Warum denkst du, dass',
      'wir',
      'diese Aufgabe nicht schaffen',
      'können?',
    ),
    makeExample(
      'wQuestion',
      'Wer hat dir erzählt, dass das Museum am Montag geschlossen ist?',
      'ভেয়ার হাট ডিয়ার এয়ারৎসেল্ট, ডাস দাস মুজেউম আম মোনটাগ গেশ্লসেন ইস্ট?',
      'Who told you that the museum is closed on Monday?',
      'তোমাকে কে বলেছে যে জাদুঘরটি সোমবারে বন্ধ থাকে?',
      'Wer hat dir erzählt, dass',
      'das Museum',
      'am Montag geschlossen',
      'ist?',
    ),
  ],
  exercises: [
    makeExercise(
      'dass-01',
      'fillBlank',
      'সঠিক সংযোগ শব্দটি („dass“ বনাম „das“) বেছে শূন্যস্থান পূরণ করুন।',
      'Ich hoffe, ___ du bald wieder gesund wirst.',
      'dass',
      'এখানে „আমি আশা করি যে তুমি সুস্থ হয়ে উঠবে“—বাংলায় „যে“ অর্থে সংযোগ শব্দ এবং ক্রিয়া (wirst) শেষে থাকায় ডাবল s-যুক্ত dass বসবে। das হলো আর্টিকেল/সর্বনাম।',
      'Because this introduces a subordinate clause meaning "that" (with wirst at the end), you need the conjunction dass (double s), not das.',
      { choices: ['dass', 'das', 'weil'] },
    ),
    makeExercise(
      'dass-02',
      'fillBlank',
      'আবারও যাচাই করুন: এটি কি „dass“ নাকি „das“?',
      'Es tut mir leid, ___ ich gestern zu spät gekommen bin.',
      'dass',
      '„আমি দুঃখিত যে আমি দেরিতে এসেছি“—সংযোগ শব্দ হিসেবে dass বসবে। denn হলে ক্রিয়া শেষে যেত না, আর das আর্টিকেল/সর্বনাম।',
      'Es tut mir leid takes a dass-clause to express regret about a fact (bin at the end). Das is an article/pronoun, and denn cannot take verb-final order.',
      { choices: ['dass', 'das', 'denn'] },
    ),
    makeExercise(
      'dass-03',
      'fillBlank',
      '„dass“-বাক্যে কর্তা „man“-এর সাথে ক্রিয়ার সঠিক রূপ বেছে নিন।',
      'Es ist wichtig, dass man jeden Tag zwanzig Minuten Deutsch ___.',
      'lernt',
      'dass-এর পরে সমাপিকা ক্রিয়া একদম শেষে বসে এবং man (৩য় পুরুষ একবচন)-এর সাথে lernen-এর রূপ হয় lernt। lernen বা gelernt এখানে ভুল।',
      'In a dass-clause, the finite verb goes to the end and conjugates for man: lernt.',
      { choices: ['lernt', 'lernen', 'gelernt'] },
    ),
    makeExercise(
      'dass-04',
      'fillBlank',
      '„dass“-এর ভেতর Perfekt-এর সঠিক ক্রম বেছে নিন।',
      'Ich habe gehört, dass unsere Nachbarn nach Österreich ___.',
      'umgezogen sind',
      'Nebensatz-এ Perfekt হলে Partizip II (umgezogen) আগে এবং সহায়ক ক্রিয়া (sind) একদম শেষে বসে: umgezogen sind।',
      'In a Perfekt dass-clause, the Partizip II comes before the conjugated auxiliary at the very end: umgezogen sind.',
      { choices: ['umgezogen sind', 'sind umgezogen', 'umziehen sind'] },
    ),
    makeExercise(
      'dass-05',
      'fillBlank',
      'লিটমাস টেস্ট: এই শূন্যস্থানে „das“ নাকি „dass“ বসবে?',
      'Meine Kollegin meint, dass ___ neue Projekt sehr spannend ist.',
      'das',
      'সাবধান! এখানে আগেই dass বসে গেছে; শূন্যস্থানের ঠিক পরেই বিশেষ্য „neue Projekt“ (das Projekt) আছে—তাই ক্লীবলিঙ্গ আর্টিকেল das বসবে!',
      'Look closely: dass is already present, and the blank precedes the neuter noun phrase neue Projekt, so it requires the definite article das.',
      { choices: ['das', 'dass', 'denn'] },
    ),
    makeExercise(
      'dass-06',
      'transform',
      'দুটি বাক্যকে „dass“ দিয়ে একটি সুন্দর জার্মান বাক্যে রূপান্তর করুন।',
      'Verbinden Sie mit „dass“: „Ich denke: Der Film ist interessant.“',
      'Ich denke, dass der Film interessant ist.',
      'dass ব্যবহার করলে সমাপিকা ক্রিয়া ist বাক্যের একদম শেষে যাবে, এবং বানান হবে ডাবল s-এ dass।',
      'Using dass moves the finite verb ist to the very end of the clause, and the conjunction must be spelled dass.',
      {
        choices: [
          'Ich denke, dass der Film interessant ist.',
          'Ich denke, dass ist der Film interessant.',
          'Ich denke, das der Film interessant ist.',
        ],
      },
    ),
    makeExercise(
      'dass-07',
      'transform',
      'নিচের ভুল বাক্যটি সংশোধন করুন: „Ich hoffe, das du rufst mich heute Abend an.“',
      'Korrigieren Sie: „Ich hoffe, das du rufst mich heute Abend an.“',
      'Ich hoffe, dass du mich heute Abend anrufst.',
      'এখানে দুটি ভুল ছিল: (১) সংযোগ শব্দ হবে dass (das নয়); (২) বিচ্ছেদ্য ক্রিয়া anrufen Nebensatz-এ জোড়া লেগে একদম শেষে যাবে: anrufst।',
      'Two fixes needed: spell the conjunction dass, and rejoin the separable verb at the very end as anrufst.',
      {
        choices: [
          'Ich hoffe, dass du mich heute Abend anrufst.',
          'Ich hoffe, das du mich heute Abend anrufst.',
          'Ich hoffe, dass du rufst mich heute Abend an.',
        ],
      },
    ),
    makeExercise(
      'dass-08',
      'transform',
      'নিচের তিনটি বাক্যের মধ্যে ব্যাকরণ ও বানান অনুযায়ী সম্পূর্ণ সঠিক বাক্য কোনটি?',
      'Welcher Satz mit „dass“ ist völlig richtig?',
      'Es freut mich, dass du die Prüfung bestanden hast.',
      'সঠিক বানান dass, এবং Perfekt-এ bestanden আগে ও hast একদম শেষে (Ende) থাকবে। বাকিগুলোতে ক্রিয়ার অবস্থান বা বানান ভুল।',
      'The first sentence has both the right spelling (dass) and the correct verb-final Perfekt order (bestanden hast).',
      {
        choices: [
          'Es freut mich, dass du die Prüfung bestanden hast.',
          'Es freut mich, dass du hast die Prüfung bestanden.',
          'Es freut mich, das du die Prüfung bestanden hast.',
        ],
      },
    ),
    makeExercise(
      'dass-09',
      'wordOrder',
      '„Ich glaube,“ দিয়ে শুরু করে শব্দগুলো সাজিয়ে সঠিক „dass“-বাক্য তৈরি করুন।',
      'Start with „Ich glaube,“.',
      'Ich glaube, dass er pünktlich kommt.',
      'Ich glaube,-এর পর dass, তারপর কর্তা er, ক্রিয়াবিশেষণ pünktlich এবং শেষে ক্রিয়া kommt. বসে।',
      'After Ich glaube,, place dass, then er, pünktlich, and the verb kommt at the end.',
      { tokens: ['kommt.', 'dass', 'pünktlich', 'er', 'Ich glaube,'] },
    ),
    makeExercise(
      'dass-10',
      'wordOrder',
      '„Weißt du,“ দিয়ে শুরু করে „dass“ যুক্ত প্রশ্ন তৈরি করুন।',
      'Start with „Weißt du,“ (make a question).',
      'Weißt du, dass er morgen anfängt?',
      'Weißt du,-এর পর dass, তারপর সর্বনাম er, সময় morgen এবং বিচ্ছেদ্য ক্রিয়া জোড়া লেগে anfängt? একদম শেষে বসে।',
      'After Weißt du,, place dass, then er, morgen, and the rejoined separable verb anfängt? at the end.',
      { tokens: ['anfängt?', 'morgen', 'dass', 'er', 'Weißt du,'] },
    ),
  ],
}

// পরবর্তীতে এখানে a2Kapitel8 ও a2Kapitel9 যোগ হবে
export const a2Kapitel7_9: GrammarRule[] = [a2Kapitel7, a2Kapitel8, a2Kapitel9]