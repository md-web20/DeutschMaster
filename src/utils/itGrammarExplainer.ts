export type CareerConnector = {
  connector: string
  positionLabelBn: string
  positionLabelEn: string
  noteBn: string
  noteEn: string
}

export type CareerGrammarFeature = {
  id: 'konjunktiv-ii' | 'passiv' | 'perfekt' | 'dativ' | 'inversion' | 'separable-verb'
  labelBn: string
  labelEn: string
  detailBn: string
  detailEn: string
}

export type CareerGermanExplanation = {
  connectors: CareerConnector[]
  features: CareerGrammarFeature[]
  patternDe: string
  patternBn: string
  patternEn: string
}

const subordinatingConnectors = ['weil', 'da', 'dass', 'wenn', 'obwohl', 'damit', 'bevor', 'nachdem', 'als']
const coordinatingConnectors = ['aber', 'und', 'oder', 'sondern']
const finiteVerbs = new Set((
  'bin bist ist sind seid war waren wäre wären habe hast hat haben hatte hatten kann kannst können könnte könnt muss musst müssen möchte möchten will willst wollen soll sollen darf dürfen werde wirst wird werden wurde wurden würde würdest wäre hätte mache macht arbeiten arbeite arbeitet gehe geht gehen fahre fährt fahren lerne lernt lernen schreibe schreibt schreiben sage sagt sagen finde findet finden frage fragt fragen brauche brauchst brauchen helfen hilft helfe rufe ruft stimme stimmt stelle stellt schlage schlägt gebe gibt nehmen nimmt entwickle entwickelt interessiere interessiert setze setzt teile teilt ändere ändert teste testet erkläre erklärt wiederhole wiederholt prüfe prüft bitte bittet übernehme übernimmt'
).split(' '))
const inversionAdverbials = new Set((
  'heute gestern morgen danach dann außerdem leider vielleicht deshalb deswegen trotzdem anschließend aktuell später zuerst anschließend'
).split(' '))
const subjects = new Set('ich du er sie es wir ihr man sie'.split(' '))
const participlePattern = '(?:ge[\\p{L}\\p{M}]{2,}(?:t|en)|gemacht|gesagt|gefunden|geschrieben|gefahren|gekommen|gegangen|gearbeitet|geprüft|gebaut|entwickelt|geplant|gestellt|abgestimmt|fertiggestellt|verstanden|übernommen|begonnen|angekommen|geblieben|bekommen|erhalten|versucht|gelernt|gelesen|gesehen|genommen)'

function matchesWord(text: string, word: string): boolean {
  return new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'iu').test(text)
}

function hasAuxiliaryParticiple(text: string, auxiliaries: string[]): boolean {
  const auxiliaryPattern = auxiliaries.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
  return new RegExp(`\\b(?:${auxiliaryPattern})\\b(?:\\s+[\\p{L}\\p{M}-]+){0,8}\\s+\\b${participlePattern}\\b`, 'iu').test(text)
}

function connectorExplanations(german: string): CareerConnector[] {
  const found: CareerConnector[] = []
  const add = (connector: string, positionLabelBn: string, positionLabelEn: string, noteBn: string, noteEn: string) => {
    if (!found.some((item) => item.connector === connector)) {
      found.push({ connector, positionLabelBn, positionLabelEn, noteBn, noteEn })
    }
  }

  if (/\bum\b[\s\S]{1,140}\bzu\s+[\p{L}\p{M}]+/iu.test(german)) {
    add(
      'um ... zu',
      'Infinitiv mit zu',
      'Infinitive with zu',
      'উদ্দেশ্য বোঝাতে um দিয়ে clause শুরু হয়; একই subject থাকে এবং zu + infinitive অংশটি শেষে যায়।',
      'For purpose, start the clause with um; keep the same subject and place zu + infinitive at the end.',
    )
  }

  for (const connector of subordinatingConnectors) {
    if (!matchesWord(german, connector)) continue
    add(
      connector,
      'Nebensatz · Verb am Ende',
      'Subordinate clause · verb at the end',
      `${connector} একটি subordinate clause শুরু করে। কমা দিন এবং সেই clause-এর conjugated verb একেবারে শেষে রাখুন।`,
      `${connector} introduces a subordinate clause. Use a comma and place that clause’s conjugated verb at the end.`,
    )
  }

  for (const connector of ['deshalb', 'deswegen']) {
    if (!matchesWord(german, connector)) continue
    add(
      connector,
      'Pos 0 · Inversion (Verb Pos 2)',
      'Pos 0 · inversion (verb in Pos 2)',
      `${connector} দিয়ে নতুন main clause শুরু হলে connector-টি Pos 1 দখল করে; তাই finite verb Pos 2-এ এবং subject verb-এর পরে বসে।`,
      `When ${connector} starts a main clause, it occupies the first position; put the finite verb second and the subject after it.`,
    )
  }

  for (const connector of coordinatingConnectors) {
    if (!matchesWord(german, connector)) continue
    add(
      connector,
      'Pos 0 · Hauptsatz, স্বাভাবিক V2',
      'Pos 0 · main clause, normal V2',
      `${connector} coordinating connector: এটি clause যুক্ত করে, কিন্তু verb-কে শেষে পাঠায় না। পরের main clause-এ finite verb স্বাভাবিক Pos 2-তে থাকে।`,
      `${connector} coordinates clauses without sending the verb to the end. The next main clause keeps normal verb-second order.`,
    )
  }

  return found
}

