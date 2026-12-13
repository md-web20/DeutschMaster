import type { PlanningTask, SpeakingPhrase, PresentationTopic, DiscussionPrompt } from '../../../../types/modules'

export const sprechenPlanningTasksA1Lesson1_5: PlanningTask[] = [
  {
      id: 'sprechen-plan-a1-kaffee',
      level: 'A1',
      title: 'Einen Kaffee-Termin planen',
      titleBn: 'কফি খাওয়ার সময় ঠিক করা',
      situation: {
        en: 'You and a new friend want to meet. Choose a day, time, place, and a drink.',
        bn: 'আপনি ও নতুন এক বন্ধু দেখা করতে চান। দিন, সময়, স্থান এবং পানীয় ঠিক করুন।',
      },
      steps: [
        {
          id: 'coffee-time-place',
          title: { en: 'Choose a time and place', bn: 'সময় ও স্থান বেছে নিন' },
          dialogue: [
            { speaker: 'A', german: 'Hast du am Samstag Zeit?', pronunciationBn: 'হাস্ট ডু আম সাম্‌স্টাগ ৎসাইট?', en: 'Are you free on Saturday?', bn: 'শনিবার কি তোমার সময় আছে?' },
            { speaker: 'B', german: 'Ja. Wir können uns um drei Uhr im Café treffen.', pronunciationBn: 'য়া। ভিয়ার ক্যোনেন উন্স উম দ্রাই উয়া ইম কাফে ট্রেফেন।', en: 'Yes. We can meet at three at the café.', bn: 'হ্যাঁ। আমরা তিনটায় ক্যাফেতে দেখা করতে পারি।' },
          ],
        },
        {
          id: 'coffee-drink',
          title: { en: 'Choose a drink', bn: 'পানীয় বেছে নিন' },
          dialogue: [
            { speaker: 'A', german: 'Was möchtest du trinken?', pronunciationBn: 'ভাস ম্যোখ্টেস্ট ডু ট্রিঙ্কেন?', en: 'What would you like to drink?', bn: 'তুমি কী পান করতে চাও?' },
            { speaker: 'B', german: 'Ich möchte einen Kaffee, bitte.', pronunciationBn: 'ইখ ম্যোখ্টে আইনেন কাফে, বিটে।', en: 'I would like a coffee, please.', bn: 'আমি একটি কফি চাই, দয়া করে।' },
          ],
        },
      ],
    },
]

export const sprechenRedemittelA1Lesson1_5: SpeakingPhrase[] = [
  { id: 'plan-vorschlag', group: 'Einen Vorschlag machen', german: 'Wie wäre es, wenn wir …?', en: 'How about if we …?', bn: 'আমরা … করলে কেমন হয়?' },
  { id: 'plan-koennten', group: 'Einen Vorschlag machen', german: 'Wir könnten zusammen …', en: 'We could … together.', bn: 'আমরা একসঙ্গে … করতে পারি।' },
  { id: 'plan-meinung', group: 'Meinung sagen', german: 'Ich finde diese Idee sehr gut.', en: 'I think this is a very good idea.', bn: 'আমার মনে হয় এটি খুব ভালো ধারণা।' },
  { id: 'plan-zustimmung', group: 'Zustimmen', german: 'Damit bin ich einverstanden.', en: 'I agree with that.', bn: 'আমি এতে একমত।' },
  { id: 'plan-alternative', group: 'Alternative vorschlagen', german: 'Das ist schwierig. Vielleicht können wir stattdessen …', en: 'That is difficult. Perhaps we can … instead.', bn: 'এটি কঠিন। হয়তো এর বদলে আমরা … করতে পারি।' },
  { id: 'plan-aufteilen', group: 'Aufgaben verteilen', german: 'Ich kümmere mich um …, und du kannst …', en: 'I’ll take care of …, and you can …', bn: 'আমি … দেখব, আর তুমি … করতে পারো।' },
  { id: 'plan-abmachen', group: 'Abschließen', german: 'Abgemacht! Dann treffen wir uns um …', en: 'Agreed! Then let’s meet at …', bn: 'ঠিক হলো! তাহলে …টায় দেখা করি।' },
  { id: 'praes-einleitung', group: 'Einleitung', german: 'Heute möchte ich über das Thema … sprechen.', en: 'Today I would like to talk about the topic …', bn: 'আজ আমি … বিষয়টি নিয়ে কথা বলতে চাই।' },
  { id: 'praes-erfahrung', group: 'Persönliche Erfahrung', german: 'Ich persönlich habe die Erfahrung gemacht, dass …', en: 'Personally, I have experienced that …', bn: 'ব্যক্তিগতভাবে আমার অভিজ্ঞতা হলো …' },
  { id: 'praes-bangladesh', group: 'Bangladesch', german: 'In meinem Heimatland Bangladesch ist die Situation so, dass …', en: 'In my home country Bangladesh, the situation is that …', bn: 'আমার দেশ বাংলাদেশে পরিস্থিতি এমন যে …' },
  { id: 'praes-vorteil', group: 'Vor- und Nachteile', german: 'Ein großer Vorteil ist, dass …', en: 'A major advantage is that …', bn: 'একটি বড় সুবিধা হলো …' },
  { id: 'praes-nachteil', group: 'Vor- und Nachteile', german: 'Auf der anderen Seite muss man beachten, dass …', en: 'On the other hand, one must consider that …', bn: 'অন্যদিকে, এটিও বিবেচনা করতে হবে যে …' },
  { id: 'praes-abschluss', group: 'Abschluss', german: 'Zusammenfassend kann ich sagen, dass … Vielen Dank fürs Zuhören.', en: 'In summary, I can say that … Thank you for listening.', bn: 'সব মিলিয়ে বলতে পারি যে … শোনার জন্য ধন্যবাদ।' },
  { id: 'diskussion-frage', group: 'Nachfragen', german: 'Was meinst du dazu?', en: 'What do you think about that?', bn: 'এ বিষয়ে তোমার মত কী?' },
  { id: 'diskussion-feedback', group: 'Rückmeldung geben', german: 'Deine Präsentation war sehr interessant und gut strukturiert.', en: 'Your presentation was very interesting and well structured.', bn: 'তোমার উপস্থাপনাটি খুব আকর্ষণীয় ও সুন্দরভাবে সাজানো ছিল।' },
  { id: 'diskussion-antwort', group: 'Auf eine Frage antworten', german: 'Das ist eine gute Frage. Ich denke, dass …', en: 'That is a good question. I think that …', bn: 'এটি ভালো প্রশ্ন। আমার মনে হয় যে …' },
]

