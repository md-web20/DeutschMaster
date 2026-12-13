import type { ReadingExercise } from '../../../../types/modules'

export const lesenB1Lesson1: ReadingExercise[] = [
  // =========================================================================
  // TEIL 1: Blogbeitrag (~300 Wörter) — Fragen 1 bis 6
  // =========================================================================
  {
    id: 'b1-l1-teil1',
    part: 1,
    level: 'B1',
    title: 'B1 Lektion 01 · Teil 1: Mein Jahr im hybriden Arbeitsmodell (Blogbeitrag)',
    titleBn: 'B1 লেসন ০১ · অংশ ১: হাইব্রিড কাজের মডেলে আমার এক বছর (ব্লগ পোস্ট)',
    instruction: {
      en: 'Teil 1: Read the blog post carefully and decide if statements 1–6 are Richtig (True) or Falsch (False).',
      bn: 'Teil 1: ব্লগ পোস্টটি মনোযোগ দিয়ে পড়ুন এবং ১ থেকে ৬ নম্বর বক্তব্যগুলো সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 1 Trick: Statements 1–6 usually follow the paragraph order of the text. Watch out for subject swaps (e.g., colleague vs. narrator) and extreme words like "überhaupt nicht" or "immer", which frequently signal a "Falsch" trap.',
      bn: 'গ্যেটে B1 Teil 1 ট্রিক: ১–৬ নম্বর প্রশ্ন সাধারণত টেক্সটের অনুচ্ছেদের ক্রম অনুসরণ করে। ব্যক্তি বদলে দেওয়ার ফাঁদ (যেমন সহকর্মী বনাম লেখক) এবং "überhaupt nicht" বা "immer"-এর মতো চরম শব্দের ব্যাপারে সতর্ক থাকুন—এগুলো প্রায়ই "Falsch" হয়।'
    },
    passage: `Mein Jahr zwischen Schreibtisch und Küchentisch

Hallo liebe Leserinnen und Leser,
genau vor zwölf Monaten hat unsere Marketingagentur in Hamburg ein neues Arbeitsmodell eingeführt. Seitdem arbeite ich nicht mehr jeden Tag im Büro, sondern nutze eine hybride Lösung: Drei Tage pro Woche bin ich im Homeoffice, und an zwei Tagen fahre ich weiterhin in die Firma. Während mein Kollege Tom tatsächlich eine Ausnahmegenehmigung für fünf Tage Homeoffice hat, finde ich persönlich diese Mischung ideal.

Damit ich zu Hause gesund arbeiten kann, musste ich mir zuerst ein richtiges Arbeitszimmer einrichten. Glücklicherweise hat mich mein Arbeitgeber dabei finanziell unterstützt und mir ein Budget von 600 Euro für einen ergonomischen Stuhl und einen großen Bildschirm zur Verfügung gestellt. Ohne diese Hilfe wäre mein Rücken heute sicher nicht so entspannt.

Allerdings lief am Anfang längst nicht alles perfekt. In den ersten Wochen fiel es mir extrem schwer, Berufliches und Privates voneinander zu trennen. Weil mein Laptop ständig auf dem Tisch stand, habe ich oft noch spätabends geschäftliche E-Mails beantwortet. Erst als ich feste Arbeitszeiten eingeführt und ab 18 Uhr die Tür zum Arbeitszimmer geschlossen habe, wurde mein Alltag ruhiger.

Eine besonders positive Überraschung waren für mich unsere digitalen Teambesprechungen. Früher saßen wir im Konferenzraum oft über eine Stunde zusammen, weil viel geredet wurde. Heute dauern unsere Videokonferenzen meistens nur noch dreißig Minuten – alle sind viel konzentrierter und kommen direkt zum Punkt.

Trotzdem bin ich froh über meine zwei Bürotage in der Woche. Mir fehlt im Homeoffice nämlich manchmal das spontane Gespräch an der Kaffeemaschine oder der schnelle Austausch auf dem Flur. Auf diese persönlichen Kontakte möchte ich auf keinen Fall ganz verzichten.

Auch unsere Geschäftsführung zieht nach einem Jahr eine positive Bilanz. Obwohl einige ältere Abteilungsleiter anfangs skeptisch waren, hat sich die Produktivität sogar leicht erhöht. Deshalb plant unsere Chefin nun, dieses hybride Modell dauerhaft in unserem Unternehmen beizubehalten.`,
    questions: [
      {
        id: 'b1-l1-q1',
        prompt: {
          en: '1. Jonas arbeitet seit diesem Jahr an fünf Tagen pro Woche von zu Hause aus. (Jonas has been working from home five days a week since this year.)',
          bn: '১. ইয়োনাস এই বছর থেকে সপ্তাহে পাঁচ দিন বাড়ি থেকে কাজ করছেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'fünf Tage pro Woche',
        synonym: 'fünf Tage Homeoffice (Tom) vs. drei Tage Homeoffice + zwei Tage Firma (Jonas)',
        evidence: 'Drei Tage pro Woche bin ich im Homeoffice, und an zwei Tagen fahre ich weiterhin in die Firma.',
        evidenceSnippet: 'Drei Tage pro Woche bin ich im Homeoffice, und an zwei Tagen fahre ich weiterhin in die Firma.',
        distractorTrap: {
          en: 'Exam Trap: The phrase "fünf Tage Homeoffice" appears in the text, but it applies to his colleague Tom, not to Jonas himself!',
          bn: 'পরীক্ষকের ফাঁদ: টেক্সটে "fünf Tage Homeoffice" কথাটি আছে ঠিকই, কিন্তু তা তাঁর সহকর্মী টমের জন্য প্রযোজ্য, ইয়োনাসের জন্য নয়!'
        },
        xrayEn: 'Subject swap trap: Tom works 5 days from home; Jonas works 3 days from home and 2 days in the office.',
        xrayBn: 'ব্যক্তি বদলের ফাঁদ: ৫ দিন হোম-অফিস করেন টম, আর ইয়োনাস ৩ দিন বাড়িতে ও ২ দিন অফিসে কাজ করেন।'
      },
      {
        id: 'b1-l1-q2',
        prompt: {
          en: '2. Für die Ausstattung seines Arbeitsplatzes zu Hause hat Jonas Geld von seiner Firma erhalten. (Jonas received money from his company to equip his home workspace.)',
          bn: '২. বাসার কাজের জায়গা সাজানোর জন্য ইয়োনাস তাঁর কোম্পানি থেকে টাকা পেয়েছেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'Geld erhalten / Ausstattung',
        synonym: 'Geld von seiner Firma erhalten ↔ Arbeitgeber finanziell unterstützt / Budget von 600 Euro',
        evidence: 'Glücklicherweise hat mich mein Arbeitgeber dabei finanziell unterstützt und mir ein Budget von 600 Euro für einen ergonomischen Stuhl und einen großen Bildschirm zur Verfügung gestellt.',
        evidenceSnippet: 'Glücklicherweise hat mich mein Arbeitgeber dabei finanziell unterstützt und mir ein Budget von 600 Euro für einen ergonomischen Stuhl und einen großen Bildschirm zur Verfügung gestellt.',
        distractorTrap: {
          en: 'Synonym Check: "Geld erhalten" is paraphrased as "finanziell unterstützt" and "ein Budget von 600 Euro zur Verfügung gestellt".',
          bn: 'সমার্থক শব্দের ব্যবহার: "টাকা পেয়েছেন"-কে টেক্সটে "finanziell unterstützt" এবং "Budget von 600 Euro" দিয়ে প্রকাশ করা হয়েছে।'
        },
        xrayEn: 'Clean B1 paraphrase: employer provided a 600-euro budget for his home office furniture and monitor.',
        xrayBn: 'সরাসরি সমার্থক মিল: নিয়োগকর্তা চেয়ার ও মনিটরের জন্য ৬০০ ইউরো বাজেট দিয়েছেন।'
      },
      {
        id: 'b1-l1-q3',
        prompt: {
          en: '3. Gleich zu Beginn gelang es Jonas mühelos, Arbeit und Freizeit zu trennen. (Right from the start, Jonas effortlessly managed to separate work and free time.)',
          bn: '৩. শুরু থেকেই ইয়োনাস অনায়াসে কাজ ও অবসর সময় আলাদা করতে পেরেছিলেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'mühelos / gleich zu Beginn',
        synonym: 'mühelos (antonym) ↔ extrem schwer',
        evidence: 'In den ersten Wochen fiel es mir extrem schwer, Berufliches und Privates voneinander zu trennen.',
        evidenceSnippet: 'In den ersten Wochen fiel es mir extrem schwer, Berufliches und Privates voneinander zu trennen.',
        distractorTrap: {
          en: 'Antonym Trap: "mühelos" (effortlessly) directly contradicts "extrem schwer" (extremely difficult).',
          bn: 'বিপরীত শব্দের ফাঁদ: প্রশ্নের "mühelos" (সহজেই) শব্দটি টেক্সটের "extrem schwer" (অত্যন্ত কঠিন)-এর সম্পূর্ণ বিপরীত।'
        },
        xrayEn: 'Direct contradiction: separating work and private life was extremely difficult in the first weeks.',
        xrayBn: 'সরাসরি বিপরীত তথ্য: প্রথম সপ্তাহগুলোতে কাজ ও ব্যক্তিগত জীবন আলাদা করা তাঁর জন্য অত্যন্ত কঠিন ছিল।'
      },
      {
        id: 'b1-l1-q4',
        prompt: {
          en: '4. Die Online-Meetings nehmen heute weniger Zeit in Anspruch als die früheren Treffen vor Ort. (Today, online meetings take less time than the earlier in-person meetings.)',
          bn: '৪. অনলাইন মিটিংগুলোতে এখন আগের সরাসরি মিটিংয়ের তুলনায় কম সময় লাগে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'weniger Zeit in Anspruch nehmen',
        synonym: 'weniger Zeit ↔ über eine Stunde (früher) vs. nur noch dreißig Minuten (heute)',
        evidence: 'Früher saßen wir im Konferenzraum oft über eine Stunde zusammen, weil viel geredet wurde. Heute dauern unsere Videokonferenzen meistens nur noch dreißig Minuten',
        evidenceSnippet: 'Früher saßen wir im Konferenzraum oft über eine Stunde zusammen, weil viel geredet wurde. Heute dauern unsere Videokonferenzen meistens nur noch dreißig Minuten',
        distractorTrap: {
          en: 'Time Comparison: You must compare "über eine Stunde" (>60 min) in the past with "dreißig Minuten" (30 min) today.',
          bn: 'সময়ের তুলনা: টেক্সটে সরাসরি "weniger Zeit" না লিখে "১ ঘণ্টার বেশি" বনাম "৩০ মিনিট" তুলনা করে বোঝানো হয়েছে।'
        },
        xrayEn: 'Over an hour in the conference room previously vs. 30-minute video calls today = less time.',
        xrayBn: 'আগে ১ ঘণ্টার বেশি লাগত, এখন মাত্র ৩০ মিনিট লাগে—তাই কম সময় লাগে।'
      },
      {
        id: 'b1-l1-q5',
        prompt: {
          en: '5. Im Homeoffice vermisst Jonas den direkten Kontakt zu seinen Kolleginnen und Kollegen überhaupt nicht. (While working from home, Jonas does not miss direct contact with his colleagues at all.)',
          bn: '৫. হোম-অফিসে ইয়োনাস সহকর্মীদের সাথে সরাসরি যোগাযোগের অভাব একদমই অনুভব করেন না।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'überhaupt nicht vermissen',
        synonym: 'überhaupt nicht vermissen ↔ Mir fehlt ... manchmal / auf keinen Fall verzichten',
        evidence: 'Mir fehlt im Homeoffice nämlich manchmal das spontane Gespräch an der Kaffeemaschine oder der schnelle Austausch auf dem Flur.',
        evidenceSnippet: 'Mir fehlt im Homeoffice nämlich manchmal das spontane Gespräch an der Kaffeemaschine oder der schnelle Austausch auf dem Flur.',
        distractorTrap: {
          en: 'Extreme Word Trap: "überhaupt nicht" (not at all) clashes with "Mir fehlt manchmal" (I sometimes miss).',
          bn: 'চরম শব্দের ফাঁদ: প্রশ্নে "überhaupt nicht" (একদমই না) বলা হয়েছে, যা টেক্সটের "Mir fehlt manchmal"-এর সরাসরি বিরোধী।'
        },
        xrayEn: 'He explicitly misses spontaneous hallway and coffee-machine chats and refuses to give up personal contact.',
        xrayBn: 'তিনি কফি মেশিনের পাশে আড্ডা ও সরাসরি যোগাযোগ মিস করেন এবং তা ছাড়তে চান না।'
      },
      {
        id: 'b1-l1-q6',
        prompt: {
          en: '6. Die Leitung der Firma möchte das hybride Arbeitsmodell auch in Zukunft fortführen. (The company management wants to continue the hybrid work model in the future.)',
          bn: '৬. কোম্পানির ম্যানেজমেন্ট ভবিষ্যতেও এই হাইব্রিড কাজের মডেলটি চালু রাখতে চায়।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'in Zukunft fortführen',
        synonym: 'fortführen ↔ dauerhaft beibehalten',
        evidence: 'Deshalb plant unsere Chefin nun, dieses hybride Modell dauerhaft in unserem Unternehmen beizubehalten.',
        evidenceSnippet: 'Deshalb plant unsere Chefin nun, dieses hybride Modell dauerhaft in unserem Unternehmen beizubehalten.',
        distractorTrap: {
          en: 'Distractor Trap: Older department heads were skeptical at first—don’t let that mislead you, because the final decision is to keep it permanently.',
          bn: 'বিভ্রান্তির ফাঁদ: শুরুতে কিছু বয়স্ক ম্যানেজার সন্দিহান ছিলেন—এটি পড়ে Falsch ভাববেন না, শেষ লাইনে স্থায়ী করার পরিকল্পনা বলা হয়েছে।'
        },
        xrayEn: 'Initial skepticism is overridden by the boss’s plan to retain the hybrid model permanently ("dauerhaft beibehalten").',
        xrayBn: 'শুরুতে সন্দেহ থাকলেও শেষে কোম্পানির প্রধান মডেলটি স্থায়ীভাবে (dauerhaft beibehalten) রাখার সিদ্ধান্ত নিয়েছেন।'
      }
    ],
    glossary: {
      arbeitsmodell: {
        word: 'Arbeitsmodell',
        meaningEn: 'work model',
        meaningBn: 'কাজের মডেল / পদ্ধতি',
        article: 'das',
        pluralOrForms: 'die Arbeitsmodelle'
      },
      ausnahmegenehmigung: {
        word: 'Ausnahmegenehmigung',
        meaningEn: 'special permit / exemption',
        meaningBn: 'বিশেষ অনুমতি',
        article: 'die',
        pluralOrForms: 'die Ausnahmegenehmigungen'
      },
      einrichten: {
        word: 'einrichten',
        meaningEn: 'to furnish / set up',
        meaningBn: 'সাজানো / স্থাপন করা',
        pluralOrForms: 'richtet ein, richtete ein, hat eingerichtet'
      },
      arbeitgeber: {
        word: 'Arbeitgeber',
        meaningEn: 'employer',
        meaningBn: 'নিয়োগকর্তা',
        article: 'der',
        pluralOrForms: 'die Arbeitgeber'
      },
      trennen: {
        word: 'trennen',
        meaningEn: 'to separate',
        meaningBn: 'আলাদা করা',
        pluralOrForms: 'trennt, trennte, hat getrennt'
      },
      geschäftsführung: {
        word: 'Geschäftsführung',
        meaningEn: 'executive management',
        meaningBn: 'ব্যবস্থাপনা কর্তৃপক্ষ',
        article: 'die',
        pluralOrForms: 'die Geschäftsführungen'
      },
      skeptisch: {
        word: 'skeptisch',
        meaningEn: 'skeptical / doubtful',
        meaningBn: 'সন্দিহান',
        pluralOrForms: 'skeptischer, am skeptischsten'
      },
      dauerhaft: {
        word: 'dauerhaft',
        meaningEn: 'permanently / long-term',
        meaningBn: 'স্থায়ীভাবে'
      },
      beibehalten: {
        word: 'beibehalten',
        meaningEn: 'to retain / keep',
        meaningBn: 'বজায় রাখা / চালু রাখা',
        pluralOrForms: 'behält bei, behielt bei, hat beibehalten'
      }
    }
  },

  // =========================================================================
  // TEIL 2: Zwei Presseartikel — Fragen 7 bis 12
  // =========================================================================
  {
    id: 'b1-l1-teil2',
    part: 2,
    level: 'B1',
    title: 'B1 Lektion 01 · Teil 2: Pressetexte zur digitalen Arbeitswelt (Text A & Text B)',
    titleBn: 'B1 লেসন ০১ · অংশ ২: ডিজিটাল কর্মজীবন নিয়ে দুটি সংবাদপত্রের নিবন্ধ (Text A ও Text B)',
    instruction: {
      en: 'Teil 2: Read the two press articles (Text A and Text B) and choose the correct answer (a, b, or c) for questions 7–12.',
      bn: 'Teil 2: সংবাদপত্রের দুটি আর্টিকেল (Text A এবং Text B) পড়ুন এবং ৭ থেকে ১২ নম্বর প্রশ্নের সঠিক উত্তর (a, b অথবা c) বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 2 Trick: Questions 7–9 belong to Text A, and 10–12 belong to Text B. Two options often reuse exact nouns from the text as traps (word-matching distractors), while the true answer expresses the idea using synonyms.',
      bn: 'গ্যেটে B1 Teil 2 ট্রিক: ৭–৯ নম্বর প্রশ্ন Text A থেকে এবং ১০–১২ নম্বর প্রশ্ন Text B থেকে আসে। ভুল অপশনগুলোতে প্রায়ই টেক্সটের হুবহু শব্দ ব্যবহার করে ফাঁদ পাতা হয়, আর সঠিক উত্তরটি সমার্থক শব্দে (Synonym) লেখা থাকে।'
    },
    passage: `--- TEXT A: Desksharing – Wenn niemand mehr einen eigenen Schreibtisch hat ---
In vielen deutschen Großstädten verändern sich derzeit die Büros radikal. Weil immer mehr Angestellte regelmäßig von zu Hause aus arbeiten, stehen in den Firmengebäuden an manchen Tagen bis zu 40 Prozent der Schreibtische leer. Um Heizkosten und teure Miete zu sparen, führen viele Unternehmen nun das sogenannte „Desksharing“ ein: Niemand besitzt mehr einen festen Arbeitsplatz.

Bei der Technikfirma Krones in Frankfurt funktioniert das System seit Januar über eine eigene Smartphone-App. Wer ins Büro kommen möchte, muss sich am Vortag oder spätestens morgens über die App einen freien Tisch reservieren. Dadurch weiß das Management genau, wie viele Räume tatsächlich genutzt werden.

Doch nicht alle Beschäftigten sind von dieser neuen Flexibilität begeistert. Einige Mitarbeiter finden es lästig, dass sie jeden Abend ihre Unterlagen, die Kaffeetasse und persönliche Fotos komplett wegräumen müssen, damit der Platz am nächsten Tag wieder sauber für andere ist. Zudem bemängeln manche, dass sie manchmal weit entfernt von ihrem eigenen Team sitzen, wenn sie zu spät buchen.

--- TEXT B: Recht auf Unerreichbarkeit – Abschalten nach Feierabend ---
Smartphones und Laptops machen es möglich, dass man theoretisch rund um die Uhr arbeiten kann. Eine aktuelle Umfrage zeigt jedoch die Schattenseiten dieser Entwicklung: Fast jeder zweite Büroangestellte in Deutschland liest auch nach 20 Uhr oder am Wochenende noch geschäftliche Nachrichten. Auf Dauer führt diese ständige Erreichbarkeit häufig zu Schlafstörungen und Erschöpfung.

Einige große Firmen reagieren jetzt mit klaren technischen Regeln. Bei einem bekannten Automobilkonzern werden die Server für dienstliche E-Mails zwischen 18:15 Uhr und 7:00 Uhr morgens automatisch blockiert. Kommt in dieser Zeit eine Nachricht an, wird sie erst am nächsten Arbeitstag zugestellt. So sollen die Mitarbeiter gar nicht erst in Versuchung kommen, abends zu antworten.

Die Arbeitspsychologin Dr. Sandra Bauer begrüßt solche Maßnahmen, betont aber auch die Eigenverantwortung: „Technik allein reicht nicht. Arbeitnehmer sollten am Feierabend konsequent die Benachrichtigungen auf dem Handy ausschalten und feste Offline-Zeiten mit sich selbst vereinbaren.“`,
    questions: [
      {
        id: 'b1-l1-q7',
        prompt: {
          en: '7. [Text A] Warum führen viele Unternehmen Desksharing ein?\na) Viele Arbeitsplätze bleiben wegen Homeoffice oft ungenutzt.\nb) Die Mitarbeiter streiten sich häufig um die besten Fensterplätze.\nc) Die Firmen müssen wegen Personalmangels in kleinere Büros umziehen.\n(Why do many firms introduce desk sharing? a) Many desks stay unused due to home office. b) Staff argue over window seats. c) Firms move to smaller offices due to staff shortages.)',
          bn: '৭. [Text A] কেন অনেক কোম্পানি ডেস্ক-শেয়ারিং চালু করছে?\na) হোম-অফিসের কারণে অনেক কাজের ডেস্ক প্রায়ই অব্যবহৃত থাকে।\nb) কর্মীরা জানালার পাশের সেরা সিট নিয়ে প্রায়ই ঝগড়া করে।\nc) কর্মী সংকটের কারণে কোম্পানিগুলোকে ছোট অফিসে সরে যেতে হচ্ছে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Warum / ungenutzt',
        synonym: 'bleiben ungenutzt ↔ stehen ... leer',
        evidence: 'Weil immer mehr Angestellte regelmäßig von zu Hause aus arbeiten, stehen in den Firmengebäuden an manchen Tagen bis zu 40 Prozent der Schreibtische leer.',
        evidenceSnippet: 'Weil immer mehr Angestellte regelmäßig von zu Hause aus arbeiten, stehen in den Firmengebäuden an manchen Tagen bis zu 40 Prozent der Schreibtische leer.',
        distractorTrap: {
          en: 'Exam Trap: Option (c) twists "teure Miete sparen" (saving expensive rent) into moving due to staff shortages, which is never mentioned.',
          bn: 'পরীক্ষকের ফাঁদ: অপশন (c)-তে ভাড়া বাঁচানোর বিষয়টিকে বিকৃত করে কর্মী সংকট ও অফিস বদলের কাল্পনিক তথ্য দেওয়া হয়েছে।'
        },
        xrayEn: 'Up to 40% of desks stand empty because staff work from home = "bleiben ungenutzt".',
        xrayBn: 'হোম-অফিসের কারণে ৪০% পর্যন্ত ডেস্ক খালি (stehen leer / ungenutzt) পড়ে থাকে।'
      },
      {
        id: 'b1-l1-q8',
        prompt: {
          en: '8. [Text A] Wie bekommt man bei der Firma Krones einen Arbeitsplatz im Büro?\na) Wer zuerst im Büro ankommt, sucht sich einfach einen freien Tisch aus.\nb) Man bucht den gewünschten Schreibtisch vorab über eine Handy-App.\nc) Die Abteilungsleitung teilt jeden Morgen feste Plätze zu.\n(How do you get a desk at Krones? a) First come, first served. b) You book it in advance via a mobile app. c) Department heads assign fixed seats every morning.)',
          bn: '৮. [Text A] ক্রোনেস কোম্পানিতে অফিসে কাজের জায়গা কীভাবে পাওয়া যায়?\na) যে আগে অফিসে আসে সে নিজেই একটি খালি টেবিল বেছে নেয়।\nb) আগে থেকেই একটি মোবাইল অ্যাপের মাধ্যমে পছন্দের ডেস্ক বুক করতে হয়।\nc) বিভাগীয় প্রধান প্রতিদিন সকালে নির্দিষ্ট সিট ভাগ করে দেন।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'wie / Arbeitsplatz bekommen',
        synonym: 'vorab über eine Handy-App buchen ↔ am Vortag ... über die App reservieren',
        evidence: 'Wer ins Büro kommen möchte, muss sich am Vortag oder spätestens morgens über die App einen freien Tisch reservieren.',
        evidenceSnippet: 'Wer ins Büro kommen möchte, muss sich am Vortag oder spätestens morgens über die App einen freien Tisch reservieren.',
        distractorTrap: {
          en: 'Exam Trap: Option (c) uses the word "Management" from the next sentence, where management only checks room usage, not seat assignment.',
          bn: 'পরীক্ষকের ফাঁদ: অপশন (c)-তে পরের বাক্যের "Management" শব্দের সূত্র ধরে সিট বণ্টনের ভুল তথ্য দেওয়া হয়েছে।'
        },
        xrayEn: 'Reserving via the smartphone app the day before or in the morning = option (b).',
        xrayBn: 'আগের দিন বা সকালে স্মার্টফোন অ্যাপে রিজার্ভ করা মানেই (b)।'
      },
      {
        id: 'b1-l1-q9',
        prompt: {
          en: '9. [Text A] Was stört einige Angestellte am Desksharing?\na) Sie dürfen am Arbeitsplatz keinen Kaffee mehr trinken.\nb) Sie müssen am Arbeitsende alle privaten Gegenstände wieder einpacken.\nc) Sie können wegen der App nicht mehr mit Kollegen telefonieren.\n(What bothers some employees about desk sharing? a) No coffee at the desk. b) They must pack away all personal items at the end of work. c) They cannot call colleagues.)',
          bn: '৯. [Text A] ডেস্ক-শেয়ারিংয়ের কোন বিষয়টি কিছু কর্মীর কাছে বিরক্তিকর লাগে?\na) তারা কর্মস্থলে আর কফি পান করতে পারেন না।\nb) কাজ শেষে তাদের সব ব্যক্তিগত জিনিসপত্র গুছিয়ে সরিয়ে রাখতে হয়।\nc) অ্যাপের কারণে তারা সহকর্মীদের সাথে ফোনে কথা বলতে পারেন না।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'stört / private Gegenstände',
        synonym: 'stört ↔ finden es lästig; private Gegenstände einpacken ↔ Kaffeetasse und persönliche Fotos wegräumen',
        evidence: 'Einige Mitarbeiter finden es lästig, dass sie jeden Abend ihre Unterlagen, die Kaffeetasse und persönliche Fotos komplett wegräumen müssen',
        evidenceSnippet: 'Einige Mitarbeiter finden es lästig, dass sie jeden Abend ihre Unterlagen, die Kaffeetasse und persönliche Fotos komplett wegräumen müssen',
        distractorTrap: {
          en: 'Word-Association Trap: Option (a) picks up the word "Kaffeetasse" from the text and invents a rule forbidding coffee!',
          bn: 'শব্দ-মিলের ফাঁদ: টেক্সটে "Kaffeetasse" শব্দটি আছে দেখে অপশন (a)-তে কফি পানের ওপর নিষেধাজ্ঞার মিথ্যা গল্প বানানো হয়েছে!'
        },
        xrayEn: 'What they find annoying ("lästig") is clearing away papers, mugs, and personal photos every evening.',
        xrayBn: 'প্রতি সন্ধ্যায় কাগজপত্র, মগ ও ব্যক্তিগত ছবি সরিয়ে রাখা (wegräumen) তাদের কাছে বিরক্তিকর লাগে।'
      },
      {
        id: 'b1-l1-q10',
        prompt: {
          en: '10. [Text B] Welches Problem zeigt die Umfrage?\na) Viele Beschäftigte checken auch spät abends oder am Wochenende berufliche Mails.\nb) Die meisten Angestellten müssen sich auf eigene Kosten ein Diensthandy kaufen.\nc) Immer mehr Mitarbeiter schalten ihr Smartphone schon während der Arbeitszeit aus.\n(Which problem does the survey show? a) Many employees check work messages late evenings or weekends. b) Most must buy a work phone themselves. c) More turn off phones during work hours.)',
          bn: '১০. [Text B] জরিপে কোন সমস্যাটি উঠে এসেছে?\na) অনেক কর্মী রাতের বেলায় বা সাপ্তাহিক ছুটির দিনেও অফিসের মেসেজ চেক করেন।\nb) বেশিরভাগ কর্মীকে নিজের টাকায় অফিসের মোবাইল কিনতে হয়।\nc) আরও বেশি কর্মী কাজের সময়েই তাদের স্মার্টফোন বন্ধ করে দেন।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Umfrage / Problem',
        synonym: 'Viele Beschäftigte ↔ Fast jeder zweite Büroangestellte; spät abends ↔ nach 20 Uhr',
        evidence: 'Fast jeder zweite Büroangestellte in Deutschland liest auch nach 20 Uhr oder am Wochenende noch geschäftliche Nachrichten.',
        evidenceSnippet: 'Fast jeder zweite Büroangestellte in Deutschland liest auch nach 20 Uhr oder am Wochenende noch geschäftliche Nachrichten.',
        distractorTrap: {
          en: 'Exam Trap: Option (c) twists the psychologist’s advice (turning off notifications after work) into turning off phones during work.',
          bn: 'পরীক্ষকের ফাঁদ: অপশন (c)-তে কাজের শেষে ফোন বন্ধ করার পরামর্শকে উল্টে কাজের সময়ে বন্ধ করার কথা বলা হয়েছে।'
        },
        xrayEn: '"Fast jeder zweite" (~50%) = "Viele Beschäftigte", and reading messages after 8 PM or on weekends = (a).',
        xrayBn: 'প্রায় ৫০% কর্মী রাত ৮টার পর বা উইকএন্ডে অফিসের মেসেজ পড়েন—তাই উত্তর (a)।'
      },
      {
        id: 'b1-l1-q11',
        prompt: {
          en: '11. [Text B] Was passiert bei einem großen Autohersteller ab 18:15 Uhr?\na) Die Mitarbeiter müssen ihre Laptops im Büro abgeben.\nb) Eingehende Arbeits-E-Mails werden erst am nächsten Morgen weitergeleitet.\nc) Der Arbeitgeber kontrolliert, wer zu Hause noch arbeitet.\n(What happens at a major carmaker from 6:15 PM? a) Laptops must be handed in. b) Incoming work emails are delivered only the next morning. c) Employer checks who works at home.)',
          bn: '১১. [Text B] একটি বড় গাড়ি নির্মাতা কোম্পানিতে সন্ধ্যা ৬:১৫-এর পর কী ঘটে?\na) কর্মীদের ল্যাপটপ অফিসে জমা দিয়ে যেতে হয়।\nb) আসা অফিসিয়াল ইমেইলগুলো পরদিন সকালে পাঠানো হয়।\nc) বাড়িতে বসে কে কাজ করছে তা নিয়োগকর্তা নজরদারি করেন।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'ab 18:15 Uhr / E-Mails',
        synonym: 'weitergeleitet ↔ zugestellt; am nächsten Morgen ↔ am nächsten Arbeitstag (nach 7:00 Uhr)',
        evidence: 'Kommt in dieser Zeit eine Nachricht an, wird sie erst am nächsten Arbeitstag zugestellt.',
        evidenceSnippet: 'Kommt in dieser Zeit eine Nachricht an, wird sie erst am nächsten Arbeitstag zugestellt.',
        distractorTrap: {
          en: 'Exam Trap: Options (a) and (c) are completely fabricated; focus on "zugestellt" (delivered).',
          bn: 'পরীক্ষকের ফাঁদ: অপশন (a) ও (c) সম্পূর্ণ বানানো; আসল উত্তর টেক্সটের "zugestellt" (পৌঁছে দেওয়া) ক্রিয়ার মধ্যে রয়েছে।'
        },
        xrayEn: 'Servers are blocked from 18:15 to 7:00 AM, so messages arrive only on the next workday.',
        xrayBn: 'সার্ভার ব্লক থাকার কারণে মেসেজগুলো পরদিন কাজের দিনেই পৌঁছে দেওয়া হয়।'
      },
      {
        id: 'b1-l1-q12',
        prompt: {
          en: '12. [Text B] Was empfiehlt die Psychologin Dr. Sandra Bauer?\na) Firmen sollten E-Mail-Server rund um die Uhr abschalten.\nb) Angestellte sollten abends für Rückfragen erreichbar bleiben.\nc) Mitarbeiter sollten in ihrer Freizeit Benachrichtigungen deaktivieren.\n(What does psychologist Dr. Bauer recommend? a) Shut down email servers 24/7. b) Stay reachable in the evenings. c) Disable notifications during free time.)',
          bn: '১২. [Text B] মনোবিজ্ঞানী ড. সান্ড্রা বাউয়ার কী পরামর্শ দেন?\na) কোম্পানিগুলোর উচিত ২৪ ঘণ্টাই ইমেইল সার্ভার বন্ধ রাখা।\nb) জরুরি প্রশ্নের জন্য কর্মীদের সন্ধ্যায় যোগাযোগযোগ্য থাকা উচিত।\nc) অবসর সময়ে কর্মীদের ফোনের নোটিফিকেশন বন্ধ রাখা উচিত।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        keyword: 'empfiehlt / Psychologin',
        synonym: 'in ihrer Freizeit ↔ am Feierabend; deaktivieren ↔ ausschalten',
        evidence: 'Arbeitnehmer sollten am Feierabend konsequent die Benachrichtigungen auf dem Handy ausschalten und feste Offline-Zeiten mit sich selbst vereinbaren.',
        evidenceSnippet: 'Arbeitnehmer sollten am Feierabend konsequent die Benachrichtigungen auf dem Handy ausschalten und feste Offline-Zeiten mit sich selbst vereinbaren.',
        distractorTrap: {
          en: 'Exaggeration Trap: Option (a) exaggerates the overnight server pause into "rund um die Uhr" (24/7).',
          bn: 'অতিরঞ্জনের ফাঁদ: অপশন (a)-তে রাতের বিরতিকে বাড়িয়ে "rund um die Uhr" (দিন-রাত ২৪ ঘণ্টা) বলা হয়েছে।'
        },
        xrayEn: '"am Feierabend ... Benachrichtigungen auf dem Handy ausschalten" matches option (c).',
        xrayBn: 'কাজের শেষে ফোনের নোটিফিকেশন বন্ধ করার পরামর্শই অপশন (c)।'
      }
    ],
    glossary: {
      angestellte: {
        word: 'Angestellte',
        meaningEn: 'employee / white-collar worker',
        meaningBn: 'চাকরিজীবী / কর্মী',
        pluralOrForms: 'die Angestellten'
      },
      miete: {
        word: 'Miete',
        meaningEn: 'rent',
        meaningBn: 'ভাড়া',
        article: 'die',
        pluralOrForms: 'die Mieten'
      },
      lästig: {
        word: 'lästig',
        meaningEn: 'annoying / bothersome',
        meaningBn: 'বিরক্তিকর',
        pluralOrForms: 'lästiger, am lästigsten'
      },
      unterlagen: {
        word: 'Unterlagen',
        meaningEn: 'documents / papers',
        meaningBn: 'কাগজপত্র / নথিপত্র',
        pluralOrForms: 'nur Plural'
      },
      bemängeln: {
        word: 'bemängeln',
        meaningEn: 'to criticize / complain about',
        meaningBn: 'সমালোচনা করা / ত্রুটি ধরা',
        pluralOrForms: 'bemängelt, bemängelte, hat bemängelt'
      },
      schattenseite: {
        word: 'Schattenseite',
        meaningEn: 'downside / dark side',
        meaningBn: 'নেতিবাচক দিক',
        article: 'die',
        pluralOrForms: 'die Schattenseiten'
      },
      erreichbarkeit: {
        word: 'Erreichbarkeit',
        meaningEn: 'reachability / availability',
        meaningBn: 'সহজলভ্যতা / যোগাযোগযোগ্যতা',
        article: 'die'
      },
      erschöpfung: {
        word: 'Erschöpfung',
        meaningEn: 'exhaustion',
        meaningBn: 'চরম ক্লান্তি',
        article: 'die',
        pluralOrForms: 'die Erschöpfungen'
      },
      zustellen: {
        word: 'zustellen',
        meaningEn: 'to deliver (mail/messages)',
        meaningBn: 'পৌঁছে দেওয়া / ডেলিভার করা',
        pluralOrForms: 'stellt zu, stellte zu, hat zugestellt'
      },
      benachrichtigung: {
        word: 'Benachrichtigung',
        meaningEn: 'notification',
        meaningBn: 'নোটিফিকেশন / বিজ্ঞপ্তি',
        article: 'die',
        pluralOrForms: 'die Benachrichtigungen'
      }
    }
  },

  // =========================================================================
  // TEIL 3: 7 Situationen & 10 Anzeigen — Fragen 13 bis 19
  // =========================================================================
  {
    id: 'b1-l1-teil3',
    part: 3,
    level: 'B1',
    title: 'B1 Lektion 01 · Teil 3: Passende Angebote finden (Situationen 13–19 & Anzeigen a–j)',
    titleBn: 'B1 লেসন ০১ · অংশ ৩: পরিস্থিতি অনুযায়ী সঠিক বিজ্ঞাপন খুঁজে বের করা (১৩–১৯ ও a–j)',
    instruction: {
      en: 'Teil 3: Read situations 13–19 and advertisements a–j. Choose the matching ad letter (a–j), or choose "0" if no advertisement fits.',
      bn: 'Teil 3: ১৩ থেকে ১৯ নম্বর পরিস্থিতি এবং a থেকে j বিজ্ঞাপনগুলো পড়ুন। প্রতিটি পরিস্থিতির জন্য সঠিক বিজ্ঞাপনের অক্ষর (a–j) অথবা কোনোটি না মিললে "0" বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 3 Trick: Every single condition of the person (budget, used vs. new, online vs. in-person, target group) must match! If one key condition conflicts (e.g., someone wants used furniture, but the ad says "Keine Gebrauchtware"), eliminate it—the answer may be "0".',
      bn: 'গ্যেটে B1 Teil 3 ট্রিক: ব্যক্তির সব শর্ত (যেমন: দাম/বাজেট, পুরনো নাকি নতুন, অনলাইন নাকি সরাসরি) বিজ্ঞাপনে মিলতে হবে। ১টি মূল শর্তও বিপরীত হলে (যেমন: ব্যবহৃত ফার্নিচার খুঁজছেন, কিন্তু বিজ্ঞাপনে লেখা "Keine Gebrauchtware") সেটি বাদ দিন—সেক্ষেত্রে উত্তর "0" হবে!'
    },
    passage: `--- ANZEIGEN (a bis j) ---

[a] BüroDesign Exklusiv – Neue Möbel für moderne Firmen
Sie planen ein neues Großraumbüro? Wir liefern fabrikneue Designer-Schreibtische und Konferenzmöbel für Unternehmen in ganz Süddeutschland. Mindestbestellwert: 2.500 Euro. Keine Gebrauchtware. www.buerodesign-exklusiv.de

[b] Co-Working „KreativHub“ – Arbeiten in ruhiger Atmosphäre
Zu Hause fällt Ihnen die Decke auf den Kopf? Mieten Sie bei uns flexible 3-Tage-Pässe pro Woche! Unsere stille Fokuszone bietet schnelle Glasfaser-Verbindung, bequeme Sessel und die kostenlose Nutzung eines professionellen Farbdruckers. Ideal für Selbstständige!

[c] Business-Englisch für IT-Spezialisten
Sie arbeiten in einem internationalen Software-Team und möchten in Meetings sicherer sprechen? Abendkurs immer dienstags und donnerstags (18:30–20:00 Uhr), Niveau B2. Kleine Gruppen, zertifizierte Trainer.

[d] Sicher mobil arbeiten: Schutz für Laptop & Daten unterwegs
Ob im ICE, am Flughafen oder im Café – öffentliche WLAN-Netze sind oft unsicher. In unserem kompakten Wochenend-Workshop lernen Sie, wie Sie mit VPN-Verbindungen, Verschlüsselung und sicheren Passwörtern Firmendaten vor Cyber-Angriffen schützen.

[e] „DigitalTeam“ – IT-Schulungen direkt für kleine Betriebe
Sie möchten Ihre Mitarbeiter fit für die digitale Welt machen? Unser Trainer kommt direkt in Ihr Handwerks- oder Dienstleistungsunternehmen (bis 15 Personen) und erklärt verständlich den Umgang mit Cloud-Speichern sowie Videokonferenzen per Zoom und Teams.

[f] WebStudio Nord – Ihr digitaler Auftritt aus einer Hand
Sie starten ein eigenes Online-Geschäft? Wir gestalten Ihre moderne Firmenwebsite nach Ihren Wünschen und kümmern uns anschließend gegen eine günstige Monatspauschale um alle technischen Updates, Backups und die regelmäßige Wartung.

[g] EventTechnik Mietservice – Ausstattung für Messen & Tagungen
Sie organisieren eine Konferenz oder Schulung? Bei uns mieten Sie tageweise Beamer, große Bildschirme, Mikrofone und Laptops. Schnelle Lieferung direkt zum Veranstaltungsort. (Kein Verkauf an Privatpersonen.)

[h] Online-Akademie „DigitalFit“ – Projektmanagement im Team
Nach einer längeren Berufspause wieder durchstarten! Unser flexibler Online-Kurs zeigt Ihnen Schritt für Schritt, wie moderne Teams mit Tools wie Trello und Asana Aufgaben digital planen und Projekte erfolgreich steuern. Perfekt für Wiedereinsteiger!

[i] Nebenjob im Homeoffice gesucht?
Unser Kundenservice-Team sucht freundliche Telefonistinnen und Telefonisten (15 Stunden/Woche). Laptop wird gestellt, freie Zeiteinteilung, 14 Euro Stundenlohn. Bewerbung bitte per E-Mail an jobs@service-direkt.de.

[j] Gesund am Bildschirm – Ergonomie-Beratung bei Ihnen zu Hause
Rückenschmerzen oder Nackenverspannungen durch langes Sitzen? Eine erfahrene Physiotherapeutin besucht Sie direkt in Ihrem Homeoffice, stellt Ihren Schreibtisch und Stuhl optimal ein und entwickelt ein persönliches Fitnessprogramm für den Arbeitsalltag.`,
    questions: [
      {
        id: 'b1-l1-q13',
        prompt: {
          en: '13. Laura arbeitet selbstständig als Grafikdesignerin und sucht für drei Tage in der Woche einen ruhigen Arbeitsplatz außerhalb ihrer Wohnung, an dem sie auch einen Farbdrucker benutzen kann. (Freelance designer seeking a quiet desk 3 days/week outside home with a color printer.)',
          bn: '১৩. লরা একজন ফ্রিল্যান্স গ্রাফিক ডিজাইনার; বাসার বাইরে সপ্তাহে ৩ দিনের জন্য একটি নিরিবিলি কাজের জায়গা খুঁজছেন যেখানে কালার প্রিন্টার ব্যবহার করা যাবে।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'b',
        keyword: 'drei Tage / ruhig / Farbdrucker / selbstständig',
        synonym: 'ruhig ↔ stille Fokuszone; selbstständig ↔ für Selbstständige',
        evidence: 'Mieten Sie bei uns flexible 3-Tage-Pässe pro Woche! Unsere stille Fokuszone bietet schnelle Glasfaser-Verbindung, bequeme Sessel und die kostenlose Nutzung eines professionellen Farbdruckers. Ideal für Selbstständige!',
        evidenceSnippet: 'Mieten Sie bei uns flexible 3-Tage-Pässe pro Woche! Unsere stille Fokuszone bietet schnelle Glasfaser-Verbindung, bequeme Sessel und die kostenlose Nutzung eines professionellen Farbdruckers. Ideal für Selbstständige!',
        distractorTrap: {
          en: 'Check all four conditions: 3 days/week, quiet zone, color printer, and suitable for freelancers—only [b] satisfies all four.',
          bn: 'সবগুলো শর্ত (সপ্তাহে ৩ দিন, নিরিবিলি পরিবেশ, কালার প্রিন্টার ও ফ্রিল্যান্সার) কেবল বিজ্ঞাপন [b]-তেই পূরণ হয়েছে।'
        },
        xrayEn: 'Complete 4-point match with Co-Working Space [b].',
        xrayBn: 'চারটি শর্তের সবকটিই বিজ্ঞাপন [b]-তে হুবহু মিলে যায়।'
      },
      {
        id: 'b1-l1-q14',
        prompt: {
          en: '14. Herr Brandt leitet einen kleinen Handwerksbetrieb mit zehn Angestellten und möchte für sein Team einen Kurs buchen, damit alle besser mit Cloud-Programmen und Video-Meetings umgehen können. (Craft business owner with 10 staff looking for team training in cloud tools and video meetings.)',
          bn: '১৪. জনাব ব্রান্ট ১০ জন কর্মীর একটি ছোট কারিগরি ব্যবসা চালান এবং দলের সবার জন্য ক্লাউড প্রোগ্রাম ও ভিডিও মিটিং শেখানোর একটি কোর্স বুক করতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'e',
        keyword: 'Handwerksbetrieb / 10 Angestellte / Cloud / Video-Meetings',
        synonym: 'Video-Meetings ↔ Videokonferenzen; 10 Angestellte ↔ bis 15 Personen',
        evidence: 'Unser Trainer kommt direkt in Ihr Handwerks- oder Dienstleistungsunternehmen (bis 15 Personen) und erklärt verständlich den Umgang mit Cloud-Speichern sowie Videokonferenzen per Zoom und Teams.',
        evidenceSnippet: 'Unser Trainer kommt direkt in Ihr Handwerks- oder Dienstleistungsunternehmen (bis 15 Personen) und erklärt verständlich den Umgang mit Cloud-Speichern sowie Videokonferenzen per Zoom und Teams.',
        distractorTrap: {
          en: 'Exam Trap: Ad [h] also teaches digital tools, but it is an individual online course for career returners, not an in-company team training.',
          bn: 'পরীক্ষকের ফাঁদ: বিজ্ঞাপন [h]-এও ডিজিটাল টুল শেখানো হয়, কিন্তু তা ব্যক্তিগত অনলাইন কোর্স—ছোট কোম্পানির টিম ট্রেনিং নয়।'
        },
        xrayEn: 'Craft business + up to 15 people + cloud storage & video conferencing = Ad [e].',
        xrayBn: 'কারিগরি ব্যবসা (Handwerk), ১৫ জন পর্যন্ত কর্মী এবং ক্লাউড ও ভিডিও কনফারেন্স—সবই [e]-তে আছে।'
      },
      {
        id: 'b1-l1-q15',
        prompt: {
          en: '15. Miriam richtet sich zu Hause ein Büro ein und möchte dafür günstige, gebrauchte Möbel (einen Schreibtisch und einen Bürostuhl) kaufen. (Miriam wants to buy affordable, used desk and chair for her home office.)',
          bn: '১৫. মিরিয়াম বাসায় অফিস সাজানোর জন্য কম দামে ব্যবহৃত (সেকেন্ড-হ্যান্ড) ডেস্ক ও অফিস চেয়ার কিনতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: '0',
        keyword: 'günstig / gebrauchte Möbel / kaufen',
        synonym: 'gebrauchte Möbel (contradicted) ↔ Keine Gebrauchtware',
        evidence: 'Mindestbestellwert: 2.500 Euro. Keine Gebrauchtware.',
        evidenceSnippet: 'Mindestbestellwert: 2.500 Euro. Keine Gebrauchtware.',
        distractorTrap: {
          en: 'Classic "0" Trap: Ad [a] mentions desks and office furniture, tempting hasty readers, yet excludes private/used buyers ("Mindestbestellwert: 2.500 Euro. Keine Gebrauchtware."). Ad [g] only rents event tech.',
          bn: 'ক্লাসিক "0" ফাঁদ: বিজ্ঞাপন [a]-তে ফার্নিচারের কথা থাকলেও শেষে লেখা আছে "Mindestbestellwert: 2.500 Euro. Keine Gebrauchtware" (ব্যবহৃত পণ্য নয়)। আর [g] শুধু ভাড়া দেয়। তাই উত্তর "0"!'
        },
        xrayEn: 'Ad [a] sells only brand-new B2B furniture (min. 2,500 €); no ad sells cheap used home-office furniture -> 0.',
        xrayBn: 'কম দামে ব্যবহৃত ফার্নিচার বিক্রির কোনো বিজ্ঞাপন নেই ([a]-তে নতুন ও দামি ফার্নিচার)। তাই উত্তর "0"। '
      },
      {
        id: 'b1-l1-q16',
        prompt: {
          en: '16. Thomas arbeitet beruflich oft unterwegs im Zug oder im Café und sucht ein Training, um die Daten auf seinem Laptop sicher vor Hackern zu schützen. (Thomas often works in trains or cafés and wants training to protect his laptop data from hackers.)',
          bn: '১৬. থমাস প্রায়ই ট্রেনে বা ক্যাফেতে বসে কাজ করেন এবং হ্যাকারদের হাত থেকে ল্যাপটপের ডেটা নিরাপদ রাখার ট্রেনিং খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'd',
        keyword: 'Zug / Café / vor Hackern schützen',
        synonym: 'Zug ↔ ICE; vor Hackern schützen ↔ vor Cyber-Angriffen schützen',
        evidence: 'Ob im ICE, am Flughafen oder im Café – öffentliche WLAN-Netze sind oft unsicher. In unserem kompakten Wochenend-Workshop lernen Sie, wie Sie mit VPN-Verbindungen, Verschlüsselung und sicheren Passwörtern Firmendaten vor Cyber-Angriffen schützen.',
        evidenceSnippet: 'Ob im ICE, am Flughafen oder im Café – öffentliche WLAN-Netze sind oft unsicher. In unserem kompakten Wochenend-Workshop lernen Sie, wie Sie mit VPN-Verbindungen, Verschlüsselung und sicheren Passwörtern Firmendaten vor Cyber-Angriffen schützen.',
        distractorTrap: {
          en: 'Do not confuse general IT usage ([e]) with mobile IT security against cyber-attacks ([d]).',
          bn: 'সাধারণ আইটি ট্রেনিং ([e])-এর সাথে ভ্রমণকালীন সাইবার নিরাপত্তা ওয়ার্কশপ ([d])-কে গুলিয়ে ফেলবেন না।'
        },
        xrayEn: 'Mobile work (ICE/café) + data security against cyber attacks = Ad [d].',
        xrayBn: 'ট্রেন (ICE)/ক্যাফেতে বসে কাজের ডেটা সুরক্ষা ও সাইবার নিরাপত্তা সরাসরি [d]-তে রয়েছে।'
      },
      {
        id: 'b1-l1-q17',
        prompt: {
          en: '17. Sophie kehrt nach einer längeren Familienpause in den Beruf zurück und möchte online lernen, wie man digitale Projektplanungs-Programme im Team verwendet. (Sophie is returning after a family break and wants an online course on team project planning software.)',
          bn: '১৭. সোফি দীর্ঘ পারিবারিক বিরতির পর কাজে ফিরছেন এবং অনলাইনে টিমের সাথে ডিজিটাল প্রজেক্ট প্ল্যানিং প্রোগ্রাম ব্যবহার করা শিখতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'h',
        keyword: 'Familienpause / online lernen / Projektplanungs-Programme',
        synonym: 'Familienpause ↔ längeren Berufspause; Projektplanungs-Programme ↔ Projektmanagement / Tools wie Trello',
        evidence: 'Nach einer längeren Berufspause wieder durchstarten! Unser flexibler Online-Kurs zeigt Ihnen Schritt für Schritt, wie moderne Teams mit Tools wie Trello und Asana Aufgaben digital planen und Projekte erfolgreich steuern. Perfekt für Wiedereinsteiger!',
        evidenceSnippet: 'Nach einer längeren Berufspause wieder durchstarten! Unser flexibler Online-Kurs zeigt Ihnen Schritt für Schritt, wie moderne Teams mit Tools wie Trello und Asana Aufgaben digital planen und Projekte erfolgreich steuern. Perfekt für Wiedereinsteiger!',
        distractorTrap: {
          en: 'Notice "Wiedereinsteiger" (people returning after a break) and "Online-Kurs"—this uniquely identifies [h] over in-person business training [e].',
          bn: '"Wiedereinsteiger" (বিরতির পর কাজে ফেরা) এবং "Online-Kurs"—এই দুটি শর্ত স্পষ্টভাবে [h]-কে চিহ্নিত করে।'
        },
        xrayEn: 'Career break returnee + online format + digital team project planning = Ad [h].',
        xrayBn: 'বিরতির পর প্রত্যাবর্তন, অনলাইন কোর্স এবং প্রজেক্ট প্ল্যানিং টুল—সবই [h]-তে মিলে যায়।'
      },
      {
        id: 'b1-l1-q18',
        prompt: {
          en: '18. Ali hat vom vielen Sitzen am Computer starke Rückenschmerzen und sucht eine Fachperson, die ihn bei sich zu Hause berät und seinen Arbeitsplatz richtig einstellt. (Ali has back pain from sitting and seeks a specialist to visit his home and adjust his workspace.)',
          bn: '১৮. কম্পিউটারের সামনে বসে থাকার কারণে আলীর তীব্র পিঠে ব্যথা হয়েছে; তিনি এমন একজন বিশেষজ্ঞ খুঁজছেন যিনি তাঁর বাসায় এসে পরামর্শ দেবেন ও কাজের জায়গা ঠিক করে দেবেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'j',
        keyword: 'Rückenschmerzen / zu Hause berät / Arbeitsplatz einstellt',
        synonym: 'Fachperson ↔ Physiotherapeutin; Arbeitsplatz einstellt ↔ Schreibtisch und Stuhl optimal einstellt',
        evidence: 'Rückenschmerzen oder Nackenverspannungen durch langes Sitzen? Eine erfahrene Physiotherapeutin besucht Sie direkt in Ihrem Homeoffice, stellt Ihren Schreibtisch und Stuhl optimal ein',
        evidenceSnippet: 'Rückenschmerzen oder Nackenverspannungen durch langes Sitzen? Eine erfahrene Physiotherapeutin besucht Sie direkt in Ihrem Homeoffice, stellt Ihren Schreibtisch und Stuhl optimal ein',
        distractorTrap: {
          en: 'Verify the home-visit requirement: "besucht Sie direkt in Ihrem Homeoffice" matches "bei sich zu Hause".',
          bn: 'বাসায় এসে পরামর্শ দেওয়ার শর্তটি "besucht Sie direkt in Ihrem Homeoffice" দ্বারা নিশ্চিত হয়েছে।'
        },
        xrayEn: 'Back pain + physiotherapist home visit + ergonomic desk adjustment = Ad [j].',
        xrayBn: 'পিঠে ব্যথা, ফিজিওথেরাপিস্টের হোম ভিজিট এবং ডেস্ক সেটিং—সবই [j]-তে রয়েছে।'
      },
      {
        id: 'b1-l1-q19',
        prompt: {
          en: '19. Frau Keller gründet ein eigenes Online-Unternehmen und sucht Profis, die ihre Internetseite bauen und danach auch technisch betreuen. (Ms. Keller is starting an online business and needs pros to build and technically maintain her website.)',
          bn: '১৯. মিসেস কেলার নিজের অনলাইন ব্যবসা শুরু করছেন এবং এমন পেশাদার খুঁজছেন যারা তাঁর ওয়েবসাইট বানিয়ে দেবেন এবং পরেও টেকনিক্যাল দেখাশোনা করবেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'f',
        keyword: 'Internetseite bauen / technisch betreuen',
        synonym: 'Internetseite bauen ↔ Firmenwebsite gestalten; technisch betreuen ↔ technische Updates, Backups und Wartung',
        evidence: 'Wir gestalten Ihre moderne Firmenwebsite nach Ihren Wünschen und kümmern uns anschließend gegen eine günstige Monatspauschale um alle technischen Updates, Backups und die regelmäßige Wartung.',
        evidenceSnippet: 'Wir gestalten Ihre moderne Firmenwebsite nach Ihren Wünschen und kümmern uns anschließend gegen eine günstige Monatspauschale um alle technischen Updates, Backups und die regelmäßige Wartung.',
        distractorTrap: {
          en: 'Both website creation ("gestalten") and ongoing maintenance ("Updates, Backups und Wartung") are covered in [f].',
          bn: 'ওয়েবসাইট তৈরি এবং পরবর্তী টেকনিক্যাল রক্ষণাবেক্ষণ—দুটি চাহিদাই বিজ্ঞাপন [f]-এ সম্পূর্ণভাবে পূরণ হয়েছে।'
        },
        xrayEn: 'Website creation + monthly technical maintenance for an online business = Ad [f].',
        xrayBn: 'অনলাইন ব্যবসার ওয়েবসাইট তৈরি ও নিয়মিত রক্ষণাবেক্ষণ (Wartung) উভয়ই [f]-এ উপস্থিত।'
      }
    ],
    glossary: {
      mindestbestellwert: {
        word: 'Mindestbestellwert',
        meaningEn: 'minimum order value',
        meaningBn: 'সর্বনিম্ন অর্ডার মূল্য',
        article: 'der',
        pluralOrForms: 'die Mindestbestellwerte'
      },
      gebrauchtware: {
        word: 'Gebrauchtware',
        meaningEn: 'second-hand goods',
        meaningBn: 'ব্যবহৃত / পুরনো পণ্য',
        article: 'die',
        pluralOrForms: 'die Gebrauchtwaren'
      },
      selbstständige: {
        word: 'Selbstständige',
        meaningEn: 'self-employed person / freelancer',
        meaningBn: 'ফ্রিল্যান্সার / স্বনির্ভর পেশাজীবী',
        pluralOrForms: 'die Selbstständigen'
      },
      verschlüsselung: {
        word: 'Verschlüsselung',
        meaningEn: 'encryption',
        meaningBn: 'এনক্রিপশন / তথ্য সুরক্ষা',
        article: 'die',
        pluralOrForms: 'die Verschlüsselungen'
      },
      handwerksunternehmen: {
        word: 'Handwerksunternehmen',
        meaningEn: 'craft / trade business',
        meaningBn: 'কারিগরি / হস্তশিল্প প্রতিষ্ঠান',
        article: 'das',
        pluralOrForms: 'die Handwerksunternehmen'
      },
      wartung: {
        word: 'Wartung',
        meaningEn: 'maintenance',
        meaningBn: 'রক্ষণাবেক্ষণ',
        article: 'die',
        pluralOrForms: 'die Wartungen'
      },
      berufspause: {
        word: 'Berufspause',
        meaningEn: 'career break',
        meaningBn: 'কর্মজীবন থেকে বিরতি',
        article: 'die',
        pluralOrForms: 'die Berufspausen'
      },
      wiedereinsteiger: {
        word: 'Wiedereinsteiger',
        meaningEn: 'career returner',
        meaningBn: 'বিরতির পর কাজে ফেরা ব্যক্তি',
        article: 'der',
        pluralOrForms: 'die Wiedereinsteiger'
      },
      nackenverspannungen: {
        word: 'Nackenverspannungen',
        meaningEn: 'neck tension / stiffness',
        meaningBn: 'ঘাড়ের পেশি শক্ত হয়ে যাওয়া / ব্যথা',
        pluralOrForms: 'die Nackenverspannung (Sg.)'
      }
    }
  },

  // =========================================================================
  // TEIL 4: 7 Leserbriefe (Meinungen) — Fragen 20 bis 26
  // =========================================================================
  {
    id: 'b1-l1-teil4',
    part: 4,
    level: 'B1',
    title: 'B1 Lektion 01 · Teil 4: Leserbriefe – „Soll es ein gesetzliches Recht auf Homeoffice geben?“',
    titleBn: 'B1 লেসন ০১ · অংশ ৪: পাঠকের চিঠি – „জার্মানিতে কি হোম-অফিসের আইনি অধিকার থাকা উচিত?“',
    instruction: {
      en: 'Teil 4: Read the 7 reader comments (20–26) and decide whether each person is in favor of a legal right to work from home (Ja) or against it (Nein).',
      bn: 'Teil 4: ৭ জন পাঠকের মতামত (২০–২৬) পড়ুন এবং প্রতিটি পাঠক হোম-অফিসের আইনি অধিকারের পক্ষে (Ja) নাকি বিপক্ষে (Nein) তা নির্ধারণ করুন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 4 Trick: Watch for the "Yes, BUT..." structure! Several writers praise Homeoffice in the first sentence, then use "aber", "trotzdem", or "jedoch" to reject a LAW ("ein Gesetz"). Always answer about the proposed law, not Homeoffice in general!',
      bn: 'গ্যেটে B1 Teil 4 ট্রিক: "হ্যাঁ, কিন্তু..." (Ja, ABER...) ধরনের ফাঁদে সতর্ক থাকুন! অনেকেই প্রথম বাক্যে হোম-অফিসের প্রশংসা করে পরের বাক্যে "aber" বা "trotzdem" দিয়ে **আইনের (ein Gesetz)** বিরোধিতা করেন। উত্তর দিতে হবে আইনের পক্ষে নাকি বিপক্ষে—সাধারণ হোম-অফিস নিয়ে নয়!'
    },
    passage: `Debatte der Woche: „Soll es in Deutschland ein gesetzliches Recht auf Homeoffice geben?“

[20] Markus, 42, Softwareentwickler:
Ich arbeite seit drei Jahren fast nur noch von zu Hause und bin dadurch viel zufriedener. Ich spare jeden Tag fast zwei Stunden auf der Autobahn und habe abends mehr Zeit für meine Kinder. Wenn ein Gesetz dafür sorgt, dass noch mehr Menschen diese Chance bekommen, profitieren am Ende alle – die Beschäftigten und auch das Klima. Ich bin klar dafür!

[21] Sabine, 55, Krankenschwester:
In meinem Beruf im Krankenhaus gibt es kein Homeoffice. Genauso geht es Busfahrern, Verkäuferinnen oder Handwerkern. Wenn der Staat jetzt ein solches Gesetz macht, entsteht eine unfaire Zwei-Klassen-Gesellschaft: Die einen sitzen bequem im Wohnzimmer, während die anderen jeden Morgen früh raus müssen. Deshalb halte ich von dieser Idee überhaupt nichts.

[22] Tobias, 29, Buchhalter:
In meiner Firma erlaubt der Chef kein Homeoffice, obwohl wir unsere Arbeit komplett am Computer erledigen. Er sagt einfach, er möchte uns im Büro sehen. Ohne eine gesetzliche Regelung wird sich bei so altmodischen Vorgesetzten niemals etwas ändern. Natürlich geht es nicht in jedem Job, aber dort, wo es technisch möglich ist, muss der Staat die Arbeitnehmer schützen.

[23] Elena, 38, Personalleiterin:
Grundsätzlich finde ich mobiles Arbeiten sinnvoll, aber ein starres Gesetz aus Berlin hilft uns in der Praxis nicht weiter. Jedes Unternehmen hat eigene Abläufe und Kundenwünsche. Wenn der Gesetzgeber alles genau vorschreibt, bekommen wir nur noch mehr Bürokratie und Konflikte zwischen Teams. Firmen und Mitarbeiter sollten das lieber direkt miteinander vereinbaren.

[24] Karsten, 51, Teamleiter:
Seit viele Kollegen ständig zu Hause bleiben, leidet bei uns die Zusammenarbeit enorm. Junge Auszubildende lernen viel weniger, weil niemand mehr neben ihnen sitzt und Fragen schnell beantwortet. Ein Recht auf Homeoffice würde diese Entwicklung noch verstärken. Für den Zusammenhalt im Betrieb ist das der falsche Weg.

[25] Nadine, 34, Projektmanagerin:
Die Mieten in den Großstädten sind kaum noch bezahlbar. Dank Homeoffice könnten viel mehr Familien aufs Land ziehen, wo das Leben günstiger ist, und trotzdem ihren guten Job in der Stadt behalten. Außerdem hilft es Eltern, Beruf und Familie besser zu kombinieren. Ein entsprechendes Gesetz ist längst überfällig.

[26] Lukas, 46, Ingenieur:
Ich schätze es wirklich sehr, an zwei Tagen in der Woche in Ruhe zu Hause arbeiten zu können. Trotzdem braucht es dafür keinen Zwang durch den Staat. In den meisten modernen Betrieben gibt es längst gute freiwillige Lösungen. Ein Gesetz führt nur zu langen Gerichtsstreits, wenn ein Antrag mal abgelehnt wird.`,
    questions: [
      {
        id: 'b1-l1-q20',
        prompt: {
          en: '20. Ist Markus für ein gesetzliches Recht auf Homeoffice? (Is Markus in favor of a legal right to work from home?)',
          bn: '২০. মার্কুস কি হোম-অফিসের আইনি অধিকারের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'Gesetz / klar dafür',
        synonym: 'Ja ↔ Ich bin klar dafür!',
        evidence: 'Wenn ein Gesetz dafür sorgt, dass noch mehr Menschen diese Chance bekommen, profitieren am Ende alle – die Beschäftigten und auch das Klima. Ich bin klar dafür!',
        evidenceSnippet: 'Wenn ein Gesetz dafür sorgt, dass noch mehr Menschen diese Chance bekommen, profitieren am Ende alle – die Beschäftigten und auch das Klima. Ich bin klar dafür!',
        distractorTrap: {
          en: 'Direct opinion with no reversal; the final sentence explicitly confirms his support.',
          bn: 'কোনো ঘোরানো ফাঁদ নেই; শেষ বাক্যেই তিনি সরাসরি সমর্থন জানিয়েছেন।'
        },
        xrayEn: 'Argues that everyone and the climate benefit from a law, ending with "Ich bin klar dafür!".',
        xrayBn: 'আইনের ফলে সবাই ও পরিবেশ লাভবান হবে বলে তিনি স্পষ্টভাবে পক্ষে (Ja) মত দিয়েছেন।'
      },
      {
        id: 'b1-l1-q21',
        prompt: {
          en: '21. Ist Sabine für ein gesetzliches Recht auf Homeoffice? (Is Sabine in favor of a legal right to work from home?)',
          bn: '২১. সাবিনে কি হোম-অফিসের আইনি অধিকারের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'unfair / halte ... überhaupt nichts',
        synonym: 'Nein ↔ halte von dieser Idee überhaupt nichts',
        evidence: 'Deshalb halte ich von dieser Idee überhaupt nichts.',
        evidenceSnippet: 'Deshalb halte ich von dieser Idee überhaupt nichts.',
        distractorTrap: {
          en: 'Idiom Check: "von etwas überhaupt nichts halten" means to completely disapprove of something.',
          bn: 'বাগধারা চিনুন: "von dieser Idee überhaupt nichts halten" মানে এই প্রস্তাবকে একদমই সমর্থন না করা।'
        },
        xrayEn: 'Calls it an unfair two-tier society and rejects the idea completely.',
        xrayBn: 'একে অন্যায্য দুই শ্রেণির সমাজ উল্লেখ করে তিনি প্রস্তাবটি পুরোপুরি নাকচ করেছেন।'
      },
      {
        id: 'b1-l1-q22',
        prompt: {
          en: '22. Ist Tobias für ein gesetzliches Recht auf Homeoffice? (Is Tobias in favor of a legal right to work from home?)',
          bn: '২২. টোবিয়াস কি হোম-অফিসের আইনি অধিকারের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'gesetzliche Regelung / Staat schützen',
        synonym: 'Ja ↔ Ohne gesetzliche Regelung ändert sich nichts / Staat muss Arbeitnehmer schützen',
        evidence: 'Ohne eine gesetzliche Regelung wird sich bei so altmodischen Vorgesetzten niemals etwas ändern.',
        evidenceSnippet: 'Ohne eine gesetzliche Regelung wird sich bei so altmodischen Vorgesetzten niemals etwas ändern.',
        distractorTrap: {
          en: 'Exam Trap: He concedes "Natürlich geht es nicht in jedem Job", which might sound negative—but his main argument demands state legislation where possible.',
          bn: 'পরীক্ষকের ফাঁদ: "সব চাকরিতে সম্ভব নয়"—এই কথাটি পড়ে বিভ্রান্ত হবেন না; তাঁর মূল দাবি হলো যেখানে সম্ভব সেখানে অবশ্যই আইনি নিয়ম থাকতে হবে।'
        },
        xrayEn: 'Despite noting job exceptions, he insists a legal rule is necessary against old-fashioned bosses.',
        xrayBn: 'কিছু সীমাবদ্ধতা মেনে নিয়েও তিনি সেকেলে বসদের মোকাবিলায় আইনের পক্ষে অবস্থান নিয়েছেন।'
      },
      {
        id: 'b1-l1-q23',
        prompt: {
          en: '23. Ist Elena für ein gesetzliches Recht auf Homeoffice? (Is Elena in favor of a legal right to work from home?)',
          bn: '২৩. এলেনা কি হোম-অফিসের আইনি অধিকারের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'aber / starres Gesetz / Bürokratie',
        synonym: 'Nein ↔ ein starres Gesetz hilft uns ... nicht weiter',
        evidence: 'Grundsätzlich finde ich mobiles Arbeiten sinnvoll, aber ein starres Gesetz aus Berlin hilft uns in der Praxis nicht weiter.',
        evidenceSnippet: 'Grundsätzlich finde ich mobiles Arbeiten sinnvoll, aber ein starres Gesetz aus Berlin hilft uns in der Praxis nicht weiter.',
        distractorTrap: {
          en: 'Classic "Yes, BUT..." Trap: Elena likes mobile work ("sinnvoll"), then uses "aber" to reject the rigid law!',
          bn: 'ক্লাসিক "হ্যাঁ, কিন্তু..." ফাঁদ: এলেনা মোবাইল কাজকে ভালো বললেও "aber" দিয়ে কঠোর আইনটিকে সরাসরি প্রত্যাখ্যান করেছেন!'
        },
        xrayEn: 'Pro mobile work ≠ pro law. The "aber" pivot argues against bureaucracy from a Berlin law.',
        xrayBn: 'মোবাইল কাজ পছন্দ করলেও "aber"-এর পরের অংশে তিনি আইনের বিরুদ্ধে মত দিয়েছেন।'
      },
      {
        id: 'b1-l1-q24',
        prompt: {
          en: '24. Ist Karsten für ein gesetzliches Recht auf Homeoffice? (Is Karsten in favor of a legal right to work from home?)',
          bn: '২৪. কার্স্টেন কি হোম-অফিসের আইনি অধিকারের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'leidet / falscher Weg',
        synonym: 'Nein ↔ ist das der falsche Weg',
        evidence: 'Ein Recht auf Homeoffice würde diese Entwicklung noch verstärken. Für den Zusammenhalt im Betrieb ist das der falsche Weg.',
        evidenceSnippet: 'Ein Recht auf Homeoffice würde diese Entwicklung noch verstärken. Für den Zusammenhalt im Betrieb ist das der falsche Weg.',
        distractorTrap: {
          en: 'Clear negative position: teamwork and apprentice training suffer, and he calls it "der falsche Weg" (the wrong path).',
          bn: 'স্পষ্ট বিপক্ষে অবস্থান: টিমওয়ার্ক ও শিক্ষানবিশদের শেখার ক্ষতি হয় এবং তিনি একে "ভুল পথ" বলেছেন।'
        },
        xrayEn: 'Warns against weakening team cohesion and calls a legal right the wrong path.',
        xrayBn: 'দলের সংহতি নষ্ট হওয়ার আশঙ্কায় তিনি একে ভুল পথ (Nein) বলেছেন।'
      },
      {
        id: 'b1-l1-q25',
        prompt: {
          en: '25. Ist Nadine für ein gesetzliches Recht auf Homeoffice? (Is Nadine in favor of a legal right to work from home?)',
          bn: '২৫. নাডিন কি হোম-অফিসের আইনি অধিকারের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'längst überfällig',
        synonym: 'Ja ↔ Gesetz ist längst überfällig',
        evidence: 'Ein entsprechendes Gesetz ist längst überfällig.',
        evidenceSnippet: 'Ein entsprechendes Gesetz ist längst überfällig.',
        distractorTrap: {
          en: 'Vocabulary Trap: "längst überfällig" means "long overdue" (strongly in favor), NOT "unnecessary"!',
          bn: 'শব্দার্থের ফাঁদ: "längst überfällig" মানে "অনেক আগেই দরকার ছিল" (জোরালো সমর্থন), "অপ্রয়োজনীয়" নয়!'
        },
        xrayEn: 'Highlights cheaper rural living & work-family balance, concluding the law is long overdue.',
        xrayBn: 'গ্রামে কম খরচে থাকা ও পারিবারিক সুবিধার কথা বলে তিনি আইনটি অনেক আগেই দরকার ছিল বলে মত দিয়েছেন।'
      },
      {
        id: 'b1-l1-q26',
        prompt: {
          en: '26. Ist Lukas für ein gesetzliches Recht auf Homeoffice? (Is Lukas in favor of a legal right to work from home?)',
          bn: '২৬. লুকাস কি হোম-অফিসের আইনি অধিকারের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'Trotzdem / keinen Zwang',
        synonym: 'Nein ↔ braucht es dafür keinen Zwang durch den Staat',
        evidence: 'Trotzdem braucht es dafür keinen Zwang durch den Staat.',
        evidenceSnippet: 'Trotzdem braucht es dafür keinen Zwang durch den Staat.',
        distractorTrap: {
          en: 'Second "Pro Homeoffice, Contra Law" Trap: Lukas loves working from home 2 days/week, yet says "Trotzdem" to reject state compulsion!',
          bn: 'আরেকটি "হোম-অফিসের পক্ষে, আইনের বিপক্ষে" ফাঁদ: তিনি নিজে বাসায় কাজ করা পছন্দ করলেও "Trotzdem" বলে রাষ্ট্রীয় আইনের বিরোধিতা করেছেন!'
        },
        xrayEn: 'Enjoys voluntary home office, but opposes state compulsion ("keinen Zwang durch den Staat").',
        xrayBn: 'স্বেচ্ছামূলক হোম-অফিস পছন্দ করলেও সরকারি বাধ্যবাধকতা বা আইনের বিপক্ষে।'
      }
    ],
    glossary: {
      gesetzlich: {
        word: 'gesetzlich',
        meaningEn: 'legal / statutory',
        meaningBn: 'আইনি / আইনগত'
      },
      profitieren: {
        word: 'profitieren',
        meaningEn: 'to benefit / profit',
        meaningBn: 'লাভবান হওয়া',
        pluralOrForms: 'profitiert, profitierte, hat profitiert'
      },
      vorgesetzten: {
        word: 'Vorgesetzten',
        meaningEn: 'supervisors / bosses',
        meaningBn: 'উর্ধ্বতন কর্মকর্তা / বস',
        pluralOrForms: 'der Vorgesetzte (Sg.)'
      },
      starr: {
        word: 'starr',
        meaningEn: 'rigid / inflexible',
        meaningBn: 'কঠোর / অনমনীয়',
        pluralOrForms: 'starrer, am starrsten'
      },
      bürokratie: {
        word: 'Bürokratie',
        meaningEn: 'bureaucracy / red tape',
        meaningBn: 'আমলাতন্ত্র / কাগজপত্রের জটিলতা',
        article: 'die'
      },
      auszubildende: {
        word: 'Auszubildende',
        meaningEn: 'apprentices / trainees',
        meaningBn: 'শিক্ষানবিশ',
        pluralOrForms: 'der/die Auszubildende (Sg.)'
      },
      zusammenhalt: {
        word: 'Zusammenhalt',
        meaningEn: 'cohesion / solidarity',
        meaningBn: 'সংহতি / একতা',
        article: 'der'
      },
      überfällig: {
        word: 'überfällig',
        meaningEn: 'overdue',
        meaningBn: 'বিলম্বিত / অনেক আগেই প্রয়োজনীয়'
      },
      zwang: {
        word: 'Zwang',
        meaningEn: 'compulsion / force',
        meaningBn: 'বাধ্যবাধকতা / জোর',
        article: 'der',
        pluralOrForms: 'die Zwänge'
      }
    }
  },

  // =========================================================================
  // TEIL 5: Richtlinien / Hausordnung — Fragen 27 bis 30
  // =========================================================================
  {
    id: 'b1-l1-teil5',
    part: 5,
    level: 'B1',
    title: 'B1 Lektion 01 · Teil 5: Richtlinien für mobiles Arbeiten bei der MediaWerk GmbH',
    titleBn: 'B1 লেসন ০১ · অংশ ৫: অফিস ও মোবাইল কাজের প্রাতিষ্ঠানিক নিয়মাবলী (MediaWerk GmbH)',
    instruction: {
      en: 'Teil 5: Read the company guidelines and choose the correct answer (a, b, or c) for questions 27–30.',
      bn: 'Teil 5: প্রতিষ্ঠানের নিয়মাবলী পড়ুন এবং ২৭ থেকে ৩০ নম্বর প্রশ্নের সঠিক উত্তর (a, b অথবা c) বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 5 Trick: Use the numbered section headings to jump straight to the exact rule! Pay close attention to modals and limits like "mindestens", "ausschließlich", "spätestens", and "nicht".',
      bn: 'গ্যেটে B1 Teil 5 ট্রিক: সংখ্যাসহ শিরোনাম দেখে দ্রুত সঠিক অনুচ্ছেদে চলে যান! "mindestens" (কমপক্ষে), "ausschließlich" (শুধুমাত্র), "spätestens" (সর্বশেষ)-এর মতো শব্দের প্রতি বিশেষ নজর দিন।'
    },
    passage: `MediaWerk GmbH – Richtlinien für Büroalltag und mobiles Arbeiten (Stand: Mai)

1. Anwesenheit und Arbeitszeit
Alle Vollzeitbeschäftigten können bis zu drei Tage pro Woche mobil arbeiten. Mindestens zwei Tage pro Woche ist die persönliche Anwesenheit im Büro verpflichtend, um den Austausch im Team zu sichern. Die genauen Bürotage werden jeden Monat im Teamkalender abgestimmt. Während der Kernarbeitszeit von 10:00 bis 15:00 Uhr müssen alle Mitarbeiter telefonisch und per Chat erreichbar sein.

2. Nutzung von Firmengeräten
Jede Mitarbeiterin und jeder Mitarbeiter erhält einen Firmenlaptop sowie ein Diensthandy. Diese Geräte sind Eigentum des Unternehmens und dürfen ausschließlich für berufliche Aufgaben genutzt werden. Das Herunterladen privater Programme, Spiele oder Filme ist streng untersagt. Auch Familienmitglieder dürfen die Geräte nicht mitbenutzen.

3. Krankheit im Homeoffice
Sollten Sie an einem geplanten Homeoffice-Tag erkranken, gelten dieselben Regeln wie im Büro: Bitte melden Sie sich spätestens bis 9:00 Uhr morgens telefonisch oder per E-Mail bei Ihrer Teamleitung ab. Im Krankheitsfall besteht keine Pflicht, an Online-Meetings teilzunehmen oder E-Mails zu lesen. Bei einer Krankheitsdauer von mehr als drei Tagen ist eine ärztliche Bescheinigung erforderlich.

4. Datenschutz und vertrauliche Dokumente
Sowohl im Büro als auch am häuslichen Arbeitsplatz muss der Datenschutz jederzeit eingehalten werden. Verlassen Sie Ihren Schreibtisch, müssen Sie den Computerbildschirm sofort sperren. Passwörter dürfen niemals auf Zetteln notiert werden. Gedruckte Unterlagen mit Kundendaten dürfen zu Hause nicht einfach in den normalen Hausmüll geworfen werden, sondern müssen im Büro im speziellen Aktenvernichter entsorgt werden.`,
    questions: [
      {
        id: 'b1-l1-q27',
        prompt: {
          en: '27. Was gilt für die Arbeit im Büro?\na) Vollzeitkräfte müssen pro Woche an mindestens zwei Tagen ins Büro kommen.\nb) Mitarbeiter dürfen selbst entscheiden, ob sie das ganze Jahr von zu Hause arbeiten.\nc) Alle Beschäftigten müssen an allen Tagen bis 18 Uhr erreichbar sein.\n(What applies to office work? a) Full-time staff must come in at least 2 days/week. b) Staff can work from home all year. c) Everyone must be reachable until 6 PM.)',
          bn: '২৭. অফিসের কাজের ক্ষেত্রে কী নিয়ম প্রযোজ্য?\na) পূর্ণকালীন কর্মীদের সপ্তাহে অন্তত দুই দিন অফিসে আসতে হবে।\nb) কর্মীরা চাইলে সারা বছর বাড়ি থেকে কাজ করার সিদ্ধান্ত নিতে পারবেন।\nc) সব কর্মীকে প্রতিদিন সন্ধ্যা ৬টা পর্যন্ত যোগাযোগযোগ্য থাকতে হবে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'mindestens zwei Tage / Büro',
        synonym: 'ins Büro kommen müssen ↔ Anwesenheit im Büro verpflichtend',
        evidence: 'Mindestens zwei Tage pro Woche ist die persönliche Anwesenheit im Büro verpflichtend, um den Austausch im Team zu sichern.',
        evidenceSnippet: 'Mindestens zwei Tage pro Woche ist die persönliche Anwesenheit im Büro verpflichtend, um den Austausch im Team zu sichern.',
        distractorTrap: {
          en: 'Time Trap: Option (c) alters the core hours (10:00 to 15:00) to "bis 18 Uhr".',
          bn: 'সময়ের ফাঁদ: অপশন (c)-তে মূল সময় (১০:০০–১৫:০০) বদলে সন্ধ্যা ১৮টা বলা হয়েছে।'
        },
        xrayEn: 'Section 1 makes office attendance mandatory ("verpflichtend") for at least 2 days per week.',
        xrayBn: 'ধারা ১ অনুযায়ী সপ্তাহে অন্তত ২ দিন অফিসে উপস্থিত থাকা বাধ্যতামূলক।'
      },
      {
        id: 'b1-l1-q28',
        prompt: {
          en: '28. Wie darf der Firmenlaptop verwendet werden?\na) Am Wochenende dürfen auch Kinder das Gerät für die Schule nutzen.\nb) Man darf darauf private Filme speichern, wenn genügend Platz vorhanden ist.\nc) Das Gerät ist nur für die Arbeit gedacht.\n(How may the company laptop be used? a) Children may use it on weekends. b) Private movies can be saved if there is space. c) The device is intended only for work.)',
          bn: '২৮. কোম্পানির ল্যাপটপ কীভাবে ব্যবহার করা যাবে?\na) ছুটির দিনে বাচ্চারাও স্কুলের কাজে ডিভাইসটি ব্যবহার করতে পারবে।\nb) পর্যাপ্ত জায়গা থাকলে এতে ব্যক্তিগত মুভি সেভ করা যাবে।\nc) ডিভাইসটি শুধুমাত্র অফিসের কাজের জন্য নির্ধারিত।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        keyword: 'nur für die Arbeit',
        synonym: 'nur für die Arbeit ↔ ausschließlich für berufliche Aufgaben',
        evidence: 'Diese Geräte sind Eigentum des Unternehmens und dürfen ausschließlich für berufliche Aufgaben genutzt werden.',
        evidenceSnippet: 'Diese Geräte sind Eigentum des Unternehmens und dürfen ausschließlich für berufliche Aufgaben genutzt werden.',
        distractorTrap: {
          en: 'Both (a) and (b) directly violate Section 2 ("streng untersagt" / "nicht mitbenutzen").',
          bn: 'অপশন (a) এবং (b) উভয়ই ধারা ২-এর স্পষ্ট নিষেধাজ্ঞার ("streng untersagt" / "nicht mitbenutzen") বিপরীত।'
        },
        xrayEn: '"ausschließlich für berufliche Aufgaben" = exclusively for work tasks -> (c).',
        xrayBn: '"ausschließlich für berufliche Aufgaben" মানে শুধুমাত্র পেশাগত কাজের জন্য—তাই (c)।'
      },
      {
        id: 'b1-l1-q29',
        prompt: {
          en: '29. Was müssen Mitarbeiter tun, wenn sie im Homeoffice krank werden?\na) Sie müssen trotz Krankheit an kurzen Online-Besprechungen teilnehmen.\nb) Sie informieren ihre Teamleitung bis spätestens 9 Uhr über ihre Krankheit.\nc) Sie müssen bereits am ersten Tag ein Attest vom Arzt einreichen.\n(What must staff do if ill in home office? a) Join short online meetings anyway. b) Inform their team lead by 9 AM at the latest. c) Submit a doctor’s note on day one.)',
          bn: '২৯. হোম-অফিসে কর্মীরা অসুস্থ হলে কী করতে হবে?\na) অসুস্থ থাকা সত্ত্বেও ছোট অনলাইন মিটিংয়ে অংশ নিতে হবে।\nb) সকাল ৯টার মধ্যে টিম লিডারকে অসুস্থতার কথা জানাতে হবে।\nc) প্রথম দিনেই ডাক্তারের সার্টিফিকেট জমা দিতে হবে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'krank werden / bis 9 Uhr',
        synonym: 'informieren ↔ sich abmelden',
        evidence: 'Bitte melden Sie sich spätestens bis 9:00 Uhr morgens telefonisch oder per E-Mail bei Ihrer Teamleitung ab.',
        evidenceSnippet: 'Bitte melden Sie sich spätestens bis 9:00 Uhr morgens telefonisch oder per E-Mail bei Ihrer Teamleitung ab.',
        distractorTrap: {
          en: 'Number Trap: Option (c) says "am ersten Tag", whereas Section 3 requires a doctor’s certificate only after MORE than three days!',
          bn: 'সংখ্যার ফাঁদ: অপশন (c)-তে "প্রথম দিনেই" বলা হয়েছে, কিন্তু ধারা ৩ অনুযায়ী ডাক্তারের কাগজ লাগে ৩ দিনের বেশি অসুস্থ হলে!'
        },
        xrayEn: 'Section 3 requires notifying the team lead by 9:00 AM at the latest; no meetings are required while sick.',
        xrayBn: 'সকাল ৯টার মধ্যে টিম লিডারকে জানাতে হবে এবং অসুস্থ অবস্থায় কোনো মিটিং করতে হবে না।'
      },
      {
        id: 'b1-l1-q30',
        prompt: {
          en: '30. Welche Regel gilt für gedruckte Kundendaten im Homeoffice?\na) Sie dürfen nicht in den normalen Papierkorb oder Hausmüll zu Hause geworfen werden.\nb) Man muss sie gemeinsam mit den Passwörtern auf dem Schreibtisch aufbewahren.\nc) Sie müssen jeden Abend abfotografiert und per Mail verschickt werden.\n(Which rule applies to printed customer data at home? a) They must not be thrown into normal household trash. b) Keep them with passwords on the desk. c) Photograph and email them nightly.)',
          bn: '৩০. বাসায় প্রিন্ট করা গ্রাহকের তথ্যের ক্ষেত্রে কী নিয়ম প্রযোজ্য?\na) এগুলো বাসার সাধারণ ময়লার ঝুড়িতে ফেলা যাবে না।\nb) পাসওয়ার্ডের সাথে এগুলো টেবিলে গুছিয়ে রাখতে হবে।\nc) প্রতিদিন সন্ধ্যায় এগুলোর ছবি তুলে মেইল করতে হবে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'gedruckte Kundendaten / Hausmüll',
        synonym: 'nicht in den normalen Hausmüll ↔ dürfen ... nicht einfach in den normalen Hausmüll geworfen werden',
        evidence: 'Gedruckte Unterlagen mit Kundendaten dürfen zu Hause nicht einfach in den normalen Hausmüll geworfen werden, sondern müssen im Büro im speziellen Aktenvernichter entsorgt werden.',
        evidenceSnippet: 'Gedruckte Unterlagen mit Kundendaten dürfen zu Hause nicht einfach in den normalen Hausmüll geworfen werden, sondern müssen im Büro im speziellen Aktenvernichter entsorgt werden.',
        distractorTrap: {
          en: 'Option (b) violates the strict ban on writing passwords down on paper notes.',
          bn: 'অপশন (b) কাগজে পাসওয়ার্ড লিখে রাখার নিষেধাজ্ঞার সম্পূর্ণ বিরোধী।'
        },
        xrayEn: 'Printed customer documents must be shredded at the office, never thrown into household trash.',
        xrayBn: 'প্রিন্ট করা গ্রাহক নথি বাসার সাধারণ ময়লায় ফেলা নিষেধ; এগুলো অফিসের শ্রেডারে নষ্ট করতে হবে।'
      }
    ],
    glossary: {
      anwesenheit: {
        word: 'Anwesenheit',
        meaningEn: 'presence / attendance',
        meaningBn: 'উপস্থিতি',
        article: 'die'
      },
      verpflichtend: {
        word: 'verpflichtend',
        meaningEn: 'mandatory / compulsory',
        meaningBn: 'বাধ্যতামূলক'
      },
      kernarbeitszeit: {
        word: 'Kernarbeitszeit',
        meaningEn: 'core working hours',
        meaningBn: 'মূল কর্মঘণ্টা',
        article: 'die',
        pluralOrForms: 'die Kernarbeitszeiten'
      },
      ausschließlich: {
        word: 'ausschließlich',
        meaningEn: 'exclusively / solely',
        meaningBn: 'একচেটিয়াভাবে / শুধুমাত্র'
      },
      untersagt: {
        word: 'untersagt',
        meaningEn: 'prohibited / forbidden',
        meaningBn: 'নিষিদ্ধ',
        pluralOrForms: 'untersagen, untersagte, hat untersagt'
      },
      bescheinigung: {
        word: 'Bescheinigung',
        meaningEn: 'certificate / official note',
        meaningBn: 'সনদপত্র / লিখিত প্রমাণপত্র',
        article: 'die',
        pluralOrForms: 'die Bescheinigungen'
      },
      vertraulich: {
        word: 'vertrauliche',
        meaningEn: 'confidential',
        meaningBn: 'গোপনীয়',
        pluralOrForms: 'vertraulich (Grundform)'
      },
      sperren: {
        word: 'sperren',
        meaningEn: 'to lock / block',
        meaningBn: 'লক করা / বন্ধ করা',
        pluralOrForms: 'sperrt, sperrte, hat gesperrt'
      },
      aktenvernichter: {
        word: 'Aktenvernichter',
        meaningEn: 'paper shredder',
        meaningBn: 'কাগজ কাটার মেশিন (শ্রেডার)',
        article: 'der',
        pluralOrForms: 'die Aktenvernichter'
      }
    }
  }
]