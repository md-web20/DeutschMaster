import type { GrammarRule } from '../../../types/grammar'


const b1Kapitel16: GrammarRule = {
  id: 'b1-kap-16-passiv-2-vergangenheit',
  level: 'B1',
  chapter: 'Kapitel 16',
  category: 'Passiv',
  titleDe: 'Passiv II: Präteritum Passiv (wurde) & Perfekt Passiv (ist ... worden)',
  titleBn: 'অতীতের কর্মবাচ্য (Passiv II): লিখিত „wurde“ বনাম কথ্য „ist ... worden“ ও „worden vs. geworden“',
  titleEn: 'Passive Voice II: Past Passive (wurde) & Present Perfect Passive (ist ... worden)',
  formula:
    '১) Präteritum Passiv (রিপোর্ট/সংবাদ/লেখা): Subjekt + wurde / wurden (Pos 2) + ... + Partizip II (Ende)\n' +
    '   • Nebensatz: ..., weil / dass + Subjekt + ... + Partizip II + wurde / wurden\n' +
    '২) Perfekt Passiv (কথাবার্তা/ঘোষণা): Subjekt + ist / sind (sein!) + ... + Partizip II + worden (Ende!)\n' +
    '   • Nebensatz: ..., weil / dass + Subjekt + ... + Partizip II + worden + ist / sind (একদম শেষে!)',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "একটি ক্রিয়ার গায়ে দুটি ge- বসে না!":\n' +
    'Kapitel 15-এ আমরা বর্তমানের কাজ (`wird repariert`) শিখেছি। এবার কাজটা যদি **গতকাল বা অতীতে** করা হয়ে থাকে, তাহলে জার্মানে দুটি রূপ আছে—আর দুটির ব্যবহার ও চেহারা খুব পরিষ্কার:\n\n' +
    '১) Präteritum Passiv (`wurde / wurden + Partizip II`) — খবরের কাগজ, গল্প, চিঠি ও পরীক্ষার রাজা!\n' +
    '   • বর্তমানের `wird` বদলে হয়ে যায় **`wurde`** (আর `werden` বদলে **`wurden`**)।\n' +
    '   • কনজুগেশন: ich **wurde**, du **wurdest**, er/sie/es **wurde**, wir **wurden**, ihr **wurdet**, sie/Sie **wurden**।\n' +
    '   • 🚨 **Umlaut সতর্কতা (`wurde` vs `würde`)**: `wurde` (u দিয়ে) = বাস্তব অতীতের কাজ ("করা হয়েছিল")। আর `würde` (ü দিয়ে) = Konjunktiv II ("করা হতো / করতাম")! পড়ার সময় একটি ডট (`¨`) পুরো অর্থ বদলে দেয়!\n' +
    '   • লেখা ও পরীক্ষায় কেন `wurde` সেরা? কারণ এতে মাত্র ২টি ক্রিয়া থাকে (`wurde ... gebaut`), তাই বাক্য ছোট ও ঝকঝকে থাকে! (বিশেষত যখন `nachdem` বা `als` দিয়ে লিখবে)।\n\n' +
    '২) Perfekt Passiv (`ist / sind + Partizip II + worden`) — কথাবার্তা ও তাৎক্ষণিক ফলাফলের রূপ!\n' +
    '   • ⚠️ **কেন `ist / sind`, কখনো `hat` নয়?** কারণ মূল সহায়ক ক্রিয়া হলো `werden` (অবস্থার পরিবর্তন)—তাই Perfekt Passiv-এ সর্বদা **`sein`** (`bin, bist, ist, sind, seid`) বসবে, ভুলেও `haben` নয়!\n' +
    '   • 💎 **`worden` নাকি `geworden`? (B1 পরীক্ষার #১ মরণফাঁদ!):**\n' +
    '     – **Passiv-এ সবসময় `worden` (`ge-` ছাড়া!)**: যখন বাক্যে আগেই একটি মূল ক্রিয়ার Partizip II (`repariert, gebaut, geschickt`) আছে, তখন দুটি ভারী শব্দ পাশাপাশি বসবে না—তাই `geworden`-এর `ge-` কেটে হয়ে যায় **`worden`**!\n' +
    '       ✅ "Das Auto **ist** gestern **repariert worden**." (গাড়িটি মেরামত করা হয়েছে!)\n' +
    '     – **Aktiv-এ সবসময় `geworden` (`ge-` সহ!)**: যখন বাক্যে আর কোনো মূল ক্রিয়ার Partizip II নেই (অর্থাৎ `werden` নিজেই মূল ক্রিয়া = "হয়ে ওঠা"), তখন সেটি **`geworden`** থাকবে!\n' +
    '       ✅ "Lukas **ist** Programmierer **geworden**." / "Es **ist** kalt **geworden**."\n' +
    '   • **Nebensatz-এ ৩ ক্রিয়ার ক্রম:** `ist/sind` একদম শেষে `worden`-এরও পরে বসবে! ✅ "..., weil der Fehler endlich **behoben worden ist**."\n\n' +
    '🔍 সূক্ষ্ম B1-পার্থক্য — `wurde geschlossen` vs `war geschlossen` (কাজ বনাম অবস্থা!):\n' +
    '   • "Die Tür **wurde** um 18 Uhr **geschlossen**." = সন্ধ্যা ৬টায় কেউ দরজাটা বন্ধ **করেছিল** (ঘটনা/প্রক্রিয়া — Vorgangspassiv)।\n' +
    '   • "Als ich um 19 Uhr kam, **war** die Tür schon **geschlossen**." = ৭টায় যখন এলাম, দরজাটা **বন্ধ অবস্থায় ছিল** (ফলাফল/অবস্থা — Zustandspassiv) [অথবা গভীর অতীতে: `war geschlossen worden`]!\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Gestern hat ein Techniker unseren Server repariert. Danach haben wir weiter gearbeitet."\n' +
    '• B1 (৯০%+ Elite): "Unser Server wurde gestern von einem Techniker repariert." অথবা "Nachdem unser Server repariert worden war, konnten wir sofort weiterarbeiten."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen: সংবাদ ও রিপোর্টে ৮০% অতীত বাক্য `wurde ... -t/-en` কাঠামোতে থাকে! প্রশ্নে Aktiv থাকলে (`Die Polizei sperrte die Straße`) টেক্সটে থাকবে Passiv (`Die Straße wurde gesperrt`)।\n' +
    '• Hören: রেডিও বা অফিস অ্যানাউন্সমেন্টে "Der Zug ist umgeleitet worden" বা "Der Termin wurde verschoben"—দুটোই অতীত বোঝায়!\n' +
    '• Schreiben (Teil 1 — কোনো অভিজ্ঞতা বা অভিযোগের চিঠি): "Mein Laptop **wurde** zu spät **geliefert**" এবং "Das Problem **ist** bis heute nicht **gelöst worden**" লিখলে পরীক্ষক সরাসরি উচ্চ গ্রেড দেবেন!',
  explanationEn:
    'To express the passive voice in the past, German offers two structures: Präteritum Passiv ("wurde/wurden + Partizip II") and Perfekt Passiv ("ist/sind + Partizip II + worden"). Präteritum Passiv is the sleek standard in written reports, news, and formal B1 writing (be careful not to confuse "wurde" with Konjunktiv II "würde"). Perfekt Passiv is frequent in spoken German and announcements; it ALWAYS uses the auxiliary "sein" (never "haben") and ALWAYS drops the "ge-" prefix from "geworden" to become "worden" when another Partizip II is present ("Das Auto ist repariert worden"). Use "geworden" only in the active voice meaning "to become" ("Er ist Arzt geworden"). In subordinate clauses, the conjugated auxiliary ("wurde" or "ist/sind") moves to the very end.',
  tables: [
    {
      title: '১. Präteritum Passiv বনাম Perfekt Passiv (সমস্ত ব্যক্তির কনজুগেশন)',
      headers: ['ব্যক্তি', 'Präteritum Passiv (wurde + Partizip II)', 'Perfekt Passiv (sein + Partizip II + worden)'],
      rows: [
        ['ich', 'ich wurde eingeladen', 'ich bin eingeladen worden'],
        ['du', 'du wurdest informiert', 'du bist informiert worden'],
        ['er / sie / es / man', 'das System wurde geprüft', 'das System ist geprüft worden'],
        ['wir', 'wir wurden gefragt', 'wir sind gefragt worden'],
        ['ihr', 'ihr wurdet unterstützt', 'ihr seid unterstützt worden'],
        ['sie / Sie', 'die Briefe wurden verschickt', 'die Briefe sind verschickt worden']
      ]
    },
    {
      title: '২. „worden“ নাকি „geworden“ নাকি „werden“? (চিরস্থায়ী মীমাংসা ছক)',
      headers: ['শব্দ', 'ব্যাকরণিক ভূমিকা', 'বাক্যে চেনার সংকেত', 'উদাহরণ'],
      rows: [
        [
          'worden',
          'Perfekt Passiv (অতীত কর্মবাচ্য)',
          'আগে „ist/sind“ ও আরেকটি „Partizip II“ আছে',
          'Die E-Mail ist gestern verschickt worden.'
        ],
        [
          'geworden',
          'Aktiv Perfekt („হয়ে ওঠা“)',
          'আগে „ist/sind“ + Nomen বা Adjektiv আছে (কোনো ২য় Verb নেই)',
          'Mein Bruder ist Fachinformatiker geworden.'
        ],
        [
          'wurde / wurden',
          'Präteritum Passiv (লিখিত অতীত)',
          'সরাসরি Pos 2 (বা Nebensatz শেষে) + Partizip II',
          'Die E-Mail wurde gestern verschickt.'
        ],
        [
          'war + Partizip II',
          'অতীতের স্থির অবস্থা (Zustand)',
          'কাজ নয়, ফলাফল-অবস্থা (বা আরও আগের জন্য „war ... worden“)',
          'Um acht Uhr war das Büro schon geschlossen.'
        ]
      ]
    },
    {
      title: '৩. ৪টি কালে Passiv-এর এক-নজরে রূপান্তর (Kap 15 + Kap 16)',
      headers: ['কাল (Tempus)', 'উদাহরণ (একই বাক্য: „প্যাকেজ পাঠানো“)'],
      rows: [
        ['Präsens Passiv', 'Das Paket wird heute verschickt.'],
        ['Präteritum Passiv', 'Das Paket wurde gestern verschickt.'],
        ['Perfekt Passiv', 'Das Paket ist gestern verschickt worden.'],
        ['Plusquamperfekt Passiv (বোনাস)', 'Nachdem das Paket verschickt worden war, ... (অতীতের অতীত!)']
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Partizip II / Nebensatz)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Präteritum)',
          'Die neue IT-Schule',
          'wurde',
          'im letzten Jahr von einer Firma',
          'renoviert.'
        ],
        [
          'হ্যাঁ-বোধক (Perfekt)',
          'Mein Antrag',
          'ist',
          'gestern endlich von der Behörde',
          'genehmigt worden.'
        ],
        [
          'না-বোধক (noch nicht + worden)',
          'Die Verträge',
          'sind',
          'von der Abteilung leider noch nicht',
          'unterschrieben worden.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Wurde / Ist)',
          '∅ (Ja/Nein-Frage)',
          'Ist',
          'dein Laptop nach dem Absturz komplett',
          'repariert worden?'
        ],
        [
          'W-প্রশ্ন (Warum + ist)',
          'Warum',
          'ist',
          'unser Termin heute Morgen so kurzfristig',
          'abgesagt worden?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. গোল্ডেন „worden“-সূত্র: বাক্যে `ist/sind` এবং কোনো কাজের `Partizip II` (`gemacht, geliefert, geprüft`) দেখলেই চোখ বন্ধ করে শেষে **`worden`** বসাবে—কখনোই `geworden` নয়!',
    '২. Nebensatz-এ ক্রিয়ার ক্রম: `Präteritum Passiv`-এ `[Partizip II] + wurde/wurden` (`...weil es geprüft wurde.`), আর `Perfekt Passiv`-এ `[Partizip II] + worden + ist/sind` (`...weil es geprüft worden ist.`)!',
    '৩. `sein` নাকি `haben`? Perfekt Passiv-এ `haben` **১০০% নিষিদ্ধ**! সবসময় `ist / sind` ব্যবহার করবে ("Das Haus **ist** gebaut worden", ভুলেও `hat` নয়)।',
    '৪. চিঠি ও পরীক্ষায় Präteritum Passiv (`wurde`) ব্যবহার করলে বাক্য অনেক হালকা ও ত্রুটিমুক্ত থাকে—বিশেষত জটিল Nebensatz-এ (`weil es geändert wurde` বলা `weil es geändert worden ist`-এর চেয়ে সহজ ও দ্রুত)।'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (সবচেয়ে বেশি ভুল — `hat ... geworden`): শিক্ষার্থীরা Aktiv-এর মতো ভেবে লেখে: ❌ "Das Buch hat gestern von mir gelesen geworden." এখানে ২টি মারাত্মক ভুল! সঠিক রূপ: ✅ "Das Buch **ist** gestern von mir gelesen **worden**."',
    'ভুলের এক্স-রে ২ (`wurde` বনাম `würde` উল্টে দেওয়া): ❌ "Die Straße würde gestern repariert." কেন ভুল: `würde` + `Partizip II` সাধারণ কল্পনামূলক/ভবিষ্যৎ অনুরোধ বা অসম্পূর্ণ Konjunktiv—গতকালের ঘটনার জন্য অবশ্যই `wurde` হবে! সঠিক রূপ: ✅ "Die Straße **wurde** gestern repariert."',
    'ভুলের এক্স-রে ৩ (Nebensatz-এ `ist` শেষে না পাঠানো): ❌ "Ich freue mich, dass der Fehler ist behoben worden." সঠিক রূপ: ✅ "Ich freue mich, dass der Fehler behoben worden **ist**."',
    'Goethe B1 Lesen ফাঁদ (`wurde` বনাম `war` = কাজ বনাম অবস্থা): টেক্সটে লেখা থাকবে "Das Geschäft **wurde** um 18 Uhr geschlossen" (দোকান ৬টায় বন্ধ হয়েছে) vs "Um 18 Uhr **war** das Geschäft schon geschlossen" (৬টার আগেই বন্ধ ছিল!)। সূক্ষ্ম পার্থক্যটি মাথায় রাখবে।'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Das gesamte Gebäude der neuen IT-Schule wurde im letzten Jahr von einer bekannten Baufirma renoviert.',
      pronunciationBn: 'দাস গেজাম্টে গেবয়ডে ডেয়ার নয়েইন আই-টি-শুলে ভুর্ডে ইম লেটসটেন ইয়ার ফন আইনার বেকান্টেন বাউফির্মা রেনোভিয়ার্ট।',
      meaningEn: 'The entire building of the new IT school was renovated last year by a well-known construction company.',
      meaningBn: 'নতুন আইটি স্কুলের পুরো ভবনটি গত বছর একটি পরিচিত নির্মাণ কোম্পানির দ্বারা সংস্কার করা হয়েছিল।',
      kind: 'affirmative',
      noteBn: 'Präteritum Passiv ("wurde ... renoviert") + প্রতিষ্ঠান হিসেবে "von einer bekannten Baufirma"!',
      positionGrid: {
        pos1: 'Das gesamte Gebäude der neuen IT-Schule',
        pos2: 'wurde',
        pos3: 'im letzten Jahr von einer bekannten Baufirma',
        ende: 'renoviert.'
      }
    },
    {
      german: 'Wir freuten uns sehr, weil das alte System durch eine viel schnellere Software ersetzt wurde.',
      pronunciationBn: 'ভিয়ার ফ্রয়টেন উন্স জেয়ার, ভাইল দাস আল্টে সিস্টেম ডুর্খ আইনে ফিল শ্নেলারে সফটওয়্যার এয়ারজেটসট ভুর্ডে।',
      meaningEn: 'We were very happy because the old system was replaced by much faster software.',
      meaningBn: 'আমরা খুব খুশি হয়েছিলাম, কারণ পুরোনো সিস্টেমটি অনেক বেশি দ্রুতগতির একটি সফটওয়্যারের মাধ্যমে প্রতিস্থাপিত হয়েছিল।',
      kind: 'affirmative',
      noteBn: 'উপায়/বস্তু ("eine viel schnellere Software") দিয়ে প্রতিস্থাপন তাই "durch", আর "weil"-বাক্যে "wurde" শেষে!',
      positionGrid: {
        pos1: 'Wir',
        pos2: 'freuten',
        pos3: 'uns sehr,',
        ende: 'weil das alte System durch eine schnellere Software ersetzt wurde.'
      }
    },
    {
      german: 'Mein Antrag auf ein Stipendium ist gestern endlich von der zuständigen Behörde offiziell genehmigt worden.',
      pronunciationBn: 'মাইন আনট্রাগ আউফ আইন শ্টিপেন্ডিউম ইস্ট গেস্টার্ন এন্ডলিখ ফন ডেয়ার সুশ্টেন্ডিগেন বেহ্যোর্ডে অফিটসিয়েল গেনেমিগট ভর্ডেন।',
      meaningEn: 'My application for a scholarship was finally officially approved yesterday by the responsible authority.',
      meaningBn: 'বৃত্তির জন্য আমার আবেদনটি গতকাল অবশেষে সংশ্লিষ্ট কর্তৃপক্ষের দ্বারা আনুষ্ঠানিকভাবে অনুমোদিত হয়েছে।',
      kind: 'affirmative',
      noteBn: 'Perfekt Passiv: "ist ... genehmigt worden" (কখনোই "hat" বা "geworden" নয়!)।',
      positionGrid: {
        pos1: 'Mein Antrag auf ein Stipendium',
        pos2: 'ist',
        pos3: 'gestern endlich von der zuständigen Behörde offiziell',
        ende: 'genehmigt worden.'
      }
    },
    {
      german: 'Ich bin sehr erleichtert, dass alle wichtigen Projektdaten rechtzeitig in der Cloud gesichert worden sind.',
      pronunciationBn: 'ইখ বিন জেয়ার এয়ার্লাইখটার্ট, দাস আলে ভিখটিগেন প্রোইয়্যেক্টডাটেন রেখটসাইটিখ ইন ডেয়ার ক্লাউড গেজিখার্ট ভর্ডেন জিন্ড।',
      meaningEn: 'I am very relieved that all important project data have been backed up in the cloud in time.',
      meaningBn: 'আমি খুব স্বস্তি বোধ করছি যে সব গুরুত্বপূর্ণ প্রজেক্ট ডেটা সময়মতো ক্লাউডে ব্যাকআপ করা হয়েছে।',
      kind: 'affirmative',
      noteBn: '"dass"-বাক্যে বহুবচন Perfekt Passiv-এর ৩-শব্দের লেজ: "gesichert worden sind" ("sind" সবার শেষে!)।',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'bin',
        pos3: 'sehr erleichtert,',
        ende: 'dass alle wichtigen Projektdaten rechtzeitig ... gesichert worden sind.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Die dringende Beschwerde des Kunden wurde leider nicht rechtzeitig von unserem Support-Team beantwortet.',
      pronunciationBn: 'ডি ড্রিঙ্গেন্ডে বেশ্ভেয়ার্ডে ডেস কুন্ডেন ভুর্ডে লাইডার নিখট রেখটসাইটিখ ফন উনজেরেম সাপোর্ট-টিম বেআন্টভর্টেট।',
      meaningEn: 'The urgent complaint from the customer was unfortunately not answered on time by our support team.',
      meaningBn: 'গ্রাহকের জরুরি অভিযোগটির উত্তর দুর্ভাগ্যবশত আমাদের সাপোর্ট টিমের দ্বারা সময়মতো দেওয়া হয়নি।',
      kind: 'negative',
      noteBn: 'নঞর্থক Präteritum Passiv ("wurde leider nicht ... beantwortet")—চিঠি বা রিপোর্টের প্রমিত রূপ।',
      positionGrid: {
        pos1: 'Die dringende Beschwerde des Kunden',
        pos2: 'wurde',
        pos3: 'leider nicht rechtzeitig von unserem Support-Team',
        ende: 'beantwortet.'
      }
    },
    {
      german: 'Trotz mehrerer Nachfragen wurde dem neuen Praktikanten in der ersten Woche kein eigenes Passwort gegeben.',
      pronunciationBn: 'ট্রটস মেরেরার নাখফ্রাগেন ভুর্ডে ডেম নয়েইন প্রাকটিকান্টেন ইন ডেয়ার এয়ার্স্টেন ভোখে কাইন আইগেনেস পাসভর্ট গেগেবেন।',
      meaningEn: 'Despite several inquiries, the new intern was not given his own password in the first week.',
      meaningBn: 'একাধিকবার জিজ্ঞাসা করা সত্ত্বেও প্রথম সপ্তাহে নতুন ইন্টার্নকে কোনো নিজস্ব পাসওয়ার্ড দেওয়া হয়নি।',
      kind: 'negative',
      noteBn: 'Dativ অবজেক্ট "dem neuen Praktikanten" এবং আসল Subject "kein eigenes Passwort" (Singular -> "wurde")!',
      positionGrid: {
        pos1: 'Trotz mehrerer Nachfragen',
        pos2: 'wurde',
        pos3: 'dem neuen Praktikanten in der ersten Woche kein eigenes Passwort',
        ende: 'gegeben.'
      }
    },
    {
      german: 'Die neuen Arbeitsverträge sind von der Personalabteilung leider immer noch nicht vollständig unterschrieben worden.',
      pronunciationBn: 'ডি নয়েইন আরবাইটসফেয়ারট্রেগে জিন্ড ফন ডেয়ার পেয়ারজোনালআবটাইলুং লাইডার ইমার নখ নিখট ফলশ্টেন্ডিখ উন্টারশ্রিবেন ভর্ডেন।',
      meaningEn: 'The new employment contracts have unfortunately still not been completely signed by the HR department.',
      meaningBn: 'নতুন চাকরির চুক্তিপত্রগুলোতে এইচআর বিভাগের দ্বারা দুর্ভাগ্যবশত এখনো সম্পূর্ণভাবে স্বাক্ষর করা হয়নি।',
      kind: 'negative',
      noteBn: 'Plural "Die neuen Arbeitsverträge" -> "sind ... nicht ... unterschrieben worden"।',
      positionGrid: {
        pos1: 'Die neuen Arbeitsverträge',
        pos2: 'sind',
        pos3: 'von der Personalabteilung leider immer noch nicht vollständig',
        ende: 'unterschrieben worden.'
      }
    },
    {
      german: 'Durch das automatische Update heute Nacht sind glücklicherweise keine persönlichen Benutzerdaten gelöscht worden.',
      pronunciationBn: 'ডুর্খ দাস আউটোমাটিশে আপডেট হয়েটে নাখট জিন্ড গ্ল্যুকলিখারভাইজে কাইনে পেয়ারজ্যোনলিখেন বেনুটসারডাটেন গেল্যোশট ভর্ডেন।',
      meaningEn: 'Fortunately, no personal user data were deleted by the automatic update last night.',
      meaningBn: 'সৌভাগ্যবশত আজ রাতের স্বয়ংক্রিয় আপডেটের মাধ্যমে কোনো ব্যক্তিগত ব্যবহারকারীর ডেটা মুছে যায়নি।',
      kind: 'negative',
      noteBn: '"durch" (মাধ্যম) + Plural "keine persönlichen Benutzerdaten" -> "sind ... gelöscht worden"।',
      positionGrid: {
        pos1: 'Durch das automatische Update heute Nacht',
        pos2: 'sind',
        pos3: 'glücklicherweise keine persönlichen Benutzerdaten',
        ende: 'gelöscht worden.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Wurde der kaputte Drucker gestern Nachmittag eigentlich noch rechtzeitig vom Techniker repariert?',
      pronunciationBn: 'ভুর্ডে ডেয়ার কাপুটে ড্রুকার গেস্টার্ন নাখমিটাগ আইগেন্টলিখ নখ রেখটসাইটিখ ফম টেকনিকার রেপারিয়ার্ট?',
      meaningEn: 'Was the broken printer actually repaired by the technician in time yesterday afternoon?',
      meaningBn: 'নষ্ট প্রিন্টারটি কি গতকাল বিকেলে আসলেই টেকনিশিয়ানের দ্বারা সময়মতো মেরামত করা হয়েছিল?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে "Wurde" শুরুতে এবং Partizip II "repariert" শেষে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Wurde',
        pos3: 'der kaputte Drucker gestern Nachmittag ... vom Techniker',
        ende: 'repariert?'
      }
    },
    {
      german: 'Wurden alle Teilnehmer der Online-Konferenz gestern früh rechtzeitig durch eine E-Mail über die Änderung informiert?',
      pronunciationBn: 'ভুর্ডেন আলে টাইলনেমার ডেয়ার অনলাইন-কনফেরেন্স গেস্টার্ন ফ্র্যু রেখটসাইটিখ ডুর্খ আইনে ই-মেইল উবার ডি এন্ডেরুং ইনফর্মিয়ার্ট?',
      meaningEn: 'Were all participants of the online conference informed about the change in time by an email yesterday morning?',
      meaningBn: 'অনলাইন কনফারেন্সের সব অংশগ্রহণকারীকে কি গতকাল সকালেই একটি ইমেইলের মাধ্যমে পরিবর্তনের বিষয়ে সময়মতো জানানো হয়েছিল?',
      kind: 'yesNoQuestion',
      noteBn: 'বহুবচন Subject "alle Teilnehmer" -> "Wurden ... informiert?", আর মাধ্যম হিসেবে "durch eine E-Mail"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Wurden',
        pos3: 'alle Teilnehmer ... durch eine E-Mail über die Änderung',
        ende: 'informiert?'
      }
    },
    {
      german: 'Ist dein Laptop nach dem plötzlichen Systemabsturz in der Werkstatt wieder vollständig repariert worden?',
      pronunciationBn: 'ইস্ট ডাইন ল্যাপটপ নাখ ডেম প্ল্যোটসলিখেন সিস্টেমআবশ্ট্যুর্টস ইন ডেয়ার ভ্যার্কশ্টাট ভিডার ফলশ্টেন্ডিখ রেপারিয়ার্ট ভর্ডেন?',
      meaningEn: 'Was your laptop completely repaired again at the repair shop after the sudden system crash?',
      meaningBn: 'হঠাৎ সিস্টেম ক্র্যাশের পর তোমার ল্যাপটপটি কি ওয়ার্কশপে আবার সম্পূর্ণভাবে মেরামত করা হয়েছে?',
      kind: 'yesNoQuestion',
      noteBn: 'Perfekt Passiv প্রশ্ন: "Ist" শুরুতে + "...repariert worden?" শেষে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Ist',
        pos3: 'dein Laptop nach dem Systemabsturz in der Werkstatt wieder vollständig',
        ende: 'repariert worden?'
      }
    },
    {
      german: 'Sind Ihnen alle notwendigen Formulare für die Anmeldung schon von der Sekretärin ausgehändigt worden?',
      pronunciationBn: 'জিন্ড ইনেন আলে নোটভেন্ডিগেন ফর্মুলারে ফ্যুয়ার ডি আনমেল্ডুং শোন ফন ডেয়ার জেক্রেটেরিন আউসগেহেন্ডিগট ভর্ডেন?',
      meaningEn: 'Have all necessary forms for registration already been handed over to you by the secretary?',
      meaningBn: 'নিবন্ধনের জন্য সব প্রয়োজনীয় ফর্ম কি ইতিমধ্যেই সেক্রেটারির পক্ষ থেকে আপনাকে হস্তান্তর করা হয়েছে?',
      kind: 'yesNoQuestion',
      noteBn: 'ভদ্র Dativ "Ihnen" + বহুবচন Subject "alle notwendigen Formulare" -> "Sind ... ausgehändigt worden?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Sind',
        pos3: 'Ihnen alle notwendigen Formulare ... schon von der Sekretärin',
        ende: 'ausgehändigt worden?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Wann wurde die neue U-Bahn-Linie im Stadtzentrum von Berlin eigentlich offiziell für den Verkehr eröffnet?',
      pronunciationBn: 'ভান ভুর্ডে ডি নয়ে উ-বান-লিনিয়ে ইম শ্টাটসেন্ট্রুম ফন বার্লিন আইগেন্টলিখ অফিটসিয়েল ফ্যুয়ার ডেন ফেয়ারকেয়ার এয়ারঅফনেট?',
      meaningEn: 'When was the new subway line in the city center of Berlin actually officially opened for traffic?',
      meaningBn: 'বার্লিনের কেন্দ্রস্থলে নতুন মেট্রো লাইনটি আসলে কবে আনুষ্ঠানিকভাবে চলাচলের জন্য উন্মুক্ত করা হয়েছিল?',
      kind: 'wQuestion',
      noteBn: 'ঐতিহাসিক বা সংবাদ-ভিত্তিক প্রশ্নে সবসময় "Wann wurde ... eröffnet?" ব্যবহৃত হয়!',
      positionGrid: {
        pos1: 'Wann',
        pos2: 'wurde',
        pos3: 'die neue U-Bahn-Linie ... offiziell für den Verkehr',
        ende: 'eröffnet?'
      }
    },
    {
      german: 'Warum ist unser wichtiger Termin beim Bürgeramt heute Morgen so kurzfristig abgesagt worden?',
      pronunciationBn: 'ভারুম ইস্ট উনজার ভিখটিগার টার্মিন বাইম ব্যুর্গারআম্ট হয়েটে মরগেন জো কুর্টসফ্রিস্টিখ আবগেজাগট ভর্ডেন?',
      meaningEn: 'Why was our important appointment at the citizens office canceled at such short notice this morning?',
      meaningBn: 'আজ সকালে নাগরিক অফিসে আমাদের গুরুত্বপূর্ণ অ্যাপয়েন্টমেন্টটি এত স্বল্প সময়ের নোটিশে কেন বাতিল করা হলো?',
      kind: 'wQuestion',
      noteBn: 'দৈনন্দিন জরুরি W-প্রশ্ন: "Warum ist ... abgesagt worden?"।',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'ist',
        pos3: 'unser wichtiger Termin beim Bürgeramt heute Morgen so kurzfristig',
        ende: 'abgesagt worden?'
      }
    },
    {
      german: 'Von wem wurden diese hilfreichen Übungsaufgaben für unseren Deutschkurs eigentlich erstellt?',
      pronunciationBn: 'ফন ভেম ভুর্ডেন ডিজে হিল্ফ্রাইখেন উবুংসআউফগাবেন ফ্যুয়ার উনজেরেন ডয়েশকুরস আইগেন্টলিখ এয়ারশ্টেল্ট?',
      meaningEn: 'By whom were these helpful practice exercises for our German course actually created?',
      meaningBn: 'আমাদের জার্মান কোর্সের জন্য এই সহায়ক অনুশীলনীগুলো আসলে কার দ্বারা তৈরি করা হয়েছিল?',
      kind: 'wQuestion',
      noteBn: 'Passiv-এ ব্যক্তি সম্পর্কে প্রশ্ন করতে হলে "Wer" নয়, বরং **`Von wem`** (+ Dativ) বসাতে হয়!',
      positionGrid: {
        pos1: 'Von wem',
        pos2: 'wurden',
        pos3: 'diese hilfreichen Übungsaufgaben für unseren Deutschkurs eigentlich',
        ende: 'erstellt?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k16-01',
      type: 'fillBlank',
      promptBn: 'বাস্তব অতীতের রিপোর্ট („Im Jahr 2022“): „wurde“ নাকি „würde“ নাকি „worden“?',
      promptDe: 'Im Jahr 2022 ___ dieses moderne Krankenhaus im Norden der Stadt feierlich eröffnet.',
      choices: ['wurde', 'würde', 'worden', 'geworden'],
      answer: 'wurde',
      explanationBn:
        '২০২২ সালের বাস্তব অতীত ঘটনার কর্মবাচ্য বোঝাতে Präteritum Passiv "wurde" বসবে (`würde` হলো কল্পনামূলক Konjunktiv II)!',
      explanationEn:
        'Reporting a real past event from 2022 requires the Präteritum Passiv form "wurde" (not the Konjunktiv II "würde").'
    },
    {
      id: 'ex-b1-k16-02',
      type: 'fillBlank',
      promptBn: 'Perfekt Passiv টেস্ট („worden“ vs „geworden“): শূন্যস্থানে কী বসবে?',
      promptDe: 'Alle alten Passwörter im Firmennetzwerk sind gestern aus Sicherheitsgründen geändert ___.',
      choices: ['worden', 'geworden', 'werden', 'wurden'],
      answer: 'worden',
      explanationBn:
        'বাক্যে আগেই "sind" এবং মূল ক্রিয়ার Partizip II ("geändert") আছে! তাই কর্মবাচ্য সম্পূর্ণ করতে অবশ্যই `ge-` ছাড়া "worden" বসবে।',
      explanationEn:
        'Because "sind" and the past participle "geändert" are already present, the Perfekt Passiv closes with "worden" (without "ge-").'
    },
    {
      id: 'ex-b1-k16-03',
      type: 'fillBlank',
      promptBn: 'Perfekt Passiv-এর সহায়ক ক্রিয়া („ist“ vs „hat“): সঠিক উত্তর বেছে নাও:',
      promptDe: 'Mein kaputter Drucker ___ heute Morgen glücklicherweise schnell von einem Techniker repariert worden.',
      choices: ['ist', 'hat', 'wird', 'wurde'],
      answer: 'ist',
      explanationBn:
        'শেষে "worden" থাকায় এটি Perfekt Passiv, এবং Perfekt Passiv-এ সহায়ক ক্রিয়া সর্বদা "sein" (`ist/sind`) হয়—কখনোই "hat" বা "wurde" নয়!',
      explanationEn:
        'Because "worden" appears at the end, this is Perfekt Passiv, which strictly uses "sein" ("ist"), never "hat" or "wurde".'
    },
    {
      id: 'ex-b1-k16-04',
      type: 'fillBlank',
      promptBn: 'Aktiv „geworden“ বনাম Passiv „worden“ ফাঁদ! ভালোভাবে দেখে উত্তর দাও:',
      promptDe: 'Nach dem erfolgreichen Studium ist meine Schwester endlich eine bekannte IT-Beraterin ___.',
      choices: ['geworden', 'worden', 'werden', 'wurde'],
      answer: 'geworden',
      explanationBn:
        'সাবধান! এখানে কোনো দ্বিতীয় Partizip II ক্রিয়া নেই—"IT-Beraterin" একটি পেশার Noun ("হয়ে উঠেছে" = Aktiv)। তাই মূল ক্রিয়া "werden"-এর Aktiv Perfekt হলো "geworden"!',
      explanationEn:
        'There is no second verb here—this is active voice meaning "became an IT consultant". Therefore, the active participle "geworden" is required.'
    },
    {
      id: 'ex-b1-k16-05',
      type: 'transform',
      promptBn: 'Aktiv Präteritum থেকে Präteritum Passiv রূপান্তর: সঠিক বাক্যটি বেছে নাও:',
      promptDe: 'Aktiv: „Ein bekanntes Architekturbüro plante dieses Museum im Jahr 2020.“',
      choices: [
        'Dieses Museum wurde im Jahr 2020 von einem bekannten Architekturbüro geplant.',
        'Dieses Museum würde im Jahr 2020 von einem bekannten Architekturbüro geplant.',
        'Dieses Museum hat im Jahr 2020 von einem bekannten Architekturbüro geplant.',
        'Dieses Museum wurde im Jahr 2020 durch einem bekannten Architekturbüro geplant.'
      ],
      answer: 'Dieses Museum wurde im Jahr 2020 von einem bekannten Architekturbüro geplant.',
      explanationBn:
        '১ম বাক্যে "Dieses Museum" (নতুন Subject) + "wurde" + প্রতিষ্ঠান হিসেবে "von einem bekannten Architekturbüro" + "geplant." নিখুঁতভাবে বসেছে।',
      explanationEn:
        'Option 1 correctly turns "dieses Museum" into the subject, uses "wurde ... geplant", and marks the company agent with "von + Dativ".'
    },
    {
      id: 'ex-b1-k16-06',
      type: 'transform',
      promptBn: 'Error X-Ray (Perfekt Passiv-এর দুটি সবচেয়ে বড় ভুল একসাথে): সঠিক রূপ কোনটি?',
      promptDe: 'ভুল বাক্য: „Das Paket hat schon heute Morgen von der Post geliefert geworden.“',
      choices: [
        'Das Paket ist schon heute Morgen von der Post geliefert worden.',
        'Das Paket hat schon heute Morgen von der Post geliefert worden.',
        'Das Paket ist schon heute Morgen von der Post geliefert geworden.',
        'Das Paket war schon heute Morgen von der Post geliefert geworden.'
      ],
      answer: 'Das Paket ist schon heute Morgen von der Post geliefert worden.',
      explanationBn:
        'দুটি সংশোধন: ১) "hat" বদলে হবে "ist" (`sein`), ২) "geworden" বদলে হবে "worden"!',
      explanationEn:
        'Both errors are corrected: replacing "hat" with "ist" and "geworden" with "worden".'
    },
    {
      id: 'ex-b1-k16-07',
      type: 'transform',
      promptBn: 'Nebensatz-এ Perfekt Passiv-এর ৩-শব্দের লেজ (`Partizip II + worden + sind`): সঠিক রূপ বেছে নাও:',
      promptDe: 'Hauptsatz: „Alle Fehler sind korrigiert worden.“ -> „Ich bin froh, dass ...“ দিয়ে যুক্ত করো:',
      choices: [
        'Ich bin froh, dass alle Fehler korrigiert worden sind.',
        'Ich bin froh, dass alle Fehler sind korrigiert worden.',
        'Ich bin froh, dass alle Fehler korrigiert geworden sind.',
        'Ich bin froh, dass alle Fehler korrigiert werden sind.'
      ],
      answer: 'Ich bin froh, dass alle Fehler korrigiert worden sind.',
      explanationBn:
        '"dass"-বাক্যে কনজুগেটেড সহায়ক ক্রিয়া "sind" একদম শেষে "worden"-এরও পরে চলে যাবে ("...korrigiert worden sind.")!',
      explanationEn:
        'Inside the "dass" subordinate clause, the conjugated verb "sind" must move to the very end after "worden".'
    },
    {
      id: 'ex-b1-k16-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে Präteritum Passiv („wurde ... von ...“) বাক্য তৈরি করো:',
      promptDe: '„দীর্ঘ রিপোর্টটি গতকাল আমার বসের দ্বারা পরীক্ষা করা হয়েছিল।“',
      tokens: ['geprüft.', 'meiner', 'Bericht', 'gestern', 'Chefin', 'wurde', 'lange', 'Der', 'von'],
      answer: 'Der lange Bericht wurde gestern von meiner Chefin geprüft.',
      explanationBn:
        '"Der lange Bericht" + "wurde" (Pos 2) + "gestern von meiner Chefin" + "geprüft."।',
      explanationEn:
        'The subject "Der lange Bericht" takes Position 1, followed by "wurde", the agent phrase, and "geprüft." at the end.'
    },
    {
      id: 'ex-b1-k16-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে Perfekt Passiv („ist ... worden“) বাক্য গড়ো:',
      promptDe: '„আমাদের পুরোনো বাড়িটি গ্রীষ্মকালে সম্পূর্ণভাবে সংস্কার করা হয়েছে।“',
      tokens: ['Sommer', 'worden.', 'komplett', 'Haus', 'ist', 'altes', 'renoviert', 'Unser', 'im'],
      answer: 'Unser altes Haus ist im Sommer komplett renoviert worden.',
      explanationBn:
        '"Unser altes Haus" + "ist" (Pos 2) + "im Sommer komplett" + "renoviert worden." (Ende)।',
      explanationEn:
        '"Unser altes Haus" is followed by "ist", the middle-field details, and "renoviert worden." at the end.'
    },
    {
      id: 'ex-b1-k16-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „weil“-বাক্যে Präteritum Passiv তৈরি করো („wurde“ একদম শেষে):',
      promptDe: '„আমরা ট্রেনে গিয়েছিলাম, কারণ রাস্তাটি দীর্ঘদিন ধরে মেরামত করা হচ্ছিল।“',
      tokens: ['repariert', 'Straße', 'fuhren', 'weil', 'wurde.', 'Wir', 'lange', 'Bahn,', 'die'],
      answer: 'Wir fuhren Bahn, weil die Straße lange repariert wurde.',
      explanationBn:
        '"Wir fuhren Bahn," -> "weil die Straße lange repariert wurde." ("wurde." শেষে বসেছে)।',
      explanationEn:
        'In the "weil" clause, the past passive auxiliary "wurde" takes the final position after "repariert".'
    }
  ]
}


