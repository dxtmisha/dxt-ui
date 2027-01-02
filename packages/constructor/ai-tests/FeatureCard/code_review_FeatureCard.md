# Code review: FeatureCard.ts

## 1. Итог и оценка

Оценка: **A (90 → 100 после исправлений)**

| Категория | Оценка |
|---|---|
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Исправления (P1–P3)

- **P1** `style.scss, FeatureCard.ts` — у иллюстрации бокс был 0×0: картинка (absolute) растягивалась на всю карточку и закрывала заголовок. Добавлен класс состояния `--image`, `isImage()` и переменная `imageAspectRatio`.

Проверка: 10084 теста конструктора пройдены, `vue-tsc` чистый, stories обоих компонентов 10/10.

## 3. Замечания и открытые вопросы

Открытых замечаний нет.