function grammarFeatures(german: string): CareerGrammarFeature[] {
  const features: CareerGrammarFeature[] = []
  const add = (feature: CareerGrammarFeature) => features.push(feature)

  if (/\b(?:könnte|könnten|könntest|könntet|hätte|hätten|hättest|hättet|wäre|wären|wärst|wäret|würde|würden|würdest|würdet|möchte|möchten|möchtest|möchtet)\b/iu.test(german)) {
    add({
      id: 'konjunktiv-ii',
      labelBn: 'Konjunktiv II',
      labelEn: 'Konjunktiv II',
      detailBn: 'বিনীত অনুরোধ, ইচ্ছা বা কাল্পনিক অবস্থা: modal/auxiliary verb conjugated হয়ে main clause-এ থাকে; অনেক ক্ষেত্রে মূল infinitive শেষে যায়।',
      detailEn: 'For polite requests, wishes, or hypotheticals, the conjugated modal/auxiliary stays in the main clause; a related infinitive often goes at the end.',
    })
  }

  if (hasAuxiliaryParticiple(german, ['wird', 'werden', 'wurde', 'wurden', 'werde', 'ist', 'sind'])) {
    add({
      id: 'passiv',
      labelBn: 'Passiv',
      labelEn: 'Passive voice',
      detailBn: 'কাজের গ্রহণকারী বিষয়টি subject; werden conjugated অবস্থায় থাকে এবং Partizip II clause-এর শেষে যায়।',
      detailEn: 'The receiver of the action is the subject; conjugate werden and place the past participle at the clause end.',
    })
  }

  if (hasAuxiliaryParticiple(german, ['habe', 'hast', 'hat', 'haben', 'habt', 'bin', 'bist', 'ist', 'sind', 'seid'])) {
    add({
      id: 'perfekt',
      labelBn: 'Perfekt',
      labelEn: 'Present perfect',
      detailBn: 'haben/sein হলো conjugated auxiliary (সাধারণত Pos 2); Partizip II বাক্য বা clause-এর শেষে থাকে।',
      detailEn: 'Haben/sein is the conjugated auxiliary (usually Pos 2); the past participle goes at the end of the sentence or clause.',
    })
  }

  const dativePronouns = german.match(/\b(?:mir|dir|ihm|ihr|uns|euch|Ihnen)\b/giu) ?? []
  const dativePrepositions = german.match(/\b(?:mit|bei|nach|von|zu)\b(?=\s+(?:dem|der|den|einem|einer|meinem|meiner|diesem|dieser|[\p{Lu}][\p{L}\p{M}-]*))/giu) ?? []
  const dativeMarkers = [...dativePronouns, ...dativePrepositions]
  const prepositionDative = dativePrepositions.length > 0
  if (dativeMarkers.length > 0) {
    add({
      id: 'dativ',
      labelBn: 'Dativ',
      labelEn: 'Dative',
      detailBn: `Dativ marker: ${[...new Set(dativeMarkers)].join(', ')}। mit/bei/nach/von/zu-এর পরে Dativ noun/pronoun ব্যবহার করুন; যেমন mir, Ihnen, dem।${prepositionDative ? ' এখানে preposition-এর object-টিও Dativ।' : ''}`,
      detailEn: `Dative marker(s): ${[...new Set(dativeMarkers)].join(', ')}. Use a dative noun/pronoun after mit/bei/nach/von/zu, such as mir, Ihnen, or dem.${prepositionDative ? ' The prepositional object here is dative.' : ''}`,
    })
  }

  const clauses = german.split(/[.!?;,]\s*/)
  const inversionFound = clauses.some((clause) => {
    const words = clause.match(/[\p{L}\p{M}]+/gu) ?? []
    if (words.length < 3 || !words[0] || !words[1] || !words[2] || !inversionAdverbials.has(words[0].toLocaleLowerCase('de-DE'))) return false
    const finiteVerb = words[1].toLocaleLowerCase('de-DE')
    const looksFinite = finiteVerbs.has(finiteVerb) || /(?:e|st|t|en)$/u.test(finiteVerb)
    return looksFinite && subjects.has(words[2].toLocaleLowerCase('de-DE'))
  })
  if (inversionFound) {
    add({
      id: 'inversion',
      labelBn: 'Inversion · Verbzweit',
      labelEn: 'Inversion · verb-second',
      detailBn: 'সময়/কারণবাচক অংশ Pos 1-এ আছে; finite verb Pos 2-এ এবং subject verb-এর পরে এসেছে।',
      detailEn: 'A time/reason phrase occupies Pos 1; the finite verb is in Pos 2 and the subject follows it.',
    })
  }

  const separablePatterns = [
    /\b(?:fange|fängst|fängt|fangen|fing|fingen)\b[\s\S]{0,100}\ban\b/iu,
    /\b(?:stelle|stellst|stellt|stellen|stellte|stellten)\b[\s\S]{0,100}\bfertig\b/iu,
    /\b(?:stimme|stimmst|stimmt|stimmen|stimmte|stimmten)\b[\s\S]{0,100}\bab\b/iu,
    /\b(?:rufe|rufst|ruft|rufen|rief|riefen)\b[\s\S]{0,100}\ban\b/iu,
    /\b(?:lade|lädst|lädt|laden|lud|luden)\b[\s\S]{0,100}\bein\b/iu,
    /\b(?:stehe|stehst|steht|stehen|stand|standen)\b[\s\S]{0,100}\bauf\b/iu,
  ]
  const separableMatch = separablePatterns.find((pattern) => pattern.test(german))
  if (separableMatch) {
    add({
      id: 'separable-verb',
      labelBn: 'Separable Verb',
      labelEn: 'Separable verb',
      detailBn: `Main clause-এ verb-এর conjugated অংশ Pos 2-এ থাকে এবং prefix শেষে যায়: ${german.match(separableMatch)?.[0] ?? ''}.`,
      detailEn: `In a main clause, the conjugated verb stem stays in Pos 2 and its prefix moves to the end: ${german.match(separableMatch)?.[0] ?? ''}.`,
    })
  }

  return features
}

