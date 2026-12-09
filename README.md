# Lingobars

Learn English with Bars the snow leopard. Interface in Tajik and Russian; Chinese and other languages next.

## What is in the prototype

- Course: English A1, 2 units, 7 lessons (greetings, introductions, *to be*, countries, numbers, family, *have/has*)
- Exercises: new word cards, grammar tips in the learner's language, meaning choice, English choice, sentence building, listening, fill the gap, matching, speaking (speech recognition)
- Mistakes come back at the end of the lesson; 5 hearts per lesson
- XP, daily goal, streak, profile; interface language switch (Тоҷикӣ / Русский)
- Installable PWA, works offline

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Layout

- `src/course/en.ts`: course content (add lessons here)
- `src/exercises/Exercises.tsx`: exercise types
- `src/screens/`: lesson engine, path, results, profile, onboarding
- `src/i18n.ts`: interface text in Tajik and Russian
- `src/speech.ts`: text-to-speech, speech recognition, sounds

## Roadmap

1. More A1–A2 content, review mode with spaced repetition
2. Accounts and cloud sync
3. AI conversation partner (Bars) that explains mistakes in Tajik/Russian
4. Pronunciation scoring per sound
5. Android/iOS store apps
6. Chinese course
