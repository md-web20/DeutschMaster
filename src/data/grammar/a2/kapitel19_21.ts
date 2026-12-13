import type { GrammarRule } from '../../../types/grammar'

function makeExample(
  kind: NonNullable<GrammarRule['examples'][number]['kind']>,
  german: string,
  pronunciationBn: string,
  meaningEn: string,
  meaningBn: string,
  pos1: string,
  pos2: string,
  pos3: string,
  ende: string,
) {
  return {
    kind,
    german,
    pronunciationBn,
    meaningEn,
    meaningBn,
    positionGrid: { pos1, pos2, pos3, ende },
  }
}

function makeExercise(
  id: string,
  type: 'fillBlank' | 'transform' | 'wordOrder',
  promptBn: string,
  promptDe: string,
  answer: string,
  explanationBn: string,
  explanationEn: string,
  options: { choices?: string[]; tokens?: string[] } = {},
) {
  return { id, type, promptBn, promptDe, answer, explanationBn, explanationEn, ...options }
}

const a2Kapitel19: GrammarRule = {
  id: 'a2-kapitel-19-reflexive-verben-dativ',
  level: 'A2',
  chapter: 'Kapitel 19',
  category: 'Verben & Tempora',
  titleDe: 'Reflexive Verben mit Dativ (ich wasche mir vs. ich wasche mich)',
  titleBn: 'অধ্যায় ১৯: ডাফিত আত্মবাচক ক্রিয়া — Reflexive Verben mit Dativ',
  titleEn: 'Reflexive Verbs with Dativ Pronouns (mir / dir vs. mich / dich)',
  formula:
    'Subjekt + Verb + Reflexivpronomen im DATIV (mir / dir / sich / uns / euch / sich) + Akkusativ-Objekt (die Hände / einen Kaffee / die Jacke)',
  explanationBn: `Kapitel 18-এ আমরা শিখেছি **Akkusativ Reflexivpronomen** (*Ich freue mich*, *Ich beeile mich*)। কিন্তু অনেক সময় আপনি শুনবেন জার্মানরা *mich*-এর বদলে **mir** এবং *dich*-এর বদলে **dir** বলছে!
যেমন: *Ich wasche **mich**.* কিন্তু *Ich wasche **mir die Hände**.*
কেন এমন হয়? এর পেছনে রয়েছে একটি অত্যন্ত সহজ গাণিতিক নিয়ম!

**১-সেকেন্ডের Decision Tree — কখন Akkusativ আর কখন Dativ?**

**নিয়ম ১ (Akkusativ): বাক্যে যদি অন্য কোনো বস্তু বা শরীরের অঙ্গ না থাকে!**
- পুরো কাজটা সরাসরি কর্তার ওপর ঘটছে:
  - *Ich wasche **mich**.* (আমি গোসল করছি / নিজেকে ধুচ্ছি → কোনো বস্তু নেই, তাই **mich**!)
  - *Ich ziehe **mich** an.* (আমি পোশাক পরছি → নির্দিষ্ট কোনো কাপড় নেই, তাই **mich**!)

**নিয়ম ২ (Dativ): বাক্যে যদি ইতিমধ্যে একটি Akkusativ-Objekt (শরীরের অঙ্গ, কাপড় বা জিনিস) চলে আসে!**
- জার্মান ব্যাকরণে একটি বাক্যে সাধারণত দুটি Akkusativ বসে না। তাই যে বস্তুটি ধোয়া বা পরা হচ্ছে (*die Hände, die Zähne, einen Mantel*), সেটি বাক্যের **Akkusativ** আসন দখল করে নেয়!
- ফলে কর্তা কার জন্য বা নিজের কোন উপকারের জন্য কাজটি করছে—সেই আত্মবাচক সর্বনামটি ধাক্কা খেয়ে **Dativ**-এ রূপান্তরিত হয়ে যায়:
  - *Ich wasche **mir** [Dativ] **die Hände** [Akkusativ].*
  - *Ich ziehe **mir** [Dativ] **eine warme Jacke** [Akkusativ] an.*

**বিশাল স্বস্তির খবর — শুধু „ich“ আর „du“ বদলায়!**
ছকটি ভালো করে খেয়াল করলে দেখবেন, Dativ Reflexivpronomen-এ শুধু প্রথম দুটি রূপ বদলায়:
- **ich** → Akkusativ-এ *mich*, কিন্তু Dativ-এ **mir**!
- **du** → Akkusativ-এ *dich*, কিন্তু Dativ-এ **dir**!
- **er / sie / es / man** → উভয় ক্ষেত্রেই **sich** (কখনোই *ihm/ihr* নয়!)
- **wir** → উভয় ক্ষেত্রেই **uns**
- **ihr** → উভয় ক্ষেত্রেই **euch**
- **sie / Sie** → উভয় ক্ষেত্রেই **sich** (কখনোই *ihnen/Ihnen* নয়!)

**Goethe A2 পরীক্ষার টপ Dativ-Reflexive ক্রিয়াগুলো:**
১. শরীরের অঙ্গ পরিষ্কার করা: *sich die Hände waschen*, *sich die Zähne putzen*, *sich die Haare kämmen / waschen*
২. নির্দিষ্ট পোশাক পরা/খোলা: *sich einen Pullover anziehen*, *sich die Schuhe ausziehen*
৩. নিজের জন্য কিছু কেনা/চাওয়া: *sich einen Kaffee kaufen*, *sich ein Buch wünschen*
৪. কল্পনা করা বা মনে রাখা: *sich etwas vorstellen* (*Das kann ich mir nicht vorstellen!*), *sich etwas merken* (*Ich merke mir die Regel.*)
৫. ব্যথা পাওয়া: *sich wehtun* (*Ich habe mir am Knie wehgetan.*)
৬. চেষ্টা করা: *sich Mühe geben* (*Er gibt sich viel Mühe.*)`,
  explanationEn:
    'A reflexive verb requires a Dativ reflexive pronoun instead of an Akkusativ one whenever the clause already contains a direct object (Akkusativ-Objekt), such as a body part, piece of clothing, or physical item. Compare: Ich wasche mich (no direct object -> Akkusativ mich) vs. Ich wasche mir die Hände (die Hände is the direct object -> reflexive pronoun shifts to Dativ mir). The great relief for learners is that only the first and second person singular forms change: ich becomes mir and du becomes dir. For all other persons (sich, uns, euch, sich), the Dativ reflexive pronoun is identical to the Akkusativ reflexive pronoun.',
  tables: [
    {
      title: 'Akkusativ বনাম Dativ Reflexivpronomen সরাসরি তুলনা ছক',
      headers: ['Pronomen', 'Akkusativ (বস্তু ছাড়া)', 'Dativ (Akkusativ-Objekt সহ)', 'Dativ উদাহরণ বাক্য'],
      rows: [
        ['ich', 'mich (Ich wasche mich.)', 'mir', 'Ich putze mir die Zähne.'],
        ['du', 'dich (Wäschst du dich?)', 'dir', 'Putzst du dir die Zähne?'],
        ['er / sie / es', 'sich (Er wäscht sich.)', 'sich (ihm নয়!)', 'Er wäscht sich die Hände.'],
        ['wir', 'uns (Wir waschen uns.)', 'uns', 'Wir kaufen uns einen Kaffee.'],
        ['ihr', 'euch (Wascht ihr euch?)', 'euch', 'Zieht ihr euch die Jacken an?'],
        ['sie / Sie', 'sich (Sie waschen sich.)', 'sich (ihnen নয়!)', 'Sie putzen sich die Zähne.'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (Dativ Reflexivpronomen + Akkusativ-Objekt)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte (Dativ + Akkusativ)', 'Ende (উপসর্গ / Partizip II)'],
      rows: [
        ['হ্যাঁ-বোধক (Aussage)', 'Ich', 'putze', 'mir jeden Morgen gründlich die Zähne', '.'],
        ['হ্যাঁ-বোধক (Trennbar anziehen)', 'Er', 'zieht', 'sich heute einen dicken Pullover', 'an.'],
        ['না-বোধক (Modal + merken)', 'Ich', 'kann', 'mir diese schwere Telefonnummer nicht', 'merken.'],
        ['হ্যাঁ-না প্রশ্ন (du → dir)', 'Hast', 'du', 'dir schon die Hände', 'gewaschen?'],
        ['W-প্রশ্ন (Wünschen)', 'Was', 'wünschst', 'du dir eigentlich zum Geburtstag', '?'],
        ['Nebensatz-এ (weil)', '..., weil', 'ich', 'mir gestern am Fuß wehgetan', 'habe.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    '„বস্তু থাকলে mir/dir, বস্তু না থাকলে mich/dich“ — এই ছোট্ট ছন্দটি মাথায় গেঁথে নিন! *Ich wasche mich.* (বস্তু নেই) ↔ *Ich wasche mir das Gesicht.* (das Gesicht বস্তু আছে!)।',
    'পোজেসিভ প্রোনাউনের বদলে নির্দিষ্ট আর্টিকেল: ইংরেজিতে বলা হয় "I wash my hands", কিন্তু জার্মানরা কখনোই *Ich wasche meine Hände* বলে না! তারা বলে: *Ich wasche **mir die Hände**.* (শরীরের অঙ্গের আগে der/die/das বসে)।',
    '৩য় পুরুষে কখনোই ihm বা ihr নয়: অনেক শিক্ষার্থী ভুল করে লেখে *Er wäscht ihm die Hände*—এটি মারাত্মক ভুল! ৩য় পুরুষে আত্মবাচক সর্বনাম সবসময় **sich** থাকে (*Er wäscht sich die Hände.*)।',
    'sich vorstellen-এর দুই অর্থ: (১) Akkusativ হলে "নিজেকে পরিচয় দেওয়া" (*Ich stelle mich vor*); (২) Dativ হলে "কল্পনা করা" (*Das kann ich mir gut vorstellen* = এটা আমি বেশ কল্পনা করতে পারছি!)।',
  ],
  examTrapsBn: [
    'ভুল #১ (বস্তু থাকা সত্ত্বেও mich বা dich বসিয়ে দেওয়া): ভুল: Ich wasche mich die Hände. / Zieh dich die Jacke an! | কেন ভুল হয়: Kapitel 18-এর অভ্যাসবশত সব জায়গায় mich/dich বসানো। বাক্যে die Hände বা die Jacke থাকায় এটি অবশ্যই Dativ (mir / dir) হবে! | সঠিক: Ich wasche mir die Hände. / Zieh dir die Jacke an!',
    'ভুল #২ (ইংরেজির অনুকরণে „meine Hände / meine Zähne“ বলা): ভুল: Ich putze meine Zähne. | কেন ভুল হয়: ইংরেজি "I brush my teeth" অনুবাদ করা। জার্মানরা নিজের অঙ্গের ক্ষেত্রে mir + definite article ব্যবহার করে। | সঠিক: Ich putze mir die Zähne.',
    'ভুল #৩ (৩য় পুরুষে Dativ ভেবে ihm বা ihr ব্যবহার করা): ভুল: Er kauft ihm ein neues Handy. / Sie wäscht ihr die Haare. | কেন ভুল হয়: সাধারণ Dativ প্রোনাউন ihm/ihr-এর সাথে গুলিয়ে ফেলা। কর্তার নিজের কাজে ৩য় পুরুষে সবসময় sich বসে! (ihm বললে অন্য কোনো পুরুষকে কিনে দেওয়া বোঝায়!) | সঠিক: Er kauft sich ein neues Handy. / Sie wäscht sich die Haare.',
    'ভুল #৪ (sich wehtun-এ কেস ভুল করা): ভুল: Ich habe mich wehgetan. | কেন ভুল হয়: ব্যথা পাওয়ার ক্ষেত্রে সবসময় Dativ বসে। | সঠিক: Ich habe mir wehgetan. (Er hat sich wehgetan).',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Ich putze mir jeden Morgen und jeden Abend die Zähne.',
      'ইখ পুটসে মিয়ার ইয়েডেন মর্গেন উন্ট ইয়েডেন আবেন্ট ডি ৎসেনে।',
      'I brush my teeth every morning and every evening.',
      'আমি প্রতিদিন সকালে ও প্রতিদিন সন্ধ্যায় দাঁত মাজি।',
      'Ich',
      'putze',
      'mir jeden Morgen und Abend die Zähne',
      '.',
    ),
    makeExample(
      'affirmative',
      'Draußen ist es kalt, deshalb ziehe ich mir eine warme Jacke an.',
      'ড্রাউসেন ইস্ট এস কাল্ট, ডেসহাল্ব ৎসিহে ইখ মিয়ার আইনে ভার্মে ইয়াকে আন।',
      'It is cold outside, so I am putting on a warm jacket.',
      'বাইরে ঠান্ডা, তাই আমি একটি গরম জ্যাকেট পরে নিচ্ছি।',
      'Draußen ist es kalt, deshalb ziehe',
      'ich',
      'mir eine warme Jacke',
      'an.',
    ),
    makeExample(
      'affirmative',
      'Mein Bruder kauft sich heute ein neues gebrauchtes Auto.',
      'মাইন ব্রুডার কাউফট জিখ হয়টে আইন নয়এস গেবরাউখটেস আউটো।',
      'My brother is buying himself a new used car today.',
      'আমার ভাই আজ নিজের জন্য একটি নতুন ব্যবহৃত গাড়ি কিনছে।',
      'Mein Bruder',
      'kauft',
      'sich heute ein neues gebrauchtes',
      'Auto.',
    ),
    makeExample(
      'affirmative',
      'Die kleine Schwester kämmt sich vor dem Spiegel die langen Haare.',
      'ডি ক্লাইনে শ্ভেস্টার কেম্ট জিখ ফোর ডেম শ্পিগেল ডি লাঙেন হারে।',
      'The little sister combs her long hair in front of the mirror.',
      'ছোট বোন আয়নার সামনে তার লম্বা চুল আঁচড়াচ্ছে।',
      'Die kleine Schwester',
      'kämmt',
      'sich vor dem Spiegel die langen',
      'Haare.',
    ),
    makeExample(
      'negative',
      'Ich kann mir dieses schwierige deutsche Wort einfach nicht merken.',
      'ইখ কান মিয়ার ডিজেস শ্ভিরিগে ডয়চে ভর্ট আইনফাখ নিখট মেয়ার্কেন।',
      'I simply cannot memorize this difficult German word.',
      'আমি এই কঠিন জার্মান শব্দটি কিছুতেই মনে রাখতে পারছি না।',
      'Ich',
      'kann',
      'mir dieses schwierige deutsche Wort nicht',
      'merken.',
    ),
    makeExample(
      'negative',
      'Er wäscht sich vor dem Essen leider fast nie die Hände.',
      'এয়ার ভেশ্ট জিখ ফোর ডেম এসেন লাইডার ফাস্ট নি ডি হেন্দে।',
      'Unfortunately, he almost never washes his hands before eating.',
      'দুঃখজনকভাবে সে খাওয়ার আগে প্রায় কখনোই হাত ধোয় না।',
      'Er',
      'wäscht',
      'sich vor dem Essen fast nie die',
      'Hände.',
    ),
    makeExample(
      'negative',
      'Das kann ich mir beim besten Willen wirklich nicht vorstellen.',
      'দাস কান ইখ মিয়ার বাইম বেস্টেন ভিলেন ভির্কলিখ নিখট ফোরশ্টেলেন।',
      'I really cannot imagine that even with the best will in the world.',
      'আমি সত্যিই এটি কোনোভাবেই কল্পনা করতে পারছি না।',
      'Das',
      'kann',
      'ich mir wirklich nicht',
      'vorstellen.',
    ),
    makeExample(
      'negative',
      'Ihr zieht euch bei dieser Kälte keine Mütze an.',
      'ইয়ার ৎসিট অয়খ বাই ডিজার কেল্টে কাইনে ম্যুটসে আন।',
      'You all are not putting on a beanie in this cold.',
      'তোমরা এই ঠান্ডার মধ্যেও টুপি পরছ না।',
      'Ihr',
      'zieht',
      'euch bei dieser Kälte keine Mütze',
      'an.',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du dir nach dem Sport gründlich die Hände gewaschen?',
      'হাস্ট দু ডিয়ার নাখ ডেম শ্পোর্ট গ্র্যূন্টলিখ ডি হেন্দে গেভাশেন?',
      'Did you wash your hands thoroughly after sports?',
      'খেলার পর তুমি কি ভালোভাবে হাত ধুয়েছ?',
      'Hast',
      'du',
      'dir nach dem Sport gründlich die',
      'Hände gewaschen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Kannst du dir ein Leben ohne Internet überhaupt noch vorstellen?',
      'কানস্ট দু ডিয়ার আইন লেবেন ওনে ইন্টারনেট উবারহাউপট নখ ফোরশ্টেলেন?',
      'Can you even imagine a life without the internet anymore?',
      'তুমি কি ইন্টারনেট ছাড়া জীবনের কথা আদৌ কল্পনা করতে পারো?',
      'Kannst',
      'du',
      'dir ein Leben ohne Internet noch',
      'vorstellen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Zieht ihr euch im Flur bitte sofort die schmutzigen Schuhe aus?',
      'ৎসিট ইয়ার অয়খ ইম ফ্লুর বিটে জোফর্ট ডি শ্মুটসিগেন শুহে আউস?',
      'Will you all please take off your dirty shoes in the hallway immediately?',
      'তোমরা কি করিডোরে দয়া করে এখনই নোংরা জুতো খুলে ফেলবে?',
      'Zieht',
      'ihr',
      'euch im Flur bitte die schmutzigen',
      'Schuhe aus?',
    ),
    makeExample(
      'yesNoQuestion',
      'Gibt sich dein Kollege bei dem neuen Projekt wirklich genug Mühe?',
      'গিবট জিখ ডাইন কোলেগে বাই ডেম নয়েন প্রোইয়েকট ভির্কলিখ গেনুগ ম্যূহে?',
      'Is your colleague really making enough effort on the new project?',
      'তোমার সহকর্মী কি নতুন প্রজেক্টটিতে সত্যিই যথেষ্ট প্রচেষ্টা দিচ্ছে?',
      'Gibt',
      'sich',
      'dein Kollege bei dem Projekt genug',
      'Mühe?',
    ),
    makeExample(
      'wQuestion',
      'Was wünschst du dir eigentlich dieses Jahr zum Geburtstag?',
      'ভাস ভ্যুনশস্ট দু ডিয়ার আইগেন্টলিখ ডিজেস ইয়ার ৎসুম গেবুর্টসটাগ?',
      'What are you actually wishing for yourself for your birthday this year?',
      'তুমি আসলে এই বছর তোমার জন্মদিনে নিজের জন্য কী উপহার চাইছ?',
      'Was',
      'wünschst',
      'du dir dieses Jahr zum',
      'Geburtstag?',
    ),
    makeExample(
      'wQuestion',
      'Wo hast du dir gestern beim Fußballspielen so wehgetan?',
      'ভো হাস্ট দু ডিয়ার গেস্টার্ন বাইম ফুসবালশ্পিলেন জো ভেহগেটান?',
      'Where did you hurt yourself so badly playing football yesterday?',
      'গতকাল ফুটবল খেলার সময় তুমি কোথায় অত চোট পেয়েছিলে?',
      'Wo',
      'hast',
      'du dir gestern so',
      'wehgetan?',
    ),
    makeExample(
      'wQuestion',
      'Warum zieht er sich bei diesem heißen Wetter eine Winterjacke an?',
      'ভারুম ৎসিট এয়ার জিখ বাই ডিজেম হাইসেন ভেটার আইনে ভিন্টারইয়াকে আন?',
      'Why is he putting on a winter jacket in this hot weather?',
      'এই গরম আবহাওয়ার মধ্যে সে শীতের জ্যাকেট পরছে কেন?',
      'Warum',
      'zieht',
      'er sich bei diesem Wetter eine Jacke',
      'an?',
    ),
  ],
  exercises: [
    makeExercise(
      'refd-01',
      'fillBlank',
      'শরীরের অঙ্গ (die Hände) থাকায় কর্তা „ich“-এর জন্য সঠিক Reflexivpronomen বাছুন।',
      'Ich wasche ___ vor dem Mittagessen gründlich die Hände.',
      'mir',
      'বাক্যে die Hände (Akkusativ-Objekt) থাকায় আত্মবাচক সর্বনামটি Dativ হয়ে mir হবে। mich শুধু বস্তু না থাকলে বসে (যেমন Ich wasche mich)।',
      'Because die Hände functions as the direct object (Akkusativ), the reflexive pronoun must be in the Dativ: mir.',
      { choices: ['mir', 'mich', 'sich'] },
    ),
    makeExercise(
      'refd-02',
      'fillBlank',
      'নির্দিষ্ট কাপড় (einen Pullover) পরায় কর্তা „du“-এর জন্য সঠিক রূপ বেছে নিন।',
      'Zieh ___ bitte sofort einen warmen Pullover an!',
      'dir',
      'einen warmen Pullover বাক্যের Akkusativ কর্ম, তাই du-এর আত্মবাচক রূপটি Dativ হয়ে dir হবে (Zieh dir ... an)। dich এখানে ভুল।',
      'With the direct object einen warmen Pullover, the reflexive pronoun for du changes to Dativ dir.',
      { choices: ['dir', 'dich', 'sich'] },
    ),
    makeExercise(
      'refd-03',
      'fillBlank',
      '৩য় পুরুষ একবচন (er)-এর জন্য সঠিক Dativ Reflexivpronomen বেছে নিন (সাবধান!)।',
      'Er kauft ___ am Kiosk eine Flasche Wasser.',
      'sich',
      'কর্তা er নিজের জন্য কিছু কিনলে ৩য় পুরুষের রিফ্লেক্সিভ সর্বনাম সবসময় sich হয় (Dativ ও Akkusativ উভয়তেই)। ihm বসালে অন্য কাউকে কিনে দেওয়া বোঝায়।',
      'For third-person singular (er), the reflexive pronoun is always sich in both Akkusativ and Dativ. Ihm refers to someone else.',
      { choices: ['sich', 'ihm', 'ihn'] },
    ),
    makeExercise(
      'refd-04',
      'fillBlank',
      'কোনো বস্তু ছাড়া সাধারণ স্নান/গোসল করার ক্ষেত্রে সঠিক রূপ বেছে নিন।',
      'Ich bin müde und wasche ___ jetzt schnell.',
      'mich',
      'এখানে কোনো আলাদা বস্তু বা অঙ্গ নেই (পুরো শরীর ধোয়া বোঝাচ্ছে), তাই Akkusativ mich বসবে। mir বসাতে হলে die Hände/Haare লাগত।',
      'There is no direct object in this clause, so the action reflects fully on the subject as Akkusativ: mich.',
      { choices: ['mich', 'mir', 'sich'] },
    ),
    makeExercise(
      'refd-05',
      'fillBlank',
      '„sich vorstellen“ (কল্পনা করা)-এর ক্ষেত্রে কর্তা „du“-এর সাথে সঠিক রূপ নিন।',
      'Kannst du ___ vorstellen, für ein Jahr in Deutschland zu leben?',
      'dir',
      '„কল্পনা করা“ অর্থে sich etwas vorstellen সবসময় Dativ রিফ্লেক্সিভ নেয়, তাই du-এর সাথে dir বসবে। dich vorstellen মানে কাউকে নিজের পরিচয় দেওয়া।',
      'Sich etwas vorstellen (to imagine something) takes a Dativ reflexive pronoun: dir.',
      { choices: ['dir', 'dich', 'sich'] },
    ),
    makeExercise(
      'refd-06',
      'transform',
      'Akkusativ বাক্যটিকে শরীরের অঙ্গ যোগ করে Dativ রিফ্লেক্সিভ বাক্যে রূপান্তর করুন।',
      'Akkusativ: „Ich wasche mich.“ → Dativ mit „die Haare“',
      'Ich wasche mir die Haare.',
      'die Haare যুক্ত করার সাথে সাথে mich ধাক্কা খেয়ে Dativ mir হয়ে যায়: Ich wasche mir die Haare।',
      'Adding the direct object die Haare turns the reflexive pronoun into Dativ: Ich wasche mir die Haare.',
      {
        choices: [
          'Ich wasche mir die Haare.',
          'Ich wasche mich die Haare.',
          'Ich wasche meine Haare mir.',
        ],
      },
    ),
    makeExercise(
      'refd-07',
      'transform',
      'ইংরেজির অনুকরণে হওয়া ভুল বাক্যটি ঠিক করুন: „Er putzt seine Zähne.“',
      'Korrigieren Sie nach deutschem Standard: „Er putzt seine Zähne.“',
      'Er putzt sich die Zähne.',
      'জার্মানরা নিজের অঙ্গ পরিষ্কারে seine Zähne বলে না; তারা sich + die Zähne ব্যবহার করে। আর er-এর রিফ্লেক্সিভ রূপ হলো sich (ihm নয়)।',
      'Natural German uses reflexive sich + definite article die Zähne rather than the possessive pronoun seine Zähne.',
      {
        choices: [
          'Er putzt sich die Zähne.',
          'Er putzt ihm die Zähne.',
          'Er putzt sich seine Zähne.',
        ],
      },
    ),
    makeExercise(
      'refd-08',
      'transform',
      'ব্যথা পাওয়া (sich wehtun)-এর ক্ষেত্রে নিচের কোন বাক্যটি ব্যাকরণগতভাবে সম্পূর্ণ সঠিক?',
      'Welcher Satz mit „sich wehtun“ ist grammatisch richtig?',
      'Ich habe mir am linken Knie wehgetan.',
      'sich wehtun ক্রিয়াটি Dativ নেয়, তাই ich-এর সাথে mir বসবে (Ich habe mir ... wehgetan)। mich ব্যবহার করা ভুল।',
      'Sich wehtun governs the Dativ reflexive pronoun, so ich takes mir: Ich habe mir wehgetan.',
      {
        choices: [
          'Ich habe mir am linken Knie wehgetan.',
          'Ich habe mich am linken Knie wehgetan.',
          'Ich habe sich am linken Knie wehgetan.',
        ],
      },
    ),
    makeExercise(
      'refd-09',
      'wordOrder',
      '„Putz dir“ দিয়ে শুরু করে সঠিক নির্দেশসূচক (Imperativ) বাক্য তৈরি করুন।',
      'Start with „Putz dir“.',
      'Putz dir bitte gründlich die Zähne!',
      'Putz dir (Pos 1) → bitte gründlich → die Zähne! (Akkusativ-Objekt)।',
      'Put Putz dir first, followed by bitte gründlich and the direct object die Zähne!.',
      { tokens: ['die Zähne!', 'Putz dir', 'gründlich', 'bitte'] },
    ),
    makeExercise(
      'refd-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে জন্মদিন সংক্রান্ত W-প্রশ্ন তৈরি করুন।',
      'Make a W-question.',
      'Was wünschst du dir zum Geburtstag?',
      'Was (Pos 1) → wünschst (Pos 2) → du (Subjekt) → dir (Dativ Reflexiv) → zum Geburtstag?।',
      'Place Was first, verb wünschst second, subject du third, reflexive dir fourth, and zum Geburtstag? at the end.',
      { tokens: ['wünschst', 'dir', 'du', 'zum Geburtstag?', 'Was'] },
    ),
  ],
}

const a2Kapitel20: GrammarRule = {
  id: 'a2-kapitel-20-verben-mit-festen-praepositionen',
  level: 'A2',
  chapter: 'Kapitel 20',
  category: 'Präpositionen',
  titleDe: 'Verben mit festen Präpositionen (warten auf, denken an, sprechen über)',
  titleBn: 'অধ্যায় ২০: নির্দিষ্ট প্রিপোজিশনযুক্ত ক্রিয়া — Verben mit festen Präpositionen',
  titleEn: 'Verbs with Fixed Prepositions (A2 Core List & P-Adverbs)',
  formula:
    'Verb + feste Präposition + Kasus (Akk./Dat.) | Sache: Wo(r) + Präposition? → da(r) + Präposition | Person: Präposition + Wen/Wem? → Präposition + Pronomen',
  explanationBn: `জার্মান ভাষায় অনেকগুলো গুরুত্বপূর্ণ ক্রিয়া আছে যেগুলোর পর একটি নির্দিষ্ট প্রিপোজিশন বসানো **বাধ্যতামূলক**। যেমন বাংলায় আমরা বলি *"আমি বাসের জন্য অপেক্ষা করছি"* (জন্য), কিন্তু জার্মানরা কখনো *für* বলে না—তারা বলে: *Ich warte **auf** den Bus!*
এই নির্দিষ্ট প্রিপোজিশনগুলো পরিবর্তন করা যায় না এবং প্রতিটি প্রিপোজিশন তার নির্দিষ্ট কেস (**Akkusativ** অথবা **Dativ**) দাবি করে।

**A1-এর সাথে তুলনা ও কেন আলাদা:**
A1-এ আপনি প্রিপোজিশনের সাধারণ অর্থ শিখেছেন (যেমন *auf* মানে ওপরে, *an* মানে পাশে)। কিন্তু নির্দিষ্ট প্রিপোজিশনযুক্ত ক্রিয়ায় সেই সাধারণ স্থানিক অর্থ কাজ করে না—বরং ক্রিয়া এবং প্রিপোজিশন মিলে একটি অবিচ্ছেদ্য দল হিসেবে কাজ করে!

**Goethe A2 পরীক্ষার টপ কোর ক্রিয়া তালিকা (কেস অনুযায়ী মুখস্থ করুন):**

**দল ১: + Akkusativ নেয় এমন প্রধান ক্রিয়া:**
- **warten auf (+ Akk.):** কারো বা কিছুর জন্য অপেক্ষা করা (*Ich warte auf den Zug.*)
- **denken an (+ Akk.):** কারো বা কোনো বিষয়ে চিন্তা করা (*Ich denke an meine Familie.*)
- **sich freuen auf (+ Akk.):** ভবিষ্যতে ভালো কিছুর অপেক্ষায় আনন্দিত হওয়া (*Ich freue mich auf das Wochenende.*)
- **sich freuen über (+ Akk.):** বর্তমান/অতীতের কোনো উপহার বা বিষয়ে খুশি হওয়া (*Ich freue mich über das Geschenk.*)
- **sich ärgern über (+ Akk.):** কোনো বিষয়ে বিরক্ত হওয়া (*Er ärgert sich über den Stau.*)
- **sich interessieren für (+ Akk.):** কোনো বিষয়ে আগ্রহী হওয়া (*Wir interessieren uns für Musik.*)
- **sprechen / diskutieren über (+ Akk.):** কোনো বিষয়ে কথা বলা (*Wir sprechen über den Plan.*)
- **bitten um (+ Akk.):** কোনো কিছুর জন্য অনুরোধ করা (*Ich bitte um Hilfe.*)
- **danken für (+ Akk.):** কোনো কিছুর জন্য ধন্যবাদ জানানো (*Ich danke dir für die Hilfe.*)

**দল ২: + Dativ নেয় এমন প্রধান ক্রিয়া:**
- **träumen von (+ Dat.):** কোনো কিছুর স্বপ্ন দেখা (*Ich träume von einem Urlaub.*)
- **teilnehmen an (+ Dat.):** কোনো পরীক্ষা বা অনুষ্ঠানে অংশ নেওয়া (*Er nimmt am Kurs teil.*)
- **gratulieren zu (+ Dat.):** জন্মদিনে বা সাফল্যে অভিনন্দন জানানো (*Ich gratuliere dir zum Geburtstag.*)
- **sprechen / telefonieren mit (+ Dat.):** কারো সাথে কথা বলা (*Ich spreche mit dem Chef.*)
- **erzählen von (+ Dat.):** কোনো ঘটনা সম্পর্কে বলা (*Sie erzählt von ihrer Reise.*)
- **gehören zu (+ Dat.):** কোনো কিছুর অংশ হওয়া (*Das gehört zu meinen Aufgaben.*)

**সবচেয়ে বড় Goethe স্পিকিং ও রাইটিং ট্রিক — মানুষ বনাম বস্তু:**
১. **মানুষ হলে:** প্রশ্ন হবে *Präposition + Wen/Wem?*
   - *Auf **wen** wartest du?* → *Auf meinen Bruder. (Ich warte auf **ihn**).*
   - *Mit **wem** sprichst du?* → *Mit dem Lehrer. (Ich spreche mit **ihm**).*
২. **বস্তু বা বিষয় হলে:** প্রশ্ন হবে *Wo(r)-* দিয়ে এবং উত্তরে হবে *da(r)-* দিয়ে! (প্রিপোজিশনটি স্বরবর্ণ দিয়ে শুরু হলে মাঝখানে একটি **-r-** বসে):
   - *auf* → ***Worauf** wartest du?* → *Ich warte **darauf**.*
   - *über* → ***Worüber** sprecht ihr?* → *Wir sprechen **darüber**.*
   - *an* → ***Woran** denkst du?* → *Ich denke **daran**.*
   - *von* → ***Wovon** träumst du?* → *Ich träume **davon**.*`,
  explanationEn:
    'Many essential German verbs govern fixed prepositions that strictly dictate either the Akkusativ or the Dativ case. These prepositions lose their literal spatial meaning and must be memorized as inseparable chunks with the verb (e.g., warten auf + Akk., denken an + Akk., träumen von + Dat., gratulieren zu + Dat.). A crucial structural distinction separates persons from things: for persons, use preposition + question pronoun (Auf wen? / Mit wem?) and answer with preposition + personal pronoun (auf ihn / mit ihm); for inanimate things or abstract concepts, use prepositional adverbs: Wo(r)- compounds for questions (Worauf? Worüber? Woran?) and da(r)- compounds for references (darauf, darüber, daran, davon). An extra -r- is inserted when the preposition begins with a vowel.',
  tables: [
    {
      title: 'A2 কোর ক্রিয়া ও নির্দিষ্ট প্রিপোজিশন মাস্টার ছক (Akkusativ বনাম Dativ)',
      headers: ['ক্রিয়া + প্রিপোজিশন', 'কেস', 'প্রশ্ন (বস্তু বনাম মানুষ)', 'সংক্ষিপ্ত প্রোনাউমিনাল রূপ (P-Adverb)'],
      rows: [
        ['warten auf', 'Akkusativ', 'Worauf? (বস্তু) / Auf wen? (মানুষ)', 'darauf / auf ihn/sie'],
        ['denken an', 'Akkusativ', 'Woran? / An wen?', 'daran / an ihn/sie'],
        ['sich freuen auf/über', 'Akkusativ', 'Worauf? (ভবিষ্যৎ) / Worüber? (বর্তমান)', 'darauf / darüber'],
        ['sich interessieren für', 'Akkusativ', 'Wofür? / Für wen?', 'dafür / für ihn/sie'],
        ['bitten um', 'Akkusativ', 'Worum? / Um wen?', 'darum / um ihn/sie'],
        ['träumen von', 'Dativ', 'Wovon? / Von wem?', 'davon / von ihm/ihr'],
        ['teilnehmen an', 'Dativ', 'Woran? / An wem?', 'daran / an ihm/ihr'],
        ['gratulieren zu', 'Dativ', 'Wozu? / Zu wem?', 'dazu / zu ihm/ihr'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (নির্দিষ্ট প্রিপোজিশনের বাক্য গঠন)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte', 'Ende (Präpositional-Ergänzung / Verb)'],
      rows: [
        ['হ্যাঁ-বোধক (warten auf)', 'Ich', 'warte', 'schon seit einer halben Stunde', 'auf den Bus.'],
        ['হ্যাঁ-বোধক (da-কানেকশন)', 'Wir', 'freuen', 'uns schon den ganzen Monat', 'darauf.'],
        ['না-বোধক (nicht সহ)', 'Er', 'denkt', 'leider überhaupt nicht mehr', 'an seine Heimat.'],
        ['হ্যাঁ-না প্রশ্ন (Person)', 'Denkst', 'du', 'noch oft', 'an deinen alten Schulfreund?'],
        ['W-প্রশ্ন (Sache: Worüber)', 'Worüber', 'sprecht', 'ihr da eigentlich die ganze Zeit', '?'],
        ['Nebensatz-এ (weil)', '..., weil', 'ich', 'an dem Deutschkurs teilnehmen', 'möchte.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'warten-এর সাথে কখনোই für নয়: বাংলায় "জন্য" থাকলেও জার্মানে সবসময় **warten auf (+ Akk.)**। *Ich warte für dich* বলা সবচেয়ে বড় ভুল! সঠিক: *Ich warte auf dich.*',
    'মানুষ বনাম বস্তুর গোল্ডেন রুল: মানুষের ক্ষেত্রে প্রিপোজিশন আলাদা থাকে (*Auf wen wartest du? Auf meine Mutter.*); কিন্তু জড়বস্তু বা ধারণার ক্ষেত্রে wo(r)- এবং da(r)- জোড়া লেগে যায় (*Worauf wartest du? Auf den Bus → Ich warte darauf.*)।',
    'মাঝখানে -r- কখন বসে? যদি প্রিপোজিশন স্বরবর্ণ (a, e, i, o, u) দিয়ে শুরু হয়, তবে উচ্চারণ সুন্দর করতে মাঝে -r- ঢোকে: *wo + r + auf = worauf*, *da + r + auf = darauf*, *wo + r + an = woran*। কিন্তু ব্যঞ্জনবর্ণ হলে সরাসরি বসে: *wo + von = wovon*, *da + von = davon*।',
    'gratulieren zu ও danken für: কাউকে জন্মদিনের শুভেচ্ছা জানাতে *Ich gratuliere dir zum Geburtstag (zu + dem)*; আর ধন্যবাদ জানাতে *Ich danke dir für die Einladung (für + Akk.)*।',
  ],
  examTrapsBn: [
    'ভুল #১ (warten-এর পর für ব্যবহার করা): ভুল: Ich warte für den Bus. / Ich warte für dich. | কেন ভুল হয়: ইংরেজি "waiting for" সরাসরি অনুবাদ করার প্রবণতা। | সঠিক: Ich warte auf den Bus. / Ich warte auf dich.',
    'ভুল #২ (বস্তুর ক্ষেত্রে মানুষবাচক প্রিপোজিশন প্রশ্ন তৈরি করা): ভুল: Auf was wartest du? / Über was sprecht ihr? | কেন ভুল হয়: কথ্য ভাষায় ভুল শোনা যায়, কিন্তু Goethe লিখিত ও মৌখিক পরীক্ষায় এটিতে নম্বর কাটা যায়! | সঠিক: Worauf wartest du? / Worüber sprecht ihr?',
    'ভুল #৩ (teilnehmen ও träumen-এ Akkusativ ব্যবহার করা): ভুল: Ich nehme an den Kurs teil. / Er träumt von ein neues Auto. | কেন ভুল হয়: an এবং von এই ক্রিয়াগুলোতে সবসময় Dativ দাবি করে! | সঠিক: Ich nehme am Kurs teil (an dem). / Er träumt von einem neuen Auto.',
    'ভুল #৪ (sich freuen auf বনাম über এর সময় গুলিয়ে ফেলা): ভুল: Ich freue mich über das Konzert nächste Woche. | কেন ভুল হয়: কনসার্টটি আগামী সপ্তাহে (ভবিষ্যতের অপেক্ষা), তাই auf বসবে! | সঠিক: Ich freue mich auf das Konzert nächste Woche.',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Ich warte jetzt schon seit zwanzig Minuten auf den Bus.',
      'ইখ ভার্টে ইয়েটস্ট শোন জাইট ৎসভানৎসিখ মিনুটেন আউফ ডেন বুস।',
      'I have now already been waiting for the bus for twenty minutes.',
      'আমি ইতিমধ্যে বিশ মিনিট ধরে বাসের জন্য অপেক্ষা করছি।',
      'Ich',
      'warte',
      'jetzt schon seit zwanzig Minuten',
      'auf den Bus.',
    ),
    makeExample(
      'affirmative',
      'Wir freuen uns alle sehr auf die Reise nach Berlin.',
      'ভিয়ার ফ্রয়েন উন্স আলে জেয়ার আউফ ডি রাইজে নাখ বেরলিন।',
      'We are all looking forward very much to the trip to Berlin.',
      'আমরা সবাই বার্লিন ভ্রমণের জন্য দারুণ আনন্দ নিয়ে অপেক্ষা করছি।',
      'Wir',
      'freuen',
      'uns alle sehr',
      'auf die Reise nach Berlin.',
    ),
    makeExample(
      'affirmative',
      'Mein Vater träumt schon lange von einem kleinen Haus am See.',
      'মাইন ফাটার ট্রয়ম্ট শোন লাঙে ফন আইনেম ক্লাইনেন হাউস আম জে।',
      'My father has long been dreaming of a small house by the lake.',
      'আমার বাবা অনেক দিন ধরে হ্রদের ধারে একটি ছোট বাড়ির স্বপ্ন দেখছেন।',
      'Mein Vater',
      'träumt',
      'schon lange',
      'von einem kleinen Haus am See.',
    ),
    makeExample(
      'affirmative',
      'Ich gratuliere dir von ganzem Herzen zu deiner bestandenen Prüfung.',
      'ইখ গ্রাটুলিয়ারে ডিয়ার ফন গানৎসেম হেয়ার্ৎসেন ৎসু ডাইনার বেশ্টান্ডেনেন প্র্যুফুং।',
      'I congratulate you with all my heart on passing your exam.',
      'তোমার পরীক্ষায় পাস করায় আমি তোমাকে সর্বান্তঃকরণে অভিনন্দন জানাচ্ছি।',
      'Ich',
      'gratuliere',
      'dir von ganzem Herzen',
      'zu deiner bestandenen Prüfung.',
    ),
    makeExample(
      'negative',
      'Er denkt leider überhaupt nicht mehr an seine alte Heimat.',
      'এয়ার ডেংকট লাইডার উবারহাউপট নিখট মেয়ার আন জাইনে আল্টে হাইমাট।',
      'Unfortunately, he does not think about his old homeland at all anymore.',
      'দুঃখজনকভাবে সে তার পুরোনো মাতৃভূমির কথা আর একেবারেই ভাবে না।',
      'Er',
      'denkt',
      'leider überhaupt nicht mehr',
      'an seine alte Heimat.',
    ),
    makeExample(
      'negative',
      'Wir interessieren uns gar nicht für diese langweilige Sendung.',
      'ভিয়ার ইন্টেরেসিয়ারেন উন্স গার নিখট ফ্যুয়ার ডিজে লাঙভাইলিগে জেন্ডুং।',
      'We are not interested in this boring broadcast at all.',
      'আমরা এই বিরক্তিকর অনুষ্ঠানটিতে একেবারেই আগ্রহী নই।',
      'Wir',
      'interessieren',
      'uns gar nicht',
      'für diese langweilige Sendung.',
    ),
    makeExample(
      'negative',
      'Sie ärgert sich heute zum Glück nicht über den Regen.',
      'জি এরগার্ট জিখ হয়টে ৎসুম গ্ল্যুক নিখট উবার ডেন রেগেন।',
      'Fortunately, she is not getting annoyed about the rain today.',
      'ভাগ্যক্রমে সে আজ বৃষ্টি নিয়ে বিরক্ত হচ্ছে না।',
      'Sie',
      'ärgert',
      'sich heute zum Glück nicht',
      'über den Regen.',
    ),
    makeExample(
      'negative',
      'Ich kann heute leider nicht an diesem wichtigen Seminar teilnehmen.',
      'ইখ কান হয়টে লাইডার নিখট আন ডিজেম ভিখটিগেন জেমিনার টাইলনেমেন।',
      'Unfortunately, I cannot participate in this important seminar today.',
      'দুঃখজনকভাবে আমি আজ এই গুরুত্বপূর্ণ সেমিনারে অংশ নিতে পারছি না।',
      'Ich',
      'kann',
      'heute leider nicht an diesem Seminar',
      'teilnehmen.',
    ),
    makeExample(
      'yesNoQuestion',
      'Wartest du am Bahnhof auf deinen Kollegen aus Hamburg?',
      'ভার্টেস্ট দু আম বানহোফ আউফ ডাইনেন কোলেগেন আউস হামবুর্গ?',
      'Are you waiting at the station for your colleague from Hamburg?',
      'তুমি কি রেলস্টেশনে তোমার হামবুর্গের সহকর্মীর জন্য অপেক্ষা করছ?',
      'Wartest',
      'du',
      'am Bahnhof',
      'auf deinen Kollegen aus Hamburg?',
    ),
    makeExample(
      'yesNoQuestion',
      'Nimmst du im nächsten Monat an der B1-Prüfung teil?',
      'নিমস্ট দু ইম নেখসটেন মোনাট আন ডেয়ার বে-আইন্স-প্র্যুফুং টাইল?',
      'Are you taking part in the B1 exam next month?',
      'তুমি কি আগামী মাসে বি১ পরীক্ষায় অংশ নিচ্ছ?',
      'Nimmst',
      'du',
      'im nächsten Monat',
      'an der B1-Prüfung teil?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du dich schon bei deiner Tante für das Geschenk bedankt?',
      'হাস্ট দু ডিখ শোন বাই ডাইনার টান্টে ফ্যুয়ার দাস গেশেংক বেডাংকট?',
      'Have you already thanked your aunt for the present?',
      'উপহারের জন্য তুমি কি তোমার খালাকে/ফুফুকে ইতিমধ্যে ধন্যবাদ জানিয়েছ?',
      'Hast',
      'du',
      'dich schon bei deiner Tante',
      'für das Geschenk bedankt?',
    ),
    makeExample(
      'yesNoQuestion',
      'Erinnerst du dich noch an unseren ersten gemeinsamen Urlaub?',
      'এয়ারইনার্স্ট দু ডিখ নখ আন উনজেরেন এয়ার্সটেন গেমাইনজামেন উরলাউব?',
      'Do you still remember our first vacation together?',
      'আমাদের প্রথম একসাথে কাটানো ছুটির কথা কি তোমার এখনো মনে পড়ে?',
      'Erinnerst',
      'du',
      'dich noch',
      'an unseren ersten Urlaub?',
    ),
    makeExample(
      'wQuestion',
      'Worüber habt ihr gestern in der Pause so lange gesprochen?',
      'ভোরউবার হাবট ইয়ার গেস্টার্ন ইন ডেয়ার পাউজে জো লাঙে গেশ্প্রখেন?',
      'What did you talk about for so long during the break yesterday?',
      'গতকাল বিরতির সময় তোমরা এতক্ষণ কী নিয়ে কথা বলেছিলে?',
      'Worüber',
      'habt',
      'ihr gestern in der Pause so lange',
      'gesprochen?',
    ),
    makeExample(
      'wQuestion',
      'Auf wen wartest du hier draußen in der Kälte?',
      'আউফ ভেন ভার্টেস্ট দু হিয়ার ড্রাউসেন ইন ডেয়ার কেল্টে?',
      'Whom are you waiting for out here in the cold?',
      'বাইরে এই ঠান্ডার মধ্যে তুমি কার জন্য অপেক্ষা করছ?',
      'Auf wen',
      'wartest',
      'du hier draußen',
      'in der Kälte?',
    ),
    makeExample(
      'wQuestion',
      'Wovon träumst du für deine berufliche Zukunft in Deutschland?',
      'ভোভন ট্রয়ম্স্ট দু ফ্যুয়ার ডাইনে বেরুফলিখ ৎসুকুনফট ইন ডয়চলান্ট?',
      'What are you dreaming of for your professional future in Germany?',
      'জার্মানিতে তোমার কর্মজীবনের ভবিষ্যৎ নিয়ে তুমি কিসের স্বপ্ন দেখছ?',
      'Wovon',
      'träumst',
      'du für deine Zukunft',
      'in Deutschland?',
    ),
  ],
  exercises: [
    makeExercise(
      'fest-01',
      'fillBlank',
      '„warten“-এর জন্য সঠিক নির্দিষ্ট প্রিপোজিশন বেছে শূন্যস্থান পূরণ করুন।',
      'Ich stehe an der Haltestelle und warte ___ den Bus.',
      'auf',
      'warten ক্রিয়াটি সবসময় auf (+ Akkusativ) প্রিপোজিশন দাবি করে। für ইংরেজি অনুকরণে একটি মারাত্মক ভুল।',
      'The verb warten always governs auf (+ Akkusativ). Using für is an incorrect translation from English.',
      { choices: ['auf', 'für', 'an'] },
    ),
    makeExercise(
      'fest-02',
      'fillBlank',
      'জড়বস্তু বা বিষয়ের ক্ষেত্রে সঠিক প্রশ্নবোধক শব্দ বেছে নিন।',
      '___ freust du dich am meisten? — Auf meinen Urlaub!',
      'Worauf',
      'উত্তর Urlaub একটি বস্তু বা বিষয়, তাই Wo(r) + auf = Worauf হবে। Auf wen মানুষের জন্য বসে, আর Auf was ব্যাকরণগতভাবে অশুদ্ধ।',
      'Because the answer Urlaub is an inanimate concept/event, the correct question word is Worauf (not Auf wen or Auf was).',
      { choices: ['Worauf', 'Auf wen', 'Auf was'] },
    ),
    makeExercise(
      'fest-03',
      'fillBlank',
      '„teilnehmen an“-এর সঠিক Dativ রূপ বেছে নিন।',
      'Er nimmt nächsten Monat ___ Deutschkurs (der) teil.',
      'am',
      'teilnehmen an সবসময় Dativ নেয়। der Deutschkurs পুংলিঙ্গ হওয়ায় an + dem = am হবে। ans হলো Akkusativ।',
      'Teilnehmen an governs the Dativ case: an + dem Deutschkurs contracts to am Deutschkurs.',
      { choices: ['am', 'ans', 'auf dem'] },
    ),
    makeExercise(
      'fest-04',
      'fillBlank',
      'মানুষের ক্ষেত্রে সঠিক প্রশ্নরূপটি বেছে নিন।',
      '___ wartest du denn hier so ungeduldig? — Auf meinen Bruder.',
      'Auf wen',
      'উত্তর mein Bruder একজন ব্যক্তি এবং warten auf Akkusativ নেয়, তাই Auf wen? হবে। Worauf জড়বস্তুর জন্য বসে।',
      'Because the answer refers to a person (mein Bruder) in the Akkusativ, the correct question is Auf wen?.',
      { choices: ['Auf wen', 'Worauf', 'Auf wem'] },
    ),
    makeExercise(
      'fest-05',
      'fillBlank',
      '„gratulieren zu“-এর জন্য সঠিক Dativ রূপ বেছে নিন।',
      'Wir gratulieren dir herzlich ___ Geburtstag (der)!',
      'zum',
      'gratulieren zu সবসময় Dativ নেয়। der Geburtstag পুংলিঙ্গ বলে zu + dem = zum হবে। für Geburtstag ভুল।',
      'Gratulieren zu governs the Dativ: zu + dem contracts to zum. Für is incorrect here.',
      { choices: ['zum', 'für den', 'ans'] },
    ),
    makeExercise(
      'fest-06',
      'transform',
      'ইংরেজি অনুকরণে হওয়া ভুল বাক্যটি ঠিক করুন: „Ich warte für dich seit einer Stunde.“',
      'Korrigieren Sie: „Ich warte für dich seit einer Stunde.“',
      'Ich warte auf dich seit einer Stunde.',
      'warten কখনোই für নেয় না, এটি সবসময় auf (+ Akkusativ) নেয়: Ich warte auf dich।',
      'Warten strictly governs auf (+ Akkusativ), never für: Ich warte auf dich.',
      {
        choices: [
          'Ich warte auf dich seit einer Stunde.',
          'Ich warte an dich seit einer Stunde.',
          'Ich warte über dich seit einer Stunde.',
        ],
      },
    ),
    makeExercise(
      'fest-07',
      'transform',
      'প্রশ্নটির সংক্ষিপ্ত সঠিক উত্তর বেছে নিন: „Denkst du oft an deine Prüfung?“',
      'Beantworten Sie mit dem richtigen da(r)-Pronomen: „Denkst du oft an deine Prüfung?“',
      'Ja, ich denke oft daran.',
      'Prüfung একটি বিষয় এবং denken an নেয়, তাই an স্বরবর্ণ দিয়ে শুরু হওয়ায় da + r + an = daran হবে। davon বসে von-এর সাথে।',
      'Prüfung is an abstract event governed by denken an; since an starts with a vowel, use daran (da + r + an).',
      {
        choices: [
          'Ja, ich denke oft daran.',
          'Ja, ich denke oft davon.',
          'Ja, ich denke oft darauf.',
        ],
      },
    ),
    makeExercise(
      'fest-08',
      'transform',
      '„träumen von“-এর সঠিক কেসযুক্ত বাক্যটি বেছে নিন।',
      'Welcher Satz mit „träumen von“ ist grammatisch völlig richtig?',
      'Er träumt von einem schnellen Auto.',
      'träumen von সবসময় Dativ নেয়। das Auto ক্লীবলিঙ্গ হওয়ায় Dativ-এ einem Auto হবে। বাকি অপশনগুলোতে Akkusativ (ein) দেওয়া আছে।',
      'Träumen von governs the Dativ: neuter das Auto becomes einem schnellen Auto.',
      {
        choices: [
          'Er träumt von einem schnellen Auto.',
          'Er träumt von ein schnelles Auto.',
          'Er träumt über ein schnelles Auto.',
        ],
      },
    ),
    makeExercise(
      'fest-09',
      'wordOrder',
      '„Ich danke dir“ দিয়ে শুরু করে সঠিক কৃতজ্ঞতাসূচক বাক্য সাজান।',
      'Start with „Ich danke dir“.',
      'Ich danke dir für deine Hilfe.',
      'Ich danke dir (Pos 1 ও 2) → für deine Hilfe. (Akkusativ)।',
      'Put Ich danke dir first, followed by the fixed prepositional phrase für deine Hilfe.',
      { tokens: ['für', 'Ich danke dir', 'Hilfe.', 'deine'] },
    ),
    makeExercise(
      'fest-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে সঠিক W-প্রশ্ন তৈরি করুন।',
      'Make a W-question.',
      'Worüber habt ihr gestern gesprochen?',
      'Worüber (Pos 1) → সহায়ক ক্রিয়া habt (Pos 2) → ihr gestern → gesprochen? (Ende)।',
      'Place Worüber first, auxiliary verb habt second, ihr gestern in the middle, and gesprochen? at the end.',
      { tokens: ['gesprochen?', 'ihr', 'Worüber', 'habt', 'gestern'] },
    ),
  ],
}


const a2Kapitel21: GrammarRule = {
  id: 'a2-kapitel-21-satzgliedstellung-dativ-akkusativ-pronomen',
  level: 'A2',
  chapter: 'Kapitel 21',
  category: 'Satzbau & Syntax',
  titleDe: 'Satzgliedstellung — Dativ + Akkusativ & Pronomen-Reihenfolge',
  titleBn: 'অধ্যায় ২১: বাক্যের পদক্রম — ডাফিত ও আকুজ়াতিফ কর্ম এবং সর্বনামের সঠিক ক্রম',
  titleEn: 'Word Order of Double Objects: Dativ + Akkusativ & Pronoun Rules',
  formula:
    '১. দুটি Nomen: Dativ vor Akkusativ (dem Mann das Buch) | ২. Nomen + Pronomen: Pronomen gewinnt immer! (ihm das Buch / es dem Mann) | ৩. দুটি Pronomen: Akkusativ vor Dativ (es ihm)',
  explanationBn: `জার্মান ভাষায় অনেকগুলো ক্রিয়া আছে যেগুলোর পর **দুটি অবজেক্ট** একসাথে বসে—একটি যাকে দেওয়া হয় (ব্যক্তি = **Dativ**), আর অন্যটি যা দেওয়া হয় (জিনিস = **Akkusativ**)।
যেমন: *geben, schenken, zeigen, schicken, bringen, erklären, leihen, kaufen*।

এখন সবচেয়ে বড় প্রশ্ন: **কোন অবজেক্টটি আগে বসবে?**
জার্মান পদক্রম কিন্তু কোনো আন্দাজে চলে না—এর পেছনে রয়েছে **৩টি কঠোর ও জাদুকরী নিয়ম**, যা আয়ত্ত করলে আপনার বাক্য কখনোই ভুল হবে না!

**৩টি সোনার নিয়ম (Master Decision Tree):**

**নিয়ম ১: যদি দুটি অবজেক্টই Noun (বিশেষ্য) হয় → Dativ vor Akkusativ (D আগে, A পরে!)**
- বাস্তব জীবনের কথা ভাবুন: আমরা মানুষের যত্ন আগে নিই, জিনিসের যত্ন পরে! মানুষ হলো Dativ, আর জিনিসটি হলো Akkusativ। তাই বিশেষ্য হলে **Dativ আগে বসবে, Akkusativ পরে বসবে**:
  - *Ich gebe **dem Mann** [Dativ] **das Buch** [Akkusativ].*
  - *Der Vater schenkt **seiner Tochter** [Dativ] **ein Fahrrad** [Akkusativ].*

**নিয়ম ২: সর্বনাম বনাম বিশেষ্য → „Pronomen schlägt Nomen“ (সর্বনামের সবসময় অগ্রাধিকার!)**
- সর্বনাম ছোট্ট ও হালকা শব্দ, তাই এটি লাফিয়ে আগে চলে যায়! বাক্যে একটি সর্বনাম আর একটি বিশেষ্য থাকলে **সর্বনামটিই সবসময় আগে বসবে**—সেটি Akkusativ হোক বা Dativ হোক:
  - Dativ সর্বনাম + Akkusativ বিশেষ্য: *Ich gebe **ihm** [Pronomen] **das Buch** [Nomen].*
  - Akkusativ সর্বনাম + Dativ বিশেষ্য: *Ich gebe **es** [Pronomen] **dem Mann** [Nomen].*

**নিয়ম ৩: যদি দুটি অবজেক্টই Pronomen (সর্বনাম) হয় → Akkusativ vor Dativ (উল্টে যায়: A আগে, D পরে!)**
- যখন দুটোই সর্বনাম হয়ে যায় (*es, ihn, sie* বনাম *ihm, ihr, mir, dir*), তখন নিয়ম উল্টে সাধারণ ইংরেজি বর্ণমালার মতো হয়ে যায়—**Akkusativ আগে, Dativ পরে**:
  - *Ich gebe **es** [Akkusativ] **ihm** [Dativ].* (আমি এটি তাকে দিচ্ছি।)
  - *Er schenkt **es** [Akkusativ] **ihr** [Dativ].*
  - *Kannst du **es** [Akkusativ] **mir** [Dativ] leihen?*

**১ নজরে মুখস্থ করার ফর্মুলা:**
- **Nomen + Nomen:** Dativ vor Akkusativ (*dem Lehrer den Brief*)
- **Pronomen + Pronomen:** Akkusativ vor Dativ (*ihn ihm / es ihr*)
- **মিক্স থাকলে:** Pronomen সবসময় Nomen-এর আগে!`,
  explanationEn:
    'Verbs taking two objects (such as geben, schenken, zeigen, schicken, bringen, erklären, leihen) follow three strict word-order rules in the German middle field: (1) When both objects are full nouns, Dativ precedes Akkusativ (D before A: Ich gebe dem Mann das Buch); (2) A pronoun always precedes a noun regardless of case ("Pronoun beats Noun": Ich gebe ihm das Buch / Ich gebe es dem Mann); (3) When both objects are pronouns, Akkusativ precedes Dativ (A before D: Ich gebe es ihm / Er schenkt es ihr). Violating this sequence is one of the most penalised word-order errors on the Goethe B1 writing and speaking exams.',
  tables: [
    {
      title: 'পদক্রমের ৩টি নিয়মের সরাসরি রূপান্তর ছক (geben ক্রিয়া দিয়ে)',
      headers: ['পরিস্থিতি (Konstellation)', 'পদক্রমের নিয়ম', 'উদাহরণ বাক্য', 'বিশ্লেষণ'],
      rows: [
        ['দুটোই Noun', 'Dativ vor Akkusativ', 'Ich gebe dem Freund das Buch.', 'dem Freund (Dat.) আগে, das Buch (Akk.) পরে'],
        ['Dativ Pronomen + Akk. Noun', 'Pronomen vor Nomen', 'Ich gebe ihm das Buch.', 'ihm সর্বনাম হওয়ায় das Buch-এর আগে চলে এসেছে'],
        ['Akk. Pronomen + Dat. Noun', 'Pronomen vor Nomen', 'Ich gebe es dem Freund.', 'es সর্বনাম হওয়ায় dem Freund-এর আগে চলে এসেছে'],
        ['দুটোই Pronomen', 'Akkusativ vor Dativ', 'Ich gebe es ihm.', 'দুটোই সর্বনাম, তাই উল্টে Akkusativ (es) আগে!'],
      ],
    },
    {
      title: '৪-ধরনের বাক্যে পজিশন চার্ট (Dativ + Akkusativ অবজেক্টের ক্রম)',
      headers: ['Satztyp', 'Pos 1', 'Pos 2 (Verb)', 'Pos 3 / Mitte (Objekt 1 + Objekt 2)', 'Ende (Partizip II / বাকি)'],
      rows: [
        ['হ্যাঁ-বোধক (Noun + Noun)', 'Der Chef', 'schickt', 'dem Kunden das wichtige Dokument', '.'],
        ['হ্যাঁ-বোধক (Pronomen + Pronomen)', 'Ich', 'habe', 'es ihm gestern Abend persönlich', 'gegeben.'],
        ['না-বোধক (nicht সহ)', 'Er', 'schenkt', 'seiner Schwester das teure Kleid', 'nicht.'],
        ['হ্যাঁ-না প্রশ্ন (Pronomen + Noun)', 'Zeigst', 'du', 'mir bitte deine neue Wohnung', '?'],
        ['W-প্রশ্ন (Zwei Pronomen)', 'Wann', 'hast', 'du es ihr endlich', 'erklärt?'],
        ['Nebensatz-এ (weil)', '..., weil', 'ich', 'es dir schon gestern gesagt', 'habe.'],
      ],
    },
  ],
  rulesBreakdownBn: [
    'শব্দদ্বয়ের ছন্দ: „বিশেষ্য হলে D আগে A পরে, সর্বনাম হলে A আগে D পরে!“ — এই দুই লাইনের ছড়া মনে রাখলে পরীক্ষার ৮০% পদক্রমের ভুল দূর হয়ে যাবে।',
    '„es ihm“-কে একটি শব্দ হিসেবে পড়ুন: দৈনন্দিন ভাষায় *es ihm*, *es ihr*, *es mir*, *es uns* এত দ্রুত উচ্চারিত হয় যে এদের এক শব্দের মতো শোনায়। *Ich gebe es ihm.* (কখনোই *Ich gebe ihm es* বলবেন না!)।',
    'Modalverb ও Perfekt-এ অবস্থান: মূল বাক্যে ক্রিয়া দুই টুকরো হলেও অবজেক্টের এই ক্রম ঠিক সমাপিকা ক্রিয়ার পরেই Mitte-তে বসে: *Ich muss **es ihm** morgen geben.* / *Ich habe **es ihm** gegeben.*',
    'Nebensatz-এ অবস্থান: Nebensatz-এ কমার পর সংযোগ শব্দ ও কর্তার ঠিক পরেই সর্বনামগুলো চলে আসে: *..., weil ich **es ihm** geschenkt habe.*',
  ],
  examTrapsBn: [
    'ভুল #১ (দুটো সর্বনামের ক্ষেত্রে Dativ আগে রাখা): ভুল: Ich gebe ihm es. / Kannst du mir es zeigen? | কেন ভুল হয়: প্রথম নিয়মের (Dativ আগে) অন্ধ অনুকরণ। কিন্তু দুটোই সর্বনাম হলে Akkusativ সবসময় আগে আসে! | সঠিক: Ich gebe es ihm. / Kannst du es mir zeigen?',
    'ভুল #২ (দুটো বিশেষ্যের ক্ষেত্রে Akkusativ আগে রাখা): ভুল: Ich schenke das Buch dem Freund. | কেন ভুল হয়: ইংরেজির "I give the book to the friend"-এর অনুকরণ। জার্মানে বিশেষ্যের ক্ষেত্রে ব্যক্তি (Dativ) আগে আসে! | সঠিক: Ich schenke dem Freund das Buch.',
    'ভুল #৩ (সর্বনামকে বিশেষ্যের পরে ফেলে রাখা): ভুল: Ich gebe dem Mann es. | কেন ভুল হয়: নিয়ম না জানা। সর্বনাম যেকোনো বিশেষ্যের চেয়ে দ্রুতগামী—তাই সে সবার আগে চলে আসবে! | সঠিক: Ich gebe es dem Mann.',
    'ভুল #৪ (Akkusativ সর্বনামের লিঙ্গ ভুল করা): যদি বইটি (das Buch) হয় তবে *es*, কিন্তু চাবিটি (der Schlüssel) হলে সর্বনাম হবে *ihn* (*Ich gebe ihn ihm*); আর ব্যাগটি (die Tasche) হলে *sie* (*Ich gebe sie ihm*)!',
  ],
  examples: [
    makeExample(
      'affirmative',
      'Der Lehrer erklärt den Schülern die schwere Grammatikregel.',
      'ডেয়ার লেয়ারার এয়ারক্লেয়ার্ট ডেন শ্যুলার্ন ডি শ্ভেরে গ্রামাটিকরেগেল।',
      'The teacher explains the difficult grammar rule to the students.',
      'শিক্ষক শিক্ষার্থীদের কাছে কঠিন ব্যাকরণ নিয়মটি ব্যাখ্যা করছেন।',
      'Der Lehrer',
      'erklärt',
      'den Schülern die schwere',
      'Grammatikregel.',
    ),
    makeExample(
      'affirmative',
      'Mein Freund hat mir gestern sein neues Auto gezeigt.',
      'মাইন ফ্রয়ন্ট হাট মিয়ার গেস্টার্ন জাইন নয়এস আউটো গেৎসায়গট।',
      'My friend showed me his new car yesterday.',
      'আমার বন্ধু গতকাল আমাকে তার নতুন গাড়িটি দেখিয়েছে।',
      'Mein Freund',
      'hat',
      'mir gestern sein neues Auto',
      'gezeigt.',
    ),
    makeExample(
      'affirmative',
      'Das Buch ist wirklich toll, deshalb gebe ich es ihm heute.',
      'দাস বুখ ইস্ট ভির্কলিখ টল, ডেসহাল্ব গেবে ইখ এস ইম হয়টে।',
      'The book is really great, therefore I am giving it to him today.',
      'বইটি সত্যিই চমৎকার, তাই আমি আজ এটি তাকে দিচ্ছি।',
      'Das Buch ist toll, deshalb gebe',
      'ich',
      'es ihm',
      'heute.',
    ),
    makeExample(
      'affirmative',
      'Die Mutter schenkt ihrer Tochter ein schönes Kleid zum Geburtstag.',
      'ডি মুটার শেংকট ইয়ারার টখটার আইন শ্যোনেস ক্লাইট ৎসুম গেবুর্টসটাগ।',
      'The mother gifts her daughter a beautiful dress for her birthday.',
      'মা তাঁর মেয়েকে জন্মদিনে একটি সুন্দর পোশাক উপহার দিচ্ছেন।',
      'Die Mutter',
      'schenkt',
      'ihrer Tochter ein schönes Kleid',
      'zum Geburtstag.',
    ),
    makeExample(
      'negative',
      'Er leiht seinem Nachbarn sein teures Werkzeug nicht.',
      'এয়ার লাইট জাইনেম নাখবার্ন জাইন তয়ারেস ভেয়ার্কৎসয়গ নিখট।',
      'He does not lend his expensive tools to his neighbour.',
      'সে তার প্রতিবেশীকে তার দামি যন্ত্রপাতি ধার দেয় না।',
      'Er',
      'leiht',
      'seinem Nachbarn sein teures Werkzeug',
      'nicht.',
    ),
    makeExample(
      'negative',
      'Ich kann dir das Geld heute leider noch nicht zurückgeben.',
      'ইখ কান ডিয়ার দাস গেল্ট হয়টে লাইডার নখ নিখট ৎসুর্যুকগেবেন।',
      'Unfortunately, I cannot give you the money back yet today.',
      'দুঃখজনকভাবে আজ আমি তোমাকে টাকাটা এখনো ফেরত দিতে পারছি না।',
      'Ich',
      'kann',
      'dir das Geld heute noch nicht',
      'zurückgeben.',
    ),
    makeExample(
      'negative',
      'Der Chef hat es den Mitarbeitern gestern nicht gesagt.',
      'ডেয়ার শেফ হাট এস ডেন মিটআরবাইটার্ন গেস্টার্ন নিখট গেজাগট।',
      'The boss did not say it to the employees yesterday.',
      'বস গতকাল কর্মচারীদের এটি বলেননি।',
      'Der Chef',
      'hat',
      'es den Mitarbeitern gestern nicht',
      'gesagt.',
    ),
    makeExample(
      'negative',
      'Wir schicken es ihnen heute nicht per Post.',
      'ভিয়ার শিকেন এস ইনেন হয়টে নিখট পেয়ার পোস্ট।',
      'We are not sending it to them by mail today.',
      'আমরা আজ এটি ডাকযোগে তাদের পাঠাচ্ছি না।',
      'Wir',
      'schicken',
      'es ihnen heute nicht',
      'per Post.',
    ),
    makeExample(
      'yesNoQuestion',
      'Kannst du mir bitte deinen Kugelschreiber für eine Minute leihen?',
      'কানস্ট দু মিয়ার বিটে ডাইনেন কুগেলশ্‌রাইবার ফ্যুয়ার আইনে মিনিটে লাইহেন?',
      'Could you please lend me your ballpoint pen for a minute?',
      'তুমি কি দয়া করে এক মিনিটের জন্য আমাকে তোমার কলমটি ধার দিতে পারো?',
      'Kannst',
      'du',
      'mir bitte deinen Kugelschreiber',
      'leihen?',
    ),
    makeExample(
      'yesNoQuestion',
      'Hast du es deiner Mutter schon am Telefon erzählt?',
      'হাস্ট দু এস ডাইনার মুটার শোন আম টেলিফোন এয়ারৎসেল্ট?',
      'Have you already told it to your mother on the phone?',
      'তুমি কি ফোনে তোমার মাকে ইতিমধ্যে এটি বলেছ?',
      'Hast',
      'du',
      'es deiner Mutter schon am Telefon',
      'erzählt?',
    ),
    makeExample(
      'yesNoQuestion',
      'Schickst du ihm die wichtige E-Mail noch heute Nachmittag?',
      'শিকস্ট দু ইম ডি ভিখটিগে ই-মেইল নখ হয়টে নাখমিটটাগ?',
      'Are you sending him the important email this afternoon?',
      'তুমি কি আজ বিকেলেই তাকে গুরুত্বপূর্ণ ই-মেইলটি পাঠাচ্ছ?',
      'Schickst',
      'du',
      'ihm die wichtige E-Mail noch heute',
      'Nachmittag?',
    ),
    makeExample(
      'yesNoQuestion',
      'Bringen Sie den Gästen bitte frischen Kaffee und Kuchen?',
      'ব্রিঙেন জি ডেন গেস্টেন বিটে ফ্রিশেন কাফে উন্ট কুখেন?',
      'Will you please bring fresh coffee and cake to the guests?',
      'আপনি কি মেহমানদের জন্য দয়া করে তাজা কফি ও কেক নিয়ে আসবেন?',
      'Bringen',
      'Sie',
      'den Gästen bitte frischen Kaffee',
      'und Kuchen?',
    ),
    makeExample(
      'wQuestion',
      'Wann gibst du mir endlich mein geliehenes Buch zurück?',
      'ভান গিবস্ট দু মিয়ার এন্ডলিখ মাইন গেলিহেনেজ বুখ ৎসুর্যুক?',
      'When are you finally giving me my borrowed book back?',
      'আমার ধার দেওয়া বইটি অবশেষে তুমি আমাকে কখন ফেরত দিচ্ছ?',
      'Wann',
      'gibst',
      'du mir mein geliehenes Buch',
      'zurück?',
    ),
    makeExample(
      'wQuestion',
      'Warum hast du es ihnen nicht sofort persönlich erklärt?',
      'ভারুম হাস্ট দু এস ইনেন নিখট জোফর্ট পেয়ারজ্যোনলিখ এয়ারক্লের্ট?',
      'Why did you not explain it to them in person immediately?',
      'তুমি কেন তাদের ব্যক্তিগতভাবে তৎক্ষণাৎ এটি বুঝিয়ে বলোনি?',
      'Warum',
      'hast',
      'du es ihnen nicht sofort',
      'erklärt?',
    ),
    makeExample(
      'wQuestion',
      'Wem schenkst du dieses wunderschöne alte Bild?',
      'ভেম শেংকস্ট দু ডিজেস ভুন্ডারশ্যোনে আল্টে বিল্ট?',
      'To whom are you gifting this wonderful old picture?',
      'তুমি এই চমৎকার পুরোনো ছবিটি কাকে উপহার দিচ্ছ?',
      'Wem',
      'schenkst',
      'du dieses wunderschöne alte',
      'Bild?',
    ),
  ],
  exercises: [
    makeExercise(
      'satzg-01',
      'fillBlank',
      'দুটো বিশেষ্য থাকলে সঠিক পদক্রম বেছে নিন (Dativ vor Akkusativ)।',
      'Der Vater schenkt ___ ein neues Fahrrad.',
      'seinem Sohn',
      'দুটোই বিশেষ্য হলে Dativ (ব্যক্তি) আগে বসে এবং Akkusativ (জিনিস) পরে বসে: seinem Sohn (Dativ) ein neues Fahrrad (Akkusativ)।',
      'When both objects are nouns, the Dativ object (seinem Sohn) precedes the Akkusativ object (ein neues Fahrrad).',
      { choices: ['seinem Sohn', 'seinen Sohn', 'für seinen Sohn'] },
    ),
    makeExercise(
      'satzg-02',
      'fillBlank',
      'দুটোই সর্বনাম (Pronomen) হলে সঠিক ক্রমটি বেছে নিন (es + ihm)।',
      'Das Buch gefällt ihm sehr. Ich gebe ___ morgen.',
      'es ihm',
      'দুটোই সর্বনাম হলে Akkusativ আগে এবং Dativ পরে বসে: es (Akk.) ihm (Dat.)। ihm es বলা মারাত্মক পদক্রমের ভুল।',
      'When both objects are pronouns, Akkusativ strictly precedes Dativ: es ihm (never ihm es).',
      { choices: ['es ihm', 'ihm es', 'es ihn'] },
    ),
    makeExercise(
      'satzg-03',
      'fillBlank',
      'একটি সর্বনাম ও একটি বিশেষ্য থাকলে সঠিক ক্রম বেছে নিন (Pronomen schlägt Nomen)।',
      'Kannst du ___ bitte deinen Ausweis zeigen?',
      'mir',
      'সর্বনাম (mir) সবসময় বিশেষ্যের (deinen Ausweis) আগে অবস্থান নেয়: Zeigst du mir deinen Ausweis?।',
      'A pronoun always precedes a noun: the Dativ pronoun mir comes before the Akkusativ noun deinen Ausweis.',
      { choices: ['mir', 'mich', 'zu mir'] },
    ),
    makeExercise(
      'satzg-04',
      'fillBlank',
      'চাবিটি (der Schlüssel → ihn) সর্বনাম হলে সঠিক রূপটি বেছে নিন।',
      'Mein Bruder sucht den Schlüssel. Ich habe ___ schon gegeben.',
      'ihn ihm',
      'der Schlüssel-এর Akkusativ সর্বনাম হলো ihn, এবং দুটোই সর্বনাম হওয়ায় Akkusativ vor Dativ নিয়মে ihn (Akk.) ihm (Dat.) হবে।',
      'The masculine direct object der Schlüssel becomes ihn. Two pronouns require Akkusativ before Dativ: ihn ihm.',
      { choices: ['ihn ihm', 'ihm ihn', 'es ihm'] },
    ),
    makeExercise(
      'satzg-05',
      'fillBlank',
      '„es“ সর্বনাম এবং বিশেষ্যের ক্রম অনুযায়ী সঠিক শূন্যস্থান পূরণ করুন।',
      'Der Chef schickt ___ die wichtige Nachricht per E-Mail.',
      'den Kollegen',
      'এখানে Dativ বিশেষ্য den Kollegen বসবে: Der Chef schickt den Kollegen die Nachricht (Dativ vor Akkusativ)।',
      'With two nouns, the plural Dativ recipient den Kollegen precedes the direct object die Nachricht.',
      { choices: ['den Kollegen', 'die Kollegen', 'dem Kollege'] },
    ),
    makeExercise(
      'satzg-06',
      'transform',
      'দুটি বিশেষ্যযুক্ত বাক্যটিকে দুটি সর্বনামে (es ও ihm) রূপান্তর করুন।',
      'Ersetzen Sie durch Pronomen: „Ich gebe dem Mann das Buch.“',
      'Ich gebe es ihm.',
      'das Buch → es (Akkusativ), এবং dem Mann → ihm (Dativ)। দুটোই সর্বনাম হওয়ায় Akkusativ আগে গিয়ে হবে: Ich gebe es ihm।',
      'Replacing both nouns with pronouns reverses their order to Akkusativ before Dativ: Ich gebe es ihm.',
      {
        choices: [
          'Ich gebe es ihm.',
          'Ich gebe ihm es.',
          'Ich gebe ihn ihm.',
        ],
      },
    ),
    makeExercise(
      'satzg-07',
      'transform',
      'ভুল পদক্রমের বাক্যটি সংশোধন করুন: „Kannst du mir es bitte leihen?“',
      'Korrigieren Sie den Satz: „Kannst du mir es bitte leihen?“',
      'Kannst du es mir bitte leihen?',
      'দুটোই সর্বনাম (es ও mir), তাই Akkusativ সর্বনাম es অবশ্যই Dativ সর্বনাম mir-এর আগে বসবে: es mir।',
      'With two pronouns, Akkusativ es must precede Dativ mir: Kannst du es mir bitte leihen?.',
      {
        choices: [
          'Kannst du es mir bitte leihen?',
          'Kannst du mir es bitte leihen?',
          'Kannst du es mich bitte leihen?',
        ],
      },
    ),
    makeExercise(
      'satzg-08',
      'transform',
      'নিচের কোন বাক্যটিতে বিশেষ্য ও সর্বনামের ক্রম ব্যাকরণগতভাবে ১০০% সঠিক?',
      'Welcher Satz hat die richtige Reihenfolge?',
      'Ich habe es meinem Vater gestern erzählt.',
      'Pronomen schlägt Nomen নিয়মে Akkusativ সর্বনাম es বিশেষ্য meinem Vater-এর আগে চলে এসেছে। বাকি অপশনগুলোতে ক্রম ভুল।',
      'The pronoun es correctly precedes the noun meinem Vater ("Pronoun beats Noun"): Ich habe es meinem Vater erzählt.',
      {
        choices: [
          'Ich habe es meinem Vater gestern erzählt.',
          'Ich habe meinem Vater es gestern erzählt.',
          'Ich habe ihm das Buch gestern nicht es erzählt.',
        ],
      },
    ),
    makeExercise(
      'satzg-09',
      'wordOrder',
      '„Ich schenke“ দিয়ে শুরু করে দুটি সর্বনামের সঠিক পদক্রম সাজান।',
      'Start with „Ich schenke“ (zwei Pronomen).',
      'Ich schenke es ihr zum Geburtstag.',
      'Ich schenke (Pos 1 ও 2) → Akkusativ (es) → Dativ (ihr) → zum Geburtstag.।',
      'Put Ich schenke first, followed by Akkusativ pronoun es, Dativ pronoun ihr, and zum Geburtstag.',
      { tokens: ['ihr', 'Ich schenke', 'zum Geburtstag.', 'es'] },
    ),
    makeExercise(
      'satzg-10',
      'wordOrder',
      'শব্দগুলো সাজিয়ে দুটি বিশেষ্যসহ সঠিক পদক্রমের বাক্য তৈরি করুন।',
      'Make a sentence with two noun objects (Dativ vor Akkusativ).',
      'Er zeigt den Touristen die schöne Altstadt.',
      'Er (Pos 1) → zeigt (Pos 2) → den Touristen (Dativ Nomen) → die schöne Altstadt (Akkusativ Nomen)।',
      'Place Er first, verb zeigt second, Dativ recipient den Touristen third, and Akkusativ object die schöne Altstadt at the end.',
      { tokens: ['den Touristen', 'die schöne Altstadt.', 'Er', 'zeigt'] },
    ),
  ],
}

export const a2Kapitel19_21: GrammarRule[] = [a2Kapitel19, a2Kapitel20, a2Kapitel21]

