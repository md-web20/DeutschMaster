import type { ListeningExercise } from '../../../../types/modules'

export const hoerenB1Lesson2: ListeningExercise[] = [
  // ============================================================================
  // TEIL 1: 5 kurze Texte (Ansagen & Nachrichten zu Ausbildung & Praktikum) — Fragen 1 bis 10
  // ============================================================================
  {
    id: 'hoeren-b1-l2-t1',
    lessonNumber: 2,
    part: 1,
    level: 'B1',
    title: 'Teil 1: Ansagen und Nachrichten rund um Ausbildung und Praktikum',
    titleBn: 'পর্ব ১: আউসবিল্ডুং ও ইন্টার্নশিপ বিষয়ক ঘোষণা এবং ফোন বার্তা',
    instruction: {
      en: 'You will hear five short texts (phone messages and announcements). You will hear each text twice. For each text, decide if the first statement is True (Richtig) or False (Falsch), and choose the correct answer (a, b, or c) for the second question.',
      bn: 'আপনি পাঁচটি ছোট অডিও বার্তা বা ঘোষণা শুনবেন। প্রতিটি বার্তা দুইবার শোনানো হবে। প্রতিটির জন্য প্রথম বিবৃতিটি সত্য (Richtig) না মিথ্যা (Falsch) তা নির্ণয় করুন এবং দ্বিতীয় প্রশ্নের জন্য সঠিক উত্তর (a, b, অথবা c) বেছে নিন।'
    },
    playLimit: 2,
    strategyTip: {
      en: 'In phone messages about appointments and applications, listen carefully for changes in dates, required documents, and contact methods. Words like "eigentlich", "allerdings", or "stattdessen" signal important corrections.',
      bn: 'সাক্ষাৎকার বা আবেদন সংক্রান্ত ফোন বার্তায় তারিখ পরিবর্তন, প্রয়োজনীয় কাগজপত্র ও যোগাযোগের মাধ্যম মনোযোগ দিয়ে শুনুন। "eigentlich", "allerdings" বা "stattdessen" শব্দগুলো গুরুত্বপূর্ণ পরিবর্তনের ইঙ্গিত দেয়।'
    },
    dialogue: [
      {
        speaker: 'Ansage 1 (Mailbox-Nachricht)',
        text: 'Guten Tag, hier ist Herr Berger von der Bäckerei-Kette „Kornhaus“. Vielen Dank für Ihre Bewerbung um einen Ausbildungsplatz als Bäckerin. Wir würden Sie sehr gerne persönlich kennenlernen. Unser Ausbilder wollte Sie eigentlich am Montagvormittag um neun Uhr treffen, aber da haben wir eine große Lieferung. Passt es Ihnen am Dienstag um vierzehn Uhr dreißig? Bitte kommen Sie direkt in unsere Hauptfiliale am Marktplatz. Bringen Sie bitte unbedingt Ihren Lebenslauf mit aktuellem Foto mit – Ihre Schulzeugnisse haben Sie uns ja bereits per E-Mail geschickt. Falls Sie am Dienstag keine Zeit haben, schreiben Sie uns bitte eine kurze SMS an diese Nummer.'
      },
      {
        speaker: 'Ansage 2 (Ansage in der Berufsschule)',
        text: 'Liebe Auszubildende im ersten Lehrjahr, eine wichtige Durchsage für die Klassen im Bereich Einzelhandel: Morgen fällt der Unterricht in Wirtschaftslehre in den ersten beiden Stunden leider aus, weil Frau Dr. Meier krank ist. Sie müssen aber nicht erst um zehn Uhr kommen! Stattdessen findet ab acht Uhr im Computerraum 204 ein Pflichtkurs zur Sicherheit am Arbeitsplatz statt. Bitte nehmen Sie Ihre Schreibsachen mit, aber der Taschenrechner kann heute in der Tasche bleiben. Außerdem erinnern wir Sie daran, dass die Anmeldung für die Zwischenprüfung spätestens bis diesen Freitag im Sekretariat abgegeben werden muss.'
      },
      {
        speaker: 'Ansage 3 (Anruf von einer Praktikumsbetreuerin)',
        text: 'Hallo Leon, hier spricht Claudia Neumann aus der Marketingabteilung der Firma „Mediavision“. Wir freuen uns sehr, dass du am Montag dein dreiwöchiges Schülerpraktikum bei uns beginnst! Komm am ersten Tag bitte nicht schon um acht Uhr, da ist das Büro noch abgeschlossen. Unser Team startet immer um neun Uhr mit einem gemeinsamen Frühstück. Deine Arbeitskleidung sollte ordentlich sein – eine saubere Jeans und ein Hemd oder ein Pullover sind völlig in Ordnung, einen Anzug brauchst du bei uns nicht. Denk bitte noch an die Bescheinigung deiner Schule über die Unfallversicherung und gib sie am Empfang ab.'
      },
      {
        speaker: 'Ansage 4 (Radiowerbung für eine Ausbildungsmesse)',
        text: 'Du weißt noch nicht, welchen Beruf du nach der Schule lernen möchtest? Dann komm am nächsten Wochenende zum großen „Tag der dualen Ausbildung“ im Stadthaus! Am Samstag und Sonntag stellen über siebzig Handwerksbetriebe und Industrieunternehmen mehr als hundert Ausbildungsberufe vor – vom Mechatroniker bis zur Zahnarzthelferin. Du kannst vor Ort sogar echte Werkzeuge ausprobieren. Das Besondere: Im zweiten Stock prüfen Berufsberater kostenlos deine Bewerbungsmappe. Wenn du diesen Service nutzen möchtest, musst du dich allerdings vorab online auf unserer Webseite für ein Zeitfenster anmelden, sonst gibt es lange Wartezeiten.'
      },
      {
        speaker: 'Ansage 5 (Telefonansage der IHK-Beratung)',
        text: 'Willkommen bei der Ausbildungsberatung der Industrie- und Handelskammer. Unsere Telefonsprechstunde für Jugendliche und Eltern ist montags bis donnerstags von dreizehn bis siebzehn Uhr besetzt. Momentan rufen Sie jedoch außerhalb dieser Zeiten an, oder alle Leitungen sind belegt. Wenn Sie konkrete Fragen zu Ihrem Ausbildungsvertrag oder Probleme im Betrieb haben, können Sie uns rund um die Uhr eine E-Mail an beratung@ihk-beispiel.de senden. Für eine persönliche Beratung vor Ort brauchen Sie derzeit keinen Termin – kommen Sie einfach immer mittwochs zwischen zehn und zwölf Uhr in unser Beratungszentrum in der Bahnhofstraße.'
      }
    ],
    questions: [
      {
        id: 'l2-t1-q1',
        kind: 'true-false',
        prompt: {
          en: 'Text 1: The job interview for the bakery apprenticeship is scheduled for Monday morning.',
          bn: 'বার্তা ১: বেকারি আউসবিল্ডুংয়ের ইন্টারভিউটি সোমবার সকালে নির্ধারিত হয়েছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Unser Ausbilder wollte Sie eigentlich am Montagvormittag um neun Uhr treffen, aber da haben wir eine große Lieferung. Passt es Ihnen am Dienstag um vierzehn Uhr dreißig?',
        evidenceSnippet: 'eigentlich am Montagvormittag... Passt es Ihnen am Dienstag um vierzehn Uhr dreißig?',
        keyword: 'scheduled for Monday (am Montag geplant)',
        synonym: 'am Dienstag um 14:30 Uhr (on Tuesday at 2:30 PM)',
        xrayEn: 'Monday morning at 9 AM was only the original plan ("eigentlich"), which is canceled due to a large delivery. The proposed appointment is Tuesday at 2:30 PM.',
        xrayBn: 'সোমবার সকাল ৯টা ছিল প্রাথমিক পরিকল্পনা ("eigentlich"), কিন্তু বড় ডেলিভারির কারণে তা বদলে মঙ্গলবার দুপুর ২:৩০ মিনিটে প্রস্তাব করা হয়েছে।',
        distractorTrap: {
          en: 'Trap: "Montagvormittag" appears first, then is rejected with "aber da haben wir eine große Lieferung".',
          bn: 'ফাঁদ: "Montagvormittag" প্রথমে বলা হলেও পরে "aber" দিয়ে মঙ্গলবারের নতুন সময় জানানো হয়েছে।'
        }
      },
      {
        id: 'l2-t1-q2',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 1: What should the applicant bring to the interview?\na) School report cards\nb) A CV with a current photo\nc) A printed email confirmation',
          bn: 'বার্তা ১: আবেদনকারীকে ইন্টারভিউয়ে কী সাথে নিয়ে আসতে বলা হয়েছে?\na) স্কুলের সার্টিফিকেটসমূহ\nb) সাম্প্রতিক ছবিসহ একটি সিভি (Lebenslauf)\nc) ইমেইল কনফার্মেশনের প্রিন্ট কপি'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Bringen Sie bitte unbedingt Ihren Lebenslauf mit aktuellem Foto mit – Ihre Schulzeugnisse haben Sie uns ja bereits per E-Mail geschickt.',
        evidenceSnippet: 'unbedingt Ihren Lebenslauf mit aktuellem Foto mit',
        keyword: 'bring along (mitbringen)',
        synonym: 'Lebenslauf mit aktuellem Foto (CV with current photo)',
        xrayEn: 'Herr Berger explicitly requests a CV with a current photo, noting that the school certificates ("Schulzeugnisse") were already sent by email.',
        xrayBn: 'হের বের্গার সাম্প্রতিক ছবিসহ সিভি আনতে বলেছেন, আর স্কুলের সার্টিফিকেট ইতিমধ্যেই ইমেইলে পাঠানো হয়েছে বলে উল্লেখ করেছেন।',
        distractorTrap: {
          en: 'Trap: "Schulzeugnisse" and "E-Mail" are mentioned, but only as things already sent earlier.',
          bn: 'ফাঁদ: "Schulzeugnisse" ও "E-Mail" কথাটি রয়েছে, তবে সেগুলো আগে থেকেই পাঠানো হয়ে গেছে বলে জানানো হয়েছে।'
        }
      },
      {
        id: 'l2-t1-q3',
        kind: 'true-false',
        prompt: {
          en: 'Text 2: Because one teacher is sick, apprentices can come to school two hours later tomorrow.',
          bn: 'বার্তা ২: একজন শিক্ষক অসুস্থ থাকায় আউসবিল্ডুং শিক্ষার্থীরা আগামীকাল দুই ঘণ্টা দেরিতে স্কুলে আসতে পারবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Sie müssen aber nicht erst um zehn Uhr kommen! Stattdessen findet ab acht Uhr im Computerraum 204 ein Pflichtkurs zur Sicherheit am Arbeitsplatz statt.',
        evidenceSnippet: 'nicht erst um zehn Uhr kommen! Stattdessen... ab acht Uhr... Pflichtkurs',
        keyword: 'come two hours later (zwei Stunden später kommen)',
        synonym: 'stattdessen ab acht Uhr Pflichtkurs (mandatory course at 8 AM instead)',
        xrayEn: 'Although Economics class is canceled, they do NOT start at 10 AM; instead, there is a mandatory safety course starting at 8 AM.',
        xrayBn: 'প্রথম দুই ঘণ্টার ক্লাস বাতিল হলেও ১০টায় আসার সুযোগ নেই; বরং সকাল ৮টা থেকেই কম্পিউটার রুমে একটি বাধ্যতামূলক নিরাপত্তা কোর্স হবে।',
        distractorTrap: {
          en: 'Trap: Hearing "fällt der Unterricht... aus" and "um zehn Uhr" might lead you to assume students have the morning off.',
          bn: 'ফাঁদ: ক্লাস বাতিল ("fällt... aus") শুনে মনে হতে পারে ছুটি, কিন্তু "nicht erst um zehn Uhr" দিয়ে সেই ভুল ধারণা ভেঙে দেওয়া হয়েছে।'
        }
      },
      {
        id: 'l2-t1-q4',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 2: What do students need to take care of by Friday?\na) Bringing a calculator to Room 204\nb) Registering for the intermediate exam\nc) Calling Frau Dr. Meier at the office',
          bn: 'বার্তা ২: শুক্রবারের মধ্যে শিক্ষার্থীদের কোন কাজটি সম্পন্ন করতে হবে?\na) ২০৪ নম্বর রুমে ক্যালকুলেটর নিয়ে আসা\nb) মধ্যবর্তী পরীক্ষার (Zwischenprüfung) জন্য নিবন্ধন করা\nc) অফিসে ড. মাইয়ারকে ফোন করা'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Außerdem erinnern wir Sie daran, dass die Anmeldung für die Zwischenprüfung spätestens bis diesen Freitag im Sekretariat abgegeben werden muss.',
        evidenceSnippet: 'Anmeldung für die Zwischenprüfung spätestens bis diesen Freitag',
        keyword: 'by Friday (bis Freitag)',
        synonym: 'Anmeldung für die Zwischenprüfung abgeben (submit exam registration)',
        xrayEn: 'The announcement reminds students to submit their registration for the intermediate exam ("Zwischenprüfung") at the school office by Friday at the latest.',
        xrayBn: 'ঘোষণায় মনে করিয়ে দেওয়া হয়েছে যে শুক্রবারের মধ্যে সেক্রেটারিয়েটে মধ্যবর্তী পরীক্ষার ("Zwischenprüfung") আবেদন জমা দিতে হবে।',
        distractorTrap: {
          en: 'Trap: The calculator ("Taschenrechner") does NOT need to be taken out of the bag today.',
          bn: 'ফাঁদ: ক্যালকুলেটরটি ব্যাগেই রেখে দিতে বলা হয়েছে, শুক্রবারের কাজের সাথে এর কোনো সম্পর্ক নেই।'
        }
      },
      {
        id: 'l2-t1-q5',
        kind: 'true-false',
        prompt: {
          en: 'Text 3: Leon has to wear a suit on the first day of his internship.',
          bn: 'বার্তা ৩: ইন্টার্নশিপের প্রথম দিনে লিওনকে অবশ্যই স্যুট পরতে হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'eine saubere Jeans und ein Hemd oder ein Pullover sind völlig in Ordnung, einen Anzug brauchst du bei uns nicht.',
        evidenceSnippet: 'einen Anzug brauchst du bei uns nicht',
        keyword: 'wear a suit (einen Anzug tragen)',
        synonym: 'saubere Jeans und ein Hemd (clean jeans and a shirt)',
        xrayEn: 'Claudia explicitly tells Leon that clean jeans and a shirt or sweater are completely fine and he does NOT need a suit ("einen Anzug brauchst du bei uns nicht").',
        xrayBn: 'ক্লদিয়া স্পষ্টভাবে লিওনকে জানান যে পরিষ্কার জিন্স ও শার্ট বা সোয়েটারই যথেষ্ট এবং তার স্যুটের কোনো প্রয়োজন নেই।',
        distractorTrap: {
          en: 'Trap: The word "Anzug" is clearly spoken, so missing the negation "nicht" at the end of the clause causes an error.',
          bn: 'ফাঁদ: বাক্যে "Anzug" শব্দটি থাকলেও শেষে "nicht" থাকায় অর্থ সম্পূর্ণ বিপরীত।'
        }
      },
      {
        id: 'l2-t1-q6',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 3: What should Leon hand in at the reception on Monday?\na) A certificate from his school about accident insurance\nb) A breakfast list for the team\nc) His final school report card',
          bn: 'বার্তা ৩: সোমবার রিসেপশনে লিওনকে কী জমা দিতে হবে?\na) দুর্ঘটনা বীমা সম্পর্কিত স্কুলের একটি প্রত্যয়নপত্র\nb) টিমের জন্য সকালের নাশতার তালিকা\nc) তার স্কুলের চূড়ান্ত রিপোর্ট কার্ড'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Denk bitte noch an die Bescheinigung deiner Schule über die Unfallversicherung und gib sie am Empfang ab.',
        evidenceSnippet: 'Bescheinigung deiner Schule über die Unfallversicherung... am Empfang ab',
        keyword: 'hand in at reception (am Empfang abgeben)',
        synonym: 'Bescheinigung über die Unfallversicherung (insurance certificate)',
        xrayEn: 'Leon must bring his school’s certificate confirming accident insurance ("Unfallversicherung") and hand it in at the reception ("Empfang").',
        xrayBn: 'লিওনকে তার স্কুলের দেওয়া দুর্ঘটনা বীমার ("Unfallversicherung") প্রত্যয়নপত্রটি রিসেপশনে ("Empfang") জমা দিতে হবে।',
        distractorTrap: {
          en: 'Trap: "Frühstück" is mentioned because the team starts at 9 AM with breakfast together, not because Leon has to make a list.',
          bn: 'ফাঁদ: সকাল ৯টায় টিমের সাথে নাশতার কথা বলা হয়েছে ঠিকই, কিন্তু লিওনকে কোনো তালিকা আনতে বলা হয়নি।'
        }
      },
      {
        id: 'l2-t1-q7',
        kind: 'true-false',
        prompt: {
          en: 'Text 4: At the fair, visitors can only look at tools, not touch or try them out.',
          bn: 'বার্তা ৪: মেলায় দর্শনার্থীরা কেবল যন্ত্রপাতি দেখতে পারবেন, সেগুলো হাতে নিয়ে পরীক্ষা করতে পারবেন না।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Du kannst vor Ort sogar echte Werkzeuge ausprobieren.',
        evidenceSnippet: 'vor Ort sogar echte Werkzeuge ausprobieren',
        keyword: 'cannot try out (nicht ausprobieren)',
        synonym: 'echte Werkzeuge ausprobieren (try out real tools)',
        xrayEn: 'The ad specifically highlights that visitors can even try out real tools on site ("echte Werkzeuge ausprobieren").',
        xrayBn: 'বিজ্ঞাপনে বিশেষভাবে বলা হয়েছে যে দর্শনার্থীরা সেখানে সরাসরি আসল যন্ত্রপাতি ব্যবহার করে দেখতে ("ausprobieren") পারবেন।',
        distractorTrap: {
          en: 'Trap: Simple contradiction test using "ausprobieren" (try out) vs. "only look at".',
          bn: 'ফাঁদ: "ausprobieren" (চেষ্টা করে দেখা) শব্দটি প্রশ্নের নেতিবাচক বিবৃতির বিপরীত।'
        }
      },
      {
        id: 'l2-t1-q8',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 4: What do you need to do if you want your application folder checked?\na) Pay a small fee at the entrance\nb) Book a time slot online in advance\nc) Bring at least three different tools',
          bn: 'বার্তা ৪: আবেদনের ফোল্ডার পরীক্ষা করাতে চাইলে কী করতে হবে?\na) প্রবেশপথে সামান্য ফি দিতে হবে\nb) আগে থেকেই অনলাইনে একটি সময় নির্ধারণ (বুক) করতে হবে\nc) অন্তত তিনটি ভিন্ন যন্ত্র সাথে আনতে হবে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Im zweiten Stock prüfen Berufsberater kostenlos deine Bewerbungsmappe. Wenn du diesen Service nutzen möchtest, musst du dich allerdings vorab online auf unserer Webseite für ein Zeitfenster anmelden',
        evidenceSnippet: 'vorab online auf unserer Webseite für ein Zeitfenster anmelden',
        keyword: 'check application folder (Bewerbungsmappe prüfen)',
        synonym: 'vorab online... anmelden (register online in advance)',
        xrayEn: 'The folder check is free ("kostenlos"), not paid, but you must register online in advance for a time slot ("Zeitfenster").',
        xrayBn: 'আবেদনের ফোল্ডার পরীক্ষা করানো ফ্রি ("kostenlos"), তবে এর জন্য আগে থেকেই ওয়েবসাইটে একটি সময়সীমা ("Zeitfenster") বুক করতে হবে।',
        distractorTrap: {
          en: 'Trap: "kostenlos" rules out paying a fee (a), and "vorab" (in advance) signals the requirement.',
          bn: 'ফাঁদ: "kostenlos" শুনেই বোঝা যায় কোনো ফি লাগবে না, তাই (a) বাদ যাবে।'
        }
      },
      {
        id: 'l2-t1-q9',
        kind: 'true-false',
        prompt: {
          en: 'Text 5: It is possible to reach the IHK counseling service by phone on Friday afternoons.',
          bn: 'বার্তা ৫: শুক্রবার বিকেলে ফোনের মাধ্যমে আইএইচকে (IHK) পরামর্শ সেবার সাথে যোগাযোগ করা সম্ভব।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Unsere Telefonsprechstunde für Jugendliche und Eltern ist montags bis donnerstags von dreizehn bis siebzehn Uhr besetzt.',
        evidenceSnippet: 'montags bis donnerstags von dreizehn bis siebzehn Uhr',
        keyword: 'Friday afternoons (freitagnachmittags)',
        synonym: 'montags bis donnerstags (Monday to Thursday)',
        xrayEn: 'The phone office hours are only Monday through Thursday ("montags bis donnerstags") from 1 to 5 PM, not on Fridays.',
        xrayBn: 'টেলিফোন পরামর্শ সেবা কেবল সোমবার থেকে বৃহস্পতিবার ("montags bis donnerstags") দুপুর ১টা থেকে বিকাল ৫টা পর্যন্ত চালু থাকে, শুক্রবার নয়।',
        distractorTrap: {
          en: 'Trap: Hearing "dreizehn bis siebzehn Uhr" (afternoon hours) might distract you from checking the days ("montags bis donnerstags").',
          bn: 'ফাঁদ: বিকেলের সময় ("13 bis 17 Uhr") ঠিক থাকলেও দিনের সীমা সোমবার থেকে বৃহস্পতিবার পর্যন্ত।'
        }
      },
      {
        id: 'l2-t1-q10',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 5: When can people go for in-person advice without an appointment?\na) Monday to Thursday between 1 and 5 PM\nb) Around the clock via email\nc) Every Wednesday between 10 AM and 12 PM',
          bn: 'বার্তা ৫: অ্যাপয়েন্টমেন্ট ছাড়াই কখন সরাসরি পরামর্শ কেন্দ্র গিয়ে কথা বলা যাবে?\na) সোমবার থেকে বৃহস্পতিবার দুপুর ১টা থেকে বিকাল ৫টা\nb) ইমেইলের মাধ্যমে ২৪ ঘণ্টা\nc) প্রতি বুধবার সকাল ১০টা থেকে দুপুর ১২টার মধ্যে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Für eine persönliche Beratung vor Ort brauchen Sie derzeit keinen Termin – kommen Sie einfach immer mittwochs zwischen zehn und zwölf Uhr in unser Beratungszentrum in der Bahnhofstraße.',
        evidenceSnippet: 'keinen Termin... immer mittwochs zwischen zehn und zwölf Uhr',
        keyword: 'in-person advice without appointment (persönliche Beratung ohne Termin)',
        synonym: 'vor Ort... immer mittwochs (on-site... every Wednesday)',
        xrayEn: 'The message states that for in-person advice ("persönliche Beratung vor Ort"), no appointment is needed on Wednesdays from 10 AM to 12 PM.',
        xrayBn: 'বার্তায় বলা হয়েছে সরাসরি পরামর্শের জন্য কোনো অ্যাপয়েন্টমেন্ট ছাড়াই প্রতি বুধবার সকাল ১০টা থেকে দুপুর ১২টার মধ্যে অফিসে আসা যাবে।',
        distractorTrap: {
          en: 'Trap: "Montags bis donnerstags" applies to phone calls, and "rund um die Uhr" applies to emails.',
          bn: 'ফাঁদ: সোম-বৃহস্পতি হলো ফোনের সময় এবং ২৪ ঘণ্টা হলো ইমেইলের জন্য—সরাসরি দেখা করার সময় শুধু বুধবার।'
        }
      }
    ],
    glossary: {
      Ausbilder: {
        word: 'der Ausbilder',
        meaningEn: 'trainer / apprenticeship instructor',
        meaningBn: 'প্রশিক্ষক (আউসবিল্ডুং তত্ত্বাবধায়ক)',
        article: 'der',
        pluralOrForms: 'die Ausbilder'
      },
      Hauptfiliale: {
        word: 'die Hauptfiliale',
        meaningEn: 'main branch',
        meaningBn: 'প্রধান শাখা',
        article: 'die',
        pluralOrForms: 'die Hauptfilialen'
      },
      Einzelhandel: {
        word: 'der Einzelhandel',
        meaningEn: 'retail trade',
        meaningBn: 'খুচরা ব্যবসা',
        article: 'der',
        pluralOrForms: 'ohne Plural'
      },
      Pflichtkurs: {
        word: 'der Pflichtkurs',
        meaningEn: 'mandatory course',
        meaningBn: 'বাধ্যতামূলক কোর্স',
        article: 'der',
        pluralOrForms: 'die Pflichtkurse'
      },
      Zwischenprüfung: {
        word: 'die Zwischenprüfung',
        meaningEn: 'intermediate exam',
        meaningBn: 'মধ্যবর্তী পরীক্ষা',
        article: 'die',
        pluralOrForms: 'die Zwischenprüfungen'
      },
      Schülerpraktikum: {
        word: 'das Schülerpraktikum',
        meaningEn: 'school internship',
        meaningBn: 'স্কুল শিক্ষার্থীদের ইন্টার্নশিপ',
        article: 'das',
        pluralOrForms: 'die Schülerpraktika'
      },
      Bescheinigung: {
        word: 'die Bescheinigung',
        meaningEn: 'certificate / official confirmation',
        meaningBn: 'প্রত্যয়নপত্র / সনদ',
        article: 'die',
        pluralOrForms: 'die Bescheinigungen'
      },
      Unfallversicherung: {
        word: 'die Unfallversicherung',
        meaningEn: 'accident insurance',
        meaningBn: 'দুর্ঘটনা বীমা',
        article: 'die',
        pluralOrForms: 'die Unfallversicherungen'
      },
      Bewerbungsmappe: {
        word: 'die Bewerbungsmappe',
        meaningEn: 'application folder / portfolio',
        meaningBn: 'আবেদনের ফাইল / ফোল্ডার',
        article: 'die',
        pluralOrForms: 'die Bewerbungsmappen'
      },
      Ausbildungsvertrag: {
        word: 'der Ausbildungsvertrag',
        meaningEn: 'apprenticeship / training contract',
        meaningBn: 'প্রশিক্ষণ চুক্তিপত্র (আউসবিল্ডুং কন্ট্রাক্ট)',
        article: 'der',
        pluralOrForms: 'die Ausbildungsverträge'
      }
    }
  },

  // ============================================================================
  // TEIL 2: Längerer Monolog (Führung durch das Ausbildungszentrum „ElectroTech“) — Fragen 11 bis 15
  // ============================================================================
  {
    id: 'hoeren-b1-l2-t2',
    lessonNumber: 2,
    part: 2,
    level: 'B1',
    title: 'Teil 2: Besuch im Ausbildungszentrum der Firma „ElectroTech“',
    titleBn: 'পর্ব ২: "ইলেকট্রোটেক" কোম্পানির প্রশিক্ষণ কেন্দ্র পরিদর্শন',
    instruction: {
      en: 'You will hear a presentation once. An instructor is guiding visitors through a company training center. Choose the correct answer (a, b, or c) for questions 11 to 15.',
      bn: 'আপনি একটি উপস্থাপনা একবার শুনবেন। একজন প্রশিক্ষক দর্শনার্থীদের একটি কোম্পানির প্রশিক্ষণ কেন্দ্র ঘুরিয়ে দেখাচ্ছেন। ১১ থেকে ১৫ নম্বর প্রশ্নের জন্য সঠিক উত্তর (a, b, অথবা c) বেছে নিন।'
    },
    playLimit: 1,
    strategyTip: {
      en: 'Remember: Teil 2 is played only ONCE. Pay attention to numbers, percentages, and contrasts (e.g., how much time is spent in the school vs. in the company, or who pays for what).',
      bn: 'মনে রাখবেন: Teil 2 মাত্র একবার শোনানো হয়। সংখ্যা, শতকরা হার এবং তুলনামূলক তথ্য (যেমন: স্কুলে কত সময় বনাম কোম্পানিতে কত সময়, কে কোন খরচ বহন করে) বিশেষভাবে খেয়াল করুন।'
    },
    dialogue: [
      {
        speaker: 'Sprecher',
        text: 'Hallo zusammen und herzlich willkommen bei unserem Tag der offenen Tür hier im Ausbildungszentrum der Firma ElectroTech! Ich bin Frank Schneider und leite hier die technische Ausbildung. Viele von Ihnen interessieren sich für eine duale Ausbildung zum Elektroniker oder zur Industriekauffrau. Ich möchte Ihnen kurz erklären, wie das genau abläuft, während wir durch unsere Lehrwerkstatt gehen. Das Wort „dual“ bedeutet, dass man an zwei Orten lernt: Im Betrieb und in der Berufsschule. Bei uns arbeiten die Auszubildenden drei Wochen am Stück hier im Unternehmen und gehen danach eine ganze Woche lang in die Berufsschule. Andere Betriebe machen das wöchentlich mit zwei Schultagen, aber wir finden den Blockunterricht deutlich effektiver, weil man sich so länger auf große Projekte konzentrieren kann. Schauen Sie hier links in unsere Übungshalle: Im ersten Ausbildungsjahr verbringen unsere jungen Leute fast die Hälfte ihrer Arbeitszeit hier in der Lehrwerkstatt. Erst ab dem zweiten Jahr wechseln sie direkt in die verschiedenen Abteilungen zu den erfahrenen Kolleginnen und Kollegen, um an echten Kundenaufträgen mitzuarbeiten. Viele Eltern fragen uns natürlich nach dem Geld. Anders als bei einem Praktikum, das bei uns meist nur zwei Wochen dauert und leider unbezahlt ist, erhalten unsere Auszubildenden vom ersten Monat an eine feste Ausbildungsvergütung. Im ersten Jahr sind das rund tausendfünfzig Euro brutto, im dritten Jahr sogar schon knapp tausenddreihundert Euro. Außerdem übernehmen wir komplett die Kosten für das Deutschlandticket sowie alle Fachbücher, die in der Schule gebraucht werden. Ein weiterer Pluspunkt bei uns: Jedem neuen Azubi wird am ersten Tag ein sogenannter „Pate“ zur Seite gestellt. Das ist kein strenger Chef, sondern ein Auszubildender aus dem zweiten oder dritten Lehrjahr, der bei Fragen zum Alltag oder zur Prüfungsvorbereitung hilft. So fühlt sich niemand allein. Und wie geht es nach der dreijährigen Ausbildung weiter? Unsere Übernahmequote liegt aktuell bei über neunzig Prozent! Wer seine Abschlussprüfung erfolgreich besteht, bekommt in der Regel sofort einen unbefristeten Arbeitsvertrag. Wer danach noch mehr erreichen möchte, kann übrigens berufsbegleitend ein Studium beginnen – auch dabei unterstützen wir unsere Mitarbeiter finanziell. Jetzt lade ich Sie ein, an den Stationen mit unseren aktuellen Azubis ins Gespräch zu kommen!'
      }
    ],
    questions: [
      {
        id: 'l2-t2-q11',
        kind: 'multiple-choice',
        prompt: {
          en: '11. How is the dual training organized at ElectroTech?\na) Two days of vocational school every single week\nb) Three weeks in the company followed by one full week at school\nc) One month in the training workshop and one month at university',
          bn: '১১. ইলেকট্রোটেক কোম্পানিতে ডুয়াল আউসবিল্ডুং কীভাবে পরিচালিত হয়?\na) প্রতি সপ্তাহে দুই দিন ভোকেশনাল স্কুলে ক্লাস\nb) কোম্পানিতে টানা তিন সপ্তাহ কাজ এবং তারপর এক পূর্ণ সপ্তাহ স্কুলে ক্লাস\nc) এক মাস ওয়ার্কশপে এবং এক মাস বিশ্ববিদ্যালয়ে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Bei uns arbeiten die Auszubildenden drei Wochen am Stück hier im Unternehmen und gehen danach eine ganze Woche lang in die Berufsschule.',
        evidenceSnippet: 'drei Wochen am Stück... Unternehmen und danach eine ganze Woche... Berufsschule',
        keyword: 'how organized (wie abläuft)',
        synonym: 'Blockunterricht (block teaching system)',
        xrayEn: 'At ElectroTech, trainees work three weeks straight in the company and then attend vocational school for one full week ("Blockunterricht").',
        xrayBn: 'ইলেকট্রোটেক-এ প্রশিক্ষণার্থীরা টানা তিন সপ্তাহ কোম্পানিতে কাজ করে এবং এরপর এক পূর্ণ সপ্তাহ ভোকেশনাল স্কুলে ("Blockunterricht") যায়।',
        distractorTrap: {
          en: 'Trap: The speaker mentions "zwei Schultagen" as what OTHER companies do ("Andere Betriebe machen das..."), not ElectroTech.',
          bn: 'ফাঁদ: বক্তা অন্য কোম্পানিগুলোর ("Andere Betriebe") উদাহরণ হিসেবে সপ্তাহে দুই দিন স্কুলের কথা উল্লেখ করেছেন।'
        }
      },
      {
        id: 'l2-t2-q12',
        kind: 'multiple-choice',
        prompt: {
          en: '12. When do apprentices start working on real customer orders in the departments?\na) Right from the first week\nb) Only after finishing the three-year training\nc) Starting in the second year of training',
          bn: '১২. প্রশিক্ষণার্থীরা কখন বিভিন্ন বিভাগে গিয়ে বাস্তব গ্রাহকের কাজে অংশ নেওয়া শুরু করে?\na) একেবারে প্রথম সপ্তাহ থেকেই\nb) তিন বছরের প্রশিক্ষণ শেষ করার পর\nc) প্রশিক্ষণের দ্বিতীয় বছর থেকে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Im ersten Ausbildungsjahr verbringen unsere jungen Leute fast die Hälfte ihrer Arbeitszeit hier in der Lehrwerkstatt. Erst ab dem zweiten Jahr wechseln sie direkt in die verschiedenen Abteilungen... um an echten Kundenaufträgen mitzuarbeiten.',
        evidenceSnippet: 'ab dem zweiten Jahr... an echten Kundenaufträgen mitzuarbeiten',
        keyword: 'real customer orders (echte Kundenaufträge)',
        synonym: 'ab dem zweiten Jahr (from the second year onward)',
        xrayEn: 'During the first year, they spend much of their time in the training workshop; only from the second year ("ab dem zweiten Jahr") do they move into departments for real customer orders.',
        xrayBn: 'প্রথম বছরে তারা বেশিরভাগ সময় লার্নিং ওয়ার্কশপে থাকে; দ্বিতীয় বছর ("ab dem zweiten Jahr") থেকে তারা বিভিন্ন বিভাগে বাস্তব গ্রাহকের অর্ডারে কাজ শুরু করে।',
        distractorTrap: {
          en: 'Trap: "Im ersten Ausbildungsjahr" refers to the time spent in the training workshop, not with real customer orders.',
          bn: 'ফাঁদ: প্রথম বছরের কথা ওয়ার্কশপের জন্য বলা হয়েছে, বাস্তব গ্রাহকের অর্ডারের জন্য নয়।'
        }
      },
      {
        id: 'l2-t2-q13',
        kind: 'multiple-choice',
        prompt: {
          en: '13. What does the company pay for in addition to the monthly training salary?\na) A two-week internship before the training\nb) Public transport ticket and school textbooks\nc) A new laptop for private use at home',
          bn: '১৩. মাসিক প্রশিক্ষণ ভাতার পাশাপাশি কোম্পানি আর কোন খরচটি বহন করে?\na) প্রশিক্ষণের আগে দুই সপ্তাহের ইন্টার্নশিপের ভাতা\nb) পাবলিক ট্রান্সপোর্টের টিকিট এবং স্কুলের পাঠ্যবই\nc) বাসায় ব্যক্তিগত ব্যবহারের জন্য একটি নতুন ল্যাপটপ'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Außerdem übernehmen wir komplett die Kosten für das Deutschlandticket sowie alle Fachbücher, die in der Schule gebraucht werden.',
        evidenceSnippet: 'Kosten für das Deutschlandticket sowie alle Fachbücher',
        keyword: 'company pays for (Kosten übernehmen)',
        synonym: 'Deutschlandticket sowie Fachbücher (public transport ticket and textbooks)',
        xrayEn: 'Besides the monthly allowance ("Ausbildungsvergütung"), ElectroTech pays completely for the Deutschlandticket and all school textbooks ("Fachbücher").',
        xrayBn: 'মাসিক বেতনের পাশাপাশি কোম্পানি সম্পূর্ণভাবে ডয়েচল্যান্ড-টিকিট (যাতায়াত পাস) এবং স্কুলের সব বইয়ের ("Fachbücher") খরচ বহন করে।',
        distractorTrap: {
          en: 'Trap: The two-week internship is explicitly described as "leider unbezahlt" (unpaid).',
          bn: 'ফাঁদ: দুই সপ্তাহের ইন্টার্নশিপটি যে অবৈতনিক ("unbezahlt"), তা বক্তা আগেই উল্লেখ করেছেন।'
        }
      },
      {
        id: 'l2-t2-q14',
        kind: 'multiple-choice',
        prompt: {
          en: '14. Who is a „Pate“ (mentor) for a new apprentice at ElectroTech?\na) A strict department boss\nb) An apprentice from the second or third year\nc) A teacher from the vocational school',
          bn: '১৪. ইলেকট্রোটেক-এ একজন নতুন প্রশিক্ষণার্থীর জন্য "Pate" (মেন্টর বা পথপ্রদর্শক) কে হন?\na) একজন কঠোর বিভাগীয় বস\nb) দ্বিতীয় বা তৃতীয় বর্ষের একজন অভিজ্ঞ প্রশিক্ষণার্থী\nc) ভোকেশনাল স্কুলের একজন শিক্ষক'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Das ist kein strenger Chef, sondern ein Auszubildender aus dem zweiten oder dritten Lehrjahr, der bei Fragen zum Alltag oder zur Prüfungsvorbereitung hilft.',
        evidenceSnippet: 'ein Auszubildender aus dem zweiten oder dritten Lehrjahr',
        keyword: 'mentor (Pate)',
        synonym: 'Auszubildender aus dem zweiten oder dritten Lehrjahr (senior apprentice)',
        xrayEn: 'A "Pate" is not a strict boss ("kein strenger Chef"), but an older apprentice from the 2nd or 3rd year who helps with daily questions and exam prep.',
        xrayBn: '"Pate" কোনো কঠোর বস নন, বরং দ্বিতীয় বা তৃতীয় বর্ষের একজন প্রশিক্ষণার্থী যিনি দৈনন্দিন কাজ ও পরীক্ষার প্রস্তুতিতে সাহায্য করেন।',
        distractorTrap: {
          en: 'Trap: "strenger Chef" is mentioned, but negated with "kein strenger Chef".',
          bn: 'ফাঁদ: "strenger Chef" শব্দটি বললেও এর আগে "kein" (না) রয়েছে।'
        }
      },
      {
        id: 'l2-t2-q15',
        kind: 'multiple-choice',
        prompt: {
          en: '15. What happens to most apprentices after passing their final exam?\na) They receive a permanent employment contract right away\nb) They have to leave the company to study at a university\nc) They get a temporary one-year contract first',
          bn: '১৫. চূড়ান্ত পরীক্ষায় পাস করার পর বেশিরভাগ প্রশিক্ষণার্থীর ক্ষেত্রে কী ঘটে?\na) তারা সাথে সাথেই একটি স্থায়ী চাকরির চুক্তিপত্র পায়\nb) বিশ্ববিদ্যালয়ে পড়ার জন্য তাদের কোম্পানি ছাড়তে হয়\nc) প্রথমে তারা এক বছরের অস্থায়ী চুক্তি পায়'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Unsere Übernahmequote liegt aktuell bei über neunzig Prozent! Wer seine Abschlussprüfung erfolgreich besteht, bekommt in der Regel sofort einen unbefristeten Arbeitsvertrag.',
        evidenceSnippet: 'sofort einen unbefristeten Arbeitsvertrag',
        keyword: 'after final exam (nach der Abschlussprüfung)',
        synonym: 'unbefristeter Arbeitsvertrag (permanent employment contract)',
        xrayEn: 'With a retention rate over 90%, anyone passing the final exam usually receives a permanent contract ("unbefristeten Arbeitsvertrag") immediately.',
        xrayBn: 'তাদের স্থায়ী চাকরিতে নেওয়ার হার ("Übernahmequote") ৯০%-এর বেশি; পরীক্ষায় পাস করলেই সাধারণত সাথে সাথে স্থায়ী চুক্তিপত্র ("unbefristeten Arbeitsvertrag") পাওয়া যায়।',
        distractorTrap: {
          en: 'Trap: University study is mentioned as an optional path alongside work ("berufsbegleitend"), not as a requirement to leave the company.',
          bn: 'ফাঁদ: পড়াশোনার কথা বলা হয়েছে চাকরির পাশাপাশি ("berufsbegleitend") করার সুযোগ হিসেবে, কোম্পানি ছেড়ে যাওয়ার জন্য নয়।'
        }
      }
    ],
    glossary: {
      Lehrwerkstatt: {
        word: 'die Lehrwerkstatt',
        meaningEn: 'training workshop',
        meaningBn: 'প্রশিক্ষণ কর্মশালা (ওয়ার্কশপ)',
        article: 'die',
        pluralOrForms: 'die Lehrwerkstätten'
      },
      Blockunterricht: {
        word: 'der Blockunterricht',
        meaningEn: 'block release classes (full weeks at school)',
        meaningBn: 'ব্লক ক্লাস পদ্ধতি (একটানা পূর্ণ সপ্তাহ স্কুল)',
        article: 'der',
        pluralOrForms: 'ohne Plural'
      },
      Kundenauftrag: {
        word: 'der Kundenauftrag',
        meaningEn: 'customer order',
        meaningBn: 'গ্রাহকের অর্ডার / কাজ',
        article: 'der',
        pluralOrForms: 'die Kundenaufträge'
      },
      Ausbildungsvergütung: {
        word: 'die Ausbildungsvergütung',
        meaningEn: 'apprenticeship allowance / salary',
        meaningBn: 'আউসবিল্ডুং ভাতা / প্রশিক্ষণকালীন বেতন',
        article: 'die',
        pluralOrForms: 'die Ausbildungsvergütungen'
      },
      brutto: {
        word: 'brutto',
        meaningEn: 'gross (before taxes/deductions)',
        meaningBn: 'মোট বেতন (কর কাটার আগে)',
        pluralOrForms: 'Adjektiv / Adverb'
      },
      Fachbuch: {
        word: 'das Fachbuch',
        meaningEn: 'specialist textbook',
        meaningBn: 'বিষয়ভিত্তিক পাঠ্যবই',
        article: 'das',
        pluralOrForms: 'die Fachbücher'
      },
      Übernahmequote: {
        word: 'die Übernahmequote',
        meaningEn: 'retention / hiring rate after training',
        meaningBn: 'প্রশিক্ষণ শেষে স্থায়ীভাবে চাকরিতে নেওয়ার হার',
        article: 'die',
        pluralOrForms: 'die Übernahmequoten'
      },
      unbefristet: {
        word: 'unbefristet',
        meaningEn: 'permanent / open-ended (contract)',
        meaningBn: 'স্থায়ী / মেয়াদহীন',
        pluralOrForms: 'Adjektiv'
      },
      berufsbegleitend: {
        word: 'berufsbegleitend',
        meaningEn: 'part-time alongside a job / extra-occupational',
        meaningBn: 'চাকরির পাশাপাশি',
        pluralOrForms: 'Adjektiv / Adverb'
      }
    }
  },

  // ============================================================================
  // TEIL 3: Informelles Gespräch (Hannah & Jonas über Praktikum & Vorstellungsgespräch) — Fragen 16 bis 22
  // ============================================================================
  {
    id: 'hoeren-b1-l2-t3',
    lessonNumber: 2,
    part: 3,
    level: 'B1',
    title: 'Teil 3: Gespräch über ein Praktikum und ein Vorstellungsgespräch',
    titleBn: 'পর্ব ৩: ইন্টার্নশিপের অভিজ্ঞতা ও আউসবিল্ডুং ইন্টারভিউ নিয়ে দুজনের কথোপকথন',
    instruction: {
      en: 'You will hear an informal conversation between two friends (Hannah and Jonas) once. Decide whether statements 16 to 22 are True (Richtig) or False (Falsch).',
      bn: 'আপনি দুই বন্ধু হান্না ও ইয়োনাস-এর মধ্যে একটি অনানুষ্ঠানিক কথোপকথন একবার শুনবেন। ১৬ থেকে ২২ নম্বর বিবৃতিগুলো সত্য (Richtig) না মিথ্যা (Falsch) তা নির্ণয় করুন।'
    },
    playLimit: 1,
    strategyTip: {
      en: 'In Teil 3, listen for emotional reactions (disappointment, surprise, relief) and changes in plans. Often a speaker started with one expectation and discovered something different in reality.',
      bn: 'Teil 3-তে বক্তাদের আবেগপূর্ণ প্রতিক্রিয়া (হতাশা, বিস্ময়, স্বস্তি) এবং পরিকল্পনার পরিবর্তন খেয়াল করুন। অনেক সময় বক্তা প্রথমে একরকম আশা করেন, কিন্তু বাস্তবে ভিন্ন অভিজ্ঞতা পান।'
    },
    dialogue: [
      {
        speaker: 'Mann',
        text: 'Hey Hannah! Endlich sehen wir uns mal wieder. Wie war eigentlich dein vierwöchiges Praktikum im Grandhotel am See? Du warst doch so aufgeregt!'
      },
      {
        speaker: 'Frau',
        text: 'Hi Jonas! Ach, ehrlich gesagt war es ganz anders, als ich gedacht hatte. Ich wollte ja unbedingt etwas über Eventmanagement und Gästebetreuung lernen, aber in den ersten zwei Wochen musste ich fast nur Akten sortieren und Handtücher zählen.'
      },
      {
        speaker: 'Mann',
        text: 'Oh nein, im Ernst? Das klingt ja ziemlich langweilig! Hast du dich denn gar nicht beschwert?'
      },
      {
        speaker: 'Frau',
        text: 'Doch, nach der zweiten Woche habe ich vorsichtig mit der Chefin gesprochen. Zum Glück hat sie total positiv reagiert und sich sogar entschuldigt. Danach durfte ich endlich an der Rezeption mithelfen und bei der Planung einer großen Hochzeit assistieren. Das hat dann richtig Spaß gemacht!'
      },
      {
        speaker: 'Mann',
        text: 'Na, immerhin! Und willst du jetzt nach dem Abitur wirklich eine Ausbildung zur Hotelfachfrau machen, oder überlegst du es dir noch mal?'
      },
      {
        speaker: 'Frau',
        text: 'Hm, die Arbeit mit den Gästen fand ich super, aber die Arbeitszeiten im Hotel sind echt hart. Fast jedes Wochenende und oft bis spät abends zu arbeiten – das kann ich mir für die nächsten Jahre ehrlich gesagt nicht vorstellen. Deshalb suche ich mir jetzt lieber einen Ausbildungsplatz als Veranstaltungskauffrau in einer Agentur.'
      },
      {
        speaker: 'Mann',
        text: 'Verstehe ich total! Da hat man meistens geregeltere Arbeitszeiten. Ich stecke übrigens auch mitten in den Bewerbungen. Gestern hatte ich mein allererstes Vorstellungsgespräch für eine Ausbildung zum Mechatroniker bei einer Autofirma!'
      },
      {
        speaker: 'Frau',
        text: 'Wow, erzähl mal! Wie ist es gelaufen? Warst du sehr nervös?'
      },
      {
        speaker: 'Mann',
        text: 'Und wie! Als ich vor dem großen Gebäude stand, hatte ich weiche Knie. Aber der Ausbilder war total locker. Wir haben gar nicht lange über meine Schulnoten geredet, sondern sind direkt in die Werkstatt gegangen. Dort musste ich an einem kleinen Motor zeigen, wie ich eine Schraube löse und einen Schaltplan lese.'
      },
      {
        speaker: 'Frau',
        text: 'Echt? Einen praktischen Test direkt beim Gespräch? Hast du das denn hingekriegt?'
      },
      {
        speaker: 'Mann',
        text: 'Ja, zum Glück! Mein Vater schraubt ja am Wochenende oft an alten Motorrädern herum, und da habe ich früher immer zugeschaut und geholfen. Außerdem hatte ich mich vorher auf der Firmenwebseite genau informiert, welche Produkte sie herstellen. Das fand der Chef richtig gut.'
      },
      {
        speaker: 'Frau',
        text: 'Das klingt doch nach einer sicheren Zusage! Wann bekommst du denn Bescheid?'
      },
      {
        speaker: 'Mann',
        text: 'Leider erst in zwei Wochen, weil sie noch sechs andere Bewerber einladen. Aber nächste Woche darf ich schon für zwei Tage zum Probearbeiten kommen, damit ich das Team kennenlerne.'
      },
      {
        speaker: 'Frau',
        text: 'Super, ich drücke dir ganz fest die Daumen! Sag mir sofort Bescheid, wenn der Vertrag unterschrieben ist, dann gehen wir Pizza essen!'
      },
      {
        speaker: 'Mann',
        text: 'Abgemacht! Und du schickst mir gleich mal die Namen der Eventagenturen, vielleicht kenne ich da noch jemanden.'
      }
    ],
    questions: [
      {
        id: 'l2-t3-q16',
        kind: 'true-false',
        prompt: {
          en: '16. From the very beginning of her internship, Hannah was allowed to take care of hotel guests.',
          bn: '১৬. ইন্টার্নশিপের একদম শুরু থেকেই হান্না হোটেলের অতিথিদের দেখাশোনা করার সুযোগ পেয়েছিল।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'aber in den ersten zwei Wochen musste ich fast nur Akten sortieren und Handtücher zählen.',
        evidenceSnippet: 'in den ersten zwei Wochen... nur Akten sortieren und Handtücher zählen',
        keyword: 'from the beginning (von Anfang an)',
        synonym: 'in den ersten zwei Wochen nur Akten sortieren (first two weeks only sorting files)',
        xrayEn: 'During the first two weeks, Hannah only had to sort files and count towels. She only got to work at the reception after talking to her boss.',
        xrayBn: 'প্রথম দুই সপ্তাহ হান্নাকে শুধু ফাইল গোছাতে ও তোয়ালে গুনতে হয়েছিল; বসের সাথে কথা বলার পরই সে রিসেপশনে কাজ করার সুযোগ পায়।',
        distractorTrap: {
          en: 'Trap: She WANTED to learn guest care ("wollte... Gästebetreuung lernen") and later did it, but NOT from the beginning.',
          bn: 'ফাঁদ: সে শুরুতে এটি শিখতে চেয়েছিল ("wollte") এবং শেষদিকে করেছেও, কিন্তু প্রথম দুই সপ্তাহ তাকে অন্য কাজ করতে হয়েছিল।'
        }
      },
      {
        id: 'l2-t3-q17',
        kind: 'true-false',
        prompt: {
          en: '17. Hannah’s boss got angry when Hannah complained about her tasks.',
          bn: '১৭. হান্না নিজের কাজ নিয়ে অভিযোগ করায় তার বস রেগে গিয়েছিলেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Zum Glück hat sie total positiv reagiert und sich sogar entschuldigt.',
        evidenceSnippet: 'total positiv reagiert und sich sogar entschuldigt',
        keyword: 'got angry (wurde wütend)',
        synonym: 'positiv reagiert und sich entschuldigt (reacted positively and apologized)',
        xrayEn: 'Her boss did not get angry; on the contrary, she reacted very positively ("total positiv reagiert") and even apologized.',
        xrayBn: 'তার বস মোটেও রেগে যাননি; বরং তিনি খুব ইতিবাচকভাবে বিষয়টি নিয়েছিলেন এবং ক্ষমাও চেয়েছিলেন ("sich sogar entschuldigt")।',
        distractorTrap: {
          en: 'Trap: You might expect a negative reaction after "beschwert" (complained), so listen closely to "total positiv".',
          bn: 'ফাঁদ: অভিযোগ ("beschwert") করার কথা শুনে বসের নেতিবাচক প্রতিক্রিয়ার কথা মনে হতে পারে, কিন্তু তিনি ইতিবাচক ছিলেন।'
        }
      },
      {
        id: 'l2-t3-q18',
        kind: 'true-false',
        prompt: {
          en: '18. Hannah has decided against an apprenticeship in a hotel because of the working hours.',
          bn: '১৮. কাজের সময়ের কারণে হান্না হোটেলে আউসবিল্ডুং না করার সিদ্ধান্ত নিয়েছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'aber die Arbeitszeiten im Hotel sind echt hart. Fast jedes Wochenende und oft bis spät abends zu arbeiten – das kann ich mir für die nächsten Jahre ehrlich gesagt nicht vorstellen. Deshalb suche ich mir jetzt lieber einen Ausbildungsplatz als Veranstaltungskauffrau in einer Agentur.',
        evidenceSnippet: 'Arbeitszeiten im Hotel sind echt hart... Deshalb suche ich mir... in einer Agentur',
        keyword: 'working hours (Arbeitszeiten)',
        synonym: 'Wochenende und spät abends (weekends and late evenings)',
        xrayEn: 'Hannah loves working with guests, but finds hotel hours (weekends and late evenings) too hard and therefore wants to train at an event agency instead.',
        xrayBn: 'অতিথিদের সাথে কাজ ভালো লাগলেও সপ্তাহান্তে ও গভীর রাত পর্যন্ত হোটেলের কঠোর কাজের সময়ের ("Arbeitszeiten") কারণে সে এজেন্সিতে আউসবিল্ডুং খুঁজছে।',
        distractorTrap: {
          en: 'Trap: She says she liked working with guests ("fand ich super"), which might distract from her final decision.',
          bn: 'ফাঁদ: অতিথিদের সাথে কাজ তার ভালো লেগেছিল, কিন্তু চূড়ান্ত সিদ্ধান্তটি কাজের সময়ের কারণে ভিন্ন।'
        }
      },
      {
        id: 'l2-t3-q19',
        kind: 'true-false',
        prompt: {
          en: '19. During Jonas’s interview, they spent most of the time discussing his school grades.',
          bn: '১৯. ইয়োনাসের ইন্টারভিউয়ে বেশিরভাগ সময় তার স্কুলের নম্বর (গ্রেড) নিয়ে আলোচনা হয়েছিল।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Wir haben gar nicht lange über meine Schulnoten geredet, sondern sind direkt in die Werkstatt gegangen.',
        evidenceSnippet: 'gar nicht lange über meine Schulnoten geredet, sondern direkt in die Werkstatt',
        keyword: 'most time discussing grades (lange über Schulnoten geredet)',
        synonym: 'gar nicht lange... sondern direkt in die Werkstatt (not long at all, straight to workshop)',
        xrayEn: 'Jonas says they did NOT talk long about his grades ("gar nicht lange über meine Schulnoten geredet") and instead went straight into the workshop for a practical test.',
        xrayBn: 'ইয়োনাস জানায় তারা স্কুলের নম্বর নিয়ে তেমন কথাই বলেনি, বরং সরাসরি ওয়ার্কশপে গিয়ে ব্যবহারিক পরীক্ষা নিয়েছে।',
        distractorTrap: {
          en: 'Trap: "Schulnoten" is mentioned directly, but negated with "gar nicht lange".',
          bn: 'ফাঁদ: "Schulnoten" শব্দটি থাকলেও তার আগে "gar nicht lange" থাকায় অর্থ পাল্টে গেছে।'
        }
      },
      {
        id: 'l2-t3-q20',
        kind: 'true-false',
        prompt: {
          en: '20. Jonas had learned some practical skills for the test by helping his father.',
          bn: '২০. বাবার কাজে সাহায্য করার মাধ্যমে ইয়োনাস পরীক্ষার জন্য কিছু ব্যবহারিক দক্ষতা আগেই শিখেছিল।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Mein Vater schraubt ja am Wochenende oft an alten Motorrädern herum, und da habe ich früher immer zugeschaut und geholfen.',
        evidenceSnippet: 'Mein Vater schraubt... an alten Motorrädern... immer zugeschaut und geholfen',
        keyword: 'helping his father (dem Vater geholfen)',
        synonym: 'an alten Motorrädern herumschrauben (working on old motorcycles)',
        xrayEn: 'Jonas succeeded in the practical engine test because he used to watch and help his father repair old motorcycles on weekends.',
        xrayBn: 'ইয়োনাস তার বাবার সাথে পুরোনো মোটরসাইকেল মেরামতের কাজে সাহায্য করত বলেই ইন্টারভিউয়ের ব্যবহারিক পরীক্ষায় সফল হয়েছে।',
        distractorTrap: {
          en: 'Trap: He didn’t take a course; the skill came informally from helping his dad ("zugeschaut und geholfen").',
          bn: 'ফাঁদ: সে কোনো প্রাতিষ্ঠানিক কোর্স করেনি, বরং বাবাকে সাহায্য করেই শিখেছিল।'
        }
      },
      {
        id: 'l2-t3-q21',
        kind: 'true-false',
        prompt: {
          en: '21. Jonas has already received the final job offer from the car company.',
          bn: '২১. ইয়োনাস ইতিমধ্যেই গাড়ি কোম্পানির পক্ষ থেকে চাকরির চূড়ান্ত নিশ্চিতকরণ পেয়ে গেছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Wann bekommst du denn Bescheid? — Leider erst in zwei Wochen, weil sie noch sechs andere Bewerber einladen.',
        evidenceSnippet: 'Leider erst in zwei Wochen... noch sechs andere Bewerber',
        keyword: 'already received final offer (schon Zusage bekommen)',
        synonym: 'Bescheid erst in zwei Wochen (decision only in two weeks)',
        xrayEn: 'Hannah thinks it sounds like a guaranteed acceptance, but Jonas clarifies he will only get an answer in two weeks because six other candidates are still being interviewed.',
        xrayBn: 'হান্না ভেবেছিল চাকরিটা নিশ্চিত হয়ে গেছে, কিন্তু ইয়োনাস জানায় আরও ছয়জন প্রার্থীর ইন্টারভিউ বাকি থাকায় সে দুই সপ্তাহ পর উত্তর পাবে।',
        distractorTrap: {
          en: 'Trap: Hannah says "klingt doch nach einer sicheren Zusage!", which is her guess, not the reality.',
          bn: 'ফাঁদ: হান্না অনুমান করে "sicheren Zusage" বলে, কিন্তু ইয়োনাস তা নাকচ করে দুই সপ্তাহ অপেক্ষার কথা বলে।'
        }
      },
      {
        id: 'l2-t3-q22',
        kind: 'true-false',
        prompt: {
          en: '22. Next week, Jonas will spend two days doing trial work at the company.',
          bn: '২২. আগামী সপ্তাহে ইয়োনাস কোম্পানিতে দুই দিন পরীক্ষামূলক কাজ (Probearbeiten) করবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Aber nächste Woche darf ich schon für zwei Tage zum Probearbeiten kommen, damit ich das Team kennenlerne.',
        evidenceSnippet: 'nächste Woche... für zwei Tage zum Probearbeiten kommen',
        keyword: 'trial work (Probearbeiten)',
        synonym: 'zwei Tage zum Probearbeiten (two days of trial work)',
        xrayEn: 'Before the final decision in two weeks, Jonas is invited for two days of trial work ("Probearbeiten") next week to meet the team.',
        xrayBn: 'চূড়ান্ত ফলাফলের আগেই আগামী সপ্তাহে টিমের সাথে পরিচিত হওয়ার জন্য ইয়োনাসকে দুই দিনের "Probearbeiten" (পরীক্ষামূলক কাজ)-এর জন্য ডাকা হয়েছে।',
        distractorTrap: {
          en: 'Trap: Do not confuse the two-week wait for the decision ("in zwei Wochen") with the two days of trial work ("für zwei Tage").',
          bn: 'ফাঁদ: ফলাফলের দুই সপ্তাহ ("zwei Wochen") এবং পরীক্ষামূলক কাজের দুই দিন ("zwei Tage") আলাদা তথ্য।'
        }
      }
    ],
    glossary: {
      Gästebetreuung: {
        word: 'die Gästebetreuung',
        meaningEn: 'guest service / guest care',
        meaningBn: 'অতিথি সেবা / আপ্যায়ন',
        article: 'die',
        pluralOrForms: 'ohne Plural'
      },
      beschweren: {
        word: 'sich beschweren',
        meaningEn: 'to complain',
        meaningBn: 'অভিযোগ করা',
        pluralOrForms: 'beschwert sich, beschwerte sich, hat sich beschwert'
      },
      Veranstaltungskauffrau: {
        word: 'die Veranstaltungskauffrau',
        meaningEn: 'event management specialist (female)',
        meaningBn: 'ইভেন্ট ম্যানেজমেন্ট বিশেষজ্ঞ (নারী)',
        article: 'die',
        pluralOrForms: 'die Veranstaltungskauffrauen'
      },
      Mechatroniker: {
        word: 'der Mechatroniker',
        meaningEn: 'mechatronics technician',
        meaningBn: 'মেকাট্রনিক্স টেকনিশিয়ান',
        article: 'der',
        pluralOrForms: 'die Mechatroniker'
      },
      Schaltplan: {
        word: 'der Schaltplan',
        meaningEn: 'circuit diagram / wiring schematic',
        meaningBn: 'সার্কিট ডায়াগ্রাম / বৈদ্যুতিক নকশা',
        article: 'der',
        pluralOrForms: 'die Schaltpläne'
      },
      hingekriegt: {
        word: 'hinkriegen',
        meaningEn: 'to manage / pull something off (colloquial)',
        meaningBn: 'সফলভাবে করে ফেলা',
        pluralOrForms: 'kriegt hin, kriegte hin, hat hingekriegt'
      },
      Zusage: {
        word: 'die Zusage',
        meaningEn: 'acceptance / job offer confirmation',
        meaningBn: 'সম্মতি / চাকরির চূড়ান্ত প্রস্তাব',
        article: 'die',
        pluralOrForms: 'die Zusagen'
      },
      Probearbeiten: {
        word: 'das Probearbeiten',
        meaningEn: 'trial work / work trial',
        meaningBn: 'পরীক্ষামূলক কাজ',
        article: 'das',
        pluralOrForms: 'ohne Plural'
      },
      Daumen_drücken: {
        word: 'jemandem die Daumen drücken',
        meaningEn: 'to keep one’s fingers crossed for someone',
        meaningBn: 'কারো সাফল্যের জন্য শুভকামনা জানানো',
        pluralOrForms: 'Redewendung'
      }
    }
  },

  // ============================================================================
  // TEIL 4: Radio-Talkshow („Studium oder duale Ausbildung?“) — Fragen 23 bis 30
  // ============================================================================
  {
    id: 'hoeren-b1-l2-t4',
    lessonNumber: 2,
    part: 4,
    level: 'B1',
    title: 'Teil 4: Radiodiskussion „Studium oder duale Ausbildung – was ist heute besser?“',
    titleBn: 'পর্ব ৪: রেডিও টকশো "বিশ্ববিদ্যালয়ে পড়া নাকি ডুয়াল আউসবিল্ডুং – আজকের দিনে কোনটি ভালো?"',
    instruction: {
      en: 'You will hear a radio talk show twice. The moderator (Herr Brandt) is talking with Sabine Hoffmann (IHK apprenticeship counselor) and Tim Richter (apprentice in his third year). For statements 23 to 30, decide who says what: a) Moderator, b) Sabine Hoffmann (Gast 1), or c) Tim Richter (Gast 2).',
      bn: 'আপনি একটি রেডিও টকশো দুইবার শুনবেন। মডারেটর (হের ব্রান্ডট) কথা বলছেন আইএইচকে-এর প্রশিক্ষণ পরামর্শদাতা সাবিনে হফমান (Gast 1) এবং তৃতীয় বর্ষের আউসবিল্ডুং শিক্ষার্থী টিম রিখটার (Gast 2)-এর সাথে। ২৩ থেকে ৩০ নম্বর প্রশ্নে প্রতিটি কথা কে বলেছেন তা বেছে নিন: a) মডারেটর, b) সাবিনে হফমান, নাকি c) টিম রিখটার।'
    },
    playLimit: 2,
    strategyTip: {
      en: 'In Teil 4, notice the roles of the speakers: Sabine Hoffmann (Gast 1) gives expert statistics, labor market insights, and advice for parents; Tim Richter (Gast 2) shares personal experiences as a trainee who quit university; the Moderator asks questions and reacts to listeners.',
      bn: 'Teil 4-এ বক্তাদের ভূমিকা বুঝে নিন: সাবিনে হফমান (Gast 1) শ্রমবাজারের তথ্য, পরিসংখ্যান ও অভিভাবকদের উদ্দেশ্যে পরামর্শ দেন; টিম রিখটার (Gast 2) বিশ্ববিদ্যালয় ছেড়ে আউসবিল্ডুং বেছে নেওয়ার ব্যক্তিগত অভিজ্ঞতা বলেন; আর মডারেটর প্রশ্ন করেন ও দর্শকদের প্রতিক্রিয়া জানান।'
    },
    dialogue: [
      {
        speaker: 'Moderator',
        text: 'Guten Abend, liebe Hörerinnen und Hörer, willkommen bei „Bildung & Karriere“! Ich bin Michael Brandt. Nach dem Schulabschluss stehen viele junge Menschen vor einer großen Frage: Soll ich an der Universität studieren oder lieber eine duale Ausbildung machen? Während die Hörsäle immer voller werden, klagen viele Handwerks- und Industriebetriebe über fehlende Bewerber. Darüber spreche ich heute mit Sabine Hoffmann, Ausbildungsberaterin bei der Industrie- und Handelskammer, und mit Tim Richter, der nach einem abgebrochenen Studium nun im dritten Jahr eine Ausbildung zum IT-Kaufmann macht. Schön, dass Sie beide hier sind!'
      },
      {
        speaker: 'Gast 1',
        text: 'Guten Abend, Herr Brandt! Ich freue mich auf die Diskussion.'
      },
      {
        speaker: 'Gast 2',
        text: 'Hallo zusammen, danke für die Einladung!'
      },
      {
        speaker: 'Moderator',
        text: 'Frau Hoffmann, starten wir mit den Fakten. Warum entscheiden sich heute so viele Abiturienten automatisch für ein Studium, obwohl der Arbeitsmarkt dringend Fachkräfte mit Ausbildung sucht?'
      },
      {
        speaker: 'Gast 1',
        text: 'Das hat viel mit dem Image zu tun, Herr Brandt. Viele Eltern denken leider immer noch, dass man nur mit einem Master-Abschluss richtig Geld verdienen und Karriere machen kann. Dabei zeigen unsere Statistiken längst das Gegenteil: Ein gut ausgebildeter Meister im Handwerk oder ein Techniker verdient heute oft genauso viel – und manchmal sogar mehr – als ein Geisteswissenschaftler mit Universitätsdiplom.'
      },
      {
        speaker: 'Gast 2',
        text: 'Das kann ich aus eigener Erfahrung nur bestätigen! Ich habe nach dem Abi zuerst zwei Semester BWL studiert, weil alle meine Freunde an die Uni gegangen sind. Aber mir war das alles viel zu theoretisch. Ich saß mit dreihundert Leuten im Hörsaal und wusste gar nicht, wofür ich die ganzen Formeln eigentlich lerne. Als ich dann meine Ausbildung angefangen habe, war ich sofort begeistert, weil ich ab dem ersten Tag echte Verantwortung übernehmen durfte.'
      },
      {
        speaker: 'Moderator',
        text: 'Das war sicher kein leichter Schritt, das Studium abzubrechen, Tim. Wie haben denn Ihre Eltern darauf reagiert, als Sie gesagt haben: Ich verlasse die Uni?'
      },
      {
        speaker: 'Gast 2',
        text: 'Am Anfang waren meine Eltern tatsächlich ziemlich schockiert und enttäuscht. Sie hatten Angst, dass ich meine Zukunft wegwerfe. Aber als sie gesehen haben, wie viel Freude ich plötzlich an der Arbeit habe und dass ich bereits mein eigenes Geld verdiene und nicht mehr von ihnen abhängig bin, waren sie sehr stolz auf mich.'
      },
      {
        speaker: 'Gast 1',
        text: 'Das hören wir in unserer Beratung fast jede Woche! Ein großes Problem ist aber auch, dass viele Betriebe selbst schuld sind, wenn Jugendliche abspringen. Manchmal werden Auszubildende in den ersten Monaten zu wenig betreut oder bekommen nur langweilige Hilfsarbeiten. Eine gute Ausbildung braucht qualifizierte Ausbilder, die sich Zeit nehmen und Feedback geben.'
      },
      {
        speaker: 'Moderator',
        text: 'Ein wichtiger Punkt zur Qualität in den Betrieben! Apropos: Ein Hörer hat uns gerade eine Sprachnachricht geschickt. Er fragt, ob man in Deutschland nach einer Lehre überhaupt noch international arbeiten kann, oder ob man dafür unbedingt einen Bachelor-Titel braucht. Frau Hoffmann?'
      },
      {
        speaker: 'Gast 1',
        text: 'Unser duales Ausbildungssystem genießt weltweit einen hervorragenden Ruf! Viele deutsche Firmen schicken ihre ausgebildeten Fachkräfte regelmäßig an Standorte ins Ausland, zum Beispiel in die USA oder nach Asien. Außerdem gibt es heute tolle Programme wie „Erasmus+“, mit denen schon Azubis für mehrere Wochen ein Praktikum im europäischen Ausland machen können.'
      },
      {
        speaker: 'Gast 2',
        text: 'Ja, genau das habe ich letztes Jahr gemacht! Über so ein Programm war ich sechs Wochen lang in Dublin bei einer Partnerfirma. Mein Englisch hat sich dadurch enorm verbessert, und für mein Abschlussprojekt habe ich dort super Ideen gesammelt. Übrigens denke ich nicht, dass nach der Ausbildung Schluss mit dem Lernen ist: Ich möchte nach der Prüfung noch eine Weiterbildung zum Fachwirt machen.'
      },
      {
        speaker: 'Moderator',
        text: 'Sie zeigen also, dass man mit einer Ausbildung keineswegs in einer Sackgasse landet. Wenn wir zum Schluss noch einen Blick nach vorn werfen: Welche Rolle spielen denn die digitalen Medien bei der Suche nach guten Azubis?'
      },
      {
        speaker: 'Gast 1',
        text: 'Eine riesige! Klassische Zeitungsanzeigen liest heute kein Sechzehnjähriger mehr. Unternehmen, die junge Talente finden wollen, müssen auf Plattformen wie Instagram oder TikTok authentisch zeigen, wie der Arbeitsalltag bei ihnen aussieht – am besten durch kurze Videos von ihren eigenen Azubis.'
      },
      {
        speaker: 'Gast 2',
        text: 'Stimmt total! Ich habe meinen jetzigen Ausbildungsbetrieb tatsächlich über ein kurzes Video in den sozialen Medien entdeckt. Wenn man sieht, dass die Leute im Team Spaß haben und ehrlich über ihren Beruf erzählen, bewirbt man sich viel lieber als auf eine trockene Textanzeige.'
      },
      {
        speaker: 'Moderator',
        text: 'Das ist ein perfekter Tipp für alle Unternehmen! Vielen Dank an Sabine Hoffmann und Tim Richter für diese offenen und praxisnahen Einblicke!'
      }
    ],
    questions: [
      {
        id: 'l2-t4-q23',
        kind: 'multiple-choice',
        prompt: {
          en: '23. Master craftsman or technician graduates often earn as much as, or more than, some university graduates.\na) Moderator (Michael Brandt)\nb) Sabine Hoffmann (Gast 1)\nc) Tim Richter (Gast 2)',
          bn: '২৩. দক্ষ কারিগর (Meister) বা টেকনিশিয়ানরা প্রায়ই কিছু বিশ্ববিদ্যালয় গ্র্যাজুয়েটের সমান বা তার চেয়েও বেশি উপার্জন করেন।\na) মডারেটর (মাইকেল ব্রান্ডট)\nb) সাবিনে হফমান (Gast 1)\nc) টিম রিখটার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Ein gut ausgebildeter Meister im Handwerk oder ein Techniker verdient heute oft genauso viel – und manchmal sogar mehr – als ein Geisteswissenschaftler mit Universitätsdiplom.',
        evidenceSnippet: 'Meister... verdient heute oft genauso viel – und manchmal sogar mehr',
        keyword: 'earn as much or more (genauso viel oder mehr verdienen)',
        synonym: 'Geisteswissenschaftler mit Universitätsdiplom (humanities university graduate)',
        xrayEn: 'Sabine Hoffmann (Gast 1) cites statistics to disprove the myth held by many parents that only a university master’s degree leads to good pay.',
        xrayBn: 'সাবিনে হফমান (Gast 1) পরিসংখ্যান তুলে ধরে বলেন যে একজন দক্ষ মেইস্টার বা টেকনিশিয়ান প্রায়ই বিশ্ববিদ্যালয়ের গ্র্যাজুয়েটের সমান বা বেশি আয় করেন।',
        distractorTrap: {
          en: 'Trap: Tim Richter replies "Das kann ich aus eigener Erfahrung nur bestätigen!", but the salary comparison came from Hoffmann.',
          bn: 'ফাঁদ: টিম রিখটার পরের লাইনে সমর্থন জানালেও বেতনের তুলনামূলক তথ্যটি সাবিনে হফমান দিয়েছেন।'
        }
      },
      {
        id: 'l2-t4-q24',
        kind: 'multiple-choice',
        prompt: {
          en: '24. University studies felt too theoretical, whereas apprenticeship offered real responsibility from day one.\na) Moderator (Michael Brandt)\nb) Sabine Hoffmann (Gast 1)\nc) Tim Richter (Gast 2)',
          bn: '২৪. বিশ্ববিদ্যালয়ের পড়াশোনা খুব বেশি তাত্ত্বিক ছিল, অথচ আউসবিল্ডুংয়ে প্রথম দিন থেকেই বাস্তব দায়িত্ব পাওয়া গেছে।\na) মডারেটর (মাইকেল ব্রান্ডট)\nb) সাবিনে হফমান (Gast 1)\nc) টিম রিখটার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Aber mir war das alles viel zu theoretisch. Ich saß mit dreihundert Leuten im Hörsaal... Als ich dann meine Ausbildung angefangen habe, war ich sofort begeistert, weil ich ab dem ersten Tag echte Verantwortung übernehmen durfte.',
        evidenceSnippet: 'viel zu theoretisch... ab dem ersten Tag echte Verantwortung',
        keyword: 'too theoretical / real responsibility (zu theoretisch / echte Verantwortung)',
        synonym: 'mit 300 Leuten im Hörsaal (with 300 people in the lecture hall)',
        xrayEn: 'Tim Richter (Gast 2) explains why he quit his Business Administration (BWL) studies after two semesters and loved starting his Ausbildung.',
        xrayBn: 'টিম রিখটার (Gast 2) জানান কেন বিবিএ (BWL) পড়া তার কাছে বেশি তাত্ত্বিক লেগেছিল এবং আউসবিল্ডুংয়ে প্রথম দিন থেকেই বাস্তব দায়িত্ব পেয়ে তিনি মুগ্ধ হয়েছিলেন।',
        distractorTrap: {
          en: 'Trap: The Moderator briefly mentions Tim’s dropped-out studies in the introduction, but Tim gives the reason and feelings.',
          bn: 'ফাঁদ: মডারেটর শুরুতে টিমের পড়াশোনা ছাড়ার প্রসঙ্গ তুললেও তাত্ত্বিক বনাম বাস্তব দায়িত্বের কথাটি টিম নিজে বলেছেন।'
        }
      },
      {
        id: 'l2-t4-q25',
        kind: 'multiple-choice',
        prompt: {
          en: '25. Earning his own money and becoming financially independent made his parents proud.\na) Moderator (Michael Brandt)\nb) Sabine Hoffmann (Gast 1)\nc) Tim Richter (Gast 2)',
          bn: '২৫. নিজে উপার্জন করা এবং আর্থিকভাবে স্বাবলম্বী হওয়া দেখে তার বাবা-মা গর্বিত হয়েছিলেন।\na) মডারেটর (মাইকেল ব্রান্ডট)\nb) সাবিনে হফমান (Gast 1)\nc) টিম রিখটার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Aber als sie gesehen haben, wie viel Freude ich plötzlich an der Arbeit habe und dass ich bereits mein eigenes Geld verdiene und nicht mehr von ihnen abhängig bin, waren sie sehr stolz auf mich.',
        evidenceSnippet: 'mein eigenes Geld verdiene... waren sie sehr stolz auf mich',
        keyword: 'financially independent / parents proud (eigenes Geld / stolz)',
        synonym: 'nicht mehr von ihnen abhängig bin (no longer dependent on them)',
        xrayEn: 'Tim Richter (Gast 2) describes how his parents were initially shocked when he left university, but became proud once he earned his own money.',
        xrayBn: 'টিম রিখটার (Gast 2) বলেন, শুরুতে বাবা-মা হতাশ হলেও পরে নিজের উপার্জন ও স্বাবলম্বিতা দেখে তারা গর্বিত হয়েছিলেন।',
        distractorTrap: {
          en: 'Trap: Hoffmann earlier mentioned parents’ general opinions, so don’t confuse general parents with Tim’s personal story about his parents.',
          bn: 'ফাঁদ: সাবিনে হফমান সাধারণ অভিভাবকদের ধারণার কথা বলেছেন, কিন্তু নিজের উপার্জনে বাবা-মায়ের গর্বের গল্পটি টিমের।'
        }
      },
      {
        id: 'l2-t4-q26',
        kind: 'multiple-choice',
        prompt: {
          en: '26. Some companies lose apprentices because they only give them boring assistant tasks and poor supervision.\na) Moderator (Michael Brandt)\nb) Sabine Hoffmann (Gast 1)\nc) Tim Richter (Gast 2)',
          bn: '২৬. কিছু কোম্পানি প্রশিক্ষণার্থীদের হারায় কারণ তারা তাদের শুধু বিরক্তিকর সাধারণ কাজ দেয় এবং ঠিকমতো তত্ত্বাবধান করে না।\na) মডারেটর (মাইকেল ব্রান্ডট)\nb) সাবিনে হফমান (Gast 1)\nc) টিম রিখটার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Ein großes Problem ist aber auch, dass viele Betriebe selbst schuld sind, wenn Jugendliche abspringen. Manchmal werden Auszubildende in den ersten Monaten zu wenig betreut oder bekommen nur langweilige Hilfsarbeiten.',
        evidenceSnippet: 'Betriebe selbst schuld... zu wenig betreut oder... langweilige Hilfsarbeiten',
        keyword: 'lose apprentices (Jugendliche abspringen)',
        synonym: 'zu wenig betreut / langweilige Hilfsarbeiten (too little supervision / boring helper tasks)',
        xrayEn: 'Sabine Hoffmann (Gast 1) points out that companies are partly to blame when trainees quit, as some offer insufficient mentoring and only boring tasks.',
        xrayBn: 'সাবিনে হফমান (Gast 1) বলেন, অনেক কোম্পানি নিজেরাই দায়ী যখন তরুণেরা আউসবিল্ডুং ছেড়ে দেয়, কারণ তাদের সঠিক তত্ত্বাবধান না করে বিরক্তিকর কাজ দেওয়া হয়।',
        distractorTrap: {
          en: 'Trap: The Moderator summarizes "Ein wichtiger Punkt zur Qualität in den Betrieben!" right after, but Hoffmann raised the critique.',
          bn: 'ফাঁদ: মডারেটর পরের লাইনে মন্তব্য করলেও মূল সমালোচনাটি সাবিনে হফমান করেছেন।'
        }
      },
      {
        id: 'l2-t4-q27',
        kind: 'multiple-choice',
        prompt: {
          en: '27. Who brings up a listener’s question about international career opportunities with an apprenticeship?\na) Moderator (Michael Brandt)\nb) Sabine Hoffmann (Gast 1)\nc) Tim Richter (Gast 2)',
          bn: '২৭. আউসবিল্ডুং করে আন্তর্জাতিকভাবে কাজ করা যায় কি না—শ্রোতার এই প্রশ্নটি কে আলোচনায় নিয়ে আসেন?\na) মডারেটর (মাইকেল ব্রান্ডট)\nb) সাবিনে হফমান (Gast 1)\nc) টিম রিখটার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Ein Hörer hat uns gerade eine Sprachnachricht geschickt. Er fragt, ob man in Deutschland nach einer Lehre überhaupt noch international arbeiten kann, oder ob man dafür unbedingt einen Bachelor-Titel braucht.',
        evidenceSnippet: 'Ein Hörer hat uns gerade eine Sprachnachricht geschickt. Er fragt...',
        keyword: 'listener’s question (Sprachnachricht eines Hörers)',
        synonym: 'international arbeiten nach einer Lehre (work internationally after apprenticeship)',
        xrayEn: 'The Moderator (Michael Brandt) introduces the voice message from a listener asking whether international work requires a Bachelor’s degree.',
        xrayBn: 'মডারেটর (মাইকেল ব্রান্ডট) একজন শ্রোতার পাঠানো ভয়েস মেসেজের প্রশ্নটি তুলে ধরেন—আউসবিল্ডুংয়ের পর বিদেশে কাজ করা যায় কি না।',
        distractorTrap: {
          en: 'Trap: Hoffmann answers the question about global reputation and Erasmus+, but the Moderator introduces the question.',
          bn: 'ফাঁদ: প্রশ্নের উত্তর সাবিনে হফমান দেন, কিন্তু শ্রোতার প্রশ্নটি আলোচনায় এনেছেন মডারেটর।'
        }
      },
      {
        id: 'l2-t4-q28',
        kind: 'multiple-choice',
        prompt: {
          en: '28. Completing a six-week internship in Dublin significantly improved his English skills.\na) Moderator (Michael Brandt)\nb) Sabine Hoffmann (Gast 1)\nc) Tim Richter (Gast 2)',
          bn: '২৮. ডাবলিনে ছয় সপ্তাহের একটি ইন্টার্নশিপ করার ফলে তার ইংরেজি দক্ষতা অনেক বেড়ে গেছে।\na) মডারেটর (মাইকেল ব্রান্ডট)\nb) সাবিনে হফমান (Gast 1)\nc) টিম রিখটার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Über so ein Programm war ich sechs Wochen lang in Dublin bei einer Partnerfirma. Mein Englisch hat sich dadurch enorm verbessert',
        evidenceSnippet: 'sechs Wochen lang in Dublin... Mein Englisch hat sich dadurch enorm verbessert',
        keyword: 'internship in Dublin / English improved (Dublin / Englisch verbessert)',
        synonym: 'Partnerfirma im Ausland (partner company abroad)',
        xrayEn: 'Tim Richter (Gast 2) confirms Hoffmann’s mention of Erasmus+ by sharing his personal 6-week stay at a partner firm in Dublin.',
        xrayBn: 'টিম রিখটার (Gast 2) তাঁর ব্যক্তিগত অভিজ্ঞতা থেকে বলেন যে এরাসমাস+ প্রোগ্রামের মাধ্যমে তিনি ছয় সপ্তাহ ডাবলিনে ছিলেন এবং এতে তাঁর ইংরেজি অনেক উন্নত হয়েছে।',
        distractorTrap: {
          en: 'Trap: Hoffmann mentions "Erasmus+", "USA", and "Asien", while Tim gives the concrete example of Dublin.',
          bn: 'ফাঁদ: হফমান এরাসমাস+ ও আমেরিকা-এশিয়ার কথা বলেন, আর ডাবলিনের ছয় সপ্তাহের অভিজ্ঞতা টিমের।'
        }
      },
      {
        id: 'l2-t4-q29',
        kind: 'multiple-choice',
        prompt: {
          en: '29. Companies should use short authentic videos on social media to attract young applicants.\na) Moderator (Michael Brandt)\nb) Sabine Hoffmann (Gast 1)\nc) Tim Richter (Gast 2)',
          bn: '২৯. তরুণ আবেদনকারীদের আকৃষ্ট করতে কোম্পানিগুলোর উচিত সোশ্যাল মিডিয়ায় বাস্তবধর্মী ছোট ভিডিও প্রকাশ করা।\na) মডারেটর (মাইকেল ব্রান্ডট)\nb) সাবিনে হফমান (Gast 1)\nc) টিম রিখটার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Unternehmen, die junge Talente finden wollen, müssen auf Plattformen wie Instagram oder TikTok authentisch zeigen, wie der Arbeitsalltag bei ihnen aussieht – am besten durch kurze Videos von ihren eigenen Azubis.',
        evidenceSnippet: 'auf Plattformen wie Instagram oder TikTok... durch kurze Videos',
        keyword: 'social media videos (Instagram / TikTok / kurze Videos)',
        synonym: 'authentisch zeigen, wie der Arbeitsalltag aussieht (authentically show daily work)',
        xrayEn: 'When asked by the Moderator about digital media, Sabine Hoffmann (Gast 1) advises companies to post authentic short videos on Instagram or TikTok.',
        xrayBn: 'ডিজিটাল মিডিয়ার ভূমিকা নিয়ে মডারেটরের প্রশ্নের জবাবে সাবিনে হফমান (Gast 1) ইনস্টাগ্রাম বা টিকটকে বাস্তব কাজের ছোট ভিডিও দেওয়ার পরামর্শ দেন।',
        distractorTrap: {
          en: 'Trap: Tim right after confirms he found his own job via a social media video, so distinguish between Hoffmann’s general advice to companies and Tim’s personal anecdote.',
          bn: 'ফাঁদ: টিম পরের কথায় নিজেও সোশ্যাল মিডিয়ার ভিডিও দেখে চাকরি পাওয়ার কথা বলেন, কিন্তু কোম্পানিগুলোর প্রতি এই পরামর্শটি দিয়েছেন সাবিনে হফমান।'
        }
      },
      {
        id: 'l2-t4-q30',
        kind: 'multiple-choice',
        prompt: {
          en: '30. Young people are much more likely to apply when they see genuine team spirit than when reading a dry text ad.\na) Moderator (Michael Brandt)\nb) Sabine Hoffmann (Gast 1)\nc) Tim Richter (Gast 2)',
          bn: '৩০. শুষ্ক লিখিত বিজ্ঞাপনের চেয়ে টিমের মানুষ আনন্দ নিয়ে কাজ করছে—এটা দেখলে তরুণেরা আবেদন করতে বেশি আগ্রহী হয়।\na) মডারেটর (মাইকেল ব্রান্ডট)\nb) সাবিনে হফমান (Gast 1)\nc) টিম রিখটার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Wenn man sieht, dass die Leute im Team Spaß haben und ehrlich über ihren Beruf erzählen, bewirbt man sich viel lieber als auf eine trockene Textanzeige.',
        evidenceSnippet: 'lieber als auf eine trockene Textanzeige',
        keyword: 'dry text ad (trockene Textanzeige)',
        synonym: 'Leute im Team Spaß haben (people in the team having fun)',
        xrayEn: 'Tim Richter (Gast 2) explains from a young applicant’s perspective why he applied through a video rather than a dry text advertisement ("trockene Textanzeige").',
        xrayBn: 'টিম রিখটার (Gast 2) একজন তরুণ আবেদনকারীর দৃষ্টিকোণ থেকে বলেন, শুষ্ক লিখিত বিজ্ঞাপনের ("trockene Textanzeige") বদলে টিমের আনন্দদায়ক পরিবেশ দেখলে আবেদন করার আগ্রহ বাড়ে।',
        distractorTrap: {
          en: 'Trap: Hoffmann mentioned "Zeitungsanzeigen", while Tim specifically contrasts team spirit with "eine trockene Textanzeige".',
          bn: 'ফাঁদ: হফমান সংবাদপত্রের বিজ্ঞাপনের কথা বলেছেন, আর শুষ্ক টেক্সট বিজ্ঞাপনের সাথে টিমের পরিবেশের তুলনা করেছেন টিম নিজে।'
        }
      }
    ],
    glossary: {
      Hörsaal: {
        word: 'der Hörsaal',
        meaningEn: 'lecture hall (at a university)',
        meaningBn: 'বিশ্ববিদ্যালয়ের লেকচার হল',
        article: 'der',
        pluralOrForms: 'die Hörsäle'
      },
      Geisteswissenschaftler: {
        word: 'der Geisteswissenschaftler',
        meaningEn: 'humanities graduate / scholar',
        meaningBn: 'মানবিক ও কলা বিষয়ের গ্র্যাজুয়েট',
        article: 'der',
        pluralOrForms: 'die Geisteswissenschaftler'
      },
      abbrechen: {
        word: 'abbrechen',
        meaningEn: 'to drop out / break off (studies)',
        meaningBn: 'পড়াশোনা মাঝপথে ছেড়ে দেওয়া',
        pluralOrForms: 'bricht ab, brach ab, hat abgebrochen'
      },
      Verantwortung: {
        word: 'die Verantwortung',
        meaningEn: 'responsibility',
        meaningBn: 'দায়িত্ব / দায়বদ্ধতা',
        article: 'die',
        pluralOrForms: 'ohne Plural'
      },
      abhängig: {
        word: 'abhängig (von)',
        meaningEn: 'dependent (on)',
        meaningBn: 'নির্ভরশীল',
        pluralOrForms: 'Adjektiv'
      },
      Hilfsarbeit: {
        word: 'die Hilfsarbeit',
        meaningEn: 'menial / assistant task',
        meaningBn: 'সাধারণ সহায়তামূলক ছোটখাটো কাজ',
        article: 'die',
        pluralOrForms: 'die Hilfsarbeiten'
      },
      Ruf: {
        word: 'der Ruf',
        meaningEn: 'reputation',
        meaningBn: 'সুনাম / খ্যাতি',
        article: 'der',
        pluralOrForms: 'ohne Plural (in diesem Sinn)'
      },
      Weiterbildung: {
        word: 'die Weiterbildung',
        meaningEn: 'further training / continuing education',
        meaningBn: 'উচ্চতর প্রশিক্ষণ / দক্ষতা উন্নয়ন',
        article: 'die',
        pluralOrForms: 'die Weiterbildungen'
      },
      Sackgasse: {
        word: 'die Sackgasse',
        meaningEn: 'dead end',
        meaningBn: 'কানাগলি (উন্নতির পথ বন্ধ হওয়া)',
        article: 'die',
        pluralOrForms: 'die Sackgassen'
      },
      authentisch: {
        word: 'authentisch',
        meaningEn: 'authentic / genuine',
        meaningBn: 'প্রকৃত / বাস্তবসম্মত',
        pluralOrForms: 'authentischer, am authentischsten'
      }
    }
  }
]