import type { ListeningExercise } from '../../../../types/modules'

export const hoerenB1Lesson3: ListeningExercise[] = [
  // ============================================================================
  // TEIL 1: 5 kurze Texte (Wohnungssuche, Vermieter & Nachbarschaft) — Fragen 1 bis 10
  // ============================================================================
  {
    id: 'hoeren-b1-l3-t1',
    lessonNumber: 3,
    part: 1,
    level: 'B1',
    title: 'Teil 1: Nachrichten rund um Wohnungssuche, Besichtigung und Hausverwaltung',
    titleBn: 'পর্ব ১: বাসা খোঁজা, বাসা দেখা ও বাড়িওয়ালার সাথে যোগাযোগ সংক্রান্ত বার্তা',
    instruction: {
      en: 'You will hear five short texts (phone messages and announcements). You will hear each text twice. For each text, decide if the first statement is True (Richtig) or False (Falsch), and choose the correct answer (a, b, or c) for the second question.',
      bn: 'আপনি পাঁচটি ছোট অডিও বার্তা বা ঘোষণা শুনবেন। প্রতিটি বার্তা দুইবার শোনানো হবে। প্রতিটির জন্য প্রথম বিবৃতিটি সত্য (Richtig) না মিথ্যা (Falsch) তা নির্ণয় করুন এবং দ্বিতীয় প্রশ্নের জন্য সঠিক উত্তর (a, b, অথবা c) বেছে নিন।'
    },
    playLimit: 2,
    strategyTip: {
      en: 'When listening to messages about apartments and house rules, pay special attention to numbers (rent, floor, apartment number, time), conditions (pets, documents like SCHUFA), and changes corrected mid-sentence.',
      bn: 'বাসা ভাড়া বা বাড়ির নিয়ম সংক্রান্ত বার্তা শোনার সময় সংখ্যা (ভাড়া, তলা, ফ্ল্যাট নম্বর, সময়), শর্তাবলি (পোষা প্রাণী, SCHUFA বা বেতনের কাগজ) এবং কথার মাঝে সংশোধন করা তথ্যগুলো মন দিয়ে শুনুন।'
    },
    dialogue: [
      {
        speaker: 'Ansage 1 (Mailbox-Nachricht vom Vermieter)',
        text: 'Guten Tag, hier spricht Herr Krämer, der Eigentümer der Zweizimmerwohnung in der Schillerstraße 14. Sie haben sich für den Besichtigungstermin morgen um siebzehn Uhr gemeldet. Eigentlich wollte ich eine Gruppenbesichtigung machen, aber drei Interessenten haben leider abgesagt. Deshalb können wir uns ganz in Ruhe allein treffen – allerdings erst um achtzehn Uhr dreißig, weil ich vorher noch beim Zahnarzt bin. Bitte klingeln Sie nicht unten bei Müller, sondern im dritten Stock bei „Krämer“ – ich bin schon in der Wohnung. Denken Sie bitte an Ihre letzten drei Gehaltsabrechnungen; die SCHUFA-Auskunft brauchen Sie erst, wenn wir den Mietvertrag unterschreiben.'
      },
      {
        speaker: 'Ansage 2 (Sprachnachricht für ein WG-Casting)',
        text: 'Hallo Lukas! Hier sind Nina und Paul aus der Dreier-WG in der Lindenallee. Wir haben deine nette Nachricht gelesen und laden dich herzlich zu unserem WG-Casting am Donnerstagabend ein! Komm doch bitte gegen neunzehn Uhr dreißig vorbei. Wir kochen gerade zusammen Pasta, du musst also nichts zu essen mitbringen. Wenn du magst, kannst du aber gerne eine Flasche Apfelsaft oder Limonade besorgen – Alkohol trinken wir in der Woche meistens nicht. Noch ein kurzer Hinweis zum Haus: Im Erdgeschoss wohnt eine ältere Dame mit einem kleinen Hund. Das Treppenhaus ist ziemlich eng, also schließ dein Fahrrad bitte draußen am Hofzaun ab und stell es nicht in den Flur.'
      },
      {
        speaker: 'Ansage 3 (Hausverwaltung – Automatische Durchsage)',
        text: 'Liebe Mieterinnen und Mieter der Wohnanlage „Parkblick“. Am kommenden Mittwoch, dem zwölften Mai, wird zwischen acht und dreizehn Uhr im gesamten Haus das warme Wasser abgestellt, weil wir im Keller neue Rohre einbauen. Kaltes Wasser steht Ihnen aber durchgehend zur Verfügung. Außerdem bitten wir alle Bewohner von Haus B, am Mittwochmorgen keine Autos vor der Tiefgarage zu parken, damit die Handwerker dort halten können. Die Mülltonnen für Papier und Biomüll werden wegen der Bauarbeiten ausnahmsweise schon am Dienstagabend geleert, nicht erst am Donnerstagmorgen wie sonst.'
      },
      {
        speaker: 'Ansage 4 (Nachbarschafts-Radio / Stadtteilmeldung)',
        text: 'Und hier eine schöne Nachricht für alle Nachbarinnen und Nachbarn im Stadtteil Süd: Nach zwei Jahren Pause findet am kommenden Sonntag von zehn bis sechzehn Uhr endlich wieder unser beliebter Hinterhof-Flohmarkt statt! Über vierzig Familien verkaufen dort gebrauchte Möbel, Bücher und Kleidung. Für alle Besucher ist der Eintritt natürlich frei; wer selbst einen Stand aufbauen möchte, muss sich allerdings bis Freitag beim Nachbarschaftsverein anmelden und fünf Euro Standgebühr für die Reinigung des Hofes zahlen. Bei starkem Regen wird der Flohmarkt nicht abgesagt, sondern findet einfach im großen Saal der Grundschule nebenan statt.'
      },
      {
        speaker: 'Ansage 5 (Telefonansage vom Mieterverein)',
        text: 'Sie sind verbunden mit dem Beratungsservice des städtischen Mietervereins. Momentan erreichen Sie uns außerhalb unserer persönlichen Sprechzeiten. Wenn Sie Fragen zu Ihrer Nebenkostenabrechnung, zu Schimmel in der Wohnung oder zu einer Mieterhöhung haben, können Sie unseren Anwälten rund um die Uhr Ihre Unterlagen per E-Mail schicken. Wichtig: Eine telefonische Sofortberatung unter dieser Nummer ist ausschließlich für registrierte Mitglieder möglich. Wer noch kein Mitglied ist, kann aber jeden Montagvormittag ohne Voranmeldung zur kostenlosen Erstinformation in unser Büro am Rathausplatz kommen.'
      }
    ],
    questions: [
      {
        id: 'l3-t1-q1',
        kind: 'true-false',
        prompt: {
          en: 'Text 1: Many people will look at the apartment together tomorrow evening.',
          bn: 'বার্তা ১: আগামীকাল সন্ধ্যায় অনেক মানুষ একসাথে ফ্ল্যাটটি দেখতে আসবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Eigentlich wollte ich eine Gruppenbesichtigung machen, aber drei Interessenten haben leider abgesagt. Deshalb können wir uns ganz in Ruhe allein treffen',
        evidenceSnippet: 'drei Interessenten haben leider abgesagt. Deshalb... allein treffen',
        keyword: 'many people together (Gruppenbesichtigung)',
        synonym: 'ganz in Ruhe allein treffen (meet alone in peace)',
        xrayEn: 'Herr Krämer originally planned a group viewing ("Gruppenbesichtigung"), but three candidates canceled, so they will meet alone.',
        xrayBn: 'হের ক্রেমার প্রথমে গ্রুপ ভিউয়িং করতে চেয়েছিলেন, কিন্তু তিনজন আগ্রহী বাতিল করায় এখন তারা একাই শান্তভাবে দেখা করবেন।',
        distractorTrap: {
          en: 'Trap: "Gruppenbesichtigung" is spoken first, then corrected after "aber drei Interessenten haben leider abgesagt".',
          bn: 'ফাঁদ: শুরুতে "Gruppenbesichtigung" বলা হলেও "aber" দিয়ে একান্ত সাক্ষাতের কথা জানানো হয়েছে।'
        }
      },
      {
        id: 'l3-t1-q2',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 1: Which documents should the applicant bring to the viewing tomorrow?\na) The SCHUFA credit report\nb) The last three salary statements\nc) A signed rental contract',
          bn: 'বার্তা ১: আগামীকাল বাসা দেখতে যাওয়ার সময় আবেদনকারীকে কোন কাগজগুলো সাথে নিয়ে যেতে হবে?\na) শুফা (SCHUFA) ক্রেডিট রিপোর্ট\nb) শেষ তিন মাসের বেতনের রশিদ (Gehaltsabrechnungen)\nc) স্বাক্ষরিত ভাড়ার চুক্তিপত্র'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Denken Sie bitte an Ihre letzten drei Gehaltsabrechnungen; die SCHUFA-Auskunft brauchen Sie erst, wenn wir den Mietvertrag unterschreiben.',
        evidenceSnippet: 'letzten drei Gehaltsabrechnungen',
        keyword: 'bring documents (Unterlagen mitbringen)',
        synonym: 'Gehaltsabrechnungen (salary statements)',
        xrayEn: 'Herr Krämer asks for the last three salary slips now; the SCHUFA report and rental contract are only needed later.',
        xrayBn: 'হের ক্রেমার এখন শেষ তিন মাসের বেতনের কাগজ ("Gehaltsabrechnungen") আনতে বলেছেন; SCHUFA পরে চুক্তির সময় লাগবে।',
        distractorTrap: {
          en: 'Trap: Both "SCHUFA-Auskunft" and "Mietvertrag" are mentioned, but explicitly for a later stage ("erst, wenn...").',
          bn: 'ফাঁদ: "SCHUFA" এবং "Mietvertrag" শব্দ দুটি থাকলেও সেগুলো পরবর্তীতে লাগবে ("erst, wenn...") বলে জানানো হয়েছে।'
        }
      },
      {
        id: 'l3-t1-q3',
        kind: 'true-false',
        prompt: {
          en: 'Text 2: Nina and Paul want Lukas to bring a homemade dish for dinner.',
          bn: 'বার্তা ২: নিনা ও পল চায় লুকাস যেন রাতের খাবারের জন্য বাসা থেকে রান্না করা কোনো খাবার নিয়ে আসে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Wir kochen gerade zusammen Pasta, du musst also nichts zu essen mitbringen.',
        evidenceSnippet: 'du musst also nichts zu essen mitbringen',
        keyword: 'bring food (Essen mitbringen)',
        synonym: 'nichts zu essen mitbringen (bring nothing to eat)',
        xrayEn: 'Since Nina and Paul are cooking pasta together, they tell Lukas he does NOT need to bring any food (only optionally juice or lemonade).',
        xrayBn: 'নিনা ও পল নিজেরাই পাস্তা রান্না করছে, তাই তারা বলেছে লুকাসের কোনো খাবার আনার দরকার নেই ("nichts zu essen mitbringen")।',
        distractorTrap: {
          en: 'Trap: They mention cooking pasta and optionally bringing a drink ("Apfelsaft oder Limonade"), which might be confused with bringing food.',
          bn: 'ফাঁদ: পাস্তা রান্না ও পানীয় আনার কথা বলা হয়েছে, তবে খাবারের ব্যাপারে সরাসরি না করা হয়েছে।'
        }
      },
      {
        id: 'l3-t1-q4',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 2: Where should Lukas park his bicycle when he arrives?\na) In the hallway on the ground floor\nb) Outside at the courtyard fence\nc) Next to the older lady’s apartment door',
          bn: 'বার্তা ২: লুকাস পৌঁছানোর পর তার সাইকেলটি কোথায় রাখবে?\na) নিচতলার করিডোরে (Flur)\nb) বাইরে উঠানের বেড়ার (Hofzaun) সাথে তালা দিয়ে\nc) নিচতলার বয়স্ক মহিলার দরজার পাশে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Das Treppenhaus ist ziemlich eng, also schließ dein Fahrrad bitte draußen am Hofzaun ab und stell es nicht in den Flur.',
        evidenceSnippet: 'draußen am Hofzaun ab und stell es nicht in den Flur',
        keyword: 'park bicycle (Fahrrad abstellen)',
        synonym: 'draußen am Hofzaun abschließen (lock outside at the courtyard fence)',
        xrayEn: 'Because the stairwell is narrow, Lukas is asked to lock his bike outside at the courtyard fence ("Hofzaun") and NOT put it in the hallway ("Flur").',
        xrayBn: 'সিঁড়িঘর সরু হওয়ায় লুকাসকে বলা হয়েছে সাইকেলটি করিডোরে না রেখে বাইরে উঠানের বেড়ার ("Hofzaun") সাথে তালা দিয়ে রাখতে।',
        distractorTrap: {
          en: 'Trap: "Flur" (hallway) is explicitly forbidden ("nicht in den Flur").',
          bn: 'ফাঁদ: "Flur" শব্দটি বলা হলেও তার আগে "nicht" থাকায় সেটি ভুল উত্তর।'
        }
      },
      {
        id: 'l3-t1-q5',
        kind: 'true-false',
        prompt: {
          en: 'Text 3: On Wednesday morning, there will be no water at all in the apartment building.',
          bn: 'বার্তা ৩: বুধবার সকালে পুরো অ্যাপার্টমেন্ট ভবনে একদমই কোনো পানি থাকবে না।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'wird zwischen acht und dreizehn Uhr im gesamten Haus das warme Wasser abgestellt... Kaltes Wasser steht Ihnen aber durchgehend zur Verfügung.',
        evidenceSnippet: 'das warme Wasser abgestellt... Kaltes Wasser steht Ihnen aber durchgehend zur Verfügung',
        keyword: 'no water at all (gar kein Wasser)',
        synonym: 'kaltes Wasser durchgehend zur Verfügung (cold water available continuously)',
        xrayEn: 'Only the HOT water ("das warme Wasser") is turned off from 8 AM to 1 PM; cold water remains available continuously.',
        xrayBn: 'শুধুমাত্র গরম পানি ("warme Wasser") সকাল ৮টা থেকে দুপুর ১টা পর্যন্ত বন্ধ থাকবে, তবে ঠান্ডা পানি সারাক্ষণ পাওয়া যাবে।',
        distractorTrap: {
          en: 'Trap: Hearing "im gesamten Haus... Wasser abgestellt" makes it easy to miss the adjective "warme" and the contrast with "kaltes Wasser".',
          bn: 'ফাঁদ: পুরো বাড়িতে পানি বন্ধের কথা শুনেই ভুল করবেন না—কেবল গরম পানি বন্ধ থাকবে, ঠান্ডা পানি নয়।'
        }
      },
      {
        id: 'l3-t1-q6',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 3: When will the paper and organic waste bins be emptied this week?\na) On Tuesday evening\nb) On Wednesday morning\nc) On Thursday morning',
          bn: 'বার্তা ৩: এই সপ্তাহে কাগজ ও জৈব বর্জ্যের (Biomüll) ডাস্টবিন কখন খালি করা হবে?\na) মঙ্গলবার সন্ধ্যায়\nb) বুধবার সকালে\nc) বৃহস্পতিবার সকালে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Die Mülltonnen für Papier und Biomüll werden wegen der Bauarbeiten ausnahmsweise schon am Dienstagabend geleert, nicht erst am Donnerstagmorgen wie sonst.',
        evidenceSnippet: 'ausnahmsweise schon am Dienstagabend geleert',
        keyword: 'waste bins emptied (Mülltonnen geleert)',
        synonym: 'schon am Dienstagabend (already on Tuesday evening)',
        xrayEn: 'Exceptionally ("ausnahmsweise") due to construction work, the bins will already be emptied on Tuesday evening instead of the usual Thursday morning.',
        xrayBn: 'নির্মাণকাজের কারণে ব্যতিক্রমভাবে এই সপ্তাহে ডাস্টবিনগুলো বৃহস্পতিবার সকালের বদলে মঙ্গলবার সন্ধ্যাতেই ("Dienstagabend") খালি করা হবে।',
        distractorTrap: {
          en: 'Trap: "Donnerstagmorgen" is mentioned as the normal schedule ("nicht erst am Donnerstagmorgen wie sonst").',
          bn: 'ফাঁদ: "Donnerstagmorgen" হলো সাধারণ সময়ের রুটিন, যা এই সপ্তাহের জন্য প্রযোজ্য নয়।'
        }
      },
      {
        id: 'l3-t1-q7',
        kind: 'true-false',
        prompt: {
          en: 'Text 4: If it rains heavily on Sunday, the neighborhood flea market will be canceled.',
          bn: 'বার্তা ৪: রবিবার ভারী বৃষ্টি হলে পাড়ার ফ্লি-মার্কেট (পুরোনো জিনিসের মেলা) বাতিল করা হবে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Bei starkem Regen wird der Flohmarkt nicht abgesagt, sondern findet einfach im großen Saal der Grundschule nebenan statt.',
        evidenceSnippet: 'nicht abgesagt, sondern findet... im großen Saal der Grundschule... statt',
        keyword: 'canceled in heavy rain (bei starkem Regen abgesagt)',
        synonym: 'nicht abgesagt, sondern im Saal (not canceled, in the school hall instead)',
        xrayEn: 'The announcement clearly states that in heavy rain, the flea market is NOT canceled, but moved to the large hall of the neighboring primary school.',
        xrayBn: 'ঘোষণায় স্পষ্ট বলা হয়েছে যে ভারী বৃষ্টি হলে মেলা বাতিল ("abgesagt") হবে না, বরং পাশের প্রাইমারি স্কুলের বড় হলে অনুষ্ঠিত হবে।',
        distractorTrap: {
          en: 'Trap: Both "starkem Regen" and "abgesagt" appear right next to each other, separated only by "nicht".',
          bn: 'ফাঁদ: "starkem Regen" এবং "abgesagt" পাশাপাশি থাকলেও মাঝখানের "nicht" পুরো অর্থ উল্টে দিয়েছে।'
        }
      },
      {
        id: 'l3-t1-q8',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 4: Who has to pay a five-euro fee?\na) Every adult visitor entering the courtyard\nb) Neighbors who want to set up their own sales stand\nc) Anyone buying used furniture or books',
          bn: 'বার্তা ৪: কাদের পাঁচ ইউরো ফি দিতে হবে?\na) উঠানে প্রবেশকারী প্রত্যেক প্রাপ্তবয়স্ক দর্শনার্থীকে\nb) যে প্রতিবেশীরা নিজেরা বিক্রির স্টল বসাতে চান\nc) যারা পুরোনো আসবাবপত্র বা বই কিনবেন'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Für alle Besucher ist der Eintritt natürlich frei; wer selbst einen Stand aufbauen möchte, muss sich allerdings bis Freitag beim Nachbarschaftsverein anmelden und fünf Euro Standgebühr... zahlen.',
        evidenceSnippet: 'wer selbst einen Stand aufbauen möchte... fünf Euro Standgebühr',
        keyword: 'five-euro fee (fünf Euro Gebühr)',
        synonym: 'Standgebühr für eigenen Stand (stand fee for setting up a booth)',
        xrayEn: 'Entrance is free for all visitors ("Eintritt frei"), while those who want to run a stand must register and pay a 5-euro stand fee ("Standgebühr").',
        xrayBn: 'দর্শনার্থীদের জন্য প্রবেশ ফ্রি, তবে যারা নিজেরা স্টল ("Stand") বসাতে চান, তাদের পরিচ্ছন্নতার ফি হিসেবে ৫ ইউরো দিতে হবে।',
        distractorTrap: {
          en: 'Trap: Visitors do NOT pay; only sellers setting up a booth pay the 5-euro cleaning fee.',
          bn: 'ফাঁদ: দর্শনার্থীদের ("Besucher") জন্য প্রবেশ ফ্রি, শুধু স্টল মালিকদের ফি দিতে হবে।'
        }
      },
      {
        id: 'l3-t1-q9',
        kind: 'true-false',
        prompt: {
          en: 'Text 5: Anyone can get immediate legal advice by phone from the tenants’ association.',
          bn: 'বার্তা ৫: যেকোনো ব্যক্তি ভাড়াটে সমিতির (Mieterverein) কাছ থেকে ফোনে তাৎক্ষণিক আইনি পরামর্শ পেতে পারেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Wichtig: Eine telefonische Sofortberatung unter dieser Nummer ist ausschließlich für registrierte Mitglieder möglich.',
        evidenceSnippet: 'telefonische Sofortberatung... ausschließlich für registrierte Mitglieder',
        keyword: 'anyone by phone (jeder telefonisch)',
        synonym: 'ausschließlich für registrierte Mitglieder (exclusively for registered members)',
        xrayEn: 'Immediate telephone consultation is NOT open to everyone—it is exclusively ("ausschließlich") for registered members.',
        xrayBn: 'ফোনে তাৎক্ষণিক পরামর্শ সবার জন্য নয়, বরং শুধুমাত্র ("ausschließlich") নিবন্ধিত সদস্যদের জন্য।',
        distractorTrap: {
          en: 'Trap: "jeder" vs. "ausschließlich für registrierte Mitglieder" (a classic restriction trap).',
          bn: 'ফাঁদ: "ausschließlich" (শুধুমাত্র) শব্দটি দিয়ে অ-সদস্যদের ফোনের সুবিধা থেকে বাদ দেওয়া হয়েছে।'
        }
      },
      {
        id: 'l3-t1-q10',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 5: How can non-members get free initial information?\na) By going to the office at Rathausplatz on Monday mornings\nb) By calling the hotline on weekends\nc) By waiting for a lawyer to visit their apartment',
          bn: 'বার্তা ৫: যারা এখনো সদস্য নন, তারা কীভাবে বিনামূল্যে প্রাথমিক তথ্য পেতে পারেন?\na) সোমবার সকালে রাটহাউসপ্লাৎসের অফিসে সরাসরি গিয়ে\nb) সপ্তাহান্তে হটলাইনে কল করে\nc) একজন আইনজীবী বাসায় আসা পর্যন্ত অপেক্ষা করে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Wer noch kein Mitglied ist, kann aber jeden Montagvormittag ohne Voranmeldung zur kostenlosen Erstinformation in unser Büro am Rathausplatz kommen.',
        evidenceSnippet: 'noch kein Mitglied... Montagvormittag... in unser Büro am Rathausplatz',
        keyword: 'non-members (noch kein Mitglied)',
        synonym: 'kostenlose Erstinformation im Büro (free initial info at the office)',
        xrayEn: 'People who are not yet members can visit the office at Rathausplatz every Monday morning without an appointment for free initial information.',
        xrayBn: 'যারা এখনো সদস্য নন, তারা প্রতি সোমবার সকালে কোনো অ্যাপয়েন্টমেন্ট ছাড়াই রাটহাউসপ্লাৎসের অফিসে এসে বিনামূল্যে প্রাথমিক তথ্য নিতে পারেন।',
        distractorTrap: {
          en: 'Trap: "ohne Voranmeldung" means you don’t need an appointment, and "E-Mail" is for members sending documents.',
          bn: 'ফাঁদ: অফিসে আসার জন্য আগে থেকে অ্যাপয়েন্টমেন্ট ("Voranmeldung") নেওয়ার দরকার নেই।'
        }
      }
    ],
    glossary: {
      Eigentümer: {
        word: 'der Eigentümer',
        meaningEn: 'owner / landlord',
        meaningBn: 'মালিক / বাড়িওয়ালা',
        article: 'der',
        pluralOrForms: 'die Eigentümer'
      },
      Besichtigungstermin: {
        word: 'der Besichtigungstermin',
        meaningEn: 'viewing appointment (for an apartment)',
        meaningBn: 'বাসা দেখার অ্যাপয়েন্টমেন্ট',
        article: 'der',
        pluralOrForms: 'die Besichtigungstermine'
      },
      Gehaltsabrechnung: {
        word: 'die Gehaltsabrechnung',
        meaningEn: 'payslip / salary statement',
        meaningBn: 'বেতনের রশিদ / স্যালারি স্টেটমেন্ট',
        article: 'die',
        pluralOrForms: 'die Gehaltsabrechnungen'
      },
      Mietvertrag: {
        word: 'der Mietvertrag',
        meaningEn: 'rental contract / lease',
        meaningBn: 'বাসা ভাড়ার চুক্তিপত্র',
        article: 'der',
        pluralOrForms: 'die Mietverträge'
      },
      Treppenhaus: {
        word: 'das Treppenhaus',
        meaningEn: 'stairwell / staircase',
        meaningBn: 'সিঁড়িঘর',
        article: 'das',
        pluralOrForms: 'die Treppenhäuser'
      },
      Hausverwaltung: {
        word: 'die Hausverwaltung',
        meaningEn: 'property management',
        meaningBn: 'ভবন ব্যবস্থাপনা কর্তৃপক্ষ',
        article: 'die',
        pluralOrForms: 'die Hausverwaltungen'
      },
      Mülltonne: {
        word: 'die Mülltonne',
        meaningEn: 'trash bin / garbage can',
        meaningBn: 'ময়লার ডাস্টবিন',
        article: 'die',
        pluralOrForms: 'die Mülltonnen'
      },
      Standgebühr: {
        word: 'die Standgebühr',
        meaningEn: 'stall / booth fee',
        meaningBn: 'দোকান বা স্টল বসানোর ফি',
        article: 'die',
        pluralOrForms: 'die Standgebühren'
      },
      Nebenkostenabrechnung: {
        word: 'die Nebenkostenabrechnung',
        meaningEn: 'utility bill statement (additional costs)',
        meaningBn: 'সার্ভিস চার্জ ও ইউটিলিটি বিলের হিসাব',
        article: 'die',
        pluralOrForms: 'die Nebenkostenabrechnungen'
      },
      Schimmel: {
        word: 'der Schimmel',
        meaningEn: 'mold (dampness on walls)',
        meaningBn: 'দেয়ালে স্যাঁতসেঁতে ছত্রাক / শ্যাওলা',
        article: 'der',
        pluralOrForms: 'ohne Plural'
      }
    }
  },

  // ============================================================================
  // TEIL 2: Längerer Monolog (Führung durch das Mehrgenerationen-Wohnprojekt „Sonnenhof“) — Fragen 11 bis 15
  // ============================================================================
  {
    id: 'hoeren-b1-l3-t2',
    lessonNumber: 3,
    part: 2,
    level: 'B1',
    title: 'Teil 2: Führung durch das Wohnprojekt „Sonnenhof“',
    titleBn: 'পর্ব ২: "জোনেনহফ" বহুমাত্রিক আবাসন প্রকল্প পরিদর্শন ও বিবরণ',
    instruction: {
      en: 'You will hear a presentation once. A resident is guiding visitors through a modern neighborhood housing project. Choose the correct answer (a, b, or c) for questions 11 to 15.',
      bn: 'আপনি একটি উপস্থাপনা একবার শুনবেন। একজন বাসিন্দা দর্শনার্থীদের একটি আধুনিক প্রতিবেশী আবাসন প্রকল্প ঘুরিয়ে দেখাচ্ছেন। ১১ থেকে ১৫ নম্বর প্রশ্নের জন্য সঠিক উত্তর (a, b, অথবা c) বেছে নিন।'
    },
    playLimit: 1,
    strategyTip: {
      en: 'In Teil 2, you hear the presentation only ONCE. Focus on the purpose of different rooms, how rent and utilities are calculated, and what obligations residents share.',
      bn: 'Teil 2 মাত্র একবার শোনানো হয়। প্রকল্পের বিভিন্ন কক্ষের ব্যবহার, ভাড়া ও ইউটিলিটি খরচ কীভাবে নির্ধারিত হয় এবং বাসিন্দাদের কী কী যৌথ দায়িত্ব আছে, সেদিকে নজর দিন।'
    },
    dialogue: [
      {
        speaker: 'Führer',
        text: 'Herzlich willkommen im Wohnprojekt „Sonnenhof“! Mein Name ist Martin Kraus, ich wohne hier seit der Eröffnung vor drei Jahren und freue mich, Ihnen heute unsere besondere Nachbarschaft zu zeigen. Unser Ziel war es, ein Haus zu bauen, in dem junge Familien, Studierende in WGs und ältere Menschen nicht anonym nebeneinander leben, sondern sich im Alltag helfen. Beginnen wir hier im Innenhof: Sie sehen, dass es hier keine Parkplätze gibt. Autos müssen in der Tiefgarage am Rand des Grundstücks bleiben, damit Kinder hier sicher spielen können und es im Sommer schön grün und ruhig ist. In den fünf Gebäuden gibt es insgesamt achtzig Wohnungen – von kleinen Einzimmerapartments bis zu großen Sechszimmer-WGs. Besonders stolz sind wir auf unsere Gemeinschaftsräume im Erdgeschoss von Haus 1. Dort haben wir eine große Küche für Familienfeiern, eine gut ausgestattete Holzwerkstatt und sogar zwei Gästezimmer. Wenn also Oma und Opa zu Besuch kommen, braucht niemand eine riesige, teure Wohnung mit eigenem Gästezimmer zu mieten; man reserviert einfach eines der Gästezimmer für fünfzehn Euro pro Nacht. Viele Besucher fragen uns nach der Miete: Ist so ein Öko-Projekt nicht extrem teuer? Tatsächlich liegen unsere Kaltmieten genau im normalen Durchschnitt der Stadt. Richtig viel Geld sparen wir aber bei den Nebenkosten! Auf allen Dächern haben wir Solaranlagen, und die Häuser sind so gut gedämmt, dass wir im Winter kaum heizen müssen. Dadurch sind unsere Strom- und Heizkosten fast halb so hoch wie in normalen Altbauten. Natürlich funktioniert so ein Projekt nicht ohne Regeln und Engagement. Jeder Haushalt verpflichtet sich im Mietvertrag, drei Stunden pro Monat für die Gemeinschaft zu arbeiten – zum Beispiel im Garten zu helfen, den Gemeinschaftsraum zu putzen oder auf Kinder von Nachbarn aufzupassen. Wer beruflich mal gar keine Zeit hat, kann diese Stunden aber auch in einem anderen Monat nachholen. Wenn Sie Interesse an einer Wohnung bei uns haben, läuft das nicht über einen klassischen Makler: Neue Mieter werden immer von einer Gruppe aus Bewohnern bei einem persönlichen Kennenlerngespräch ausgewählt, denn die Chemie in der Hausgemeinschaft muss einfach stimmen. Jetzt zeige ich Ihnen unsere Dachterrasse!'
      }
    ],
    questions: [
      {
        id: 'l3-t2-q11',
        kind: 'multiple-choice',
        prompt: {
          en: '11. Why are there no parking spaces in the inner courtyard of „Sonnenhof“?\na) Because residents are not allowed to own cars\nb) So that children can play safely and the courtyard stays quiet and green\nc) Because the city refused permission for any parking spaces',
          bn: '১১. "জোনেনহফ"-এর ভেতরের উঠানে কোনো গাড়ি পার্কিংয়ের জায়গা নেই কেন?\na) কারণ বাসিন্দাদের গাড়ি রাখার অনুমতি নেই\nb) যাতে শিশুরা নিরাপদে খেলতে পারে এবং উঠানটি শান্ত ও সবুজ থাকে\nc) কারণ শহর কর্তৃপক্ষ পার্কিংয়ের কোনো অনুমতি দেয়নি'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Autos müssen in der Tiefgarage am Rand des Grundstücks bleiben, damit Kinder hier sicher spielen können und es im Sommer schön grün und ruhig ist.',
        evidenceSnippet: 'damit Kinder hier sicher spielen können und es... schön grün und ruhig ist',
        keyword: 'no parking in courtyard (keine Parkplätze im Innenhof)',
        synonym: 'Tiefgarage am Rand / Kinder sicher spielen (underground garage / children play safely)',
        xrayEn: 'Cars ARE allowed, just in the underground garage at the edge, so that the courtyard remains safe for children, green, and quiet.',
        xrayBn: 'বাসিন্দারা গাড়ি রাখতে পারেন, তবে প্রান্তের আন্ডারগ্রাউন্ড গ্যারেজে—যাতে ভেতরের উঠানটি শিশুদের খেলার জন্য নিরাপদ, সবুজ ও শান্ত থাকে।',
        distractorTrap: {
          en: 'Trap: "keine Parkplätze" applies only to the courtyard ("im Innenhof"), not to the property as a whole since there is a "Tiefgarage".',
          bn: 'ফাঁদ: শুধু ভেতরের উঠানে পার্কিং নেই, কিন্তু পাশে আন্ডারগ্রাউন্ড গ্যারেজ ("Tiefgarage") রয়েছে—তাই গাড়ি রাখা সম্পূর্ণ নিষিদ্ধ নয়।'
        }
      },
      {
        id: 'l3-t2-q12',
        kind: 'multiple-choice',
        prompt: {
          en: '12. How do residents accommodate visiting grandparents or guests?\na) They rent extra large apartments with their own guest rooms\nb) They book one of the shared guest rooms in House 1 for 15 euros a night\nc) Guests sleep in the big community kitchen',
          bn: '১২. দাদা-দাদি বা অতিথিরা বেড়াতে এলে বাসিন্দারা তাদের থাকার ব্যবস্থা কীভাবে করেন?\na) তারা আলাদা গেস্ট রুমসহ অনেক বড় ফ্ল্যাট ভাড়া নেন\nb) তারা ১ নম্বর বাড়ির যৌথ গেস্ট রুমগুলোর একটি রাতপ্রতি ১৫ ইউরোতে বুক করেন\nc) অতিথিরা বড় যৌথ রান্নাঘরে ঘুমান'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'braucht niemand eine riesige, teure Wohnung mit eigenem Gästezimmer zu mieten; man reserviert einfach eines der Gästezimmer für fünfzehn Euro pro Nacht.',
        evidenceSnippet: 'reserviert einfach eines der Gästezimmer für fünfzehn Euro pro Nacht',
        keyword: 'visiting grandparents (Oma und Opa zu Besuch)',
        synonym: 'Gästezimmer reservieren (reserve a guest room)',
        xrayEn: 'Instead of renting huge apartments with guest rooms, residents simply reserve one of the two shared guest rooms in House 1 for 15 euros per night.',
        xrayBn: 'দামি বড় ফ্ল্যাট ভাড়া না নিয়ে বাসিন্দারা ১৫ ইউরো প্রতি রাত হিসেবে ১ নম্বর বাড়ির দুটি যৌথ গেস্ট রুমের একটি রিজার্ভ করে থাকেন।',
        distractorTrap: {
          en: 'Trap: Both "riesige Wohnung mit eigenem Gästezimmer" and "große Küche" appear nearby, so match the exact action to visiting guests.',
          bn: 'ফাঁদ: বড় ফ্ল্যাট ও যৌথ রান্নাঘরের কথা একই প্যারাগ্রাফে বলা হয়েছে, তবে অতিথিদের জন্য নির্দিষ্ট গেস্ট রুম বুক করার কথা বলা হয়েছে।'
        }
      },
      {
        id: 'l3-t2-q13',
        kind: 'multiple-choice',
        prompt: {
          en: '13. Where do residents save a lot of money compared to regular old buildings?\na) On the base rent (Kaltmiete)\nb) On electricity and heating costs\nc) On shared workshop tools',
          bn: '১৩. সাধারণ পুরোনো বাড়ির তুলনায় এখানকার বাসিন্দারা কোন খাতে অনেক টাকা সাশ্রয় করেন?\na) মূল বাসা ভাড়ায় (Kaltmiete)\nb) বিদ্যুৎ এবং হিটিং (গরম রাখার) খরচে\nc) যৌথ ওয়ার্কশপের যন্ত্রপাতিতে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Tatsächlich liegen unsere Kaltmieten genau im normalen Durchschnitt der Stadt. Richtig viel Geld sparen wir aber bei den Nebenkosten!... Dadurch sind unsere Strom- und Heizkosten fast halb so hoch wie in normalen Altbauten.',
        evidenceSnippet: 'sparen wir aber bei den Nebenkosten... Strom- und Heizkosten fast halb so hoch',
        keyword: 'save a lot of money (richtig viel Geld sparen)',
        synonym: 'Strom- und Heizkosten (electricity and heating costs)',
        xrayEn: 'Base rents ("Kaltmieten") are average for the city, but solar panels and strong insulation cut electricity and heating costs nearly in half.',
        xrayBn: 'মূল ভাড়া ("Kaltmiete") শহরের গড় ভাড়ার সমানই, কিন্তু সোলার প্যানেল ও ভালো ইনসুলেশনের কারণে বিদ্যুৎ ও হিটিং খরচ ("Nebenkosten") প্রায় অর্ধেক হয়ে যায়।',
        distractorTrap: {
          en: 'Trap: "Kaltmieten" is mentioned just before, but only to say it is average ("genau im normalen Durchschnitt"), not cheaper.',
          bn: 'ফাঁদ: "Kaltmieten"-এর কথা শুরুতে বললেও তা শহরের গড় ভাড়ার সমান, সস্তা নয়।'
        }
      },
      {
        id: 'l3-t2-q14',
        kind: 'multiple-choice',
        prompt: {
          en: '14. What does every household agree to do in the rental contract?\na) Pay an extra fee instead of doing housework\nb) Work three hours a month for the community\nc) Clean the courtyard every single weekend',
          bn: '১৪. ভাড়ার চুক্তিতে প্রতিটি পরিবার কোন কাজটি করতে সম্মত হয়?\na) ঘরের কাজের বদলে অতিরিক্ত টাকা দিতে\nb) প্রতি মাসে কমিউনিটির জন্য তিন ঘণ্টা কাজ করতে\nc) প্রতি সপ্তাহান্তে উঠান পরিষ্কার করতে'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Jeder Haushalt verpflichtet sich im Mietvertrag, drei Stunden pro Monat für die Gemeinschaft zu arbeiten – zum Beispiel im Garten zu helfen, den Gemeinschaftsraum zu putzen oder auf Kinder von Nachbarn aufzupassen.',
        evidenceSnippet: 'verpflichtet sich... drei Stunden pro Monat für die Gemeinschaft zu arbeiten',
        keyword: 'rental contract obligation (im Mietvertrag verpflichten)',
        synonym: 'drei Stunden pro Monat für die Gemeinschaft (three hours per month for the community)',
        xrayEn: 'Every household signs up for three hours of community work per month (gardening, cleaning common rooms, or babysitting), which can be made up in another month if busy.',
        xrayBn: 'চুক্তি অনুযায়ী প্রতিটি পরিবার প্রতি মাসে তিন ঘণ্টা কমিউনিটির কাজে (বাগান, পরিচ্ছন্নতা বা শিশুদের দেখাশোনা) সময় দিতে বাধ্য থাকে।',
        distractorTrap: {
          en: 'Trap: If someone has no time due to work, they make up the hours ("nachholen") in another month—they do not pay a fee instead.',
          bn: 'ফাঁদ: ব্যস্ত থাকলে টাকা দিয়ে মাফ পাওয়া যায় না, বরং পরের মাসে সময়টা পুষিয়ে ("nachholen") দিতে হয়।'
        }
      },
      {
        id: 'l3-t2-q15',
        kind: 'multiple-choice',
        prompt: {
          en: '15. How are new tenants chosen when an apartment becomes free?\na) Through a classic real estate agent\nb) By the order in which applications arrive\nc) By a group of residents after a personal meeting',
          bn: '১৫. কোনো ফ্ল্যাট খালি হলে নতুন ভাড়াটে কীভাবে নির্বাচন করা হয়?\na) একজন সাধারণ প্রোপার্টি এজেন্টের (Makler) মাধ্যমে\nb) আবেদন জমা পড়ার ক্রম অনুযায়ী\nc) বাসিন্দাদের একটি দলের সাথে ব্যক্তিগত আলাপচারিতার পর'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'läuft das nicht über einen klassischen Makler: Neue Mieter werden immer von einer Gruppe aus Bewohnern bei einem persönlichen Kennenlerngespräch ausgewählt',
        evidenceSnippet: 'von einer Gruppe aus Bewohnern bei einem persönlichen Kennenlerngespräch ausgewählt',
        keyword: 'new tenants chosen (neue Mieter ausgewählt)',
        synonym: 'Gruppe aus Bewohnern / Kennenlerngespräch (resident group / get-to-know chat)',
        xrayEn: 'A group of current residents selects new tenants in a personal get-to-know-you meeting ("Kennenlerngespräch"), NOT through an agent ("nicht über einen klassischen Makler").',
        xrayBn: 'প্রোপার্টি এজেন্টের ("Makler") বদলে বর্তমান বাসিন্দাদের একটি দল ব্যক্তিগত আলাপচারিতার ("Kennenlerngespräch") মাধ্যমে নতুন ভাড়াটে নির্বাচন করে।',
        distractorTrap: {
          en: 'Trap: "klassischen Makler" is mentioned, but explicitly negated ("nicht über einen klassischen Makler").',
          bn: 'ফাঁদ: "Makler" শব্দটি থাকলেও তার আগে "nicht" রয়েছে।'
        }
      }
    ],
    glossary: {
      Innenhof: {
        word: 'der Innenhof',
        meaningEn: 'inner courtyard',
        meaningBn: 'বাড়ির ভেতরের উঠান',
        article: 'der',
        pluralOrForms: 'die Innenhöfe'
      },
      Tiefgarage: {
        word: 'die Tiefgarage',
        meaningEn: 'underground parking garage',
        meaningBn: 'ভূগর্ভস্থ গাড়ি পার্কিং গ্যারেজ',
        article: 'die',
        pluralOrForms: 'die Tiefgaragen'
      },
      Gemeinschaftsraum: {
        word: 'der Gemeinschaftsraum',
        meaningEn: 'common room / shared room',
        meaningBn: 'যৌথ কক্ষ (সবার ব্যবহারের জন্য)',
        article: 'der',
        pluralOrForms: 'die Gemeinschaftsräume'
      },
      Kaltmiete: {
        word: 'die Kaltmiete',
        meaningEn: 'base rent (excluding heating and utilities)',
        meaningBn: 'মূল বাসা ভাড়া (ইউটিলিটি ও হিটিং ছাড়া)',
        article: 'die',
        pluralOrForms: 'die Kaltmieten'
      },
      dämmen: {
        word: 'dämmen',
        meaningEn: 'to insulate (a building)',
        meaningBn: 'তাপ নিরোধক করা (ইনসুলেট করা)',
        pluralOrForms: 'dämmt, dämmte, hat gedämmt'
      },
      Altbau: {
        word: 'der Altbau',
        meaningEn: 'old building (pre-WWII style building)',
        meaningBn: 'পুরোনো আমলের ভবন',
        article: 'der',
        pluralOrForms: 'die Altbauten'
      },
      verpflichten: {
        word: 'sich verpflichten',
        meaningEn: 'to commit / obligate oneself',
        meaningBn: 'চুক্তিবদ্ধ বা দায়বদ্ধ হওয়া',
        pluralOrForms: 'verpflichtet sich, verpflichtete sich, hat sich verpflichtet'
      },
      nachholen: {
        word: 'nachholen',
        meaningEn: 'to make up for (missed hours/work)',
        meaningBn: 'বাদ পড়া কাজ পরে পুষিয়ে নেওয়া',
        pluralOrForms: 'holt nach, holte nach, hat nachgeholt'
      },
      Makler: {
        word: 'der Makler',
        meaningEn: 'real estate agent / broker',
        meaningBn: 'বাড়ি কেনাবেচা বা ভাড়ার দালাল (এজেন্ট)',
        article: 'der',
        pluralOrForms: 'die Makler'
      }
    }
  },

  // ============================================================================
  // TEIL 3: Informelles Gespräch (Mia & Felix über WG-Castings & Ärger mit dem Vermieter) — Fragen 16 bis 22
  // ============================================================================
  {
    id: 'hoeren-b1-l3-t3',
    lessonNumber: 3,
    part: 3,
    level: 'B1',
    title: 'Teil 3: Gespräch über WG-Castings und Probleme mit dem Vermieter',
    titleBn: 'পর্ব ৩: ডব্লিউজি (শেয়ার্ড ফ্ল্যাট) ইন্টারভিউ ও বাড়িওয়ালার সাথে সমস্যা নিয়ে দুজনের কথা',
    instruction: {
      en: 'You will hear an informal conversation between two friends (Mia and Felix) once. Decide whether statements 16 to 22 are True (Richtig) or False (Falsch).',
      bn: 'আপনি দুই বন্ধু মিয়া ও ফেলিক্স-এর মধ্যে একটি অনানুষ্ঠানিক কথোপকথন একবার শুনবেন। ১৬ থেকে ২২ নম্বর বিবৃতিগুলো সত্য (Richtig) না মিথ্যা (Falsch) তা নির্ণয় করুন।'
    },
    playLimit: 1,
    strategyTip: {
      en: 'In Teil 3, pay attention to cause and effect: WHY did Mia fail or succeed in a WG casting? WHY is Felix angry at his landlord? Also check the tense—past problems vs. current solutions.',
      bn: 'Teil 3-তে কারণ ও ফলাফল খেয়াল করুন: মিয়া কেন একটি WG-তে সুযোগ পায়নি বা কোথায় পেয়েছে? ফেলিক্স কেন বাড়িওয়ালার ওপর রাগান্বিত? পাশাপাশি অতীতের ঘটনা ও বর্তমান সমাধানের পার্থক্য বুঝুন।'
    },
    dialogue: [
      {
        speaker: 'Mann',
        text: 'Hallo Mia! Na, wie war dein WG-Casting gestern Abend? Du siehst irgendwie ziemlich müde aus.'
      },
      {
        speaker: 'Frau',
        text: 'Hi Felix! Ach, frag nicht! Es war echt anstrengend. Ich war gestern schon bei meinem fünften WG-Casting in diesem Monat. Die Wohnung in der Weststadt war wunderschön, mit Balkon und großem Wohnzimmer, aber es waren zwölf andere Bewerber gleichzeitig eingeladen!'
      },
      {
        speaker: 'Mann',
        text: 'Zwölf Leute auf einmal? Das klingt ja wie ein Bewerbungsgespräch für einen Traumjob!'
      },
      {
        speaker: 'Frau',
        text: 'Genau so hat es sich angefühlt! Jeder hatte nur zehn Minuten Zeit, sich vorzustellen, und die Mitbewohner haben richtig strenge Fragen gestellt – zum Beispiel wie oft ich koche und ob ich am Wochenende manchmal Musik höre. Am Ende haben sie sich für jemanden entschieden, der Medizin studiert und viel ruhiger wirkt als ich.'
      },
      {
        speaker: 'Mann',
        text: 'Oh, das tut mir leid. Suchst du denn überhaupt noch weiter in der Weststadt, oder schaust du jetzt auch nach einer eigenen kleinen Wohnung?'
      },
      {
        speaker: 'Frau',
        text: 'Eine Einzimmerwohnung kann ich mir als Studentin leider überhaupt nicht leisten, die kosten hier mindestens siebenhundert Euro warm. Aber ich habe heute Morgen tatsächlich eine richtig gute Nachricht bekommen: Eine alte Schulfreundin von mir zieht nächsten Monat mit ihrem Freund zusammen, und ihr Zimmer in einer Zweier-WG im Nordviertel wird frei! Sie hat mich direkt gefragt, ob ich es haben will.'
      },
      {
        speaker: 'Mann',
        text: 'Das ist ja genial! Und kennst du die andere Mitbewohnerin schon?'
      },
      {
        speaker: 'Frau',
        text: 'Noch nicht persönlich, wir treffen uns morgen Nachmittag auf einen Kaffee. Aber wenn wir uns gut verstehen, spare ich mir all diese stressigen Castings! Und wie läuft es bei dir? Du wolltest doch eigentlich aus deiner alten Wohnung ausziehen, weil die Heizung im Winter ständig kaputt war.'
      },
      {
        speaker: 'Mann',
        text: 'Ja, das stimmt. Die Heizung funktioniert inzwischen zwar wieder, aber jetzt habe ich schon den nächsten Ärger mit meinem Vermieter. Letzte Woche habe ich die Nebenkostenabrechnung vom letzten Jahr bekommen, und ich soll plötzlich dreihundertachtzig Euro nachzahlen!'
      },
      {
        speaker: 'Frau',
        text: 'Was? Dreihundertachtzig Euro?! Hast du denn wirklich so viel geheizt, obwohl die Heizung defekt war?'
      },
      {
        speaker: 'Mann',
        text: 'Eben nicht! Ich war im Januar sogar drei Wochen bei meinen Eltern. Deshalb bin ich direkt zum Mieterverein gegangen, und die Beraterin hat sofort zwei Rechenfehler gefunden. Der Vermieter hat zum Beispiel die Kosten für die Gartenpflege auf uns umgelegt, obwohl wir gar keinen Garten haben!'
      },
      {
        speaker: 'Frau',
        text: 'Unglaublich! Und was machst du jetzt? Musst du das Geld trotzdem erst mal überweisen?'
      },
      {
        speaker: 'Mann',
        text: 'Nein, zum Glück nicht. Wir haben gestern einen offiziellen Brief mit Widerspruch geschickt. Trotzdem reicht es mir langsam mit diesem Haus – außerdem übt der neue Nachbar über mir jeden Abend ab zweiundzwanzig Uhr Schlagzeug.'
      },
      {
        speaker: 'Frau',
        text: 'Ab zweiundzwanzig Uhr Schlagzeug?! Da gilt doch längst die Nachtruhe! Hast du schon mal mit ihm geredet?'
      },
      {
        speaker: 'Mann',
        text: 'Ja, vorgestern bin ich hochgegangen. Er war zum Glück total freundlich und wusste gar nicht, dass man das durch die Decke so laut hört. Er will sich jetzt elektronische Kopfhörer für sein Übungsset kaufen. Aber wenn du im Nordviertel hörst, dass noch eine bezahlbare Zweizimmerwohnung frei wird, sag mir bitte sofort Bescheid!'
      }
    ],
    questions: [
      {
        id: 'l3-t3-q16',
        kind: 'true-false',
        prompt: {
          en: '16. Yesterday’s WG casting was Mia’s very first viewing this month.',
          bn: '১৬. গতকালের ডব্লিউজি (WG) ইন্টারভিউটি এই মাসে মিয়ার প্রথম বাসা দেখার অভিজ্ঞতা ছিল।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Ich war gestern schon bei meinem fünften WG-Casting in diesem Monat.',
        evidenceSnippet: 'schon bei meinem fünften WG-Casting in diesem Monat',
        keyword: 'very first viewing (allererstes Casting)',
        synonym: 'fünftes WG-Casting (fifth WG casting)',
        xrayEn: 'Mia says yesterday was already her fifth ("fünftes") WG casting this month, not her first.',
        xrayBn: 'মিয়া জানায় গতকালেরটি ছিল এই মাসে তার পঞ্চম ("fünftes") WG কাস্টিং, প্রথম নয়।',
        distractorTrap: {
          en: 'Trap: Listen carefully for ordinal numbers ("fünftes" vs. "erstes").',
          bn: 'ফাঁদ: সংখ্যাবাচক শব্দ ("fünftes") মন দিয়ে শুনুন।'
        }
      },
      {
        id: 'l3-t3-q17',
        kind: 'true-false',
        prompt: {
          en: '17. Mia did not get the room in the Weststadt because she seemed less quiet than another applicant.',
          bn: '১৭. অন্য একজন আবেদনকারীর তুলনায় কম শান্ত মনে হওয়ায় মিয়া ওয়েস্টস্টাটের রুমটি পায়নি।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Am Ende haben sie sich für jemanden entschieden, der Medizin studiert und viel ruhiger wirkt als ich.',
        evidenceSnippet: 'für jemanden entschieden, der... viel ruhiger wirkt als ich',
        keyword: 'less quiet (weniger ruhig)',
        synonym: 'viel ruhiger wirkt als ich (seems much quieter than me)',
        xrayEn: 'The flatmates chose a medical student who comes across as much quieter ("viel ruhiger") than Mia.',
        xrayBn: 'বাসার সদস্যরা একজন মেডিকেল শিক্ষার্থীকে বেছে নিয়েছে, যাকে মিয়ার চেয়ে অনেক বেশি শান্ত ("viel ruhiger") মনে হয়েছে।',
        distractorTrap: {
          en: 'Trap: They asked about cooking and music, which were part of the interview, and the decision favored the quieter student.',
          bn: 'ফাঁদ: রান্না বা গানের প্রশ্নগুলোর কথা বললেও চূড়ান্ত কারণ ছিল অন্য প্রার্থীর শান্ত স্বভাব।'
        }
      },
      {
        id: 'l3-t3-q18',
        kind: 'true-false',
        prompt: {
          en: '18. Mia is now looking for a one-room apartment of her own because she is tired of WG castings.',
          bn: '১৮. ডব্লিউজি ইন্টারভিউয়ের ঝামেলায় বিরক্ত হয়ে মিয়া এখন নিজের জন্য একটি এক রুমের ফ্ল্যাট খুঁজছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Eine Einzimmerwohnung kann ich mir als Studentin leider überhaupt nicht leisten, die kosten hier mindestens siebenhundert Euro warm.',
        evidenceSnippet: 'Einzimmerwohnung kann ich mir... überhaupt nicht leisten',
        keyword: 'looking for one-room apartment (sucht Einzimmerwohnung)',
        synonym: 'überhaupt nicht leisten (cannot afford at all)',
        xrayEn: 'Mia cannot afford a one-room apartment ("überhaupt nicht leisten") as a student; instead, she hopes to move into a 2-person WG with a friend’s flatmate.',
        xrayBn: 'ছাত্রী হিসেবে এক রুমের ফ্ল্যাট মিয়ার সামর্থ্যের বাইরে ("nicht leisten"); বরং সে একটি দুইজনের WG-তে রুম পাওয়ার আশা করছে।',
        distractorTrap: {
          en: 'Trap: Felix asks if she’s looking for her own small flat, which might mislead you if you don’t catch Mia’s immediate refusal.',
          bn: 'ফাঁদ: ফেলিক্স এক রুমের বাসার কথা জিজ্ঞাসা করে, কিন্তু মিয়া সাথে সাথে তা অসম্ভব বলে নাকচ করে দেয়।'
        }
      },
      {
        id: 'l3-t3-q19',
        kind: 'true-false',
        prompt: {
          en: '19. Mia has already met her potential new roommate in the Nordviertel.',
          bn: '১৯. নর্ডভিয়ের্টেলে তার সম্ভাব্য নতুন রুমমেটের সাথে মিয়া ইতিমধ্যেই দেখা করেছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Und kennst du die andere Mitbewohnerin schon? — Noch nicht persönlich, wir treffen uns morgen Nachmittag auf einen Kaffee.',
        evidenceSnippet: 'Noch nicht persönlich, wir treffen uns morgen Nachmittag',
        keyword: 'already met (schon kennengelernt)',
        synonym: 'Noch nicht persönlich / morgen Nachmittag (not yet / tomorrow afternoon)',
        xrayEn: 'Mia knows the friend who is moving out, NOT the other flatmate yet—they are meeting for coffee tomorrow afternoon.',
        xrayBn: 'মিয়া তার পুরোনো স্কুলবান্ধবীকে চেনে যে বাসা ছাড়ছে, কিন্তু বাকি রুমমেটের সাথে এখনো দেখা হয়নি—তারা আগামীকাল বিকেলে কফি খেতে দেখা করবে।',
        distractorTrap: {
          en: 'Trap: Confusing the old school friend ("alte Schulfreundin") with the remaining roommate ("die andere Mitbewohnerin").',
          bn: 'ফাঁদ: পুরোনো স্কুলবান্ধবী ও নতুন রুমমেট—এই দুজনকে গুলিয়ে ফেলবেন না।'
        }
      },
      {
        id: 'l3-t3-q20',
        kind: 'true-false',
        prompt: {
          en: '20. Felix’s heating is still broken right now.',
          bn: '২০. ফেলিক্সের বাসার হিটার এখনো নষ্ট অবস্থায় আছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Die Heizung funktioniert inzwischen zwar wieder, aber jetzt habe ich schon den nächsten Ärger mit meinem Vermieter.',
        evidenceSnippet: 'Heizung funktioniert inzwischen zwar wieder',
        keyword: 'still broken (immer noch kaputt)',
        synonym: 'funktioniert inzwischen wieder (works again meanwhile)',
        xrayEn: 'The heating was broken in winter, but Felix clarifies that in the meantime it works again ("funktioniert inzwischen zwar wieder").',
        xrayBn: 'শীতকালে হিটার নষ্ট ছিল, তবে ফেলিক্স জানায় ইতিমধ্যে সেটি আবার ঠিক হয়ে গেছে ("funktioniert inzwischen wieder")।',
        distractorTrap: {
          en: 'Trap: Mia brings up the broken heating from earlier, and Felix corrects the status with "inzwischen zwar wieder".',
          bn: 'ফাঁদ: মিয়া পুরোনো সমস্যার কথা মনে করিয়ে দিলেও ফেলিক্স জানায় হিটার এখন কাজ করছে।'
        }
      },
      {
        id: 'l3-t3-q21',
        kind: 'true-false',
        prompt: {
          en: '21. Felix’s utility bill contained errors, including charges for a garden that does not exist.',
          bn: '২১. ফেলিক্সের ইউটিলিটি বিলে ভুল ছিল, যার মধ্যে এমন এক বাগানের খরচ ধরা হয়েছে যা আসলে নেই।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'die Beraterin hat sofort zwei Rechenfehler gefunden. Der Vermieter hat zum Beispiel die Kosten für die Gartenpflege auf uns umgelegt, obwohl wir gar keinen Garten haben!',
        evidenceSnippet: 'zwei Rechenfehler gefunden... Gartenpflege... obwohl wir gar keinen Garten haben',
        keyword: 'errors / non-existent garden (Fehler / kein Garten)',
        synonym: 'Rechenfehler / Kosten für Gartenpflege (calculation errors / garden maintenance)',
        xrayEn: 'The tenants’ association counselor found two calculation errors, such as billing tenants for garden care when there is no garden at all.',
        xrayBn: 'ভাড়াটে সমিতির পরামর্শক দুটি হিসাবের ভুল খুঁজে পেয়েছেন—যেমন বাগান না থাকা সত্ত্বেও বাগান পরিচর্যার ("Gartenpflege") খরচ বিলে ধরা হয়েছে।',
        distractorTrap: {
          en: 'Trap: Watch out for the verb "umlegen auf" (to pass costs onto tenants) and the contrast "obwohl wir gar keinen Garten haben".',
          bn: 'ফাঁদ: "umgelegt" (খরচ চাপিয়ে দেওয়া) ক্রিয়াটি এবং "obwohl wir gar keinen Garten haben" অংশটি সঠিক অর্থ বোঝার জন্য জরুরি।'
        }
      },
      {
        id: 'l3-t3-q22',
        kind: 'true-false',
        prompt: {
          en: '22. Felix’s upstairs neighbor refused to stop making noise with his drums at night.',
          bn: '২২. ফেলিক্সের ওপরতলার প্রতিবেশী রাতে ড্রাম বাজানো বন্ধ করতে অস্বীকৃতি জানিয়েছেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Er war zum Glück total freundlich und wusste gar nicht, dass man das durch die Decke so laut hört. Er will sich jetzt elektronische Kopfhörer für sein Übungsset kaufen.',
        evidenceSnippet: 'total freundlich... will sich jetzt elektronische Kopfhörer... kaufen',
        keyword: 'refused to stop (hat sich geweigert)',
        synonym: 'total freundlich / Kopfhörer kaufen (very friendly / buy headphones)',
        xrayEn: 'The neighbor did not refuse; he was very friendly, didn’t realize how loud it was, and plans to buy electronic headphones for practicing.',
        xrayBn: 'প্রতিবেশী মোটেও অস্বীকৃতি জানাননি; বরং তিনি খুব আন্তরিক ছিলেন এবং এখন প্র্যাকটিসের জন্য ইলেকট্রনিক হেডফোন কেনার সিদ্ধান্ত নিয়েছেন।',
        distractorTrap: {
          en: 'Trap: Hearing that the neighbor plays drums after 10 PM might lead you to assume an unfriendly conflict, but the talk went peacefully.',
          bn: 'ফাঁদ: রাত ১০টার পর ড্রাম বাজানোর কথা শুনে ঝগড়ার কথা মনে হতে পারে, কিন্তু প্রতিবেশী খুবই সহযোগিতাপূর্ণ ছিলেন।'
        }
      }
    ],
    glossary: {
      anstrengend: {
        word: 'anstrengend',
        meaningEn: 'exhausting / tiring',
        meaningBn: 'ক্লান্তিকর / পরিশ্রমসাধ্য',
        pluralOrForms: 'anstrengender, am anstrengendsten'
      },
      Mitbewohner: {
        word: 'der Mitbewohner / die Mitbewohnerin',
        meaningEn: 'roommate / flatmate',
        meaningBn: 'রুমমেট / ফ্ল্যাটমেট',
        article: 'der',
        pluralOrForms: 'die Mitbewohner / die Mitbewohnerinnen'
      },
      sich_leisten: {
        word: 'sich etwas leisten',
        meaningEn: 'to afford something',
        meaningBn: 'আর্থিকভাবে সামর্থ্য রাখা',
        pluralOrForms: 'leistet sich, leistete sich, hat sich geleistet'
      },
      warm: {
        word: 'warm (Miete)',
        meaningEn: 'including utilities/heating (Warmmiete)',
        meaningBn: 'ইউটিলিটি ও হিটিং খরচসহ (মোট ভাড়া)',
        pluralOrForms: 'Adjektiv / Adverb'
      },
      nachzahlen: {
        word: 'nachzahlen',
        meaningEn: 'to pay additionally / pay arrears',
        meaningBn: 'বকেয়া বা অতিরিক্ত টাকা পরিশোধ করা',
        pluralOrForms: 'zahlt nach, zahlte nach, hat nachgezahlt'
      },
      Rechenfehler: {
        word: 'der Rechenfehler',
        meaningEn: 'calculation error',
        meaningBn: 'হিসাবের ভুল',
        article: 'der',
        pluralOrForms: 'die Rechenfehler'
      },
      Widerspruch: {
        word: 'der Widerspruch',
        meaningEn: 'objection / formal protest',
        meaningBn: 'আনুষ্ঠানিক আপত্তি',
        article: 'der',
        pluralOrForms: 'die Widersprüche'
      },
      Nachtruhe: {
        word: 'die Nachtruhe',
        meaningEn: 'nighttime quiet hours (usually 10 PM – 6 AM)',
        meaningBn: 'রাতের নীরবতা বজায় রাখার সময়',
        article: 'die',
        pluralOrForms: 'ohne Plural'
      }
    }
  },

  // ============================================================================
  // TEIL 4: Radio-Talkshow („Bezahlbarer Wohnraum in der Stadt“) — Fragen 23 bis 30
  // ============================================================================
  {
    id: 'hoeren-b1-l3-t4',
    lessonNumber: 3,
    part: 4,
    level: 'B1',
    title: 'Teil 4: Radiodiskussion „Wie bleibt das Wohnen in der Stadt bezahlbar?“',
    titleBn: 'পর্ব ৪: রেডিও টকশো "শহরে বসবাসের খরচ কীভাবে সাধ্যের মধ্যে রাখা যায়?"',
    instruction: {
      en: 'You will hear a radio talk show twice. The moderator (Frau Lindner) is speaking with Thomas Wagner (representative of the tenants’ association) and Katja Vogel (landlady and housing consultant). For statements 23 to 30, decide who says what: a) Moderatorin, b) Thomas Wagner (Gast 1), or c) Katja Vogel (Gast 2).',
      bn: 'আপনি একটি রেডিও টকশো দুইবার শুনবেন। মডারেটর (ফ্রাউ লিন্ডনার) কথা বলছেন ভাড়াটে সমিতির প্রতিনিধি টমাস ভাগনার (Gast 1) এবং বাড়ির মালিক ও আবাসন পরামর্শক কাটজা ফোগেল (Gast 2)-এর সাথে। ২৩ থেকে ৩০ নম্বর প্রশ্নে প্রতিটি কথা কে বলেছেন তা বেছে নিন: a) মডারেটর, b) টমাস ভাগনার, নাকি c) কাটজা ফোগেল।'
    },
    playLimit: 2,
    strategyTip: {
      en: 'In Teil 4, track each speaker’s stance: Thomas Wagner (Gast 1) represents tenants and argues for rent limits and protection; Katja Vogel (Gast 2) speaks from the landlords’/builders’ perspective about renovation costs and building faster; the Moderator connects arguments and asks listener questions.',
      bn: 'Teil 4-এ বক্তাদের অবস্থান মনে রাখুন: টমাস ভাগনার (Gast 1) ভাড়াটেদের অধিকার ও ভাড়া নিয়ন্ত্রণের পক্ষে কথা বলেন; কাটজা ফোগেল (Gast 2) বাড়িওয়ালা ও নির্মাণ খরচের দিক এবং দ্রুত নতুন বাড়ি তৈরির ওপর জোর দেন; মডারেটর প্রশ্ন করেন ও আলোচনা সমন্বয় করেন।'
    },
    dialogue: [
      {
        speaker: 'Moderator',
        text: 'Herzlich willkommen zum „Stadtgespräch“! Mein Name ist Julia Lindner. Wer heute in einer deutschen Großstadt eine Wohnung sucht, braucht vor allem eines: viel Geduld und ein dickes Portemonnaie. Immer mehr Menschen geben fast die Hälfte ihres Einkommens für die Miete aus. Was muss sich ändern? Darüber diskutiere ich heute mit Thomas Wagner vom Deutschen Mieterbund und mit Katja Vogel, die selbst mehrere Wohnungen vermietet und Bauherren berät. Guten Abend!'
      },
      {
        speaker: 'Gast 1',
        text: 'Guten Abend, Frau Lindner!'
      },
      {
        speaker: 'Gast 2',
        text: 'Hallo, ich freue mich auf die Runde!'
      },
      {
        speaker: 'Moderator',
        text: 'Herr Wagner, wenn Sie sich die aktuellen Mietpreise anschauen: Wo liegt aus Ihrer Sicht das größte Problem für normale Familien und Studierende?'
      },
      {
        speaker: 'Gast 1',
        text: 'Das Hauptproblem ist, dass bestehende Wohnungen bei jedem Mieterwechsel extrem teurer werden. Viele Familien trauen sich gar nicht mehr umzuziehen, selbst wenn ein zweites Kind kommt, weil eine neue Wohnung sofort das Doppelte kostet. Wir brauchen dringend strengere Gesetze gegen überhöhte Mieten und einen bundesweiten Mietendeckel für mindestens fünf Jahre.'
      },
      {
        speaker: 'Gast 2',
        text: 'Da muss ich Ihnen leider widersprechen, Herr Wagner. Ein Mietendeckel klingt zwar schön für Mieter, löst aber das Grundproblem nicht – im Gegenteil! Wenn Vermieter die Miete nicht mehr anpassen dürfen, investieren sie kein Geld mehr in neue Heizungen oder Fenster. Außerdem bauen private Investoren dann gar keine neuen Wohnungen mehr, weil sich das finanziell nicht lohnt.'
      },
      {
        speaker: 'Moderator',
        text: 'Das ist ein klassischer Konflikt: Schutz der Mieter gegen Investitionen der Eigentümer. Frau Vogel, wie sehen denn die Kosten für Vermieter heute tatsächlich aus? Viele Hörer denken ja, Vermieter werden automatisch reich.'
      },
      {
        speaker: 'Gast 2',
        text: 'Das ist ein weit verbreitetes Vorurteil! Gerade private Kleinvermieter, die vielleicht eine einzige Wohnung für ihre Rente gekauft haben, kämpfen heute mit enorm gestiegenen Handwerker- und Materialkosten. Eine neue Wärmepumpe oder eine Dachreparatur kostet schnell dreißigtausend Euro. Wenn eine Miete zwanzig Jahre lang niedrig bleibt, reicht das Geld am Ende kaum noch für die Instandhaltung.'
      },
      {
        speaker: 'Gast 1',
        text: 'Natürlich gibt es auch faire Kleinvermieter, das bestreite ich gar nicht. Was mich aber wirklich ärgert, sind große Immobilienkonzerne, die ganze Häuserblocks kaufen, sie luxuriös sanieren und danach die alten Mieter durch extrem hohe Preise verdrängen. Außerdem stehen in vielen Innenstädten teure Luxuswohnungen monatelang leer, während einfache Arbeiter täglich zwei Stunden pendeln müssen.'
      },
      {
        speaker: 'Moderator',
        text: 'Stichwort pendeln und leerstehende Wohnungen! Ein Hörer aus dem Vorort schreibt uns gerade im Livestream: Warum baut die Stadt nicht einfach schneller neue Sozialwohnungen am Stadtrand, statt nur zu diskutieren? Herr Wagner, warum dauert das Bauen in Deutschland so lange?'
      },
      {
        speaker: 'Gast 1',
        text: 'Der Staat hat sich leider jahrzehntelang aus dem sozialen Wohnungsbau zurückgezogen. Viele ältere Sozialwohnungen verlieren ihre Preisbindung, und es kommen viel zu wenig neue nach. Meiner Meinung nach müssen Städte und Gemeinden wieder viel mehr eigene Wohnungen bauen, die dauerhaft günstig bleiben.'
      },
      {
        speaker: 'Gast 2',
        text: 'Genau beim Thema Bauen sind wir uns ausnahmsweise mal einig, Herr Wagner! Aber der Hauptgrund, warum es so langsam geht, sind nicht fehlende Ideen, sondern die Bürokratie. In manchen Städten wartet man anderthalb Jahre auf eine einzige Baugenehmigung, und es gibt tausende komplizierte Vorschriften. Wenn wir einfacher und schneller genehmigen würden, gäbe es bald genug Wohnraum für alle.'
      },
      {
        speaker: 'Moderator',
        text: 'Bürokratie abbauen – ein wichtiger Punkt! Neben dem Neubau gibt es aber auch kreative Ideen für vorhandenen Wohnraum. Wie stehen Sie zum Beispiel zum Modell „Wohnen für Hilfe“, bei dem Studierende günstig bei älteren Menschen wohnen und dafür im Haushalt helfen?'
      },
      {
        speaker: 'Gast 1',
        text: 'Das finde ich großartig! Gerade alleinstehende Rentner leben oft allein in großen Vier- oder Fünfzimmerwohnungen, weil ein Umzug in eine kleinere Wohnung heute teurer wäre als die alte große Wohnung. Wenn dort ein Student einzieht und beim Einkaufen hilft, gewinnen beide Seiten.'
      },
      {
        speaker: 'Gast 2',
        text: 'Absolut! Und ich rate auch vielen älteren Eigentümern, zu große Häuser umzubauen – etwa das Dachgeschoss als kleine separate Einliegerwohnung zu vermieten. So entsteht zusätzlicher Wohnraum, ohne dass wir eine einzige neue Wiese zubauen müssen.'
      },
      {
        speaker: 'Moderator',
        text: 'Das ist ein sehr konstruktives Schlusswort, bei dem sogar beide Seiten nicken! Ich danke Thomas Wagner und Katja Vogel ganz herzlich für dieses informative Gespräch!'
      }
    ],
    questions: [
      {
        id: 'l3-t4-q23',
        kind: 'multiple-choice',
        prompt: {
          en: '23. Many families are afraid to move to a bigger apartment because a new contract immediately costs twice as much.\na) Moderatorin (Julia Lindner)\nb) Thomas Wagner (Gast 1)\nc) Katja Vogel (Gast 2)',
          bn: '২৩. নতুন চুক্তিতে ভাড়া সাথে সাথে দ্বিগুণ হয়ে যায় বলে অনেক পরিবার বড় বাসায় যাওয়ার সাহসই পায় না।\na) মডারেটর (জুলিয়া লিন্ডনার)\nb) টমাস ভাগনার (Gast 1)\nc) কাটজা ফোগেল (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Viele Familien trauen sich gar nicht mehr umzuziehen, selbst wenn ein zweites Kind kommt, weil eine neue Wohnung sofort das Doppelte kostet.',
        evidenceSnippet: 'trauen sich gar nicht mehr umzuziehen... sofort das Doppelte kostet',
        keyword: 'afraid to move / twice as much (nicht umziehen / das Doppelte)',
        synonym: 'wenn ein zweites Kind kommt (when a second child arrives)',
        xrayEn: 'Thomas Wagner (Gast 1) explains that rising rents upon tenant changes force families to stay in too-small apartments and calls for a rent cap.',
        xrayBn: 'টমাস ভাগনার (Gast 1) বলেন, নতুন ভাড়াটে এলেই ভাড়া দ্বিগুণ হয়ে যায় বলে দ্বিতীয় সন্তান এলেও পরিবারগুলো বাসা বদলাতে সাহস পায় না।',
        distractorTrap: {
          en: 'Trap: Katja Vogel replies right after, disagreeing with his proposed rent cap ("Mietendeckel").',
          bn: 'ফাঁদ: কাটজা ফোগেল পরের লাইনে ভাড়া সীমিত করার (Mietendeckel) বিরোধিতা করেন, কিন্তু পরিবারগুলোর বাসা না বদলানোর কথা টমাস ভাগনার বলেছেন।'
        }
      },
      {
        id: 'l3-t4-q24',
        kind: 'multiple-choice',
        prompt: {
          en: '24. If rents are capped, landlords will stop investing in modern heating systems or windows and build fewer new apartments.\na) Moderatorin (Julia Lindner)\nb) Thomas Wagner (Gast 1)\nc) Katja Vogel (Gast 2)',
          bn: '২৪. ভাড়া বেঁধে দেওয়া হলে বাড়ির মালিকরা নতুন হিটার বা জানালা লাগাতে বিনিয়োগ বন্ধ করে দেবেন এবং নতুন বাসা তৈরি কমবে।\na) মডারেটর (জুলিয়া লিন্ডনার)\nb) টমাস ভাগনার (Gast 1)\nc) কাটজা ফোগেল (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Wenn Vermieter die Miete nicht mehr anpassen dürfen, investieren sie kein Geld mehr in neue Heizungen oder Fenster. Außerdem bauen private Investoren dann gar keine neuen Wohnungen mehr',
        evidenceSnippet: 'investieren sie kein Geld mehr in neue Heizungen oder Fenster',
        keyword: 'stop investing (kein Geld mehr investieren)',
        synonym: 'neue Heizungen oder Fenster (new heating or windows)',
        xrayEn: 'Katja Vogel (Gast 2) argues against the rent cap ("Mietendeckel"), saying it stops owners from modernizing heating/windows and discourages new construction.',
        xrayBn: 'কাটজা ফোগেল (Gast 2) ভাড়া নির্ধারণের ("Mietendeckel") বিরোধিতা করে বলেন এতে বাড়িওয়ালারা সংস্কার ও নতুন নির্মাণে বিনিয়োগ বন্ধ করে দেবেন।',
        distractorTrap: {
          en: 'Trap: She starts with "Herr Wagner", which might make you click Wagner if you aren’t tracking who is speaking.',
          bn: 'ফাঁদ: তিনি "Herr Wagner" সম্বোধন করে কথা শুরু করেন, তাই বক্তা হিসেবে ফোগেলকে চিনে নিতে হবে।'
        }
      },
      {
        id: 'l3-t4-q25',
        kind: 'multiple-choice',
        prompt: {
          en: '25. Small private landlords often struggle with high repair and tradesperson costs.\na) Moderatorin (Julia Lindner)\nb) Thomas Wagner (Gast 1)\nc) Katja Vogel (Gast 2)',
          bn: '২৫. ছোট ব্যক্তিগত বাড়িওয়ালারা প্রায়ই কারিগর ও মেরামতের বাড়তি খরচের কারণে হিমশিম খান।\na) মডারেটর (জুলিয়া লিন্ডনার)\nb) টমাস ভাগনার (Gast 1)\nc) কাটজা ফোগেল (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Gerade private Kleinvermieter, die vielleicht eine einzige Wohnung für ihre Rente gekauft haben, kämpfen heute mit enorm gestiegenen Handwerker- und Materialkosten.',
        evidenceSnippet: 'private Kleinvermieter... kämpfen heute mit enorm gestiegenen Handwerker- und Materialkosten',
        keyword: 'small private landlords (private Kleinvermieter)',
        synonym: 'Handwerker- und Materialkosten (tradesperson and material costs)',
        xrayEn: 'Katja Vogel (Gast 2) defends small landlords who bought one apartment for retirement and now face 30,000-euro bills for heat pumps or roof repairs.',
        xrayBn: 'কাটজা ফোগেল (Gast 2) অবসর সময়ের জন্য একটি ফ্ল্যাট কেনা ছোট মালিকদের কথা বলেন, যারা মিস্ত্রি ও সামগ্রীর উচ্চমূল্যের কারণে বিপাকে পড়েন।',
        distractorTrap: {
          en: 'Trap: Wagner says "Natürlich gibt es auch faire Kleinvermieter" afterwards, but Vogel introduced the cost struggle.',
          bn: 'ফাঁদ: ভাগনার পরের কথায় সৎ ছোট মালিকদের কথা স্বীকার করলেও খরচের সমস্যার কথাটি কাটজা ফোগেল বলেছেন।'
        }
      },
      {
        id: 'l3-t4-q26',
        kind: 'multiple-choice',
        prompt: {
          en: '26. Large real estate corporations buy whole blocks, renovate them luxuriously, and push out old tenants.\na) Moderatorin (Julia Lindner)\nb) Thomas Wagner (Gast 1)\nc) Katja Vogel (Gast 2)',
          bn: '২৬. বড় আবাসন কোম্পানিগুলো পুরো ব্লক কিনে বিলাসবহুল সংস্কার করে পুরোনো ভাড়াটেদের বের করে দেয়।\na) মডারেটর (জুলিয়া লিন্ডনার)\nb) টমাস ভাগনার (Gast 1)\nc) কাটজা ফোগেল (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Was mich aber wirklich ärgert, sind große Immobilienkonzerne, die ganze Häuserblocks kaufen, sie luxuriös sanieren und danach die alten Mieter durch extrem hohe Preise verdrängen.',
        evidenceSnippet: 'große Immobilienkonzerne... die alten Mieter... verdrängen',
        keyword: 'real estate corporations (Immobilienkonzerne)',
        synonym: 'luxuriös sanieren und Mieter verdrängen (renovate luxuriously and displace tenants)',
        xrayEn: 'Thomas Wagner (Gast 1) criticizes large real estate companies that displace long-time tenants through luxury renovations and empty luxury flats.',
        xrayBn: 'টমাস ভাগনার (Gast 1) বড় রিয়েল এস্টেট কোম্পানিগুলোর সমালোচনা করে বলেন, তারা বিলাসবহুল সংস্কারের মাধ্যমে দাম বাড়িয়ে পুরোনো ভাড়াটেদের সরিয়ে দেয়।',
        distractorTrap: {
          en: 'Trap: He concedes fair small landlords first ("Natürlich gibt es auch faire Kleinvermieter") before making his main critique.',
          bn: 'ফাঁদ: তিনি প্রথমে ছোট মালিকদের প্রতি সহানুভূতি দেখিয়ে পরে বড় কোম্পানিগুলোর বিরুদ্ধে মূল অভিযোগটি করেন।'
        }
      },
      {
        id: 'l3-t4-q27',
        kind: 'multiple-choice',
        prompt: {
          en: '27. Who reads out a listener’s livestream question about building social housing faster on the outskirts?\na) Moderatorin (Julia Lindner)\nb) Thomas Wagner (Gast 1)\nc) Katja Vogel (Gast 2)',
          bn: '২৭. শহরের প্রান্তে দ্রুত সামাজিক আবাসন (Sozialwohnungen) তৈরির বিষয়ে লাইভস্ট্রিম থেকে এক শ্রোতার প্রশ্ন কে পড়ে শোনান?\na) মডারেটর (জুলিয়া লিন্ডনার)\nb) টমাস ভাগনার (Gast 1)\nc) কাটজা ফোগেল (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Ein Hörer aus dem Vorort schreibt uns gerade im Livestream: Warum baut die Stadt nicht einfach schneller neue Sozialwohnungen am Stadtrand, statt nur zu diskutieren?',
        evidenceSnippet: 'Ein Hörer aus dem Vorort schreibt uns gerade im Livestream',
        keyword: 'listener’s question (Hörer im Livestream)',
        synonym: 'Sozialwohnungen am Stadtrand (social housing on the outskirts)',
        xrayEn: 'The Moderator (Julia Lindner) brings in the livestream comment from a suburban listener asking why the city doesn’t build faster.',
        xrayBn: 'মডারেটর (জুলিয়া লিন্ডনার) শহরতলির এক শ্রোতার লাইভস্ট্রিম প্রশ্নটি আলোচনায় নিয়ে আসেন।',
        distractorTrap: {
          en: 'Trap: Both guests discuss social housing and construction right afterward, so pinpoint who introduced the listener’s question.',
          bn: 'ফাঁদ: উভয় অতিথি এরপরে নতুন নির্মাণ নিয়ে কথা বলেন, কিন্তু প্রশ্নটি উত্থাপন করেছেন মডারেটর।'
        }
      },
      {
        id: 'l3-t4-q28',
        kind: 'multiple-choice',
        prompt: {
          en: '28. Waiting up to one and a half years for a building permit and complicated rules slow down construction.\na) Moderatorin (Julia Lindner)\nb) Thomas Wagner (Gast 1)\nc) Katja Vogel (Gast 2)',
          bn: '২৮. নির্মাণ অনুমোদনের (Baugenehmigung) জন্য দেড় বছর পর্যন্ত অপেক্ষা এবং জটিল নিয়মকানুন নতুন বাসা তৈরির গতি কমিয়ে দেয়।\na) মডারেটর (জুলিয়া লিন্ডনার)\nb) টমাস ভাগনার (Gast 1)\nc) কাটজা ফোগেল (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Aber der Hauptgrund, warum es so langsam geht, sind nicht fehlende Ideen, sondern die Bürokratie. In manchen Städten wartet man anderthalb Jahre auf eine einzige Baugenehmigung',
        evidenceSnippet: 'Bürokratie... anderthalb Jahre auf eine einzige Baugenehmigung',
        keyword: 'building permit / bureaucracy (Baugenehmigung / Bürokratie)',
        synonym: 'komplizierte Vorschriften (complicated regulations)',
        xrayEn: 'Katja Vogel (Gast 2) agrees they need more building, but blames bureaucracy and 18-month waits for building permits ("Baugenehmigung").',
        xrayBn: 'কাটজা ফোগেল (Gast 2) বলেন নতুন নির্মাণের ধীরগতির মূল কারণ হলো আমলাতন্ত্র ("Bürokratie") ও অনুমোদনের জন্য দেড় বছরের অপেক্ষা।',
        distractorTrap: {
          en: 'Trap: The Moderator summarizes "Bürokratie abbauen – ein wichtiger Punkt!" right after, but Vogel explained the 1.5-year delay.',
          bn: 'ফাঁদ: মডারেটর পরের লাইনে সংক্ষেপে আমলাতন্ত্র কমানোর কথা বললেও দেড় বছর অপেক্ষার বিস্তারিত বক্তব্যটি কাটজা ফোগেলের।'
        }
      },
      {
        id: 'l3-t4-q29',
        kind: 'multiple-choice',
        prompt: {
          en: '29. Many single pensioners stay in huge apartments because moving to a smaller place would actually cost more.\na) Moderatorin (Julia Lindner)\nb) Thomas Wagner (Gast 1)\nc) Katja Vogel (Gast 2)',
          bn: '২৯. একা থাকা অনেক পেনশনভোগী বড় ফ্ল্যাটে থেকে যান কারণ ছোট বাসায় গেলে তাদের উল্টো বেশি ভাড়া দিতে হতো।\na) মডারেটর (জুলিয়া লিন্ডনার)\nb) টমাস ভাগনার (Gast 1)\nc) কাটজা ফোগেল (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Gerade alleinstehende Rentner leben oft allein in großen Vier- oder Fünfzimmerwohnungen, weil ein Umzug in eine kleinere Wohnung heute teurer wäre als die alte große Wohnung.',
        evidenceSnippet: 'alleinstehende Rentner... Umzug in eine kleinere Wohnung heute teurer wäre',
        keyword: 'single pensioners / smaller place more expensive (Rentner / kleinere Wohnung teurer)',
        synonym: 'Vier- oder Fünfzimmerwohnungen (four- or five-room apartments)',
        xrayEn: 'Thomas Wagner (Gast 1) praises "Wohnen für Hilfe" and explains why elderly people stay in 4- or 5-room apartments instead of downsizing.',
        xrayBn: 'টমাস ভাগনার (Gast 1) "Wohnen für Hilfe" মডেলের প্রশংসা করে বলেন যে নতুন চুক্তিতে ছোট বাসার ভাড়াও অনেক বেশি হওয়ায় প্রবীণেরা পুরোনো বড় বাসা ছাড়েন না।',
        distractorTrap: {
          en: 'Trap: The Moderator introduces the topic "Wohnen für Hilfe", and Vogel follows up on large houses, so match the specific "smaller flat is more expensive" point to Wagner.',
          bn: 'ফাঁদ: মডারেটর বিষয়টি তোলেন এবং ফোগেলও বয়স্ক মালিকদের কথা বলেন, কিন্তু ছোট বাসায় যাওয়া বেশি ব্যয়বহুল হওয়ার যুক্তিটি টমাস ভাগনারের।'
        }
      },
      {
        id: 'l3-t4-q30',
        kind: 'multiple-choice',
        prompt: {
          en: '30. Converting attics into small separate apartments creates living space without building on green land.\na) Moderatorin (Julia Lindner)\nb) Thomas Wagner (Gast 1)\nc) Katja Vogel (Gast 2)',
          bn: '৩০. বাড়ির চিলেকোঠা (Dachgeschoss) সংস্কার করে ছোট আলাদা ফ্ল্যাট তৈরি করলে সবুজ জমি নষ্ট না করেই নতুন বাসস্থান তৈরি করা সম্ভব।\na) মডারেটর (জুলিয়া লিন্ডনার)\nb) টমাস ভাগনার (Gast 1)\nc) কাটজা ফোগেল (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'etwa das Dachgeschoss als kleine separate Einliegerwohnung zu vermieten. So entsteht zusätzlicher Wohnraum, ohne dass wir eine einzige neue Wiese zubauen müssen.',
        evidenceSnippet: 'Dachgeschoss als kleine separate Einliegerwohnung... ohne... neue Wiese zubauen',
        keyword: 'attics / without building on green land (Dachgeschoss / keine neue Wiese zubauen)',
        synonym: 'separate Einliegerwohnung (separate granny flat / studio)',
        xrayEn: 'Katja Vogel (Gast 2) recommends that owners convert large houses or attics ("Dachgeschoss") into small separate units so no meadows have to be paved over.',
        xrayBn: 'কাটজা ফোগেল (Gast 2) পরামর্শ দেন যে বড় বাড়ির চিলেকোঠা ("Dachgeschoss") রূপান্তর করে আলাদা ছোট ফ্ল্যাট বানালে নতুন কোনো খোলা মাঠ বা সবুজ জমি নষ্ট করতে হবে না।',
        distractorTrap: {
          en: 'Trap: Earlier she argued for faster new construction, so notice she also supports smart conversion of existing houses.',
          bn: 'ফাঁদ: আগে তিনি নতুন নির্মাণের পক্ষে বললেও শেষে বিদ্যমান বাড়ির চিলেকোঠা ব্যবহারের পরিবেশবান্ধব সমাধান দেন।'
        }
      }
    ],
    glossary: {
      Wohnraum: {
        word: 'der Wohnraum',
        meaningEn: 'living space / housing',
        meaningBn: 'বাসস্থান / থাকার জায়গা',
        article: 'der',
        pluralOrForms: 'ohne Plural'
      },
      Mietendeckel: {
        word: 'der Mietendeckel',
        meaningEn: 'rent cap (legal limit on rent)',
        meaningBn: 'বাসা ভাড়ার সর্বোচ্চ সীমা নির্ধারণ আইন',
        article: 'der',
        pluralOrForms: 'die Mietendeckel'
      },
      Vorurteil: {
        word: 'das Vorurteil',
        meaningEn: 'prejudice / misconception',
        meaningBn: 'ভ্রান্ত ধারণা / পূর্বসংস্কার',
        article: 'das',
        pluralOrForms: 'die Vorurteile'
      },
      Instandhaltung: {
        word: 'die Instandhaltung',
        meaningEn: 'maintenance / upkeep (of a building)',
        meaningBn: 'রক্ষণাবেক্ষণ ও মেরামত',
        article: 'die',
        pluralOrForms: 'ohne Plural'
      },
      sanieren: {
        word: 'sanieren',
        meaningEn: 'to renovate / modernize thoroughly',
        meaningBn: 'ব্যাপকভাবে সংস্কার ও আধুনিকায়ন করা',
        pluralOrForms: 'saniert, sanierte, hat saniert'
      },
      verdrängen: {
        word: 'verdrängen',
        meaningEn: 'to displace / push out',
        meaningBn: 'সরিয়ে দেওয়া / উচ্ছেদ হতে বাধ্য করা',
        pluralOrForms: 'verdrängt, verdrängte, hat verdrängt'
      },
      Sozialwohnung: {
        word: 'die Sozialwohnung',
        meaningEn: 'public / subsidized social housing',
        meaningBn: 'সরকারি ভর্তুকিপ্রাপ্ত সাশ্রয়ী বাসস্থান',
        article: 'die',
        pluralOrForms: 'die Sozialwohnungen'
      },
      Baugenehmigung: {
        word: 'die Baugenehmigung',
        meaningEn: 'building permit',
        meaningBn: 'ভবন নির্মাণের সরকারি অনুমোদন',
        article: 'die',
        pluralOrForms: 'die Baugenehmigungen'
      },
      Einliegerwohnung: {
        word: 'die Einliegerwohnung',
        meaningEn: 'small self-contained apartment inside a larger house',
        meaningBn: 'একই বাড়ির ভেতরে আলাদা ছোট ফ্ল্যাট',
        article: 'die',
        pluralOrForms: 'die Einliegerwohnungen'
      }
    }
  }
]