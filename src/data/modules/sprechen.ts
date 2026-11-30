import type { DiscussionPrompt, PlanningTask, PresentationTopic, SpeakingPhrase } from '../../types/modules'

export const sprechenPlanningTasks: PlanningTask[] = [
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

export const sprechenRedemittel: SpeakingPhrase[] = [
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

export const presentationTopics: PresentationTopic[] = [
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

export const discussionPrompts: DiscussionPrompt[] = [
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
  {
    id: 'sprechen-a1-frage',
    level: 'A1',
    prompt: { en: 'Ask your partner what they like to drink.', bn: 'সঙ্গীকে জিজ্ঞেস করুন তিনি কী পান করতে পছন্দ করেন।' },
    sampleAnswer: { id: 'sprechen-a1-frage-model', group: 'Nachfragen', german: 'Was trinkst du gern?', pronunciationBn: 'ভাস ট্রিঙ্কস্ট ডু গেয়ার্ন?', en: 'What do you like to drink?', bn: 'তুমি কী পান করতে পছন্দ করো?' },
  },
  {
    id: 'sprechen-a2-frage',
    level: 'A2',
    prompt: { en: 'Ask your partner how they usually travel to work or class.', bn: 'সঙ্গীকে জিজ্ঞেস করুন তিনি সাধারণত কীভাবে কাজে বা ক্লাসে যান।' },
    sampleAnswer: { id: 'sprechen-a2-frage-model', group: 'Nachfragen', german: 'Wie fährst du normalerweise zur Arbeit oder zum Kurs?', en: 'How do you usually travel to work or class?', bn: 'তুমি সাধারণত কীভাবে কাজে বা কোর্সে যাও?' },
  },
]
