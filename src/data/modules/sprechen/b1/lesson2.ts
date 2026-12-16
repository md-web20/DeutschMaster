import type {
  SpeakingTaskItem,
  PlanningTask,
  PresentationTopic,
  DiscussionPrompt,
  SpeakingPhrase
} from '../../../../types/modules';

// =========================================================================
// TEIL 1: GEMEINSAM ETWAS PLANEN (PlanningTask)
// Thema: Einen Wochenend-Ausflug planen (৮টি বাস্তবসম্মত ধাপ)
// =========================================================================
const teil1Plan: PlanningTask = {
  id: 'sprechen_b1_l02_t1',
  level: 'B1',
  lessonNumber: 2,
  title: 'Teil 1: Einen gemeinsamen Wochenend-Ausflug planen',
  titleBn: 'অংশ ১: সপ্তাহান্তে দুই দিনের ভ্রমণের পরিকল্পনা',
  situation: {
    en: 'You and your friend want to escape everyday stress and plan a two-day weekend excursion together.',
    bn: 'আপনি এবং আপনার বন্ধু প্রতিদিনের ব্যস্ততা থেকে ছুটি নিয়ে একসাথে দুই দিনের একটি সপ্তাহান্তিক ভ্রমণের (Wochenend-Ausflug) পরিকল্পনা করছেন।'
  },
  stepByStepGuide: [
    {
      stepTitle: {
        en: 'Step 1: Date & Departure Time',
        bn: 'ধাপ ১: ভ্রমণের তারিখ ও রওনা দেওয়ার সময়'
      },
      instruction: {
        en: 'Propose a specific weekend and agree on an early start to maximize daylight.',
        bn: 'নির্দিষ্ট একটি সপ্তাহান্ত প্রস্তাব করুন এবং পুরো দিন কাজে লাগাতে ভোরে রওনা দেওয়ার সময় নির্ধারণ করুন।'
      },
      starterPhrase: 'Was hältst du davon, wenn wir nächstes Wochenende von Samstag bis Sonntag verreisen?'
    },
    {
      stepTitle: {
        en: 'Step 2: Destination',
        bn: 'ধাপ ২: গন্তব্যস্থল নির্বাচন'
      },
      instruction: {
        en: 'Compare hiking in nature (e.g., Harz mountains) versus relaxing by a lake.',
        bn: 'পাহাড়ে হাইকিং নাকি লেকের পাড়ে বিশ্রাম—দুটোর তুলনা করে স্থান চূড়ান্ত করুন।'
      },
      starterPhrase: 'Wohin wollen wir fahren? Sollen wir in den Harz fahren oder an den Bodensee?'
    },
    {
      stepTitle: {
        en: 'Step 3: Travel Companions',
        bn: 'ধাপ ৩: সফরসঙ্গী নির্ধারণ'
      },
      instruction: {
        en: 'Decide whether to travel as a duo or invite other classmates from the German course.',
        bn: 'শুধু দুজন যাবেন নাকি ভাষা ক্লাসের আরও বন্ধুদের সাথে নেওয়া হবে তা ঠিক করুন।'
      },
      starterPhrase: 'Wollen wir nur zu zweit fahren oder fragen wir noch andere Freunde?'
    },
    {
      stepTitle: {
        en: 'Step 4: Packing & Provisions',
        bn: 'ধাপ ৪: প্রয়োজনীয় জিনিস ও শুকনো খাবার'
      },
      instruction: {
        en: 'List essential mountain gear and prepare a backpack with snacks and water.',
        bn: 'হাইকিংয়ের উপযোগী পোশাক, ফার্স্ট এইড কিট ও হালকা শুকনো খাবারের তালিকা করুন।'
      },
      starterPhrase: 'Was müssen wir alles einpacken? Feste Wanderschuhe sind im Gebirge Pflicht.'
    },
    {
      stepTitle: {
        en: 'Step 5: Budget & Transport',
        bn: 'ধাপ ৫: বাজেট ও যাতায়াত মাধ্যম'
      },
      instruction: {
        en: 'Propose cost-effective travel using the Deutschlandticket instead of an expensive rental car.',
        bn: 'দামি রেন্টাল কার বাদ দিয়ে ডয়চল্যান্ড টিকিট ব্যবহার করে সাশ্রয়ী ট্রেনযাত্রার প্রস্তাব দিন।'
      },
      starterPhrase: 'Wie reisen wir am besten an? Mit dem Deutschlandticket ist der Zug kostenlos.'
    },
    {
      stepTitle: {
        en: 'Step 6: Activities & Program',
        bn: 'ধাপ ৬: কর্মসূচি ও কার্যক্রম'
      },
      instruction: {
        en: 'Plan mountain hiking on Saturday and exploring a historic town on Sunday.',
        bn: 'শনিবার পাহাড়ে ওঠা এবং রবিবার ঐতিহাসিক পুরোনো শহর ঘুরে দেখার পরিকল্পনা করুন।'
      },
      starterPhrase: 'Am Samstag wandern wir zum Gipfel und am Sonntag besichtigen wir die Altstadt.'
    },
    {
      stepTitle: {
        en: 'Step 7: Objection & Counter-proposal',
        bn: 'ধাপ ৭: দ্বিমত পোষণ ও বিকল্প প্রস্তাব'
      },
      instruction: {
        en: 'Object to camping in a tent due to cold night temperatures and propose a youth hostel.',
        bn: 'ঠান্ডা আবহাওয়ার কারণে তাঁবুতে থাকার প্রস্তাবে আপত্তি জানিয়ে ইয়ুথ হোস্টেলের বিকল্প দিন।'
      },
      starterPhrase: 'Laut Wetterbericht wird es nachts sehr kalt. Wäre eine Jugendherberge nicht viel besser?'
    },
    {
      stepTitle: {
        en: 'Step 8: Final Agreement & Task Division',
        bn: 'ধাপ ৮: একমত হওয়া ও দায়িত্ব বণ্টন'
      },
      instruction: {
        en: 'Clearly divide tasks: booking rooms, checking train schedules, and buying provisions.',
        bn: 'রুম বুকিং, ট্রেনের সময়সূচি যাচাই ও শুকনো খাবার কেনার দায়িত্ব দুজনের মধ্যে ভাগ করে নিন।'
      },
      starterPhrase: 'Lass uns die Aufgaben verteilen: Ich buche die Zimmer und du kaufst die Snacks.'
    }
  ],
  mustInclude: [
    {
      en: 'Agree on a precise meeting time and station platform.',
      bn: 'স্টেশনের সুনির্দিষ্ট প্ল্যাটফর্ম ও সাক্ষাতের সময় চূড়ান্ত করুন।'
    },
    {
      en: 'Express an objection regarding accommodation and justify it with weather conditions.',
      bn: 'আবহাওয়ার যুক্তি দেখিয়ে থাকার জায়গা নিয়ে একটি মার্জিত আপত্তি ও পাল্টা বিকল্প দিন।'
    },
    {
      en: 'Divide all practical tasks concretely before concluding the conversation.',
      bn: 'কথোপকথন শেষ করার পূর্বে বাস্তবিক দায়িত্বগুলো পরিষ্কারভাবে ভাগ করে নিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not accept proposals without asking about the budget or travel logistics.',
      bn: 'খরচ বা যাতায়াতের বিষয় আলোচনা না করে সব প্রস্তাবে সঙ্গে সঙ্গে সম্মতি দেবেন না।'
    },
    {
      en: 'Avoid one-sided dialogue; always ask: "Was denkst du darüber?" or "Passt dir das?".',
      bn: 'একপেশে কথা বলবেন না; পার্টনারের সম্মতি যাচাই করতে প্রশ্ন ছুড়ে দিন।'
    }
  ],
  steps: [
    // ১. Wann?
    {
      id: 'step_1_time',
      title: {
        en: '1. Date & Time (Wann?)',
        bn: '১. তারিখ ও রওনা দেওয়ার সময়'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Hallo David, wir haben schon lange keinen Ausflug mehr gemacht! Was hältst du davon, wenn wir nächstes Wochenende von Samstag bis Sonntag verreisen?',
          pronunciationBn: 'হালো ডেভিড, ভিয়ার হাব্বেন শোন লাঙে কাইনেন আউসফ্লুক মেয়ার গেমাখট! ভাস হেল্টস্ট দু ডাভন, ভেন ভিয়ার নেশ্সটেস ভখেন-এন্ডে ফন জামস্টাক বিস জনটাক ফেয়াররাইজেন?',
          en: 'Hello David, we haven’t taken an excursion in a long time! What do you think about going away next weekend from Saturday to Sunday?',
          bn: 'হ্যালো ডেভিড, আমরা কতদিন হলো কোথাও ঘুরতে যাইনি! আগামী সপ্তাহে শনিবার থেকে রবিবার পর্যন্ত কোথাও ঘুরে এলে তোমার কেমন মনে হয়?'
        },
        {
          speaker: 'Speaker B',
          german: 'Grüß dich! Das ist eine fantastische Idee. Der kommende Samstag, also der 12. Juli, passt mir super. Wir sollten aber früh um 7:00 Uhr losfahren.',
          pronunciationBn: 'গ্র্যূস ডিশ! ডাস ইস্ট আইনে ফান্টাস্টিশে ইডে। ডেয়ার কোমেন্ ডে জামস্টাক, আলজো ডেয়ার ৎস্ভ্যোলফটে ইউলি, পাস্ট মিয়ার জুপার। ভিয়ার জল্টেন আবার ফ্র্যু উম জিবেন উয়ার লোজফারেন।',
          en: 'Greetings! That is a fantastic idea. Coming Saturday, July 12th, suits me great. However, we should set off early at 7:00 AM.',
          bn: 'শুভেচ্ছা! দারুণ একটি চিন্তা। সামনের শনিবার, অর্থাৎ ১২ই জুলাই আমার একদম সুবিধাজনক। তবে পুরো দিনটা উপভোগ করতে আমাদের সকাল ৭টায় রওনা দেওয়া উচিত।'
        }
      ]
    },

    // ২. Wo?
    {
      id: 'step_2_location',
      title: {
        en: '2. Destination (Wo?)',
        bn: '২. ভ্রমণের গন্তব্যস্থল'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Ganz genau. Wohin wollen wir fahren? Sollen wir in den Harz zum Wandern fahren oder lieber an einen Badesee zum Entspannen?',
          pronunciationBn: 'গানৎস গেনাউ। ভোহিন ভলেন ভিয়ার ফারেন? জলেন ভিয়ার ইন ডেন হার্ৎস সুম ভান্ডার্ন ফারেন ওডার লিবার আন আইনেন বাডেজে সুম এন্টশ্পানেন?',
          en: 'Exactly. Where do we want to go? Should we travel to the Harz mountains for hiking or rather relax by a swimming lake?',
          bn: 'একদম ঠিক। আমরা কোথায় যেতে চাই? আমরা কি হার্ৎস পাহাড়ে হাইকিং করতে যাব, নাকি রিল্যাক্স করতে কোনো লেকের পাড়ে যাব?'
        },
        {
          speaker: 'Speaker B',
          german: 'Der Harz ist nicht weit weg und die Natur dort ist wunderschön. Wir können den Brocken besteigen und frische Waldluft genießen.',
          pronunciationBn: 'ডেয়ার হার্ৎস ইস্ট নিশ্ট ভাইট ভেক উন্ট ডি নাট্যুয়ার ডর্ট ইস্ট ভুন্ডারশোন। ভিয়ার ক্যোনেন ডেন ব্রকেন বেশ্টাইগেন উন্ট ফ্রিশে ভাল্ডলুফ্ট গেনিসেন।',
          en: 'The Harz is not far away and the nature there is gorgeous. We can climb the Brocken mountain and enjoy fresh forest air.',
          bn: 'হার্ৎস পাহাড় এখান থেকে বেশি দূরে নয় এবং সেখানকার প্রকৃতি অসম্ভব সুন্দর। আমরা ব্রকেন পাহাড়ে উঠতে পারব এবং বনের তাজা বাতাস উপভোগ করব।'
        }
      ]
    },

    // ৩. Wer?
    {
      id: 'step_3_guests',
      title: {
        en: '3. Travel Group (Wer?)',
        bn: '৩. ভ্রমণসঙ্গী নির্বাচন'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Das gefällt mir sehr. Wollen wir nur zu zweit fahren oder fragen wir noch Maria und Jonas aus unserem Deutschkurs?',
          pronunciationBn: 'ডাস গেফেল্ট মিয়ার সেয়ার। ভলেন ভিয়ার নুর সু ৎস্ভাইট ফারেন ওডার ফ্রাগেন ভিয়ার নখ মারিয়া উন্ট ইয়োনাস আউস উনজারেম ডয়চকুর্স?',
          en: 'I like that a lot. Do we want to travel just the two of us, or shall we ask Maria and Jonas from our German course?',
          bn: 'এটা আমার খুব পছন্দ হয়েছে। আমরা কি শুধু দুজন যাব, নাকি আমাদের জার্মান ক্লাসের মারিয়া এবং ইয়োনাসকেও সাথে নিতে জিজ্ঞেস করব?'
        },
        {
          speaker: 'Speaker B',
          german: 'Vier Personen sind perfekt für gemeinsame Gesellschaftsspiele am Abend. Ich rufe die beiden heute Nachmittag direkt an.',
          pronunciationBn: 'ফিয়ার পেয়ারজোনেন জিন্ট পেয়ারফেক্ট ফ্যুয়ার গেমাইনসামে গেজেলশাফটস-শ্পিলে আম আবেন্ট। ইশ রুফে ডি বাইডেন হয়টে নাখমিটাক ডিরেক্ট আন।',
          en: 'Four people are perfect for playing board games together in the evening. I will call both of them directly this afternoon.',
          bn: 'সন্ধ্যায় একসাথে বোর্ড গেম খেলার জন্য চারজনের দল একেবারে পারফেক্ট। আমি আজ বিকেলেই ওদের দুজনকে সরাসরি ফোন দিয়ে দেব।'
        }
      ]
    },

    // ৪. Was mitbringen?
    {
      id: 'step_4_provisions',
      title: {
        en: '4. Gear & Food (Was mitbringen?)',
        bn: '৪. প্রয়োজনীয় সামগ্রী ও খাবার'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Klasse. Was müssen wir alles mitnehmen? Feste Wanderschuhe und wetterfeste Regenjacken sind im Gebirge Pflicht.',
          pronunciationBn: 'ক্লাসে। ভাস ম্যুসেন ভিয়ার আলেস মিটনেমেন? ফেস্টে ভান্ডারশুহে উন্ট ভেটারফেস্টে রেগেন-ইয়াকেন জিন্ট ইম গেবিরগে পফ্লিশ্ট।',
          en: 'Great. What all do we need to take along? Sturdy hiking boots and weatherproof rain jackets are mandatory in the mountains.',
          bn: 'চমৎকার। আমাদের সাথে কী কী নিতে হবে? পাহাড়ি এলাকায় শক্ত হাইকিং জুতো আর বৃষ্টিরোধী জ্যাকেট নেওয়া তো অবশ্যই বাধ্যতামূলক।'
        },
        {
          speaker: 'Speaker B',
          german: 'Richtig, und wir sollten Snacks wie Nüsse, Müsliriegel, Bananen und ausreichend Wasser einpacken sowie ein kleines Erste-Hilfe-Set mitnehmen.',
          pronunciationBn: 'রিশটিশ, উন্ট ভিয়ার জল্টেন স্নাক্স ভি ন্যুসে, ম্যূসলি-রিগেল, বানালেন উন্ট আউসরাইশেন্ট ভাসার আইনপাকেন জভি আইন ক্লাইনেস এয়ার্স্টে-হিলফে-সেট মিটনেমেন।',
          en: 'Right, and we should pack snacks like nuts, granola bars, bananas, and plenty of water, as well as take a small first-aid kit.',
          bn: 'ঠিক, আর আমাদের বাদাম, গ্রানোলা বার, কলা এবং পর্যাপ্ত খাবার পানি গুছিয়ে নিতে হবে, সাথে একটি ছোট ফার্স্ট এইড কিটও রাখতে হবে।'
        }
      ]
    },

    // ৫. Kosten / Transport?
    {
      id: 'step_5_transport',
      title: {
        en: '5. Budget & Transport (Kosten / Transport)',
        bn: '৫. বাজেট ও যাতায়াত'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Wie reisen wir am besten an? Da wir alle das Deutschlandticket besitzen, können wir bequem und ohne Zusatzkosten mit der Regionalbahn fahren.',
          pronunciationBn: 'ভি রাইজেন ভিয়ার আম বেস্টেন আন? ডা ভিয়ার আলে ডাস ডয়চলান্ড-টিকেট বেজিটসেন, ক্যোনেন ভিয়ার বেকভেম উন্ট ওনে সুজাৎসকস্টেন মিট ডিয়ার রেগিওনালবান ফারেন।',
          en: 'How do we travel there best? Since we all own the Deutschlandticket, we can travel comfortably and without extra costs by regional train.',
          bn: 'আমাদের কীভাবে যাওয়া সবচেয়ে ভালো হয়? যেহেতু আমাদের সবার ডয়চল্যান্ড টিকিট আছে, তাই বাড়তি কোনো খরচ ছাড়াই আরামসে ট্রেনে যাওয়া যাবে।'
        },
        {
          speaker: 'Speaker B',
          german: 'Absolut, das spart eine Menge Geld! Wir müssen also nur für die Unterkunft und die Mahlzeiten vor Ort bezahlen, etwa 60 Euro pro Person.',
          pronunciationBn: 'আবজোলুট, ডাস শ্পার্ট আইনে মেঙে গেল্ড! ভিয়ার ম্যুসেন আলজো নুর ফ্যুয়ার ডি উন্টারকুন্ফট উন্ট ডি মালসাইটেন ফোর ওর্ট বেৎসালন, এটভা জেশৎসিশ অয়রো প্রো পেয়ারজোন।',
          en: 'Absolutely, that saves a lot of money! We only need to pay for accommodation and meals on site, about 60 euros per person.',
          bn: 'একদম, এতে প্রচুর টাকা বাঁচবে! ফলে আমাদের শুধু রাত কাটানোর জায়গা আর ওখানকার খাবারের খরচ দিতে হবে, জনপ্রতি আনুমানিক ৬০ ইউরো।'
        }
      ]
    },

    // ৬. Programm?
    {
      id: 'step_6_program',
      title: {
        en: '6. Program (Aktivitäten)',
        bn: '৬. ভ্রমণ কর্মসূচি'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Das passt voll ins Budget. Am Samstag wandern wir tagsüber auf den Berggipfel und am Sonntag besichtigen wir die historische Altstadt.',
          pronunciationBn: 'ডাস পাস্ট ফল ইনস বাজেট। আম জামস্টাক ভান্ডার্ন ভিয়ার ট্যাগসউ্যবার আউফ ডেন বের্গগিপফেল উন্ট আম জনটাক বেজিশটিগেন ভিয়ার ডি হিস্টোরিশে আল্টশ্টাডট।',
          en: 'That fits completely into the budget. On Saturday we will hike up to the mountain summit during the day, and on Sunday we visit the historic old town.',
          bn: 'এটা সম্পূর্ণ বাজেটের মধ্যেই আছে। শনিবার সারাদিন আমরা পাহাড়ে হাইকিং করব এবং রবিবার ঐতিহাসিক পুরোনো শহর ঘুরে দেখব।'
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
          german: 'Ich hatte überlegt, dass wir im Zelt übernachten könnten. Aber laut Wetterbericht soll es nachts auf 7 Grad abkühlen. Wäre eine Jugendherberge nicht viel wärmer und sicherer?',
          pronunciationBn: 'ইশ হাটে উ্যবারলেক্ট, ডাস ভিয়ার ইম সেল্ট উ্যবারনাখটেন ক্যোনটেন। আবার লাউট ভেটারবেরিশ্ট জল এস নাখটস আউফ জিবেন গ্রাট আবক্যুহলেন। ভেয়ারে আইনে ইয়ুগেন্ডহেরবের্গে নিশ্ট ফিল ভের্মার উন্ট জিশারার?',
          en: 'I had considered that we could stay overnight in a tent. But according to the weather forecast, it will drop to 7 degrees at night. Wouldn’t a youth hostel be much warmer and safer?',
          bn: 'আমি ভেবেছিলাম আমরা তাঁবুতে রাত কাটাতে পারি। কিন্তু আবহাওয়ার পূর্বাভাস বলছে রাতে তাপমাত্রা ৭ ডিগ্রিতে নেমে যাবে। একটা ইয়ুথ হোস্টেল কি অনেক বেশি উষ্ণ ও নিরাপদ হবে না?'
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
          german: 'Völlig richtig, bei der Kälte ist Zelten ungemütlich! Eine Jugendherberge ist viel besser. Ich buche heute noch zwei Zimmer und lade die Wanderkarte herunter.',
          pronunciationBn: 'ফ্যোয়লিশ রিশটিশ, বাই ডিয়ার কেল্টে ইস্ট সেল্টেন উনগেম্যুটলিশ! আইনে ইয়ুগেন্ডহেরবের্গে ইস্ট ফিল বেসার। ইশ বুখে হয়টে নখ ৎস্ভাই সিমার উন্ট লাডে ডি ভান্ডারকার্টে হেরুন্টার।',
          en: 'Completely right, camping is uncomfortable in this cold! A youth hostel is much better. I will book two rooms today and download the hiking map.',
          bn: 'একদম ঠিক বলেছ, এই ঠান্ডায় তাঁবুতে থাকা কষ্টের! ইয়ুথ হোস্টেল অনেক ভালো সমাধান। আমি আজই দুটো রুম বুক করছি এবং হাইকিং ম্যাপ ডাউনলোড করে নিচ্ছি।'
        },
        {
          speaker: 'Speaker B',
          german: 'Ausgezeichnet! Ich spreche mit Maria und Jonas, prüfe die Bahnverbindungen ab Hauptbahnhof und besorge am Freitag die Snacks. Wir treffen uns Samstag um 06:45 Uhr an Gleis 3!',
          pronunciationBn: 'আউসগেৎসায়খনেট! ইশ শ্প্রিশে মিট মারিয়া উন্ট ইয়োনাস, প্র্যূফে ডি বানফেয়ারবিন্ডুঙেন আব হাউপ্টবানহোফ উন্ট বেজরগে আম ফ্রাইতাক ডি স্নাক্স। ভিয়ার ট্রেফেন উনস জামস্টাক উম জেকস উয়ার ফ্যুনফ-উন্ট-ফিয়ারৎসিশ আন গ্লাইস ড্রাই!',
          en: 'Excellent! I will speak with Maria and Jonas, check train connections from the central station, and get the snacks on Friday. We meet Saturday at 6:45 AM on track 3!',
          bn: 'চমৎকার! আমি মারিয়া ও ইয়োনাসের সাথে কথা বলব, সেন্ট্রাল স্টেশন থেকে ট্রেনের শিডিউল যাচাই করব এবং শুক্রবার স্ন্যাক্স কিনে রাখব। শনিবার সকাল ৬টা ৪৫-এ ৩ নম্বর প্ল্যাটফর্মে দেখা হচ্ছে!'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 2: EIN THEMA PRÄSENTIEREN (PresentationTopic)
// Thema: Homeoffice – Vor- und Nachteile (৫টি স্লাইডে ১০টি মাইক্রো-পয়েন্ট)
// =========================================================================
const teil2Presentation: PresentationTopic = {
  id: 'sprechen_b1_l02_t2',
  level: 'B1',
  lessonNumber: 2,
  title: 'Teil 2: Homeoffice – Vor- und Nachteile',
  titleBn: 'অংশ ২: হোম অফিস – সুবিধা ও অসুবিধা',
  mustInclude: [
    {
      en: 'Introduce the presentation topic and clearly outline all four parts.',
      bn: 'প্রেজেন্টেশনের বিষয় পরিচয় করিয়ে দিয়ে ৪টি কাঠামোগত ধাপ স্পষ্ট করুন।'
    },
    {
      en: 'Describe personal experiences with remote work or online studying.',
      bn: 'বাসায় বসে কাজ বা অনলাইন পড়াশোনার ব্যক্তিগত অভিজ্ঞতা তুলে ধরুন।'
    },
    {
      en: 'Contrast the situation in Bangladesh: traffic relief in Dhaka vs. rural infrastructure barriers.',
      bn: 'বাংলাদেশের চিত্র তুলে ধরুন: ঢাকার যানজট থেকে মুক্তি বনাম গ্রামের দুর্বল ইন্টারনেট সমস্যা।'
    },
    {
      en: 'Weigh both pros and cons, then state and justify your own clear opinion.',
      bn: 'সুবিধা ও অসুবিধা পর্যালোচনা করে নিজস্ব স্পষ্ট মতামতের পক্ষে যুক্তি দিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not speak in fragmented notes; formulate complete sentences with B1 connectors.',
      bn: 'ভাঙা ভাঙা শব্দে না বলে B1 কানেক্টর সহযোগে পূর্ণাঙ্গ ব্যাকরণসম্মত বাক্য বলুন।'
    },
    {
      en: 'Do not forget to smoothly transition between slides using linking phrases.',
      bn: 'স্লাইড পরিবর্তনের সময় প্রাসঙ্গিক ট্রানজিশন বাক্য ব্যবহার করতে ভুলবেন না।'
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
          german: 'Guten Tag, verehrte Prüferinnen und Prüfer. Das Thema meiner heutigen Präsentation lautet: „Homeoffice – Vor- und Nachteile“. Seit einigen Jahren hat die Möglichkeit, von zu Hause aus zu arbeiten, unsere gesamte Arbeitskultur revolutioniert.',
          pronunciationBn: 'গুটেন তাক, ফেয়ার-এয়ার্টে প্র্যূফারিনেন উন্ট প্র্যূফার। ডাস টেমা মাইনার হয়টিগেন প্রেজেন্টাটসিয়ন লাউটেট: „হোমঅফিস – ফোর- উন্ট নাখটাইলে“. জাইট আইনিগেন ইয়াহরেন হাট ডি ম্যোক্লিশকাইট, ফন সু হাউজে আউস সু আরবাইটেন, উনজারে গেজামটে আরবাইটস্কুলটুর রেভোলুতসিওনিয়ার্ট।',
          en: 'Good day, esteemed examiners. The topic of my presentation today is: "Home office – advantages and disadvantages". In recent years, the opportunity to work from home has revolutionized our entire working culture.',
          bn: 'শুভ দিন, সম্মানিত পরীক্ষকবৃন্দ। আজকে আমার প্রেজেন্টেশনের বিষয় হলো: „হোম অফিস – সুবিধা ও অসুবিধা“। বিগত কয়েক বছর ধরে বাসায় বসে কাজ করার সুযোগ আমাদের কর্মসংস্কৃতিতে এক বৈপ্লবিক পরিবর্তন এনে দিয়েছে।'
        },
        {
          german: 'Mein Vortrag gliedert sich in folgende Abschnitte: Zuerst berichte ich von meinen persönlichen Erfahrungen. Danach beschreibe ich die Situation in meinem Heimatland Bangladesch. Anschließend wiege ich die Vor- und Nachteile ab und nenne meine eigene Meinung.',
          pronunciationBn: 'মাইন ভোরট্রাক গ্লিডার্ট জিশ ইন ফলগেন্দে আবশ্নিটে: সুয়ের্স্ট বেরিশটে ইশ ফন মাইনেন পেয়ারজ্যোনলিশেন এয়ারফারুঙেন। ডানাখ বেশ্রাইবে ইশ ডি জিটুয়াটসিওন ইন মাইনেম হাইমাটলান্ড বাংলাদেশ। আনশ্লিসেন্ট ভিগে ইশ ডি ফোর- উন্ট নাখটাইলে আব উন্ট নেনে মাইনে আইগেনে মাইনুং।',
          en: 'My presentation is divided into the following sections: First, I report on my personal experiences. Then I describe the situation in my home country Bangladesh. Afterwards, I weigh the pros and cons and state my own opinion.',
          bn: 'আমার বক্তব্যটি নিচের ধাপগুলোতে বিভক্ত: প্রথমে আমি আমার ব্যক্তিগত অভিজ্ঞতার কথা বলব। তারপর আমার মাতৃভূমি বাংলাদেশের পরিস্থিতি তুলে ধরব। এরপর সুবিধা-অসুবিধা পর্যালোচনা করে আমার নিজস্ব অভিমত ব্যক্ত করব।'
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
          german: 'Während der Pandemie habe ich über ein Jahr lang komplett von zu Hause aus an virtuellen Sprachkursen und Software-Schulungen teilgenommen, was am Anfang viel Selbstdisziplin erforderte.',
          pronunciationBn: 'ভেরেন্ট ডিয়ার পান্ডেমি হাবে ইশ উ্যবার আইন ইয়াহর লাং কমপ্লিট ফন সু হাউজে আউস আন ভিরতুয়েলেন শ্প্রাখকুর্সেন উন্ট সফটওয়্যার-শুলুঙেন টাইলগেনমেন, ভাস আম আনফাং ফিল জেল্বস্টডিসিপ্লিন এয়ারফোরডার্টে।',
          en: 'During the pandemic, I participated completely from home in virtual language courses and software training for over a year, which required a lot of self-discipline at the beginning.',
          bn: 'মহামারীর সময়ে আমি এক বছরেরও বেশি সময় ধরে ঘরে বসে সম্পূর্ণ ভার্চুয়ালি ভাষা কোর্স ও সফটওয়্যার ট্রেনিংয়ে অংশ নিয়েছিলাম, যা শুরুতে বেশ আত্মনিয়ন্ত্রণের দাবি রাখত।'
        },
        {
          german: 'Gegenwärtig arbeite ich in einem hybriden Modell, bei dem ich zwei Tage pro Woche im Homeoffice und drei Tage im Büro bin; diese Kombination empfinde ich als sehr angenehm und ausgeglichen.',
          pronunciationBn: 'গেগেনভের্টিগ আরবাইটে ইশ ইন আইনেম হ্যুব্রিডেন মডেল, বাই ডেম ইশ ৎস্ভাই টাগে প্রো ভখে ইম হোমঅফিস উন্ট ড্রাই টাগে ইম ব্যুরো বিন; ডিজ়ে কম্বিনাতসিওন এম্পফাইন্ডে ইশ আলস সেয়ার আঙ্গেনেম উন্ট আউসগেগ্লিশেন।',
          en: 'Currently, I work in a hybrid model where I am two days a week in home office and three days in the office; I perceive this combination as very pleasant and well-balanced.',
          bn: 'বর্তমানে আমি একটি হাইব্রিড মডেলে কাজ করি, যেখানে সপ্তাহে দুই দিন বাসায় এবং তিন দিন অফিসে থাকি; এই সমন্বয়কে আমার কাছে অত্যন্ত আরামদায়ক ও ভারসাম্যপূর্ণ মনে হয়।'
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
          german: 'In der Megastadt Dhaka ist Homeoffice für viele Angestellte im IT- und Bankensektor ein riesiger Vorteil, weil man dadurch jeden Tag bis zu vier Stunden im zermürbenden Verkehrsstau einspart.',
          pronunciationBn: 'ইন ডিয়ার মেগাশ্টাডট ঢাকা ইস্ট হোমঅফিস ফ্যুয়ার ফিলে আঙ্গেস্টেল্টে ইম আইটি- উন্ট বাঙ্কেন-জেকটর আইন রিজীগার ফোরটাইল, ভাইল মান ডাট্যুর্খ ইয়েডেন তাক বিস সু ফিয়ার শ্টুন্ডেন ইম সেয়ারম্যুরবেন্ডেন ফেয়ারকেয়ার্স-শ্টাউ আইনশ্পার্ট।',
          en: 'In the megacity of Dhaka, working from home is a huge advantage for many employees in the IT and banking sector, because it saves up to four hours daily in exhausting traffic jams.',
          bn: 'মেগাসিটি ঢাকায় আইটি ও ব্যাংকিং খাতের কর্মচারীদের জন্য হোম অফিস এক বিরাট আশীর্বাদ, কারণ এর ফলে প্রতিদিন ক্লান্তিকর যানজটে নষ্ট হওয়া প্রায় ৪ ঘণ্টা সময় বেঁচে যায়।'
        },
        {
          german: 'In ländlichen Gebieten von Bangladesch ist Telearbeit dagegen kaum verbreitet, da dort häufige Stromausfälle und instabile Internetverbindungen das digitale Arbeiten am Computer erschweren.',
          pronunciationBn: 'ইন লেন্টলিশেন গেবিট্যেন ফন বাংলাদেশ ইস্ট টেলে-আরবাইট ডাগেগেন কাম ফেয়ারব্রাইটেট, ডা ডর্ট হয়ফিগে শ্ট্রোম-আউসফেলে উন্ট ইনশ্টাবিলে ইন্টারনেট-ফেয়ারবিন্ডুঙেন ডাস ডিজিটালে আরবাইটেন আম কম্পিউটার এয়ারশ্ভেয়ারেন।',
          en: 'In rural areas of Bangladesh, on the other hand, remote work is hardly widespread, as frequent power cuts and unstable internet connections make digital computer work difficult.',
          bn: 'অন্যদিকে বাংলাদেশের গ্রামাঞ্চলে বাসা থেকে কাজের সুযোগ প্রায় নেই বললেই চলে, কারণ সেখানে ঘন ঘন লোডশেডিং এবং দুর্বল ইন্টারনেট কম্পিউটারে কাজ করা কঠিন করে তোলে।'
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
          german: 'Der größte Vorteil liegt in der Zeitersparnis durch den Wegfall des täglichen Arbeitswegs und in der besseren Vereinbarkeit von Berufsalltag und Familienleben.',
          pronunciationBn: 'ডেয়ার গ্র্যোয়েস্টে ফোরটাইল লিক্ট ইন ডিয়ার সাইট-এয়ারশ্পারনিস ডুর্খ ডেন ভেকফাল ডেস টেগলিশেন আরবাইটস-ভেগস উন্ট ইন ডিয়ার বেসারেন ফেয়ার-আইনবারকাইট ফন বেরুফস-আল্টাক উন্ট ফামিলিয়েন-লেবেন।',
          en: 'The greatest advantage lies in saving time by eliminating the daily commute and achieving a better balance between work life and family life.',
          bn: 'সবচেয়ে বড় সুবিধা হলো প্রতিদিনের কর্মস্থলে যাতায়াতের ঝামেলা দূর হয়ে প্রচুর সময় বেঁচে যাওয়া এবং চাকরি ও পারিবারিক জীবনের মাঝে চমৎকার সমন্বয় তৈরি হওয়া।'
        },
        {
          german: 'Ein wesentlicher Nachteil ist jedoch die soziale Isolation, der fehlende direkte Austausch mit Kollegen und das Problem, dass die Grenzen zwischen Arbeit und Freizeit verschwimmen.',
          pronunciationBn: 'আইন ভেজেন্টলিশার নাখটাইল ইস্ট ইয়েডখ ডি জৎসিয়ালে ইজোলাতসিওন, ডেয়ার ফেলেন্ডে ডিরেক্টে আউসটাউশ মিট কোলেগেন উন্ট ডাস প্রবলেম, ডাস ডি গ্রেনৎসেন ৎস্ভিশেন আরবাইট উন্ট ফ্রাইসাইট ফেয়ারশভিমেন।',
          en: 'A significant disadvantage, however, is social isolation, the lack of direct exchange with colleagues, and the problem that boundaries between work and free time blur.',
          bn: 'তবে উল্লেখযোগ্য অসুবিধা হলো সামাজিক বিচ্ছিন্নতা, সহকর্মীদের সাথে প্রত্যক্ষ যোগাযোগের অভাব এবং কাজের সময় ও ছুটির সময়ের মধ্যকার সীমারেখা গুলিয়ে যাওয়া।'
        },
        {
          german: 'Meiner Meinung nach ist ein hybrides Arbeitsmodell mit zwei Tagen Homeoffice und drei Tagen im Büro ideal, weil es Flexibilität schenkt und gleichzeitig den Teamgeist stärkt.',
          pronunciationBn: 'মাইনার মাইনুং নাখ ইস্ট আইন হ্যুব্রিডেস আরবাইটস-মডেল মিট ৎস্ভাই টাগেন হোমঅফিস উন্ট ড্রাই টাগেন ইম ব্যুরো ইডেয়াল, ভাইল এস ফ্লেক্সিবিলিটেট শেঙ্কট উন্ট গ্লাইশসাইটিশ ডেন টিমগাইস্ট শ্টের্কট।',
          en: 'In my opinion, a hybrid work model with two days of home office and three days in the office is ideal, because it provides flexibility while strengthening team spirit.',
          bn: 'আমার মতে সপ্তাহে দুই দিন বাসা থেকে এবং তিন দিন অফিসে গিয়ে কাজ করার হাইব্রিড মডেলটিই সবচেয়ে আদর্শ, কারণ এটি কাজের স্বাধীনতা নিশ্চিত করে আবার দলগত মেলবন্ধনও অটুট রাখে।'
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
          german: 'Damit bin ich am Ende meines Vortrags angelangt. Ich bedanke mich herzlich für Ihre Aufmerksamkeit und freue mich auf Ihre Fragen.',
          pronunciationBn: 'ডামিট বিন ইশ আম এন্ডে মাইনেস ভোরট্রাগস আনগেলাঙ্কট। ইশ বেডাঙ্কে মিশ হেয়ার্ৎসলিশ ফ্যুয়ার ইয়াহরে আউফমের্কজ়ামকাইট উন্ট ফ্রয়ে মিশ আউফ ইয়াহরে ফ্রাগেন।',
          en: 'With that, I have arrived at the end of my presentation. I thank you warmly for your attention and look forward to your questions.',
          bn: 'এভাবেই আমি আমার বক্তব্যের শেষপ্রান্তে পৌঁছে গেছি। মনোযোগ সহকারে শোনার জন্য আপনাদের আন্তরিক ধন্যবাদ জানাচ্ছি এবং আপনাদের প্রশ্নের উত্তর দিতে প্রস্তুত।'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 3: ÜBER DIE PRÄSENTATION SPRECHEN (DiscussionPrompt)
// =========================================================================
const teil3Discussion: DiscussionPrompt = {
  id: 'sprechen_b1_l02_t3',
  level: 'B1',
  lessonNumber: 2,
  prompt: {
    en: 'Your partner gives feedback on your home office presentation and asks: "How can one stay motivated and avoid distractions from television or chores when working from home?"',
    bn: 'আপনার পার্টনার হোম অফিস উপস্থাপনার ওপর মতামত দিয়ে প্রশ্ন করছেন: "বাসায় কাজ করার সময় টিভি বা ঘরের কাজের কারণে মনোযোগ নষ্ট না করে কীভাবে নিজেকে মোটিভেটেড রাখা যায়?"'
  },
  mustInclude: [
    {
      en: 'Give a constructive compliment on the balanced argumentation of the presentation.',
      bn: 'উপস্থাপনার ভারসাম্যপূর্ণ যুক্তিগুলোর ওপর ইতিবাচক ও গঠনমূলক প্রশংসা করুন।'
    },
    {
      en: 'Answer with concrete strategies: fixed workspace, clear routine, and disciplined break times.',
      bn: 'নির্দিষ্ট কাজের স্থান, সুশৃঙ্খল রুটিন ও নিয়মতান্ত্রিক বিরতির উল্লেখ করে প্রশ্নের উত্তর দিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not just give a short tip; justify your routine using "weil" and "dadurch".',
      bn: 'শুধু এক লাইনের টিপস না দিয়ে "weil" ও "dadurch"-এর মতো সংযোগমূলক শব্দ দিয়ে বক্তব্য পূর্ণ করুন।'
    }
  ],
  sampleAnswer: {
    id: 'sprechen_b1_l02_sample_ans',
    level: 'B1',
    group: 'Opinion',
    german: 'Das ist eine sehr wichtige Frage. Meiner Erfahrung nach hilft es am besten, sich einen festen, ruhigen Schreibtisch einzurichten und feste Arbeitszeiten wie im Büro festzulegen. Außerdem sollte man das private Smartphone stummschalten und Hausarbeiten erst nach offiziellem Feierabend erledigen, damit man voll konzentriert bleibt.',
    pronunciationBn: 'ডাস ইস্ট আইনে সেয়ার ভিশটিগে ফ্রাগে। মাইনার এয়ারফারুং নাখ হিলফ্ট এস আম বেস্টেন, জিশ আইনেন ফেস্টেন, রুহিগেন শ্রাইবটিশ আইনসুরিশটেন উন্ট ফেস্টে আরবাইটস-সাইটেন ভি ইম ব্যুরো ফেস্টসুলেগেন। আউসারডেম জল্টে মান ডাস প্রাভাটে স্মার্টফোন শ্টুম-শাল্টেন উন্ট হাউস-আরবাইটেন এয়ার্স্ট নাখ অফিৎসিয়েলেম ফায়ার-আবেন্ট এয়ারলেডিগেন, ডামিট মান ফল কনৎসেন্ট্রিয়ার্ট ব্লাইব্ট।',
    en: 'That is a very important question. In my experience, it helps best to set up a dedicated, quiet desk and establish fixed working hours just like in an office. In addition, one should mute the personal smartphone and handle household chores only after official work hours to remain fully focused.',
    bn: 'এটি অত্যন্ত গুরুত্বপূর্ণ একটি প্রশ্ন। আমার অভিজ্ঞতা অনুযায়ী সবচেয়ে ভালো উপায় হলো একটি নির্দিষ্ট ও শান্ত কাজের টেবিল ঠিক করে নেওয়া এবং অফিসের মতোই নির্দিষ্ট কাজের সময় মেনে চলা। তাছাড়া পূর্ণ মনোযোগ ধরে রাখতে ব্যক্তিগত ফোনটি সাইলেন্ট রাখা উচিত এবং ঘরের কাজগুলো অফিস ছুটি হওয়ার পরেই করা বুদ্ধিমানের কাজ।'
  }
};

// =========================================================================
// EXPORT 1: sprechenB1Lesson2 (SpeakingTaskItem[])
// =========================================================================
export const sprechenB1Lesson2: SpeakingTaskItem[] = [
  {
    kind: 'planning',
    lessonNumber: 2,
    task: teil1Plan
  },
  {
    kind: 'presentation',
    lessonNumber: 2,
    task: teil2Presentation
  },
  {
    kind: 'discussion',
    lessonNumber: 2,
    task: teil3Discussion
  }
];

// =========================================================================
// EXPORT 2: sprechenRedemittelB1Lesson2 (SpeakingPhrase[])
// =========================================================================
export const sprechenRedemittelB1Lesson2: SpeakingPhrase[] = [
  // --- Teil 1: Ausflug planen Redemittel ---
  {
    id: 'sm_b1_l02_red_01',
    level: 'B1',
    group: 'Planung: Vorschlag',
    german: 'Was hältst du davon, wenn wir am Wochenende einen Ausflug ins Grüne machen?',
    pronunciationBn: 'ভাস হেল্টস্ট দু ডাভন, ভেন ভিয়ার আম ভখেন-এন্ডে আইনেন আউসফ্লুক ইনস গ্র্যূনে মাখেন?',
    en: 'What do you think about taking an excursion into the countryside on the weekend?',
    bn: 'উইকএন্ডে আমরা যদি প্রকৃতির মাঝে কোথাও ঘুরতে যাই, তোমার কেমন মনে হয়?'
  },
  {
    id: 'sm_b1_l02_red_02',
    level: 'B1',
    group: 'Planung: Transport',
    german: 'Mit dem Deutschlandticket können wir kostenlos mit der Regionalbahn anreisen.',
    pronunciationBn: 'মিট ডেম ডয়চলান্ড-টিকেট ক্যোনেন ভিয়ার কস্টেনলোস মিট ডিয়ার রেগিওনালবান আনরাইজেন।',
    en: 'With the Deutschlandticket we can travel by regional train without extra costs.',
    bn: 'ডয়চল্যান্ড টিকিট ব্যবহার করে আমরা বিনা খরচে রিজিওনাল ট্রেনে যাতায়াত করতে পারি।'
  },
  {
    id: 'sm_b1_l02_red_03',
    level: 'B1',
    group: 'Planung: Einwand & Gegenvorschlag',
    german: 'Ich fürchte, es wird nachts zu kalt im Zelt. Wäre eine Jugendherberge nicht bequemer?',
    pronunciationBn: 'ইশ ফ্যুরশ্টে, এস ভির্ড নাখটস সু কাল্ট ইম সেল্ট। ভেয়ারে আইনে ইয়ুগেন্ডহেরবের্গে নিশ্ট বেকভেমার?',
    en: 'I am afraid it will be too cold at night in a tent. Wouldn’t a youth hostel be more comfortable?',
    bn: 'আমার আশঙ্কা রাতে তাঁবুর ভেতরে খুব ঠান্ডা পড়বে। একটা ইয়ুথ হোস্টেলে থাকা কি বেশি আরামদায়ক হবে না?'
  },
  {
    id: 'sm_b1_l02_red_04',
    level: 'B1',
    group: 'Planung: Einigung',
    german: 'Das ist ein überzeugendes Argument, lass uns das so festlegen.',
    pronunciationBn: 'ডাস ইস্ট আইন উ্যবারৎসয়গেন্দেস আরগুমেন্ট, লাস উনস ডাস জো ফেস্টলেগেন।',
    en: 'That is a convincing argument, let’s decide it that way.',
    bn: 'এটা বেশ জোরালো যুক্তি, চলো আমরা এভাবেই চূড়ান্ত করি।'
  },
  {
    id: 'sm_b1_l02_red_05',
    level: 'B1',
    group: 'Planung: Aufgabenverteilung',
    german: 'Ich kümmere mich um die Zimmerreservierung, und du übernimmst die Verpflegung.',
    pronunciationBn: 'ইশ ক্যুমেয়ারে মিশ উম ডি সিমার-রেজারভিয়ারুং, উন্ট দু উ্যবারনিমসট ডি ফেয়ারপফলেগুং।',
    en: 'I will take care of the room reservation, and you take over the food provisions.',
    bn: 'আমি রুম বুকিংয়ের দিকটি দেখছি, আর তুমি খাবারের দায়িত্বটা নাও।'
  },

  // --- Teil 2: Homeoffice Präsentation Redemittel ---
  {
    id: 'sm_b1_l02_red_06',
    level: 'B1',
    group: 'Präsentation: Einleitung',
    german: 'In meiner Präsentation beschäftige ich mich mit den Vor- und Nachteilen des Homeoffice.',
    pronunciationBn: 'ইন মাইনার প্রেজেন্টাটসিয়ন বেশেফটিগে ইশ মিশ মিট ডেন ফোর- উন্ট নাখটাইলেন ডেস হোমঅফিস।',
    en: 'In my presentation, I deal with the advantages and disadvantages of home office.',
    bn: 'আমার প্রেজেন্টেশনে আমি হোম অফিসের সুবিধা ও অসুবিধা নিয়ে আলোচনা করছি।'
  },
  {
    id: 'sm_b1_l02_red_07',
    level: 'B1',
    group: 'Präsentation: Struktur',
    german: 'Zuerst schildere ich meine Erfahrungen, danach gehe ich auf mein Heimatland ein.',
    pronunciationBn: 'সুয়ের্স্ট শিল্ডেরে ইশ মাইনে এয়ারফারুঙেন, ডানাখ গেহে ইশ আউফ মাইন হাইমাটলান্ড আইন।',
    en: 'First I describe my experiences, then I discuss my home country.',
    bn: 'প্রথমে আমি আমার অভিজ্ঞতার বিবরণ দেব, তারপর আমার দেশের বিষয়ে বলব।'
  },
  {
    id: 'sm_b1_l02_red_08',
    level: 'B1',
    group: 'Präsentation: Erfahrung',
    german: 'Aus eigener Erfahrung weiß ich, wie wichtig ein strukturierter Tagesablauf zu Hause ist.',
    pronunciationBn: 'আউস আইগেনার এয়ারফারুং ভাইস ইশ, ভি ভিশটিশ আইন স্ট্রুকটুরিয়ার্টার টাগেস-আবলাউফ সু হাউজে ইস্ট।',
    en: 'From personal experience, I know how important a structured daily routine at home is.',
    bn: 'ব্যক্তিগত অভিজ্ঞতা থেকে আমি জানি যে ঘরে কাজের ক্ষেত্রে সুশৃঙ্খল রুটিন কতটা জরুরি।'
  },
  {
    id: 'sm_b1_l02_red_09',
    level: 'B1',
    group: 'Präsentation: Heimatland',
    german: 'In den Großstädten von Bangladesch spart man durch Telearbeit viel Zeit im dichten Verkehr.',
    pronunciationBn: 'ইন ডেন গ্রোসশ্টেটেন ফন বাংলাদেশ শ্পার্ট মান ডুর্খ টেলে-আরবাইট ফিল সাইট ইম ডিশটেন ফেয়ারকেয়ার।',
    en: 'In the big cities of Bangladesh, telework saves a lot of time in dense traffic.',
    bn: 'বাংলাদেশের বড় শহরগুলোতে ঘরে বসে কাজের মাধ্যমে তীব্র যানজটের অনেক সময় বাঁচে।'
  },
  {
    id: 'sm_b1_l02_red_10',
    level: 'B1',
    group: 'Präsentation: Vor- und Nachteile',
    german: 'Ein Vorteil ist die zeitliche Flexibilität, ein Nachteil die fehlende Trennung von Freizeit und Beruf.',
    pronunciationBn: 'আইন ফোরটাইল ইস্ট ডি সাইটলিশে ফ্লেক্সিবিলিটেট, আইন নাখটাইল ডি ফেলেন্ডে ট্রেনুং ফন ফ্রাইসাইট উন্ট বেরুফ।',
    en: 'An advantage is time flexibility, a disadvantage is the lack of separation between leisure and work.',
    bn: 'একটি সুবিধা হলো সময়ের নমনীয়তা, আর একটি অসুবিধা হলো ছুটি ও পেশাগত কাজের পার্থক্যের অভাব।'
  },
  {
    id: 'sm_b1_l02_red_11',
    level: 'B1',
    group: 'Präsentation: Meinung',
    german: 'Meines Erachtens ist ein hybrides Modell der goldene Mittelweg.',
    pronunciationBn: 'মাইনেস এয়ারআখটেনস ইস্ট আইন হ্যুব্রিডেস মডেল ডেয়ার গোল্ডেনে মিটেলভেগ।',
    en: 'In my view, a hybrid model is the golden mean.',
    bn: 'আমার বিবেচনা অনুযায়ী একটি হাইব্রিড মডেলই হলো সর্বোৎকৃষ্ট সমাধান।'
  },
  {
    id: 'sm_b1_l02_red_12',
    level: 'B1',
    group: 'Präsentation: Abschluss',
    german: 'Ich danke Ihnen für Ihre Aufmerksamkeit und freue mich auf die Diskussion.',
    pronunciationBn: 'ইশ ডাঙ্কে ইনেন ফ্যুয়ার ইয়াহরে আউফমের্কজ়ামকাইট উন্ট ফ্রয়ে মিশ আউফ ডি ডিসকুসিওন।',
    en: 'I thank you for your attention and look forward to the discussion.',
    bn: 'মনোযোগের জন্য সবাইকে ধন্যবাদ এবং আলোচনার জন্য সানন্দে অপেক্ষা করছি।'
  },

  // --- Teil 3: Diskussion Redemittel ---
  {
    id: 'sm_b1_l02_red_13',
    level: 'B1',
    group: 'Diskussion: Rückmeldung',
    german: 'Dein Vortrag war sehr ausgewogen und die Argumente waren leicht nachvollziehbar.',
    pronunciationBn: 'ডাইন ভোরট্রাক ভার সেয়ার আউসগেভখেন উন্ট ডি আরগুমেন্টে ভারেন লাইশ্ট নাখফলৎসিবাহার।',
    en: 'Your talk was very balanced and the arguments were easy to follow.',
    bn: 'তোমার বক্তব্যটি অত্যন্ত ভারসাম্যপূর্ণ ছিল এবং যুক্তিগুলো খুব সহজে বোঝা গেছে।'
  },
  {
    id: 'sm_b1_l02_red_14',
    level: 'B1',
    group: 'Diskussion: Frage',
    german: 'Wie gelingt es dir persönlich, dich zu Hause nicht durch andere Dinge ablenken zu lassen?',
    pronunciationBn: 'ভি গেলিংট এস ডিয়ার পেয়ারজ্যোনলিশ, ডিশ সু হাউজে নিশ্ট ডুর্খ আন্ডেরে ডিঙে আবলেঙ্কেন সু লাসেন?',
    en: 'How do you personally succeed in not getting distracted by other things at home?',
    bn: 'বাসায় অন্যান্য কাজের ভিড়ে মন যাতে অন্যমনস্ক না হয়, তা ব্যক্তিগতভাবে তুমি কীভাবে নিশ্চিত করো?'
  },
  {
    id: 'sm_b1_l02_red_15',
    level: 'B1',
    group: 'Diskussion: Antwort',
    german: 'Ein aufgeräumter Arbeitsplatz und feste Pausenzeiten sind für mich der Schlüssel zum Erfolg.',
    pronunciationBn: 'আইন আউফগেরয়মটার আরবাইটসপ্লাৎস উন্ট ফেস্টে পাউজেন-সাইটেন জিন্ট ফ্যুয়ার মিশ ডেয়ার শ্ল্যুসেল সুম এয়ারফোল্ক।',
    en: 'A tidy workspace and fixed break times are the key to success for me.',
    bn: 'গোছানো কাজের টেবিল এবং নির্দিষ্ট বিরতির সময় মেনে চলাই আমার জন্য সফলতার মূল চাবিকাঠি।'
  }
];