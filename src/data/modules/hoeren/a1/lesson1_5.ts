import type { ListeningExercise } from '../../../../types/modules'

export const hoerenExercisesA1Lesson1_5: ListeningExercise[] = [
  {
      id: 'hoeren-a1-treffpunkt',
      part: 1,
      level: 'A1',
      title: 'A1 Warm-up · Am Treffpunkt',
      titleBn: 'A1 প্রস্তুতি · দেখা করার জায়গায়',
      instruction: { en: 'Listen twice and choose the correct answer.', bn: 'দুইবার শুনে সঠিক উত্তর বেছে নিন।' },
      playLimit: 2,
      dialogue: [
        { speaker: 'Sprecher', text: 'Hallo, hier ist Ben. Der Bus kommt heute zehn Minuten später.' },
        { speaker: 'Sprecher', text: 'Bitte warte vor dem Bahnhof. Ich bin um halb neun dort.' },
      ],
      questions: [
        { id: 'a1-listening-q1', kind: 'true-false', prompt: { en: 'The bus is ten minutes late.', bn: 'বাসটি দশ মিনিট দেরি করবে।' }, choices: ['Richtig', 'Falsch'], answer: 'Richtig', evidence: 'Der Bus kommt heute zehn Minuten später.', keyword: 'ten minutes late', synonym: 'zehn Minuten später', xrayEn: 'The message directly says the bus will arrive ten minutes later.', xrayBn: 'বার্তায় সরাসরি বলা হয়েছে বাসটি দশ মিনিট পরে আসবে।' },
        { id: 'a1-listening-q2', kind: 'multiple-choice', prompt: { en: 'Where should the listener wait?', bn: 'শ্রোতার কোথায় অপেক্ষা করা উচিত?' }, choices: ['a · At the station', 'b · At home', 'c · On the bus'], answer: 'a · At the station', evidence: 'Bitte warte vor dem Bahnhof.', keyword: 'at the station', synonym: 'vor dem Bahnhof', xrayEn: 'Vor dem Bahnhof means in front of the station.', xrayBn: 'Vor dem Bahnhof অর্থ স্টেশনের সামনে।' },
      ],
      glossary: {
        bus: { word: 'Bus', meaningEn: 'bus', meaningBn: 'বাস', article: 'der' },
        kommt: { word: 'kommen', meaningEn: 'to come', meaningBn: 'আসা' },
        später: { word: 'spät', meaningEn: 'later', meaningBn: 'পরে' },
        warte: { word: 'warten', meaningEn: 'to wait', meaningBn: 'অপেক্ষা করা' },
        bahnhof: { word: 'Bahnhof', meaningEn: 'train station', meaningBn: 'রেলস্টেশন', article: 'der' },
        halb: { word: 'halb', meaningEn: 'half', meaningBn: 'সাড়ে / অর্ধেক' },
        neun: { word: 'neun', meaningEn: 'nine', meaningBn: 'নয়' },
      },
    },
]
