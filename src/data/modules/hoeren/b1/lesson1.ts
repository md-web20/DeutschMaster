import type { ListeningExercise } from '../../../../types/modules'

export const hoerenB1Lesson1: ListeningExercise[] = [
  // ============================================================================
  // TEIL 1: 5 kurze Texte (Ansagen & Telefonnachrichten) — Fragen 1 bis 10
  // ============================================================================
  {
    id: 'hoeren-b1-l1-t1',
    lessonNumber: 1,
    part: 1,
    level: 'B1',
    title: 'Teil 1: Ansagen und Nachrichten aus dem Büroalltag',
    titleBn: 'পর্ব ১: অফিসের দৈনন্দিন কাজের ঘোষণা ও ফোন বার্তা',
    instruction: {
      en: 'You will hear five short texts (phone messages and announcements). You will hear each text twice. For each text, decide if the first statement is True (Richtig) or False (Falsch), and choose the correct answer (a, b, or c) for the second question.',
      bn: 'আপনি পাঁচটি ছোট অডিও বার্তা বা ঘোষণা শুনবেন। প্রতিটি বার্তা দুইবার শোনানো হবে। প্রতিটির জন্য প্রথম বিবৃতিটি সত্য (Richtig) না মিথ্যা (Falsch) তা নির্ণয় করুন এবং দ্বিতীয় প্রশ্নের জন্য সঠিক উত্তর (a, b, অথবা c) বেছে নিন।'
    },
    playLimit: 2,
    strategyTip: {
      en: 'Watch out for "Selbstkorrektur" (self-correction)! Speakers often mention an initial time, date, or place and then correct themselves with words like "Moment, nein", "eigentlich", or "doch lieber". Always wait until the end of the sentence.',
      bn: 'বক্তার নিজের কথা সংশোধন করার ("Selbstkorrektur") দিকে বিশেষ নজর দিন! বক্তা প্রায়ই প্রথমে একটি সময়, তারিখ বা স্থান বলে পরে "Moment, nein", "eigentlich" বা "doch" দিয়ে সেটি পরিবর্তন করেন। তাই পুরো বাক্য শেষ হওয়া পর্যন্ত মনোযোগ দিয়ে শুনুন।'
    },
    dialogue: [
      {
        speaker: 'Ansage 1 (Mailbox-Nachricht)',
        text: 'Guten Tag, hier spricht Katrin Weber von der Personalabteilung der Firma TechSolutions. Es geht um Ihr Vorstellungsgespräch für die Stelle als IT-Systemkaufmann. Eigentlich hatten wir den Termin für Dienstagvormittag um zehn Uhr geplant. Leider muss unser Abteilungsleiter kurzfristig nach Frankfurt fahren. Deshalb verschieben wir das Gespräch auf Donnerstag um vierzehn Uhr. Sie müssen nicht extra in unsere Zentrale kommen – wir führen das Gespräch ganz bequem per Videokonferenz. Den Link schicken wir Ihnen morgen per E-Mail. Bitte halten Sie dafür Ihre Zeugnisse im PDF-Format bereit, falls wir noch Rückfragen haben. Bei Problemen rufen Sie mich bitte unter der Durchwahl 42 zurück. Vielen Dank!'
      },
      {
        speaker: 'Ansage 2 (Interne IT-Mitteilung)',
        text: 'Achtung, eine wichtige Information für alle Mitarbeiterinnen und Mitarbeiter im Homeoffice: Heute Nacht zwischen dreiundzwanzig Uhr und zwei Uhr morgens führen wir ein notwendiges Sicherheitsupdate auf unseren Firmenservern durch. In dieser Zeit ist der Zugang über das VPN-Netzwerk leider komplett gesperrt. Wer morgen früh ab sieben Uhr wieder von zu Hause aus arbeitet, muss nach dem Einschalten des Laptops zuerst sein Passwort erneuern. Bitte speichern Sie heute vor Feierabend alle wichtigen Dokumente lokal auf Ihrem Arbeitsgerät oder im Cloud-Ordner, nicht auf dem Desktop! Bei technischen Schwierigkeiten am Morgen erreichen Sie unseren IT-Support ausnahmsweise bereits ab sechs Uhr dreißig über die Notfall-Hotline.'
      },
      {
        speaker: 'Ansage 3 (Radiodurchsage)',
        text: 'Und hier noch ein Veranstaltungstipp für alle Berufstätigen und Jobsuchenden in der Region: Am kommenden Samstag findet im Congress-Centrum die große Karrieremesse „Arbeitswelt Digital“ statt. Über fünfzig IT-Unternehmen und Start-ups informieren dort über moderne Arbeitsmodelle, flexible Arbeitszeiten und Einstiegsmöglichkeiten. Der Eintritt kostet regulär acht Euro, aber wenn Sie sich bis Freitagabend online registrieren, ist der Besuch völlig kostenlos. Besonders spannend: Um fünfzehn Uhr gibt es einen kostenfreien Workshop zum Thema „Erfolgreich bewerben für Remote-Jobs“. Dieser Kurs richtet sich allerdings speziell an Berufseinsteiger und Hochschulabsolventen, nicht an erfahrene Führungskräfte.'
      },
      {
        speaker: 'Ansage 4 (Automatischer Kundenservice)',
        text: 'Guten Tag, hier ist der Lieferservice von BüroTechnik-Direkt. Sie haben für Ihren neuen Arbeitsplatz zu Hause einen ergonomischen Bürostuhl sowie zwei Monitore bestellt. Eigentlich sollte die Lieferung heute zwischen zwölf und sechzehn Uhr bei Ihnen eintreffen. Wegen einer Baustelle auf der Autobahn hat unser Fahrer jedoch leider Verspätung. Wir können die Ware heute nicht mehr zustellen, sondern bringen alles morgen Vormittag zwischen neun und elf Uhr. Da niemand zu Hause war, als wir vorhin versucht haben Sie telefonisch zu erreichen, geben wir das Paket auf keinen Fall beim Nachbarn ab, weil es sehr teure Technik ist. Bitte bestätigen Sie den neuen Termin kurz auf unserer Website, indem Sie dort Ihre Bestellnummer eingeben.'
      },
      {
        speaker: 'Ansage 5 (Durchsage im Firmengebäude)',
        text: 'Liebe Kolleginnen und Kollegen, bitte beachten Sie eine kurzfristige Raumänderung für den heutigen Nachmittag: Das wöchentliche Treffen des Software-Teams um fünfzehn Uhr findet heute nicht wie gewohnt im Konferenzraum „Berlin“ im dritten Stock statt, da dort gerade die Klimaanlage repariert wird. Wir weichen stattdessen in das Großraumbüro im Erdgeschoss aus – direkt neben der Kantine. Bitte bringen Sie Ihre eigenen Laptops mit, weil dort kein Beamer installiert ist. Außerdem möchten wir Sie daran erinnern, dass das Rauchen ab sofort nur noch im Außenbereich hinter dem Fahrradständer erlaubt ist, nicht mehr vor dem Haupteingang. Vielen Dank für Ihr Verständnis!'
      }
    ],
    questions: [
      {
        id: 'l1-t1-q1',
        kind: 'true-false',
        prompt: {
          en: 'Text 1: The job interview will take place at the company headquarters on Thursday.',
          bn: 'বার্তা ১: চাকরির ইন্টারভিউটি বৃহস্পতিবার কোম্পানির প্রধান কার্যালয়ে অনুষ্ঠিত হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Deshalb verschieben wir das Gespräch auf Donnerstag um vierzehn Uhr. Sie müssen nicht extra in unsere Zentrale kommen – wir führen das Gespräch ganz bequem per Videokonferenz.',
        evidenceSnippet: 'nicht extra in unsere Zentrale kommen – per Videokonferenz',
        keyword: 'company headquarters (Firmenzentrale)',
        synonym: 'per Videokonferenz (online statt vor Ort)',
        xrayEn: 'Although the interview was moved to Thursday, it will NOT take place in the headquarters ("nicht extra in unsere Zentrale kommen"), but via video conference.',
        xrayBn: 'ইন্টারভিউটি বৃহস্পতিবারে সরানো হলেও এটি কোম্পানির প্রধান কার্যালয়ে (Zentrale) হবে না, বরং ভিডিও কনফারেন্সের মাধ্যমে অনলাইনে হবে।',
        distractorTrap: {
          en: 'Trap: You hear "Donnerstag" (which matches) and "Zentrale" (headquarters), making it easy to miss the negation "nicht extra... kommen".',
          bn: 'ফাঁদ: আপনি "Donnerstag" এবং "Zentrale" শব্দ দুটি শুনবেন, কিন্তু তার আগে থাকা "nicht extra... kommen" (আসার দরকার নেই) না-বোধক অংশটি এড়িয়ে গেলে উত্তর ভুল হবে।'
        }
      },
      {
        id: 'l1-t1-q2',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 1: What should the applicant have ready for the interview?\na) A printed copy of the application\nb) Certificates in PDF format\nc) A new phone number for callbacks',
          bn: 'বার্তা ১: ইন্টারভিউয়ের জন্য আবেদনকারীকে কী প্রস্তুত রাখতে বলা হয়েছে?\na) আবেদনের প্রিন্ট করা কপি\nb) পিডিএফ ফরম্যাটে সার্টিফিকেটসমূহ\nc) কলব্যাকের জন্য একটি নতুন ফোন নম্বর'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Bitte halten Sie dafür Ihre Zeugnisse im PDF-Format bereit, falls wir noch Rückfragen haben.',
        evidenceSnippet: 'Zeugnisse im PDF-Format bereit',
        keyword: 'have ready (bereithalten)',
        synonym: 'Zeugnisse im PDF-Format (certificates as PDF)',
        xrayEn: 'Frau Weber explicitly asks the candidate to keep their certificates ("Zeugnisse") ready in PDF format.',
        xrayBn: 'ফ্রাউ ভেবার স্পষ্টভাবে প্রার্থীকে তাঁর সার্টিফিকেটগুলো ("Zeugnisse") পিডিএফ ফরম্যাটে প্রস্তুত রাখতে বলেছেন।' ,
        distractorTrap: {
          en: 'Trap: "Durchwahl 42" is mentioned for calling back if there are problems, not a new phone number from the applicant.',
          bn: 'ফাঁদ: কলব্যাকের জন্য অফিসের এক্সটেনশন নম্বর (Durchwahl 42) দেওয়া হয়েছে, আবেদনকারীর নতুন কোনো নম্বরের কথা বলা হয়নি।'
        }
      },
      {
        id: 'l1-t1-q3',
        kind: 'true-false',
        prompt: {
          en: 'Text 2: Employees working from home must change their password tomorrow morning.',
          bn: 'বার্তা ২: হোমঅফিসে কর্মরত কর্মীদের আগামীকাল সকালে তাদের পাসওয়ার্ড পরিবর্তন করতে হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Wer morgen früh ab sieben Uhr wieder von zu Hause aus arbeitet, muss nach dem Einschalten des Laptops zuerst sein Passwort erneuern.',
        evidenceSnippet: 'muss... zuerst sein Passwort erneuern',
        keyword: 'change password (Passwort ändern)',
        synonym: 'Passwort erneuern (renew password)',
        xrayEn: 'The announcement states that anyone working from home tomorrow morning must renew ("erneuern") their password right after turning on their laptop.',
        xrayBn: 'ঘোষণায় বলা হয়েছে, আগামীকাল সকালে যারা বাসা থেকে কাজ করবেন, ল্যাপটপ চালু করার পর প্রথমেই তাদের পাসওয়ার্ড নবায়ন বা পরিবর্তন ("erneuern") করতে হবে।',
        distractorTrap: {
          en: 'Trap: The update happens tonight between 11 PM and 2 AM, which might distract from the morning instruction.',
          bn: 'ফাঁদ: আপডেটটি আজ রাতে হবে শুনে অনেকে ভাবতে পারেন কাজটি রাতেই করতে হবে, কিন্তু পাসওয়ার্ড পরিবর্তনের কাজটি আগামীকাল সকালে করতে হবে।'
        }
      },
      {
        id: 'l1-t1-q4',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 2: Where should employees save their documents before finishing work today?\na) On the desktop\nb) Directly on the device or in the cloud folder\nc) Only via the VPN network tonight',
          bn: 'বার্তা ২: আজ কাজ শেষ করার আগে কর্মীদের গুরুত্বপূর্ণ ডকুমেন্ট কোথায় সেভ করতে বলা হয়েছে?\na) ডেস্কটপে\nb) সরাসরি ডিভাইসে অথবা ক্লাউড ফোল্ডারে\nc) আজ রাতে শুধু ভিপিএন নেটওয়ার্কের মাধ্যমে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Bitte speichern Sie heute vor Feierabend alle wichtigen Dokumente lokal auf Ihrem Arbeitsgerät oder im Cloud-Ordner, nicht auf dem Desktop!',
        evidenceSnippet: 'lokal auf Ihrem Arbeitsgerät oder im Cloud-Ordner',
        keyword: 'save documents (Dokumente speichern)',
        synonym: 'auf Ihrem Arbeitsgerät (directly on the device)',
        xrayEn: 'Documents must be saved locally on the work device ("lokal auf Ihrem Arbeitsgerät") or in the cloud folder, explicitly NOT on the desktop.',
        xrayBn: 'ডকুমেন্টগুলো কাজের ডিভাইসে ("Arbeitsgerät") অথবা ক্লাউড ফোল্ডারে সেভ করতে বলা হয়েছে, ডেস্কটপে নয়।',
        distractorTrap: {
          en: 'Trap: "Desktop" is mentioned, but preceded by "nicht auf dem Desktop!" (not on the desktop).',
          bn: 'ফাঁদ: "Desktop" শব্দটি বলা হলেও তার আগে "nicht" (না) রয়েছে।'
        }
      },
      {
        id: 'l1-t1-q5',
        kind: 'true-false',
        prompt: {
          en: 'Text 3: Every visitor at the career fair has to pay an entrance fee of eight euros.',
          bn: 'বার্তা ৩: ক্যারিয়ার মেলায় প্রত্যেক দর্শনার্থীকে আট ইউরো প্রবেশ ফি দিতে হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Der Eintritt kostet regulär acht Euro, aber wenn Sie sich bis Freitagabend online registrieren, ist der Besuch völlig kostenlos.',
        evidenceSnippet: 'online registrieren, ist der Besuch völlig kostenlos',
        keyword: 'every visitor must pay (jeder muss zahlen)',
        synonym: 'völlig kostenlos (completely free)',
        xrayEn: 'While the regular ticket costs 8 euros, those who register online by Friday evening get in completely free ("völlig kostenlos").',
        xrayBn: 'সাধারণ প্রবেশ ফি ৮ ইউরো হলেও, শুক্রবার সন্ধ্যার মধ্যে অনলাইনে রেজিস্ট্রেশন করলে প্রবেশ সম্পূর্ণ ফ্রি ("völlig kostenlos")।',
        distractorTrap: {
          en: 'Trap: The speaker mentions "acht Euro" first, then introduces the free exception with "aber".',
          bn: 'ফাঁদ: বক্তা প্রথমে "acht Euro" বলেন, কিন্তু পরে "aber" দিয়ে ফ্রি প্রবেশের শর্তটি যোগ করেন।'
        }
      },
      {
        id: 'l1-t1-q6',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 3: Who is the afternoon workshop specifically aimed at?\na) Experienced managers\nb) People starting their careers and university graduates\nc) IT start-up founders',
          bn: 'বার্তা ৩: বিকেলের ওয়ার্কশপটি বিশেষভাবে কাদের জন্য আয়োজন করা হয়েছে?\na) অভিজ্ঞ ম্যানেজারদের জন্য\nb) ক্যারিয়ার শুরু করছেন এমন ব্যক্তি এবং বিশ্ববিদ্যালয়ের গ্র্যাজুয়েটদের জন্য\nc) আইটি স্টার্ট-আপ প্রতিষ্ঠাতাদের জন্য'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Dieser Kurs richtet sich allerdings speziell an Berufseinsteiger und Hochschulabsolventen, nicht an erfahrene Führungskräfte.',
        evidenceSnippet: 'speziell an Berufseinsteiger und Hochschulabsolventen',
        keyword: 'target group (Zielgruppe)',
        synonym: 'Berufseinsteiger und Hochschulabsolventen (career starters and graduates)',
        xrayEn: 'The workshop is specifically for career beginners ("Berufseinsteiger") and university graduates ("Hochschulabsolventen").',
        xrayBn: 'এই কোর্সটি বিশেষভাবে নতুন কর্মজীবীদের ("Berufseinsteiger") এবং বিশ্ববিদ্যালয়ের স্নাতকদের ("Hochschulabsolventen") জন্য।',
        distractorTrap: {
          en: 'Trap: "erfahrene Führungskräfte" (experienced managers) is explicitly excluded using "nicht an".',
          bn: 'ফাঁদ: "erfahrene Führungskräfte" (অভিজ্ঞ ম্যানেজার) উল্লেখ করা হয়েছে, তবে "nicht an" দিয়ে তাদের বাদ দেওয়া হয়েছে।'
        }
      },
      {
        id: 'l1-t1-q7',
        kind: 'true-false',
        prompt: {
          en: 'Text 4: The delivery company will leave the monitors with a neighbor if nobody is home.',
          bn: 'বার্তা ৪: বাড়িতে কেউ না থাকলে ডেলিভারি কোম্পানি মনিটরগুলো প্রতিবেশীর কাছে রেখে যাবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'geben wir das Paket auf keinen Fall beim Nachbarn ab, weil es sehr teure Technik ist.',
        evidenceSnippet: 'auf keinen Fall beim Nachbarn ab',
        keyword: 'leave with neighbor (beim Nachbarn abgeben)',
        synonym: 'auf keinen Fall (under no circumstances)',
        xrayEn: 'Because the equipment is very expensive, they will under no circumstances ("auf keinen Fall") leave the package with a neighbor.',
        xrayBn: 'যন্ত্রপাতিগুলো খুব দামি হওয়ায় তারা কোনো অবস্থাতেই ("auf keinen Fall") প্যাকেটটি প্রতিবেশীর কাছে রাখবে না।',
        distractorTrap: {
          en: 'Trap: The words "beim Nachbarn ab" appear in the sentence, so missing "auf keinen Fall" reverses the meaning.',
          bn: 'ফাঁদ: বাক্যে "beim Nachbarn ab" থাকলেও এর আগে থাকা শক্তিশালী না-বোধক শব্দগুচ্ছ "auf keinen Fall" পুরো অর্থ বদলে দিয়েছে।'
        }
      },
      {
        id: 'l1-t1-q8',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 4: How should the customer confirm the new delivery appointment?\na) By calling the driver directly\nb) By entering the order number on the website\nc) By waiting until tomorrow between 12 and 4 PM',
          bn: 'বার্তা ৪: গ্রাহককে নতুন ডেলিভারি সময়টি কীভাবে নিশ্চিত করতে হবে?\na) সরাসরি ড্রাইভারকে ফোন করে\nb) ওয়েবসাইটে অর্ডার নম্বর লিখে\nc) আগামীকাল দুপুর ১২টা থেকে ৪টা পর্যন্ত অপেক্ষা করে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Bitte bestätigen Sie den neuen Termin kurz auf unserer Website, indem Sie dort Ihre Bestellnummer eingeben.',
        evidenceSnippet: 'auf unserer Website, indem Sie dort Ihre Bestellnummer eingeben',
        keyword: 'confirm appointment (Termin bestätigen)',
        synonym: 'Bestellnummer eingeben (enter order number)',
        xrayEn: 'The automated service instructs the customer to confirm the new appointment on their website by entering the order number ("Bestellnummer").',
        xrayBn: 'স্বয়ংক্রিয় বার্তায় বলা হয়েছে ওয়েবসাইটে গিয়ে অর্ডার নম্বর ("Bestellnummer") দিয়ে নতুন সময়টি নিশ্চিত করতে।',
        distractorTrap: {
          en: 'Trap: 12 to 4 PM was the original time for today; the new time is tomorrow 9 to 11 AM.',
          bn: 'ফাঁদ: ১২টা থেকে ৪টা ছিল আজকের পূর্বনির্ধারিত সময়, আগামীকালের নতুন সময় সকাল ৯টা থেকে ১১টা।'
        }
      },
      {
        id: 'l1-t1-q9',
        kind: 'true-false',
        prompt: {
          en: 'Text 5: The software team meeting is canceled today because of a broken air conditioner.',
          bn: 'বার্তা ৫: এয়ার কন্ডিশনার নষ্ট থাকায় আজ সফটওয়্যার টিমের মিটিং বাতিল করা হয়েছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'bitte beachten Sie eine kurzfristige Raumänderung für den heutigen Nachmittag: Das wöchentliche Treffen des Software-Teams um fünfzehn Uhr findet heute nicht wie gewohnt im Konferenzraum „Berlin“... statt... Wir weichen stattdessen in das Großraumbüro im Erdgeschoss aus',
        evidenceSnippet: 'kurzfristige Raumänderung... weichen stattdessen in das Großraumbüro aus',
        keyword: 'canceled (abgesagt)',
        synonym: 'Raumänderung (room change, not cancellation)',
        xrayEn: 'The meeting is NOT canceled; only the room has changed ("Raumänderung") because the AC in room "Berlin" is being repaired.',
        xrayBn: 'মিটিংটি বাতিল করা হয়নি, শুধুমাত্র রুম পরিবর্তন ("Raumänderung") করা হয়েছে কারণ "Berlin" রুমে এসি মেরামত করা হচ্ছে।',
        distractorTrap: {
          en: 'Trap: Hearing "nicht... statt" and "Klimaanlage repariert" might trick you into thinking the meeting is canceled instead of moved.',
          bn: 'ফাঁদ: "nicht... statt" এবং এসি মেরামতের কথা শুনে মনে হতে পারে মিটিংটিই হবে না, কিন্তু এটি আসলে অন্য রুমে স্থানান্তর করা হয়েছে।'
        }
      },
      {
        id: 'l1-t1-q10',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 5: What do employees need to bring to the meeting in the open-plan office?\na) Chairs from the third floor\nb) Their own laptops\nc) A portable projector',
          bn: 'বার্তা ৫: ওপেন-প্ল্যান অফিসে মিটিংয়ের জন্য কর্মীদের কী সাথে নিয়ে আসতে হবে?\na) তৃতীয় তলা থেকে চেয়ার\nb) তাদের নিজস্ব ল্যাপটপ\nc) একটি পোর্টেবল প্রজেক্টর'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Bitte bringen Sie Ihre eigenen Laptops mit, weil dort kein Beamer installiert ist.',
        evidenceSnippet: 'Ihre eigenen Laptops mit',
        keyword: 'bring along (mitbringen)',
        synonym: 'eigene Laptops (own laptops)',
        xrayEn: 'Because there is no projector ("kein Beamer") installed in the ground-floor open-plan office, employees must bring their own laptops.',
        xrayBn: 'নিচতলার ওপেন-প্ল্যান অফিসে কোনো প্রজেক্টর ("Beamer") না থাকায় কর্মীদের নিজেদের ল্যাপটপ সাথে নিয়ে আসতে বলা হয়েছে।',
        distractorTrap: {
          en: 'Trap: "Beamer" (projector) is mentioned, but as something that is missing ("kein Beamer"), not something employees should bring.',
          bn: 'ফাঁদ: "Beamer" (প্রজেক্টর) শব্দটি থাকলেও বলা হয়েছে সেখানে এটি নেই ("kein Beamer"), কর্মীদের সেটি আনতে বলা হয়নি।'
        }
      }
    ],
    glossary: {
      Vorstellungsgespräch: {
        word: 'das Vorstellungsgespräch',
        meaningEn: 'job interview',
        meaningBn: 'চাকরির সাক্ষাৎকার',
        article: 'das',
        pluralOrForms: 'die Vorstellungsgespräche'
      },
      verschieben: {
        word: 'verschieben',
        meaningEn: 'to postpone / reschedule',
        meaningBn: 'স্থগিত করা / সময় পরিবর্তন করা',
        pluralOrForms: 'verschiebt, verschob, hat verschoben'
      },
      Zeugnis: {
        word: 'das Zeugnis',
        meaningEn: 'certificate / reference / report card',
        meaningBn: 'সার্টিফিকেট / প্রশংসাপত্র',
        article: 'das',
        pluralOrForms: 'die Zeugnisse'
      },
      Sicherheitsupdate: {
        word: 'das Sicherheitsupdate',
        meaningEn: 'security update',
        meaningBn: 'নিরাপত্তা আপডেট',
        article: 'das',
        pluralOrForms: 'die Sicherheitsupdates'
      },
      gesperrt: {
        word: 'gesperrt',
        meaningEn: 'blocked / locked',
        meaningBn: 'বন্ধ / লক করা',
        pluralOrForms: 'Partizip II von sperren'
      },
      Feierabend: {
        word: 'der Feierabend',
        meaningEn: 'end of the workday / closing time',
        meaningBn: 'কাজের দিনের সমাপ্তি / ছুটির সময়',
        article: 'der',
        pluralOrForms: 'die Feierabende'
      },
      Berufseinsteiger: {
        word: 'der Berufseinsteiger',
        meaningEn: 'career starter / entry-level worker',
        meaningBn: 'নতুন কর্মজীবী',
        article: 'der',
        pluralOrForms: 'die Berufseinsteiger'
      },
      zustellen: {
        word: 'zustellen',
        meaningEn: 'to deliver (mail/packages)',
        meaningBn: 'ডেলিভারি করা / পৌঁছে দেওয়া',
        pluralOrForms: 'stellt zu, stellte zu, hat zugestellt'
      },
      Großraumbüro: {
        word: 'das Großraumbüro',
        meaningEn: 'open-plan office',
        meaningBn: 'ওপেন-প্ল্যান বড় অফিস কক্ষ',
        article: 'das',
        pluralOrForms: 'die Großraumbüros'
      },
      Beamer: {
        word: 'der Beamer',
        meaningEn: 'projector',
        meaningBn: 'প্রজেক্টর',
        article: 'der',
        pluralOrForms: 'die Beamer'
      }
    }
  },

  // ============================================================================
  // TEIL 2: Längerer Monolog (Führung durch einen modernen IT-Campus) — Fragen 11 bis 15
  // ============================================================================
  {
    id: 'hoeren-b1-l1-t2',
    lessonNumber: 1,
    part: 2,
    level: 'B1',
    title: 'Teil 2: Führung durch den „SmartWork IT-Campus“',
    titleBn: 'পর্ব ২: আধুনিক "স্মার্টওয়ার্ক আইটি-ক্যাম্পাস" পরিদর্শন ও উপস্থাপনা',
    instruction: {
      en: 'You will hear a presentation once. A guide is showing visitors around a modern IT company. Choose the correct answer (a, b, or c) for questions 11 to 15.',
      bn: 'আপনি একটি দীর্ঘ উপস্থাপনা একবার শুনবেন। একজন গাইড দর্শনার্থীদের একটি আধুনিক আইটি কোম্পানি ঘুরিয়ে দেখাচ্ছেন। ১১ থেকে ১৫ নম্বর প্রশ্নের জন্য সঠিক উত্তর (a, b, অথবা c) বেছে নিন।'
    },
    playLimit: 1,
    strategyTip: {
      en: 'In Teil 2, you only hear the audio ONCE! Read the 5 questions and options carefully before listening. The questions follow the exact chronological order of the speaker’s tour.',
      bn: 'Teil 2-তে অডিওটি মাত্র একবার শোনানো হয়! তাই শোনার আগেই ৫টি প্রশ্ন ও অপশনগুলো ভালোভাবে পড়ে নিন। প্রশ্নগুলো বক্তার কথার ধারাবাহিক ক্রম অনুযায়ী সাজানো থাকে।'
    },
    dialogue: [
      {
        speaker: 'Führer',
        text: 'Herzlich willkommen hier auf unserem „SmartWork IT-Campus“ in München! Mein Name ist Tobias Richter und ich freue mich, Ihnen heute unsere Arbeitswelt der Zukunft zu zeigen. Bevor wir starten, eine kurze organisatorische Bitte: Fotos dürfen Sie im Eingangsbereich gerne machen, aber in den Entwicklerbüros müssen die Kameras aus Datenschutzgründen leider ausgeschaltet bleiben. Gehen wir zunächst hier rechts in den sogenannten „Co-Creation-Bereich“. Viele unserer über dreihundert Mitarbeiterinnen und Mitarbeiter arbeiten gar nicht mehr jeden Tag hier vor Ort. Seit zwei Jahren gilt bei uns das hybride Modell: Jeder darf bis zu drei Tage pro Woche im Homeoffice arbeiten. Die meisten Teams kommen aber freiwillig dienstags und mittwochs ins Büro, weil an diesen Tagen gemeinsame Kreativmeetings stattfinden. Weil nie alle gleichzeitig da sind, haben wir hier keine festen Schreibtische mehr. Dieses Konzept nennt sich „Desk-Sharing“. Morgens bucht man sich über eine Smartphone-App einfach einen freien Arbeitsplatz. Anfangs waren einige ältere Kollegen etwas skeptisch, weil sie keine persönlichen Fotos auf dem Tisch stehen lassen konnten. Deshalb hat jetzt jeder ein eigenes Schließfach für Tastatur, Kaffeetasse und private Dinge. Schauen wir nun eine Etage höher in den zweiten Stock. Hier befindet sich unsere „Ruhezone“. Wenn Programmierer hochkonzentriert an einem Code arbeiten oder ein wichtiges Kundengespräch per Video führen, brauchen sie absolute Stille. Telefonate am Platz sind hier streng verboten – dafür stehen diese kleinen schalldichten Telefonboxen aus Glas bereit. Direkt daneben sehen Sie unsere Cafeteria mit Dachterrasse. Viele denken, dass wir hier alles kostenlos anbieten, aber ehrlich gesagt: Nur Wasser, Kaffee und frisches Obst sind gratis. Das warme Mittagessen wird allerdings stark vom Unternehmen bezuschusst, sodass ein Gericht selten mehr als vier Euro kostet. Zum Schluss möchte ich Sie noch auf unser Nachwuchsprogramm aufmerksam machen. Wir suchen nicht nur fertige Informatiker mit Universitätsabschluss, sondern bilden auch jedes Jahr zwanzig junge Leute im Rahmen einer dualen Ausbildung aus. Interessenten sollten vor allem Teamfähigkeit und Freude an logischem Denken mitbringen – perfekte Schulnoten in Mathematik sind für uns gar nicht das Wichtigste. Wenn Sie gleich noch Fragen haben, stehe ich Ihnen im Erdgeschoss am Infostand gerne zur Verfügung.'
      }
    ],
    questions: [
      {
        id: 'l1-t2-q11',
        kind: 'multiple-choice',
        prompt: {
          en: '11. Where are visitors allowed to take photos during the tour?\na) Everywhere on the campus\nb) Only in the entrance area\nc) In the developer offices, if no screens are visible',
          bn: '১১. পরিদর্শনের সময় দর্শনার্থীরা কোথায় ছবি তুলতে পারবেন?\na) ক্যাম্পাসের সব জায়গায়\nb) শুধুমাত্র প্রবেশপথে (এন্ট্রান্স এরিয়ায়)\nc) ডেভেলপার অফিসে, যদি কোনো স্ক্রিন দেখা না যায়'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Fotos dürfen Sie im Eingangsbereich gerne machen, aber in den Entwicklerbüros müssen die Kameras aus Datenschutzgründen leider ausgeschaltet bleiben.',
        evidenceSnippet: 'Fotos dürfen Sie im Eingangsbereich gerne machen',
        keyword: 'take photos (Fotos machen)',
        synonym: 'Eingangsbereich (entrance area)',
        xrayEn: 'The guide states clearly that photos are permitted in the entrance area ("Eingangsbereich"), while cameras must remain off in the developer offices for data privacy reasons.',
        xrayBn: 'গাইড স্পষ্ট বলেন যে প্রবেশপথে ("Eingangsbereich") ছবি তোলা যাবে, কিন্তু ডেটা নিরাপত্তার কারণে ডেভেলপার অফিসে ক্যামেরা বন্ধ রাখতে হবে।',
        distractorTrap: {
          en: 'Trap: "Entwicklerbüros" is mentioned right after, but with the restriction that cameras must stay switched off.',
          bn: 'ফাঁদ: "Entwicklerbüros"-এর কথা বলা হলেও সেখানে ক্যামেরা বন্ধ রাখার ("ausgeschaltet bleiben") নির্দেশ দেওয়া হয়েছে।'
        }
      },
      {
        id: 'l1-t2-q12',
        kind: 'multiple-choice',
        prompt: {
          en: '12. Why do most employees come to the office on Tuesdays and Wednesdays?\na) Because Homeoffice is forbidden on those days\nb) Because creative team meetings take place then\nc) Because the best desks are only free then',
          bn: '১২. বেশিরভাগ কর্মী মঙ্গলবার ও বুধবার অফিসে আসেন কেন?\na) কারণ ওই দিনগুলোতে হোমঅফিস নিষিদ্ধ\nb) কারণ তখন টিমের যৌথ ক্রিয়েটিভ মিটিং অনুষ্ঠিত হয়\nc) কারণ শুধু তখনই ভালো ডেস্কগুলো খালি থাকে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Die meisten Teams kommen aber freiwillig dienstags und mittwochs ins Büro, weil an diesen Tagen gemeinsame Kreativmeetings stattfinden.',
        evidenceSnippet: 'freiwillig... weil an diesen Tagen gemeinsame Kreativmeetings stattfinden',
        keyword: 'Tuesdays and Wednesdays (dienstags und mittwochs)',
        synonym: 'gemeinsame Kreativmeetings (joint creative meetings)',
        xrayEn: 'They come voluntarily ("freiwillig") on Tuesdays and Wednesdays because that is when joint creative meetings happen.',
        xrayBn: 'কর্মীরা স্বেচ্ছায় মঙ্গলবার ও বুধবার অফিসে আসেন কারণ ওই দিনগুলোতে সবার মিলে ক্রিয়েটিভ মিটিং ("Kreativmeetings") হয়।',
        distractorTrap: {
          en: 'Trap: Option (a) says it is forbidden, whereas the speaker emphasizes "freiwillig" (voluntarily) and "bis zu drei Tage pro Woche im Homeoffice".',
          bn: 'ফাঁদ: অপশন (a)-তে বলা হয়েছে বাধ্যতামূলক, অথচ বক্তা "freiwillig" (স্বেচ্ছায়) শব্দের ওপর জোর দিয়েছেন।'
        }
      },
      {
        id: 'l1-t2-q13',
        kind: 'multiple-choice',
        prompt: {
          en: '13. How did the company solve the problem of employees not having fixed desks?\na) Everyone received a personal locker for their things\nb) Older colleagues kept their fixed desks\nc) Everyone got a second monitor for home',
          bn: '১৩. নির্দিষ্ট ডেস্ক না থাকার সমস্যাটি কোম্পানি কীভাবে সমাধান করেছে?\na) ব্যক্তিগত জিনিস রাখার জন্য প্রত্যেককে একটি করে লকার দেওয়া হয়েছে\nb) বয়স্ক সহকর্মীদের জন্য তাদের পুরোনো ডেস্ক রেখে দেওয়া হয়েছে\nc) বাসার জন্য সবাইকে দ্বিতীয় একটি মনিটর দেওয়া হয়েছে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Anfangs waren einige ältere Kollegen etwas skeptisch, weil sie keine persönlichen Fotos auf dem Tisch stehen lassen konnten. Deshalb hat jetzt jeder ein eigenes Schließfach für Tastatur, Kaffeetasse und private Dinge.',
        evidenceSnippet: 'Deshalb hat jetzt jeder ein eigenes Schließfach',
        keyword: 'problem solved (Lösung)',
        synonym: 'eigenes Schließfach (personal locker)',
        xrayEn: 'To address the skepticism about not leaving personal items on desks, everyone now has their own locker ("Schließfach").',
        xrayBn: 'ডেস্কে ব্যক্তিগত জিনিস না রাখতে পারার সমস্যা মেটাতে এখন সবার জন্য আলাদা লকারের ("Schließfach") ব্যবস্থা করা হয়েছে।',
        distractorTrap: {
          en: 'Trap: Older colleagues are mentioned as being skeptical at first, not as keeping fixed desks.',
          bn: 'ফাঁদ: বয়স্ক সহকর্মীদের কথা বলা হয়েছে, তবে তারা শুরুতে সন্দিহান ছিলেন—তাদের আলাদা স্থায়ী ডেস্ক দেওয়া হয়নি।'
        }
      },
      {
        id: 'l1-t2-q14',
        kind: 'multiple-choice',
        prompt: {
          en: '14. What do employees have to pay for in the cafeteria?\na) Coffee and fresh fruit\nb) Hot lunch\nc) Everything, as nothing is free',
          bn: '১৪. ক্যাফেটেরিয়ায় কর্মীদের কোন জিনিসের জন্য টাকা দিতে হয়?\na) কফি এবং তাজা ফল\nb) দুপুরের গরম খাবার\nc) সবকিছু, কারণ কোনো কিছুই ফ্রি নয়'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Nur Wasser, Kaffee und frisches Obst sind gratis. Das warme Mittagessen wird allerdings stark vom Unternehmen bezuschusst, sodass ein Gericht selten mehr als vier Euro kostet.',
        evidenceSnippet: 'warme Mittagessen... kostet selten mehr als vier Euro',
        keyword: 'pay for (bezahlen)',
        synonym: 'bezuschusst / kostet bis zu 4 Euro (subsidized, costs up to 4 euros)',
        xrayEn: 'Water, coffee, and fruit are free ("gratis"), whereas the hot lunch ("das warme Mittagessen") is subsidized and costs up to 4 euros.',
        xrayBn: 'পানি, কফি ও ফল ফ্রি হলেও দুপুরের গরম খাবারের ("das warme Mittagessen") জন্য ৪ ইউরোর মতো দাম দিতে হয় (বাকিটা কোম্পানি ভর্তুকি দেয়)।',
        distractorTrap: {
          en: 'Trap: "Viele denken, dass wir hier alles kostenlos anbieten" is a false assumption that the speaker immediately corrects with "aber ehrlich gesagt".',
          bn: 'ফাঁদ: "সবকিছু ফ্রি" এমন ধারণার কথা বক্তা উল্লেখ করলেও সাথে সাথে "aber ehrlich gesagt" বলে আসল তথ্য জানান।'
        }
      },
      {
        id: 'l1-t2-q15',
        kind: 'multiple-choice',
        prompt: {
          en: '15. What is most important for applicants in the company’s dual training program?\na) Perfect school grades in mathematics\nb) A completed university degree\nc) Teamwork skills and enjoyment of logical thinking',
          bn: '১৫. কোম্পানির ডুয়াল ট্রেনিং প্রোগ্রামের আবেদনকারীদের জন্য কোন বিষয়টি সবচেয়ে গুরুত্বপূর্ণ?\na) গণিতে নিখুঁত স্কুল গ্রেড\nb) একটি সম্পন্ন বিশ্ববিদ্যালয় ডিগ্রি\nc) দলগতভাবে কাজের দক্ষতা এবং যুক্তিসংগত চিন্তায় আগ্রহ'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Interessenten sollten vor allem Teamfähigkeit und Freude an logischem Denken mitbringen – perfekte Schulnoten in Mathematik sind für uns gar nicht das Wichtigste.',
        evidenceSnippet: 'vor allem Teamfähigkeit und Freude an logischem Denken',
        keyword: 'most important (am wichtigsten)',
        synonym: 'vor allem (above all)',
        xrayEn: 'The guide stresses that applicants should above all bring teamwork skills ("Teamfähigkeit") and joy in logical thinking, while perfect math grades are NOT the most important thing.',
        xrayBn: 'গাইড জোর দিয়ে বলেন যে টিমওয়ার্কের দক্ষতা ("Teamfähigkeit") ও যুক্তিসংগত চিন্তার আগ্রহই প্রধান; গণিতের নিখুঁত নম্বর সবচেয়ে জরুরি নয়।',
        distractorTrap: {
          en: 'Trap: Both "Universitätsabschluss" and "perfekte Schulnoten in Mathematik" are mentioned, but explicitly negated ("nicht nur", "gar nicht das Wichtigste").',
          bn: 'ফাঁদ: বিশ্ববিদ্যালয় ডিগ্রি এবং গণিতের নম্বর—উভয় কথাই অডিওতে থাকলেও সেগুলোকে গুরুত্বহীন বা অপ্রয়োজনীয় বলা হয়েছে।'
        }
      }
    ],
    glossary: {
      Datenschutzgrund: {
        word: 'der Datenschutzgrund',
        meaningEn: 'data protection reason',
        meaningBn: 'তথ্য সুরক্ষার কারণ',
        article: 'der',
        pluralOrForms: 'die Datenschutzgründe'
      },
      Arbeitsmodell: {
        word: 'das Arbeitsmodell',
        meaningEn: 'work model / working arrangement',
        meaningBn: 'কাজের মডেল / পদ্ধতি',
        article: 'das',
        pluralOrForms: 'die Arbeitsmodelle'
      },
      Schreibtisch: {
        word: 'der Schreibtisch',
        meaningEn: 'desk',
        meaningBn: 'লেখার বা কাজের টেবিল (ডেস্ক)',
        article: 'der',
        pluralOrForms: 'die Schreibtische'
      },
      Schließfach: {
        word: 'das Schließfach',
        meaningEn: 'locker',
        meaningBn: 'লকার',
        article: 'das',
        pluralOrForms: 'die Schließfächer'
      },
      skeptisch: {
        word: 'skeptisch',
        meaningEn: 'skeptical / doubtful',
        meaningBn: 'সন্দিহান',
        pluralOrForms: 'skeptischer, am skeptischsten'
      },
      schalldicht: {
        word: 'schalldicht',
        meaningEn: 'soundproof',
        meaningBn: 'শব্দনিরোধক',
        pluralOrForms: 'Adjektiv'
      },
      bezuschussen: {
        word: 'bezuschussen',
        meaningEn: 'to subsidize',
        meaningBn: 'ভর্তুকি দেওয়া',
        pluralOrForms: 'bezuschusst, bezuschusste, hat bezuschusst'
      },
      Nachwuchsprogramm: {
        word: 'das Nachwuchsprogramm',
        meaningEn: 'junior talent program',
        meaningBn: 'নতুন প্রতিভা উন্নয়ন প্রোগ্রাম',
        article: 'das',
        pluralOrForms: 'die Nachwuchsprogramme'
      },
      Teamfähigkeit: {
        word: 'die Teamfähigkeit',
        meaningEn: 'teamwork skills / ability to work in a team',
        meaningBn: 'দলগতভাবে কাজ করার দক্ষতা',
        article: 'die',
        pluralOrForms: 'ohne Plural'
      }
    }
  },

  // ============================================================================
  // TEIL 3: Informelles Gespräch (Lukas & Sarah über den neuen IT-Job) — Fragen 16 bis 22
  // ============================================================================
  {
    id: 'hoeren-b1-l1-t3',
    lessonNumber: 1,
    part: 3,
    level: 'B1',
    title: 'Teil 3: Gespräch über den neuen Job und Erfahrungen im Homeoffice',
    titleBn: 'পর্ব ৩: নতুন চাকরি ও হোমঅফিসের অভিজ্ঞতা নিয়ে দুজনের কথোপকথন',
    instruction: {
      en: 'You will hear an informal conversation between two acquaintances (Lukas and Sarah) once. Decide whether statements 16 to 22 are True (Richtig) or False (Falsch).',
      bn: 'আপনি দুই পরিচিত ব্যক্তি (লুকাস ও সারাহ)-এর মধ্যে একটি অনানুষ্ঠানিক কথোপকথন একবার শুনবেন। ১৬ থেকে ২২ নম্বর বিবৃতিগুলো সত্য (Richtig) না মিথ্যা (Falsch) তা নির্ণয় করুন।'
    },
    playLimit: 1,
    strategyTip: {
      en: 'In Teil 3, two people express feelings, plans, and opinions. Pay close attention to WHO says what, and watch out for agreements vs. polite disagreements ("Ja, schon, aber...").',
      bn: 'Teil 3-তে দুইজন ব্যক্তি তাদের অনুভূতি, পরিকল্পনা ও মতামত শেয়ার করেন। কে কোন কথাটি বলছে এবং কেউ কারো সাথে পুরোপুরি একমত হচ্ছে নাকি "Ja, schon, aber..." বলে দ্বিমত পোষণ করছে, তা খেয়াল রাখুন।'
    },
    dialogue: [
      {
        speaker: 'Frau',
        text: 'Hallo Lukas! Was für ein Zufall, dich hier am Bahnhof zu treffen! Ich dachte, du arbeitest jetzt komplett von zu Hause aus?'
      },
      {
        speaker: 'Mann',
        text: 'Hi Sarah! Nein, nicht ganz. Ich habe zwar vor drei Monaten als IT-Projektmanager angefangen, aber einmal in der Woche fahre ich mit dem Zug in die Agentur nach Köln. Heute hatten wir ein wichtiges Treffen mit einem neuen Kunden.'
      },
      {
        speaker: 'Frau',
        text: 'Ah, verstehe! Und wie gefällt es dir bisher? Du wolltest ja unbedingt weg von deiner alten Firma, weil dir die langen Arbeitswege und der ganze Stress dort zu viel wurden.'
      },
      {
        speaker: 'Mann',
        text: 'Stimmt, früher saß ich jeden Tag fast zwei Stunden im Auto im Stau. Das fällt jetzt fast komplett weg, und dadurch habe ich morgens viel mehr Energie. Aber ehrlich gesagt: Das Homeoffice hat mich am Anfang auch etwas überfordert.'
      },
      {
        speaker: 'Frau',
        text: 'Echt? Warum denn das? Ich beneide dich total darum, im Jogginganzug vor dem Laptop zu sitzen!'
      },
      {
        speaker: 'Mann',
        text: 'Haha, das habe ich genau eine Woche lang gemacht, danach bin ich wieder zu normaler Kleidung gewechselt. Das Problem war eher, dass ich abends einfach nicht abschalten konnte. Mein Schreibtisch stand direkt neben meinem Bett im Schlafzimmer, und oft habe ich um einundzwanzig Uhr noch schnell E-Mails beantwortet.'
      },
      {
        speaker: 'Frau',
        text: 'Oh ja, das kenne ich von meinem Bruder. Der arbeitet als Grafikdesigner zu Hause und vergisst manchmal sogar das Mittagessen. Hast du denn jetzt eine Lösung gefunden?'
      },
      {
        speaker: 'Mann',
        text: 'Ja, zum Glück! Meine Freundin und ich sind letzten Monat in eine Dreizimmerwohnung gezogen. Jetzt habe ich ein kleines Arbeitszimmer, dessen Tür ich um siebzehn Uhr dreißig konsequent zumache. Außerdem gehe ich jeden Mittag dreißig Minuten spazieren, um frische Luft zu schnappen.'
      },
      {
        speaker: 'Frau',
        text: 'Das klingt sehr vernünftig! Ich überlege auch gerade, ob ich mich auf eine Stelle in der IT-Branche bewerben soll. Ich habe ja BWL studiert, aber eigentlich interessiere ich mich sehr für Datenanalyse. Gerade mache ich abends einen Onlinekurs dazu.'
      },
      {
        speaker: 'Mann',
        text: 'Super Idee! Als Quereinsteigerin hast du mit BWL-Kenntnissen und so einem Kurs echt gute Chancen, weil viele Firmen Leute suchen, die Technik und Wirtschaft verstehen. Hast du denn schon Bewerbungen verschickt?'
      },
      {
        speaker: 'Frau',
        text: 'Nein, noch nicht. Der Kurs dauert noch bis Ende November, und erst danach möchte ich meinen Lebenslauf aktualisieren und loslegen. Im Moment wäre mir beides gleichzeitig einfach zu anstrengend.'
      },
      {
        speaker: 'Mann',
        text: 'Total verständlich. Wenn es so weit ist, schick mir deinen Lebenslauf ruhig mal rüber – wir suchen ab Januar nämlich wieder Verstärkung im Team!'
      },
      {
        speaker: 'Frau',
        text: 'Wirklich? Das ist ja nett von dir! Darauf komme ich sehr gerne zurück. Oh, schau mal auf die Uhr, mein Zug nach Bonn fährt gleich ab!'
      },
      {
        speaker: 'Mann',
        text: 'Alles klar, dann beeil dich! Wir schreiben uns bald, Sarah. Mach’s gut!'
      }
    ],
    questions: [
      {
        id: 'l1-t3-q16',
        kind: 'true-false',
        prompt: {
          en: '16. Lukas never has to go to the office for his new job anymore.',
          bn: '১৬. লুকাসকে তার নতুন চাকরির জন্য আর কখনোই অফিসে যেতে হয় না।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Ich habe zwar vor drei Monaten als IT-Projektmanager angefangen, aber einmal in der Woche fahre ich mit dem Zug in die Agentur nach Köln.',
        evidenceSnippet: 'einmal in der Woche fahre ich... in die Agentur',
        keyword: 'never go to the office (nie ins Büro)',
        synonym: 'einmal in der Woche (once a week)',
        xrayEn: 'Sarah thinks he works completely from home, but Lukas corrects her: he takes the train to the agency in Cologne once a week.',
        xrayBn: 'সারাহ ভেবেছিল লুকাস পুরোপুরি বাসা থেকে কাজ করে, কিন্তু লুকাস জানায় সে সপ্তাহে একবার ট্রেনে করে কোলনের অফিসে ("Agentur") যায়।',
        distractorTrap: {
          en: 'Trap: Sarah says "komplett von zu Hause aus", which Lukas immediately refutes with "Nein, nicht ganz".',
          bn: 'ফাঁদ: সারাহর কথার "komplett von zu Hause aus" শুনে বিভ্রান্ত হওয়া সহজ, কিন্তু লুকাস সাথে সাথেই "Nein, nicht ganz" বলে তা সংশোধন করে।'
        }
      },
      {
        id: 'l1-t3-q17',
        kind: 'true-false',
        prompt: {
          en: '17. Lukas left his previous company partly because of the long commute.',
          bn: '১৭. লুকাস তার আগের কোম্পানি ছেড়ে দিয়েছিল মূলত দীর্ঘ যাতায়াতের সময়ের কারণেও।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Du wolltest ja unbedingt weg von deiner alten Firma, weil dir die langen Arbeitswege und der ganze Stress dort zu viel wurden. — Stimmt, früher saß ich jeden Tag fast zwei Stunden im Auto im Stau.',
        evidenceSnippet: 'langen Arbeitswege... Stimmt, früher saß ich... zwei Stunden im Auto',
        keyword: 'long commute (lange Arbeitswege)',
        synonym: 'zwei Stunden im Auto im Stau (two hours in traffic)',
        xrayEn: 'Lukas confirms Sarah’s statement ("Stimmt") that the long commute ("langen Arbeitswege") of nearly two hours daily in traffic was a reason he wanted to leave his old job.',
        xrayBn: 'লুকাস সারাহর কথার সাথে একমত হয়ে ("Stimmt") স্বীকার করে যে প্রতিদিন প্রায় দুই ঘণ্টা ট্রাফিক জ্যামে বসে থাকার ("langen Arbeitswege") কারণে সে আগের চাকরি ছাড়তে চেয়েছিল।',
        distractorTrap: {
          en: 'Trap: Sarah brings up the point, so you have to listen for Lukas’s confirmation ("Stimmt").',
          bn: 'ফাঁদ: তথ্যটি সারাহ বললেও লুকাস "Stimmt" দিয়ে তা নিশ্চিত করে—উভয় বক্তার সমন্বয় খেয়াল রাখতে হবে।'
        }
      },
      {
        id: 'l1-t3-q18',
        kind: 'true-false',
        prompt: {
          en: '18. Lukas still prefers wearing sweatpants all day while working from home.',
          bn: '১৮. লুকাস এখনো বাসায় কাজ করার সময় সারাদিন জগিং স্যুট পরতেই বেশি পছন্দ করে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'das habe ich genau eine Woche lang gemacht, danach bin ich wieder zu normaler Kleidung gewechselt.',
        evidenceSnippet: 'eine Woche lang... danach wieder zu normaler Kleidung gewechselt',
        keyword: 'still wears sweatpants (immer noch im Jogginganzug)',
        synonym: 'zu normaler Kleidung gewechselt (switched back to normal clothes)',
        xrayEn: 'Lukas only wore sweatpants ("Jogginganzug") for one week at the beginning and then switched back to normal clothes.',
        xrayBn: 'লুকাস কেবল প্রথম এক সপ্তাহ জগিং স্যুট পরেছিল, এরপর সে আবার সাধারণ পোশাকে ("normale Kleidung") ফিরে গেছে।',
        distractorTrap: {
          en: 'Trap: Sarah jokes about him sitting in sweatpants, making it seem like a current habit until Lukas clarifies it only lasted one week.',
          bn: 'ফাঁদ: সারাহ মজা করে জগিং স্যুটের কথা বললেও লুকাস জানায় সেটি মাত্র এক সপ্তাহ স্থায়ী হয়েছিল।'
        }
      },
      {
        id: 'l1-t3-q19',
        kind: 'true-false',
        prompt: {
          en: '19. In his previous apartment, Lukas found it difficult to stop working in the evening.',
          bn: '১৯. আগের বাসায় থাকার সময় সন্ধ্যায় কাজ বন্ধ করা লুকাসের জন্য কঠিন ছিল।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Das Problem war eher, dass ich abends einfach nicht abschalten konnte. Mein Schreibtisch stand direkt neben meinem Bett im Schlafzimmer, und oft habe ich um einundzwanzig Uhr noch schnell E-Mails beantwortet.',
        evidenceSnippet: 'abends einfach nicht abschalten konnte',
        keyword: 'stop working (aufhören zu arbeiten)',
        synonym: 'nicht abschalten konnte (couldn’t switch off)',
        xrayEn: 'Because his desk was right next to his bed, Lukas couldn’t switch off ("nicht abschalten") in the evenings and often answered emails at 9 PM.',
        xrayBn: 'বিছানার পাশেই কাজের ডেস্ক থাকায় লুকাস সন্ধ্যায় মন থেকে কাজ সরাতে ("abschalten") পারত না এবং রাত ৯টাতেও ইমেইলের উত্তর দিত।',
        distractorTrap: {
          en: 'Trap: Watch for the colloquial B1 idiom "abschalten" meaning to mentally disconnect from work.',
          bn: 'ফাঁদ: এখানে "abschalten" মানে সুইচ অফ করা নয়, বরং কাজ থেকে মানসিকভাবে বিরতি নেওয়া।'
        }
      },
      {
        id: 'l1-t3-q20',
        kind: 'true-false',
        prompt: {
          en: '20. Lukas now has a separate room for working in his new apartment.',
          bn: '২০. নতুন বাসায় লুকাসের কাজ করার জন্য এখন একটি আলাদা রুম আছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Meine Freundin und ich sind letzten Monat in eine Dreizimmerwohnung gezogen. Jetzt habe ich ein kleines Arbeitszimmer, dessen Tür ich um siebzehn Uhr dreißig konsequent zumache.',
        evidenceSnippet: 'Jetzt habe ich ein kleines Arbeitszimmer',
        keyword: 'separate room (separater Raum)',
        synonym: 'ein kleines Arbeitszimmer (a small study/home office)',
        xrayEn: 'Last month he moved into a three-room apartment and now has his own small study ("Arbeitszimmer") whose door he closes at 5:30 PM.',
        xrayBn: 'গত মাসে তিন রুমের বাসায় ওঠার পর এখন তার কাজ করার জন্য একটি ছোট আলাদা রুম ("Arbeitszimmer") আছে।',
        distractorTrap: {
          en: 'Trap: The move happened "letzten Monat", so make sure not to confuse the old bedroom setup with the new apartment.',
          bn: 'ফাঁদ: আগের বাসার বেডরুমের বর্ণনার সাথে নতুন তিন রুমের বাসার তথ্য গুলিয়ে ফেলবেন না।'
        }
      },
      {
        id: 'l1-t3-q21',
        kind: 'true-false',
        prompt: {
          en: '21. Sarah has already sent out several job applications for an IT position.',
          bn: '২১. সারাহ ইতিমধ্যেই আইটি পদের জন্য বেশ কয়েকটি চাকরির আবেদন পাঠিয়েছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Hast du denn schon Bewerbungen verschickt? — Nein, noch nicht. Der Kurs dauert noch bis Ende November, und erst danach möchte ich meinen Lebenslauf aktualisieren und loslegen.',
        evidenceSnippet: 'Nein, noch nicht... erst danach möchte ich... loslegen',
        keyword: 'already sent applications (schon beworben)',
        synonym: 'Nein, noch nicht (no, not yet)',
        xrayEn: 'Sarah explicitly answers "No, not yet" ("Nein, noch nicht") because she wants to finish her online course at the end of November first.',
        xrayBn: 'সারাহ স্পষ্ট বলেছে "Nein, noch nicht" (না, এখনো না), কারণ নভেম্বরের শেষে কোর্স শেষ করার পরই সে আবেদন শুরু করতে চায়।',
        distractorTrap: {
          en: 'Trap: Lukas encourages her and asks if she has already applied, which might make you expect a "yes".',
          bn: 'ফাঁদ: লুকাস তাকে উৎসাহ দেওয়ায় মনে হতে পারে সে ইতিমধ্যেই আবেদন করেছে, কিন্তু সারাহ পরিষ্কারভাবে না বলেছে।'
        }
      },
      {
        id: 'l1-t3-q22',
        kind: 'true-false',
        prompt: {
          en: '22. Lukas offers to pass Sarah’s CV on to his team next year.',
          bn: '২২. লুকাস আগামী বছর সারাহর সিভি তার টিমে পাঠিয়ে দেওয়ার প্রস্তাব দেয়।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Wenn es so weit ist, schick mir deinen Lebenslauf ruhig mal rüber – wir suchen ab Januar nämlich wieder Verstärkung im Team!',
        evidenceSnippet: 'schick mir deinen Lebenslauf ruhig mal rüber – wir suchen ab Januar',
        keyword: 'pass CV on / offer help (Lebenslauf weiterleiten)',
        synonym: 'ab Januar Verstärkung im Team (looking for new staff from January)',
        xrayEn: 'Since the conversation takes place before the end of November and his team is looking for reinforcement from January, Lukas invites Sarah to send him her CV.',
        xrayBn: 'নভেম্বরের আগে কথা হচ্ছে এবং জানুয়ারি (আগামী বছর) থেকে লুকাসের টিমে নতুন লোক নেওয়া হবে, তাই সে সারাহকে তখন সিভি পাঠাতে বলে।',
        distractorTrap: {
          en: 'Trap: Notice the time reference: "bis Ende November" vs. "ab Januar" (= next year).',
          bn: 'ফাঁদ: সময়ের হিসাবটি খেয়াল করুন—"Ende November" এবং "ab Januar" (অর্থাৎ আগামী বছর)।'
        }
      }
    ],
    glossary: {
      Zufall: {
        word: 'der Zufall',
        meaningEn: 'coincidence',
        meaningBn: 'কাকতালীয় ঘটনা',
        article: 'der',
        pluralOrForms: 'die Zufälle'
      },
      Arbeitsweg: {
        word: 'der Arbeitsweg',
        meaningEn: 'commute / way to work',
        meaningBn: 'অফিসে যাতায়াতের পথ',
        article: 'der',
        pluralOrForms: 'die Arbeitswege'
      },
      überfordern: {
        word: 'überfordern',
        meaningEn: 'to overwhelm / overtax',
        meaningBn: 'অতিরিক্ত চাপের মুখে ফেলা / দিশেহারা করা',
        pluralOrForms: 'überfordert, überforderte, hat überfordert'
      },
      beneiden: {
        word: 'beneiden',
        meaningEn: 'to envy',
        meaningBn: 'ঈর্ষা করা',
        pluralOrForms: 'beneidet, beneidete, hat beneidet'
      },
      abschalten: {
        word: 'abschalten',
        meaningEn: 'to switch off / unwind from work',
        meaningBn: 'কাজ থেকে মন সরিয়ে বিশ্রাম নেওয়া',
        pluralOrForms: 'schaltet ab, schaltete ab, hat abgeschaltet'
      },
      konsequent: {
        word: 'konsequent',
        meaningEn: 'consistent / strict',
        meaningBn: 'দৃঢ়ভাবে / নিয়ম মেনে',
        pluralOrForms: 'konsequenter, am konsequentesten'
      },
      Quereinsteiger: {
        word: 'der Quereinsteiger / die Quereinsteigerin',
        meaningEn: 'career changer (entering a new field without formal background)',
        meaningBn: 'ভিন্ন ক্ষেত্র থেকে নতুন পেশায় আসা ব্যক্তি',
        article: 'der',
        pluralOrForms: 'die Quereinsteiger / die Quereinsteigerinnen'
      },
      aktualisieren: {
        word: 'aktualisieren',
        meaningEn: 'to update',
        meaningBn: 'হালনাগাদ (আপডেট) করা',
        pluralOrForms: 'aktualisiert, aktualisierte, hat aktualisiert'
      },
      Verstärkung: {
        word: 'die Verstärkung',
        meaningEn: 'reinforcement / additional staff',
        meaningBn: 'অতিরিক্ত জনবল / সহায়তা',
        article: 'die',
        pluralOrForms: 'die Verstärkungen'
      }
    }
  },

  // ============================================================================
  // TEIL 4: Radio-Talkshow („Ist das Homeoffice wirklich besser als das Büro?“) — Fragen 23 bis 30
  // ============================================================================
  {
    id: 'hoeren-b1-l1-t4',
    lessonNumber: 1,
    part: 4,
    level: 'B1',
    title: 'Teil 4: Radiodiskussion „Büro oder Homeoffice – wie arbeiten wir in Zukunft?“',
    titleBn: 'পর্ব ৪: রেডিও টকশো "অফিস নাকি হোমঅফিস – ভবিষ্যতে আমরা কীভাবে কাজ করব?"',
    instruction: {
      en: 'You will hear a radio talk show twice. The moderator (Herr König) is speaking with Dr. Lena Hartmann (workplace psychologist) and Markus Becker (IT team leader). For statements 23 to 30, decide who says what: a) Moderator, b) Dr. Lena Hartmann (Gast 1), or c) Markus Becker (Gast 2).',
      bn: 'আপনি একটি রেডিও টকশো দুইবার শুনবেন। মডারেটর (হের ক্যোনিগ) কথা বলছেন কর্মক্ষেত্র বিষয়ক মনোবিজ্ঞানী ড. লেনা হার্টমান (Gast 1) এবং আইটি টিম লিডার মার্কুস বেকার (Gast 2)-এর সাথে। ২৩ থেকে ৩০ নম্বর প্রশ্নে প্রতিটি কথা কে বলেছেন তা নির্ণয় করুন: a) মডারেটর, b) ড. লেনা হার্টমান, নাকি c) মার্কুস বেকার।'
    },
    playLimit: 2,
    strategyTip: {
      en: 'In Teil 4 ("Wer sagt was?"), you hear the audio TWICE. Focus on distinguishing the voices and viewpoints: Dr. Hartmann (Gast 1) focuses on psychology, health, and social isolation; Markus Becker (Gast 2) focuses on IT productivity, leadership, and technical setups; the Moderator guides and summarizes.',
      bn: 'Teil 4-এ ("কে কী বলছে?") অডিওটি দুইবার শোনানো হয়। বক্তাদের কণ্ঠস্বর ও দৃষ্টিভঙ্গির পার্থক্য ধরুন: ড. হার্টমান (Gast 1) মনস্তত্ত্ব, স্বাস্থ্য ও একাকিত্ব নিয়ে কথা বলেন; মার্কুস বেকার (Gast 2) আইটি উৎপাদনশীলতা, টিম লিডিং ও প্রযুক্তি নিয়ে বলেন; আর মডারেটর প্রশ্ন করেন ও আলোচনা পরিচালনা করেন।'
    },
    dialogue: [
      {
        speaker: 'Moderator',
        text: 'Herzlich willkommen zu unserer Sendung „Arbeitswelt heute“! Ich bin Stefan König. Unser Thema heute bewegt fast alle Berufstätigen: „Büro oder Homeoffice – wie sieht unsere berufliche Zukunft aus?“ Manche Unternehmen holen ihre Leute zurück in die Firmengebäude, andere setzen komplett auf Remote-Arbeit. Darüber diskutiere ich mit meinen beiden Gästen: Dr. Lena Hartmann, Arbeitspsychologin aus Hamburg, und Markus Becker, Teamleiter bei einem großen Software-Unternehmen. Schön, dass Sie da sind!'
      },
      {
        speaker: 'Gast 1',
        text: 'Vielen Dank für die Einladung, Herr König!'
      },
      {
        speaker: 'Gast 2',
        text: 'Guten Abend! Ich freue mich auf das Gespräch.'
      },
      {
        speaker: 'Moderator',
        text: 'Herr Becker, fangen wir bei Ihnen an. In der IT-Branche war Homeoffice ja schon vor Jahren normal. Aber heute hört man oft, dass Chefs wieder mehr Kontrolle wollen. Wie erleben Sie das in Ihrem Team?'
      },
      {
        speaker: 'Gast 2',
        text: 'Also, bei uns ist das überhaupt kein Problem mit der Kontrolle. Im Gegenteil: Unsere Entwickler arbeiten im Homeoffice oft konzentrierter und schaffen mehr Aufgaben als im lauten Großraumbüro. Trotzdem merke ich als Teamleiter, dass der spontane Austausch an der Kaffeemaschine fehlt. Neue Mitarbeiter lernen die Kollegen über den Bildschirm einfach viel langsamer kennen.'
      },
      {
        speaker: 'Gast 1',
        text: 'Da sprechen Sie einen ganz wichtigen Punkt an, Herr Becker! Aus psychologischer Sicht beobachten wir genau diese soziale Vereinsamung. Viele junge Berufstätige leben allein in einer kleinen Stadtwohnung. Wenn sie fünf Tage die Woche nur vor dem Laptop sitzen, fehlen ihnen die echten sozialen Kontakte. Das kann langfristig sogar zu Erschöpfung oder Unzufriedenheit führen.'
      },
      {
        speaker: 'Moderator',
        text: 'Das klingt nach einem klaren Argument für das Büro. Frau Dr. Hartmann, heißt das, wir sollten das Homeoffice wieder abschaffen?'
      },
      {
        speaker: 'Gast 1',
        text: 'Nein, auf keinen Fall! Das wäre ein großer Rückschritt. Homeoffice bietet enorme Vorteile für die Vereinbarkeit von Familie und Beruf. Eltern können zum Beispiel morgens entspannter ihre Kinder zur Kita bringen. Wichtig ist nur eine gesunde Mischung und klare Regeln – zum Beispiel, dass Vorgesetzte am Wochenende keine Nachrichten mehr schicken.'
      },
      {
        speaker: 'Gast 2',
        text: 'Das stimmt, feste Regeln sind entscheidend. Aber man darf auch die technische Ausstattung nicht vergessen. Viele Firmen erwarten, dass ihre Angestellten zu Hause genauso produktiv sind, geben ihnen aber nur einen kleinen Laptop ohne guten Stuhl oder zweiten Monitor. In meiner Abteilung bekommt jeder ein Budget von achthundert Euro, um sich zu Hause einen ergonomischen Arbeitsplatz einzurichten.'
      },
      {
        speaker: 'Moderator',
        text: 'Achthundert Euro – das ist natürlich sehr großzügig! Aber eine Frage an Sie beide, zuerst an Sie, Herr Becker: Haben Bewerber bei Ihnen heute überhaupt noch Interesse an einem Job ohne Homeoffice?'
      },
      {
        speaker: 'Gast 2',
        text: 'Kaum noch! Wenn wir heute eine Stelle ausschreiben und kein mobiles Arbeiten anbieten würden, hätten wir innerhalb von zwei Wochen vielleicht zwei Bewerbungen statt zwanzig. Für qualifizierte IT-Fachkräfte ist Flexibilität heute wichtiger als ein Firmenwagen.'
      },
      {
        speaker: 'Gast 1',
        text: 'Das deckt sich auch mit unseren Studien. Allerdings zeigen unsere Befragungen auch etwas anderes: Nicht jeder Mensch ist für das Homeoffice gemacht. Wer zu Hause leicht abgelenkt wird oder keinen eigenen Arbeitsplatz hat, arbeitet lieber in einem klassischen Büro mit klaren Strukturen. Deshalb sollten Unternehmen ihre Mitarbeiter nicht zu einer bestimmten Arbeitsform zwingen.'
      },
      {
        speaker: 'Moderator',
        text: 'Also Wahlfreiheit statt Zwang! Ich lese hier gerade eine Zuschauerfrage aus dem Chat: Ein Hörer möchte wissen, ob man im Homeoffice schlechtere Aufstiegschancen hat, weil man für den Chef weniger sichtbar ist. Frau Dr. Hartmann, wie sehen Sie das?'
      },
      {
        speaker: 'Gast 1',
        text: 'Diese Sorge ist leider nicht ganz unbegründet. In vielen traditionellen Betrieben werden tatsächlich eher diejenigen befördert, die jeden Tag im Büro präsent sind. Gute Führungskräfte müssen deshalb lernen, Leistungen objektiv nach Ergebnissen zu bewerten und nicht nach Anwesenheitszeit.'
      },
      {
        speaker: 'Gast 2',
        text: 'Genau so machen wir es in der IT-Welt schon lange! Für mich zählt am Ende der Woche nur, ob die Software läuft und das Projekt vorankommt – egal, ob der Kollege aus München oder aus einem Café in Spanien gearbeitet hat. Allerdings muss ich zugeben: Für wichtige Jahresgespräche oder Konflikte im Team treffe ich mich mit den Leuten immer noch am liebsten persönlich.'
      },
      {
        speaker: 'Moderator',
        text: 'Ein wunderbares Schlusswort! Ich fasse zusammen: Flexibilität ist die Zukunft, aber der persönliche Kontakt bleibt unverzichtbar. Ich danke Ihnen beiden herzlich für diese spannende Diskussion!'
      }
    ],
    questions: [
      {
        id: 'l1-t4-q23',
        kind: 'multiple-choice',
        prompt: {
          en: '23. In the noisy open-plan office, IT developers often get less work done than at home.\na) Moderator (Stefan König)\nb) Dr. Lena Hartmann (Gast 1)\nc) Markus Becker (Gast 2)',
          bn: '২৩. কোলাহলপূর্ণ ওপেন-প্ল্যান অফিসের চেয়ে বাসায় আইটি ডেভেলপাররা বেশি কাজ করতে পারেন।\na) মডারেটর (স্টেফান ক্যোনিগ)\nb) ড. লেনা হার্টমান (Gast 1)\nc) মার্কুস বেকার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Unsere Entwickler arbeiten im Homeoffice oft konzentrierter und schaffen mehr Aufgaben als im lauten Großraumbüro.',
        evidenceSnippet: 'schaffen mehr Aufgaben als im lauten Großraumbüro',
        keyword: 'get more work done (mehr Aufgaben schaffen)',
        synonym: 'konzentrierter im Homeoffice (more focused at home)',
        xrayEn: 'Markus Becker (Gast 2) says his developers work with better focus at home and accomplish more tasks than in the noisy open-plan office.',
        xrayBn: 'মার্কুস বেকার (Gast 2) বলেন, তার ডেভেলপাররা কোলাহলপূর্ণ ওপেন-প্ল্যান অফিসের চেয়ে হোমঅফিসে বেশি মনোযোগ দিয়ে কাজ করতে পারেন এবং বেশি কাজ শেষ করেন।',
        distractorTrap: {
          en: 'Trap: Immediately after, Becker mentions missing spontaneous chats, which Hartmann (Gast 1) expands on.',
          bn: 'ফাঁদ: এর পরপরই বেকার আড্ডার অভাবের কথা বলেন এবং ড. হার্টমান তা সমর্থন করেন—তাই মূল বাক্যটি কার তা আলাদা করে চিনতে হবে।'
        }
      },
      {
        id: 'l1-t4-q24',
        kind: 'multiple-choice',
        prompt: {
          en: '24. Working only from home can make young employees living alone feel lonely and exhausted.\na) Moderator (Stefan König)\nb) Dr. Lena Hartmann (Gast 1)\nc) Markus Becker (Gast 2)',
          bn: '২৪. একা বসবাসকারী তরুণ কর্মীরা শুধু বাসা থেকে কাজ করলে একাকিত্ব ও ক্লান্তিতে ভুগতে পারেন।\na) মডারেটর (স্টেফান ক্যোনিগ)\nb) ড. লেনা হার্টমান (Gast 1)\nc) মার্কুস বেকার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Viele junge Berufstätige leben allein in einer kleinen Stadtwohnung. Wenn sie fünf Tage die Woche nur vor dem Laptop sitzen, fehlen ihnen die echten sozialen Kontakte. Das kann langfristig sogar zu Erschöpfung oder Unzufriedenheit führen.',
        evidenceSnippet: 'soziale Vereinsamung... zu Erschöpfung oder Unzufriedenheit führen',
        keyword: 'lonely and exhausted (einsam und erschöpft)',
        synonym: 'soziale Vereinsamung / Erschöpfung (social isolation / exhaustion)',
        xrayEn: 'Dr. Lena Hartmann (Gast 1), as a workplace psychologist, warns about social isolation ("soziale Vereinsamung") and exhaustion ("Erschöpfung") among young people living alone.',
        xrayBn: 'কর্মক্ষেত্র মনোবিজ্ঞানী ড. লেনা হার্টমান (Gast 1) একা বসবাসকারী তরুণদের সামাজিক একাকিত্ব ("soziale Vereinsamung") ও মানসিক ক্লান্তির ("Erschöpfung") ঝুঁকির কথা বলেন।',
        distractorTrap: {
          en: 'Trap: She starts by referring to Becker’s comment ("Da sprechen Sie einen wichtigen Punkt an, Herr Becker!"), so don’t attribute her psychological point to him.',
          bn: 'ফাঁদ: তিনি মার্কুস বেকারের নাম ধরে কথা শুরু করেন, তাই মনোবিজ্ঞানের এই বক্তব্যটি বেকারের ভেবে ভুল করবেন না।'
        }
      },
      {
        id: 'l1-t4-q25',
        kind: 'multiple-choice',
        prompt: {
          en: '25. Bosses should not send work messages to their staff on weekends.\na) Moderator (Stefan König)\nb) Dr. Lena Hartmann (Gast 1)\nc) Markus Becker (Gast 2)',
          bn: '২৫. বসদের উচিত নয় সপ্তাহান্তে কর্মীদের কাছে কাজের মেসেজ পাঠানো।\na) মডারেটর (স্টেফান ক্যোনিগ)\nb) ড. লেনা হার্টমান (Gast 1)\nc) মার্কুস বেকার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Wichtig ist nur eine gesunde Mischung und klare Regeln – zum Beispiel, dass Vorgesetzte am Wochenende keine Nachrichten mehr schicken.',
        evidenceSnippet: 'Vorgesetzte am Wochenende keine Nachrichten mehr schicken',
        keyword: 'bosses on weekends (Vorgesetzte am Wochenende)',
        synonym: 'klare Regeln (clear rules)',
        xrayEn: 'Dr. Lena Hartmann (Gast 1) gives this as a concrete example of clear rules for healthy hybrid work.',
        xrayBn: 'ড. লেনা হার্টমান (Gast 1) সুস্থ কাজের পরিবেশের নিয়ম হিসেবে উদাহরণ দেন যে ঊর্ধ্বতন কর্মকর্তাদের ("Vorgesetzte") সপ্তাহান্তে কোনো মেসেজ পাঠানো উচিত নয়।',
        distractorTrap: {
          en: 'Trap: Becker replies right after with "Das stimmt, feste Regeln sind entscheidend", so pay attention to who made the specific point about weekends.',
          bn: 'ফাঁদ: বেকার এর পরপরই নিয়মের সাথে একমত হন, কিন্তু সপ্তাহান্তে মেসেজ না দেওয়ার নির্দিষ্ট কথাটি ড. হার্টমান বলেছেন।'
        }
      },
      {
        id: 'l1-t4-q26',
        kind: 'multiple-choice',
        prompt: {
          en: '26. Companies must provide financial support so employees have good office furniture at home.\na) Moderator (Stefan König)\nb) Dr. Lena Hartmann (Gast 1)\nc) Markus Becker (Gast 2)',
          bn: '২৬. বাসায় ভালো অফিস আসবাবপত্র কেনার জন্য কোম্পানির পক্ষ থেকে আর্থিক সহায়তা দেওয়া প্রয়োজন।\na) মডারেটর (স্টেফান ক্যোনিগ)\nb) ড. লেনা হার্টমান (Gast 1)\nc) মার্কুস বেকার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Viele Firmen erwarten, dass ihre Angestellten zu Hause genauso produktiv sind, geben ihnen aber nur einen kleinen Laptop ohne guten Stuhl oder zweiten Monitor. In meiner Abteilung bekommt jeder ein Budget von achthundert Euro, um sich zu Hause einen ergonomischen Arbeitsplatz einzurichten.',
        evidenceSnippet: 'Budget von achthundert Euro, um sich... ergonomischen Arbeitsplatz einzurichten',
        keyword: 'office furniture at home (Büromöbel zu Hause)',
        synonym: 'Budget von 800 Euro / ergonomischer Arbeitsplatz (800-euro budget / ergonomic workspace)',
        xrayEn: 'Markus Becker (Gast 2) criticizes firms that only give a small laptop and explains his department gives 800 euros for an ergonomic home desk and chair.',
        xrayBn: 'মার্কুস বেকার (Gast 2) বাসায় ভালো চেয়ার-মনিটর না দেওয়ার সমালোচনা করেন এবং জানান তার বিভাগে এজন্য ৮০০ ইউরো বাজেট দেওয়া হয়।',
        distractorTrap: {
          en: 'Trap: The Moderator repeats "Achthundert Euro – das ist natürlich sehr großzügig!", but Becker introduced the idea.',
          bn: 'ফাঁদ: মডারেটর পরবর্তীতে "Achthundert Euro" কথাটি পুনরাবৃত্তি করেন, কিন্তু মূল বক্তব্যটি মার্কুস বেকারের।'
        }
      },
      {
        id: 'l1-t4-q27',
        kind: 'multiple-choice',
        prompt: {
          en: '27. Skilled IT professionals value flexible working more than a company car.\na) Moderator (Stefan König)\nb) Dr. Lena Hartmann (Gast 1)\nc) Markus Becker (Gast 2)',
          bn: '২৭. দক্ষ আইটি কর্মীরা কোম্পানির গাড়ির চেয়ে কাজের নমনীয়তাকে বেশি গুরুত্ব দেন।\na) মডারেটর (স্টেফান ক্যোনিগ)\nb) ড. লেনা হার্টমান (Gast 1)\nc) মার্কুস বেকার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Für qualifizierte IT-Fachkräfte ist Flexibilität heute wichtiger als ein Firmenwagen.',
        evidenceSnippet: 'Flexibilität heute wichtiger als ein Firmenwagen',
        keyword: 'company car (Firmenwagen)',
        synonym: 'Flexibilität wichtiger als (flexibility more important than)',
        xrayEn: 'Markus Becker (Gast 2) states directly that without remote work options, they would get almost no applicants, as IT specialists value flexibility above a company car.',
        xrayBn: 'মার্কুস বেকার (Gast 2) সরাসরি বলেন যে দক্ষ আইটি বিশেষজ্ঞদের কাছে কোম্পানির গাড়ির ("Firmenwagen") চেয়ে কাজের ফ্লেক্সিবিলিটি বেশি গুরুত্বপূর্ণ।',
        distractorTrap: {
          en: 'Trap: The Moderator asks the question about job applicants, and Becker provides this answer.',
          bn: 'ফাঁদ: প্রশ্নটি মডারেটর করলেও "Firmenwagen"-এর তুলনাটি মার্কুস বেকার করেছেন।'
        }
      },
      {
        id: 'l1-t4-q28',
        kind: 'multiple-choice',
        prompt: {
          en: '28. Companies should not force their employees into either Homeoffice or office work.\na) Moderator (Stefan König)\nb) Dr. Lena Hartmann (Gast 1)\nc) Markus Becker (Gast 2)',
          bn: '২৮. কোম্পানিগুলোর উচিত নয় কর্মীদের নির্দিষ্ট কোনো কাজের পদ্ধতিতে (হোমঅফিস বা অফিস) বাধ্য করা।\na) মডারেটর (স্টেফান ক্যোনিগ)\nb) ড. লেনা হার্টমান (Gast 1)\nc) মার্কুস বেকার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Deshalb sollten Unternehmen ihre Mitarbeiter nicht zu einer bestimmten Arbeitsform zwingen.',
        evidenceSnippet: 'nicht zu einer bestimmten Arbeitsform zwingen',
        keyword: 'do not force (nicht zwingen)',
        synonym: 'bestimmte Arbeitsform (specific form of work)',
        xrayEn: 'Dr. Lena Hartmann (Gast 1) explains that not everyone is suited for Homeoffice, so companies shouldn’t force employees into one model.',
        xrayBn: 'ড. লেনা হার্টমান (Gast 1) বলেন সবাই হোমঅফিসের জন্য উপযুক্ত নয়, তাই কোম্পানিগুলোর উচিত নয় কর্মীদের কোনো নির্দিষ্ট কাজের ধরনে বাধ্য ("zwingen") করা।',
        distractorTrap: {
          en: 'Trap: The Moderator immediately summarizes her sentence as "Wahlfreiheit statt Zwang!", so remember Dr. Hartmann made the original statement.',
          bn: 'ফাঁদ: মডারেটর সাথে সাথেই সারসংক্ষেপ করে "Wahlfreiheit statt Zwang!" বলেন, কিন্তু মূল বক্তব্যটি ড. হার্টমানের।'
        }
      },
      {
        id: 'l1-t4-q29',
        kind: 'multiple-choice',
        prompt: {
          en: '29. Who brings in a listener’s question about career promotion chances in Homeoffice?\na) Moderator (Stefan König)\nb) Dr. Lena Hartmann (Gast 1)\nc) Markus Becker (Gast 2)',
          bn: '২৯. হোমঅফিসে প্রমোশন বা পদোন্নতির সুযোগ কম কি না—শ্রোতাদের এই প্রশ্নটি কে আলোচনায় নিয়ে আসেন?\na) মডারেটর (স্টেফান ক্যোনিগ)\nb) ড. লেনা হার্টমান (Gast 1)\nc) মার্কুস বেকার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Ich lese hier gerade eine Zuschauerfrage aus dem Chat: Ein Hörer möchte wissen, ob man im Homeoffice schlechtere Aufstiegschancen hat, weil man für den Chef weniger sichtbar ist.',
        evidenceSnippet: 'lese hier gerade eine Zuschauerfrage aus dem Chat',
        keyword: 'listener’s question (Zuschauerfrage / Hörer)',
        synonym: 'Aufstiegschancen (promotion chances)',
        xrayEn: 'The Moderator (Stefan König) reads out the listener’s chat question about whether working from home hurts promotion chances ("Aufstiegschancen").',
        xrayBn: 'মডারেটর (স্টেফান ক্যোনিগ) চ্যাট থেকে এক শ্রোতার প্রশ্ন পড়ে শোনান—হোমঅফিসে থাকলে পদোন্নতির সুযোগ ("Aufstiegschancen") কমে যায় কি না।',
        distractorTrap: {
          en: 'Trap: Hartmann answers the question right after, so distinguish between the person introducing the listener’s question (Moderator) and the person answering it.',
          bn: 'ফাঁদ: ড. হার্টমান পরবর্তীতে উত্তরটি দেন, কিন্তু প্রশ্নটি আলোচনায় এনেছেন মডারেটর নিজে।'
        }
      },
      {
        id: 'l1-t4-q30',
        kind: 'multiple-choice',
        prompt: {
          en: '30. Important annual reviews and team conflicts are best handled in person.\na) Moderator (Stefan König)\nb) Dr. Lena Hartmann (Gast 1)\nc) Markus Becker (Gast 2)',
          bn: '৩০. গুরুত্বপূর্ণ বার্ষিক মূল্যায়ন এবং টিমের দ্বন্দ্ব সমাধানের জন্য সরাসরি মুখোমুখি বসা সবচেয়ে ভালো।\na) মডারেটর (স্টেফান ক্যোনিগ)\nb) ড. লেনা হার্টমান (Gast 1)\nc) মার্কুস বেকার (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Für wichtige Jahresgespräche oder Konflikte im Team treffe ich mich mit den Leuten immer noch am liebsten persönlich.',
        evidenceSnippet: 'Für wichtige Jahresgespräche oder Konflikte... am liebsten persönlich',
        keyword: 'in person (persönlich)',
        synonym: 'Jahresgespräche oder Konflikte (annual reviews or conflicts)',
        xrayEn: 'Even though Markus Becker (Gast 2) values results regardless of location, he admits he still prefers meeting in person for annual reviews and team conflicts.',
        xrayBn: 'মার্কুস বেকার (Gast 2) কাজের ফলাফলকেই গুরুত্ব দিলেও স্বীকার করেন যে গুরুত্বপূর্ণ বার্ষিক আলোচনা ও টিমের দ্বন্দ্ব মেটাতে তিনি এখনো সরাসরি দেখা করাটাই পছন্দ করেন।',
        distractorTrap: {
          en: 'Trap: Right before this sentence, Becker sounds totally pro-remote ("aus einem Café in Spanien"), then flips with "Allerdings muss ich zugeben" (However, I must admit).',
          bn: 'ফাঁদ: বাক্যের শুরুতে তিনি স্পেনের ক্যাফে থেকে কাজ করার কথা বলে পুরোপুরি রিমোট কাজের পক্ষে মনে হলেও, "Allerdings muss ich zugeben" দিয়ে সরাসরি দেখার গুরুত্ব তুলে ধরেন।'
        }
      }
    ],
    glossary: {
      Berufstätige: {
        word: 'der/die Berufstätige',
        meaningEn: 'working person / employed person',
        meaningBn: 'কর্মজীবী মানুষ',
        article: 'der',
        pluralOrForms: 'die Berufstätigen'
      },
      Vereinsamung: {
        word: 'die Vereinsamung',
        meaningEn: 'social isolation / loneliness',
        meaningBn: 'সামাজিক একাকিত্ব / নিঃসঙ্গতা',
        article: 'die',
        pluralOrForms: 'ohne Plural'
      },
      Erschöpfung: {
        word: 'die Erschöpfung',
        meaningEn: 'exhaustion / burnout',
        meaningBn: 'অবসাদ / চরম ক্লান্তি',
        article: 'die',
        pluralOrForms: 'ohne Plural'
      },
      Vereinbarkeit: {
        word: 'die Vereinbarkeit',
        meaningEn: 'compatibility / work-life balance',
        meaningBn: 'সমন্বয় (যেমন: পরিবার ও কাজের সামঞ্জস্য)',
        article: 'die',
        pluralOrForms: 'ohne Plural'
      },
      Vorgesetzte: {
        word: 'der/die Vorgesetzte',
        meaningEn: 'supervisor / boss',
        meaningBn: 'ঊর্ধ্বতন কর্মকর্তা / বস',
        article: 'der',
        pluralOrForms: 'die Vorgesetzten'
      },
      ergonomisch: {
        word: 'ergonomisch',
        meaningEn: 'ergonomic (designed for comfort and health)',
        meaningBn: 'স্বাস্থ্যসম্মত ও আরামদায়ক (কাজের উপযোগী)',
        pluralOrForms: 'ergonomischer, am ergonomischsten'
      },
      Fachkraft: {
        word: 'die Fachkraft',
        meaningEn: 'skilled worker / specialist',
        meaningBn: 'দক্ষ কর্মী / বিশেষজ্ঞ',
        article: 'die',
        pluralOrForms: 'die Fachkräfte'
      },
      Aufstiegschance: {
        word: 'die Aufstiegschance',
        meaningEn: 'chance of promotion / career advancement',
        meaningBn: 'পদোন্নতির সুযোগ',
        article: 'die',
        pluralOrForms: 'die Aufstiegschancen'
      },
      befördern: {
        word: 'befördern',
        meaningEn: 'to promote (at work)',
        meaningBn: 'পদোন্নতি দেওয়া',
        pluralOrForms: 'befördert, beförderte, hat befördert'
      },
      unverzichtbar: {
        word: 'unverzichtbar',
        meaningEn: 'indispensable / essential',
        meaningBn: 'অপরিহার্য',
        pluralOrForms: 'Adjektiv'
      }
    }
  }
]