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



const chapterTwentyOne: GrammarRule = {
  id: 'a1-kapitel-21-imperativ',
  level: 'A1',
  chapter: 'Kapitel 21',
  category: 'Verben & Tempora',
  titleDe: 'Der Imperativ (du, ihr, Sie, wir)',
  titleBn: 'অধ্যায় ২১: অনুজ্ঞা বা আদেশ-অনুরোধ (Imperativ: du, ihr, Sie, wir)',
  titleEn: 'The Imperative Mood (du, ihr, Sie, wir)',
  formula:
    'Verb immer auf Pos 1! | du: Stamm (-st ও du বাদ) | ihr: Verbform (-t, ihr বাদ) | Sie: Infinitiv + Sie! | wir: Infinitiv + wir!',
  explanationBn: `কাউকে কোনো আদেশ, অনুরোধ, উপদেশ, নির্দেশনা বা প্রস্তাব দিতে জার্মান ভাষায় **Imperativ (অনুজ্ঞাসূচক বাক্য)** ব্যবহার করা হয়। Imperativ-এর সবচেয়ে বড় বৈশিষ্ট্য হলো: **সমাপিকা ক্রিয়াটি (Verb) সবসময় বাক্যের শুরুতে অর্থাৎ Position 1-এ বসে**, এবং বাক্যের শেষে সাধারণত আশ্চর্যবোধক চিহ্ন (!) বসে।

জার্মান ভাষায় Imperativ মূলত ৪টি সম্বোধনের জন্য তৈরি করা যায়:

**১) du-ফর্ম (একবচন ঘনিষ্ঠ / তুই-তুমি):**
• **সাধারণ নিয়ম:** Präsens-এর du-রূপ থেকে কর্তা "du" এবং শেষের "-st" বাদ দিলেই du-এর আদেশ রূপ পাওয়া যায়!
  – du kommst → **Komm!** | du machst → **Mach!** | du gehst → **Geh!**
• **স্বরবর্ণ পরিবর্তন (e → i / ie বহাল থাকে):** মূল ক্রিয়ায় e বদলে i বা ie হলে তা আদেশেও থেকে যায়!
  – du sprichst → **Sprich!** | du liest → **Lies!** | du nimmst → **Nimm!** | du gibst → **Gib!**
• **উমলাউট বাদ যায় (a → ä উমলাউট থাকে না!):** a থেকে ä হওয়া ক্রিয়াগুলোর উমলাউট আদেশে পুরোপুরি উঠে যায়!
  – du fährst → **Fahr!** (কখনোই Fähr নয়!) | du schläfst → **Schlaf!**
• **-e কখন যুক্ত হয়?:** ক্রিয়ার মূল অংশ যদি -t, -d, -ig, -fn, -tm দিয়ে শেষ হয়, তবে উচ্চারণের সুবিধার্থে শেষে একটি "-e" যোগ করতে হয়:
  – du wartest → **Warte!** | du arbeitest → **Arbeite!** | du öffnest → **Öffne!**
• **অনিয়মিত sein:** du bist → **Sei!** (Sei ruhig! / Sei pünktlich!)

**২) ihr-ফর্ম (বহুবচন ঘনিষ্ঠ / তোমরা):**
• সবচেয়ে সহজ নিয়ম: স্বাভাবিক ihr-এর ক্রিয়ার রূপটিই বসে, শুধু কর্তা "ihr" বাদ পড়ে যায়!
  – ihr kommt → **Kommt!** | ihr macht → **Macht!** | ihr fahrt → **Fahrt!** | ihr lest → **Lest!**
• **অনিয়মিত sein:** ihr seid → **Seid!** (Seid leise!)

**৩) Sie-ফর্ম (আনুষ্ঠানিক ভদ্র / আপনি-আপনারা):**
• ক্রিয়ার মূল রূপ (Infinitiv) এবং ভদ্র সর্বনাম "Sie" জায়গা বদল করে Pos 1-এ আসে:
  – **Kommen Sie!** | **Machen Sie!** | **Fahren Sie!**
• **অনিয়মিত sein:** Sie sind → **Seien Sie!** (Seien Sie bitte geduldig!)
• **ভদ্রতার জাদু-শব্দ (bitte):** Sie-ফর্মে অনুরোধ করতে প্রায় সবসময় "bitte" যোগ করতে হয় (যেমন: Kommen Sie bitte rein!)।

**৪) wir-ফর্ম (প্রস্তাব বা চলো যাই / Let us...):**
• ইংরেজিতে "Let us..." বা বাংলায় "চলো করি" বোঝাতে Infinitiv + wir ব্যবহৃত হয়:
  – **Gehen wir!** (চলো যাই!) | **Lernen wir!** (চলো শিখি!) | **Seien wir ehrlich!** (চলো সৎ থাকি!)

**৫) বিচ্ছেদ্য ক্রিয়া (Trennbare Verben):**
বিচ্ছেদ্য ক্রিয়ার ক্ষেত্রে মূল অংশ Pos 1-এ চলে যায় এবং প্রেফিক্সটি বাক্যের একদম শেষে ছিটকে পড়ে:
• Aufstehen → **Steh** bitte **auf**! / **Stehen Sie** bitte **auf**!
• Zumachen → **Mach** die Tür **zu**!`,
  explanationEn:
    'The imperative mood (Imperativ) is used for commands, requests, instructions, and proposals. The conjugated verb always stands in Position 1, and the sentence typically ends with an exclamation mark (!). It exists for four address forms: (1) du drops the subject pronoun du and the -st ending (machst du → Mach!). Verbs with e → i/ie vowel changes retain the change (Sprich!, Lies!), while verbs with a → ä lose their umlaut (Fahr!, Schlaf!). Verbs ending in -t, -d, or consonant clusters add -e (Warte!, Öffne!). Sein becomes Sei!; (2) ihr uses the standard present-tense verb form without the pronoun ihr (Kommt!, Seid leise!); (3) formal Sie inverts the infinitive and the capitalized pronoun Sie (Kommen Sie bitte!, Seien Sie!); and (4) wir forms proposals equivalent to "Let us..." (Gehen wir!, Lernen wir!). Separable prefixes always fly to the very end of the imperative clause (Steh auf!). Adding bitte softens commands into polite requests.',
  tables: [
    {
      title: 'Imperativ-এর ৪টি রূপের পূর্ণাঙ্গ রূপান্তর ছক',
      headers: ['Infinitiv', 'du (তুমি)', 'ihr (তোমরা)', 'Sie (আপনি/আপনারা)', 'wir (চলো...)'],
      rows: [
        ['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!', 'Kommen wir!'],
        ['machen', 'Mach!', 'Macht!', 'Machen Sie!', 'Machen wir!'],
        ['warten (-t Stamm)', 'Warte! (+e)', 'Wartet!', 'Warten Sie!', 'Warten wir!'],
        ['sprechen (e→i)', 'Sprich!', 'Sprecht!', 'Sprechen Sie!', 'Sprechen wir!'],
        ['lesen (e→ie)', 'Lies!', 'Lest!', 'Lesen Sie!', 'Lesen wir!'],
        ['fahren (a→ä বাদ!)', 'Fahr! (কোনো ä নেই)', 'Fahrt!', 'Fahren Sie!', 'Fahren wir!'],
        ['aufstehen (trennbar)', 'Steh auf!', 'Steht auf!', 'Stehen Sie auf!', 'Stehen wir auf!'],
        ['sein (অনিয়মিত)', 'Sei!', 'Seid!', 'Seien Sie!', 'Seien wir!'],
      ],
    },
    {
      title: 'চার ধরনের বাক্যে পজিশন চার্ট',
      headers: ['Satztyp', 'Pos 1 (Verb)', 'Pos 2 (Subjekt / Mitte)', 'Pos 3 / Mitte', 'Ende'],
      rows: [
        ['Imperativ (du)', 'Mach', 'bitte das Fenster', 'im Zimmer', 'auf!'],
        ['Imperativ (negativ)', 'Sprich', 'hier bitte nicht', '', 'so laut!'],
        ['Höfliche Frage (Alternative)', 'Können', 'Sie mir bitte', 'kurz', 'helfen?'],
        ['W-Frage (Instruktion)', 'Wie', 'öffne', 'ich diese Datei', 'bitte?'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'Pos 1 নিয়ম: আদেশের বাক্যে অন্য কোনো শব্দ দিয়ে বাক্য শুরু হতে পারে না—ক্রিয়া সবসময় Position 1-এ বসবে।',
    'du এবং ihr বাদ পড়ে: du এবং ihr-এর আদেশে কোনো সর্বনাম (Pronomen) বসবে না। কিন্তু Sie এবং wir-এর ক্ষেত্রে সর্বনাম ক্রিয়ার ঠিক পরে বাধ্যতামূলকভাবে বসবে (Kommen Sie! / Gehen wir!)।',
    'উমলাউট মুছে ফেলা: প্রেজেন্স টেন্সে "du fährst" বা "du schläfst"-এ উমলাউট থাকলেও Imperativ-এ উমলাউট ১০০% মুছে গিয়ে মূল স্বরবর্ণে ফেরে: **Fahr!**, **Schlaf!**।',
    'sein-এর ৩টি জাদুকরী রূপ: du-তে **Sei!**, ihr-এ **Seid!**, এবং Sie-তে **Seien Sie!**। এগুলো মুখস্থ থাকলে পরীক্ষায় ভুল হওয়ার সুযোগ নেই।',
  ],
  examTrapsBn: [
    'Goethe A1 Sprechen ও Schreiben-এর ১ নম্বর ভুল: du-ফর্মের আদেশে du বা -st রেখে দেওয়া! ভুল: "Kommst du!" বা "Machst die Hausaufgabe!"। সঠিক: "**Komm!**", "**Mach** die Hausaufgabe!"।',
    'fahren-এ উমলাউট দেওয়ার ভুল: ভুল: "Fähr bitte langsam!"। সঠিক: "**Fahr** bitte langsam!" (উমলাউট পুরোপুরি নিষিদ্ধ)।',
    'Sie-ফর্মে Sie বাদ দেওয়া: ভুল: "Kommen bitte!" বা "Trinken bitte einen Tee!"। ভদ্র আদেশে Sie বাদ দেওয়া যাবে না: "**Kommen Sie** bitte!", "**Trinken Sie** bitte einen Tee!"।',
    'bitte-এর স্থান: Imperativ বাক্যে bitte সাধারণত ক্রিয়ার ঠিক পরে (Pos 2) অথবা বাক্যের একদম শেষে বসে ভদ্রতা প্রকাশ করতে।',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Mach bitte das Fenster im Zimmer auf!',
      'মাখ বিটে দাস ফেনস্টার ইম ৎসিমার আউফ!',
      'Please open the window in the room!',
      'দয়া করে ঘরের জানালাটি খোলো!',
      'Mach',
      'bitte das Fenster',
      'im Zimmer',
      'auf!',
    ),
    makeExample(
      'affirmative',
      'Lernt fleißig für die B1-Prüfung!',
      'লের্নট ফ্লাইসিখ ফ্যুআর ডি বে-আইনস প্র্যুফুং!',
      'Study diligently for the B1 exam!',
      'তোমরা বি১ পরীক্ষার জন্য মনোযোগ দিয়ে পড়াশোনা করো!',
      'Lernt',
      'fleißig für die',
      'B1-Prüfung',
      '!',
    ),
    makeExample(
      'affirmative',
      'Fahren Sie bitte vorsichtig und langsam!',
      'ফারেন জি বিটে ফোরজিখটিখ উন্ট লাংজাম!',
      'Please drive carefully and slowly!',
      'দয়া করে সাবধানে এবং ধীরে গাড়ি চালান!',
      'Fahren',
      'Sie bitte',
      'vorsichtig und',
      'langsam!',
    ),
    makeExample(
      'affirmative',
      'Gehen wir jetzt zusammen ins Kino!',
      'গেহেন ভিয়ার ইয়েটস্ট ৎসুজামেন ইনস কিনো!',
      'Let us go to the cinema together now!',
      'চলো আমরা এখন একসাথে সিনেমা দেখতে যাই!',
      'Gehen',
      'wir jetzt zusammen',
      '',
      'ins Kino!',
    ),
    makeExample(
      'negative',
      'Sprich hier bitte nicht so laut!',
      'শ্প্রিখ হিয়ার বিটে নিখট জো লাউট!',
      'Please do not speak so loudly here!',
      'দয়া করে এখানে এত জোরে কথা বোলো না!',
      'Sprich',
      'hier bitte nicht',
      '',
      'so laut!',
    ),
    makeExample(
      'negative',
      'Vergesst eure Hausaufgaben heute nicht!',
      'ফেয়ারগেস্ট অয়রে হাউসআউফগাবেন হয়টে নিখট!',
      'Do not forget your homework today!',
      'তোমরা আজ তোমাদের বাড়ির কাজ ভুলে যেও না!',
      'Vergesst',
      'eure Hausaufgaben heute',
      '',
      'nicht!',
    ),
    makeExample(
      'negative',
      'Essen Sie abends keine schweren Speisen!',
      'এসেন জি আবেন্টস কাইনে শ্ভেরেন শ্পাইজ়েন!',
      'Do not eat heavy meals in the evening!',
      'সন্ধ্যায় ভারী কোনো খাবার খাবেন না!',
      'Essen',
      'Sie abends',
      'keine schweren',
      'Speisen!',
    ),
    makeExample(
      'negative',
      'Seien wir heute nicht so ungeduldig!',
      'জাইয়েন ভিয়ার হয়টে নিখট জো উনগেডুলডিখ!',
      'Let us not be so impatient today!',
      'চলো আজ আমরা এতটা অধৈর্য না হই!',
      'Seien',
      'wir heute nicht',
      '',
      'so ungeduldig!',
    ),
    makeExample(
      'yesNoQuestion',
      'Können Sie mir bitte kurz helfen?',
      'ক্যোনেন জি মিয়ার বিটে কুর্টস হেলফেন?',
      'Could you please help me briefly?',
      'আপনি কি দয়া করে আমাকে একটু সাহায্য করতে পারবেন?',
      'Können',
      'Sie mir bitte',
      'kurz',
      'helfen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Machst du bitte die Tür zu?',
      'মাখস্ট দু বিটে ডি ট্যুয়ার ৎসু?',
      'Will you please close the door?',
      'তুমি কি দয়া করে দরজাটি বন্ধ করবে?',
      'Machst',
      'du bitte',
      'die Tür',
      'zu?',
    ),
    makeExample(
      'yesNoQuestion',
      'Warten wir hier auf den Bus?',
      'ভার্টেন ভিয়ার হিয়ার আউফ ডেন বুস?',
      'Shall we wait here for the bus?',
      'আমরা কি এখানে বাসের জন্য অপেক্ষা করব?',
      'Warten',
      'wir hier',
      'auf den',
      'Bus?',
    ),
    makeExample(
      'yesNoQuestion',
      'Dürfen wir hier im Raum essen?',
      'ড্যুর্ফেন ভিয়ার হিয়ার ইম রাউম এসেন?',
      'Are we allowed to eat here in the room?',
      'আমরা কি এখানে এই ঘরে খেতে পারব?',
      'Dürfen',
      'wir hier im Raum',
      '',
      'essen?',
    ),
    makeExample(
      'wQuestion',
      'Wie öffne ich diese Datei bitte?',
      'ভি অ্যোফনে ইখ ডিজে ডাটাই বিটে?',
      'How do I open this file, please?',
      'আমি এই ফাইলটি কীভাবে খুলব, দয়া করে বলুন?',
      'Wie',
      'öffne',
      'ich diese Datei',
      'bitte?',
    ),
    makeExample(
      'wQuestion',
      'Warum sprichst du nicht mit dem Arzt?',
      'ভারুম শ্প্রিখস্ট দু নিখট মিট ডেম আর্টসট?',
      'Why do you not speak with the doctor?',
      'তুমি ডাক্তারের সাথে কথা বলছো না কেন?',
      'Warum',
      'sprichst',
      'du nicht',
      'mit dem Arzt?',
    ),
    makeExample(
      'wQuestion',
      'Wo stellen wir die Koffer hin?',
      'ভো শ্টেলেন ভিয়ার ডি কফার হিন?',
      'Where do we put the suitcases?',
      'আমরা স্যুটকেসগুলো কোথায় রাখব?',
      'Wo',
      'stellen',
      'wir die Koffer',
      'hin?',
    ),
  ],
  exercises: [
    makeExercise(
      'imp-01',
      'fillBlank',
      'sprechen ক্রিয়ার du-ফর্মের Imperativ রূপ বেছে নিন (e→i)।',
      '___ bitte etwas lauter! (du / sprechen)',
      'Sprich',
      'du-ফর্মের আদেশে e বদলে i হয় এবং -st ও du বাদ যায়: Sprich!',
      'For du, sprechen keeps the e to i vowel change and drops -st and du: Sprich!',
      { choices: ['Sprich', 'Sprech', 'Sprichst'] },
    ),
    makeExercise(
      'imp-02',
      'fillBlank',
      'sein ক্রিয়ার ভদ্র Sie-ফর্মের Imperativ রূপ বসান।',
      '___ Sie bitte pünktlich! (Sie / sein)',
      'Seien',
      'sein ক্রিয়ার Sie-ফর্মের সঠিক Imperativ রূপ হলো Seien Sie!',
      'The formal Sie imperative of sein is irregular: Seien Sie!',
      { choices: ['Seien', 'Sind', 'Sei'] },
    ),
    makeExercise(
      'imp-03',
      'fillBlank',
      'fahren ক্রিয়ার du-ফর্মের আদেশে উমলাউটের নিয়ম খেয়াল করে রূপ বেছে নিন।',
      '___ bitte vorsichtig! (du / fahren)',
      'Fahr',
      'Imperativ-এ a থেকে ä হওয়া উমলাউট পুরোপুরি মুছে যায়: Fahr! (Fähr নয়)।',
      'Imperatives lose the a to ä umlaut change: Fahr!, never Fähr!.',
      { choices: ['Fahr', 'Fahre', 'Fähr'] },
    ),
    makeExercise(
      'imp-04',
      'fillBlank',
      'ihr-ফর্মের সঠিক Imperativ রূপ বেছে নিন (arbeiten)।',
      'Kinder, ___ heute fleißig! (ihr / arbeiten)',
      'arbeitet',
      'ihr-ফর্মের আদেশে সাধারণ ක්‍රියා রূপ বসে, শুধু ihr বাদ যায়: arbeitet!',
      'The ihr imperative is identical to the normal ihr verb conjugation without ihr: arbeitet!',
      { choices: ['arbeitet', 'arbeite', 'arbeiten'] },
    ),
    makeExercise(
      'imp-05',
      'transform',
      'সাধারণ বাক্যটিকে du-ফর্মের Imperativ বাক্যে রূপান্তর করুন।',
      'Du machst die Hausaufgabe. → Imperativ (du)',
      'Mach die Hausaufgabe!',
      'du এবং -st বাদ যাবে, Mach বসবে Position 1-এ এবং শেষে ! বসবে।',
      'Drop du and -st to form the du imperative: Mach die Hausaufgabe!.',
      {
        choices: [
          'Mach die Hausaufgabe!',
          'Machst die Hausaufgabe!',
          'Machest die Hausaufgabe!',
        ],
      },
    ),
    makeExercise(
      'imp-06',
      'transform',
      'বাক্যটিকে ভদ্র Sie-ফর্মের Imperativ বাক্যে রূপান্তর করুন।',
      'Sie öffnen das Fenster. → Imperativ (Sie)',
      'Öffnen Sie das Fenster!',
      'Öffnen চলে আসবে Position 1-এ এবং Sie থাকবে Position 2-এ।',
      'Invert the verb and Sie to form the polite imperative: Öffnen Sie das Fenster!.',
      {
        choices: [
          'Öffnen Sie das Fenster!',
          'Sie öffnen das Fenster!',
          'Öffne Sie das Fenster!',
        ],
      },
    ),
    makeExercise(
      'imp-07',
      'transform',
      'বিচ্ছেদ্য ক্রিয়াসহ বাক্যটিকে ihr-ফর্মের Imperativ বাক্যে বদলান।',
      'Ihr hört gut zu. → Imperativ (ihr)',
      'Hört gut zu!',
      'ihr বাদ যাবে, Hört বসবে Pos 1-এ এবং প্রেফিক্স zu থাকবে বাক্যের শেষে।',
      'Drop ihr and keep the separable prefix at the end: Hört gut zu!.',
      {
        choices: [
          'Hört gut zu!',
          'Zuhört gut!',
          'Hört ihr gut zu!',
        ],
      },
    ),
    makeExercise(
      'imp-08',
      'wordOrder',
      'শব্দগুলো সাজিয়ে du-ফর্মের বিচ্ছেদ্য Imperativ বাক্য তৈরি করুন।',
      'Build a du-imperative with aufstehen.',
      'Steh bitte um sechs Uhr auf!',
      'Steh (Pos 1) → bitte um sechs Uhr (Mitte) → auf! (Ende)।',
      'Put Steh in position 1, bitte um sechs Uhr in the middle, and auf! at the end.',
      { tokens: ['bitte', 'auf!', 'Steh', 'um sechs Uhr'] },
    ),
    makeExercise(
      'imp-09',
      'wordOrder',
      'শব্দগুলো সাজিয়ে Sie-ফর্মের একটি ভদ্র অনুরোধ তৈরি করুন।',
      'Build a formal Sie-imperative with bitte.',
      'Kommen Sie bitte heute pünktlich!',
      'Kommen (Pos 1) → Sie (Pos 2) → bitte heute pünktlich! (Ende)।',
      'Start with Kommen, followed by Sie, and end with bitte heute pünktlich!.',
      { tokens: ['heute', 'Sie', 'Kommen', 'pünktlich!', 'bitte'] },
    ),
    makeExercise(
      'imp-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে wir দিয়ে একটি প্রস্তাবসূচক বাক্য তৈরি করুন।',
      'Build a proposal sentence with wir.',
      'Gehen wir heute Abend ins Restaurant!',
      'Gehen (Pos 1) → wir (Pos 2) → heute Abend (Mitte) → ins Restaurant! (Ende)।',
      'Place Gehen first, wir second, followed by heute Abend ins Restaurant!.',
      { tokens: ['ins Restaurant!', 'Gehen', 'heute Abend', 'wir'] },
    ),
  ],
}







const chapterTwentyTwo: GrammarRule = {
  id: 'a1-kapitel-22-praepositionen-akkusativ',
  level: 'A1',
  chapter: 'Kapitel 22',
  category: 'Präpositionen',
  titleDe: 'Präpositionen mit Akkusativ (FUDOG)',
  titleBn: 'অধ্যায় ২২: Akkusativ প্রিপোজিশন (FUDOG সূত্র: für, um, durch, ohne, gegen)',
  titleEn: 'Accusative Prepositions (FUDOG: für, um, durch, ohne, gegen)',
  formula:
    'FUDOG (für, um, durch, ohne, gegen) + সবসময় Akkusativ! (Maskulin: der → den / ein → einen / er → ihn)',
  explanationBn: `জার্মান ভাষায় প্রিপোজিশনগুলো (পদান্বয়ী অব্যয়) অত্যন্ত শক্তিশালী—কারণ তারা নিজেদের পরের বিশেষ্য (Noun) বা সর্বনামের (Pronomen) কারক (Kasus) একাই নির্ধারণ করে ফেলে! বাক্যে ক্রিয়া যাই হোক না কেন, নির্দিষ্ট কিছু প্রিপোজিশন দেখলেই তার পরের অংশটি **১০০% নিশ্চিতভাবে Akkusativ** হবে।

এই প্রিপোজিশনগুলো মনে রাখার বিশ্বখ্যাত অ্যাক্রোনিম হলো **"FUDOG"** (বা **"DOGFU"**):

**১) FUDOG-এর ৫টি জাদুকরী প্রিপোজিশন ও তাদের অর্থ:**
• **F — für (জন্য / পক্ষে):** কোনো ব্যক্তি, উদ্দেশ্য বা সময়ের মেয়াদের জন্য ব্যবহৃত হয়।
  – Das Geschenk ist **für meinen Vater**. (উপহারটি আমার বাবার জন্য)
  – Ich lerne Deutsch **für einen Monat**. (আমি এক মাসের জন্য জার্মান শিখছি)
  – সংক্ষেপ রূপ: für + das = **fürs** (Das ist fürs Kind)।
• **U — um (চারিদিকে / ঘড়ির নির্দিষ্ট সময়):**
  – স্থান বোঝাতে (চারিদিকে): Wir sitzen **um den Tisch**. (আমরা টেবিলের চারিদিকে বসে আছি)
  – ঘড়ির কাঁটায় নির্দিষ্ট সময় বোঝাতে: Der Film beginnt **um acht Uhr**. (মুভিটি আটটায় শুরু হয়)
  – সংক্ষেপ রূপ: um + das = **ums** (Er läuft ums Haus)।
• **D — durch (মধ্য দিয়ে / ভেতর দিয়ে / মাধ্যমে):** কোনো বদ্ধ বা উন্মুক্ত স্থানের ভেতর দিয়ে অতিক্রম করা বোঝায়।
  – Wir gehen **durch den Park**. (আমরা পার্কের মধ্য দিয়ে হেঁটে যাচ্ছি)
  – Der Zug fährt **durch den Tunnel**. (ট্রেনটি টানেলের ভেতর দিয়ে যাচ্ছে)
  – সংক্ষেপ রূপ: durch + das = **durchs**।
• **O — ohne (ছাড়া / ব্যতীত):** কোনো কিছু বাদ দিয়ে বোঝাতে এটি বসে। **বিশেষ দ্রষ্টব্য:** ohne-এর পরে একবচন অগণনীয় বিশেষ্য বসলে সাধারণত কোনো আর্টিকেল বসে না (ohne Zucker, ohne Milch, ohne Geld)! তবে নির্দিষ্ট বা ব্যক্তিসূচক শব্দে Akkusativ রূপ স্পষ্ট থাকে।
  – Ich gehe **ohne meinen Hund** spazieren. (আমি আমার কুকুর ছাড়া হাঁটতে যাচ্ছি)
  – Ein Kaffee **ohne Zucker**, bitte! (চিনি ছাড়া এক কাপ কফি দিন)
• **G — gegen (বিরুদ্ধে / প্রায় সময়ে / ধাক্কা লাগা):**
  – কারো বা কোনো মতের বিরুদ্ধে: Wir spielen heute **gegen diese Mannschaft**. (আমরা আজ এই দলের বিরুদ্ধে খেলছি)
  – সময়ের ক্ষেত্রে "প্রায় বা কাছাকাছি" বোঝাতে: Ich komme **gegen achtzehn Uhr**. (আমি সন্ধ্যা প্রায় ছয়টার দিকে আসব)
  – কোনো কিছুর সাথে ধাক্কা লাগা: Das Auto fährt **gegen den Baum**. (গাড়িটি গাছের সাথে ধাক্কা খায়)

**২) কারকের একমাত্র রূপান্তর নিয়ম (Maskulin বদলায়):**
যেহেতু এরা সবাই Akkusativ দাবি করে, তাই আগের অধ্যায়গুলোর মতোই:
• পুংলিঙ্গ (Maskulin): der → **den** | ein → **einen** | mein → **meinen** | kein → **keinen**
• সর্বনাম (Pronomen): er → **ihn** | du → **dich** | ich → **mich**
• স্ত্রীলিঙ্গ (die/eine), ক্লীবলিঙ্গ (das/ein) এবং বহুবচন (die/keine) অপরিবর্তিত থাকে!`,
  explanationEn:
    'In German, certain prepositions strictly govern the Accusative case regardless of the sentence verb. These are easily memorized with the acronym FUDOG: für (for), um (around / at a specific clock time), durch (through), ohne (without), and gegen (against / around an approximate time / into a physical obstacle). Because they trigger the Accusative, masculine singular nouns and pronouns show distinct changes (der → den, ein → einen, mein → meinen, kein → keinen, er → ihn, wer → wen), while feminine, neuter, and plural forms remain identical to their Nominative forms. Contractions are common with the neuter article das: fürs (für das), ums (um das), and durchs (durch das). Additionally, ohne frequently drops the indefinite article before mass nouns (ohne Milch, ohne Zucker).',
  tables: [
    {
      title: 'FUDOG — Akkusativ Präpositionen Überblick',
      headers: ['Präposition', 'বাংলা অর্থ', 'মূল ব্যবহার ক্ষেত্র', 'উদাহরণ'],
      rows: [
        ['für (+ Akk)', 'জন্য / পক্ষে', 'ব্যক্তি, প্রাপক, উদ্দেশ্য, সময়কাল', 'Das Buch ist für den Lehrer.'],
        ['um (+ Akk)', 'চারিদিকে / ঠিক সময়ে', 'বৃত্তাকার স্থান, ঘড়ির নির্দিষ্ট সময়', 'Wir sitzen um den Tisch. / um 9 Uhr.'],
        ['durch (+ Akk)', 'মধ্য দিয়ে / ভেতর দিয়ে', 'পার্ক, রাস্তা, টানেল, জঙ্গল অতিক্রম', 'Sie gehen durch den Wald.'],
        ['ohne (+ Akk)', 'ছাড়া / ব্যতীত', 'সঙ্গীহীনতা, উপাদানহীনতা (প্রায়ই no article)', 'Ohne meinen Schlüssel kann ich nicht rein.'],
        ['gegen (+ Akk)', 'বিরুদ্ধে / প্রায় সময়ে', 'প্রতিপক্ষ, ধাক্কা, আনুমানিক সময়', 'Er spielt gegen mich. / gegen 15 Uhr.'],
      ],
    },
    {
      title: 'FUDOG-এর পরে আর্টিকেল পরিবর্তনের তুলনা',
      headers: ['Genus', 'Nominativ', 'Akkusativ nach FUDOG', 'বাস্তব উদাহরণ (für দিয়ে)'],
      rows: [
        ['Maskulin (der)', 'der / ein / mein', 'den / einen / meinen', 'Das ist für den / einen / meinen Bruder.'],
        ['Feminin (die)', 'die / eine / meine', 'die / eine / meine', 'Das ist für die / eine / meine Schwester.'],
        ['Neutrum (das)', 'das / ein / mein', 'das / ein / mein (fürs)', 'Das ist fürs Kind / für mein Kind.'],
        ['Plural (die)', 'die / — / meine', 'die / — / meine', 'Das ist für die Kinder / für meine Eltern.'],
      ],
    },
    {
      title: 'চার ধরনের বাক্যে পজিশন চার্ট',
      headers: ['Satztyp', 'Pos 1', 'Pos 2', 'Pos 3 / Mitte', 'Ende'],
      rows: [
        ['হ্যাঁ-বোধক', 'Das Geschenk', 'ist', 'für meinen besten', 'Freund.'],
        ['না-বোধক (ohne)', 'Ohne deinen Autoschlüssel', 'können', 'wir leider nicht', 'fahren.'],
        ['হ্যাঁ-না প্রশ্ন', 'Fahren', 'wir', 'morgen mit dem Fahrrad', 'um den See?'],
        ['W-প্রশ্ন (Für wen)', 'Für wen', 'kaufst', 'du diese schönen', 'Blumen?'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'FUDOG রুল: বাক্যে für, um, durch, ohne, gegen দেখামাত্রই তার পরের অংশটি চোখ বন্ধ করে Akkusativ হবে—এখানে কোনো ব্যতিক্রম নেই!',
    'প্রশ্ন হবে "Für wen?": ব্যক্তির ক্ষেত্রে Dativ-এ "Wem" হলেও FUDOG প্রিপোজিশন থাকলে প্রশ্ন হবে "Für wen?" (কার জন্য), "Ohne wen?" (কাকে ছাড়া), "Gegen wen?" (কার বিরুদ্ধে)।',
    'শর্টকাট জোড়া (fürs, ums, durchs): কথ্য ও লিখিত জার্মানিতে für das → fürs, um das → ums এবং durch das → durchs অত্যন্ত জনপ্রিয়।',
    'ohne-এর বিশেষ স্বভাব: চা-কফি বা খাবারের উপাদানে আর্টিকেল ছাড়াই বসে: "Kaffee ohne Zucker", "Tee ohne Milch", "Suppe ohne Salz"।',
  ],
  examTrapsBn: [
    'Goethe A1-এর ১ নম্বর ফাঁদ (für + Dativ ভুল): অনেক শিক্ষার্থী ইংরেজিতে "for him" বা বাংলায় "তার জন্য" দেখে Dativ ভেবে লিখে ফেলে "für ihm" বা "für meinem Vater"—এটি মারাত্মক ভুল! সঠিক: "für **ihn**", "für **meinen** Vater"।',
    'ohne-এর পরে Dativ ব্যবহার: ভুল: "Ich gehe ohne meinem Freund."। সঠিক: "Ich gehe ohne **meinen** Freund."।',
    'gegen-এর সময়ের ব্যবহারে "um" যোগ করা: "gegen um 8 Uhr" ভুল! নির্দিষ্ট সময়ে শুধু "um 8 Uhr", আর আনুমানিক সময়ে শুধু "gegen 8 Uhr" বসে।',
    'durch-এর পরে Maskulin আর্টিকেল: পার্ক, শহর বা জঙ্গল অতিক্রম করতে "durch der Park" বা "durch dem Park" সম্পূর্ণ ভুল; সঠিক: "durch **den** Park", "durch **den** Wald"।',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Das Geschenk ist für meinen besten Freund.',
      'দাস গেশেঙ্ক ইস্ট ফ্যুআর মাইনেন বেসটেন ফ্রয়ন্ট।',
      'The gift is for my best friend.',
      'উপহারটি আমার সবচেয়ে ভালো বন্ধুর জন্য।',
      'Das Geschenk',
      'ist',
      'für meinen besten',
      'Freund.',
    ),
    makeExample(
      'affirmative',
      'Wir gehen am Nachmittag durch den grünen Park.',
      'ভিয়ার গেহেন আম নাখমিটাগ ডুরখ ডেন গ্র্যুনেন পার্ক।',
      'We are walking through the green park in the afternoon.',
      'আমরা বিকেলে সবুজ পার্কটির মধ্য দিয়ে হেঁটে যাচ্ছি।',
      'Wir',
      'gehen',
      'am Nachmittag durch',
      'den grünen Park.',
    ),
    makeExample(
      'affirmative',
      'Die ganze Familie sitzt gemütlich um den runden Tisch.',
      'ডি গানৎসে ফামিলিয়ে জিটস্ট গেম্যুটলিখ উম ডেন রুন্ডেন টিশ।',
      'The whole family is sitting comfortably around the round table.',
      'পুরো পরিবারটি আরাম করে গোল টেবিলটার চারিদিকে বসে আছে।',
      'Die ganze Familie',
      'sitzt',
      'gemütlich um',
      'den runden Tisch.',
    ),
    makeExample(
      'affirmative',
      'Er kommt heute gegen zwanzig Uhr nach Hause.',
      'এয়ার কমট হয়টে গেগেন ৎসভানৎসিখ উয়ার নাখ হাউজে।',
      'He is coming home around 8 pm today.',
      'সে আজ রাত প্রায় আটটার দিকে বাসায় ফিরবে।',
      'Er',
      'kommt',
      'heute gegen zwanzig Uhr',
      'nach Hause.',
    ),
    makeExample(
      'negative',
      'Ohne deinen Autoschlüssel können wir leider nicht fahren.',
      'ওনে ডাইনেন আউটোশ্ল্যুসেল ক্যোনেন ভিয়ার লাইডার নিখট ফারেন।',
      'Without your car key we unfortunately cannot drive.',
      'দুঃখিত, তোমার গাড়ির চাবি ছাড়া আমরা যেতে পারব না।',
      'Ohne deinen Autoschlüssel',
      'können',
      'wir leider nicht',
      'fahren.',
    ),
    makeExample(
      'negative',
      'Ich kaufe heute kein Buch für diesen Sprachkurs.',
      'ইখ কাউফে হয়টে কাইন বুখ ফ্যুআর ডিজেন শ্পরাখকুর্স।',
      'I am not buying a book for this language course today.',
      'আমি আজ এই ভাষা কোর্সের জন্য কোনো বই কিনছি না।',
      'Ich',
      'kaufe',
      'heute kein Buch',
      'für diesen Sprachkurs.',
    ),
    makeExample(
      'negative',
      'Der Bus fährt heute nicht durch das Stadtzentrum.',
      'ডেয়ার বুস ফেয়ার্ট হয়টে নিখট ডুরখ দাস শ্টাটৎসেন্ট্রুম।',
      'The bus is not driving through the city center today.',
      'বাসটি আজ শহরের কেন্দ্রের মধ্য দিয়ে যাচ্ছে না।',
      'Der Bus',
      'fährt',
      'heute nicht durch',
      'das Stadtzentrum.',
    ),
    makeExample(
      'negative',
      'Wir spielen am Samstag nicht gegen diese Mannschaft.',
      'ভিয়ার শ্পিলেন আম জামসটাগ নিখট গেগেন ডিজে মানশাফট।',
      'We are not playing against this team on Saturday.',
      'আমরা শনিবার এই দলের বিরুদ্ধে খেলছি না।',
      'Wir',
      'spielen',
      'am Samstag nicht gegen',
      'diese Mannschaft.',
    ),
    makeExample(
      'yesNoQuestion',
      'Ist dieses kleine Paket für mich oder für dich?',
      'ইস্ট ডিজেস ক্লাইনে পাকেট ফ্যুআর মিখ ওডার ফ্যুআর দিখ?',
      'Is this small parcel for me or for you?',
      'এই ছোট পার্সেলটি কি আমার জন্য নাকি তোমার জন্য?',
      'Ist',
      'dieses kleine Paket',
      'für mich oder',
      'für dich?',
    ),
    makeExample(
      'yesNoQuestion',
      'Gehst du jeden Morgen ohne Frühstück aus dem Haus?',
      'গেহস্ট দু ইয়েডেন মর্গেন ওনে ফ্র্যুশ্ট্যুক আউস ডেম হাউস?',
      'Do you leave the house every morning without breakfast?',
      'তুমি কি প্রতিদিন সকালে নাশতা ছাড়াই বাসা থেকে বের হও?',
      'Gehst',
      'du jeden Morgen',
      'ohne Frühstück aus',
      'dem Haus?',
    ),
    makeExample(
      'yesNoQuestion',
      'Fahren wir morgen mit dem Fahrrad um den See?',
      'ফারেন ভিয়ার মর্গেন মিট ডেম ফারাট উম ডেন জে?',
      'Shall we ride bikes around the lake tomorrow?',
      'আমরা কি আগামীকাল সাইকেল চালিয়ে হ্রদটির চারিদিকে ঘুরব?',
      'Fahren',
      'wir morgen mit dem Fahrrad',
      '',
      'um den See?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du etwas gegen meinen neuen Vorschlag?',
      'হাস্ট দু এটভাস গেগেন মাইনেন নয়েন ফোরশ্লাগ?',
      'Do you have anything against my new proposal?',
      'আমার নতুন প্রস্তাবের বিরুদ্ধে কি তোমার কিছু বলার আছে?',
      'Hast',
      'du etwas',
      'gegen meinen neuen',
      'Vorschlag?',
    ),
    makeExample(
      'wQuestion',
      'Für wen kaufst du diese schönen Blumen?',
      'ফ্যুআর ভেন কাউফস্ট দু ডিজে শ্যোনেন ব্লুমেন?',
      'For whom are you buying these beautiful flowers?',
      'তুমি কার জন্য এই সুন্দর ফুলগুলো কিনছো?',
      'Für wen',
      'kaufst',
      'du diese schönen',
      'Blumen?',
    ),
    makeExample(
      'wQuestion',
      'Um wie viel Uhr beginnt der Deutschkurs heute?',
      'উম ভি ফিল উয়ার বেগিন্ট ডেয়ার ডয়চকুর্স হয়টে?',
      'At what time does the German course begin today?',
      'আজ জার্মান কোর্সটি ঠিক কয়টায় শুরু হবে?',
      'Um wie viel Uhr',
      'beginnt',
      'der Deutschkurs',
      'heute?',
    ),
    makeExample(
      'wQuestion',
      'Durch welche Straße fährst du am liebsten zur Arbeit?',
      'ডুরখ ভেলখে শ্ট্রাসে ফেয়ার্স্ট দু আম লিবসটেন ৎসুর আরবাইট?',
      'Through which street do you prefer driving to work?',
      'কোন রাস্তা দিয়ে তুমি কাজে যেতে সবচেয়ে বেশি পছন্দ করো?',
      'Durch welche Straße',
      'fährst',
      'du am liebsten',
      'zur Arbeit?',
    ),
  ],
  exercises: [
    makeExercise(
      'fudog-01',
      'fillBlank',
      'für প্রিপোজিশনের পরে Maskulin Akkusativ রূপটি বেছে নিন।',
      'Das Buch ist für ___ Bruder. (mein Bruder)',
      'meinen',
      'für প্রিপোজিশন সবসময় Akkusativ নেয় এবং der Bruder পুংলিঙ্গ হওয়ায় mein বদলে meinen হয়।',
      'Für always triggers the Accusative case, so masculine mein becomes meinen.',
      { choices: ['meinen', 'meinem', 'mein'] },
    ),
    makeExercise(
      'fudog-02',
      'fillBlank',
      'ohne প্রিপোজিশনের পরে সঠিক আর্টিকেল রূপটি বসান।',
      'Er geht ohne ___ Schlüssel aus dem Haus. (der Schlüssel)',
      'den',
      'ohne সবসময় Akkusativ নেয় এবং der Schlüssel পুংলিঙ্গ হওয়ায় der বদলে den হয়।',
      'Ohne strictly requires the Accusative, turning masculine der into den.',
      { choices: ['den', 'dem', 'der'] },
    ),
    makeExercise(
      'fudog-03',
      'fillBlank',
      'um প্রিপোজিশনের পরে হ্রদ (der See)-এর সঠিক রূপ বেছে নিন।',
      'Wir joggen jeden Morgen um ___ See. (der See)',
      'den',
      'um প্রিপোজিশন Akkusativ দাবি করে, তাই der See বদলে den See হবে।',
      'Um takes the Accusative case, so masculine der See becomes den See.',
      { choices: ['den', 'dem', 'des'] },
    ),
    makeExercise(
      'fudog-04',
      'fillBlank',
      'durch প্রিপোজিশনের সাথে সঠিক সর্বনাম রূপটি বসান।',
      'Die Kinder laufen schnell durch ___ Park. (der Park)',
      'den',
      'durch প্রিপোজিশন Akkusativ নেয়, তাই Maskulin der Park বদলে den Park হবে।',
      'Durch governs the Accusative, changing der Park to den Park.',
      { choices: ['den', 'dem', 'ein'] },
    ),
    makeExercise(
      'fudog-05',
      'transform',
      'বাক্যটিকে "ohne" প্রিপোজিশন যুক্ত করে রূপান্তর করুন।',
      'Er trinkt Tee mit Zucker. → Gegenteil mit ohne',
      'Er trinkt Tee ohne Zucker.',
      'mit-এর বিপরীত হলো ohne, এবং উপাদান হিসেবে Zucker-এর আগে কোনো আর্টিকেল লাগবে না।',
      'The opposite of mit is ohne, used here without an article for Zucker.',
      {
        choices: [
          'Er trinkt Tee ohne Zucker.',
          'Er trinkt Tee ohne dem Zucker.',
          'Er trinkt Tee ohne den Zucker.',
        ],
      },
    ),
    makeExercise(
      'fudog-06',
      'transform',
      'ভুল কারকটি চিহ্নিত করে সঠিক Akkusativ বাক্যে রূপান্তর করুন।',
      'Das Geschenk ist für dem Vater. → Korrektur',
      'Das Geschenk ist für den Vater.',
      'für কখনোই Dativ (dem) নেয় না; এটি সবসময় Akkusativ (den) নেয়।',
      'Für takes the Accusative (den Vater), never the Dative (dem Vater).',
      {
        choices: [
          'Das Geschenk ist für den Vater.',
          'Das Geschenk ist für der Vater.',
          'Das Geschenk ist für des Vaters.',
        ],
      },
    ),
    makeExercise(
      'fudog-07',
      'transform',
      'ব্যক্তি প্রাপক (Paul) সম্পর্কে "Für wen" দিয়ে W-প্রশ্ন তৈরি করুন।',
      'Ich kaufe das Buch für Paul. → W-Frage (für Paul)',
      'Für wen kaufst du das Buch?',
      'für-এর পরে ব্যক্তি সম্পর্কে জানতে চাইলে Akkusativ প্রশ্নবোধক Für wen? ব্যবহার করতে হয়।',
      'To ask about a person after für, use the Accusative interrogative phrase Für wen?.',
      {
        choices: [
          'Für wen kaufst du das Buch?',
          'Für wem kaufst du das Buch?',
          'Für wer kaufst du das Buch?',
        ],
      },
    ),
    makeExercise(
      'fudog-08',
      'wordOrder',
      'শব্দগুলো সাজিয়ে für-যুক্ত একটি সঠিক বাক্য তৈরি করুন।',
      'Build a sentence with für.',
      'Das Geschenk ist für meine Mutter.',
      'Das Geschenk (Pos 1) → ist (Pos 2) → für meine Mutter. (Ende)।',
      'Place Das Geschenk first, ist second, and für meine Mutter at the end.',
      { tokens: ['meine', 'ist', 'Mutter.', 'Das Geschenk', 'für'] },
    ),
    makeExercise(
      'fudog-09',
      'wordOrder',
      'শব্দগুলো সাজিয়ে durch-যুক্ত বাক্য তৈরি করুন।',
      'Build a sentence with durch.',
      'Wir gehen heute durch den Park.',
      'Wir (Pos 1) → gehen (Pos 2) → heute (Pos 3) → durch den Park. (Ende)।',
      'Keep gehen in position 2, followed by heute and durch den Park.',
      { tokens: ['den Park.', 'gehen', 'Wir', 'durch', 'heute'] },
    ),
    makeExercise(
      'fudog-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে ohne-যুক্ত একটি হ্যাঁ-না প্রশ্ন তৈরি করুন।',
      'Build a yes/no question with ohne.',
      'Fährst du ohne deinen Bruder nach Köln?',
      'Fährst (Pos 1) → du (Pos 2) → ohne deinen Bruder (Pos 3) → nach Köln? (Ende)।',
      'Start with Fährst, followed by du, ohne deinen Bruder, and nach Köln? at the end.',
      { tokens: ['deinen Bruder', 'Fährst', 'du', 'nach Köln?', 'ohne'] },
    ),
  ],
}




const chapterTwentyThree: GrammarRule = {
  id: 'a1-kapitel-23-praepositionen-dativ',
  level: 'A1',
  chapter: 'Kapitel 23',
  category: 'Präpositionen',
  titleDe: 'Präpositionen mit Dativ (aus, bei, mit, nach, seit, von, zu)',
  titleBn: 'অধ্যায় ২৩: Dativ প্রিপোজিশন (aus, bei, mit, nach, seit, von, zu)',
  titleEn: 'Dative Prepositions (aus, bei, mit, nach, seit, von, zu)',
  formula:
    'aus, bei, mit, nach, seit, von, zu, ab, gegenüber + ১০০% DATIV! (dem, der, dem, den + n)',
  explanationBn: `২২ অধ্যায়ে আমরা Akkusativ প্রিপোজিশন (FUDOG) শিখেছি। এই অধ্যায়ে আমরা শিখব জার্মান ভাষার সবচেয়ে বেশি ব্যবহৃত প্রিপোজিশন গ্রুপ: **Feste Dativ-Präpositionen**। বাক্যের ক্রিয়া যাই হোক না কেন, এই প্রিপোজিশনগুলোর পরের Noun বা Pronoun **১০০% নিশ্চিতভাবে Dativ** কারকে বসবে।

**১) ছন্দ-কবিতা দিয়ে মনে রাখার নিয়ম:**
জার্মান শিক্ষার্থীরা এই তালিকাটি সুর করে মুখস্থ করে:
"**aus - bei - mit - nach - seit - von - zu**
immer mit dem Dativ, genau wie du!"

**২) ৭টি মূল Dativ প্রিপোজিশনের অর্থ ও বাস্তব ব্যবহার:**
• **aus (হতে / থেকে / উপাদান):** দেশ বা শহর থেকে আসা, কোনো বদ্ধ স্থান (ঘর/দোকান) থেকে বের হওয়া, অথবা কোনো কিছুর উপাদান বোঝায়।
  – Ich komme **aus Bangladesch**.
  – Er kommt gerade **aus dem Haus**.
  – Der Tisch ist **aus Holz**.
• **bei (কাছে / বাসায় / প্রতিষ্ঠানে কর্মরত):** কোনো ব্যক্তির বাসায় থাকা, কোনো কোম্পানিতে চাকরি করা, বা কোনো জায়গার কাছাকাছি থাকা বোঝায়।
  – Paul wohnt noch **bei seinen Eltern**.
  – Sie arbeitet **bei Siemens**.
  – সংক্ষেপ রূপ: bei + dem = **beim** (Ich bin beim Arzt / beim Bäcker)।
• **mit (সাথে / যানবাহনে চড়ে):** কোনো ব্যক্তির সাথে থাকা অথবা কোনো যানবাহনে যাতায়াত করা বোঝায়।
  – Ich fahre **mit dem Bus** / **mit dem Zug** / **mit der U-Bahn**.
  – Er lernt **mit einem Freund**.
• **nach (দিকে / পরে):** কোনো শহর বা দেশে (আর্টিকেল ছাড়া) যাওয়া, দিক নির্দেশ করা (nach links/rechts), অথবা সময়ের ক্ষেত্রে "পরে" বোঝায়।
  – Wir fliegen **nach Deutschland** / **nach Berlin**.
  – **Nach dem Kurs** trinken wir Kaffee.
• **seit (ধরে / যাবত — কাজটি এখনো চলছে!):** অতীত থেকে শুরু হয়ে বর্তমানেও চলমান কোনো সময়ের ব্যাপ্তি বোঝাতে **seit + Dativ** বসে এবং বাক্যটি **অবশ্যই Präsens** হয়!
  – Ich lerne **seit einem Jahr** Deutsch. (আমি এক বছর ধরে জার্মান শিখছি এবং এখনো শিখছি)
• **von (থেকে / এর — মালিকানা):** কোনো ব্যক্তি বা স্থানের কাছ থেকে আসা, কিংবা Genitiv-এর বিকল্প হিসেবে "এর" বোঝাতে বসে।
  – Ich komme gerade **vom Arzt** (von dem Arzt).
  – Das ist das Auto **von meinem Bruder**.
  – সংক্ষেপ রূপ: von + dem = **vom**।
• **zu (কাছে / দিকে — ব্যক্তি বা নির্দিষ্ট প্রতিষ্ঠানে যাওয়া):** কোনো ব্যক্তির কাছে যাওয়া, ডাক্তারের কাছে যাওয়া বা কোনো প্রতিষ্ঠানে যাওয়ার ক্ষেত্রে বসে।
  – Ich gehe **zum Arzt** / **zur Apotheke**.
  – সংক্ষেপ রূপ: zu + dem = **zum**, zu + der = **zur**।

**৩) Dativ-এর রূপ পরিবর্তন স্মরণ করিয়ে দেওয়া:**
• Maskulin ও Neutrum: der/das → **dem** | ein → **einem** | mein → **meinem**
• Feminin: die → **der** | eine → **einer** | meine → **meiner**
• Plural: die → **den (+ Nomen-n)** | meine → **meinen (+ Nomen-n)**`,
  explanationEn:
    'Certain German prepositions strictly govern the Dative case regardless of the verb in the clause. The core group is memorized as: aus, bei, mit, nach, seit, von, zu (plus ab and gegenüber). Consequently, the following noun or pronoun always takes Dative endings (masculine/neuter: dem / einem; feminine: der / einer; plural: den + n). Contractions with the definite article are essential in everyday German: bei dem → beim, von dem → vom, zu dem → zum, and zu der → zur. Note that nach is used for cities, countries without articles, and compass directions, while zu is used for going to people, professionals, or specific local venues. Seit indicates an action that began in the past and is still ongoing in the present tense.',
  tables: [
    {
      title: 'A1-এর প্রধান Dativ প্রিপোজিশন ও তাদের সংক্ষিপ্ত রূপ (Kontraktionen)',
      headers: ['Präposition', 'বাংলা অর্থ', 'সংক্ষিপ্ত রূপ (Verschmelzung)', 'বাস্তব উদাহরণ'],
      rows: [
        ['aus (+ Dat)', 'থেকে, ভেতর হতে, উপাদান', '—', 'Er kommt aus dem Büro.'],
        ['bei (+ Dat)', 'বাসায়, কাছে, কোম্পানিতে', 'bei + dem = beim', 'Ich bin beim Arzt.'],
        ['mit (+ Dat)', 'সাথে, মাধ্যমে, যানবাহনে', '—', 'Wir fahren mit dem Zug.'],
        ['nach (+ Dat)', 'দিকে (দেশ/শহর), পরে', '—', 'Nach der Arbeit gehe ich nach Hause.'],
        ['seit (+ Dat)', 'ধরে, যাবত (চলমান সময়)', '—', 'Er lernt seit einem Monat Deutsch.'],
        ['von (+ Dat)', 'থেকে (উৎস/ব্যক্তি), এর', 'von + dem = vom', 'Ich komme vom Bahnhof.'],
        ['zu (+ Dat)', 'কাছে (ব্যক্তি/প্রতিষ্ঠান)', 'zu + dem = zum | zu + der = zur', 'Gehst du zum Arzt oder zur Apotheke?'],
      ],
    },
    {
      title: 'Dativ প্রিপোজিশনের পর আর্টিকেলের পরিবর্তন ছক',
      headers: ['Genus', 'Nominativ', 'Dativ nach aus/bei/mit/zu', 'উদাহরণ (mit দিয়ে)'],
      rows: [
        ['Maskulin (der)', 'der / ein Bus', 'dem / einem Bus', 'mit dem / einem Bus'],
        ['Feminin (die)', 'die / eine Bahn', 'der / einer Bahn', 'mit der / einer Bahn'],
        ['Neutrum (das)', 'das / ein Auto', 'dem / einem Auto', 'mit dem / einem Auto'],
        ['Plural (die)', 'die / — Kinder', 'den / — Kindern (+n)', 'mit den Kindern / mit Freunden'],
      ],
    },
    {
      title: 'চার ধরনের বাক্যে পজিশন চার্ট',
      headers: ['Satztyp', 'Pos 1', 'Pos 2', 'Pos 3 / Mitte', 'Ende'],
      rows: [
        ['হ্যাঁ-বোধক', 'Wir', 'fahren', 'morgen mit dem Zug', 'nach Köln.'],
        ['না-বোধক (seit)', 'Er', 'wohnt', 'seit einem Jahr nicht mehr', 'bei den Eltern.'],
        ['হ্যাঁ-না প্রশ্ন', 'Kommst', 'du', 'heute nach dem Unterricht', 'mit?'],
        ['W-প্রশ্ন (Mit wem)', 'Mit wem', 'gehst', 'du heute Abend', 'ins Kino?'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'যানবাহন মানেই "mit dem / mit der": যেকোনো যানবাহনে যাতায়াত বোঝাতে mit + Dativ বসে—mit dem Bus, mit dem Zug, mit dem Auto, mit dem Fahrrad, mit der U-Bahn।',
    'মানুষের কাছে যাওয়া বনাম মানুষের বাসায় থাকা: কারো বাসায় বা কাছে থাকলে **bei + Dat** (Ich bin bei Paul / beim Arzt); আর কারো কাছে যাওয়ার গতি বোঝালে **zu + Dat** (Ich gehe zu Paul / zum Arzt)।',
    'দেশ ও শহরে যাওয়া: দেশ বা শহরের আগে আর্টিকেল না থাকলে "nach" বসে (nach Deutschland, nach Dhaka)। কিন্তু মানুষের কাছে যেতে "nach" নয়, "zu" বসে! (ভুল: nach Paul; সঠিক: zu Paul)।',
    'Dativ Plural-এর -n ভুলবেন না: mit den Freunden, von den Kollegen, zu den Großeltern—সবসময় বহুবচনের শেষে বাড়তি -n যুক্ত করতে হবে।',
  ],
  examTrapsBn: [
    'Goethe A1-এর ১ নম্বর ভুল (seit + অতীত কাল): seit-এর সাথে ইংরেজি "have been" দেখে অনেকে অতীত কাল ব্যবহার করে। কিন্তু জার্মান ভাষায় seit-যুক্ত বাক্য **সবসময় Präsens** হয়! ভুল: "Ich habe seit einem Jahr Deutsch gelernt."। সঠিক: "Ich **lerne seit** einem Jahr Deutsch."।',
    'nach Hause বনাম zu Hause: বাসায় থাকা বোঝালে **zu Hause** (Ich bin zu Hause); আর বাসার দিকে রওনা দেওয়া বোঝালে **nach Hause** (Ich gehe nach Hause)—এখানে কোনো আর্টিকেল বসে না।',
    'zu-এর পর Akkusativ ব্যবহার: "Ich gehe zu den Arzt." সম্পূর্ণ ভুল! zu সবসময় Dativ নেয়, তাই সঠিক: "Ich gehe **zum Arzt**" বা "zur Schule"।',
    'প্রশ্ন শব্দ Wem বনাম Mit wem: Dativ প্রিপোজিশন দিয়ে প্রশ্ন করতে প্রিপোজিশনটি Wem-এর আগে বসে: "Mit wem?" (কার সাথে), "Von wem?" (কার কাছ থেকে), "Zu wem?" (কার কাছে)।',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Wir fahren morgen mit dem schnellen Zug nach Köln.',
      'ভিয়ার ফারেন মর্গেন মিট ডেম শ্নেলেন ৎসুগ নাখ ক্যোল্ন।',
      'We are travelling to Cologne tomorrow by fast train.',
      'আমরা আগামীকাল দ্রুতগামী ট্রেনে করে কোলনে যাচ্ছি।',
      'Wir',
      'fahren',
      'morgen mit dem schnellen Zug',
      'nach Köln.',
    ),
    makeExample(
      'affirmative',
      'Paul wohnt seit zwei Jahren bei seinen Großeltern.',
      'পাউল ভোন্ট জাইট ৎসভায় ইয়াহরেন বাই জাইনেন গ্রোসএল্টার্ন।',
      'Paul has been living with his grandparents for two years.',
      'পল দুই বছর ধরে তার দাদা-দাদির বাসায় থাকছে।',
      'Paul',
      'wohnt',
      'seit zwei Jahren',
      'bei seinen Großeltern.',
    ),
    makeExample(
      'affirmative',
      'Ich gehe nach der Arbeit direkt zum Supermarkt.',
      'ইখ গেহে নাখ ডেয়ার আরবাইট ডিরেক্ট ৎসুম জুপারমার্কট।',
      'I am going straight to the supermarket after work.',
      'আমি কাজ শেষ করে সরাসরি সুপারমার্কেটে যাচ্ছি।',
      'Ich',
      'gehe',
      'nach der Arbeit direkt',
      'zum Supermarkt.',
    ),
    makeExample(
      'affirmative',
      'Er kommt gerade mit dem Fahrrad vom Bahnhof.',
      'এয়ার কমট গেরproperty মিট ডেম ফারাট ফম বানহোফ।',
      'He is just coming from the train station by bicycle.',
      'সে এইমাত্র সাইকেল চালিয়ে রেলস্টেশন থেকে আসছে।',
      'Er',
      'kommt',
      'gerade mit dem Fahrrad',
      'vom Bahnhof.',
    ),
    makeExample(
      'negative',
      'Er wohnt seit einem Jahr nicht mehr bei den Eltern.',
      'এয়ার ভোন্ট জাইট আইনেম ইয়াহর নিখট মেয়ার বাই ডেন এল্টার্ন।',
      'He has not been living with his parents for a year.',
      'সে এক বছর ধরে আর তার বাবা-মায়ের সাথে থাকে না।',
      'Er',
      'wohnt',
      'seit einem Jahr nicht mehr',
      'bei den Eltern.',
    ),
    makeExample(
      'negative',
      'Wir fahren heute leider nicht mit dem Bus.',
      'ভিয়ার ফারেন হয়টে লাইডার নিখট মিট ডেম বুস।',
      'Unfortunately we are not travelling by bus today.',
      'দুঃখিত, আমরা আজ বাসে করে যাচ্ছি না।',
      'Wir',
      'fahren',
      'heute leider nicht',
      'mit dem Bus.',
    ),
    makeExample(
      'negative',
      'Nach dem Mittagessen trinkt Anna keinen Kaffee.',
      'নাখ ডেম মিটাগএসেন ট্রিঙ্কট আনা কাইনেন কাফে।',
      'Anna does not drink coffee after lunch.',
      'দুপুরের খাবারের পর আনা কোনো কফি পান করে না।',
      'Nach dem Mittagessen',
      'trinkt',
      'Anna',
      'keinen Kaffee.',
    ),
    makeExample(
      'negative',
      'Ich gehe heute wegen der Erkältung nicht zur Arbeit.',
      'ইখ গেহে হয়টে ভেগেন ডেয়ার এরকেলটুং নিখট ৎসুর আরবাইট।',
      'I am not going to work today because of the cold.',
      'সর্দির কারণে আমি আজ কাজে যাচ্ছি না।',
      'Ich',
      'gehe',
      'heute wegen der Erkältung nicht',
      'zur Arbeit.',
    ),
    makeExample(
      'yesNoQuestion',
      'Kommst du heute nach dem Unterricht mit uns?',
      'কমস্ট দু হয়টে নাখ ডেম উন্টাররিখট মিট উনস?',
      'Are you coming with us today after class?',
      'তুমি কি আজ ক্লাস শেষে আমাদের সাথে আসছো?',
      'Kommst',
      'du',
      'heute nach dem Unterricht',
      'mit uns?',
    ),
    makeExample(
      'yesNoQuestion',
      'Fährst du morgens immer mit der U-Bahn zur Arbeit?',
      'ফেয়ার্স্ট দু মর্গেনস ইমার মিট ডেয়ার উ-বান ৎসুর আরবাইট?',
      'Do you always take the underground to work in the morning?',
      'তুমি কি সকালে সবসময় পাতাল রেলে (U-Bahn) করে কাজে যাও?',
      'Fährst',
      'du morgens immer',
      'mit der U-Bahn',
      'zur Arbeit?',
    ),
    makeExample(
      'yesNoQuestion',
      'Musst du heute noch dringend zum Arzt gehen?',
      'মুস্ট দু হয়টে নখ ড্রিঙেন্ট ৎসুম আর্টসট গেহেন?',
      'Do you still have to go to the doctor urgently today?',
      'তোমাকে কি আজ জরুরিভাবে ডাক্তারের কাছে যেতে হবে?',
      'Musst',
      'du heute noch dringend',
      '',
      'zum Arzt gehen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Wohnst du schon seit einem Monat in dieser Wohnung?',
      'ভোন্টস দু শোন জাইট আইনেম মোনাট ইন ডিজার ভোনুং?',
      'Have you already been living in this apartment for a month?',
      'তুমি কি ইতিমধ্যে এক মাস ধরে এই বাসায় থাকছো?',
      'Wohnst',
      'du schon seit einem Monat',
      '',
      'in dieser Wohnung?',
    ),
    makeExample(
      'wQuestion',
      'Mit wem gehst du heute Abend ins Kino?',
      'মিট ভেম গেহস্ট দু হয়টে আবেন্ট ইনস কিনো?',
      'With whom are you going to the cinema tonight?',
      'আজ সন্ধ্যায় তুমি কার সাথে সিনেমা দেখতে যাচ্ছো?',
      'Mit wem',
      'gehst',
      'du heute Abend',
      'ins Kino?',
    ),
    makeExample(
      'wQuestion',
      'Wann kommst du heute von der Arbeit nach Hause?',
      'ভান কমস্ট দু হয়টে ফন ডেয়ার আরবাইট নাখ হাউজে?',
      'When are you coming home from work today?',
      'আজ তুমি কখন কাজ থেকে বাসায় ফিরবে?',
      'Wann',
      'kommst',
      'du heute von der Arbeit',
      'nach Hause?',
    ),
    makeExample(
      'wQuestion',
      'Wie lange lernst du schon mit dieser App Deutsch?',
      'ভি লাঙে লের্নস্ট দু শোন মিট ডিজার অ্যাপ ডয়চ?',
      'How long have you been learning German with this app?',
      'কতদিন ধরে তুমি এই অ্যাপটি দিয়ে জার্মান শিখছো?',
      'Wie lange',
      'lernst',
      'du schon mit dieser App',
      'Deutsch?',
    ),
  ],
  exercises: [
    makeExercise(
      'datprep-01',
      'fillBlank',
      'mit প্রিপোজিশনের পরে বাস (der Bus)-এর সঠিক Dativ রূপ বসান।',
      'Ich fahre jeden Morgen mit ___ Bus zur Arbeit. (der Bus)',
      'dem',
      'mit সবসময় Dativ নেয় এবং der Bus পুংলিঙ্গ হওয়ায় der বদলে dem হয়।',
      'Mit strictly takes the Dative, changing masculine der to dem.',
      { choices: ['dem', 'den', 'der'] },
    ),
    makeExercise(
      'datprep-02',
      'fillBlank',
      'zu + der Apotheke-এর সঠিক সংক্ষিপ্ত রূপটি বেছে নিন।',
      'Er geht schnell ___ Apotheke. (zu + die Apotheke)',
      'zur',
      'die Apotheke Dativ-এ der Apotheke হয়, এবং zu + der মিলে সংক্ষেপে zur হয়।',
      'Zu + der contracts to form zur before feminine nouns.',
      { choices: ['zur', 'zum', 'zu'] },
    ),
    makeExercise(
      'datprep-03',
      'fillBlank',
      'bei + dem Arzt-এর সঠিক সংক্ষিপ্ত রূপটি বসান।',
      'Paul ist heute um zehn Uhr ___ Arzt. (bei + der Arzt)',
      'beim',
      'der Arzt Dativ-এ dem Arzt হয়, এবং bei + dem সংক্ষেপে beim হয়।',
      'Bei + dem combines into the contraction beim.',
      { choices: ['beim', 'bei den', 'beiner'] },
    ),
    makeExercise(
      'datprep-04',
      'fillBlank',
      'seit প্রিপোজিশনের পরে এক বছর (ein Jahr - Neutrum)-এর Dativ রূপ কী হবে?',
      'Wir lernen seit ___ Jahr Deutsch. (das Jahr)',
      'einem',
      'das Jahr Neutrum হওয়ায় Dativ-এ অনির্দিষ্ট আর্টিকেল einem হয়: seit einem Jahr।',
      'Das Jahr is neuter, so its Dative indefinite article after seit is einem.',
      { choices: ['einem', 'einen', 'einer'] },
    ),
    makeExercise(
      'datprep-05',
      'transform',
      'বাক্যটিকে "nach der Arbeit" দিয়ে শুরু করে Inversion করুন।',
      'Ich gehe nach der Arbeit nach Hause. → Start mit Nach der Arbeit',
      'Nach der Arbeit gehe ich nach Hause.',
      'Nach der Arbeit (Pos 1) হলে ক্রিয়া gehe থাকবে Position 2-এ এবং ich যাবে Pos 3-এ।',
      'Moving Nach der Arbeit to position 1 places gehe in position 2 followed by the subject ich.',
      {
        choices: [
          'Nach der Arbeit gehe ich nach Hause.',
          'Nach der Arbeit ich gehe nach Hause.',
          'Nach der Arbeit gehe nach Hause ich.',
        ],
      },
    ),
    makeExercise(
      'datprep-06',
      'transform',
      'ভুল কারকটি শুধরে সঠিক বাক্যে রূপান্তর করুন।',
      'Er wohnt bei seine Eltern. → Korrektur',
      'Er wohnt bei seinen Eltern.',
      'bei প্রিপোজিশন Dativ Plural নেয়, তাই seine বদলে seinen এবং Eltern হয়।',
      'Bei takes the Dative plural, changing possessive seine to seinen.',
      {
        choices: [
          'Er wohnt bei seinen Eltern.',
          'Er wohnt bei seine Eltern.',
          'Er wohnt bei ihrem Eltern.',
        ],
      },
    ),
    makeExercise(
      'datprep-07',
      'transform',
      'ব্যক্তি (mit Paul) সম্পর্কে "Mit wem" দিয়ে W-প্রশ্ন তৈরি করুন।',
      'Ich lerne mit Paul. → W-Frage (mit Paul)',
      'Mit wem lernst du?',
      'mit Dativ প্রিপোজিশন হওয়ায় ব্যক্তি সম্পর্কে জানতে Mit wem? বসে।',
      'Because mit governs the Dative, ask about the person with Mit wem?.',
      {
        choices: [
          'Mit wem lernst du?',
          'Mit wen lernst du?',
          'Mit wer lernst du?',
        ],
      },
    ),
    makeExercise(
      'datprep-08',
      'wordOrder',
      'শব্দগুলো সাজিয়ে mit-যুক্ত একটি সঠিক বাক্য তৈরি করুন।',
      'Build a sentence with mit.',
      'Wir fahren mit dem Zug nach Berlin.',
      'Wir (Pos 1) → fahren (Pos 2) → mit dem Zug (Dativ) → nach Berlin. (Ende)।',
      'Place Wir first, fahren second, mit dem Zug in the middle, and nach Berlin at the end.',
      { tokens: ['nach Berlin.', 'dem Zug', 'fahren', 'Wir', 'mit'] },
    ),
    makeExercise(
      'datprep-09',
      'wordOrder',
      'শব্দগুলো সাজিয়ে seit-যুক্ত একটি বাক্য তৈরি করুন।',
      'Build a sentence with seit.',
      'Paul wohnt seit einem Monat hier.',
      'Paul (Pos 1) → wohnt (Pos 2) → seit einem Monat (Pos 3) → hier. (Ende)।',
      'Keep wohnt in position 2, followed by seit einem Monat and hier. at the end.',
      { tokens: ['einem Monat', 'wohnt', 'hier.', 'Paul', 'seit'] },
    ),
    makeExercise(
      'datprep-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে zum-যুক্ত একটি হ্যাঁ-না প্রশ্ন তৈরি করুন।',
      'Build a yes/no question with zum.',
      'Gehst du heute zum Arzt?',
      'Gehst (Pos 1) → du (Pos 2) → heute (Pos 3) → zum Arzt? (Ende)।',
      'Start with Gehst, followed by du, heute, and zum Arzt? at the end.',
      { tokens: ['Arzt?', 'heute', 'du', 'Gehst', 'zum'] },
    ),
  ],
}

const chapterTwentyFour: GrammarRule = {
  id: 'a1-kapitel-24-temporale-praepositionen',
  level: 'A1',
  chapter: 'Kapitel 24',
  category: 'Präpositionen',
  titleDe: 'Temporale Präpositionen, Uhrzeit & Datum (am, um, im)',
  titleBn: 'অধ্যায় ২৪: সময়বাচক প্রিপোজিশন, ঘড়ির সময় ও তারিখ (am, um, im, von...bis, seit)',
  titleEn: 'Temporal Prepositions, Clock Time, and Dates (am, um, im, seit)',
  formula:
    'um + ঘড়ির সময় | am + দিন / দিনের বেলা / তারিখ | im + মাস / ঋতু / বছর | seit + চলমান সময় (Dativ) | von... bis... = শুরু থেকে শেষ',
  explanationBn: `জার্মান ভাষায় সময় প্রকাশ করার জন্য তিনটি প্রধান প্রিপোজিশন সবচেয়ে বেশি ব্যবহৃত হয়: **am**, **um**, এবং **im**। এদের মনে রাখার সবচেয়ে সহজ কৌশল হলো সময়ের পরিধি বা সাইজ লক্ষ্য করা (ঘড়ি → দিন → মাস/ঋতু):

**১) বড় ৩টি সময়বাচক প্রিপোজিশন (um - am - im ত্রিভুজ):**
• **um (সবচেয়ে ছোট — ঘড়ির সুনির্দিষ্ট সময়):**
  – ঘড়ির নির্দিষ্ট সময় বোঝাতে **um** বসে: **um acht Uhr**, **um halb neun**, **um 15:30 Uhr**।
• **am (মাঝারি — দিন, দিনের ভাগ ও সুনির্দিষ্ট তারিখ):**
  – সপ্তাহের বার: **am Montag**, **am Dienstag**, **am Wochenende**।
  – দিনের বিভিন্ন বেলা: **am Morgen**, **am Vormittag**, **am Nachmittag**, **am Abend**।
    *(একমাত্র ব্যতিক্রম: রাতের বেলা বোঝাতে am বসে না, বসে **in der Nacht**!)*
  – ক্যালেন্ডারের সুনির্দিষ্ট তারিখ: **am ersten Mai**, **am 15. Oktober**।
• **im (সবচেয়ে বড় — মাস ও ঋতু):**
  – ১২টি মাসের নাম: **im Januar**, **im Mai**, **im August**।
  – ৪টি ঋতু: **im Frühling**, **im Sommer**, **im Herbst**, **im Winter**।
  – সাল বা বছর বোঝাতে: সরাসরি সাল বসে (Ich bin **2002** geboren) অথবা **im Jahr 2002** বসে।

**২) অন্যান্য অপরিহার্য সময়বাচক প্রিপোজিশন:**
• **von ... bis ... (হতে ... পর্যন্ত):** সময় বা দিনের শুরু ও শেষ সীমানা বোঝাতে: Der Kurs dauert **von neun bis zwölf Uhr**।
• **ab (থেকে — ভবিষ্যৎ বা বর্তমানের শুরু):** **ab morgen** (আগামীকাল থেকে), **ab nächster Woche** (আগামী সপ্তাহ থেকে)।
• **vor (আগে — Dativ):** **vor dem Deutschkurs** (কোর্সের আগে), **vor einem Monat** (এক মাস আগে)।
• **nach (পরে — Dativ):** **nach der Arbeit** (কাজের পরে), **nach dem Essen** (খাওয়ার পরে)।
• **seit (ধরে/যাবত — Dativ):** কাজ চলছে বোঝাতে: **seit zwei Jahren**।

**৩) ঘড়ির সময় বলার প্রমিত রূপ (Offiziell vs. Inoffiziell):**
• অফিসিয়াল (রেলস্টেশন/টিভি): 08:15 = acht Uhr fünfzehn | 08:30 = acht Uhr dreißig।
• ঘরোয়া (কথ্য রূপ): 08:15 = Viertel **nach** acht | 08:30 = **halb** neun (পরের ঘণ্টার অর্ধেক!) | 08:45 = Viertel **vor** neun।`,
  explanationEn:
    'Temporal prepositions express time points, durations, and dates. The foundational trio is: (1) um for exact clock times (um 8 Uhr); (2) am (an dem) for days of the week (am Montag), parts of the day (am Morgen, am Abend — except in der Nacht), and specific calendar dates (am 5. Mai); and (3) im (in dem) for months (im Juli), seasons (im Sommer), and years introduced with im Jahr 2026 (or just the year standalone). Other essential temporal markers include von... bis... (from... to...), ab (starting from a specific point), vor / nach + Dative (before / after), and seit + Dative for ongoing actions. Spoken clock time uses nach (past), vor (to), Viertel (quarter), and halb (which indicates half an hour before the next hour, e.g., halb neun = 8:30).',
  tables: [
    {
      title: 'um, am, im — সময় নির্ণয়ের মাস্টার চার্ট',
      headers: ['Präposition', 'কখন বসে?', 'বাংলা অর্থ / ভাব', 'উদাহরণ'],
      rows: [
        ['um', 'ঘড়ির নির্দিষ্ট সময়', 'ঠিক ... টায়', 'um acht Uhr, um 14:30 Uhr'],
        ['am (an dem)', 'বার, দিনের বেলা, তারিখ', '...বারে, ...বেলা, ...তারিখে', 'am Montag, am Morgen, am 1. Januar'],
        ['in der (ব্যতিক্রম)', 'শুধু রাতের ক্ষেত্রে!', 'রাতে', 'in der Nacht (কখনোই am Nacht নয়!)'],
        ['im (in dem)', 'মাস, ঋতু, বছর (im Jahr)', '...মাসে, ...কালে, ...সালে', 'im Mai, im Sommer, im Jahr 2024'],
        ['von ... bis ...', 'সময়ের শুরু ও সমাপ্তি', '... হতে ... পর্যন্ত', 'von Montag bis Freitag, von 9 bis 17 Uhr'],
        ['vor (+ Dat)', 'কোনো ঘটনার আগে', '...এর আগে', 'vor dem Essen, vor dem Kurs'],
        ['nach (+ Dat)', 'কোনো ঘটনার পরে', '...এর পরে', 'nach der Arbeit, nach der Schule'],
      ],
    },
    {
      title: 'ঘড়ির সময় বলার দুটি নিয়ম (Uhrzeit)',
      headers: ['সময় (ডিজিটাল)', 'অফিসিয়াল সময় (রেল/রেডিও)', 'কথ্য ঘরোয়া রূপ (প্রতিদিনের জীবন)'],
      rows: [
        ['08:00', 'acht Uhr', 'acht Uhr'],
        ['08:15', 'acht Uhr fünfzehn', 'Viertel nach acht'],
        ['08:30', 'acht Uhr dreißig', 'halb neun (নয়টার অর্ধেক!)'],
        ['08:45', 'acht Uhr fünfundvierzig', 'Viertel vor neun'],
        ['08:50', 'acht Uhr fünfzig', 'zehn vor neun'],
      ],
    },
    {
      title: 'চার ধরনের বাক্যে পজিশন চার্ট',
      headers: ['Satztyp', 'Pos 1', 'Pos 2', 'Pos 3 / Mitte', 'Ende'],
      rows: [
        ['হ্যাঁ-বোধক', 'Der Film', 'beginnt', 'heute pünktlich', 'um zwanzig Uhr.'],
        ['না-বোধক (am Sonntag)', 'Mein Vater', 'arbeitet', 'am Sonntag zum Glück', 'nicht.'],
        ['হ্যাঁ-না প্রশ্ন', 'Fährst', 'du', 'im August', 'nach Deutschland?'],
        ['W-প্রশ্ন (Wann)', 'Wann', 'hast', 'du heute', 'Feierabend?'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'সাইজ ফর্মুলা মনে রাখুন: ঘড়ি (ছোট) = um | দিন/তারিখ (মাঝারি) = am | মাস/ঋতু (বড়) = im।',
    'halb-এর ফাঁদ: জার্মান ভাষায় "halb neun" মানে সাড়ে নয়টা নয়—বরং সাড়ে আটটা (নয়টার অর্ধেক বাকি)!',
    'রাতের বেলা আলাদা: সব বেলার আগে am (am Morgen, am Abend) বসলেও রাতের বেলা স্ত্রীলিঙ্গ হওয়ায় **in der Nacht** বসে।',
    'সালের আগে "in" নিষিদ্ধ: ইংরেজিতে "in 2024" বললেও জার্মানে কখনোই "in 2024" বলা যায় না! হয় সরাসরি শুধু **2024** বলতে হবে, অথবা **im Jahr 2024** বলতে হবে।',
  ],
  examTrapsBn: [
    'Goethe A1 Hören পরীক্ষার ১ নম্বর ফাঁদ (halb neun): অডিওতে শুনবেন "Der Termin ist um halb neun"—পরীক্ষার খাতায় অনেকেই ৮:৩০-এর বদলে ৯:৩০ দাগিয়ে নম্বর হারায়! মনে রাখবেন: halb neun = ৮:৩০, halb acht = ৭:৩০।',
    'সালের ব্যবহারে ইংরেজির ভুল: ভুল: "Ich bin geboren in 1998."। সঠিক: "Ich bin **1998** geboren." অথবা "Ich bin **im Jahr 1998** geboren."।',
    'am Nacht ভুল: ভুল: "Er schläft am Nacht."। সঠিক: "Er schläft **in der Nacht**."।',
    'তারিখ বলার সময় am + -en: "am ersten Mai", "am zweiten Oktober"—তারিখে সবসময় শেষে -ten বা -sten যুক্ত করতে হয়।',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Der Film beginnt heute pünktlich um zwanzig Uhr.',
      'ডেয়ার ফিল্ম বেগিন্ট হয়টে প্যুংক্টলিখ উম ৎসভানৎসিখ উয়ার।',
      'The movie starts punctually at 8 pm today.',
      'মুভিটি আজ ঠিক রাত আটটায় শুরু হবে।',
      'Der Film',
      'beginnt',
      'heute pünktlich',
      'um zwanzig Uhr.',
    ),
    makeExample(
      'affirmative',
      'Am Montag haben wir von neun bis zwölf Uhr Deutschkurs.',
      'আম মোনটাগ হাবেন ভিয়ার ফন নয়ন বিস ৎস্ব্যোল্ফ উয়ার ডয়চকুর্স।',
      'On Monday we have German class from 9 to 12 o clock.',
      'সোমবারে আমাদের সকাল ৯টা থেকে ১২টা পর্যন্ত জার্মান ক্লাস থাকে।',
      'Am Montag',
      'haben',
      'wir von neun bis zwölf Uhr',
      'Deutschkurs.',
    ),
    makeExample(
      'affirmative',
      'Im Sommer reisen sehr viele Menschen nach Spanien.',
      'ইম জমার রাইজেন জেয়ার ফিলে মেনশেন নাখ শ্পানিয়েন।',
      'In summer very many people travel to Spain.',
      'গ্রীষ্মকালে অনেক মানুষ স্পেনে ভ্রমণে যায়।',
      'Im Sommer',
      'reisen',
      'sehr viele Menschen',
      'nach Spanien.',
    ),
    makeExample(
      'affirmative',
      'Mein Bruder ist am fünfzehnten Oktober geboren.',
      'মাইন ব্রুডার ইস্ট আম ফ্যুনফৎসেনটেন অক্টোবার গেবোরেন।',
      'My brother was born on the 15th of October.',
      'আমার ভাই পনেরই অক্টোবর জন্মগ্রহণ করেছে।',
      'Mein Bruder',
      'ist',
      'am fünfzehnten Oktober',
      'geboren.',
    ),
    makeExample(
      'negative',
      'Mein Vater arbeitet am Sonntag zum Glück nicht.',
      'মাইন ফাটার আরবাইটেট আম জনটাগ ৎসুম গ্ল্যুক নিখট।',
      'Fortunately my father does not work on Sunday.',
      'সৌভাগ্যবশত আমার বাবা রবিবারে কাজ করেন না।',
      'Mein Vater',
      'arbeitet',
      'am Sonntag zum Glück',
      'nicht.',
    ),
    makeExample(
      'negative',
      'Die Arztpraxis ist im August zwei Wochen nicht geöffnet.',
      'ডি আর্টস্টপ্রাক্সিস ইস্ট ইম আউগুস্ট ৎসভায় ভখেন নিখট গেঅ্যোফনেট।',
      'The doctors clinic is not open for two weeks in August.',
      'ডাক্তারের চেম্বারটি আগস্ট মাসে দুই সপ্তাহ খোলা থাকে না।',
      'Die Arztpraxis',
      'ist',
      'im August zwei Wochen',
      'nicht geöffnet.',
    ),
    makeExample(
      'negative',
      'Vor dem Frühstück trinke ich keinen kalten Saft.',
      'ফোর ডেম ফ্র্যুশ্ট্যুক ট্রিঙ্কে ইখ কাইনেন কাল্টেন জাফট।',
      'Before breakfast I do not drink cold juice.',
      'নাশতার আগে আমি কোনো ঠান্ডা জুস পান করি না।',
      'Vor dem Frühstück',
      'trinke',
      'ich keinen kalten',
      'Saft.',
    ),
    makeExample(
      'negative',
      'In der Nacht fahren hier leider keine Züge mehr.',
      'ইন ডেয়ার নাখট ফারেন হিয়ার লাইডার কাইনে ৎস্যুগে মেয়ার।',
      'Unfortunately no trains run here anymore at night.',
      'দুঃখিত, রাতের বেলা এখানে আর কোনো ট্রেন চলে না।',
      'In der Nacht',
      'fahren',
      'hier leider keine Züge',
      'mehr.',
    ),
    makeExample(
      'yesNoQuestion',
      'Fährst du im August mit der Familie nach Deutschland?',
      'ফেয়ার্স্ট দু ইম আউগুস্ট মিট ডেয়ার ফামিলিয়ে নাখ ডয়চলান্ট?',
      'Are you travelling to Germany with the family in August?',
      'তুমি কি আগস্টে পরিবার নিয়ে জার্মানি যাচ্ছো?',
      'Fährst',
      'du im August mit der Familie',
      '',
      'nach Deutschland?',
    ),
    makeExample(
      'yesNoQuestion',
      'Treffen wir uns heute um Viertel vor acht?',
      'ট্রেফেন ভিয়ার উনস হয়টে উম ফিয়েরটেল ফোর আখট?',
      'Are we meeting today at a quarter to eight?',
      'আমরা কি আজ পৌনে আটটায় দেখা করছি?',
      'Treffen',
      'wir uns heute',
      '',
      'um Viertel vor acht?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du am Wochenende schon etwas vor?',
      'হাস্ট দু আম ভখেনএন্ডে শোন এটভাস ফোর?',
      'Do you already have plans for the weekend?',
      'সপ্তাহান্তে কি তোমার ইতিমধ্যে কোনো পরিকল্পনা আছে?',
      'Hast',
      'du am Wochenende',
      'schon etwas',
      'vor?',
    ),
    makeExample(
      'yesNoQuestion',
      'Kommst du nach dem Deutschkurs mit ins Café?',
      'কমস্ট দু নাখ ডেম ডয়চকুর্স মিট ইনস কাফে?',
      'Are you coming along to the café after the German class?',
      'জার্মান ক্লাসের পর তুমি কি আমাদের সাথে ক্যাফেতে আসছো?',
      'Kommst',
      'du nach dem Deutschkurs',
      'mit',
      'ins Café?',
    ),
    makeExample(
      'wQuestion',
      'Um wie viel Uhr beginnt die Prüfung morgen früh?',
      'উম ভি ফিল উয়ার বেগিন্ট ডি প্র্যুফুং মর্গেন ফ্র্যু?',
      'At what time does the exam begin tomorrow morning?',
      'আগামীকাল সকালে পরীক্ষা ঠিক কয়টায় শুরু হবে?',
      'Um wie viel Uhr',
      'beginnt',
      'die Prüfung',
      'morgen früh?',
    ),
    makeExample(
      'wQuestion',
      'Wann hast du eigentlich heute Feierabend?',
      'ভান হাস্ট দু আইগেন্টলিখ হয়টে ফায়ারআবেন্ট?',
      'When do you actually finish work today?',
      'আজ আসলে কয়টায় তোমার কাজ শেষ হবে?',
      'Wann',
      'hast',
      'du eigentlich heute',
      'Feierabend?',
    ),
    makeExample(
      'wQuestion',
      'Seit wann lernst du so intensiv Deutsch?',
      'জাইট ভান লের্নস্ট দু জো ইনটেনসিভ ডয়চ?',
      'Since when have you been learning German so intensively?',
      'কবে থেকে তুমি এত মনোযোগ দিয়ে জার্মান শিখছো?',
      'Seit wann',
      'lernst',
      'du so intensiv',
      'Deutsch?',
    ),
  ],
  exercises: [
    makeExercise(
      'zeit-01',
      'fillBlank',
      'ঘড়ির সুনির্দিষ্ট সময়ের আগে সঠিক প্রিপোজিশন বসান।',
      'Der Zug fährt ___ 14:30 Uhr ab.',
      'um',
      'ঘড়ির সুনির্দিষ্ট সময়ের আগে সবসময় um বসে।',
      'Exact clock times are always preceded by um.',
      { choices: ['um', 'am', 'im'] },
    ),
    makeExercise(
      'zeit-02',
      'fillBlank',
      'সপ্তাহের বারের (Montag) আগে সঠিক প্রিপোজিশনটি বেছে নিন।',
      'Wir haben ___ Montag eine wichtige Prüfung.',
      'am',
      'সপ্তাহের যেকোনো বার বা দিনের আগে am (an dem) বসে।',
      'Days of the week take the preposition am (contraction of an dem).',
      { choices: ['am', 'im', 'um'] },
    ),
    makeExercise(
      'zeit-03',
      'fillBlank',
      'মাসের নামের (Juli) আগে সঠিক প্রিপোজিশন বসান।',
      'Mein Urlaub beginnt ___ Juli.',
      'im',
      'মাসের নাম এবং ঋতুর আগে সবসময় im (in dem) বসে।',
      'Months and seasons are always introduced with im (in dem).',
      { choices: ['im', 'am', 'um'] },
    ),
    makeExercise(
      'zeit-04',
      'fillBlank',
      'রাতের বেলা (Nacht) বোঝাতে সঠিক রূপটি বেছে নিন।',
      'Er arbeitet oft spät ___ Nacht.',
      'in der',
      'দিনের অন্যান্য বেলার আগে am বসলেও Nacht স্ত্রীলিঙ্গ হওয়ায় in der Nacht বসে।',
      'Unlike other parts of the day, Nacht requires in der Nacht.',
      { choices: ['in der', 'am', 'im'] },
    ),
    makeExercise(
      'zeit-05',
      'transform',
      'কথ্য সময়ের অর্থ নির্ণয় করুন: "halb neun" মানে কয়টা?',
      'Der Termin ist um halb neun. → Uhrzeit',
      '08:30 Uhr',
      'জার্মান ভাষায় halb neun মানে নয়টার অর্ধেক ঘণ্টা বাকি, অর্থাৎ ৮:৩০।',
      'Halb neun means 30 minutes before 9:00, which is 8:30.',
      {
        choices: [
          '08:30 Uhr',
          '09:30 Uhr',
          '09:00 Uhr',
        ],
      },
    ),
    makeExercise(
      'zeit-06',
      'transform',
      'বাক্যটিকে "am Wochenende" দিয়ে শুরু করে Inversion করুন।',
      'Wir schlafen am Wochenende lange. → Start mit Am Wochenende',
      'Am Wochenende schlafen wir lange.',
      'Am Wochenende Position 1-এ এলে ক্রিয়া schlafen থাকবে Pos 2-এ এবং wir যাবে Pos 3-এ।',
      'Moving Am Wochenende to position 1 places the verb schlafen in position 2 followed by wir.',
      {
        choices: [
          'Am Wochenende schlafen wir lange.',
          'Am Wochenende wir schlafen lange.',
          'Am Wochenende lange schlafen wir.',
        ],
      },
    ),
    makeExercise(
      'zeit-07',
      'transform',
      'ভুল বাক্যটি চিহ্নিত করে শুদ্ধ রূপটি বেছে নিন।',
      'Ich bin geboren in 2000. → Korrektur',
      'Ich bin im Jahr 2000 geboren.',
      'জার্মান ভাষায় শুধু সাল অথবা im Jahr + সাল বসে, কখনোই ইংরেজির মতো in 2000 বলা যায় না।',
      'Say im Jahr 2000 or simply 2000, never in 2000.',
      {
        choices: [
          'Ich bin im Jahr 2000 geboren.',
          'Ich bin in dem 2000 geboren.',
          'Ich bin am 2000 geboren.',
        ],
      },
    ),
    makeExercise(
      'zeit-08',
      'wordOrder',
      'শব্দগুলো সাজিয়ে ঘড়ির সময়যুক্ত একটি সঠিক বাক্য তৈরি করুন।',
      'Build a sentence with clock time.',
      'Der Deutschkurs beginnt um neun Uhr.',
      'Der Deutschkurs (Pos 1) → beginnt (Pos 2) → um neun Uhr. (Ende)।',
      'Place Der Deutschkurs first, beginnt second, and um neun Uhr at the end.',
      { tokens: ['beginnt', 'neun Uhr.', 'um', 'Der Deutschkurs'] },
    ),
    makeExercise(
      'zeit-09',
      'wordOrder',
      'শব্দগুলো সাজিয়ে "von... bis..." যুক্ত বাক্য তৈরি করুন।',
      'Build a sentence with von... bis....',
      'Er arbeitet von Montag bis Freitag.',
      'Er (Pos 1) → arbeitet (Pos 2) → von Montag bis Freitag. (Ende)।',
      'Keep arbeitet in position 2, followed by von Montag bis Freitag.',
      { tokens: ['bis Freitag.', 'arbeitet', 'von Montag', 'Er'] },
    ),
    makeExercise(
      'zeit-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে সময় জানার একটি W-প্রশ্ন তৈরি করুন।',
      'Build a W-question asking for clock time.',
      'Um wie viel Uhr kommt der Bus?',
      'Um wie viel Uhr (Pos 1) → kommt (Pos 2) → der Bus? (Ende)।',
      'Put Um wie viel Uhr first, kommt second, and der Bus? at the end.',
      { tokens: ['kommt', 'der Bus?', 'Um wie viel Uhr'] },
    ),
  ],
}

const chapterTwentyFive: GrammarRule = {
  id: 'a1-kapitel-25-wechselpraepositionen',
  level: 'A1',
  chapter: 'Kapitel 25',
  category: 'Präpositionen',
  titleDe: 'Lokale Wechselpräpositionen A1 (Wo? Dativ vs. Wohin? Akkusativ)',
  titleBn: 'অধ্যায় ২৫: দ্বিমুখী প্রিপোজিশন (Wo? Dativ বনাম Wohin? Akkusativ)',
  titleEn: 'Two-Way Prepositions: Location (Wo? + Dativ) vs. Direction (Wohin? + Akkusativ)',
  formula:
    'Wo? (স্থির অবস্থান / কোনো গতি নেই) → DATIV (dem, der, dem, den) || Wohin? (গতি / গন্তব্য / এক জায়গা থেকে অন্য জায়গা) → AKKUSATIV (den, die, das, die)',
  explanationBn: `জার্মান ভাষায় ৯টি অত্যন্ত আকর্ষণীয় প্রিপোজিশন আছে যাদের **Wechselpräpositionen (দ্বিমুখী প্রিপোজিশন)** বলা হয়। এরা কখনো Dativ নেয়, আবার কখনো Akkusativ নেয়—সবকিছু নির্ভর করে বাক্যের অর্থ ও ক্রিয়ার ওপর:

**১) ৯টি দ্বিমুখী প্রিপোজিশন:**
**an** (পাশে লেগে থাকা/উল্লম্ব স্পর্শ), **auf** (ওপরে অনুভূমিক স্পর্শ), **in** (ভেতরে), **neben** (পাশে), **hinter** (পেছনে), **über** (ওপরে ফাঁকা রেখে/উপরে), **unter** (নিচে), **vor** (সামনে), **zwischen** (দুটোর মাঝে)।

**২) সোনালী নিয়ম: Wo? (Dativ) বনাম Wohin? (Akkusativ):**
• **Wo? (কোথায় আছে? — স্থির অবস্থান = DATIV):**
  – কোনো নড়াচড়া বা দিক পরিবর্তন নেই, বস্তু বা ব্যক্তি একটি নির্দিষ্ট জায়গায় স্থির আছে।
  – সাধারণ ক্রিয়া: **sein**, **wohnen**, **arbeiten**, এবং অবস্থানমূলক ক্রিয়া **stehen** (দাঁড়িয়ে থাকা), **liegen** (শুয়ে/শোয়ানো থাকা), **sitzen** (বসে থাকা), **hängen** (ঝুলন্ত থাকা)।
  – সূত্র: **Wo? + Dativ (dem, der, dem, den)**।
  – উদাহরণ: Das Buch liegt **auf dem Tisch** (der Tisch → dem Tisch)।
• **Wohin? (কোথায় যাচ্ছে/রাখছে? — গতি বা গন্তব্য = AKKUSATIV):**
  – এক স্থান থেকে অন্য স্থানে যাওয়ার গতি, দিক বা লক্ষ্য নির্দেশ করে।
  – সাধারণ ক্রিয়া: **gehen**, **fahren**, **fliegen**, এবং কার্যমূলক ক্রিয়া **stellen** (দাঁড় করিয়ে রাখা), **legen** (শুয়ে রাখা/প্লেস করা), **setzen** (বসিয়ে রাখা), **hängen** (ঝোলানো)।
  – সূত্র: **Wohin? + Akkusativ (den, die, das, die)**।
  – উদাহরণ: Ich lege das Buch **auf den Tisch** (der Tisch → den Tisch)।

**৩) জাদুকরী ক্রিয়া-জোড়া (Position vs. Aktion):**
• liegen (শুয়ে থাকা - Wo? Dat) বনাম **legen** (শুয়ে রাখা - Wohin? Akk)
• stehen (দাঁড়িয়ে থাকা - Wo? Dat) বনাম **stellen** (দাঁড় করিয়ে রাখা - Wohin? Akk)
• sitzen (বসে থাকা - Wo? Dat) বনাম **setzen** (বসিয়ে দেওয়া - Wohin? Akk)

**৪) গুরুত্বপূর্ণ সংক্ষেপ রূপ (Kontraktionen):**
• in + dem = **im** (im Zimmer, im Kino)
• in + das = **ins** (ins Kino, ins Bett)
• an + dem = **am** (am Fenster, am Bahnhof)
• an + das = **ans** (ans Fenster, ans Meer)`,
  explanationEn:
    'German has nine two-way prepositions (Wechselpräpositionen): an, auf, hinter, in, neben, über, unter, vor, and zwischen. Their case depends strictly on meaning: (1) Wo? (location / stationary position / no change of location) governs the Dative case, typically with static verbs like sein, stehen (to stand), liegen (to lie), and sitzen (to sit); (2) Wohin? (direction / movement from point A to point B / destination) governs the Accusative case, typically with action verbs like gehen, fahren, stellen (to place upright), legen (to lay flat), and setzen (to seat). Notice the essential verb pairs: liegen/legen, stehen/stellen, and sitzen/setzen. Common contractions include in dem → im, in das → ins, an dem → am, and an das → ans.',
  tables: [
    {
      title: 'Die 9 Wechselpräpositionen — Wo? (Dativ) বনাম Wohin? (Akkusativ)',
      headers: ['Präposition', 'Wo? + Dativ (স্থির অবস্থান)', 'Wohin? + Akkusativ (গতি ও গন্তব্য)'],
      rows: [
        ['in (ভেতরে)', 'im Kino (in dem Kino)', 'ins Kino (in das Kino)'],
        ['an (পাশে/গায়ে লেগে)', 'am Fenster (an dem Fenster)', 'ans Fenster (an das Fenster)'],
        ['auf (উপরে স্পর্শ করে)', 'auf dem Tisch', 'auf den Tisch'],
        ['neben (পাশে)', 'neben dem Schrank', 'neben den Schrank'],
        ['hinter (পেছনে)', 'hinter der Tür', 'hinter die Tür'],
        ['über (উপরে ফাঁকা রেখে)', 'über dem Bett', 'über das Bett'],
        ['unter (নিচে)', 'unter dem Stuhl', 'unter den Stuhl'],
        ['vor (সামনে)', 'vor dem Haus', 'vor das Haus'],
        ['zwischen (মাঝখানে)', 'zwischen den Stühlen', 'zwischen die Stühle'],
      ],
    },
    {
      title: 'Position (Dativ) বনাম Aktion (Akkusativ) ক্রিয়া-জোড়া',
      headers: ['Aktion (Wohin? + Akkusativ)', 'Position (Wo? + Dativ)', 'অর্থের পার্থক্য'],
      rows: [
        ['Ich stelle die Flasche auf den Tisch.', 'Die Flasche steht auf dem Tisch.', 'দাঁড় করিয়ে রাখা vs. দাঁড়িয়ে থাকা'],
        ['Ich lege das Buch auf das Sofa.', 'Das Buch liegt auf dem Sofa.', 'শুয়ে রাখা vs. শোয়ানো থাকা'],
        ['Ich setze das Kind auf den Stuhl.', 'Das Kind sitzt auf dem Stuhl.', 'বসিয়ে দেওয়া vs. বসে থাকা'],
        ['Ich hänge das Bild an die Wand.', 'Das Bild hängt an der Wand.', 'ঝোলানো vs. ঝুলন্ত থাকা'],
      ],
    },
    {
      title: 'চার ধরনের বাক্যে পজিশন চার্ট',
      headers: ['Satztyp', 'Pos 1', 'Pos 2', 'Pos 3 / Mitte', 'Ende'],
      rows: [
        ['Wo? (Dativ)', 'Das Buch', 'liegt', 'auf dem großen', 'Tisch.'],
        ['Wohin? (Akkusativ)', 'Ich', 'lege', 'das Buch auf den', 'Tisch.'],
        ['Ja/Nein (Wohin?)', 'Gehst', 'du', 'heute Abend noch', 'ins Kino?'],
        ['W-Frage (Wo?)', 'Wo', 'hängt', 'das neue Foto', 'im Zimmer?'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'প্রশ্ন দিয়ে পরীক্ষা করুন: আপনি কি জানতে চান "কোথায় আছে?" (Wo? → Dativ) নাকি "কোথায় যাচ্ছে/রাখছে?" (Wohin? → Akkusativ)? এটিই হলো মূল চাবিকাঠি।',
    'auf বনাম an: টেবিল বা মেঝের মতো সমতল উপরিভাগে স্পর্শ থাকলে **auf** (auf dem Tisch); আর দেয়াল, বোর্ড, জানালা বা সমুদ্রের তীরের মতো খাড়া বা কিনারে স্পর্শ থাকলে **an** (an der Wand, am Meer)।',
    'stellen বনাম stehen: stellen হলো কাজ (Akkusativ), আর stehen হলো অবস্থা (Dativ)। যেমন: Ich stelle die Tasse auf **den** Tisch (Akk) → Die Tasse steht auf **dem** Tisch (Dat)।',
    'ins ও im শর্টকাট: in das = **ins** (Wohin? - Ich gehe ins Kino); in dem = **im** (Wo? - Ich bin im Kino)।',
  ],
  examTrapsBn: [
    'Goethe A1-এর সবচেয়ে কমন ফাঁদ: "Ich gehe in dem Supermarkt." — ভুল! gehen দিয়ে চলাচল বোঝায়, তাই Wohin? + Akkusativ হবে: "Ich gehe **in den** Supermarkt" বা "Ich gehe **ins** Kino"।',
    'auf-এর পর Dativ ও Akkusativ গুলিয়ে ফেলা: "Das Buch liegt auf den Tisch." ভুল! liegen স্থির অবস্থা বোঝায়, তাই Dativ হবে: "Das Buch liegt auf **dem** Tisch."।',
    'stellen ও legen-এর সাথে Dativ ব্যবহার: ভুল: "Ich lege das Buch auf dem Sofa."। সঠিক: "Ich lege das Buch auf **das** Sofa." (কারণ legen একটি অ্যাকশন)।',
    'an die Wand বনাম an der Wand: ছবি দেয়ালে ঝোলানো হচ্ছে (Wohin?) → "an **die** Wand"; আর ছবিটি দেয়ালে ঝুলছে (Wo?) → "an **der** Wand"।',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Das Buch liegt auf dem großen Schreibtisch.',
      'দাস বুখ লিগট আউফ ডেম গ্রোসেন শ্রাইবটিশ।',
      'The book is lying on the big desk.',
      'বইটি বড় পড়ার টেবিলটার ওপর রাখা আছে।',
      'Das Buch',
      'liegt',
      'auf dem großen',
      'Schreibtisch.',
    ),
    makeExample(
      'affirmative',
      'Ich lege das Buch jetzt auf den Tisch.',
      'ইখ লেগে দাস বুখ ইয়েটস্ট আউফ ডেন টিশ।',
      'I am putting the book on the table now.',
      'আমি বইটি এখন টেবিলের ওপর রাখছি।',
      'Ich',
      'lege',
      'das Buch jetzt auf',
      'den Tisch.',
    ),
    makeExample(
      'affirmative',
      'Die Familie geht am Samstagabend zusammen ins Kino.',
      'ডি ফামিলিয়ে গেট আম জামসটাগআবেন্ট ৎসুজামেন ইনস কিনো।',
      'The family is going to the cinema together on Saturday evening.',
      'শনিবার সন্ধ্যায় পুরো পরিবার একসাথে সিনেমা দেখতে যাচ্ছে।',
      'Die Familie',
      'geht',
      'am Samstagabend zusammen',
      'ins Kino.',
    ),
    makeExample(
      'affirmative',
      'Das schöne Foto hängt schon an der Wand.',
      'দাস শ্যোনে ফোটো হেংট শোন আন ডেয়ার ভান্ট।',
      'The beautiful photo is already hanging on the wall.',
      'সুন্দর ছবিটি ইতিমধ্যে দেয়ালে ঝুলছে।',
      'Das schöne Foto',
      'hängt',
      'schon',
      'an der Wand.',
    ),
    makeExample(
      'negative',
      'Die Katze schläft heute nicht unter dem Bett.',
      'ডি কাটসে শ্লেফট হয়টে নিখট উন্টার ডেম বেট।',
      'The cat is not sleeping under the bed today.',
      'বিড়ালটি আজ খাটের নিচে ঘুমাচ্ছে না।',
      'Die Katze',
      'schläft',
      'heute nicht',
      'unter dem Bett.',
    ),
    makeExample(
      'negative',
      'Wir gehen heute Abend nicht in die Disco.',
      'ভিয়ার গেহেন হয়টে আবেন্ট নিখট ইন ডি ডিসকো।',
      'We are not going to the club tonight.',
      'আমরা আজ সন্ধ্যায় ডিসকোতে যাচ্ছি না।',
      'Wir',
      'gehen',
      'heute Abend nicht in',
      'die Disco.',
    ),
    makeExample(
      'negative',
      'Er stellt das Glas nicht neben den Laptop.',
      'এয়ার শ্টেলট দাস গ্লাস নিখট নেবেন ডেন ল্যাপটপ।',
      'He is not placing the glass next to the laptop.',
      'সে গ্লাসটি ল্যাপটপের পাশে রাখছে না।',
      'Er',
      'stellt',
      'das Glas nicht neben',
      'den Laptop.',
    ),
    makeExample(
      'negative',
      'Die Schlüssel liegen leider nicht in der Tasche.',
      'ডি শ্ল্যুসেল লিগেন লাইডার নিখট ইন ডেয়ার টাশে।',
      'Unfortunately the keys are not in the bag.',
      'দুঃখিত, চাবিগুলো ব্যাগের ভেতরে নেই।',
      'Die Schlüssel',
      'liegen',
      'leider nicht',
      'in der Tasche.',
    ),
    makeExample(
      'yesNoQuestion',
      'Gehst du heute Abend noch mit ins Kino?',
      'গেহস্ট দু হয়টে আবেন্ট নখ মিট ইনস কিনো?',
      'Are you coming along to the cinema tonight?',
      'তুমি কি আজ সন্ধ্যায় আমাদের সাথে সিনেমা দেখতে যাচ্ছো?',
      'Gehst',
      'du heute Abend noch mit',
      '',
      'ins Kino?',
    ),
    makeExample(
      'yesNoQuestion',
      'Steht das Auto schon in der Garage?',
      'শ্টেট দাস আউটো শোন ইন ডেয়ার গ্যারাশ?',
      'Is the car already standing in the garage?',
      'গাড়িটি কি ইতিমধ্যে গ্যারেজের ভেতরে রাখা আছে?',
      'Steht',
      'das Auto',
      'schon',
      'in der Garage?',
    ),
    makeExample(
      'yesNoQuestion',
      'Legst du die Zeitung bitte auf das Sofa?',
      'লেকস্ট দু ডি ৎসাইটুং বিটে আউফ দাস জোফা?',
      'Will you please put the newspaper on the sofa?',
      'তুমি কি দয়া করে পত্রিকাটি সোফার ওপর রাখবে?',
      'Legst',
      'du die Zeitung bitte',
      '',
      'auf das Sofa?',
    ),
    makeExample(
      'yesNoQuestion',
      'Sitzt dein Vater schon am Frühstückstisch?',
      'জিটস্ট ডাইন ফাটার শোন আম ফ্র্যুশ্ট্যুকষ্টিশ?',
      'Is your father already sitting at the breakfast table?',
      'তোমার বাবা কি ইতিমধ্যে নাশতার টেবিলে বসে আছেন?',
      'Sitzt',
      'dein Vater',
      'schon',
      'am Frühstückstisch?',
    ),
    makeExample(
      'wQuestion',
      'Wo liegt eigentlich meine neue Brille?',
      'ভো লিগট আইগেন্টলিখ মাইনে নয় ব্র ইলে?',
      'Where is my new pair of glasses actually lying?',
      'আমার নতুন চশমাটি আসলে কোথায় রাখা আছে?',
      'Wo',
      'liegt',
      'eigentlich meine',
      'neue Brille?',
    ),
    makeExample(
      'wQuestion',
      'Wohin fährst du am kommenden Wochenende?',
      'ভোহিন ফেয়ার্স্ট দু আম কমেনডেন ভখেনএন্ডে?',
      'Where are you driving next weekend?',
      'আগামী সপ্তাহান্তে তুমি কোথায় যাচ্ছো?',
      'Wohin',
      'fährst',
      'du am kommenden',
      'Wochenende?',
    ),
    makeExample(
      'wQuestion',
      'Warum hängst du das Bild nicht an diese Wand?',
      'ভারুম হেংসট দু দাস বিল্ট নিখট আন ডিজে ভান্ট?',
      'Why do you not hang the picture on this wall?',
      'তুমি এই দেয়ালে ছবিটি ঝোলাচ্ছো না কেন?',
      'Warum',
      'hängst',
      'du das Bild nicht an',
      'diese Wand?',
    ),
  ],
  exercises: [
    makeExercise(
      'wechsel-01',
      'fillBlank',
      'liegen ক্রিয়ার পর স্থির অবস্থান (Wo? + Dativ) অনুযায়ী সঠিক রূপ বসান।',
      'Das Buch liegt auf ___ Tisch. (der Tisch)',
      'dem',
      'liegen স্থির অবস্থান বোঝায় (Wo?), তাই auf-এর পরে Dativ বসে: auf dem Tisch।',
      'Liegen indicates a static location (Wo?), triggering the Dative: auf dem Tisch.',
      { choices: ['dem', 'den', 'das'] },
    ),
    makeExercise(
      'wechsel-02',
      'fillBlank',
      'legen ক্রিয়ার পর গতি বা গন্তব্য (Wohin? + Akkusativ) অনুযায়ী সঠিক রূপ বেছে নিন।',
      'Ich lege das Buch auf ___ Tisch. (der Tisch)',
      'den',
      'legen কোনো কিছু রাখা বা অ্যাকশন বোঝায় (Wohin?), তাই auf-এর পরে Akkusativ বসে: auf den Tisch।',
      'Legen represents a directional action (Wohin?), requiring the Accusative: auf den Tisch.',
      { choices: ['den', 'dem', 'der'] },
    ),
    makeExercise(
      'wechsel-03',
      'fillBlank',
      'in + das Kino-এর সঠিক সংক্ষিপ্ত রূপটি বসান।',
      'Wir gehen heute Abend ___ Kino. (in + das Kino)',
      'ins',
      'gehen দিয়ে গন্তব্য (Wohin?) বোঝায় এবং in + das মিলে সংক্ষেপে ins হয়।',
      'Directional movement with neuter das Kino contracts in + das to ins.',
      { choices: ['ins', 'im', 'in'] },
    ),
    makeExercise(
      'wechsel-04',
      'fillBlank',
      'in + dem Zimmer-এর সঠিক রূপটি বেছে নিন।',
      'Paul lernt ruhig ___ Zimmer. (in + das Zimmer)',
      'im',
      'lernt স্থির অবস্থান (Wo?) বোঝায়, তাই Dativ-এ in + dem মিলে সংক্ষেপে im হয়।',
      'Static location in neuter Zimmer contracts in + dem to im.',
      { choices: ['im', 'ins', 'in den'] },
    ),
    makeExercise(
      'wechsel-05',
      'transform',
      'স্থির অবস্থানের বাক্যটিকে (Dativ) অ্যাকশন বাক্যে (Akkusativ) রূপান্তর করুন।',
      'Das Glas steht auf dem Tisch. → Ich stelle ___',
      'Ich stelle das Glas auf den Tisch.',
      'stellen ক্রিয়া Akkusativ নেয়, তাই auf dem Tisch বদলে auf den Tisch হবে।',
      'Stellen expresses action toward a destination, changing Dative dem to Accusative den.',
      {
        choices: [
          'Ich stelle das Glas auf den Tisch.',
          'Ich stelle das Glas auf dem Tisch.',
          'Ich stelle das Glas auf der Tisch.',
        ],
      },
    ),
    makeExercise(
      'wechsel-06',
      'transform',
      'ভুল কারকটি চিহ্নিত করে সঠিক Akkusativ বাক্যে রূপান্তর করুন।',
      'Er geht in dem Park. → Korrektur',
      'Er geht in den Park.',
      'gehen চলাচলের গতি (Wohin?) নির্দেশ করে, তাই Akkusativ হবে: in den Park।',
      'Gehen indicates movement toward a goal (Wohin?), requiring in den Park.',
      {
        choices: [
          'Er geht in den Park.',
          'Er geht in dem Park.',
          'Er geht in der Park.',
        ],
      },
    ),
    makeExercise(
      'wechsel-07',
      'transform',
      'স্থান (auf dem Tisch) সম্পর্কে সঠিক W-প্রশ্নটি বেছে নিন।',
      'Die Tasche steht auf dem Tisch. → W-Frage',
      'Wo steht die Tasche?',
      'যেহেতু ব্যাগটি টেবিলে রাখা আছে (স্থির অবস্থান), তাই প্রশ্ন হবে Wo? দিয়ে।',
      'Because the bag is statically located on the table, ask with Wo?.',
      {
        choices: [
          'Wo steht die Tasche?',
          'Wohin steht die Tasche?',
          'Woher steht die Tasche?',
        ],
      },
    ),
    makeExercise(
      'wechsel-08',
      'wordOrder',
      'শব্দগুলো সাজিয়ে Dativ স্থির অবস্থানযুক্ত সঠিক বাক্য তৈরি করুন।',
      'Build a sentence with static location (Wo? + Dativ).',
      'Das Bild hängt an der Wand.',
      'Das Bild (Pos 1) → hängt (Pos 2) → an der Wand. (Dativ - Wo?)।',
      'Place Das Bild first, hängt second, and the Dative location an der Wand at the end.',
      { tokens: ['hängt', 'der Wand.', 'Das Bild', 'an'] },
    ),
    makeExercise(
      'wechsel-09',
      'wordOrder',
      'শব্দগুলো সাজিয়ে Akkusativ গন্তব্যযুক্ত বাক্য তৈরি করুন।',
      'Build a sentence with directional movement (Wohin? + Akkusativ).',
      'Ich hänge das Bild an die Wand.',
      'Ich (Pos 1) → hänge (Pos 2) → das Bild (Pos 3) → an die Wand. (Akkusativ - Wohin?)।',
      'Keep hänge in position 2, followed by das Bild and an die Wand at the end.',
      { tokens: ['das Bild', 'an die Wand.', 'hänge', 'Ich'] },
    ),
    makeExercise(
      'wechsel-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে Wohin-যুক্ত একটি সঠিক W-প্রশ্ন তৈরি করুন।',
      'Build a W-question asking for destination.',
      'Wohin fährst du am Wochenende?',
      'Wohin (Pos 1) → fährst (Pos 2) → du (Pos 3) → am Wochenende? (Ende)।',
      'Put Wohin first, fährst second, and du am Wochenende? at the end.',
      { tokens: ['fährst', 'Wohin', 'am Wochenende?', 'du'] },
    ),
  ],
}









export const kapitel21_25Grammar: GrammarRule[] = [
     
    chapterTwentyOne,
    chapterTwentyTwo
    //chapterTwentyThree,
    //chapterTwentyFour,
    //chapterTwentyFive
]
