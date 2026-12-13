# DeutschMaster content guide

Learning content lives in `src/data/`. Add or update entries there; the React components render those collections.

## Vocabulary

- Add A1 words in `src/data/vocab/a1.ts`.
- Add A2 words in `src/data/vocab/a2.ts`.
- Add B1 words in `src/data/vocab/b1.ts`.
- Add B2 words in `src/data/vocab/b2.ts`.
- Keep each `id` unique and fill in the Bangla/English meanings and example translations.
- Add `chapter: 'Kapitel 1'` through `chapter: 'Kapitel 12'` to connect a word to your book. The Vocabulary chapter filter uses this field.
- Optional `wordSplitter`, `pronunciationBn`, `proTipBn`, and `proTipEn` fields add a Bangla-supported word breakdown, pronunciation hint, and exam/real-life tip.
- Keep the general A1–B2 lists aligned with Goethe-level vocabulary. The separate IT & Karriere vocabulary is tailored to workplace and Fachinformatiker contexts.
- `src/data/vocab/index.ts` combines the level lists for the app. Add new level files to that export if you create one.
- Vocabulary voice mode (`DE`, `DE → EN`, `DE → BN`, or `DE → EN → BN`) is saved in browser local storage. Bangla playback requires an installed Bangla speech voice.

Vocabulary entries use one of these 18 categories:

- **Themen:** `Alltag & Haus`, `Familie & Menschen`, `Essen & Trinken`, `Arbeit & Beruf`, `Schule & Bildung`, `Reisen & Verkehr`, `Gesundheit & Körper`, `Einkaufen & Geld`, `Freizeit & Medien`, `Natur & Umwelt`, `Gesellschaft & Meinung`, and `Prüfung & Dokumente`.
- **Wortarten & Grundlagen:** `Verben`, `Adjektive & Adverbien`, `Präpositionen`, `Konnektoren`, `Pronomen & Fragewörter`, and `Zeit, Zahlen & Maße`.

The `article` field accepts `der`, `die`, `das`, `der/die`, `die/das`, `der/das`, or `null`. Use a slash-separated article when a noun has more than one valid gender. Plural-only nouns use `article: 'die'` and `grammarTag: 'Pl.'`.

## Grammar

- Add grammar topics in `src/data/grammar/rules.ts`.
- Each rule includes bilingual explanations, color-coded German examples, a fill-in question, and a word-order exercise.
- Set its optional `chapter` to `Kapitel 1`–`Kapitel 12` to make it available in the Grammar chapter filter.
- Keep each rule's `id` unique and ensure the `wordOrder.answer` uses every token in the intended order.
- A1 remains modular in `src/data/grammar/a1/` and is untouched.
- A2 is split into lightweight three-chapter modules: `src/data/grammar/a2/kapitel1_3.ts` through `src/data/grammar/a2/kapitel28_30.ts`. Paste deep chapter content into the matching file and combine it through `src/data/grammar/a2.ts`.
- B1 is split into lightweight three-chapter modules: `src/data/grammar/b1/kapitel1_3.ts` through `src/data/grammar/b1/kapitel28_30.ts`. Paste deep chapter content into the matching file and combine it through `src/data/grammar/b1.ts`.

## Goethe exam modules

- Reading passages, questions, evidence sentences, synonym explanations, and glossaries: `src/data/modules/lesen/`.
- Listening dialogues, questions, transcripts, and glossaries: `src/data/modules/hoeren/`.
- Writing prompts, required points, model answers, and writing Redemittel: `src/data/modules/schreiben/`.
- Speaking planning scenarios, presentation slides, discussion prompts, and speaking Redemittel: `src/data/modules/sprechen/`.
- Lesen has individual lesson files: A1 `lesen/a1/lesson1.ts`–`lesson10.ts`, A2 `lesen/a2/lesson1.ts`–`lesson15.ts`, and B1 `lesen/b1/lesson1.ts`–`lesson20.ts`. Each level index combines its lessons, and `lesen/index.ts` combines all levels.
- Hören and Schreiben retain their A1/A2 five-lesson shards. B1 uses `hoeren/b1/lesson1.ts`–`lesson20.ts` and `schreiben/b1/lesson1.ts`–`lesson20.ts`; the first files retain the starter content and the remaining typed arrays are ready for new lessons.
- Sprechen retains its A1/A2 five-lesson shards. B1 uses `sprechen/b1/lesson1.ts`–`lesson20.ts`; each lesson exports `SpeakingTaskItem[]` entries discriminated as `planning`, `presentation`, or `discussion`. Set `lessonNumber` explicitly when adding content. The B1 index derives the existing category exports from these entries.
- Each level's `index.ts` combines its lessons; each module-level `index.ts` combines all levels. The original `lesen.ts`, `hoeren.ts`, `schreiben.ts`, and `sprechen.ts` files remain compatibility re-exports.
- Put reading glossaries in `lesen/glossary.ts` and reuse them from Hören. Listening and writing tasks may set `lessonNumber`; otherwise navigation reads a lesson number from the title/ID and groups starter content under lesson 01.
- Reading/listening questions can add `evidenceSnippet` and a bilingual `distractorTrap`; tasks can add bilingual `strategyTip` content. Writing and speaking tasks accept `stepByStepGuide`, `mustInclude`, and `avoidMistakes` for the collapsible A–Z blueprint.
- Numbered mock exams live in `src/data/modules/modelltests/test1.ts`–`test20.ts`; `modelltests/index.ts` combines the 20 slots. `test1.ts` is the complete B1 set, while tests 02–20 are locked placeholders. Existing A1/A2 practice sets remain in `modelltests/supplemental.ts`. The root `modelltests.ts` file is a compatibility re-export.
- IT & Karriere workplace vocabulary, Fachinformatiker interview questions/model answers, and office phrases: `src/data/modules/itCareer.ts`.
- To create **Modelltest 02–20**, replace that slot's locked placeholder with a complete `ModelltestSet`. Point its exercise/task IDs at existing content and add any new lesson content to the corresponding module lesson file first.
- The simulator uses the durations in `modelltestDurations` (Lesen 65 min, Hören 40 min, Schreiben 60 min, Sprechen 15 min). It scores Lesen/Hören from correct answers and uses a clearly labelled 1–5 self-assessment for Schreiben/Sprechen; 60/100 passes. Attempt history is saved with user progress through `src/utils/storage.ts` and shown on the Dashboard.
- Keep exercise and question IDs unique. For Lesen/Hören, make each `evidence` value an exact substring of the corresponding passage or dialogue so the X-Ray highlight works.
- Add exact lowercase glossary keys for words in new German passages and transcripts. Include both Bangla and English meanings.
- The IT & Karriere page has three tabs (IT/office words, Vorstellungsgespräch, Am Arbeitsplatz); add related learning content to `src/data/modules/itCareer.ts` rather than the UI component.

## Types and saved progress

- Shared content shapes are in `src/types/modules.ts`; app and saved-progress shapes are in `src/types/app.ts`. Grammar rules support all vocabulary levels (A1–B2).
- User progress, including saved reading words and module check-ins, is persisted through `src/utils/storage.ts`.
- The interface defaults to English when no valid language preference is stored; an explicit বাংলা, EN, or bilingual choice remains saved in local storage.
- Browser speech sequencing, saved multilingual voice mode, and German pronunciation recognition helpers live in `src/utils/speech.ts`.