function reusablePattern(german: string): Pick<CareerGermanExplanation, 'patternDe' | 'patternBn' | 'patternEn'> {
  if (/\bum\b[\s\S]{1,140}\bzu\b/iu.test(german)) {
    return {
      patternDe: 'Ich ... , um ... zu [Infinitiv].',
      patternBn: 'Ich ... , um ... zu [Infinitiv] — একই subject রেখে উদ্দেশ্য বলুন।',
      patternEn: 'Ich ... , um ... zu [infinitive] — express purpose with the same subject.',
    }
  }
  if (/\bkönnten\s+Sie\b/iu.test(german)) {
    return {
      patternDe: 'Könnten Sie bitte ... [Infinitiv am Ende]?',
      patternBn: 'Könnten Sie bitte ... [Infinitiv শেষে]? — বিনীত অনুরোধের ছাঁচ।',
      patternEn: 'Könnten Sie bitte ... [infinitive at the end]? — a polite request template.',
    }
  }
  if (/\b(?:würde|würden|könnte|könnten|hätte|hätten|wäre|wären|möchte|möchten)\b/iu.test(german)) {
    return {
      patternDe: 'Ich würde gern ... [Infinitiv am Ende].',
      patternBn: 'Ich würde gern ... [Infinitiv শেষে] — ইচ্ছা বা সম্ভাবনা প্রকাশ করুন।',
      patternEn: 'Ich würde gern ... [infinitive at the end] — express a wish or possibility.',
    }
  }
  if (/\b(?:weil|da|dass|obwohl|wenn|damit|bevor|nachdem|als)\b/iu.test(german)) {
    const connector = german.match(/\b(?:weil|da|dass|obwohl|wenn|damit|bevor|nachdem|als)\b/iu)?.[0].toLocaleLowerCase('de-DE') ?? 'weil'
    if (connector === 'dass') {
      return {
        patternDe: 'Ich denke/schlage vor, dass wir ... [Verb am Ende].',
        patternBn: 'Ich denke/schlage vor, dass wir ... [Verb শেষে] — মতামত বা প্রস্তাব দিন।',
        patternEn: 'Ich denke/schlage vor, dass wir ... [verb at the end] — introduce an opinion or suggestion.',
      }
    }
    return {
      patternDe: '..., weil ich ... [Verb am Ende].',
      patternBn: '..., weil ich ... [Verb শেষে] — কারণ ব্যাখ্যা করুন।',
      patternEn: '..., weil ich ... [verb at the end] — explain a reason.',
    }
  }
  if (hasAuxiliaryParticiple(german, ['habe', 'hat', 'haben', 'bin', 'ist', 'sind'])) {
    return {
      patternDe: 'Gestern habe ich ... [Partizip II am Ende].',
      patternBn: 'Gestern habe ich ... [Partizip II শেষে] — গতকালের কাজ বলুন।',
      patternEn: 'Gestern habe ich ... [past participle at the end] — describe something you did yesterday.',
    }
  }
  return {
    patternDe: 'Ich ... [Verb in Position 2] ... .',
    patternBn: 'Ich ... [Verb Position 2-এ] ... — একই V2 কাঠামোয় নতুন বাক্য তৈরি করুন।',
    patternEn: 'Ich ... [verb in position 2] ... — build a new sentence with the same V2 structure.',
  }
}

export function explainCareerGerman(german: string): CareerGermanExplanation {
  const pattern = reusablePattern(german)
  return {
    connectors: connectorExplanations(german),
    features: grammarFeatures(german),
    ...pattern,
  }
}
