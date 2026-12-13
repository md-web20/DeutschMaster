import type { PlanningTask, SpeakingPhrase, PresentationTopic, DiscussionPrompt } from '../../../../types/modules'

export const sprechenPlanningTasksA2Lesson1_5: PlanningTask[] = [
  {
      id: 'sprechen-plan-ausflug',
      level: 'A2',
      title: 'Einen Tagesausflug planen',
      titleBn: 'এক দিনের ভ্রমণের পরিকল্পনা',
      situation: {
        en: 'You and a classmate want to take a day trip. Agree on a destination, transport, what to bring, and a meeting time.',
        bn: 'আপনি ও এক সহপাঠী এক দিনের ভ্রমণে যেতে চান। গন্তব্য, যাতায়াত, সঙ্গে কী নেবেন এবং দেখা করার সময় ঠিক করুন।',
      },
      steps: [
        {
          id: 'trip-destination',
          title: { en: '1 · Choose a destination', bn: '১ · গন্তব্য বাছাই' },
          dialogue: [
            { speaker: 'A', german: 'Wohin könnten wir am Wochenende fahren?', en: 'Where could we go this weekend?', bn: 'সপ্তাহান্তে আমরা কোথায় যেতে পারি?' },
            { speaker: 'B', german: 'Wie wäre es mit dem See? Dort kann man spazieren gehen und ein Picknick machen.', en: 'How about the lake? We can walk and have a picnic there.', bn: 'হ্রদে গেলে কেমন হয়? সেখানে হাঁটা ও পিকনিক করা যায়।' },
          ],
        },
        {
          id: 'trip-transport',
          title: { en: '2 · Transport and time', bn: '২ · যাতায়াত ও সময়' },
          dialogue: [
            { speaker: 'A', german: 'Sollen wir mit dem Bus oder mit dem Zug fahren?', en: 'Should we go by bus or by train?', bn: 'আমরা বাসে যাব, নাকি ট্রেনে?' },
            { speaker: 'B', german: 'Der Zug ist schneller. Wir könnten uns um halb neun am Bahnhof treffen.', en: 'The train is faster. We could meet at the station at 8:30.', bn: 'ট্রেন দ্রুত। আমরা সাড়ে আটটায় স্টেশনে দেখা করতে পারি।' },
          ],
        },
        {
          id: 'trip-bring',
          title: { en: '3 · What to bring', bn: '৩ · সঙ্গে কী নেবেন' },
          dialogue: [
            { speaker: 'A', german: 'Was sollen wir für das Picknick mitbringen?', en: 'What should we bring for the picnic?', bn: 'পিকনিকের জন্য কী নিয়ে আসব?' },
            { speaker: 'B', german: 'Ich mache Sandwiches. Kannst du Wasser und etwas Obst mitbringen?', en: 'I’ll make sandwiches. Can you bring water and some fruit?', bn: 'আমি স্যান্ডউইচ বানাব। তুমি কি পানি ও কিছু ফল আনতে পারবে?' },
          ],
        },
      ],
    },
]

export const sprechenRedemittelA2Lesson1_5: SpeakingPhrase[] = [
]

