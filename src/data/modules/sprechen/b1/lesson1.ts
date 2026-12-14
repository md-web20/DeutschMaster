import type {
  SpeakingTaskItem,
  PlanningTask,
  PresentationTopic,
  DiscussionPrompt,
  SpeakingPhrase
} from '../../../../types/modules';

// =========================================================================
// TEIL 1: GEMEINSAM ETWAS PLANEN (PlanningTask)
// Thema: Abschiedsparty für Thomas planen (৮টি বাস্তবসম্মত ধাপ)
// =========================================================================
const teil1Plan: PlanningTask = {
  id: 'sprechen_b1_l01_t1',
  level: 'B1',
  lessonNumber: 1,
  title: 'Teil 1: Abschiedsparty für Thomas organisieren',
  titleBn: 'অংশ ১: সহকর্মী থমাসের বিদায় অনুষ্ঠান পরিকল্পনা',
  situation: {
    en: 'Your colleague Thomas is leaving the company after five years. You and your partner want to organize a farewell party for him.',
    bn: 'আপনার সহকর্মী থমাস পাঁচ বছর পর কোম্পানি ছেড়ে যাচ্ছেন। আপনি এবং আপনার পার্টনার মিলে তার জন্য একটি বিদায় অনুষ্ঠানের (Abschiedsparty) পরিকল্পনা করছেন।'
  },
  stepByStepGuide: [
    {
      stepTitle: {
        en: 'Step 1: Date and Time',
        bn: 'ধাপ ১: দিন ও সময় নির্ধারণ'
      },
      instruction: {
        en: 'Agree on an exact date and starting time when everyone has free time.',
        bn: 'সুনির্দিষ্ট দিন ও সময় প্রস্তাব করুন যাতে পরদিন কারো কাজের চাপ না থাকে।'
      },
      starterPhrase: 'Was hältst du vom nächsten Freitag ab 18:00 Uhr?'
    },
    {
      stepTitle: {
        en: 'Step 2: Location',
        bn: 'ধাপ ২: স্থান নির্বাচন'
      },
      instruction: {
        en: 'Compare between a restaurant reservation and celebrating in the office conference room.',
        bn: 'রেস্তোরাঁর টেবিল নাকি অফিস কনফারেন্স রুম—যুক্তি দিয়ে সিদ্ধান্ত নিন।'
      },
      starterPhrase: 'Sollen wir einen Tisch reservieren oder lieber im Konferenzraum bleiben?'
    },
    {
      stepTitle: {
        en: 'Step 3: Guest List',
        bn: 'ধাপ ৩: অতিথি তালিকা'
      },
      instruction: {
        en: 'Decide whether to invite just the core project team or the entire department including the manager.',
        bn: 'শুধু কোর টিম নাকি ম্যানেজারসহ পুরো ডিপার্টমেন্টকে আমন্ত্রণ জানানো হবে।'
      },
      starterPhrase: 'Wen laden wir alles ein? Nur unser Team oder die gesamte Abteilung?'
    },
    {
      stepTitle: {
        en: 'Step 4: Food and Drinks',
        bn: 'ধাপ ৪: খাবার ও পানীয়'
      },
      instruction: {
        en: 'Suggest an international potluck buffet instead of expensive catering.',
        bn: 'দামি ক্যাটারিংয়ের বদলে সবার অংশগ্রহণে পটলাক বুফের প্রস্তাব দিন।'
      },
      starterPhrase: 'Wie organisieren wir das Essen? Wir könnten ein Buffet machen.'
    },
    {
      stepTitle: {
        en: 'Step 5: Budget and Gift',
        bn: 'ধাপ ৫: বাজেট ও উপহার'
      },
      instruction: {
        en: 'Collect money from everyone to purchase a meaningful gift related to Thomas’s hobbies.',
        bn: 'সবার চাঁদা থেকে থমাসের পছন্দের একটি উপযুক্ত উপহার কেনার প্রস্তাব দিন।'
      },
      starterPhrase: 'Wie viel Geld sammeln wir ein? Thomas wandert doch so gern.'
    },
    {
      stepTitle: {
        en: 'Step 6: Program and Activity',
        bn: 'ধাপ ৬: বিদায়ী আয়োজন'
      },
      instruction: {
        en: 'Propose entertainment or a special memory item for the celebration.',
        bn: 'স্মরণীয় কোনো অ্যাক্টিভিটি বা আয়োজনের প্রস্তাব পেশ করুন।'
      },
      starterPhrase: 'Was machen wir als Programm? Eine Rede oder eine Fotocollage?'
    },
    {
      stepTitle: {
        en: 'Step 7: Objection and Counter-proposal',
        bn: 'ধাপ ৭: দ্বিমত ও বিকল্প প্রস্তাব'
      },
      instruction: {
        en: 'Politely object to an idea with sound reasoning and propose a practical alternative.',
        bn: 'কোনো একটি ভাবনায় আপত্তি জানিয়ে বিকল্প যৌক্তিক প্রস্তাব দিন (পরীক্ষক এটি মাস্ট খোঁজেন)।'
      },
      starterPhrase: 'Ehrlich gesagt finde ich das etwas unruhig. Wäre ein Erinnerungsbuch nicht viel schöner?'
    },
    {
      stepTitle: {
        en: 'Step 8: Final Agreement & Task Division',
        bn: 'ধাপ ৮: একমত হওয়া ও দায়িত্ব বণ্টন'
      },
      instruction: {
        en: 'Summarize who takes care of invitations, gifts, and room setup.',
        bn: 'কে ইনভাইটেশন পাঠাবে, কে উপহার কিনবে আর কে রুম গোছাবে—তা ভাগ করে নিন।'
      },
      starterPhrase: 'Lass uns zusammenfassen: Ich besorge das Geschenk und du schickst die Einladungen.'
    }
  ],
  mustInclude: [
    {
      en: 'State the exact day and time (e.g., next Friday at 6:00 PM).',
      bn: 'সুনির্দিষ্ট দিন ও সময় উল্লেখ করুন (যেমন: আগামী শুক্রবার সন্ধ্যা ৬:০০ টায়)।'
    },
    {
      en: 'Formulate a polite counter-proposal with clear reasoning.',
      bn: 'যৌক্তিক কারণ দর্শিয়ে একটি মার্জিত পাল্টা বিকল্প প্রস্তাব দিন।'
    },
    {
      en: 'Explicitly divide the organizational tasks before ending.',
      bn: 'কথোপকথন শেষ করার আগে স্পষ্ট দায়িত্ব বণ্টন নিশ্চিত করুন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not just answer with simple "Yes" or "No" without justification.',
      bn: 'যুক্তি ছাড়া শুধু "হ্যাঁ" বা "না" বলে চুপ থাকবেন না।'
    },
    {
      en: 'Avoid delivering a monologue; constantly engage and ask your partner.',
      bn: 'একটানা মনোলগ দেওয়া এড়িয়ে চলুন; পার্টনারের মতামত যাচাই করুন।'
    }
  ],
  steps: [
    // ১. Wann?
    {
      id: 'step_1_time',
      title: {
        en: '1. Date & Time (Wann?)',
        bn: '১. সময় ও তারিখ নির্ধারণ'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Hallo Sarah, hast du gehört, dass Thomas uns nächsten Monat verlässt? Wir sollten unbedingt eine Abschiedsparty für ihn planen. Wie passt es dir nächsten Freitag ab 18:00 Uhr?',
          pronunciationBn: 'হালো সারা, হাস্ট দু গেহ্যোয়ার্ট, ডাস টমাস উনস নেশ্সতেন মোনাট ফেয়ারলেস্স্ট? ভিয়ার জল্টেন উনবেডিঙ্কট আইনে আবশিডসপার্টি ফ্যুয়ার ইন প্লানেন। ভি পাস্ট এস ডিয়ার নেশ্সতেন ফ্রাইতাক আব আখৎসেন্ট উয়ার?',
          en: 'Hello Sarah, did you hear that Thomas is leaving us next month? We definitely should plan a farewell party for him. How does next Friday from 6:00 PM suit you?',
          bn: 'হ্যালো সারা, তুমি কি শুনেছ যে থমাস আগামী মাসে আমাদের ছেড়ে চলে যাচ্ছে? আমাদের অবশ্যই তার জন্য একটি বিদায় অনুষ্ঠান প্ল্যান করা উচিত। আগামী শুক্রবার সন্ধ্যা ৬টা থেকে তোমার কেমন হবে?'
        },
        {
          speaker: 'Speaker B',
          german: 'Hallo! Ja, das ist wirklich traurig. Nächster Freitag, der 24. Oktober, passt mir sehr gut, weil am Wochenende niemand früh aufstehen muss.',
          pronunciationBn: 'হালো! ইয়া, ডাস ইস্ট ভির্কলিশ ট্রাউরিশ। নেশ্সতার ফ্রাইতাক, ডেয়ার ফিয়ার-উন্ট-ৎস্ভানৎসিশ্টে ওক্টোবার, পাস্ট মিয়ার সেয়ার গুট, ভাইল আম ভখেন-এন্ডে নিমান্ড ফ্র্যু আউফ-স্টেহেন্দ মুস।',
          en: 'Hello! Yes, that is really sad. Next Friday, October 24th, suits me very well because no one has to get up early on the weekend.',
          bn: 'হ্যালো! হ্যাঁ, এটা সত্যিই দুঃখজনক। আগামী শুক্রবার ২৪শে অক্টোবর আমার জন্য খুব সুবিধার, কারণ সপ্তাহান্তে কাউকে ভোরে উঠতে হবে না।'
        }
      ]
    },

    // ২. Wo?
    {
      id: 'step_2_location',
      title: {
        en: '2. Location (Wo?)',
        bn: '২. স্থান নির্ধারণ'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Perfekt. Wo wollen wir eigentlich feiern? Sollen wir einen Tisch im Restaurant reservieren oder lieber im Konferenzraum im Büro bleiben?',
          pronunciationBn: 'পেয়ারফেক্ট। ভো ভলেন ভিয়ার আইগেন্টলিশ ফায়ার্ন? জলেন ভিয়ার আইনেন টিশ ইম রেস্তোরাঁ রেসারভিয়ারেন ওডার লিবার ইম কনফারেন্স-রাউম ইম ব্যুরো ব্লাইবেন?',
          en: 'Perfect. Where do we actually want to celebrate? Should we reserve a table in a restaurant or rather stay in the office conference room?',
          bn: 'পারফেক্ট। আমরা আসলে কোথায় অনুষ্ঠান করব? আমরা কি কোনো রেস্তোরাঁয় টেবিল বুক করব নাকি অফিসের কনফারেন্স রুমেই আয়োজন করব?'
        },
        {
          speaker: 'Speaker B',
          german: 'Ich finde den Konferenzraum viel besser. Dort ist es persönlicher, wir können eigene Musik hören und stören niemanden.',
          pronunciationBn: 'ইশ ফাইন্ডে ডেন কনফারেন্স-রাউম ফিল বেসার। ডর্ট ইস্ট এস পেয়ারজ্যোনলিশার, ভিয়ার ক্যোনেন আইগেনে মুসিক হ্যোয়ারেন উন্ট শ্ট্যোয়ারেন নিমান্ডেন।',
          en: 'I find the conference room much better. It is more personal there, we can listen to our own music, and we will not disturb anyone.',
          bn: 'আমার মনে হয় কনফারেন্স রুম অনেক ভালো। সেখানে পরিবেশটা ঘরোয়া হবে, আমরা নিজেদের গান বাজাতে পারব এবং কাউকে বিরক্তও করব না।'
        }
      ]
    },

    // ৩. Wer?
    {
      id: 'step_3_guests',
      title: {
        en: '3. Guest List (Wer?)',
        bn: '৩. অতিথি নির্ধারণ'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Da hast du recht. Wen laden wir alles ein? Nur unser enges Team oder die gesamte Abteilung inklusive Chef?',
          pronunciationBn: 'ডা হাস্ট দু রেশ্ট। ভেন লাডেন ভিয়ার আলেস আইন? নুর উনজার এঙ্গেস টিম ওডার ডি গেজামটে আবতাইলাং ইঙ্ক্লুজিভে শেফ?',
          en: 'You are right. Whom are we inviting? Just our close team or the entire department including the boss?',
          bn: 'তুমি ঠিক বলেছ। আমরা কাদের দাওয়াত দেব? শুধু আমাদের ঘনিষ্ঠ টিম নাকি বসসহ পুরো ডিপার্টমেন্ট?'
        },
        {
          speaker: 'Speaker B',
          german: 'Thomas hat mit vielen Kollegen zusammengearbeitet. Lass uns alle 15 Kollegen aus der Abteilung und natürlich Herrn Müller einladen.',
          pronunciationBn: 'টমাস হাট মিট ফিলেন কোলেগেন সুসামেন-গেআরবাইট্যেট। লাস উনস আলে ফ্যুনফটসেন কোলেগেন আউস ডিয়ার আবতাইলাং উন্ট নাট্যুয়ারলিশ হেরন ম্যুলার আইনলাডেন।',
          en: 'Thomas has worked with many colleagues. Let’s invite all 15 colleagues from the department and of course Mr. Müller.',
          bn: 'থমাস অনেকের সাথেই কাজ করেছে। চলো ডিপার্টমেন্টের ১৫ জন সহকর্মী এবং অবশ্যই মিস্টার মুলারকে আমন্ত্রণ জানাই।'
        }
      ]
    },

    // ৪. Was mitbringen?
    {
      id: 'step_4_food',
      title: {
        en: '4. Food & Drinks (Was mitbringen?)',
        bn: '৪. খাবার ও পানীয়'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Gut, dann sind wir rund 16 Personen. Wie organisieren wir das Essen? Ein Partyservice wäre wahrscheinlich ziemlich teuer.',
          pronunciationBn: 'গুট, ডান জিন্ট ভিয়ার রুন্ড জেশৎসেন্ট পেয়ারজোনেন। ভি অর্গানাইজিয়ারেন ভিয়ার ডাস এসেন? আইন পার্টি-সার্ভিস ভেয়ারে ভার্শাইনলিশ সিমলিশ টয়ার।',
          en: 'Good, then we are about 16 people. How do we organize the food? A catering service would probably be quite expensive.',
          bn: 'বেশ, তাহলে আমরা প্রায় ১৬ জন হচ্ছি। খাবারের আয়োজন কীভাবে করব? ক্যাটারিং সার্ভিস নিলে তো বেশ খরচ পড়ে যাবে।'
        },
        {
          speaker: 'Speaker B',
          german: 'Stimmt. Wir können ein internationales Mitbring-Buffet machen: Jeder bringt eine Kleinigkeit wie Salate oder Fingerfood mit, und ich besorge die Getränke.',
          pronunciationBn: 'শ্টিম্ট। ভিয়ার ক্যোনেন আইন ইন্টারন্যাশনালিস মিটব্রিং-বুফে মাখেন: ইয়েডার ব্রিংট আইনে ক্লাইনিশকাইট ভি সালাটে ওডার ফিঙ্গারফুড মিট, উন্ট ইশ বেজরগে ডি গেট্রেঙ্কে।',
          en: 'Right. We can make an international potluck buffet: everyone brings a little something like salads or finger food, and I will get the drinks.',
          bn: 'ঠিক। আমরা একটা ইন্টারন্যাশনাল পটলাক বুফে করতে পারি: প্রত্যেকে সালাদ বা ফিঙ্গারফুডের মতো খাবার আনবে, আর আমি পানীয়ের ব্যবস্থা করব।'
        }
      ]
    },

    // ৫. Kosten / Geschenk?
    {
      id: 'step_5_budget_gift',
      title: {
        en: '5. Budget & Gift (Kosten / Geschenk)',
        bn: '৫. বাজেট ও উপহার'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Ausgezeichnete Idee! Wie viel Geld sollten wir für sein Geschenk einsammeln? Thomas wandert doch so gern am Wochenende.',
          pronunciationBn: 'আউসগেৎসায়খনেটে ইডে! ভি ফিল গেল্ড জল্টেন ভিয়ার ফ্যুয়ার সাইন গেশেঙ্ক আইনসামেলন? টমাস ভান্ডারট ডখ জো গেয়ার্ন আম ভখেন-এন্ডে।',
          en: 'Excellent idea! How much money should we collect for his gift? Thomas loves hiking on weekends, after all.',
          bn: 'দারুণ বুদ্ধি! তার উপহারের জন্য কত করে টাকা তোলা যায়? থমাস তো উইকএন্ডে পাহাড়ে হাইকিং করতে ভীষণ ভালোবাসে।'
        },
        {
          speaker: 'Speaker B',
          german: 'Wenn jeder 10 Euro beisteuert, haben wir 160 Euro. Davon können wir einen 120-Euro-Gutschein für ein Bergsportgeschäft und Blumen kaufen.',
          pronunciationBn: 'ভেন ইয়েডার সেন অয়রো বাইশ্টয়্যার্ট, হাব্বেন ভিয়ার হুন্ডার্ট-জেশৎসিশ অয়রো। ডাভন ক্যোনেন ভিয়ার আইনেন হুন্ডার্ট-ৎস্ভানৎসিশ-অয়রো-গুটশাইন ফ্যুয়ার আইন বের্গস্পোর্ট-গেশেফ্ট উন্ট ব্লুমেন কাউফেন।',
          en: 'If everyone contributes 10 euros, we have 160 euros. With that, we can buy a 120-euro voucher for a mountain sports store and flowers.',
          bn: 'সবাই ১০ ইউরো করে দিলে ১৬০ ইউরো উঠবে। তা থেকে আমরা মাউন্টেন স্পোর্টস দোকানের ১২০ ইউরোর ভাউচার এবং সুন্দর ফুল কিনতে পারব।'
        }
      ]
    },

    // ৬. Programm?
    {
      id: 'step_6_program',
      title: {
        en: '6. Program (Aktivitäten)',
        bn: '৬. সাংস্কৃতিক আয়োজন ও বিনোদন'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Das wird ihn freuen! Was hältst du davon, wenn wir eine digitale Fotocollage mit Bildern der letzten fünf Jahre an die Wand projizieren?',
          pronunciationBn: 'ডাস ভির্ড ইন ফ্রয়েন! ভাস হেল্টস্ট দু ডাভন, ভেন ভিয়ার আইনে ডিজিটালে ফটো-কোলাশ মিট বিল্ডার্ন ডিয়ার লেৎসতেন ফ্যুনফ ইয়াহরে আন ডি ভান্ড প্রইয়িৎসিয়ারেন?',
          en: 'He will love that! What do you think about projecting a digital photo collage with pictures of the last five years onto the wall?',
          bn: 'এটা ও দারুণ পছন্দ করবে! গত ৫ বছরের স্মৃতির ছবি দিয়ে একটা ডিজিটাল ফটো কোলাজ প্রজেক্টরে দেখালে কেমন হয়?'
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
          german: 'Ehrlich gesagt finde ich eine Fotocollage etwas hektisch, und wir haben nicht genug Fotos. Wäre es nicht schöner, wenn wir ein Erinnerungsbuch kaufen, in das jeder handschriftlich Grüße hineinschreibt?',
          pronunciationBn: 'এয়ার্লিশ গেজাক্ট ফাইন্ডে ইশ আইনে ফটো-কোলাশ এটভাস হেকটিশ, উন্ট ভিয়ার হাব্বেন নিশ্ট গেনুক ফটোজ। ভেয়ারে এস নিশ্ট শ্যোনার, ভেন ভিয়ার আইন এরইনারুংস-বুখ কাউফেন, ইন ডাস ইয়েডার হান্ট-শ্রিফটলিশ গ্র্যুসে হিনাইন-শ্রাইব্ট?',
          en: 'Honestly, I find a photo collage a bit hectic, and we do not have enough photos. Wouldn’t it be nicer if we bought a memory book where everyone writes handwritten greetings?',
          bn: 'সত্যি বলতে ফটো কোলাজ দেখানো কিছুটা ঝামেলার হবে এবং আমাদের কাছে পর্যাপ্ত ছবিও নেই। আমরা যদি একটি স্মৃতিগ্রন্থ কিনি যাতে সবাই হাতে লিখে শুভেচ্ছা জানাবে, সেটা কি আরও ভালো হবে না?'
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
          german: 'Das ist ein hervorragender Gegenvorschlag! Fassen wir zusammen: Ich kaufe das Buch, sammle das Geld ein und besorge den Gutschein.',
          pronunciationBn: 'ডাস ইস্ট আইন হেয়ারফোর-রাগান্ডার গেগেন-ফোরশ্লাগ! ফাসেন ভিয়ার সুসামেন: ইশ কাউফে ডাস বুখ, সামলে ডাস গেল্ড আইন উন্ট বেজরগে ডেন গুটশাইন।',
          en: 'That is an outstanding counter-proposal! Let’s summarize: I will buy the book, collect the money, and get the voucher.',
          bn: 'দারুণ একটি বিকল্প প্রস্তাব! তাহলে সংক্ষেপে চূড়ান্ত করি: আমি বইটি কিনব, টাকা তুলব এবং ভাউচারটি নিয়ে আসব।'
        },
        {
          speaker: 'Speaker B',
          german: 'Abgemacht! Und ich schicke heute die Rundmail, organisiere die Buffetliste und kaufe am Freitag die Getränke. Um 17:00 Uhr treffen wir uns zum Aufbauen.',
          pronunciationBn: 'আবগেমাখট! উন্ট ইশ শিকে হয়টে ডি রুন্ড-মেইল, অর্গানাইজিয়ারে ডি বুফে-লিস্টে উন্ট কাউফে আম ফ্রাইতাক ডি গেট্রেঙ্কে। উম জিবৎসেন্ট উয়ার ট্রেফেন ভিয়ার উনস সুম আউফবাউয়েন।',
          en: 'Agreed! And I will send the circular email today, organize the buffet list, and buy the drinks on Friday. We will meet at 5:00 PM for setup.',
          bn: 'পাকা কথা! আর আমি আজই ইমেইল পাঠিয়ে দিচ্ছি, বুফে খাবারের তালিকা করব এবং শুক্রবার পানীয় কিনে বিকেল ৫টায় সাজানোর জন্য দেখা করব।'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 2: EIN THEMA PRÄSENTIEREN (PresentationTopic)
// Thema: Sollen Kinder Smartphones besitzen? (৫টি স্লাইডে ১০টি মাইক্রো-পয়েন্ট)
// =========================================================================
const teil2Presentation: PresentationTopic = {
  id: 'sprechen_b1_l01_t2',
  level: 'B1',
  lessonNumber: 1,
  title: 'Teil 2: Sollen Kinder Smartphones besitzen?',
  titleBn: 'অংশ ২: বাচ্চাদের কি নিজস্ব স্মার্টফোন থাকা উচিত?',
  mustInclude: [
    {
      en: 'Introduce the presentation title and clarify all four structural parts.',
      bn: 'প্রেজেন্টেশনের বিষয় পরিচয় করিয়ে দিন এবং ৪টি কাঠামোগত ধাপ স্পষ্ট করুন।'
    },
    {
      en: 'Describe personal experience and contrast city vs village conditions in Bangladesh.',
      bn: 'ব্যক্তিগত অভিজ্ঞতা এবং বাংলাদেশের শহর ও গ্রামের পরিস্থিতির পার্থক্য তুলে ধরুন।'
    },
    {
      en: 'State advantages and disadvantages clearly and justify your own opinion.',
      bn: 'সুবিধা ও অসুবিধা পরিষ্কারভাবে আলোচনা করে নিজস্ব অভিমতের পক্ষে যুক্তি দিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not speak too fast without giving examiners time to follow the slide progression.',
      bn: 'স্লাইড পরিবর্তন না বুঝিয়ে খুব দ্রুত একটানা কথা বলবেন না।'
    },
    {
      en: 'Avoid generic statements; use specific B1 connectors like "einerseits... andererseits".',
      bn: 'ভাসা ভাসা কথা না বলে "একদিকে... অন্যদিকে"-এর মতো সংযোগমূলক B1 ব্যাকরণ ব্যবহার করুন।'
    }
  ],
  slides: [
    // Folie 1: Einleitung & Struktur (পয়েন্ট ১ ও ২)
    {
      number: 1,
      title: {
        en: 'Folie 1: Introduction and Structure',
        bn: 'স্লাইড ১: ভূমিকা ও রূপরেখা'
      },
      sentences: [
        {
          german: 'Guten Tag allerseits. Das Thema meiner heutigen Präsentation lautet: „Sollen Kinder Smartphones besitzen?“. In unserer modernen, digitalen Gesellschaft ist diese Fragestellung von grundlegender Bedeutung.',
          pronunciationBn: 'গুটেন তাক আলারসাইটস। ডাস টেমা মাইনার হয়টিগেন প্রেজেন্টাটসিয়ন লাউটেট: „জলেন কিন্ডার স্মার্টফোনস বেজিটসেন?“. ইন উনজারার মডার্নেন, ডিজিটালেন গেজেলশাফট ইস্ট ডিজ়ে ফ্রাগেশ্টেলুং ফন গ্রুন্ডলেগেন্ডার বেডয়টুং।',
          en: 'Good day everyone. The topic of my presentation today is: "Should children own smartphones?". In our modern, digital society, this question is of fundamental importance.',
          bn: 'শুভ দিন সবাইকে। আমার আজকের প্রেজেন্টেশনের শিরোনাম হলো: „শিশুদের কি স্মার্টফোন থাকা উচিত? “। আমাদের আধুনিক ডিজিটাল সমাজে এই প্রশ্নটি অত্যন্ত মৌলিক ও জরুরি।'
        },
        {
          german: 'Mein Vortrag gliedert sich in folgende vier Abschnitte: Zuerst berichte ich von meinen eigenen Erfahrungen. Danach stelle ich die Situation in meinem Heimatland Bangladesch dar. Anschließend diskutiere ich Vor- und Nachteile und nenne meine persönliche Meinung.',
          pronunciationBn: 'মাইন ভোরট্রাক গ্লিডার্ট জিশ ইন ফলগেন্দে ফিয়ার আবশ্নিটে: সুয়ের্স্ট বেরিশটে ইশ ফন মাইনেন আইগেনেন এয়ারফারুঙেন। ডানাখ শ্টেলে ইশ ডি জিটুয়াটসিওন ইন মাইনেম হাইমাটলান্ড বাংলাদেশ ডার। আনশ্লিসেন্ট ডিসকুটিয়ারে ইশ ফোর- উন্ট নাখটাইলে উন্ট নেনে মাইনে পেয়ারজ্যোনলিশে মাইনুং।',
          en: 'My talk is divided into the following four sections: First, I report on my own experiences. Then I present the situation in my home country Bangladesh. Afterwards, I discuss pros and cons and express my personal opinion.',
          bn: 'আমার বক্তব্যটি নিচের চারটি ভাগে বিভক্ত: প্রথমে আমি আমার ব্যক্তিগত অভিজ্ঞতার কথা বলব। তারপর আমার মাতৃভূমি বাংলাদেশের চিত্র তুলে ধরব। এরপর সুবিধা ও অসুবিধা আলোচনা করে আমার নিজস্ব মতামত জানাব।'
        }
      ]
    },

    // Folie 2: Eigene Erfahrungen (পয়েন্ট ৩ ও ৪)
    {
      number: 2,
      title: {
        en: 'Folie 2: Personal Experiences',
        bn: 'স্লাইড ২: ব্যক্তিগত অভিজ্ঞতা'
      },
      sentences: [
        {
          german: 'Als ich selbst noch zur Grundschule ging, gab es noch gar keine Smartphones; wir haben nachmittags draußen gespielt und mein erstes einfaches Tastenhandy habe ich erst mit 16 Jahren für Notfälle erhalten.',
          pronunciationBn: 'আলস ইশ জেল্বস্ট নখ সুর গ্রুন্ডশুলে গিঙ্ক, গাপ এস নখ গার কাইনে স্মার্টফোনস; ভিয়ার হাব্বেন নাখমিটাক্স ড্রাউসেন গেশ্পিল্ট উন্ট মাইন এয়ার্সটেস আইনফাখেস টাস্টেন-হ্যান্ডি হাবে ইশ এয়ার্স্ট মিট জেশৎসেন্ট ইয়াহরেন ফ্যুয়ার নটফেলে এয়ারহাল্টেন।',
          en: 'When I attended primary school myself, there were no smartphones at all; we played outside in the afternoons, and I only received my first simple button phone at 16 for emergencies.',
          bn: 'আমি যখন প্রাইমারি স্কুলে পড়তাম, তখন স্মার্টফোনের অস্তিত্বই ছিল না; আমরা বিকেলে বাইরে খেলতাম এবং ১৬ বছর বয়সে গিয়ে জরুরি প্রয়োজনের জন্য প্রথম বাটন ফোন পেয়েছিলাম।'
        },
        {
          german: 'Heute dagegen sehe ich bei meinem zehnjährigen Neffen, dass er täglich mehrere Stunden mit dem Smartphone verbringt – einerseits für informative Lern-Apps, andererseits für Spiele und Videos.',
          pronunciationBn: 'হয়টে ডাগেগেন জেহে ইশ বাই মাইনেম সেন-ইয়াহরিগেন নেফেন, ডাস এয়ার টেগলিশ মেহরেরে শ্টুন্ডেন মিট ডেম স্মার্টফোন ফেয়ারব্রিংট – আইনারজাইটস ফ্যুয়ার ইনফরমেটিভে ল্যার্ন-অ্যাপস, আন্ডেরারজাইটস ফ্যুয়ার শ্পিলে উন্ট ভিডিওজ।',
          en: 'Today on the other hand, I see with my ten-year-old nephew that he spends several hours every day with a smartphone – on the one hand for informative learning apps, on the other hand for games and videos.',
          bn: 'অন্যদিকে বর্তমানে আমার ১০ বছর বয়সী ভাগ্নের ক্ষেত্রে দেখছি যে সে প্রতিদিন ফোনে কয়েক ঘণ্টা সময় দেয়—একদিকে তথ্যবহুল শিক্ষামূলক অ্যাপ ব্যবহার করছে, অন্যদিকে গেমস ও ভিডিও দেখছে।'
        }
      ]
    },

    // Folie 3: Situation in Bangladesch (পয়েন্ট ৫ ও ৬: শহর বনাম গ্রাম)
    {
      number: 3,
      title: {
        en: 'Folie 3: Situation in Bangladesh (City vs Village)',
        bn: 'স্লাইড ৩: বাংলাদেশের পরিস্থিতি (শহর বনাম গ্রাম)'
      },
      sentences: [
        {
          german: 'In den großen Städten wie Dhaka oder Chittagong besitzen heute schon viele Schulkinder eigene moderne Geräte, weil berufstätige Eltern während der langen Arbeitszeiten jederzeit erreichbar sein möchten.',
          pronunciationBn: 'ইন ডেন গ্রোস্সেন শ্টেটেন ভি ঢাকা ওডার চিটাগং বেজিটসেন হয়টে শোন ফিলে শুলকিন্ডার আইগেনে মডার্নে গেরেইটে, ভাইল বেরুফস্টেটিগে এলটার্ন ভেরেন্ট ডিয়ার লাঙেন আরবাইটস-সাইটেন ইয়েডারসাইট এয়াররাইখবার জাইন ম্যোক্সটেন।',
          en: 'In large cities like Dhaka or Chittagong, many schoolchildren already own their own modern devices today because working parents want to be reachable at any time during long work hours.',
          bn: 'ঢাকা বা চট্টগ্রামের মতো বড় শহরগুলোতে বহু স্কুলপড়ুয়া শিশুর নিজস্ব আধুনিক ফোন রয়েছে, কারণ কর্মজীবী বাবা-মা দীর্ঘ কর্মঘণ্টার সময় তাদের নাগালের মধ্যে রাখতে চান।'
        },
        {
          german: 'Auf dem Land in Bangladesch sieht es ganz anders aus: Dort können sich die meisten Familien kein zweites Telefon leisten, weshalb sich Eltern und Kinder ein einziges Handy für das Wichtigste teilen.',
          pronunciationBn: 'আউফ ডেম লান্ড ইন বাংলাদেশ জিট এস গান্ৎস আন্ডার্স আউস: ডর্ট ক্যোনেন জিশ ডি মাইস্টেন ফামিলিয়েন কাইন ৎস্ভাইটেস টেলেফোন লাইস্টেন, ভেসহাল্প জিশ এলটার্ন উন্ট কিন্ডার আইন আইনসিগেস হ্যান্ডি ফ্যুয়ার ডাস ভিশটিশটে টাইলেন।',
          en: 'In rural Bangladesh, things look very different: most families cannot afford a second telephone, which is why parents and children share a single phone for the most essential tasks.',
          bn: 'বাংলাদেশের গ্রামাঞ্চলের চিত্র পুরোপুরি ভিন্ন: সেখানকার বেশিরভাগ পরিবারের দ্বিতীয় ফোন কেনার সামর্থ্য নেই, তাই জরুরি কাজের জন্য বাবা-মা ও সন্তানরা একটিমাত্র ফোন ভাগাভাগি করে ব্যবহার করে।'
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
          german: 'Ein klarer Vorteil liegt in der schnellen Kommunikation im Notfall und im spielerischen Erlernen digitaler Kompetenzen durch altersgerechte Bildungs-Apps.',
          pronunciationBn: 'আইন ক্লারার ফোরটাইল লিক্ট ইন ডিয়ার শ্নেলেন কমুনিকাতসিয়ন ইম নটফাল উন্ট ইম শ্পিলেরিশেন এয়ারল্যারনেন ডিজিটালের কম্পেটেনৎসেন ডুর্খ আল্টার্স-গেরেশ্টে বিল্ডুংস-অ্যাপস।',
          en: 'A clear advantage lies in fast communication during emergencies and playful acquisition of digital skills through age-appropriate educational apps.',
          bn: 'একটি স্পষ্ট সুবিধা হলো যেকোনো জরুরি পরিস্থিতিতে দ্রুত যোগাযোগ এবং বয়সোপযোগী শিক্ষামূলক অ্যাপের মাধ্যমে খেলাচ্ছলে ডিজিটাল দক্ষতা অর্জন।'
        },
        {
          german: 'Ein wesentlicher Nachteil besteht in der extremen Suchtgefahr, Schlafmangel und dem Risiko, dass Kinder unkontrolliert bedenkliche Inhalte im Internet konsumieren.',
          pronunciationBn: 'আইন ভেজেন্টলিশার নাখটাইল বেশ্টেহ্ট ইন ডিয়ার এক্সট্রেমেন জুখট-গেফার, শ্লাফ-মাঙেল উন্ট ডেম রিজিকো, ডাস কিন্ডার উনকন্ট্রোলিয়ার্ট বেডেঙ্কলিশে ইনহাল্টে ইম ইন্টারনেট কনজুমিয়ারেন।',
          en: 'A significant disadvantage consists in extreme risk of addiction, lack of sleep, and the risk that children consume questionable content online without control.',
          bn: 'একটি বড় অসুবিধা হলো অতিরিক্ত আসক্তির ঝুঁকি, ঘুমের অভাব এবং নজরদারি ছাড়া ইন্টারনেটের আপত্তিকর কন্টেন্ট দেখার আশঙ্কা।'
        },
        {
          german: 'Meiner Meinung nach sollten Kinder unter zwölf Jahren kein eigenes Smartphone besitzen; stattdessen reicht ein einfaches Notfall-Handy vollkommen aus, während Medienzeit zu Hause streng begrenzt werden sollte.',
          pronunciationBn: 'মাইনার মাইনুং নাখ জল্টেন কিন্ডার উন্টার ৎস্ভ্যোয়েলফ ইয়াহরেন কাইন আইগেনেস স্মার্টফোন বেজিটসেন; স্টাটডেসেন রাইখ্ট আইন আইনফাখেস নটফাল-হ্যান্ডি ফলকমেন আউস, ভেরেন্ট মিডিয়েন-সাইট সু হাউজে শ্ট্রেঙ্ক বেগ্ৰেন্ৎসট ভের্ডেন জল্টে।',
          en: 'In my opinion, children under twelve should not own their own smartphone; instead, a simple emergency mobile phone is completely sufficient, while screen time at home should be strictly limited.',
          bn: 'আমার মতে ১২ বছরের নিচে শিশুদের নিজস্ব স্মার্টফোন দেওয়া অনুচিত; বরং কেবল জরুরি প্রয়োজনে একটি সাধারণ বাটন ফোনই যথেষ্ট, আর বাড়িতে স্ক্রিনটাইম কঠোরভাবে সীমিত রাখা উচিত।'
        }
      ]
    },

    // Folie 5: Abschluss & Dank (পয়েন্ট ১০)
    {
      number: 5,
      title: {
        en: 'Folie 5: Conclusion and Transition to Q&A',
        bn: 'স্লাইড ৫: সমাপ্তি ও ধন্যবাদ'
      },
      sentences: [
        {
          german: 'Damit bin ich am Ende meiner Präsentation angekommen. Ich danke Ihnen vielmals für Ihr aufmerksames Zuhören und freue mich auf Ihre Fragen.',
          pronunciationBn: 'ডামিট বিন ইশ আম এন্ডে মাইনার প্রেজেন্টাটসিয়ন আনগেকমেন। ইশ ডাঙ্কে ইনেন ফিলমালস ফ্যুয়ার ইহর আউফমের্কজ়ামেস সুহ্যোয়ারেন উন্ট ফ্রয়ে মিশ আউফ ইয়াহরে ফ্রাগেন।',
          en: 'With that, I have arrived at the end of my presentation. Thank you very much for your attentive listening, and I look forward to your questions.',
          bn: 'এভাবেই আমি আমার উপস্থাপনার সমাপ্তিতে এসে পৌঁছেছি। গভীর মনোযোগ দিয়ে শোনার জন্য সবাইকে ধন্যবাদ এবং আপনাদের প্রশ্নের উত্তর দিতে আমি সানন্দে প্রস্তুত।'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 3: ÜBER DIE PRÄSENTATION SPRECHEN (DiscussionPrompt)
// =========================================================================
const teil3Discussion: DiscussionPrompt = {
  id: 'sprechen_b1_l01_t3',
  level: 'B1',
  lessonNumber: 1,
  prompt: {
    en: 'Your partner gives feedback on the smartphone presentation and asks: "From what age should parents allow unrestricted internet and social media access on smartphones?"',
    bn: 'আপনার পার্টনার স্মার্টফোন উপস্থাপনার ওপর মতামত দিয়ে প্রশ্ন করছেন: "ঠিক কোন বয়স থেকে মা-বাবার উচিত সন্তানকে স্মার্টফোনে উন্মুক্ত ইন্টারনেট ও সোশ্যাল মিডিয়া ব্যবহারের অনুমতি দেওয়া?"'
  },
  mustInclude: [
    {
      en: 'Give a constructive compliment on the presentation structure.',
      bn: 'প্রেজেন্টেশনের কাঠামোর ওপর একটি ইতিবাচক ও গঠনমূলক প্রশংসা করুন।'
    },
    {
      en: 'Answer the question with concrete age limits and practical parental guidance.',
      bn: 'নির্দিষ্ট বয়সের উল্লেখ ও অভিভাবকদের করণীয় নির্দেশ করে প্রশ্নের বাস্তবসম্মত উত্তর দিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not give one-word answers; develop your response using connectors like "weil" or "vorher".',
      bn: 'এক কথায় উত্তর শেষ না করে "weil" বা "vorher"-এর মতো সংযোগমূলক শব্দের সাহায্যে বাক্য বিস্তার করুন।'
    }
  ],
  sampleAnswer: {
    id: 'sprechen_b1_l01_sample_ans',
    level: 'B1',
    group: 'Opinion',
    german: 'Das ist eine sehr berechtigte Frage. Meiner Ansicht nach ist ein uneingeschränkter Internetzugang erst ab 14 oder 15 Jahren vertretbar, weil Jugendliche erst dann reif genug sind, um Gefahren wie Cybermobbing oder betrügerische Seiten zu durchschauen. Vor diesem Alter sollten Eltern technische Schutzfilter einrichten und die Bildschirmzeit aktiv begrenzen.',
    pronunciationBn: 'ডাস ইস্ট আইনে সেয়ার বেরেশ্টিগটে ফ্রাগে। মাইনার আনজিশ্ট নাখ ইস্ট আইন উন-আইনগেশ্রেঙ্কটার ইন্টারনেট-সুগাং এয়ার্স্ট আব ফিয়ারৎসেন্ট ওডার ফ্যুনফটসেন ইয়াহরেন ফেয়ারট্রেটবার, ভাইল ইয়ুগেন্ডলিশে এয়ার্স্ট ডান রাইফ গেনুক জিন্ট, উম গেফারেন ভি সাইবারমবিং ওডার বেট্র্যূগেরিশে জাইটেন সু ডুর্খশাউয়েন। ফোর ডিজেম আল্টার জল্টেন এলটার্ন টেকনিশে শুৎসফিল্টার আইনরিশটেন উন্ট ডি বিল্ডশির্ম-সাইট আকটিভ বেগ্ৰেনৎসেন।',
    en: 'That is a very justified question. In my view, unrestricted internet access is only justifiable from age 14 or 15, because only then are teenagers mature enough to recognize dangers such as cyberbullying or fraudulent sites. Prior to that age, parents should set up technical protective filters and actively limit screen time.',
    bn: 'এটি একটি অত্যন্ত সময়োপযোগী প্রশ্ন। আমার মতে ১৪ বা ১৫ বছর বয়সের আগে উন্মুক্ত ইন্টারনেটের অনুমতি দেওয়া ঠিক নয়, কারণ এই বয়সে পৌঁছানোর পরই কিশোর-কিশোরীরা সাইবার বুলিং বা ভুয়া সাইটের ফাঁদ বোঝার মতো মানসিক পরিপক্বতা পায়। এই বয়সের আগে মা-বাবার উচিত টেকনিক্যাল ফিল্টার যুক্ত করা এবং স্ক্রিনটাইম সক্রিয়ভাবে নিয়ন্ত্রণ করা।'
  }
};

// =========================================================================
// EXPORT 1: sprechenB1Lesson1 (SpeakingTaskItem[])
// =========================================================================
export const sprechenB1Lesson1: SpeakingTaskItem[] = [
  {
    kind: 'planning',
    lessonNumber: 1,
    task: teil1Plan
  },
  {
    kind: 'presentation',
    lessonNumber: 1,
    task: teil2Presentation
  },
  {
    kind: 'discussion',
    lessonNumber: 1,
    task: teil3Discussion
  }
];

// =========================================================================
// EXPORT 2: sprechenRedemittelB1Lesson1 (SpeakingPhrase[])
// সমাধান: এটি ব্রাউজারের "does not provide an export named sprechenRedemittelB1Lesson1" এরর দূর করে
// =========================================================================
export const sprechenRedemittelB1Lesson1: SpeakingPhrase[] = [
  // --- Teil 1: Gemeinsam etwas planen ---
  {
    id: 'sm_b1_l01_red_01',
    level: 'B1',
    group: 'Planung: Vorschlag',
    german: 'Was hältst du davon, wenn wir eine Abschiedsparty organisieren?',
    pronunciationBn: 'ভাস হেল্টস্ট দু ডাভন, ভেন ভিয়ার আইনে আবশিডসপার্টি অর্গানাইজিয়ারেন?',
    en: 'What do you think about organizing a farewell party?',
    bn: 'আমরা যদি একটি বিদায় পার্টির আয়োজন করি, তোমার কেমন মনে হয়?'
  },
  {
    id: 'sm_b1_l01_red_02',
    level: 'B1',
    group: 'Planung: Vorschlag',
    german: 'Wie passt es dir nächsten Freitag ab 18:00 Uhr?',
    pronunciationBn: 'ভি পাস্ট এস ডিয়ার নেশ্সতেন ফ্রাইতাক আব আখৎসেন্ট উয়ার?',
    en: 'How does next Friday from 6:00 PM suit you?',
    bn: 'আগামী শুক্রবার সন্ধ্যা ৬টা থেকে তোমার সময় কেমন হবে?'
  },
  {
    id: 'sm_b1_l01_red_03',
    level: 'B1',
    group: 'Planung: Einwand & Gegenvorschlag',
    german: 'Ehrlich gesagt finde ich das etwas unpraktisch. Wäre es nicht besser, wenn wir ein Buch kaufen?',
    pronunciationBn: 'এয়ার্লিশ গেজাক্ট ফাইন্ডে ইশ ডাস এটভাস উনপ্রাকটিশ। ভেয়ারে এস নিশ্ট বেসার, ভেন ভিয়ার আইন বুখ কাউফেন?',
    en: 'Honestly, I find that a bit impractical. Wouldn’t it be better if we bought a book?',
    bn: 'সত্যি বলতে আমার কাছে এটা একটু অবাস্তব মনে হচ্ছে। আমরা যদি একটা বই কিনি, তবে কি আরও ভালো হবে না?'
  },
  {
    id: 'sm_b1_l01_red_04',
    level: 'B1',
    group: 'Planung: Einigung',
    german: 'Das ist eine hervorragende Idee, so machen wir das!',
    pronunciationBn: 'ডাস ইস্ট আইনে হেয়ারফোর-রাগান্ডে ইডে, জো মাখেন ভিয়ার ডাস!',
    en: 'That is an outstanding idea, let’s do it that way!',
    bn: 'দারুণ একটি আইডিয়া, আমরা এভাবেই করব!'
  },
  {
    id: 'sm_b1_l01_red_05',
    level: 'B1',
    group: 'Planung: Aufgabenverteilung',
    german: 'Lass uns zusammenfassen: Ich besorge das Geschenk und du schickst die Einladungen.',
    pronunciationBn: 'লাস উনস সুসামেন-ফাসেন: ইশ বেজরগে ডাস গেশেঙ্ক উন্ট দু শিক্সট ডি আইনলাডুঙেন।',
    en: 'Let’s summarize: I will get the gift and you send the invitations.',
    bn: 'চলো চূড়ান্ত করি: আমি উপহারটি কিনব আর তুমি সবাইকে আমন্ত্রণপত্র পাঠাবে।'
  },

  // --- Teil 2: Ein Thema präsentieren ---
  {
    id: 'sm_b1_l01_red_06',
    level: 'B1',
    group: 'Präsentation: Einleitung',
    german: 'Das Thema meiner heutigen Präsentation lautet: Sollen Kinder Smartphones besitzen?',
    pronunciationBn: 'ডাস টেমা মাইনার হয়টিগেন প্রেজেন্টাটসিয়ন লাউটেট: জলেন কিন্ডার স্মার্টফোনস বেজিটসেন?',
    en: 'The topic of my presentation today is: Should children own smartphones?',
    bn: 'আমার আজকের প্রেজেন্টেশনের শিরোনাম হলো: শিশুদের কি স্মার্টফোন থাকা উচিত?'
  },
  {
    id: 'sm_b1_l01_red_07',
    level: 'B1',
    group: 'Präsentation: Struktur',
    german: 'Mein Vortrag gliedert sich in folgende vier Teile: Erfahrung, Heimatland, Vor- und Nachteile sowie meine Meinung.',
    pronunciationBn: 'মাইন ভোরট্রাক গ্লিডার্ট জিশ ইন ফলগেন্দে ফিয়ার টাইলে: এয়ারফারুং, হাইমাটলান্ড, ফোর- উন্ট নাখটাইলে জভি মাইনে মাইনুং।',
    en: 'My talk is divided into four parts: experience, home country, pros and cons, and my opinion.',
    bn: 'আমার বক্তব্য চারটি অংশে বিভক্ত: ব্যক্তিগত অভিজ্ঞতা, মাতৃভূমি, ভালো-মন্দ দিক এবং আমার মতামত।'
  },
  {
    id: 'sm_b1_l01_red_08',
    level: 'B1',
    group: 'Präsentation: Erfahrung',
    german: 'In meiner Kindheit gab es noch keine modernen Smartphones.',
    pronunciationBn: 'ইন মাইনার কিন্ডহাইট গাপ এস নখ কাইনে মডার্নেন স্মার্টফোনস।',
    en: 'In my childhood, there were no modern smartphones yet.',
    bn: 'আমার শৈশবে কোনো আধুনিক স্মার্টফোন ছিল না।'
  },
  {
    id: 'sm_b1_l01_red_09',
    level: 'B1',
    group: 'Präsentation: Heimatland',
    german: 'In meinem Heimatland Bangladesch besitzen in den Städten viele Kinder ein Handy, auf dem Land dagegen eher wenige.',
    pronunciationBn: 'ইন মাইনেম হাইমাটলান্ড বাংলাদেশ বেজিটসেন ইন ডেন শ্টেটেন ফিলে কিন্ডার আইন হ্যান্ডি, আউফ ডেম লান্ড ডাগেগেন এয়ার ভেনিগে।',
    en: 'In my home country Bangladesh, many children in cities own a phone, whereas in rural areas rather few do.',
    bn: 'আমার মাতৃভূমি বাংলাদেশে শহরের বহু শিশুর নিজস্ব ফোন আছে, তবে গ্রামে তুলনামূলকভাবে খুব কম।'
  },
  {
    id: 'sm_b1_l01_red_10',
    level: 'B1',
    group: 'Präsentation: Vor- und Nachteile',
    german: 'Einerseits fördert es die digitale Kompetenz, andererseits besteht die Gefahr von Internetsucht.',
    pronunciationBn: 'আইনারজাইটস ফেয়ার্ডার্ট এস ডি ডিজিটালে কম্পেটেন্স, আন্ডেরারজাইটস বেশ্টেহ্ট ডি গেফার ফন ইন্টারনেট-জুখট।',
    en: 'On the one hand it fosters digital literacy, on the other hand there is a risk of internet addiction.',
    bn: 'একদিকে এটি ডিজিটাল দক্ষতা বাড়ায়, অন্যদিকে এতে ইন্টারনেট আসক্তির ঝুঁকি তৈরি হয়।'
  },
  {
    id: 'sm_b1_l01_red_11',
    level: 'B1',
    group: 'Präsentation: Meinung',
    german: 'Meiner Meinung nach sollten Kinder unter zwölf Jahren kein eigenes Gerät besitzen.',
    pronunciationBn: 'মাইনার মাইনুং নাখ জল্টেন কিন্ডার উন্টার ৎস্ভ্যোয়েলফ ইয়াহরেন কাইন আইগেনেস গেরেইট বেজিটসেন।',
    en: 'In my opinion, children under twelve should not own their own device.',
    bn: 'আমার মতে ১২ বছরের কম বয়সী শিশুদের নিজস্ব ডিভাইস থাকা অনুচিত।'
  },
  {
    id: 'sm_b1_l01_red_12',
    level: 'B1',
    group: 'Präsentation: Abschluss',
    german: 'Damit bin ich am Ende meines Vortrags und bedanke mich für Ihre Aufmerksamkeit.',
    pronunciationBn: 'ডামিট বিন ইশ আম এন্ডে মাইনেস ভোরট্রাগস উন্ট বেডাঙ্কে মিশ ফ্যুয়ার ইয়াহরে আউফমের্কজ়ামকাইট।',
    en: 'With that, I am at the end of my presentation and thank you for your attention.',
    bn: 'এভাবেই আমি আমার বক্তব্যের শেষপ্রান্তে পৌঁছেছি এবং মনোযোগের জন্য ধন্যবাদ জানাচ্ছি।'
  },

  // --- Teil 3: Über die Präsentation sprechen ---
  {
    id: 'sm_b1_l01_red_13',
    level: 'B1',
    group: 'Diskussion: Rückmeldung',
    german: 'Vielen Dank für deine Präsentation, die Struktur war wirklich klar und verständlich.',
    pronunciationBn: 'ফিলেন ডাঙ্ক ফ্যুয়ার ডাইনে প্রেজেন্টাটসিয়ন, ডি স্ট্রুকটুর ভার ভির্কলিশ ক্লার উন্ট ফেয়ারশ্টেন্ডলিশ।',
    en: 'Thank you very much for your presentation; the structure was really clear and easy to understand.',
    bn: 'তোমার উপস্থাপনার জন্য অনেক ধন্যবাদ, গঠনটি সত্যিই স্পষ্ট ও সহজবোধ্য ছিল।'
  },
  {
    id: 'sm_b1_l01_red_14',
    level: 'B1',
    group: 'Diskussion: Frage',
    german: 'Ich hätte dazu noch eine Frage: Ab welchem Alter sollten Kinder soziale Medien nutzen dürfen?',
    pronunciationBn: 'ইশ হেটে ডাতসু নখ আইনে ফ্রাগে: আব ভেলশেম আল্টার জল্টেন কিন্ডার জৎসিয়ালে মিডিয়েন নুটৎসেন ড্যুয়ারফেন?',
    en: 'I would have another question about that: From what age should children be allowed to use social media?',
    bn: 'আমার আরও একটি প্রশ্ন ছিল: কোন বয়স থেকে বাচ্চাদের সোশ্যাল মিডিয়া ব্যবহারের অনুমতি দেওয়া উচিত?'
  },
  {
    id: 'sm_b1_l01_red_15',
    level: 'B1',
    group: 'Diskussion: Antwort',
    german: 'Das ist eine berechtigte Frage. Meiner Ansicht nach ist das erst ab 14 Jahren sinnvoll.',
    pronunciationBn: 'ডাস ইস্ট আইনে বেরেশ্টিগটে ফ্রাগে। মাইনার আনজিশ্ট নাখ ইস্ট ডাস এয়ার্স্ট আব ফিয়ারৎসেন্ট ইয়াহরেন জিনফল।',
    en: 'That is a justified question. In my view, that only makes sense from 14 years on.',
    bn: 'এটি একটি সময়োপযোগী প্রশ্ন। আমার দৃষ্টিভঙ্গি অনুযায়ী ১৪ বছর বয়সের পরই এটি সঙ্গত।'
  }
];