# Код-ревью: сущность `Panel`

## 1. Итог и оценка

**A, 95 → 98**.

| Категория | Оценка |
| --- | :---: |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | B |
| Project Rules | A |

Охват: `Panel.ts`, `PanelDesign.tsx`, `D1Panel.vue`, стили, токены, типы, barrel-файлы, тесты, демо и вики.

## 2. Исправлено сразу

| Severity | Файл | Что сделано |
| --- | --- | --- |
| P2 | `Panel.ts` | Дженерик и импорт переведены на `PanelPropsBasic`. |
| P2 | `__tests__/testWarnings.ts` и три теста | Добавлен общий перехват `console.warn` и `console.error` (раньше проверялся только `warn`, а в SSR-тесте ничего). |
| P2 | `__tests__/Panel.ssr.test.ts` | SSR проверяется для трёх вариантов `tag`, а не одного. |

Проверка: `vitest` `10/10`, `eslint` чисто, `vue-tsc` без ошибок по Panel, сборка конструктора успешна.

## 3. Находки

- **P3.** `overflow-wrap: anywhere` на корне наследуется содержимым: в очень узком контейнере может переноситься и текст дочерних элементов по середине слова. При ширине от `120px` переполнения нет, при `80px` кнопки выходят за край.
- **P3.** Нет историй и автотестов на `padding` и `paddingByIndent` (см. `code_review_D1Panel.md`).

Проверено и не является дефектом: вложенные панели не наследуют отступы внешней (каждая сбрасывает переменные), `paddingByIndent` перекрывает `padding`, разделитель виден в тёмной теме и режиме forced colors.