const b1Kapitel17: GrammarRule = {
  id: 'b1-kap-17-passiv-3-modalverben',
  level: 'B1',
  chapter: 'Kapitel 17',
  category: 'Passiv',
  titleDe: 'Passiv III: Passiv mit Modalverben (muss / kann / soll / darf + Partizip II + werden)',
  titleBn: 'মোডাল ভার্বসহ কর্মবাচ্য (Passiv III): নিয়ম, সম্ভাবনা, নিষেধাজ্ঞা ও ৩-ক্রিয়ার Nebensatz ক্রম',
  titleEn: 'Passive Voice III: Passive with Modal Verbs',
  formula:
    '১) বর্তমান (Präsens): Subjekt + muss / kann / darf / soll / will (Pos 2) + ... + Partizip II + werden (Infinitiv, Ende!)\n' +
    '২) অতীত (Präteritum): Subjekt + musste / konnte / durfte / sollte (Pos 2) + ... + Partizip II + werden (Ende!)\n' +
    '৩) Nebensatz (৩-ক্রিয়ার সোনার খনি!): ..., weil / dass + Subjekt + ... + Partizip II + werden + Modalverb (একদম শেষে!)',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "একটি প্যাসিভ প্যাকেট (`geändert werden`), আর ড্রাইভার সিটে মোডাল ভার্ব!":\n' +
    'বাস্তব জীবনে ও জার্মান অফিসের নিয়মকানুনে আমরা শুধু "কাজটা করা হচ্ছে" (`wird gemacht`) বলি না—আমরা বলি "কাজটা করা **দরকার**", "করা **যেতে পারে**", বা "করা **নিষেধ**"!\n' +
    'যেমন: `Man muss das Passwort regelmäßig ändern.` -> Passiv-এ: `Das Passwort **muss** regelmäßig **geändert werden**.`\n\n' +
    '⚙️ গঠন করার ১-২-৩ ফর্মুলা (একদমই ভয়ের কিছু নেই!):\n' +
    '১) মূল নায়ক (Pos 2): মোডাল ভার্ব (`muss, kann, darf, soll, will, möchte` — অথবা অতীতে `musste, konnte, durfte, sollte`) নিজের Subject অনুযায়ী কনজুগেট হয়ে **Pos 2-এ** বসবে।\n' +
    '২) শেষের জোড়া (`[Partizip II] + werden`): যেহেতু `werden` এখন মোডাল ভার্বের অধীন, তাই `werden` আর বদলাবে না—অপরিবর্তিত **`werden` (Infinitiv)** হয়ে একদম শেষে **`Partizip II`-এর পরে** বসবে!\n' +
    '   • 🚨 সাবধান (`werden` vs `worden`!): মোডাল ভার্বের সাথে কখনোই `worden` বসবে না—সবসময় **`werden`** (Infinitiv)! (`...muss repariert werden`, ভুলেও `...muss repariert worden` নয়!)।\n\n' +
    '🚂 ৩-ক্রিয়ার Nebensatz ট্রেন (Goethe B1-এ এটি পারলেই তুমি ৯০%+ ক্লাবে!):\n' +
    'যখন `weil`, `dass`, বা `ob` আসে, তখন Pos 2-এর মোডাল ভার্বটি (`muss / kann / konnte`) উড়ে গিয়ে একদম **সবার শেষে** বসবে—অর্থাৎ `[Partizip II] + werden + [Modalverb]`!\n' +
    '   • Hauptsatz: Das Problem **kann** schnell **gelöst werden**.\n' +
    '   • Nebensatz: ..., weil das Problem schnell **gelöst werden kann**.\n' +
    '   • অতীত Nebensatz: ..., weil das Problem gestern leider nicht **gelöst werden konnte**.\n' +
    '(মনে রাখার ছন্দ: "প্যাসিভ ব্রিজ [gelöst werden] অটুট থাকবে, আর বস [kann / muss / konnte] সবার শেষে দাঁড়াবে!")\n\n' +
    '🎯 মোডাল ভার্ব অনুযায়ী সূক্ষ্ম অর্থ (B1-এ প্রতিটি আলাদা ভূমিকা রাখে!):\n' +
    '• **müssen** (বাধ্যবাধকতা): "Der Vertrag **muss** bis Freitag unterschrieben **werden**." (চুক্তি স্বাক্ষর করতেই হবে)।\n' +
    '• **sollen** (নিয়ম / নির্দেশ / উচিত): "Diese Medikamente **sollen** dreimal täglich eingenommen **werden**." (অন্যের নির্দেশ/পরামর্শ)।\n' +
    '• **können** (সক্ষমতা / সম্ভাবনা): "Die Datei **kann** kostenlos heruntergeladen **werden**." (ডাউনলোড করা সম্ভব / করা যাবে — Kap 18-এর `lässt sich` ও `-bar`-এর সাথে সরাসরি যুক্ত!)।\n' +
    '• **dürfen (+ nicht)** (অনুমতি / কঠোর নিষেধ!): "Hier **darf** nicht geparkt **werden**." (এখানে পার্কিং করা নিষেধ!) / "Diese Akte **darf** nicht gelöscht **werden**." (মুছে ফেলা যাবে না!)।\n' +
    '• **wollen / möchten** (ইচ্ছা): "Ich **möchte** während der Arbeit nicht gestört **werden**." (আমি কাজের সময় বিরক্ত হতে চাই না!)।\n\n' +
    '🔥 অতীতের স্মার্ট রূপ (Präteritum Modal + Passiv):\n' +
    'Perfekt (`hat ... werden müssen`) B1-এ জটিল ও বিরল—জার্মানরা অতীতে সবসময় **Präteritum Modal + Passiv** ব্যবহার করে: "Der Termin **musste** verschoben **werden**." / "Die Tür **konnte** nicht geöffnet **werden**."\n\n' +
    '🔥 A2 (সাধারণ `man`) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Man darf hier nicht fotografieren. Man musste gestern den Zug wechseln."\n' +
    '• B1 (৯০%+ Elite): "In diesem Museum darf nicht fotografiert werden. Gestern musste die gesamte Software neu installiert werden, damit der Fehler behoben werden konnte."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen (Teil 1–5): সাইনবোর্ড, অফিসের নিয়ম, চুক্তির শর্ত—সব জায়গায় `muss ... werden`, `darf nicht ... werden`, `kann ... werden` থাকে!\n' +
    '• Schreiben & Sprechen: পরামর্শ ও সমাধান দিতে "Das Problem könnte durch ... gelöst werden" বা "Alle Regeln müssen beachtet werden" বললে আপনার ব্যাকরণ স্কোর সর্বোচ্চ পর্যায়ে পৌঁছাবে!',
  explanationEn:
    'Combining modal verbs with the passive voice allows you to express obligation ("muss ... werden"), permission/prohibition ("darf [nicht] ... werden"), recommendation ("soll ... werden"), and possibility ("kann ... werden"). In a main clause, the conjugated modal verb sits in Position 2 (in Präsens or Präteritum, e.g., "konnte", "musste"), while the passive block "[Partizip II] + werden" (always the infinitive "werden", never "worden"!) stands at the very end. In subordinate clauses ("weil", "dass"), the modal verb moves to the very end AFTER "werden": "[Partizip II] + werden + [Modalverb]" (e.g., "...dass das Problem gelöst werden kann"). Remember to keep Dative objects in Dative ("Dem Kunden konnte nicht geholfen werden").',
  tables: [
    {
      title: '১. Passiv mit Modalverben — বর্তমান, অতীত ও Nebensatz ফর্মুলা',
      headers: ['কাল / বাক্য', 'Pos 2 / কাঠামো', 'শেষের ক্রিয়াপুঞ্জ (Verbklammer)', 'উদাহরণ'],
      rows: [
        [
          'Präsens (Hauptsatz)',
          'muss / kann / darf / soll',
          'Partizip II + werden',
          'Die Rechnung muss heute bezahlt werden.'
        ],
        [
          'Präteritum (Hauptsatz — অতীত)',
          'musste / konnte / durfte / sollte',
          'Partizip II + werden',
          'Der Fehler konnte sofort behoben werden.'
        ],
        [
          'Nebensatz (Präsens)',
          '..., weil / dass + Subjekt + ...',
          'Partizip II + werden + Modalverb',
          '..., weil die Rechnung heute bezahlt werden muss.'
        ],
        [
          'Nebensatz (Präteritum)',
          '..., weil / dass + Subjekt + ...',
          'Partizip II + werden + Modal-Präteritum',
          '..., weil der Fehler nicht gelöst werden konnte.'
        ]
      ]
    },
    {
      title: '২. ৬টি মোডাল ভার্বের প্যাসিভ অর্থ ও বাস্তব B1 ব্যবহার',
      headers: ['Modalverb', 'প্যাসিভ অর্থ', 'বাস্তব B1 উদাহরণ (IT / অফিস / জীবন)'],
      rows: [
        ['müssen', 'অবশ্যই করতে হবে (বাধ্যবাধকতা)', 'Die Daten müssen regelmäßig gesichert werden.'],
        ['sollen', 'করা উচিত / নিয়ম বা নির্দেশ', 'Das Formular soll bis Freitag abgegeben werden.'],
        ['können', 'করা সম্ভব / করা যেতে পারে', 'Diese App kann kostenlos heruntergeladen werden.'],
        ['dürfen (nicht)', 'অনুমতি আছে / কঠোরভাবে নিষেধ', 'Im Prüfungsraum darf kein Handy benutzt werden.'],
        ['wollen / möchten', 'চায় / চায় না (ব্যক্তির ওপর প্রভাব)', 'Niemand möchte bei der Arbeit gestört werden.']
      ]
    },
    {
      title: '৩. অব্যক্তিগত ও Dativ-Verb প্যাসিভ (Modalverb সহ)',
      headers: ['Aktiv (man)', 'Passiv mit Modalverb (নিরাপদ B1 রূপ)'],
      rows: [
        [
          'Man darf hier nicht laut sprechen.',
          'Hier darf nicht laut gesprochen werden. (বা Es darf hier nicht laut gesprochen werden.)'
        ],
        [
          'Man konnte dem Kunden nicht helfen.',
          'Dem Kunden konnte leider nicht geholfen werden. (Dativ + singular „konnte“!)'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Modalverb)', 'Pos 3 (Mitte)', 'Ende (Partizip II + werden)'],
      rows: [
        [
          'হ্যাঁ-বোধক (Präsens)',
          'Vor dem Update',
          'muss',
          'eine vollständige Kopie aller Daten',
          'erstellt werden.'
        ],
        [
          'হ্যাঁ-বোধক (Präteritum)',
          'Dank der Hilfe',
          'konnte',
          'das Softwareproblem in einer Stunde',
          'gelöst werden.'
        ],
        [
          'না-বোধক (darf + kein)',
          'Im Prüfungsraum',
          'darf',
          'während der Prüfung kein Handy',
          'benutzt werden.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Kann / Muss)',
          '∅ (Ja/Nein-Frage)',
          'Kann',
          'die neue Software auch auf alten PCs',
          'installiert werden?'
        ],
        [
          'W-প্রশ্ন (Bis wann + müssen)',
          'Bis wann',
          'müssen',
          'alle Zeugnisse bei der Firma',
          'eingereicht werden?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. শেষে সবসময় **`werden`** (Infinitiv): মোডাল ভার্ব থাকলে ক্রিয়াটি সবসময় `Infinitiv` চায়—তাই কখনোই `worden` বা `geworden` বসাবে না ("muss gemacht **werden**")!',
    '২. Nebensatz-এ `Modalverb` সবার শেষে: `..., dass der Text korrigiert werden muss.` (ভুলেও `...muss korrigiert werden` বা `...korrigiert muss werden` লিখবে না!)।',
    '৩. অতীতে `musste / konnte / durfte / sollte` + `Partizip II + werden`: তিন শব্দের জটিল Perfekt-এ না গিয়ে অতীতের সামর্থ্য/বাধ্যবাধকতায় Präteritum Modal ব্যবহার করো—এটাই আসল জার্মান স্টাইল!',
    '৪. `darf nicht` vs `muss nicht` (Goethe Lesen ফাঁদ!): "Das darf nicht gelöscht werden" = **মুছে ফেলা নিষেধ**; আর "Das muss nicht gelöscht werden" = **মুছে ফেলার দরকার নেই** (ইচ্ছা করলে মুছতে পারো)!'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (Infinitiv বনাম Partizip II গুলিয়ে ফেলা): শিক্ষার্থীরা লেখে: ❌ "Die Aufgabe muss heute machen werden." অথবা ❌ "Die Aufgabe muss heute gemacht worden." সঠিক রূপ: ✅ "Die Aufgabe muss heute **gemacht werden**." (মূল ক্রিয়া Partizip II + শেষেরটি Infinitiv `werden`)!',
    'ভুলের এক্স-রে ২ (Nebensatz-এ `Modalverb`-কে মাঝখানে রাখা): ❌ "Ich weiß, dass der Brief heute geschickt muss werden." সঠিক রূপ: ✅ "Ich weiß, dass der Brief heute **geschickt werden muss**."',
    'ভুলের এক্স-রে ৩ (`wird` ও `muss` একসাথে বসানো): ❌ "Das Zimmer wird heute geputzt muss." কেন ভুল: `muss` নিজেই Pos 2-এ বসে `werden`-কে ইনফিনিটিভ হিসেবে শেষে পাঠায়! সঠিক রূপ: ✅ "Das Zimmer **muss** heute geputzt **werden**."',
    'Goethe B1 Lesen ফাঁদ (`muss nicht` vs `darf nicht`): নিষেধাজ্ঞা প্রশ্নে "Sie müssen das Formular nicht heute abgeben" মানে "আজ জমা **না দিলেও চলবে**", কিন্তু "Sie dürfen das Formular nicht kopieren" মানে "কপি করা **নিষেধ**"!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Vor dem Start des großen Updates muss eine vollständige Sicherungskopie aller wichtigen Daten erstellt werden.',
      pronunciationBn: 'ফোর ডেম শ্টার্ট ডেস গ্রোসেন আপডেটস মুস আইনে ফলশ্টেন্ডিগে জিখেরুংসকোপি আলার ভিখটিগেন ডাটেন এয়ারশ্টেল্ট ভেয়ার্ডেন।',
      meaningEn: 'Before starting the major update, a complete backup copy of all important data must be created.',
      meaningBn: 'বড় আপডেটটি শুরু করার আগে সব গুরুত্বপূর্ণ ডেটার একটি সম্পূর্ণ ব্যাকআপ কপি তৈরি করতে হবে।',
      kind: 'affirmative',
      noteBn: 'Subject হলো "eine vollständige Sicherungskopie" (Singular) -> তাই "muss ... erstellt werden."।',
      positionGrid: {
        pos1: 'Vor dem Start des großen Updates',
        pos2: 'muss',
        pos3: 'eine vollständige Sicherungskopie aller Daten',
        ende: 'erstellt werden.'
      }
    },
    {
      german: 'Dank der schnellen Hilfe meines Kollegen konnte das schwierige Softwareproblem innerhalb einer Stunde gelöst werden.',
      pronunciationBn: 'ডাঙ্ক ডেয়ার শ্নেলেন হিল্ফে মাইনেস কোলেগেন কন্টে দাস শ্ভিরিগে সফটওয়্যারপ্রবলেম ইনারহাল্ব আইনার শ্টুন্ডে গেল্যোজট ভেয়ার্ডেন।',
      meaningEn: 'Thanks to the quick help from my colleague, the difficult software problem could be solved within an hour.',
      meaningBn: 'আমার সহকর্মীর দ্রুত সাহায্যের বদৌলতে কঠিন সফটওয়্যার সমস্যাটি এক ঘণ্টার মধ্যেই সমাধান করা সম্ভব হয়েছিল।',
      kind: 'affirmative',
      noteBn: 'অতীত সামর্থ্য বোঝাতে Präteritum Modal "konnte" + শেষে "gelöst werden"!',
      positionGrid: {
        pos1: 'Dank der schnellen Hilfe meines Kollegen',
        pos2: 'konnte',
        pos3: 'das schwierige Softwareproblem innerhalb einer Stunde',
        ende: 'gelöst werden.'
      }
    },
    {
      german: 'Unsere Teamleiterin betont immer wieder, dass alle Sicherheitsregeln im Labor genau eingehalten werden müssen.',
      pronunciationBn: 'উনজেরে টিমলাইটেরিন বেটোন্ট ইমার ভিডার, দাস আলে জিখারহাইটসরেগেল্ন ইম লাবোর গেনাউ আইনগেহাল্টেন ভেয়ার্ডেন ম্যুসেন।',
      meaningEn: 'Our team leader repeatedly emphasizes that all safety rules in the laboratory must be strictly followed.',
      meaningBn: 'আমাদের টিম লিডার বারবার জোর দিয়ে বলেন যে ল্যাবের সব নিরাপত্তা নিয়ম সঠিকভাবে মেনে চলতে হবে।',
      kind: 'affirmative',
      noteBn: 'Nebensatz-এ ৩-ক্রিয়ার চমৎকার ক্রম: "eingehalten werden müssen" ("müssen" সবার শেষে)!',
      positionGrid: {
        pos1: 'Unsere Teamleiterin',
        pos2: 'betont',
        pos3: 'immer wieder,',
        ende: 'dass alle Sicherheitsregeln ... genau eingehalten werden müssen.'
      }
    },
    {
      german: 'Im Rahmen unserer Ausbildung sollen die neuen Azubis von Anfang an aktiv in reale Kundenprojekte einbezogen werden.',
      pronunciationBn: 'ইম রামেন উনজেরার আউসবিল্ডুং জোলেন ডি নয়েইন আজুবিস ফন আনফাং আন আকটিফ ইন রেয়ালে কুন্ডেনপ্রোইয়্যেক্টে আইনবেসোগেন ভেয়ার্ডেন।',
      meaningEn: 'Within our apprenticeship program, the new trainees are supposed to be actively involved in real client projects from the start.',
      meaningBn: 'আমাদের প্রশিক্ষণের আওতায় নতুন শিক্ষানবিশদের শুরু থেকেই বাস্তব গ্রাহক প্রজেক্টে সক্রিয়ভাবে যুক্ত করার কথা রয়েছে।',
      kind: 'affirmative',
      noteBn: '"einbeziehen" (যুক্ত করা) এর Partizip II হলো "einbezogen" + Plural "sollen ... werden"।',
      positionGrid: {
        pos1: 'Im Rahmen unserer Ausbildung',
        pos2: 'sollen',
        pos3: 'die neuen Azubis von Anfang an aktiv in reale Projekte',
        ende: 'einbezogen werden.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'In den Prüfungsräumen darf während der gesamten B1-Prüfung kein Mobiltelefon benutzt werden.',
      pronunciationBn: 'ইন ডেন প্রুফুংসরয়মেন ডার্ফ ভ্যারেন্ড ডেয়ার গেজাম্টেন বি-আইন্স-প্রুফুং কাইন মবিলটেলিফোন বেনুটসট ভেয়ার্ডেন।',
      meaningEn: 'In the exam rooms, no mobile phone may be used during the entire B1 exam.',
      meaningBn: 'পরীক্ষার কক্ষে পুরো বি১ পরীক্ষার সময় কোনো মোবাইল ফোন ব্যবহার করা যাবে না (নিষেধ)।',
      kind: 'negative',
      noteBn: 'কঠোর নিষেধাজ্ঞা ("darf ... kein ... benutzt werden")—Goethe পরীক্ষার নিয়মাবলির আসল ভাষা!',
      positionGrid: {
        pos1: 'In den Prüfungsräumen',
        pos2: 'darf',
        pos3: 'während der gesamten B1-Prüfung kein Mobiltelefon',
        ende: 'benutzt werden.'
      }
    },
    {
      german: 'Wegen der fehlenden Unterschrift konnte dein Antrag beim Ausländeramt leider nicht sofort bearbeitet werden.',
      pronunciationBn: 'ভেগেন ডেয়ার ফেলেন্ডেন উন্টারশ্রিফট কন্টে ডাইন আনট্রাগ বাইম আউসলেন্ডারআম্ট লাইডার নিখট জোফর্ট বেআরবাইটেট ভেয়ার্ডেন।',
      meaningEn: 'Because of the missing signature, your application at the immigration office unfortunately could not be processed immediately.',
      meaningBn: 'স্বাক্ষর না থাকার কারণে আউসল্যান্ডারআম্টে তোমার আবেদনটি দুর্ভাগ্যবশত সাথে সাথেই প্রক্রিয়াজাত করা সম্ভব হয়নি।',
      kind: 'negative',
      noteBn: 'অতীতে অসম্ভবতা: "konnte ... nicht sofort bearbeitet werden."।',
      positionGrid: {
        pos1: 'Wegen der fehlenden Unterschrift',
        pos2: 'konnte',
        pos3: 'dein Antrag beim Ausländeramt leider nicht sofort',
        ende: 'bearbeitet werden.'
      }
    },
    {
      german: 'Ich bin sehr froh, dass diese langen Papierformulare ab dem nächsten Monat nicht mehr ausgefüllt werden müssen.',
      pronunciationBn: 'ইখ বিন জেয়ার ফ্রো, দাস ডিজে লাঙ্গেন পাপিয়ারফর্মুলারে আব ডেম নেখ্সটেন মোনাট নিখট মেয়ার আউসগেফ্যুল্ট ভেয়ার্ডেন ম্যুসেন।',
      meaningEn: 'I am very glad that these long paper forms no longer have to be filled out starting next month.',
      meaningBn: 'আমি খুব খুশি যে আগামী মাস থেকে এই দীর্ঘ কাগজের ফর্মগুলো আর পূরণ করতে হবে না।',
      kind: 'negative',
      noteBn: '"nicht mehr ... müssen" = আর প্রয়োজন নেই! ৩-ক্রিয়ার লেজ: "ausgefüllt werden müssen"।',
      positionGrid: {
        pos1: 'Ich',
        pos2: 'bin',
        pos3: 'sehr froh,',
        ende: 'dass diese Papierformulare ... nicht mehr ausgefüllt werden müssen.'
      }
    },
    {
      german: 'Weil die wichtige Akte noch unvollständig war, konnte dem Bewerber in diesem Fall leider nicht geholfen werden.',
      pronunciationBn: 'ভাইল ডি ভিখটিগে আকটে নখ উনফলশ্টেন্ডিখ ভার, কন্টে ডেম বেভ্যার্বার ইন ডিজেম ফাল লাইডার নিখট গেহোলফেন ভেয়ার্ডেন।',
      meaningEn: 'Because the important file was still incomplete, the applicant could unfortunately not be helped in this case.',
      meaningBn: 'গুরুত্বপূর্ণ ফাইলটি অসম্পূর্ণ থাকায় এক্ষেত্রে দুর্ভাগ্যবশত আবেদনকারীকে সাহায্য করা সম্ভব হয়নি।',
      kind: 'negative',
      noteBn: 'অব্যক্তিগত Dativ-Passiv + অতীত Modalverb: "dem Bewerber" (Dativ!) তাই "konnte" (Singular) + "geholfen werden"!',
      positionGrid: {
        pos1: 'Weil die wichtige Akte noch unvollständig war,',
        pos2: 'konnte',
        pos3: 'dem Bewerber in diesem Fall leider nicht',
        ende: 'geholfen werden.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Muss dieses lange Anmeldeformular wirklich noch vor dem Wochenende komplett auf Deutsch ausgefüllt werden?',
      pronunciationBn: 'মুস ডিজেস লাঙ্গে আনমেল্ডেফর্মুলার ভিয়ার্কলিখ নখ ফোর ডেম ভোখেনএন্ডে কমপ্লেট আউফ ডয়েশ আউসগেফ্যুল্ট ভেয়ার্ডেন?',
      meaningEn: 'Does this long registration form really still have to be filled out completely in German before the weekend?',
      meaningBn: 'এই দীর্ঘ নিবন্ধন ফর্মটি কি সত্যিই সপ্তাহান্তের আগেই সম্পূর্ণভাবে জার্মান ভাষায় পূরণ করতে হবে?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে Modalverb "Muss" শুরুতে এবং "ausgefüllt werden?" একদম শেষে বসেছে।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Muss',
        pos3: 'dieses lange Anmeldeformular ... komplett auf Deutsch',
        ende: 'ausgefüllt werden?'
      }
    },
    {
      german: 'Kann die neue Lern-App auch problemlos auf älteren Smartphones mit wenig Speicherplatz installiert werden?',
      pronunciationBn: 'কান ডি নয়ে ল্যার্ন-অ্যাপ আউখ প্রবলেমলোস আউফ এল্টেরেন স্মার্টফোন্স মিট ভেনিখ শ্পাইখারপ্লাটস ইনস্টালিয়ার্ট ভেয়ার্ডেন?',
      meaningEn: 'Can the new learning app also be installed without problems on older smartphones with little storage space?',
      meaningBn: 'নতুন লার্নিং অ্যাপটি কি কম স্টোরেজযুক্ত পুরোনো স্মার্টফোনগুলোতেও ঝামেলা ছাড়াই ইনস্টল করা যাবে?',
      kind: 'yesNoQuestion',
      noteBn: 'প্রযুক্তিগত সক্ষমতা যাচাই করার স্বাভাবিক প্রশ্ন: "Kann ... installiert werden?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Kann',
        pos3: 'die neue Lern-App ... auf älteren Smartphones',
        ende: 'installiert werden?'
      }
    },
    {
      german: 'Darf in diesem ruhigen Lesesaal der Universitätsbibliothek eigentlich leise mit dem Nachbarn gesprochen werden?',
      pronunciationBn: 'ডার্ফ ইন ডিজেম রুইগেন লেজেজাল ডেয়ার উনিভেয়ার্সিটেটসবিলিওটেক আইগেন্টলিখ লাইজে মিট ডেম নাখবার্ন গেশ্প্রোখেন ভেয়ার্ডেন?',
      meaningEn: 'Is one actually allowed to speak quietly with a neighbor in this quiet reading room of the university library?',
      meaningBn: 'বিশ্ববিদ্যালয় লাইব্রেরির এই শান্ত পাঠকক্ষে কি আসলে পাশের জনের সাথে আস্তে কথা বলা যায়?',
      kind: 'yesNoQuestion',
      noteBn: 'কোনো Nominativ Subject নেই—অব্যক্তিগত অনুমতি জিজ্ঞাসায় "Darf ... gesprochen werden?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Darf',
        pos3: 'in diesem ruhigen Lesesaal ... leise mit dem Nachbarn',
        ende: 'gesprochen werden?'
      }
    },
    {
      german: 'Musste der gesamte Mietvertrag nach dieser kleinen Änderung des Datums eigentlich noch einmal neu gedruckt werden?',
      pronunciationBn: 'মুসটে ডেয়ার গেজাম্টে মিটফেয়ারট্রাগ নাখ ডিজার ক্লাইনেন এন্ডেরুং ডেস ডাটুম্স আইগেন্টলিখ নখ আইনমাল নয় গেড্রুকট ভেয়ার্ডেন?',
      meaningEn: 'Did the entire rental contract actually have to be printed again after this small change of the date?',
      meaningBn: 'তারিখের এই ছোট্ট পরিবর্তনের পর পুরো ভাড়ার চুক্তিপত্রটি কি আসলেই আবার নতুন করে প্রিন্ট করতে হয়েছিল?',
      kind: 'yesNoQuestion',
      noteBn: 'অতীতের বাধ্যবাধকতা নিয়ে প্রশ্ন: "Musste ... gedruckt werden?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Musste',
        pos3: 'der gesamte Mietvertrag nach dieser Änderung ... neu',
        ende: 'gedruckt werden?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Bis wann müssen alle beglaubigten Zeugnisse spätestens bei der Ausbildungsfirma im Portal hochgeladen werden?',
      pronunciationBn: 'বিস ভান ম্যুসেন আলে বেগ্লাউবিগটেন সয়গনিসে শ্পেটেস্টেন্স বাই ডেয়ার আউসবিল্ডুংসফির্মা ইম পোর্টাল হোখগেলাডেন ভেয়ার্ডেন?',
      meaningEn: 'By when at the latest must all certified certificates be uploaded to the portal of the training company?',
      meaningBn: 'সর্বশেষ কবে নাগাদ সব সত্যায়িত সার্টিফিকেট আউসবিল্ডুং কোম্পানির পোর্টালে আপলোড করতে হবে?',
      kind: 'wQuestion',
      noteBn: 'সময়সীমা জানার W-প্রশ্ন: "Bis wann müssen ... hochgeladen werden?" ("hochladen" -> "hochgeladen")।',
      positionGrid: {
        pos1: 'Bis wann',
        pos2: 'müssen',
        pos3: 'alle beglaubigten Zeugnisse spätestens ... im Portal',
        ende: 'hochgeladen werden?'
      }
    },
    {
      german: 'Wie kann die Zusammenarbeit zwischen den verschiedenen Teams in Zukunft noch effizienter organisiert werden?',
      pronunciationBn: 'ভি কান ডি সুজামেনআরবাইট সভিশেন ডেন ফেয়ারশিডেনেন টিম্স ইন সুকুনফ্ট নখ এফিটসিয়েন্টার অর্গানিজিয়ার্ট ভেয়ার্ডেন?',
      meaningEn: 'How can cooperation between the different teams be organized even more efficiently in the future?',
      meaningBn: 'ভবিষ্যতে বিভিন্ন টিমের মধ্যে সমন্বয় কীভাবে আরও কার্যকরভাবে সংগঠিত করা যেতে পারে?',
      kind: 'wQuestion',
      noteBn: 'Sprechen Teil 2/3-এ সমাধান বা আলোচনার প্রশ্ন শুরু করার চমৎকার B1 ফ্রেজ!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'kann',
        pos3: 'die Zusammenarbeit zwischen den Teams ... noch effizienter',
        ende: 'organisiert werden?'
      }
    },
    {
      german: 'Warum durfte das neue Bürogebäude gestern Nachmittag wegen der elektrischen Bauarbeiten nicht betreten werden?',
      pronunciationBn: 'ভারুম ডুর্ফটে দাস নয়ে ব্যুরোগেবয়ডে গেস্টার্ন নাখমিটাগ ভেগেন ডেয়ার এলেকট্রিশেন বাউআরবাইটেন নিখট বেট্রেটেন ভেয়ার্ডেন?',
      meaningEn: 'Why was the new office building not allowed to be entered yesterday afternoon due to the electrical construction work?',
      meaningBn: 'বৈদ্যুতিক নির্মাণকাজের কারণে গতকাল বিকেলে নতুন অফিস ভবনে প্রবেশ করা কেন নিষেধ ছিল?',
      kind: 'wQuestion',
      noteBn: 'অতীতে নিষেধাজ্ঞার কারণ জানতে "Warum durfte ... nicht betreten werden?" ("betreten"-এ "ge-" নেই!)।',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'durfte',
        pos3: 'das neue Bürogebäude gestern ... nicht',
        ende: 'betreten werden?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k17-01',
      type: 'fillBlank',
      promptBn: 'মোডাল ভার্ব „müssen“ থাকায় শেষের শব্দটি কী হবে? („werden“ vs „worden“):',
      promptDe: 'Alle wichtigen Projektdaten müssen vor dem Ausschalten des Laptops sorgfältig gespeichert ___.',
      choices: ['werden', 'worden', 'wird', 'geworden'],
      answer: 'werden',
      explanationBn:
        'বাক্যে মোডাল ভার্ব "müssen" থাকায় প্যাসিভ অংশটি হবে `Partizip II + werden` (Infinitiv)—কখনোই `worden` নয়!',
      explanationEn:
        'With the modal verb "müssen" in Position 2, the passive construction at the end always uses the infinitive "werden" (never "worden").'
    },
    {
      id: 'ex-b1-k17-02',
      type: 'fillBlank',
      promptBn: 'শেষে „gelöst werden“ আছে—অতীতের সামর্থ্য বোঝাতে Pos 2-এ কী বসবে?',
      promptDe: 'Dank des schnellen Supports ___ das Netzwerkproblem gestern innerhalb einer Stunde gelöst werden.',
      choices: ['konnte', 'wurde', 'ist', 'hatte'],
      answer: 'konnte',
      explanationBn:
        'শেষে Infinitiv "werden" থাকায় বুঝতে হবে Pos 2-এ একটি Modalverb চাই! অতীতে "সম্ভব হয়েছিল" বোঝাতে "konnte" একমাত্র সঠিক উত্তর।',
      explanationEn:
        'Because the infinitive "werden" stands at the end, Position 2 requires a modal verb. "konnte" expresses past ability/possibility ("could be solved").'
    },
    {
      id: 'ex-b1-k17-03',
      type: 'fillBlank',
      promptBn: '৩-ক্রিয়ার Nebensatz ক্রম টেস্ট („dass ... muss“): শূন্যস্থানে সঠিক অংশটি বেছে নাও:',
      promptDe: 'Der Chef betont, dass der neue Arbeitsvertrag unbedingt bis Freitag ___ muss.',
      choices: ['unterschrieben werden', 'werden unterschrieben', 'unterschrieben worden', 'unterschreiben werden'],
      answer: 'unterschrieben werden',
      explanationBn:
        'Nebensatz-এ ক্রম হলো: `[Partizip II] + werden + [Modalverb]` -> তাই হবে `unterschrieben werden muss`!',
      explanationEn:
        'In a subordinate clause with a modal passive, the fixed verb order at the end is "[Partizip II] + werden + [Modalverb]": "unterschrieben werden muss".'
    },
    {
      id: 'ex-b1-k17-04',
      type: 'fillBlank',
      promptBn: 'অর্থ ও নিয়ম যাচাই: হাসপাতালে জোরে কথা বলা নিষেধ বোঝাতে কী বসবে?',
      promptDe: 'In diesem Krankenhaus ___ auf den Fluren überhaupt nicht laut telefoniert werden.',
      choices: ['darf', 'muss', 'wird', 'wurde'],
      answer: 'darf',
      explanationBn:
        'শেষে Infinitiv "werden" আছে (তাই `wird/wurde` বাদ!), এবং নিষেধাজ্ঞা ("করা যাবে না / নিষেধ") বোঝাতে সবসময় "darf ... nicht" বসে ("muss nicht" মানে "দরকার নেই")!',
      explanationEn:
        'With "werden" at the end, a modal verb is required, and "darf ... nicht" expresses strict prohibition ("is not allowed to").'
    },
    {
      id: 'ex-b1-k17-05',
      type: 'transform',
      promptBn: 'Aktiv থেকে Passiv mit Modalverb রূপান্তর: নিচের বাক্যটির সঠিক Passiv রূপ কোনটি?',
      promptDe: 'Aktiv: „Man kann diesen schwierigen Fehler sehr leicht vermeiden.“',
      choices: [
        'Dieser schwierige Fehler kann sehr leicht vermieden werden.',
        'Dieser schwierige Fehler wird sehr leicht vermieden können.',
        'Dieser schwierige Fehler kann sehr leicht vermeiden werden.',
        'Dieser schwierige Fehler ist sehr leicht vermieden worden.'
      ],
      answer: 'Dieser schwierige Fehler kann sehr leicht vermieden werden.',
      explanationBn:
        '"vermeiden"-এর Partizip II হলো "vermieden" (অবিভাজ্য ver-), আর "man" বাদ গিয়ে "kann ... vermieden werden." সঠিক রূপ!',
      explanationEn:
        '"diesen schwierigen Fehler" becomes the subject, "kann" stays in Pos 2, and "vermieden" (Partizip II of "vermeiden") + "werden" go to the end.'
    },
    {
      id: 'ex-b1-k17-06',
      type: 'transform',
      promptBn: 'Error X-Ray (৩-ক্রিয়ার Nebensatz ক্রম ও „worden“ বিভ্রান্তি): সঠিক B1 বাক্যটি বেছে নাও:',
      promptDe: 'ভুল বাক্য: „Ich weiß, dass diese Aufgabe muss noch heute erledigt geworden.“',
      choices: [
        'Ich weiß, dass diese Aufgabe noch heute erledigt werden muss.',
        'Ich weiß, dass diese Aufgabe noch heute muss erledigt werden.',
        'Ich weiß, dass diese Aufgabe noch heute erledigt worden muss.',
        'Ich weiß, dass diese Aufgabe noch heute erledigen werden muss.'
      ],
      answer: 'Ich weiß, dass diese Aufgabe noch heute erledigt werden muss.',
      explanationBn:
        '১ম বাক্যে "dass"-এর শেষে নিখুঁতভাবে `[Partizip II: erledigt] + [werden] + [Modal: muss]` ক্রমটি মানা হয়েছে!',
      explanationEn:
        'Option 1 fixes both the subordinate clause verb order (moving "muss" to the very end) and replaces "geworden" with the infinitive "werden".'
    },
    {
      id: 'ex-b1-k17-07',
      type: 'transform',
      promptBn: 'Präsens থেকে Präteritum (অতীত Modal + Passiv): গতকাল বা সপ্তাহান্তে কাজটি করতে হয়েছিল—সঠিক রূপ কোনটি?',
      promptDe: 'Präsens: „Das gesamte Büro muss am Wochenende gereinigt werden.“',
      choices: [
        'Das gesamte Büro musste am Wochenende gereinigt werden.',
        'Das gesamte Büro wurde am Wochenende gereinigt müssen.',
        'Das gesamte Büro müsste am Wochenende gereinigt werden.',
        'Das gesamte Büro musste am Wochenende gereinigt worden.'
      ],
      answer: 'Das gesamte Büro musste am Wochenende gereinigt werden.',
      explanationBn:
        'অতীতে বোঝাতে "muss" বদলে "musste" হবে (Umlaut নেই!), আর শেষের অংশ অপরিবর্তিত থাকবে: "gereinigt werden."।',
      explanationEn:
        'To put a modal passive into the simple past, change "muss" to "musste" (no umlaut) and keep "gereinigt werden" unchanged at the end.'
    },
    {
      id: 'ex-b1-k17-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে বাধ্যবাধকতামূলক Passiv („muss ... bezahlt werden“) বাক্য তৈরি করো:',
      promptDe: '„বিলটি আগামী সোমবারের মধ্যে সম্পূর্ণভাবে পরিশোধ করতে হবে।“',
      tokens: ['bezahlt', 'muss', 'komplett', 'Montag', 'Die', 'werden.', 'nächsten', 'bis', 'Rechnung'],
      answer: 'Die Rechnung muss bis nächsten Montag komplett bezahlt werden.',
      explanationBn:
        '"Die Rechnung" + "muss" (Pos 2) + "bis nächsten Montag komplett" + "bezahlt werden." (Ende)।',
      explanationEn:
        '"Die Rechnung" takes Position 1, "muss" takes Position 2, and "bezahlt werden." closes the sentence.'
    },
    {
      id: 'ex-b1-k17-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে অতীতের সামর্থ্যহীনতার Passiv („konnte ... gefunden werden“) গড়ো:',
      promptDe: '„দুর্ভাগ্যবশত গতকাল আমাদের জন্য কোনো দ্রুত সমাধান পাওয়া যায়নি।“',
      tokens: ['Lösung', 'konnte', 'gefunden', 'schnelle', 'Leider', 'werden.', 'für', 'gestern', 'uns', 'keine'],
      answer: 'Leider konnte gestern keine schnelle Lösung für uns gefunden werden.',
      explanationBn:
        '"Leider" (Pos 1) -> "konnte" (Pos 2) -> "gestern keine schnelle Lösung für uns" -> "gefunden werden."।',
      explanationEn:
        '"Leider" in Position 1 triggers inversion ("konnte"), followed by the negated subject and "gefunden werden." at the end.'
    },
    {
      id: 'ex-b1-k17-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে ৩-ক্রিয়ার Nebensatz („weil ... geöffnet werden darf“) তৈরি করো:',
      promptDe: '„আমরা বাইরে অপেক্ষা করছি, কারণ দরজাটি নয়টার পরই কেবল খোলা যাবে।“',
      tokens: ['erst', 'weil', 'darf.', 'warten', 'Tür', 'neun', 'Wir', 'geöffnet', 'ab', 'draußen,', 'werden', 'die'],
      answer: 'Wir warten draußen, weil die Tür erst ab neun geöffnet werden darf.',
      explanationBn:
        '"Wir warten draußen," -> "weil die Tür erst ab neun" -> ৩-ক্রিয়ার ক্রম "geöffnet werden darf."।',
      explanationEn:
        'The "weil" clause ends with the three-verb cluster in exact order: "geöffnet werden darf.".'
    }
  ]
}



const b1Kapitel18: GrammarRule = {
  id: 'b1-kap-18-passiversatzformen',
  level: 'B1',
  chapter: 'Kapitel 18',
  category: 'Passiv',
  titleDe: 'Passiversatzformen: man, sich lassen + Infinitiv, -bar-Adjektive & sein + zu + Infinitiv',
  titleBn: 'কর্মবাচ্যের ছদ্মবেশ (Passiversatzformen): man, sich lassen + Infinitiv ও -bar বিশেষণ (Lesen-এর সিনোনিম মাস্টারক্লাস!)',
  titleEn: 'Passive Alternatives: man, sich lassen + Infinitive, -bar Adjectives & sein + zu + Infinitive',
  formula:
    '১) man (সবাই/কেউ): man + Verb (সর্বদা ৩য় পুরুষ একবচন!) + ...  [Akk: einen | Dat: einem]\n' +
    '২) sich lassen + Infinitiv (= kann ... werden): Subjekt (বস্তু!) + lässt/lassen + sich + ... + Infinitiv (Ende)\n' +
    '৩) -bar / -lich / -abel বিশেষণ (= kann ... werden): Subjekt + sein (ist/sind/war) + Stamm + -bar\n' +
    '৪) sein + zu + Infinitiv (= muss / kann ... werden): Subjekt + sein + ... + zu + Infinitiv (Ende)',
  explanationBn:
    '🧠 ব্রেনে চিরতরে সেভ করার মেমোরি হুক — "প্যাসিভের ৪টি ছদ্মবেশ (Goethe Lesen-এর #১ সিনোনিম ফাঁদ!)":\n' +
    'একটি লেখা বা প্রবন্ধে বারবার `wird ... gemacht` বা `kann ... gelöst werden` লিখলে জার্মানরা একঘেয়ে মনে করে। তাই তারা দেখতে **Aktiv-এর মতো কিন্তু অর্থে ১০০% Passiv**—এমন ৪টি "ছদ্মবেশী রূপ" (`Passiversatzformen`) ব্যবহার করে! Goethe B1 Lesen-এ টেক্সটে থাকবে এই ছদ্মবেশী রূপ, আর প্রশ্নে থাকবে আসল Passiv (বা উল্টোটা)!\n\n' +
    '১) **`man` + Aktiv** (= `werden + Partizip II`):\n' +
    '   • সবচেয়ে সহজ রূপ! `man` (একটি `n`) সর্বদা **৩য় পুরুষ একবচন** Verb নেয় ("man spricht", "man kann", "man muss")।\n' +
    '   • 💎 **লুকানো কেস ফাঁদ (`man` vs `einen` vs `einem`):** অনেকেই জানে না যে `man` কেবল Nominativ-এ থাকে! যখন বাক্যে এটি Akkusativ হয়, তখন হয়ে যায় **`einen`** ("Das stört **einen**." = এটি মানুষকে বিরক্ত করে), আর Dativ হলে হয়ে যায় **`einem`** ("Hier wird **einem** sofort geholfen.")!\n\n' +
    '২) **`sich lassen` + Infinitiv** (= `kann / konnte + Partizip II + werden` — "করা যায় / করা সম্ভব"):\n' +
    '   • এর ভেতরে সবসময় **"সম্ভাবনা (können)"** লুকানো থাকে! সাবধান: `lassen` একা বসলে মানে "কাউকে দিয়ে করানো", কিন্তু **`sich` + বস্তু-Subject** নিয়ে বসলে অর্থ হয় Passiv!\n' +
    '   • গঠন: `Das Problem **lässt sich** leicht **lösen**.` = `Das Problem **kann** leicht **gelöst werden**.` ("সমস্যাটি সহজেই সমাধান করা যায়।")\n' +
    '   • কনজুগেশন: একবচনে **`lässt sich`** (Umlaut `ä`!), বহুবচনে **`lassen sich`**, আর অতীতে **`ließ sich / ließen sich`** (`konnte ... gelöst werden`)!\n' +
    '   • ⚠️ সাবধান: শেষে অবশ্যই **Infinitiv** (`lösen`, `öffnen`, `reparieren`) বসবে, কখনোই Partizip II নয়!\n\n' +
    '৩) **`sein` + `-bar / -lich / -abel` Adjektiv** (= `kann + Partizip II + werden` — "যোগ্য / সম্ভব্য"):\n' +
    '   • ইংরেজি `-able / -ible`-এর মতোই জার্মানে Verb-এর মূল ধাতুর সাথে `-bar` (বা `-lich` / `-abel`) যোগ করলে সেটি "করা সম্ভব" অর্থ দেয়!\n' +
    '     – `lösen` -> **lösbar** (সমাধানযোগ্য) | `erklären` -> **erklärbar** (ব্যাখ্যাযোগ্য)\n' +
    '     – `bezahlen` -> **bezahlbar** (সাধ্যের মধ্যে) | `erreichen` -> **erreichbar** (যোগাযোগযোগ্য)\n' +
    '     – `trinken` -> **trinkbar** (পানযোগ্য) | `nutzen` -> **nutzbar** (ব্যবহারযোগ্য)\n' +
    '     – `verstehen` -> **verständlich** (বোধগম্য) | `akzeptieren` -> **akzeptabel** (গ্রহণযোগ্য)\n' +
    '   • 🚨 **গোপন নেগেটিভ `un-` (Lesen-এ ফাঁদ!):** বিশেষণের শুরুতে `un-` বসলেই পুরো অর্থ `kann NICHT ... werden` হয়ে যায়! যেমন: `unbezahlbar` = পরিশোধ করা যায় না, `unerreichbar` = যোগাযোগ করা সম্ভব নয়, `unlesbar` = পড়া যায় না!\n\n' +
    '৪) **বোনাস মাস্টারস্ট্রোক: `sein + zu + Infinitiv`** (= `muss` অথবা `kann + Partizip II + werden`):\n' +
    '   • অফিসের নোটিশ, পরীক্ষা ও চুক্তিতে এটি প্রচুর থাকে! যেমন: "Der Antrag **ist** bis Freitag **einzureichen**." = "Der Antrag **muss** bis Freitag **eingereicht werden**." (আবেদনটি শুক্রবারের মধ্যে জমা দিতে হবে!)। আবার `leicht/schwer` থাকলে `kann` বোঝায় ("Der Fehler **ist** leicht **zu finden**" = সহজেই খুঁজে পাওয়া যায়)। বিভাজ্য ক্রিয়ায় জিপার নিয়ম (`einzureichen`, `abzugeben`) প্রযোজ্য!\n\n' +
    '🔥 A2 (সাধারণ) বনাম B1 (৯০%+ এক্সাম স্টাইল) তুলনা:\n' +
    '• A2: "Man kann die Datei nicht öffnen. Man kann die Wohnung nicht bezahlen."\n' +
    '• B1 (৯০%+ Elite): "Die Datei lässt sich leider nicht öffnen, und die Mieten im Stadtzentrum sind für Azubis kaum noch bezahlbar."\n\n' +
    '🎯 Goethe B1 পরীক্ষায় নম্বর তোলার ম্যাপ:\n' +
    '• Lesen (Teil 1–5 — ১০০% নিশ্চিত প্রশ্ন!): টেক্সটে থাকবে "Die Tür **ließ sich** nicht öffnen" আর প্রশ্নে থাকবে "Die Tür **konnte** nicht geöffnet werden" (Richtig!)। অথবা টেক্সটে "Das Problem ist **unlösbar**" আর প্রশ্নে "Man **kann** das Problem nicht **lösen**"!\n' +
    '• Schreiben & Sprechen: বারবার `kann ... werden` না লিখে একটি `lässt sich ...` বা `ist gut bezahlbar / erreichbar` ব্যবহার করলে আপনার ভোকাবুলারি ও ব্যাকরণ স্কোর B2 মানের কাছাকাছি পৌঁছে যাবে!',
  explanationEn:
    'German frequently replaces passive constructions with active-looking "Passiversatzformen" to keep style varied—and Goethe B1 Lesen loves paraphrasing between them. (1) "man" takes a 3rd-person singular verb ("einen" in Akk., "einem" in Dat.). (2) "sich lassen + Infinitiv" ("lässt/lassen sich", past: "ließ/ließen sich") directly equals "können + Passiv" ("Das lässt sich lösen" = "Das kann gelöst werden"). (3) Adjectives ending in "-bar" (plus "-lich" / "-abel") paired with "sein" also express possibility ("ist bezahlbar" = "kann bezahlt werden"), while the prefix "un-" negates them ("unlesbar" = "kann nicht gelesen werden"). (4) "sein + zu + Infinitiv" expresses either passive obligation ("muss ... werden") or possibility ("kann ... werden")—Watch the zipper rule on separable verbs ("ist einzureichen").',
  tables: [
    {
      title: '১. কর্মবাচ্যের ৪টি ছদ্মবেশ (Passiv বনাম Passiversatzform সিনোনিম ম্যাপ)',
      headers: ['Passiv (মূল রূপ)', 'Passiversatzform (ছদ্মবেশ)', 'বাস্তব উদাহরণ (দুই রূপই সমার্থক!)'],
      rows: [
        [
          'Das wird hier gemacht.',
          'man + Aktiv',
          'Man macht das hier. (কোনো নির্দিষ্ট কর্তা নেই)'
        ],
        [
          'Das Problem kann gelöst werden.',
          'sich lassen + Infinitiv',
          'Das Problem lässt sich lösen. (অতীতে: ließ sich lösen)'
        ],
        [
          'Die Wohnung kann bezahlt werden.',
          'sein + Adjektiv auf -bar / -lich',
          'Die Wohnung ist bezahlbar. (নেগেটিভ: unbezahlbar!)'
        ],
        [
          'Der Brief muss heute geschickt werden.',
          'sein + zu + Infinitiv',
          'Der Brief ist heute zu schicken. (বা: leicht zu finden = kann...)'
        ]
      ]
    },
    {
      title: '২. Goethe B1-এর #১ „-bar / un-...-bar“ শব্দভান্ডার (Lesen রাডার)',
      headers: ['মূল Verb', '-bar / -lich বিশেষণ', 'নেগেটিভ (un-)', 'Passiv সমার্থক'],
      rows: [
        ['lösen', 'lösbar', 'unlösbar', 'kann (nicht) gelöst werden'],
        ['bezahlen', 'bezahlbar', 'unbezahlbar', 'kann (nicht) bezahlt werden'],
        ['erreichen', 'erreichbar', 'unerreichbar', 'kann (nicht) erreicht werden'],
        ['lesen', 'lesbar / leserlich', 'unlesbar', 'kann (nicht) gelesen werden'],
        ['brauchen / nutzen', 'brauchbar / nutzbar', 'unbrauchbar', 'kann (nicht) genutzt werden'],
        ['verstehen', 'verständlich', 'unverständlich', 'kann (nicht) verstanden werden']
      ]
    },
    {
      title: '৩. „sich lassen“ কনজুগেশন ও „man“-এর ৩টি কেস',
      headers: ['বিষয়', 'একবচন / Nominativ', 'বহুবচন / Akkusativ / Dativ'],
      rows: [
        [
          'sich lassen (Präsens)',
          'Der Fehler lässt sich beheben.',
          'Die Fehler lassen sich beheben.'
        ],
        [
          'sich lassen (Präteritum)',
          'Die Tür ließ sich nicht öffnen.',
          'Die Türen ließen sich nicht öffnen.'
        ],
        [
          'man (Nom. / Akk. / Dat.)',
          'Nom: Man lernt viel.',
          'Akk: Das ärgert einen. | Dat: Hier hilft man einem.'
        ]
      ]
    },
    {
      title: '৪. ৪-ধরনের বাক্যের পজিশন চার্ট (Pos 1 | Pos 2 | Pos 3 | Ende)',
      headers: ['বাক্যের ধরন', 'Pos 1 (Vorfeld)', 'Pos 2 (Verb)', 'Pos 3 (Mitte)', 'Ende (Infinitiv / Adj / zu-Inf.)'],
      rows: [
        [
          'হ্যাঁ-বোধক (sich lassen)',
          'Dieses Softwareproblem',
          'lässt',
          'sich mit einem Neustart schnell',
          'lösen.'
        ],
        [
          'হ্যাঁ-বোধক (sein + zu)',
          'Alle alten Batterien',
          'sind',
          'bei uns im Betrieb separat',
          'zu entsorgen.'
        ],
        [
          'না-বোধক (ließ sich nicht)',
          'Die schwere Bürotür',
          'ließ',
          'sich heute Morgen leider überhaupt nicht',
          'öffnen.'
        ],
        [
          'হ্যাঁ/না প্রশ্ন (Lässt sich)',
          '∅ (Ja/Nein-Frage)',
          'Lässt',
          'sich dieser kaputte Reißverschluss noch günstig',
          'reparieren?'
        ],
        [
          'W-প্রশ্ন (Wie + lassen)',
          'Wie',
          'lassen',
          'sich diese beiden Lernmethoden gut miteinander',
          'kombinieren?'
        ]
      ]
    }
  ],
  rulesBreakdownBn: [
    '১. `sich lassen`-এ অবশ্যই **Infinitiv** বসে: "Das lässt sich leicht **erklären**" (ভুলেও Partizip II `erklärt` বসাবে না!)।',
    '২. `sich lassen`-এর ভেতরেই `können` আছে! তাই কখনোই বলবে না ❌ "Das **kann sich** leicht lösen **lassen**"—বলবে শুধু ✅ "Das **lässt sich** leicht lösen."',
    '৩. Noun Subject হলে Nebensatz-এ `sich` বসে Noun-এর আগে: "..., weil **sich** das Problem leicht lösen lässt." (আর Pronoun হলে Subject-এর পরে: "..., weil **es sich** leicht lösen lässt.")।',
    '৪. `-bar` বিশেষণ দিয়ে `Passiv` চেনা: যেকোনো নতুন শব্দে `-bar` দেখলেই ধরে নেবে এর অর্থ "যা ... করা যায়" (`wiederverwendbar` = যা পুনরায় ব্যবহার করা যায়, `erklärbar` = যা ব্যাখ্যা করা যায়)!'
  ],
  examTrapsBn: [
    'ভুলের এক্স-রে ১ (`sich lassen`-এর সাথে Partizip II বা `kann` বসানো): শিক্ষার্থীরা Passiv-এর অভ্যাসবশত লেখে: ❌ "Das Auto lässt sich gut repariert." অথবা ❌ "Das Auto kann sich gut reparieren lassen." সঠিক রূপ: ✅ "Das Auto **lässt sich** gut **reparieren**."',
    'ভুলের এক্স-রে ২ (`lässt` vs `lassen` ও অতীতে `ließ`): বহুবচনে অনেকে ভুল করে একবচন দেয়: ❌ "Viele Fehler lässt sich vermeiden." সঠিক রূপ: ✅ "Viele Fehler **lassen sich** vermeiden." (আর অতীতে `ließen sich`)!',
    'ভুলের এক্স-রে ৩ (`man` + `einen/einem` ও বহুবচন ক্রিয়া): ❌ "Man **sprechen** hier Deutsch." কেন ভুল: `man` সর্বদা ৩য় পুরুষ একবচন! সঠিক রূপ: ✅ "Man **spricht** hier Deutsch." (আর Dativ-এ: "Das schadet **einem**.")।',
    'Goethe B1 Lesen ফাঁদ (`un-...-bar` ও `ließ sich nicht`): টেক্সটে লেখা থাকবে "Der Chef war telefonisch **unerreichbar**" অথবা "Das Fenster **ließ sich** nicht schließen." প্রশ্নে এগুলোকে পাল্টে লিখবে: "Man **konnte** den Chef nicht erreichen" বা "Das Fenster **konnte** nicht geschlossen werden"!'
  ],
  examples: [
    // ৪টি হ্যাঁ-বোধক (affirmative)
    {
      german: 'Dieses komplexe Softwareproblem lässt sich mit einem einfachen Neustart des Systems schnell lösen.',
      pronunciationBn: 'ডিজেস কমপ্লেক্সে সফটওয়্যারপ্রবলেম লেস্ট জিখ মিট আইনেম আইনফাখেন নয়াশ্টার্ট ডেস সিস্টেম্স শ্নেল ল্যোজেন।',
      meaningEn: 'This complex software problem can be solved quickly with a simple restart of the system.',
      meaningBn: 'এই জটিল সফটওয়্যার সমস্যাটি সিস্টেমের একটি সাধারণ রিস্টার্টের মাধ্যমেই দ্রুত সমাধান করা যায়।',
      kind: 'affirmative',
      noteBn: '"lässt sich ... lösen" = "kann ... gelöst werden"! একবচন Subject তাই "lässt" এবং শেষে Infinitiv "lösen"।',
      positionGrid: {
        pos1: 'Dieses komplexe Softwareproblem',
        pos2: 'lässt',
        pos3: 'sich mit einem einfachen Neustart schnell',
        ende: 'lösen.'
      }
    },
    {
      german: 'Viele alltägliche Missverständnisse im Büro lassen sich durch ein offenes Gespräch leicht vermeiden.',
      pronunciationBn: 'ফিলে আল্টেগলিখে মিসফেয়ারশ্টেন্ডনিসে ইম ব্যুরো লাসেন জিখ ডুর্খ আইন অফেনেস গেশ্প্রেখ লাইখট ফেয়ারমাইডেন।',
      meaningEn: 'Many everyday misunderstandings in the office can easily be avoided through an open conversation.',
      meaningBn: 'অফিসের অনেক দৈনন্দিন ভুল বোঝাবুঝি একটি খোলামেলা আলোচনার মাধ্যমে সহজেই এড়ানো যায়।',
      kind: 'affirmative',
      noteBn: 'বহুবচন Subject ("Viele alltägliche Missverständnisse") -> তাই "lassen sich ... vermeiden" এবং মাধ্যম "durch"।',
      positionGrid: {
        pos1: 'Viele alltägliche Missverständnisse im Büro',
        pos2: 'lassen',
        pos3: 'sich durch ein offenes Gespräch leicht',
        ende: 'vermeiden.'
      }
    },
    {
      german: 'In diesem ruhigen Stadtteil sind kleine Wohnungen für junge Auszubildende glücklicherweise noch gut bezahlbar.',
      pronunciationBn: 'ইন ডিজেম রুইগেন শ্টাটটাইল জিন্ড ক্লাইনে ভোনুঙ্গেন ফ্যুয়ার ইয়ুঙ্গে আউসসুবিল্ডেন্ডে গ্ল্যুকলিখারভাইজে নখ গুট বেসালবার।',
      meaningEn: 'In this quiet district, small apartments are fortunately still quite affordable for young trainees.',
      meaningBn: 'এই শান্ত এলাকায় তরুণ শিক্ষানবিশদের জন্য ছোট বাসাগুলো সৌভাগ্যবশত এখনো সাধ্যের মধ্যেই (পরিশোধযোগ্য)।',
      kind: 'affirmative',
      noteBn: '"sind ... bezahlbar" = "können ... bezahlt werden"! দৈনন্দিন জার্মানে অত্যন্ত প্রচলিত `-bar` বিশেষণ।',
      positionGrid: {
        pos1: 'In diesem ruhigen Stadtteil',
        pos2: 'sind',
        pos3: 'kleine Wohnungen für junge Auszubildende glücklicherweise noch gut',
        ende: 'bezahlbar.'
      }
    },
    {
      german: 'In Deutschland muss man den Hausmüll sorgfältig trennen, und alte Batterien sind separat zu entsorgen.',
      pronunciationBn: 'ইন ডয়েশলান্ড মুস মান ডেন হাউসম্যুল জর্গফেল্টিখ ট্রেনেন, উন্ড আল্টে বাটেরিয়েন জিন্ড জেপারাট সু এন্টজর্গেন।',
      meaningEn: 'In Germany, one has to separate household waste carefully, and old batteries must be disposed of separately.',
      meaningBn: 'জার্মানিতে গৃহস্থালির বর্জ্য যত্ন সহকারে আলাদা করতে হয়, এবং পুরোনো ব্যাটারি আলাদাভাবে ফেলতে হবে।',
      kind: 'affirmative',
      noteBn: 'একই বাক্যে "man" (একবচন Verb) এবং অফিশিয়াল নিয়ম "sind ... zu entsorgen" (= müssen entsorgt werden)!',
      positionGrid: {
        pos1: 'In Deutschland',
        pos2: 'muss',
        pos3: 'man den Hausmüll sorgfältig trennen, und alte Batterien sind separat',
        ende: 'zu entsorgen.'
      }
    },

    // ৪টি না-বোধক (negative)
    {
      german: 'Manche veralteten Programme lassen sich auf diesem modernen Betriebssystem leider nicht mehr installieren.',
      pronunciationBn: 'মান্খে ফেয়ারআল্টেটেন প্রোগ্রামে লাসেন জিখ আউফ ডিজেম মডের্নেন বেট্রিব্সসিস্টেম লাইডার নিখট মেয়ার ইনস্টালিরেন।',
      meaningEn: 'Unfortunately, some outdated programs can no longer be installed on this modern operating system.',
      meaningBn: 'দুর্ভাগ্যবশত কিছু পুরোনো প্রোগ্রাম এই আধুনিক অপারেটিং সিস্টেমে আর ইনস্টল করা যায় না।',
      kind: 'negative',
      noteBn: 'Plural "lassen sich ... nicht mehr installieren" — আইটি ব্যবহারকারীদের অতি পরিচিত বাক্য!',
      positionGrid: {
        pos1: 'Manche veralteten Programme',
        pos2: 'lassen',
        pos3: 'sich auf diesem modernen Betriebssystem leider nicht mehr',
        ende: 'installieren.'
      }
    },
    {
      german: 'Die schwere Eingangstür des Büros ließ sich heute Morgen ohne den neuen Schlüssel überhaupt nicht öffnen.',
      pronunciationBn: 'ডি শ্ভেরে আইনগাংসট্যুয়ার ডেস ব্যুরোস লিস জিখ হয়েটে মরগেন ওনে ডেন নয়েইন শ্ল্যুসেল উবারহাউপ্ট নিখট অফনেন।',
      meaningEn: 'The heavy entrance door of the office could not be opened at all this morning without the new key.',
      meaningBn: 'নতুন চাবিটি ছাড়া আজ সকালে অফিসের ভারী প্রবেশদ্বারটি একদমই খোলা যায়নি।',
      kind: 'negative',
      noteBn: '💎 অতীতের রূপ "ließ sich ... nicht öffnen" (= konnte nicht geöffnet werden) — Lesen-এ প্রায়ই আসে!',
      positionGrid: {
        pos1: 'Die schwere Eingangstür des Büros',
        pos2: 'ließ',
        pos3: 'sich heute Morgen ohne den neuen Schlüssel überhaupt nicht',
        ende: 'öffnen.'
      }
    },
    {
      german: 'Ohne eine stabile Internetverbindung ist unser Teamleiter im Zug leider nicht erreichbar und die Datei bleibt unbrauchbar.',
      pronunciationBn: 'ওনে আইনে শ্টাবিলে ইন্টারনেটফেয়ারবিন্ডুং ইস্ট উনজার টিমলাইটার ইম সুগ লাইডার নিখট এয়াররাইখবার উন্ড ডি ডাটাই ব্লাইব্ট উনব্রাউখবার।',
      meaningEn: 'Without a stable internet connection, our team leader is unfortunately unreachable on the train and the file remains unusable.',
      meaningBn: 'স্থিতিশীল ইন্টারনেট সংযোগ ছাড়া ট্রেনে আমাদের টিম লিডারের সাথে দুর্ভাগ্যবশত যোগাযোগ করা সম্ভব নয় এবং ফাইলটি ব্যবহার অযোগ্য থেকে যায়।',
      kind: 'negative',
      noteBn: '"nicht erreichbar" (= kann nicht erreicht werden) এবং "unbrauchbar" (= kann nicht gebraucht werden) — জোড়া `-bar` ব্যবহার!',
      positionGrid: {
        pos1: 'Ohne eine stabile Internetverbindung',
        pos2: 'ist',
        pos3: 'unser Teamleiter im Zug leider nicht erreichbar und die Datei bleibt',
        ende: 'unbrauchbar.'
      }
    },
    {
      german: 'In einem ruhigen Großraumbüro darf man während der Kernarbeitszeit keine langen privaten Telefonate führen.',
      pronunciationBn: 'ইন আইনেম রুইগেন গ্রোসরাউমব্যুরো ডার্ফ মান ভ্যারেন্ড ডেয়ার কেয়ার্নআরবাইটসসাইট কাইনে লাঙ্গেন প্রিভাটেন টেলিফোনাটে ফ্যুয়েরেন।',
      meaningEn: 'In a quiet open-plan office, one is not allowed to make long personal phone calls during core working hours.',
      meaningBn: 'একটি শান্ত ওপেন-প্ল্যান অফিসে মূল কর্মঘণ্টার সময় দীর্ঘ ব্যক্তিগত ফোন কল করা যায় না (নিষেধ)।',
      kind: 'negative',
      noteBn: '"darf man ... keine ... führen" = "dürfen keine ... geführt werden" (Passiv-এর সহজ বিকল্প)।',
      positionGrid: {
        pos1: 'In einem ruhigen Großraumbüro',
        pos2: 'darf',
        pos3: 'man während der Kernarbeitszeit keine langen privaten Telefonate',
        ende: 'führen.'
      }
    },

    // ৪টি হ্যাঁ-না প্রশ্ন (yesNoQuestion)
    {
      german: 'Lässt sich dieser kaputte Reißverschluss an meiner Winterjacke eigentlich noch günstig reparieren?',
      pronunciationBn: 'লেস্ট জিখ ডিজার কাপুটে রাইসফেয়ারশ্লুস আন মাইনার ভিন্টারইয়্যাকে আইগেন্টলিখ নখ গ্যুন্সটিখ রেপারিরেন?',
      meaningEn: 'Can this broken zipper on my winter jacket actually still be repaired cheaply?',
      meaningBn: 'আমার শীতের জ্যাকেটের এই নষ্ট চেইনটি কি আসলে এখনো সস্তায় মেরামত করা যাবে?',
      kind: 'yesNoQuestion',
      noteBn: 'হ্যাঁ/না প্রশ্নে "Lässt" (Pos 1/প্রশ্নবোধক) + "sich" + Subject + শেষে Infinitiv "reparieren?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Lässt',
        pos3: 'sich dieser kaputte Reißverschluss an meiner Jacke noch günstig',
        ende: 'reparieren?'
      }
    },
    {
      german: 'Lassen sich diese beiden praktischen Lernmethoden im vollen Arbeitsalltag gut miteinander kombinieren?',
      pronunciationBn: 'লাসেন জিখ ডিজে বাইডেন প্রাকটিশেন ল্যার্নমেটোডেন ইম ফলেন আরবাইটসআল্টাগ গুট মিটআইনান্ডার কমবিনিরেন?',
      meaningEn: 'Can these two practical learning methods be combined well with each other in a busy workday?',
      meaningBn: 'ব্যস্ত কর্মদিবসের রুটিনে এই দুটি কার্যকর শেখার পদ্ধতি কি একসাথে ভালোভাবে সমন্বয় করা যায়?',
      kind: 'yesNoQuestion',
      noteBn: 'Plural Subject ("diese beiden praktischen Lernmethoden") তাই "Lassen sich ... kombinieren?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Lassen',
        pos3: 'sich diese beiden Lernmethoden im Alltag gut miteinander',
        ende: 'kombinieren?'
      }
    },
    {
      german: 'Ist der neue Projektleiter am Freitagnachmittag überhaupt noch persönlich oder telefonisch erreichbar?',
      pronunciationBn: 'ইস্ট ডেয়ার নয়ে প্রোইয়্যেক্টলাইটার আম ফ্রাইটাগনাখমিটাগ উবারহাউপ্ট নখ পেয়ারজ্যোনলিখ ওডার টেলিফোনিশ এয়াররাইখবার?',
      meaningEn: 'Is the new project manager still reachable in person or by phone at all on Friday afternoon?',
      meaningBn: 'শুক্রবার বিকেলে নতুন প্রজেক্ট লিডারের সাথে কি সরাসরি বা ফোনে আদৌ যোগাযোগ করা যাবে?',
      kind: 'yesNoQuestion',
      noteBn: '"Ist ... erreichbar?" = "Kann ... erreicht werden?" (অত্যন্ত প্রচলিত অফিস প্রশ্ন)।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Ist',
        pos3: 'der neue Projektleiter am Freitagnachmittag überhaupt noch',
        ende: 'erreichbar?'
      }
    },
    {
      german: 'Kann man die Ergebnisse der schriftlichen B1-Prüfung schon zwei Wochen nach dem Termin online abrufen?',
      pronunciationBn: 'কান মান ডি এয়ারগেবনিসে ডেয়ার শ্রিফ্টলিখেন বি-আইন্স-প্রুফুং শোন সোয়াই ভোখেন নাখ ডেম টার্মিন অনলাইন আবরুফেন?',
      meaningEn: 'Can one already view the results of the written B1 exam online two weeks after the exam date?',
      meaningBn: 'পরীক্ষার তারিখের দুই সপ্তাহ পরই কি লিখিত বি১ পরীক্ষার ফলাফল অনলাইনে দেখা যাবে?',
      kind: 'yesNoQuestion',
      noteBn: '"Kann man ... abrufen?" = "Können ... abgerufen werden?"।',
      positionGrid: {
        pos1: '∅ (Ja/Nein-Frage)',
        pos2: 'Kann',
        pos3: 'man die Ergebnisse der B1-Prüfung schon zwei Wochen nachher online',
        ende: 'abrufen?'
      }
    },

    // ৩টি W-প্রশ্ন (wQuestion)
    {
      german: 'Wie lässt sich die gesamte Arbeitszeit in unserem wachsenden Team gerechter und flexibler verteilen?',
      pronunciationBn: 'ভি লেস্ট জিখ ডি গেজাম্টে আরবাইটসসাইট ইন উনজেরেম ভাক্সেন্ডেন টিম গেরেখটার উন্ড ফ্লেক্সিব্লার ফেয়ারটাইলন?',
      meaningEn: 'How can the total working time in our growing team be distributed more fairly and flexibly?',
      meaningBn: 'আমাদের বর্ধনশীল টিমে পুরো কাজের সময়টি কীভাবে আরও ন্যায্য ও নমনীয়ভাবে বণ্টন করা যায়?',
      kind: 'wQuestion',
      noteBn: '"Wie lässt sich..." দিয়ে দারুণ একটি প্রফেশনাল প্রশ্ন তৈরি হয়েছে!',
      positionGrid: {
        pos1: 'Wie',
        pos2: 'lässt',
        pos3: 'sich die gesamte Arbeitszeit ... gerechter und flexibler',
        ende: 'verteilen?'
      }
    },
    {
      german: 'Warum ließ sich das wichtige Dokument gestern Abend plötzlich nicht mehr auf dem Server speichern?',
      pronunciationBn: 'ভারুম লিস জিখ দাস ভিখটিগে ডকুমেন্ট গেস্টার্ন আবেন্ট প্ল্যোটসলিখ নিখট মেয়ার আউফ ডেম স্যারভার শ্পাইখার্ন?',
      meaningEn: 'Why could the important document suddenly no longer be saved on the server yesterday evening?',
      meaningBn: 'গতকাল সন্ধ্যায় হঠাৎ করে কেন গুরুত্বপূর্ণ ডকুমেন্টটি আর সার্ভারে সেভ করা যাচ্ছিল না?',
      kind: 'wQuestion',
      noteBn: 'অতীতের প্রশ্ন "Warum ließ sich ... nicht mehr ... speichern?" (= Warum konnte ... nicht gespeichert werden?)।',
      positionGrid: {
        pos1: 'Warum',
        pos2: 'ließ',
        pos3: 'sich das wichtige Dokument gestern Abend nicht mehr auf dem Server',
        ende: 'speichern?'
      }
    },
    {
      german: 'Wo kann man die neuen Formulare abholen, und welche Dokumente sind beim Termin unbedingt mitzubringen?',
      pronunciationBn: 'ভো কান মান ডি নয়েইন ফর্মুলারে আবহোলেন, উন্ড ভেল্খে ডকুমেন্টে জিন্ড বাইম টার্মিন উনবেডিংট মিটসুব্রিঙ্গেন?',
      meaningEn: 'Where can one pick up the new forms, and which documents must definitely be brought along to the appointment?',
      meaningBn: 'নতুন ফর্মগুলো কোথা থেকে সংগ্রহ করা যাবে, এবং অ্যাপয়েন্টমেন্টে অবশ্যই কী কী কাগজপত্র সাথে নিয়ে আসতে হবে?',
      kind: 'wQuestion',
      noteBn: '"sind ... mitzubringen?" = "müssen ... mitgebracht werden?" (বিভাজ্য ক্রিয়া mitbringen -> mitzubringen)।',
      positionGrid: {
        pos1: 'Wo',
        pos2: 'kann',
        pos3: 'man die neuen Formulare abholen, und welche Dokumente sind unbedingt',
        ende: 'mitzubringen?'
      }
    }
  ],
  exercises: [
    {
      id: 'ex-b1-k18-01',
      type: 'fillBlank',
      promptBn: '„sich lassen“-এর সঠিক একবচন বর্তমান রূপ বেছে নাও (Umlaut খেয়াল করো!):',
      promptDe: 'Dieses kleine Problem im Programmcode ___ sich in wenigen Minuten problemlos lösen.',
      choices: ['lässt', 'lassen', 'lasst', 'ließ'],
      answer: 'lässt',
      explanationBn:
        '"Dieses kleine Problem" হলো ৩য় পুরুষ একবচন (es), তাই বর্তমান কালে "lassen" পরিবর্তিত হয়ে "lässt" (Umlaut সহ!) হয়।',
      explanationEn:
        '"Dieses kleine Problem" is third-person singular ("es"), so the present form of "lassen" takes an umlaut: "lässt".'
    },
    {
      id: 'ex-b1-k18-02',
      type: 'fillBlank',
      promptBn: '„Gestern Abend“ (অতীত!) দেখে „sich lassen“-এর সঠিক Präteritum রূপ বসাও:',
      promptDe: 'Gestern Abend ___ sich die alte Tür des Kellers leider überhaupt nicht abschließen.',
      choices: ['ließ', 'lässt', 'wurde', 'ist'],
      answer: 'ließ',
      explanationBn:
        '"Gestern Abend" অতীত বোঝাচ্ছে, এবং শেষে Infinitiv "abschließen" আছে! "lassen"-এর Präteritum হলো "ließ" (`konnte ... abgeschlossen werden`)।',
      explanationEn:
        '"Gestern Abend" marks the past tense, and with the infinitive "abschließen" at the end, the past form of "lassen" is "ließ".'
    },
    {
      id: 'ex-b1-k18-03',
      type: 'fillBlank',
      promptBn: '„kann erreicht werden“ অর্থ বোঝাতে শূন্যস্থানে কোন „-bar“ বিশেষণটি বসবে?',
      promptDe: 'Unser Kundenservice ist montags bis freitags von acht bis achtzehn Uhr telefonisch ___.',
      choices: ['erreichbar', 'erreicht', 'erreichen', 'unlesbar'],
      answer: 'erreichbar',
      explanationBn:
        'কাস্টমার সার্ভিসের সাথে ফোনে "যোগাযোগ করা সম্ভব" (kann erreicht werden) বোঝাতে বিশেষণ "erreichbar" বসবে।',
      explanationEn:
        'To express that customer service "can be reached" by phone, German uses the "-bar" adjective "erreichbar".'
    },
    {
      id: 'ex-b1-k18-04',
      type: 'fillBlank',
      promptBn: '„man“-এর লুকানো Dativ রূপ টেস্ট („helfen“ ক্রিয়ার সাথে!):',
      promptDe: 'In diesem neuen Sportverein wird ___ als Anfänger sehr freundlich geholfen.',
      choices: ['einem', 'einen', 'man', 'sich'],
      answer: 'einem',
      explanationBn:
        '"helfen" একটি Dativ-ক্রিয়া, আর প্যাসিভে "man"-এর Dativ রূপ হলো **`einem`** ("একজনকে সাহায্য করা হয়")!',
      explanationEn:
        '"helfen" takes the dative case, and the dative form of the impersonal pronoun "man" is "einem".'
    },
    {
      id: 'ex-b1-k18-05',
      type: 'transform',
      promptBn: 'Passiv mit „kann“ থেকে „sich lassen“ রূপান্তর (Lesen-এ ১০০% আসে!): সঠিক রূপ কোনটি?',
      promptDe: 'Passiv: „Die alte Software kann leider nicht mehr aktualisiert werden.“',
      choices: [
        'Die alte Software lässt sich leider nicht mehr aktualisieren.',
        'Die alte Software lässt sich leider nicht mehr aktualisiert.',
        'Die alte Software kann sich leider nicht mehr aktualisieren.',
        'Die alte Software lässt leider nicht mehr aktualisieren.'
      ],
      answer: 'Die alte Software lässt sich leider nicht mehr aktualisieren.',
      explanationBn:
        '১ম বাক্যে সঠিকভাবে `lässt sich` + শেষে Infinitiv `aktualisieren` বসেছে! ২য় অপশনে Partizip II, ৩য়টিতে অহেতুক `kann`, আর ৪র্থটিতে `sich` বাদ পড়েছে।',
      explanationEn:
        'Option 1 correctly replaces "kann ... aktualisiert werden" with "lässt sich ... aktualisieren" (using the infinitive at the end).'
    },
    {
      id: 'ex-b1-k18-06',
      type: 'transform',
      promptBn: 'Goethe B1 Lesen সিনোনিম ট্র্যাপ („un-...-bar“): নিচের বাক্যটির ১০০% সমার্থক Passiv রূপ কোনটি?',
      promptDe: 'টেক্সট: „Diese teure Miete im Stadtzentrum ist für junge Azubis unbezahlbar.“',
      choices: [
        'Diese teure Miete im Stadtzentrum kann von jungen Azubis nicht bezahlt werden.',
        'Diese teure Miete im Stadtzentrum muss von jungen Azubis bezahlt werden.',
        'Diese teure Miete im Stadtzentrum wird von jungen Azubis gern bezahlt.',
        'Diese teure Miete im Stadtzentrum darf nicht bezahlt werden.'
      ],
      answer: 'Diese teure Miete im Stadtzentrum kann von jungen Azubis nicht bezahlt werden.',
      explanationBn:
        '"unbezahlbar" = `un-` (নেগেটিভ) + `bezahlbar` (পরিশোধ করা সম্ভব) -> অর্থাৎ "পরিশোধ করা যায় না" ("kann ... nicht bezahlt werden")!',
      explanationEn:
        'The prefix "un-" negates "-bar", meaning "cannot be paid/afforded" ("kann ... nicht bezahlt werden").'
    },
    {
      id: 'ex-b1-k18-07',
      type: 'transform',
      promptBn: 'Error X-Ray (বহুবচন „lassen sich“ + Infinitiv + „man“ একবচন): ভুল সংশোধন করো:',
      promptDe: 'ভুল বাক্য: „In Deutschland trennen man den Müll, und viele Flaschen lässt sich recycelt.“',
      choices: [
        'In Deutschland trennt man den Müll, und viele Flaschen lassen sich recyceln.',
        'In Deutschland trennt man den Müll, und viele Flaschen lässt sich recyceln.',
        'In Deutschland trennen man den Müll, und viele Flaschen lassen sich recyceln.',
        'In Deutschland trennt man den Müll, und viele Flaschen lassen recyceln.'
      ],
      answer: 'In Deutschland trennt man den Müll, und viele Flaschen lassen sich recyceln.',
      explanationBn:
        '৩টি ভুল ঠিক করা হয়েছে: ১) "man" নেবে একবচন "trennt", ২) "viele Flaschen" বহুবচন তাই "lassen sich", ৩) শেষে Infinitiv "recyceln"!',
      explanationEn:
        'Option 1 fixes all three errors: singular "trennt" with "man", plural "lassen sich" with "viele Flaschen", and the infinitive "recyceln".'
    },
    {
      id: 'ex-b1-k18-08',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „lässt sich ... nicht mehr“ যুক্ত B1 বাক্য গড়ো:',
      promptDe: '„পুরোনো সিস্টেমটি দুর্ভাগ্যবশত আর মেরামত করা যায় না।“',
      tokens: ['reparieren.', 'nicht', 'System', 'sich', 'Das', 'lässt', 'leider', 'alte', 'mehr'],
      answer: 'Das alte System lässt sich leider nicht mehr reparieren.',
      explanationBn:
        '"Das alte System" + "lässt" (Pos 2) + "sich leider nicht mehr" + "reparieren." (Infinitiv Ende)।',
      explanationEn:
        '"Das alte System" takes Position 1, followed by "lässt sich leider nicht mehr" and the infinitive "reparieren.".'
    },
    {
      id: 'ex-b1-k18-09',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে „weil“-বাক্যে „sich lassen“ তৈরি করো („sich“ ও „lässt“-এর অবস্থান দেখো!):',
      promptDe: '„আমরা খুশি, কারণ সমস্যাটি দ্রুত সমাধান করা যায়।“',
      tokens: ['Problem', 'freuen', 'sich', 'lässt.', 'weil', 'Wir', 'lösen', 'schnell', 'uns,', 'das'],
      answer: 'Wir freuen uns, weil sich das Problem schnell lösen lässt.',
      explanationBn:
        '"Wir freuen uns," -> "weil" + "sich" (Noun Subject "das Problem"-এর আগে!) + "schnell lösen lässt."।',
      explanationEn:
        'Inside the "weil" clause, "sich" stands before the noun subject "das Problem", and the conjugated "lässt" moves to the very end.'
    },
    {
      id: 'ex-b1-k18-10',
      type: 'wordOrder',
      promptBn: 'শব্দগুলো সাজিয়ে অফিসের নিয়ম „sind ... auszufüllen“ (sein + zu + Infinitiv) তৈরি করো:',
      promptDe: '„সব গুরুত্বপূর্ণ ফর্ম শুক্রবারের মধ্যে সম্পূর্ণভাবে পূরণ করতে হবে।“',
      tokens: ['vollständig', 'sind', 'Alle', 'auszufüllen.', 'Freitag', 'wichtigen', 'bis', 'Formulare'],
      answer: 'Alle wichtigen Formulare sind bis Freitag vollständig auszufüllen.',
      explanationBn:
        '"Alle wichtigen Formulare" + "sind" + "bis Freitag vollständig" + "auszufüllen." (জিপার ক্রিয়া `ausfüllen` -> `auszufüllen`)।',
      explanationEn:
        '"Alle wichtigen Formulare sind ... auszufüllen" expresses passive obligation, inserting "zu" inside the separable verb "ausfüllen".'
    }
  ]
}
export const b1Kapitel16_18: GrammarRule[] = [b1Kapitel16, b1Kapitel17, b1Kapitel18]
