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

const a2Kapitel13: GrammarRule = {
  id: 'a2-kapitel-13-zeitliche-nebensaetze-als-wenn',
  level: 'A2',
  chapter: 'Kapitel 13',
  category: 'Satzbau & Syntax',
  titleDe: 'Zeitliche Nebensätze: „als“ (einmal in der Vergangenheit) vs. „wenn“ (Gegenwart / mehrmals)',
  titleBn: 'অধ্যায় ১৩: সময়ের Nebensatz — „als“ (একবার অতীতে) বনাম „wenn“ (বর্তমান ও বারবার)',
  titleEn: 'Temporal Clauses: „als“ (single past event) vs. „wenn“ (present/future/repeated)',
  formula:
    'als (অতীতে ১ বার): ..., als + Subjekt + ... + Verb (ENDE) | wenn (বর্তমান/ভবিষ্যৎ/অতীতে বারবার): ..., wenn + Subjekt + ... + Verb (ENDE) | Vorfeld: Als/Wenn ... Verb, Verb + Subjekt...',
  explanationBn: `ইংরেজিতে বর্তমান, ভবিষ্যৎ ও অতীত—সব সময়েই **"When"** চলে (*When I am home...*, *When I was a child...*)। কিন্তু জার্মান ভাষায় বাংলা **"যখন"** বলার জন্য সময়ের ধরন বুঝে দুটি আলাদা শব্দ ব্যবহার করতে হয়: **als** এবং **wenn**!
*(আর প্রশ্ন "কখন?" বলার জন্য আছে **wann**, যা আমরা Kapitel 10-এ শিখেছি।)*

**২-ধাপের ব্রেন-সেভার Decision Tree — „als“ নাকি „wenn“?**

**ধাপ ১: বাক্যটি কি বর্তমান (Präsens) বা ভবিষ্যৎ (Futur) কালের?**
- হ্যাঁ হলে চোখ বন্ধ করে **wenn** বসান! **বর্তমান বা ভবিষ্যৎ কালে „als“ কখনোই বসে না!**
  - যেমন: *Wenn ich morgen Zeit **habe**, komme ich.* ("আগামীকাল যখন/যদি আমার সময় থাকবে...")

**ধাপ ২: বাক্যটি যদি অতীত কালের (Präteritum / Perfekt) হয়, তবে নিজেকে জিজ্ঞাসা করুন — ঘটনাটি কয়বার ঘটেছে?**
- **অতীতে মাত্র ১ বার (একটি নির্দিষ্ট ঘটনা বা জীবনের একটি নির্দিষ্ট পর্ব/বয়স) → als!**
  - শৈশব, তারুণ্য বা কোনো নির্দিষ্ট বয়স জীবনে **একবারই** আসে: *Als ich ein Kind **war**, ...* ("যখন আমি শিশু ছিলাম...") / *Als ich 20 Jahre alt **war**, ...*
  - অতীতের একটি নির্দিষ্ট ঘটনা: *Als ich gestern nach Hause **kam**, ...* ("গতকাল যখন আমি বাসায় এলাম...")
- **অতীতে বারবার / নিয়মিত / প্রতিবার (immer / oft / jedes Mal) → wenn!**
  - যেমন: *(Immer) wenn ich früher meine Oma **besuchte**, brachte sie Kuchen mit.* ("আগে যতবারই আমি দাদিকে দেখতে যেতাম...")

**মনে রাখার সুপার-শর্টকাট:**
- **als** = অতীতে **১ বার** (৩ অক্ষরের ছোট্ট শব্দ = ১ বার অতীত!)
- **wenn** = বর্তমান, ভবিষ্যৎ এবং অতীতে **বারবার**!

**পদক্রম (Nebensatz নিয়ম):**
**als** এবং **wenn** দুটোই **Subjunktor**—তাই দুটোই সমাপিকা ক্রিয়াকে একদম **বাক্যের শেষে (Ende)** পাঠিয়ে দেয়! আর যদি **Als** বা **Wenn** দিয়ে বাক্য শুরু করেন, তবে আগের মতোই **Verb, Verb!** সূত্র কাজ করবে:
- *Als ich gestern ankam, **regnete** es.* (কমার আগে ক্রিয়া **ankam**, কমার ঠিক পরে ক্রিয়া **regnete**!)`,
  explanationEn:
    'German distinguishes strictly between als and wenn for temporal "when"-clauses. Use wenn for all present and future situations, as well as for repeated or habitual actions in the past (often signaled by immer, oft, or jedes Mal). Use als exclusively for a single completed event or a unique life stage/age in the past (such as childhood: Als ich ein Kind war, ... or a single arrival: Als ich gestern ankam, ...). Both als and wenn are subordinating conjunctions that send the conjugated verb to the very end (Ende) of the clause, and trigger verb-comma-verb inversion when placed at the start of a sentence.',
  tables: [
    {
      title: '„als“ বনাম „wenn“ (বনাম „wann“) — সময়ের চূড়ান্ত তুলনা ম্যাট্রিক্স',
      headers: ['কাল ও ধরন (Zeit & Häufigkeit)', 'সঠিক শব্দ', 'উদাহরণ (Verb Ende লক্ষ করুন)', 'মনে রাখার কারণ'],
      rows: [
        ['বর্তমান / ভবিষ্যৎ (Präsens/Futur)', 'wenn', 'Wenn ich nach Hause komme, koche ich.', 'বর্তমান ও ভবিষ্যতে সবসময় wenn (als নিষিদ্ধ)'],
        ['অতীতে ১ বার ঘটনা (1x Vergangenheit)', 'als', 'Als ich gestern nach Hause kam, schlief er.', 'গতকাল বাসায় আসার নির্দিষ্ট ১ বার ঘটনা = als'],
        ['অতীতের বয়স/জীবনপর্ব (1x Lebensphase)', 'als', 'Als ich ein Kind war, wohnte ich im Dorf.', 'শৈশব বা নির্দিষ্ট বয়স জীবনে ১ বারই আসে = als'],
        ['অতীতে বারবার / অভ্যাস (Mehrmals)', '(immer) wenn', 'Immer wenn er früher kam, spielten wir.', 'বারবার বা „যখনই/প্রতিবার“ বোঝালে অতীতেও wenn'],
        ['সময়ের প্রশ্ন („কখন?“ — সরাসরি/পরোক্ষ)', 'wann', 'Weißt du noch, wann der Film begann?', '„কখন / কটায়“ জানতে চাইলে সবসময় wann'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (als বনাম wenn)',
      headers: ['Satztyp (বাক্যের ধরন)', 'Pos 1 / শুরু', 'Pos 2', 'Pos 3 / Mitte', 'Ende (Nebensatz ক্রিয়া)'],
      rows: [
        ['হ্যাঁ-বোধক (Als শুরুতে)', 'Als ich ein Kind war,', 'wohnte', 'meine Familie', 'auf dem Land.'],
        ['হ্যাঁ-বোধক (als শেষে + Perfekt)', 'Ich freute mich, als', 'ich', 'gestern deinen Brief', 'bekommen habe.'],
        ['হ্যাঁ-বোধক (অতীতে বারবার wenn)', 'Immer wenn wir Urlaub hatten,', 'sind', 'wir ans Meer', 'gefahren.'],
        ['না-বোধক (kein + als)', 'Er konnte kein Deutsch, als', 'er', 'nach Deutschland', 'flog.'],
        ['হ্যাঁ-না প্রশ্ন (als সহ)', 'Warst du nervös, als', 'du', 'deine erste Prüfung', 'geschrieben hast?'],
        ['W-প্রশ্ন (als + Perfekt)', 'Was hast du gemacht, als', 'der Strom', 'plötzlich', 'ausgefallen ist?'],
      ],
    },
  ],
  rulesBreakdownBn: [
    '১-সেকেন্ডে চেক: বাক্যে বর্তমান ক্রিয়া দেখলে একদম চোখ বন্ধ করে wenn বসান; কেবল অতীত ক্রিয়া (war, hatte, kam, habe ... gemacht) থাকলেই ভাবুন এটি „১ বার“ (als) নাকি „বারবার“ (wenn)।',
    '„Als ich ein Kind war / Als ich 18 war“ — এই দুটি ফ্রেজ মুখস্থ রাখুন! শৈশব, তারুণ্য বা নির্দিষ্ট কোনো বয়স মানুষের জীবনে একবারই আসে বলে এগুলোতে সবসময় als বসে।',
    'অতীতে „immer / oft / jedes Mal“ দেখলে সাবধান: এগুলো „বারবার“ সংকেত দেয়, তাই অতীত কাল হলেও সেখানে als নয়, wenn বসবে!',
    '„Als“ শুরুতে থাকলে „Verb, Verb!“: „Als der Zug ankam, stiegen alle ein.“ — কমার আগে ক্রিয়া (ankam), কমার ঠিক পরেই মূল ক্রিয়া (stiegen)।',
  ],
  examTrapsBn: [
    'ভুল #১ (শৈশব বা অতীতের একবার ঘটনায় „wenn“ বসানো): ভুল: Wenn ich ein Kind war, wohnte ich in Dhaka. / Wenn ich gestern ankam, regnete es. | কেন ভুল হয়: ইংরেজি "When I was a child" এবং বর্তমান কালের wenn-এর অভ্যাসের কারণে এটি হয়। | সঠিক: Als ich ein Kind war, wohnte ich in Dhaka. / Als ich gestern ankam, regnete es.',
    'ভুল #২ (বর্তমান বা ভবিষ্যতে „als“ বসানো): ভুল: Als ich morgen nach Berlin fahre, rufe ich dich an. | কেন ভুল হয়: কিছু শিক্ষার্থী als-কে সাধারণ „যখন“ ভেবে নেয়। মনে রাখবেন: ভবিষ্যৎ ও বর্তমানে als কখনোই বসে না! | সঠিক: Wenn ich morgen nach Berlin fahre, rufe ich dich an.',
    'ভুল #৩ (অতীতের অভ্যাস „immer/jedes Mal“-এ „als“ বসানো): ভুল: Immer als wir in Berlin waren, besuchten wir das Museum. | কেন ভুল হয়: „অতীত দেখলেই als“—এই অর্ধেক নিয়ম মনে রাখলে এমন ভুল হয়। বারবার বোঝালে অতীতেও wenn হয়! | সঠিক: Immer wenn wir in Berlin waren, besuchten wir das Museum.',
    'ভুল #৪ (Als শুরুতে থাকলে কমার পর কর্তা আগে দেওয়া): ভুল: Als er kam nach Hause, er war müde. | কেন ভুল হয়: দুটোই ভুল—(১) als-এ ক্রিয়া শেষে যায়নি (kam ... nach Hause), এবং (২) কমার পর Inversion (war er) হয়নি। | সঠিক: Als er nach Hause kam, war er müde.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Als ich ein Kind war, wohnte meine Familie auf dem Land.',
      'আল্স ইখ আইন কিন্ট ভার, ভোন্টে মাইনে ফামিলিয়ে আউফ ডেম লান্ট।',
      'When I was a child, my family lived in the countryside.',
      'যখন আমি শিশু ছিলাম, তখন আমার পরিবার গ্রামে থাকত।',
      'Als ich ein Kind war,',
      'wohnte',
      'meine Familie',
      'auf dem Land.',
    ),
    makeExample(
      'affirmative',
      'Ich habe mich sehr gefreut, als ich gestern deinen Brief bekommen habe.',
      'ইখ হাবে মিখ জেয়ার গেফ্রয়ট, আল্স ইখ গেস্টার্ন ডাইনেন ব্রিফ বেকমেন হাবে।',
      'I was very happy when I received your letter yesterday.',
      'গতকাল যখন আমি তোমার চিঠি পেয়েছি, তখন আমি খুব খুশি হয়েছি।',
      'Ich habe mich sehr gefreut, als',
      'ich',
      'gestern deinen Brief',
      'bekommen habe.',
    ),
    makeExample(
      'affirmative',
      'Immer wenn wir früher Urlaub hatten, sind wir ans Meer gefahren.',
      'ইমার ভেন ভিয়ার ফ্র্যুয়ার উরলাউব হাটেন, জিন্ট ভিয়ার আন্স মেয়ার গেফারেন।',
      'Whenever we had vacation in the past, we traveled to the sea.',
      'আগে যখনই আমাদের ছুটি থাকত, আমরা সমুদ্রে বেড়াতে যেতাম।',
      'Immer wenn wir früher Urlaub hatten,',
      'sind',
      'wir ans Meer',
      'gefahren.',
    ),
    makeExample(
      'affirmative',
      'Als der Zug endlich ankam, stiegen alle Fahrgäste schnell ein.',
      'আল্স ডেয়ার ৎসুগ এন্ডলিখ আনকাম, শ্টিগেন আলে ফারগেস্টে শ্নেল আইন।',
      'When the train finally arrived, all passengers boarded quickly.',
      'যখন ট্রেনটি অবশেষে এসে পৌঁছাল, সব যাত্রী দ্রুত উঠে পড়ল।',
      'Als der Zug endlich ankam,',
      'stiegen',
      'alle Fahrgäste schnell',
      'ein.',
    ),
    makeExample(
      'negative',
      'Als ich gestern nach Hause kam, war niemand in der Wohnung.',
      'আল্স ইখ গেস্টার্ন নাখ হাউজে কাম, ভার নিমান্ট ইন ডেয়ার ভোনুং।',
      'When I came home yesterday, nobody was in the apartment.',
      'গতকাল যখন আমি বাসায় এলাম, অ্যাপার্টমেন্টে কেউ ছিল না।',
      'Als ich gestern nach Hause kam,',
      'war',
      'niemand',
      'in der Wohnung.',
    ),
    makeExample(
      'negative',
      'Er konnte noch kein Deutsch sprechen, als er nach Deutschland flog.',
      'এয়ার কন্টে নখ কাইন ডয়চ শ্প্রেখেন, আল্স এয়ার নাখ ডয়চলান্ট ফ্লোগ।',
      'He could not speak German yet when he flew to Germany.',
      'সে যখন জার্মানিতে উড়ে গিয়েছিল, তখনো কোনো জার্মান বলতে পারত না।',
      'Er konnte noch kein Deutsch sprechen, als',
      'er',
      'nach Deutschland',
      'flog.',
    ),
    makeExample(
      'negative',
      'Wenn es im Winter früher kalt war, gingen wir nicht oft raus.',
      'ভেন এস ইম ভিন্টার ফ্র্যুয়ার কাল্ট ভার, গিঙেন ভিয়ার নিখট অফট রাউস।',
      'When it was cold in winter earlier, we did not go out often.',
      'আগে শীতকালে যখন ঠান্ডা পড়ত, তখন আমরা প্রায়ই বাইরে যেতাম না।',
      'Wenn es im Winter früher kalt war,',
      'gingen',
      'wir nicht oft',
      'raus.',
    ),
    makeExample(
      'negative',
      'Als ich zwanzig Jahre alt war, hatte ich leider noch kein eigenes Auto.',
      'আল্স ইখ ৎসভানৎসিখ ইয়ারে আল্ট ভার, হাটে ইখ লাইডার নখ কাইন আইগেনেস আউটো।',
      'When I was twenty years old, unfortunately I did not have my own car yet.',
      'যখন আমার বয়স বিশ বছর ছিল, দুর্ভাগ্যবশত তখনো আমার নিজের কোনো গাড়ি ছিল না।',
      'Als ich zwanzig Jahre alt war,',
      'hatte',
      'ich leider noch kein eigenes',
      'Auto.',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du deine Großeltern oft besucht, wenn du in den Ferien Zeit hattest?',
      'হাস্ট দু ডাইনে গ্রোসএলটার্ন অফট বেজুখট, ভেন দু ইন ডেন ফেরিয়েন ৎসাইট হাটেস্ট?',
      'Did you visit your grandparents often when you had time during holidays?',
      'ছুটিতে যখন তোমার সময় থাকত, তুমি কি প্রায়ই তোমার দাদা-দাদিকে দেখতে যেতে?',
      'Hast du deine Großeltern oft besucht, wenn',
      'du',
      'in den Ferien Zeit',
      'hattest?',
    ),
    makeExample(
      'yesNoQuestion',
      'Warst du sehr nervös, als du deine erste Prüfung geschrieben hast?',
      'ভার্স্ট দু জেয়ার নার্ভ্যোস, আল্স দু ডাইনে এয়ার্সটে প্র্যুফুং গেশ্রিবেন হাস্ট?',
      'Were you very nervous when you wrote your first exam?',
      'তুমি যখন তোমার প্রথম পরীক্ষা লিখেছিলে, তখন কি খুব নার্ভাস ছিলে?',
      'Warst du sehr nervös, als',
      'du',
      'deine erste Prüfung',
      'geschrieben hast?',
    ),
    makeExample(
      'yesNoQuestion',
      'Haben Sie viel gearbeitet, als Sie früher in München gelebt haben?',
      'হাবেন জি ফিল গেআরবাইটেট, আল্স জি ফ্র্যুয়ার ইন ম্যুনশেন গেলেবট হাবেন?',
      'Did you work a lot when you lived in Munich earlier?',
      'আগে আপনি যখন মিউনিখে থাকতেন, তখন কি অনেক কাজ করতেন?',
      'Haben Sie viel gearbeitet, als',
      'Sie',
      'früher in München',
      'gelebt haben?',
    ),
    makeExample(
      'yesNoQuestion',
      'Schneit es bei euch immer stark, wenn der Januar anfängt?',
      'শ্নাইট এস বাই অয়খ ইমার শ্টর্ক, ভেন ডেয়ার ইয়ানুয়ার আনফেংট?',
      'Does it always snow heavily where you live when January begins?',
      'জানুয়ারি শুরু হলে তোমাদের ওখানে কি সবসময় প্রচুর তুষারপাত হয়?',
      'Schneit es bei euch immer stark, wenn',
      'der Januar',
      '',
      'anfängt?',
    ),
    makeExample(
      'wQuestion',
      'Wo hast du gewohnt, als du in Berlin studiert hast?',
      'ভো হাস্ট দু গেভোন্ট, আল্স দু ইন বেরলিন শ্টুডিয়ার্ট হাস্ট?',
      'Where did you live when you studied in Berlin?',
      'তুমি যখন বার্লিনে পড়াশোনা করতে, তখন কোথায় থাকতে?',
      'Wo hast du gewohnt, als',
      'du',
      'in Berlin',
      'studiert hast?',
    ),
    makeExample(
      'wQuestion',
      'Was hast du gemacht, als der Strom plötzlich ausgefallen ist?',
      'ভাস হাস্ট দু গেমাখট, আল্স ডেয়ার শ্ট্রোম প্ল্যোটসলিখ আউসগেফালেন ইস্ট?',
      'What did you do when the power suddenly went out?',
      'হঠাৎ যখন বিদ্যুৎ চলে গিয়েছিল, তখন তুমি কী করেছিলে?',
      'Was hast du gemacht, als',
      'der Strom',
      'plötzlich',
      'ausgefallen ist?',
    ),
    makeExample(
      'wQuestion',
      'Wohin seid ihr immer gefahren, wenn ihr im Sommer Ferien hattet?',
      'ভোহিন জাইট ইয়ার ইমার গেফারেন, ভেন ইয়ার ইম জমার ফেরিয়েন হাটেট?',
      'Where did you all always go when you had holidays in summer?',
      'গ্রীষ্মকালে যখন তোমাদের ছুটি থাকত, তোমরা সবসময় কোথায় ঘুরতে যেতে?',
      'Wohin seid ihr immer gefahren, wenn',
      'ihr',
      'im Sommer Ferien',
      'hattet?',
    ),
  ],
  exercises: [
    makeExercise(
      'alsw-01',
      'fillBlank',
      'জীবনের নির্দিষ্ট বয়স বোঝাতে সঠিক শব্দটি („Als“ বনাম „Wenn“) বেছে নিন।',
      '___ ich sieben Jahre alt war, bekam ich mein erstes Fahrrad.',
      'Als',
      'সাত বছর বয়স মানুষের জীবনে একবারই আসে (অতীতের নির্দিষ্ট জীবনপর্ব), তাই Als বসবে। Wenn বসে বর্তমান/ভবিষ্যৎ বা বারবার ঘটা ঘটনায়।',
      'Being seven years old is a unique past life stage (happening once), so use Als rather than Wenn or Wann.',
      { choices: ['Als', 'Wenn', 'Wann'] },
    ),
    makeExercise(
      'alsw-02',
      'fillBlank',
      'অতীতে „প্রতিবার / সবসময়“ (Immer) ঘটা ঘটনায় কী বসবে?',
      'Immer ___ ich meine Tante besuchte, kochte sie meine Lieblingssuppe.',
      'wenn',
      'বাক্যে „Immer“ (যতবারই / প্রতিবার) থাকায় বোঝা যাচ্ছে ঘটনাটি অতীতে বারবার ঘটেছে—তাই অতীত কাল হলেও এখানে wenn বসবে, als নয়!',
      'The signal word Immer shows that the past action happened repeatedly, so German requires wenn instead of als.',
      { choices: ['wenn', 'als', 'wann'] },
    ),
    makeExercise(
      'alsw-03',
      'fillBlank',
      'ভবিষ্যতের ঘটনায় („nächste Woche“) সঠিক শব্দটি বেছে নিন।',
      '___ ich nächste Woche nach Wien fahre, besuche ich das Schloss.',
      'Wenn',
      'আগামী সপ্তাহ ভবিষ্যতের সময়—আর বর্তমান বা ভবিষ্যৎ কালে কখনোই Als বসে না, সবসময় Wenn বসে!',
      'For future or present events (nächste Woche), German always uses Wenn—never Als.',
      { choices: ['Wenn', 'Als', 'Wann'] },
    ),
    makeExercise(
      'alsw-04',
      'fillBlank',
      '„als“ যুক্ত Nebensatz-এ Perfekt-এর সঠিক পদক্রম বেছে নিন।',
      'Ich habe sofort angerufen, als ich gestern zu Hause ___.',
      'angekommen bin',
      'als-যুক্ত Nebensatz-এ Partizip II (angekommen) আগে এবং সহায়ক ক্রিয়া (bin) সবার শেষে বসে: angekommen bin।',
      'In an als-clause in the Perfekt, Partizip II precedes the conjugated auxiliary at the very end: angekommen bin.',
      { choices: ['angekommen bin', 'bin angekommen', 'ankomme'] },
    ),
    makeExercise(
      'alsw-05',
      'fillBlank',
      'সাবধান! এখানে সময়ের প্রশ্ন („কখন শুরু হয়েছিল“) বোঝাচ্ছে—সঠিক শব্দটি বেছে নিন।',
      'Weißt du noch, ___ der Film gestern Abend begonnen hat?',
      'wann',
      'এখানে „সিনেমাটি কখন শুরু হয়েছিল“ জানতে পরোক্ষ প্রশ্ন করা হয়েছে—তাই প্রশ্নবোধক শব্দ wann বসবে, als বা wenn নয়!',
      'This is an indirect question asking at what time the movie started, so it requires the question word wann.',
      { choices: ['wann', 'als', 'wenn'] },
    ),
    makeExercise(
      'alsw-06',
      'transform',
      'অতীতে একবার ঘটে যাওয়া দুটি ঘটনা „Als“ দিয়ে যুক্ত করুন।',
      'Verbinden Sie mit „Als“: „Ich kam ins Büro. Alle Kollegen waren schon da.“',
      'Als ich ins Büro kam, waren alle Kollegen schon da.',
      'Als ক্রিয়া kam-কে কমার আগে শেষে নেবে, আর কমার ঠিক পরেই মূল বাক্যের ক্রিয়া waren বসবে (Verb, Verb!)।',
      'Als sends kam to the end of the first clause, and waren follows immediately after the comma (Verb, Verb!).',
      {
        choices: [
          'Als ich ins Büro kam, waren alle Kollegen schon da.',
          'Als kam ich ins Büro, alle Kollegen waren schon da.',
          'Wenn ich ins Büro kam, waren alle Kollegen schon da.',
        ],
      },
    ),
    makeExercise(
      'alsw-07',
      'transform',
      'নিচের ভুল বাক্যটি সংশোধন করুন: „Wenn ich ein Kind war, ich wohnte in Dhaka.“',
      'Korrigieren Sie: „Wenn ich ein Kind war, ich wohnte in Dhaka.“',
      'Als ich ein Kind war, wohnte ich in Dhaka.',
      'এখানে দুটি ভুল ছিল: (১) শৈশব জীবনে একবারই আসে বলে Als বসবে; (২) কমার ঠিক পরে Verb-Komma-Verb নিয়মে wohnte আগে এবং ich পরে বসবে।',
      'Two errors needed fixing: use Als for childhood, and place wohnte directly after the comma before ich.',
      {
        choices: [
          'Als ich ein Kind war, wohnte ich in Dhaka.',
          'Als ich war ein Kind, wohnte ich in Dhaka.',
          'Wenn ich ein Kind war, wohnte ich in Dhaka.',
        ],
      },
    ),
    makeExercise(
      'alsw-08',
      'transform',
      'অতীতে বারবার ঘটা অভ্যাসটি জার্মানে কীভাবে সঠিক হবে? („আগে প্রতিবার যখন আমার সময় থাকত, আমি ফুটবল খেলতাম।“)',
      'Welcher Satz drückt eine wiederholte Handlung in der Vergangenheit richtig aus?',
      'Immer wenn ich früher Zeit hatte, spielte ich Fußball.',
      'বারবার („Immer“) ঘটা অতীত অভ্যাসে wenn বসে (als নয়) এবং কমার পর ক্রিয়া spielte আগে আসে।',
      'Repeated past habits take immer wenn (not als), with the main verb spielte immediately after the comma.',
      {
        choices: [
          'Immer wenn ich früher Zeit hatte, spielte ich Fußball.',
          'Immer als ich früher Zeit hatte, spielte ich Fußball.',
          'Als ich früher Zeit hatte, ich spielte Fußball.',
        ],
      },
    ),
    makeExercise(
      'alsw-09',
      'wordOrder',
      '„Als“ দিয়ে শুরু করে শব্দগুলো সাজিয়ে সঠিক বাক্য তৈরি করুন (Verb, Verb! সূত্র)।',
      'Start with „Als“ (Verb, Verb!).',
      'Als ich ausging, regnete es stark.',
      'Als ich ausging, (Pos 1) → কমার ঠিক পরে ক্রিয়া regnete (Pos 2) → সর্বনাম es → stark.।',
      'Put Als ich ausging, in Position 1, followed immediately by regnete (Position 2), es, and stark.',
      { tokens: ['es', 'ausging,', 'regnete', 'ich', 'stark.', 'Als'] },
    ),
    makeExercise(
      'alsw-10',
      'wordOrder',
      '„Ich habe gelacht,“ দিয়ে শুরু করে „als“ যুক্ত Perfekt বাক্যটি সাজান।',
      'Start with „Ich habe gelacht,“ (use „als“).',
      'Ich habe gelacht, als ich den Hund gesehen habe.',
      'কমার পর als, তারপর কর্তা ich, কর্ম den Hund, এবং Perfekt-এ gesehen আগে ও habe. সবার শেষে বসে।',
      'After Ich habe gelacht,, place als, then ich, den Hund, and the Perfekt cluster gesehen habe at the end.',
      { tokens: ['gesehen', 'als', 'den Hund', 'habe.', 'ich', 'Ich habe gelacht,'] },
    ),
  ],
}

// পরবর্তীতে এখানে a2Kapitel14 ও a2Kapitel15 যোগ হবে
export const a2Kapitel13_15: GrammarRule[] = [a2Kapitel13]