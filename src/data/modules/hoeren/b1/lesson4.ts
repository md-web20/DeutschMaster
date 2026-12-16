import type { ListeningExercise } from '../../../../types/modules'

export const hoerenB1Lesson4: ListeningExercise[] = [
  // ============================================================================
  // TEIL 1: 5 kurze Texte (Durchsagen zu Bahn, Verkehr & Fahrrad) — Fragen 1 bis 10
  // ============================================================================
  {
    id: 'hoeren-b1-l4-t1',
    lessonNumber: 4,
    part: 1,
    level: 'B1',
    title: 'Teil 1: Durchsagen zu Zugverspätungen, Verkehr und Mobilität',
    titleBn: 'পর্ব ১: ট্রেন বিলম্ব, যানজট ও পরিবেশবান্ধব পরিবহন সংক্রান্ত ঘোষণা',
    instruction: {
      en: 'You will hear five short texts (announcements and phone messages). You will hear each text twice. For each text, decide if the first statement is True (Richtig) or False (Falsch), and choose the correct answer (a, b, or c) for the second question.',
      bn: 'আপনি পাঁচটি ছোট অডিও বার্তা বা ঘোষণা শুনবেন। প্রতিটি বার্তা দুইবার শোনানো হবে। প্রতিটির জন্য প্রথম বিবৃতিটি সত্য (Richtig) না মিথ্যা (Falsch) তা নির্ণয় করুন এবং দ্বিতীয় প্রশ্নের জন্য সঠিক উত্তর (a, b, অথবা c) বেছে নিন।'
    },
    playLimit: 2,
    strategyTip: {
      en: 'In train and traffic announcements, speakers frequently change platform numbers, times, or transfer instructions ("nicht von Gleis 4, sondern von Gleis 7"). Write down numbers quickly and listen for corrections!',
      bn: 'ট্রেন ও ট্রাফিক ঘোষণায় প্রায়ই প্ল্যাটফর্ম নম্বর, সময় বা বাস বদলের তথ্য পরিবর্তন হয় ("nicht von Gleis 4, sondern von Gleis 7")। সংখ্যাগুলো দ্রুত নোট করুন এবং সংশোধন করা অংশের দিকে কান রাখুন।'
    },
    dialogue: [
      {
        speaker: 'Ansage 1 (Durchsage am Bahnhof)',
        text: 'Achtung, eine Information für die Reisenden des ICE 572 nach Hamburg, planmäßige Abfahrt zwölf Uhr fünfzehn. Wegen einer Reparatur an einem Signal hat dieser Zug heute voraussichtlich dreißig Minuten Verspätung. Außerdem fährt der Zug heute nicht wie gewohnt von Gleis vier ab, sondern von Gleis neun. Bitte beachten Sie auch die geänderte Wagenreihung: Die erste Klasse befindet sich heute im hinteren Zugteil in Abschnitt A und B, das Bordbistro finden Sie in Wagen sechs. Fahrgäste mit dem Ziel Hannover Hauptbahnhof können alternativ auch den Regionalexpress um zwölf Uhr dreißig von Gleis zwei nehmen – Ihre ICE-Fahrkarten sind dort ohne Aufpreis gültig.'
      },
      {
        speaker: 'Ansage 2 (Verkehrsmeldung im Radio)',
        text: 'Und hier der aktuelle Verkehrsservice für den Berufsverkehr: Auf der Autobahn A3 in Richtung Köln gibt es zwischen dem Kreuz Leverkusen und der Ausfahrt Dellbrück derzeit acht Kilometer Stau wegen eines umgekippten LKW. Zwei Fahrspuren sind blockiert. Wenn Sie noch nicht auf der Autobahn sind, fahren Sie bitte nicht erst ab der Ausfahrt Mülheim ab, sondern nutzen Sie weiträumig die B51 oder steigen Sie direkt auf die S-Bahn um. Die Polizei schätzt, dass die Bergungsarbeiten noch mindestens bis achtzehn Uhr dauern werden. Auf der A1 und der A4 fließt der Verkehr dagegen überall frei.'
      },
      {
        speaker: 'Ansage 3 (Mailbox-Nachricht vom Fahrradladen)',
        text: 'Guten Tag, hier ist die Fahrradwerkstatt „Rad & Tat“. Sie haben gestern Ihr E-Bike zur jährlichen Inspektion und wegen der quietschenden Bremsen zu uns gebracht. Gute Nachricht: Wir konnten das Fahrrad schneller reparieren als gedacht – eigentlich wollten wir erst am Freitag fertig werden, aber Sie können es schon heute Nachmittag ab fünfzehn Uhr dreißig abholen! Der Austausch der Bremsbeläge hat allerdings fünfundvierzig Euro mehr gekostet als zuerst besprochen, insgesamt also einhundertzehn Euro. Denken Sie bitte an Ihren Abholschein, sonst dürfen wir das Rad leider nicht herausgeben. Wir schließen heute pünktlich um achtzehn Uhr.'
      },
      {
        speaker: 'Ansage 4 (Durchsage im Regionalzug)',
        text: 'Liebe Fahrgäste, wir erreichen in wenigen Minuten den Bahnhof Neustadt. Bitte beachten Sie: Wegen Bauarbeiten an der Strecke endet unser Zug heute bereits hier! Für die Weiterfahrt bis zur Endstation Bergdorf steht ein Schienenersatzverkehr mit Bussen für Sie bereit. Die Busse warten allerdings nicht auf dem großen Bahnhofsvorplatz, sondern auf der Rückseite am Ausgang Nord beim alten Postgebäude. Fahrräder können in den Ersatzbussen aus Platzgründen leider nicht mitgenommen werden. Reisende mit größeren Gepäckstücken wenden sich beim Einsteigen bitte direkt an das Buspersonal.'
      },
      {
        speaker: 'Ansage 5 (Telefonansage eines Carsharing-Anbieters)',
        text: 'Willkommen bei „ÖkoMobil Carsharing“. Wenn Sie eine Panne oder einen Unfall mit einem unserer Elektroautos haben, drücken Sie bitte die Eins, um sofort mit unserem Notdienst verbunden zu werden. Haben Sie Fragen zu Ihrer monatlichen Rechnung oder möchten Sie Ihren Tarif wechseln? Dann erreichen Sie unseren Kundenservice montags bis freitags zwischen acht und zwanzig Uhr – am Wochenende bleibt dieses Büro leider geschlossen. Ein Hinweis für alle Neukunden: Die Registrierung per Video-Ident dauert nur fünf Minuten, und Sie müssen Ihren Führerschein danach nicht mehr extra in einer Filiale vorzeigen.'
      }
    ],
    questions: [
      {
        id: 'l4-t1-q1',
        kind: 'true-false',
        prompt: {
          en: 'Text 1: The ICE train to Hamburg will depart from platform 4 today as usual.',
          bn: 'বার্তা ১: হামবুর্গগামী আইসিই (ICE) ট্রেনটি আজও যথারীতি ৪ নম্বর প্ল্যাটফর্ম থেকে ছাড়বে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Außerdem fährt der Zug heute nicht wie gewohnt von Gleis vier ab, sondern von Gleis neun.',
        evidenceSnippet: 'nicht wie gewohnt von Gleis vier ab, sondern von Gleis neun',
        keyword: 'platform 4 as usual (wie gewohnt von Gleis 4)',
        synonym: 'sondern von Gleis neun (but from platform 9 instead)',
        xrayEn: 'The announcement states clearly that the ICE will NOT depart from platform 4 as usual, but from platform 9 today.',
        xrayBn: 'ঘোষণায় স্পষ্ট বলা হয়েছে যে ট্রেনটি আজ যথারীতি ৪ নম্বর প্ল্যাটফর্ম ("Gleis vier") থেকে ছাড়বে না, বরং ৯ নম্বর প্ল্যাটফর্ম থেকে ছাড়বে।',
        distractorTrap: {
          en: 'Trap: "Gleis vier" is mentioned first, followed by "nicht wie gewohnt... sondern von Gleis neun".',
          bn: 'ফাঁদ: প্রথমে "Gleis vier" বললেও সাথে "nicht wie gewohnt" এবং পরে "Gleis neun" বলা হয়েছে।'
        }
      },
      {
        id: 'l4-t1-q2',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 1: What can passengers traveling to Hannover Hauptbahnhof do?\na) Use the Regionalexpress at 12:30 PM without paying extra\nb) Wait in the bistro in carriage 6 for a free drink\nc) Buy a completely new ticket at platform 2',
          bn: 'বার্তা ১: হ্যানোভার প্রধান স্টেশনে যাওয়া যাত্রীরা চাইলে কী করতে পারেন?\na) কোনো বাড়তি টাকা না দিয়ে দুপুর ১২:৩০-এর রিজিওনাল-এক্সপ্রেস ট্রেনে উঠতে পারেন\nb) ৬ নম্বর বগির বিস্ট্রোতে ফ্রি পানীয়ের জন্য অপেক্ষা করতে পারেন\nc) ২ নম্বর প্ল্যাটফর্ম থেকে সম্পূর্ণ নতুন একটি টিকিট কিনতে পারেন'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Fahrgäste mit dem Ziel Hannover Hauptbahnhof können alternativ auch den Regionalexpress um zwölf Uhr dreißig von Gleis zwei nehmen – Ihre ICE-Fahrkarten sind dort ohne Aufpreis gültig.',
        evidenceSnippet: 'Regionalexpress um zwölf Uhr dreißig... Fahrkarten sind dort ohne Aufpreis gültig',
        keyword: 'traveling to Hannover (Ziel Hannover)',
        synonym: 'ohne Aufpreis gültig (valid without surcharge)',
        xrayEn: 'Passengers going to Hannover can take the 12:30 PM Regionalexpress from platform 2, and their ICE tickets remain valid without any surcharge ("ohne Aufpreis").',
        xrayBn: 'হ্যানোভারের যাত্রীরা দুপুর ১২:৩০-এর রিজিওনাল-এক্সপ্রেস ব্যবহার করতে পারেন এবং তাদের আইসিই টিকিট কোনো বাড়তি ফি ছাড়াই ("ohne Aufpreis") বৈধ থাকবে।',
        distractorTrap: {
          en: 'Trap: Platform 2 and carriage 6 ("Wagen sechs") are both mentioned, so avoid confusing the bistro carriage with the alternative train.',
          bn: 'ফাঁদ: ৬ নম্বর বগি ও ২ নম্বর প্ল্যাটফর্ম দুটোই বলা হয়েছে, কিন্তু হ্যানোভারের যাত্রীদের জন্য ১২:৩০-এর রিজিওনাল ট্রেনের বিকল্প দেওয়া হয়েছে।'
        }
      },
      {
        id: 'l4-t1-q3',
        kind: 'true-false',
        prompt: {
          en: 'Text 2: All three highways (A1, A3, and A4) currently have heavy traffic jams.',
          bn: 'বার্তা ২: বর্তমানে তিনটি হাইওয়েতেই (A1, A3 এবং A4) প্রচণ্ড যানজট রয়েছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Auf der Autobahn A3... acht Kilometer Stau... Auf der A1 und der A4 fließt der Verkehr dagegen überall frei.',
        evidenceSnippet: 'Auf der A1 und der A4 fließt der Verkehr dagegen überall frei',
        keyword: 'all three highways have jams (überall Stau)',
        synonym: 'fließt der Verkehr überall frei (traffic flows freely everywhere)',
        xrayEn: 'Only the A3 has an 8 km traffic jam due to an overturned truck; on the A1 and A4, traffic is flowing freely ("fließt... überall frei").',
        xrayBn: 'শুধুমাত্র A3 হাইওয়েতে ৮ কিলোমিটার যানজট আছে; A1 এবং A4-এ যান চলাচল সম্পূর্ণ স্বাভাবিক ("fließt... überall frei")।',
        distractorTrap: {
          en: 'Trap: Hearing A3, A1, and A4 in one traffic report might make you group them all together.',
          bn: 'ফাঁদ: একই ট্রাফিক রিপোর্টে A3, A1 এবং A4-এর নাম একসাথে শুনে সব রাস্তায় জ্যাম ভাবাটা সাধারণ ফাঁদ।'
        }
      },
      {
        id: 'l4-t1-q4',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 2: How long does the police think clearing the A3 will take?\na) About two hours\nb) Until at least 6:00 PM\nc) Only until noon',
          bn: 'বার্তা ২: পুলিশের মতে A3 রাস্তার উদ্ধারকাজ অন্তত কতক্ষণ চলতে পারে?\na) প্রায় দুই ঘণ্টা\nb) অন্তত সন্ধ্যা ৬টা (১৮:০০) পর্যন্ত\nc) শুধু দুপুর পর্যন্ত'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Die Polizei schätzt, dass die Bergungsarbeiten noch mindestens bis achtzehn Uhr dauern werden.',
        evidenceSnippet: 'mindestens bis achtzehn Uhr dauern werden',
        keyword: 'how long clearing will take (wie lange Bergungsarbeiten dauern)',
        synonym: 'bis achtzehn Uhr (until 6:00 PM)',
        xrayEn: 'The police estimate that recovery work ("Bergungsarbeiten") will last at least until 18:00 (6:00 PM).',
        xrayBn: 'পুলিশের অনুমান, উদ্ধারকাজ ("Bergungsarbeiten") অন্তত সন্ধ্যা ১৮:০০টা (৬টা) পর্যন্ত চলবে।',
        distractorTrap: {
          en: 'Trap: "zwei" refers to two blocked lanes ("Zwei Fahrspuren"), not two hours.',
          bn: 'ফাঁদ: "zwei" সংখ্যাটি দুই ঘণ্টা নয়, বরং দুটি লেন ("Zwei Fahrspuren") বন্ধ থাকার কথা বলছে।'
        }
      },
      {
        id: 'l4-t1-q5',
        kind: 'true-false',
        prompt: {
          en: 'Text 3: The customer can pick up the repaired e-bike earlier than originally planned.',
          bn: 'বার্তা ৩: গ্রাহক মেরামত করা ই-বাইকটি পূর্বনির্ধারিত সময়ের আগেই সংগ্রহ করতে পারবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'eigentlich wollten wir erst am Freitag fertig werden, aber Sie können es schon heute Nachmittag ab fünfzehn Uhr dreißig abholen!',
        evidenceSnippet: 'eigentlich erst am Freitag... schon heute Nachmittag... abholen',
        keyword: 'earlier than planned (früher als geplant)',
        synonym: 'schneller reparieren als gedacht / schon heute (repaired faster / already today)',
        xrayEn: 'They originally planned to finish on Friday ("erst am Freitag"), but finished faster and the customer can pick it up already today from 3:30 PM.',
        xrayBn: 'তারা প্রথমে শুক্রবার শেষ করার কথা ভাবলেও কাজ দ্রুত শেষ হওয়ায় আজ বিকেল ৩:৩০ মিনিট থেকেই ("schon heute Nachmittag") বাইকটি নেওয়া যাবে।',
        distractorTrap: {
          en: 'Trap: Note that the price WAS higher than discussed, so don’t mix up the good news (earlier pickup) with the higher cost.',
          bn: 'ফাঁদ: খরচ ৪৫ ইউরো বেশি হওয়ায় সেটি নেতিবাচক খবর মনে হতে পারে, কিন্তু বাইক ডেলিভারির সময়টি আসলেই এগিয়ে এসেছে।'
        }
      },
      {
        id: 'l4-t1-q6',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 3: How much does the customer have to pay in total for the bike repair?\na) 45 euros\nb) 65 euros\nc) 110 euros',
          bn: 'বার্তা ৩: বাইক মেরামতের জন্য গ্রাহককে মোট কত টাকা পরিশোধ করতে হবে?\na) ৪৫ ইউরো\nb) ৬৫ ইউরো\nc) ১১০ ইউরো'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Der Austausch der Bremsbeläge hat allerdings fünfundvierzig Euro mehr gekostet als zuerst besprochen, insgesamt also einhundertzehn Euro.',
        evidenceSnippet: 'insgesamt also einhundertzehn Euro',
        keyword: 'pay in total (insgesamt bezahlen)',
        synonym: 'einhundertzehn Euro (110 euros)',
        xrayEn: '45 euros was the EXTRA cost for replacing the brake pads; the total ("insgesamt") is 110 euros.',
        xrayBn: '৪৫ ইউরো ছিল বাড়তি খরচ ("mehr gekostet"), আর মোট ("insgesamt") বিল হয়েছে ১১০ ইউরো।',
        distractorTrap: {
          en: 'Trap: Hearing "fünfundvierzig Euro" first makes it tempting to pick (a), unless you wait for "insgesamt also einhundertzehn Euro".',
          bn: 'ফাঁদ: প্রথমে ৪৫ ইউরো বলা হলেও "insgesamt" (মোট) শব্দের পরের ১১০ ইউরোই আসল উত্তর।'
        }
      },
      {
        id: 'l4-t1-q7',
        kind: 'true-false',
        prompt: {
          en: 'Text 4: The replacement buses depart right from the large station forecourt.',
          bn: 'বার্তা ৪: বিকল্প বাসগুলো (Schienenersatzverkehr) স্টেশনের সামনের বড় চত্বর থেকেই ছাড়বে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Die Busse warten allerdings nicht auf dem großen Bahnhofsvorplatz, sondern auf der Rückseite am Ausgang Nord beim alten Postgebäude.',
        evidenceSnippet: 'nicht auf dem großen Bahnhofsvorplatz, sondern auf der Rückseite',
        keyword: 'station forecourt (Bahnhofsvorplatz)',
        synonym: 'auf der Rückseite am Ausgang Nord (on the back side at North Exit)',
        xrayEn: 'The replacement buses are explicitly NOT waiting on the large forecourt ("nicht auf dem großen Bahnhofsvorplatz"), but at the back near the North Exit.',
        xrayBn: 'বাসগুলো সামনের বড় চত্বরে ("Bahnhofsvorplatz") নয়, বরং স্টেশনের পেছনের উত্তর গেটে পুরোনো পোস্ট অফিসের পাশে অপেক্ষা করছে।',
        distractorTrap: {
          en: 'Trap: "großen Bahnhofsvorplatz" is mentioned verbatim, right after "nicht".',
          bn: 'ফাঁদ: "großen Bahnhofsvorplatz" কথাটি অডিওতে থাকলেও তার ঠিক আগে "nicht" রয়েছে।'
        }
      },
      {
        id: 'l4-t1-q8',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 4: What is NOT allowed on the replacement buses?\na) Large suitcases\nb) Bicycles\nc) Passengers traveling to Bergdorf',
          bn: 'বার্তা ৪: বিকল্প বাসগুলোতে কী নিয়ে ওঠার অনুমতি নেই?\na) বড় সুটকেস বা লাগেজ\nb) সাইকেল\nc) বার্গডর্ফগামী যাত্রীদের'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Fahrräder können in den Ersatzbussen aus Platzgründen leider nicht mitgenommen werden.',
        evidenceSnippet: 'Fahrräder können... nicht mitgenommen werden',
        keyword: 'not allowed (nicht mitgenommen werden)',
        synonym: 'Fahrräder aus Platzgründen (bicycles due to lack of space)',
        xrayEn: 'Due to limited space ("aus Platzgründen"), bicycles cannot be taken on the replacement buses; travelers with large luggage are simply told to speak to the driver.',
        xrayBn: 'জায়গার স্বল্পতার কারণে বিকল্প বাসে সাইকেল ("Fahrräder") নেওয়া যাবে না; বড় ব্যাগ থাকলে বাসের কর্মীদের সাথে কথা বলতে বলা হয়েছে।',
        distractorTrap: {
          en: 'Trap: "größeren Gepäckstücken" (large luggage) is mentioned right after, which IS permitted with the staff’s help.',
          bn: 'ফাঁদ: বড় লাগেজের ("Gepäckstücken") কথা বলা হলেও সেটি নিষিদ্ধ নয়।'
        }
      },
      {
        id: 'l4-t1-q9',
        kind: 'true-false',
        prompt: {
          en: 'Text 5: Customers can ask questions about their monthly bill on Saturdays.',
          bn: 'বার্তা ৫: গ্রাহকরা শনিবারেও তাদের মাসিক বিল সংক্রান্ত প্রশ্ন জিজ্ঞাসা করতে পারবেন।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Haben Sie Fragen zu Ihrer monatlichen Rechnung... Dann erreichen Sie unseren Kundenservice montags bis freitags zwischen acht und zwanzig Uhr – am Wochenende bleibt dieses Büro leider geschlossen.',
        evidenceSnippet: 'montags bis freitags... am Wochenende bleibt dieses Büro leider geschlossen',
        keyword: 'on Saturdays (samstags)',
        synonym: 'am Wochenende geschlossen (closed on weekends)',
        xrayEn: 'Customer service for billing and tariff questions is only open Monday to Friday; on weekends ("am Wochenende"), this office is closed.',
        xrayBn: 'বিল সংক্রান্ত কাস্টমার সার্ভিস কেবল সোমবার থেকে শুক্রবার খোলা থাকে; সপ্তাহান্তে ("am Wochenende") অফিস বন্ধ থাকে।',
        distractorTrap: {
          en: 'Trap: Emergency breakdown service (pressing 1) is separate from the billing customer service office.',
          bn: 'ফাঁদ: জরুরি দুর্ঘটনা সেবা ও বিলিং কাস্টমার সার্ভিসের সময়সূচি আলাদা।'
        }
      },
      {
        id: 'l4-t1-q10',
        kind: 'multiple-choice',
        prompt: {
          en: 'Text 5: What do new customers NOT have to do after online video registration?\na) Show their driver’s license in a branch office\nb) Use electric cars from ÖkoMobil\nc) Pay a monthly bill',
          bn: 'বার্তা ৫: অনলাইন ভিডিও রেজিস্ট্রেশনের পর নতুন গ্রাহকদের কোন কাজটি আর করতে হবে না?\na) কোনো শাখা অফিসে গিয়ে ড্রাইভিং লাইসেন্স দেখানো\nb) ইকোমোবিল-এর ইলেকট্রিক গাড়ি ব্যবহার করা\nc) মাসিক বিল পরিশোধ করা'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Die Registrierung per Video-Ident dauert nur fünf Minuten, und Sie müssen Ihren Führerschein danach nicht mehr extra in einer Filiale vorzeigen.',
        evidenceSnippet: 'Führerschein danach nicht mehr extra in einer Filiale vorzeigen',
        keyword: 'new customers do not have to (Neukunden müssen nicht mehr)',
        synonym: 'Führerschein in einer Filiale vorzeigen (show license at a branch)',
        xrayEn: 'After the 5-minute Video-Ident registration, new customers no longer have to show their driver’s license in person at a branch office.',
        xrayBn: 'পাঁচ মিনিটের ভিডিও-আইডেন্ট নিবন্ধনের পর নতুন গ্রাহকদের আর আলাদা করে শাখা অফিসে গিয়ে ড্রাইভিং লাইসেন্স দেখাতে হবে না।',
        distractorTrap: {
          en: 'Trap: Watch for the double cue "Neukunden" + "nicht mehr extra".',
          bn: 'ফাঁদ: "Neukunden" এবং "nicht mehr extra" অংশ দুটি মিলিয়ে সঠিক উত্তর ধরুন।'
        }
      }
    ],
    glossary: {
      planmäßig: {
        word: 'planmäßig',
        meaningEn: 'scheduled / according to schedule',
        meaningBn: 'নির্ধারিত সময় অনুযায়ী',
        pluralOrForms: 'Adjektiv / Adverb'
      },
      Wagenreihung: {
        word: 'die Wagenreihung',
        meaningEn: 'carriage order / coach sequence (of a train)',
        meaningBn: 'ট্রেনের বগির ক্রমবিন্যাস',
        article: 'die',
        pluralOrForms: 'die Wagenreihungen'
      },
      Aufpreis: {
        word: 'der Aufpreis',
        meaningEn: 'surcharge / extra charge',
        meaningBn: 'বাড়তি ফি / অতিরিক্ত মূল্য',
        article: 'der',
        pluralOrForms: 'die Aufpreise'
      },
      Fahrspur: {
        word: 'die Fahrspur',
        meaningEn: 'traffic lane',
        meaningBn: 'রাস্তার লেন',
        article: 'die',
        pluralOrForms: 'die Fahrspuren'
      },
      Bergungsarbeiten: {
        word: 'die Bergungsarbeiten',
        meaningEn: 'recovery / salvage operations (after an accident)',
        meaningBn: 'দুর্ঘটনার পর উদ্ধার ও রাস্তা পরিষ্কারের কাজ',
        article: 'die',
        pluralOrForms: 'nur Plural'
      },
      Bremsbelag: {
        word: 'der Bremsbelag',
        meaningEn: 'brake pad',
        meaningBn: 'ব্রেক প্যাড',
        article: 'der',
        pluralOrForms: 'die Bremsbeläge'
      },
      Abholschein: {
        word: 'der Abholschein',
        meaningEn: 'pickup slip / collection receipt',
        meaningBn: 'জিনিস সংগ্রহের রশিদ',
        article: 'der',
        pluralOrForms: 'die Abholscheine'
      },
      Schienenersatzverkehr: {
        word: 'der Schienenersatzverkehr',
        meaningEn: 'rail replacement bus service',
        meaningBn: 'ট্রেনের বিকল্প বাস সার্ভিস',
        article: 'der',
        pluralOrForms: 'ohne Plural'
      },
      Panne: {
        word: 'die Panne',
        meaningEn: 'vehicle breakdown',
        meaningBn: 'গাড়ি বিকল হয়ে যাওয়া / যান্ত্রিক ত্রুটি',
        article: 'die',
        pluralOrForms: 'die Pannen'
      },
      Führerschein: {
        word: 'der Führerschein',
        meaningEn: 'driver’s license',
        meaningBn: 'ড্রাইভিং লাইসেন্স',
        article: 'der',
        pluralOrForms: 'die Führerscheine'
      }
    }
  },

  // ============================================================================
  // TEIL 2: Längerer Monolog (Führung durch den Mobilitäts-Hub & das Fahrradparkhaus) — Fragen 11 bis 15
  // ============================================================================
  {
    id: 'hoeren-b1-l4-t2',
    lessonNumber: 4,
    part: 2,
    level: 'B1',
    title: 'Teil 2: Führung durch die neue „Mobilitätsstation am Hauptbahnhof“',
    titleBn: 'পর্ব ২: প্রধান স্টেশনের নতুন "মোবিলিটি স্টেশন ও সাইকেল পার্কিং" পরিদর্শন',
    instruction: {
      en: 'You will hear a presentation once. A city planner is showing visitors a new mobility hub next to the central train station. Choose the correct answer (a, b, or c) for questions 11 to 15.',
      bn: 'আপনি একটি উপস্থাপনা একবার শুনবেন। একজন নগর পরিকল্পনাবিদ দর্শনার্থীদের প্রধান ট্রেন স্টেশনের পাশে অবস্থিত নতুন "মোবিলিটি স্টেশন" ঘুরিয়ে দেখাচ্ছেন। ১১ থেকে ১৫ নম্বর প্রশ্নের জন্য সঠিক উত্তর (a, b, অথবা c) বেছে নিন।'
    },
    playLimit: 1,
    strategyTip: {
      en: 'Teil 2 is played only ONCE. Read the five questions first so you know what details to listen for: capacity, cost/discounts, special services, and future plans.',
      bn: 'Teil 2 মাত্র একবার শোনানো হয়। তাই আগে থেকেই ৫টি প্রশ্ন পড়ে নিন, যাতে ধারণক্ষমতা, ভাড়া/ছাড়, বিশেষ সেবা এবং ভবিষ্যৎ পরিকল্পনার তথ্যগুলো সহজেই ধরতে পারেন।'
    },
    dialogue: [
      {
        speaker: 'Führer',
        text: 'Herzlich willkommen hier an unserer nagelneuen „Mobilitätsstation“ direkt neben dem Hauptbahnhof! Ich bin Lukas Bertram von den Stadtwerken und führe Sie heute durch das Gebäude. Unser großes Ziel war es, das Umsteigen vom Fahrrad auf die Bahn – und umgekehrt – so bequem wie möglich zu machen. Früher standen rund um den Bahnhof über tausend Räder wild auf den Gehwegen und wurden oft gestohlen. Deshalb haben wir dieses vierstöckige Fahrradparkhaus gebaut, das Platz für rund zweitausendfünfhundert Fahrräder bietet. Kommen Sie bitte mit in das Erdgeschoss! Hier parken vor allem breite Lastenräder und schwere E-Bikes, damit niemand sie eine Treppe hochtragen muss. In den oberen Etagen erreichen Sie die Stellplätze über bequeme Doppelstock-Systeme mit einer kleinen Aufzugshilfe. Wie funktioniert das Bezahlen? Ein einzelner Tag kostet nur einen Euro, aber wer eine Monatskarte für den Nahverkehr – also zum Beispiel das Deutschlandticket – besitzt, parkt sein Fahrrad hier dauerhaft zum halben Preis, für nur fünf Euro im Monat. Für viele Pendler besonders praktisch ist unsere kleine Selbsthilfe-Werkstatt gleich hier am Ausgang: Luftpumpen und einfaches Werkzeug darf jeder völlig kostenlos benutzen; nur wenn unser Mechaniker einen Platten flicken oder ein Licht reparieren soll, zahlt man die Materialkosten und eine geringe Gebühr. Im hinteren Teil des Parkhauses haben wir außerdem zwanzig abschließbare Boxen mit Steckdosen eingerichtet. Dort können Besitzer teurer Pedelecs ihren Akku sicher aufladen, während sie mit dem Zug zur Arbeit fahren. Aber unsere Mobilitätsstation ist nicht nur für private Räder gedacht: Draußen vor der Tür stehen rund um die Uhr fünfzig Leihräder sowie fünfzehn kleine Elektroautos bereit, die Sie mit derselben Chipkarte buchen können. Und was planen wir für das nächste Jahr? Auf dem großen Dach wollen wir nicht etwa ein Café eröffnen, sondern eine riesige Solaranlage installieren, die den kompletten Strom für die Beleuchtung und die E-Ladestationen produziert. So wird die Station fast hundertprozentig klimaneutral. Haben Sie bis hierher schon Fragen?'
      }
    ],
    questions: [
      {
        id: 'l4-t2-q11',
        kind: 'multiple-choice',
        prompt: {
          en: '11. Why did the city build the four-story bicycle parking garage?\na) Because cars were no longer allowed near the station\nb) Because previously many bikes blocked sidewalks and were often stolen\nc) Because the old train station building had to be torn down',
          bn: '১১. শহর কর্তৃপক্ষ চার তলা বিশিষ্ট সাইকেল পার্কিং গ্যারেজটি কেন নির্মাণ করেছে?\na) কারণ স্টেশনের কাছে গাড়ি চলাচল সম্পূর্ণ নিষিদ্ধ করা হয়েছিল\nb) কারণ আগে অনেক সাইকেল ফুটপাতে এলোমেলো পড়ে থাকত এবং প্রায়ই চুরি হতো\nc) কারণ পুরোনো ট্রেন স্টেশন ভবনটি ভেঙে ফেলতে হয়েছিল'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Früher standen rund um den Bahnhof über tausend Räder wild auf den Gehwegen und wurden oft gestohlen. Deshalb haben wir dieses vierstöckige Fahrradparkhaus gebaut',
        evidenceSnippet: 'wild auf den Gehwegen und wurden oft gestohlen. Deshalb... gebaut',
        keyword: 'why built (warum gebaut / deshalb)',
        synonym: 'wild auf den Gehwegen / gestohlen (cluttering sidewalks / stolen)',
        xrayEn: 'Over a thousand bikes used to stand wildly on the sidewalks and were frequently stolen, which is why they built the parking garage for 2,500 bikes.',
        xrayBn: 'আগে স্টেশনের চারপাশে ফুটপাতে এলোমেলো হাজারের বেশি সাইকেল পড়ে থাকত এবং চুরি হতো—এই সমস্যা মেটাতেই এটি নির্মাণ করা হয়েছে।',
        distractorTrap: {
          en: 'Trap: "tausend Räder" refers to the old problem on the sidewalks, whereas the new building holds 2,500 bikes.',
          bn: 'ফাঁদ: "tausend Räder" ছিল পুরোনো সমস্যার সংখ্যা, আর নতুন ভবনটিতে ২,৫০০টি সাইকেল রাখা যায়।'
        }
      },
      {
        id: 'l4-t2-q12',
        kind: 'multiple-choice',
        prompt: {
          en: '12. What is special about the ground floor of the bike garage?\na) Only rental bikes are parked there\nb) Wide cargo bikes and heavy e-bikes park there so nobody has to carry them up stairs\nc) It is reserved exclusively for train conductors',
          bn: '১২. সাইকেল গ্যারেজের নিচতলার (Erdgeschoss) বিশেষত্ব কী?\na) সেখানে শুধুমাত্র ভাড়ার সাইকেল রাখা হয়\nb) চওড়া কার্গো বাইক ও ভারী ই-বাইক সেখানে রাখা হয় যাতে সিঁড়ি দিয়ে ওপরে তুলতে না হয়\nc) এটি শুধুমাত্র ট্রেনের চালকদের জন্য সংরক্ষিত'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Hier parken vor allem breite Lastenräder und schwere E-Bikes, damit niemand sie eine Treppe hochtragen muss.',
        evidenceSnippet: 'breite Lastenräder und schwere E-Bikes, damit niemand sie eine Treppe hochtragen muss',
        keyword: 'ground floor (Erdgeschoss)',
        synonym: 'Lastenräder und schwere E-Bikes (cargo bikes and heavy e-bikes)',
        xrayEn: 'The ground floor is specifically meant for wide cargo bikes ("Lastenräder") and heavy e-bikes so riders don’t have to carry them upstairs.',
        xrayBn: 'নিচতলায় মূলত চওড়া কার্গো বাইক ("Lastenräder") ও ভারী ই-বাইক রাখা হয়, যেন কাউকে এগুলো সিঁড়ি দিয়ে ওপরে তুলতে না হয়।',
        distractorTrap: {
          en: 'Trap: Rental bikes ("Leihräder") stand outside in front of the door, not inside on the ground floor.',
          bn: 'ফাঁদ: ভাড়ার সাইকেল ("Leihräder") ভবনের ভেতরে নয়, বরং বাইরে দরজার সামনে থাকে।'
        }
      },
      {
        id: 'l4-t2-q13',
        kind: 'multiple-choice',
        prompt: {
          en: '13. Who gets a 50% discount on the monthly bike parking pass?\na) Students and school pupils\nb) People who have a monthly public transit ticket\nc) Owners of electric cars',
          bn: '১৩. মাসিক সাইকেল পার্কিং পাসে কারা ৫০% ছাড় (অর্ধেক দাম) পায়?\na) বিশ্ববিদ্যালয়ের ও স্কুলের শিক্ষার্থীরা\nb) যাদের পাবলিক ট্রান্সপোর্টের মাসিক টিকিট (যেমন: Deutschlandticket) আছে\nc) ইলেকট্রিক গাড়ির মালিকরা'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'wer eine Monatskarte für den Nahverkehr – also zum Beispiel das Deutschlandticket – besitzt, parkt sein Fahrrad hier dauerhaft zum halben Preis, für nur fünf Euro im Monat.',
        evidenceSnippet: 'Monatskarte für den Nahverkehr... zum halben Preis',
        keyword: '50% discount (zum halben Preis)',
        synonym: 'Monatskarte für den Nahverkehr (monthly local transit ticket)',
        xrayEn: 'Anyone owning a monthly local transit pass like the Deutschlandticket gets the bike parking pass at half price ("zum halben Preis") for 5 euros a month.',
        xrayBn: 'যাদের গণপরিবহনের মাসিক টিকিট ("Monatskarte für den Nahverkehr") আছে, তারা অর্ধেক দামে ("zum halben Preis") মাসে মাত্র ৫ ইউরোতে সাইকেল রাখতে পারে।',
        distractorTrap: {
          en: 'Trap: 1 euro is the daily price, while 5 euros is the discounted monthly rate.',
          bn: 'ফাঁদ: ১ ইউরো হলো এক দিনের ভাড়া, আর ছাড়ের পর মাসিক ভাড়া ৫ ইউরো।'
        }
      },
      {
        id: 'l4-t2-q14',
        kind: 'multiple-choice',
        prompt: {
          en: '14. What is completely free of charge in the small workshop at the exit?\na) Having the mechanic fix a flat tire\nb) Using the air pumps and simple tools yourself\nc) Replacing broken bicycle lights',
          bn: '১৪. বাইরের দিকের ছোট ওয়ার্কশপে কোন সেবাটি সম্পূর্ণ বিনামূল্যে পাওয়া যায়?\na) মেকানিককে দিয়ে পাংচার হওয়া টায়ার ঠিক করানো\nb) নিজেই পাম্পার ও সাধারণ যন্ত্রপাতি ব্যবহার করা\nc) নষ্ট হয়ে যাওয়া সাইকেলের লাইট পরিবর্তন করা'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Luftpumpen und einfaches Werkzeug darf jeder völlig kostenlos benutzen; nur wenn unser Mechaniker einen Platten flicken oder ein Licht reparieren soll, zahlt man die Materialkosten und eine geringe Gebühr.',
        evidenceSnippet: 'Luftpumpen und einfaches Werkzeug darf jeder völlig kostenlos benutzen',
        keyword: 'completely free (völlig kostenlos)',
        synonym: 'Luftpumpen und einfaches Werkzeug (air pumps and simple tools)',
        xrayEn: 'Anyone may use the air pumps and basic tools for free; only when the mechanic fixes a flat tire or repairs a light do you pay for materials and a small fee.',
        xrayBn: 'হাওয়া দেওয়ার পাম্প ও সাধারণ যন্ত্রপাতি সবাই বিনামূল্যে ব্যবহার করতে পারে; তবে মেকানিক দিয়ে টায়ার বা লাইট ঠিক করালে সামান্য ফি ও মালামালের দাম দিতে হয়।',
        distractorTrap: {
          en: 'Trap: Fixing a flat tire ("einen Platten flicken") and repairing a light both cost money.',
          bn: 'ফাঁদ: টায়ার সারানো ও লাইট ঠিক করানো—দুটোতেই টাকা লাগে।'
        }
      },
      {
        id: 'l4-t2-q15',
        kind: 'multiple-choice',
        prompt: {
          en: '15. What is planned for the large roof of the building next year?\na) A rooftop café for commuters\nb) Additional parking spaces for rental cars\nc) A huge solar power system to supply the station with electricity',
          bn: '১৫. আগামী বছর ভবনের বড় ছাদে কী তৈরি করার পরিকল্পনা রয়েছে?\na) যাত্রীদের জন্য একটি রুফটপ ক্যাফে\nb) ভাড়ার গাড়ি রাখার জন্য অতিরিক্ত পার্কিং স্পেস\nc) স্টেশনের বিদ্যুৎ চাহিদা মেটাতে একটি বিশাল সোলার প্যানেল সিস্টেম'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Auf dem großen Dach wollen wir nicht etwa ein Café eröffnen, sondern eine riesige Solaranlage installieren, die den kompletten Strom für die Beleuchtung und die E-Ladestationen produziert.',
        evidenceSnippet: 'nicht etwa ein Café... sondern eine riesige Solaranlage installieren',
        keyword: 'planned for the roof (auf dem Dach planen)',
        synonym: 'riesige Solaranlage installieren (install huge solar system)',
        xrayEn: 'The guide says explicitly they do NOT want to open a café on the roof ("nicht etwa ein Café"), but rather install a huge solar system to produce all the electricity.',
        xrayBn: 'গাইড স্পষ্ট বলেন যে ছাদে কোনো ক্যাফে খোলা হবে না ("nicht etwa ein Café"), বরং বিশাল একটি সোলার সিস্টেম বসানো হবে যা স্টেশনের পুরো বিদ্যুৎ জোগাবে।',
        distractorTrap: {
          en: 'Trap: "Café" is mentioned as a contrast ("nicht etwa ein Café"), which catches listeners who only catch the noun.',
          bn: 'ফাঁদ: "Café" শব্দটি থাকলেও তার আগে "nicht etwa" থাকায় সেটি ভুল অপশন।'
        }
      }
    ],
    glossary: {
      Stadtwerke: {
        word: 'die Stadtwerke',
        meaningEn: 'municipal utility company (transport, electricity, water)',
        meaningBn: 'পৌর সেবা সংস্থা (পরিবহন, বিদ্যুৎ, পানি)',
        article: 'die',
        pluralOrForms: 'nur Plural'
      },
      Gehweg: {
        word: 'der Gehweg',
        meaningEn: 'sidewalk / pavement',
        meaningBn: 'ফুটপাত / হাঁটার পথ',
        article: 'der',
        pluralOrForms: 'die Gehwege'
      },
      Lastenrad: {
        word: 'das Lastenrad',
        meaningEn: 'cargo bike',
        meaningBn: 'মালামাল বা শিশু বহনকারী কার্গো সাইকেল',
        article: 'das',
        pluralOrForms: 'die Lastenräder'
      },
      Stellplatz: {
        word: 'der Stellplatz',
        meaningEn: 'parking spot / space',
        meaningBn: 'পার্কিংয়ের স্থান',
        article: 'der',
        pluralOrForms: 'die Stellplätze'
      },
      Nahverkehr: {
        word: 'der Nahverkehr',
        meaningEn: 'local public transport',
        meaningBn: 'স্থানীয় গণপরিবহন',
        article: 'der',
        pluralOrForms: 'ohne Plural'
      },
      dauerhaft: {
        word: 'dauerhaft',
        meaningEn: 'permanently / long-term',
        meaningBn: 'স্থায়ীভাবে / দীর্ঘমেয়াদে',
        pluralOrForms: 'Adjektiv / Adverb'
      },
      Platten: {
        word: 'der Platten',
        meaningEn: 'flat tire (colloquial)',
        meaningBn: 'টায়ার পাংচার হওয়া',
        article: 'der',
        pluralOrForms: 'die Platten'
      },
      Steckdose: {
        word: 'die Steckdose',
        meaningEn: 'power outlet / socket',
        meaningBn: 'বিদ্যুতের সকেট / প্লাগ পয়েন্ট',
        article: 'die',
        pluralOrForms: 'die Steckdosen'
      },
      klimaneutral: {
        word: 'klimaneutral',
        meaningEn: 'climate-neutral / carbon-neutral',
        meaningBn: 'জলবায়ু-নিরপেক্ষ (কার্বন নিঃসরণমুক্ত)',
        pluralOrForms: 'Adjektiv'
      }
    }
  },

  // ============================================================================
  // TEIL 3: Informelles Gespräch (Ben & Clara über Zugverspätung, Auto vs. E-Bike) — Fragen 16 bis 22
  // ============================================================================
  {
    id: 'hoeren-b1-l4-t3',
    lessonNumber: 4,
    part: 3,
    level: 'B1',
    title: 'Teil 3: Gespräch über Zugchaos und den Umstieg aufs E-Bike',
    titleBn: 'পর্ব ৩: ট্রেনের দেরি ও গাড়ি ছেড়ে ই-বাইক ব্যবহার নিয়ে দুই সহকর্মীর আলাপ',
    instruction: {
      en: 'You will hear an informal conversation between two colleagues (Ben and Clara) once. Decide whether statements 16 to 22 are True (Richtig) or False (Falsch).',
      bn: 'আপনি দুই সহকর্মী বেন ও ক্লারার মধ্যে একটি অনানুষ্ঠানিক কথোপকথন একবার শুনবেন। ১৬ থেকে ২২ নম্বর বিবৃতিগুলো সত্য (Richtig) না মিথ্যা (Falsch) তা নির্ণয় করুন।'
    },
    playLimit: 1,
    strategyTip: {
      en: 'In Teil 3, listen carefully to both speakers’ experiences and future intentions. Be careful with reasons—for instance, why did Clara sell her car, and how does she get to work when the weather is bad?',
      bn: 'Teil 3-তে উভয় বক্তার অভিজ্ঞতা ও ভবিষ্যৎ পরিকল্পনার দিকে নজর দিন। কারণগুলো ভালোভাবে বুঝুন—যেমন ক্লারা কেন তার গাড়ি বিক্রি করেছে এবং খারাপ আবহাওয়ায় সে কীভাবে অফিসে যায়?'
    },
    dialogue: [
      {
        speaker: 'Frau',
        text: 'Morgen, Ben! Nanu, warum kommst du denn erst um halb zehn? Unser Meeting hat doch schon vor zwanzig Minuten angefangen!'
      },
      {
        speaker: 'Mann',
        text: 'Frag bloß nicht, Clara! Ich bin total genervt. Eigentlich wollte ich heute ganz umweltfreundlich mit der Regionalbahn kommen, statt mein Auto zu nehmen. Aber auf halber Strecke stand der Zug plötzlich vierzig Minuten auf freier Strecke wegen eines technischen Defekts!'
      },
      {
        speaker: 'Frau',
        text: 'Oh je, wie ärgerlich! Konntest du wenigstens im Zug arbeiten?'
      },
      {
        speaker: 'Mann',
        text: 'Schön wär’s! Der Zug war so überfüllt, dass ich die ganze Zeit stehen musste, und Internet gab es auch keins. Ehrlich gesagt habe ich in dem Moment gedacht: Ab morgen fahre ich wieder schön mit meinem Diesel!'
      },
      {
        speaker: 'Frau',
        text: 'Das kann ich in deinem Ärger zwar verstehen, aber auf der Autobahn stehst du morgens doch auch ständig im Stau. Außerdem kostet Benzin und Parken in der Innenstadt ein Vermögen!'
      },
      {
        speaker: 'Mann',
        text: 'Stimmt schon, billig ist das Auto wirklich nicht. Apropos, du wolltest dein altes Auto doch eigentlich behalten, oder? Ich habe dich letzte Woche gar nicht mehr auf dem Firmenparkplatz gesehen.'
      },
      {
        speaker: 'Frau',
        text: 'Ich habe es tatsächlich vor zwei Monaten verkauft! Es stand eh sechs Tage die Woche nur vor meiner Wohnung herum und hat Versicherung und Reparaturen gekostet. Jetzt fahre ich meine zwölf Kilometer zur Arbeit fast jeden Tag mit meinem neuen E-Bike.'
      },
      {
        speaker: 'Mann',
        text: 'Zwölf Kilometer hin und zwölf zurück? Respekt! Aber macht dir das denn auch Spaß, wenn es draußen kalt ist oder in Strömen regnet?'
      },
      {
        speaker: 'Frau',
        text: 'Mit einer guten Regenjacke und Regenhose ist leichter Regen gar kein Problem. Aber bei starkem Sturm oder Glatteis im Winter steige ich natürlich nicht aufs Rad – dann nehme ich die Straßenbahn. Die Haltestelle ist zum Glück nur fünf Minuten von meiner Wohnung entfernt.'
      },
      {
        speaker: 'Mann',
        text: 'Hm, für dich in der Stadt ist das natürlich super. Bei mir auf dem Dorf fährt der Bus leider nur jede Stunde. Aber ein E-Bike könnte ich zumindest bei schönem Wetter mal testen – unsere Firma bietet doch jetzt dieses Bike-Leasing für Mitarbeiter an, oder?'
      },
      {
        speaker: 'Frau',
        text: 'Ja genau! Darüber habe ich meins auch bekommen. Man zahlt jeden Monat einen kleinen Betrag direkt vom Gehalt, inklusive Versicherung und Inspektion. Nach drei Jahren kann man das Rad dann günstig übernehmen oder ein neues Modell aussuchen.'
      },
      {
        speaker: 'Mann',
        text: 'Das klingt echt fair. Und wie machst du das eigentlich am Wochenende, wenn du mal größere Einkäufe erledigst oder einen Ausflug machst? Fehlt dir das Auto da nicht manchmal?'
      },
      {
        speaker: 'Frau',
        text: 'Ehrlich gesagt viel seltener, als ich gedacht hatte! Für den normalen Einkauf habe ich große Fahrradtaschen. Und letzten Samstag, als ich eine neue Kommode vom Möbelhaus abholen musste, habe ich mir einfach für drei Stunden ein Carsharing-Auto in meiner Straße gemietet. Das hat mich nur zwanzig Euro gekostet.'
      },
      {
        speaker: 'Mann',
        text: 'Nicht schlecht! Vielleicht sollte ich die Bahn heute nicht sofort verfluchen, sondern nächste Woche einfach mal die Personalabteilung wegen des E-Bike-Leasings fragen. Aber erst mal brauche ich jetzt dringend einen starken Kaffee!'
      }
    ],
    questions: [
      {
        id: 'l4-t3-q16',
        kind: 'true-false',
        prompt: {
          en: '16. Ben was late for the meeting today because he was stuck in a traffic jam with his car.',
          bn: '১৬. গাড়ি নিয়ে ট্রাফিক জ্যামে আটকে পড়ায় বেন আজ মিটিংয়ে দেরি করে এসেছে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Eigentlich wollte ich heute ganz umweltfreundlich mit der Regionalbahn kommen, statt mein Auto zu nehmen. Aber auf halber Strecke stand der Zug plötzlich vierzig Minuten auf freier Strecke',
        evidenceSnippet: 'mit der Regionalbahn kommen... stand der Zug plötzlich vierzig Minuten',
        keyword: 'stuck with his car (mit dem Auto im Stau)',
        synonym: 'Regionalbahn... stand vierzig Minuten (regional train stopped 40 minutes)',
        xrayEn: 'Ben did NOT drive today; he took the regional train, which stopped for 40 minutes due to a technical fault.',
        xrayBn: 'বেন আজ গাড়ি নিয়ে আসেনি; সে রিজিওনাল ট্রেনে এসেছিল, যা যান্ত্রিক ত্রুটির কারণে ৪০ মিনিট মাঝপথে দাঁড়িয়ে ছিল।',
        distractorTrap: {
          en: 'Trap: Clara later mentions highway traffic jams as a general argument, and Ben mentions driving his diesel tomorrow.',
          bn: 'ফাঁদ: পরবর্তীতে ক্লারা রাস্তার জ্যামের কথা এবং বেন আগামীকাল গাড়ি চালানোর কথা বলায় বিভ্রান্তি হতে পারে।'
        }
      },
      {
        id: 'l4-t3-q17',
        kind: 'true-false',
        prompt: {
          en: '17. During the train delay, Ben managed to prepare some work on his laptop.',
          bn: '১৭. ট্রেন দেরি করার সময় বেন ল্যাপটপে তার কিছু কাজ এগিয়ে নিতে পেরেছিল।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Schön wär’s! Der Zug war so überfüllt, dass ich die ganze Zeit stehen musste, und Internet gab es auch keins.',
        evidenceSnippet: 'überfüllt... die ganze Zeit stehen musste, und Internet gab es auch keins',
        keyword: 'work during delay (im Zug arbeiten)',
        synonym: 'Schön wär’s! (I wish! — ironic refusal)',
        xrayEn: 'Ben replies sarcastically "I wish!" ("Schön wär’s!") and explains he had to stand the whole time in an overcrowded train with no internet.',
        xrayBn: 'বেন ব্যঙ্গ করে বলে "Schön wär’s!" (তাই যদি হতো!), কারণ প্রচণ্ড ভিড়ের মধ্যে তাকে দাঁড়িয়ে থাকতে হয়েছিল এবং ইন্টারনেটও ছিল না।',
        distractorTrap: {
          en: 'Trap: Recognizing the German idiom "Schön wär’s!" (= definitely not!) is key here.',
          bn: 'ফাঁদ: "Schön wär’s!" কথাটির অর্থ যে "মোটেও তা হয়নি", তা বোঝা খুব জরুরি।'
        }
      },
      {
        id: 'l4-t3-q18',
        kind: 'true-false',
        prompt: {
          en: '18. Clara sold her car two months ago because she rarely used it and it was expensive.',
          bn: '১৮. ক্লারা দুই মাস আগে তার গাড়ি বিক্রি করে দিয়েছে কারণ সে এটি খুব কম ব্যবহার করত এবং খরচ অনেক ছিল।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Ich habe es tatsächlich vor zwei Monaten verkauft! Es stand eh sechs Tage die Woche nur vor meiner Wohnung herum und hat Versicherung und Reparaturen gekostet.',
        evidenceSnippet: 'vor zwei Monaten verkauft... stand sechs Tage die Woche... herum',
        keyword: 'sold her car (Auto verkauft)',
        synonym: 'Versicherung und Reparaturen gekostet (cost insurance and repairs)',
        xrayEn: 'Clara confirms she sold her car two months ago because it sat parked six days a week while still costing money for insurance and repairs.',
        xrayBn: 'ক্লারা জানায় সে দুই মাস আগে গাড়িটি বিক্রি করে দিয়েছে কারণ সপ্তাহে ছয় দিনই ওটা পড়ে থাকত আর বীমা ও মেরামতের খরচ লাগত।',
        distractorTrap: {
          en: 'Trap: Ben thought she wanted to keep her old car ("wolltest... doch behalten"), which Clara corrects.',
          bn: 'ফাঁদ: বেন ভেবেছিল সে গাড়িটা রেখে দেবে, কিন্তু ক্লারা তা বিক্রি করার কথা জানায়।'
        }
      },
      {
        id: 'l4-t3-q19',
        kind: 'true-false',
        prompt: {
          en: '19. Even in heavy storms or icy conditions, Clara always rides her e-bike to work.',
          bn: '১৯. প্রচণ্ড ঝড় বা বরফে পিচ্ছিল রাস্তার মধ্যেও ক্লারা সবসময় ই-বাইক চালিয়েই অফিসে আসে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Aber bei starkem Sturm oder Glatteis im Winter steige ich natürlich nicht aufs Rad – dann nehme ich die Straßenbahn.',
        evidenceSnippet: 'bei starkem Sturm oder Glatteis... nicht aufs Rad – dann nehme ich die Straßenbahn',
        keyword: 'even in storms or ice (auch bei Sturm oder Glatteis)',
        synonym: 'nicht aufs Rad – dann Straßenbahn (not on bike, tram instead)',
        xrayEn: 'While Clara handles light rain with rain gear, in heavy storms or black ice ("Glatteis") she does NOT cycle and takes the tram instead.',
        xrayBn: 'হালকা বৃষ্টিতে রেইন-জ্যাকেট পরে চালালেও প্রচণ্ড ঝড় বা বরফে ("Glatteis") সে সাইকেল না চালিয়ে ট্রামে ("Straßenbahn") আসে।',
        distractorTrap: {
          en: 'Trap: She says light rain ("leichter Regen") is no problem, which might distract from the exception for storms and ice.',
          bn: 'ফাঁদ: হালকা বৃষ্টিতে সমস্যা হয় না বললেও ঝড় ও বরফের ক্ষেত্রে সে ট্রাম ব্যবহার করে।'
        }
      },
      {
        id: 'l4-t3-q20',
        kind: 'true-false',
        prompt: {
          en: '20. In Ben’s village, public buses run every fifteen minutes.',
          bn: '২০. বেনের গ্রামে প্রতি পনেরো মিনিট পরপর পাবলিক বাস পাওয়া যায়।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'Bei mir auf dem Dorf fährt der Bus leider nur jede Stunde.',
        evidenceSnippet: 'auf dem Dorf fährt der Bus leider nur jede Stunde',
        keyword: 'every fifteen minutes (alle fünfzehn Minuten)',
        synonym: 'leider nur jede Stunde (unfortunately only once an hour)',
        xrayEn: 'Ben contrasts Clara’s convenient city tram (5 minutes away) with his village, where the bus unfortunately runs only once an hour ("nur jede Stunde").',
        xrayBn: 'বেন জানায় তার গ্রামে বাস দুর্ভাগ্যবশত প্রতি ঘণ্টায় একবার ("nur jede Stunde") চলে, প্রতি ১৫ মিনিটে নয়।',
        distractorTrap: {
          en: 'Trap: Clara mentioned her tram stop is "fünf Minuten" away, which is walking distance, not bus frequency.',
          bn: 'ফাঁদ: ক্লারার বাসা থেকে ট্রাম স্টপের দূরত্ব ৫ মিনিট—এটি বাসের সময়সূচি নয়।'
        }
      },
      {
        id: 'l4-t3-q21',
        kind: 'true-false',
        prompt: {
          en: '21. With the company’s bike-leasing offer, insurance and maintenance are included in the monthly fee.',
          bn: '২১. কোম্পানির বাইক-লিজিং অফারে মাসিক কিস্তির মধ্যেই বীমা এবং রক্ষণাবেক্ষণ (ইন্সপেকশন) অন্তর্ভুক্ত থাকে।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Richtig',
        evidence: 'Man zahlt jeden Monat einen kleinen Betrag direkt vom Gehalt, inklusive Versicherung und Inspektion.',
        evidenceSnippet: 'inklusive Versicherung und Inspektion',
        keyword: 'insurance and maintenance included (Versicherung und Wartung inklusive)',
        synonym: 'inklusive Versicherung und Inspektion (including insurance and inspection)',
        xrayEn: 'Clara explains that with the company’s bike-leasing plan, a small monthly sum is deducted from the salary and includes both insurance and inspection.',
        xrayBn: 'ক্লারা জানায় কোম্পানির বাইক-লিজিংয়ের মাসিক টাকার মধ্যেই বীমা ("Versicherung") ও ইন্সপেকশন খরচ অন্তর্ভুক্ত থাকে।',
        distractorTrap: {
          en: 'Trap: Notice the word "inklusive" (included) vs. extra charges.',
          bn: 'ফাঁদ: এখানে "inklusive" শব্দটি নিশ্চিত করে যে আলাদা টাকা দিতে হয় না।'
        }
      },
      {
        id: 'l4-t3-q22',
        kind: 'true-false',
        prompt: {
          en: '22. Last Saturday, Clara borrowed a friend’s car to transport a piece of furniture.',
          bn: '২২. গত শনিবার একটি আসবাবপত্র আনার জন্য ক্লারা এক বন্ধুর কাছ থেকে গাড়ি ধার করেছিল।'
        },
        choices: ['Richtig', 'Falsch'],
        answer: 'Falsch',
        evidence: 'als ich eine neue Kommode vom Möbelhaus abholen musste, habe ich mir einfach für drei Stunden ein Carsharing-Auto in meiner Straße gemietet. Das hat mich nur zwanzig Euro gekostet.',
        evidenceSnippet: 'Carsharing-Auto in meiner Straße gemietet... zwanzig Euro gekostet',
        keyword: 'borrowed a friend’s car (Auto von Freunden geliehen)',
        synonym: 'Carsharing-Auto gemietet (rented a car-sharing vehicle)',
        xrayEn: 'Clara did not borrow a friend’s car; she rented a car-sharing car on her street for three hours for 20 euros.',
        xrayBn: 'ক্লারা বন্ধুর গাড়ি ধার করেনি; সে নিজের রাস্তার পাশ থেকে ২০ ইউরোতে তিন ঘণ্টার জন্য একটি কার-শেয়ারিং গাড়ি ভাড়া ("gemietet") করেছিল।',
        distractorTrap: {
          en: 'Trap: Both borrowing and car-sharing solve the same furniture transport problem, so listen carefully for "Carsharing-Auto... gemietet".',
          bn: 'ফাঁদ: আসবাব আনার গল্পটি সত্য হলেও গাড়িটি বন্ধুর ছিল না, ছিল "Carsharing-Auto"।'
        }
      }
    ],
    glossary: {
      überfüllt: {
        word: 'überfüllt',
        meaningEn: 'overcrowded / packed',
        meaningBn: 'অতিরিক্ত ভিড়যুক্ত',
        pluralOrForms: 'Adjektiv'
      },
      ein_Vermögen: {
        word: 'ein Vermögen kosten',
        meaningEn: 'to cost a fortune',
        meaningBn: 'প্রচুর টাকা খরচ হওয়া',
        pluralOrForms: 'Redewendung'
      },
      in_Strömen_regnen: {
        word: 'in Strömen regnen',
        meaningEn: 'to pour with rain / rain cats and dogs',
        meaningBn: 'মুষলধারে বৃষ্টি হওয়া',
        pluralOrForms: 'Redewendung'
      },
      Glatteis: {
        word: 'das Glatteis',
        meaningEn: 'black ice / slippery ice on roads',
        meaningBn: 'রাস্তায় জমে থাকা পিচ্ছিল বরফ',
        article: 'das',
        pluralOrForms: 'ohne Plural'
      },
      Straßenbahn: {
        word: 'die Straßenbahn',
        meaningEn: 'tram / streetcar',
        meaningBn: 'ট্রাম (শহরের রেলগাড়ি)',
        article: 'die',
        pluralOrForms: 'die Straßenbahnen'
      },
      Inspektion: {
        word: 'die Inspektion',
        meaningEn: 'inspection / regular service check',
        meaningBn: 'নিয়মিত কারিগরি পরীক্ষা / সার্ভিসিং',
        article: 'die',
        pluralOrForms: 'die Inspektionen'
      },
      Kommode: {
        word: 'die Kommode',
        meaningEn: 'chest of drawers / dresser',
        meaningBn: 'ড্রয়ারযুক্ত আলমারি (কমোড)',
        article: 'die',
        pluralOrForms: 'die Kommoden'
      },
      verfluchen: {
        word: 'verfluchen',
        meaningEn: 'to curse / condemn',
        meaningBn: 'অভিশাপ দেওয়া / প্রচণ্ড বিরক্ত হয়ে গালমন্দ করা',
        pluralOrForms: 'verflucht, verfluchte, hat verflucht'
      }
    }
  },

  // ============================================================================
  // TEIL 4: Radio-Talkshow („Verkehrswende: Bahn, Rad oder Auto?“) — Fragen 23 bis 30
  // ============================================================================
  {
    id: 'hoeren-b1-l4-t4',
    lessonNumber: 4,
    part: 4,
    level: 'B1',
    title: 'Teil 4: Radiodiskussion „Brauchen wir autofreie Innenstädte?“',
    titleBn: 'পর্ব ৪: রেডিও টকশো "শহরের কেন্দ্রগুলো কি গাড়িমুক্ত হওয়া উচিত?"',
    instruction: {
      en: 'You will hear a radio talk show twice. The moderator (Herr Bauer) is discussing sustainable mobility with Dr. Katharina Meier (transport researcher) and Oliver Hartmann (commuter from a rural region and drivers’ club board member). For statements 23 to 30, decide who says what: a) Moderator, b) Dr. Katharina Meier (Gast 1), or c) Oliver Hartmann (Gast 2).',
      bn: 'আপনি একটি রেডিও টকশো দুইবার শুনবেন। মডারেটর (হের বাউয়ার) কথা বলছেন পরিবহন গবেষক ড. কাটারিনা মাইয়ার (Gast 1) এবং গ্রামীণ এলাকার যাত্রী ও গাড়িচালক সংস্থার প্রতিনিধি অলিভার হার্টমান (Gast 2)-এর সাথে। ২৩ থেকে ৩০ নম্বর প্রশ্নে প্রতিটি কথা কে বলেছেন তা বেছে নিন: a) মডারেটর, b) ড. কাটারিনা মাইয়ার, নাকি c) অলিভার হার্টমান।'
    },
    playLimit: 2,
    strategyTip: {
      en: 'In Teil 4, match each viewpoint to the right persona: Dr. Meier (Gast 1) favors car-free city centers, wider bike lanes, and better trains; Oliver Hartmann (Gast 2) defends rural commuters who depend on cars and warns local shops could lose customers; the Moderator guides the debate and reads listener messages.',
      bn: 'Teil 4-এ বক্তাদের মূল অবস্থান মনে রাখুন: ড. মাইয়ার (Gast 1) গাড়িমুক্ত শহর, প্রশস্ত সাইকেল লেন ও উন্নত ট্রেনের পক্ষে; অলিভার হার্টমান (Gast 2) গ্রামের যাত্রীদের গাড়ির প্রয়োজনীয়তা ও শহরের দোকানদারদের ক্ষতির আশঙ্কার কথা বলেন; আর মডারেটর আলোচনা চালিয়ে নেন এবং শ্রোতাদের বার্তা পড়েন।'
    },
    dialogue: [
      {
        speaker: 'Moderator',
        text: 'Herzlich willkommen zu unserem Diskussionsthema „Mobil in die Zukunft“! Mein Name ist Christian Bauer. Kaum ein Thema sorgt in Deutschland für so viele Diskussionen wie die Frage: Wie kommen wir umweltfreundlich und trotzdem zuverlässig von A nach B? Immer mehr Städte planen autofreie Innenstädte, während Pendler über unpünktliche Züge klagen. Darüber spreche ich heute mit Dr. Katharina Meier, Verkehrsforscherin an der Technischen Universität, und mit Oliver Hartmann, der täglich aus einem kleinen Dorf in die Stadt pendelt und sich im regionalen Autofahrerverband engagiert. Guten Abend!'
      },
      {
        speaker: 'Gast 1',
        text: 'Guten Abend, Herr Bauer!'
      },
      {
        speaker: 'Gast 2',
        text: 'Hallo, ich freue mich auf ein faires Gespräch!'
      },
      {
        speaker: 'Moderator',
        text: 'Frau Dr. Meier, viele Großstädte wollen Privatwagen komplett aus dem Zentrum verbannen und Parkplätze durch Radwege ersetzen. Geht das nicht zu weit?'
      },
      {
        speaker: 'Gast 1',
        text: 'Überhaupt nicht! Wenn man sich europäische Vorbilder wie Kopenhagen oder Paris anschaut, sieht man sofort die Vorteile: Weniger Lärm, bessere Luft und viel mehr Platz für Cafés, Bäume und sichere Fußwege. In den Innenstädten gehören heute über die Hälfte der Straßenflächen parkenden Autos, die dreiundzwanzig Stunden am Tag nur herumstehen. Diesen wertvollen Raum müssen wir den Menschen zurückgeben.'
      },
      {
        speaker: 'Gast 2',
        text: 'In einer riesigen Metropole mit U-Bahn alle drei Minuten klingt das toll, Frau Meier. Aber ich wohne fünfundzwanzig Kilometer außerhalb. Wenn ich morgens zur Arbeit fahre oder meine Kinder zum Sport bringe, bin ich auf mein Auto angewiesen. Wenn Städte plötzlich alle Parkhäuser schließen, können Leute vom Land gar nicht mehr in die Innenstadt kommen – und genau das schadet am Ende den kleinen Geschäften und Restaurants dort!'
      },
      {
        speaker: 'Moderator',
        text: 'Das ist eine große Sorge vieler Einzelhändler. Frau Dr. Meier, droht den Geschäften tatsächlich der Verlust von Kunden, wenn Autos draußen bleiben?'
      },
      {
        speaker: 'Gast 1',
        text: 'Unsere Studien zeigen genau das Gegenteil, Herr Hartmann! In Fußgängerzonen ohne Autoverkehr bleiben die Menschen deutlich länger und geben sogar mehr Geld in kleinen Läden und Bäckereien aus als Autofahrer, die schnell durchfahren. Natürlich darf niemand vom Land ausgeschlossen werden: Deshalb brauchen wir an den Stadträndern große kostenlose Park-and-Ride-Plätze mit schnellen S-Bahn-Verbindungen direkt ins Zentrum.'
      },
      {
        speaker: 'Gast 2',
        text: 'Gegen gute Park-and-Ride-Anlagen habe ich überhaupt nichts – im Gegenteil! Aber seien wir ehrlich: Solange die Züge ständig ausfallen oder verspätet sind, steigen die Leute nicht freiwillig um. Erst letzten Monat habe ich zweimal einen wichtigen Arzttermin verpasst, weil meine Regionalbahn einfach ausgefallen ist. Bevor man Autofahrer mit teuren Parkgebühren bestraft, muss die Bahn erst mal pünktlich und sauber funktionieren.'
      },
      {
        speaker: 'Moderator',
        text: 'Ein deutliches Wort zur Zuverlässigkeit der Bahn! Gerade kommt eine E-Mail von unserer Hörerin Sandra aus Dortmund rein. Sie schreibt: „Ich fahre gerne Fahrrad, aber auf vielen Hauptstraßen gibt es nur schmale aufgemalte Streifen direkt neben den Lastwagen. Ich fühle mich dort einfach unsicher.“ Frau Dr. Meier, warum baut man nicht einfach mehr geschützte Radwege?'
      },
      {
        speaker: 'Gast 1',
        text: 'Sandra hat völlig recht! Farbe auf dem Asphalt schützt niemanden vor einem abbiegenden LKW. Wir brauchen baulich getrennte Radwege, also mit einer echten Kante oder Grünstreifen zur Autospur. Solange Kinder oder ältere Menschen Angst vor dem Verkehr haben, bleiben sie natürlich lieber im sicheren Auto.'
      },
      {
        speaker: 'Gast 2',
        text: 'Da stimme ich sogar zu! Wenn Radfahrer ihre eigenen sicheren Wege haben, müssen auch Autofahrer nicht mehr nervös überholen – das entspannt die Situation für alle. Trotzdem glaube ich, dass das Auto auf dem Land auch in zwanzig Jahren unverzichtbar bleibt. Die Lösung dort sind aber nicht Verbote, sondern bezahlbare Elektroautos und genug Ladestationen in jedem Dorf.'
      },
      {
        speaker: 'Moderator',
        text: 'Elektroautos auf dem Land sind ein wichtiges Stichwort. Aber reichen Elektroautos für das Klima wirklich aus, Frau Dr. Meier?'
      },
      {
        speaker: 'Gast 1',
        text: 'Sie sind zwar besser für das Klima als alte Benziner, aber ein Elektroauto verbraucht beim Fahren und Parken genauso viel Platz wie jedes andere Auto! Deshalb lösen E-Autos allein keinen einzigen Stau in den Städten. Wir brauchen insgesamt weniger Fahrzeuge und viel mehr geteilte Mobilität wie Carsharing oder moderne Rufbusse auf dem Land.'
      },
      {
        speaker: 'Gast 2',
        text: 'Solche Rufbusse, die man per App bestellt, haben wir seit kurzem im Nachbarkreis – meine Mutter nutzt das ständig für ihre Einkäufe und ist begeistert. Wenn Politik und Städte zuerst solche praktischen Alternativen schaffen und erst danach über Einschränkungen sprechen, ziehen auch die Menschen auf dem Land gerne mit!'
      },
      {
        speaker: 'Moderator',
        text: 'Auf diesen gemeinsamen Nenner können wir uns am Ende dieser lebhaften Runde einigen: Erst gute Alternativen schaffen, dann verändern! Vielen Dank an Dr. Katharina Meier und Oliver Hartmann!'
      }
    ],
    questions: [
      {
        id: 'l4-t4-q23',
        kind: 'multiple-choice',
        prompt: {
          en: '23. Over half of city-center street space is currently occupied by parked cars that sit unused most of the day.\na) Moderator (Christian Bauer)\nb) Dr. Katharina Meier (Gast 1)\nc) Oliver Hartmann (Gast 2)',
          bn: '২৩. শহরের কেন্দ্রের অর্ধেকের বেশি রাস্তার জায়গা বর্তমানে এমন সব পার্ক করা গাড়ি দখল করে আছে যেগুলো দিনের প্রায় পুরো সময়ই পড়ে থাকে।\na) মডারেটর (ক্রিশ্চিয়ান বাউয়ার)\nb) ড. কাটারিনা মাইয়ার (Gast 1)\nc) অলিভার হার্টমান (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'In den Innenstädten gehören heute über die Hälfte der Straßenflächen parkenden Autos, die dreiundzwanzig Stunden am Tag nur herumstehen.',
        evidenceSnippet: 'über die Hälfte der Straßenflächen parkenden Autos',
        keyword: 'parked cars / half of street space (parkende Autos / Hälfte der Straßenflächen)',
        synonym: '23 Stunden am Tag nur herumstehen (sit around 23 hours a day)',
        xrayEn: 'Dr. Katharina Meier (Gast 1) argues for car-free city centers by pointing out how much valuable urban space is wasted on parked cars.',
        xrayBn: 'ড. কাটারিনা মাইয়ার (Gast 1) গাড়িমুক্ত শহরের পক্ষে যুক্তি দিয়ে বলেন, দিনের ২৩ ঘণ্টা পড়ে থাকা পার্ক করা গাড়িগুলো রাস্তার অর্ধেকের বেশি জায়গা দখল করে রাখে।',
        distractorTrap: {
          en: 'Trap: The Moderator first asks whether replacing parking spaces with bike lanes goes too far, and Meier gives this statistic in response.',
          bn: 'ফাঁদ: মডারেটর পার্কিংয়ের জায়গায় সাইকেল লেন তৈরির প্রশ্ন তোলেন, আর পরিসংখ্যানসহ উত্তরটি ড. মাইয়ার দেন।'
        }
      },
      {
        id: 'l4-t4-q24',
        kind: 'multiple-choice',
        prompt: {
          en: '24. Closing all parking garages in cities hurts small shops and restaurants because rural customers cannot come anymore.\na) Moderator (Christian Bauer)\nb) Dr. Katharina Meier (Gast 1)\nc) Oliver Hartmann (Gast 2)',
          bn: '২৪. শহরের সব পার্কিং গ্যারেজ বন্ধ করে দিলে গ্রামের ক্রেতারা আসতে পারবেন না, যা ছোট দোকান ও রেস্তোরাঁগুলোর ক্ষতি করবে।\na) মডারেটর (ক্রিশ্চিয়ান বাউয়ার)\nb) ড. কাটারিনা মাইয়ার (Gast 1)\nc) অলিভার হার্টমান (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Wenn Städte plötzlich alle Parkhäuser schließen, können Leute vom Land gar nicht mehr in die Innenstadt kommen – und genau das schadet am Ende den kleinen Geschäften und Restaurants dort!',
        evidenceSnippet: 'schadet am Ende den kleinen Geschäften und Restaurants dort',
        keyword: 'hurts small shops (schadet den kleinen Geschäften)',
        synonym: 'Parkhäuser schließen / Leute vom Land (close parking garages / rural people)',
        xrayEn: 'Oliver Hartmann (Gast 2) warns that eliminating downtown parking harms local shops and restaurants because commuters from the countryside rely on cars.',
        xrayBn: 'অলিভার হার্টমান (Gast 2) সতর্ক করেন যে সব পার্কিং বন্ধ করলে গ্রামের মানুষেরা শহরে আসতে পারবেন না এবং এতে ছোট দোকান ও রেস্তোরাঁর ক্ষতি হবে।',
        distractorTrap: {
          en: 'Trap: The Moderator repeats the concern of shopkeepers right after, and Meier disagrees with it—so credit the original claim to Hartmann.',
          bn: 'ফাঁদ: মডারেটর ও ড. মাইয়ার পরবর্তীতে দোকানদারদের প্রসঙ্গ নিয়ে কথা বললেও মূল আশঙ্কাটি অলিভার হার্টমান প্রকাশ করেছেন।'
        }
      },
      {
        id: 'l4-t4-q25',
        kind: 'multiple-choice',
        prompt: {
          en: '25. Studies prove that shoppers actually spend more money in car-free pedestrian zones than drivers do.\na) Moderator (Christian Bauer)\nb) Dr. Katharina Meier (Gast 1)\nc) Oliver Hartmann (Gast 2)',
          bn: '২৫. গবেষণায় দেখা গেছে যে গাড়িমুক্ত পথচারী এলাকায় ক্রেতারা গাড়িচালকদের চেয়ে বরং বেশি টাকা খরচ করেন।\na) মডারেটর (ক্রিশ্চিয়ান বাউয়ার)\nb) ড. কাটারিনা মাইয়ার (Gast 1)\nc) অলিভার হার্টমান (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Unsere Studien zeigen genau das Gegenteil, Herr Hartmann! In Fußgängerzonen ohne Autoverkehr bleiben die Menschen deutlich länger und geben sogar mehr Geld in kleinen Läden und Bäckereien aus',
        evidenceSnippet: 'Fußgängerzonen ohne Autoverkehr... geben sogar mehr Geld... aus',
        keyword: 'spend more money (mehr Geld ausgeben)',
        synonym: 'Studien zeigen das Gegenteil (studies show the opposite)',
        xrayEn: 'Dr. Katharina Meier (Gast 1) refutes Hartmann’s concern with research showing pedestrian zones boost sales in small shops and bakeries.',
        xrayBn: 'ড. কাটারিনা মাইয়ার (Gast 1) গবেষণার উদাহরণ দিয়ে বলেন, গাড়িমুক্ত এলাকায় মানুষ বেশি সময় থাকেন এবং ছোট দোকান ও বেকারিতে বেশি খরচ করেন।',
        distractorTrap: {
          en: 'Trap: She directly addresses "Herr Hartmann!" at the start, so be careful not to pick Hartmann.',
          bn: 'ফাঁদ: তিনি "Herr Hartmann!" বলে কথা শুরু করেন, তাই বক্তা হিসেবে ড. মাইয়ারকে আলাদা করে চিনুন।'
        }
      },
      {
        id: 'l4-t4-q26',
        kind: 'multiple-choice',
        prompt: {
          en: '26. Because of unreliable regional trains, he recently missed two important doctor’s appointments.\na) Moderator (Christian Bauer)\nb) Dr. Katharina Meier (Gast 1)\nc) Oliver Hartmann (Gast 2)',
          bn: '২৬. রিজিওনাল ট্রেনের অনির্ভরযোগ্যতার কারণে সম্প্রতি তাকে দুইবার গুরুত্বপূর্ণ ডাক্তারের অ্যাপয়েন্টমেন্ট মিস করতে হয়েছে।\na) মডারেটর (ক্রিশ্চিয়ান বাউয়ার)\nb) ড. কাটারিনা মাইয়ার (Gast 1)\nc) অলিভার হার্টমান (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Erst letzten Monat habe ich zweimal einen wichtigen Arzttermin verpasst, weil meine Regionalbahn einfach ausgefallen ist.',
        evidenceSnippet: 'zweimal einen wichtigen Arzttermin verpasst, weil meine Regionalbahn einfach ausgefallen ist',
        keyword: 'missed doctor’s appointments (Arzttermin verpasst)',
        synonym: 'Regionalbahn einfach ausgefallen (regional train simply canceled)',
        xrayEn: 'Oliver Hartmann (Gast 2) shares a personal experience of missing two doctor’s appointments last month due to train cancellations.',
        xrayBn: 'অলিভার হার্টমান (Gast 2) তাঁর ব্যক্তিগত অভিজ্ঞতা থেকে বলেন, গত মাসে ট্রেন বাতিল হওয়ায় তিনি দুইবার ডাক্তারের অ্যাপয়েন্টমেন্ট মিস করেছেন।',
        distractorTrap: {
          en: 'Trap: He begins by agreeing with Park-and-Ride ("Gegen gute Park-and-Ride-Anlagen habe ich überhaupt nichts"), before pivoting with "Aber seien wir ehrlich".',
          bn: 'ফাঁদ: শুরুতে পার্ক-অ্যান্ড-রাইডের প্রশংসা করলেও পরে ট্রেনের দুরবস্থার উদাহরণ দেন হার্টমান।'
        }
      },
      {
        id: 'l4-t4-q27',
        kind: 'multiple-choice',
        prompt: {
          en: '27. Who brings in an email from a listener who feels unsafe cycling next to trucks?\na) Moderator (Christian Bauer)\nb) Dr. Katharina Meier (Gast 1)\nc) Oliver Hartmann (Gast 2)',
          bn: '২৭. ট্রাকের পাশ দিয়ে সাইকেল চালাতে অনিরাপদ বোধ করা এক শ্রোতার ইমেইল কে আলোচনায় পড়ে শোনান?\na) মডারেটর (ক্রিশ্চিয়ান বাউয়ার)\nb) ড. কাটারিনা মাইয়ার (Gast 1)\nc) অলিভার হার্টমান (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'a',
        evidence: 'Gerade kommt eine E-Mail von unserer Hörerin Sandra aus Dortmund rein. Sie schreibt: „Ich fahre gerne Fahrrad, aber auf vielen Hauptstraßen gibt es nur schmale aufgemalte Streifen direkt neben den Lastwagen. Ich fühle mich dort einfach unsicher.“',
        evidenceSnippet: 'Gerade kommt eine E-Mail von unserer Hörerin Sandra aus Dortmund rein',
        keyword: 'listener’s email (E-Mail einer Hörerin)',
        synonym: 'Sandra aus Dortmund / neben den Lastwagen unsicher',
        xrayEn: 'The Moderator (Christian Bauer) reads out listener Sandra’s email from Dortmund about feeling unsafe on painted bike lanes next to trucks.',
        xrayBn: 'মডারেটর (ক্রিশ্চিয়ান বাউয়ার) ডর্টমুন্ডের শ্রোতা সান্দ্রার ইমেইলটি পড়ে শোনান, যেখানে সে ট্রাকের পাশে সাইকেল চালাতে ভয়ের কথা লিখেছে।',
        distractorTrap: {
          en: 'Trap: Both guests react to Sandra’s point immediately afterwards, so identify the person who introduced the email.',
          bn: 'ফাঁদ: উভয় অতিথি এরপরে সান্দ্রার বক্তব্যের প্রতিক্রিয়া জানান, কিন্তু ইমেইলটি পড়ে শুনিয়েছেন মডারেটর।'
        }
      },
      {
        id: 'l4-t4-q28',
        kind: 'multiple-choice',
        prompt: {
          en: '28. Paint on the asphalt does not protect cyclists; bike lanes must be physically separated from car traffic.\na) Moderator (Christian Bauer)\nb) Dr. Katharina Meier (Gast 1)\nc) Oliver Hartmann (Gast 2)',
          bn: '২৮. রাস্তার পিচের ওপর আঁকা রং সাইকেলচালকদের সুরক্ষা দেয় না; গাড়ির লেন থেকে সাইকেল লেন ভৌতভাবে আলাদা হতে হবে।\na) মডারেটর (ক্রিশ্চিয়ান বাউয়ার)\nb) ড. কাটারিনা মাইয়ার (Gast 1)\nc) অলিভার হার্টমান (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'Farbe auf dem Asphalt schützt niemanden vor einem abbiegenden LKW. Wir brauchen baulich getrennte Radwege, also mit einer echten Kante oder Grünstreifen zur Autospur.',
        evidenceSnippet: 'Farbe auf dem Asphalt schützt niemanden... brauchen baulich getrennte Radwege',
        keyword: 'paint does not protect / physically separated (Farbe schützt nicht / baulich getrennt)',
        synonym: 'mit einer echten Kante oder Grünstreifen (with a curb or green strip)',
        xrayEn: 'Dr. Katharina Meier (Gast 1) agrees with the listener and demands structurally separated bike paths ("baulich getrennte Radwege") instead of mere painted lines.',
        xrayBn: 'ড. কাটারিনা মাইয়ার (Gast 1) বলেন, পিচের ওপর শুধু রং সাইকেলচালকদের রক্ষা করে না, বরং গাড়ির লেন থেকে আলাদা নির্মিত সাইকেল পথ ("baulich getrennte Radwege") দরকার।',
        distractorTrap: {
          en: 'Trap: Hartmann agrees with her right after ("Da stimme ich sogar zu!"), but Meier made the point about paint and physical separation.',
          bn: 'ফাঁদ: হার্টমান পরের কথায় একমত হলেও রঙের বদলে আলাদা পথ নির্মাণের বক্তব্যটি ড. মাইয়ারের।'
        }
      },
      {
        id: 'l4-t4-q29',
        kind: 'multiple-choice',
        prompt: {
          en: '29. Electric cars do not solve urban traffic jams because they take up just as much space as regular cars.\na) Moderator (Christian Bauer)\nb) Dr. Katharina Meier (Gast 1)\nc) Oliver Hartmann (Gast 2)',
          bn: '২৯. ইলেকট্রিক গাড়ি শহরের যানজট সমস্যার সমাধান করতে পারে না, কারণ এগুলো সাধারণ গাড়ির মতোই একই পরিমাণ জায়গা দখল করে।\na) মডারেটর (ক্রিশ্চিয়ান বাউয়ার)\nb) ড. কাটারিনা মাইয়ার (Gast 1)\nc) অলিভার হার্টমান (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'b',
        evidence: 'ein Elektroauto verbraucht beim Fahren und Parken genauso viel Platz wie jedes andere Auto! Deshalb lösen E-Autos allein keinen einzigen Stau in den Städten.',
        evidenceSnippet: 'verbraucht... genauso viel Platz... lösen E-Autos allein keinen einzigen Stau',
        keyword: 'electric cars take up same space / don’t solve traffic jams (Elektroautos / Platz / Stau)',
        synonym: 'genauso viel Platz wie jedes andere Auto (just as much space as any other car)',
        xrayEn: 'Dr. Katharina Meier (Gast 1) points out that e-cars still require the same road and parking space and therefore cannot solve city congestion alone.',
        xrayBn: 'ড. কাটারিনা মাইয়ার (Gast 1) বলেন, ই-কার জলবায়ুর জন্য ভালো হলেও জায়গা তো একই লাগে—তাই শুধু ইলেকট্রিক গাড়ি শহরের যানজট কমাতে পারবে না।',
        distractorTrap: {
          en: 'Trap: Hartmann brought up electric cars in the countryside just before, and the Moderator passed the question to Dr. Meier.',
          bn: 'ফাঁদ: হার্টমান আগে গ্রামের জন্য ই-কারের কথা বলেছিলেন, কিন্তু জায়গার সমস্যা ও যানজট নিয়ে যুক্তিটি ড. মাইয়ার দিয়েছেন।'
        }
      },
      {
        id: 'l4-t4-q30',
        kind: 'multiple-choice',
        prompt: {
          en: '30. On-demand buses ordered via an app are working very well for people in the neighboring district, including his mother.\na) Moderator (Christian Bauer)\nb) Dr. Katharina Meier (Gast 1)\nc) Oliver Hartmann (Gast 2)',
          bn: '৩০. অ্যাপের মাধ্যমে অর্ডার করা যায় এমন অন-ডিমান্ড বাস (Rufbusse) পাশের এলাকায় খুব ভালো কাজ করছে এবং তার মা এটি ব্যবহার করে খুবই খুশি।\na) মডারেটর (ক্রিশ্চিয়ান বাউয়ার)\nb) ড. কাটারিনা মাইয়ার (Gast 1)\nc) অলিভার হার্টমান (Gast 2)'
        },
        choices: ['a', 'b', 'c'],
        answer: 'c',
        evidence: 'Solche Rufbusse, die man per App bestellt, haben wir seit kurzem im Nachbarkreis – meine Mutter nutzt das ständig für ihre Einkäufe und ist begeistert.',
        evidenceSnippet: 'Rufbusse, die man per App bestellt... meine Mutter nutzt das ständig',
        keyword: 'on-demand buses / mother uses it (Rufbusse / meine Mutter)',
        synonym: 'im Nachbarkreis / begeistert (in the neighboring district / thrilled)',
        xrayEn: 'Oliver Hartmann (Gast 2) reacts positively to Meier’s mention of on-demand buses ("Rufbusse"), sharing that his mother uses them enthusiastically in the neighboring district.',
        xrayBn: 'অলিভার হার্টমান (Gast 2) জানান পাশের জেলায় অ্যাপ-ভিত্তিক এই "Rufbusse" চালু হয়েছে এবং তাঁর মা কেনাকাটার জন্য নিয়মিত এটি ব্যবহার করে দারুণ খুশি।',
        distractorTrap: {
          en: 'Trap: Dr. Meier first mentions "Rufbusse auf dem Land", but Hartmann gives the real-life example about the neighboring district and his mother.',
          bn: 'ফাঁদ: ড. মাইয়ার "Rufbusse"-এর ধারণাটি উল্লেখ করলেও পাশের এলাকা ও নিজের মায়ের উদাহরণটি অলিভার হার্টমান দিয়েছেন।'
        }
      }
    ],
    glossary: {
      Verkehrswende: {
        word: 'die Verkehrswende',
        meaningEn: 'transport transition (shift toward sustainable mobility)',
        meaningBn: 'পরিবেশবান্ধব পরিবহন ব্যবস্থায় রূপান্তর',
        article: 'die',
        pluralOrForms: 'ohne Plural'
      },
      verbannen: {
        word: 'verbannen',
        meaningEn: 'to ban / banish',
        meaningBn: 'নিষিদ্ধ করা / বিতাড়িত করা',
        pluralOrForms: 'verbannt, verbannte, hat verbannt'
      },
      angewiesen_sein: {
        word: 'angewiesen sein (auf)',
        meaningEn: 'to depend on / rely on',
        meaningBn: 'নির্ভরশীল হওয়া',
        pluralOrForms: 'ist angewiesen, war angewiesen'
      },
      Einzelhändler: {
        word: 'der Einzelhändler',
        meaningEn: 'retailer / shopkeeper',
        meaningBn: 'খুচরা ব্যবসায়ী / দোকানদার',
        article: 'der',
        pluralOrForms: 'die Einzelhändler'
      },
      Fußgängerzone: {
        word: 'die Fußgängerzone',
        meaningEn: 'pedestrian zone (car-free shopping street)',
        meaningBn: 'শুধুমাত্র পথচারীদের জন্য এলাকা',
        article: 'die',
        pluralOrForms: 'die Fußgängerzonen'
      },
      ausfallen: {
        word: 'ausfallen',
        meaningEn: 'to be canceled (train/class/event)',
        meaningBn: 'বাতিল হওয়া (ট্রেন/ক্লাস)',
        pluralOrForms: 'fällt aus, fiel aus, ist ausgefallen'
      },
      baulich_getrennt: {
        word: 'baulich getrennt',
        meaningEn: 'physically / structurally separated',
        meaningBn: 'কাঠামোগতভাবে বা স্থায়ীভাবে পৃথক করা',
        pluralOrForms: 'Adjektiv-Kombination'
      },
      Rufbus: {
        word: 'der Rufbus',
        meaningEn: 'on-demand bus (booked by phone/app)',
        meaningBn: 'চাহিদা অনুযায়ী কল বা অ্যাপে বুক করা বাস',
        article: 'der',
        pluralOrForms: 'die Rufbusse'
      },
      gemeinsamer_Nenner: {
        word: 'der gemeinsame Nenner',
        meaningEn: 'common ground / common denominator',
        meaningBn: 'সর্বসম্মত ভিত্তি / ঐকমত্যের জায়গা',
        article: 'der',
        pluralOrForms: 'die gemeinsamen Nenner'
      }
    }
  }
]