export const presentationTopicsA1Lesson1_5: PresentationTopic[] = [
  {
      id: 'praesentation-a1-mein-tag',
      level: 'A1',
      title: 'Mein Tag',
      titleBn: 'আমার দিন',
      slides: [
        { number: 1, title: { en: 'Introduction', bn: 'ভূমিকা' }, sentences: [{ german: 'Heute spreche ich über meinen Tag.', pronunciationBn: 'হয়টে শ্প্রেখে ইখ উবার মাইনেন টাগ।', en: 'Today I am talking about my day.', bn: 'আজ আমি আমার দিন নিয়ে বলব।' }] },
        { number: 2, title: { en: 'Morning', bn: 'সকাল' }, sentences: [{ german: 'Ich stehe um sieben Uhr auf und frühstücke.', pronunciationBn: 'ইখ শ্টেয়ে উম জিবেন উয়া আউফ উন্ট ফ্র্যুশ্ট্যুকে।', en: 'I get up at seven and have breakfast.', bn: 'আমি সাতটায় উঠি এবং নাশতা করি।' }] },
        { number: 3, title: { en: 'My activities', bn: 'আমার কাজ' }, sentences: [{ german: 'Am Vormittag lerne ich Deutsch und arbeite am Computer.', pronunciationBn: 'আম ফোয়ারমিটাগ লেয়ার্নে ইখ ডয়চ উন্ট আরবাইটে আম কম্পিউটার।', en: 'In the morning I study German and work on the computer.', bn: 'সকালে আমি জার্মান শিখি এবং কম্পিউটারে কাজ করি।' }] },
        { number: 4, title: { en: 'Evening', bn: 'সন্ধ্যা' }, sentences: [{ german: 'Am Abend koche ich und telefoniere mit meiner Familie.', pronunciationBn: 'আম আবেন্ট কোখে ইখ উন্ট টেলেফোনিয়ারে মিট মাইনার ফামিলিয়ে।', en: 'In the evening I cook and call my family.', bn: 'সন্ধ্যায় আমি রান্না করি এবং পরিবারের সঙ্গে ফোনে কথা বলি।' }] },
        { number: 5, title: { en: 'Conclusion', bn: 'উপসংহার' }, sentences: [{ german: 'Das ist mein normaler Tag. Vielen Dank!', pronunciationBn: 'দাস ইস্ট মাইন নর্মালার টাগ। ফিলেন ডাংক!', en: 'That is my usual day. Thank you!', bn: 'এটাই আমার সাধারণ দিন। ধন্যবাদ!' }] },
      ],
    },
]

export const discussionPromptsA1Lesson1_5: DiscussionPrompt[] = [
  {
      id: 'sprechen-a1-frage',
      level: 'A1',
      prompt: { en: 'Ask your partner what they like to drink.', bn: 'সঙ্গীকে জিজ্ঞেস করুন তিনি কী পান করতে পছন্দ করেন।' },
      sampleAnswer: { id: 'sprechen-a1-frage-model', group: 'Nachfragen', german: 'Was trinkst du gern?', pronunciationBn: 'ভাস ট্রিঙ্কস্ট ডু গেয়ার্ন?', en: 'What do you like to drink?', bn: 'তুমি কী পান করতে পছন্দ করো?' },
    },
]
