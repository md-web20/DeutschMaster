import type { DiscussionPrompt, PlanningTask, PresentationTopic, SpeakingPhrase, SpeakingTaskItem } from '../../../../types/modules'

export const sprechenPlanningTasksB1Lesson1: PlanningTask[] = [
  {
      id: 'sprechen-plan-abschied',
      level: 'B1',
      title: 'Eine Abschiedsparty organisieren',
      titleBn: 'বিদায়ী পার্টির আয়োজন',
      situation: {
        en: 'A friend is moving away. Plan a small farewell party together: decide on a date and place, food and drinks, invitations, and who will organise each part.',
        bn: 'একজন বন্ধু অন্য শহরে চলে যাচ্ছে। একসঙ্গে ছোট বিদায়ী পার্টির তারিখ ও স্থান, খাবার-পানীয়, আমন্ত্রণ এবং কে কী আয়োজন করবে ঠিক করুন।',
      },
      steps: [
        {
          id: 'party-date-place',
          title: { en: '1 · Date and place', bn: '১ · তারিখ ও স্থান' },
          dialogue: [
            { speaker: 'A', german: 'Wie wäre es, wenn wir die Party am Samstag bei mir zu Hause feiern?', en: 'How about having the party at my home on Saturday?', bn: 'শনিবার আমার বাসায় পার্টি করলে কেমন হয়?' },
            { speaker: 'B', german: 'Das klingt gut. Am Samstag haben die meisten Zeit.', en: 'That sounds good. Most people have time on Saturday.', bn: 'ভালো মনে হচ্ছে। শনিবার বেশিরভাগের সময় আছে।' },
          ],
        },
        {
          id: 'party-food',
          title: { en: '2 · Food and drinks', bn: '২ · খাবার ও পানীয়' },
          dialogue: [
            { speaker: 'A', german: 'Was sollen wir zu essen und zu trinken vorbereiten?', en: 'What should we prepare to eat and drink?', bn: 'খাবার ও পানীয় হিসেবে কী প্রস্তুত করব?' },
            { speaker: 'B', german: 'Wir könnten zusammen kochen. Ich bringe einen Salat mit, wenn du Getränke kaufst.', en: 'We could cook together. I’ll bring a salad if you buy drinks.', bn: 'আমরা একসঙ্গে রান্না করতে পারি। তুমি পানীয় কিনলে আমি সালাদ নিয়ে আসব।' },
          ],
        },
        {
          id: 'party-invitations',
          title: { en: '3 · Guests and invitations', bn: '৩ · অতিথি ও আমন্ত্রণ' },
          dialogue: [
            { speaker: 'A', german: 'Wen möchten wir einladen, und wer schreibt die Nachrichten?', en: 'Whom should we invite, and who will write the messages?', bn: 'কাদের আমন্ত্রণ জানাব, আর কে বার্তা লিখবে?' },
            { speaker: 'B', german: 'Lass uns alle aus dem Deutschkurs einladen. Ich kann die Einladungen heute verschicken.', en: 'Let’s invite everyone from German class. I can send the invitations today.', bn: 'জার্মান ক্লাসের সবাইকে আমন্ত্রণ জানাই। আমি আজই আমন্ত্রণগুলো পাঠাতে পারি।' },
          ],
        },
        {
          id: 'party-tasks',
          title: { en: '4 · Jobs and next steps', bn: '৪ · দায়িত্ব ও পরবর্তী কাজ' },
          dialogue: [
            { speaker: 'A', german: 'Dann kümmere ich mich um die Musik und dekoriere das Wohnzimmer.', en: 'Then I’ll take care of the music and decorate the living room.', bn: 'তাহলে আমি গান ও বসার ঘর সাজানোর দায়িত্ব নেব।' },
            { speaker: 'B', german: 'Abgemacht! Wir treffen uns am Samstag um fünf, um alles vorzubereiten.', en: 'Agreed! We’ll meet at five on Saturday to prepare everything.', bn: 'ঠিক হলো! সব প্রস্তুত করতে শনিবার পাঁচটায় দেখা করব।' },
          ],
        },
      ],
    },
]

export const sprechenRedemittelB1Lesson1: SpeakingPhrase[] = [
]

