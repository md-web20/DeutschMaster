import type {
  SpeakingTaskItem,
  PlanningTask,
  PresentationTopic,
  DiscussionPrompt,
  SpeakingPhrase
} from '../../../../types/modules';

// =========================================================================
// TEIL 1: GEMEINSAM ETWAS PLANEN (PlanningTask)
// Thema: Umzugshilfe für einen Freund organisieren (৮টি বাস্তবসম্মত ধাপ)
// =========================================================================
const teil1Plan: PlanningTask = {
  id: 'sprechen_b1_l05_t1',
  level: 'B1',
  lessonNumber: 5,
  title: 'Teil 1: Umzugshilfe für einen Freund planen',
  titleBn: 'অংশ ১: বন্ধুর বাসা বদলানোর সাহায্যের পরিকল্পনা',
  situation: {
    en: 'Your friend Julian is moving to a new apartment next Saturday. You and your partner want to organize helpers, transportation, and tools to support him.',
    bn: 'আপনার বন্ধু ইউলিয়ান আগামী শনিবার নতুন বাসায় উঠছে। আপনি এবং আপনার পার্টনার মিলে তাকে বাসা বদলাতে সাহায্য করার জন্য ভ্যানগাড়ি, যন্ত্রপাতি ও লোকবল জোগাড়ের পরিকল্পনা করছেন।'
  },
  stepByStepGuide: [
    {
      stepTitle: {
        en: 'Step 1: Date & Starting Time',
        bn: 'ধাপ ১: সময় ও কাজ শুরুর সময় নির্ধারণ'
      },
      instruction: {
        en: 'Agree on starting early on Saturday morning so the heavy furniture can be moved before noon.',
        bn: 'শনিবার সকালে খুব ভোরে কাজ শুরু করার প্রস্তাব দিন যাতে দুপুরের আগেই ভারী আসবাব সরানো যায়।'
      },
      starterPhrase: 'Wann fangen wir am Samstag an? Wir sollten um 08:00 Uhr starten.'
    },
    {
      stepTitle: {
        en: 'Step 2: Floor & Location Details',
        bn: 'ধাপ ২: ফ্ল্যাটের তলা ও লিফটের সুবিধা'
      },
      instruction: {
        en: 'Check the addresses and clarify if there is an elevator in the old and new buildings.',
        bn: 'পুরোনো ও নতুন বাসার ঠিকানা এবং সিঁড়ি নাকি লিফট আছে তা জেনে নিন।'
      },
      starterPhrase: 'In welchem Stock liegt die Wohnung und gibt es einen Aufzug?'
    },
    {
      stepTitle: {
        en: 'Step 3: Number of Helpers',
        bn: 'ধাপ ৩: সাহায্যকারীর সংখ্যা নির্ধারণ'
      },
      instruction: {
        en: 'Gather at least four to five strong friends so the heavy lifting is distributed safely.',
        bn: 'ভারী জিনিস নিরাপদে ওঠানামার জন্য অন্তত চার থেকে পাঁচজন বন্ধুকে যুক্ত করুন।'
      },
      starterPhrase: 'Wie viele Helfer brauchen wir? Vier bis fünf Personen sind ideal.'
    },
    {
      stepTitle: {
        en: 'Step 4: Tools & Equipment',
        bn: 'ধাপ ৪: দরকারি যন্ত্রপাতি ও সরঞ্জাম'
      },
      instruction: {
        en: 'Organize screwdrivers, cordless drills, moving straps, and work gloves.',
        bn: 'স্ক্রু-ড্রাইভার, ড্রিল মেশিন, দড়ি এবং কাজের গ্লাভসের ব্যবস্থা করুন।'
      },
      starterPhrase: 'Was für Werkzeug bringen wir mit? Ein Akkuschrauber ist unverzichtbar.'
    },
    {
      stepTitle: {
        en: 'Step 5: Vehicle & Transport',
        bn: 'ধাপ ৫: ট্রান্সপোর্টার ভ্যান ও খরচ'
      },
      instruction: {
        en: 'Rent a spacious van (Transporter) rather than cramming furniture into private cars.',
        bn: 'ব্যক্তিগত গাড়িতে আসবাব না ঠাসাঠাসি করে একটি বড় রেন্টাল ভ্যান নেওয়ার সিদ্ধান্ত নিন।'
      },
      starterPhrase: 'Wie transportieren wir die Möbel? Wir sollten einen Transporter mieten.'
    },
    {
      stepTitle: {
        en: 'Step 6: Food & Refreshments',
        bn: 'ধাপ ৬: সাহায্যকারীদের নাস্তা ও খাবার'
      },
      instruction: {
        en: 'Plan simple energizing food: morning coffee and sandwiches, and family pizzas in the afternoon.',
        bn: 'সকালে কফি ও স্যান্ডউইচ এবং কাজের শেষে দুপুরের খাবারের জন্য পিৎজার ব্যবস্থা রাখুন।'
      },
      starterPhrase: 'Wie verpflegen wir die Helfer? Wir könnten mittags Pizza bestellen.'
    },
    {
      stepTitle: {
        en: 'Step 7: Objection & Counter-proposal',
        bn: 'ধাপ ৭: দ্বিমত পোষণ ও বিকল্প প্রস্তাব'
      },
      instruction: {
        en: 'Object to using only private passenger cars for heavy appliances and insist on a rental van with a hand truck.',
        bn: 'প্রাইভেট কারে ওয়াশিং মেশিন ও আলমারি নেওয়ার ঝুঁকিপূর্ণ প্রস্তাবে আপত্তি জানিয়ে হ্যান্ড-ট্রাকসহ বড় ভ্যানের বিকল্প প্রস্তাব দিন।'
      },
      starterPhrase: 'Mit normalen Autos passen die Schränke nicht. Wäre ein gemieteter Sprinter nicht viel sicherer?'
    },
    {
      stepTitle: {
        en: 'Step 8: Task Division & Meeting',
        bn: 'ধাপ ৮: একমত হওয়া ও দায়িত্ব বণ্টন'
      },
      instruction: {
        en: 'Divide concrete tasks: picking up the rental van, bringing power tools, and ordering food.',
        bn: 'কে ভ্যানগাড়ি চালিয়ে আনবে, কে যন্ত্রপাতি আনবে এবং কে খাবারের দায়িত্ব নেবে তা ভাগ করে নিন।'
      },
      starterPhrase: 'Abgemacht: Du holst den Transporter ab und ich bringe das Werkzeug mit.'
    }
  ],
  mustInclude: [
    {
      en: 'State an exact morning meeting time (e.g., Saturday at 08:00 AM).',
      bn: 'শনিবার সকালের নির্দিষ্ট সময় উল্লেখ করুন (যেমন: সকাল ৮:০০ টায়)।'
    },
    {
      en: 'Express a strong objection against moving large furniture in small private cars.',
      bn: 'ছোট প্রাইভেট কারে ভারী আসবাব বহনের বিরুদ্ধে আপত্তি জানিয়ে বড় ভ্যানের বিকল্প দিন।'
    },
    {
      en: 'Concretely assign responsibilities (van rental, tool kit, and catering).',
      bn: 'ভ্যানগাড়ি আনা, যন্ত্রপাতি আনা এবং খাবারের দায়িত্ব স্পষ্ট ভাগ করুন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not forget to plan protective moving blankets and work gloves.',
      bn: 'আসবাবের সুরক্ষার চাদর বা সুরক্ষামূলক গ্লাভসের কথা ভুলে যাবেন না।'
    },
    {
      en: 'Do not agree to carry everything alone without asking for sufficient helpers.',
      bn: 'পর্যাপ্ত সাহায্যকারী ছাড়া দুজনে একা সব কাজ করার মতো অবাস্তব সম্মতি দেবেন না।'
    }
  ],
  steps: [
    // ১. Wann?
    {
      id: 'step_1_time',
      title: {
        en: '1. Date & Time (Wann?)',
        bn: '১. তারিখ ও শুরুর সময় নির্ধারণ'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Hallo Jonas, hast du gehört, dass Julian nächsten Samstag in seine neue Wohnung umzieht? Er braucht dringend Hilfe. Wann wollen wir am Samstag bei ihm sein?',
          pronunciationBn: 'হালো ইয়োনাস, হাস্ট দু গেহ্যোয়ার্ট, ডাস ইউলিয়ান নেশ্সতেন জামস্টাক ইন জাইনে নয়য়ে ভোনুং উমস্যূহট? এয়ার ব্রাউখ্ট ড্রিঙেন্ড হিলফে। ভান ভলেন ভিয়ার আম জামস্টাক বাই ইম জাইন?',
          en: 'Hello Jonas, did you hear that Julian is moving into his new apartment next Saturday? He urgently needs help. When do we want to be at his place on Saturday?',
          bn: 'হ্যালো ইয়োনাস, তুমি কি শুনেছ যে ইউলিয়ান আগামী শনিবার তার নতুন বাসায় উঠছে? ওর সাহায্য খুব জরুরি। শনিবার আমরা ঠিক কয়টার সময় ওর বাসায় যাব?'
        },
        {
          speaker: 'Speaker B',
          german: 'Grüß dich! Ja, er hat mich gestern auch angerufen. Wir sollten unbedingt früh um 08:00 Uhr anfangen, damit wir die schweren Möbel noch vor der Mittagshitze verladen haben.',
          pronunciationBn: 'গ্র্যূস ডিশ! ইয়া, এয়ার হাট মিশ গেস্টার্ন আউখ আনগেরুফেন। ভিয়ার জল্টেন উনবেডিঙ্কট ফ্র্যু উম আখট উয়ার আনফাঙেন, ডামিট ভিয়ার ডি শ্ভেরেন ম্য্যোবেল নখ ফোর ডিয়ার মিটাক্সহিৎসে ফেয়ারলাডেন হাব্বেন।',
          en: 'Greetings! Yes, he called me yesterday too. We definitely should start early at 08:00 AM so that we load the heavy furniture before the midday heat.',
          bn: 'শুভেচ্ছা! হ্যাঁ, ও গতকাল আমাকেও ফোন করেছিল। আমাদের অবশ্যই সকাল ৮টায় শুরু করা উচিত, যাতে দুপুরের কড়া রোদ ওঠার আগেই ভারী আসবাবগুলো তোলা শেষ হয়ে যায়।'
        }
      ]
    },

    // ২. Wo?
    {
      id: 'step_2_location',
      title: {
        en: '2. Apartment & Elevator (Wo?)',
        bn: '২. ঠিকানা ও লিফটের সুবিধা'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Sehr vernünftig. Wo liegt die neue Wohnung eigentlich und gibt es dort einen Fahrstuhl? In seiner alten Wohnung im dritten Stock gibt es nämlich keinen.',
          pronunciationBn: 'সেয়ার ফেয়ারনুনফটিশ। ভো লিক্ট ডি নয়য়ে ভোনুং আইগেন্টলিশ উন্ট গিব্ট এস ডর্ট আইনেন ফারশ্টুল? ইন জাইনার আল্টেন ভোনুং ইম ড্রিতেন শ্টক গিব্ট এস নেমলিশ কাইনেন।',
          en: 'Very sensible. Where is the new apartment actually located, and is there an elevator there? In his old third-floor apartment there isn’t one.',
          bn: 'খুবই বুদ্ধিমানের মতো কথা। ওর নতুন বাসাটা আসলে কোথায় এবং সেখানে কি লিফট আছে? ওর পুরোনো তিন তলার বাসায় তো কোনো লিফট নেই।'
        },
        {
          speaker: 'Speaker B',
          german: 'Die neue Wohnung ist in der Schillerstraße im ersten Stock mit einem geräumigen Aufzug. Das Treppentragen in der alten Wohnung wird allerdings anstrengend.',
          pronunciationBn: 'ডি নয়য়ে ভোনুং ইস্ট ইন ডিয়ার শিলারশ্ট্রাসে ইম এয়ার্সটেন শ্টক মিট আইনেম গেরয়মিগেন আউফৎসুক। ডাস ট্রেপেনট্রাগেন ইন ডিয়ার আল্টেন ভোনুং ভির্ড আলারডিংস আনশ্ট্রেঙ্গেন্ড।',
          en: 'The new apartment is on Schillerstraße on the first floor with a spacious elevator. Carrying down stairs in the old apartment will be exhausting though.',
          bn: 'নতুন বাসাটা শিলারস্ট্রাসেতে, দোতলায় এবং সেখানে বড় লিফট আছে। তবে পুরোনো বাসার তিন তলা থেকে সিঁড়ি দিয়ে নামানোটা বেশ ক্লান্তিকর হবে।'
        }
      ]
    },

    // ৩. Wer?
    {
      id: 'step_3_helpers',
      title: {
        en: '3. Number of Helpers (Wer?)',
        bn: '৩. সাহায্যকারীর সংখ্যা'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Stimmt. Wie viele Leute helfen insgesamt mit? Wenn wir nur zu dritt sind, schaffen wir das mit der schweren Waschmaschine und dem Sofa niemals.',
          pronunciationBn: 'শ্টিম্ট। ভি ফিলে লয়টে হেলফেন ইনসগেজামট মিট? ভেন ভিয়ার নুর সু ড্রিট জিন্ট, শাফেন ভিয়ার ডাস মিট ডিয়ার শ্ভেরেন ভাশমাশিনে উন্ট ডেম জোফা নিমালস।',
          en: 'True. How many people are helping in total? If there are only three of us, we will never manage with the heavy washing machine and the sofa.',
          bn: 'ঠিক। সব মিলিয়ে কতজন সাহায্য করছে? আমরা যদি মাত্র তিনজন হই, তবে ওই ভারী ওয়াশিং মেশিন আর সোফা নিয়ে কখনোই কুলিয়ে উঠতে পারব না।'
        },
        {
          speaker: 'Speaker B',
          german: 'Keine Sorge! Julian meinte, dass noch Marco und David aus unserem Deutschkurs sowie sein Bruder zusagen. Wir sind also sechs kräftige Personen.',
          pronunciationBn: 'কাইনে জর্গে! ইউলিয়ান মাইনটে, ডাস নখ মার্কো উন্ট ডেভিড আউস উনজারেম ডয়চকুর্স জভি সাইন ব্রুডার সুজাগেন। ভিয়ার জিন্ট আলজো জেকস ক্রেফটিগে পেয়ারজোনেন।',
          en: 'Don’t worry! Julian said that Marco and David from our German course as well as his brother confirmed. So we are six strong people.',
          bn: 'কোনো চিন্তা কোরো না! ইউলিয়ান বলেছে আমাদের জার্মান ক্লাসের মার্কো ও ডেভিড এবং ওর ভাইও আসবে বলেছে। তার মানে আমরা মোট ছয়জন শক্তিশালী মানুষ হচ্ছি।'
        }
      ]
    },

    // ৪. Was mitbringen?
    {
      id: 'step_4_tools',
      title: {
        en: '4. Tools & Equipment (Was mitbringen?)',
        bn: '৪. যন্ত্রপাতি ও প্রয়োজনীয় সরঞ্জাম'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Super, sechs Personen reichen völlig aus. Was für Werkzeuge sollten wir mitbringen? Um die Schränke abzubauen, brauchen wir passendes Werkzeug.',
          pronunciationBn: 'জুপার, জেকস পেয়ারজোনেন রাইখেন ফ্যোয়লিশ আউস। ভাস ফ্যুয়ার ভের্কৎসয়গে জল্টেন ভিয়ার মিটসু-ব্রিঙেন? উম ডি শ্রেন্কে আবসুবাউয়েন, ব্রাউখেন ভিয়ার পাসেন্দেস ভের্কৎসয়গ।',
          en: 'Super, six people are completely sufficient. What kind of tools should we bring along? To disassemble the wardrobes, we need suitable tools.',
          bn: 'অসাধারণ, ছয়জন হলে একদম ভালোভাবে হয়ে যাবে। সাথে কী কী যন্ত্রপাতি নেওয়া দরকার? আলমারিগুলো খুলতে তো সঠিক ট্যুলস লাগবে।'
        },
        {
          speaker: 'Speaker B',
          german: 'Ich bringe meinen Koffer mit Akkuschrauber, Zangen, Inbusschlüsseln und zwei Rollen Klebeband mit. Außerdem habe ich dicke Arbeitshandschuhe für alle.',
          pronunciationBn: 'ইশ ব্রিঙে মাইনেন কফার মিট আকুশ্ট্রাউবার, সাঙেন, ইনবুস-শ্ল্যুসেলন উন্ট ৎস্ভাই রলেন ক্লেবেবান্ড মিট। আউসারডেম হাবে ইশ ডিকে আরবাইটস-হান্টশুহে ফ্যুয়ার আলে।',
          en: 'I will bring my tool case with a cordless drill, pliers, Allen keys, and two rolls of duct tape. Besides, I have thick work gloves for everyone.',
          bn: 'আমি আমার টুলবক্স নিয়ে আসব, যাতে কর্ডলেস ড্রিল, প্লায়ার্স, এলিয়েন কি এবং দুই রোল শক্ত স্কচটেপ থাকবে। তাছাড়া সবার জন্য ভারী কাজের গ্লাভসও আমার কাছে আছে।'
        }
      ]
    },

    // ৫. Transport?
    {
      id: 'step_5_transport',
      title: {
        en: '5. Vehicle & Costs (Transport)',
        bn: '৫. গাড়ি ও যাতায়াত খরচ'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Großartig! Wie regeln wir den Transport? Julian hat keinen Führerschein und besitzt kein großes Auto.',
          pronunciationBn: 'গ্রোসআর্টিশ! ভি রেগেলন ভিয়ার ডেন ট্রান্সপোর্ট? ইউলিয়ান হাট কাইনেন ফ্যূরেরশাইন উন্ট বেজিটসেট কাইন গ্রোসেস আউটো।',
          en: 'Great! How do we arrange the transport? Julian does not have a driving license and does not own a large car.',
          bn: 'দারুণ! আমরা মালামাল নেওয়ার পরিবহন কীভাবে সামলাব? ইউলিয়ানের তো ড্রাইভিং লাইসেন্স নেই এবং কোনো বড় গাড়িও নেই।'
        }
      ]
    },

    // ৬. Verpflegung?
    {
      id: 'step_6_food',
      title: {
        en: '6. Food & Drinks (Verpflegung)',
        bn: '৬. সাহায্যকারীদের খাবার ও পানীয়'
      },
      dialogue: [
        {
          speaker: 'Speaker B',
          german: 'Wer hart arbeitet, muss gut essen! Ich habe Julian gesagt, dass er morgens Kaffee und belegte Brötchen bereitstellen soll. Um 13:00 Uhr bestellen wir dann Familienpizzen für alle Helfer.',
          pronunciationBn: 'ভের হার্ট আরবাইটেট, মুস গুট এসেন! ইশ হাবে ইউলিয়ান গেজাক্ট, ডাস এয়ার মোরগেনস কাফে উন্ট বেলেগটে ব্র্যোয়েটশেন বেরাইট-শ্টেলেন জল। উম ড্রাইটসেন উয়ার বেশ্টেলেন ভিয়ার ডান ফামিলিয়েন-পিৎসেন ফ্যুয়ার আলে হেলফার।',
          en: 'Whoever works hard must eat well! I told Julian to prepare coffee and sandwiches in the morning. At 1:00 PM we will order family pizzas for all helpers.',
          bn: 'যে কষ্ট করে কাজ করবে, তার ভালো খাওয়া চাই! আমি ইউলিয়ানকে বলেছি সকালে কফি আর স্যান্ডউইচ রেডি রাখতে। আর দুপুর ১টায় আমরা সব সাহায্যকারীর জন্য ফ্যামিলি পিৎজা অর্ডার করব।'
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
          speaker: 'Speaker A',
          german: 'Julian hatte vorgeschlagen, dass wir die Möbel mit unseren normalen PKWs transportieren, um Geld zu sparen. Aber eine Waschmaschine und ein Bettgestell passen niemals in einen Kleinwagen! Wäre es nicht viel sicherer, wenn wir für 60 Euro einen richtigen Transporter mieten?',
          pronunciationBn: 'ইউলিয়ান হাটে ফোরগেশ্লাগেন, ডাস ভিয়ার ডি ম্য্যোবেল মিট উনজারেন নরমালে পে-কা-ভে-এস ট্রান্সপোর্টিয়ারেন, উম গেল্ড সু শ্পারেন। আবার আইনে ভাশমাশিনে উন্ট আইন বেটগেশ্টেল পাসেন নিমালস ইন আইনেন ক্লাইনভাগেন! ভেয়ারে এস নিশ্ট ফিল জিশারার, ভেন ভিয়ার ফ্যুয়ার জেশৎসিশ অয়রো আইনেন রিশটিগেন ট্রান্সপোর্টার মিটেন?',
          en: 'Julian had suggested that we transport the furniture in our regular passenger cars to save money. But a washing machine and a bed frame will never fit into a small car! Wouldn’t it be much safer if we rented a real van for 60 euros?',
          bn: 'টাকা বাঁচানোর জন্য ইউলিয়ান প্রস্তাব করেছিল আমাদের ছোট প্রাইভেট কার দিয়ে সব আসবাবপত্র সরাতে। কিন্তু একটা ওয়াশিং মেশিন আর খাটের ফ্রেম তো সাধারণ গাড়িতে জীবনেও আঁটবে না! ৬০ ইউরো দিয়ে একটা বড় রেন্টাল ভ্যান ভাড়া করা কি অনেক নিরাপদ হবে না?'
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
          speaker: 'Speaker B',
          german: 'Du hast vollkommen recht, mit Autos würden wir nur die Möbel beschädigen! Ich habe den Führerschein Klasse B und kann am Samstagmorgen um 07:30 Uhr den Transporter bei der Autovermietung abholen.',
          pronunciationBn: 'দু হাস্ট ফলকমেন রেশ্ট, মিট আউটোস ভ্যূর্ডেন ভিয়ার নুর ডি ম্য্যোবেল বেশেডিগেন! ইশ হাবে ডেন ফ্যূরেরশাইন ক্লাসে বে উন্ট কান আম জামস্টাক-মোরগেন উম জিবেন উয়ার ড্রাইৎসিশ ডেন ট্রান্সপোর্টার বাই ডিয়ার আউটোফেয়ারমিটুং আবহোলেন।',
          en: 'You are completely right; with regular cars we would only damage the furniture! I have a class B driving license and can pick up the van at the car rental agency at 07:30 AM on Saturday morning.',
          bn: 'তুমি একশভাগ ঠিক বলেছ, ছোট গাড়িতে তুলতে গেলে আসবাবের ক্ষতি হবে! আমার ক্লাস বি লাইসেন্স আছে, তাই শনিবার সকাল সাড়ে ৭টায় আমি রেন্টাল এজেন্সি থেকে ভ্যানটি তুলে নিয়ে আসতে পারব।'
        },
        {
          speaker: 'Speaker A',
          german: 'Perfekt gelöst! Und ich bin um kurz vor acht bei Julian, bringe das Werkzeug und Spanngurte mit und koordiniere die anderen Helfer. Zusammen schaffen wir das im Handumdrehen!',
          pronunciationBn: 'পেয়ারফেক্ট গেল্যোজ্ট! উন্ট ইশ বিন উম কুর্ৎস ফোর আখট বাই ইউলিয়ান, ব্রিঙে ডাস ভের্কৎসয়গ উন্ট শ্পানগুর্টে মিট উন্ট কোঅর্ডিনিয়ারে ডি আন্ডেরেন হেলফার। সুসামেন শাফেন ভিয়ার ডাস ইম হান্টউমড্রেহেন!',
          en: 'Perfect solution! And I will be at Julian’s place just before eight, bring the tools and tension straps, and coordinate the other helpers. Together we will manage in no time!',
          bn: 'নিখুঁত সমাধান! আর আমি ঠিক আটটার একটু আগে ইউলিয়ানের বাসায় গিয়ে যন্ত্রপাতি ও বাঁধার বেল্ট রেডি রাখব এবং অন্য বন্ধুদের গাইড করব। একসাথে কাজ করলে চোখের পলকেই সব শেষ হয়ে যাবে!'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 2: EIN THEMA PRÄSENTIEREN (PresentationTopic)
// Thema: Online-Shopping oder im Geschäft kaufen? (৫টি স্লাইডে ১০টি মাইক্রো-পয়েন্ট)
// =========================================================================
const teil2Presentation: PresentationTopic = {
  id: 'sprechen_b1_l05_t2',
  level: 'B1',
  lessonNumber: 5,
  title: 'Teil 2: Online-Shopping oder im Geschäft kaufen?',
  titleBn: 'অংশ ২: অনলাইনে কেনাকাটা নাকি সরাসরি দোকানে গিয়ে কেনা?',
  mustInclude: [
    {
      en: 'Introduce the presentation topic clearly and explain all structural parts.',
      bn: 'প্রেজেন্টেশনের বিষয় স্পষ্টভাবে উপস্থাপন করে ৪টি কাঠামোগত অংশ বুঝিয়ে বলুন।'
    },
    {
      en: 'Describe personal shopping experiences with both online platforms and traditional retail stores.',
      bn: 'অনলাইন প্ল্যাটফর্ম এবং সনাতন দোকানে কেনাকাটার ব্যক্তিগত অভিজ্ঞতা তুলে ধরুন।'
    },
    {
      en: 'Contrast the situation in Bangladesh: thriving e-commerce in Dhaka vs. traditional village weekly bazaars.',
      bn: 'বাংলাদেশের চিত্র তুলে ধরুন: ঢাকার আধুনিক ই-কমার্স বনাম গ্রামীণ সাপ্তাহিক হাটের বাস্তব চিত্র।'
    },
    {
      en: 'Weigh advantages and disadvantages (convenience vs. returns, inner-city decline) and state your opinion.',
      bn: 'সুবিধা ও অসুবিধা পর্যালোচনা করে নিজস্ব যৌক্তিক অভিমতের সপক্ষে যুক্তি দিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not speak too fast; keep your intonation steady and clear for B1 level.',
      bn: 'খুব বেশি দ্রুত কথা বলবেন না; সুস্পষ্ট উচ্চারণ ও স্বাভাবিক গতি বজায় রাখুন।'
    },
    {
      en: 'Do not forget to announce slide transitions clearly using transition phrases.',
      bn: 'প্রতিটি স্লাইড পরিবর্তনের সময় সংযোগকারী বাক্য স্পষ্টভাবে উচ্চারণ করুন।'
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
          german: 'Guten Tag, verehrte Damen und Herren. Das Thema meiner heutigen Präsentation lautet: „Online-Shopping oder im Geschäft kaufen?“. Im Zeitalter des Internets hat sich unser Einkaufsverhalten grundlegend verändert und stellt den traditionellen Handel vor große Herausforderungen.',
          pronunciationBn: 'গুটেন তাক, ফেয়ার-এয়ার্টে ডামেন উন্ট হেরেন। ডাস টেমা মাইনার হয়টিগেন প্রেজেন্টাটসিয়ন লাউটেট: „অনলাইন-শপিং ওডার ইম গেশেফ্ট কাউফেন?“. ইম সাইট-আল্টার ডেস ইন্টারনেটস হাট জিশ উনজার আইনকাউফস-ফেয়ারহাল্টেন গ্রুন্ডলেগেন্দ ফেয়ার-এন্ডার্ট উন্ট শ্টেল্ট ডেন ট্রাডিশনেলেন হানডেল ফোর গ্রোসে হেরাউসফোরডেরুঙেন।',
          en: 'Good day, ladies and gentlemen. The topic of my presentation today is: "Online shopping or buying in a store?". In the internet era, our purchasing behavior has changed fundamentally and poses major challenges to traditional retail.',
          bn: 'শুভ দিন, উপস্থিত সুধীবৃন্দ। আজকে আমার প্রেজেন্টেশনের বিষয় হলো: „অনলাইনে কেনাকাটা নাকি সরাসরি দোকানে গিয়ে কেনা? “। ইন্টারনেট যুগে মানুষের কেনাকাটার ধরনে আমূল পরিবর্তন এসেছে, যা সনাতন দোকানগুলোর সামনে বড় চ্যালেঞ্জ তৈরি করেছে।'
        },
        {
          german: 'Mein Vortrag besteht aus vier Abschnitten: Zuerst berichte ich über meine eigenen Einkaufsgewohnheiten. Danach beschreibe ich die Situation in meinem Heimatland Bangladesch. Anschließend vergleiche ich die Vor- und Nachteile und schließe mit meiner persönlichen Meinung ab.',
          pronunciationBn: 'মাইন ভোরট্রাক বেশ্টেহ্ট আউস ফিয়ার আবশ্নিটেন: সুয়ের্স্ট বেরিশটে ইশ উ্যবার মাইনে আইগেনেন আইনকাউফস-গেভোনহাইট্যেন। ডানাখ বেশ্রাইবে ইশ ডি জিটুয়াটসিওন ইন মাইনেম হাইমাটলান্ড বাংলাদেশ। আনশ্লিসেন্ট ফেয়ারগ্লাইশে ইশ ডি ফোর- উন্ট নাখটাইলে উন্ট শ্লিসে মিট মাইনার পেয়ারজ্যোনলিশেন মাইনুং আব।',
          en: 'My presentation consists of four sections: First, I report on my own shopping habits. Then I describe the situation in my home country Bangladesh. Afterwards, I compare the pros and cons and conclude with my personal opinion.',
          bn: 'আমার বক্তব্যটি চারটি ভাগে বিভক্ত: প্রথমে আমি কেনাকাটার ক্ষেত্রে আমার ব্যক্তিগত অভ্যাসের কথা বলব। তারপর আমার মাতৃভূমি বাংলাদেশের বর্তমান পরিস্থিতি তুলে ধরব। এরপর সুবিধা-অসুবিধা তুলনা করে নিজস্ব মতামত দিয়ে শেষ করব।'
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
          german: 'Früher bin ich für jeden Einkauf persönlich in die Innenstadt gefahren, um Kleidung anzuprobieren und mich vom Verkäufer beraten zu lassen, was oft viel Zeit gekostet hat.',
          pronunciationBn: 'ফ্র্যূহার বিন ইশ ফ্যুয়ার ইয়েডেন আইনকাউফ পেয়ারজ্যোনলিশ ইন ডি ইনেনশ্টাডট গেফারেন, উম ক্লাইডুং আনৎসুপ্রোবিয়ারেন উন্ট মিশ ফম ফেয়ারকয়ফার বেরাটেন সু লাসেন, ভাস অফ্ট ফিল সাইট গেকস্টেট হাট।',
          en: 'In the past, I traveled in person to the city center for every purchase to try on clothes and get advice from sales clerks, which often took a lot of time.',
          bn: 'অতীতে যেকোনো কিছু কেনার জন্য আমি নিজে শহরের বাজারে যেতাম, যাতে জামাকাপড় ট্রায়াল দেওয়া যেত এবং সেলসম্যানের পরামর্শ নেওয়া যেত, তবে এতে অনেক সময় লাগত।'
        },
        {
          german: 'Heute bestelle ich Elektronikartikel und Bücher fast ausschließlich im Internet mit wenigen Klicks; frische Lebensmittel und Schuhe kaufe ich jedoch weiterhin am liebsten im Geschäft vor Ort.',
          pronunciationBn: 'হয়টে বেশ্টেলে ইশ ইলেকট্রনিক-আরটিকেল উন্ট ব্যূখার ফাস্ট আউসশ্লিসলিশ ইম ইন্টারনেট মিট ভেনিগেন ক্লিক্স; ফ্রিশে লেবেন্সমিটেল উন্ট শুহে কাউফে ইশ ইয়েডখ ভাইটারহিন আম লিRegionেন ইম গেশেফ্ট ফোর ওর্ট।',
          en: 'Today, I order electronics and books almost exclusively online with a few clicks; however, I still prefer buying fresh groceries and shoes in local stores.',
          bn: 'বর্তমানে ইলেকট্রনিক্স সামগ্রী ও বই আমি কেবল কয়েকটি ক্লিকেই অনলাইন থেকে কিনে ফেলি; তবে তাজা খাবার এবং জুতো আমি এখনও সরাসরি দোকানে গিয়ে কেনাই বেশি পছন্দ করি।'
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
          german: 'In den großen Städten von Bangladesch wie Dhaka boomt das Online-Shopping rasant, wobei viele Berufstätige wegen des dichten Verkehrs Lebensmittel und Kleidung per App mit Bezahlung bei Lieferung bestellen.',
          pronunciationBn: 'ইন ডেন গ্রোস্সেন শ্টেটেন ফন বাংলাদেশ ভি ঢাকা বুমট ডাস অনলাইন-শপিং রাসান্ট, ভোবাই ফিলে বেরুফসটেটিগে ভেগেন ডেস ডিশটেন ফেয়ারকেয়ার্স লেবেন্সমিটেল উন্ট ক্লাইডুং পেয়ার অ্যাপ মিট বেৎসালুং বাই লিফারুং বেশ্টেলেন।',
          en: 'In large cities of Bangladesh like Dhaka, online shopping is booming rapidly, with many professionals ordering groceries and clothing via apps with cash on delivery due to heavy traffic.',
          bn: 'বাংলাদেশের রাজধানী ঢাকার মতো বড় শহরগুলোতে অনলাইন শপিং দ্রুত জনপ্রিয় হচ্ছে; তীব্র যানজট এড়াতে কর্মজীবী মানুষ অ্যাপের মাধ্যমে ক্যাশ-অন-ডেলিভারিতে খাবার ও পোশাক কিনে থাকেন।'
        },
        {
          german: 'Auf dem Land und in kleinen Dörfern gehen die Menschen dagegen weiterhin traditionell auf den wöchentlichen Basar, weil dort Vertrauen, Handeln und persönliche Kontakte im Mittelpunkt stehen.',
          pronunciationBn: 'আউফ ডেম লান্ড উন্ট ইন ক্লাইনেন ড্যোয়ার্ফার্ন গেহেন ডি মেনশেন ডাগেগেন ভাইটারহিন ট্রাডিশনেল আউফ ডেন ভ্যোশেন্টলিশেন বাজার, ভাইল ডর্ট ফেয়ারট্রাউয়েন, হানডেলন উন্ট পেয়ারজ্যোনলিশে কনটাক্টে ইম মিটেলপুঙ্কট শ্টেহেন।',
          en: 'In the countryside and small villages, on the other hand, people still traditionally go to the weekly bazaar because trust, bargaining, and personal relationships are central there.',
          bn: 'অন্যদিকে গ্রামগঞ্জে মানুষ এখনো ঐতিহ্যবাহী সাপ্তাহিক হাটে গিয়ে কেনাকাটা করে, কারণ সেখানে পারস্পরিক বিশ্বাস, দরদাম করা এবং সরাসরি পরিচয়ের বিষয়টি সবচেয়ে বেশি গুরুত্ব পায়।'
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
          german: 'Ein klarer Vorteil des Online-Handels ist die ständige Verfügbarkeit rund um die Uhr, der einfache Preisvergleich und die bequeme Lieferung direkt bis an die eigene Haustür.',
          pronunciationBn: 'আইন ক্লারার ফোরটাইল ডেস অনলাইন-হানডেলস ইস্ট ডি শ্টেন্ডিগে ফেয়ারফ্যুগবারকাইট রুন্ড উম ডি উয়ার, ডেয়ার আইনফাখে প্রাইসফেয়ারগ্লাইখ উন্ট ডি বেকভেমে লিফারুং ডিরেক্ট বিস আন ডি আইগেনে হাউসট্যুর।',
          en: 'A clear advantage of online commerce is 24/7 availability, easy price comparison, and convenient delivery straight to one’s front door.',
          bn: 'অনলাইন শপিংয়ের একটি স্পষ্ট সুবিধা হলো দিনরাত ২৪ ঘণ্টা অর্ডার করার সুযোগ, সহজে পণ্যের দাম তুলনা করা এবং একদম ঘরের দরজায় পণ্য পৌঁছে যাওয়া।'
        },
        {
          german: 'Die Nachteile sind jedoch hohe Retourenquoten, enormer Verpackungsmüll und das drohende Aussterben von gemütlichen Fachgeschäften in unseren Innenstädten.',
          pronunciationBn: 'ডি নাখটাইলে জিন্ট ইয়েডখ হোহে রেটুরেন-কোওটেন, এনোর্মার ফেয়ারপাকুংস-ম্যুল উন্ট ডাস ড্রোয়েন্দে আউসশ্টের্বেন ফন গেম্যুটলিশেন ফাখগেশেফটেন ইন উনজারেন ইনেনশ্টেটেন।',
          en: 'The disadvantages, however, are high return rates, enormous packaging waste, and the threatened disappearance of cozy specialty shops in our city centers.',
          bn: 'তবে ক্ষতিকর দিক হলো পণ্য ফেরত দেওয়ার ঝামেলা, প্রচুর প্যাকেজিং বর্জ্য তৈরি এবং শহরের সুন্দর দোকানগুলোর ব্যবসা হারিয়ে বিলুপ্ত হওয়ার আশঙ্কা।'
        },
        {
          german: 'Meiner Meinung nach ist eine bewusste Kombination der ideale Weg: Standardartikel kann man online kaufen, aber hochwertige Kleidung und regionale Produkte sollte man im Geschäft erwerben, um lokale Händler zu unterstützen.',
          pronunciationBn: 'মাইনার মাইনুং নাখ ইস্ট আইনে বেভুস্টে কম্বিনাতসিওন ডেয়ার ইডেয়ালে ভেগ: স্ট্যান্ডার্ড-আরটিকেল কান মান অনলাইন কাউফেন, আবার হোহভের্টিগে ক্লাইডুং উন্ট রেগিওনালে প্রডাক্টে জল্টে মান ইম গেশেফ্ট এয়ারভের্বেন, উম লোকালে হেন্ডলার সু উন্টারশ্ট্যুৎসেন।',
          en: 'In my opinion, a conscious combination is the ideal way: standard items can be bought online, but high-quality clothing and regional products should be purchased in stores to support local merchants.',
          bn: 'আমার মতে সচেতন সমন্বয়ই হলো সর্বোত্তম উপায়: সাধারণ জিনিস অনলাইনে কেনা যেতে পারে, কিন্তু মানসম্মত জামাকাপড় ও স্থানীয় পণ্য সরাসরি দোকান থেকে কেনা উচিত যাতে স্থানীয় ব্যবসায়ীরা টিকে থাকেন।'
        }
      ]
    },

    // Folie 5: Abschluss & Dank (পয়েন্ট ১০)
    {
      number: 5,
      title: {
        en: 'Folie 5: Conclusion and Transition to Discussion',
        bn: 'স্লাইড ৫: সমাপ্তি ও ধন্যবাদ'
      },
      sentences: [
        {
          german: 'Damit bin ich am Ende meines Vortrags angekommen. Ich bedanke mich herzlich für Ihre Aufmerksamkeit und freue mich auf Ihre Fragen.',
          pronunciationBn: 'ডামিট বিন ইশ আম এন্ডে মাইনেস ভোরট্রাগস আনগেকমেন। ইশ বেডাঙ্কে মিশ হেয়ার্ৎসলিশ ফ্যুয়ার ইয়াহরে আউফমের্কজ়ামকাইট উন্ট ফ্রয়ে মিশ আউফ ইয়াহরে ফ্রাগেন।',
          en: 'With that, I have reached the end of my presentation. I warmly thank you for your attention and look forward to your questions.',
          bn: 'এভাবেই আমি আমার বক্তব্যের শেষপ্রান্তে পৌঁছে গেছি। মনোযোগ সহকারে শোনার জন্য সবাইকে আন্তরিক ধন্যবাদ এবং এখন সানন্দে আপনাদের প্রশ্নের উত্তর দিতে প্রস্তুত।'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 3: ÜBER DIE PRÄSENTATION SPRECHEN (DiscussionPrompt)
// =========================================================================
const teil3Discussion: DiscussionPrompt = {
  id: 'sprechen_b1_l05_t3',
  level: 'B1',
  lessonNumber: 5,
  prompt: {
    en: 'Your partner gives feedback on your presentation and asks: "Do you believe that physical retail stores will completely disappear in the future because of online shopping giants?"',
    bn: 'আপনার পার্টনার প্রেজেন্টেশনের ওপর মতামত দিয়ে প্রশ্ন করছেন: "তুমি কি মনে করো অনলাইন জায়ান্টদের কারণে ভবিষ্যতে সরাসরি কেনাকাটার দোকানগুলো পুরোপুরি নিশ্চিহ্ন হয়ে যাবে?"'
  },
  mustInclude: [
    {
      en: 'Praise the presentation structure and clear argument contrast.',
      bn: 'উপস্থাপনার গোছানো গঠন ও স্পষ্ট তুলনামূলক যুক্তির প্রশংসা করুন।'
    },
    {
      en: 'Answer by explaining that emotional shopping experience, immediate testing, and personal advice cannot be replaced completely by websites.',
      bn: 'সরাসরি দেখে কেনার অনুভূতি, তাৎক্ষণিক পরখ করা এবং ব্যক্তিগত পরামর্শের প্রয়োজনীয়তা তুলে ধরে উত্তর দিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not simply answer "No, never"; develop your response using "zwar... aber" or "solange".',
      bn: 'সরাসরি "না" বলে শেষ না করে "zwar... aber" বা "solange" দিয়ে যুক্তি পূর্ণাঙ্গ করুন।'
    }
  ],
  sampleAnswer: {
    id: 'sprechen_b1_l05_sample_ans',
    level: 'B1',
    group: 'Opinion',
    german: 'Das ist ein sehr interessanter Gedanke. Zwar werden reine Standardgeschäfte weiter unter Druck geraten, aber Läden, die ein echtes Einkaufserlebnis, kompetente Beratung und sofortige Verfügbarkeit bieten, werden niemals verschwinden. Viele Menschen möchten Produkte vor dem Kauf mit allen Sinnen erleben, Kaffee trinken und den Bummel durch die Stadt als Freizeitaktivität genießen.',
    pronunciationBn: 'ডাস ইস্ট আইন সেয়ার ইন্টেরেসান্টার গেডাঙ্কে। স্ভার ভের্ডেন রাইনে স্ট্যান্ডার্ড-গেশেফ্টে ভাইটার উন্টার ড্রুক গেরাটেন, আবার লেডেন, ডি আইন এশ্টেস আইনকাউফস-এয়ারলেবনিস, কম্পেটেন্টে বেরাটুং উন্ট জোফোরটিগে ফেয়ারফ্যুগবারকাইট বিটেন, ভের্ডেন নিমালস ফেয়ারশভিন্ডেন। ফিলে মেনশেন ম্যোক্সটেন প্রডাক্টে ফোর ডেম কাউফ মিট আলেন জিনেন এয়ারলেবেন, কাফে ট্রিঙ্কেন উন্ট ডেন বুমেল ডুর্খ ডি শ্টাডট আলস ফ্রাইসাইট-আকটিভিটেট গেনিসেন।',
    en: 'That is a very interesting thought. While pure standard shops will continue to face pressure, stores that offer a genuine shopping experience, competent advice, and immediate availability will never disappear. Many people want to experience products with all senses before purchasing, drink coffee, and enjoy strolling through the city as a leisure activity.',
    bn: 'এটি অত্যন্ত চমৎকার একটি ভাবনা। সাধারণ পণ্য বিক্রির দোকানগুলো চাপে পড়লেও যেসব দোকান গ্রাহককে ভালো অভিজ্ঞতা, দক্ষ পরামর্শ এবং সাথে সাথে পণ্য পাওয়ার নিশ্চয়তা দেয়, সেগুলো কখনোই হারিয়ে যাবে না। বহু মানুষ কেনার আগে জিনিসটি হাত দিয়ে ছুঁয়ে দেখতে চান, চা-কফি খেতে চান এবং শহরে ঘুরে বেড়ানোকে ছুটির দিনের আনন্দ হিসেবে উপভোগ করেন।'
  }
};

// =========================================================================
// EXPORT 1: sprechenB1Lesson5 (SpeakingTaskItem[])
// =========================================================================
export const sprechenB1Lesson5: SpeakingTaskItem[] = [
  {
    kind: 'planning',
    lessonNumber: 5,
    task: teil1Plan
  },
  {
    kind: 'presentation',
    lessonNumber: 5,
    task: teil2Presentation
  },
  {
    kind: 'discussion',
    lessonNumber: 5,
    task: teil3Discussion
  }
];

// =========================================================================
// EXPORT 2: sprechenRedemittelB1Lesson5 (SpeakingPhrase[])
// =========================================================================
export const sprechenRedemittelB1Lesson5: SpeakingPhrase[] = [
  // --- Teil 1: Umzugshilfe Redemittel ---
  {
    id: 'sm_b1_l05_red_01',
    level: 'B1',
    group: 'Planung: Vorschlag',
    german: 'Wann wollen wir am Samstag mit dem Umzug anfangen?',
    pronunciationBn: 'ভান ভলেন ভিয়ার আম জামস্টাক মিট ডেম উমসুক আনফাঙেন?',
    en: 'When do we want to start with the move on Saturday?',
    bn: 'শনিবার আমরা কখন বাসা বদলের কাজ শুরু করব?'
  },
  {
    id: 'sm_b1_l05_red_02',
    level: 'B1',
    group: 'Planung: Werkzeug',
    german: 'Wir sollten unbedingt Akkuschrauber und Arbeitshandschuhe mitnehmen.',
    pronunciationBn: 'ভিয়ার জল্টেন উনবেডিঙ্কট আকুশ্ট্রাউবার উন্ট আরবাইটস-হান্টশুহে মিটনেমেন।',
    en: 'We definitely should bring along cordless screwdrivers and work gloves.',
    bn: 'আমাদের অবশ্যই কর্ডলেস ড্রিল এবং কাজের গ্লাভস সাথে নেওয়া উচিত।'
  },
  {
    id: 'sm_b1_l05_red_03',
    level: 'B1',
    group: 'Planung: Einwand & Gegenvorschlag',
    german: 'Mit normalen Autos schaffen wir das nicht. Lass uns einen Transporter mieten.',
    pronunciationBn: 'মিট নরমালে আউটোস শাফেন ভিয়ার ডাস নিশ্ট। লাস উনস আইনেন ট্রান্সপোর্টার মিটেন।',
    en: 'We won’t manage with regular cars. Let’s rent a van.',
    bn: 'সাধারণ গাড়ি দিয়ে আমরা পারব না। চলো একটা বড় ভ্যান ভাড়া করি।'
  },
  {
    id: 'sm_b1_l05_red_04',
    level: 'B1',
    group: 'Planung: Verpflegung',
    german: 'Für die Helfer bestellen wir mittags Pizza und besorgen ausreichend Getränke.',
    pronunciationBn: 'ফ্যুয়ার ডি হেলফার বেশ্টেলেন ভিয়ার মিটাক্স পিৎসা উন্ট বেজরগেন আউসরাইশেন্ট গেট্রেঙ্কে।',
    en: 'For the helpers we will order pizza at noon and get plenty of drinks.',
    bn: 'সাহায্যকারীদের জন্য আমরা দুপুরে পিৎজা অর্ডার করব এবং পর্যাপ্ত পানীয় রাখব।'
  },
  {
    id: 'sm_b1_l05_red_05',
    level: 'B1',
    group: 'Planung: Aufgabenverteilung',
    german: 'Ich hole den Mietwagen ab und du bringst die Werkzeuge mit.',
    pronunciationBn: 'ইশ হোলে ডেন মিটভাগেন আব উন্ট দু ব্রিংসট ডি ভের্কৎসয়গে মিট।',
    en: 'I will pick up the rental van and you bring along the tools.',
    bn: 'আমি ভাড়ার ভ্যানগাড়িটি নিয়ে আসব এবং তুমি যন্ত্রপাতি সাথে নিয়ে আসবে।'
  },

  // --- Teil 2: Online-Shopping Redemittel ---
  {
    id: 'sm_b1_l05_red_06',
    level: 'B1',
    group: 'Präsentation: Einleitung',
    german: 'In meinem Vortrag geht es um das Thema Online-Shopping im Vergleich zum traditionellen Einkauf.',
    pronunciationBn: 'ইন মাইনেম ভোরট্রাক গেহ্ট এস উম ডাস টেমা অনলাইন-শপিং ইম ফেয়ারগ্লাইখ সুম ট্রাডিশনেলেন আইনকাউফ।',
    en: 'My presentation is about online shopping compared to traditional shopping.',
    bn: 'আমার প্রেজেন্টেশনটি সনাতন কেনাকাটার তুলনায় অনলাইন শপিংয়ের ওপর।'
  },
  {
    id: 'sm_b1_l05_red_07',
    level: 'B1',
    group: 'Präsentation: Erfahrung',
    german: 'Standardprodukte kaufe ich im Netz, Kleidung aber lieber im Geschäft vor Ort.',
    pronunciationBn: 'স্ট্যান্ডার্ড-প্রডাক্টে কাউফে ইশ ইম নেৎস, ক্লাইডুং আবার লিবার ইম গেশেফ্ট ফোর ওর্ট।',
    en: 'I buy standard products on the internet, but clothing preferably in local shops.',
    bn: 'সাধারণ জিনিস আমি ইন্টারনেটে কিনি, তবে পোশাক সরাসরি দোকানে গিয়ে কিনতেই পছন্দ করি।'
  },
  {
    id: 'sm_b1_l05_red_08',
    level: 'B1',
    group: 'Präsentation: Heimatland',
    german: 'In den Städten Bangladeschs bestellen viele Menschen online per Nachnahme.',
    pronunciationBn: 'ইন ডেন শ্টেটেন বাংলাদেশস বেশ্টেলেন ফিলে মেনশেন অনলাইন পেয়ার নাখনাPassমে।',
    en: 'In the cities of Bangladesh, many people order online using cash on delivery.',
    bn: 'বাংলাদেশের শহরগুলোতে বহু মানুষ অনলাইনে ক্যাশ-অন-ডেলিভারিতে পণ্য কিনে থাকেন।'
  },
  {
    id: 'sm_b1_l05_red_09',
    level: 'B1',
    group: 'Präsentation: Vorteile',
    german: 'Ein großer Pluspunkt ist die Zeitersparnis und die bequeme Lieferung nach Hause.',
    pronunciationBn: 'আইন গ্রোসার প্লাসপুনক্ট ইস্ট ডি সাইট-এয়ারশ্পারনিস উন্ট ডি বেকভেমে লিফারুং নাখ হাউজে।',
    en: 'A major plus point is time saving and convenient delivery to the home.',
    bn: 'একটি বড় ইতিবাচক দিক হলো সময় বাঁচানো এবং ঘরে বসে সহজে পণ্য পাওয়া।'
  },
  {
    id: 'sm_b1_l05_red_10',
    level: 'B1',
    group: 'Präsentation: Nachteile',
    german: 'Nachteilig sind der viele Verpackungsmüll und der Mangel an persönlicher Beratung.',
    pronunciationBn: 'নাখটাইলিশ জিন্ট ডেয়ার ফিলে ফেয়ারপাকুংস-ম্যুল উন্ট ডেয়ার মাঙেল আন পেয়ারজ্যোনলিশার বেরাটুং।',
    en: 'Disadvantageous are the large amounts of packaging waste and the lack of personal advice.',
    bn: 'অসুবিধা হলো প্রচুর মোড়কের ময়লা তৈরি হওয়া এবং সরাসরি ভালো পরামর্শের অভাব।'
  },
  {
    id: 'sm_b1_l05_red_11',
    level: 'B1',
    group: 'Präsentation: Meinung',
    german: 'Man sollte lokale Fachhändler unterstützen, um unsere Innenstädte lebendig zu halten.',
    pronunciationBn: 'মান জল্টে লোকালে ফাখহেন্ডলার উন্টারশ্ট্যুৎসেন, উম উনজারে ইনেনশ্টেটে লেবেন্ডিশ সু হাল্টেন।',
    en: 'One should support local specialized dealers to keep our city centers vibrant.',
    bn: 'শহরের প্রাণচাঞ্চল্য টিকিয়ে রাখতে স্থানীয় বিশেষায়িত ব্যবসায়ীদের সহায়তা করা উচিত।'
  },
  {
    id: 'sm_b1_l05_red_12',
    level: 'B1',
    group: 'Präsentation: Abschluss',
    german: 'Damit beende ich meinen Vortrag und bedanke mich für Ihre Aufmerksamkeit.',
    pronunciationBn: 'ডামিট বেএন্ডে ইশ মাইনেন ভোরট্রাক উন্ট বেডাঙ্কে মিশ ফ্যুয়ার ইয়াহরে আউফমের্কজ়ামকাইট।',
    en: 'With this, I conclude my presentation and thank you for your attention.',
    bn: 'এভাবেই আমি আমার বক্তব্য শেষ করছি এবং মনোযোগের জন্য ধন্যবাদ জানাচ্ছি।'
  },

  // --- Teil 3: Diskussion Redemittel ---
  {
    id: 'sm_b1_l05_red_13',
    level: 'B1',
    group: 'Diskussion: Rückmeldung',
    german: 'Deine Argumente zur Müllproblematik beim Online-Kauf fand ich sehr einleuchtend.',
    pronunciationBn: 'ডাইনে আরগুমেন্টে সুর ম্যুলপ্রোব্লেমাটিক বাইম অনলাইন-কাউফ ফান্ট ইশ সেয়ার আইনলয়শটেন্ড।',
    en: 'I found your arguments on the waste issue with online purchases very convincing.',
    bn: 'অনলাইন কেনাকাটায় বর্জ্যের সমস্যার ওপর তোমার যুক্তিটি আমার কাছে খুব সুস্পষ্ট মনে হয়েছে।'
  },
  {
    id: 'sm_b1_l05_red_14',
    level: 'B1',
    group: 'Diskussion: Frage',
    german: 'Was kaufst du persönlich auf gar keinen Fall im Internet?',
    pronunciationBn: 'ভাস কাউফস্ট দু পেয়ারজ্যোনলিশ আউফ গার কাইনেন ফাল ইম ইন্টারনেট?',
    en: 'What do you personally never buy on the internet under any circumstances?',
    bn: 'ব্যক্তিগতভাবে তুমি কোন জিনিসটি ইন্টারনেটে কখনোই কিনবে না?'
  },
  {
    id: 'sm_b1_l05_red_15',
    level: 'B1',
    group: 'Diskussion: Antwort',
    german: 'Schuhe und maßgeschneiderte Kleidung kaufe ich niemals online, weil die Passform exakt sein muss.',
    pronunciationBn: 'শুহে উন্ট মাসগেশ্নাইডার্টে ক্লাইডুং কাউফে ইশ নিমালস অনলাইন, ভাইল ডি পাসফর্ম একজাক্ট জাইন মুস।',
    en: 'I never buy shoes and custom-tailored clothes online because the fit must be exact.',
    bn: 'জুতো এবং মাপমতো বানানো পোশাক আমি কখনোই অনলাইনে কিনি না, কারণ এগুলোর সঠিক মাপ জরুরি।'
  }
];