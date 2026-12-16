import type { ReadingExercise } from '../../../../types/modules'

export const lesenB1Lesson3: ReadingExercise[] = [
  // =========================================================================
  // TEIL 1: Persönliche E-Mail (~300 Wörter) — Fragen 1 bis 6
  // =========================================================================
  {
    id: 'b1-l3-teil1',
    part: 1,
    level: 'B1',
    title: 'B1 Lektion 03 · Teil 1: Mein Umzug nach München und die erste WG (E-Mail)',
    titleBn: 'B1 লেসন ০৩ · অংশ ১: মিউনিখে স্থানান্তর এবং আমার প্রথম শেয়ার্ড ফ্ল্যাট (ইমেইল)',
    instruction: {
      en: 'Teil 1: Read the personal email carefully and decide if statements 1–6 are Richtig (True) or Falsch (False).',
      bn: 'Teil 1: ব্যক্তিগত ইমেইলটি মনোযোগ দিয়ে পড়ুন এবং ১ থেকে ৬ নম্বর বক্তব্যগুলো সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 1 Trick: Watch out for contrasts between original plans ("eigentlich wollte ich allein wohnen") and what actually happened, as well as details about costs, roommates, and house rules.',
      bn: 'গ্যেটে B1 Teil 1 ট্রিক: আগের পরিকল্পনা ("আগে একা থাকতে চেয়েছিলাম") বনাম বর্তমান বাস্তবতার পার্থক্যের দিকে নজর রাখুন। ভাড়া, রুমমেটদের পেশা এবং বাসার নিয়ম সংক্রান্ত তথ্যগুলো দাগিয়ে পড়ুন।'
    },
    passage: `Liebe Sarah,
endlich habe ich wieder etwas Ruhe und kann dir ausführlich von meinem Start in München erzählen! Wie du weißt, habe ich letzten Monat meinen neuen Job bei einem Buchverlag angefangen. Eigentlich wollte ich mir hier unbedingt eine eigene kleine Wohnung suchen, aber die Wohnungssuche war ein echter Schock.

Drei Monate lang habe ich fast jedes Wochenende an Massenbesichtigungen teilgenommen, bei denen oft dreißig Bewerber gleichzeitig im Flur standen. Für winzige Einzimmerwohnungen verlangten die Vermieter teilweise über 1.300 Euro im Monat. Allein hätte ich mir das niemals leisten können.

Zum Glück habe ich über eine Bekannte ein Zimmer in einer Dreier-WG gefunden. Mein Zimmer ist zwanzig Quadratmeter groß und kostet inklusive Strom, Heizung und Internet genau 620 Euro – also nicht einmal die Hälfte einer eigenen Wohnung. Für Münchner Verhältnisse ist das wirklich ein Glücksgriff.

Anders als ich dachte, lebe ich hier nicht mit Studenten zusammen, sondern in einer sogenannten Berufstätigen-WG. Mein Mitbewohner Lukas arbeitet als Softwareentwickler im Homeoffice, und meine Mitbewohnerin Clara ist Erzieherin in einem Kindergarten. Weil wir alle tagsüber arbeiten, verstehen wir uns im Alltag sehr gut.

Natürlich braucht eine WG auch klare Regeln. An unserem Kühlschrank hängt ein fester Putzplan, damit jede Woche jemand anderes für Küche und Bad zuständig ist. Das klappt bisher erstaunlich gut und es gibt keinen Streit.

Obwohl wir sonntags oft gemeinsam kochen, achtet unter der Woche ab 22 Uhr jeder auf Ruhe, sodass ich wunderbar schlafen kann. Ehrlich gesagt bin ich inzwischen total froh über diese Lösung. Auch wenn ich ursprünglich allein wohnen wollte, möchte ich die Gemeinschaft jetzt nicht mehr missen und plane, mindestens die nächsten zwei Jahre hier zu bleiben.

Wann kommst du mich endlich besuchen?
Liebe Grüße,
deine Leonie`,
    questions: [
      {
        id: 'b1-l3-q1',
        prompt: {
          en: '1. Leonie hat in München schnell und problemlos eine preiswerte eigene Wohnung gefunden. (Leonie quickly and easily found an affordable apartment of her own in Munich.)',
          bn: '১. লিওনি মিউনিখে দ্রুত ও কোনো ঝামেলা ছাড়াই সস্তায় নিজের জন্য একটি আলাদা বাসা খুঁজে পেয়েছেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'schnell und problemlos / eigene Wohnung',
        synonym: 'schnell und problemlos (contradicted) ↔ Drei Monate lang / Massenbesichtigungen / echter Schock',
        evidence: 'Drei Monate lang habe ich fast jedes Wochenende an Massenbesichtigungen teilgenommen, bei denen oft dreißig Bewerber gleichzeitig im Flur standen. Für winzige Einzimmerwohnungen verlangten die Vermieter teilweise über 1.300 Euro im Monat.',
        evidenceSnippet: 'Drei Monate lang habe ich fast jedes Wochenende an Massenbesichtigungen teilgenommen, bei denen oft dreißig Bewerber gleichzeitig im Flur standen.',
        distractorTrap: {
          en: 'Exam Trap: She WANTED to find her own small flat ("eigentlich wollte ich"), but it took 3 months, was a shock, and she couldn’t afford it!',
          bn: 'পরীক্ষকের ফাঁদ: তিনি নিজের বাসা খুঁজতে চেয়েছিলেন ঠিকই, কিন্তু ৩ মাস ঘুরেও পাননি এবং ভাড়া ছিল সামর্থ্যের বাইরে!'
        },
        xrayEn: 'Mass viewings for 3 months and rents over 1,300 € forced her to choose a WG instead.',
        xrayBn: '৩ মাস ধরে ভিড়ের মধ্যে বাসা দেখে এবং ১,৩০০+ ইউরো ভাড়া দেখে তিনি আলাদা বাসা নিতে পারেননি।'
      },
      {
        id: 'b1-l3-q2',
        prompt: {
          en: '2. Für ihr WG-Zimmer bezahlt Leonie deutlich weniger als für eine eigene kleine Wohnung. (For her WG room, Leonie pays significantly less than for a small apartment of her own.)',
          bn: '২. শেয়ার্ড ফ্ল্যাটের রুমের জন্য লিওনি আলাদা ছোট বাসার তুলনায় অনেক কম ভাড়া দেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'deutlich weniger',
        synonym: 'deutlich weniger ↔ nicht einmal die Hälfte einer eigenen Wohnung (620 Euro vs. über 1.300 Euro)',
        evidence: 'Mein Zimmer ist zwanzig Quadratmeter groß und kostet inklusive Strom, Heizung und Internet genau 620 Euro – also nicht einmal die Hälfte einer eigenen Wohnung.',
        evidenceSnippet: 'Mein Zimmer ist zwanzig Quadratmeter groß und kostet inklusive Strom, Heizung und Internet genau 620 Euro – also nicht einmal die Hälfte einer eigenen Wohnung.',
        distractorTrap: {
          en: 'Numerical Comparison: 620 € (including utilities) is less than half of >1,300 €.',
          bn: 'সংখ্যার তুলনা: সব বিলসহ ৬২০ ইউরো ভাড়া ১,৩০০+ ইউরোর অর্ধেকেরও কম!'
        },
        xrayEn: '620 € all-inclusive vs. >1,300 € for a studio = significantly cheaper (Richtig).',
        xrayBn: 'নিজের বাসার অর্ধেকেরও কম খরচ হচ্ছে (৬২০ ইউরো বনাম ১,৩০০+ ইউরো)—তাই বক্তব্যটি সঠিক।'
      },
      {
        id: 'b1-l3-q3',
        prompt: {
          en: '3. Leonies neue Mitbewohner sind beide noch an der Universität eingeschrieben. (Leonie’s new roommates are both still enrolled at the university.)',
          bn: '৩. লিওনির নতুন দুই রুমমেট এখনো বিশ্ববিদ্যালয়ে পড়াশোনা করছেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'an der Universität eingeschrieben',
        synonym: 'Studenten (negated) ↔ nicht mit Studenten zusammen / Berufstätigen-WG',
        evidence: 'Anders als ich dachte, lebe ich hier nicht mit Studenten zusammen, sondern in einer sogenannten Berufstätigen-WG.',
        evidenceSnippet: 'Anders als ich dachte, lebe ich hier nicht mit Studenten zusammen, sondern in einer sogenannten Berufstätigen-WG.',
        distractorTrap: {
          en: 'Exam Trap: "Studenten" appears in the text, but with a negation ("nicht mit Studenten")—both roommates have full-time jobs (software developer & kindergarten teacher).',
          bn: 'পরীক্ষকের ফাঁদ: টেক্সটে "Studenten" শব্দটি আছে, তবে তা না-বোধক ("nicht mit Studenten")! তাঁর রুমমেটরা সবাই চাকরিজীবী।'
        },
        xrayEn: 'Explicitly NOT students—Lukas is a software developer and Clara is a kindergarten teacher.',
        xrayBn: 'তাঁরা ছাত্র নন, বরং চাকরিজীবী (Berufstätigen-WG)—একজন সফটওয়্যার ডেভেলপার ও একজন শিক্ষিকা।'
      },
      {
        id: 'b1-l3-q4',
        prompt: {
          en: '4. Die Aufgaben beim Saubermachen sind in der WG genau organisiert. (Cleaning duties in the shared flat are clearly organized.)',
          bn: '৪. শেয়ার্ড ফ্ল্যাটে পরিষ্কার-পরিচ্ছন্নতার কাজগুলো নির্দিষ্টভাবে ভাগ করা আছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'Aufgaben beim Saubermachen / genau organisiert',
        synonym: 'genau organisiert ↔ fester Putzplan / jede Woche jemand anderes ... zuständig',
        evidence: 'An unserem Kühlschrank hängt ein fester Putzplan, damit jede Woche jemand anderes für Küche und Bad zuständig ist.',
        evidenceSnippet: 'An unserem Kühlschrank hängt ein fester Putzplan, damit jede Woche jemand anderes für Küche und Bad zuständig ist.',
        distractorTrap: {
          en: 'Paraphrase Check: "Putzplan" = organized cleaning schedule.',
          bn: 'সমার্থক মিল: ফ্রিজে ঝোলানো "Putzplan" (পরিষ্কার করার রুটিন) মানেই কাজগুলো গোছানোভাবে ভাগ করা।'
        },
        xrayEn: 'A fixed cleaning schedule on the fridge assigns kitchen and bathroom duties weekly.',
        xrayBn: 'ফ্রিজে নির্দিষ্ট রুটিন (Putzplan) ঝোলানো থাকে এবং প্রতি সপ্তাহে পালাক্রমে সবাই কাজ করে।'
      },
      {
        id: 'b1-l3-q5',
        prompt: {
          en: '5. Leonie kann wegen des Lärms ihrer Mitbewohner unter der Woche kaum schlafen. (Leonie can barely sleep during the week due to noise from her roommates.)',
          bn: '৫. রুমমেটদের হইচইয়ের কারণে লিওনি সপ্তাহের কাজের দিনগুলোতে ঠিকমতো ঘুমাতে পারেন না।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'Lärm / kaum schlafen',
        synonym: 'kaum schlafen (antonym) ↔ ab 22 Uhr jeder auf Ruhe, sodass ich wunderbar schlafen kann',
        evidence: 'Obwohl wir sonntags oft gemeinsam kochen, achtet unter der Woche ab 22 Uhr jeder auf Ruhe, sodass ich wunderbar schlafen kann.',
        evidenceSnippet: 'Obwohl wir sonntags oft gemeinsam kochen, achtet unter der Woche ab 22 Uhr jeder auf Ruhe, sodass ich wunderbar schlafen kann.',
        distractorTrap: {
          en: 'Direct Antonym: "kaum schlafen" contradicts "wunderbar schlafen kann".',
          bn: 'বিপরীত তথ্য: "ঠিকমতো ঘুমাতে পারেন না" কথাটি টেক্সটের "wunderbar schlafen kann" (চমৎকার ঘুমাতে পারি)-এর সম্পূর্ণ উল্টো।'
        },
        xrayEn: 'Everyone respects quiet hours after 10 PM on weekdays, so she sleeps wonderfully.',
        xrayBn: 'কাজের দিনগুলোতে রাত ১০টার পর সবাই নীরবতা বজায় রাখে, তাই তিনি খুব ভালো ঘুমান।'
      },
      {
        id: 'b1-l3-q6',
        prompt: {
          en: '6. Leonie möchte in nächster Zeit nicht aus der WG ausziehen. (Leonie does not want to move out of the shared flat in the near future.)',
          bn: '৬. লিওনি অদূর ভবিষ্যতে এই শেয়ার্ড ফ্ল্যাট ছেড়ে অন্য কোথাও যেতে চান না।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'in nächster Zeit nicht ausziehen',
        synonym: 'nicht ausziehen ↔ mindestens die nächsten zwei Jahre hier zu bleiben',
        evidence: 'Auch wenn ich ursprünglich allein wohnen wollte, möchte ich die Gemeinschaft jetzt nicht mehr missen und plane, mindestens die nächsten zwei Jahre hier zu bleiben.',
        evidenceSnippet: 'Auch wenn ich ursprünglich allein wohnen wollte, möchte ich die Gemeinschaft jetzt nicht mehr missen und plane, mindestens die nächsten zwei Jahre hier zu bleiben.',
        distractorTrap: {
          en: 'Past vs. Present Trap: Originally she wanted to live alone, but NOW she plans to stay at least two years.',
          bn: 'অতীত বনাম বর্তমান: আগে একা থাকতে চাইলেও এখন তিনি অন্তত দুই বছর এই ফ্ল্যাটে থাকার পরিকল্পনা করছেন।'
        },
        xrayEn: 'Plans to stay at least the next two years = does not want to move out anytime soon (Richtig).',
        xrayBn: 'অন্তত আগামী দুই বছর এখানেই থাকার পরিকল্পনা মানেই তিনি শিগগির বাসা ছাড়তে চান না।'
      }
    ],
    glossary: {
      buchverlag: {
        word: 'Buchverlag',
        meaningEn: 'book publishing house',
        meaningBn: 'বই প্রকাশনা সংস্থা',
        article: 'der',
        pluralOrForms: 'die Buchverlage'
      },
      massenbesichtigungen: {
        word: 'Massenbesichtigungen',
        meaningEn: 'mass apartment viewings',
        meaningBn: 'একসাথে অনেক মানুষের বাসা দেখা',
        pluralOrForms: 'die Massenbesichtigung (Sg.)'
      },
      vermieter: {
        word: 'Vermieter',
        meaningEn: 'landlord',
        meaningBn: 'বাড়িওয়ালা',
        article: 'der',
        pluralOrForms: 'die Vermieter'
      },
      glücksgriff: {
        word: 'Glücksgriff',
        meaningEn: 'stroke of luck / lucky find',
        meaningBn: 'সৌভাগ্যজনক প্রাপ্তি',
        article: 'der',
        pluralOrForms: 'die Glücksgriffe'
      },
      mitbewohner: {
        word: 'Mitbewohner',
        meaningEn: 'roommate / flatmate',
        meaningBn: 'রুমমেট / ফ্ল্যাটমেট',
        article: 'der',
        pluralOrForms: 'die Mitbewohner'
      },
      erzieherin: {
        word: 'Erzieherin',
        meaningEn: 'preschool / kindergarten teacher',
        meaningBn: 'কিন্ডারগার্টেন শিক্ষিকা',
        article: 'die',
        pluralOrForms: 'die Erzieherinnen'
      },
      putzplan: {
        word: 'Putzplan',
        meaningEn: 'cleaning schedule / rota',
        meaningBn: 'পরিষ্কার-পরিচ্ছন্নতার রুটিন',
        article: 'der',
        pluralOrForms: 'die Putzpläne'
      },
      gemeinschaft: {
        word: 'Gemeinschaft',
        meaningEn: 'community / companionship',
        meaningBn: 'সঙ্গ / যৌথ জীবন',
        article: 'die',
        pluralOrForms: 'die Gemeinschaften'
      },
      missen: {
        word: 'missen',
        meaningEn: 'to do without / miss',
        meaningBn: 'ছাড়া থাকা / অভাব বোধ করা',
        pluralOrForms: 'misst, misste, hat gemisst'
      }
    }
  },

  // =========================================================================
  // TEIL 2: Zwei Presseartikel — Fragen 7 bis 12
  // =========================================================================
  {
    id: 'b1-l3-teil2',
    part: 2,
    level: 'B1',
    title: 'B1 Lektion 03 · Teil 2: Neue Wohnformen in der Großstadt (Text A & Text B)',
    titleBn: 'B1 লেসন ০৩ · অংশ ২: বড় শহরে বসবাসের নতুন ধরন (Text A ও Text B)',
    instruction: {
      en: 'Teil 2: Read the two press articles (Text A and Text B) and choose the correct answer (a, b, or c) for questions 7–12.',
      bn: 'Teil 2: সংবাদপত্রের দুটি আর্টিকেল (Text A এবং Text B) পড়ুন এবং ৭ থেকে ১২ নম্বর প্রশ্নের সঠিক উত্তর (a, b অথবা c) বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 2 Trick: Pay special attention to "not" rules and exact agreements in Text B (e.g., medical care vs. everyday help) and compare numbers/reasons carefully.',
      bn: 'গ্যেটে B1 Teil 2 ট্রিক: আর্টিকেলের ব্যতিক্রম বা নিষেধাজ্ঞাগুলোর দিকে (যেমন চিকিৎসা সেবা বনাম সাধারণ সাহায্য) খেয়াল রাখুন এবং সংখ্যার হিসাবগুলো মিলিয়ে নিন।'
    },
    passage: `--- TEXT A: Senioren-WGs – Gemeinsam gegen hohe Mieten und Einsamkeit ---
Wohngemeinschaften kennt man vor allem von jungen Studierenden. Doch in Großstädten wie Berlin, Hamburg oder Köln gründen heute auch immer mehr Menschen über 65 Jahre eine WG. Der Hauptgrund ist eine doppelte Belastung: Nach dem Tod des Partners bleibt vielen Seniorinnen und Senioren in der Großstadt eine zu große, teure Wohnung, oder die kleine Rente reicht allein kaum noch für die steigenden Nebenkosten.

In einer Senioren-WG teilt man sich eine geräumige Wohnung. Jedes Mitglied besitzt ein eigenes Zimmer als privaten Rückzugsort, während Küche und Wohnzimmer gemeinsam genutzt werden. So lassen sich Miete, Strom und Internet bequem aufteilen.

Doch es geht nicht nur ums Geld. Die 72-jährige Helga Klein lebt seit zwei Jahren mit drei anderen Frauen zusammen und schwärmt: „Früher saß ich abends oft allein vor dem Fernseher. Jetzt trinken wir nachmittags zusammen Kaffee und passen aufeinander auf. Wenn jemand stürzt oder plötzlich krank wird, ist sofort Hilfe da – das gibt mir ein großes Gefühl von Sicherheit.“

--- TEXT B: Wohnen für Hilfe – Wenn Studierende bei Älteren einziehen ---
In vielen Universitätsstädten finden Studierende kaum noch bezahlbare Zimmer. Gleichzeitig wohnen viele ältere Menschen allein in großen Häusern oder Wohnungen, die für sie im Alter schwer zu pflegen sind. Das erfolgreiche Projekt „Wohnen für Hilfe“ bringt genau diese beiden Generationen unter einem Dach zusammen.

Das Prinzip ist einfach: Ein Senior vermietet ein freies Zimmer sehr günstig an eine Studentin oder einen Studenten. Im Gegenzug hilft der junge Mensch im Alltag – zum Beispiel beim Einkaufen, im Garten, beim Kochen oder bei Problemen mit dem Computer. Als Faustregel gilt: Pro Quadratmeter Wohnfläche leistet der Mieter etwa eine Stunde Hilfe im Monat. Medizinische Pflege ist jedoch ausdrücklich ausgeschlossen.

Damit das Zusammenleben langfristig funktioniert, begleitet eine Beratungsstelle beide Seiten beim Kennenlernen. Projektleiterin Sabine Roth betont: „Es ist sehr wichtig, vor dem Einzug schriftlich festzulegen, welche Aufgaben genau gewünscht sind und wann jeder seine Ruhe haben möchte.“`,
    questions: [
      {
        id: 'b1-l3-q7',
        prompt: {
          en: '7. [Text A] Warum ziehen viele ältere Menschen heute in eine WG?\na) Sie möchten Wohnkosten teilen und im Alter nicht allein sein.\nb) In deutschen Großstädten gibt es nicht genug Einzelzimmer in Altersheimen.\nc) Ihre erwachsenen Kinder möchten die alten Wohnungen verkaufen.\n(Why do many older people move into a WG today? a) Share housing costs and not be alone. b) Not enough nursing home rooms. c) Adult children want to sell the old flats.)',
          bn: '৭. [Text A] কেন অনেক বয়স্ক মানুষ আজকাল শেয়ার্ড ফ্ল্যাটে (WG) থাকছেন?\na) তারা বাসার খরচ ভাগ করে নিতে চান এবং বার্ধক্যে একা থাকতে চান না।\nb) জার্মান শহরগুলোতে বৃদ্ধাশ্রমে পর্যাপ্ত সিঙ্গেল রুম নেই।\nc) তাদের প্রাপ্তবয়স্ক সন্তানরা পুরনো ফ্ল্যাট বিক্রি করে দিতে চায়।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Warum / ältere Menschen / WG',
        synonym: 'Wohnkosten teilen ↔ Miete, Strom und Internet bequem aufteilen / Nebenkosten; nicht allein sein ↔ gegen Einsamkeit / saß oft allein',
        evidence: 'Der Hauptgrund ist eine doppelte Belastung: Nach dem Tod des Partners bleibt vielen Seniorinnen und Senioren in der Großstadt eine zu große, teure Wohnung, oder die kleine Rente reicht allein kaum noch für die steigenden Nebenkosten.',
        evidenceSnippet: 'Der Hauptgrund ist eine doppelte Belastung: Nach dem Tod des Partners bleibt vielen Seniorinnen und Senioren in der Großstadt eine zu große, teure Wohnung, oder die kleine Rente reicht allein kaum noch für die steigenden Nebenkosten.',
        distractorTrap: {
          en: 'Options (b) and (c) invent nursing homes and adult children, neither of which appears in Text A.',
          bn: 'অপশন (b) ও (c)-তে বৃদ্ধাশ্রম ও সন্তানদের কথা বলা হয়েছে, যা টেক্সটে কোথাও নেই।'
        },
        xrayEn: 'Title + paragraphs 1–3 point to two reasons: splitting high costs and fighting loneliness.',
        xrayBn: 'শিরোনাম ও প্রথম অনুচ্ছেদে দুটি মূল কারণের কথা বলা হয়েছে: খরচ ভাগ করা এবং একাকীত্ব দূর করা।'
      },
      {
        id: 'b1-l3-q8',
        prompt: {
          en: '8. [Text A] Wie ist das Leben in einer Senioren-WG organisiert?\na) Alle Bewohner schlafen in einem großen gemeinsamen Raum.\nb) Jeder hat ein eigenes Zimmer, aber Küche und Wohnzimmer teilt man sich.\nc) Eine bezahlte Haushaltshilfe kocht jeden Tag für die Gruppe.\n(How is life in a senior WG organized? a) Everyone sleeps in one big room. b) Everyone has a private room, sharing kitchen and living room. c) A paid helper cooks daily.)',
          bn: '৮. [Text A] সিনিয়র-ডব্লিউজি-তে বসবাস কীভাবে সাজানো থাকে?\na) সব বাসিন্দা একটি বড় রুমে একসাথে ঘুমান।\nb) প্রত্যেকের নিজস্ব আলাদা রুম থাকে, তবে রান্নাঘর ও বসার ঘর ভাগাভাগি করেন।\nc) বেতনভুক্ত একজন গৃহকর্মী প্রতিদিন সবার জন্য রান্না করেন।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'Senioren-WG organisiert',
        synonym: 'eigenes Zimmer ↔ eigenes Zimmer als privaten Rückzugsort; teilt man sich ↔ gemeinsam genutzt werden',
        evidence: 'Jedes Mitglied besitzt ein eigenes Zimmer als privaten Rückzugsort, während Küche und Wohnzimmer gemeinsam genutzt werden.',
        evidenceSnippet: 'Jedes Mitglied besitzt ein eigenes Zimmer als privaten Rückzugsort, während Küche und Wohnzimmer gemeinsam genutzt werden.',
        distractorTrap: {
          en: 'Direct contrast between private bedroom ("Rückzugsort") and shared spaces (kitchen and living room).',
          bn: 'নিজস্ব রুম (Rückzugsort) বনাম যৌথ রান্নাঘর ও লিভিং রুমের স্পষ্ট বর্ণনা রয়েছে।'
        },
        xrayEn: 'Private room for retreat + shared kitchen and living room = option (b).',
        xrayBn: 'প্রত্যেকের আলাদা রুম এবং যৌথ রান্নাঘর ও লিভিং রুম -> (b)।'
      },
      {
        id: 'b1-l3-q9',
        prompt: {
          en: '9. [Text A] Welchen Vorteil nennt Helga Klein besonders?\na) Sie muss nun fast gar kein Geld mehr für Strom ausgeben.\nb) Sie fühlt sich sicherer, weil bei einem gesundheitlichen Problem jemand hilft.\nc) Sie darf jetzt abends länger als früher fernsehen.\n(Which benefit does Helga Klein highlight? a) Hardly pays for electricity. b) Feels safer because someone helps in a health emergency. c) Can watch TV later.)',
          bn: '৯. [Text A] হেলগা ক্লাইন বিশেষভাবে কোন সুবিধার কথা বলেছেন?\na) তাঁকে এখন বিদ্যুতের জন্য প্রায় কোনো টাকাই খরচ করতে হয় না।\nb) তিনি নিজেকে নিরাপদ মনে করেন, কারণ অসুস্থ হলে বা পড়ে গেলে সাথে সাথে সাহায্য পাওয়া যায়।\nc) তিনি এখন আগের চেয়ে বেশি রাত পর্যন্ত টিভি দেখতে পারেন।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'Helga Klein / Vorteil',
        synonym: 'gesundheitlichen Problem ↔ Wenn jemand stürzt oder plötzlich krank wird',
        evidence: 'Wenn jemand stürzt oder plötzlich krank wird, ist sofort Hilfe da – das gibt mir ein großes Gefühl von Sicherheit.',
        evidenceSnippet: 'Wenn jemand stürzt oder plötzlich krank wird, ist sofort Hilfe da – das gibt mir ein großes Gefühl von Sicherheit.',
        distractorTrap: {
          en: 'Word-Association Trap: Option (c) grabs "vor dem Fernseher" from Helga’s quote and twists it!',
          bn: 'শব্দ-ফাঁদ: হেলগার কথায় "Fernseher" আছে দেখে অপশন (c)-তে টিভি দেখার একটি ভুল তথ্য বানানো হয়েছে!'
        },
        xrayEn: 'Immediate help if someone falls or gets sick -> "Gefühl von Sicherheit" = option (b).',
        xrayBn: 'কেউ পড়ে গেলে বা হঠাৎ অসুস্থ হলে সাথে সাথে সাহায্য পাওয়ার নিরাপত্তাবোধ -> (b)।'
      },
      {
        id: 'b1-l3-q10',
        prompt: {
          en: '10. [Text B] Wie funktioniert das Projekt „Wohnen für Hilfe“?\na) Studierende wohnen günstig bei Älteren und unterstützen sie dafür im Alltag.\nb) Ältere Menschen schenken Studierenden ein Zimmer und bekommen Geld vom Staat.\nc) Studierende renovieren kostenlos alte Häuser auf dem Land.\n(How does "Housing for Help" work? a) Students live cheaply with seniors and help in daily life. b) Seniors gift rooms and get state money. c) Students renovate old rural houses for free.)',
          bn: '১০. [Text B] „Wohnen für Hilfe“ প্রকল্পটি কীভাবে কাজ করে?\na) শিক্ষার্থীরা কম ভাড়ায় বয়স্কদের বাসায় থাকেন এবং বিনিময়ে দৈনন্দিন কাজে সাহায্য করেন।\nb) বয়স্করা শিক্ষার্থীদের ফ্রি রুম দেন এবং রাষ্ট্র থেকে টাকা পান।\nc) শিক্ষার্থীরা গ্রামের পুরনো বাড়ি বিনা খরচে মেরামত করে দেন।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'funktioniert / Wohnen für Hilfe',
        synonym: 'wohnen günstig ↔ vermietet ein freies Zimmer sehr günstig; unterstützen im Alltag ↔ hilft ... im Alltag',
        evidence: 'Ein Senior vermietet ein freies Zimmer sehr günstig an eine Studentin oder einen Studenten. Im Gegenzug hilft der junge Mensch im Alltag – zum Beispiel beim Einkaufen, im Garten, beim Kochen oder bei Problemen mit dem Computer.',
        evidenceSnippet: 'Ein Senior vermietet ein freies Zimmer sehr günstig an eine Studentin oder einen Studenten. Im Gegenzug hilft der junge Mensch im Alltag – zum Beispiel beim Einkaufen, im Garten, beim Kochen oder bei Problemen mit dem Computer.',
        distractorTrap: {
          en: 'Verify "sehr günstig" (very cheap, NOT completely free/gifted as in b).',
          bn: 'ভাড়া "খুবই কম" (sehr günstig), তবে উপহার বা সম্পূর্ণ ফ্রি নয়।'
        },
        xrayEn: 'Cheap room in exchange for everyday household/IT help = option (a).',
        xrayBn: 'স্বল্প ভাড়ায় রুমের বিনিময়ে বাজার, বাগান বা কম্পিউটারের কাজে সহায়তা -> (a)।'
      },
      {
        id: 'b1-l3-q11',
        prompt: {
          en: '11. [Text B] Welche Regel gilt für die Mithilfe der Studierenden?\na) Die Stundenzahl richtet sich nach der Größe des Zimmers.\nb) Die Studierenden müssen auch kranke Bewohner medizinisch pflegen.\nc) Man muss jeden Tag genau eine Stunde im Garten arbeiten.\n(Which rule applies to student help? a) Hours depend on room size. b) Students must provide medical care. c) Must work 1 hour daily in the garden.)',
          bn: '১১. [Text B] শিক্ষার্থীদের সাহায্যের ক্ষেত্রে কী নিয়ম প্রযোজ্য?\na) কাজের ঘণ্টা রুমের আয়তনের (বর্গমিটার) ওপর নির্ভর করে।\nb) শিক্ষার্থীদের অসুস্থ বাসিন্দাদের চিকিৎসাসেবাও দিতে হয়।\nc) প্রতিদিন বাগানে ঠিক এক ঘণ্টা কাজ করতে হয়।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Regel / Mithilfe',
        synonym: 'Größe des Zimmers ↔ Pro Quadratmeter Wohnfläche; Stundenzahl ↔ eine Stunde Hilfe im Monat',
        evidence: 'Als Faustregel gilt: Pro Quadratmeter Wohnfläche leistet der Mieter etwa eine Stunde Hilfe im Monat. Medizinische Pflege ist jedoch ausdrücklich ausgeschlossen.',
        evidenceSnippet: 'Als Faustregel gilt: Pro Quadratmeter Wohnfläche leistet der Mieter etwa eine Stunde Hilfe im Monat. Medizinische Pflege ist jedoch ausdrücklich ausgeschlossen.',
        distractorTrap: {
          en: 'Two Traps: (b) directly contradicts "Medizinische Pflege ist ausgeschlossen", and (c) twists "eine Stunde im Monat pro Quadratmeter" into "jeden Tag eine Stunde".',
          bn: 'দুটি ফাঁদ: (b) চিকিৎসাসেবা নিষিদ্ধের বিপরীত, এবং (c)-তে "মাসে প্রতি বর্গমিটারে ১ ঘণ্টা"-কে বদলে "প্রতিদিন ১ ঘণ্টা" বলা হয়েছে!'
        },
        xrayEn: '1 hour per month per square meter of living space = hours depend on room size (a).',
        xrayBn: 'প্রতি বর্গমিটার জায়গার জন্য মাসে প্রায় ১ ঘণ্টা কাজ—অর্থাৎ রুমের আকারের ওপর সময় নির্ভর করে।'
      },
      {
        id: 'b1-l3-q12',
        prompt: {
          en: '12. [Text B] Was ist laut Sabine Roth wichtig, bevor man zusammenzieht?\na) Beide Seiten müssen vorher genaue Vereinbarungen aufschreiben.\nb) Die Studierenden müssen eine Kaution für das ganze Haus zahlen.\nc) Beide Generationen müssen immer dieselben Essenszeiten haben.\n(According to Sabine Roth, what is important before moving in together? a) Write down exact agreements beforehand. b) Pay a deposit for the whole house. c) Always have the same mealtimes.)',
          bn: '১২. [Text B] সাবিনে রথের মতে, একসাথে বসবাস শুরু করার আগে কী করা জরুরি?\na) উভয় পক্ষের উচিত আগে থেকেই সুনির্দিষ্ট নিয়মকানুন লিখিতভাবে ঠিক করে নেওয়া।\nb) শিক্ষার্থীদের পুরো বাড়ির জন্য জামানত (Kaution) জমা দিতে হবে।\nc) দুই প্রজন্মের সবার খাওয়ার সময় একই হতে হবে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Sabine Roth / bevor man zusammenzieht',
        synonym: 'vorher genaue Vereinbarungen aufschreiben ↔ vor dem Einzug schriftlich festzulegen, welche Aufgaben genau gewünscht sind',
        evidence: 'Es ist sehr wichtig, vor dem Einzug schriftlich festzulegen, welche Aufgaben genau gewünscht sind und wann jeder seine Ruhe haben möchte.',
        evidenceSnippet: 'Es ist sehr wichtig, vor dem Einzug schriftlich festzulegen, welche Aufgaben genau gewünscht sind und wann jeder seine Ruhe haben möchte.',
        distractorTrap: {
          en: 'Options (b) and (c) are invented; look for "vor dem Einzug schriftlich festzulegen" (put in writing before moving in).',
          bn: 'অপশন (b) ও (c) টেক্সটে নেই; আসল উত্তর "vor dem Einzug schriftlich festzulegen" (ওঠার আগে লিখিতভাবে ঠিক করা)।'
        },
        xrayEn: 'Writing down expected tasks and quiet preferences before moving in = (a).',
        xrayBn: 'বাসায় ওঠার আগে কাজ ও বিশ্রামের সময় লিখিতভাবে নির্ধারণ করা = (a)।'
      }
    ],
    glossary: {
      einsamkeit: {
        word: 'Einsamkeit',
        meaningEn: 'loneliness',
        meaningBn: 'একাকীত্ব',
        article: 'die'
      },
      nebenkosten: {
        word: 'Nebenkosten',
        meaningEn: 'utility costs / service charges',
        meaningBn: 'আনুষঙ্গিক বিল (পানি, গ্যাস, বিদ্যুৎ ইত্যাদি)',
        pluralOrForms: 'nur Plural'
      },
      geräumige: {
        word: 'geräumige',
        meaningEn: 'spacious / roomy',
        meaningBn: 'প্রশস্ত / বড়সড়',
        pluralOrForms: 'geräumig (Grundform)'
      },
      rückzugsort: {
        word: 'Rückzugsort',
        meaningEn: 'place of retreat / private sanctuary',
        meaningBn: 'নিভৃত ব্যক্তিগত জায়গা',
        article: 'der',
        pluralOrForms: 'die Rückzugsorte'
      },
      stürzt: {
        word: 'stürzt',
        meaningEn: 'falls / stumbles',
        meaningBn: 'পড়ে যায়',
        pluralOrForms: 'stürzt, stürzte, ist gestürzt'
      },
      faustregel: {
        word: 'Faustregel',
        meaningEn: 'rule of thumb',
        meaningBn: 'সাধারণ হিসাব / মোটাদাগের নিয়ম',
        article: 'die',
        pluralOrForms: 'die Faustregeln'
      },
      wohnfläche: {
        word: 'Wohnfläche',
        meaningEn: 'living space / floor area',
        meaningBn: 'বসবাসের আয়তন',
        article: 'die',
        pluralOrForms: 'die Wohnflächen'
      },
      ausgeschlossen: {
        word: 'ausgeschlossen',
        meaningEn: 'excluded / ruled out',
        meaningBn: 'বাদ দেওয়া / নিষিদ্ধ',
        pluralOrForms: 'schließt aus, schloss aus, hat ausgeschlossen'
      },
      einzug: {
        word: 'Einzug',
        meaningEn: 'moving in',
        meaningBn: 'নতুন বাসায় ওঠা',
        article: 'der',
        pluralOrForms: 'die Einzüge'
      }
    }
  },

  // =========================================================================
  // TEIL 3: 7 Situationen & 10 Anzeigen — Fragen 13 bis 19
  // =========================================================================
  {
    id: 'b1-l3-teil3',
    part: 3,
    level: 'B1',
    title: 'B1 Lektion 03 · Teil 3: Wohnungssuche, Umzug & Mietrecht (Situationen 13–19 & Anzeigen a–j)',
    titleBn: 'B1 লেসন ০৩ · অংশ ৩: বাসা খোঁজা, বাসা বদল ও ভাড়াটিয়া পরামর্শ (১৩–১৯ ও বিজ্ঞাপন a–j)',
    instruction: {
      en: 'Teil 3: Read situations 13–19 and advertisements a–j. Choose the matching ad letter (a–j), or "0" if no advertisement fits.',
      bn: 'Teil 3: ১৩ থেকে ১৯ নম্বর পরিস্থিতি এবং a থেকে j বিজ্ঞাপনগুলো পড়ুন। সঠিক বিজ্ঞাপনের অক্ষর (a–j) অথবা কোনোটি না মিললে "0" বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 3 Trick: Check crucial housing details carefully—buy vs. rent ("Kauf" vs. "Miete"), elevator/accessibility ("barrierefrei mit Aufzug" vs. "4. OG ohne Aufzug"), and city names! A missing elevator or wrong city makes an ad invalid.',
      bn: 'গ্যেটে B1 Teil 3 ট্রিক: বাসা কেনা নাকি ভাড়া ("Kauf" বনাম "Miete"), লিফট আছে কি না ("mit Aufzug" বনাম "ohne Aufzug") এবং শহরের নাম ভালোভাবে মিলিয়ে নিন। একটি শর্ত না মিললেও বিজ্ঞাপনটি বাদ দিন!'
    },
    passage: `--- ANZEIGEN (a bis j) ---

[a] Helle 3-Zimmer-Mietwohnung in Bonn-Beuel
Schöne Altbauwohnung (82 qm) mit Balkon und Einbauküche. 4. Etage ohne Aufzug. Kaltmiete: 980 Euro + Nebenkosten. Nur zur Miete, kein Verkauf.

[b] Mieterbund Aktiv – Hilfe bei Ärger mit dem Vermieter
Die Nebenkostenabrechnung ist plötzlich viel zu hoch, oder es gibt Schimmel in der Wohnung? Unsere Fachanwälte prüfen Ihre Verträge und beraten Mieter kostengünstig zu allen Mietrechtsfragen.

[c] Baufinanzierung leicht gemacht
Sie träumen vom eigenen Haus? Unsere Bankberater vergleichen über 300 Kredite und finden für junge Familien den passenden Zinssatz für den Immobilienkauf.

[d] WG-Zimmer in Köln-Ehrenfeld ab 1. Oktober frei
Wir (2 Studenten) vermieten ein komplett möbliertes 16-qm-Zimmer in ruhiger Seitenstraße. Schnelles Glasfaser-WLAN und Waschmaschine sind im Preis enthalten. Warmmiete: 520 Euro.

[e] WG-Markt24 – Kostenlos Inserieren & Mitbewohner finden
Du gründest eine neue WG oder suchst Ersatz für ein freies Zimmer? Auf unserem Portal kannst du völlig gratis eine Anzeige aufgeben und gezielt nach Berufstätigen, Studierenden oder einer reinen Frauen-WG filtern.

[f] Großes Bauernhaus auf dem Land (Eifel) zu verkaufen
Historisches Haus mit riesigem Garten, ca. 45 km außerhalb von Bonn. Stark renovierungsbedürftig. Kaufpreis: 290.000 Euro.

[g] Umzugs-Profi Berlin – Stressfrei ins neue Zuhause
Wir übernehmen Ihren kompletten Umzug innerhalb Berlins oder deutschlandweit: Kartons sicher einpacken, Möbel abbauen, transportieren und in der neuen Wohnung wieder fachgerecht aufbauen. Festpreisgarantie!

[h] Hausmeister-Service Nord – Pflege für Gewerbeimmobilien
Wir reinigen Treppenhäuser, mähen Rasenflächen und übernehmen den Winterdienst für Bürogebäude und große Wohnanlagen.

[i] Wohnen auf Zeit in Hamburg – Flexibel & Möbliert
Sie machen ein Praktikum oder arbeiten für einige Monate an einem Projekt in Hamburg? Mieten Sie unsere modernen 1-Zimmer-Apartments flexibel für 1 bis 6 Monate. Keine lange Kündigungsfrist!

[j] Möbel-Taxi & Kleintransporte (inkl. Fahrer)
Kein eigenes Auto für den Einkauf im Möbelhaus oder kleine Transporte? Mieten Sie unseren Transporter inklusive Fahrer ganz einfach stundenweise – auch samstags zu günstigen Preisen!`,
    questions: [
      {
        id: 'b1-l3-q13',
        prompt: {
          en: '13. Felix zieht zum Studieren nach Köln und sucht ein möbliertes WG-Zimmer mit schnellem Internet für maximal 550 Euro warm. (Felix is moving to Cologne to study and wants a furnished WG room with fast internet for max 550 € all-inclusive.)',
          bn: '১৩. ফেলিক্স পড়াশোনার জন্য কোলনে যাচ্ছেন এবং সর্বোচ্চ ৫৫০ ইউরো ওয়ার্ম-ভাড়ায় দ্রুতগতির ইন্টারনেটসহ একটি ফার্নিশড শেয়ার্ড রুম খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'd',
        keyword: 'Köln / möbliert / schnelles Internet / max. 550 Euro warm',
        synonym: 'schnelles Internet ↔ Glasfaser-WLAN; max. 550 Euro warm ↔ Warmmiete: 520 Euro',
        evidence: 'Wir (2 Studenten) vermieten ein komplett möbliertes 16-qm-Zimmer in ruhiger Seitenstraße. Schnelles Glasfaser-WLAN und Waschmaschine sind im Preis enthalten. Warmmiete: 520 Euro.',
        evidenceSnippet: 'Wir (2 Studenten) vermieten ein komplett möbliertes 16-qm-Zimmer in ruhiger Seitenstraße. Schnelles Glasfaser-WLAN und Waschmaschine sind im Preis enthalten. Warmmiete: 520 Euro.',
        distractorTrap: {
          en: 'Check all numbers and city: Cologne + furnished + fiber WiFi + 520 € (<= 550 €) -> [d].',
          bn: 'শহর (Köln), ফার্নিশড, দ্রুত ইন্টারনেট এবং ৫২০ ইউরো (<= ৫৫০)—সব শর্তই [d]-তে মিলেছে।'
        },
        xrayEn: 'City, budget (520 <= 550 € warm), furniture, and fast internet all match [d].',
        xrayBn: 'কোলনে ৫২০ ইউরোতে ফার্নিশড রুম ও ফাইবার ইন্টারনেট—সবই বিজ্ঞাপন [d]-তে রয়েছে।'
      },
      {
        id: 'b1-l3-q14',
        prompt: {
          en: '14. Familie Yilmaz zieht innerhalb von Berlin um und sucht eine Firma, die alles einpackt, transportiert und die Möbel in der neuen Wohnung aufbaut. (The Yilmaz family is moving within Berlin and wants a company to pack, transport, and assemble furniture.)',
          bn: '১৪. ইলমাজ পরিবার বার্লিনের ভেতরেই বাসা বদল করছে এবং এমন একটি কোম্পানি খুঁজছে যারা সবকিছু প্যাক করবে, পরিবহন করবে ও নতুন বাসায় আসবাবপত্র সেট করে দেবে।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'g',
        keyword: 'Berlin / einpackt / transportiert / aufbaut',
        synonym: 'Firma für Umzug ↔ Umzugs-Profi Berlin; aufbaut ↔ wieder fachgerecht aufbauen',
        evidence: 'Wir übernehmen Ihren kompletten Umzug innerhalb Berlins oder deutschlandweit: Kartons sicher einpacken, Möbel abbauen, transportieren und in der neuen Wohnung wieder fachgerecht aufbauen.',
        evidenceSnippet: 'Wir übernehmen Ihren kompletten Umzug innerhalb Berlins oder deutschlandweit: Kartons sicher einpacken, Möbel abbauen, transportieren und in der neuen Wohnung wieder fachgerecht aufbauen.',
        distractorTrap: {
          en: 'Do not pick [j] (just a van + driver for small transports, no packing/assembly service).',
          bn: '[j] হলো শুধু গাড়ি ও ড্রাইভার ভাড়ার সার্ভিস; প্যাকিং ও আসবাব সেটআপসহ পূর্ণাঙ্গ মুভিং সার্ভিস আছে [g]-তে।'
        },
        xrayEn: 'Full-service move in Berlin (packing + transport + furniture assembly) = Ad [g].',
        xrayBn: 'বার্লিনের ভেতরে প্যাকিং, পরিবহন ও আসবাবপত্র সেট করার পূর্ণাঙ্গ সেবা রয়েছে [g]-তে।'
      },
      {
        id: 'b1-l3-q15',
        prompt: {
          en: '15. Katja hat Streit mit ihrem Vermieter wegen einer extrem hohen Nebenkostenabrechnung und sucht eine günstige rechtliche Beratung. (Katja has a dispute with her landlord over a huge utility bill and seeks affordable legal advice.)',
          bn: '১৫. অতিরিক্ত ইউটিলিটি বিলের কারণে কাটিয়ার তাঁর বাড়িওয়ালার সাথে ঝামেলা হয়েছে এবং তিনি কম খরচে আইনি পরামর্শ খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'b',
        keyword: 'Vermieter / Nebenkostenabrechnung / rechtliche Beratung',
        synonym: 'rechtliche Beratung ↔ Fachanwälte ... beraten Mieter kostengünstig zu allen Mietrechtsfragen',
        evidence: 'Die Nebenkostenabrechnung ist plötzlich viel zu hoch, oder es gibt Schimmel in der Wohnung? Unsere Fachanwälte prüfen Ihre Verträge und beraten Mieter kostengünstig zu allen Mietrechtsfragen.',
        evidenceSnippet: 'Die Nebenkostenabrechnung ist plötzlich viel zu hoch, oder es gibt Schimmel in der Wohnung? Unsere Fachanwälte prüfen Ihre Verträge und beraten Mieter kostengünstig zu allen Mietrechtsfragen.',
        distractorTrap: {
          en: 'Direct hit: tenancy law lawyers + utility bill dispute + low cost = [b].',
          bn: 'বাড়িওয়ালার সাথে বিলের ঝামেলা ও স্বল্প খরচে আইনজীবীর পরামর্শ—সবই সরাসরি [b]-তে আছে।'
        },
        xrayEn: 'Landlord dispute over utility bills + affordable legal advice = Ad [b].',
        xrayBn: 'অতিরিক্ত নেবেনকস্টেন বিল ও সাশ্রয়ী আইনি পরামর্শ সরাসরি বিজ্ঞাপন [b]-তে রয়েছে।'
      },
      {
        id: 'b1-l3-q16',
        prompt: {
          en: '16. Das Ehepaar Hoffmann (beide über 70) sucht eine barrierefreie 3-Zimmer-Wohnung mit Aufzug im Zentrum von Bonn zum Kaufen. (The Hoffmanns, over 70, want to buy a barrier-free 3-room flat with an elevator in central Bonn.)',
          bn: '১৬. হফমান দম্পতি (উভয়ের বয়স ৭০-এর বেশি) বন শহরের কেন্দ্রে লিফটসহ বাধা-মুক্ত (barrierefrei) ৩ রুমের একটি ফ্ল্যাট কিনতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: '0',
        keyword: 'mit Aufzug / Zentrum von Bonn / zum Kaufen',
        synonym: 'mit Aufzug & Kaufen (contradicted) ↔ 4. Etage ohne Aufzug. Nur zur Miete, kein Verkauf.',
        evidence: '4. Etage ohne Aufzug. Kaltmiete: 980 Euro + Nebenkosten. Nur zur Miete, kein Verkauf.',
        evidenceSnippet: '4. Etage ohne Aufzug. Kaltmiete: 980 Euro + Nebenkosten. Nur zur Miete, kein Verkauf.',
        distractorTrap: {
          en: 'Double "0" Trap: Ad [a] has "3-Zimmer-Wohnung in Bonn", tempting you—but it has NO elevator ("ohne Aufzug") and is NOT for sale ("kein Verkauf")! Ad [f] is a dilapidated farmhouse 45 km outside Bonn.',
          bn: 'দ্বিমুখী "0" ফাঁদ: বিজ্ঞাপন [a]-তে বনে ৩ রুমের ফ্ল্যাট থাকলেও লিফট নেই ("ohne Aufzug") এবং বিক্রি হবে না ("kein Verkauf")! আর [f] শহরের ৪৫ কিমি বাইরের পুরনো খামারবাড়ি। তাই উত্তর "0"!'
        },
        xrayEn: 'Neither [a] (rental, 4th floor no lift) nor [f] (rural farmhouse needing renovation) fits -> 0.',
        xrayBn: 'লিফটসহ কেনার উপযোগী কোনো ফ্ল্যাটের বিজ্ঞাপন নেই -> উত্তর "0"।'
      },
      {
        id: 'b1-l3-q17',
        prompt: {
          en: '17. Lukas macht ein dreimonatiges Praktikum in Hamburg und sucht für diese kurze Zeit eine kleine möblierte Wohnung ohne lange Vertragsbindung. (Lukas is doing a 3-month internship in Hamburg and wants a short-term furnished flat without long commitment.)',
          bn: '১৭. লুকাস হামবুর্গে তিন মাসের একটি ইন্টার্নশিপ করছেন এবং এই অল্প সময়ের জন্য দীর্ঘ চুক্তির ঝামেলা ছাড়া একটি ছোট ফার্নিশড বাসা খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'i',
        keyword: 'dreimonatiges Praktikum / Hamburg / kurze Zeit / ohne lange Bindung',
        synonym: 'kurze Zeit ↔ Wohnen auf Zeit / 1 bis 6 Monate; ohne lange Bindung ↔ Keine lange Kündigungsfrist',
        evidence: 'Sie machen ein Praktikum oder arbeiten für einige Monate an einem Projekt in Hamburg? Mieten Sie unsere modernen 1-Zimmer-Apartments flexibel für 1 bis 6 Monate. Keine lange Kündigungsfrist!',
        evidenceSnippet: 'Sie machen ein Praktikum oder arbeiten für einige Monate an einem Projekt in Hamburg? Mieten Sie unsere modernen 1-Zimmer-Apartments flexibel für 1 bis 6 Monate. Keine lange Kündigungsfrist!',
        distractorTrap: {
          en: 'Verify city (Hamburg) and duration (3 months fits 1–6 months)—Ad [i] matches word for word.',
          bn: 'শহর (Hamburg) ও সময়কাল (৩ মাস, যা ১–৬ মাসের মধ্যে পড়ে)—দুটিই [i]-তে হুবহু মিলে যায়।'
        },
        xrayEn: 'Internship in Hamburg + 1–6 month flexible furnished apartment + no long notice period = [i].',
        xrayBn: 'হামবুর্গে ১–৬ মাসের ফার্নিশড অ্যাপার্টমেন্ট ও দীর্ঘ নোটিশ পিরিয়ড না থাকা -> [i]।'
      },
      {
        id: 'b1-l3-q18',
        prompt: {
          en: '18. Amira gründet eine neue Frauen-WG und möchte kostenlos im Internet eine Anzeige aufgeben, um passende Mitbewohnerinnen zu finden. (Amira is founding a women-only WG and wants to post a free online ad to find roommates.)',
          bn: '১৮. আমিরা নারীদের জন্য একটি নতুন শেয়ার্ড ফ্ল্যাট (Frauen-WG) তৈরি করছেন এবং উপযুক্ত রুমমেট খুঁজতে ইন্টারনেটে বিনামূল্যে বিজ্ঞাপন দিতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'e',
        keyword: 'Frauen-WG / kostenlos / Anzeige aufgeben',
        synonym: 'kostenlos Anzeige aufgeben ↔ völlig gratis eine Anzeige aufgeben',
        evidence: 'Du gründest eine neue WG oder suchst Ersatz für ein freies Zimmer? Auf unserem Portal kannst du völlig gratis eine Anzeige aufgeben und gezielt nach Berufstätigen, Studierenden oder einer reinen Frauen-WG filtern.',
        evidenceSnippet: 'Du gründest eine neue WG oder suchst Ersatz für ein freies Zimmer? Auf unserem Portal kannst du völlig gratis eine Anzeige aufgeben und gezielt nach Berufstätigen, Studierenden oder einer reinen Frauen-WG filtern.',
        distractorTrap: {
          en: 'Ad [d] is an existing room offer in Cologne; Amira wants a portal to POST an ad for free -> [e].',
          bn: 'বিজ্ঞাপন [d] একটি রুমের বিজ্ঞাপন, কিন্তু আমিরা নিজেই ফ্রি বিজ্ঞাপন পোস্ট করার পোর্টাল খুঁজছেন -> [e]।'
        },
        xrayEn: 'Founding a WG + free ad posting + filter for women-only WG = Ad [e].',
        xrayBn: 'নতুন ফ্ল্যাটের জন্য ফ্রি বিজ্ঞাপন দেওয়া এবং Frauen-WG ফিল্টার—সবই [e]-তে রয়েছে।'
      },
      {
        id: 'b1-l3-q19',
        prompt: {
          en: '19. Martin hat neue Schränke gekauft, besitzt aber kein Auto und möchte am Samstag günstig einen Transporter samt Fahrer für wenige Stunden mieten. (Martin bought new cabinets, owns no car, and wants to rent a van with driver cheaply for a few hours on Saturday.)',
          bn: '১৯. মার্টিন নতুন আলমারি কিনেছেন, কিন্তু তাঁর গাড়ি নেই; তাই তিনি শনিবার কয়েক ঘণ্টার জন্য কম খরচে ড্রাইভারসহ একটি ভ্যান ভাড়া নিতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'j',
        keyword: 'Transporter samt Fahrer / stundenweise / samstags',
        synonym: 'kein Auto ↔ Kein eigenes Auto; für wenige Stunden ↔ stundenweise',
        evidence: 'Kein eigenes Auto für den Einkauf im Möbelhaus oder kleine Transporte? Mieten Sie unseren Transporter inklusive Fahrer ganz einfach stundenweise – auch samstags zu günstigen Preisen!',
        evidenceSnippet: 'Kein eigenes Auto für den Einkauf im Möbelhaus oder kleine Transporte? Mieten Sie unseren Transporter inklusive Fahrer ganz einfach stundenweise – auch samstags zu günstigen Preisen!',
        distractorTrap: {
          en: 'Compare [g] (complete household move with packing) vs. [j] (hourly van + driver on Saturdays for furniture shopping).',
          bn: '[g] হলো পূর্ণাঙ্গ বাসা বদলের সার্ভিস, আর [j] হলো শনিবারে ঘণ্টাভিত্তিক ড্রাইভারসহ ভ্যান ভাড়া।'
        },
        xrayEn: 'Hourly van + driver on Saturdays for furniture transport = Ad [j].',
        xrayBn: 'শনিবারে কম খরচে ঘণ্টাভিত্তিক ড্রাইভারসহ ট্রান্সপোর্টার ভাড়া -> [j]।'
      }
    ],
    glossary: {
      altbauwohnung: {
        word: 'Altbauwohnung',
        meaningEn: 'apartment in an old/pre-war building',
        meaningBn: 'পুরনো ঐতিহ্যবাহী ভবনের ফ্ল্যাট',
        article: 'die',
        pluralOrForms: 'die Altbauwohnungen'
      },
      kaltmiete: {
        word: 'Kaltmiete',
        meaningEn: 'base rent (excluding utilities)',
        meaningBn: 'মূল বাসাভাড়া (বিল ছাড়া)',
        article: 'die',
        pluralOrForms: 'die Kaltmieten'
      },
      schimmel: {
        word: 'Schimmel',
        meaningEn: 'mold / mildew',
        meaningBn: 'ছত্রাক / স্যাঁতসেঁতে দাগ',
        article: 'der'
      },
      mietrecht: {
        word: 'Mietrechtsfragen',
        meaningEn: 'tenancy law questions',
        meaningBn: 'বাড়িভাড়া আইন সংক্রান্ত প্রশ্ন',
        pluralOrForms: 'die Mietrechtsfrage (Sg.)'
      },
      warmmiete: {
        word: 'Warmmiete',
        meaningEn: 'total rent (including heating/utilities)',
        meaningBn: 'সব বিলসহ মোট বাসাভাড়া',
        article: 'die',
        pluralOrForms: 'die Warmmieten'
      },
      inserieren: {
        word: 'Inserieren',
        meaningEn: 'to place an advertisement',
        meaningBn: 'বিজ্ঞাপন দেওয়া',
        pluralOrForms: 'inseriert, inserierte, hat inseriert'
      },
      renovierungsbedürftig: {
        word: 'renovierungsbedürftig',
        meaningEn: 'in need of renovation',
        meaningBn: 'মেরামতের প্রয়োজন এমন'
      },
      kündigungsfrist: {
        word: 'Kündigungsfrist',
        meaningEn: 'notice period (for cancellation)',
        meaningBn: 'চুক্তি বাতিলের পূর্ব-নোটিশের সময়সীমা',
        article: 'die',
        pluralOrForms: 'die Kündigungsfristen'
      },
      stundenweise: {
        word: 'stundenweise',
        meaningEn: 'by the hour / hourly',
        meaningBn: 'ঘণ্টাভিত্তিক'
      }
    }
  },

  // =========================================================================
  // TEIL 4: 7 Leserbriefe (Meinungen) — Fragen 20 bis 26
  // =========================================================================
  {
    id: 'b1-l3-teil4',
    part: 4,
    level: 'B1',
    title: 'B1 Lektion 03 · Teil 4: Leserbriefe – „Soll der Staat die Mieten durch einen Mietendeckel begrenzen?“',
    titleBn: 'B1 লেসন ০৩ · অংশ ৪: পাঠকের মতামত – „বড় শহরে সরকার কি কঠোরভাবে বাসাভাড়া সীমিত (Mietendeckel) করবে?“',
    instruction: {
      en: 'Teil 4: Read the 7 reader letters (20–26) and decide whether each person is in favor of a state rent cap (Ja) or against it (Nein).',
      bn: 'Teil 4: ৭ জন পাঠকের মতামত (২০–২৬) পড়ুন এবং প্রতিটি পাঠক সরকারি বাসাভাড়া সীমা (Mietendeckel)-এর পক্ষে (Ja) নাকি বিপক্ষে (Nein) তা নির্ধারণ করুন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 4 Trick: Everyone agrees that high rents are a problem—even people who say "Nein" to a rent cap! Look closely at their SOLUTION: if they favor building more homes instead of capping rents, their answer to the *rent cap* question is "Nein".',
      bn: 'গ্যেটে B1 Teil 4 ট্রিক: বাসাভাড়া বেশি—এটি সবাই স্বীকার করে, এমনকি যারা "Nein" বলে তারাও! তাই সমাধানের দিকে নজর দিন: কেউ যদি ভাড়া সীমিত করার বদলে বেশি বাড়ি তৈরির পরামর্শ দেয়, তবে সে মূল প্রস্তাবের বিপক্ষে (Nein)।'
    },
    passage: `Debatte der Woche: „Sollte der Staat die Mieten in Großstädten durch einen strengen Mietendeckel begrenzen?“

[20] Sandra, 33, Krankenpflegerin:
In meiner Klinik suchen wir dringend Personal, aber viele Pflegekräfte lehnen Stellen ab, weil sie sich keine Wohnung mehr leisten können. Eine Stadt funktioniert nicht ohne Busfahrer, Erzieher oder Krankenschwestern. Wohnen ist ein Grundrecht und darf kein Luxusgut sein. Deshalb brauchen wir endlich gesetzliche Obergrenzen für Mieten!

[21] Christian, 48, Architekt:
Natürlich sind die Mieten in München oder Frankfurt zu hoch, aber ein strenger Mietendeckel verschlimmert das Problem auf Dauer nur. Wenn Vermieter kein Geld mehr verdienen, investieren Bauunternehmen nicht mehr in neue Häuser und es entstehen noch weniger Wohnungen. Am Ende finden Suchende erst recht nichts mehr.

[22] Yusuf, 27, Logistiker:
Bei jedem Mieterwechsel in unserem Haus steigt die Miete um zwanzig oder dreißig Prozent. Ohne klare Regeln vom Staat nutzen manche Eigentümer die Wohnungsnot schamlos aus. Normale Familien brauchen sofort Schutz vor solchen Preissprüngen – darum befürworte ich einen Mietendeckel ausdrücklich.

[23] Birgit, 61, Stadtplanerin:
Ein Preisstopp baut keine einzige neue Wohnung! Statt die Mieten künstlich einzufrieren, sollten die Städte lieber schneller Baugenehmigungen erteilen und viel mehr günstigen sozialen Wohnungsbau fördern. Nur wenn es insgesamt deutlich mehr Wohnraum gibt, sinken die Preise auf natürliche Weise.

[24] Paul, 36, Lehrer:
Ökonomen warnen zwar manchmal, dass durch Obergrenzen etwas weniger gebaut wird. Trotzdem darf man die Menschen, die jetzt in der Stadt leben, nicht im Stich lassen. Wer zehn Jahre im selben Viertel wohnt, sollte nicht wegen extrem hoher Mieten vertrieben werden. Ein Mietendeckel ist als Schutzmaßnahme unbedingt nötig.

[25] Annette, 53, Hausbesitzerin:
Ich vermiete eine kleine Zweizimmerwohnung für meine Altersvorsorge. In den letzten Jahren sind die Kosten für Handwerker, Heizung und Reparaturen massiv gestiegen. Wenn der Staat nun die Mieten starr deckelt, kann ich dringende Sanierungen am Haus nicht mehr bezahlen. Das wäre für private Kleinvermieter absolut unfair.

[26] Timo, 24, Auszubildender:
Viele meiner Freunde geben fast die Hälfte ihres Einkommens allein für ein kleines Zimmer aus. So bleibt kaum etwas zum Leben oder Sparen übrig. Meiner Meinung nach führt kein Weg an strengen Mietobergrenzen vorbei, damit unsere Großstädte für alle Generationen bezahlbar bleiben.`,
    questions: [
      {
        id: 'b1-l3-q20',
        prompt: {
          en: '20. Ist Sandra für einen strengen Mietendeckel? (Is Sandra in favor of a strict rent cap?)',
          bn: '২০. সান্ড্রা কি কঠোর বাসাভাড়া সীমার (Mietendeckel) পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'Grundrecht / gesetzliche Obergrenzen',
        synonym: 'Ja ↔ brauchen wir endlich gesetzliche Obergrenzen für Mieten!',
        evidence: 'Wohnen ist ein Grundrecht und darf kein Luxusgut sein. Deshalb brauchen wir endlich gesetzliche Obergrenzen für Mieten!',
        evidenceSnippet: 'Wohnen ist ein Grundrecht und darf kein Luxusgut sein. Deshalb brauchen wir endlich gesetzliche Obergrenzen für Mieten!',
        distractorTrap: {
          en: '"Obergrenzen für Mieten" is a direct synonym for "Mietendeckel".',
          bn: '"Obergrenzen für Mieten" (ভাড়ার সর্বোচ্চ সীমা) সরাসরি "Mietendeckel"-এর সমার্থক।'
        },
        xrayEn: 'Calls housing a basic right and demands legal upper limits for rents -> Ja.',
        xrayBn: 'বাসস্থানকে মৌলিক অধিকার বলে তিনি আইনি ভাড়ার সীমা দাবি করেছেন -> Ja।'
      },
      {
        id: 'b1-l3-q21',
        prompt: {
          en: '21. Ist Christian für einen strengen Mietendeckel? (Is Christian in favor of a strict rent cap?)',
          bn: '২১. ক্রিশ্চিয়ান কি কঠোর বাসাভাড়া সীমার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'aber / verschlimmert das Problem',
        synonym: 'Nein ↔ ein strenger Mietendeckel verschlimmert das Problem auf Dauer nur',
        evidence: 'Natürlich sind die Mieten in München oder Frankfurt zu hoch, aber ein strenger Mietendeckel verschlimmert das Problem auf Dauer nur.',
        evidenceSnippet: 'Natürlich sind die Mieten in München oder Frankfurt zu hoch, aber ein strenger Mietendeckel verschlimmert das Problem auf Dauer nur.',
        distractorTrap: {
          en: 'Don’t get fooled by "Natürlich sind die Mieten ... zu hoch"—right after "aber", he explains why a rent cap makes things worse!',
          bn: '"অবশ্যই ভাড়া অনেক বেশি"—এটি পড়ে বিভ্রান্ত হবেন না; "aber"-এর পরেই তিনি বলেছেন ভাড়ার সীমা সমস্যাকে আরও বাড়াবে!'
        },
        xrayEn: 'Acknowledges high rents, then argues a rent cap reduces new construction -> Nein.',
        xrayBn: 'উচ্চ ভাড়ার কথা স্বীকার করলেও তিনি মনে করেন ভাড়া বেঁধে দিলে নতুন বাড়ি নির্মাণ কমে যাবে -> Nein।'
      },
      {
        id: 'b1-l3-q22',
        prompt: {
          en: '22. Ist Yusuf für einen strengen Mietendeckel? (Is Yusuf in favor of a strict rent cap?)',
          bn: '২২. ইউসুফ কি কঠোর বাসাভাড়া সীমার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'befürworte / ausdrücklich',
        synonym: 'Ja ↔ befürworte ich einen Mietendeckel ausdrücklich',
        evidence: 'Normale Familien brauchen sofort Schutz vor solchen Preissprüngen – darum befürworte ich einen Mietendeckel ausdrücklich.',
        evidenceSnippet: 'Normale Familien brauchen sofort Schutz vor solchen Preissprüngen – darum befürworte ich einen Mietendeckel ausdrücklich.',
        distractorTrap: {
          en: 'Vocabulary Check: "befürworten" means "to support / advocate for".',
          bn: 'শব্দের অর্থ: "befürworten" মানে হলো জোরালোভাবে সমর্থন করা।'
        },
        xrayEn: 'Explicitly supports a rent cap ("befürworte ... ausdrücklich") to protect families.',
        xrayBn: 'সাধারণ পরিবারগুলোকে সুরক্ষা দিতে তিনি স্পষ্টভাবে সমর্থন (befürworte) জানিয়েছেন -> Ja।'
      },
      {
        id: 'b1-l3-q23',
        prompt: {
          en: '23. Ist Birgit für einen strengen Mietendeckel? (Is Birgit in favor of a strict rent cap?)',
          bn: '২৩. বিরগিট কি কঠোর বাসাভাড়া সীমার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'Statt / baut keine neue Wohnung',
        synonym: 'Nein ↔ Statt die Mieten künstlich einzufrieren, sollten die Städte...',
        evidence: 'Ein Preisstopp baut keine einzige neue Wohnung! Statt die Mieten künstlich einzufrieren, sollten die Städte lieber schneller Baugenehmigungen erteilen und viel mehr günstigen sozialen Wohnungsbau fördern.',
        evidenceSnippet: 'Ein Preisstopp baut keine einzige neue Wohnung! Statt die Mieten künstlich einzufrieren, sollten die Städte lieber schneller Baugenehmigungen erteilen und viel mehr günstigen sozialen Wohnungsbau fördern.',
        distractorTrap: {
          en: 'Alternative-Solution Trap: She wants cheaper rents ("günstigen sozialen Wohnungsbau"), but rejects freezing/capping rents ("Statt ... einzufrieren").',
          bn: 'বিকল্প সমাধানের ফাঁদ: তিনি সস্তা আবাসন চান, তবে "Statt die Mieten einzufrieren" বলে ভাড়া সীমিত করার বিপক্ষে মত দিয়েছেন!'
        },
        xrayEn: 'Rejects a price freeze ("Preisstopp") in favor of building more social housing -> Nein.',
        xrayBn: 'ভাড়া আটকে রাখার বদলে দ্রুত নতুন ও সামাজিক আবাসন নির্মাণের কথা বলেছেন -> Nein।'
      },
      {
        id: 'b1-l3-q24',
        prompt: {
          en: '24. Ist Paul für einen strengen Mietendeckel? (Is Paul in favor of a strict rent cap?)',
          bn: '২৪. পল কি কঠোর বাসাভাড়া সীমার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'Trotzdem / unbedingt nötig',
        synonym: 'Ja ↔ Ein Mietendeckel ist als Schutzmaßnahme unbedingt nötig',
        evidence: 'Ein Mietendeckel ist als Schutzmaßnahme unbedingt nötig.',
        evidenceSnippet: 'Ein Mietendeckel ist als Schutzmaßnahme unbedingt nötig.',
        distractorTrap: {
          en: 'Reverse Concession Trap: He mentions economists’ warnings in sentence 1 ("zwar"), then overrides them with "Trotzdem" to endorse the rent cap!',
          bn: 'উল্টো ফাঁদ: প্রথম বাক্যে অর্থনীতিবিদদের সতর্কতার কথা বললেও "Trotzdem" দিয়ে তিনি সেটিকে নাকচ করে ভাড়ার সীমাকে অপরিহার্য বলেছেন!'
        },
        xrayEn: 'Despite economic warnings, concludes a rent cap is "unbedingt nötig" -> Ja.',
        xrayBn: 'সতর্কতা সত্ত্বেও তিনি একে সুরক্ষামূলক ব্যবস্থা হিসেবে অবশ্যই প্রয়োজনীয় (unbedingt nötig) বলেছেন -> Ja।'
      },
      {
        id: 'b1-l3-q25',
        prompt: {
          en: '25. Ist Annette für einen strengen Mietendeckel? (Is Annette in favor of a strict rent cap?)',
          bn: '২৫. অ্যানেট কি কঠোর বাসাভাড়া সীমার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'absolut unfair / Sanierungen nicht bezahlen',
        synonym: 'Nein ↔ wäre für private Kleinvermieter absolut unfair',
        evidence: 'Wenn der Staat nun die Mieten starr deckelt, kann ich dringende Sanierungen am Haus nicht mehr bezahlen. Das wäre für private Kleinvermieter absolut unfair.',
        evidenceSnippet: 'Wenn der Staat nun die Mieten starr deckelt, kann ich dringende Sanierungen am Haus nicht mehr bezahlen. Das wäre für private Kleinvermieter absolut unfair.',
        distractorTrap: {
          en: 'Clear opposition from a small private landlord’s perspective.',
          bn: 'একজন ছোট বাড়িওয়ালার দৃষ্টিকোণ থেকে তিনি একে অন্যায্য বলেছেন -> Nein।'
        },
        xrayEn: 'Calls a rigid cap unfair to small landlords with rising repair costs -> Nein.',
        xrayBn: 'মেরামতের খরচ বাড়ায় কঠোর ভাড়ার সীমাকে তিনি ছোট বাড়িওয়ালাদের জন্য অন্যায্য মনে করেন -> Nein।'
      },
      {
        id: 'b1-l3-q26',
        prompt: {
          en: '26. Ist Timo für einen strengen Mietendeckel? (Is Timo in favor of a strict rent cap?)',
          bn: '২৬. টিমো কি কঠোর বাসাভাড়া সীমার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'führt kein Weg ... vorbei',
        synonym: 'Ja ↔ führt kein Weg an strengen Mietobergrenzen vorbei',
        evidence: 'Meiner Meinung nach führt kein Weg an strengen Mietobergrenzen vorbei, damit unsere Großstädte für alle Generationen bezahlbar bleiben.',
        evidenceSnippet: 'Meiner Meinung nach führt kein Weg an strengen Mietobergrenzen vorbei, damit unsere Großstädte für alle Generationen bezahlbar bleiben.',
        distractorTrap: {
          en: 'Idiom Check: "Es führt kein Weg daran vorbei" means "There is no way around it / It is unavoidable" -> strong YES!',
          bn: 'বাগধারা চিনুন: "führt kein Weg daran vorbei" মানে "এটি ছাড়া আর কোনো উপায় নেই" — অর্থাৎ জোরালো হ্যাঁ (Ja)!'
        },
        xrayEn: 'Idiom "kein Weg daran vorbei" signals strict rent caps are unavoidable -> Ja.',
        xrayBn: '"kein Weg daran vorbei" মানে কঠোর ভাড়ার সীমা অপরিহার্য -> Ja।'
      }
    ],
    glossary: {
      grundrecht: {
        word: 'Grundrecht',
        meaningEn: 'fundamental / basic right',
        meaningBn: 'মৌলিক অধিকার',
        article: 'das',
        pluralOrForms: 'die Grundrechte'
      },
      luxusgut: {
        word: 'Luxusgut',
        meaningEn: 'luxury item / good',
        meaningBn: 'বিলাসবহুল পণ্য',
        article: 'das',
        pluralOrForms: 'die Luxusgüter'
      },
      obergrenzen: {
        word: 'Obergrenzen',
        meaningEn: 'upper limits / caps',
        meaningBn: 'সর্বোচ্চ সীমা',
        pluralOrForms: 'die Obergrenze (Sg.)'
      },
      wohnungsnot: {
        word: 'Wohnungsnot',
        meaningEn: 'housing shortage',
        meaningBn: 'আবাসন সংকট',
        article: 'die'
      },
      befürworte: {
        word: 'befürworte',
        meaningEn: 'support / advocate (1st person sg.)',
        meaningBn: 'সমর্থন করি',
        pluralOrForms: 'befürwortet, befürwortete, hat befürwortet'
      },
      baugenehmigungen: {
        word: 'Baugenehmigungen',
        meaningEn: 'building permits',
        meaningBn: 'ভবন নির্মাণের অনুমতিপত্র',
        pluralOrForms: 'die Baugenehmigung (Sg.)'
      },
      vertrieben: {
        word: 'vertrieben',
        meaningEn: 'driven out / displaced',
        meaningBn: 'বিতাড়িত / উচ্ছেদ হওয়া',
        pluralOrForms: 'vertreibt, vertrieb, hat vertrieben'
      },
      altersvorsorge: {
        word: 'Altersvorsorge',
        meaningEn: 'retirement provision / old-age security',
        meaningBn: 'বার্ধক্যকালীন আর্থিক নিরাপত্তা',
        article: 'die'
      },
      sanierungen: {
        word: 'Sanierungen',
        meaningEn: 'renovations / refurbishments',
        meaningBn: 'সংস্কার / মেরামত কাজ',
        pluralOrForms: 'die Sanierung (Sg.)'
      }
    }
  },

  // =========================================================================
  // TEIL 5: Hausordnung — Fragen 27 bis 30
  // =========================================================================
  {
    id: 'b1-l3-teil5',
    part: 5,
    level: 'B1',
    title: 'B1 Lektion 03 · Teil 5: Hausordnung der Wohnanlage Lindenhof',
    titleBn: 'B1 লেসন ০৩ · অংশ ৫: লিন্ডেনহফ আবাসিক কমপ্লেক্সের গৃহ-নিয়মাবলী (Hausordnung)',
    instruction: {
      en: 'Teil 5: Read the house rules and choose the correct answer (a, b, or c) for questions 27–30.',
      bn: 'Teil 5: ভবনের নিয়মাবলী (Hausordnung) পড়ুন এবং ২৭ থেকে ৩০ নম্বর প্রশ্নের সঠিক উত্তর (a, b অথবা c) বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 5 Trick: Pay close attention to exceptions and exact hours (e.g., weekdays vs. Sundays, electric grills vs. charcoal grills, laundry room hours).',
      bn: 'গ্যেটে B1 Teil 5 ট্রিক: ব্যতিক্রম ও নির্দিষ্ট সময়সীমার (যেমন: ছুটির দিন, ইলেকট্রিক গ্রিল বনাম কয়লার গ্রিল, লন্ড্রি রুমের সময়) প্রতি কড়া নজর রাখুন।'
    },
    passage: `Hausordnung der Wohnanlage Lindenhof (Gültig für alle Mieterinnen und Mieter)

1. Ruhezeiten und gegenseitige Rücksichtnahme
Im Interesse aller Nachbarn gelten in der gesamten Wohnanlage gesetzliche Ruhezeiten: Nachtruhe ist täglich von 22:00 bis 6:00 Uhr, Mittagsruhe von 13:00 bis 15:00 Uhr. An Sonn- und Feiertagen gilt ganztags Ruhe. In diesen Zeiten sind Fernseher, Musik und Haushaltsgeräte auf Zimmerlautstärke zu reduzieren. Das Musizieren auf Instrumenten ist außerhalb der Ruhezeiten für maximal zwei Stunden täglich erlaubt.

2. Treppenhaus und Fluchtwege
Aus Gründen des Brandschutzes müssen Treppenhäuser, Hausflure und Kellergänge jederzeit frei zugänglich bleiben. Das Abstellen von Fahrrädern, Kinderwagen, Schuhschränken oder Müllbeuteln vor der Wohnungstür ist streng verboten. Fahrräder gehören ausschließlich in den abgeschlossenen Fahrradkeller im Erdgeschoss.

3. Balkone und Grillen
Auf den Balkonen darf grundsätzlich gegrillt werden, solange Nachbarn nicht durch starken Rauch oder Geruch belästigt werden. Aus Sicherheitsgründen ist die Verwendung von Holzkohlegrills oder offenem Feuer jedoch untersagt; gestattet sind lediglich Elektrogrills. Blumenkästen müssen sicher an der Innenseite des Geländers befestigt werden.

4. Nutzung der Waschküche
Im Untergeschoss stehen zwei gemeinsame Waschmaschinen und ein Trockner gegen Münzeinwurf zur Verfügung. Die Waschküche darf von Montag bis Samstag zwischen 7:00 und 21:00 Uhr genutzt werden. An Sonn- und Feiertagen bleibt der Waschraum aus Lärmschutzgründen geschlossen.`,
    questions: [
      {
        id: 'b1-l3-q27',
        prompt: {
          en: '27. Was gilt in der Wohnanlage für das Spielen von Musikinstrumenten?\na) Es ist außerhalb der Ruhezeiten bis zu zwei Stunden pro Tag erlaubt.\nb) Es ist im gesamten Haus zu jeder Tageszeit verboten.\nc) Man darf auch sonntags den ganzen Nachmittag üben.\n(What applies to playing musical instruments? a) Allowed up to 2 hours/day outside quiet hours. b) Forbidden at all times. c) Allowed all Sunday afternoon.)',
          bn: '২৭. এই আবাসিক ভবনে বাদ্যযন্ত্র বাজানোর ক্ষেত্রে কী নিয়ম প্রযোজ্য?\na) নীরবতার সময়ের (Ruhezeiten) বাইরে দিনে সর্বোচ্চ দুই ঘণ্টা বাজানো যাবে।\nb) ভবনের কোথাও কোনো সময়েই বাদ্যযন্ত্র বাজানো যাবে না।\nc) রবিবারেও সারা বিকেল অনুশীলন করা যাবে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Musikinstrumente / erlaubt',
        synonym: 'bis zu zwei Stunden pro Tag ↔ für maximal zwei Stunden täglich',
        evidence: 'Das Musizieren auf Instrumenten ist außerhalb der Ruhezeiten für maximal zwei Stunden täglich erlaubt.',
        evidenceSnippet: 'Das Musizieren auf Instrumenten ist außerhalb der Ruhezeiten für maximal zwei Stunden täglich erlaubt.',
        distractorTrap: {
          en: 'Option (c) violates "An Sonn- und Feiertagen gilt ganztags Ruhe".',
          bn: 'অপশন (c) "রবিবার ও ছুটির দিনে সারাদিন নীরবতা"-র নিয়মের পরিপন্থী।'
        },
        xrayEn: 'Direct rule at the end of Section 1: allowed outside quiet hours for max 2 hours/day.',
        xrayBn: 'ধারা ১-এর শেষ বাক্যে স্পষ্ট বলা আছে নীরবতার সময়ের বাইরে দিনে সর্বোচ্চ ২ ঘণ্টা বাজানো যাবে।'
      },
      {
        id: 'b1-l3-q28',
        prompt: {
          en: '28. Wohin sollen die Bewohner ihre Fahrräder stellen?\na) Direkt neben die eigene Wohnungstür im Flur.\nb) In den speziellen Fahrradraum im Keller des Erdgeschosses.\nc) Auf den Balkon der eigenen Wohnung.\n(Where should residents put their bicycles? a) Next to their apartment door in the hallway. b) In the dedicated bike cellar on the ground floor. c) On their balcony.)',
          bn: '২৮. বাসিন্দারা তাদের সাইকেল কোথায় রাখবেন?\na) করিডোরে নিজের ফ্ল্যাটের দরজার ঠিক পাশে।\nb) নিচতলার নির্দিষ্ট তালাবদ্ধ সাইকেল সেলারের ভেতরে।\nc) নিজেদের ফ্ল্যাটের বারান্দায়।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'Fahrräder stellen',
        synonym: 'speziellen Fahrradraum ↔ abgeschlossenen Fahrradkeller im Erdgeschoss',
        evidence: 'Fahrräder gehören ausschließlich in den abgeschlossenen Fahrradkeller im Erdgeschoss.',
        evidenceSnippet: 'Fahrräder gehören ausschließlich in den abgeschlossenen Fahrradkeller im Erdgeschoss.',
        distractorTrap: {
          en: 'Option (a) is explicitly "streng verboten" for fire safety.',
          bn: 'অপশন (a)-তে করিডোরে রাখার কথা বলা হয়েছে, যা অগ্নি-নিরাপত্তার কারণে কঠোরভাবে নিষিদ্ধ।'
        },
        xrayEn: 'Section 2 requires putting bikes exclusively in the locked bike room.',
        xrayBn: 'ধারা ২ অনুযায়ী সাইকেল শুধুমাত্র নির্দিষ্ট তালাবদ্ধ সাইকেল রুমেই রাখতে হবে।'
      },
      {
        id: 'b1-l3-q29',
        prompt: {
          en: '29. Was ist beim Grillen auf dem Balkon erlaubt?\na) Man darf nur mit einem Elektrogrill grillen.\nb) Holzkohlegrills sind am Wochenende bis 22 Uhr gestattet.\nc) Auf dem Balkon ist jede Art von Grillen streng untersagt.\n(What is allowed when barbecuing on the balcony? a) Only electric grills are allowed. b) Charcoal grills on weekends until 10 PM. c) All grilling is banned.)',
          bn: '২৯. বারান্দায় বারবিকিউ (Grillen) করার ক্ষেত্রে কী অনুমোদিত?\na) শুধুমাত্র ইলেকট্রিক গ্রিল ব্যবহার করে বারবিকিউ করা যাবে।\nb) সাপ্তাহিক ছুটির দিনে রাত ১০টা পর্যন্ত কয়লার গ্রিল ব্যবহার করা যাবে।\nc) বারান্দায় যেকোনো ধরনের বারবিকিউ কঠোরভাবে নিষিদ্ধ।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Grillen auf dem Balkon / erlaubt',
        synonym: 'nur mit einem Elektrogrill ↔ gestattet sind lediglich Elektrogrills',
        evidence: 'Aus Sicherheitsgründen ist die Verwendung von Holzkohlegrills oder offenem Feuer jedoch untersagt; gestattet sind lediglich Elektrogrills.',
        evidenceSnippet: 'Aus Sicherheitsgründen ist die Verwendung von Holzkohlegrills oder offenem Feuer jedoch untersagt; gestattet sind lediglich Elektrogrills.',
        distractorTrap: {
          en: 'Vocabulary Check: "lediglich" = only / solely; "untersagt" = forbidden.',
          bn: 'শব্দার্থ: "lediglich" মানে "শুধুমাত্র" এবং "untersagt" মানে "নিষিদ্ধ"।'
        },
        xrayEn: 'Charcoal/open fire is banned; only ("lediglich") electric grills are allowed.',
        xrayBn: 'কয়লার গ্রিল নিষিদ্ধ, শুধুমাত্র (lediglich) ইলেকট্রিক গ্রিলের অনুমতি আছে।'
      },
      {
        id: 'b1-l3-q30',
        prompt: {
          en: '30. Wann kann die gemeinsame Waschküche benutzt werden?\na) Von Montag bis Samstag zwischen 7 Uhr und 21 Uhr.\nb) An jedem Tag der Woche, auch am Sonntagvormittag.\nc) Nur während der Mittagsruhe von 13 Uhr bis 15 Uhr.\n(When can the shared laundry room be used? a) Mon–Sat 7 AM to 9 PM. b) Every day including Sunday morning. c) Only during midday quiet hours.)',
          bn: '৩০. ভবনের যৌথ লন্ড্রি রুম (Waschküche) কখন ব্যবহার করা যাবে?\na) সোমবার থেকে শনিবার সকাল ৭টা থেকে রাত ৯টার মধ্যে।\nb) সপ্তাহের প্রতিদিন, এমনকি রবিবার সকালেও।\nc) শুধুমাত্র দুপুর ১টা থেকে ৩টার নীরবতার সময়ে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Waschküche benutzt werden',
        synonym: 'zwischen 7 Uhr und 21 Uhr ↔ zwischen 7:00 und 21:00 Uhr',
        evidence: 'Die Waschküche darf von Montag bis Samstag zwischen 7:00 und 21:00 Uhr genutzt werden. An Sonn- und Feiertagen bleibt der Waschraum aus Lärmschutzgründen geschlossen.',
        evidenceSnippet: 'Die Waschküche darf von Montag bis Samstag zwischen 7:00 und 21:00 Uhr genutzt werden. An Sonn- und Feiertagen bleibt der Waschraum aus Lärmschutzgründen geschlossen.',
        distractorTrap: {
          en: 'Option (b) ignores that it stays closed on Sundays and holidays.',
          bn: 'অপশন (b) ভুল, কারণ রবিবার ও ছুটির দিনে লন্ড্রি রুম বন্ধ থাকে।'
        },
        xrayEn: 'Direct match in Section 4: Mon–Sat 7:00–21:00, closed on Sundays/holidays.',
        xrayBn: 'ধারা ৪-এ স্পষ্ট লেখা আছে সোম–শনি ৭:০০ থেকে ২১:০০ পর্যন্ত খোলা এবং রবিবার বন্ধ।'
      }
    ],
    glossary: {
      rücksichtnahme: {
        word: 'Rücksichtnahme',
        meaningEn: 'consideration (for others)',
        meaningBn: 'অন্যের প্রতি সহানুভূতি / বিবেচনা',
        article: 'die'
      },
      zimmerlautstärke: {
        word: 'Zimmerlautstärke',
        meaningEn: 'room volume / low noise level',
        meaningBn: 'ঘরের ভেতর সীমাবদ্ধ মৃদু শব্দ',
        article: 'die'
      },
      brandschutz: {
        word: 'Brandschutzes',
        meaningEn: 'fire protection (Gen.)',
        meaningBn: 'অগ্নি-নিরাপত্তা',
        pluralOrForms: 'der Brandschutz (Nom.)'
      },
      fluchtwege: {
        word: 'Fluchtwege',
        meaningEn: 'escape routes / emergency exits',
        meaningBn: 'জরুরি বহির্গমন পথ',
        pluralOrForms: 'der Fluchtweg (Sg.)'
      },
      abgeschlossen: {
        word: 'abgeschlossenen',
        meaningEn: 'locked',
        meaningBn: 'তালাবদ্ধ',
        pluralOrForms: 'abgeschlossen (Grundform)'
      },
      belästigt: {
        word: 'belästigt',
        meaningEn: 'bothered / disturbed',
        meaningBn: 'বিরক্ত / উত্ত্যক্ত',
        pluralOrForms: 'belästigt, belästigte, hat belästigt'
      },
      lediglich: {
        word: 'lediglich',
        meaningEn: 'merely / only',
        meaningBn: 'শুধুমাত্র / কেবল'
      },
      geländer: {
        word: 'Geländers',
        meaningEn: 'railing / banister (Gen.)',
        meaningBn: 'রেলিং',
        pluralOrForms: 'das Geländer (Nom.)'
      },
      münzeinwurf: {
        word: 'Münzeinwurf',
        meaningEn: 'coin slot / coin-operated',
        meaningBn: 'কয়েন দিয়ে চালানোর ব্যবস্থা',
        article: 'der'
      }
    }
  }
]