export const presentationTopicsB1Lesson1: PresentationTopic[] = [
  {
      id: 'praesentation-soziale-medien',
      level: 'B1',
      title: 'Soziale Medien im Alltag',
      titleBn: 'দৈনন্দিন জীবনে সামাজিক যোগাযোগমাধ্যম',
      slides: [
        {
          number: 1,
          title: { en: 'Introduction', bn: 'ভূমিকা' },
          sentences: [
            { german: 'Heute möchte ich über soziale Medien im Alltag sprechen.', en: 'Today I would like to talk about social media in everyday life.', bn: 'আজ আমি দৈনন্দিন জীবনে সামাজিক যোগাযোগমাধ্যম নিয়ে কথা বলতে চাই।' },
            { german: 'Das Thema ist wichtig, weil viele Menschen jeden Tag soziale Netzwerke nutzen.', en: 'The topic is important because many people use social networks every day.', bn: 'বিষয়টি গুরুত্বপূর্ণ, কারণ অনেক মানুষ প্রতিদিন সামাজিক মাধ্যম ব্যবহার করেন।' },
          ],
        },
        {
          number: 2,
          title: { en: 'Personal experience', bn: 'ব্যক্তিগত অভিজ্ঞতা' },
          sentences: [
            { german: 'Ich benutze soziale Medien, um mit meiner Familie und meinen Freunden in Kontakt zu bleiben.', en: 'I use social media to stay in touch with my family and friends.', bn: 'পরিবার ও বন্ধুদের সঙ্গে যোগাযোগ রাখতে আমি সামাজিক মাধ্যম ব্যবহার করি।' },
            { german: 'Besonders hilfreich finde ich Gruppennachrichten, wenn wir gemeinsam etwas planen.', en: 'I find group messages especially helpful when we plan something together.', bn: 'একসঙ্গে কিছু পরিকল্পনা করলে দলীয় বার্তাগুলো আমার বিশেষ কাজে লাগে।' },
          ],
        },
        {
          number: 3,
          title: { en: 'Situation in Bangladesh', bn: 'বাংলাদেশের পরিস্থিতি' },
          sentences: [
            { german: 'In meinem Heimatland Bangladesch nutzen viele junge Menschen soziale Netzwerke auf dem Smartphone.', en: 'In my home country Bangladesh, many young people use social networks on their smartphones.', bn: 'আমার দেশ বাংলাদেশে অনেক তরুণ স্মার্টফোনে সামাজিক যোগাযোগমাধ্যম ব্যবহার করেন।' },
            { german: 'Man kann damit schnell Nachrichten teilen und mit Menschen in anderen Städten sprechen.', en: 'People can quickly share news and speak with people in other cities.', bn: 'এতে দ্রুত খবর ভাগ করা এবং অন্য শহরের মানুষের সঙ্গে কথা বলা যায়।' },
          ],
        },
        {
          number: 4,
          title: { en: 'Advantages and disadvantages', bn: 'সুবিধা ও অসুবিধা' },
          sentences: [
            { german: 'Ein Vorteil ist, dass man leicht Informationen und Ideen austauschen kann.', en: 'One advantage is that people can easily exchange information and ideas.', bn: 'একটি সুবিধা হলো, সহজে তথ্য ও ধারণা বিনিময় করা যায়।' },
            { german: 'Ein Nachteil ist, dass man manchmal zu viel Zeit online verbringt und falsche Nachrichten liest.', en: 'One disadvantage is that people sometimes spend too much time online and read false news.', bn: 'একটি অসুবিধা হলো, কখনো অনলাইনে বেশি সময় কাটে এবং ভুল খবর পড়া হয়।' },
          ],
        },
        {
          number: 5,
          title: { en: 'Conclusion and thanks', bn: 'উপসংহার ও ধন্যবাদ' },
          sentences: [
            { german: 'Zusammenfassend sind soziale Medien nützlich, wenn man sie bewusst benutzt.', en: 'In summary, social media are useful when used mindfully.', bn: 'সব মিলিয়ে, সচেতনভাবে ব্যবহার করলে সামাজিক মাধ্যম উপকারী।' },
            { german: 'Vielen Dank fürs Zuhören. Haben Sie noch Fragen?', en: 'Thank you for listening. Do you have any questions?', bn: 'শোনার জন্য ধন্যবাদ। আপনাদের কি কোনো প্রশ্ন আছে?' },
          ],
        },
      ],
    },
]

export const discussionPromptsB1Lesson1: DiscussionPrompt[] = [
  {
      id: 'sprechen-feedback-1',
      level: 'B1',
      prompt: { en: 'Give your partner a short, friendly response to their presentation.', bn: 'সঙ্গীর উপস্থাপনা নিয়ে সংক্ষিপ্ত ও বন্ধুত্বপূর্ণ প্রতিক্রিয়া জানান।' },
      sampleAnswer: {
        id: 'sprechen-feedback-model',
        group: 'Rückmeldung geben',
        german: 'Deine Präsentation war sehr interessant und gut strukturiert.',
        en: 'Your presentation was very interesting and well structured.',
        bn: 'তোমার উপস্থাপনাটি খুব আকর্ষণীয় ও সুন্দরভাবে সাজানো ছিল।',
      },
    },
  {
      id: 'sprechen-question-1',
      level: 'B1',
      prompt: { en: 'Ask your partner one question about a personal example or experience.', bn: 'ব্যক্তিগত উদাহরণ বা অভিজ্ঞতা নিয়ে সঙ্গীকে একটি প্রশ্ন করুন।' },
      sampleAnswer: { id: 'discussion-personal-question', group: 'Nachfragen', german: 'Welche persönlichen Erfahrungen hast du damit gemacht?', en: 'What personal experiences have you had with it?', bn: 'এ বিষয়ে তোমার কী ব্যক্তিগত অভিজ্ঞতা হয়েছে?' },
    },
  {
      id: 'sprechen-response-1',
      level: 'B1',
      prompt: { en: 'Answer a question by giving a reason and a short example.', bn: 'কারণ ও ছোট উদাহরণ দিয়ে একটি প্রশ্নের উত্তর দিন।' },
      sampleAnswer: {
        id: 'sprechen-response-model',
        group: 'Auf eine Frage antworten',
        german: 'Das ist eine gute Frage. Ich denke, dass …',
        en: 'That is a good question. I think that …',
        bn: 'এটি ভালো প্রশ্ন। আমার মনে হয় যে …',
      },
    },
]

export const sprechenB1Lesson1: SpeakingTaskItem[] = [
  ...sprechenPlanningTasksB1Lesson1.map((task) => ({ kind: 'planning' as const, lessonNumber: 1, task })),
  ...presentationTopicsB1Lesson1.map((task) => ({ kind: 'presentation' as const, lessonNumber: 1, task })),
  ...discussionPromptsB1Lesson1.map((task) => ({ kind: 'discussion' as const, lessonNumber: 1, task })),
]
