import type {
  SpeakingTaskItem,
  PlanningTask,
  PresentationTopic,
  DiscussionPrompt,
  SpeakingPhrase
} from '../../../../types/modules';

// =========================================================================
// TEIL 1: GEMEINSAM ETWAS PLANEN (PlanningTask)
// Thema: Einen Krankenbesuch im Krankenhaus organisieren (৮টি বাস্তবসম্মত ধাপ)
// =========================================================================
const teil1Plan: PlanningTask = {
  id: 'sprechen_b1_l03_t1',
  level: 'B1',
  lessonNumber: 3,
  title: 'Teil 1: Krankenbesuch für einen Freund im Krankenhaus planen',
  titleBn: 'অংশ ১: হাসপাতালে চিকিৎসাধীন বন্ধুর সাথে দেখা করার পরিকল্পনা',
  situation: {
    en: 'Your good friend Stefan had a bicycle accident and is currently in the hospital. You and your partner want to organize a hospital visit together.',
    bn: 'আপনার ভালো বন্ধু স্টেফান সাইকেল দুর্ঘটনায় আহত হয়ে বর্তমানে হাসপাতালে চিকিৎসাধীন রয়েছে। আপনি এবং আপনার পার্টনার মিলে হাসপাতালে গিয়ে তার সাথে দেখা করার পরিকল্পনা করছেন।'
  },
  stepByStepGuide: [
    {
      stepTitle: {
        en: 'Step 1: Date & Visiting Hours',
        bn: 'ধাপ ১: দিন ও ভিজিটিং আওয়ার্স নির্ধারণ'
      },
      instruction: {
        en: 'Agree on a concrete weekday and coordinate with official hospital visiting hours.',
        bn: 'হাসপাতালের নির্ধারিত ভিজিটিং আওয়ার্স মাথায় রেখে নির্দিষ্ট দিন ও সময় প্রস্তাব করুন।'
      },
      starterPhrase: 'Wann wollen wir Stefan besuchen? Die Besuchszeiten sind meistens ab 15:00 Uhr.'
    },
    {
      stepTitle: {
        en: 'Step 2: Hospital Location & Ward',
        bn: 'ধাপ ২: হাসপাতাল ও ওয়ার্ডের অবস্থান'
      },
      instruction: {
        en: 'Clarify which hospital and station/room Stefan is staying in.',
        bn: 'স্টেফান কোন হাসপাতালে এবং কত নম্বর ওয়ার্ডে ভর্তি আছে তা নিশ্চিত করুন।'
      },
      starterPhrase: 'In welchem Krankenhaus liegt er genau? Liegt er im St. Josef Klinikum?'
    },
    {
      stepTitle: {
        en: 'Step 3: Group Size',
        bn: 'ধাপ ৩: দর্শকের সংখ্যা নির্ধারণ'
      },
      instruction: {
        en: 'Keep the group small so as not to exhaust the patient or disturb roommates.',
        bn: 'রোগীর বিশ্রামের ক্ষতি না করতে বা রুমমেটদের বিরক্ত না করতে দুজনের বেশি না যাওয়ার সিদ্ধান্ত নিন।'
      },
      starterPhrase: 'Sollen wir zu zweit gehen oder noch andere Freunde mitnehmen?'
    },
    {
      stepTitle: {
        en: 'Step 4: Souvenirs & Entertainment',
        bn: 'ধাপ ৪: উপহার ও বিনোদন সামগ্রী'
      },
      instruction: {
        en: 'Think of items that will help him pass the time while lying in bed.',
        bn: 'বিছানায় শুয়ে সময় কাটানোর মতো উপযোগী জিনিস (বই বা অডিওবুক) নির্বাচন করুন।'
      },
      starterPhrase: 'Was können wir ihm mitbringen, damit ihm im Bett nicht langweilig wird?'
    },
    {
      stepTitle: {
        en: 'Step 5: Budget & Joint Gift',
        bn: 'ধাপ ৫: বাজেট ও যৌথ উপহার'
      },
      instruction: {
        en: 'Split the cost for an interesting novel and a basket of fresh vitamins.',
        bn: 'একটি ভালো উপন্যাস ও তাজা ফলের ঝুড়ির খরচ নিজেদের মধ্যে সমানভাবে ভাগ করে নিন।'
      },
      starterPhrase: 'Wie viel Geld geben wir aus? Wenn wir die Kosten teilen, reichen 15 Euro pro Person.'
    },
    {
      stepTitle: {
        en: 'Step 6: Visiting Activities',
        bn: 'ধাপ ৬: সেখানে গিয়ে করণীয়'
      },
      instruction: {
        en: 'Plan to cheer him up with light conversation and accompany him to the hospital garden if permitted.',
        bn: 'হালকা গল্পগুজব করে তার মন ভালো করা এবং ডাক্তার অনুমতি দিলে বাগানে হুইলচেয়ারে নিয়ে যাওয়ার প্রস্তাব দিন।'
      },
      starterPhrase: 'Wir können mit ihm plaudern oder bei gutem Wetter in den Klinikgarten gehen.'
    },
    {
      stepTitle: {
        en: 'Step 7: Objection & Counter-proposal',
        bn: 'ধাপ ৭: দ্বিমত পোষণ ও বিকল্প প্রস্তাব'
      },
      instruction: {
        en: 'Object to bringing potted flowers due to hospital hygiene regulations and propose an audiobook instead.',
        bn: 'হাসপাতালের হাইজিন নিয়মের কারণে টবের ফুল নিষিদ্ধ থাকায় আপত্তি জানিয়ে অডিওবুকের বিকল্প দিন।'
      },
      starterPhrase: 'Topfpflanzen sind wegen Bakterien im Krankenhaus verboten. Wäre ein Hörbuch nicht viel praktischer?'
    },
    {
      stepTitle: {
        en: 'Step 8: Final Agreement & Meeting Point',
        bn: 'ধাপ ৮: একমত হওয়া ও দায়িত্ব বণ্টন'
      },
      instruction: {
        en: 'Agree on the exact meeting spot in front of the hospital entrance and assign shopping tasks.',
        bn: 'হাসপাতালের প্রধান গেটের সামনে সাক্ষাতের সময় নির্ধারণ করুন এবং কেনাকাটার দায়িত্ব ভাগ করে নিন।'
      },
      starterPhrase: 'Abgemacht! Treffen wir uns direkt am Haupteingang um 15:45 Uhr?'
    }
  ],
  mustInclude: [
    {
      en: 'Mention the hospital visiting hours explicitly (e.g., Wednesday at 4:00 PM).',
      bn: 'হাসপাতালের ভিজিটিং আওয়ার্স স্পষ্ট উল্লেখ করুন (যেমন: বুধবার বিকেল ৪:০০ টায়)।'
    },
    {
      en: 'Formulate an objection regarding hospital rules (hygiene restrictions for plants).',
      bn: 'হাসপাতালের নিয়মের কথা উল্লেখ করে ফুলের ওপর আপত্তি জানিয়ে বিকল্প দিন।'
    },
    {
      en: 'Fix the exact meeting location at the hospital entrance and divide tasks.',
      bn: 'হাসপাতালের প্রধান প্রবেশদ্বারে দেখা করার সময় ঠিক করে দায়িত্ব ভাগ করুন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not suggest visiting with a large group of 10 people, which violates hospital quiet hours.',
      bn: 'হাসপাতালের নিয়ম ভেঙে একসাথে ১০ জন যাওয়ার মতো অবাস্তব প্রস্তাব দেবেন না।'
    },
    {
      en: 'Do not forget to confirm the patient’s exact hospital room number.',
      bn: 'রোগীর সঠিক রুম নম্বর ও ওয়ার্ডের তথ্য আলোচনা করতে ভুলে যাবেন না।'
    }
  ],
  steps: [
    // ১. Wann?
    {
      id: 'step_1_time',
      title: {
        en: '1. Date & Time (Wann?)',
        bn: '১. সাক্ষাতের দিন ও সময়'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Hallo Lisa, hast du gehört, dass Stefan einen Fahrradunfall hatte und im Krankenhaus liegt? Wir sollten ihn unbedingt besuchen. Was hältst du von Mittwochnachmittag?',
          pronunciationBn: 'হালো লিজা, হাস্ট দু গেহ্যোয়ার্ট, ডাস শ্টেফান আইনেন ফাররাট-উনফাল হাটে উন্ট ইম ক্রাঙ্কেনহাউস লিক্ট? ভিয়ার জল্টেন ইন উনবেডিঙ্কট বেজুখেন। ভাস হেল্টস্ট দু ফন মিটভখ-নাখমিটাক?',
          en: 'Hello Lisa, did you hear that Stefan had a bicycle accident and is in the hospital? We definitely should visit him. What do you think about Wednesday afternoon?',
          bn: 'হ্যালো লিজা, তুমি কি শুনেছ যে স্টেফান সাইকেল দুর্ঘটনায় আহত হয়ে হাসপাতালে ভর্তি হয়েছে? আমাদের অবশ্যই তার সাথে দেখা করতে যাওয়া উচিত। বুধবার বিকেলে গেলে তোমার কেমন হয়?'
        },
        {
          speaker: 'Speaker B',
          german: 'Grüß dich! Ja, das hat mich sehr erschreckt. Mittwochnachmittag passt mir ausgezeichnet, denn die regulären Besuchszeiten im Krankenhaus beginnen ab 15:00 Uhr. Wollen wir um 16:00 Uhr dort sein?',
          pronunciationBn: 'গ্র্যূস ডিশ! ইয়া, ডাস হাট মিশ সেয়ার এয়ারশ্রেখট। মিটভখ-নাখমিটাক পাস্ট মিয়ার আউসগেৎসায়খনেট, ডেন ডি রেগুল্যারেন বেজুখস-সাইটেন ইম ক্রাঙ্কেনহাউস বেগিনেন আব ফ্যুনফটসেন উয়ার। ভলেন ভিয়ার উম জেশৎসেন্ট উয়ার ডর্ট জাইন?',
          en: 'Greetings! Yes, that shocked me very much. Wednesday afternoon suits me excellently because regular visiting hours at the hospital start from 3:00 PM. Shall we be there at 4:00 PM?',
          bn: 'শুভেচ্ছা! হ্যাঁ, খবরটা শুনে আমি খুব আঁতকে উঠেছিলাম। বুধবার বিকেল আমার জন্য খুব সুবিধাজনক, কারণ হাসপাতালে সাধারণ সাক্ষাতের সময় শুরু হয় বিকেল ৩টা থেকে। আমরা কি ৪টায় সেখানে পৌঁছাব?'
        }
      ]
    },

    // ২. Wo?
    {
      id: 'step_2_location',
      title: {
        en: '2. Hospital & Room (Wo?)',
        bn: '২. হাসপাতালের অবস্থান ও ওয়ার্ড'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Genau um 16:00 Uhr ist perfekt. Weißt du eigentlich genau, in welchem Krankenhaus er liegt? Ist er im städtischen Klinikum oder im St. Josef Hospital?',
          pronunciationBn: 'গেনাউ উম জেশৎসেন্ট উয়ার ইস্ট পেয়ারফেক্ট। ভাইসট দু আইগেন্টলিশ গেনাউ, ইন ভেলশেম ক্রাঙ্কেনহাউস এয়ার লিক্ট? ইস্ট এয়ার ইম শ্টেটিশেন ক্লিনিকুম ওডার ইম সাংক্ট ইয়োজেফ হসপিসাল?',
          en: 'Exactly at 4:00 PM is perfect. Do you actually know exactly which hospital he is in? Is he in the municipal clinic or at St. Josef Hospital?',
          bn: 'ঠিক বিকেল ৪টা একদম পারফেক্ট। তুমি কি নির্দিষ্টভাবে জানো ও কোন হাসপাতালে ভর্তি আছে? ও কি সিটি ক্লিনিকে নাকি সেন্ট জোসেফ হাসপাতালে?'
        },
        {
          speaker: 'Speaker B',
          german: 'Er liegt im St. Josef Hospital auf Station 3, Zimmer 214. Seine Schwester hat mir vorhin eine Nachricht geschickt und meinte, dass er sich schon sehr langweilt.',
          pronunciationBn: 'এয়ার লিক্ট ইম সাংক্ট ইয়োজেফ হসপিসাল আউফ শ্টাটসিওন ড্রাই, সিমার ৎস্ভাইহুন্ডার্ট-ফিয়ারৎসেন্ট। জাইনে শ্ভেস্টার হাট মিয়ার ফোরহিন আইনে নাখ্রিশ্ট গেশিক্ট উন্ট মাইনটে, ডাস এয়ার জিশ শোন সেয়ার লাঙভাইল্ট।',
          en: 'He is in St. Josef Hospital on ward 3, room 214. His sister sent me a message earlier saying that he is already getting very bored.',
          bn: 'ও সেন্ট জোসেফ হাসপাতালের ৩ নম্বর ওয়ার্ডের ২১৪ নম্বর রুমে আছে। একটু আগে ওর বোন আমাকে মেসেজ দিয়ে জানাল যে ও বিছানায় শুয়ে শুয়ে খুব একঘেয়েমি বোধ করছে।'
        }
      ]
    },

    // ৩. Wer?
    {
      id: 'step_3_guests',
      title: {
        en: '3. Group Size (Wer?)',
        bn: '৩. দর্শকের সংখ্যা'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Der Arme! Sollen wir noch andere Freunde aus unserem Sprachkurs fragen, ob sie mitkommen wollen, oder lieber nur zu zweit hingehen?',
          pronunciationBn: 'ডেয়ার আর্মে! জলেন ভিয়ার নখ আন্ডেরে ফ্রয়ন্ডে আউস উনজারেম শ্প্রাখকুর্স ফ্রাগেন, অপ জি মিটকমেেন ভলেন, ওডার লিবার নুর সু ৎস্ভাইট হিনগেহেন?',
          en: 'Poor guy! Should we ask other friends from our language course if they want to come along, or rather go just the two of us?',
          bn: 'বেচারা! আমাদের ভাষা ক্লাসের অন্য বন্ধুদের কি জিজ্ঞেস করব সাথে যেতে চায় কি না, নাকি আমরা শুধু দুজন যাওয়াই ভালো হবে?'
        },
        {
          speaker: 'Speaker B',
          german: 'Ich denke, wir sollten nur zu zweit gehen. Wenn zu viele Leute am Krankenbett stehen, wird es für Stefan zu anstrengend und die Zimmernachbarn könnten sich gestört fühlen.',
          pronunciationBn: 'ইশ ডেঙ্কে, ভিয়ার জল্টেন নুর সু ৎস্ভাইট গেহেন। ভেন সু ফিলে লয়টে আম ক্রাঙ্কেনবেট শ্টেহেন, ভির্ড এস ফ্যুয়ার শ্টেফান সু আনশ্ট্রেঙ্গেন্ড উন্ট ডি সিমারনাখবার্ন ক্যোনটেন জিশ গেশ্ট্যোয়ার্ট ফ্যুহলেন।',
          en: 'I think we should go just the two of us. If too many people stand around the hospital bed, it will be too exhausting for Stefan and the roommates might feel disturbed.',
          bn: 'আমার মনে হয় আমাদের দুজনের যাওয়াই উচিত। রোগীর বিছানার চারপাশে বেশি মানুষ জড়ো হলে স্টেফানের জন্য ক্লান্তি লাগবে এবং পাশের রোগীরাও বিরক্ত হতে পারেন।'
        }
      ]
    },

    // ৪. Was mitbringen?
    {
      id: 'step_4_gift',
      title: {
        en: '4. Souvenirs & Gifts (Was mitbringen?)',
        bn: '৪. উপহার ও প্রয়োজনীয় জিনিস'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Da hast du völlig recht. Was bringen wir ihm mit? Er kann wegen seines verletzten Beins kaum aufstehen, deshalb braucht er Unterhaltung.',
          pronunciationBn: 'ডা হাস্ট দু ফ্যোয়লিশ রেশ্ট। ভাস ব্রিঙেন ভিয়ার ইম মিট? এয়ার কান ভেগেন জাইনেস ফেয়ারলেৎসটেন বাইনস কাম আউফস্টেহেন, ডেসহাল্প ব্রাউখ্ট এয়ার উন্টারহালটুং।',
          en: 'You are completely right. What shall we bring him? He can hardly stand up because of his injured leg, so he needs entertainment.',
          bn: 'তুমি একদম ঠিক বলেছ। আমরা ওর জন্য কী নিয়ে যাব? পায়ে আঘাতের কারণে ও বিছানা ছেড়ে উঠতে পারছে না, তাই ওর কিছু বিনোদনের খোরাক দরকার।'
        },
        {
          speaker: 'Speaker B',
          german: 'Wir könnten ihm einen spannenden Kriminalroman und einen Korb mit frischen Früchten wie Weintrauben, Äpfeln und Orangen zusammenstellen.',
          pronunciationBn: 'ভিয়ার ক্যোনটেন ইম আইনেন শ্পানেনডেন ক্রিমিনাল-রোমান উন্ট আইনেন কোর্প মিট ফ্রিশেন ফ্র্যূখটেন ভি ভাইনট্রাউবেন, এপফেলন উন্ট ওরানঝেন সুসামেন-শ্টেলেন।',
          en: 'We could put together an exciting detective novel and a basket of fresh fruits such as grapes, apples, and oranges for him.',
          bn: 'আমরা ওর জন্য একটি রোমাঞ্চকর থ্রিলার উপন্যাস এবং আঙুর, আপেল ও কমলার মতো তাজা ফলের একটি ঝুড়ি বানিয়ে নিতে পারি।'
        }
      ]
    },

    // ৫. Kosten / Geschenk?
    {
      id: 'step_5_budget',
      title: {
        en: '5. Budget & Cost Sharing (Kosten)',
        bn: '৫. বাজেট ও খরচের হিসাব'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Gute Idee! Vitamine tun ihm jetzt bestimmt gut. Was wird das ungefähr kosten? Das Buch kostet etwa 15 Euro und das Obst vielleicht 10 Euro.',
          pronunciationBn: 'গুটে ইডে! ভিটামিন্যে টুন ইম ইয়েৎসট বেশ্টিম্ট গুট। ভাস ভির্ড ডাস উনগেফেয়ার কস্টেন? ডাস বুখ কস্টেট এটভা ফ্যুনফটসেন অয়রো উন্ট ডাস ওপ্সট ফিল্লাইশ্ট সেন অয়রো।',
          en: 'Good idea! Vitamins will definitely do him good now. How much will that cost roughly? The book costs about 15 euros and the fruit maybe 10 euros.',
          bn: 'দারুণ আইডিয়া! ভিটামিন এখন ওর শরীরে খুব কাজে দেবে। এতে মোটামুটি কত খরচ হবে? বইটির দাম প্রায় ১৫ ইউরো এবং ফলের দাম হয়তো ১০ ইউরো হবে।'
        },
        {
          speaker: 'Speaker B',
          german: 'Das macht zusammen rund 25 Euro. Wenn wir die Kosten teilen, zahlt jeder von uns nur etwa 12 bis 13 Euro. Das ist absolut fair und preiswert.',
          pronunciationBn: 'ডাস মাখট সুসামেন রুন্ড ফ্যুনফ-উন্ট-ৎস্ভানৎসিশ অয়রো। ভেন ভিয়ার ডি কস্টেন টাইলেন, সাল্ট ইয়েডার ফন উনস নুর এটভা ৎস্ভ্যোলফ বিস ড্রাইটসেন অয়রো। ডাস ইস্ট আবজোলুট ফেয়ার উন্ট প্রাইসভেয়ার্ট।',
          en: 'That makes around 25 euros in total. If we split the costs, each of us pays only about 12 to 13 euros. That is completely fair and affordable.',
          bn: 'সব মিলিয়ে প্রায় ২৫ ইউরোর মতো হয়। আমরা খরচ ভাগ করে নিলে জনপ্রতি মাত্র ১২ থেকে ১৩ ইউরো পড়বে। এটা খুবই যুক্তিসঙ্গত ও সাশ্রয়ী।'
        }
      ]
    },

    // ৬. Programm?
    {
      id: 'step_6_program',
      title: {
        en: '6. Program at the Hospital (Programm)',
        bn: '৬. হাসপাতালে গিয়ে কার্যক্রম'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Was machen wir während des Besuchs? Wir sollten etwa eine Stunde bleiben, um ihn aufzumuntern und Neuigkeiten aus dem Sprachkurs zu erzählen.',
          pronunciationBn: 'ভাস মাখেন ভিয়ার ভেরেন্ট ডেস বেজুখস? ভিয়ার জল্টেন এটভা আইনে শ্টুন্ডে ব্লাইবেন, উম ইন আউফসু-মুন্টার্ন উন্ট নয়ইশকাইটেন আউস ডেম শ্প্রাখকুর্স সু এয়ারৎসেলেন।',
          en: 'What will we do during the visit? We should stay for about an hour to cheer him up and share news from our language class.',
          bn: 'সাক্ষাতের সময় আমরা কী করব? আমাদের প্রায় এক ঘণ্টার মতো থাকা উচিত যাতে ওর মন ভালো করা যায় এবং ভাষা কোর্সের মজার সব খবর শেয়ার করা যায়।'
        }
      ]
    },

    // ৭. Einwand / Widerspruch
    {
      id: 'step_7_objection',
      title: {
        en: '7. Objection & Counter-proposal (Einwand)',
        bn: '৭. আপত্তি ও বিকল্প প্রস্তাব'
      },
      dialogue: [
        {
          speaker: 'Speaker B',
          german: 'Ich hatte ursprünglich überlegt, ihm eine schöne Zimmerpflanze mitzubringen. Aber Topfpflanzen mit Erde sind wegen Bakterien auf der Krankenstation streng verboten! Wäre ein unterhaltsames Kartenspiel nicht viel besser?',
          pronunciationBn: 'ইশ হাটে উয়ারশ্প্রুঙ্কলিশ উ্যবারলেক্ট, ইম আইনে শ্যোনে সিমারপফলানৎসে মিটসু-ব্রিঙেন। আবার টপফ-পফলানৎসেন মিট এয়ার্ডে জিন্ট ভেগেন বাকটেরিয়েন আউফ ডিয়ার ক্রাঙ্কেনশ্টাটসিওন শ্ট্রেঙ্ক ফেয়ারবোটেন! ভেয়ারে আইন উন্টারহাল্টজ়ামেস কার্টেনশ্পিল নিশ্ট ফিল বেসার?',
          en: 'I had originally considered bringing him a nice potted plant. But potted plants with soil are strictly forbidden on hospital wards due to bacteria! Wouldn’t an entertaining card game be much better?',
          bn: 'আমি প্রথমে ভেবেছিলাম ওর জন্য টবের একটি সুন্দর ইনডোর গাছ নিয়ে যাব। কিন্তু মাটির টবের গাছ জীবাণুর সংক্রমণের কারণে হাসপাতালের ওয়ার্ডে কঠোরভাবে নিষিদ্ধ! একটা মজার তাস বা কার্ড গেম কি অনেক বেশি উপযোগী হবে না?'
        }
      ]
    },

    // ৮. Einigung & Aufgaben verteilen
    {
      id: 'step_8_agreement',
      title: {
        en: '8. Agreement & Task Division (Einigung)',
        bn: '৮. চূড়ান্ত সিদ্ধান্ত ও দায়িত্ব বণ্টন'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Ein Kartenspiel ist eine geniale Idee, damit können wir direkt am Bett eine Runde spielen! Fassen wir zusammen: Ich kaufe das Buch und besorge das Kartenspiel.',
          pronunciationBn: 'আইন কার্টেনশ্পিল ইস্ট আইনে গেনিয়ালে ইডে, ডামিট ক্যোনেন ভিয়ার ডিরেক্ট আম বেট আইনে রুন্ডে শ্পিলেন! ফাসেন ভিয়ার সুসামেন: ইশ কাউফে ডাস বুখ উন্ট বেজরগে ডাস কার্টেনশ্পিল।',
          en: 'A card game is a brilliant idea; that way we can play a round right at his bedside! Let’s summarize: I will buy the book and get the card game.',
          bn: 'কার্ড গেম দারুণ একটি আইডিয়া, এতে আমরা বিছানার পাশে বসেই এক রাউন্ড খেলতে পারব! তাহলে সংক্ষেপে চূড়ান্ত করি: আমি বইটি কিনব এবং কার্ড গেমের ব্যবস্থা করব।'
        },
        {
          speaker: 'Speaker B',
          german: 'Einverstanden! Und ich besorge den frischen Obstkorb und bringe eine schöne Genesungskarte mit, auf der wir beide unterschreiben. Treffen wir uns Mittwoch um 15:45 Uhr direkt am Haupteingang?',
          pronunciationBn: 'আইনফেয়ারশ্টানডেন! উন্ট ইশ বেজরগে ডেন ফ্রিশেন ওপ্সটকোর্ব উন্ট ব্রিঙে আইনে শ্যোনে গেনিজুংস-কার্টে মিট, আউফ ডিয়ার ভিয়ার বাইডে উন্টারশ্রাইবেন। ট্রেফেন ভিয়ার উনস মিটভখ উম ফ্যুনফটসেন উয়ার ফ্যুনফ-উন্ট-ফিয়ারৎসিশ ডিরেক্ট আম হাউপ্ট-আইনগাং?',
          en: 'Agreed! And I will get the fresh fruit basket and bring a nice get-well card that we both sign. Shall we meet Wednesday at 3:45 PM right at the main entrance?',
          bn: 'একমত! আর আমি তাজা ফলের ঝুড়ি কিনে আনব এবং একটি সুন্দর দ্রুত আরোগ্য কামনার কার্ড আনব যেখানে আমরা দুজন স্বাক্ষর করব। বুধবার বিকেল ৩টা ৪৫ মিনিটে প্রধান প্রবেশদ্বারের সামনে দেখা হচ্ছে তাহলে?'
        },
        {
          speaker: 'Speaker A',
          german: 'Abgemacht, Mittwoch um Viertel vor vier am Eingang. Stefan wird sich riesig über unseren Besuch freuen!',
          pronunciationBn: 'আবগেমাখট, মিটভখ উম ফিয়ারটেল ফোর ফিয়ার আম আইনগাং। শ্টেফান ভির্ড জিশ রিজিশ উ্যবার উনজারেন বেজুখ ফ্রয়েন!',
          en: 'Deal, Wednesday at quarter to four at the entrance. Stefan will be thrilled about our visit!',
          bn: 'পাকা কথা, বুধবার পৌনে চারটায় হাসপাতালের গেটে। স্টেফান আমাদের দেখে অসম্ভব খুশি হবে!'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 2: EIN THEMA PRÄSENTIEREN (PresentationTopic)
// Thema: Braucht man heute noch ein eigenes Auto? (৫টি স্লাইডে ১০টি মাইক্রো-পয়েন্ট)
// =========================================================================
const teil2Presentation: PresentationTopic = {
  id: 'sprechen_b1_l03_t2',
  level: 'B1',
  lessonNumber: 3,
  title: 'Teil 2: Braucht man heute noch ein eigenes Auto?',
  titleBn: 'অংশ ২: বর্তমানে কি এখনও নিজস্ব গাড়ির প্রয়োজন আছে?',
  mustInclude: [
    {
      en: 'Introduce the presentation topic clearly and explain all structural parts.',
      bn: 'প্রেজেন্টেশনের বিষয় স্পষ্টভাবে উপস্থাপন করে ৪টি কাঠামোগত অংশ বুঝিয়ে বলুন।'
    },
    {
      en: 'Describe personal experience with public transit, cycling, and car usage.',
      bn: 'গণপরিবহন, সাইকেল চালানো এবং গাড়ি ব্যবহারের ব্যক্তিগত অভিজ্ঞতা তুলে ধরুন।'
    },
    {
      en: 'Contrast the situation in Bangladesh: traffic jam in cities vs. transport gaps in rural areas.',
      bn: 'বাংলাদেশের প্রেক্ষাপট তুলে ধরুন: শহরের ভয়াবহ যানজট বনাম গ্রামের পরিবহন ব্যবস্থার সীমাবদ্ধতা।'
    },
    {
      en: 'Weigh advantages and disadvantages (costs, flexibility, ecology) and express a clear opinion.',
      bn: 'সুবিধা ও অসুবিধা (খরচ, স্বাধীনতা, পরিবেশ) পর্যালোচনা করে নিজস্ব সুস্পষ্ট অভিমতের পক্ষে যুক্তি দিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not speak too generally; use specific B1 connectors like "einerseits... andererseits" and "obwohl".',
      bn: 'ভাসা ভাসা বক্তব্য না দিয়ে "einerseits... andererseits" বা "obwohl"-এর মতো উপযুক্ত সংযোগমূলক ব্যাকরণ ব্যবহার করুন।'
    },
    {
      en: 'Do not forget to announce slide transitions clearly to guide the examiners.',
      bn: 'পরীক্ষকদের সুবিধার্থে প্রতি স্লাইড পরিবর্তনের সময় স্পষ্ট ট্রানজিশন বাক্য ব্যবহার করুন।'
    }
  ],
  slides: [
    // Folie 1: Einleitung & Struktur (পয়েন্ট ১ ও ২)
    {
      number: 1,
      title: {
        en: 'Folie 1: Introduction and Presentation Outline',
        bn: 'স্লাইড ১: ভূমিকা ও প্রেজেন্টেশনের রূপরেখা'
      },
      sentences: [
        {
          german: 'Guten Tag, sehr geehrte Damen und Herren. Das Thema meiner heutigen Präsentation lautet: „Braucht man heute noch ein eigenes Auto?“. In Zeiten von Klimawandel, steigenden Benzinpreisen und modernen Mobilitätskonzepten ist diese Frage von großer Aktualität.',
          pronunciationBn: 'গুটেন তাক, সেয়ার গেএয়ার্টে ডামেন উন্ট হেরেন। ডাস টেমা মাইনার হয়টিগেন প্রেজেন্টাটসিয়ন লাউটেট: „ব্রাউখ্ট মান হয়টে নখ আইন আইগেনেস আউটো?“. ইন সাইটেন ফন ক্লিমাভানডেল, শ্টাইগেন্দেন বেনসিনপ্রাইসেন উন্ট মডার্নেন মোবিলিটেটস-কনসেপ্টেন ইস্ট ডিজ়ে ফ্রাগে ফন গ্রোসার আকতুয়ালিটেট।',
          en: 'Good day, ladies and gentlemen. The topic of my presentation today is: "Does one still need an own car today?". In times of climate change, rising fuel prices, and modern mobility concepts, this question is of great relevance.',
          bn: 'শুভ দিন, উপস্থিত সুধীবৃন্দ। আজকে আমার প্রেজেন্টেশনের বিষয় হলো: „বর্তমানে কি নিজের একটি গাড়ি থাকা সত্যিই প্রয়োজন?“। জলবায়ু পরিবর্তন, জ্বালানির ঊর্ধ্বমূল্য এবং আধুনিক যোগাযোগ ব্যবস্থার এই যুগে প্রশ্নটি অত্যন্ত সময়োপযোগী।'
        },
        {
          german: 'Meine Präsentation gliedert sich in folgende Teile: Zuerst berichte ich von meinen eigenen Erfahrungen. Danach stelle ich die Situation in meinem Heimatland Bangladesch vor. Anschließend diskutiere ich die Vor- und Nachteile und schließe mit meiner persönlichen Meinung ab.',
          pronunciationBn: 'মাইনে প্রেজেন্টাটসিয়ন গ্লিডার্ট জিশ ইন ফলগেন্দে টাইলে: সুয়ের্স্ট বেরিশটে ইশ ফন মাইনেন আইগেনেন এয়ারফারুঙেন। ডানাখ শ্টেলে ইশ ডি জিটুয়াটসিওন ইন মাইনেম হাইমাটলান্ড বাংলাদেশ ফোর। আনশ্লিসেন্ট ডিসকুটিয়ারে ইশ ডি ফোর- উন্ট নাখটাইলে উন্ট শ্লিসে মিট মাইনার পেয়ারজ্যোনলিশেন মাইনুং আব।',
          en: 'My presentation is divided into the following parts: First, I report on my own experiences. Then I present the situation in my home country Bangladesh. Afterwards, I discuss the pros and cons and conclude with my personal opinion.',
          bn: 'আমার বক্তব্যটি নিচের অংশগুলোতে বিভক্ত: প্রথমে আমি আমার নিজস্ব অভিজ্ঞতার কথা বলব। তারপর আমার মাতৃভূমি বাংলাদেশের চিত্র তুলে ধরব। এরপর সুবিধা ও অসুবিধা আলোচনা করে নিজস্ব মতামত দিয়ে বক্তব্য সমাপ্ত করব।'
        }
      ]
    },

    // Folie 2: Eigene Erfahrungen (পয়েন্ট ৩ ও ৪)
    {
      number: 2,
      title: {
        en: 'Folie 2: Personal Experiences (Past & Present)',
        bn: 'স্লাইড ২: ব্যক্তিগত অভিজ্ঞতা (অতীত ও বর্তমান)'
      },
      sentences: [
        {
          german: 'Früher in meiner Jugend hatte niemand in meiner Familie ein Auto; wir haben alle alltäglichen Wege zu Fuß, mit dem Fahrrad oder mit lokalen Bussen erledigt, was zwar etwas länger dauerte, aber sehr kostengünstig war.',
          pronunciationBn: 'ফ্র্যূহার ইন মাইনার ইয়ুগেন্ড হাটে নিমান্ড ইন মাইনার ফামিলিয়ে আইন আউটো; ভিয়ার হাব্বেন আলে আলটেগলিশেন ভেগে সু ফুস, মিট ডেম ফাররাট ওডার মিট লোকালেন বুসেন এয়ারলেডিক্ট, ভাস স্ভার এটভাস লেঙ্গার ডাউয়ার্টে, আবার সেয়ার কস্টেন-গ্যুনস্টিশ ভার।',
          en: 'Earlier in my youth, no one in my family had a car; we completed all daily journeys on foot, by bicycle, or with local buses, which took a bit longer, but was very cost-effective.',
          bn: 'আমার কৈশোরে পরিবারের কারো ব্যক্তিগত গাড়ি ছিল না; আমরা প্রতিদিনের যাতায়াত পায়ে হেঁটে, সাইকেলে কিংবা লোকাল বাসে করতাম, যাতে সময় একটু বেশি লাগলেও খরচ অনেক কম হতো।'
        },
        {
          german: 'Heute lebe ich in einer deutschen Großstadt und besitze bewusst kein eigenes Fahrzeug, weil ich mit U-Bahn, Straßenbahn und gelegentlichem Carsharing alle Ziele schnell und flexibel erreiche.',
          pronunciationBn: 'হয়টে লেবে ইশ ইন আইনেম ডয়চেন গ্রোসশ্টাডট উন্ট বেজিটসে বেভুস্ট কাইন আইগেনেস ফারৎসয়গ, ভাইল ইশ মিট উ-বান, শ্ট্রাসেনবান উন্ট গেলেগেন্টলিশেম কারশেয়ারিং আলে সিলে শ্নেল উন্ট ফ্লেক্সিবল এয়াররাইখে।',
          en: 'Today I live in a German major city and consciously own no personal vehicle, because I reach all destinations quickly and flexibly by subway, tram, and occasional car sharing.',
          bn: 'বর্তমানে আমি জার্মানির একটি বড় শহরে বাস করি এবং সচেতনভাবেই কোনো গাড়ি রাখিনি, কারণ পাতালরেল, ট্রাম এবং মাঝে মাঝে কার-শেয়ারিং ব্যবহার করেই খুব দ্রুত যেকোনো স্থানে পৌঁছানো সম্ভব।'
        }
      ]
    },

    // Folie 3: Situation in Bangladesch (পয়েন্ট ৫ ও ৬: শহর বনাম গ্রাম)
    {
      number: 3,
      title: {
        en: 'Folie 3: Situation in Bangladesh (City vs Village)',
        bn: 'স্লাইড ৩: বাংলাদেশের বাস্তবতা (শহর বনাম গ্রাম)'
      },
      sentences: [
        {
          german: 'In der Hauptstadt Dhaka gilt ein eigenes Auto oft als Statussymbol, allerdings verbringt man wegen der extremen Verkehrsstaus und des chaotischen Verkehrs täglich viele Stunden festsitzend auf den Straßen.',
          pronunciationBn: 'ইন ডিয়ার হাউপ্টশ্টাডট ঢাকা গিল্ট আইন আইগেনেস আউটো অফ্ট আলস স্টাটুস-সিম্বল, আলারডিংস ফেয়ারব্রিংট মান ভেগেন ডিয়ার এক্সট্রেমেন ফেয়ারকেয়ার্স-শ্টাউস উন্ট ডেস কাওটিশেন ফেয়ারকেয়ার্স টেগলিশ ফিলে শ্টুন্ডেন ফেস্টসিৎসেন্ড আউফ ডেন শ্ট্রাসেন।',
          en: 'In the capital city Dhaka, owning a car is often seen as a status symbol; however, due to extreme traffic jams and chaotic traffic, one spends hours daily stuck on the roads.',
          bn: 'রাজধানী ঢাকায় নিজের গাড়ি থাকাকে মর্যাদার প্রতীক মনে করা হলেও তীব্র যানজট ও বিশৃঙ্খল ট্রাফিকের কারণে মানুষকে ঘণ্টার পর ঘণ্টা রাস্তায় আটকে থাকতে হয়।'
        },
        {
          german: 'In den ländlichen Dörfern Bangladeschs hingegen besitzen nur sehr wohlhabende Menschen ein Auto; die Mehrheit nutzt Motorräder, Rikschas oder dreirädrige CNG-Taxis für Fahrten zum nächsten Markt.',
          pronunciationBn: 'ইন ডেন লেন্টলিশেন ড্যোয়ার্ফার্ন বাংলাদেশস হিনগেগেন বেজিটসেন নুর সেয়ার ভোলহাবেন্ডে মেনশেন আইন আউটো; ডি মেয়ারহাইট নুটৎসট মোটর-রেডার, রিকশাজ ওডার ড্রাইরেড্রিগে সিএনজি-টাক্সিজ ফ্যুয়ার ফার্টেন সুম নেশ্সতেন মার্কট।',
          en: 'In the rural villages of Bangladesh, on the other hand, only very wealthy people own a car; the majority uses motorcycles, rickshaws, or three-wheeled CNG taxis for trips to the nearest market.',
          bn: 'অন্যদিকে বাংলাদেশের গ্রামাঞ্চলে কেবল বিত্তশালী ব্যক্তিদেরই নিজস্ব গাড়ি থাকে; সাধারণ মানুষ পাশের বাজারে যাওয়ার জন্য মোটরসাইকেল, রিকশা বা তিন চাকার সিএনজিচালিত অটোরিকশা ব্যবহার করে।'
        }
      ]
    },

    // Folie 4: Vor- und Nachteile & Eigene Meinung (পয়েন্ট ৭, ৮ ও ৯)
    {
      number: 4,
      title: {
        en: 'Folie 4: Pros, Cons and Personal Opinion',
        bn: 'স্লাইড ৪: সুবিধা-অসুবিধা ও নিজস্ব অভিমত'
      },
      sentences: [
        {
          german: 'Der größte Vorteil eines eigenen Autos ist die uneingeschränkte Unabhängigkeit von Fahrplänen sowie der bequeme Transport von schwerem Gepäck und Einkäufen.',
          pronunciationBn: 'ডেয়ার গ্র্যোয়েস্টে ফোরটাইল আইনেস আইগেনেন আউটোস ইস্ট ডি উন-আইনগেশ্রেঙ্কটে উনআবহেঙ্গিশকাইট ফন ফারপ্লেনেন জভি ডেয়ার বেকভেমে ট্রান্সপোর্ট ফন শ্ভেরেমে গেপেক উন্ট আইনকাউফেন।',
          en: 'The biggest advantage of owning a car is complete independence from timetables as well as convenient transport of heavy luggage and groceries.',
          bn: 'ব্যক্তিগত গাড়ির সবচেয়ে বড় সুবিধা হলো বাসের সময়সূচির ওপর নির্ভরশীল না হওয়া এবং ভারী মালামাল ও কেনাকাটার ব্যাগ সহজে বহন করতে পারা।'
        },
        {
          german: 'Schwerwiegende Nachteile sind jedoch die enormen finanziellen Belastungen durch Anschaffung, Benzin, Reparaturen und Parkgebühren sowie die Umweltverschmutzung durch CO2-Emissionen.',
          pronunciationBn: 'শ্ভের-ভিগেন্দে নাখটাইলে জিন্ট ইয়েডখ ডি এনোর্মে ফিনান্সিইলেন বেলাস্টুঙেন ডুর্খ আনশাফুং, বেনসিন, রেপারাটুরেন উন্ট পার্কগব্যুহলেন জভি ডি উমভেল্ট-ফেয়ারশমুৎসুং ডুর্খ সে-ও-ৎস্ভাই-এমিসিওনেন।',
          en: 'Serious disadvantages, however, are enormous financial burdens from purchase, gasoline, repairs, and parking fees, as well as environmental pollution caused by CO2 emissions.',
          bn: 'তবে গুরুতর অসুবিধাগুলো হলো গাড়ি কেনা, তেল, নিয়মিত মেরামত ও পার্কিং ফির বিপুল আর্থিক বোঝা এবং অতিরিক্ত কার্বন নিঃসরণের মাধ্যমে পরিবেশ দূষণ।'
        },
        {
          german: 'Meiner Meinung nach braucht man in modernen Städten mit gut ausgebautem Nahverkehr definitiv kein eigenes Auto mehr; auf dem Land dagegen bleibt es mangels öffentlicher Alternativen oft noch unverzichtbar.',
          pronunciationBn: 'মাইনার মাইনুং নাখ ব্রাউখ্ট মান ইন মডার্নেন শ্টেটেন মিট গুট আউসগেবাউটেম নাহফেয়ারকেয়ার ডেফিনিটিভ কাইন আইগেনেস আউটো মেয়ার; আউফ ডেম লান্ড ডাগেগেন ব্লাইব্ট এস মাঙ্গেলস ওফেন্টলিশার আলটের্নাটিভেন অফ্ট নখ উনফেয়ারসিশ্টবার।',
          en: 'In my opinion, one definitely no longer needs a personal car in modern cities with well-developed public transit; in rural areas, however, it often remains indispensable due to a lack of public alternatives.',
          bn: 'আমার মতে উন্নত গণপরিবহনসমৃদ্ধ আধুনিক শহরে নিজের গাড়ি থাকার আর কোনো প্রয়োজন নেই; তবে গ্রামাঞ্চলে বিকল্প পাবলিক পরিবহনের অভাবে এটি এখনো প্রায় অপরিহার্য।'
        }
      ]
    },

    // Folie 5: Abschluss & Dank (পয়েন্ট ১০)
    {
      number: 5,
      title: {
        en: 'Folie 5: Conclusion and Transition to Discussion',
        bn: 'স্লাইড ৫: সমাপ্তি ও প্রশ্নোত্তর পর্ব'
      },
      sentences: [
        {
          german: 'Hiermit beende ich meinen Vortrag. Ich bedanke mich herzlich für Ihre geschätzte Aufmerksamkeit und freue mich nun auf Ihre Anmerkungen und Fragen.',
          pronunciationBn: 'হিয়ারমিট বেএন্ডে ইশ মাইনেন ভোরট্রাক। ইশ বেডাঙ্কে মিশ হেয়ার্ৎসলিশ ফ্যুয়ার ইয়াহরে গেশেৎস্টে আউফমের্কজ়ামকাইট উন্ট ফ্রয়ে মিশ নুন আউফ ইয়াহরে আনমেরকুঙেন উন্ট ফ্রাগেন।',
          en: 'With this, I end my presentation. I warmly thank you for your esteemed attention and now look forward to your comments and questions.',
          bn: 'এভাবেই আমি আমার বক্তব্যের ইতি টানছি। আপনাদের মূল্যবান মনোযোগের জন্য আন্তরিক ধন্যবাদ এবং এখন সানন্দে আপনাদের মন্তব্য ও প্রশ্নের অপেক্ষায় আছি।'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 3: ÜBER DIE PRÄSENTATION SPRECHEN (DiscussionPrompt)
// =========================================================================
const teil3Discussion: DiscussionPrompt = {
  id: 'sprechen_b1_l03_t3',
  level: 'B1',
  lessonNumber: 3,
  prompt: {
    en: 'Your partner gives feedback on your car presentation and asks: "Do you think Carsharing and electric bicycles can completely replace private cars in big cities in the near future?"',
    bn: 'আপনার পার্টনার গাড়ির উপস্থাপনার ওপর মতামত দিয়ে প্রশ্ন করছেন: "তুমি কি মনে করো অদূর ভবিষ্যতে বড় শহরগুলোতে কার-শেয়ারিং এবং ইলেকট্রিক সাইকেল ব্যক্তিগত গাড়ির স্থান পুরোপুরি দখল করে নেবে?"'
  },
  mustInclude: [
    {
      en: 'Praise the presentation structure and clear argument contrast.',
      bn: 'উপস্থাপনার গোছানো গঠন ও স্পষ্ট তুলনামূলক যুক্তির প্রশংসা করুন।'
    },
    {
      en: 'Answer the question with realistic projections regarding infrastructure, families, and weather conditions.',
      bn: 'শহুরে অবকাঠামো, বড় পরিবার ও আবহাওয়ার বাস্তব দিক বিবেচনায় রেখে প্রশ্নের ভারসাম্যপূর্ণ উত্তর দিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not just answer "Yes, totally"; provide conditions using "solange" or "vorausgesetzt, dass".',
      bn: 'শুধু "হ্যাঁ" বলে শেষ করবেন না; বাস্তব শর্ত উল্লেখ করে উত্তর বড় করুন।'
    }
  ],
  sampleAnswer: {
    id: 'sprechen_b1_l03_sample_ans',
    level: 'B1',
    group: 'Opinion',
    german: 'Das ist ein faszinierender Aspekt. Für junge Berufstätige und Singles in den Stadtzentren können Carsharing und E-Bikes das Privatauto schon heute fast vollständig ersetzen. Allerdings werden größere Familien mit kleinen Kindern oder Handwerker mit schwerem Werkzeug auch in Zukunft auf ein eigenes geräumiges Fahrzeug angewiesen sein, besonders bei schlechtem Wetter im Winter.',
    pronunciationBn: 'ডাস ইস্ট আইন ফাসৎসিনিয়ারেন্ডার আসপেক্ট। ফ্যুয়ার ইয়ুঙে বেরুফসটেটিগে উন্ট সিঙ্গলস ইন ডেন শ্টাডট-সেন্ট্রেন ক্যোনেন কারশেয়ারিং উন্ট ই-বাইক্স ডাস প্রাভাট-আউটো শোন হয়টে ফাস্ট ফলশ্টেন্ডিশ এয়ারসেৎসেন। আলারডিংস ভের্ডেন গ্র্যোয়েসারে ফামিলিয়েন মিট ক্লাইনেন কিন্ডার্ন ওডার হান্টভের্কার মিট শ্ভেরেমে ভের্কৎসয়গ আউখ ইন সুকুন্ফট আউফ আইন আইগেনেস গেরয়মিগেস ফারৎসয়গ আনগেভীজেন জাইন, বেজন্ডার্স বাই শ্লেশ্টেম ভেটার ইম ভিন্টার।',
    en: 'That is a fascinating aspect. For young working professionals and singles in city centers, car sharing and e-bikes can already almost completely replace private cars today. However, larger families with small children or tradespeople with heavy tools will remain dependent on an own spacious vehicle in the future as well, especially during bad winter weather.',
    bn: 'এটি একটি চমৎকার দৃষ্টিভঙ্গি। শহরের কেন্দ্রস্থলে বসবাসকারী তরুণ চাকরিজীবী ও ব্যাচেলরদের জন্য কার-শেয়ারিং এবং ই-বাইক আজকেই ব্যক্তিগত গাড়ির বিকল্প হয়ে উঠেছে। তবে ছোট বাচ্চাদের পরিবার কিংবা ভারী যন্ত্রপাতি বহনকারী পেশাজীবীদের ভবিষ্যতে নিজের গাড়ির ওপর নির্ভর করতে হবে, বিশেষ করে শীতকালের দুর্যোগপূর্ণ আবহাওয়ায়।'
  }
};

// =========================================================================
// EXPORT 1: sprechenB1Lesson3 (SpeakingTaskItem[])
// =========================================================================
export const sprechenB1Lesson3: SpeakingTaskItem[] = [
  {
    kind: 'planning',
    lessonNumber: 3,
    task: teil1Plan
  },
  {
    kind: 'presentation',
    lessonNumber: 3,
    task: teil2Presentation
  },
  {
    kind: 'discussion',
    lessonNumber: 3,
    task: teil3Discussion
  }
];

// =========================================================================
// EXPORT 2: sprechenRedemittelB1Lesson3 (SpeakingPhrase[])
// =========================================================================
export const sprechenRedemittelB1Lesson3: SpeakingPhrase[] = [
  // --- Teil 1: Krankenbesuch Redemittel ---
  {
    id: 'sm_b1_l03_red_01',
    level: 'B1',
    group: 'Planung: Vorschlag',
    german: 'Wann passen dir die Besuchszeiten im Krankenhaus am besten?',
    pronunciationBn: 'ভান পাসেন ডিয়ার ডি বেজুখস-সাইটেন ইম ক্রাঙ্কেনহাউস আম বেস্টেন?',
    en: 'When do the hospital visiting hours suit you best?',
    bn: 'হাসপাতালের সাক্ষাতের সময়ের মধ্যে তোমার কখন সবচেয়ে ভালো সুবিধা হবে?'
  },
  {
    id: 'sm_b1_l03_red_02',
    level: 'B1',
    group: 'Planung: Geschenk',
    german: 'Wir könnten ihm einen Korb mit frischen Früchten und ein Buch mitbringen.',
    pronunciationBn: 'ভিয়ার ক্যোনটেন ইম আইনেন কোর্প মিট ফ্রিশেন ফ্র্যূখটেন উন্ট আইন বুখ মিটসু-ব্রিঙেন।',
    en: 'We could bring him a basket of fresh fruits and a book.',
    bn: 'আমরা তার জন্য এক ঝুড়ি তাজা ফল এবং একটি বই নিয়ে যেতে পারি।'
  },
  {
    id: 'sm_b1_l03_red_03',
    level: 'B1',
    group: 'Planung: Einwand & Krankenhausregeln',
    german: 'Topfpflanzen mit Erde sind im Krankenzimmer aus hygienischen Gründen nicht erlaubt.',
    pronunciationBn: 'টপফ-পফলানৎসেন মিট এয়ার্ডে জিন্ট ইম ক্রাঙ্কেনসিমার আউস হ্যুগিয়েনিশেন গ্র্যূন্ডেন নিশ্ট এয়ারলাউব্ট।',
    en: 'Potted plants with soil are not permitted in hospital rooms for hygienic reasons.',
    bn: 'স্বাস্থ্যগত কারণে মাটির টবসহ গাছ হাসপাতালের কেবিনে রাখা নিষেধ।'
  },
  {
    id: 'sm_b1_l03_red_04',
    level: 'B1',
    group: 'Planung: Gegenvorschlag',
    german: 'Wäre ein spannendes Hörspiel oder ein Kartenspiel nicht eine bessere Idee?',
    pronunciationBn: 'ভেয়ারে আইন শ্পানেন্দেস হ্যোয়ারশ্পিল ওডার আইন কার্টেনশ্পিল নিশ্ট আইনে বেসারে ইডে?',
    en: 'Wouldn’t an exciting audio play or a card game be a better idea?',
    bn: 'একটি রোমাঞ্চকর অডিও নাটক বা কার্ড গেম কি আরও ভালো বুদ্ধি হবে না?'
  },
  {
    id: 'sm_b1_l03_red_05',
    level: 'B1',
    group: 'Planung: Treffpunkt',
    german: 'Treffen wir uns direkt um 15:45 Uhr vor dem Haupteingang der Klinik.',
    pronunciationBn: 'ট্রেফেন ভিয়ার উনস ডিরেক্ট উম ফ্যুনফটসেন উয়ার ফ্যুনফ-উন্ট-ফিয়ারৎসিশ ফোর ডেম হাউপ্ট-আইনগাং ডিয়ার ক্লিনিক।',
    en: 'Let’s meet directly at 3:45 PM in front of the clinic’s main entrance.',
    bn: 'চলো আমরা ঠিক বিকেল ৩টা ৪৫ মিনিটে ক্লিনিকের মূল ফটকের সামনে দেখা করি।'
  },

  // --- Teil 2: Auto Präsentation Redemittel ---
  {
    id: 'sm_b1_l03_red_06',
    level: 'B1',
    group: 'Präsentation: Einleitung',
    german: 'Heute beschäftige ich mich mit der Frage, ob ein eigenes Auto heute noch notwendig ist.',
    pronunciationBn: 'হয়টে বেশেফটিগে ইশ মিশ মিট ডিয়ার ফ্রাগে, অপ আইন আইগেনেস আউটো হয়টে নখ নটভেন্ডিশ ইস্ট।',
    en: 'Today I deal with the question of whether owning a car is still necessary today.',
    bn: 'আজকে আমি আলোচনা করব বর্তমানে ব্যক্তিগত গাড়ি থাকা আসলেই কতটা প্রয়োজনীয়।'
  },
  {
    id: 'sm_b1_l03_red_07',
    level: 'B1',
    group: 'Präsentation: Erfahrung',
    german: 'In der Großstadt nutze ich fast ausschließlich öffentliche Verkehrsmittel und das Fahrrad.',
    pronunciationBn: 'ইন ডিয়ার গ্রোসশ্টাডট নুটৎসে ইশ ফাস্ট আউসশ্লিসলিশ ওফেন্টলিশে ফেয়ারকেয়ার্সমিটেল উন্ট ডাস ফাররাট।',
    en: 'In the big city, I almost exclusively use public transportation and the bicycle.',
    bn: 'বড় শহরে আমি প্রায় সবসময়ই গণপরিবহন এবং সাইকেল ব্যবহার করে থাকি।'
  },
  {
    id: 'sm_b1_l03_red_08',
    level: 'B1',
    group: 'Präsentation: Heimatland',
    german: 'In Dhaka führt der dichte Autoverkehr täglich zu endlosen Verkehrsstaus.',
    pronunciationBn: 'ইন ঢাকা ফ্যূহর্ট ডেয়ার ডিশটে আউটো-ফেয়ারকেয়ার টেগলিশ সু এন্ডলোসেন ফেয়ারকেয়ার্স-শ্টাউস।',
    en: 'In Dhaka, dense car traffic leads to endless traffic jams every day.',
    bn: 'ঢাকায় প্রচুর গাড়ির চাপ প্রতিদিন অন্তহীন যানজট তৈরি করে।'
  },
  {
    id: 'sm_b1_l03_red_09',
    level: 'B1',
    group: 'Präsentation: Vorteile',
    german: 'Ein Auto garantiert Flexibilität und Unabhängigkeit bei schlechtem Wetter.',
    pronunciationBn: 'আইন আউটো গ্যারান্টিয়ার্ট ফ্লেক্সিবিলিটেট উন্ট উনআবহেঙ্গিশকাইট বাই শ্লেশ্টেম ভেটার।',
    en: 'A car guarantees flexibility and independence during bad weather.',
    bn: 'একটি গাড়ি খারাপ আবহাওয়ায় যাতায়াতের স্বাধীনতা ও সুবিধা নিশ্চিত করে।'
  },
  {
    id: 'sm_b1_l03_red_10',
    level: 'B1',
    group: 'Präsentation: Nachteile',
    german: 'Neben den hohen Anschaffungskosten belasten Abgase und Parkplatznot die Umwelt.',
    pronunciationBn: 'নেবেন ডেন হোহেন আনশাফুংস-কস্টেন বেলাস্টেন আবগাজে উন্ট পার্কপ্লাৎস-নোট ডি উমভেল্ট।',
    en: 'Besides high purchase costs, exhaust fumes and parking shortages burden the environment.',
    bn: 'উচ্চ ক্রয়মূল্য ছাড়াও ক্ষতিকর ধোঁয়া এবং পার্কিংয়ের সমস্যা পরিবেশকে ক্ষতিগ্রস্ত করে।'
  },
  {
    id: 'sm_b1_l03_red_11',
    level: 'B1',
    group: 'Präsentation: Meinung',
    german: 'In der Stadt ist ein Auto überflüssig, auf dem Land jedoch oft noch unersetzbar.',
    pronunciationBn: 'ইন ডিয়ার শ্টাডট ইস্ট আইন আউটো উ্যবারফ্ল্যূসিগ, আউফ ডেম লান্ড ইয়েডখ অফ্ট নখ উন-এয়ারজেৎসবার।',
    en: 'In the city a car is superfluous, but in the countryside it is often still irreplaceable.',
    bn: 'শহরে গাড়ি থাকা অপ্রয়োজনীয়, তবে গ্রামে এটি এখনও অনেক ক্ষেত্রে অপরিহার্য।'
  },
  {
    id: 'sm_b1_l03_red_12',
    level: 'B1',
    group: 'Präsentation: Abschluss',
    german: 'Vielen Dank für Ihre Aufmerksamkeit. Ich stehe nun gerne für Fragen bereit.',
    pronunciationBn: 'ফিলেন ডাঙ্ক ফ্যুয়ার ইয়াহরে আউফমের্কজ়ামকাইট। ইশ শ্টেহে নুন গেয়ার্ন ফ্যুয়ার ফ্রাগেন বেরাইট।',
    en: 'Thank you very much for your attention. I am now gladly ready for questions.',
    bn: 'মনোযোগ দিয়ে শোনার জন্য ধন্যবাদ। আমি সানন্দে আপনাদের প্রশ্নের উত্তর দিতে প্রস্তুত।'
  },

  // --- Teil 3: Diskussion Redemittel ---
  {
    id: 'sm_b1_l03_red_13',
    level: 'B1',
    group: 'Diskussion: Rückmeldung',
    german: 'Ich fand deine Argumente bezüglich der Umweltbelastung durch Autos sehr treffend.',
    pronunciationBn: 'ইশ ফান্ট ডাইনে আরগুমেন্টে বেৎসুক্লিশ ডিয়ার উমভেল্ট-বেলাস্টুং ডুর্খ আউটোস সেয়ার ট্রেফেন্ড।',
    en: 'I found your arguments regarding environmental pollution by cars very pertinent.',
    bn: 'গাড়ির কারণে পরিবেশ দূষণের ওপর তোমার যুক্তিগুলো আমার কাছে বেশ যথার্থ মনে হয়েছে।'
  },
  {
    id: 'sm_b1_l03_red_14',
    level: 'B1',
    group: 'Diskussion: Frage',
    german: 'Glaubst du, dass Elektroautos alle Umweltprobleme des Verkehrs lösen können?',
    pronunciationBn: 'গ্লাউব্স্ট দু, ডাস ইলেক্ট্রো-আউটোস আলে উমভেল্ট-প্রবলেমে ডেস ফেয়ারকেয়ার্স ল্যোজ়েন ক্যোনেন?',
    en: 'Do you believe that electric cars can solve all environmental problems of transport?',
    bn: 'তুমি কি মনে করো বৈদ্যুতিক গাড়ি পরিবহনের সব পরিবেশগত সমস্যা সমাধান করে ফেলবে?'
  },
  {
    id: 'sm_b1_l03_red_15',
    level: 'B1',
    group: 'Diskussion: Antwort',
    german: 'Sie reduzieren die Abgase vor Ort, lösen aber weder Parkplatzprobleme noch den Stau.',
    pronunciationBn: 'জি রেডুৎসিয়ারেন ডি আবগাজে ফোর ওর্ট, ল্যোজ়েন আবার ভেডার পার্কপ্লাৎস-প্রবলেমে নখ ডেন শ্টাউ।',
    en: 'They reduce local emissions, but solve neither parking problems nor traffic jams.',
    bn: 'তারা শহরের ধোঁয়া কমায় বটে, তবে পার্কিং সমস্যা বা যানজটের কোনো স্থায়ী সমাধান দেয় না।'
  }
];