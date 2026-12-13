import type { WritingTask, WritingPhrase } from '../../../../types/modules'

export const schreibenTasksA1Lesson1_5: WritingTask[] = [
  {
      id: 'schreiben-a1-kurze-nachricht',
      part: 1,
      level: 'A1',
      title: 'A1 Warm-up · Eine kurze Nachricht',
      titleBn: 'A1 প্রস্তুতি · ছোট একটি বার্তা',
      format: { en: '10 minutes · 20–30 words · simple personal message.', bn: '১০ মিনিট · ২০–৩০টি শব্দ · সহজ ব্যক্তিগত বার্তা।' },
      prompt: {
        en: 'Write a short message to your German classmate. Say hello, invite them for coffee on Saturday, and ask what time they are free.',
        bn: 'আপনার জার্মান ক্লাসের সহপাঠীকে একটি ছোট বার্তা লিখুন। শুভেচ্ছা জানান, শনিবার কফির আমন্ত্রণ দিন এবং কখন তার সময় হবে জিজ্ঞেস করুন।',
      },
      points: [
        { en: 'Write an appropriate greeting.', bn: 'উপযুক্ত সম্বোধন লিখুন।' },
        { en: 'Invite the classmate for coffee on Saturday.', bn: 'শনিবার কফির আমন্ত্রণ জানান।' },
        { en: 'Ask about a suitable time.', bn: 'উপযুক্ত সময় জানতে চান।' },
      ],
      minutes: 10,
      minWords: 20,
      maxWords: 30,
      modelAnswer: 'Hallo Ali,\nhast du am Samstag Zeit? Möchtest du mit mir Kaffee trinken? Wir können uns um 15 Uhr im Café treffen. Passt dir diese Zeit?\nViele Grüße\nRafi',
      modelTranslation: {
        en: 'A short friendly note with a greeting, invitation, time, and question.',
        bn: 'শুভেচ্ছা, আমন্ত্রণ, সময় ও প্রশ্নসহ একটি ছোট বন্ধুত্বপূর্ণ বার্তা।',
      },
    },
]

export const schreibenRedemittelA1Lesson1_5: WritingPhrase[] = [
  { id: 'email-liebe', group: 'Opening', german: 'Liebe Laila,', en: 'Dear Laila, (informal)', bn: 'প্রিয় লায়লা, (অনানুষ্ঠানিক)' },
  { id: 'email-sehrgeehrte', group: 'Opening', german: 'Sehr geehrte Frau Müller,', en: 'Dear Ms Müller, (formal)', bn: 'মাননীয়া মিসেস মুলার, (আনুষ্ঠানিক)' },
  { id: 'email-dank', group: 'Opening', german: 'Vielen Dank für deine Nachricht.', en: 'Thank you for your message.', bn: 'তোমার বার্তার জন্য অনেক ধন্যবাদ।' },
  { id: 'email-zuerst', group: 'Transition', german: 'Zuerst möchte ich kurz erzählen, dass …', en: 'First, I would briefly like to say that …', bn: 'প্রথমে সংক্ষেপে বলতে চাই যে …' },
  { id: 'email-ausserdem', group: 'Transition', german: 'Außerdem ist es wichtig, dass …', en: 'In addition, it is important that …', bn: 'এছাড়াও, এটি গুরুত্বপূর্ণ যে …' },
  { id: 'email-einerseits', group: 'Transition', german: 'Einerseits …, andererseits …', en: 'On the one hand …, on the other hand …', bn: 'একদিকে …, অন্যদিকে …' },
  { id: 'email-meinung', group: 'Opinion', german: 'Meiner Meinung nach …', en: 'In my opinion …', bn: 'আমার মতে …' },
  { id: 'email-grund', group: 'Opinion', german: 'Ein wichtiger Grund dafür ist, dass …', en: 'An important reason for this is that …', bn: 'এর একটি গুরুত্বপূর্ণ কারণ হলো …' },
  { id: 'email-beispiel', group: 'Opinion', german: 'Zum Beispiel habe ich selbst erlebt, dass …', en: 'For example, I have experienced myself that …', bn: 'উদাহরণস্বরূপ, আমি নিজে দেখেছি যে …' },
  { id: 'email-informal-close', group: 'Closing', german: 'Ich freue mich auf deine Antwort.', en: 'I look forward to your reply.', bn: 'তোমার উত্তরের অপেক্ষায় রইলাম।' },
  { id: 'email-formal-close', group: 'Closing', german: 'Mit freundlichen Grüßen', en: 'Kind regards (formal)', bn: 'শুভেচ্ছান্তে (আনুষ্ঠানিক)' },
  { id: 'email-liebe-gruesse', group: 'Closing', german: 'Liebe Grüße', en: 'Best wishes (informal)', bn: 'অনেক ভালোবাসা / শুভেচ্ছা' },
]
