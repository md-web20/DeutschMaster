import type { ReadingExercise } from '../../../../types/modules'

export const lesenA1Lesson2: ReadingExercise[] = [
  {
    id: 'lesen-a1-l2-teil1',
    part: 1,
    level: 'A1',
    title: 'A1 Lektion 02 · Teil 1: Briefe & E-Mails (Arbeit & Beruf)',
    titleBn: 'A1 লেসন ০২ · অংশ ১: অফিসের মেসেজ ও ছুটির ইমেইল (কাজ ও পেশা)',
    instruction: {
      en: 'Teil 1: Read the two work emails carefully and decide if statements 1–5 are Richtig (True) or Falsch (False).',
      bn: 'Teil 1: অফিসের দুটি ইমেইল মনোযোগ দিয়ে পড়ুন এবং ১ থেকে ৫ নম্বর বক্তব্যগুলো সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe Teil 1 Golden Trick: Watch possessive pronouns like "meinem" (my) vs. "Ihrem" (your) and carefully distinguish between sick-leave dates, rescheduled appointment dates, and return-to-work dates!',
      bn: 'গ্যেটে Teil 1 গোল্ডেন ট্রিক: "meinem" (আমার) বনাম "Ihrem" (আপনার)-এর মতো সর্বনামগুলোর দিকে খেয়াল রাখুন। এছাড়া অসুস্থতার ছুটির শেষ দিন, মিটিং পরিবর্তনের তারিখ ও অফিসে ফেরার দিন আলাদাভাবে চিহ্নিত করুন!'
    },
    passage:
      '[Text 1] Hallo Frau Becker, ich bin heute leider mit Fieber im Bett und kann nicht ins Büro kommen. Mein Arzt hat mich bis Mittwoch krankgeschrieben. Können Sie bitte den Termin mit Herrn Klein heute um 11:00 Uhr auf Freitag verschieben? Die wichtigen Dokumente für das Projekt liegen schon auf meinem Schreibtisch. Am Donnerstag bin ich hoffentlich wieder fit. Vielen Dank und liebe Grüße, Jan Weber\n\n[Text 2] Liebe Kolleginnen und Kollegen, mein Antrag auf Urlaub wurde genehmigt! Ich habe vom 10. bis zum 21. August frei und fliege mit meiner Familie nach Italien. In dieser Zeit übernimmt meine Kollegin Sarah Schulz (Zimmer 204, Telefon 452) alle meine Kunden. Ich arbeite diese Woche noch bis Freitag um 16:00 Uhr, aber am Samstag bin ich nicht mehr erreichbar. Schöne Sommerwochen für euch alle! Beste Grüße, Tobias',
    questions: [
      {
        id: 'a1-l2-q1',
        prompt: {
          en: '1. Jan Weber is sick and will stay at home until Friday.',
          bn: '১. ইয়ান ভেবার অসুস্থ এবং শুক্রবার পর্যন্ত বাসায় থাকবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'until Friday / শুক্রবার পর্যন্ত',
        synonym: 'bis Mittwoch krankgeschrieben (বুধবার পর্যন্ত ছুটি) vs. auf Freitag verschieben (মিটিং শুক্রবারে)',
        evidence: 'Mein Arzt hat mich bis Mittwoch krankgeschrieben.',
        evidenceSnippet: 'Mein Arzt hat mich bis Mittwoch krankgeschrieben.',
        distractorTrap: {
          en: 'Exam Trap: "Freitag" is mentioned in the text, but ONLY for rescheduling the meeting with Mr. Klein! Jan’s sick note ends on Wednesday, and he hopes to be back on Thursday.',
          bn: 'পরীক্ষার ফাঁদ: টেক্সটে "Freitag" শব্দটি আছে ঠিকই, কিন্তু সেটি মিটিং সরানোর জন্য ("auf Freitag verschieben")! ডাক্তার তাকে বুধবার পর্যন্ত (bis Mittwoch) ছুটি দিয়েছেন এবং বৃহস্পতিবার সে ফিরতে চায়।'
        },
        xrayEn: 'His doctor wrote him a sick note until Wednesday (bis Mittwoch), not Friday.',
        xrayBn: 'ডাক্তার তাকে বুধবার পর্যন্ত ছুটি দিয়েছেন, শুক্রবার পর্যন্ত নয়। তাই বক্তব্যটি ভুল (Falsch)।'
      },
      {
        id: 'a1-l2-q2',
        prompt: {
          en: '2. Frau Becker already has the project documents on her own desk.',
          bn: '২. ফাউ বেকারের নিজের ডেস্কেই প্রজেক্টের কাগজপত্রগুলো ইতিমধ্যে রয়েছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'on her own desk / নিজের ডেস্কে',
        synonym: 'auf meinem Schreibtisch (ইয়ানের ডেস্কে) vs. auf ihrem Schreibtisch (বেকারের ডেস্কে)',
        evidence: 'Die wichtigen Dokumente für das Projekt liegen schon auf meinem Schreibtisch.',
        evidenceSnippet: 'Die wichtigen Dokumente für das Projekt liegen schon auf meinem Schreibtisch.',
        distractorTrap: {
          en: 'Exam Trap: The email is written by Jan Weber, so "auf meinem Schreibtisch" means on JAN’S desk, not Frau Becker’s desk!',
          bn: 'পরীক্ষার ফাঁদ: ইমেইলটি লিখেছেন ইয়ান ভেবার, তাই "auf meinem Schreibtisch" মানে ইয়ানের নিজের ডেস্কে, ফাউ বেকারের ডেস্কে নয়!'
        },
        xrayEn: 'The documents are on Jan’s desk ("meinem Schreibtisch"), not on Frau Becker’s desk.',
        xrayBn: 'নথিপত্রগুলো ইয়ানের ডেস্কে ("meinem Schreibtisch") রাখা আছে, ফাউ বেকারের ডেস্কে নয়। তাই উত্তর Falsch।'
      },
      {
        id: 'a1-l2-q3',
        prompt: {
          en: '3. Tobias’s vacation request for August has been approved.',
          bn: '৩. অগাস্ট মাসের জন্য তোবিয়াসের ছুটির আবেদন অনুমোদিত হয়েছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'vacation request approved / ছুটির আবেদন অনুমোদিত',
        synonym: 'Antrag auf Urlaub wurde genehmigt = vacation request approved',
        evidence: 'mein Antrag auf Urlaub wurde genehmigt! Ich habe vom 10. bis zum 21. August frei',
        evidenceSnippet: 'mein Antrag auf Urlaub wurde genehmigt! Ich habe vom 10. bis zum 21. August frei',
        distractorTrap: {
          en: 'Exam Trap: Goethe tests passive vocabulary like "wurde genehmigt" (was approved). Don’t confuse "genehmigt" with "abgelehnt" (rejected)!',
          bn: 'পরীক্ষার ফাঁদ: "Antrag auf Urlaub wurde genehmigt" মানে ছুটির আবেদন মঞ্জুর হয়েছে। অনেকেই অজানা শব্দ ভেবে "genehmigt"-কে ভুল মনে করেন।'
        },
        xrayEn: 'Tobias states directly that his leave request for August 10–21 was approved ("wurde genehmigt").',
        xrayBn: 'তোবিয়াস লিখেছেন তার ১০–২১ অগাস্টের ছুটির আবেদন মঞ্জুর হয়েছে ("wurde genehmigt")। তাই বক্তব্যটি সঠিক (Richtig)।'
      },
      {
        id: 'a1-l2-q4',
        prompt: {
          en: '4. During Tobias’s vacation, customers should contact Sarah Schulz.',
          bn: '৪. তোবিয়াসের ছুটির সময় গ্রাহকদের জারা শুলৎসের সাথে যোগাযোগ করা উচিত।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'customers contact Sarah / গ্রাহকদের জারার সাথে যোগাযোগ',
        synonym: 'übernimmt alle meine Kunden = takes care of all my customers',
        evidence: 'In dieser Zeit übernimmt meine Kollegin Sarah Schulz (Zimmer 204, Telefon 452) alle meine Kunden.',
        evidenceSnippet: 'In dieser Zeit übernimmt meine Kollegin Sarah Schulz (Zimmer 204, Telefon 452) alle meine Kunden.',
        distractorTrap: {
          en: 'Exam Trap: Look at the verb "übernehmen" (to take over). Even though Sarah’s room and phone are in parentheses, she is the contact person for all clients.',
          bn: 'পরীক্ষার ফাঁদ: "übernimmt alle meine Kunden" মানে তার অনুপস্থিতিতে সহকর্মী জারা শুলৎস সব গ্রাহকের দায়িত্ব নেবেন।'
        },
        xrayEn: 'Sarah Schulz takes over all of Tobias’s clients while he is on holiday.',
        xrayBn: 'ছুটির সময়কালে জারা শুলৎস সব ক্লায়েন্টের দায়িত্ব সামলাবেন। তাই উত্তর Richtig।'
      },
      {
        id: 'a1-l2-q5',
        prompt: {
          en: '5. Tobias will still work at the office on Saturday morning.',
          bn: '৫. তোবিয়াস শনিবার সকালেও অফিসে কাজ করবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'work on Saturday / শনিবারে কাজ',
        synonym: 'bis Freitag um 16:00 Uhr (শুক্রবার পর্যন্ত) vs. am Samstag nicht erreichbar (শনিবার পাওয়া যাবে না)',
        evidence: 'Ich arbeite diese Woche noch bis Freitag um 16:00 Uhr, aber am Samstag bin ich nicht mehr erreichbar.',
        evidenceSnippet: 'Ich arbeite diese Woche noch bis Freitag um 16:00 Uhr, aber am Samstag bin ich nicht mehr erreichbar.',
        distractorTrap: {
          en: 'Exam Trap: "Samstag" appears in the sentence, but after "aber" it says he is "nicht mehr erreichbar" (no longer reachable) on Saturday.',
          bn: 'পরীক্ষার ফাঁদ: বাক্যে "Samstag" শব্দটি আছে, কিন্তু "aber"-এর পর বলা হয়েছে শনিবার থেকে তাকে আর পাওয়া যাবে না ("nicht mehr erreichbar")।'
        },
        xrayEn: 'He works only until Friday at 16:00 and is unreachable on Saturday.',
        xrayBn: 'তিনি শুক্রবার বিকাল ৪টা পর্যন্ত কাজ করবেন, শনিবার থেকে নয়। তাই বক্তব্যটি ভুল (Falsch)।'
      }
    ],
    glossary: {
      fieber: { word: 'Fieber', meaningEn: 'fever', meaningBn: 'জ্বর', article: 'das', pluralOrForms: 'ohne Plural' },
      krankschreiben: { word: 'krankschreiben', meaningEn: 'to put on sick leave', meaningBn: 'অসুস্থতার ছুটি দেওয়া', pluralOrForms: 'schreibt krank · schrieb krank · hat krankgeschrieben' },
      verschieben: { word: 'verschieben', meaningEn: 'to postpone / reschedule', meaningBn: 'তারিখ পেছানো / পরিবর্তন করা', pluralOrForms: 'verschiebt · verschob · hat verschoben' },
      schreibtisch: { word: 'Schreibtisch', meaningEn: 'desk', meaningBn: 'কাজের টেবিল / ডেস্ক', article: 'der', pluralOrForms: 'die Schreibtische' },
      antrag: { word: 'Antrag', meaningEn: 'application / request', meaningBn: 'আবেদনপত্র', article: 'der', pluralOrForms: 'die Anträge' },
      genehmigen: { word: 'genehmigen', meaningEn: 'to approve', meaningBn: 'অনুমোদন করা / মঞ্জুর করা', pluralOrForms: 'genehmigt · genehmigte · hat genehmigt' },
      uebernehmen: { word: 'übernehmen', meaningEn: 'to take over', meaningBn: 'দায়িত্ব নেওয়া', pluralOrForms: 'übernimmt · übernahm · hat übernommen' },
      erreichbar: { word: 'erreichbar', meaningEn: 'reachable / available', meaningBn: 'যোগাযোগযোগ্য / পাওয়া যাবে এমন' }
    }
  },
  {
    id: 'lesen-a1-l2-teil2',
    part: 2,
    level: 'A1',
    title: 'A1 Lektion 02 · Teil 2: Jobportale & Stellenanzeigen (Arbeit & Beruf)',
    titleBn: 'A1 লেসন ০২ · অংশ ২: চাকরির পোর্টাল ও বিজ্ঞাপন বাছাই (কাজ ও পেশা)',
    instruction: {
      en: 'Teil 2: Read each situation (6–10) and choose which website (a or b) fits best.',
      bn: 'Teil 2: ৬ থেকে ১০ নম্বর বাস্তব পরিস্থিতিগুলো পড়ুন এবং প্রতিটি পরিস্থিতির জন্য কোন ওয়েবসাইটটি (a নাকি b) সঠিক তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe Teil 2 Golden Trick: In job ads, watch out for "Ausbildung" (paid apprenticeship) vs. paid courses ("Kursgebühr"), "Teilzeit/Minijob" vs. "Vollzeit", and "Homeoffice" vs. "Kein Homeoffice".',
      bn: 'গ্যেটে Teil 2 গোল্ডেন ট্রিক: চাকরির বিজ্ঞাপনে "Ausbildung" (বেতনসহ প্রশিক্ষণ) বনাম "Kursgebühr" (টাকা দিয়ে কোর্স), কাজের দিন (সপ্তাহান্ত বনাম সোম–শুক্র) এবং "Homeoffice" আছে কি না তা মিলিয়ে নিন।'
    },
    passage:
      '[Aufgabe 6]\n(a) www.gastro-jobs-berlin.de: Aushilfe (Minijob) für unser Café gesucht! Arbeitszeit: jeden Samstag und Sonntag von 10:00 bis 16:00 Uhr. Perfekt für Studierende.\n(b) www.bistro-express24.de: Kellner/in in Teilzeit gesucht. Arbeitszeiten: Montag bis Freitag von 11:00 bis 15:00 Uhr.\n\n[Aufgabe 7]\n(a) www.tech-karriere-azubi.de: Ausbildung zum Fachinformatiker (m/w/d) ab 1. September! Gute Bezahlung ab dem ersten Jahr (1.050 Euro).\n(b) www.it-akademie-online.de: Sechsmonatiger IT-Kurs für Anfänger. Kursgebühr: 850 Euro. Start jeden Monat möglich.\n\n[Aufgabe 8]\n(a) www.berufssprache-plus.de: Deutsch für den Beruf (Büro & E-Mails). Kurszeiten: Dienstag und Donnerstag von 18:30 bis 20:30 Uhr.\n(b) www.deutsch-am-morgen.de: Intensivkurs Deutsch für den Beruf. Täglich von Montag bis Freitag von 09:00 bis 12:30 Uhr.\n\n[Aufgabe 9]\n(a) www.service-center-sued.de: Kundenberater/in gesucht! Sprachen: Deutsch und Englisch. 100% Homeoffice möglich – Laptop wird gestellt.\n(b) www.buero-team-nord.de: Mitarbeiter/in für die Kundenbetreuung (Deutsch und Englisch) direkt in unserem Büro in München. Kein Homeoffice.\n\n[Aufgabe 10]\n(a) www.bewerbungs-hilfe-profi.de: Wir schreiben Ihren Lebenslauf und üben das Vorstellungsgespräch mit Ihnen. Preis: 95 Euro pro Paket.\n(b) www.jugend-berufsberatung.de: Kostenlose Beratung für Jobsuchende! Hilfe beim Lebenslauf und Training für das Vorstellungsgespräch.',
    questions: [
      {
        id: 'a1-l2-q6',
        prompt: {
          en: '6. You are a student and looking for a part-time job (Minijob) only on weekends in a café.',
          bn: '৬. আপনি একজন শিক্ষার্থী এবং শুধু সাপ্তাহিক ছুটির দিনে একটি ক্যাফেতে পার্ট-টাইম কাজ (Minijob) খুঁজছেন।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'student + weekends / শিক্ষার্থী + সপ্তাহান্ত',
        synonym: 'Samstag und Sonntag + für Studierende vs. Montag bis Freitag',
        evidence: 'Aushilfe (Minijob) für unser Café gesucht! Arbeitszeit: jeden Samstag und Sonntag von 10:00 bis 16:00 Uhr. Perfekt für Studierende.',
        evidenceSnippet: 'Aushilfe (Minijob) für unser Café gesucht! Arbeitszeit: jeden Samstag und Sonntag von 10:00 bis 16:00 Uhr. Perfekt für Studierende.',
        distractorTrap: {
          en: 'Exam Trap: Option (b) also offers part-time café/bistro work, but the hours are Monday to Friday (weekdays), not on the weekend!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-তেও খাবারের দোকানে পার্ট-টাইম কাজের সুযোগ আছে, কিন্তু সময় হলো সোম থেকে শুক্রবার (কাজের দিন), সপ্তাহান্তে নয়!'
        },
        xrayEn: 'Website (a) is a weekend Minijob (Sat & Sun) in a café, specifically suited for students.',
        xrayBn: 'ওয়েবসাইট (a)-তে ক্যাফেতে শনি ও রবিবারের Minijob আছে, যা শিক্ষার্থীদের জন্য উপযোগী।'
      },
      {
        id: 'a1-l2-q7',
        prompt: {
          en: '7. You want to start a paid apprenticeship (Ausbildung) in IT starting in September.',
          bn: '৭. আপনি সেপ্টেম্বর মাস থেকে আইটি খাতে বেতনসহ একটি প্রশিক্ষণ (Ausbildung) শুরু করতে চান।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'paid apprenticeship + September / বেতনসহ Ausbildung + সেপ্টেম্বর',
        synonym: 'Ausbildung ab 1. September + Gute Bezahlung vs. Kursgebühr: 850 Euro',
        evidence: 'Ausbildung zum Fachinformatiker (m/w/d) ab 1. September! Gute Bezahlung ab dem ersten Jahr (1.050 Euro).',
        evidenceSnippet: 'Ausbildung zum Fachinformatiker (m/w/d) ab 1. September! Gute Bezahlung ab dem ersten Jahr (1.050 Euro).',
        distractorTrap: {
          en: 'Exam Trap: Option (b) mentions IT and 850 Euro—but that is a "Kursgebühr" (course fee YOU must pay!), not a paid Ausbildung!',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-তে ৮৫০ ইউরো লেখা দেখে অনেকেই বেতন মনে করেন! কিন্তু সেটি "Kursgebühr" (আপনাকে কোর্স ফি দিতে হবে), Ausbildung নয়!'
        },
        xrayEn: 'Website (a) offers an IT Ausbildung starting September 1 with a monthly salary of 1,050 Euro.',
        xrayBn: 'ওয়েবসাইট (a)-তে ১লা সেপ্টেম্বর থেকে ১,০৫০ ইউরো বেতনে আইটি Ausbildung-এর সুযোগ রয়েছে।'
      },
      {
        id: 'a1-l2-q8',
        prompt: {
          en: '8. You work during the day and want an evening German course for office work starting at 6:30 p.m.',
          bn: '৮. আপনি দিনে কাজ করেন এবং সন্ধ্যা ৬:৩০টায় অফিসের কাজের জন্য একটি জার্মান কোর্স করতে চান।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'evening + 6:30 p.m. / সন্ধ্যা ৬:৩০টা',
        synonym: '18:30 bis 20:30 Uhr vs. 09:00 bis 12:30 Uhr',
        evidence: 'Deutsch für den Beruf (Büro & E-Mails). Kurszeiten: Dienstag und Donnerstag von 18:30 bis 20:30 Uhr.',
        evidenceSnippet: 'Deutsch für den Beruf (Büro & E-Mails). Kurszeiten: Dienstag und Donnerstag von 18:30 bis 20:30 Uhr.',
        distractorTrap: {
          en: 'Exam Trap: Option (b) is also "Deutsch für den Beruf", but it runs in the morning (09:00–12:30), which conflicts with daytime work.',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-ও "Deutsch für den Beruf" কোর্স, কিন্তু সেটি সকালে (০৯:০০–১২:৩০) হয়, সন্ধ্যায় নয়।'
        },
        xrayEn: 'Website (a) teaches office German in the evening from 18:30 (6:30 p.m.) to 20:30.',
        xrayBn: 'ওয়েবসাইট (a)-তে সন্ধ্যা ৬:৩০ (১৮:৩০) থেকে অফিস জার্মান শেখানো হয়।'
      },
      {
        id: 'a1-l2-q9',
        prompt: {
          en: '9. You speak German and English and want to work from home as a customer advisor.',
          bn: '৯. আপনি জার্মান ও ইংরেজি জানেন এবং কাস্টমার অ্যাডভাইজার হিসেবে বাসা থেকে (Homeoffice) কাজ করতে চান।'
        },
        choices: ['a', 'b'],
        answer: 'a',
        keyword: 'work from home / বাসা থেকে কাজ',
        synonym: '100% Homeoffice möglich vs. Kein Homeoffice',
        evidence: 'Kundenberater/in gesucht! Sprachen: Deutsch und Englisch. 100% Homeoffice möglich – Laptop wird gestellt.',
        evidenceSnippet: 'Kundenberater/in gesucht! Sprachen: Deutsch und Englisch. 100% Homeoffice möglich – Laptop wird gestellt.',
        distractorTrap: {
          en: 'Exam Trap: Option (b) also requires German and English for customer support, but explicitly ends with "Kein Homeoffice" (no remote work).',
          bn: 'পরীক্ষার ফাঁদ: অপশন (b)-তেও জার্মান ও ইংরেজিতে কাস্টমার সাপোর্টের কাজ আছে, কিন্তু শেষে স্পষ্ট লেখা "Kein Homeoffice" (বাসা থেকে কাজ করা যাবে না)।'
        },
        xrayEn: 'Website (a) offers 100% Homeoffice and matches the language requirements.',
        xrayBn: 'ওয়েবসাইট (a)-তে ১০০% Homeoffice সুবিধা আছে এবং জার্মান ও ইংরেজি ভাষা চাওয়া হয়েছে।'
      },
      {
        id: 'a1-l2-q10',
        prompt: {
          en: '10. You need free help with writing your CV (Lebenslauf) and practicing for an interview.',
          bn: '১০. সিভি (Lebenslauf) লেখা এবং চাকরির ইন্টারভিউয়ের অনুশীলনের জন্য আপনার বিনামূল্যে সাহায্য প্রয়োজন।'
        },
        choices: ['a', 'b'],
        answer: 'b',
        keyword: 'free help / বিনামূল্যে সাহায্য',
        synonym: 'Kostenlose Beratung (বিনামূল্যে) vs. Preis: 95 Euro (৯৫ ইউরো)',
        evidence: 'Kostenlose Beratung für Jobsuchende! Hilfe beim Lebenslauf und Training für das Vorstellungsgespräch.',
        evidenceSnippet: 'Kostenlose Beratung für Jobsuchende! Hilfe beim Lebenslauf und Training für das Vorstellungsgespräch.',
        distractorTrap: {
          en: 'Exam Trap: Option (a) offers the exact same CV and interview help, but it costs 95 Euro ("Preis: 95 Euro pro Paket").',
          bn: 'পরীক্ষার ফাঁদ: অপশন (a)-তেও সিভি ও ইন্টারভিউয়ের সাহায্য আছে, কিন্তু তার জন্য ৯৫ ইউরো ফি দিতে হবে—বিনামূল্যে নয়!'
        },
        xrayEn: 'Website (b) provides free ("Kostenlose") consulting for CVs and interview training.',
        xrayBn: 'ওয়েবসাইট (b)-তে সিভি ও ইন্টারভিউয়ের জন্য বিনামূল্যে ("Kostenlose") পরামর্শ দেওয়া হয়।'
      }
    ],
    glossary: {
      aushilfe: { word: 'Aushilfe', meaningEn: 'temporary/part-time helper', meaningBn: 'অস্থায়ী বা খণ্ডকালীন সহকারী', article: 'die', pluralOrForms: 'die Aushilfen' },
      teilzeit: { word: 'Teilzeit', meaningEn: 'part-time', meaningBn: 'খণ্ডকালীন কাজ', article: 'die', pluralOrForms: 'ohne Plural' },
      ausbildung: { word: 'Ausbildung', meaningEn: 'vocational training / apprenticeship', meaningBn: 'পেশাগত প্রশিক্ষণ', article: 'die', pluralOrForms: 'die Ausbildungen' },
      kursgebuehr: { word: 'Kursgebühr', meaningEn: 'course fee', meaningBn: 'কোর্স ফি', article: 'die', pluralOrForms: 'die Kursgebühren' },
      kundenberater: { word: 'Kundenberater', meaningEn: 'customer advisor', meaningBn: 'গ্রাহক পরামর্শদাতা', article: 'der', pluralOrForms: 'die Kundenberater' },
      lebenslauf: { word: 'Lebenslauf', meaningEn: 'CV / resume', meaningBn: 'জীবনবৃত্তান্ত / সিভি', article: 'der', pluralOrForms: 'die Lebensläufe' },
      vorstellungsgespraech: { word: 'Vorstellungsgespräch', meaningEn: 'job interview', meaningBn: 'চাকরির সাক্ষাৎকার', article: 'das', pluralOrForms: 'die Vorstellungsgespräche' },
      kostenlos: { word: 'kostenlos', meaningEn: 'free of charge', meaningBn: 'বিনামূল্যে / ফ্রি' }
    }
  },
  {
    id: 'lesen-a1-l2-teil3',
    part: 3,
    level: 'A1',
    title: 'A1 Lektion 02 · Teil 3: Regeln am Arbeitsplatz (Arbeit & Beruf)',
    titleBn: 'A1 লেসন ০২ · অংশ ৩: অফিস ও কর্মক্ষেত্রের নিয়মাবলী (কাজ ও পেশা)',
    instruction: {
      en: 'Teil 3: Read the five workplace signs and notices (11–15) and decide if each statement is Richtig (True) or Falsch (False).',
      bn: 'Teil 3: ১১ থেকে ১৫ নম্বর পর্যন্ত অফিস ও কর্মক্ষেত্রের পাঁচটি নোটিশ পড়ুন এবং প্রতিটি বক্তব্য সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe Teil 3 Golden Trick: Notice the difference between "erlaubt" (allowed) and "verboten" (forbidden), and check WHO pays ("Die Firma bezahlt..." vs. "...zahlt jeder selbst").',
      bn: 'গ্যেটে Teil 3 গোল্ডেন ট্রিক: কর্মক্ষেত্রের নোটিশে কী "erlaubt" (অনুমোদিত) আর কী "verboten" (নিষিদ্ধ) তা আলাদা করুন এবং কোন খরচ কোম্পানি দেয় আর কোনটি নিজের ("zahlt jeder selbst") তা ভালোভাবে পড়ুন।'
    },
    passage:
      '[Hinweis 11 – Besprechungsraum 3 (Meeting-Raum)]\nACHTUNG! Im Besprechungsraum 3 ist Essen leider verboten. Getränke (Wasser, Kaffee, Tee) sind erlaubt. Bitte schalten Sie Ihre Handys vor dem Meeting auf lautlos!\n\n[Hinweis 12 – Pausenraum / Küche]\nLiebe Kolleginnen und Kollegen, bitte stellen Sie benutzte Tassen und Teller direkt in die Spülmaschine. Die Kaffeemaschine wird jeden Freitag um 15:00 Uhr gereinigt.\n\n[Hinweis 13 – Empfang / Firmengebäude]\nBesucherinnen und Besucher melden sich bitte zuerst am Empfang (Erdgeschoss) und holen dort einen Besucherausweis ab. Ohne Ausweis ist kein Zutritt zu den Büros möglich.\n\n[Hinweis 14 – Personalabteilung / Schwarzes Brett]\nBetriebsausflug am 26. September! Anmeldung bis spätestens 12. September im Sekretariat (Raum 102). Die Firma bezahlt das Mittagessen; Getränke zahlt jeder selbst.\n\n[Hinweis 15 – Werkshalle / Sicherheitshinweis]\nZutritt zur Werkshalle nur mit Schutzbrille und Sicherheitsschuhen! Besucher erhalten die Ausrüstung kostenlos beim Pförtner.',
    questions: [
      {
        id: 'a1-l2-q11',
        prompt: {
          en: '11. Employees are not allowed to drink coffee during meetings in Room 3.',
          bn: '১১. মিটিং রুম ৩-এ কর্মীদের কফি পান করার অনুমতি নেই।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'not allowed to drink coffee / কফি পান নিষেধ',
        synonym: 'Getränke (Wasser, Kaffee, Tee) sind erlaubt vs. Essen verboten',
        evidence: 'Getränke (Wasser, Kaffee, Tee) sind erlaubt.',
        evidenceSnippet: 'Getränke (Wasser, Kaffee, Tee) sind erlaubt.',
        distractorTrap: {
          en: 'Exam Trap: The sign starts with "Essen leider verboten" (eating is forbidden), which tricks hurried readers—right after that it states drinks like coffee ARE allowed ("sind erlaubt").',
          bn: 'পরীক্ষার ফাঁদ: শুরুতে "Essen leider verboten" (খাওয়া নিষেধ) দেখে অনেকেই বিভ্রান্ত হন! কিন্তু পরের বাক্যেই লেখা আছে কফিসহ পানীয় পান করা অনুমোদিত ("sind erlaubt")।'
        },
        xrayEn: 'Eating is forbidden, but drinks such as water, coffee, and tea are explicitly allowed.',
        xrayBn: 'মিটিং রুমে শুধু খাবার খাওয়া নিষেধ, তবে পানি, কফি ও চা পান করার অনুমতি আছে। তাই উত্তর Falsch।'
      },
      {
        id: 'a1-l2-q12',
        prompt: {
          en: '12. Staff members should put used cups into the dishwasher themselves.',
          bn: '১২. কর্মীদের ব্যবহৃত কাপগুলো নিজেরাই সরাসরি ডিশওয়াশারে রাখা উচিত।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'used cups into dishwasher / ব্যবহৃত কাপ ডিশওয়াশারে',
        synonym: 'benutzte Tassen in die Spülmaschine stellen',
        evidence: 'bitte stellen Sie benutzte Tassen und Teller direkt in die Spülmaschine.',
        evidenceSnippet: 'bitte stellen Sie benutzte Tassen und Teller direkt in die Spülmaschine.',
        distractorTrap: {
          en: 'Exam Trap: "Spülmaschine" (dishwasher) is a key A1 household/office word; don’t confuse it with the "Kaffeemaschine" mentioned in the next sentence.',
          bn: 'পরীক্ষার ফাঁদ: পরের বাক্যে "Kaffeemaschine" (কফি মেশিন) পরিষ্কারের কথা থাকলেও প্রথম বাক্যে ব্যবহৃত কাপ "Spülmaschine" (ডিশওয়াশার)-এ রাখতে বলা হয়েছে।'
        },
        xrayEn: 'The kitchen notice asks colleagues to place used cups and plates directly into the dishwasher.',
        xrayBn: 'নোটিশে সহকর্মীদের ব্যবহৃত কাপ ও প্লেট সরাসরি ডিশওয়াশারে রাখতে বলা হয়েছে। তাই বক্তব্যটি সঠিক (Richtig)।'
      },
      {
        id: 'a1-l2-q13',
        prompt: {
          en: '13. Visitors can go directly to the offices without stopping at the reception desk.',
          bn: '১৩. অতিথিরা রিসেপশনে না গিয়েই সরাসরি অফিসের কক্ষগুলোতে যেতে পারবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'without stopping at reception / রিসেপশনে না গিয়েই',
        synonym: 'zuerst am Empfang melden + Ohne Ausweis kein Zutritt vs. direkt ohne Empfang',
        evidence: 'Besucherinnen und Besucher melden sich bitte zuerst am Empfang (Erdgeschoss) und holen dort einen Besucherausweis ab. Ohne Ausweis ist kein Zutritt zu den Büros möglich.',
        evidenceSnippet: 'Besucherinnen und Besucher melden sich bitte zuerst am Empfang (Erdgeschoss) und holen dort einen Besucherausweis ab. Ohne Ausweis ist kein Zutritt zu den Büros möglich.',
        distractorTrap: {
          en: 'Exam Trap: Notice the strict rule: "zuerst am Empfang" (first at reception) and "Ohne Ausweis ist kein Zutritt" (no entry without a pass).',
          bn: 'পরীক্ষার ফাঁদ: স্পষ্ট নিয়ম হলো প্রথমেই রিসেপশনে ("zuerst am Empfang") রিপোর্ট করে পাস নিতে হবে; পাস ছাড়া ভেতরে যাওয়া যাবে না।'
        },
        xrayEn: 'Visitors must report to reception first to get a visitor pass; without it, entry to the offices is impossible.',
        xrayBn: 'অতিথিদের অবশ্যই আগে রিসেপশন থেকে ভিজিটর পাস নিতে হবে, নইলে অফিসে প্রবেশ নিষেধ। তাই উত্তর Falsch।'
      },
      {
        id: 'a1-l2-q14',
        prompt: {
          en: '14. During the company outing, the company pays for both lunch and drinks.',
          bn: '১৪. অফিসের পিকনিকে কোম্পানি দুপুরের খাবার এবং পানীয়—দুটোরই খরচ দেবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'both lunch and drinks / দুপুরের খাবার ও পানীয় উভয়ই',
        synonym: 'Mittagessen bezahlt die Firma vs. Getränke zahlt jeder selbst',
        evidence: 'Die Firma bezahlt das Mittagessen; Getränke zahlt jeder selbst.',
        evidenceSnippet: 'Die Firma bezahlt das Mittagessen; Getränke zahlt jeder selbst.',
        distractorTrap: {
          en: 'Exam Trap: Partial truth trap! The company pays for lunch (Mittagessen), so part of the statement is true—but drinks must be paid by each person themselves ("zahlt jeder selbst").',
          bn: 'পরীক্ষার ফাঁদ: অর্ধসত্যের ফাঁদ! কোম্পানি দুপুরের খাবারের টাকা দিলেও পানীয়ের খরচ সবাইকে নিজের পকেট থেকে দিতে হবে ("Getränke zahlt jeder selbst")।'
        },
        xrayEn: 'The company pays only for lunch, while everyone pays for their own drinks.',
        xrayBn: 'কোম্পানি শুধু দুপুরের খাবারের খরচ দেবে, পানীয় নিজের টাকায় কিনতে হবে। তাই বক্তব্যটি ভুল (Falsch)।'
      },
      {
        id: 'a1-l2-q15',
        prompt: {
          en: '15. Visitors have to pay money to borrow safety equipment from the gatekeeper.',
          bn: '১৫. দারোয়ানের কাছ থেকে নিরাপত্তা সরঞ্জাম নিতে হলে অতিথিদের টাকা দিতে হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'pay money / টাকা দিতে হবে',
        synonym: 'kostenlos (বিনামূল্যে) vs. bezahlen (টাকা দেওয়া)',
        evidence: 'Besucher erhalten die Ausrüstung kostenlos beim Pförtner.',
        evidenceSnippet: 'Besucher erhalten die Ausrüstung kostenlos beim Pförtner.',
        distractorTrap: {
          en: 'Exam Trap: Look at the word "kostenlos" (free of charge). Visitors get the safety glasses and shoes from the gatekeeper without paying anything.',
          bn: 'পরীক্ষার ফাঁদ: নোটিশে "kostenlos" (বিনামূল্যে) শব্দটি ব্যবহার করা হয়েছে—অর্থাৎ অতিথিদের কোনো টাকা দিতে হবে না।'
        },
        xrayEn: 'The equipment is provided free of charge ("kostenlos") at the gatekeeper.',
        xrayBn: 'দারোয়ানের কাছ থেকে সরঞ্জামগুলো বিনামূল্যে ("kostenlos") পাওয়া যাবে, টাকা লাগবে না। তাই উত্তর Falsch।'
      }
    ],
    glossary: {
      besprechungsraum: { word: 'Besprechungsraum', meaningEn: 'meeting room', meaningBn: 'মিটিং রুম / সভাকক্ষ', article: 'der', pluralOrForms: 'die Besprechungsräume' },
      lautlos: { word: 'lautlos', meaningEn: 'silent (mode)', meaningBn: 'সাইলেন্ট / নিঃশব্দ' },
      spuelmaschine: { word: 'Spülmaschine', meaningEn: 'dishwasher', meaningBn: 'থালা-বাসন ধোয়ার মেশিন', article: 'die', pluralOrForms: 'die Spülmaschinen' },
      empfang: { word: 'Empfang', meaningEn: 'reception desk', meaningBn: 'রিসেপশন / অভ্যর্থনা কক্ষ', article: 'der', pluralOrForms: 'die Empfänge' },
      zutritt: { word: 'Zutritt', meaningEn: 'access / entry', meaningBn: 'প্রবেশাধিকার', article: 'der', pluralOrForms: 'ohne Plural' },
      betriebsausflug: { word: 'Betriebsausflug', meaningEn: 'company outing', meaningBn: 'অফিসের পিকনিক / ভ্রমণ', article: 'der', pluralOrForms: 'die Betriebsausflüge' },
      ausruestung: { word: 'Ausrüstung', meaningEn: 'equipment / gear', meaningBn: 'সরঞ্জাম / নিরাপত্তা সামগ্রী', article: 'die', pluralOrForms: 'die Ausrüstungen' },
      pfoertner: { word: 'Pförtner', meaningEn: 'gatekeeper / porter', meaningBn: 'দারোয়ান / গেটকিপার', article: 'der', pluralOrForms: 'die Pförtner' }
    }
  }
]