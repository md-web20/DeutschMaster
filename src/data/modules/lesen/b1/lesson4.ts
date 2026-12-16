import type { ReadingExercise } from '../../../../types/modules'

export const lesenB1Lesson4: ReadingExercise[] = [
  // =========================================================================
  // TEIL 1: Blogbeitrag (~300 Wörter) — Fragen 1 bis 6
  // =========================================================================
  {
    id: 'b1-l4-teil1',
    part: 1,
    level: 'B1',
    title: 'B1 Lektion 04 · Teil 1: Vier Wochen ohne Einwegplastik (Blogbeitrag)',
    titleBn: 'B1 লেসন ০৪ · অংশ ১: একবার ব্যবহারযোগ্য প্লাস্টিক ছাড়া চার সপ্তাহ (ব্লগ পোস্ট)',
    instruction: {
      en: 'Teil 1: Read the blog post carefully and decide if statements 1–6 are Richtig (True) or Falsch (False).',
      bn: 'Teil 1: ব্লগ পোস্টটি মনোযোগ দিয়ে পড়ুন এবং ১ থেকে ৬ নম্বর বক্তব্যগুলো সঠিক (Richtig) নাকি ভুল (Falsch) তা বাছাই করুন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 1 Trick: Watch out for the reason WHY someone started a project (personal choice vs. boss’s order), financial effects (cheaper vs. more expensive), and whether the person plans to continue strictly or flexibly.',
      bn: 'গ্যেটে B1 Teil 1 ট্রিক: কেন কেউ একটি কাজ শুরু করলেন (নিজের ইচ্ছায় নাকি বসের নির্দেশে), খরচের হিসাব (সস্তা নাকি বেশি দামি) এবং ভবিষ্যতে কতটা কঠোরভাবে তা চালিয়ে যেতে চান—এই বিষয়গুলোর দিকে বিশেষ নজর দিন।'
    },
    passage: `Vier Wochen ohne Einwegplastik – Mein persönliches Experiment

Hallo liebe Umweltfreunde!
Vor einem Monat habe ich einen erschreckenden Dokumentarfilm über Plastikmüll in den Weltmeeren gesehen. Direkt danach fasste ich spontan den Entschluss, einen persönlichen Test zu machen: Vier Wochen lang wollte ich im Alltag komplett auf Einwegplastik verzichten. Niemand hat mich dazu gezwungen – ich wollte einfach wissen, ob das in einer Großstadt überhaupt möglich ist.

Schon beim ersten Einkauf im normalen Supermarkt merkte ich, wie schwierig dieses Vorhaben ist. Selbst Gurken, Tomaten und Äpfel waren oft in dünner Plastikfolie eingepackt. Deshalb musste ich meine Einkaufsgewohnheiten komplett ändern und ging stattdessen auf den Wochenmarkt sowie in einen kleinen Unverpackt-Laden in meinem Viertel.

Für Brot, Reis und frisches Gemüse nahm ich immer selbst genähte Stoffbeutel und saubere Schraubgläser von zu Hause mit. Am Anfang schauten einige Verkäufer zwar etwas überrascht, aber schon nach wenigen Tagen fanden sie meine Idee richtig gut und füllten mir Käse oder Haferflocken direkt in meine Behälter.

Allerdings gab es auch eine kleine Schattenseite: Meine Ausgaben für Lebensmittel stiegen in diesen vier Wochen um rund zwanzig Prozent, weil lose Bio-Produkte im Fachgeschäft teurer sind als verpackte Ware vom Discounter. Gleichzeitig habe ich aber viel bewusster eingekauft und fast gar kein Essen mehr weggeworfen.

Besonders gefreut hat mich die Reaktion in meinem Freundeskreis. Zwei meiner engsten Freundinnen waren so begeistert von meinen Fotos, dass sie die letzten beiden Wochen spontan mitgemacht haben. Gemeinsam haben wir sogar Rezepte für eigene Reinigungsmittel aus Zitronensäure und Natron ausprobiert.

Mein Fazit nach dem Experiment ist gemischt, aber positiv: Hundert Prozent plastikfrei zu leben, ist im stressigen Berufsalltag kaum machbar. Ich werde mich künftig nicht über jeden einzelnen Joghurtbecher ärgern, aber meine Stoffbeutel und Glasflaschen behalte ich auf jeden Fall dauerhaft bei.`,
    questions: [
      {
        id: 'b1-l4-q1',
        prompt: {
          en: '1. Nina hat das Experiment gestartet, weil ihr Chef sie darum gebeten hat. (Nina started the experiment because her boss asked her to.)',
          bn: '১. নিনা এই পরীক্ষাটি শুরু করেছিলেন কারণ তাঁর বস তাঁকে এটি করতে অনুরোধ করেছিলেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'weil ihr Chef sie darum gebeten hat',
        synonym: 'Chef gebeten (contradicted) ↔ Dokumentarfilm gesehen / spontan Entschluss / Niemand hat mich dazu gezwungen',
        evidence: 'Vor einem Monat habe ich einen erschreckenden Dokumentarfilm über Plastikmüll in den Weltmeeren gesehen. Direkt danach fasste ich spontan den Entschluss, einen persönlichen Test zu machen: Vier Wochen lang wollte ich im Alltag komplett auf Einwegplastik verzichten. Niemand hat mich dazu gezwungen',
        evidenceSnippet: 'Niemand hat mich dazu gezwungen – ich wollte einfach wissen, ob das in einer Großstadt überhaupt möglich ist.',
        distractorTrap: {
          en: 'False Cause Trap: She decided spontaneously after watching a documentary; nobody forced or asked her.',
          bn: 'ভুল কারণের ফাঁদ: একটি ডকুমেন্টারি দেখার পর তিনি নিজেই স্বতঃস্ফূর্তভাবে সিদ্ধান্ত নিয়েছিলেন; কেউ তাঁকে বলেনি বা বাধ্য করেনি।'
        },
        xrayEn: 'Started voluntarily after watching a documentary—not requested by a boss.',
        xrayBn: 'ডকুমেন্টারি দেখে নিজেই উদ্যোগ নিয়েছিলেন, বসের কথায় নয়। তাই উত্তর Falsch।'
      },
      {
        id: 'b1-l4-q2',
        prompt: {
          en: '2. Im herkömmlichen Supermarkt war es für Nina schwer, Lebensmittel ohne Plastik zu bekommen. (In a regular supermarket, it was hard for Nina to get food without plastic.)',
          bn: '২. সাধারণ সুপারমার্কেটে প্লাস্টিক ছাড়া খাবার পাওয়া নিনার জন্য কঠিন ছিল।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'herkömmlichen Supermarkt / schwer ohne Plastik',
        synonym: 'herkömmlichen Supermarkt ↔ normalen Supermarkt; schwer ↔ schwierig',
        evidence: 'Schon beim ersten Einkauf im normalen Supermarkt merkte ich, wie schwierig dieses Vorhaben ist. Selbst Gurken, Tomaten und Äpfel waren oft in dünner Plastikfolie eingepackt.',
        evidenceSnippet: 'Schon beim ersten Einkauf im normalen Supermarkt merkte ich, wie schwierig dieses Vorhaben ist. Selbst Gurken, Tomaten und Äpfel waren oft in dünner Plastikfolie eingepackt.',
        distractorTrap: {
          en: 'Synonym Match: "herkömmlich" (conventional) = "normal".',
          bn: 'সমার্থক মিল: "herkömmlich" (প্রচলিত) মানেই "normal" (সাধারণ)।'
        },
        xrayEn: 'Even vegetables and fruit were wrapped in plastic film, forcing her to switch shops.',
        xrayBn: 'শসা, টমেটো, আপেলও প্লাস্টিকে মোড়ানো থাকায় সাধারণ সুপারমার্কেটে কেনাকাটা কঠিন ছিল।'
      },
      {
        id: 'b1-l4-q3',
        prompt: {
          en: '3. Nina brachte eigene Taschen aus Stoff und Gläser zum Einkaufen mit. (Nina brought her own cloth bags and glass jars for shopping.)',
          bn: '৩. কেনাকাটার জন্য নিনা বাসা থেকে নিজের কাপড়ের ব্যাগ ও কাচের বয়াম নিয়ে যেতেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'Taschen aus Stoff und Gläser',
        synonym: 'Taschen aus Stoff ↔ selbst genähte Stoffbeutel; Gläser ↔ saubere Schraubgläser',
        evidence: 'Für Brot, Reis und frisches Gemüse nahm ich immer selbst genähte Stoffbeutel und saubere Schraubgläser von zu Hause mit.',
        evidenceSnippet: 'Für Brot, Reis und frisches Gemüse nahm ich immer selbst genähte Stoffbeutel und saubere Schraubgläser von zu Hause mit.',
        distractorTrap: {
          en: 'Verify "Stoffbeutel" (cloth bags) and "Schraubgläser" (screw-top jars)—exact match.',
          bn: '"Stoffbeutel" (কাপড়ের ব্যাগ) এবং "Schraubgläser" (কাচের বয়াম) সরাসরি মিলে গেছে।'
        },
        xrayEn: 'She brought homemade cloth bags and clean jars from home.',
        xrayBn: 'তিনি বাসা থেকে কাপড়ের ব্যাগ ও পরিষ্কার কাচের জার নিয়ে যেতেন -> Richtig।'
      },
      {
        id: 'b1-l4-q4',
        prompt: {
          en: '4. Durch den Verzicht auf Verpackungen gab Nina am Ende des Monats deutlich weniger Geld für Essen aus. (By avoiding packaging, Nina spent significantly less money on food at the end of the month.)',
          bn: '৪. প্যাকেজিং বর্জন করায় মাসের শেষে খাবারের পেছনে নিনার অনেক কম টাকা খরচ হয়েছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'deutlich weniger Geld',
        synonym: 'weniger Geld (antonym) ↔ Ausgaben ... stiegen ... um rund zwanzig Prozent',
        evidence: 'Meine Ausgaben für Lebensmittel stiegen in diesen vier Wochen um rund zwanzig Prozent, weil lose Bio-Produkte im Fachgeschäft teurer sind als verpackte Ware vom Discounter.',
        evidenceSnippet: 'Meine Ausgaben für Lebensmittel stiegen in diesen vier Wochen um rund zwanzig Prozent, weil lose Bio-Produkte im Fachgeschäft teurer sind als verpackte Ware vom Discounter.',
        distractorTrap: {
          en: 'Number/Direction Trap: Her expenses ROSE ("stiegen") by ~20%, even though she wasted less food!',
          bn: 'বিপরীত দিকের ফাঁদ: খাবার কম নষ্ট হলেও তাঁর বাজার খরচ প্রায় ২০% বেড়ে গিয়েছিল ("stiegen")!'
        },
        xrayEn: 'Spending rose by 20% because unpackaged organic items cost more than discounter goods.',
        xrayBn: 'প্যাকেটবিহীন অর্গানিক পণ্যের দাম বেশি হওয়ায় তাঁর খরচ ২০% বেড়েছিল, কমেনি।'
      },
      {
        id: 'b1-l4-q5',
        prompt: {
          en: '5. Keine von Ninas Freundinnen interessierte sich für diese umweltfreundliche Aktion. (None of Nina’s friends were interested in this eco-friendly campaign.)',
          bn: '৫. নিনার কোনো বন্ধুই তাঁর এই পরিবেশবান্ধব উদ্যোগে আগ্রহ দেখাননি।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        keyword: 'Keine von Ninas Freundinnen',
        synonym: 'Keine (antonym) ↔ Zwei meiner engsten Freundinnen waren so begeistert ... mitgemacht',
        evidence: 'Zwei meiner engsten Freundinnen waren so begeistert von meinen Fotos, dass sie die letzten beiden Wochen spontan mitgemacht haben.',
        evidenceSnippet: 'Zwei meiner engsten Freundinnen waren so begeistert von meinen Fotos, dass sie die letzten beiden Wochen spontan mitgemacht haben.',
        distractorTrap: {
          en: 'Extreme Word Trap: "Keine" (none) is contradicted by "Zwei meiner engsten Freundinnen ... mitgemacht haben".',
          bn: 'চরম শব্দের ফাঁদ: প্রশ্নে "কেউ না" (Keine) বলা হয়েছে, কিন্তু বাস্তবে তাঁর দুই ঘনিষ্ঠ বান্ধবী উৎসাহিত হয়ে যোগ দিয়েছিলেন।'
        },
        xrayEn: 'Two close friends were thrilled and joined for the last two weeks.',
        xrayBn: 'তাঁর দুই ঘনিষ্ঠ বান্ধবী শেষ দুই সপ্তাহে স্বতঃস্ফূর্তভাবে অংশ নিয়েছিলেন।'
      },
      {
        id: 'b1-l4-q6',
        prompt: {
          en: '6. Nina will auch nach dem Test im Alltag weiterhin Müll vermeiden, ohne dabei zu streng mit sich zu sein. (Even after the test, Nina wants to keep avoiding waste without being too strict with herself.)',
          bn: '৬. পরীক্ষার পরও নিনা দৈনন্দিন জীবনে বর্জ্য কমানোর চেষ্টা চালিয়ে যেতে চান, তবে নিজের প্রতি অতিরিক্ত কঠোর না হয়ে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        keyword: 'weiterhin Müll vermeiden / ohne zu streng',
        synonym: 'ohne zu streng ↔ nicht über jeden einzelnen Joghurtbecher ärgern; weiterhin ↔ behalte ich ... dauerhaft bei',
        evidence: 'Ich werde mich künftig nicht über jeden einzelnen Joghurtbecher ärgern, aber meine Stoffbeutel und Glasflaschen behalte ich auf jeden Fall dauerhaft bei.',
        evidenceSnippet: 'Ich werde mich künftig nicht über jeden einzelnen Joghurtbecher ärgern, aber meine Stoffbeutel und Glasflaschen behalte ich auf jeden Fall dauerhaft bei.',
        distractorTrap: {
          en: 'Balanced Conclusion: She drops perfectionism ("nicht über jeden Joghurtbecher ärgern") while keeping cloth bags and glass bottles permanently.',
          bn: 'ভারসাম্যপূর্ণ উপসংহার: প্রতিটি দইয়ের কাপ নিয়ে দুশ্চিন্তা না করেও তিনি কাপড়ের ব্যাগ ও কাচের বোতল স্থায়ীভাবে ব্যবহার করবেন।'
        },
        xrayEn: 'Realistic continuation without perfectionist stress = Richtig.',
        xrayBn: 'অতিরিক্ত চাপ না নিয়ে পরিবেশবান্ধব অভ্যাসগুলো বজায় রাখতে চান -> Richtig।'
      }
    ],
    glossary: {
      einwegplastik: {
        word: 'Einwegplastik',
        meaningEn: 'single-use plastic',
        meaningBn: 'একবার ব্যবহারযোগ্য প্লাস্টিক',
        article: 'das'
      },
      entschluss: {
        word: 'Entschluss',
        meaningEn: 'decision / resolution',
        meaningBn: 'সিদ্ধান্ত / সংকল্প',
        article: 'der',
        pluralOrForms: 'die Entschlüsse'
      },
      vorhaben: {
        word: 'Vorhaben',
        meaningEn: 'plan / project / undertaking',
        meaningBn: 'পরিকল্পনা / উদ্যোগ',
        article: 'das',
        pluralOrForms: 'die Vorhaben'
      },
      einkaufsgewohnheiten: {
        word: 'Einkaufsgewohnheiten',
        meaningEn: 'shopping habits',
        meaningBn: 'কেনাকাটার অভ্যাস',
        pluralOrForms: 'die Einkaufsgewohnheit (Sg.)'
      },
      schraubgläser: {
        word: 'Schraubgläser',
        meaningEn: 'screw-top glass jars',
        meaningBn: 'ঢাকনাওয়ালা কাচের বয়াম',
        pluralOrForms: 'das Schraubglas (Sg.)'
      },
      behälter: {
        word: 'Behälter',
        meaningEn: 'container / receptacle',
        meaningBn: 'পাত্র / কৌটা',
        article: 'der',
        pluralOrForms: 'die Behälter'
      },
      discounter: {
        word: 'Discounter',
        meaningEn: 'discount supermarket',
        meaningBn: 'সস্তা পণ্যের সুপারমার্কেট',
        article: 'der',
        pluralOrForms: 'die Discounter'
      },
      reinigungsmittel: {
        word: 'Reinigungsmittel',
        meaningEn: 'cleaning agents / detergents',
        meaningBn: 'পরিষ্কারক সামগ্রী',
        article: 'das',
        pluralOrForms: 'die Reinigungsmittel'
      },
      fazit: {
        word: 'Fazit',
        meaningEn: 'conclusion / takeaway',
        meaningBn: 'উপসংহার / সারসংক্ষেপ',
        article: 'das',
        pluralOrForms: 'die Fazits'
      }
    }
  },

  // =========================================================================
  // TEIL 2: Zwei Presseartikel — Fragen 7 bis 12
  // =========================================================================
  {
    id: 'b1-l4-teil2',
    part: 2,
    level: 'B1',
    title: 'B1 Lektion 04 · Teil 2: Pfandsystem & Repair-Cafés (Text A & Text B)',
    titleBn: 'B1 লেসন ০৪ · অংশ ২: বোতল রিটার্ন সিস্টেম ও রিপেয়ার-ক্যাফে (Text A ও Text B)',
    instruction: {
      en: 'Teil 2: Read the two press articles (Text A and Text B) and choose the correct answer (a, b, or c) for questions 7–12.',
      bn: 'Teil 2: সংবাদপত্রের দুটি নিবন্ধ (Text A এবং Text B) পড়ুন এবং ৭ থেকে ১২ নম্বর প্রশ্নের সঠিক উত্তর (a, b অথবা c) বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 2 Trick: Pay close attention to technical distinctions (e.g., Einweg vs. Mehrweg) and hidden motivations (saving resources AND community building in Text B).',
      bn: 'গ্যেটে B1 Teil 2 ট্রিক: টেকনিক্যাল পার্থক্যগুলো (যেমন Einweg বনাম Mehrweg) এবং লেখকের একাধিক উদ্দেশ্য (পরিবেশ রক্ষার পাশাপাশি সামাজিক যোগাযোগ) ভালোভাবে খেয়াল করুন।'
    },
    passage: `--- TEXT A: Das deutsche Pfandsystem – Kleine Münzen mit großer Wirkung ---
Wer in Deutschland eine Flasche Wasser oder Limonade kauft, bezahlt an der Kasse oft 8 bis 25 Cent extra. Dieses sogenannte Pfand bekommt man zurück, wenn man die leere Flasche später im Supermarkt in einen Rücknahmeautomaten steckt. Das System hat einen großen Erfolg: Rund 98 Prozent aller Pfandflaschen werden in Deutschland wieder zurückgebracht, sodass kaum Flaschen in Parks oder Wäldern landen.

Dabei unterscheidet man zwei Arten: Einwegflaschen (meist aus dünnem Plastik mit 25 Cent Pfand) werden im Automaten zerdrückt und anschließend zu neuem Plastik recycelt. Deutlich umweltfreundlicher sind jedoch Mehrwegflaschen aus Glas oder hartem Kunststoff. Sie werden in der Fabrik heiß ausgewaschen und bis zu fünfzig Mal erneut befüllt, bevor sie eingeschmolzen werden.

In vielen Großstädten hat sich rund um die Flaschen außerdem eine soziale Geste etabliert: Unter dem Motto „Pfand gehört daneben“ stellen viele Bürger leere Flaschen ordentlich neben öffentliche Mülleimer statt hinein. So können arme Menschen oder Sammler die Flaschen einsammeln, ohne im schmutzigen Abfall suchen zu müssen.

--- TEXT B: Repair-Cafés – Gemeinsam schrauben statt wegwerfen ---
Ein Toaster heizt nicht mehr, beim Fahrrad klemmt die Bremse oder das Kabel vom Staubsauger ist kaputt: Früher landeten solche Dinge oft sofort auf dem Müll, weil eine professionelle Reparatur manchmal teurer ist als ein Neukauf. Gegen diese Wegwerfgesellschaft kämpfen inzwischen über tausend sogenannte Repair-Cafés in ganz Deutschland.

In Gemeindehäusern oder Nachbarschaftszentren treffen sich dort regelmäßig ehrenamtliche Handwerker, Elektriker und Hobby-Bastler. Besucher bringen ihre defekten Alltagsgegenstände mit und reparieren sie – wenn möglich – gemeinsam mit den Profis bei einer Tasse Kaffee. Die Hilfe kostet nichts; lediglich Ersatzteile wie ein neues Kabel muss man selbst bezahlen, und freiwillige Spenden für Werkzeug sind willkommen.

Neben der Reduzierung von Elektroschrott verfolgen die Initiativen noch ein zweites Ziel: „Bei uns lernen die Menschen wieder, wie Technik funktioniert, und kommen mit ihren Nachbarn ins Gespräch“, erklärt Organisator Thomas Richter. Gerade ältere Alleinstehende schätzen diese herzliche Atmosphäre sehr.`,
    questions: [
      {
        id: 'b1-l4-q7',
        prompt: {
          en: '7. [Text A] Was wird durch das deutsche Pfandsystem vor allem erreicht?\na) Fast alle leeren Getränkeflaschen werden zurückgegeben und nicht in der Natur weggeworfen.\nb) Getränke in Plastikflaschen werden im Supermarkt deutlich günstiger verkauft.\nc) Alle Menschen dürfen kostenlos Wasser in den Supermärkten mitnehmen.\n(What does the German deposit system mainly achieve? a) Almost all bottles are returned rather than littered in nature. b) Plastic bottled drinks are cheaper. c) Everyone gets free water.)',
          bn: '৭. [Text A] জার্মান ফান্ড (Pfand) সিস্টেমের মাধ্যমে মূলত কী অর্জিত হয়?\na) প্রায় সব খালি পানীয়ের বোতল ফেরত আসে এবং প্রকৃতিতে ফেলা হয় না।\nb) সুপারমার্কেটে প্লাস্টিকের বোতলের পানীয় অনেক সস্তায় বিক্রি হয়।\nc) সবাই সুপারমার্কেট থেকে বিনামূল্যে পানি নিতে পারেন।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Pfandsystem / erreicht',
        synonym: 'Fast alle ↔ Rund 98 Prozent; nicht in der Natur weggeworfen ↔ kaum Flaschen in Parks oder Wäldern landen',
        evidence: 'Rund 98 Prozent aller Pfandflaschen werden in Deutschland wieder zurückgebracht, sodass kaum Flaschen in Parks oder Wäldern landen.',
        evidenceSnippet: 'Rund 98 Prozent aller Pfandflaschen werden in Deutschland wieder zurückgebracht, sodass kaum Flaschen in Parks oder Wäldern landen.',
        distractorTrap: {
          en: '98% return rate = "Fast alle" (almost all), and not ending up in parks/forests = not littered in nature.',
          bn: '৯৮% বোতল ফেরত আসা মানেই "প্রায় সব" (Fast alle) এবং পার্ক ও বনে না ফেলা।'
        },
        xrayEn: '98% return rate prevents littering in parks and forests -> (a).',
        xrayBn: '৯৮% বোতল ফেরত আসায় পার্ক বা বনে ময়লা জমে না -> (a)।'
      },
      {
        id: 'b1-l4-q8',
        prompt: {
          en: '8. [Text A] Was ist das Besondere an Mehrwegflaschen?\na) Sie werden nach einmaligem Gebrauch sofort im Automaten zerdrückt.\nb) Sie werden gereinigt und können viele Male wieder mit Getränken gefüllt werden.\nc) Man bekommt dafür ein höheres Pfand als für dünne Plastikflaschen.\n(What is special about reusable bottles? a) Crushed after one use. b) Cleaned and refilled many times. c) Higher deposit than thin plastic bottles.)',
          bn: '৮. [Text A] মেয়ারভেগ (Mehrweg) বোতলের বিশেষত্ব কী?\na) একবার ব্যবহারের পরই এগুলো অটোম্যাটে পিষে ফেলা হয়।\nb) এগুলো ধুয়ে-মুছে বহুবার নতুন করে পানীয় দিয়ে ভরা যায়।\nc) এগুলোর জন্য পাতলা প্লাস্টিকের বোতলের চেয়ে বেশি ফান্ড (Pfand) পাওয়া যায়।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'Besondere an Mehrwegflaschen',
        synonym: 'gereinigt ↔ heiß ausgewaschen; viele Male wieder gefüllt ↔ bis zu fünfzig Mal erneut befüllt',
        evidence: 'Deutlich umweltfreundlicher sind jedoch Mehrwegflaschen aus Glas oder hartem Kunststoff. Sie werden in der Fabrik heiß ausgewaschen und bis zu fünfzig Mal erneut befüllt, bevor sie eingeschmolzen werden.',
        evidenceSnippet: 'Sie werden in der Fabrik heiß ausgewaschen und bis zu fünfzig Mal erneut befüllt, bevor sie eingeschmolzen werden.',
        distractorTrap: {
          en: 'Trap in (a): Crushing in the machine applies to Einwegflaschen, NOT Mehrwegflaschen!',
          bn: 'ফাঁদ (a): মেশিনে পিষে ফেলা হয় Einweg বোতল, Mehrweg বোতল নয়!'
        },
        xrayEn: 'Washed hot and refilled up to 50 times = option (b).',
        xrayBn: 'গরম পানিতে ধুয়ে ৫০ বার পর্যন্ত পুনরায় ব্যবহার করা হয় -> (b)।'
      },
      {
        id: 'b1-l4-q9',
        prompt: {
          en: '9. [Text A] Was bedeutet die Idee „Pfand gehört daneben“?\na) Man legt leere Flaschen sichtbar neben den Abfalleimer, damit Ärmere sie leicht nehmen können.\nb) Kaputte Glasflaschen sollen neben den Rücknahmeautomaten im Laden abgestellt werden.\nc) Jeder Haushalt bekommt einen zweiten Mülleimer nur für alte Dosen.\n(What does "Pfand gehört daneben" mean? a) Place empty bottles next to trash bins so needy people can easily take them. b) Put broken glass by store machines. c) Every home gets a second bin.)',
          bn: '৯. [Text A] „Pfand gehört daneben“ উদ্যোগের অর্থ কী?\na) খালি বোতল ডাস্টবিনের পাশে রাখা, যাতে অভাবী মানুষেরা সহজে নিতে পারেন।\nb) ভাঙা কাচের বোতল দোকানের মেশিনের পাশে রেখে আসা।\nc) প্রতিটি বাসায় পুরনো ক্যানের জন্য দ্বিতীয় একটি ডাস্টবিন দেওয়া।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Pfand gehört daneben',
        synonym: 'Ärmere ↔ arme Menschen oder Sammler; Abfalleimer ↔ öffentliche Mülleimer',
        evidence: 'Unter dem Motto „Pfand gehört daneben“ stellen viele Bürger leere Flaschen ordentlich neben öffentliche Mülleimer statt hinein. So können arme Menschen oder Sammler die Flaschen einsammeln, ohne im schmutzigen Abfall suchen zu müssen.',
        evidenceSnippet: 'Unter dem Motto „Pfand gehört daneben“ stellen viele Bürger leere Flaschen ordentlich neben öffentliche Mülleimer statt hinein. So können arme Menschen oder Sammler die Flaschen einsammeln, ohne im schmutzigen Abfall suchen zu müssen.',
        distractorTrap: {
          en: 'Straightforward match: placing bottles NEXT to bins ("neben öffentliche Mülleimer") helps collectors avoid digging through dirty trash.',
          bn: 'ময়লার ঝুড়ির ভেতরে না ফেলে পাশে রাখলে সংগ্রহকারীরা নোংরা ঘাঁটা ছাড়াই বোতল নিতে পারেন -> (a)।'
        },
        xrayEn: 'Social gesture: placing bottles neatly beside public bins for collectors = (a).',
        xrayBn: 'ডাস্টবিনের পাশে বোতল রেখে অভাবীদের সাহায্য করার সামাজিক উদ্যোগ -> (a)।'
      },
      {
        id: 'b1-l4-q10',
        prompt: {
          en: '10. [Text B] Warum bringen viele Menschen ihre kaputten Geräte ins Repair-Café?\na) Sie wollen dort ihre alten Toaster gegen neue Modelle eintauschen.\nb) Sie möchten sie gemeinsam mit freiwilligen Helfern wieder funktionsfähig machen.\nc) Sie können dort sehr günstig defekte Haushaltsgeräte kaufen.\n(Why do people bring broken devices to a Repair Café? a) Trade for new models. b) Fix them together with volunteer helpers. c) Buy broken devices cheaply.)',
          bn: '১০. [Text B] কেন অনেক মানুষ তাঁদের নষ্ট যন্ত্রপাতি রিপেয়ার-ক্যাফেতে নিয়ে আসেন?\na) পুরনো টোস্টার বদলে নতুন মডেল নেওয়ার জন্য।\nb) স্বেচ্ছাসেবী সহায়তাকারীদের সাথে মিলে সেগুলো আবার সচল করার জন্য।\nc) খুব কম দামে নষ্ট গৃহস্থালি যন্ত্রপাতি কেনার জন্য।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'Repair-Café / warum',
        synonym: 'wieder funktionsfähig machen ↔ reparieren; freiwilligen Helfern ↔ ehrenamtliche Handwerker',
        evidence: 'Besucher bringen ihre defekten Alltagsgegenstände mit und reparieren sie – wenn möglich – gemeinsam mit den Profis bei einer Tasse Kaffee.',
        evidenceSnippet: 'Besucher bringen ihre defekten Alltagsgegenstände mit und reparieren sie – wenn möglich – gemeinsam mit den Profis bei einer Tasse Kaffee.',
        distractorTrap: {
          en: 'Watch the word "ehrenamtliche" (voluntary)—visitors repair items TOGETHER with volunteer experts rather than trading or buying.',
          bn: 'অতিথিরা স্বেচ্ছাসেবী পেশাদারদের সাথে মিলে নিজেরাই নষ্ট জিনিস মেরামত করেন—অদলবদল বা কেনার জন্য নয়।'
        },
        xrayEn: 'Repairing broken everyday objects together with volunteer experts = (b).',
        xrayBn: 'স্বেচ্ছাসেবীদের সাহায্যে নষ্ট জিনিস নিজেরাই মেরামত করা -> (b)।'
      },
      {
        id: 'b1-l4-q11',
        prompt: {
          en: '11. [Text B] Wie hoch sind die Kosten für einen Besuch im Repair-Café?\na) Man zahlt für die Arbeitszeit der Experten nichts, nur benötigte neue Teile muss man zahlen.\nb) Jede Reparatur kostet grundsätzlich einen festen Betrag von zehn Euro.\nc) Auch alle teuren Ersatzteile werden komplett vom Staat bezahlt.\n(What are the costs at a Repair Café? a) Help is free; only needed new parts must be paid for. b) Fixed 10 € fee. c) State pays for all spare parts.)',
          bn: '১১. [Text B] রিপেয়ার-ক্যাফেতে যাওয়ার খরচ কেমন?\na) বিশেষজ্ঞদের কাজের জন্য কোনো টাকা লাগে না, শুধু প্রয়োজনীয় নতুন পার্টসের দাম দিতে হয়।\nb) প্রতিটি মেরামতের জন্য নির্দিষ্ট ১০ ইউরো ফি দিতে হয়।\nc) দামি পার্টসের সব খরচও সরকার বহন করে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Kosten / Repair-Café',
        synonym: 'kostet nichts, nur neue Teile zahlen ↔ Die Hilfe kostet nichts; lediglich Ersatzteile ... muss man selbst bezahlen',
        evidence: 'Die Hilfe kostet nichts; lediglich Ersatzteile wie ein neues Kabel muss man selbst bezahlen, und freiwillige Spenden für Werkzeug sind willkommen.',
        evidenceSnippet: 'Die Hilfe kostet nichts; lediglich Ersatzteile wie ein neues Kabel muss man selbst bezahlen, und freiwillige Spenden für Werkzeug sind willkommen.',
        distractorTrap: {
          en: 'Notice "lediglich Ersatzteile" (only spare parts) must be paid by the visitor; labor/help is free.',
          bn: 'সাহায্য পুরোপুরি ফ্রি, শুধুমাত্র (lediglich) নতুন কোনো পার্টস লাগলে তার দাম নিজেকে দিতে হয়।'
        },
        xrayEn: 'Free volunteer labor; visitors only pay for replacement parts -> (a).',
        xrayBn: 'সাহায্য বিনামূল্যে পাওয়া যায়, কেবল নতুন পার্টসের দাম দিতে হয় -> (a)।'
      },
      {
        id: 'b1-l4-q12',
        prompt: {
          en: '12. [Text B] Was will Organisator Thomas Richter neben dem Umweltschutz erreichen?\na) Junge Menschen sollen dort eine bezahlte Ausbildungsstelle finden.\nb) Nachbarn sollen sich kennenlernen und technisches Wissen teilen.\nc) Alte Haushaltsgeräte sollen für ein technisches Museum gesammelt werden.\n(Besides environmental protection, what does Thomas Richter aim to achieve? a) Paid apprenticeships. b) Neighbors meet and share technical knowledge. c) Collect old devices for a museum.)',
          bn: '১২. [Text B] পরিবেশ রক্ষার পাশাপাশি আয়োজক থমাস রিখটার আর কী অর্জন করতে চান?\na) তরুণরা যেন সেখানে বেতনভুক্ত প্রশিক্ষণের সুযোগ পায়।\nb) প্রতিবেশীরা যেন একে অপরের সাথে পরিচিত হয় এবং প্রযুক্তিগত জ্ঞান ভাগ করে নেয়।\nc) একটি টেকনিক্যাল জাদুঘরের জন্য পুরনো যন্ত্রপাতি সংগ্রহ করা।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'zweites Ziel / Thomas Richter',
        synonym: 'Nachbarn kennenlernen ↔ mit ihren Nachbarn ins Gespräch kommen; technisches Wissen teilen ↔ lernen ... wie Technik funktioniert',
        evidence: 'Neben der Reduzierung von Elektroschrott verfolgen die Initiativen noch ein zweites Ziel: „Bei uns lernen die Menschen wieder, wie Technik funktioniert, und kommen mit ihren Nachbarn ins Gespräch“, erklärt Organisator Thomas Richter.',
        evidenceSnippet: 'Neben der Reduzierung von Elektroschrott verfolgen die Initiativen noch ein zweites Ziel: „Bei uns lernen die Menschen wieder, wie Technik funktioniert, und kommen mit ihren Nachbarn ins Gespräch“, erklärt Organisator Thomas Richter.',
        distractorTrap: {
          en: 'Options (a) and (c) invent apprenticeships and museums; the quote explicitly mentions technical learning and neighborly conversation.',
          bn: 'অপশন (a) ও (c) বানানো তথ্য; উদ্ধৃতিতে স্পষ্ট বলা আছে প্রযুক্তি শেখা ও প্রতিবেশীদের সাথে কথা বলার কথা।'
        },
        xrayEn: 'Second goal: learning how technology works + talking with neighbors = (b).',
        xrayBn: 'দ্বিতীয় লক্ষ্য: প্রযুক্তি শেখা ও প্রতিবেশীদের সাথে মেলামেশা -> (b)।'
      }
    ],
    glossary: {
      pfand: {
        word: 'Pfand',
        meaningEn: 'bottle deposit',
        meaningBn: 'বোতলের জামানত (রিফান্ডযোগ্য টাকা)',
        article: 'das',
        pluralOrForms: 'die Pfänder'
      },
      rücknahmeautomaten: {
        word: 'Rücknahmeautomaten',
        meaningEn: 'reverse vending / bottle return machines',
        meaningBn: 'বোতল ফেরত নেওয়ার মেশিন',
        pluralOrForms: 'der Rücknahmeautomat (Sg.)'
      },
      zerdrückt: {
        word: 'zerdrückt',
        meaningEn: 'crushed / flattened',
        meaningBn: 'পিষে / চ্যাপ্টা করে ফেলা',
        pluralOrForms: 'zerdrückt, zerdrückte, hat zerdrückt'
      },
      mehrwegflaschen: {
        word: 'Mehrwegflaschen',
        meaningEn: 'reusable / returnable bottles',
        meaningBn: 'পুনর্ব্যবহারযোগ্য বোতল',
        pluralOrForms: 'die Mehrwegflasche (Sg.)'
      },
      eingeschmolzen: {
        word: 'eingeschmolzen',
        meaningEn: 'melted down',
        meaningBn: 'গলিয়ে ফেলা',
        pluralOrForms: 'schmilzt ein, schmolz ein, hat eingeschmolzen'
      },
      wegwerfgesellschaft: {
        word: 'Wegwerfgesellschaft',
        meaningEn: 'throwaway society',
        meaningBn: 'অপচয়কারী / ফেলে-দেওয়া সমাজ',
        article: 'die',
        pluralOrForms: 'die Wegwerfgesellschaften'
      },
      ehrenamtliche: {
        word: 'ehrenamtliche',
        meaningEn: 'voluntary / unpaid',
        meaningBn: 'স্বেচ্ছাসেবী',
        pluralOrForms: 'ehrenamtlich (Grundform)'
      },
      ersatzteile: {
        word: 'Ersatzteile',
        meaningEn: 'spare parts',
        meaningBn: 'অতিরিক্ত যন্ত্রাংশ / পার্টস',
        pluralOrForms: 'das Ersatzteil (Sg.)'
      },
      elektroschrott: {
        word: 'Elektroschrott',
        meaningEn: 'electronic waste (e-waste)',
        meaningBn: 'ইলেকট্রনিক বর্জ্য (ই-বর্জ্য)',
        article: 'der'
      }
    }
  },

  // =========================================================================
  // TEIL 3: 7 Situationen & 10 Anzeigen — Fragen 13 bis 19
  // =========================================================================
  {
    id: 'b1-l4-teil3',
    part: 3,
    level: 'B1',
    title: 'B1 Lektion 04 · Teil 3: Nachhaltig leben & Umweltschutz (Situationen 13–19 & Anzeigen a–j)',
    titleBn: 'B1 লেসন ০৪ · অংশ ৩: পরিবেশবান্ধব জীবনযাপন ও সহায়তা (১৩–১৯ ও বিজ্ঞাপন a–j)',
    instruction: {
      en: 'Teil 3: Read situations 13–19 and advertisements a–j. Choose the matching ad letter (a–j), or "0" if no advertisement fits.',
      bn: 'Teil 3: ১৩ থেকে ১৯ নম্বর পরিস্থিতি এবং a থেকে j বিজ্ঞাপনগুলো পড়ুন। সঠিক বিজ্ঞাপনের অক্ষর (a–j) অথবা কোনোটি না মিললে "0" বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 3 Trick: Watch out for combined criteria like "vegan + café + Frankfurt"! An organic zero-waste shop in Frankfurt without a café or a bakery in Berlin does NOT satisfy all conditions.',
      bn: 'গ্যেটে B1 Teil 3 ট্রিক: একাধিক শর্ত থাকলে (যেমন: ভেগান + ক্যাফে + ফ্রাঙ্কফুর্ট শহর) প্রতিটি শর্ত মিলিয়ে দেখুন! ক্যাফে ছাড়া দোকান বা অন্য শহরের বেকারি মিলবে না।'
    },
    passage: `--- ANZEIGEN (a bis j) ---

[a] Unverpackt-Laden „Korn & Glas“ in Frankfurt
Kaufen Sie Getreide, Nüsse, Nudeln und Gewürze komplett ohne Plastikverpackung in mitgebrachten Gläsern ein. Großes Bio-Sortiment! (Reines Lebensmittelgeschäft ohne Sitzplätze oder Cafébetrieb.)

[b] Aktion „Sauberer Stadtwald“ – Gemeinsam anpacken!
Am kommenden Sonntag (10:00–14:00 Uhr) wollen wir gemeinsam den Wald rund um den Silbersee von Plastikmüll und alten Flaschen befreien. Freiwillige Helferinnen und Helfer sind herzlich willkommen! Handschuhe und Greifzangen bringen wir mit.

[c] Kleiderkammer „Herzwerk“ – Kleidung spenden, Freude schenken
Sie räumen Ihren Schrank auf? Wir nehmen saubere, gut erhaltene Winterjacken, Pullover und Schuhe entgegen und geben sie direkt an bedürftige Menschen in unserer Stadt weiter.

[d] VHS-Vortrag: „Klimawandel und Gletscher in den Alpen“
Spannender Bildervortrag mit dem Klimaforscher Prof. Dr. Lang. Donnerstag, 19:30 Uhr, Eintritt: 8 Euro.

[e] Repair-Café Süd – Gemeinsam reparieren!
Ihre Kaffeemaschine, Ihr Radio oder der Föhn streikt? Kommen Sie am Samstagnachmittag (14:00–18:00 Uhr) vorbei! Unsere ehrenamtlichen Techniker zeigen Ihnen, wie Sie kleine Elektrogeräte selbst reparieren können.

[f] Verbraucherzentrale – Unabhängige Energieberatung für Hausbesitzer
Sie denken über eine Solaranlage auf Ihrem Dach oder eine neue Heizung nach? Unsere neutralen Experten beraten Sie individuell zu Technik, Kosten und staatlichen Fördermitteln – unabhängig von Herstellern!

[g] Stadtwerke Sperrmüll-Express – Alte Großgeräte abholen lassen
Sie haben einen kaputten Kühlschrank oder eine alte Waschmaschine? Wir holen schwere Elektro-Großgeräte gegen eine kleine Gebühr direkt aus Ihrer Wohnung ab und garantieren ein umweltgerechtes Recycling.

[h] Bio-Bäckerei „Mühlenbrot“ in Berlin-Mitte
Frisches Vollkornbrot und Brötchen aus regionalem Bio-Getreide – bei uns auf Wunsch auch im eigenen Stoffbeutel verpackt. (Keine Tische vor Ort.)

[i] GrünReisen – Nachhaltiger Urlaub in Europa
Ihr Spezialist für umweltfreundliches Reisen! Wir buchen für Sie komplette Zugreisen inklusive zertifizierter Öko-Hotels in Italien, Österreich, Frankreich und der Schweiz.

[j] Großer Fahrrad-Flohmarkt am Rathausplatz
Am Samstag von 9:00 bis 13:00 Uhr können Sie gebrauchte Fahrräder und Kinderanhänger günstig kaufen oder Ihr eigenes altes Rad verkaufen.`,
    questions: [
      {
        id: 'b1-l4-q13',
        prompt: {
          en: '13. Lena hat ihren Kleiderschrank aussortiert und möchte ihre gut erhaltene Winterkleidung nicht wegwerfen, sondern an Menschen mit wenig Geld verschenken. (Lena sorted her wardrobe and wants to donate good-condition winter clothes to people in need.)',
          bn: '১৩. লেনা তাঁর আলমারি গুছিয়ে ভালো অবস্থায় থাকা শীতের পোশাকগুলো না ফেলে দিয়ে অসহায় মানুষদের দান করতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'c',
        keyword: 'Winterkleidung / verschenken / Menschen mit wenig Geld',
        synonym: 'verschenken ↔ spenden; Menschen mit wenig Geld ↔ bedürftige Menschen',
        evidence: 'Wir nehmen saubere, gut erhaltene Winterjacken, Pullover und Schuhe entgegen und geben sie direkt an bedürftige Menschen in unserer Stadt weiter.',
        evidenceSnippet: 'Wir nehmen saubere, gut erhaltene Winterjacken, Pullover und Schuhe entgegen und geben sie direkt an bedürftige Menschen in unserer Stadt weiter.',
        distractorTrap: {
          en: 'Ad [j] is for selling/buying bikes, whereas [c] collects winter clothes for people in need.',
          bn: 'বিজ্ঞাপন [j] হলো সাইকেলের বাজার, আর [c]-তে অসহায়দের জন্য শীতের পোশাক সংগ্রহ করা হয়।'
        },
        xrayEn: 'Donating good winter clothes to needy people = Ad [c].',
        xrayBn: 'ভালো শীতের পোশাক অভাবী মানুষদের দান করা -> [c]।'
      },
      {
        id: 'b1-l4-q14',
        prompt: {
          en: '14. Herr Weber möchte auf dem Dach seines Einfamilienhauses eine Solaranlage installieren lassen und sucht dafür eine neutrale Beratung. (Mr. Weber wants to install solar panels on his house roof and seeks neutral advice.)',
          bn: '১৪. জনাব ভেবার তাঁর একক পরিবারের বাড়ির ছাদে সোলার প্যানেল বসাতে চান এবং এজন্য একটি নিরপেক্ষ পরামর্শ খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'f',
        keyword: 'Dach / Solaranlage / neutrale Beratung',
        synonym: 'neutrale Beratung ↔ Unabhängige Energieberatung / unsere neutralen Experten',
        evidence: 'Sie denken über eine Solaranlage auf Ihrem Dach oder eine neue Heizung nach? Unsere neutralen Experten beraten Sie individuell zu Technik, Kosten und staatlichen Fördermitteln – unabhängig von Herstellern!',
        evidenceSnippet: 'Sie denken über eine Solaranlage auf Ihrem Dach oder eine neue Heizung nach? Unsere neutralen Experten beraten Sie individuell zu Technik, Kosten und staatlichen Fördermitteln – unabhängig von Herstellern!',
        distractorTrap: {
          en: 'Notice "unabhängig von Herstellern" (independent of manufacturers) matches "neutrale Beratung".',
          bn: '"unabhängig von Herstellern" (কোম্পানি-নিরপেক্ষ) সরাসরি "neutrale Beratung"-এর সাথে মিলে যায়।'
        },
        xrayEn: 'Homeowner + rooftop solar + neutral consumer advice = Ad [f].',
        xrayBn: 'ছাদে সোলার প্যানেল ও নিরপেক্ষ পরামর্শ—সবই [f]-তে রয়েছে।'
      },
      {
        id: 'b1-l4-q15',
        prompt: {
          en: '15. Maja sucht in Frankfurt ein gemütliches Café, das ausschließlich vegane Kuchen anbietet und eigene Mehrwegbecher der Gäste akzeptiert. (Maja seeks a cozy café in Frankfurt offering only vegan cakes and accepting customers’ reusable cups.)',
          bn: '১৫. মায়া ফ্রাঙ্কফুর্টে এমন একটি আরামদায়ক ক্যাফে খুঁজছেন যেখানে শুধুমাত্র ভেগান কেক পাওয়া যায় এবং অতিথিদের নিজস্ব কাপ নেওয়া হয়।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: '0',
        keyword: 'Frankfurt / gemütliches Café / vegane Kuchen / Mehrwegbecher',
        synonym: 'Café (excluded) ↔ Reines Lebensmittelgeschäft ohne Sitzplätze oder Cafébetrieb',
        evidence: 'Reines Lebensmittelgeschäft ohne Sitzplätze oder Cafébetrieb.',
        evidenceSnippet: 'Reines Lebensmittelgeschäft ohne Sitzplätze oder Cafébetrieb.',
        distractorTrap: {
          en: 'Classic "0" Trap: Ad [a] is in Frankfurt and zero-waste, and [h] is an organic bakery—but [a] explicitly has NO café/seating ("ohne Sitzplätze oder Cafébetrieb") and [h] is in Berlin with no tables or vegan cake mention!',
          bn: 'ক্লাসিক "0" ফাঁদ: [a] ফ্রাঙ্কফুর্টে প্লাস্টিকমুক্ত দোকান হলেও লেখা আছে "ohne Sitzplätze oder Cafébetrieb" (বসার জায়গা বা ক্যাফে নেই)! আর [h] বার্লিনে। তাই উত্তর "0"!'
        },
        xrayEn: 'No ad offers a vegan café in Frankfurt -> 0.',
        xrayBn: 'ফ্রাঙ্কফুর্টে ভেগান ক্যাফের কোনো বিজ্ঞাপন না থাকায় সঠিক উত্তর "0"।'
      },
      {
        id: 'b1-l4-q16',
        prompt: {
          en: '16. Pauls Kaffeemaschine ist kaputt und er möchte sie am Samstagnachmittag unter Anleitung selbst reparieren, anstatt ein neues Gerät zu kaufen. (Paul’s coffee machine is broken and he wants to fix it himself with guidance on Saturday afternoon.)',
          bn: '১৬. পলের কফি মেশিন নষ্ট হয়ে গেছে এবং তিনি নতুন না কিনে শনিবার বিকেলে বিশেষজ্ঞের নির্দেশনায় নিজেই তা মেরামত করতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'e',
        keyword: 'Kaffeemaschine / Samstagnachmittag / selbst reparieren',
        synonym: 'unter Anleitung selbst reparieren ↔ Unsere ehrenamtlichen Techniker zeigen Ihnen, wie Sie ... selbst reparieren können',
        evidence: 'Ihre Kaffeemaschine, Ihr Radio oder der Föhn streikt? Kommen Sie am Samstagnachmittag (14:00–18:00 Uhr) vorbei! Unsere ehrenamtlichen Techniker zeigen Ihnen, wie Sie kleine Elektrogeräte selbst reparieren können.',
        evidenceSnippet: 'Ihre Kaffeemaschine, Ihr Radio oder der Föhn streikt? Kommen Sie am Samstagnachmittag (14:00–18:00 Uhr) vorbei! Unsere ehrenamtlichen Techniker zeigen Ihnen, wie Sie kleine Elektrogeräte selbst reparieren können.',
        distractorTrap: {
          en: 'Do not confuse small appliance self-repair ([e]) with large appliance pickup/disposal ([g]).',
          bn: 'ছোট যন্ত্র নিজে মেরামত করা ([e])-কে বড় যন্ত্র ফেলে দেওয়ার সার্ভিস ([g])-এর সাথে গুলিয়ে ফেলবেন না।'
        },
        xrayEn: 'Coffee machine + Saturday afternoon + guided DIY repair = Ad [e].',
        xrayBn: 'কফি মেশিন, শনিবার বিকেল ও নিজে মেরামতের নির্দেশনা -> [e]।'
      },
      {
        id: 'b1-l4-q17',
        prompt: {
          en: '17. Sarah möchte am Sonntag freiwillig mit anderen Menschen den Wald in ihrer Nähe von Plastikmüll säubern. (Sarah wants to volunteer on Sunday with others to clean plastic trash from a nearby forest.)',
          bn: '১৭. সারাহ রবিবারে স্বেচ্ছায় অন্যদের সাথে মিলে কাছাকাছি বন থেকে প্লাস্টিক বর্জ্য পরিষ্কার করতে চান।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'b',
        keyword: 'Sonntag / freiwillig / Wald / Plastikmüll säubern',
        synonym: 'säubern ↔ von Plastikmüll ... befreien; freiwillig ↔ Freiwillige Helferinnen und Helfer',
        evidence: 'Am kommenden Sonntag (10:00–14:00 Uhr) wollen wir gemeinsam den Wald rund um den Silbersee von Plastikmüll und alten Flaschen befreien. Freiwillige Helferinnen und Helfer sind herzlich willkommen!',
        evidenceSnippet: 'Am kommenden Sonntag (10:00–14:00 Uhr) wollen wir gemeinsam den Wald rund um den Silbersee von Plastikmüll und alten Flaschen befreien. Freiwillige Helferinnen und Helfer sind herzlich willkommen!',
        distractorTrap: {
          en: 'Verify the day (Sunday) and activity (cleaning plastic trash in the forest)—both match [b].',
          bn: 'বার (রবিবার) ও কাজ (বনে প্লাস্টিক পরিষ্কার)—উভয়ই [b]-তে হুবহু মিলেছে।'
        },
        xrayEn: 'Sunday forest cleanup with volunteers = Ad [b].',
        xrayBn: 'রবিবারে স্বেচ্ছাসেবীদের সাথে বনে প্লাস্টিক পরিষ্কার অভিযান -> [b]।'
      },
      {
        id: 'b1-l4-q18',
        prompt: {
          en: '18. Das Ehepaar Klein möchte im Sommer nachhaltig Urlaub machen und sucht ein Angebot mit Zugfahrt und umweltfreundlichem Hotel in Europa. (The Kleins want a sustainable summer trip with train travel and an eco-friendly hotel in Europe.)',
          bn: '১৮. ক্লাইন দম্পতি গ্রীষ্মে পরিবেশবান্ধব ভ্রমণ করতে চান এবং ইউরোপের ভেতরে ট্রেন যাত্রাসহ ইকো-হোটেলের প্যাকেজ খুঁজছেন।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'i',
        keyword: 'nachhaltig Urlaub / Zugfahrt / umweltfreundliches Hotel / Europa',
        synonym: 'Zugfahrt ↔ Zugreisen; umweltfreundliches Hotel ↔ zertifizierte Öko-Hotels',
        evidence: 'Ihr Spezialist für umweltfreundliches Reisen! Wir buchen für Sie komplette Zugreisen inklusive zertifizierter Öko-Hotels in Italien, Österreich, Frankreich und der Schweiz.',
        evidenceSnippet: 'Ihr Spezialist für umweltfreundliches Reisen! Wir buchen für Sie komplette Zugreisen inklusive zertifizierter Öko-Hotels in Italien, Österreich, Frankreich und der Schweiz.',
        distractorTrap: {
          en: 'Ad [d] is a lecture about the Alps, not a travel booking service; [i] books sustainable train + eco-hotel packages.',
          bn: 'বিজ্ঞাপন [d] একটি বক্তৃতার অনুষ্ঠান, ভ্রমণ বুকিং নয়; ট্রেন ও ইকো-হোটেলের প্যাকেজ আছে [i]-তে।'
        },
        xrayEn: 'Eco-travel + train packages + certified eco-hotels in Europe = Ad [i].',
        xrayBn: 'ইউরোপে ট্রেন ও সার্টিফায়েড ইকো-হোটেলের পরিবেশবান্ধব ভ্রমণ প্যাকেজ -> [i]।'
      },
      {
        id: 'b1-l4-q19',
        prompt: {
          en: '19. Tarek hat einen defekten alten Kühlschrank und sucht einen Dienst, der das Gerät direkt aus seiner Wohnung abholt und richtig entsorgt. (Tarek has a broken old fridge and needs a service to pick it up from his flat and dispose of it properly.)',
          bn: '১৯. তারেকের একটি পুরনো নষ্ট ফ্রিজ আছে এবং তিনি এমন একটি সার্ভিস খুঁজছেন যারা বাসা থেকে ভারী ফ্রিজটি নিয়ে গিয়ে পরিবেশসম্মতভাবে রিসাইকেল করবে।'
        },
        choices: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', '0'],
        answer: 'g',
        keyword: 'defekten Kühlschrank / aus Wohnung abholt / entsorgt',
        synonym: 'entsorgt ↔ umweltgerechtes Recycling; defekt ↔ kaputten Kühlschrank',
        evidence: 'Sie haben einen kaputten Kühlschrank oder eine alte Waschmaschine? Wir holen schwere Elektro-Großgeräte gegen eine kleine Gebühr direkt aus Ihrer Wohnung ab und garantieren ein umweltgerechtes Recycling.',
        evidenceSnippet: 'Sie haben einen kaputten Kühlschrank oder eine alte Waschmaschine? Wir holen schwere Elektro-Großgeräte gegen eine kleine Gebühr direkt aus Ihrer Wohnung ab und garantieren ein umweltgerechtes Recycling.',
        distractorTrap: {
          en: 'Ad [e] repairs *small* devices if you bring them in; Tarek wants pickup and recycling for a *broken fridge* -> [g].',
          bn: 'বিজ্ঞাপন [e] ছোট যন্ত্র মেরামত করে; কিন্তু তারেক নষ্ট ফ্রিজ বাসা থেকে নিয়ে গিয়ে রিসাইকেল করাতে চান -> [g]।'
        },
        xrayEn: 'Broken refrigerator + apartment pickup + eco-friendly recycling = Ad [g].',
        xrayBn: 'বাসা থেকে নষ্ট ফ্রিজ সংগ্রহ ও পরিবেশসম্মত রিসাইক্লিং -> [g]।'
      }
    ],
    glossary: {
      sortiment: {
        word: 'Bio-Sortiment',
        meaningEn: 'organic product range / assortment',
        meaningBn: 'অর্গানিক পণ্যের সমাহার',
        article: 'das',
        pluralOrForms: 'die Bio-Sortimente'
      },
      greifzangen: {
        word: 'Greifzangen',
        meaningEn: 'trash grabbers / litter pickers',
        meaningBn: 'ময়লা তোলার চিমটা',
        pluralOrForms: 'die Greifzange (Sg.)'
      },
      bedürftige: {
        word: 'bedürftige',
        meaningEn: 'needy / underprivileged',
        meaningBn: 'অভাবী / দরিদ্র',
        pluralOrForms: 'bedürftig (Grundform)'
      },
      streikt: {
        word: 'streikt',
        meaningEn: 'stops working / breaks down (coll.)',
        meaningBn: 'কাজ করা বন্ধ করে দিয়েছে / নষ্ট হয়েছে',
        pluralOrForms: 'streikt, streikte, hat gestreikt'
      },
      fördermitteln: {
        word: 'Fördermitteln',
        meaningEn: 'subsidies / financial grants (Dat. Pl.)',
        meaningBn: 'সরকারি ভর্তুকি / অনুদান',
        pluralOrForms: 'das Fördermittel (Sg.)'
      },
      sperrmüll: {
        word: 'Sperrmüll-Express',
        meaningEn: 'bulky waste collection service',
        meaningBn: 'বড় ও ভারী বর্জ্য সংগ্রহ সেবা',
        article: 'der'
      },
      gebühr: {
        word: 'Gebühr',
        meaningEn: 'fee / charge',
        meaningBn: 'ফি / মাসুল',
        article: 'die',
        pluralOrForms: 'die Gebühren'
      },
      vollkornbrot: {
        word: 'Vollkornbrot',
        meaningEn: 'whole-grain bread',
        meaningBn: 'আস্ত গমের রুটি',
        article: 'das',
        pluralOrForms: 'die Vollkornbrote'
      },
      nachhaltiger: {
        word: 'Nachhaltiger',
        meaningEn: 'sustainable',
        meaningBn: 'টেকসই / পরিবেশবান্ধব',
        pluralOrForms: 'nachhaltig (Grundform)'
      }
    }
  },

  // =========================================================================
  // TEIL 4: 7 Leserbriefe (Meinungen) — Fragen 20 bis 26
  // =========================================================================
  {
    id: 'b1-l4-teil4',
    part: 4,
    level: 'B1',
    title: 'B1 Lektion 04 · Teil 4: Leserbriefe – „Sollten Einweg-Kaffeebecher verboten werden?“',
    titleBn: 'B1 লেসন ০৪ · অংশ ৪: পাঠকের মতামত – „একবার ব্যবহারযোগ্য কফির কাপ কি নিষিদ্ধ করা উচিত?“',
    instruction: {
      en: 'Teil 4: Read the 7 reader opinions (20–26) and decide whether each person supports a general ban on disposable coffee cups (Ja) or opposes it (Nein).',
      bn: 'Teil 4: ৭ জন পাঠকের মতামত (২০–২৬) পড়ুন এবং প্রতিটি পাঠক ডিসপোজেবল কফির কাপ নিষিদ্ধ করার পক্ষে (Ja) নাকি বিপক্ষে (Nein) তা নির্ধারণ করুন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 4 Trick: Everyone dislikes trash in the streets, but look at the specific measure: a **general ban** ("Verbot"). Those who prefer deposits, extra fees, or voluntary cups over a ban are answering "Nein"!',
      bn: 'গ্যেটে B1 Teil 4 ট্রিক: রাস্তার ময়লা সবাই অপছন্দ করে, কিন্তু মূল প্রশ্নটি হলো **সম্পূর্ণ নিষেধাজ্ঞা (Verbot)** থাকা উচিত কি না! কেউ যদি নিষিদ্ধ করার বদলে বাড়তি ফি বা ডিপোজিট সিস্টেমের কথা বলে, তবে সে মূল প্রস্তাবের বিপক্ষে (Nein)!'
    },
    passage: `Debatte der Woche: „Sollte es in Deutschland ein allgemeines Verbot für Einweg-Kaffeebecher geben?“

[20] Katrin, 26, Biologiestudentin:
In Deutschland landen jedes Jahr Milliarden von Pappbechern im Müll – und das oft nach nur zehn Minuten Benutzung. Viele Menschen greifen aus Bequemlichkeit immer noch zum Wegwerfbecher, obwohl es längst gute Alternativen gibt. Ohne ein klares gesetzliches Verbot wird sich an dieser Verschwendung leider nichts ändern. Ich bin absolut dafür!

[21] Holger, 49, Pendler:
Ich fahre jeden Morgen früh mit dem Zug zur Arbeit und kaufe mir manchmal spontan einen Kaffee am Bahnhof. Wenn ich den ganzen Tag unterwegs bin, möchte ich nicht ständig einen schmutzigen eigenen Becher in meiner Tasche herumtragen. Ein komplettes Verbot ist viel zu unpraktisch; ein Pfandsystem für Mehrwegbecher funktioniert viel besser.

[22] Miriam, 33, Stadtangestellte:
Seit Jahren versuchen Städte mit netten Appellen und kleinen Rabatten, die Müllberge in den Parks zu verringern – doch die Mülleimer quellen trotzdem über. Freiwillige Maßnahmen reichen einfach nicht aus. Ein Verbot von Einwegbechern ist längst fällig, um unsere Innenstädte sauber zu halten.

[23] Tobias, 41, Bäckermeister:
Verbote lösen keine Probleme, sondern ärgern nur die Kunden und verursachen Kontrollen. Sinnvoller wäre eine einfache Regel: Wer unbedingt einen Einwegbecher möchte, muss dafür eben einen Euro extra bezahlen. Dann greifen die meisten ganz freiwillig zum eigenen Becher, ohne dass der Staat alles verbietet.

[24] Svenja, 22, Umweltaktivistin:
Viele glauben irrtümlich, Pappbecher seien harmlos, weil sie aus Papier bestehen. Dabei sind fast alle innen mit Plastik beschichtet und lassen sich kaum recyceln. Jede einzelne Maßnahme gegen diese unnötige Umweltbelastung ist richtig – deshalb unterstütze ich ein Verbot voll und ganz.

[25] Dieter, 63, Kioskbesitzer:
In meinem kleinen Kiosk am Busbahnhof habe ich gar nicht den Platz und das Personal, um hunderte fremde Mehrwegbecher hygienisch sauber zu spülen. Außerdem verliere ich spontane Laufkundschaft, wenn ich keinen Kaffee zum Mitnehmen im Becher verkaufen darf. Ein allgemeines Verbot würde kleine Läden massiv schädigen.

[26] Anja, 38, Grafikerin:
Klar ist es am Anfang etwas ungewohnt, morgens an seinen wiederverwendbaren Becher zu denken. Aber wir können angesichts der Klimakrise nicht länger warten und auf die Einsicht jedes Einzelnen hoffen. Ein konsequentes Verbot ist genau das richtige Signal zur richtigen Zeit.`,
    questions: [
      {
        id: 'b1-l4-q20',
        prompt: {
          en: '20. Ist Katrin für ein Verbot von Einweg-Kaffeebechern? (Is Katrin in favor of banning disposable coffee cups?)',
          bn: '২০. ক্যাটরিন কি একবার ব্যবহারযোগ্য কফির কাপ নিষিদ্ধ করার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'gesetzliches Verbot / absolut dafür',
        synonym: 'Ja ↔ Ich bin absolut dafür!',
        evidence: 'Ohne ein klares gesetzliches Verbot wird sich an dieser Verschwendung leider nichts ändern. Ich bin absolut dafür!',
        evidenceSnippet: 'Ohne ein klares gesetzliches Verbot wird sich an dieser Verschwendung leider nichts ändern. Ich bin absolut dafür!',
        distractorTrap: {
          en: 'Unambiguous final statement: "Ich bin absolut dafür!".',
          bn: 'শেষ বাক্যে সরাসরি সমর্থন জানানো হয়েছে -> Ja।'
        },
        xrayEn: 'Sees a legal ban as the only way to stop waste -> Ja.',
        xrayBn: 'অপচয় বন্ধ করতে আইনি নিষেধাজ্ঞা ছাড়া উপায় নেই মনে করেন -> Ja।'
      },
      {
        id: 'b1-l4-q21',
        prompt: {
          en: '21. Ist Holger für ein Verbot von Einweg-Kaffeebechern? (Is Holger in favor of banning disposable coffee cups?)',
          bn: '২১. হলগার কি একবার ব্যবহারযোগ্য কফির কাপ নিষিদ্ধ করার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'komplettes Verbot / zu unpraktisch',
        synonym: 'Nein ↔ Ein komplettes Verbot ist viel zu unpraktisch',
        evidence: 'Ein komplettes Verbot ist viel zu unpraktisch; ein Pfandsystem für Mehrwegbecher funktioniert viel besser.',
        evidenceSnippet: 'Ein komplettes Verbot ist viel zu unpraktisch; ein Pfandsystem für Mehrwegbecher funktioniert viel besser.',
        distractorTrap: {
          en: 'He favors a deposit system ("Pfandsystem") INSTEAD of a total ban.',
          bn: 'তিনি নিষেধাজ্ঞার বদলে ফান্ড/ডিপোজিট সিস্টেমের (Pfandsystem) পক্ষপাতী—অর্থাৎ নিষেধাজ্ঞার বিপক্ষে (Nein)।'
        },
        xrayEn: 'Calls a total ban too impractical for commuters -> Nein.',
        xrayBn: 'সম্পূর্ণ নিষেধাজ্ঞাকে তিনি যাত্রীদের জন্য অবাস্তব মনে করেন -> Nein।'
      },
      {
        id: 'b1-l4-q22',
        prompt: {
          en: '22. Ist Miriam für ein Verbot von Einweg-Kaffeebechern? (Is Miriam in favor of banning disposable coffee cups?)',
          bn: '২২. মিরিয়াম কি একবার ব্যবহারযোগ্য কফির কাপ নিষিদ্ধ করার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'längst fällig / Freiwillige Maßnahmen reichen nicht',
        synonym: 'Ja ↔ Ein Verbot von Einwegbechern ist längst fällig',
        evidence: 'Ein Verbot von Einwegbechern ist längst fällig, um unsere Innenstädte sauber zu halten.',
        evidenceSnippet: 'Ein Verbot von Einwegbechern ist längst fällig, um unsere Innenstädte sauber zu halten.',
        distractorTrap: {
          en: 'Vocabulary Check: "längst fällig" = long overdue -> clear Ja.',
          bn: '"längst fällig" মানে অনেক আগেই প্রয়োজন ছিল -> স্পষ্ট Ja।'
        },
        xrayEn: 'Voluntary measures failed; a ban is long overdue -> Ja.',
        xrayBn: 'স্বেচ্ছামূলক উদ্যোগ ব্যর্থ হয়েছে এবং নিষেধাজ্ঞা অনেক আগেই দরকার ছিল -> Ja।'
      },
      {
        id: 'b1-l4-q23',
        prompt: {
          en: '23. Ist Tobias für ein Verbot von Einweg-Kaffeebechern? (Is Tobias in favor of banning disposable coffee cups?)',
          bn: '২৩. টোবিয়াস কি একবার ব্যবহারযোগ্য কফির কাপ নিষিদ্ধ করার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'Verbote lösen keine Probleme / ohne dass der Staat alles verbietet',
        synonym: 'Nein ↔ Verbote lösen keine Probleme / ohne dass der Staat alles verbietet',
        evidence: 'Verbote lösen keine Probleme, sondern ärgern nur die Kunden und verursachen Kontrollen.',
        evidenceSnippet: 'Verbote lösen keine Probleme, sondern ärgern nur die Kunden und verursachen Kontrollen.',
        distractorTrap: {
          en: 'He wants customers to use reusable cups via a 1-euro extra charge, NOT via a state ban.',
          bn: 'তিনি নিষেধাজ্ঞা নয়, বরং বাড়তি ১ ইউরো চার্জের মাধ্যমে মানুষকে নিরুৎসাহিত করার পক্ষে -> Nein।'
        },
        xrayEn: 'Explicitly rejects bans ("Verbote lösen keine Probleme") in favor of a surcharge -> Nein.',
        xrayBn: 'তিনি সরাসরি বলেছেন নিষেধাজ্ঞা সমস্যার সমাধান করে না -> Nein।'
      },
      {
        id: 'b1-l4-q24',
        prompt: {
          en: '24. Ist Svenja für ein Verbot von Einweg-Kaffeebechern? (Is Svenja in favor of banning disposable coffee cups?)',
          bn: '২৪. সভেনিয়া কি একবার ব্যবহারযোগ্য কফির কাপ নিষিদ্ধ করার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'unterstütze ein Verbot voll und ganz',
        synonym: 'Ja ↔ unterstütze ich ein Verbot voll und ganz',
        evidence: 'Jede einzelne Maßnahme gegen diese unnötige Umweltbelastung ist richtig – deshalb unterstütze ich ein Verbot voll und ganz.',
        evidenceSnippet: 'Jede einzelne Maßnahme gegen diese unnötige Umweltbelastung ist richtig – deshalb unterstütze ich ein Verbot voll und ganz.',
        distractorTrap: {
          en: 'Strong explicit support at the end of her letter.',
          bn: 'চিঠির শেষে তিনি পূর্ণ সমর্থন ("voll und ganz") জানিয়েছেন।'
        },
        xrayEn: 'Explains plastic coating on paper cups and fully supports a ban -> Ja.',
        xrayBn: 'কাগজের কাপেও প্লাস্টিকের স্তর থাকায় তিনি নিষেধাজ্ঞার পূর্ণ সমর্থক -> Ja।'
      },
      {
        id: 'b1-l4-q25',
        prompt: {
          en: '25. Ist Dieter für ein Verbot von Einweg-Kaffeebechern? (Is Dieter in favor of banning disposable coffee cups?)',
          bn: '২৫. ডিটার কি একবার ব্যবহারযোগ্য কফির কাপ নিষিদ্ধ করার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Nein',
        keyword: 'kleine Läden massiv schädigen',
        synonym: 'Nein ↔ Ein allgemeines Verbot würde kleine Läden massiv schädigen',
        evidence: 'Ein allgemeines Verbot würde kleine Läden massiv schädigen.',
        evidenceSnippet: 'Ein allgemeines Verbot würde kleine Läden massiv schädigen.',
        distractorTrap: {
          en: 'Clear opposition due to hygiene/space issues and loss of walk-in customers.',
          bn: 'জায়গা, কর্মী ও ক্রেতা হারানোর ঝুঁকির কারণে তিনি নিষেধাজ্ঞার বিপক্ষে -> Nein।'
        },
        xrayEn: 'Fears a general ban would heavily damage small shops and kiosks -> Nein.',
        xrayBn: 'সাধারণ নিষেধাজ্ঞায় ছোট দোকানগুলোর বড় ক্ষতি হবে বলে মনে করেন -> Nein।'
      },
      {
        id: 'b1-l4-q26',
        prompt: {
          en: '26. Ist Anja für ein Verbot von Einweg-Kaffeebechern? (Is Anja in favor of banning disposable coffee cups?)',
          bn: '২৬. আনিয়া কি একবার ব্যবহারযোগ্য কফির কাপ নিষিদ্ধ করার পক্ষে?'
        },
        choices: ['Ja', 'Nein'],
        answer: 'Ja',
        keyword: 'konsequentes Verbot / richtige Signal',
        synonym: 'Ja ↔ Ein konsequentes Verbot ist genau das richtige Signal zur richtigen Zeit',
        evidence: 'Ein konsequentes Verbot ist genau das richtige Signal zur richtigen Zeit.',
        evidenceSnippet: 'Ein konsequentes Verbot ist genau das richtige Signal zur richtigen Zeit.',
        distractorTrap: {
          en: 'Concession Trap: "Klar ist es am Anfang etwas ungewohnt" sounds hesitant, but "Aber" pivots to strong support for a strict ban.',
          bn: 'শুরুর দ্বিধার ফাঁদ: প্রথমে "শুরুতে একটু অভ্যস্ত হতে সময় লাগবে" বললেও "Aber" দিয়ে তিনি কঠোর নিষেধাজ্ঞাকেই সঠিক বলেছেন।'
        },
        xrayEn: 'Calls a strict ban the right signal at the right time -> Ja.',
        xrayBn: 'কঠোর নিষেধাজ্ঞাকে তিনি সঠিক সময়ের সঠিক পদক্ষেপ বলেছেন -> Ja।'
      }
    ],
    glossary: {
      bequemlichkeit: {
        word: 'Bequemlichkeit',
        meaningEn: 'convenience / laziness',
        meaningBn: 'আরামপ্রিয়তা / সুবিধাবাদিতা',
        article: 'die'
      },
      verschwendung: {
        word: 'Verschwendung',
        meaningEn: 'waste / squandering',
        meaningBn: 'অপচয়',
        article: 'die',
        pluralOrForms: 'die Verschwendungen'
      },
      pendler: {
        word: 'Pendler',
        meaningEn: 'commuter',
        meaningBn: 'নিয়মিত যাতায়াতকারী কর্মী',
        article: 'der',
        pluralOrForms: 'die Pendler'
      },
      unpraktisch: {
        word: 'unpraktisch',
        meaningEn: 'impractical / inconvenient',
        meaningBn: 'অবাস্তব / অসুবিধাজনক'
      },
      quellen: {
        word: 'quellen',
        meaningEn: 'overflow (with über)',
        meaningBn: 'উপচে পড়া',
        pluralOrForms: 'quillt über, quoll über, ist übergequollen'
      },
      irrtümlich: {
        word: 'irrtümlich',
        meaningEn: 'mistakenly / erroneously',
        meaningBn: 'ভুলবশত'
      },
      beschichtet: {
        word: 'beschichtet',
        meaningEn: 'coated / laminated',
        meaningBn: 'আস্তরণযুক্ত / প্রলেপ দেওয়া'
      },
      laufkundschaft: {
        word: 'Laufkundschaft',
        meaningEn: 'walk-in customers / passers-by',
        meaningBn: 'পথচারী বা হুটহাট আসা ক্রেতা',
        article: 'die'
      },
      einsicht: {
        word: 'Einsicht',
        meaningEn: 'insight / realization / willingness to see reason',
        meaningBn: 'সচেতনতা / বোধোদয়',
        article: 'die'
      }
    }
  },

  // =========================================================================
  // TEIL 5: Informationsblatt / Regeln — Fragen 27 bis 30
  // =========================================================================
  {
    id: 'b1-l4-teil5',
    part: 5,
    level: 'B1',
    title: 'B1 Lektion 04 · Teil 5: Regeln zur Mülltrennung im Stadtteil Westend',
    titleBn: 'B1 লেসন ০৪ · অংশ ৫: ওয়েস্টএন্ড এলাকায় বর্জ্য পৃথকীকরণের নিয়মাবলী',
    instruction: {
      en: 'Teil 5: Read the municipal waste sorting guidelines and choose the correct answer (a, b, or c) for questions 27–30.',
      bn: 'Teil 5: পৌরসভার বর্জ্য পৃথকীকরণ নির্দেশিকা পড়ুন এবং ২৭ থেকে ৩০ নম্বর প্রশ্নের সঠিক উত্তর (a, b অথবা c) বেছে নিন।'
    },
    strategyTip: {
      en: 'Goethe B1 Teil 5 Trick: Pay close attention to what is ALLOWED vs. FORBIDDEN in each bin/container, and check time windows (quiet hours for glass) and collection rules (bulky waste).',
      bn: 'গ্যেটে B1 Teil 5 ট্রিক: প্রতিটি ডাস্টবিনে কী ফেলা যাবে আর কী ফেলা নিষেধ তা ভালোভাবে খেয়াল করুন। পাশাপাশি কাচের বোতল ফেলার সময়সীমা এবং বড় বর্জ্য (Sperrmüll) রাখার নিয়ম যাচাই করুন।'
    },
    passage: `Stadtteil Westend – Informationsblatt: Richtige Mülltrennung und Entsorgung

1. Gelbe Tonne und Gelber Sack (Verpackungen)
In die Gelbe Tonne gehören ausschließlich leere Verkaufsverpackungen aus Kunststoff, Metall oder Verbundstoffen – zum Beispiel Joghurtbecher, Konservendosen, Alufolie und Getränkekartons. Speisereste müssen vorher ausgekratzt werden. Nicht in die Gelbe Tonne gehören dagegen kaputte Spielzeuge aus Plastik, Trinkgläser oder Porzellanteller; diese landen im Restmüll.

2. Altglas-Container
Leere Glasflaschen und Konservengläser müssen nach den Farben Weiß, Grün und Braun getrennt in die öffentlichen Glascontainer geworfen werden. Alte Fensterscheiben oder zerbrochene Spiegel dürfen dort keinesfalls hinein. Aus Rücksicht auf die Anwohner ist das Einwerfen von Altglas nur werktags (Montag bis Samstag) zwischen 7:00 und 20:00 Uhr gestattet – an Sonn- und Feiertagen sowie nachts ist es streng verboten.

3. Batterien, Akkus und Elektroschrott
Alte Batterien und wiederaufladbare Akkus enthalten gefährliche Stoffe und dürfen unter keinen Umständen in den normalen Hausmüll oder in die Papiertonne geworfen werden. Sie können in jedem Supermarkt, in Drogerien oder beim städtischen Wertstoffhof kostenlos abgegeben werden. Kleben Sie bei Lithium-Akkus vorher die Kontakte mit Klebeband ab.

4. Sperrmüll (Alte Möbel und Matratzen)
Große Gegenstände wie Schränke, Sofas oder Teppiche werden zweimal im Jahr kostenlos von der Stadtreinigung abgeholt. Einen Termin muss man vorher online oder telefonisch anmelden. Die Möbel dürfen frühestens am Abend vor dem vereinbarten Abholtermin ab 18:00 Uhr ordentlich auf den Gehweg gestellt werden, damit Fußgänger nicht behindert werden.`,
    questions: [
      {
        id: 'b1-l4-q27',
        prompt: {
          en: '27. Was darf in die Gelbe Tonne geworfen werden?\na) Leere Verpackungen aus Plastik, Metall oder Getränkekartons.\nb) Kaputtes Kinderspielzeug aus Kunststoff und alte Porzellanteller.\nc) Volle Konservendosen mit Speiseresten darin.\n(What may go into the yellow bin? a) Empty plastic, metal, or beverage carton packaging. b) Broken plastic toys and porcelain plates. c) Full cans with food scraps.)',
          bn: '২৭. হলুদ ডাস্টবিনে (Gelbe Tonne) কী ফেলা যাবে?\na) প্লাস্টিক, ধাতু বা পানীয়ের কার্টনের খালি প্যাকেজিং।\nb) ভাঙা প্লাস্টিকের খেলনা ও পুরনো চিনামাটির প্লেট।\nc) খাবারের অবশিষ্টাংশসহ ভরা কৌটা।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'Gelbe Tonne geworfen werden',
        synonym: 'Getränkekartons / Plastik / Metall ↔ Verkaufsverpackungen aus Kunststoff, Metall oder Verbundstoffen',
        evidence: 'In die Gelbe Tonne gehören ausschließlich leere Verkaufsverpackungen aus Kunststoff, Metall oder Verbundstoffen – zum Beispiel Joghurtbecher, Konservendosen, Alufolie und Getränkekartons.',
        evidenceSnippet: 'In die Gelbe Tonne gehören ausschließlich leere Verkaufsverpackungen aus Kunststoff, Metall oder Verbundstoffen – zum Beispiel Joghurtbecher, Konservendosen, Alufolie und Getränkekartons.',
        distractorTrap: {
          en: 'Option (b) lists items explicitly excluded ("Nicht in die Gelbe Tonne"), and (c) ignores that food scraps must be scraped out first.',
          bn: 'অপশন (b)-তে নিষিদ্ধ জিনিসের তালিকা দেওয়া আছে এবং (c) খাবারের অবশিষ্টাংশ পরিষ্কার করার নিয়মের বিপরীত।'
        },
        xrayEn: 'Section 1 allows only empty packaging made of plastic, metal, or composite cartons.',
        xrayBn: 'ধারা ১ অনুযায়ী কেবল প্লাস্টিক, ধাতু বা কার্টনের খালি প্যাকেট ফেলা যাবে।'
      },
      {
        id: 'b1-l4-q28',
        prompt: {
          en: '28. Welche Regel gilt bei den Altglas-Containern?\na) Man darf alte Glasflaschen auch am Sonntagmittag einwerfen.\nb) Zerbrochene Fensterscheiben gehören in den Container für Weißglas.\nc) Zwischen 20 Uhr abends und 7 Uhr morgens darf kein Glas eingeworfen werden.\n(Which rule applies to glass recycling containers? a) Throw in on Sunday afternoon too. b) Broken window panes go in white glass. c) No glass between 8 PM and 7 AM.)',
          bn: '২৮. পুরনো কাচের কন্টেইনারের (Altglas-Container) ক্ষেত্রে কী নিয়ম প্রযোজ্য?\na) রবিবার দুপুরেও পুরনো কাচের বোতল ফেলা যাবে।\nb) ভাঙা জানালার কাচ সাদা কাচের কন্টেইনারে ফেলতে হবে।\nc) রাত ৮টা থেকে সকাল ৭টার মধ্যে কোনো কাচ ফেলা যাবে না।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        keyword: 'Altglas-Container / Regel',
        synonym: 'zwischen 20 Uhr und 7 Uhr kein Glas ↔ nur werktags ... zwischen 7:00 und 20:00 Uhr gestattet',
        evidence: 'Aus Rücksicht auf die Anwohner ist das Einwerfen von Altglas nur werktags (Montag bis Samstag) zwischen 7:00 und 20:00 Uhr gestattet – an Sonn- und Feiertagen sowie nachts ist es streng verboten.',
        evidenceSnippet: 'Aus Rücksicht auf die Anwohner ist das Einwerfen von Altglas nur werktags (Montag bis Samstag) zwischen 7:00 und 20:00 Uhr gestattet – an Sonn- und Feiertagen sowie nachts ist es streng verboten.',
        distractorTrap: {
          en: 'Options (a) and (b) directly break Section 2 rules (no Sundays, no window glass!).',
          bn: 'অপশন (a) ও (b) ধারা ২-এর নিয়মের সরাসরি পরিপন্থী (রবিবার এবং জানালার কাচ উভয়ই নিষিদ্ধ)।'
        },
        xrayEn: 'Allowed only Mon–Sat 7:00–20:00 -> forbidden between 20:00 and 7:00 -> (c).',
        xrayBn: 'সকাল ৭টা থেকে রাত ৮টা পর্যন্ত অনুমতি আছে—অর্থাৎ রাত ৮টা থেকে সকাল ৭টা পর্যন্ত নিষিদ্ধ -> (c)।'
      },
      {
        id: 'b1-l4-q29',
        prompt: {
          en: '29. Wie müssen alte Batterien und Akkus entsorgt werden?\na) Man muss sie gratis in Geschäften oder beim Wertstoffhof zurückgeben.\nb) Kleine Haushaltsbatterien dürfen zusammen mit Altpapier entsorgt werden.\nc) Man muss dafür in der Drogerie eine Entsorgungsgebühr bezahlen.\n(How must old batteries be disposed of? a) Return free of charge at shops or recycling center. b) Small batteries go with paper. c) Pay a disposal fee at drugstores.)',
          bn: '২৯. পুরনো ব্যাটারি ও চার্জেবল ব্যাটারি কীভাবে ফেলতে হবে?\na) দোকান বা ভের্টস্টফহফ-এ (Wertstoffhof) বিনামূল্যে জমা দিতে হবে।\nb) ছোট ব্যাটারিগুলো পুরনো কাগজের সাথে ফেলা যাবে।\nc) ড্রগারিতে এগুলো জমা দেওয়ার জন্য ফি দিতে হবে।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        keyword: 'alte Batterien und Akkus / entsorgt',
        synonym: 'gratis in Geschäften ↔ in jedem Supermarkt, in Drogerien ... kostenlos abgegeben werden',
        evidence: 'Sie können in jedem Supermarkt, in Drogerien oder beim städtischen Wertstoffhof kostenlos abgegeben werden.',
        evidenceSnippet: 'Sie können in jedem Supermarkt, in Drogerien oder beim städtischen Wertstoffhof kostenlos abgegeben werden.',
        distractorTrap: {
          en: 'Option (b) violates "unter keinen Umständen in ... die Papiertonne", and (c) contradicts "kostenlos".',
          bn: 'অপশন (b) কাগজের বিনের নিষেধাজ্ঞার বিরোধী এবং (c) "kostenlos" (বিনামূল্যে)-এর বিপরীত।'
        },
        xrayEn: 'Free drop-off at supermarkets, drugstores, or municipal recycling center = (a).',
        xrayBn: 'সুপারমার্কেট, ড্রগারি বা রিসাইক্লিং সেন্টারে বিনামূল্যে জমা দেওয়া যায় -> (a)।'
      },
      {
        id: 'b1-l4-q30',
        prompt: {
          en: '30. Wann darf man alte Möbel für den Sperrmüll auf die Straße stellen?\na) Jederzeit, sobald man einen Termin online beantragt hat.\nb) Frühestens am Vorabend ab 18 Uhr vor dem ausgemachten Termin.\nc) An jedem beliebigen Freitagabend vor dem Wochenende.\n(When may old furniture be placed on the street for bulky waste? a) Anytime after requesting online. b) At earliest from 6 PM the evening before the scheduled date. c) Any Friday evening.)',
          bn: '৩০. পুরনো আসবাবপত্র (Sperrmüll) কখন রাস্তার পাশে রাখা যাবে?\na) অনলাইনে অ্যাপয়েন্টমেন্ট নেওয়ার পরপরই যেকোনো সময়।\nb) নির্ধারিত তারিখের ঠিক আগের দিন সন্ধ্যা ৬টার পর থেকে।\nc) সপ্তাহান্তের আগে যেকোনো শুক্রবার সন্ধ্যায়।'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        keyword: 'alte Möbel / auf die Straße stellen',
        synonym: 'am Vorabend ab 18 Uhr vor dem ausgemachten Termin ↔ am Abend vor dem vereinbarten Abholtermin ab 18:00 Uhr',
        evidence: 'Die Möbel dürfen frühestens am Abend vor dem vereinbarten Abholtermin ab 18:00 Uhr ordentlich auf den Gehweg gestellt werden, damit Fußgänger nicht behindert werden.',
        evidenceSnippet: 'Die Möbel dürfen frühestens am Abend vor dem vereinbarten Abholtermin ab 18:00 Uhr ordentlich auf den Gehweg gestellt werden, damit Fußgänger nicht behindert werden.',
        distractorTrap: {
          en: 'Look closely at "frühestens am Abend vor dem vereinbarten Abholtermin ab 18:00 Uhr" -> matches (b).',
          bn: '"নির্ধারিত তারিখের আগের সন্ধ্যা ৬টার পর থেকে" (frühestens ab 18:00 Uhr) সরাসরি (b)-এর সাথে মেলে।'
        },
        xrayEn: 'Earliest allowed time is 6 PM the evening before the confirmed pickup date -> (b).',
        xrayBn: 'নির্ধারিত দিনের আগের দিন সন্ধ্যা ৬টার আগে রাস্তায় রাখা যাবে না -> (b)।'
      }
    ],
    glossary: {
      verkaufsverpackungen: {
        word: 'Verkaufsverpackungen',
        meaningEn: 'sales packaging',
        meaningBn: 'পণ্য বিক্রয়ের প্যাকেজিং',
        pluralOrForms: 'die Verkaufsverpackung (Sg.)'
      },
      verbundstoffen: {
        word: 'Verbundstoffen',
        meaningEn: 'composite materials (Dat. Pl.)',
        meaningBn: 'মিশ্র / যৌগিক উপাদান',
        pluralOrForms: 'der Verbundstoff (Sg.)'
      },
      speisereste: {
        word: 'Speisereste',
        meaningEn: 'food scraps / leftovers',
        meaningBn: 'খাবারের উচ্ছিষ্টাংশ',
        pluralOrForms: 'der Speiserest (Sg.)'
      },
      restmüll: {
        word: 'Restmüll',
        meaningEn: 'residual / non-recyclable waste',
        meaningBn: 'অবশিষ্ট সাধারণ বর্জ্য',
        article: 'der'
      },
      anwohner: {
        word: 'Anwohner',
        meaningEn: 'local residents / neighbors',
        meaningBn: 'এলাকাবাসী / স্থানীয় বাসিন্দা',
        article: 'der',
        pluralOrForms: 'die Anwohner'
      },
      werktags: {
        word: 'werktags',
        meaningEn: 'on working days (Mon–Sat)',
        meaningBn: 'কর্মদিবসগুলোতে (সোম–শনি)'
      },
      wertstoffhof: {
        word: 'Wertstoffhof',
        meaningEn: 'municipal recycling center',
        meaningBn: 'পৌর রিসাইক্লিং কেন্দ্র',
        article: 'der',
        pluralOrForms: 'die Wertstoffhöfe'
      },
      gehweg: {
        word: 'Gehweg',
        meaningEn: 'sidewalk / pavement',
        meaningBn: 'ফুটপাত / হাঁটার পথ',
        article: 'der',
        pluralOrForms: 'die Gehwege'
      },
      behindert: {
        word: 'behindert',
        meaningEn: 'obstructed / hindered',
        meaningBn: 'বাধাগ্রস্ত',
        pluralOrForms: 'behindert, behinderte, hat behindert'
      }
    }
  }
]