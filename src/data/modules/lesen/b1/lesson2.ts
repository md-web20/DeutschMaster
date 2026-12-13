import type { ReadingExercise } from '../../../../types/modules'

export const lesenB1Lesson2: ReadingExercise[] = [
  // =========================================================================
  // TEIL 1: Blogbeitrag (~300 Wörter) — Fragen 1 bis 6
  // =========================================================================
  {
    id: 'b1-l2-teil1',
    part: 1,
    level: 'B1',
    title: 'B1 Lektion 02 · Teil 1: Vom Hörsaal in die Werkstatt (Blogbeitrag)',
    titleBn: 'B1 লেসন ০২ · অংশ ১: বিশ্ববিদ্যালয়ের লেকচার হল থেকে কারখানার ওয়ার্কশপে (ব্লগ পোস্ট)',
    instruction: {
      en: 'Teil 1: Read the blog post carefully and decide if statements 1–6 are Richtig (True) or Falsch (False).',
      bn: 'Teil 1: ব্লগ পোস্টটি মনোযোগ দিয়ে পড়ুন এবং ১ থেকে ৬ নম্বর বক্তব্যগুলো সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 1 Trick: Pay attention to time markers ("direkt nach dem Abitur" vs. "zuerst studiert") and emotional changes over time ("anfangs besorgt" vs. "heute stolz"). Examiners love testing whether something was true from the start or only changed later.',
      bn: 'গ্যেটে B1 Teil 1 ট্রিক: সময়ের উল্লেখ ("direkt nach dem Abitur" বনাম "zuerst studiert") এবং সময়ের সাথে মত পরিবর্তনের ("শুরুতে চিন্তিত" বনাম "এখন গর্বিত") দিকে খেয়াল রাখুন। পরীক্ষকরা প্রায়ই শুরু ও শেষের ঘটনা গুলিয়ে ফাঁদ পাতেন।'
    },
    passage: `Warum ich mein Studium abgebrochen und eine duale Ausbildung begonnen habe

Hallo zusammen!
Heute möchte ich euch von meinem beruflichen Neustart erzählen. Direkt nach dem Abitur habe ich erst einmal Betriebswirtschaftslehre an der Universität in Stuttgart studiert, weil damals fast alle aus meiner Klasse an die Uni gegangen sind. Doch nach drei Semestern voller trockener Theorie merkte ich, dass ich lieber praktisch mit meinen Händen arbeiten möchte. Deshalb habe ich mich vor einem Jahr für eine duale Ausbildung zur Mechatronikerin bei einem mittelständischen Maschinenbauer entschieden.

Im dualen System gefällt mir besonders die abwechslungsreiche Mischung: Drei Tage in der Woche arbeite ich direkt in der Produktionshalle an echten Anlagen, und an zwei Tagen besuche ich die Berufsschule. Dort lernen wir genau die Mathematik und Elektrotechnik, die wir später im Betrieb wirklich brauchen.

Meine Eltern waren anfangs allerdings alles andere als begeistert, als ich ihnen von dem Abbruch des Studiums erzählte. Sie hatten Angst, dass ich ohne Universitätsabschluss später weniger Chancen auf dem Arbeitsmarkt habe. Heute sehen sie aber, wie motiviert ich jeden Morgen aufstehe, und sind sehr stolz auf meinen Mut.

Ein riesiger Vorteil ist außerdem die monatliche Ausbildungsvergütung. Ich verdiene schon im zweiten Lehrjahr rund 1.150 Euro netto im Monat. Damit kann ich meine Miete in einer Wohngemeinschaft komplett selbst bezahlen und bin nicht mehr auf finanzielle Hilfe meiner Familie angewiesen.

Über meine Zukunft nach der Prüfung muss ich mir kaum Sorgen machen. Wegen des großen Fachkräftemangels sucht unser Betrieb händeringend nach qualifiziertem Personal. Meine Chefin hat mir bereits zugesagt, dass ich nach bestandener Abschlussprüfung sofort einen unbefristeten Arbeitsvertrag bekomme.

Schade finde ich nur, dass viele Jugendliche in meinem Freundeskreis immer noch glauben, nur ein Studium führe zu einer guten Karriere. Sie unterschätzen völlig, welche tollen Aufstiegsmöglichkeiten eine duale Ausbildung heute bietet.`,
    questions: [
      {
        id: 'b1-l2-q1',
        prompt: {
          en: '1. Hannah hat gleich nach dem Schulabschluss ihre Berufsausbildung angefangen. (Hannah started her vocational training immediately after finishing school.)',
          bn: '১. হান্না স্কুল পাস করার সাথে সাথেই তাঁর পেশাগত প্রশিক্ষণ (আউসবিল্ডুং) শুরু করেছিলেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'gleich nach dem Schulabschluss',
        synonym: 'gleich nach dem Schulabschluss ↔ Direkt nach dem Abitur ... erst einmal studiert',
        evidence: 'Direkt nach dem Abitur habe ich erst einmal Betriebswirtschaftslehre an der Universität in Stuttgart studiert, weil damals fast alle aus meiner Klasse an die Uni gegangen sind.',
        evidenceSnippet: 'Direkt nach dem Abitur habe ich erst einmal Betriebswirtschaftslehre an der Universität in Stuttgart studiert, weil damals fast alle aus meiner Klasse an die Uni gegangen sind.',
        distractorTrap: {
          en: 'Chronology Trap: "Direkt nach dem Abitur" is in the text, but she started university first and switched to the apprenticeship only after three semesters!',
          bn: 'সময়ের ফাঁদ: টেক্সটে "Direkt nach dem Abitur" কথাটি আছে ঠিকই, কিন্তু তখন তিনি বিশ্ববিদ্যালয়ে পড়াশোনা শুরু করেছিলেন—আউসবিল্ডুং শুরু করেছেন ৩ সেমিস্টার পর!'
        },
        xrayEn: 'She first studied Business Administration for 3 semesters before starting her apprenticeship.',
        xrayBn: 'তিনি প্রথমে ৩ সেমিস্টার বিশ্ববিদ্যালয়ে পড়েছেন, তারপর আউসবিল্ডুং শুরু করেছেন। তাই উত্তর Falsch।'
      },
      {
        id: 'b1-l2-q2',
        prompt: {
          en: '2. In ihrer Ausbildung lernt Hannah sowohl in der Firma als auch in einer Schule. (During her training, Hannah learns both in the company and in a school.)',
          bn: '২. প্রশিক্ষণের সময় হান্না কোম্পানি এবং স্কুল—উভয় জায়গাতেই শেখেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'sowohl in der Firma als auch in einer Schule',
        synonym: 'Firma ↔ Betrieb / Produktionshalle; Schule ↔ Berufsschule',
        evidence: 'Drei Tage in der Woche arbeite ich direkt in der Produktionshalle an echten Anlagen, und an zwei Tagen besuche ich die Berufsschule.',
        evidenceSnippet: 'Drei Tage in der Woche arbeite ich direkt in der Produktionshalle an echten Anlagen, und an zwei Tagen besuche ich die Berufsschule.',
        distractorTrap: {
          en: 'Clean synonym check: "Produktionshalle" / "Betrieb" = Firma, and "Berufsschule" = Schule.',
          bn: 'সহজ সমার্থক মিল: প্রোডাকশন হল/বেত্রিব মানে কোম্পানি এবং বেরুফসশুলে মানে স্কুল।'
        },
        xrayEn: '3 days in the production hall + 2 days at vocational school = learning in both places.',
        xrayBn: 'সপ্তাহে ৩ দিন কোম্পানিতে ও ২ দিন ভোকেশনাল স্কুলে শেখেন—তাই Richtig।'
      },
      {
        id: 'b1-l2-q3',
        prompt: {
          en: '3. Hannahs Eltern fanden ihre Entscheidung gegen das Studium sofort großartig. (Hannah’s parents immediately thought her decision against university was great.)',
          bn: '৩. বিশ্ববিদ্যালয়ে পড়া ছাড়ার সিদ্ধান্ত হান্নার বাবা-মা শুরু থেকেই দারুণ বলে মনে করেছিলেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'sofort großartig',
        synonym: 'sofort großartig (antonym) ↔ anfangs alles andere als begeistert',
        evidence: 'Meine Eltern waren anfangs allerdings alles andere als begeistert, als ich ihnen von dem Abbruch des Studiums erzählte.',
        evidenceSnippet: 'Meine Eltern waren anfangs allerdings alles andere als begeistert, als ich ihnen von dem Abbruch des Studiums erzählte.',
        distractorTrap: {
          en: 'Idiom Trap: "alles andere als begeistert" literally means "anything but thrilled" (= not thrilled at all)! Don’t confuse their pride TODAY with their reaction AT FIRST.',
          bn: 'বাগধারার ফাঁদ: "alles andere als begeistert" মানে "মোটেও খুশি ছিলেন না"! আজকের গর্বের সাথে শুরুর প্রতিক্রিয়াকে গুলিয়ে ফেলবেন না।'
        },
        xrayEn: 'At first ("anfangs"), her parents were worried and not thrilled at all.',
        xrayBn: 'শুরুতে ("anfangs") তাঁর বাবা-মা মোটেও খুশি ছিলেন না বরং দুশ্চিন্তা করেছিলেন।'
      },
      {
        id: 'b1-l2-q4',
        prompt: {
          en: '4. Durch das Gehalt in der Ausbildung kann Hannah ihre Wohnkosten eigenständig zahlen. (With her training salary, Hannah can pay her housing costs independently.)',
          bn: '৪. প্রশিক্ষণের বেতন দিয়ে হান্না নিজেই তাঁর থাকার খরচ মেটাতে পারেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'eigenständig zahlen / Wohnkosten',
        synonym: 'Gehalt ↔ Ausbildungsvergütung; Wohnkosten ↔ Miete in einer Wohngemeinschaft; eigenständig ↔ komplett selbst',
        evidence: 'Damit kann ich meine Miete in einer Wohngemeinschaft komplett selbst bezahlen und bin nicht mehr auf finanzielle Hilfe meiner Familie angewiesen.',
        evidenceSnippet: 'Damit kann ich meine Miete in einer Wohngemeinschaft komplett selbst bezahlen und bin nicht mehr auf finanzielle Hilfe meiner Familie angewiesen.',
        distractorTrap: {
          en: 'Paraphrase Check: "Ausbildungsvergütung" means training allowance/salary, and "Miete komplett selbst bezahlen" means paying housing costs independently.',
          bn: 'সমার্থক মিল: "Ausbildungsvergütung" মানে প্রশিক্ষণ ভাতা/বেতন এবং "Miete selbst bezahlen" মানে নিজেই বাসাভাড়া দেওয়া।'
        },
        xrayEn: 'She earns ~1,150 € net and pays her shared-flat rent without family support.',
        xrayBn: 'তিনি মাসে ১,১৫০ ইউরো আয় করেন এবং পরিবারের সাহায্য ছাড়াই নিজের মেস ভাড়া দেন।'
      },
      {
        id: 'b1-l2-q5',
        prompt: {
          en: '5. Nach dem Abschluss muss Hannah einen neuen Arbeitgeber suchen, weil die Firma keine Azubis behält. (After graduating, Hannah must look for a new employer because the firm doesn’t keep apprentices.)',
          bn: '৫. প্রশিক্ষণ শেষে হান্নাকে নতুন কোম্পানি খুঁজতে হবে, কারণ তাঁর প্রতিষ্ঠান কোনো শিক্ষানবিশকে স্থায়ী করে না।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'neuen Arbeitgeber suchen / nicht behält',
        synonym: 'neuen Arbeitgeber suchen (contradicted) ↔ unbefristeten Arbeitsvertrag bekommen',
        evidence: 'Meine Chefin hat mir bereits zugesagt, dass ich nach bestandener Abschlussprüfung sofort einen unbefristeten Arbeitsvertrag bekomme.',
        evidenceSnippet: 'Meine Chefin hat mir bereits zugesagt, dass ich nach bestandener Abschlussprüfung sofort einen unbefristeten Arbeitsvertrag bekomme.',
        distractorTrap: {
          en: 'Direct Contradiction: Her boss already promised her a permanent contract ("unbefristeten Arbeitsvertrag") right after passing the final exam.',
          bn: 'সরাসরি বিপরীত তথ্য: তাঁর বস ইতিমধ্যেই পরীক্ষা পাসের পর স্থায়ী চাকরির চুক্তি ("unbefristeten Arbeitsvertrag") দেওয়ার প্রতিশ্রুতি দিয়েছেন।'
        },
        xrayEn: 'Due to skilled labor shortages, her company will hire her permanently right away.',
        xrayBn: 'দক্ষ কর্মীর অভাব থাকায় তাঁর বর্তমান কোম্পানিই তাঁকে স্থায়ী চাকরি দেবে।'
      },
      {
        id: 'b1-l2-q6',
        prompt: {
          en: '6. Viele Freunde von Hannah wissen die Karrierechancen einer dualen Ausbildung nicht richtig zu schätzen. (Many of Hannah’s friends fail to properly appreciate the career prospects of dual training.)',
          bn: '৬. হান্নার অনেক বন্ধু ডুয়াল আউসবিল্ডুং-এর ক্যারিয়ার সুযোগকে সঠিকভাবে মূল্যায়ন করতে পারেন না।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'Karrierechancen nicht richtig schätzen',
        synonym: 'nicht richtig zu schätzen wissen ↔ unterschätzen völlig',
        evidence: 'Sie unterschätzen völlig, welche tollen Aufstiegsmöglichkeiten eine duale Ausbildung heute bietet.',
        evidenceSnippet: 'Sie unterschätzen völlig, welche tollen Aufstiegsmöglichkeiten eine duale Ausbildung heute bietet.',
        distractorTrap: {
          en: 'Vocabulary Match: "Aufstiegsmöglichkeiten" = career prospects (Karrierechancen), and "unterschätzen" = underestimate / fail to appreciate.',
          bn: 'শব্দার্থের মিল: "Aufstiegsmöglichkeiten" মানে ক্যারিয়ারে উন্নতির সুযোগ এবং "unterschätzen" মানে গুরুত্ব কম মনে করা।'
        },
        xrayEn: '"Freundeskreis ... unterschätzen völlig ... Aufstiegsmöglichkeiten" = Richtig.',
        xrayBn: 'তাঁর বন্ধুরা ডুয়াল আউসবিল্ডুং-এর উন্নতির সুযোগকে পুরোপুরি অবমূল্যায়ন (unterschätzen) করেন।'
      }
    ],
    glossary: {
      abbrechen: {
        word: 'abgebrochen',
        meaningEn: 'dropped out / discontinued',
        meaningBn: 'মাঝপথে ছেড়ে দেওয়া',
        pluralOrForms: 'bricht ab, brach ab, hat abgebrochen'
      },
      neustart: {
        word: 'Neustart',
        meaningEn: 'fresh start / reboot',
        meaningBn: 'নতুন শুরু',
        article: 'der',
        pluralOrForms: 'die Neustarts'
      },
      betriebswirtschaftslehre: {
        word: 'Betriebswirtschaftslehre',
        meaningEn: 'business administration (BWL)',
        meaningBn: 'ব্যবসায় প্রশাসন',
        article: 'die'
      },
      abwechslungsreich: {
        word: 'abwechslungsreich',
        meaningEn: 'varied / diverse',
        meaningBn: 'বৈচিত্র্যময়',
        pluralOrForms: 'abwechslungsreicher, am abwechslungsreichsten'
      },
      berufsschule: {
        word: 'Berufsschule',
        meaningEn: 'vocational school',
        meaningBn: 'কারিগরি / পেশাগত স্কুল',
        article: 'die',
        pluralOrForms: 'die Berufsschulen'
      },
      ausbildungsvergütung: {
        word: 'Ausbildungsvergütung',
        meaningEn: 'apprenticeship allowance / salary',
        meaningBn: 'প্রশিক্ষণকালীন বেতন / ভাতা',
        article: 'die',
        pluralOrForms: 'die Ausbildungsvergütungen'
      },
      fachkräftemangel: {
        word: 'Fachkräftemangel',
        meaningEn: 'shortage of skilled workers',
        meaningBn: 'দক্ষ কর্মীর অভাব / সংকট',
        article: 'der'
      },
      unbefristet: {
        word: 'unbefristeten',
        meaningEn: 'permanent / open-ended (contract)',
        meaningBn: 'স্থায়ী / অনির্দিষ্টকালীন',
        pluralOrForms: 'unbefristet (Grundform)'
      },
      aufstiegsmöglichkeiten: {
        word: 'Aufstiegsmöglichkeiten',
        meaningEn: 'career advancement opportunities',
        meaningBn: 'পেশাগত উন্নতির সুযোগ',
        pluralOrForms: 'die Aufstiegsmöglichkeit (Sg.)'
      }
    }
  },

  // =========================================================================
  // TEIL 2: Zwei Presseartikel — Fragen 7 bis 12
  // =========================================================================
  {
    id: 'b1-l2-teil2',
    part: 2,
    level: 'B1',
    title: 'B1 Lektion 02 · Teil 2: Handwerk & Fachkräftezuwanderung (Text A & Text B)',
    titleBn: 'B1 লেসন ০২ · অংশ ২: কারিগরি পেশা ও বিদেশি দক্ষ কর্মী নিয়োগ (Text A ও Text B)',
    instruction: {
      en: 'Teil 2: Read the two press articles (Text A and Text B) and choose the correct answer (a, b, or c) for questions 7–12.',
      bn: 'Teil 2: সংবাদপত্রের দুটি নিবন্ধ (Text A এবং Text B) পড়ুন এবং ৭ থেকে ১২ নম্বর প্রশ্নের সঠিক উত্তর (a, b অথবা c) বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 2 Trick: Read the question stem first (without the options), locate the exact sentence in Text A or Text B, form your own answer, and then match it with option a, b, or c. This prevents falling for clever distractors.',
      bn: 'গ্যেটে B1 Teil 2 ট্রিক: আগে অপশনগুলো না দেখে শুধু প্রশ্নটি পড়ুন এবং টেক্সটে তার আসল উত্তর খুঁজে বের করুন। এরপর a, b, c-এর সাথে মেলালে ভুল অপশনের ফাঁদে পড়ার সম্ভাবনা কমে যাবে।'
    },
    passage: `--- TEXT A: Meister statt Master – Warum das Handwerk neue Wege geht ---
Ob Elektriker, Dachdeckerin oder Bäcker – in fast allen Regionen Deutschlands fehlen derzeit zehntausende qualifizierte Arbeitskräfte im Handwerk. Viele Betriebe müssen sogar Aufträge ablehnen, weil ihnen sowohl erfahrene Gesellen als auch neue Auszubildende fehlen.

Um das verstaubte Image der Handwerksberufe zu verbessern, starten die Handwerkskammern jetzt moderne Kampagnen auf TikTok und Instagram. Junge Auszubildende zeigen dort in kurzen Videos ihren Alltag und beweisen, dass heute oft mit Tablets, Drohnen und Lasermessgeräten gearbeitet wird. „Handwerk hat längst nichts mehr mit schmutziger Arbeit von gestern zu tun“, erklärt Kammerpräsident Martin Schulz.

Zudem weisen Experten darauf hin, dass sich eine Karriere im Handwerk finanziell lohnt. Wer nach der Ausbildung die Meisterprüfung ablegt, erreicht ein Qualifikationsniveau, das dem akademischen Bachelor gleichgestellt ist. Handwerksmeister verdienen im Durchschnitt oft ähnlich gut wie Universitätsabsolventen und können jederzeit ihren eigenen Betrieb gründen.

--- TEXT B: Ausländische Fachkräfte – Schneller in den deutschen Arbeitsmarkt ---
Da in den kommenden Jahren Millionen Menschen der älteren Generation in Rente gehen, sucht die deutsche Wirtschaft dringend Fachkräfte aus dem Ausland. Mit neuen gesetzlichen Regeln möchte die Bundesregierung nun bürokratische Hürden abbauen und den Einstieg für internationale Bewerber deutlich erleichtern.

Eine wichtige Neuerung betrifft die Anerkennung von Berufsabschlüssen aus Nicht-EU-Ländern. Bisher mussten Fachkräfte oft monatelang warten, bis ihre Zeugnisse geprüft waren, bevor sie überhaupt einreisen durften. Künftig können Bewerber mit mindestens zwei Jahren Berufserfahrung und einem anerkannten Abschluss in ihrem Heimatland häufig direkt eine Stelle in Deutschland antreten, während das formale Verfahren noch läuft.

Weil der Wettbewerb um gute Köpfe weltweit groß ist, werden auch viele Unternehmen selbst aktiv. Zahlreiche mittelständische Firmen organisieren inzwischen schon vor der Ankunft Online-Deutschkurse und unterstützen die neuen Kolleginnen und Kollegen aktiv bei der Suche nach einer bezahlbaren Wohnung.`,
    questions: [
      {
        id: 'b1-l2-q7',
        prompt: {
          en: '7. [Text A] Welches Problem haben derzeit viele deutsche Handwerksbetriebe?\na) Sie finden nicht genügend Auszubildende und ausgebildete Fachkräfte.\nb) Ihre Kunden sind nicht mehr bereit, Rechnungen pünktlich zu bezahlen.\nc) Sie dürfen wegen neuer Gesetze keine Auszubildenden mehr einstellen.\n(What problem do many German craft businesses currently have? a) Not enough apprentices and skilled staff. b) Customers don’t pay on time. c) New laws forbid hiring apprentices.)',
          bn: '৭. [Text A] বর্তমানে জার্মানির অনেক কারিগরি প্রতিষ্ঠানের মূল সমস্যা কী?\na) তারা পর্যাপ্ত শিক্ষানবিশ ও দক্ষ কর্মী খুঁজে পাচ্ছে না।\nb) তাদের গ্রাহকরা সময়মতো বিল পরিশোধ করতে রাজি নয়।\nc) নতুন আইনের কারণে তারা আর শিক্ষানবিশ নিয়োগ দিতে পারছে না।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Problem / Handwerksbetriebe',
        synonym: 'Auszubildende und Fachkräfte fehlen ↔ finden nicht genügend Auszubildende und ausgebildete Fachkräfte',
        evidence: 'Viele Betriebe müssen sogar Aufträge ablehnen, weil ihnen sowohl erfahrene Gesellen als auch neue Auszubildende fehlen.',
        evidenceSnippet: 'Viele Betriebe müssen sogar Aufträge ablehnen, weil ihnen sowohl erfahrene Gesellen als auch neue Auszubildende fehlen.',
        distractorTrap: {
          en: 'Options (b) and (c) are completely invented; "Gesellen" refers to trained craftspeople/skilled workers.',
          bn: 'অপশন (b) ও (c) সম্পূর্ণ কাল্পনিক; "Gesellen" বলতে প্রশিক্ষিত দক্ষ কর্মী বোঝায়।'
        },
        xrayEn: 'Lack of experienced journeymen ("Gesellen") and new apprentices = option (a).',
        xrayBn: 'অভিজ্ঞ কর্মী (Gesellen) ও নতুন শিক্ষানবিশের অভাব—তাই সঠিক উত্তর (a)।'
      },
      {
        id: 'b1-l2-q8',
        prompt: {
          en: '8. [Text A] Wie werben Handwerkskammern um junge Leute?\na) Sie schenken jedem neuen Azubi ein teures Smartphone.\nb) Sie nutzen soziale Netzwerke und zeigen moderne Technik im Arbeitsalltag.\nc) Sie verkürzen die Ausbildungszeit für alle Berufe auf zwei Jahre.\n(How do chambers of crafts recruit young people? a) Gift an expensive smartphone. b) Use social media and show modern tech at work. c) Shorten training to two years.)',
          bn: '৮. [Text A] হ্যান্ডওয়ার্কসকামারগুলো কীভাবে তরুণদের আকৃষ্ট করার চেষ্টা করছে?\na) প্রত্যেক নতুন আজুবিকে একটি দামি স্মার্টফোন উপহার দিচ্ছে।\nb) সোশ্যাল মিডিয়া ব্যবহার করছে এবং দৈনন্দিন কাজে আধুনিক প্রযুক্তির ব্যবহার দেখাচ্ছে।\nc) সব পেশার প্রশিক্ষণের সময়কাল কমিয়ে দুই বছর করছে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'werben / junge Leute',
        synonym: 'soziale Netzwerke ↔ TikTok und Instagram; moderne Technik ↔ Tablets, Drohnen und Lasermessgeräten',
        evidence: 'Um das verstaubte Image der Handwerksberufe zu verbessern, starten die Handwerkskammern jetzt moderne Kampagnen auf TikTok und Instagram. Junge Auszubildende zeigen dort in kurzen Videos ihren Alltag und beweisen, dass heute oft mit Tablets, Drohnen und Lasermessgeräten gearbeitet wird.',
        evidenceSnippet: 'Um das verstaubte Image der Handwerksberufe zu verbessern, starten die Handwerkskammern jetzt moderne Kampagnen auf TikTok und Instagram. Junge Auszubildende zeigen dort in kurzen Videos ihren Alltag und beweisen, dass heute oft mit Tablets, Drohnen und Lasermessgeräten gearbeitet wird.',
        distractorTrap: {
          en: 'Word Trap: "Tablets" are used as work tools in the trades, NOT given away as gifts like smartphones in (a).',
          bn: 'শব্দ-ফাঁদ: টেক্সটে "Tablets" কাজের যন্ত্র হিসেবে উল্লেখ আছে, উপহার হিসেবে নয়!'
        },
        xrayEn: 'TikTok/Instagram campaigns + tablets, drones, and laser tools = option (b).',
        xrayBn: 'টিকটক/ইনস্টাগ্রাম প্রচারণা এবং ট্যাবলেট, ড্রোন ও লেজার যন্ত্রপাতি = (b)।'
      },
      {
        id: 'b1-l2-q9',
        prompt: {
          en: '9. [Text A] Was stimmt über die Karrierechancen mit einem Meisterbrief?\na) Man verdient oft ähnlich viel wie Akademiker und kann sich selbstständig machen.\nb) Man muss danach noch zusätzlich an einer Universität studieren.\nc) Man darf nur als Angestellter in großen Fabriken arbeiten.\n(What is true about career prospects with a master craftsman certificate? a) Similar pay to graduates and ability to run one’s own business. b) Must study at university afterwards. c) May only work in large factories.)',
          bn: '৯. [Text A] মাইস্টার-সনদ (Meisterbrief) নিয়ে ক্যারিয়ারের সুযোগ সম্পর্কে কোন তথ্যটি সঠিক?\na) বিশ্ববিদ্যালয়ের স্নাতকদের মতোই আয় করা যায় এবং নিজের ব্যবসা শুরু করা যায়।\nb) এর পর অবশ্যই বিশ্ববিদ্যালয়ে আরও পড়াশোনা করতে হয়।\nc) শুধুমাত্র বড় কারখানায় কর্মী হিসেবে কাজ করা যায়।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Meisterbrief / Karrierechancen',
        synonym: 'Akademiker ↔ Universitätsabsolventen; sich selbstständig machen ↔ eigenen Betrieb gründen',
        evidence: 'Handwerksmeister verdienen im Durchschnitt oft ähnlich gut wie Universitätsabsolventen und können jederzeit ihren eigenen Betrieb gründen.',
        evidenceSnippet: 'Handwerksmeister verdienen im Durchschnitt oft ähnlich gut wie Universitätsabsolventen und können jederzeit ihren eigenen Betrieb gründen.',
        distractorTrap: {
          en: 'Option (b) misinterprets "dem akademischen Bachelor gleichgestellt" (considered equivalent to a Bachelor’s, not requiring one!).',
          bn: 'অপশন (b)-তে "ব্যাচেলর ডিগ্রির সমমান"-কে ভুলভাবে "বিশ্ববিদ্যালয়ে পড়তে হবে" বলে ঘুরিয়ে দেওয়া হয়েছে।'
        },
        xrayEn: 'Similar earnings to university graduates + option to start one’s own business = (a).',
        xrayBn: 'স্নাতকদের সমান আয় ও নিজের প্রতিষ্ঠান খোলার সুযোগ = (a)।'
      },
      {
        id: 'b1-l2-q10',
        prompt: {
          en: '10. [Text B] Was will die Regierung mit den neuen Gesetzen erreichen?\na) Deutsche Arbeitskräfte sollen leichter im Ausland arbeiten können.\nb) Internationale Fachkräfte sollen unkomplizierter in Deutschland starten dürfen.\nc) Ältere Mitarbeiter sollen deutlich später in Rente gehen.\n(What does the government aim to achieve? a) Germans work abroad easily. b) International skilled workers can start in Germany more easily. c) Older staff retire much later.)',
          bn: '১০. [Text B] নতুন আইনের মাধ্যমে সরকার কী অর্জন করতে চায়?\na) জার্মান কর্মীরা যেন সহজে বিদেশে কাজ করতে পারেন।\nb) বিদেশি দক্ষ কর্মীরা যেন আরও সহজে জার্মানিতে কাজ শুরু করতে পারেন।\nc) বয়স্ক কর্মীরা যেন আরও দেরিতে অবসরে যান।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'Regierung / erreichen',
        synonym: 'unkomplizierter starten ↔ bürokratische Hürden abbauen und den Einstieg ... deutlich erleichtern',
        evidence: 'Mit neuen gesetzlichen Regeln möchte die Bundesregierung nun bürokratische Hürden abbauen und den Einstieg für internationale Bewerber deutlich erleichtern.',
        evidenceSnippet: 'Mit neuen gesetzlichen Regeln möchte die Bundesregierung nun bürokratische Hürden abbauen und den Einstieg für internationale Bewerber deutlich erleichtern.',
        distractorTrap: {
          en: 'Option (c) uses "in Rente gehen" from the first sentence, which only explains WHY Germany needs workers, not what the law changes.',
          bn: 'অপশন (c)-তে প্রথম বাক্যের অবসর নেওয়ার কথাটি ব্যবহার করে কারণ ও উদ্দেশ্য গুলিয়ে দেওয়ার চেষ্টা করা হয়েছে।'
        },
        xrayEn: 'Reducing bureaucracy to make market entry easier for international applicants = (b).',
        xrayBn: 'আমলাতান্ত্রিক জটিলতা কমিয়ে বিদেশি প্রার্থীদের কাজ শুরু করা সহজ করাই সরকারের লক্ষ্য -> (b)।'
      },
      {
        id: 'b1-l2-q11',
        prompt: {
          en: '11. [Text B] Was ändert sich bei der beruflichen Anerkennung?\na) Ausländische Zeugnisse spielen in Deutschland keine Rolle mehr.\nb) Erfahrene Bewerber können oft schon arbeiten, bevor das Prüfverfahren beendet ist.\nc) Alle Bewerber müssen zuerst ein Jahr lang kostenlos ein Praktikum machen.\n(What changes with qualification recognition? a) Foreign certificates don’t matter anymore. b) Experienced applicants can often start working before the review ends. c) All must do a 1-year unpaid internship.)',
          bn: '১১. [Text B] পেশাগত সনদের স্বীকৃতির (Anerkennung) ক্ষেত্রে কী পরিবর্তন এসেছে?\na) বিদেশি সনদের আর কোনো গুরুত্ব নেই।\nb) অভিজ্ঞ প্রার্থীরা স্বীকৃতি প্রক্রিয়া শেষ হওয়ার আগেই কাজ শুরু করতে পারেন।\nc) সব প্রার্থীকে প্রথমে এক বছর বিনা বেতনে ইন্টার্নশিপ করতে হবে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'berufliche Anerkennung / ändert sich',
        synonym: 'bevor das Prüfverfahren beendet ist ↔ während das formale Verfahren noch läuft',
        evidence: 'Künftig können Bewerber mit mindestens zwei Jahren Berufserfahrung und einem anerkannten Abschluss in ihrem Heimatland häufig direkt eine Stelle in Deutschland antreten, während das formale Verfahren noch läuft.',
        evidenceSnippet: 'Künftig können Bewerber mit mindestens zwei Jahren Berufserfahrung und einem anerkannten Abschluss in ihrem Heimatland häufig direkt eine Stelle in Deutschland antreten, während das formale Verfahren noch läuft.',
        distractorTrap: {
          en: 'Extreme Trap: Option (a) exaggerates the simplification into "Zeugnisse spielen keine Rolle mehr", even though a recognized degree in the home country is still required.',
          bn: 'অতিরঞ্জনের ফাঁদ: অপশন (a)-তে বলা হয়েছে বিদেশি সনদের কোনো ভূমিকাই নেই, অথচ নিজ দেশের স্বীকৃত ডিগ্রি থাকা এখনো জরুরি।'
        },
        xrayEn: 'Start working directly "while the formal procedure is still running" = option (b).',
        xrayBn: 'আনুষ্ঠানিক প্রক্রিয়া চলাকালীনই সরাসরি কাজে যোগ দেওয়া যায় -> (b)।'
      },
      {
        id: 'b1-l2-q12',
        prompt: {
          en: '12. [Text B] Wie helfen viele Firmen ihren neuen Fachkräften aus dem Ausland?\na) Sie schenken ihnen am ersten Arbeitstag ein Auto.\nb) Sie bezahlen den kompletten Schulbesuch der Kinder.\nc) Sie bieten Sprachkurse an und helfen bei der Wohnungssuche.\n(How do many firms help new foreign workers? a) Gift a car. b) Pay children’s school fees. c) Offer language courses and help find housing.)',
          bn: '১২. [Text B] অনেক কোম্পানি বিদেশ থেকে আসা নতুন দক্ষ কর্মীদের কীভাবে সাহায্য করে?\na) প্রথম কর্মদিবসেই একটি গাড়ি উপহার দেয়।\nb) সন্তানদের স্কুলের সম্পূর্ণ খরচ বহন করে।\nc) ভাষার কোর্সের ব্যবস্থা করে এবং বাসা খুঁজতে সাহায্য করে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        keyword: 'Firmen helfen / Ausland',
        synonym: 'Sprachkurse ↔ Online-Deutschkurse; helfen bei der Wohnungssuche ↔ unterstützen ... bei der Suche nach einer bezahlbaren Wohnung',
        evidence: 'Zahlreiche mittelständische Firmen organisieren inzwischen schon vor der Ankunft Online-Deutschkurse und unterstützen die neuen Kolleginnen und Kollegen aktiv bei der Suche nach einer bezahlbaren Wohnung.',
        evidenceSnippet: 'Zahlreiche mittelständische Firmen organisieren inzwischen schon vor der Ankunft Online-Deutschkurse und unterstützen die neuen Kolleginnen und Kollegen aktiv bei der Suche nach einer bezahlbaren Wohnung.',
        distractorTrap: {
          en: 'Options (a) and (b) are nowhere in the text; match "Online-Deutschkurse" and "Suche nach einer bezahlbaren Wohnung".',
          bn: 'অপশন (a) এবং (b)-এর কোনো উল্লেখ টেক্সটে নেই; সরাসরি মিলেছে জার্মান কোর্স ও বাসা খোঁজার সাহায্য।'
        },
        xrayEn: 'Organizing online German courses + supporting apartment search = (c).',
        xrayBn: 'আগেই অনলাইন জার্মান কোর্স ও সাশ্রয়ী বাসা খুঁজতে সহায়তা করা = (c)।'
      }
    ],
    glossary: {
      handwerk: {
        word: 'Handwerk',
        meaningEn: 'skilled trades / crafts',
        meaningBn: 'কারিগরি / হস্তশিল্প পেশা',
        article: 'das'
      },
      gesellen: {
        word: 'Gesellen',
        meaningEn: 'qualified journeymen / skilled craftspeople',
        meaningBn: 'প্রশিক্ষিত কারিগরি কর্মী',
        pluralOrForms: 'der Geselle (Sg.)'
      },
      verstaubt: {
        word: 'verstaubte',
        meaningEn: 'outdated / dusty',
        meaningBn: 'সেকেলে / পুরনো ধাঁচের',
        pluralOrForms: 'verstaubt (Grundform)'
      },
      gleichgestellt: {
        word: 'gleichgestellt',
        meaningEn: 'placed on an equal footing / equivalent',
        meaningBn: 'সমমানসম্পন্ন'
      },
      rente: {
        word: 'Rente',
        meaningEn: 'retirement / pension',
        meaningBn: 'অবসর / পেনশন',
        article: 'die',
        pluralOrForms: 'die Renten'
      },
      hürden: {
        word: 'Hürden',
        meaningEn: 'hurdles / obstacles',
        meaningBn: 'বাধা / প্রতিবন্ধকতা',
        pluralOrForms: 'die Hürde (Sg.)'
      },
      anerkennung: {
        word: 'Anerkennung',
        meaningEn: 'official recognition (of qualifications)',
        meaningBn: 'আনুষ্ঠানিক স্বীকৃতি',
        article: 'die',
        pluralOrForms: 'die Anerkennungen'
      },
      einreisen: {
        word: 'einreisen',
        meaningEn: 'to enter a country',
        meaningBn: 'দেশে প্রবেশ করা',
        pluralOrForms: 'reist ein, reiste ein, ist eingereist'
      },
      bezahlbar: {
        word: 'bezahlbaren',
        meaningEn: 'affordable',
        meaningBn: 'সাশ্রয়ী / নাগালের মধ্যে',
        pluralOrForms: 'bezahlbar (Grundform)'
      }
    }
  },

  // =========================================================================
  // TEIL 3: 7 Situationen & 10 Anzeigen — Fragen 13 bis 19
  // =========================================================================
  {
    id: 'b1-l2-teil3',
    part: 3,
    level: 'B1',
    title: 'B1 Lektion 02 · Teil 3: Beratung, Kurse & Ausbildung (Situationen 13–19 & Anzeigen a–j)',
    titleBn: 'B1 লেসন ০২ · অংশ ৩: পরামর্শ, কোর্স ও প্রশিক্ষণ (১৩–১৯ ও বিজ্ঞাপন a–j)',
    instruction: {
      en: 'Teil 3: Read situations 13–19 and advertisements a–j. Choose the matching ad letter (a–j), or "0" if no advertisement fits.',
      bn: 'Teil 3: ১৩ থেকে ১৯ নম্বর পরিস্থিতি এবং a থেকে j বিজ্ঞাপনগুলো পড়ুন। সঠিক বিজ্ঞাপনের অক্ষর (a–j) অথবা কোনোটি না মিললে "0" বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 3 Trick: Watch out for "target group" traps! An ad for a cooking course or job might require already completed training ("nur für ausgebildete Köche")—if the person is looking for a *first* apprenticeship, that ad does NOT match!',
      bn: 'গ্যেটে B1 Teil 3 ট্রিক: কাদের জন্য বিজ্ঞাপন (Target group) তা ভালোভাবে যাচাই করুন! যেমন কেউ রান্নার আউসবিল্ডুং খুঁজছেন, কিন্তু বিজ্ঞাপনে লেখা "শুধুমাত্র অভিজ্ঞ বাবুর্চিদের জন্য"—তবে সেটি মিলবে না!'
    },
    passage: `--- ANZEIGEN (a bis j) ---

[a] Meisterkurs Küche – Qualität auf höchstem Niveau
Sie haben Ihre Ausbildung zum Koch bereits abgeschlossen und arbeiten seit mindestens drei Jahren in der Gastronomie? In unserem Vollzeit-Seminar bereiten wir Sie gezielt auf die Prüfung zum Küchenmeister vor.

[b] Große Ausbildungsmesse „Zukunft Handwerk & Technik“
Am Samstag, 14. Mai, stellen sich in der Stadthalle über 60 regionale Betriebe vor. Sprechen Sie direkt mit Ausbildern über freie Stellen, probieren Sie Werkzeuge aus und nutzen Sie unseren kostenlosen Bewerbungsmappen-Check!

[c] Jugendberufsagentur – Welcher Beruf passt zu mir?
Du stehst kurz vor dem Schulabschluss und hast noch keine Idee für deine Zukunft? Wir bieten kostenlose Einzelgespräche für Schülerinnen und Schüler sowie einen professionellen Interessen- und Stärkentest. Terminbuchung unter www.jba-beratung.de.

[d] Meisterschule am Abend – Weiterkommen ohne Jobverlust
Für Handwerkerinnen und Handwerker mit abgeschlossener Lehre: Unser berufsbegleitender Kurs bereitet Sie auf die Meisterprüfung vor. Unterricht immer dienstags und donnerstags von 18:00 bis 21:00 Uhr. Ideal neben dem Beruf!

[e] Duales Studium Informatik – Start im nächsten Herbst
Sie haben ein gutes Abitur und begeistern sich für Softwareentwicklung? Unser Partnerunternehmen bietet Studienplätze mit Praxisphasen in Hamburg. Bewerbungsschluss ist der 30. November.

[f] Beratungsstelle „IQ Anerkennung“ – Ihr Abschluss zählt!
Sie haben im Ausland einen Beruf erlernt und möchten in Deutschland in Ihrem Fachgebiet arbeiten? Unsere Experten beraten Sie kostenlos und vertraulich, welche Dokumente Sie für die offizielle Anerkennung Ihres Berufsabschlusses brauchen.

[g] Schülerhilfe Plus – Bessere Noten in Mathe und Deutsch
Wir unterstützen Kinder und Jugendliche der Klassen 3 bis 10 bei den Hausaufgaben und bereiten gezielt auf Klassenarbeiten vor. Kleine Gruppen am Nachmittag.

[h] Azubi-Wohnheim „Mainblick“ in Frankfurt
Du startest eine Ausbildung und ziehst dafür nach Frankfurt? Wir vermieten günstige, möblierte Einzelzimmer mit Gemeinschaftsküche speziell für Auszubildende und Berufsschüler. Gute S-Bahn-Anbindung!

[i] Freier Ausbildungsplatz: IT-Systemkaufmann/-frau (m/w/d) in Berlin
Unser modernes IT-Haus sucht zum 1. September motivierte Azubis mit Realschulabschluss oder Abitur. Dich erwarten ein tolles Team, ein Laptop und spannende Kundenprojekte.

[j] Online-Akademie: Fachdeutsch für Technik & Beruf (B1/B2)
Sie arbeiten bereits als Techniker oder Ingenieur oder suchen eine Stelle in Deutschland? In diesem flexiblen Abend-Onlinekurs trainieren Sie technisches Fachvokabular, Telefonate im Betrieb und überzeugende Bewerbungsgespräche.`,
    questions: [
      {
        id: 'b1-l2-q13',
        prompt: {
          en: '13. Tim macht bald seinen Schulabschluss und weiß noch nicht, welcher Beruf zu seinen Fähigkeiten passt. Er sucht eine kostenlose persönliche Beratung mit einem Test. (Tim is finishing school soon and seeks free personal career advice with an aptitude test.)',
          bn: '১৩. টিম শীঘ্রই স্কুল পাস করবেন এবং তাঁর দক্ষতার সাথে কোন পেশা মানানসই তা জানেন না। তিনি টেস্টসহ বিনামূল্যে ব্যক্তিগত পরামর্শ খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'c',
        keyword: 'Schulabschluss / kostenlose Beratung / Test',
        synonym: 'persönliche Beratung ↔ Einzelgespräche; Test ↔ Interessen- und Stärkentest',
        evidence: 'Du stehst kurz vor dem Schulabschluss und hast noch keine Idee für deine Zukunft? Wir bieten kostenlose Einzelgespräche für Schülerinnen und Schüler sowie einen professionellen Interessen- und Stärkentest.',
        evidenceSnippet: 'Du stehst kurz vor dem Schulabschluss und hast noch keine Idee für deine Zukunft? Wir bieten kostenlose Einzelgespräche für Schülerinnen und Schüler sowie einen professionellen Interessen- und Stärkentest.',
        distractorTrap: {
          en: 'Ad [b] is a job fair for checking applications, whereas Tim still doesn’t know which profession suits him and wants a test -> [c].',
          bn: 'বিজ্ঞাপন [b] হলো চাকরির মেলা; কিন্তু টিমের দরকার পেশা নির্বাচনের টেস্ট ও ব্যক্তিগত পরামর্শ -> [c]।'
        },
        xrayEn: 'Near graduation + no career idea yet + free 1-on-1 counseling + interest/strength test = Ad [c].',
        xrayBn: 'স্কুল শেষের পথে, পেশা নিয়ে অনিশ্চয়তা, ফ্রি পরামর্শ ও টেস্ট—সবই [c]-তে রয়েছে।'
      },
      {
        id: 'b1-l2-q14',
        prompt: {
          en: '14. Aylin hat in ihrem Heimatland eine Ausbildung als Krankenschwester absolviert und sucht Hilfe, damit ihr Abschluss in Deutschland offiziell anerkannt wird. (Aylin trained as a nurse in her home country and needs help getting her qualification officially recognized in Germany.)',
          bn: '১৪. আইলিন নিজ দেশে নার্সিংয়ে প্রশিক্ষণ নিয়েছেন এবং তাঁর সনদটি জার্মানিতে আনুষ্ঠানিক স্বীকৃতি পাওয়ার জন্য সহায়তা খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'f',
        keyword: 'Ausbildung im Heimatland / offiziell anerkannt',
        synonym: 'Heimatland ↔ im Ausland; offiziell anerkannt ↔ offizielle Anerkennung Ihres Berufsabschlusses',
        evidence: 'Sie haben im Ausland einen Beruf erlernt und möchten in Deutschland in Ihrem Fachgebiet arbeiten? Unsere Experten beraten Sie kostenlos und vertraulich, welche Dokumente Sie für die offizielle Anerkennung Ihres Berufsabschlusses brauchen.',
        evidenceSnippet: 'Sie haben im Ausland einen Beruf erlernt und möchten in Deutschland in Ihrem Fachgebiet arbeiten? Unsere Experten beraten Sie kostenlos und vertraulich, welche Dokumente Sie für die offizielle Anerkennung Ihres Berufsabschlusses brauchen.',
        distractorTrap: {
          en: 'Ad [j] teaches technical German, whereas Aylin specifically needs guidance on official qualification recognition -> [f].',
          bn: 'বিজ্ঞাপন [j] জার্মান ভাষা শেখার কোর্স, কিন্তু আইলিনের দরকার বিদেশি ডিগ্রির স্বীকৃতি (Anerkennung) বিষয়ক পরামর্শ -> [f]।'
        },
        xrayEn: 'Foreign vocational training + official recognition counseling = Ad [f].',
        xrayBn: 'বিদেশি প্রশিক্ষণের আনুষ্ঠানিক স্বীকৃতির পরামর্শ সরাসরি [f]-এ রয়েছে।'
      },
      {
        id: 'b1-l2-q15',
        prompt: {
          en: '15. Jonas (19) sucht nach dem Abitur für den kommenden Herbst noch einen freien Ausbildungsplatz als Koch in einem Hotel in München. (Jonas seeks an open apprenticeship as a chef in a Munich hotel for the coming autumn.)',
          bn: '১৫. ইয়োনাস (১৯) স্কুল পাস করার পর আগামী শরতে মিউনিখের একটি হোটেলে বাবুর্চি (Koch) হিসেবে আউসবিল্ডুং-এর খালি আসন খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: '0',
        keyword: 'Ausbildungsplatz als Koch / München',
        synonym: 'Koch (apprentice) vs. abgeschlossene Ausbildung + 3 Jahre Erfahrung',
        evidence: 'Sie haben Ihre Ausbildung zum Koch bereits abgeschlossen und arbeiten seit mindestens drei Jahren in der Gastronomie?',
        evidenceSnippet: 'Sie haben Ihre Ausbildung zum Koch bereits abgeschlossen und arbeiten seit mindestens drei Jahren in der Gastronomie?',
        distractorTrap: {
          en: 'Classic "0" Trap: Ad [a] mentions "Koch", tempting you immediately—but it is a master course for experienced chefs who ALREADY finished training! And [i] is for IT in Berlin. No ad fits -> 0.',
          bn: 'ক্লাসিক "0" ফাঁদ: বিজ্ঞাপন [a]-তে "Koch" শব্দটি আছে বটে, কিন্তু সেটি ৩ বছরের অভিজ্ঞতাসম্পন্ন পেশাদার বাবুর্চিদের মাস্টার্স কোর্স—নতুন আজুবিদের জায়গা নয়! তাই উত্তর "0"।'
        },
        xrayEn: 'Ad [a] requires a completed chef apprenticeship + 3 years experience; [i] is IT in Berlin. No match -> 0.',
        xrayBn: 'নতুন আজুবি হিসেবে রান্নার প্রশিক্ষণের কোনো আসন কোনো বিজ্ঞাপনে নেই -> উত্তর "0"।'
      },
      {
        id: 'b1-l2-q16',
        prompt: {
          en: '16. Frau Becker arbeitet vollzeit als gelernte Friseurin und sucht einen Abendkurs zur Vorbereitung auf die Meisterprüfung, damit sie ihren Beruf weiter ausüben kann. (Ms. Becker works as a hairdresser and wants an evening prep course for the master craftsman exam.)',
          bn: '১৬. মিসেস বেকার একজন প্রশিক্ষিত হেয়ারড্রেসার; চাকরি বজায় রেখেই মাইস্টার পরীক্ষার প্রস্তুতির জন্য তিনি একটি সান্ধ্যকালীন কোর্স খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'd',
        keyword: 'Abendkurs / Meisterprüfung / Beruf weiter ausüben',
        synonym: 'Abendkurs ↔ Unterricht von 18:00 bis 21:00 Uhr; Beruf weiter ausüben ↔ berufsbegleitend / ohne Jobverlust',
        evidence: 'Für Handwerkerinnen und Handwerker mit abgeschlossener Lehre: Unser berufsbegleitender Kurs bereitet Sie auf die Meisterprüfung vor. Unterricht immer dienstags und donnerstags von 18:00 bis 21:00 Uhr.',
        evidenceSnippet: 'Für Handwerkerinnen und Handwerker mit abgeschlossener Lehre: Unser berufsbegleitender Kurs bereitet Sie auf die Meisterprüfung vor. Unterricht immer dienstags und donnerstags von 18:00 bis 21:00 Uhr.',
        distractorTrap: {
          en: 'Compare [a] (Vollzeit-Seminar, only for chefs) with [d] (evening/part-time for all skilled crafts/trades).',
          bn: '[a] হলো শুধু বাবুর্চিদের পূর্ণকালীন কোর্স, আর [d] হলো সব কারিগরি পেশাজীবীদের জন্য চাকরির পাশাপাশি সান্ধ্যকালীন কোর্স।'
        },
        xrayEn: 'Completed trade training + evening schedule + Meisterprüfung = Ad [d].',
        xrayBn: 'সন্ধ্যার সময়সূচি, চাকরির পাশাপাশি পড়া ও মাইস্টার পরীক্ষার প্রস্তুতি—সব শর্ত [d]-তে মিলেছে।'
      },
      {
        id: 'b1-l2-q17',
        prompt: {
          en: '17. Lukas beginnt bald eine Ausbildung in Frankfurt und sucht dort ein preiswertes Zimmer speziell für Auszubildende. (Lukas is starting training in Frankfurt and seeks an affordable room specifically for apprentices.)',
          bn: '১৭. লুকাস শীঘ্রই ফ্রাঙ্কফুর্টে একটি আউসবিল্ডুং শুরু করবেন এবং সেখানে বিশেষভাবে শিক্ষানবিশদের জন্য একটি সাশ্রয়ী রুম খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'h',
        keyword: 'Frankfurt / preiswertes Zimmer / Auszubildende',
        synonym: 'preiswertes Zimmer ↔ günstige, möblierte Einzelzimmer',
        evidence: 'Du startest eine Ausbildung und ziehst dafür nach Frankfurt? Wir vermieten günstige, möblierte Einzelzimmer mit Gemeinschaftsküche speziell für Auszubildende und Berufsschüler.',
        evidenceSnippet: 'Du startest eine Ausbildung und ziehst dafür nach Frankfurt? Wir vermieten günstige, möblierte Einzelzimmer mit Gemeinschaftsküche speziell für Auszubildende und Berufsschüler.',
        distractorTrap: {
          en: 'Verify city (Frankfurt) and target group (Auszubildende)—both match [h] directly.',
          bn: 'শহর (Frankfurt) এবং লক্ষ্যবস্তু (Auszubildende)—উভয়ই [h]-এর সাথে হুবহু মিলে যায়।'
        },
        xrayEn: 'Apprentice housing + affordable single room + Frankfurt = Ad [h].',
        xrayBn: 'ফ্রাঙ্কফুর্টে আজুবিদের জন্য সাশ্রয়ী সিঙ্গেল রুম -> বিজ্ঞাপন [h]।'
      },
      {
        id: 'b1-l2-q18',
        prompt: {
          en: '18. Nadia interessiert sich für technische Berufe und möchte persönlich mit Ausbildern verschiedener Firmen sprechen sowie ihre Bewerbungsunterlagen prüfen lassen. (Nadia is interested in tech jobs, wants to talk to trainers in person, and get her application checked.)',
          bn: '১৮. নাডিয়া টেকনিক্যাল পেশায় আগ্রহী; তিনি বিভিন্ন কোম্পানির প্রশিক্ষকদের সাথে সরাসরি কথা বলতে চান এবং তাঁর সিভি/আবেদনপত্র যাচাই করিয়ে নিতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'b',
        keyword: 'technische Berufe / persönlich sprechen / Bewerbungsunterlagen prüfen',
        synonym: 'Bewerbungsunterlagen prüfen ↔ Bewerbungsmappen-Check; persönlich sprechen ↔ Sprechen Sie direkt mit Ausbildern',
        evidence: 'Am Samstag, 14. Mai, stellen sich in der Stadthalle über 60 regionale Betriebe vor. Sprechen Sie direkt mit Ausbildern über freie Stellen, probieren Sie Werkzeuge aus und nutzen Sie unseren kostenlosen Bewerbungsmappen-Check!',
        evidenceSnippet: 'Am Samstag, 14. Mai, stellen sich in der Stadthalle über 60 regionale Betriebe vor. Sprechen Sie direkt mit Ausbildern über freie Stellen, probieren Sie Werkzeuge aus und nutzen Sie unseren kostenlosen Bewerbungsmappen-Check!',
        distractorTrap: {
          en: 'Ad [c] checks career interests, whereas Nadia wants to meet 60 companies in person and get a "Bewerbungsmappen-Check" -> [b].',
          bn: 'বিজ্ঞাপন [c]-তে শুধু পরামর্শ দেওয়া হয়, কিন্তু নাডিয়া সরাসরি কোম্পানির সাথে কথা বলতে ও সিভি চেক করাতে চান -> [b]।'
        },
        xrayEn: 'Tech/craft fair + talk directly to trainers + application folder check = Ad [b].',
        xrayBn: 'টেকনিক্যাল মেলা, সরাসরি কথা বলা ও আবেদনপত্র চেক—সবই [b]-তে রয়েছে।'
      },
      {
        id: 'b1-l2-q19',
        prompt: {
          en: '19. Herr Demir ist Ingenieur aus dem Ausland und möchte in einem Online-Kurs gezielt technisches Deutsch und Bewerbungsgespräche trainieren. (Mr. Demir is a foreign engineer wanting an online course to practice technical German and job interviews.)',
          bn: '১৯. জনাব ডেমির বিদেশ থেকে আসা একজন প্রকৌশলী; তিনি একটি অনলাইন কোর্সে টেকনিক্যাল জার্মান ভাষা ও চাকরির ইন্টারভিউয়ের অনুশীলন করতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'j',
        keyword: 'Ingenieur / Online-Kurs / technisches Deutsch / Bewerbungsgespräche',
        synonym: 'technisches Deutsch ↔ technisches Fachvokabular; Online-Kurs ↔ Abend-Onlinekurs',
        evidence: 'Sie arbeiten bereits als Techniker oder Ingenieur oder suchen eine Stelle in Deutschland? In diesem flexiblen Abend-Onlinekurs trainieren Sie technisches Fachvokabular, Telefonate im Betrieb und überzeugende Bewerbungsgespräche.',
        evidenceSnippet: 'Sie arbeiten bereits als Techniker oder Ingenieur oder suchen eine Stelle in Deutschland? In diesem flexiblen Abend-Onlinekurs trainieren Sie technisches Fachvokabular, Telefonate im Betrieb und überzeugende Bewerbungsgespräche.',
        distractorTrap: {
          en: 'Do not pick [f], which is for recognizing certificates; Demir wants a language and interview training course -> [j].',
          bn: '[f] হলো সনদের স্বীকৃতির জন্য; কিন্তু ডেমির ভাষা ও ইন্টারভিউ ট্রেনিং চান -> [j]।'
        },
        xrayEn: 'Engineer + online course + technical vocabulary + interview training = Ad [j].',
        xrayBn: 'ইঞ্জিনিয়ারদের জন্য অনলাইনে টেকনিক্যাল জার্মান ও ইন্টারভিউ প্র্যাকটিস = [j]।'
      }
    ],
    glossary: {
      vollzeit: {
        word: 'Vollzeit-Seminar',
        meaningEn: 'full-time seminar',
        meaningBn: 'পূর্ণকালীন সেমিনার',
        article: 'das',
        pluralOrForms: 'die Vollzeit-Seminare'
      },
      ausbilder: {
        word: 'Ausbildern',
        meaningEn: 'trainers / instructors (Dat. Pl.)',
        meaningBn: 'প্রশিক্ষকগণ',
        pluralOrForms: 'der Ausbilder (Sg.)'
      },
      bewerbungsmappen: {
        word: 'Bewerbungsmappen-Check',
        meaningEn: 'application portfolio review',
        meaningBn: 'আবেদনপত্র ও সিভি যাচাই',
        article: 'der'
      },
      stärkentest: {
        word: 'Stärkentest',
        meaningEn: 'aptitude / strengths test',
        meaningBn: 'দক্ষতা ও সামর্থ্য যাচাই পরীক্ষা',
        article: 'der',
        pluralOrForms: 'die Stärkentests'
      },
      berufsbegleitender: {
        word: 'berufsbegleitender',
        meaningEn: 'part-time alongside a job',
        meaningBn: 'চাকরির পাশাপাশি চলমান',
        pluralOrForms: 'berufsbegleitend (Grundform)'
      },
      lehre: {
        word: 'Lehre',
        meaningEn: 'apprenticeship (traditional term)',
        meaningBn: 'কারিগরি প্রশিক্ষণ / শিক্ষানবিশ কাল',
        article: 'die',
        pluralOrForms: 'die Lehren'
      },
      fachgebiet: {
        word: 'Fachgebiet',
        meaningEn: 'field of expertise / specialty',
        meaningBn: 'বিশেষায়িত ক্ষেত্র / বিষয়',
        article: 'das',
        pluralOrForms: 'die Fachgebiete'
      },
      bewerbungsschluss: {
        word: 'Bewerbungsschluss',
        meaningEn: 'application deadline',
        meaningBn: 'আবেদনের শেষ তারিখ',
        article: 'der'
      },
      fachvokabular: {
        word: 'Fachvokabular',
        meaningEn: 'technical / specialist vocabulary',
        meaningBn: 'পেশাগত ও টেকনিক্যাল শব্দভাণ্ডার',
        article: 'das'
      }
    }
  },

  // =========================================================================
  // TEIL 4: 7 Leserbriefe (Meinungen) — Fragen 20 bis 26
  // =========================================================================
  {
    id: 'b1-l2-teil4',
    part: 4,
    level: 'B1',
    title: 'B1 Lektion 02 · Teil 4: Leserbriefe – „Sollte es ein kostenloses Azubi-Ticket geben?“',
    titleBn: 'B1 লেসন ০২ · অংশ ৪: পাঠকের মতামত – „শিক্ষানবিশদের (Azubis) জন্য কি ফ্রি বাস-ট্রেন টিকিট চালু করা উচিত?“',
    instruction: {
      en: 'Teil 4: Read the 7 reader letters (20–26) and decide whether each person supports a free nationwide transit ticket for apprentices (Ja) or opposes it (Nein).',
      bn: 'Teil 4: ৭ জন পাঠকের চিঠি (২০–২৬) পড়ুন এবং প্রতিটি পাঠক দেশব্যাপী শিক্ষানবিশদের জন্য ফ্রি টিকিটের পক্ষে (Ja) নাকি বিপক্ষে (Nein) তা নির্ধারণ করুন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 4 Trick: Distinguish between wanting cheaper tickets vs. supporting a *completely free* ("kostenlos") state-funded ticket! Someone who wants a small fee like 15 euros or wants employers to pay instead of the state is actually saying "Nein" to the proposal.',
      bn: 'গ্যেটে B1 Teil 4 ট্রিক: "সস্তা টিকিট" আর "সম্পূর্ণ ফ্রি টিকিট (kostenlos)"-এর পার্থক্য বুঝুন! কেউ যদি বলে ফ্রি না করে ১৫ ইউরো দাম রাখা উচিত বা সরকার নয় বরং কোম্পানি টিকিট দেবে—তাহলে তিনি মূল প্রস্তাবের বিপক্ষে (Nein)!'
    },
    passage: `Debatte der Woche: „Sollte in Deutschland ein kostenloses Nahverkehrsticket für alle Auszubildenden eingeführt werden?“

[20] Kevin, 19, Azubi im Großhandel:
Ich verdiene im ersten Lehrjahr gerade einmal 720 Euro netto. Wenn ich jeden Monat fast 60 Euro für Bus und Bahn zahlen muss, um in den Betrieb und zur Berufsschule zu kommen, bleibt am Ende kaum Geld übrig. Ein gratis Ticket würde uns jungen Leuten enorm helfen und die Ausbildung viel attraktiver machen. Ich sage ganz klar: Ja!

[21] Monika, 52, Steuerberaterin:
Immer soll der Staat alles bezahlen – aber woher soll das Geld eigentlich kommen? Auszubildende bekommen im Gegensatz zu Studenten bereits ein eigenes Gehalt. Wenn Betriebe ihre Azubis entlasten wollen, können die Unternehmen selbst das Ticket finanzieren. Steuergelder sollten nicht für ein weiteres Gratis-Geschenk ausgegeben werden.

[22] Fatima, 23, Mechatronikerin:
Universitätsstudenten bekommen schon lange sehr günstige Semestertickets, während Auszubildende oft deutlich mehr bezahlen müssen. Das ist total ungerecht und vermittelt das Gefühl, eine Ausbildung sei weniger wert als ein Studium. Eine kostenlose Fahrkarte für alle Azubis wäre endlich ein Zeichen echter Wertschätzung.

[23] Bernd, 47, Handwerksmeister:
Die Idee klingt auf den ersten Blick nett, geht aber an der Realität auf dem Land völlig vorbei. Bei uns im Dorf fährt morgens und abends kaum ein Bus, sodass meine Azubis sowieso ein Moped oder ein Auto brauchen. Statt ein Gratis-Ticket zu verteilen, sollte man das Geld lieber in bessere Busverbindungen investieren.

[24] Julia, 31, Personalreferentin:
Wir haben in Deutschland einen dramatischen Fachkräftemangel. Deshalb müssen wir jede finanzielle Hürde abbauen, die junge Menschen von einer Lehre abhält. Wer morgens kostenlos zur Berufsschule fahren kann, entscheidet sich eher für einen Ausbildungsplatz – auch wenn dieser etwas weiter weg liegt. Diese Investition zahlt sich für unsere Wirtschaft doppelt aus.

[25] Stefan, 44, Busfahrer:
Was nichts kostet, wird oft nicht geschätzt. Auszubildende sollten durchaus Rabatt bekommen – vielleicht 15 Euro im Monat fände ich absolut fair. Aber eine komplett kostenlose Fahrkarte halte ich für das falsche Signal, denn schließlich nutzen sie Bus und Bahn täglich wie alle anderen Berufstätigen auch.

[26] Hanna, 27, Bürokauffrau:
Heute fahre ich zwar meistens mit dem Auto zur Arbeit, aber ich erinnere mich noch genau an meine eigene Ausbildungszeit. Damals war die teure Monatskarte für die S-Bahn eine echte Belastung für mein kleines Budget. Deshalb unterstütze ich diesen Vorschlag aus voller Überzeugung.`,
    questions: [
      {
        id: 'b1-l2-q20',
        prompt: {
          en: '20. Ist Kevin für ein kostenloses Azubi-Ticket? (Is Kevin in favor of a free apprentice ticket?)',
          bn: '২০. কেভিন কি ফ্রি আজুবি-টিকিটের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'gratis Ticket / ganz klar: Ja',
        synonym: 'Ja ↔ Ich sage ganz klar: Ja!',
        evidence: 'Ein gratis Ticket würde uns jungen Leuten enorm helfen und die Ausbildung viel attraktiver machen. Ich sage ganz klar: Ja!',
        evidenceSnippet: 'Ein gratis Ticket würde uns jungen Leuten enorm helfen und die Ausbildung viel attraktiver machen. Ich sage ganz klar: Ja!',
        distractorTrap: {
          en: 'Direct statement at the end leaves zero doubt.',
          bn: 'শেষ বাক্যে সরাসরি সমর্থন জানানো হয়েছে, কোনো সন্দেহের অবকাশ নেই।'
        },
        xrayEn: 'Explicit endorsement: "Ich sage ganz klar: Ja!".',
        xrayBn: 'স্পষ্ট সমর্থন: "Ich sage ganz klar: Ja!"।'
      },
      {
        id: 'b1-l2-q21',
        prompt: {
          en: '21. Ist Monika für ein kostenloses Azubi-Ticket? (Is Monika in favor of a free apprentice ticket?)',
          bn: '২১. মনিকা কি ফ্রি আজুবি-টিকিটের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'Steuergelder / nicht für Gratis-Geschenk',
        synonym: 'Nein ↔ sollten nicht für ein weiteres Gratis-Geschenk ausgegeben werden',
        evidence: 'Steuergelder sollten nicht für ein weiteres Gratis-Geschenk ausgegeben werden.',
        evidenceSnippet: 'Steuergelder sollten nicht für ein weiteres Gratis-Geschenk ausgegeben werden.',
        distractorTrap: {
          en: 'She suggests companies can pay if they want, which opposes a state-introduced free ticket.',
          bn: 'তিনি মনে করেন সরকারি করের টাকায় ফ্রি টিকিট দেওয়া উচিত নয়, বরং চাইলে কোম্পানি তা দিতে পারে।'
        },
        xrayEn: 'Opposes taxpayer funding for another "free gift" ("Gratis-Geschenk") -> Nein.',
        xrayBn: 'করের টাকায় ফ্রি উপহার দেওয়ার বিরোধিতা করেছেন -> Nein।'
      },
      {
        id: 'b1-l2-q22',
        prompt: {
          en: '22. Ist Fatima für ein kostenloses Azubi-Ticket? (Is Fatima in favor of a free apprentice ticket?)',
          bn: '২২. ফাতিমা কি ফ্রি আজুবি-টিকিটের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'Wertschätzung / kostenlose Fahrkarte',
        synonym: 'Ja ↔ wäre endlich ein Zeichen echter Wertschätzung',
        evidence: 'Eine kostenlose Fahrkarte für alle Azubis wäre endlich ein Zeichen echter Wertschätzung.',
        evidenceSnippet: 'Eine kostenlose Fahrkarte für alle Azubis wäre endlich ein Zeichen echter Wertschätzung.',
        distractorTrap: {
          en: 'Make sure you see the negative words ("total ungerecht") are directed at the CURRENT inequality, not at the free ticket!',
          bn: '"total ungerecht" (সম্পূর্ণ অন্যায়) শব্দটি বর্তমান বৈষম্যের বিরুদ্ধে বলা হয়েছে, ফ্রি টিকিটের বিরুদ্ধে নয়!'
        },
        xrayEn: 'Sees a free ticket as overdue appreciation ("Wertschätzung") equal to university students.',
        xrayBn: 'ফ্রি টিকিটকে তিনি আজুবিদের প্রতি প্রকৃত সম্মান হিসেবে দেখছেন -> Ja।'
      },
      {
        id: 'b1-l2-q23',
        prompt: {
          en: '23. Ist Bernd für ein kostenloses Azubi-Ticket? (Is Bernd in favor of a free apprentice ticket?)',
          bn: '২৩. বের্নড কি ফ্রি আজুবি-টিকিটের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'an der Realität vorbei / lieber in bessere Busverbindungen',
        synonym: 'Nein ↔ geht ... an der Realität völlig vorbei / Statt ein Gratis-Ticket zu verteilen...',
        evidence: 'Statt ein Gratis-Ticket zu verteilen, sollte man das Geld lieber in bessere Busverbindungen investieren.',
        evidenceSnippet: 'Statt ein Gratis-Ticket zu verteilen, sollte man das Geld lieber in bessere Busverbindungen investieren.',
        distractorTrap: {
          en: '"Klingt auf den ersten Blick nett, ABER..." is a classic reversal signal rejecting the proposal.',
          bn: '"শুনতে ভালো লাগলেও বাস্তবের সাথে মেলে না"—এটি একটি классик বিপরীত অবস্থান।'
        },
        xrayEn: 'Argues rural apprentices need better bus routes instead of ("Statt") a free ticket -> Nein.',
        xrayBn: 'ফ্রি টিকিটের পরিবর্তে গ্রামে বাস সার্ভিস উন্নত করার কথা বলে তিনি বিপক্ষে মত দিয়েছেন।'
      },
      {
        id: 'b1-l2-q24',
        prompt: {
          en: '24. Ist Julia für ein kostenloses Azubi-Ticket? (Is Julia in favor of a free apprentice ticket?)',
          bn: '২৪. ইউলিয়া কি ফ্রি আজুবি-টিকিটের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'zahlt sich doppelt aus / kostenlos',
        synonym: 'Ja ↔ Diese Investition zahlt sich ... doppelt aus',
        evidence: 'Wer morgens kostenlos zur Berufsschule fahren kann, entscheidet sich eher für einen Ausbildungsplatz – auch wenn dieser etwas weiter weg liegt. Diese Investition zahlt sich für unsere Wirtschaft doppelt aus.',
        evidenceSnippet: 'Wer morgens kostenlos zur Berufsschule fahren kann, entscheidet sich eher für einen Ausbildungsplatz – auch wenn dieser etwas weiter weg liegt. Diese Investition zahlt sich für unsere Wirtschaft doppelt aus.',
        distractorTrap: {
          en: 'Positive economic argument ("zahlt sich doppelt aus") clearly supports the free ticket.',
          bn: 'অর্থনীতির জন্য দ্বিগুণ লাভজনক বলে তিনি প্রস্তাবটিকে স্পষ্টভাবে সমর্থন করেছেন।'
        },
        xrayEn: 'Sees free transit as a smart investment against the skilled labor shortage -> Ja.',
        xrayBn: 'দক্ষ কর্মীর সংকট কমাতে এটি একটি চমৎকার বিনিয়োগ মনে করেন তিনি -> Ja।'
      },
      {
        id: 'b1-l2-q25',
        prompt: {
          en: '25. Ist Stefan für ein kostenloses Azubi-Ticket? (Is Stefan in favor of a free apprentice ticket?)',
          bn: '২৫. স্টেফান কি ফ্রি আজুবি-টিকিটের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'komplett kostenlose Fahrkarte / falsches Signal',
        synonym: 'Nein ↔ eine komplett kostenlose Fahrkarte halte ich für das falsche Signal',
        evidence: 'Aber eine komplett kostenlose Fahrkarte halte ich für das falsche Signal, denn schließlich nutzen sie Bus und Bahn täglich wie alle anderen Berufstätigen auch.',
        evidenceSnippet: 'Aber eine komplett kostenlose Fahrkarte halte ich für das falsche Signal, denn schließlich nutzen sie Bus und Bahn täglich wie alle anderen Berufstätigen auch.',
        distractorTrap: {
          en: 'Subtle Trap: Stefan supports a DISCOUNT (15 euros/month), NOT a FREE ("kostenlos") ticket! Thus his answer to the debate question is Nein.',
          bn: 'সূক্ষ্ম ফাঁদ: স্টেফান মাসে ১৫ ইউরোর ডিসকাউন্ট চান, সম্পূর্ণ ফ্রি (kostenlos) টিকিট নয়! তাই মূল প্রশ্নের উত্তর Nein।'
        },
        xrayEn: 'Discount (15 €) = yes, completely free ticket = wrong signal -> Nein.',
        xrayBn: 'তিনি ডিসকাউন্টের পক্ষে হলেও সম্পূর্ণ ফ্রি টিকিটকে ভুল সংকেত (falsches Signal) বলেছেন।'
      },
      {
        id: 'b1-l2-q26',
        prompt: {
          en: '26. Ist Hanna für ein kostenloses Azubi-Ticket? (Is Hanna in favor of a free apprentice ticket?)',
          bn: '২৬. হান্না কি ফ্রি আজুবি-টিকিটের পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'unterstütze diesen Vorschlag',
        synonym: 'Ja ↔ unterstütze diesen Vorschlag aus voller Überzeugung',
        evidence: 'Deshalb unterstütze ich diesen Vorschlag aus voller Überzeugung.',
        evidenceSnippet: 'Deshalb unterstütze ich diesen Vorschlag aus voller Überzeugung.',
        distractorTrap: {
          en: 'Don’t get distracted by "Heute fahre ich mit dem Auto"—from her own experience, she strongly supports the proposal.',
          bn: '"এখন গাড়ি চালাই" শুনে বিভ্রান্ত হবেন না; নিজের পুরনো অভিজ্ঞতা থেকে তিনি পূর্ণ সমর্থন জানিয়েছেন।'
        },
        xrayEn: 'Despite driving a car today, she supports the proposal "out of full conviction" -> Ja.',
        xrayBn: 'আজ গাড়ি চালালেও তিনি পূর্ণ বিশ্বাসের সাথে প্রস্তাবটি সমর্থন (unterstütze) করেছেন।'
      }
    ],
    glossary: {
      großhandel: {
        word: 'Großhandel',
        meaningEn: 'wholesale trade',
        meaningBn: 'পাইকারি ব্যবসা',
        article: 'der'
      },
      entlasten: {
        word: 'entlasten',
        meaningEn: 'to relieve (financially / of burden)',
        meaningBn: 'চাপ বা খরচ কমানো',
        pluralOrForms: 'entlastet, entlastete, hat entlastet'
      },
      steuergelder: {
        word: 'Steuergelder',
        meaningEn: 'taxpayers’ money / tax revenues',
        meaningBn: 'করের টাকা / সরকারি তহবিল',
        pluralOrForms: 'das Steuergeld (Sg.)'
      },
      wertschätzung: {
        word: 'Wertschätzung',
        meaningEn: 'appreciation / esteem',
        meaningBn: 'মূল্যায়ন / সম্মান প্রদর্শন',
        article: 'die'
      },
      busverbindungen: {
        word: 'Busverbindungen',
        meaningEn: 'bus connections / routes',
        meaningBn: 'বাস যোগাযোগ ব্যবস্থা',
        pluralOrForms: 'die Busverbindung (Sg.)'
      },
      personalreferentin: {
        word: 'Personalreferentin',
        meaningEn: 'HR specialist / officer (female)',
        meaningBn: 'মানবসম্পদ কর্মকর্তা (নারী)',
        article: 'die',
        pluralOrForms: 'die Personalreferentinnen'
      },
      rabatt: {
        word: 'Rabatt',
        meaningEn: 'discount',
        meaningBn: 'ছাড় / ডিসকাউন্ট',
        article: 'der',
        pluralOrForms: 'die Rabatte'
      },
      belastung: {
        word: 'Belastung',
        meaningEn: 'burden / strain',
        meaningBn: 'বোঝা / চাপ',
        article: 'die',
        pluralOrForms: 'die Belastungen'
      },
      überzeugung: {
        word: 'Überzeugung',
        meaningEn: 'conviction / belief',
        meaningBn: 'দৃঢ় বিশ্বাস',
        article: 'die',
        pluralOrForms: 'die Überzeugungen'
      }
    }
  },

  // =========================================================================
  // TEIL 5: Richtlinien / Leitfaden — Fragen 27 bis 30
  // =========================================================================
  {
    id: 'b1-l2-teil5',
    part: 5,
    level: 'B1',
    title: 'B1 Lektion 02 · Teil 5: Leitfaden für Auszubildende bei der ElektroKraft AG',
    titleBn: 'B1 লেসন ০২ · অংশ ৫: ইলেকট্রোক্রাফট এজি-তে শিক্ষানবিশদের জন্য নির্দেশিকা',
    instruction: {
      en: 'Teil 5: Read the company handbook for apprentices and choose the correct answer (a, b, or c) for questions 27–30.',
      bn: 'Teil 5: শিক্ষানবিশদের জন্য কোম্পানির নির্দেশিকা পড়ুন এবং ২৭ থেকে ৩০ নম্বর প্রশ্নের সঠিক উত্তর (a, b অথবা c) বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 5 Trick: Scan the numbered headings first to locate the exact topic of each question (Berichtsheft, Berufsschule, Urlaub, Arbeitskleidung), then verify every condition carefully.',
      bn: 'গ্যেটে B1 Teil 5 ট্রিক: প্রতিটি প্রশ্নের বিষয় অনুযায়ী নম্বর দেওয়া শিরোনামগুলো দেখে দ্রুত সঠিক অনুচ্ছেদে যান এবং শর্তগুলো ভালোভাবে মিলিয়ে নিন।'
    },
    passage: `ElektroKraft AG – Wichtige Informationen für unsere Auszubildenden

1. Das digitale Berichtsheft (Ausbildungsnachweis)
Jede Auszubildende und jeder Auszubildende ist verpflichtet, ein Berichtsheft zu führen. Bei uns geschieht dies ausschließlich digital über das interne Azubi-Portal. Die Einträge müssen jede Woche ausgefüllt und jeweils am Freitag bis 15:00 Uhr elektronisch an die zuständige Ausbilderin gesendet werden. Ein vollständig geführtes Berichtsheft ist eine gesetzliche Voraussetzung für die Zulassung zur Abschlussprüfung.

2. Besuch der Berufsschule
Der Besuch des Berufsschulunterrichts zählt als reguläre Arbeitszeit. Fällt der Unterricht an einem Schultag komplett aus, müssen die Auszubildenden am selben Tag regulär in ihrem Ausbildungsbetrieb arbeiten. Bei Krankheit an einem Berufsschultag müssen sowohl das Sekretariat der Schule als auch die Personalabteilung unserer Firma bis 8:30 Uhr informiert werden.

3. Urlaubsplanung
Auszubildende haben Anspruch auf 30 Tage bezahlten Erholungsurlaub pro Kalenderjahr. Grundsätzlich muss der Urlaub in der unterrichtsfreien Zeit (während der Berufsschulferien) genommen werden. Anträge für einzelne Urlaubstage außerhalb der Ferien werden nur in dringenden Ausnahmefällen genehmigt.

4. Arbeitskleidung und Sicherheitsausrüstung
Für den Einsatz in der Werkstatt und auf Baustellen stellt die ElektroKraft AG allen Auszubildenden kostenlos Sicherheitsschuhe, Arbeitshosen und Schutzhelme zur Verfügung. Diese Ausrüstung bleibt Eigentum der Firma. Beschädigte Kleidung wird sofort kostenfrei ersetzt, sofern der Schaden während der Arbeit entstanden ist.`,
    questions: [
      {
        id: 'b1-l2-q27',
        prompt: {
          en: '27. Was müssen die Auszubildenden beim Berichtsheft beachten?\na) Sie müssen es jede Woche online ausfüllen und rechtzeitig abschicken.\nb) Sie dürfen selbst entscheiden, ob sie es auf Papier oder am PC schreiben.\nc) Sie müssen es erst kurz vor der Abschlussprüfung einmal komplett ausfüllen.\n(What must apprentices note about the training log? a) Fill it out online weekly and send on time. b) Choose paper or PC. c) Fill it out once right before the final exam.)',
          bn: '২৭. রিপোর্ট বুক (Berichtsheft) নিয়ে শিক্ষানবিশদের কী মেনে চলতে হবে?\na) প্রতি সপ্তাহে অনলাইনে পূরণ করে সময়মতো পাঠাতে হবে।\nb) কাগজে লিখবে নাকি কম্পিউটারে, তা নিজেরা ঠিক করতে পারবে।\nc) চূড়ান্ত পরীক্ষার ঠিক আগে একবারে সব পূরণ করতে হবে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Berichtsheft / beachten',
        synonym: 'online ausfüllen ↔ digital über das interne Azubi-Portal; rechtzeitig abschicken ↔ am Freitag bis 15:00 Uhr elektronisch ... gesendet',
        evidence: 'Bei uns geschieht dies ausschließlich digital über das interne Azubi-Portal. Die Einträge müssen jede Woche ausgefüllt und jeweils am Freitag bis 15:00 Uhr elektronisch an die zuständige Ausbilderin gesendet werden.',
        evidenceSnippet: 'Bei uns geschieht dies ausschließlich digital über das interne Azubi-Portal. Die Einträge müssen jede Woche ausgefüllt und jeweils am Freitag bis 15:00 Uhr elektronisch an die zuständige Ausbilderin gesendet werden.',
        distractorTrap: {
          en: 'Option (b) contradicts "ausschließlich digital" (exclusively digital); (c) contradicts "jede Woche".',
          bn: 'অপশন (b) "ausschließlich digital"-এর বিপরীত এবং (c) "jede Woche"-এর বিপরীত।'
        },
        xrayEn: 'Section 1 requires weekly digital entries submitted by Friday 3 PM.',
        xrayBn: 'ধারা ১ অনুযায়ী প্রতি সপ্তাহে ডিজিটাল পোর্টালে পূরণ করে শুক্রবার দুপুর ৩টার মধ্যে পাঠাতে হবে।'
      },
      {
        id: 'b1-l2-q28',
        prompt: {
          en: '28. Was passiert, wenn die Berufsschule an einem Tag ganz ausfällt?\na) Die Auszubildenden haben an diesem Tag automatisch frei.\nb) Sie müssen an diesem Tag ganz normal in der Firma arbeiten.\nc) Sie müssen nur das Sekretariat anrufen und können dann zu Hause lernen.\n(What happens if vocational school is completely canceled for a day? a) Automatically off. b) Must work normally at the company that day. c) Just call the office and study at home.)',
          bn: '২৮. কোনো দিন ভোকেশনাল স্কুলের ক্লাস পুরোপুরি বাতিল হলে কী করতে হবে?\na) শিক্ষানবিশরা সেদিন স্বয়ংক্রিয়ভাবে ছুটি পাবেন।\nb) সেদিন তাদের কোম্পানিতে স্বাভাবিক নিয়মে কাজ করতে হবে।\nc) শুধু স্কুল অফিসে ফোন করে বাসায় পড়াশোনা করতে পারবেন।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'Berufsschule ganz ausfällt',
        synonym: 'in der Firma arbeiten ↔ im Ausbildungsbetrieb arbeiten',
        evidence: 'Fällt der Unterricht an einem Schultag komplett aus, müssen die Auszubildenden am selben Tag regulär in ihrem Ausbildungsbetrieb arbeiten.',
        evidenceSnippet: 'Fällt der Unterricht an einem Schultag komplett aus, müssen die Auszubildenden am selben Tag regulär in ihrem Ausbildungsbetrieb arbeiten.',
        distractorTrap: {
          en: 'Notice "komplett ausfällt" triggers regular work in the company; calling the school applies only when sick.',
          bn: 'স্কুলের ক্লাস বাতিল হলে বাসায় থাকা যাবে না, বরং নিয়মিত অফিসে/কারখানায় কাজ করতে হবে।'
        },
        xrayEn: 'Direct match in Section 2: full school cancellation -> work at the training company.',
        xrayBn: 'ধারা ২-এ স্পষ্ট লেখা আছে ক্লাস পুরোপুরি না হলে সেদিন প্রতিষ্ঠানে নিয়মিত কাজ করতে হবে।'
      },
      {
        id: 'b1-l2-q29',
        prompt: {
          en: '29. Wann sollen die Auszubildenden normalerweise ihren Urlaub nehmen?\na) Sie dürfen ihren Urlaub nur während der Schulferien planen.\nb) Sie können im ersten Jahr noch keinen Erholungsurlaub nehmen.\nc) Sie müssen alle 30 Tage am Stück im Sommer nehmen.\n(When should apprentices normally take vacation? a) Plan vacation during school holidays. b) No vacation in year 1. c) Take all 30 days at once in summer.)',
          bn: '২৯. শিক্ষানবিশরা সাধারণত কখন ছুটি নিতে পারবেন?\na) স্কুলের ছুটির দিনগুলোতে (Schulferien) ছুটি পরিকল্পনা করতে হবে।\nb) প্রথম বছরে কোনো ছুটি নেওয়া যাবে না।\nc) গ্রীষ্মকালে একটানা ৩০ দিন ছুটি নিতে হবে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'wann / Urlaub nehmen',
        synonym: 'während der Schulferien ↔ in der unterrichtsfreien Zeit (während der Berufsschulferien)',
        evidence: 'Grundsätzlich muss der Urlaub in der unterrichtsfreien Zeit (während der Berufsschulferien) genommen werden.',
        evidenceSnippet: 'Grundsätzlich muss der Urlaub in der unterrichtsfreien Zeit (während der Berufsschulferien) genommen werden.',
        distractorTrap: {
          en: 'Do not invent restrictions like "no vacation in year 1" (b) or "all 30 days at once" (c).',
          bn: 'প্রথম বছরে ছুটি নেই (b) বা একটানা ৩০ দিন নিতে হবে (c)—এসব তথ্য টেক্সটে নেই।'
        },
        xrayEn: 'Section 3 stipulates taking vacation during vocational school holidays.',
        xrayBn: 'ধারা ৩ অনুযায়ী ছুটি মূলত স্কুলের ছুটির সময়ে নিতে হয়।'
      },
      {
        id: 'b1-l2-q30',
        prompt: {
          en: '30. Welche Regel gilt für Sicherheitsschuhe und Schutzhelme?\na) Auszubildende müssen die Ausrüstung bei Ausbildungsbeginn selbst kaufen.\nb) Der Betrieb stellt die Sicherheitskleidung kostenlos zur Verfügung.\nc) Wenn ein Helm kaputtgeht, muss man den Ersatz selbst bezahlen.\n(Which rule applies to safety shoes and helmets? a) Buy them yourself at the start. b) The company provides safety gear free of charge. c) Pay for replacements if broken.)',
          bn: '৩০. সেফটি জুতো ও হেলমেটের ক্ষেত্রে কী নিয়ম প্রযোজ্য?\na) প্রশিক্ষণের শুরুতে শিক্ষানবিশদের নিজেদেরই এগুলো কিনতে হয়।\nb) কোম্পানি বিনামূল্যে নিরাপত্তামূলক পোশাক ও সরঞ্জাম সরবরাহ করে।\nc) হেলমেট নষ্ট হলে নতুনটির দাম নিজের টাকায় দিতে হয়।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'Sicherheitsschuhe und Schutzhelme',
        synonym: 'kostenlos zur Verfügung stellen ↔ stellt ... kostenlos ... zur Verfügung',
        evidence: 'Für den Einsatz in der Werkstatt und auf Baustellen stellt die ElektroKraft AG allen Auszubildenden kostenlos Sicherheitsschuhe, Arbeitshosen und Schutzhelme zur Verfügung.',
        evidenceSnippet: 'Für den Einsatz in der Werkstatt und auf Baustellen stellt die ElektroKraft AG allen Auszubildenden kostenlos Sicherheitsschuhe, Arbeitshosen und Schutzhelme zur Verfügung.',
        distractorTrap: {
          en: 'Option (c) reverses the final sentence ("wird sofort kostenfrei ersetzt").',
          bn: 'অপশন (c) শেষ বাক্যের ("বিনামূল্যে পরিবর্তন করে দেওয়া হয়") ঠিক উল্টো কথা বলছে।'
        },
        xrayEn: 'Section 4 provides safety gear free of charge and replaces work-damaged items for free.',
        xrayBn: 'ধারা ৪ অনুযায়ী কোম্পানি বিনামূল্যে সরঞ্জাম দেয় এবং কাজের সময় নষ্ট হলে বিনামূল্যে বদলে দেয়।'
      }
    ],
    glossary: {
      berichtsheft: {
        word: 'Berichtsheft',
        meaningEn: 'training record book / logbook',
        meaningBn: 'প্রশিক্ষণ প্রতিবেদন খাতা',
        article: 'das',
        pluralOrForms: 'die Berichtshefte'
      },
      einträge: {
        word: 'Einträge',
        meaningEn: 'entries / records',
        meaningBn: 'তথ্য / এন্ট্রি',
        pluralOrForms: 'der Eintrag (Sg.)'
      },
      voraussetzung: {
        word: 'Voraussetzung',
        meaningEn: 'prerequisite / requirement',
        meaningBn: 'পূর্বশর্ত / আবশ্যিক শর্ত',
        article: 'die',
        pluralOrForms: 'die Voraussetzungen'
      },
      zulassung: {
        word: 'Zulassung',
        meaningEn: 'admission / eligibility',
        meaningBn: 'অনুমতি / পরীক্ষায় অংশগ্রহণের যোগ্যতা',
        article: 'die',
        pluralOrForms: 'die Zulassungen'
      },
      ausbildungsbetrieb: {
        word: 'Ausbildungsbetrieb',
        meaningEn: 'training company',
        meaningBn: 'প্রশিক্ষণ প্রদানকারী প্রতিষ্ঠান',
        article: 'der',
        pluralOrForms: 'die Ausbildungsbetriebe'
      },
      erholungsurlaub: {
        word: 'Erholungsurlaub',
        meaningEn: 'annual recreational leave',
        meaningBn: 'বার্ষিক বিশ্রাম ছুটি',
        article: 'der',
        pluralOrForms: 'die Erholungsurlaube'
      },
      ausnahmefällen: {
        word: 'Ausnahmefällen',
        meaningEn: 'exceptional cases (Dat. Pl.)',
        meaningBn: 'ব্যতিক্রমী ক্ষেত্রসমূহ',
        pluralOrForms: 'der Ausnahmefall (Sg.)'
      },
      sicherheitsausrüstung: {
        word: 'Sicherheitsausrüstung',
        meaningEn: 'safety equipment',
        meaningBn: 'নিরাপত্তা সরঞ্জাম',
        article: 'die',
        pluralOrForms: 'die Sicherheitsausrüstungen'
      },
      baustellen: {
        word: 'Baustellen',
        meaningEn: 'construction sites',
        meaningBn: 'নির্মাণস্থল',
        pluralOrForms: 'die Baustelle (Sg.)'
      }
    }
  }
]