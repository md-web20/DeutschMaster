import type { ReadingExercise } from '../../../../types/modules'

export const lesenA1Lesson3: ReadingExercise[] = [
  {
    id: 'lesen-a1-l3-teil1',
    part: 1,
    level: 'A1',
    title: 'A1 Lektion 03 · Teil 1: Briefe & E-Mails (Gesundheit & Arzt)',
    titleBn: 'A1 লেসন ০৩ · অংশ ১: চিঠি ও ইমেইল (স্বাস্থ্য ও ডাক্তার)',
    instruction: {
      en: 'Teil 1: Read the two messages carefully and decide if statements 1–5 are Richtig (True) or Falsch (False).',
      bn: 'Teil 1: দুটি মেসেজ মনোযোগ দিয়ে পড়ুন এবং ১ থেকে ৫ নম্বর বক্তব্যগুলো সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe Teil 1 Golden Trick: Distinguish between "absagen" (cancel) and "verschieben" (reschedule), and carefully check prepositions of time like "vor dem Essen" (before eating) vs. "nach dem Essen" (after eating)!',
      bn: 'গ্যেটে Teil 1 গোল্ডেন ট্রিক: "absagen" (বাতিল করা) বনাম "verschieben" (তারিখ পরিবর্তন করা) আলাদাভাবে চিনুন এবং ওষুধ খাওয়ার সময় "vor dem Essen" (খাবারের আগে) নাকি "nach dem Essen" (খাবারের পরে) তা ভালোভাবে যাচাই করুন!'
    },
    passage:
      '[Text 1] Sehr geehrte Frau Dr. Hoffmann, ich habe am Dienstag um 10:30 Uhr einen Termin bei Ihnen. Leider habe ich seit gestern hohes Fieber und starke Halsschmerzen und kann nicht aus dem Haus gehen. Können wir den Termin bitte auf nächste Woche Montag vormittags verschieben? Am Montag arbeite ich nicht und habe den ganzen Vormittag Zeit. Vielen Dank für Ihr Verständnis! Mit freundlichen Grüßen, Kemal Aydin\n\n[Text 2] Liebe Oma, ich war heute Nachmittag für dich in der Arztpraxis und habe dein neues Rezept abgeholt. Die Ärztin sagt, du sollst die blauen Tabletten zweimal täglich nehmen – morgens und abends nach dem Essen. Die Tropfen gegen den Husten brauchst du nur vor dem Schlafengehen. Ich bringe dir die Medikamente heute Abend um 18:30 Uhr vorbei und kaufe auch gleich frisches Brot mit. Alles Liebe, Laura',
    questions: [
      {
        id: 'a1-l3-q1',
        prompt: {
          en: '1. Kemal wants to cancel his appointment completely because he has a fever.',
          bn: '১. জ্বর থাকার কারণে কেমাল তার অ্যাপয়েন্টমেন্টটি পুরোপুরি বাতিল করতে চায়।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'cancel completely / পুরোপুরি বাতিল',
        synonym: 'verschieben (পিছানো/বদলানো) vs. absagen (বাতিল করা)',
        evidence: 'Können wir den Termin bitte auf nächste Woche Montag vormittags verschieben?',
        evidenceSnippet: 'Können wir den Termin bitte auf nächste Woche Montag vormittags verschieben?',
        distractorTrap: {
          en: 'Exam Trap: He cannot come on Tuesday because of his fever, so students assume he is canceling. Look at the verb at the end: "verschieben" means to move/reschedule to another day, not cancel!',
          bn: 'পরীক্ষার ফাঁদ: জ্বরের কারণে সে মঙ্গলবার আসতে পারবে না—এটা পড়ে অনেকেই ভাবেন অ্যাপয়েন্টমেন্ট বাতিল হচ্ছে। কিন্তু শেষে লেখা আছে "verschieben" অর্থাৎ আগামী সোমবারে সময় বদল করতে চায়!'
        },
        xrayEn: 'Kemal asks to reschedule the appointment to next Monday morning, not cancel it completely.',
        xrayBn: 'কেমাল অ্যাপয়েন্টমেন্ট বাতিল করছে না, বরং আগামী সোমবার সকালে পরিবর্তন করতে চাচ্ছে। তাই উত্তর Falsch।'
      },
      {
        id: 'a1-l3-q2',
        prompt: {
          en: '2. Next Monday morning, Kemal is free because he does not have to work.',
          bn: '২. আগামী সোমবার সকালে কেমাল ফ্রি আছে কারণ তখন তার কোনো কাজ নেই।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'Monday morning free / সোমবার সকালে ফ্রি',
        synonym: 'arbeite ich nicht + den ganzen Vormittag Zeit = is free',
        evidence: 'Am Montag arbeite ich nicht und habe den ganzen Vormittag Zeit.',
        evidenceSnippet: 'Am Montag arbeite ich nicht und habe den ganzen Vormittag Zeit.',
        distractorTrap: {
          en: 'Exam Trap: Notice "den ganzen Vormittag Zeit" (time all morning) combined with "arbeite ich nicht" (I don’t work).',
          bn: 'পরীক্ষার ফাঁদ: টেক্সটে সরাসরি "frei" শব্দটি না থাকলেও "arbeite ich nicht" এবং "den ganzen Vormittag Zeit" দিয়ে একই অর্থ বোঝানো হয়েছে।'
        },
        xrayEn: 'Kemal clearly writes that he does not work on Monday and has time all morning.',
        xrayBn: 'কেমাল লিখেছে যে সোমবার সে কাজ করে না এবং পুরো সকালটাই তার হাতে সময় আছে। তাই বক্তব্যটি সঠিক (Richtig)।'
      },
      {
        id: 'a1-l3-q3',
        prompt: {
          en: '3. Grandma went to the doctor’s office herself today to pick up her prescription.',
          bn: '৩. দাদি আজ নিজেই ডাক্তারের চেম্বারে গিয়ে তার প্রেসক্রিপশন নিয়ে এসেছেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'went herself / নিজেই গিয়েছিলেন',
        synonym: 'ich war für dich (আমি তোমার জন্য গিয়েছিলাম) vs. Oma selbst (দাদি নিজে)',
        evidence: 'ich war heute Nachmittag für dich in der Arztpraxis und habe dein neues Rezept abgeholt.',
        evidenceSnippet: 'ich war heute Nachmittag für dich in der Arztpraxis und habe dein neues Rezept abgeholt.',
        distractorTrap: {
          en: 'Exam Trap: Who is "ich"? Laura is writing to her grandma ("Liebe Oma"), so "ich war für dich in der Arztpraxis" means Laura went on Grandma’s behalf!',
          bn: 'পরীক্ষার ফাঁদ: চিঠিটি লিখেছে লরা তার দাদির উদ্দেশ্যে। তাই "ich war für dich in der Arztpraxis" মানে লরা নিজে গিয়ে দাদির জন্য প্রেসক্রিপশন এনেছে, দাদি যাননি!'
        },
        xrayEn: 'Laura went to the clinic for her grandma ("für dich") and picked up the prescription.',
        xrayBn: 'দাদি নিজে যাননি, বরং লরা দাদির হয়ে ("für dich") চেম্বার থেকে প্রেসক্রিপশন এনেছে। তাই উত্তর Falsch।'
      },
      {
        id: 'a1-l3-q4',
        prompt: {
          en: '4. Grandma should take the blue tablets before breakfast and before dinner.',
          bn: '৪. দাদির উচিত সকালের নাশতা এবং রাতের খাবারের আগে নীল ট্যাবলেটগুলো খাওয়া।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'before meals / খাবারের আগে',
        synonym: 'nach dem Essen (খাবারের পরে) vs. vor dem Essen (খাবারের আগে)',
        evidence: 'du sollst die blauen Tabletten zweimal täglich nehmen – morgens und abends nach dem Essen.',
        evidenceSnippet: 'du sollst die blauen Tabletten zweimal täglich nehmen – morgens und abends nach dem Essen.',
        distractorTrap: {
          en: 'Exam Trap: "vor dem Schlafengehen" (before sleeping) is in the next sentence for cough drops! The blue tablets must be taken "nach dem Essen" (AFTER eating).',
          bn: 'পরীক্ষার ফাঁদ: পরের বাক্যে কাশির ড্রপের জন্য "vor dem" (আগে) শব্দটি আছে! কিন্তু নীল ট্যাবলেট খেতে হবে "nach dem Essen" (খাবারের পরে), আগে নয়।'
        },
        xrayEn: 'The doctor says Grandma should take the blue tablets after meals ("nach dem Essen"), not before.',
        xrayBn: 'নীল ট্যাবলেটগুলো সকাল ও সন্ধ্যায় খাবারের পরে ("nach dem Essen") খেতে বলা হয়েছে, আগে নয়। তাই উত্তর Falsch।'
      },
      {
        id: 'a1-l3-q5',
        prompt: {
          en: '5. Laura is coming to see her grandma tonight with the medicine and bread.',
          bn: '৫. লরা আজ রাতে ওষুধ এবং রুটি নিয়ে তার দাদির সাথে দেখা করতে আসছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'tonight with medicine and bread / আজ রাতে ওষুধ ও রুটি নিয়ে',
        synonym: 'heute Abend vorbeibringen + Medikamente + Brot',
        evidence: 'Ich bringe dir die Medikamente heute Abend um 18:30 Uhr vorbei und kaufe auch gleich frisches Brot mit.',
        evidenceSnippet: 'Ich bringe dir die Medikamente heute Abend um 18:30 Uhr vorbei und kaufe auch gleich frisches Brot mit.',
        distractorTrap: {
          en: 'Exam Trap: Look at the separable verb "vorbeibringen" (bring ... vorbei), meaning to drop by and deliver something.',
          bn: 'পরীক্ষার ফাঁদ: এখানে বিচ্ছিন্নযোগ্য ক্রিয়া "vorbei|bringen" (বাড়িতে পৌঁছে দিয়ে আসা) ব্যবহার করা হয়েছে।'
        },
        xrayEn: 'Laura writes that she will bring the medicine and fresh bread tonight at 18:30.',
        xrayBn: 'লরা আজ সন্ধ্যা ৬:৩০টায় ওষুধ ও তাজা রুটি নিয়ে দাদির কাছে আসবে। তাই বক্তব্যটি সঠিক (Richtig)।'
      }
    ],
    glossary: {
      halsschmerzen: { word: 'Halsschmerzen', meaningEn: 'sore throat', meaningBn: 'গলা ব্যথা', article: 'die', pluralOrForms: 'nur Plural' },
      rezept: { word: 'Rezept', meaningEn: 'medical prescription', meaningBn: 'ডাক্তারের প্রেসক্রিপশন', article: 'das', pluralOrForms: 'die Rezepte' },
      tablette: { word: 'Tablette', meaningEn: 'tablet / pill', meaningBn: 'ট্যাবলেট / বড়ি', article: 'die', pluralOrForms: 'die Tabletten' },
      tropfen: { word: 'Tropfen', meaningEn: 'drops (medicine)', meaningBn: 'ওষুধের ড্রপ / ফোঁটা', article: 'der', pluralOrForms: 'die Tropfen' },
      husten: { word: 'Husten', meaningEn: 'cough', meaningBn: 'কাশি', article: 'der', pluralOrForms: 'ohne Plural' },
      schlafengehen: { word: 'Schlafengehen', meaningEn: 'going to sleep / bedtime', meaningBn: 'ঘুমাতে যাওয়া', article: 'das', pluralOrForms: 'ohne Plural' },
      medikament: { word: 'Medikament', meaningEn: 'medicine / medication', meaningBn: 'ওষুধ', article: 'das', pluralOrForms: 'die Medikamente' },
      vorbeibringen: { word: 'vorbeibringen', meaningEn: 'to drop off / bring by', meaningBn: 'বাসায় গিয়ে দিয়ে আসা', pluralOrForms: 'bringt vorbei · brachte vorbei · hat vorbeigebracht' }
    }
  },
  {
    id: 'lesen-a1-l3-teil2',
    part: 2,
    level: 'A1',
    title: 'A1 Lektion 03 · Teil 2: Arztpraxen & Gesundheitsportale',
    titleBn: 'A1 লেসন ০৩ · অংশ ২: ডাক্তার ও স্বাস্থ্যসেবা ওয়েবসাইট বাছাই',
    instruction: {
      en: 'Teil 2: Read each situation (6–10) and choose which website (a or b) fits best.',
      bn: 'Teil 2: ৬ থেকে ১০ নম্বর পরিস্থিতিগুলো পড়ুন এবং প্রতিটি পরিস্থিতির জন্য কোন ওয়েবসাইটটি (a নাকি b) সঠিক তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe Teil 2 Golden Trick: In medical ads, check insurance type ("gesetzliche Kasse" vs. "nur Privatpatienten"), weekend emergency hours ("Notdienst am Samstag"), and exact delivery costs!',
      bn: 'গ্যেটে Teil 2 গোল্ডেন ট্রিক: স্বাস্থ্যসেবার বিজ্ঞাপনে বীমার ধরন ("alle Kassen / gesetzlich" বনাম "nur Privatpatienten"), শনিবারের ইমার্জেন্সি ("Notdienst") এবং ডেলিভারি চার্জ ভালোভাবে মিলিয়ে দেখুন!'
    },
    passage:
      '[Aufgabe 6]\n(a) www.zahnarzt-notdienst-koeln.de: Zahnarztpraxis am Hauptbahnhof – Notdienst auch am Samstag und Sonntag von 09:00 bis 20:00 Uhr! Wir sprechen Deutsch, Englisch und Türkisch.\n(b) www.zahnklinik-rhein.de: Moderne Zahnmedizin! Sprechstunde Montag bis Freitag von 08:00 bis 19:00 Uhr. Fremdsprachen: Englisch und Französisch.\n\n[Aufgabe 7]\n(a) www.privatpraxis-mitte.de: Schnelle Online-Terminbuchung rund um die Uhr! Behandlung nur für Privatpatienten (keine gesetzliche Kasse).\n(b) www.hausarzt-online-termin.de: Praxis für Allgemeinmedizin. Alle Kassen (gesetzlich und privat)! Buchen Sie Ihren Termin einfach online in 2 Minuten.\n\n[Aufgabe 8]\n(a) www.sonnen-apotheke24.de: Medikamente online bestellen! Kostenlose Lieferung nach Hause am selben Tag bei Bestellung bis 16:00 Uhr.\n(b) www.stadt-apotheke-express.de: Große Auswahl an Medikamenten! Abholung vor Ort in unserer Filiale oder Lieferung für 4,90 Euro am nächsten Tag.\n\n[Aufgabe 9]\n(a) www.fit-und-gesund-gym.de: Intensives Krafttraining am Abend (19:00–21:00 Uhr) für junge Sportler.\n(b) www.physio-aktiv-praxis.de: Rückengymnastik mit Physiotherapeuten – sanfte Übungen gegen Rückenschmerzen. Jeden Dienstag und Donnerstag von 09:30 bis 10:30 Uhr.\n\n[Aufgabe 10]\n(a) www.hautarzt-am-park.de: Praxis für Hautkrankheiten und Allergien (15 Minuten vom Bahnhof). Öffnungszeiten: Montag bis Freitag 08:00 bis 16:00 Uhr.\n(b) www.derma-zentrum-bahnhof.de: Facharzt für Hautmedizin & Allergietests direkt am Bahnhof! Donnerstags lange Sprechstunde bis 19:30 Uhr.',
    questions: [
      {
        id: 'a1-l3-q6',
        prompt: {
          en: '6. It is Saturday afternoon, you have severe toothache, and you need an English-speaking dentist.',
          bn: '৬. আজ শনিবার বিকেল, আপনার তীব্র দাঁতের ব্যথা হয়েছে এবং ইংরেজি জানা দাঁতের ডাক্তার প্রয়োজন।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'Saturday + English dentist / শনিবার + ইংরেজি ডেন্টিস্ট',
        synonym: 'Notdienst auch am Samstag + Englisch vs. Montag bis Freitag',
        evidence: 'Zahnarztpraxis am Hauptbahnhof – Notdienst auch am Samstag und Sonntag von 09:00 bis 20:00 Uhr! Wir sprechen Deutsch, Englisch und Türkisch.',
        evidenceSnippet: 'Zahnarztpraxis am Hauptbahnhof – Notdienst auch am Samstag und Sonntag von 09:00 bis 20:00 Uhr! Wir sprechen Deutsch, Englisch und Türkisch.',
        distractorTrap: {
          en: 'Exam Trap: Option (b) also lists English, but its hours are Monday to Friday only—closed on Saturday!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-তেও ইংরেজি ভাষার কথা আছে, কিন্তু সেটি শুধু সোম থেকে শুক্রবার খোলা—শনিবারে বন্ধ!'
        },
        xrayEn: 'Website (a) provides weekend emergency dental care on Saturday and speaks English.',
        xrayBn: 'ওয়েবসাইট (a)-তে শনি ও রবিবারের জরুরি সেবা (Notdienst) এবং ইংরেজি বলার সুবিধা দুটিই আছে।'
      },
      {
        id: 'a1-l3-q7',
        prompt: {
          en: '7. You have public health insurance (gesetzliche Kasse) and want to book a doctor’s appointment online.',
          bn: '৭. আপনার সরকারি স্বাস্থ্য বীমা (gesetzliche Kasse) আছে এবং আপনি অনলাইনে ডাক্তারের অ্যাপয়েন্টমেন্ট বুক করতে চান।'
        },
        choices: ['a', 'b'],
        answer: 'b',
        keyword: 'public insurance + online booking / সরকারি বীমা + অনলাইন বুকিং',
        synonym: 'Alle Kassen (gesetzlich und privat) vs. keine gesetzliche Kasse',
        evidence: 'Praxis für Allgemeinmedizin. Alle Kassen (gesetzlich und privat)! Buchen Sie Ihren Termin einfach online in 2 Minuten.',
        evidenceSnippet: 'Praxis für Allgemeinmedizin. Alle Kassen (gesetzlich und privat)! Buchen Sie Ihren Termin einfach online in 2 Minuten.',
        distractorTrap: {
          en: 'Exam Trap: Option (a) highlights "Schnelle Online-Terminbuchung" first, but in parentheses says "keine gesetzliche Kasse" (no public health insurance)!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (a)-তে দ্রুত অনলাইন বুকিংয়ের কথা থাকলেও ব্র্যাকেটে লেখা আছে "keine gesetzliche Kasse" (সরকারি বীমা গ্রহণ করা হয় না)!'
        },
        xrayEn: 'Website (b) accepts public insurance ("gesetzlich") and offers online booking in 2 minutes.',
        xrayBn: 'ওয়েবসাইট (b)-তে সরকারি বীমা (gesetzlich) গ্রহণ করা হয় এবং অনলাইনে বুকিং করা যায়।'
      },
      {
        id: 'a1-l3-q8',
        prompt: {
          en: '8. It is 2:00 p.m. You need medicine delivered to your home today for free.',
          bn: '৮. এখন দুপুর ২টা বাজে। আপনি আজকেই বিনামূল্যে বাসায় ওষুধ ডেলিভারি পেতে চান।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'today + free home delivery / আজকে + ফ্রি হোম ডেলিভারি',
        synonym: 'Kostenlose Lieferung am selben Tag vs. 4,90 Euro am nächsten Tag',
        evidence: 'Medikamente online bestellen! Kostenlose Lieferung nach Hause am selben Tag bei Bestellung bis 16:00 Uhr.',
        evidenceSnippet: 'Medikamente online bestellen! Kostenlose Lieferung nach Hause am selben Tag bei Bestellung bis 16:00 Uhr.',
        distractorTrap: {
          en: 'Exam Trap: Option (b) delivers too, but it costs 4.90 Euro and arrives the next day ("am nächsten Tag"), not today!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-তেও ডেলিভারি আছে, তবে তার জন্য ৪.৯০ ইউরো লাগে এবং পরের দিন ("am nächsten Tag") পৌঁছায়!'
        },
        xrayEn: 'Website (a) delivers free ("Kostenlose Lieferung") on the same day if ordered before 16:00 (2:00 p.m. is before 16:00).',
        xrayBn: 'ওয়েবসাইট (a)-তে বিকেল ৪টার আগে অর্ডার করলে ওই দিনই বিনামূল্যে ("Kostenlose Lieferung") ডেলিভারি পাওয়া যায়।'
      },
      {
        id: 'a1-l3-q9',
        prompt: {
          en: '9. You have back pain and want a gentle morning exercise course with a physiotherapist.',
          bn: '৯. আপনার কোমরে ব্যথা এবং আপনি সকালে একজন ফিজিওথেরাপিস্টের সাথে হালকা ব্যায়ামের কোর্স করতে চান।'
        },
        choices: ['a', 'b'],
        answer: 'b',
        keyword: 'back pain + morning + physiotherapist / কোমর ব্যথা + সকাল + ফিজিওথেরাপিস্ট',
        synonym: 'Rückengymnastik + 09:30 bis 10:30 Uhr vs. Intensives Krafttraining am Abend',
        evidence: 'Rückengymnastik mit Physiotherapeuten – sanfte Übungen gegen Rückenschmerzen. Jeden Dienstag und Donnerstag von 09:30 bis 10:30 Uhr.',
        evidenceSnippet: 'Rückengymnastik mit Physiotherapeuten – sanfte Übungen gegen Rückenschmerzen. Jeden Dienstag und Donnerstag von 09:30 bis 10:30 Uhr.',
        distractorTrap: {
          en: 'Exam Trap: Option (a) is an intensive evening workout for young athletes—the opposite of gentle morning therapy for back pain!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (a)-তে সন্ধ্যায় ভারী ব্যায়ামের (Intensives Krafttraining) কথা বলা হয়েছে, যা কোমর ব্যথার হালকা কোর্সের বিপরীত।'
        },
        xrayEn: 'Website (b) offers gentle back exercises with physiotherapists in the morning (09:30–10:30).',
        xrayBn: 'ওয়েবসাইট (b)-তে সকালে ফিজিওথেরাপিস্টের তত্ত্বাবধানে কোমরের হালকা ব্যায়ামের কোর্স রয়েছে।'
      },
      {
        id: 'a1-l3-q10',
        prompt: {
          en: '10. You need an allergy test at a skin doctor near the train station on Thursday at 6:30 p.m.',
          bn: '১০. বৃহস্পতিবার সন্ধ্যা ৬:৩০টায় রেলস্টেশনের কাছে একজন চর্মরোগ বিশেষজ্ঞের কাছে আপনার অ্যালার্জি টেস্ট করাতে হবে।'
        },
        choices: ['a', 'b'],
        answer: 'b',
        keyword: 'train station + Thursday 6:30 p.m. / রেলস্টেশন + বৃহস্পতিবার সন্ধ্যা ৬:৩০টা',
        synonym: 'direkt am Bahnhof + Donnerstags bis 19:30 Uhr vs. 08:00 bis 16:00 Uhr',
        evidence: 'Facharzt für Hautmedizin & Allergietests direkt am Bahnhof! Donnerstags lange Sprechstunde bis 19:30 Uhr.',
        evidenceSnippet: 'Facharzt für Hautmedizin & Allergietests direkt am Bahnhof! Donnerstags lange Sprechstunde bis 19:30 Uhr.',
        distractorTrap: {
          en: 'Exam Trap: Option (a) also treats allergies, but it closes at 16:00 (4:00 p.m.)—long before 6:30 p.m.!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (a)-তেও অ্যালার্জির চিকিৎসা আছে, কিন্তু সেটি বিকেল ১৬:০০ (৪টা)-এ বন্ধ হয়ে যায়, সন্ধ্যা ৬:৩০-এ খোলা থাকে না!'
        },
        xrayEn: 'Website (b) is directly at the train station, does allergy tests, and is open until 19:30 on Thursdays.',
        xrayBn: 'ওয়েবসাইট (b) সরাসরি স্টেশনের পাশে অবস্থিত, অ্যালার্জি টেস্ট করে এবং বৃহস্পতিবার সন্ধ্যা ৭:৩০টা পর্যন্ত খোলা থাকে।'
      }
    ],
    glossary: {
      notdienst: { word: 'Notdienst', meaningEn: 'emergency service', meaningBn: 'জরুরি সেবা', article: 'der', pluralOrForms: 'die Notdienste' },
      privatpatient: { word: 'Privatpatient', meaningEn: 'private health insurance patient', meaningBn: 'বেসরকারি বীমাধারী রোগী', article: 'der', pluralOrForms: 'die Privatpatienten' },
      kasse: { word: 'Kasse (Krankenkasse)', meaningEn: 'health insurance fund', meaningBn: 'স্বাস্থ্য বীমা সংস্থা', article: 'die', pluralOrForms: 'die Kassen' },
      filiale: { word: 'Filiale', meaningEn: 'branch (of a store)', meaningBn: 'শাখা / ব্রাঞ্চ', article: 'die', pluralOrForms: 'die Filialen' },
      rueckenschmerzen: { word: 'Rückenschmerzen', meaningEn: 'back pain', meaningBn: 'পিঠ বা কোমর ব্যথা', article: 'die', pluralOrForms: 'nur Plural' },
      uebung: { word: 'Übung', meaningEn: 'exercise / practice', meaningBn: 'ব্যায়াম / অনুশীলন', article: 'die', pluralOrForms: 'die Übungen' },
      hautarzt: { word: 'Hautarzt', meaningEn: 'dermatologist / skin doctor', meaningBn: 'চর্মরোগ বিশেষজ্ঞ', article: 'der', pluralOrForms: 'die Hautärzte' },
      sprechstunde: { word: 'Sprechstunde', meaningEn: 'consultation hours', meaningBn: 'রোগী দেখার নির্ধারিত সময়', article: 'die', pluralOrForms: 'die Sprechstunden' }
    }
  },
  {
    id: 'lesen-a1-l3-teil3',
    part: 3,
    level: 'A1',
    title: 'A1 Lektion 03 · Teil 3: Apotheke, Klinik & Wartezimmer',
    titleBn: 'A1 লেসন ০৩ · অংশ ৩: ফার্মেসি ও হাসপাতালের নোটিশবোর্ড',
    instruction: {
      en: 'Teil 3: Read the five health-related signs and notices (11–15) and decide if each statement is Richtig (True) or Falsch (False).',
      bn: 'Teil 3: ১১ থেকে ১৫ নম্বর পর্যন্ত ফার্মেসি ও ক্লিনিকের পাঁচটি নোটিশ পড়ুন এবং প্রতিটি বক্তব্য সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe Teil 3 Golden Trick: Watch out for expressions like "außer Betrieb" (out of order), "vertritt uns" (covers/substitutes for us), and "maximal" (maximum limit) in hospital/pharmacy signs.',
      bn: 'গ্যেটে Teil 3 গোল্ডেন ট্রিক: হাসপাতাল বা ফার্মেসির নোটিশে "außer Betrieb" (নষ্ট/বন্ধ), "vertritt uns" (আমাদের পরিবর্তে দায়িত্ব পালন করেন) এবং "maximal" (সর্বোচ্চ সীমা) শব্দগুলো ভালো করে চিনে নিন।'
    },
    passage:
      '[Hinweis 11 – Apotheken-Schaufenster]\nRosen-Apotheke – Öffnungszeiten: Montag bis Freitag 08:30–18:30 Uhr, Samstag 09:00–13:00 Uhr. Heute ist Mittwoch: Unser Notdienst ist ab 18:30 Uhr die ganze Nacht für Sie geöffnet!\n\n[Hinweis 12 – Eingang Krankenhaus]\nWICHTIGE INFORMATION: Besuchszeiten auf allen Stationen täglich von 14:00 bis 19:00 Uhr. Bitte maximal 2 Besucher gleichzeitig pro Patient. Blumen sind auf der Intensivstation verboten.\n\n[Hinweis 13 – Wartezimmer Arztpraxis]\nLiebe Patientinnen und Patienten! Bitte sprechen Sie im Wartezimmer leise und telefonieren Sie nicht. Wenn Sie Fieber oder Husten haben, tragen Sie bitte eine medizinische Maske.\n\n[Hinweis 14 – Zahnarztpraxis Aushang]\nUrlaubshinweis: Unsere Praxis bleibt vom 02. bis 13. Oktober geschlossen. In dringenden Fällen vertritt uns Dr. Thomas Klein, Marktplatz 5, Tel. 040-778899.\n\n[Hinweis 15 – Gesundheitszentrum]\nAchtung: Der Aufzug zur Physiotherapie (2. Etage) ist heute wegen Wartung außer Betrieb. Bitte benutzen Sie die Treppe. Wir danken für Ihr Verständnis!',
    questions: [
      {
        id: 'a1-l3-q11',
        prompt: {
          en: '11. On Saturday afternoon at 3:00 p.m., the Rosen-Apotheke is open for normal shopping.',
          bn: '১১. শনিবার বিকেল ৩টায় রোজেন-অ্যাপোথেকে (ফার্মেসি) সাধারণ কেনাকাটার জন্য খোলা থাকে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'Saturday afternoon at 3 p.m. / শনিবার বিকেল ৩টা',
        synonym: 'Samstag 09:00–13:00 Uhr (১টায় বন্ধ) vs. 15:00 Uhr (৩টা)',
        evidence: 'Samstag 09:00–13:00 Uhr.',
        evidenceSnippet: 'Samstag 09:00–13:00 Uhr.',
        distractorTrap: {
          en: 'Exam Trap: The sign mentions "Notdienst die ganze Nacht" at the end—but that applies ONLY to today (Wednesday)! On Saturday, normal hours end at 13:00 (1:00 p.m.).',
          bn: 'পরীক্ষার ফাঁদ: নোটিশের শেষে সারারাত জরুরি সেবার ("Notdienst") কথা থাকলেও সেটি শুধু আজকের (বুধবার) জন্য! শনিবারে ফার্মেসি দুপুর ১টায় (১৩:০০) বন্ধ হয়ে যায়।'
        },
        xrayEn: 'On Saturdays, the pharmacy is open only from 09:00 to 13:00, so it is closed at 3:00 p.m.',
        xrayBn: 'শনিবারে ফার্মেসি শুধু সকাল ৯টা থেকে দুপুর ১টা পর্যন্ত খোলা থাকে, বিকেল ৩টায় বন্ধ। তাই উত্তর Falsch।'
      },
      {
        id: 'a1-l3-q12',
        prompt: {
          en: '12. Three friends can visit a patient in the hospital room at the same time.',
          bn: '১২. তিনজন বন্ধু একসাথে একই সময়ে হাসপাতালের রুমে একজন রোগীকে দেখতে যেতে পারবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'Three friends at the same time / তিনজন বন্ধু একসাথে',
        synonym: 'maximal 2 Besucher gleichzeitig (সর্বোচ্চ ২ জন) vs. drei Freunde (৩ জন)',
        evidence: 'Bitte maximal 2 Besucher gleichzeitig pro Patient.',
        evidenceSnippet: 'Bitte maximal 2 Besucher gleichzeitig pro Patient.',
        distractorTrap: {
          en: 'Exam Trap: Watch the word "gleichzeitig" (at the same time) paired with "maximal 2 Besucher" (maximum 2 visitors). Three people cannot enter together.',
          bn: 'পরীক্ষার ফাঁদ: নোটিশে "maximal 2 Besucher gleichzeitig" (একসাথে সর্বোচ্চ ২ জন দর্শনার্থী) লেখা আছে। তাই ৩ জন একসাথে যেতে পারবেন না।'
        },
        xrayEn: 'Hospital rules allow a maximum of 2 visitors at the same time per patient, not three.',
        xrayBn: 'প্রতি রোগীর জন্য একসাথে সর্বোচ্চ ২ জন দর্শনার্থীর অনুমতি আছে, ৩ জনের নয়। তাই বক্তব্যটি ভুল (Falsch)।'
      },
      {
        id: 'a1-l3-q13',
        prompt: {
          en: '13. Patients who have a cough must wear a medical mask in the waiting room.',
          bn: '১৩. যেসব রোগীর কাশি আছে, তাদের ওয়েটিং রুমে অবশ্যই মেডিকেল মাস্ক পরতে হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'cough + wear mask / কাশি + মাস্ক পরা',
        synonym: 'Fieber oder Husten haben -> medizinische Maske tragen',
        evidence: 'Wenn Sie Fieber oder Husten haben, tragen Sie bitte eine medizinische Maske.',
        evidenceSnippet: 'Wenn Sie Fieber oder Husten haben, tragen Sie bitte eine medizinische Maske.',
        distractorTrap: {
          en: 'Exam Trap: Notice "Fieber oder Husten" (fever OR cough). You don’t need to have both; having just a cough already requires a mask.',
          bn: 'পরীক্ষার ফাঁদ: এখানে "Fieber oder Husten" (জ্বর অথবা কাশি) বলা হয়েছে—অর্থাৎ শুধু কাশি থাকলেও মাস্ক পরা বাধ্যতামূলক।'
        },
        xrayEn: 'The waiting room notice asks anyone with a fever or cough to wear a medical mask.',
        xrayBn: 'ওয়েটিং রুমের নোটিশ অনুযায়ী জ্বর বা কাশি থাকলে মেডিকেল মাস্ক পরতে হবে। তাই বক্তব্যটি সঠিক (Richtig)।'
      },
      {
        id: 'a1-l3-q14',
        prompt: {
          en: '14. If someone has urgent tooth pain on October 6, they can go to Dr. Thomas Klein.',
          bn: '১৪. ৬ই অক্টোবর কারো জরুরি দাঁতের ব্যথা হলে তিনি ড. থমাস ক্লাইনের কাছে যেতে পারবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'October 6 + urgent / ৬ই অক্টোবর + জরুরি',
        synonym: 'vom 02. bis 13. Oktober geschlossen + in dringenden Fällen vertritt Dr. Klein',
        evidence: 'Unsere Praxis bleibt vom 02. bis 13. Oktober geschlossen. In dringenden Fällen vertritt uns Dr. Thomas Klein, Marktplatz 5, Tel. 040-778899.',
        evidenceSnippet: 'Unsere Praxis bleibt vom 02. bis 13. Oktober geschlossen. In dringenden Fällen vertritt uns Dr. Thomas Klein, Marktplatz 5, Tel. 040-778899.',
        distractorTrap: {
          en: 'Exam Trap: You must check whether October 6 falls inside the holiday dates (02.–13. October) and know the verb "vertreten" (to substitute/cover for someone).',
          bn: 'পরীক্ষার ফাঁদ: ৬ই অক্টোবর ২ থেকে ১৩ অক্টোবরের ছুটির ভেতরে পড়ে এবং "vertritt uns" মানে ছুটির সময় ড. ক্লাইন জরুরি রোগীদের চিকিৎসা করবেন।'
        },
        xrayEn: 'October 6 falls during the clinic’s vacation (Oct 2–13), and Dr. Thomas Klein covers urgent cases.',
        xrayBn: '৬ই অক্টোবর ছুটির সময়কালের (২–১৩ অক্টোবর) মধ্যে পড়ে, আর জরুরি ক্ষেত্রে ড. থমাস ক্লাইন দায়িত্বে আছেন। তাই উত্তর Richtig।'
      },
      {
        id: 'a1-l3-q15',
        prompt: {
          en: '15. Today patients can take the elevator to go to physiotherapy on the second floor.',
          bn: '১৫. আজ রোগীরা দোতলায় ফিজিওথেরাপি বিভাগে যাওয়ার জন্য লিফট ব্যবহার করতে পারবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'take the elevator today / আজ লিফট ব্যবহার',
        synonym: 'außer Betrieb (নষ্ট/অচল) + Treppe benutzen vs. Aufzug nehmen',
        evidence: 'Der Aufzug zur Physiotherapie (2. Etage) ist heute wegen Wartung außer Betrieb. Bitte benutzen Sie die Treppe.',
        evidenceSnippet: 'Der Aufzug zur Physiotherapie (2. Etage) ist heute wegen Wartung außer Betrieb. Bitte benutzen Sie die Treppe.',
        distractorTrap: {
          en: 'Exam Trap: "außer Betrieb" is one of the most frequent Goethe A1 Teil 3 expressions—it means "out of order / not working"!',
          bn: 'পরীক্ষার ফাঁদ: "außer Betrieb" গ্যেটে A1 পরীক্ষার অত্যন্ত গুরুত্বপূর্ণ একটি শব্দগুচ্ছ—এর অর্থ যন্ত্রটি নষ্ট বা বন্ধ আছে; তাই সিঁড়ি (Treppe) ব্যবহার করতে হবে।'
        },
        xrayEn: 'The elevator is out of service today due to maintenance ("außer Betrieb"), so patients must use the stairs.',
        xrayBn: 'রক্ষণাবেক্ষণের কারণে আজ লিফটটি অচল ("außer Betrieb") আছে এবং সিঁড়ি ব্যবহার করতে বলা হয়েছে। তাই উত্তর Falsch।'
      }
    ],
    glossary: {
      schaufenster: { word: 'Schaufenster', meaningEn: 'shop window', meaningBn: 'দোকানের সামনের কাঁচের জানালা', article: 'das', pluralOrForms: 'die Schaufenster' },
      station: { word: 'Station', meaningEn: 'hospital ward', meaningBn: 'হাসপাতালের ওয়ার্ড', article: 'die', pluralOrForms: 'die Stationen' },
      wartezimmer: { word: 'Wartezimmer', meaningEn: 'waiting room', meaningBn: 'অপেক্ষাকক্ষ / ওয়েটিং রুম', article: 'das', pluralOrForms: 'die Wartezimmer' },
      dringend: { word: 'dringend', meaningEn: 'urgent', meaningBn: 'জরুরি' },
      vertreten: { word: 'vertreten', meaningEn: 'to substitute / fill in for', meaningBn: 'কারো পরিবর্তে দায়িত্ব পালন করা', pluralOrForms: 'vertritt · vertrat · hat vertreten' },
      etage: { word: 'Etage', meaningEn: 'floor / level', meaningBn: 'তলা / ফ্লোর', article: 'die', pluralOrForms: 'die Etagen' },
      wartung: { word: 'Wartung', meaningEn: 'maintenance', meaningBn: 'রক্ষণাবেক্ষণ / মেরামত', article: 'die', pluralOrForms: 'die Wartungen' },
      betrieb: { word: 'außer Betrieb', meaningEn: 'out of order / not working', meaningBn: 'অচল / বন্ধ অবস্থায় থাকা' }
    }
  }
]