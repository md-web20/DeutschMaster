import type { WritingTask, WritingPhrase } from '../../../../types/modules'

export const schreibenB1Lesson1: WritingTask[] = [
  {
      id: 'schreiben-teil-1-email-b1',
      part: 1,
      level: 'B1',
      title: 'Aufgabe 1 · Persönliche E-Mail',
      titleBn: 'Aufgabe 1 · ব্যক্তিগত ইমেইল',
      format: { en: '20 minutes · about 80 words · cover all 3 content points.', bn: '২০ মিনিট · প্রায় ৮০টি শব্দ · ৩টি বিষয়ই অন্তর্ভুক্ত করুন।' },
      prompt: {
        en: 'Your friend Nora has asked about your new flat. Write her an email and describe how the move went.',
        bn: 'আপনার বন্ধু নোরা আপনার নতুন বাসা সম্পর্কে জানতে চেয়েছে। তাকে ইমেইল লিখে বাসা বদলের অভিজ্ঞতা জানান।',
      },
      points: [
        { en: 'Explain how the move went.', bn: 'বাসা বদল কেমন হয়েছে তা জানান।' },
        { en: 'Describe your new neighbourhood and what you like about it.', bn: 'নতুন এলাকার বর্ণনা দিয়ে সেখানে কী ভালো লাগে জানান।' },
        { en: 'Invite Nora to visit and suggest an activity.', bn: 'নোরাকে বেড়াতে আসার আমন্ত্রণ দিয়ে একটি কাজের প্রস্তাব দিন।' },
      ],
      minutes: 20,
      minWords: 75,
      maxWords: 90,
      modelAnswer: 'Liebe Nora,\n\nvielen Dank für deine Nachricht. Der Umzug ist letzte Woche gut gelaufen, obwohl die vielen Kartons ziemlich schwer waren. Meine neue Wohnung ist klein, aber sehr hell. Besonders gefällt mir der Park gleich um die Ecke, und mit dem Bus bin ich schnell im Zentrum. Am Samstag möchte ich den Wochenmarkt besuchen und danach vielleicht einen Kaffee trinken. Hast du Zeit und möchtest du mitkommen? Ich würde mich freuen, dir alles zu zeigen.\n\nViele Grüße\nRafi',
      modelTranslation: {
        en: 'The email explains the move, describes the neighbourhood, and invites Nora to visit for a suggested activity.',
        bn: 'ইমেইলে বাসা বদলের অভিজ্ঞতা ও নতুন এলাকার বর্ণনা দিয়ে নোরাকে নির্দিষ্ট কাজের জন্য আমন্ত্রণ জানানো হয়েছে।',
      },
    },
  {
      id: 'schreiben-teil-2-forum',
      part: 2,
      level: 'B1',
      title: 'Teil 2 · Forumsbeitrag',
      titleBn: 'Teil 2 · ফোরামে মতামত',
      format: { en: '25 minutes · about 80 words. Explain your opinion with reasons.', bn: '২৫ মিনিট · প্রায় ৮০টি শব্দ। কারণসহ নিজের মতামত জানান।' },
      prompt: {
        en: 'Online forum topic: “Should young people do volunteer work?” Write a short post with your opinion and an example.',
        bn: 'অনলাইন ফোরামের বিষয়: “তরুণদের কি স্বেচ্ছাসেবা করা উচিত?” নিজের মতামত ও উদাহরণসহ একটি ছোট লেখা লিখুন।',
      },
      points: [
        { en: 'State your opinion clearly.', bn: 'নিজের মতামত স্পষ্টভাবে জানান।' },
        { en: 'Give one reason and a personal example.', bn: 'একটি কারণ ও ব্যক্তিগত উদাহরণ দিন।' },
        { en: 'Mention one possible disadvantage.', bn: 'একটি সম্ভাব্য অসুবিধা উল্লেখ করুন।' },
        { en: 'End with a suggestion or question for readers.', bn: 'পাঠকদের জন্য পরামর্শ বা প্রশ্ন দিয়ে শেষ করুন।' },
      ],
      minutes: 25,
      minWords: 75,
      maxWords: 90,
      modelAnswer: 'Meiner Meinung nach sollten junge Menschen ehrenamtlich arbeiten. Dabei lernen sie, Verantwortung zu übernehmen und mit anderen zusammenzuarbeiten. Ich habe im letzten Sommer in einer Bibliothek Kindern beim Lesen geholfen. Das hat mir viel Spaß gemacht und ich habe neue Freunde gefunden. Natürlich darf die freiwillige Arbeit nicht zu viel Zeit kosten, weil Schule und Ausbildung wichtig sind. Trotzdem kann man schon mit zwei Stunden pro Woche viel erreichen. Welche Erfahrungen habt ihr mit freiwilliger Arbeit gemacht?',
      modelTranslation: {
        en: 'The writer states an opinion, gives reasons and a personal example, notes a possible drawback, and invites readers to respond.',
        bn: 'লেখক মতামত ও কারণ দিয়েছেন, ব্যক্তিগত উদাহরণ ও একটি অসুবিধা উল্লেখ করেছেন, শেষে পাঠকদের উত্তর দিতে বলেছেন।',
      },
    },
  {
      id: 'schreiben-teil-3-entschuldigung',
      part: 3,
      level: 'B1',
      title: 'Teil 3 · Formelle Entschuldigung',
      titleBn: 'Teil 3 · আনুষ্ঠানিক ক্ষমাপ্রার্থনা',
      format: { en: '15 minutes · about 40 words. Use a polite, formal register.', bn: '১৫ মিনিট · প্রায় ৪০টি শব্দ। ভদ্র ও আনুষ্ঠানিক ভাষা ব্যবহার করুন।' },
      prompt: {
        en: 'You missed a German course yesterday and could not inform your teacher. Write a short email to apologise, explain why, and ask about the homework.',
        bn: 'গতকাল আপনি জার্মান ক্লাসে যেতে পারেননি এবং শিক্ষককে জানাতে পারেননি। ক্ষমা চেয়ে, কারণ জানিয়ে ও বাড়ির কাজ জানতে একটি ছোট ইমেইল লিখুন।',
      },
      points: [
        { en: 'Apologise for missing the lesson.', bn: 'ক্লাসে অনুপস্থিত থাকার জন্য ক্ষমা চান।' },
        { en: 'Briefly explain the reason.', bn: 'সংক্ষেপে কারণ জানান।' },
        { en: 'Ask about the homework or class notes.', bn: 'বাড়ির কাজ বা ক্লাসের নোট জানতে চান।' },
        { en: 'Use a formal greeting and closing.', bn: 'আনুষ্ঠানিক সম্বোধন ও সমাপ্তি ব্যবহার করুন।' },
      ],
      minutes: 15,
      minWords: 35,
      maxWords: 45,
      modelAnswer: 'Sehr geehrte Frau Schneider,\n\nbitte entschuldigen Sie, dass ich gestern nicht am Unterricht teilnehmen konnte. Ich musste kurzfristig zum Arzt. Könnten Sie mir bitte die Hausaufgaben mitteilen?\n\nMit freundlichen Grüßen\nRafi Ahmed',
      modelTranslation: {
        en: 'The email uses a formal greeting and closing, apologises, gives a short reason, and asks for the homework.',
        bn: 'ইমেইলে আনুষ্ঠানিক সম্বোধন ও সমাপ্তি, ক্ষমা, সংক্ষিপ্ত কারণ এবং বাড়ির কাজের অনুরোধ আছে।',
      },
    },
]

export const schreibenRedemittelB1Lesson1: WritingPhrase[] = [
]
