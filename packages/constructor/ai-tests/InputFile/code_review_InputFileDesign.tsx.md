# Code Review: `InputFileDesign.tsx`

- **Файл:** `src/constructors/InputFile/InputFileDesign.tsx`

## 1. Executive Summary & Quality Score

**Оценка: A (97) → A (99).** Сборка разметки: подпись → зона сброса → сообщение → список.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Только разметка и expose |
| Dependencies & Usages | A | `DesignConstructorAbstract`, классы из `properties.json` |
| Modernity vs Legacy | A | `h` и `mergeProps` |
| Component / Class / Hook Design | A | Конструктор логики можно заменить |
| Security | A | Без `innerHTML` |
| Accessibility & ARIA | B | У списка нет собственного имени (P3) |
| SSR & Isomorphism | A | SSR-тест проходит |
| Memory Safety | A | Ресурсов не держит |
| Bugs & Edge Cases | A | Пустой список не создаёт обёртку |
| Unit Tests | A | `InputFileDesign.test.ts`, `InputFile.ssr.test.ts` |
| Project Rules | A | Метки `:classes` на месте |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### F1 · `InputFileDesign.tsx:42-105` · P2 · JSDoc

Добавлены `@returns` для `initExpose` и `initClasses`, выровнены пробелы в `@param`.

Проверки после правок (2026-12-31): vitest `src/constructors/InputFile*` — 28 файлов, 276/276 (из них InputFile — 83); `vue-tsc --noEmit` — 0 ошибок; `eslint` папки InputFile — 0 замечаний; `vite build` — успешно.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### P3 · `InputFileDesign.tsx:79-87` — `role="list"` без доступного имени

Список находится внутри `role="group"` с подписью поля, поэтому контекст есть. При желании можно добавить `aria-labelledby` на подпись.
