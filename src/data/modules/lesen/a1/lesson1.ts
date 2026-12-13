import type { ReadingExercise } from '../../../../types/modules'

export const lesenA1Lesson1: ReadingExercise[] = [
  {
    id: 'lesen-a1-l1-teil1',
    part: 1,
    level: 'A1',
    title: 'A1 Lektion 01 · Teil 1: Briefe & E-Mails (Alltag & Familie)',
    titleBn: 'A1 লেসন ০১ · অংশ ১: ব্যক্তিগত চিঠি ও ইমেইল (দৈনন্দিন জীবন ও পরিবার)',
    instruction: {
      en: 'Teil 1: Read the two emails carefully and decide if statements 1–5 are Richtig (True) or Falsch (False).',
      bn: 'Teil 1: দুটি ইমেইল মনোযোগ দিয়ে পড়ুন এবং ১ থেকে ৫ নম্বর বক্তব্যগুলো সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe Teil 1 Golden Trick: Questions 1–2 belong to Text 1 and 3–5 belong to Text 2 in exact order! Watch out for numbers (Kaltmiete vs. Warmmiete), negations (kein/keine), and two different times in the same paragraph.',
      bn: 'গ্যেটে Teil 1 গোল্ডেন ট্রিক: প্রশ্ন ১–২ থাকে Text 1-এ এবং প্রশ্ন ৩–৫ থাকে Text 2-এ একদম ধারাবাহিকভাবে! পরীক্ষায় মোট ভাড়া বনাম মূল ভাড়া (Kaltmiete vs. mit Nebenkosten), না-বোধক শব্দ (kein/keine) এবং একই প্যারাগ্রাফে থাকা দুটি আলাদা সময়ের ফাঁদ খেয়াল করুন।'
    },
    passage:
      '[Text 1] Liebe Lisa, wir haben endlich eine neue Wohnung in Hamburg gefunden! Sie liegt im zweiten Stock und hat drei Zimmer, eine große Küche und einen Balkon. Leider gibt es keinen Aufzug im Haus. Die Kaltmiete beträgt 680 Euro, und mit Nebenkosten zahlen wir 820 Euro im Monat. Ab dem 1. Juni können wir einziehen. Liebe Grüße, Markus\n\n[Text 2] Hallo zusammen! Am kommenden Samstag, dem 14. Juni, feiern meine Frau und ich unsere Einweihungsparty in der neuen Wohnung (Bahnhofstraße 18). Wir beginnen um 17:00 Uhr mit Kaffee und Kuchen. Am Abend um 19:30 Uhr grillen wir zusammen auf dem Balkon. Bitte bringt keine Geschenke mit – eure gute Laune reicht völlig! Wer möchte, kann gern einen Salat mitbringen. Gebt mir bitte bis Donnerstag kurz Bescheid. Bis bald, Markus',
    questions: [
      {
        id: 'a1-l1-q1',
        prompt: {
          en: '1. Markus and his family have to pay 680 Euro in total every month for the apartment.',
          bn: '১. মার্কুস ও তার পরিবারকে প্রতি মাসে ফ্ল্যাটের জন্য মোট ৬৮০ ইউরো দিতে হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: '680 Euro in total / মোট ৬৮০ ইউরো',
        synonym: 'Kaltmiete (মূল ভাড়া ৬৮০) vs. mit Nebenkosten / gesamt (মোট ৮২০)',
        evidence: 'Die Kaltmiete beträgt 680 Euro, und mit Nebenkosten zahlen wir 820 Euro im Monat.',
        evidenceSnippet: 'Die Kaltmiete beträgt 680 Euro, und mit Nebenkosten zahlen wir 820 Euro im Monat.',
        distractorTrap: {
          en: 'Exam Trap: 680 Euro is mentioned in the text, so careless readers mark Richtig. However, 680 Euro is only the Kaltmiete (base rent); with utilities (Nebenkosten) they pay 820 Euro in total!',
          bn: 'পরীক্ষার ফাঁদ: টেক্সটে ৬৮০ ইউরো সংখ্যাটি দেখে অনেকেই Richtig দিয়ে ফেলেন। কিন্তু ৬৮০ ইউরো হলো শুধু মূল ভাড়া (Kaltmiete); আনুষঙ্গিক খরচসহ (Nebenkosten) তাদের প্রতি মাসে মোট ৮২০ ইউরো দিতে হবে!'
        },
        xrayEn: '680 Euro is only the base rent (Kaltmiete), whereas the total monthly payment including utilities is 820 Euro.',
        xrayBn: '৬৮০ ইউরো শুধু মূল ভাড়া, খরচসহ মোট ভাড়া ৮২০ ইউরো। তাই বক্তব্যটি ভুল (Falsch)।'
      },
      {
        id: 'a1-l1-q2',
        prompt: {
          en: '2. The building has no elevator to reach the second floor.',
          bn: '২. ভবনটিতে দোতলায় ওঠার জন্য কোনো লিফট নেই।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'no elevator / কোনো লিফট নেই',
        synonym: 'keinen Aufzug = no elevator',
        evidence: 'Leider gibt es keinen Aufzug im Haus.',
        evidenceSnippet: 'Leider gibt es keinen Aufzug im Haus.',
        distractorTrap: {
          en: 'Exam Trap: The word "Aufzug" (elevator) appears right after mentioning the floor, negated by "keinen". Watch for "kein/keinen"!',
          bn: 'পরীক্ষার ফাঁদ: ফ্লোরের কথার পরপরই "Aufzug" (লিফট) শব্দটি আছে, তবে তার আগে "keinen" (নেই) বসানো হয়েছে। না-বোধক শব্দ খেয়াল রাখুন।'
        },
        xrayEn: 'The email explicitly states "Leider gibt es keinen Aufzug im Haus" (Unfortunately there is no elevator in the building).',
        xrayBn: 'ইমেইলে স্পষ্ট বলা আছে "Leider gibt es keinen Aufzug im Haus" অর্থাৎ ভবনে কোনো লিফট নেই। তাই উত্তর Richtig।'
      },
      {
        id: 'a1-l1-q3',
        prompt: {
          en: '3. The housewarming party starts at 7:30 p.m. with grilling on the balcony.',
          bn: '৩. গৃহপ্রবেশের পার্টি সন্ধ্যা ৭:৩০টায় বারান্দায় বারবিকিউ দিয়ে শুরু হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'starts at 7:30 p.m. / ৭:৩০টায় শুরু',
        synonym: 'beginnen um 17:00 Uhr (শুরু ৫টায়) vs. 19:30 Uhr grillen (৭:৩০-এ গ্রিল)',
        evidence: 'Wir beginnen um 17:00 Uhr mit Kaffee und Kuchen. Am Abend um 19:30 Uhr grillen wir zusammen auf dem Balkon.',
        evidenceSnippet: 'Wir beginnen um 17:00 Uhr mit Kaffee und Kuchen. Am Abend um 19:30 Uhr grillen wir zusammen auf dem Balkon.',
        distractorTrap: {
          en: 'Exam Trap: Both 19:30 and grilling on the balcony are in the text, but the party STARTS (beginnen) at 17:00 with coffee and cake!',
          bn: 'পরীক্ষার ফাঁদ: টেক্সটে ১৯:৩০ এবং বারান্দায় গ্রিল করার কথা ঠিকই আছে, কিন্তু পার্টি শুরু (beginnen) হবে বিকেল ১৭:০০টায় কফি ও কেক দিয়ে!'
        },
        xrayEn: 'The party begins at 17:00 (5:00 p.m.), not 19:30 (7:30 p.m.).',
        xrayBn: 'পার্টি শুরু হবে বিকেল ৫টায় (১৭:০০), সন্ধ্যা সাড়ে ৭টায় নয়। তাই বক্তব্যটি ভুল (Falsch)।'
      },
      {
        id: 'a1-l1-q4',
        prompt: {
          en: '4. Guests should not bring presents to the housewarming party.',
          bn: '৪. অতিথিদের গৃহপ্রবেশের পার্টিতে কোনো উপহার নিয়ে আসা উচিত নয়।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'not bring presents / উপহার না আনা',
        synonym: 'keine Geschenke mitbringen = should not bring presents',
        evidence: 'Bitte bringt keine Geschenke mit – eure gute Laune reicht völlig!',
        evidenceSnippet: 'Bitte bringt keine Geschenke mit – eure gute Laune reicht völlig!',
        distractorTrap: {
          en: 'Exam Trap: The next sentence says guests may bring a salad ("einen Salat mitbringen"), which might confuse you about gifts—but presents are explicitly unwanted ("keine Geschenke").',
          bn: 'পরীক্ষার ফাঁদ: পরের বাক্যে সালাদ নিয়ে আসার কথা থাকায় অনেকে বিভ্রান্ত হন, কিন্তু উপহারের ব্যাপারে স্পষ্ট নিষেধ করা হয়েছে ("keine Geschenke")।'
        },
        xrayEn: 'Markus writes "Bitte bringt keine Geschenke mit" (Please do not bring any gifts).',
        xrayBn: 'মার্কুস লিখেছে "Bitte bringt keine Geschenke mit" (দয়া করে কোনো উপহার আনবেন না)। তাই উত্তর Richtig।'
      },
      {
        id: 'a1-l1-q5',
        prompt: {
          en: '5. Guests must let Markus know by Friday if they are coming.',
          bn: '৫. অতিথিরা আসবে কি না তা শুক্রবারের মধ্যে মার্কুসকে জানাতে হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'by Friday / শুক্রবারের মধ্যে',
        synonym: 'bis Donnerstag (বৃহস্পতিবারের মধ্যে) vs. bis Freitag (শুক্রবারের মধ্যে)',
        evidence: 'Gebt mir bitte bis Donnerstag kurz Bescheid.',
        evidenceSnippet: 'Gebt mir bitte bis Donnerstag kurz Bescheid.',
        distractorTrap: {
          en: 'Exam Trap: A classic Goethe weekday swap! The deadline in the email is Thursday (Donnerstag), not Friday (Freitag).',
          bn: 'পরীক্ষার ফাঁদ: বারের নাম পরিবর্তনের ক্লাসিক ফাঁদ! ইমেইলে শেষ সময় হলো বৃহস্পতিবার (Donnerstag), শুক্রবার (Freitag) নয়।'
        },
        xrayEn: 'Guests are asked to reply by Thursday (bis Donnerstag), not Friday.',
        xrayBn: 'বৃহস্পতিবারের মধ্যে (bis Donnerstag) জানাতে বলা হয়েছে, শুক্রবার নয়। তাই বক্তব্যটি ভুল (Falsch)।'
      }
    ],
    glossary: {
      stock: { word: 'Stock', meaningEn: 'floor / story', meaningBn: 'তলা', article: 'der', pluralOrForms: 'die Stockwerke' },
      aufzug: { word: 'Aufzug', meaningEn: 'elevator / lift', meaningBn: 'লিফট', article: 'der', pluralOrForms: 'die Aufzüge' },
      kaltmiete: { word: 'Kaltmiete', meaningEn: 'base rent (without utilities)', meaningBn: 'মূল বাসা ভাড়া (বিল ছাড়া)', article: 'die', pluralOrForms: 'die Kaltmieten' },
      nebenkosten: { word: 'Nebenkosten', meaningEn: 'utility costs', meaningBn: 'পানি, গ্যাস ও অন্যান্য আনুষঙ্গিক খরচ', article: 'die', pluralOrForms: 'nur Plural' },
      einziehen: { word: 'einziehen', meaningEn: 'to move in', meaningBn: 'নতুন বাসায় ওঠা', pluralOrForms: 'zieht ein · zog ein · ist eingezogen' },
      einweihungsparty: { word: 'Einweihungsparty', meaningEn: 'housewarming party', meaningBn: 'গৃহপ্রবেশের পার্টি', article: 'die', pluralOrForms: 'die Einweihungspartys' },
      laune: { word: 'Laune', meaningEn: 'mood', meaningBn: 'মেজাজ / মন', article: 'die', pluralOrForms: 'die Launen' },
      bescheid: { word: 'Bescheid geben', meaningEn: 'to let someone know', meaningBn: 'খবর বা উত্তর দেওয়া', pluralOrForms: 'gibt Bescheid · gab Bescheid · hat Bescheid gegeben' }
    }
  },
  {
    id: 'lesen-a1-l1-teil2',
    part: 2,
    level: 'A1',
    title: 'A1 Lektion 01 · Teil 2: Kleinanzeigen & Websites (Alltag & Familie)',
    titleBn: 'A1 লেসন ০১ · অংশ ২: ওয়েবসাইট ও বিজ্ঞাপন বাছাই (দৈনন্দিন জীবন ও পরিবার)',
    instruction: {
      en: 'Teil 2: Read each situation (6–10) and choose which website (a or b) fits best.',
      bn: 'Teil 2: ৬ থেকে ১০ নম্বর বাস্তব পরিস্থিতিগুলো পড়ুন এবং প্রতিটি পরিস্থিতির জন্য কোন ওয়েবসাইটটি (a নাকি b) সঠিক তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe Teil 2 Golden Trick: Always identify ALL 2–3 conditions in the situation (e.g., price + balcony + weekend). One website usually meets only 1 condition and fails the other with words like "leider ohne", "nur Mo–Fr", or "kein Lieferservice"!',
      bn: 'গ্যেটে Teil 2 গোল্ডেন ট্রিক: প্রশ্নের পরিস্থিতিতে থাকা ২–৩টি শর্তই দাগিয়ে নিন (যেমন: দাম + বারান্দা + সপ্তাহান্ত)। একটি ওয়েবসাইটে একটি শর্ত মিললেও অন্য শর্তটি "leider ohne", "nur Mo–Fr" বা "kein Lieferservice" দিয়ে বাতিল হয়ে যায়!'
    },
    passage:
      '[Aufgabe 6]\n(a) www.wohnung-hamburg-zentrum.de: Zentrale 3-Zimmer-Wohnung mit großem Balkon, sehr ruhige Seitenstraße, 850 Euro warm. Frei ab sofort!\n(b) www.stadtmitte-immobilien.de: Helle 3-Zimmer-Wohnung direkt im Zentrum, leider ohne Balkon, an einer Hauptstraße, 890 Euro.\n\n[Aufgabe 7]\n(a) www.frisch-supermarkt.de: Wochenangebote: Äpfel und Milch 30% günstiger! Online-Bestellung rund um die Uhr möglich. Lieferung von Montag bis Samstag direkt nach Hause.\n(b) www.biomarkt-direkt.de: Frisches Obst und Milch aus der Region! Nur im Laden von Montag bis Freitag (08:00–20:00 Uhr) kaufen – kein Lieferservice.\n\n[Aufgabe 8]\n(a) www.moebel-taxi-nord.de: Schnelle Umzugshilfe auch am Wochenende! Transport von Möbeln und Waschmaschinen ab 35 Euro pro Stunde.\n(b) www.luxus-umzuege.de: Kompletter Umzugsservice nur von Montag bis Freitag. Verpackung und Transport für Firmen und Privathaushalte ab 120 Euro.\n\n[Aufgabe 9]\n(a) www.blumen-eck.de: Frische Blumen und kleine Geschenke für jedes Fest! Geöffnet Montag bis Freitag von 09:00 bis 17:30 Uhr.\n(b) www.blumen-und-mehr24.de: Blumensträuße, Pflanzen und Geschenkkörbe für Einladungen! Jeden Tag bis 20:00 Uhr geöffnet.\n\n[Aufgabe 10]\n(a) www.familienzentrum-mitte.de: Spiel- und Bastelnachmittag für Kinder (4 bis 8 Jahre) jeden Samstag und Sonntag von 14:00 bis 17:00 Uhr.\n(b) www.kinderclub-aktiv.de: Sport und Spiele für Kinder von 5 bis 10 Jahren. Immer dienstags und donnerstags von 15:00 bis 17:00 Uhr.',
    questions: [
      {
        id: 'a1-l1-q6',
        prompt: {
          en: '6. You are looking for a quiet 3-room apartment in the city center with a balcony for under 900 Euro.',
          bn: '৬. আপনি শহরের কেন্দ্রস্থলে ৯০০ ইউরোর নিচে একটি শান্ত ও বারান্দাসহ ৩ রুমের বাসা খুঁজছেন।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'quiet + balcony / শান্ত + বারান্দা',
        synonym: 'ruhige Seitenstraße + mit großem Balkon vs. leider ohne Balkon',
        evidence: 'Zentrale 3-Zimmer-Wohnung mit großem Balkon, sehr ruhige Seitenstraße, 850 Euro warm.',
        evidenceSnippet: 'Zentrale 3-Zimmer-Wohnung mit großem Balkon, sehr ruhige Seitenstraße, 850 Euro warm.',
        distractorTrap: {
          en: 'Exam Trap: Option (b) is also a 3-room apartment in the center under 900 Euro (890 Euro), but it says "leider ohne Balkon" (without a balcony) and is on a main road.',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-তেও শহরের কেন্দ্রে ৯০০ ইউরোর নিচে (৮৯০ ইউরো) ৩ রুমের বাসা আছে, কিন্তু সেখানে লেখা "leider ohne Balkon" (বারান্দা নেই) এবং প্রধান রাস্তার পাশে।'
        },
        xrayEn: 'Website (a) fulfills all criteria: central, 3 rooms, quiet street, balcony, and 850 Euro.',
        xrayBn: 'ওয়েবসাইট (a)-তে কেন্দ্রে, ৩ রুম, শান্ত রাস্তা, বারান্দা এবং ৮৫০ ইউরো—সব শর্তই পূরণ হয়েছে।'
      },
      {
        id: 'a1-l1-q7',
        prompt: {
          en: '7. Today is Sunday. You want to order cheap fruit and milk online for home delivery.',
          bn: '৭. আজ রবিবার। আপনি বাড়িতে ডেলিভারির জন্য অনলাইনে সস্তায় ফল ও দুধ অর্ডার করতে চান।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'order online + home delivery / অনলাইন অর্ডার + হোম ডেলিভারি',
        synonym: 'Online-Bestellung rund um die Uhr + Lieferung vs. kein Lieferservice',
        evidence: 'Online-Bestellung rund um die Uhr möglich. Lieferung von Montag bis Samstag direkt nach Hause.',
        evidenceSnippet: 'Online-Bestellung rund um die Uhr möglich. Lieferung von Montag bis Samstag direkt nach Hause.',
        distractorTrap: {
          en: 'Exam Trap: Option (b) offers fresh fruit and milk, but says "kein Lieferservice" (no delivery service) and "Nur im Laden" (in-store only). Also note: "rund um die Uhr" means 24/7, so ordering online on Sunday is possible!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-তে তাজা ফল ও দুধ থাকলেও "kein Lieferservice" (ডেলিভারি নেই) লেখা আছে। অন্যদিকে (a)-তে "rund um die Uhr" মানে ২৪ ঘণ্টাই (রবিবারও) অনলাইনে অর্ডার করা যায়!'
        },
        xrayEn: 'Website (a) allows 24/7 online orders (even on Sunday) and delivers directly to your home.',
        xrayBn: 'ওয়েবসাইট (a)-তে ২৪ ঘণ্টাই অনলাইনে অর্ডার করা যায় এবং সরাসরি বাসায় পৌঁছে দেওয়া হয়।'
      },
      {
        id: 'a1-l1-q8',
        prompt: {
          en: '8. You need someone to transport your heavy furniture next Saturday for a low price.',
          bn: '৮. আগামী শনিবার কম খরচে ভারী আসবাবপত্র নেওয়ার জন্য আপনার সাহায্য প্রয়োজন।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'Saturday + low price / শনিবার + কম খরচ',
        synonym: 'am Wochenende + ab 35 Euro vs. nur Montag bis Freitag + ab 120 Euro',
        evidence: 'Schnelle Umzugshilfe auch am Wochenende! Transport von Möbeln und Waschmaschinen ab 35 Euro pro Stunde.',
        evidenceSnippet: 'Schnelle Umzugshilfe auch am Wochenende! Transport von Möbeln und Waschmaschinen ab 35 Euro pro Stunde.',
        distractorTrap: {
          en: 'Exam Trap: Option (b) is a moving service, too, but it operates "nur von Montag bis Freitag" (no Saturday!) and is much more expensive (from 120 Euro).',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-ও মুভিং সার্ভিস, কিন্তু সেটি শুধু সোম থেকে শুক্রবার ("nur von Montag bis Freitag") কাজ করে এবং দামও অনেক বেশি (১২০ ইউরো থেকে শুরু)।'
        },
        xrayEn: 'Website (a) works on weekends (Saturday) and starts at only 35 Euro per hour.',
        xrayBn: 'ওয়েবসাইট (a) সপ্তাহান্তে (শনিবার) কাজ করে এবং দামও কম (ঘণ্টায় ৩৫ ইউরো থেকে)।'
      },
      {
        id: 'a1-l1-q9',
        prompt: {
          en: '9. It is 6:30 p.m. and you want to buy flowers and a gift for a party right now.',
          bn: '৯. এখন সন্ধ্যা ৬:৩০টা বাজে এবং আপনি এখনই একটি পার্টির জন্য ফুল ও উপহার কিনতে চান।'
        },
        choices: ['a', 'b'],
        answer: 'b',
        keyword: 'at 6:30 p.m. / সন্ধ্যা ৬:৩০টায়',
        synonym: 'bis 20:00 Uhr geöffnet (রাত ৮টা পর্যন্ত খোলা) vs. bis 17:30 Uhr (সাড়ে ৫টায় বন্ধ)',
        evidence: 'Blumensträuße, Pflanzen und Geschenkkörbe für Einladungen! Jeden Tag bis 20:00 Uhr geöffnet.',
        evidenceSnippet: 'Blumensträuße, Pflanzen und Geschenkkörbe für Einladungen! Jeden Tag bis 20:00 Uhr geöffnet.',
        distractorTrap: {
          en: 'Exam Trap: Option (a) sells flowers and small gifts too, but it closes at 17:30 (5:30 p.m.)—already closed at 6:30 p.m.!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (a)-তেও ফুল ও উপহার পাওয়া যায়, কিন্তু সেটি বিকেল ১৭:৩০ (৫:৩০)-এ বন্ধ হয়ে যায়! সন্ধ্যা ৬:৩০-এ সেটি বন্ধ।'
        },
        xrayEn: 'Website (b) is open every day until 20:00 (8:00 p.m.), so it is open at 6:30 p.m.',
        xrayBn: 'ওয়েবসাইট (b) প্রতিদিন রাত ৮টা (২০:০০) পর্যন্ত খোলা থাকে, তাই সন্ধ্যা ৬:৩০-এ কেনা যাবে।'
      },
      {
        id: 'a1-l1-q10',
        prompt: {
          en: '10. You are looking for weekend afternoon activities for your 6-year-old child.',
          bn: '১০. আপনি আপনার ৬ বছর বয়সী সন্তানের জন্য সাপ্তাহিক ছুটির দিনের বিকেলের কার্যক্রম খুঁজছেন।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'weekend afternoon / সপ্তাহান্তের বিকেল',
        synonym: 'Samstag und Sonntag von 14:00 bis 17:00 Uhr vs. dienstags und donnerstags',
        evidence: 'Spiel- und Bastelnachmittag für Kinder (4 bis 8 Jahre) jeden Samstag und Sonntag von 14:00 bis 17:00 Uhr.',
        evidenceSnippet: 'Spiel- und Bastelnachmittag für Kinder (4 bis 8 Jahre) jeden Samstag und Sonntag von 14:00 bis 17:00 Uhr.',
        distractorTrap: {
          en: 'Exam Trap: Option (b) fits the child’s age (5–10 years) and afternoon time (15:00–17:00), but it only runs on Tuesdays and Thursdays (weekdays), not on the weekend!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-তে বয়স (৫–১০ বছর) ও বিকেলের সময় মিললেও সেটি শুধু মঙ্গল ও বৃহস্পতিবার (কাজের দিনে) হয়, সপ্তাহান্তে নয়!'
        },
        xrayEn: 'Website (a) is for children aged 4–8 (fits 6 years) and takes place on Saturday and Sunday afternoons.',
        xrayBn: 'ওয়েবসাইট (a) ৪–৮ বছর বয়সী শিশুদের জন্য এবং প্রতি শনি ও রবিবার বিকেলে হয়।'
      }
    ],
    glossary: {
      seitenstrasse: { word: 'Seitenstraße', meaningEn: 'side street', meaningBn: 'পার্শ্বরাস্তা / গলি', article: 'die', pluralOrForms: 'die Seitenstraßen' },
      rund: { word: 'rund um die Uhr', meaningEn: 'around the clock / 24/7', meaningBn: 'দিন-রাত ২৪ ঘণ্টা' },
      lieferung: { word: 'Lieferung', meaningEn: 'delivery', meaningBn: 'ডেলিভারি / সরবরাহ', article: 'die', pluralOrForms: 'die Lieferungen' },
      lieferservice: { word: 'Lieferservice', meaningEn: 'delivery service', meaningBn: 'হোম ডেলিভারি সেবা', article: 'der', pluralOrForms: 'die Lieferservices' },
      moebel: { word: 'Möbel', meaningEn: 'furniture', meaningBn: 'আসবাবপত্র', article: 'die', pluralOrForms: 'nur Plural' },
      blumenstrauss: { word: 'Blumenstrauß', meaningEn: 'bouquet of flowers', meaningBn: 'ফুলের তোড়া', article: 'der', pluralOrForms: 'die Blumensträuße' },
      geschenkkorb: { word: 'Geschenkkorb', meaningEn: 'gift basket', meaningBn: 'উপহারের ঝুড়ি', article: 'der', pluralOrForms: 'die Geschenkkörbe' },
      bastelnachmittag: { word: 'Bastelnachmittag', meaningEn: 'crafts afternoon', meaningBn: 'বিকেলের হাতের কাজের আসর', article: 'der', pluralOrForms: 'die Bastelnachmittage' }
    }
  },
  {
    id: 'lesen-a1-l1-teil3',
    part: 3,
    level: 'A1',
    title: 'A1 Lektion 01 · Teil 3: Schilder & Aushänge (Alltag & Familie)',
    titleBn: 'A1 লেসন ০১ · অংশ ৩: সাইনবোর্ড ও নোটিশবোর্ড (দৈনন্দিন জীবন ও পরিবার)',
    instruction: {
      en: 'Teil 3: Read the five public notices and signs (11–15) and decide if each statement is Richtig (True) or Falsch (False).',
      bn: 'Teil 3: ১১ থেকে ১৫ নম্বর পর্যন্ত পাঁচটি পাবলিক নোটিশ ও সাইনবোর্ড পড়ুন এবং প্রতিটি বক্তব্য সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe Teil 3 Golden Trick: Public notices are short, so every single word counts! Pay extreme attention to prohibitions ("keine", "nicht", "verboten") and conditions ("nur mit", "sowie nicht am").',
      bn: 'গ্যেটে Teil 3 গোল্ডেন ট্রিক: সাইনবোর্ড ও নোটিশগুলো ছোট হয়, তাই প্রতিটি শব্দই গুরুত্বপূর্ণ! নিষেধাজ্ঞামূলক শব্দ ("keine", "nicht") এবং শর্ত ("nur mit", "sowie nicht am") ভালোভাবে লক্ষ্য করুন।'
    },
    passage:
      '[Hinweis 11 – Hausordnung / Schwarzes Brett]\nLiebe Mieterinnen und Mieter! Am Dienstag, dem 17. Juni, wird von 09:00 bis 12:00 Uhr das Wasser im ganzen Haus abgestellt, weil wir eine Leitung reparieren. Bitte füllen Sie vorher etwas Wasser ab. Ihre Hausverwaltung\n\n[Hinweis 12 – Supermarkt-Aushang]\nSUPER-ANGEBOT AM FREITAG! Frische Erdbeeren (500 g) nur 1,49 Euro statt 2,99 Euro. Gültig nur mit Kundenkarte und maximal 2 Schalen pro Person.\n\n[Hinweis 13 – Hauseingang]\nWICHTIG! Bitte schließen Sie die Haustür ab 22:00 Uhr immer ab und stellen Sie keine Fahrräder in den Hausflur. Der Fahrradkeller befindet sich im Hof.\n\n[Hinweis 14 – Waschraum im Keller]\nWaschmaschinen-Benutzung: Aus Rücksicht auf die Nachbarn bitte nicht zwischen 22:00 Uhr und 06:00 Uhr sowie nicht am Sonntag waschen!\n\n[Hinweis 15 – Nachbarschaftsbrett im Supermarkt]\nBabysitterin gesucht! Wir suchen für unseren Sohn Tim (4 Jahre) eine freundliche Person für Freitagabend (19:00–22:30 Uhr). Bezahlung: 15 Euro/Stunde. Telefon: 0176-889911.',
    questions: [
      {
        id: 'a1-l1-q11',
        prompt: {
          en: '11. On Tuesday morning, residents cannot use water in the building for three hours.',
          bn: '১১. মঙ্গলবার সকালে ভবনের বাসিন্দারা তিন ঘণ্টার জন্য পানি ব্যবহার করতে পারবেন না।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'Tuesday morning + three hours / মঙ্গলবার সকাল + তিন ঘণ্টা',
        synonym: '09:00 bis 12:00 Uhr = drei Stunden; Wasser abgestellt = kein Wasser',
        evidence: 'Am Dienstag, dem 17. Juni, wird von 09:00 bis 12:00 Uhr das Wasser im ganzen Haus abgestellt',
        evidenceSnippet: 'Am Dienstag, dem 17. Juni, wird von 09:00 bis 12:00 Uhr das Wasser im ganzen Haus abgestellt',
        distractorTrap: {
          en: 'Exam Trap: The notice gives clock times (09:00 to 12:00) instead of saying "drei Stunden" (three hours). Always calculate the duration!',
          bn: 'পরীক্ষার ফাঁদ: নোটিশে "৩ ঘণ্টা" সরাসরি না লিখে ০৯:০০ থেকে ১২:০০ লেখা আছে। সময়ের ব্যবধান হিসাব করতে ভুলবেন না!'
        },
        xrayEn: 'From 09:00 to 12:00 is three hours, and the water is shut off in the entire building during that time.',
        xrayBn: 'সকাল ৯টা থেকে ১২টা মানে ৩ ঘণ্টা এবং এই সময় পুরো ভবনে পানি বন্ধ (abgestellt) থাকবে। তাই উত্তর Richtig।'
      },
      {
        id: 'a1-l1-q12',
        prompt: {
          en: '12. Every customer can buy strawberries for 1.49 Euro without a customer card.',
          bn: '১২. কাস্টমার কার্ড ছাড়াই যেকোনো ক্রেতা ১.৪৯ ইউরোতে স্ট্রবেরি কিনতে পারবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'without a customer card / কাস্টমার কার্ড ছাড়াই',
        synonym: 'nur mit Kundenkarte (শুধুমাত্র কার্ডসহ) vs. ohne Kundenkarte (কার্ড ছাড়া)',
        evidence: 'Gültig nur mit Kundenkarte und maximal 2 Schalen pro Person.',
        evidenceSnippet: 'Gültig nur mit Kundenkarte und maximal 2 Schalen pro Person.',
        distractorTrap: {
          en: 'Exam Trap: The big headline says "1,49 Euro", but the fine print underneath restricts it with "Gültig nur mit Kundenkarte" (valid only with a customer card).',
          bn: 'পরীক্ষার ফাঁদ: বড় হেডলাইনে ১.৪৯ ইউরো লেখা থাকলেও নিচের ছোট লাইনে শর্ত আছে "Gültig nur mit Kundenkarte" (শুধু কাস্টমার কার্ড থাকলে প্রযোজ্য)।'
        },
        xrayEn: 'The discount price of 1.49 Euro is valid only with a customer card, not without one.',
        xrayBn: '১.৪৯ ইউরোর অফারটি শুধু কাস্টমার কার্ড থাকলে পাওয়া যাবে, কার্ড ছাড়া নয়। তাই উত্তর Falsch।'
      },
      {
        id: 'a1-l1-q13',
        prompt: {
          en: '13. Residents are allowed to park their bicycles in the hallway of the building.',
          bn: '১৩. বাসিন্দারা ভবনের করিডোরে বা প্রবেশপথে তাদের সাইকেল রাখতে পারবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'allowed in the hallway / করিডোরে রাখার অনুমতি',
        synonym: 'keine Fahrräder in den Hausflur (রাখা নিষেধ) vs. erlaubt (অনুমতি আছে)',
        evidence: 'stellen Sie keine Fahrräder in den Hausflur. Der Fahrradkeller befindet sich im Hof.',
        evidenceSnippet: 'stellen Sie keine Fahrräder in den Hausflur. Der Fahrradkeller befindet sich im Hof.',
        distractorTrap: {
          en: 'Exam Trap: Notice the imperative with negation: "stellen Sie keine Fahrräder in den Hausflur" (do not put bicycles in the hallway). Bikes belong in the Fahrradkeller in the courtyard.',
          bn: 'পরীক্ষার ফাঁদ: নোটিশে "keine Fahrräder in den Hausflur" (করিডোরে কোনো সাইকেল রাখবেন না) বলে নিষেধ করা হয়েছে; সাইকেল রাখার ঘর উঠানে (im Hof)।'
        },
        xrayEn: 'Putting bicycles in the hallway (Hausflur) is prohibited; residents must use the bike cellar in the courtyard.',
        xrayBn: 'করিডোরে (Hausflur) সাইকেল রাখা নিষেধ, উঠানের বাইক সেলার ব্যবহার করতে হবে। তাই বক্তব্যটি ভুল (Falsch)।'
      },
      {
        id: 'a1-l1-q14',
        prompt: {
          en: '14. You may use the washing machine in the basement on Sunday afternoon.',
          bn: '১৪. আপনি রবিবার বিকেলে বেজমেন্টের ওয়াশিং মেশিন ব্যবহার করতে পারবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'Sunday afternoon / রবিবার বিকেলে',
        synonym: 'nicht am Sonntag waschen (রবিবার ধোয়া যাবে না) vs. may use on Sunday',
        evidence: 'bitte nicht zwischen 22:00 Uhr und 06:00 Uhr sowie nicht am Sonntag waschen!',
        evidenceSnippet: 'bitte nicht zwischen 22:00 Uhr und 06:00 Uhr sowie nicht am Sonntag waschen!',
        distractorTrap: {
          en: 'Exam Trap: Sunday afternoon is outside the night quiet hours (22:00–06:00), which traps many students! Look at the end of the sentence: "sowie nicht am Sonntag waschen!" (and do not wash on Sunday!).',
          bn: 'পরীক্ষার ফাঁদ: রবিবার বিকেল তো রাত ১০টা থেকে সকাল ৬টার মধ্যে পড়ে না—এই ভেবে অনেকেই Richtig দেন! কিন্তু লাইনের শেষে স্পষ্ট লেখা আছে "sowie nicht am Sonntag waschen!" (এবং রবিবার কাপড় ধোয়া যাবে না)।'
        },
        xrayEn: 'Washing is not allowed at all on Sunday ("nicht am Sonntag waschen"), even in the afternoon.',
        xrayBn: 'রবিবার সারাদিনই (বিকেলসহ) ওয়াশিং মেশিন ব্যবহার নিষেধ। তাই বক্তব্যটি ভুল (Falsch)।'
      },
      {
        id: 'a1-l1-q15',
        prompt: {
          en: '15. A family is looking for someone to take care of their child on Friday evening.',
          bn: '১৫. একটি পরিবার শুক্রবার সন্ধ্যায় তাদের সন্তানের দেখাশোনার জন্য কাউকে খুঁজছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'take care of child on Friday evening / শুক্রবার সন্ধ্যায় সন্তানের দেখাশোনা',
        synonym: 'Babysitterin für Sohn (4 Jahre) am Freitagabend',
        evidence: 'Wir suchen für unseren Sohn Tim (4 Jahre) eine freundliche Person für Freitagabend (19:00–22:30 Uhr).',
        evidenceSnippet: 'Wir suchen für unseren Sohn Tim (4 Jahre) eine freundliche Person für Freitagabend (19:00–22:30 Uhr).',
        distractorTrap: {
          en: 'Exam Trap: The notice uses "Babysitterin" and "Sohn Tim (4 Jahre)", while the statement uses the general phrase "take care of their child". Both mean the exact same thing!',
          bn: 'পরীক্ষার ফাঁদ: নোটিশে "Babysitterin" ও "Sohn Tim (4 Jahre)" লেখা আছে, আর প্রশ্নে সেটিকে সাধারণভাবে "সন্তানের দেখাশোনা" বলা হয়েছে।'
        },
        xrayEn: 'The parents are looking for a babysitter for their 4-year-old son on Friday evening (19:00–22:30).',
        xrayBn: 'বাবা-মা তাদের ৪ বছর বয়সী ছেলের জন্য শুক্রবার সন্ধ্যায় (১৯:০০–২২:৩০) বেবিসিটার খুঁজছেন। তাই উত্তর Richtig।'
      }
    ],
    glossary: {
      mieter: { word: 'Mieter', meaningEn: 'tenant', meaningBn: 'ভাড়াটিয়া', article: 'der', pluralOrForms: 'die Mieter' },
      abstellen: { word: 'abstellen', meaningEn: 'to turn off / shut off', meaningBn: 'বন্ধ করে দেওয়া (পানি/বিদ্যুৎ)', pluralOrForms: 'stellt ab · stellte ab · hat abgestellt' },
      hausverwaltung: { word: 'Hausverwaltung', meaningEn: 'property management', meaningBn: 'ভবন ব্যবস্থাপনা কর্তৃপক্ষ', article: 'die', pluralOrForms: 'die Hausverwaltungen' },
      kundenkarte: { word: 'Kundenkarte', meaningEn: 'customer loyalty card', meaningBn: 'কাস্টমার কার্ড', article: 'die', pluralOrForms: 'die Kundenkarten' },
      schale: { word: 'Schale', meaningEn: 'punnet / tray / bowl', meaningBn: 'ছোট বক্স / পাত্র', article: 'die', pluralOrForms: 'die Schalen' },
      hausflur: { word: 'Hausflur', meaningEn: 'hallway / corridor', meaningBn: 'ভবনের প্রবেশপথ / করিডোর', article: 'der', pluralOrForms: 'die Hausflure' },
      ruecksicht: { word: 'Rücksicht', meaningEn: 'consideration', meaningBn: 'সহানুভূতি / বিবেচনা', article: 'die', pluralOrForms: 'ohne Plural' },
      nachbar: { word: 'Nachbar', meaningEn: 'neighbor', meaningBn: 'প্রতিবেশী', article: 'der', pluralOrForms: 'die Nachbarn' },
      bezahlung: { word: 'Bezahlung', meaningEn: 'payment / pay', meaningBn: 'পারিশ্রমিক / বেতন', article: 'die', pluralOrForms: 'die Bezahlungen' }
    }
  }
]