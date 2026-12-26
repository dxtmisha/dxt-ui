# Код-ревью: `D1Panel.vue`

## 1. Итог и оценка

**A, 99**.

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

## 2. Исправлено сразу

Автоматические правки не требовались.

## 3. Находки

### P3 · `D1Panel.stories.ts` · `padding` и `paddingByIndent` не покрыты историями

Истории берутся из конструкторной вики, где по правилам нет свойств уровня D1. Оба свойства проверены в браузере, но отдельного автотеста на них нет, поэтому регрессию в токенах тесты не поймают.

### Замечание о генераторе

`npm run ui` не возвращает импорты `inArray` и `propsValues` в уже существующий `.vue`: если убрать их вручную, после добавления модификаторов сборка упадёт.