export const presentationTopicsA2Lesson1_5: PresentationTopic[] = [
  {
      id: 'praesentation-oeffentliche-verkehrsmittel',
      level: 'A2',
      title: 'Öffentliche Verkehrsmittel',
      titleBn: 'গণপরিবহন',
      slides: [
        {
          number: 1,
          title: { en: 'Introduction', bn: 'ভূমিকা' },
          sentences: [
            { german: 'Mein Thema heute sind öffentliche Verkehrsmittel und ihre Bedeutung im Alltag.', en: 'My topic today is public transport and its importance in everyday life.', bn: 'আজকের বিষয় গণপরিবহন ও দৈনন্দিন জীবনে এর গুরুত্ব।' },
            { german: 'Ich habe dieses Thema gewählt, weil Mobilität für viele Menschen wichtig ist.', en: 'I chose this topic because mobility is important for many people.', bn: 'অনেক মানুষের জন্য যাতায়াত গুরুত্বপূর্ণ বলে আমি এই বিষয়টি বেছে নিয়েছি।' },
          ],
        },
        {
          number: 2,
          title: { en: 'Personal experience', bn: 'ব্যক্তিগত অভিজ্ঞতা' },
          sentences: [
            { german: 'Ich fahre meistens mit dem Bus zur Arbeit oder zum Deutschkurs.', en: 'I usually take the bus to work or to German class.', bn: 'আমি সাধারণত কাজে বা জার্মান ক্লাসে বাসে যাই।' },
            { german: 'Wenn der Bus pünktlich ist, spare ich Geld und muss keinen Parkplatz suchen.', en: 'When the bus is on time, I save money and do not have to look for parking.', bn: 'বাস সময়মতো এলে টাকা বাঁচে এবং পার্কিং খুঁজতে হয় না।' },
          ],
        },
        {
          number: 3,
          title: { en: 'Situation in Bangladesh', bn: 'বাংলাদেশের পরিস্থিতি' },
          sentences: [
            { german: 'In Bangladesch fahren viele Menschen mit dem Bus, weil er oft günstiger als ein Taxi ist.', en: 'In Bangladesh many people travel by bus because it is often cheaper than a taxi.', bn: 'বাংলাদেশে অনেক মানুষ বাসে যাতায়াত করেন, কারণ এটি প্রায়ই ট্যাক্সির চেয়ে সস্তা।' },
            { german: 'In großen Städten gibt es jedoch zu Stoßzeiten viel Verkehr.', en: 'In large cities, however, there is a lot of traffic at rush hour.', bn: 'তবে বড় শহরে ব্যস্ত সময়ে প্রচুর যানজট থাকে।' },
          ],
        },
        {
          number: 4,
          title: { en: 'Advantages and disadvantages', bn: 'সুবিধা ও অসুবিধা' },
          sentences: [
            { german: 'Öffentliche Verkehrsmittel sind preiswert und können die Umwelt schützen.', en: 'Public transport is affordable and can protect the environment.', bn: 'গণপরিবহন সাশ্রয়ী এবং পরিবেশ রক্ষা করতে পারে।' },
            { german: 'Andererseits sind Busse manchmal voll oder nicht pünktlich.', en: 'On the other hand, buses are sometimes crowded or not on time.', bn: 'অন্যদিকে, বাস কখনো ভিড়পূর্ণ বা সময়মতো চলে না।' },
          ],
        },
        {
          number: 5,
          title: { en: 'Conclusion and thanks', bn: 'উপসংহার ও ধন্যবাদ' },
          sentences: [
            { german: 'Meiner Meinung nach sollten Städte zuverlässige und häufige Verbindungen anbieten.', en: 'In my opinion, cities should offer reliable and frequent connections.', bn: 'আমার মতে, শহরগুলোতে নির্ভরযোগ্য ও ঘন ঘন পরিবহন-সংযোগ থাকা উচিত।' },
            { german: 'Das war meine Präsentation. Vielen Dank für Ihre Aufmerksamkeit.', en: 'That was my presentation. Thank you for your attention.', bn: 'এটাই ছিল আমার উপস্থাপনা। মনোযোগ দিয়ে শোনার জন্য ধন্যবাদ।' },
          ],
        },
      ],
    },
]

export const discussionPromptsA2Lesson1_5: DiscussionPrompt[] = [
  {
      id: 'sprechen-a2-frage',
      level: 'A2',
      prompt: { en: 'Ask your partner how they usually travel to work or class.', bn: 'সঙ্গীকে জিজ্ঞেস করুন তিনি সাধারণত কীভাবে কাজে বা ক্লাসে যান।' },
      sampleAnswer: { id: 'sprechen-a2-frage-model', group: 'Nachfragen', german: 'Wie fährst du normalerweise zur Arbeit oder zum Kurs?', en: 'How do you usually travel to work or class?', bn: 'তুমি সাধারণত কীভাবে কাজে বা কোর্সে যাও?' },
    },
]
