import type {
  SpeakingTaskItem,
  PlanningTask,
  PresentationTopic,
  DiscussionPrompt,
  SpeakingPhrase
} from '../../../../types/modules';

// =========================================================================
// TEIL 1: GEMEINSAM ETWAS PLANEN (PlanningTask)
// Thema: Kursabschlussfest organisieren (৮টি বাস্তবসম্মত ধাপ)
// =========================================================================
const teil1Plan: PlanningTask = {
  id: 'sprechen_b1_l04_t1',
  level: 'B1',
  lessonNumber: 4,
  title: 'Teil 1: Kursabschlussfest organisieren',
  titleBn: 'অংশ ১: ভাষা কোর্স সমাপনী উৎসবের পরিকল্পনা',
  situation: {
    en: 'Your B1 German course is ending next week. You and your partner want to organize a memorable farewell party for the entire class and your teacher.',
    bn: 'আগামী সপ্তাহে আপনাদের B1 জার্মান ভাষা কোর্স শেষ হচ্ছে। আপনি এবং আপনার পার্টনার মিলে পুরো ক্লাস এবং শিক্ষকের জন্য একটি স্মরণীয় সমাপনী উৎসব (Kursabschlussfest) আয়োজনের পরিকল্পনা করছেন।'
  },
  stepByStepGuide: [
    {
      stepTitle: {
        en: 'Step 1: Date & Time',
        bn: 'ধাপ ১: অনুষ্ঠানের তারিখ ও সময়'
      },
      instruction: {
        en: 'Propose an exact day and time right after the final exam so everyone can celebrate stress-free.',
        bn: 'চূড়ান্ত পরীক্ষার ঠিক পরপরই এমন একটি দিন ও সময় ঠিক করুন যেন সবাই মানসিক চাপমুক্ত হয়ে উদযাপন করতে পারে।'
      },
      starterPhrase: 'Was hältst du davon, wenn wir das Fest am Freitagnachmittag direkt nach der Prüfung machen?'
    },
    {
      stepTitle: {
        en: 'Step 2: Location',
        bn: 'ধাপ ২: স্থান নির্বাচন'
      },
      instruction: {
        en: 'Compare celebrating in a public park versus using the language school’s cafeteria or classroom.',
        bn: 'পার্কে খোলা আকাশের নিচে আয়োজন নাকি ভাষা ইনস্টিটিউটের হলরুম—যুক্তি দিয়ে সিদ্ধান্ত নিন।'
      },
      starterPhrase: 'Wo sollen wir feiern? Im Park oder im Aufenthaltsraum der Sprachschule?'
    },
    {
      stepTitle: {
        en: 'Step 3: Guest List',
        bn: 'ধাপ ৩: অতিথি তালিকা'
      },
      instruction: {
        en: 'Decide to invite all 18 participants and make sure your teacher Frau Schneider is officially invited.',
        bn: 'ক্লাসের সব ১৮ জন সহপাঠী এবং জার্মান শিক্ষিকা ফ্রাউ শ্নাইডারকে নিশ্চিতভাবে আমন্ত্রণ জানান।'
      },
      starterPhrase: 'Wir laden alle 18 Kursteilnehmer und natürlich unsere Lehrerin Frau Schneider ein.'
    },
    {
      stepTitle: {
        en: 'Step 4: International Buffet',
        bn: 'ধাপ ৪: আন্তর্জাতিক খাবার ও পটলাক'
      },
      instruction: {
        en: 'Propose an international buffet where each student brings a traditional dish from their homeland.',
        bn: 'প্রত্যেক শিক্ষার্থী যেন নিজের দেশের ঐতিহ্যবাহী খাবার নিয়ে আসে, এমন একটি আন্তর্জাতিক বুফের প্রস্তাব দিন।'
      },
      starterPhrase: 'Wie machen wir das mit dem Essen? Ein internationales Buffet wäre perfekt.'
    },
    {
      stepTitle: {
        en: 'Step 5: Budget & Teacher Gift',
        bn: 'ধাপ ৫: বাজেট ও শিক্ষকের উপহার'
      },
      instruction: {
        en: 'Collect a small amount from each student to buy a thank-you voucher and flowers for the teacher.',
        bn: 'শিক্ষিকার জন্য বইয়ের ভাউচার ও ফুলের তোড়া কিনতে সবার থেকে চাঁদা তোলার প্রস্তাব দিন।'
      },
      starterPhrase: 'Wenn jeder 5 Euro gibt, können wir Frau Schneider einen Buchgutschein schenken.'
    },
    {
      stepTitle: {
        en: 'Step 6: Program & Entertainment',
        bn: 'ধাপ ৬: সাংস্কৃতিক পর্ব ও খেলাধুলা'
      },
      instruction: {
        en: 'Plan activities such as an international music playlist, a photo session, and a fun German quiz.',
        bn: 'আন্তর্জাতিক গান, ছবি তোলা এবং জার্মান ভাষার মজার কুইজের মতো বিনোদনের পরিকল্পনা করুন।'
      },
      starterPhrase: 'Wir könnten ein kleines Deutschland-Quiz und eine gemeinsame Playlist vorbereiten.'
    },
    {
      stepTitle: {
        en: 'Step 7: Objection & Counter-proposal',
        bn: 'ধাপ ৭: দ্বিমত পোষণ ও বিকল্প প্রস্তাব'
      },
      instruction: {
        en: 'Object to an outdoor barbecue due to unpredictable rain and propose using the school hall instead.',
        bn: 'বৃষ্টির সম্ভাবনার কারণে বাইরে বারবিকিউ করার প্রস্তাবে আপত্তি জানিয়ে স্কুলের হলরুমের বিকল্প প্রস্তাব দিন।'
      },
      starterPhrase: 'Laut Wetterbericht könnte es regnen. Wäre der große Partyraum der Schule nicht viel sicherer?'
    },
    {
      stepTitle: {
        en: 'Step 8: Task Division & Final Agreement',
        bn: 'ধাপ ৮: একমত হওয়া ও দায়িত্ব বণ্টন'
      },
      instruction: {
        en: 'Concretely divide tasks: shopping for beverages, preparing the buffet list, and buying the gift.',
        bn: 'পানীয় কেনা, খাবারের তালিকা তৈরি এবং উপহার কেনার দায়িত্ব দুজনের মধ্যে স্পষ্টভাবে ভাগ করে নিন।'
      },
      starterPhrase: 'Fassen wir zusammen: Ich kaufe das Geschenk und du erstellst die Buffet-Liste.'
    }
  ],
  mustInclude: [
    {
      en: 'Coordinate the party time directly with the end of the final B1 exam.',
      bn: 'চূড়ান্ত B1 পরীক্ষার সমাপ্তির সাথে মিলিয়ে পার্টির সময় নির্ধারণ করুন।'
    },
    {
      en: 'Object to an outdoor party using weather concerns and provide a solid indoor alternative.',
      bn: 'আবহাওয়ার অনিশ্চয়তা দেখিয়ে খোলা জায়গায় পার্টির ব্যাপারে আপত্তি জানিয়ে ইনডোর বিকল্প দিন।'
    },
    {
      en: 'Specify the collection of money (e.g., 5 Euros per person) for a teacher gift.',
      bn: 'শিক্ষকের উপহারের জন্য নির্দিষ্ট চাঁদা (যেমন: জনপ্রতি ৫ ইউরো) নির্ধারণ করুন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not forget to invite the course instructor, which is essential for a Kursabschlussfest.',
      bn: 'কোর্স সমাপনী অনুষ্ঠানে কোর্স শিক্ষককে দাওয়াত দেওয়ার বিষয়টি ভুলে যাবেন না।'
    },
    {
      en: 'Avoid single-word agreement; ask your partner about their preferences for music or food.',
      bn: 'শুধু এক শব্দে সম্মতি না দিয়ে গান বা খাবারের বিষয়ে পার্টনারের মতামত জানতে চান।'
    }
  ],
  steps: [
    // ১. Wann?
    {
      id: 'step_1_time',
      title: {
        en: '1. Date & Time (Wann?)',
        bn: '১. তারিখ ও সময় নির্ধারণ'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Hallo Elena, nächste Woche endet schon unser B1-Kurs! Wir sollten unbedingt ein schönes Kursabschlussfest organisieren. Was hältst du vom kommenden Freitagnachmittag ab 15:00 Uhr?',
          pronunciationBn: 'হালো এলেনা, নেশ্সটে ভখে এন্ডেট শোন উনজার বে-আইনস-কুর্স! ভিয়ার জল্টেন উনবেডিঙ্কট আইন শ্যোনেস কুর্স-আবশ্লুসফেস্ট অর্গানাইজিয়ারেন। ভাস হেল্টস্ট দু ফম কোমেনডেন ফ্রাইতাক-নাখমিটাক আব ফ্যুনফটসেন উয়ার?',
          en: 'Hello Elena, our B1 course is already ending next week! We definitely should organize a nice course completion party. What do you think about coming Friday afternoon from 3:00 PM?',
          bn: 'হ্যালো এলেনা, আগামী সপ্তাহেই কিন্তু আমাদের B1 কোর্স শেষ হয়ে যাচ্ছে! আমাদের অবশ্যই একটি চমৎকার সমাপনী পার্টির আয়োজন করা উচিত। সামনের শুক্রবার বিকেল ৩টা থেকে শুরু করলে কেমন হয়?'
        },
        {
          speaker: 'Speaker B',
          german: 'Grüß dich! Das ist ein wunderbarer Vorschlag. Am Freitag haben wir um 13:00 Uhr die mündliche Prüfung hinter uns, danach sind alle erleichtert und haben Zeit zum Feiern.',
          pronunciationBn: 'গ্র্যূস ডিশ! ডাস ইস্ট আইন ভুন্ডারবারার ফোরশ্লাগ। আম ফ্রাইতাক হাব্বেন ভিয়ার উম ড্রাইটসেন উয়ার ডি ম্যুন্ডলিশে প্র্যূফুং হিন্টার উনস, ডানাখ জিন্ট আলে এয়ারলাইশটার্ট উন্ট হাব্বেন সাইট সুম ফায়ার্ন।',
          en: 'Greetings! That is a wonderful suggestion. On Friday at 1:00 PM we will have finished our oral exam, after which everyone will be relieved and have time to celebrate.',
          bn: 'শুভেচ্ছা! চমৎকার একটি প্রস্তাব। শুক্রবার দুপুর ১টার মধ্যেই আমাদের মৌখিক পরীক্ষা শেষ হয়ে যাবে, ফলে সবাই মানসিক চাপমুক্ত থাকবে এবং উৎসব করার মতো সময় পাবে।'
        }
      ]
    },

    // ২. Wo?
    {
      id: 'step_2_location',
      title: {
        en: '2. Location (Wo?)',
        bn: '২. অনুষ্ঠানস্থল নির্ধারণ'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Ganz genau. Wo wollen wir eigentlich feiern? Sollen wir auf die Wiese in den Stadtpark gehen oder lieber in der Sprachschule bleiben?',
          pronunciationBn: 'গানৎস গেনাউ। ভো ভলেন ভিয়ার আইগেন্টলিশ ফায়ার্ন? জলেন ভিয়ার আউফ ডি ভিজে ইন ডেন শ্টাডটপার্ক গেহেন ওডার লিবার ইন ডিয়ার শ্প্রাখশুলে ব্লাইবেন?',
          en: 'Exactly. Where do we actually want to celebrate? Should we go to the lawn in the city park or rather stay at the language school?',
          bn: 'একদম ঠিক। আমরা আসলে কোথায় অনুষ্ঠান করব? আমরা কি সিটি পার্কের মাঠে যাব, নাকি ভাষা স্কুলেই অনুষ্ঠান করব?'
        },
        {
          speaker: 'Speaker B',
          german: 'Ich habe im Schulsekretariat nachgefragt: Wir dürfen den großen Aufenthaltsraum mit der Kaffeeküche im Erdgeschoss kostenlos nutzen. Dort gibt es Tische, Stühle und eine Musikanlage.',
          pronunciationBn: 'ইশ হাবে ইম শুল-সেক্রেটারিয়াট নাখগেফ্রাক্ট: ভিয়ার ড্যুয়ারফেন ডেন গ্রোসেন আউফেনথাল্টস-রাউম মিট ডিয়ার কাফে-ক্যুশে ইম এয়ার্ডগেশস কস্টেনলোস নুটৎসেন। ডর্ট গিব্ট এস টিশে, শ্ট্যূহলে উন্ট আইনে মুসিক-আনলাগে।',
          en: 'I asked at the school office: we are allowed to use the large common room with the coffee kitchen on the ground floor free of charge. There are tables, chairs, and a music system.',
          bn: 'আমি স্কুলের অফিসে খোঁজ নিয়েছি: নিচতলার কফি কিচেনসহ বড় কমন রুমটি আমরা বিনামূল্যে ব্যবহার করতে পারব। সেখানে টেবিল, চেয়ার এবং মিউজিক সিস্টেম সবই আছে।'
        }
      ]
    },

    // ৩. Wer?
    {
      id: 'step_3_guests',
      title: {
        en: '3. Guest List (Wer?)',
        bn: '৩. অতিথি তালিকা'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Das ist ja perfekt! Wen laden wir alles ein? Natürlich alle 18 Teilnehmer aus unserer Gruppe und unbedingt unsere Lehrerin Frau Schneider.',
          pronunciationBn: 'ডাস ইস্ট ইয়া পেয়ারফেক্ট! ভেন লাডেন ভিয়ার আলেস আইন? নাট্যুয়ারলিশ আলে আখৎসেন্ট টাইলনেমার আউস উনজারার গ্রুপে উন্ট উনবেডিঙ্কট উনজারে ল্যাহরেরিন ফ্রাউ শ্নাইডার।',
          en: 'That is perfect! Whom are we inviting? Of course all 18 participants from our group and definitely our teacher Ms. Schneider.',
          bn: 'আরে এতো দারুণ ব্যাপার! আমরা কাদের দাওয়াত দেব? অবশ্যই আমাদের ব্যাচের ১৮ জন সহপাঠী এবং বিশেষভাবে আমাদের শিক্ষিকা ফ্রাউ শ্নাইডারকে।'
        },
        {
          speaker: 'Speaker B',
          german: 'Frau Schneider hat uns so geduldig auf die B1-Prüfung vorbereitet, sie muss auf jeden Fall als Ehrengast dabei sein. Ich gebe ihr heute schon persönlich Bescheid.',
          pronunciationBn: 'ফ্রাউ শ্নাইডার হাট উনস জো গেডুলডিশ আউফ ডি বে-আইনস-প্র্যূফুং ফোরবেরাইটেট, জি মুস আউফ ইয়েডেন ফাল আলস এহরেনগাস্ট ডাবাই জাইন। ইশ গেবে ইহর হয়টে শোন পেয়ারজ্যোনলিশ বেশাইট।',
          en: 'Ms. Schneider prepared us so patiently for the B1 exam, she must definitely be there as our guest of honor. I will let her know in person today.',
          bn: 'ফ্রাউ শ্নাইডার এত ধৈর্য ধরে আমাদের B1 পরীক্ষার জন্য প্রস্তুত করেছেন, তাকে তো প্রধান অতিথি হিসেবে থাকতেই হবে। আমি আজকেই তাকে সরাসরি জানিয়ে রাখব।'
        }
      ]
    },

    // ৪. Was mitbringen?
    {
      id: 'step_4_food',
      title: {
        en: '4. Food & Drinks (Was mitbringen?)',
        bn: '৪. খাবার ও পানীয়ের ব্যবস্থা'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Wie organisieren wir das Essen und die Getränke? Ein Partyservice wäre viel zu teuer für unsere Kursklasse.',
          pronunciationBn: 'ভি অর্গানাইজিয়ারেন ভিয়ার ডাস এসেন উন্ট ডি গেট্রেঙ্কে? আইন পার্টি-সার্ভিস ভেয়ারে ফিল সু টয়ার ফ্যুয়ার উনজারে কুর্সক্লাসে।',
          en: 'How do we organize the food and drinks? Catering would be far too expensive for our class.',
          bn: 'আমরা খাবার ও পানীয়ের আয়োজন কীভাবে করব? ক্যাটারিং সার্ভিস নিলে আমাদের ক্লাসের জন্য খরচ অনেক বেশি পড়ে যাবে।'
        },
        {
          speaker: 'Speaker B',
          german: 'Wir machen ein internationales Mitbring-Buffet! Wir haben Leute aus zehn verschiedenen Ländern im Kurs. Jeder bringt eine Spezialität aus seiner Heimat mit, zum Beispiel Samosas, Tacos oder Baklava.',
          pronunciationBn: 'ভিয়ার মাখেন আইন ইন্টারন্যাশনালিস মিটব্রিং-বুফে! ভিয়ার হাব্বেন লয়টে আউস সেন ফেয়ারশিডেনেন লেন্ডার্ন ইম কুর্স। ইয়েডার ব্রিংট আইনে শ্পেৎসিয়ালিটেট আউস জাইনার হাইমাট মিট, সুম বাইশ্পিল সমুচাস, টাকোস ওডার বাকলাভা।',
          en: 'Let’s make an international potluck buffet! We have people from ten different countries in the course. Everyone brings a specialty from their home country, for example samosas, tacos, or baklava.',
          bn: 'আমরা একটা আন্তর্জাতিক পটলাক বুফে করব! আমাদের ক্লাসে দশটি ভিন্ন দেশের মানুষ আছে। প্রত্যেকে নিজ দেশের ঐতিহ্যবাহী খাবার নিয়ে আসবে, যেমন সমুচা, ট্যাকো বা বাকলাভা।'
        }
      ]
    },

    // ৫. Kosten / Geschenk?
    {
      id: 'step_5_gift',
      title: {
        en: '5. Budget & Teacher Gift (Kosten / Geschenk)',
        bn: '৫. উপহার ও চাঁদা নির্ধারণ'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Köstliche Idee! Was schenken wir Frau Schneider zum Dank? Wir sollten ein kleines Budget einplanen.',
          pronunciationBn: 'ক্যোয়েস্টলিশে ইডে! ভাস শেঙ্কেন ভিয়ার ফ্রাউ শ্নাইডার সুম ডাঙ্ক? ভিয়ার জল্টেন আইন ক্লাইনেস বাজেট আইনপ্লানেন।',
          en: 'Delicious idea! What shall we give Ms. Schneider as a thank-you? We should plan a small budget.',
          bn: 'দারুণ সুস্বাদু চিন্তা! ফ্রাউ শ্নাইডারকে ধন্যবাদ জানিয়ে আমরা কী উপহার দিতে পারি? আমাদের একটি ছোট বাজেট ঠিক করা দরকার।'
        },
        {
          speaker: 'Speaker B',
          german: 'Wenn jeder von uns 5 Euro gibt, haben wir bei 18 Schülern 90 Euro. Davon kaufen wir einen 60-Euro-Büchergutschein, einen bunten Blumenstrauß und eine schöne Dankeskarte.',
          pronunciationBn: 'ভেন ইয়েডার ফন উনস ফ্যুনফ অয়রো গিব্ট, হাব্বেন ভিয়ার বাই আখৎসেন্ট শ্যূলার্ন নউনৎসিশ অয়রো। ডাভন কাউফেন ভিয়ার আইনেন জেশৎসিশ-অয়রো-ব্যূখারগুটশাইন, আইনেন বুন্টেন ব্লুমেনশ্ট্রাউস উন্ট আইনে শ্যোনে ডাঙ্কেস-কার্টে।',
          en: 'If each of us gives 5 euros, we have 90 euros from 18 students. With that, we can buy a 60-euro bookstore voucher, a colorful bouquet of flowers, and a nice thank-you card.',
          bn: 'আমাদের প্রত্যেকে ৫ ইউরো করে দিলে ১৮ জন থেকে মোট ৯০ ইউরো উঠবে। তা দিয়ে আমরা ৬০ ইউরোর একটি বইয়ের ভাউচার, সুন্দর ফুলের তোড়া এবং একটি চমৎকার ধন্যবাদ কার্ড কিনতে পারব।'
        }
      ]
    },

    // ৬. Programm?
    {
      id: 'step_6_program',
      title: {
        en: '6. Program & Music (Programm)',
        bn: '৬. সাংস্কৃতিক অনুষ্ঠান ও গেম'
      },
      dialogue: [
        {
          speaker: 'Speaker A',
          german: 'Das wird sie bestimmt rühren! Was machen wir als Rahmenprogramm? Eine gemeinsame Spotify-Playlist mit Musik aus allen Ländern wäre super.',
          pronunciationBn: 'ডাস ভির্ড জি বেশ্টিম্ট র্যূহরেন! ভাস মাখেন ভিয়ার আলস রাহমেন-প্রোগ্রাম? আইনে গেমাইনসামে স্পটিফাই-প্লেলিস্ট মিট মুসিক আউস আলেন লেন্ডার্ন ভেয়ারে জুপার।',
          en: 'That will definitely touch her! What should we do for entertainment? A collaborative Spotify playlist with music from all countries would be great.',
          bn: 'এটা দেখলে উনি নিশ্চিত আবেগাপ্লুত হয়ে যাবেন! বিনোদনের জন্য আমরা কী করতে পারি? সব দেশের গান মিলিয়ে একটি স্পটিফাই প্লেলিস্ট বানালে কিন্তু বেশ জমবে।'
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
          german: 'Einige Kollegen schlugen vor, im Stadtpark einen Grillabend zu veranstalten. Aber die Wetter-App sagt für Freitagnachmittag Schauer und Wind voraus. Wäre unser Partyraum in der Schule nicht viel wetterunabhängiger und gemütlicher?',
          pronunciationBn: 'আইনিগে কোলেগেন শ্লুগেন ফোর, ইম শ্টাডটপার্ক আইনেন গ্রিল-আবেন্ট সু ফেয়ারআনশ্টাল্টেন। আবার ডি ভেটার-অ্যাপ জাক্ট ফ্যুয়ার ফ্রাইতাক-নাখমিটাক শাউয়ার উন্ট ভিন্ড ফোরআউস। ভেয়ারে উনজার পার্টি-রাউম ইন ডিয়ার শুলে নিশ্ট ফিল ভেটার-উনআবহেঙ্গিশার উন্ট গেম্যুটলিশার?',
          en: 'Some classmates suggested having a barbecue evening in the city park. But the weather app predicts rain showers and wind for Friday afternoon. Wouldn’t our school party room be much more weatherproof and cozy?',
          bn: 'কয়েকজন সহপাঠী প্রস্তাব দিয়েছিল সিটি পার্কে বারবিকিউ পার্টি করার। কিন্তু ওয়েদার অ্যাপ বলছে শুক্রবার বিকেলে ঝড়ো বাতাস ও বৃষ্টির সম্ভাবনা আছে। স্কুলের হলরুমটি কি আবহাওয়ার ঝুঁকি এড়াতে অনেক বেশি আরামদায়ক হবে না?'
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
          german: 'Vollkommen richtig, bei Regen wäre der Park ein Desaster! Der Raum in der Schule ist perfekt. Lass uns die Aufgaben teilen: Ich sammle ab morgen die 5 Euro ein und besorge den Gutschein und die Blumen.',
          pronunciationBn: 'ফলকমেন রিশটিশ, বাই রেগেন ভেয়ারে ডেয়ার পার্ক আইন ডেজাস্টার! ডেয়ার রাউম ইন ডিয়ার শুলে ইস্ট পেয়ারফেক্ট। লাস উনস ডি আউফগাবেন টাইলেন: ইশ সামলে আব মোরগেন ডি ফ্যুনফ অয়রো আইন উন্ট বেজরগে ডেন গুটশাইন উন্ট ডি ব্লুমেন।',
          en: 'Completely right, in rain the park would be a disaster! The school room is perfect. Let’s divide the tasks: I will collect the 5 euros starting tomorrow and get the voucher and flowers.',
          bn: 'একদম খাঁটি কথা, বৃষ্টি নামলে পার্কে সব পণ্ড হয়ে যেত! স্কুলের রুমটাই সেরা। চলো কাজ ভাগ করে নিই: আমি কাল থেকেই ৫ ইউরো করে তোলা শুরু করছি এবং ভাউচার ও ফুল কিনে নেব।'
        },
        {
          speaker: 'Speaker B',
          german: 'Klasse! Und ich erstelle eine Online-Liste für das internationale Buffet, kaufe Säfte und Wasser ein und bereite die Musikbox vor. Am Freitag um 14:30 Uhr schmücken wir den Raum!',
          pronunciationBn: 'ক্লাসে! উন্ট ইশ এয়ারশ্টেলে আইনে অনলাইন-লিস্টে ফ্যুয়ার ডাস ইন্টারন্যাশনাল বুফে, কাউফে জেফটে উন্ট ভাসার আইন উন্ট বেরাইটে ডি মুসিক-বক্স ফোর। আম ফ্রাইতাক উম ফিয়ারৎসেন্ট উয়ার ড্রাইৎসিশ শ্ম্যুকেন ভিয়ার ডেন রাউম!',
          en: 'Great! And I will create an online sign-up list for the international buffet, buy juices and water, and prepare the speaker. On Friday at 2:30 PM we will decorate the room!',
          bn: 'চমৎকার! আর আমি আন্তর্জাতিক বুফের জন্য একটি অনলাইন খাবারের তালিকা বানাব, জুস ও পানি কিনে আনব এবং মিউজিক স্পিকার প্রস্তুত রাখব। শুক্রবার দুপুর আড়াইটায় আমরা রুম সাজাতে আসব!'
        },
        {
          speaker: 'Speaker A',
          german: 'Abgemacht, das wird ein unvergesslicher Abschied!',
          pronunciationBn: 'আবগেমাখট, ডাস ভির্ড আইন উনফেয়ারগেসলিশার আবশিট!',
          en: 'Agreed, that will be an unforgettable farewell!',
          bn: 'পাকা কথা, এটা সত্যিই এক অবিস্মরণীয় বিদায় অনুষ্ঠান হবে!'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 2: EIN THEMA PRÄSENTIEREN (PresentationTopic)
// Thema: Fremdsprachen im Kindergarten lernen? (৫টি স্লাইডে ১০টি মাইক্রো-পয়েন্ট)
// =========================================================================
const teil2Presentation: PresentationTopic = {
  id: 'sprechen_b1_l04_t2',
  level: 'B1',
  lessonNumber: 4,
  title: 'Teil 2: Fremdsprachen im Kindergarten lernen?',
  titleBn: 'অংশ ২: কিন্ডারগার্টেনে বা প্রাক-প্রাথমিকে বিদেশি ভাষা শেখা কি উচিত?',
  mustInclude: [
    {
      en: 'Introduce the presentation topic and explain all structural parts.',
      bn: 'প্রেজেন্টেশনের বিষয় পরিচয় করিয়ে দিয়ে ৪টি কাঠামোগত অংশ স্পষ্ট করুন।'
    },
    {
      en: 'Describe personal experiences with language acquisition in childhood.',
      bn: 'শৈশবে ভাষা শেখার ক্ষেত্রে নিজের ব্যক্তিগত অভিজ্ঞতা তুলে ধরুন।'
    },
    {
      en: 'Contrast the situation in Bangladesh: English-medium preschools in Dhaka vs. Bangla-only in villages.',
      bn: 'বাংলাদেশের চিত্র তুলে ধরুন: ঢাকার অভিজাত ইংলিশ মিডিয়াম প্রি-স্কুল বনাম গ্রামের বাংলা মাধ্যমের বাস্তবতা।'
    },
    {
      en: 'Weigh advantages (accent-free, playful) vs. disadvantages (overburdening, mother tongue deficit) and justify your opinion.',
      bn: 'সুবিধা ও অসুবিধা পর্যালোচনা করে নিজস্ব যৌক্তিক অভিমত ব্যক্ত করুন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not use overly complex or confusing sentences; stick to clear B1 subordinating clauses.',
      bn: 'অপ্রয়োজনীয় জটিল বাক্য পরিহার করে স্পষ্ট ও নির্ভুল B1 সাব-অর্ডিনেট ক্লজ ব্যবহার করুন।'
    },
    {
      en: 'Do not forget to announce each slide clearly using transitional phrases.',
      bn: 'প্রতিটি স্লাইডে যাওয়ার আগে পরীক্ষকদের দৃষ্টি আকর্ষণ করতে সংযোগকারী বাক্য বলুন।'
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
          german: 'Guten Tag, verehrte Prüferinnen und Prüfer. Das Thema meiner heutigen Präsentation lautet: „Sollten Kinder bereits im Kindergarten Fremdsprachen lernen?“. In unserer globalisierten Welt diskutieren Eltern und Pädagogen intensiv über das beste Einstiegsalter für Fremdsprachen.',
          pronunciationBn: 'গুটেন তাক, ফেয়ার-এয়ার্টে প্র্যূফারিনেন উন্ট প্র্যূফার। ডাস টেমা মাইনার হয়টিগেন প্রেজেন্টাটসিয়ন লাউটেট: „জল্টেন কিন্ডার বেরাইটস ইম কিন্ডারগার্টেন ফ্রেমড-শ্প্রাখেন ল্যার্নেন?“. ইন উনজারার গ্লোবালিজিয়ারটেন ভেল্ট ডিসকুটিয়ারেন এলটার্ন উন্ট পেডাগোগেন ইন্টেনসিভ উ্যবার ডাস বেস্টে আইনশ্টিগস-আল্টার ফ্যুয়ার ফ্রেমড-শ্প্রাখেন।',
          en: 'Good day, esteemed examiners. The topic of my presentation today is: "Should children learn foreign languages as early as kindergarten?". In our globalized world, parents and educators intensely debate the best starting age for foreign languages.',
          bn: 'শুভ দিন, মাননীয় পরীক্ষকবৃন্দ। আজকে আমার প্রেজেন্টেশনের বিষয় হলো: „শিশুদের কি কিন্ডারগার্টেন থেকেই বিদেশি ভাষা শেখা উচিত? “। বিশ্বায়নের এই যুগে বিদেশি ভাষা শুরু করার আদর্শ বয়স নিয়ে অভিভাবক ও শিক্ষাবিদদের মাঝে ব্যাপক আলোচনা চলছে।'
        },
        {
          german: 'Mein Vortrag gliedert sich in folgende vier Teile: Zuerst berichte ich von meinen eigenen Erfahrungen. Danach stelle ich die Situation in meinem Heimatland Bangladesch vor. Anschließend diskutiere ich die Vor- und Nachteile und schließe mit meiner persönlichen Meinung ab.',
          pronunciationBn: 'মাইন ভোরট্রাক গ্লিডার্ট জিশ ইন ফলগেন্দে ফিয়ার টাইলে: সুয়ের্স্ট বেরিশটে ইশ ফন মাইনেন আইগেনেন এয়ারফারুঙেন। ডানাখ শ্টেলে ইশ ডি জিটুয়াটসিওন ইন মাইনেম হাইমাটলান্ড বাংলাদেশ ফোর। আনশ্লিসেন্ট ডিসকুটিয়ারে ইশ ডি ফোর- উন্ট নাখটাইলে উন্ট শ্লিসে মিট মাইনার পেয়ারজ্যোনলিশেন মাইনুং আব।',
          en: 'My presentation is divided into the following four parts: First, I report on my own experiences. Then I present the situation in my home country Bangladesh. Afterwards, I discuss the pros and cons and conclude with my personal opinion.',
          bn: 'আমার উপস্থাপনাটি চারটি অংশে বিভক্ত: প্রথমে আমি ব্যক্তিগত অভিজ্ঞতার কথা বলব। তারপর আমার মাতৃভূমি বাংলাদেশের চিত্র তুলে ধরব। এরপর সুবিধা-অসুবিধা আলোচনা করে নিজস্ব মতামত দিয়ে সমাপ্ত করব।'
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
          german: 'In meiner eigenen Kindheit habe ich erst ab der fünften Klasse in der Schule mit dem Englischunterricht begonnen; zuvor im Kindergarten haben wir ausschließlich in unserer Muttersprache gesungen und gespielt.',
          pronunciationBn: 'ইন মাইনার আইগেনেন কিন্ডহাইট হাবে ইশ এয়ার্স্ট আব ডিয়ার ফ্যুনফটেল ক্লাসে ইন ডিয়ার শুলে মিট ডেম এঙ্লিশ-উন্টাররিশ্ট বেগনেন; সুফোর ইম কিন্ডারগার্টেন হাব্বেন ভিয়ার আউসশ্লিসলিশ ইন উনজারার মুটারশ্প্রাখে গেজুঙেন উন্ট গেশ্পিল্ট।',
          en: 'In my own childhood, I only began learning English in fifth grade at school; before that in kindergarten, we sang and played exclusively in our mother tongue.',
          bn: 'আমার শৈশবে আমি ক্লাস ফাইভে ওঠার পর স্কুলে প্রথম ইংরেজি শেখা শুরু করেছিলাম; তার আগে কিন্ডারগার্টেনে আমরা কেবল আমাদের মাতৃভাষাতেই গান গাইতাম এবং খেলাধুলা করতাম।'
        },
        {
          german: 'Heute sehe ich bei der vierjährigen Tochter meiner Nachbarin hier in Deutschland, dass sie in einer zweisprachigen Kita ganz spielerisch und mühelos Deutsch und Englisch durcheinander spricht.',
          pronunciationBn: 'হয়টে জেহে ইশ বাই ডিয়ার ফিয়ার-ইয়াহরিগেন টখটার মাইনার নাখবারিন হিয়ার ইন ডয়চলান্ড, ডাস জি ইন আইনেম ৎস্ভাইশ্প্রাখিগেন কিতা গান্ৎস শ্পিলেরিশ উন্ট ম্যুহে-লোস ডয়চ উন্ট এঙ্লিশ ডুর্খ-আইনান্ডার শ্প্রিশ্ট।',
          en: 'Today I observe with my neighbor’s four-year-old daughter here in Germany that she speaks German and English together quite playfully and effortlessly in a bilingual daycare center.',
          bn: 'বর্তমানে জার্মানিতে আমার প্রতিবেশীর চার বছর বয়সী মেয়ের ক্ষেত্রে আমি দেখছি যে, সে একটি দ্বিভাষিক কিন্ডারগার্টেনে খেলাচ্ছলে কোনো বাড়তি কষ্ট ছাড়াই জার্মান ও ইংরেজি অনর্গল বলছে।'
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
          german: 'In den großen Städten von Bangladesch wie Dhaka schicken viele wohlhabende Eltern ihre Kleinkinder in teure englischsprachige Vorschulen, weil frühe Englischkenntnisse als großes Privileg und Statussymbol gelten.',
          pronunciationBn: 'ইন ডেন গ্রোস্সেন শ্টেটেন ফন বাংলাদেশ ভি ঢাকা শিকেন ফিলে ভোলহাবেন্ডে এলটার্ন ইহরে ক্লাইনকিন্ডার ইন টয়রে এঙ্লিশ-শ্প্রাখিগে ফোরশুলেন, ভাইল ফ্র্যূহে এঙ্লিশ-কেনটনিসে আলস গ্রোসেস প্রিভিলেক উন্ট স্টাটুস-সিম্বল গেল্টেন।',
          en: 'In large cities of Bangladesh like Dhaka, many wealthy parents send their toddlers to expensive English-medium preschools because early English skills are considered a major privilege and status symbol.',
          bn: 'বাংলাদেশের রাজধানী ঢাকার মতো বড় শহরগুলোতে বিত্তবান অভিভাবকরা তাদের ছোট বাচ্চাদের দামি ইংলিশ মিডিয়াম প্রি-স্কুলে পাঠান, কারণ শৈশবে ইংরেজি শেখাকে অত্যন্ত মর্যাদাপূর্ণ বিষয় মনে করা হয়।'
        },
        {
          german: 'In den ländlichen Dörfern hingegen konzentrieren sich Kindergärten ausschließlich auf die Muttersprache Bengali, da es an qualifizierten Fremdsprachenlehrern und Lehrmaterialien mangelt.',
          pronunciationBn: 'ইন ডেন লেন্টলিশেন ড্যোয়ার্ফার্ন হিনগেগেন কনৎসেন্ট্রিয়ারেন জিশ কিন্ডারগার্ট্যেন আউসশ্লিসলিশ আউফ ডি মুটারশ্প্রাখে বেঙ্গালি, ডা এস আন কুয়ালিফিৎসিয়ারটেন ফ্রেমড-শ্প্রাখেন-ল্যাহরের্ন উন্ট ল্যার্ন-মাটেরিয়ালিয়েন মাঙ্গেল্ট।',
          en: 'In rural villages, on the other hand, kindergartens concentrate exclusively on the native language Bengali, as qualified foreign language teachers and learning materials are lacking.',
          bn: 'অন্যদিকে গ্রামের কিন্ডারগার্টেনগুলোতে কেবল মাতৃভাষা বাংলার ওপরই জোর দেওয়া হয়, কারণ সেখানে দক্ষ বিদেশি ভাষার শিক্ষক এবং মানসম্মত বইপত্রের বেশ অভাব রয়েছে।'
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
          german: 'Ein großer Vorteil ist, dass kleine Kinder Sprachen intuitiv wie ihre Muttersprache aufnehmen und eine nahezu akzentfreie Aussprache sowie geistige Flexibilität entwickeln.',
          pronunciationBn: 'আইন গ্রোসার ফোরটাইল ইস্ট, ডাস ক্লাইনে কিন্ডার শ্প্রাখেন ইনটুইটিভ ভি ইহরে মুটারশ্প্রাখে আউফনেমেন উন্ট আইনে নাহেসু আকসেন্টফ্রাইয়ে আউসশ্প্রাখে জভি গাইস্টিগে ফ্লেক্সিবিলিটেট এন্টভিকল্ন।',
          en: 'A major advantage is that young children acquire languages intuitively like their mother tongue, developing almost accent-free pronunciation and cognitive flexibility.',
          bn: 'একটি বিরাট সুবিধা হলো ছোট শিশুরা ব্যাকরণের নিয়ম ছাড়াই অবচেতনভাবে মাতৃভাষার মতো বিদেশি ভাষা আত্মস্থ করতে পারে এবং তাদের উচ্চারণ একদম নিখুঁত ও জড়তাহীন হয়।'
        },
        {
          german: 'Ein Nachteil entsteht jedoch, wenn Leistungsdruck erzeugt wird oder die Muttersprache noch nicht gefestigt ist, was zu Sprachverwirrung und Frustration führen kann.',
          pronunciationBn: 'আইন নাখটাইল এন্টশ্টেহ্ট ইয়েডখ, ভেন লাইস্টুংসড্রুক এয়ারৎসয়গট ভির্ড ওডার ডি মুটারশ্প্রাখে নখ নিশ্ট গেফেস্টিগট ইস্ট, ভাস সু শ্প্রাখ-ফেয়ারভিরুং উন্ট ফ্রুস্ট্রাটসিওন ফ্যূহরেন কান।',
          en: 'A disadvantage arises, however, if academic pressure is created or the native language is not yet consolidated, which can lead to language confusion and frustration.',
          bn: 'তবে ক্ষতিকর দিক হলো যদি শিশুদের ওপর পড়ার চাপ সৃষ্টি করা হয় কিংবা মাতৃভাষার ভিত্তি শক্ত না থাকে, তবে তা শিশুর মনে ভাষা নিয়ে দ্বিধাদ্বন্দ্ব ও হতাশা তৈরি করতে পারে।'
        },
        {
          german: 'Meiner Meinung nach ist spielerisches Sprachenlernen im Kindergarten ohne Noten und Zwang absolut empfehlenswert, solange die eigene Muttersprache die Hauptrolle behält.',
          pronunciationBn: 'মাইনার মাইনুং নাখ ইস্ট শ্পিলেরিশেস শ্প্রাখেন-ল্যারনেন ইম কিন্ডারগার্টেন ওনে নোটেন উন্ট স্ভাং আবজোলুট এম্পফেলেন্সভের্ট, জোলাঙে ডি আইগেনে মুটারশ্প্রাখে ডি হাউপ্টরলে বেহেল্ট।',
          en: 'In my opinion, playful language learning in kindergarten without grades or pressure is absolutely recommendable, as long as the child’s native language retains the primary role.',
          bn: 'আমার মতে কোনো প্রকার পরীক্ষা বা মানসিক চাপ ছাড়া খেলার ছলে কিন্ডারগার্টেনে ভাষা শেখানো অত্যন্ত ইতিবাচক, যদি নিজের মাতৃভাষা প্রাধান্য বজায় রাখে।'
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
          german: 'Damit schließe ich meinen Vortrag. Ich bedanke mich herzlich für Ihre Aufmerksamkeit und freue mich auf Ihre Fragen.',
          pronunciationBn: 'ডামিট শ্লিসে ইশ মাইনেন ভোরট্রাক। ইশ বেডাঙ্কে মিশ হেয়ার্ৎসলিশ ফ্যুয়ার ইয়াহরে আউফমের্কজ়ামকাইট উন্ট ফ্রয়ে মিশ আউফ ইয়াহরে ফ্রাগেন।',
          en: 'With that, I conclude my presentation. Thank you warmly for your attention, and I look forward to your questions.',
          bn: 'এভাবেই আমি আমার উপস্থাপনার সমাপ্তি টানছি। মনোযোগ দিয়ে শোনার জন্য সবাইকে আন্তরিক ধন্যবাদ এবং এখন সানন্দে আপনাদের প্রশ্নের উত্তর দিতে প্রস্তুত।'
        }
      ]
    }
  ]
};

// =========================================================================
// TEIL 3: ÜBER DIE PRÄSENTATION SPRECHEN (DiscussionPrompt)
// =========================================================================
const teil3Discussion: DiscussionPrompt = {
  id: 'sprechen_b1_l04_t3',
  level: 'B1',
  lessonNumber: 4,
  prompt: {
    en: 'Your partner praises the structure of your presentation and asks: "Could learning a foreign language too early cause children to neglect their own mother tongue or confuse words?"',
    bn: 'আপনার পার্টনার প্রেজেন্টেশনের প্রশংসাসূচক মতামত দিয়ে প্রশ্ন করছেন: "খুব ছোটবেলায় বিদেশি ভাষা শিখতে গেলে কি শিশুরা নিজের মাতৃভাষাকে অবহেলা করতে পারে বা ভাষার শব্দগুলো গুলিয়ে ফেলতে পারে?"'
  },
  mustInclude: [
    {
      en: 'Compliment the presentation structure and balanced arguments.',
      bn: 'উপস্থাপনার গোছানো গঠন ও চমৎকার যুক্তির প্রশংসা করুন।'
    },
    {
      en: 'Answer by explaining that code-mixing is a normal temporary phase in child development rather than permanent damage.',
      bn: 'শিশুদের শব্দ মেলানোকে কোনো ক্ষতি নয় বরং সাময়িক ও স্বাভাবিক ধাপ হিসেবে ব্যাখ্যা করে উত্তর দিন।'
    }
  ],
  avoidMistakes: [
    {
      en: 'Do not simply answer "No, that does not happen"; elaborate using "Studien zeigen" or "solange".',
      bn: 'সরাসরি এক কথায় উত্তর শেষ না করে যুক্তি সহযোগে ব্যাখ্যা বিস্তার করুন।'
    }
  ],
  sampleAnswer: {
    id: 'sprechen_b1_l04_sample_ans',
    level: 'B1',
    group: 'Opinion',
    german: 'Das ist eine sehr berechtigte Frage. Sprachwissenschaftler betonen jedoch, dass das gelegentliche Vermischen von Wörtern bei mehrsprachigen Kindern eine völlig normale Entwicklungsphase ist. Solange die Eltern zu Hause konsequent und reichhaltig in ihrer Muttersprache kommunizieren, beherrschen Kinder später beide Sprachen fehlerfrei.',
    pronunciationBn: 'ডাস ইস্ট আইনে সেয়ার বেরেশ্টিগটে ফ্রাগে। শ্প্রাখ-ভিসেনশাফটলার বেটোনেন ইয়েডখ, ডাস ডাস গেলেগেন্টলিশে ফেয়ারমিশেন ফন ব্যোয়ের্টার্ন বাই মেয়ারশ্প্রাখিগেন কিন্ডার্ন আইনে ফ্যোয়লিশ নরমালে এন্টভিকলুংস-ফাজে ইস্ট। জোলাঙে ডি এলটার্ন সু হাউজে কনসেকোয়েন্ট উন্ট রাইশহালটিশ ইন ইহরার মুটারশ্প্রাখে কমুনিকিয়ারেন, বেহেরশেন কিন্ডার শ্পেটার বাইডে শ্প্রাখেন ফেলারফ্রাই।',
    en: 'That is a very justified question. However, linguists emphasize that occasional mixing of words in multilingual children is a completely normal developmental phase. As long as parents consistently and richly communicate in their native language at home, children master both languages flawlessly later on.',
    bn: 'এটি অত্যন্ত প্রাসঙ্গিক একটি প্রশ্ন। তবে ভাষাবিজ্ঞানীরা নিশ্চিত করেছেন যে দ্বিভাষিক শিশুদের মাঝে মাঝে দুটি ভাষার শব্দ মিশিয়ে ফেলাটা তাদের মানসিক বিকাশের এক স্বাভাবিক ধাপ। বাবা-মা যদি বাড়িতে নিয়ম করে সমৃদ্ধ মাতৃভাষায় কথা বলেন, তবে শিশুরা বড় হয়ে কোনো দ্বিধা ছাড়াই দুটো ভাষাই চমৎকারভাবে রপ্ত করে নেয়।'
  }
};

// =========================================================================
// EXPORT 1: sprechenB1Lesson4 (SpeakingTaskItem[])
// =========================================================================
export const sprechenB1Lesson4: SpeakingTaskItem[] = [
  {
    kind: 'planning',
    lessonNumber: 4,
    task: teil1Plan
  },
  {
    kind: 'presentation',
    lessonNumber: 4,
    task: teil2Presentation
  },
  {
    kind: 'discussion',
    lessonNumber: 4,
    task: teil3Discussion
  }
];

// =========================================================================
// EXPORT 2: sprechenRedemittelB1Lesson4 (SpeakingPhrase[])
// =========================================================================
export const sprechenRedemittelB1Lesson4: SpeakingPhrase[] = [
  // --- Teil 1: Kursabschlussfest Redemittel ---
  {
    id: 'sm_b1_l04_red_01',
    level: 'B1',
    group: 'Planung: Vorschlag',
    german: 'Wollen wir nach der Prüfung am Freitagnachmittag ein Kursabschlussfest feiern?',
    pronunciationBn: 'ভলেন ভিয়ার নাখ ডিয়ার প্র্যূফুং আম ফ্রাইতাক-নাখমিটাক আইন কুর্স-আবশ্লুসফেস্ট ফায়ার্ন?',
    en: 'Shall we celebrate a course completion party on Friday afternoon after the exam?',
    bn: 'শুক্রবার বিকেলে পরীক্ষার পর আমরা কি একটি সমাপনী পার্টি করব?'
  },
  {
    id: 'sm_b1_l04_red_02',
    level: 'B1',
    group: 'Planung: Buffet',
    german: 'Ein internationales Buffet wäre toll, wenn jeder Spezialitäten aus seiner Heimat mitbringt.',
    pronunciationBn: 'আইন ইন্টারন্যাশনালিস বুফে ভেয়ারে টল, ভেন ইয়েডার শ্পেৎসিয়ালিটেটেন আউস জাইনার হাইমাট মিটব্রিংট।',
    en: 'An international buffet would be great if everyone brings specialties from their homeland.',
    bn: 'সবাই নিজ দেশের খাবার নিয়ে এলে আন্তর্জাতিক বুফেটা দারুণ জমবে।'
  },
  {
    id: 'sm_b1_l04_red_03',
    level: 'B1',
    group: 'Planung: Geschenk',
    german: 'Wir sollten für die Lehrerin Geld sammeln und ihr einen Buchgutschein schenken.',
    pronunciationBn: 'ভিয়ার জল্টেন ফ্যুয়ার ডি ল্যাহরেরিন গেল্ড সামেলন উন্ট ইহর আইনেন বুখগুটশাইন শেঙ্কেন।',
    en: 'We should collect money for the teacher and gift her a book voucher.',
    bn: 'শিক্ষিকার জন্য আমাদের চাঁদা তুলে একটি বইয়ের ভাউচার উপহার দেওয়া উচিত।'
  },
  {
    id: 'sm_b1_l04_red_04',
    level: 'B1',
    group: 'Planung: Einwand & Gegenvorschlag',
    german: 'Wegen des unsicheren Wetters sollten wir lieber im Partyraum der Schule feiern.',
    pronunciationBn: 'ভেগেন ডেস উনজিশারেন ভেটার্স জল্টেন ভিয়ার লিবার ইম পার্টি-রাউম ডিয়ার শুলে ফায়ার্ন।',
    en: 'Because of the uncertain weather, we should rather celebrate in the school party room.',
    bn: 'আবহাওয়ার অনিশ্চয়তার কারণে আমাদের স্কুলের পার্টি রুমেই আয়োজন করা ভালো হবে।'
  },
  {
    id: 'sm_b1_l04_red_05',
    level: 'B1',
    group: 'Planung: Aufgabenverteilung',
    german: 'Ich kümmere mich um die Getränke und du besorgst das Geschenk für die Lehrerin.',
    pronunciationBn: 'ইশ ক্যুমেয়ারে মিশ উম ডি গেট্রেঙ্কে উন্ট দু বেজরগ্সট ডাস গেশেঙ্ক ফ্যুয়ার ডি ল্যাহরেরিন।',
    en: 'I will take care of the drinks, and you get the gift for the teacher.',
    bn: 'আমি পানীয়ের ব্যবস্থা করব এবং তুমি শিক্ষিকার উপহারটি জোগাড় করবে।'
  },

  // --- Teil 2: Fremdsprachen im Kindergarten Redemittel ---
  {
    id: 'sm_b1_l04_red_06',
    level: 'B1',
    group: 'Präsentation: Einleitung',
    german: 'Mein Vortrag befasst sich mit der Frage, ob Kinder schon im Kindergarten Fremdsprachen lernen sollten.',
    pronunciationBn: 'মাইন ভোরট্রাক বেফাস্ট জিশ মিট ডিয়ার ফ্রাগে, অপ কিন্ডার শোন ইম কিন্ডারগার্টেন ফ্রেমড-শ্প্রাখেন ল্যার্নেন জল্টেন।',
    en: 'My talk deals with the question of whether children should learn foreign languages in kindergarten.',
    bn: 'কিন্ডারগার্টেন থেকেই শিশুদের বিদেশি ভাষা শেখা উচিত কি না, তা নিয়ে আমার আলোচনা।'
  },
  {
    id: 'sm_b1_l04_red_07',
    level: 'B1',
    group: 'Präsentation: Struktur',
    german: 'Nach meinen persönlichen Erfahrungen gehe ich auf die Situation in Bangladesch ein.',
    pronunciationBn: 'নাখ মাইনেন পেয়ারজ্যোনলিশেন এয়ারফারুঙেন গেহে ইশ আউফ ডি জিটুয়াটসিওন ইন বাংলাদেশ আইন।',
    en: 'After my personal experiences, I will discuss the situation in Bangladesh.',
    bn: 'ব্যক্তিগত অভিজ্ঞতার পর আমি বাংলাদেশের পরিস্থিতি নিয়ে কথা বলব।'
  },
  {
    id: 'sm_b1_l04_red_08',
    level: 'B1',
    group: 'Präsentation: Erfahrung',
    german: 'In meiner eigenen Kindheit habe ich erst viel später mit einer Fremdsprache angefangen.',
    pronunciationBn: 'ইন মাইনার আইগেনেন কিন্ডহাইট হাবে ইশ এয়ার্স্ট ফিল শ্পেটার মিট আইনেম ফ্রেমডশ্প্রাখে আনগেফাঙেন।',
    en: 'In my own childhood, I started learning a foreign language much later.',
    bn: 'আমার নিজের শৈশবে আমি অনেক পরে বিদেশি ভাষা শেখা শুরু করেছিলাম।'
  },
  {
    id: 'sm_b1_l04_red_09',
    level: 'B1',
    group: 'Präsentation: Heimatland',
    german: 'In den Städten Bangladeschs gibt es viele englischsprachige Vorschulen für Kinder.',
    pronunciationBn: 'ইন ডেন শ্টেটেন বাংলাদেশস গিব্ট এস ফিলে এঙ্লিশ-শ্প্রাখিগে ফোরশুলেন ফ্যুয়ার কিন্ডার।',
    en: 'In the cities of Bangladesh, there are many English-medium preschools for children.',
    bn: 'বাংলাদেশের শহরগুলোতে শিশুদের জন্য অনেক ইংলিশ মিডিয়াম প্রি-স্কুল রয়েছে।'
  },
  {
    id: 'sm_b1_l04_red_10',
    level: 'B1',
    group: 'Präsentation: Vorteile',
    german: 'Ein großer Vorteil ist das spielerische Lernen ohne Leistungsdruck und Angst vor Fehlern.',
    pronunciationBn: 'আইন গ্রোসার ফোরটাইল ইস্ট ডাস শ্পিলেরিশে ল্যারনেন ওনে লাইস্টুংসড্রুক উন্ট আঙ্কস্ট ফোর ফেলার্ন।',
    en: 'A big advantage is playful learning without performance pressure and fear of mistakes.',
    bn: 'একটি বড় সুবিধা হলো পরীক্ষার চাপ ও ভুলের ভয় ছাড়া খেলাচ্ছলে শেখা।'
  },
  {
    id: 'sm_b1_l04_red_11',
    level: 'B1',
    group: 'Präsentation: Nachteile',
    german: 'Zu früher Zwang kann jedoch Überforderung auslösen und die Muttersprache schwächen.',
    pronunciationBn: 'সু ফ্র্যূহের স্ভাং কান ইয়েডখ উ্যবারফোরডেরুং আউসল্যোজ়েন উন্ট ডি মুটারশ্প্রাখে শ্ভেশেন।',
    en: 'However, excessive early pressure can cause overload and weaken the mother tongue.',
    bn: 'তবে খুব বেশি চাপ দিলে শিশুর ওপর বোঝা তৈরি হতে পারে এবং মাতৃভাষার ভিত্তি দুর্বল হতে পারে।'
  },
  {
    id: 'sm_b1_l04_red_12',
    level: 'B1',
    group: 'Präsentation: Meinung',
    german: 'Meiner Ansicht nach ist früher Sprachkontakt positiv, solange der Spaß im Vordergrund steht.',
    pronunciationBn: 'মাইনার আনজিশ্ট নাখ ইস্ট ফ্র্যূহের শ্প্রাখ-কনটাক্ট পজিটিভ, জোলাঙে ডেয়ার শ্পাস ইম ফোরডারগ্রুন্ড শ্টেহ্ট।',
    en: 'In my view, early language contact is positive as long as fun remains in the foreground.',
    bn: 'আমার মতে আনন্দের উপাদান বজায় থাকলে শৈশবেই ভাষার সাথে পরিচিত হওয়া ইতিবাচক।'
  },

  // --- Teil 3: Diskussion Redemittel ---
  {
    id: 'sm_b1_l04_red_13',
    level: 'B1',
    group: 'Diskussion: Rückmeldung',
    german: 'Du hast die Vor- und Nachteile sehr differenziert und überzeugend dargestellt.',
    pronunciationBn: 'দু হাস্ট ডি ফোর- উন্ট নাখটাইলে সেয়ার ডিফারেনসিয়ার্ট উন্ট উ্যবারৎসয়গেন্দ ডারগেশ্টেল্ট।',
    en: 'You presented the advantages and disadvantages very distinctly and convincingly.',
    bn: 'তুমি সুবিধা ও অসুবিধাগুলো অত্যন্ত সুস্পষ্ট ও বিশ্বাসযোগ্যভাবে উপস্থাপন করেছ।'
  },
  {
    id: 'sm_b1_l04_red_14',
    level: 'B1',
    group: 'Diskussion: Frage',
    german: 'Welche Methode hältst du für Kinder am effektivsten: Lieder, Spiele oder Bilderbücher?',
    pronunciationBn: 'ভেলশে মেথোডে হেল্টস্ট দু ফ্যুয়ার কিন্ডার আম এফেকটিভস্টেন: লিডার, শ্পিলে ওডার বিল্ডারব্যূখার?',
    en: 'Which method do you consider most effective for children: songs, games, or picture books?',
    bn: 'শিশুদের জন্য কোন পদ্ধতিটি তুমি সবচেয়ে কার্যকর মনে করো: গান, খেলাধূলা নাকি ছবির বই?'
  },
  {
    id: 'sm_b1_l04_red_15',
    level: 'B1',
    group: 'Diskussion: Antwort',
    german: 'Eine Mischung aus Liedern und Bewegungsspielen macht Kindern am meisten Freude.',
    pronunciationBn: 'আইনে মিশুং আউস লিডার্ন উন্ট বেভেগুংস-শ্পিলেন মাখট কিন্ডার্ন আম মাইস্টেন ফ্রয়ডে।',
    en: 'A mixture of songs and movement games brings children the most joy.',
    bn: 'গান ও শারীরিক অঙ্গভঙ্গির খেলার সমন্বয় শিশুদের সবচেয়ে বেশি আনন্দ দেয়।'
  }
];