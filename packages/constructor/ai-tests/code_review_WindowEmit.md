# Код-ревью: `WindowEmit.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowEmit.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 94/100`)**

---

## 1. Резюме и оценка качества

**Оценка:** **A — 94 / 100**

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Изолированная отправка события `window` |
| Dependencies & Usages | A | Только `import type` |
| Modernity vs Legacy | A | Чистый TypeScript |
| Component / Class / Hook Design | B | Небезопасное приведение типов `as HTMLDivElement` / `as HTMLElement` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Event emitter |
| SSR & Isomorphism | A | Безопасно |
| Memory Safety | A | Не хранит DOM-ссылки |
| Bugs & Edge Cases | B | При программном открытии без `#control` поле `control` в payload равно `undefined` |
| Unit Tests | A | `WindowEmit.test.ts` — `1/1` passed |
| Project Rules | A | Полное соответствие |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не потребовались (расширение `WindowEmitOptions` до `| undefined` является ломающим изменением публичного контракта).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P2] `WindowEmit.ts:52-53` — `as HTMLDivElement` / `as HTMLElement` скрывают возможный `undefined`
- При использовании `<D1Window v-model:open="open">` без слота `#control` (или при закрытии после размонтирования) `getControl()` возвращает `undefined`, но `WindowEmitOptions` (`basicTypes.ts:63-65`) объявляет `element: HTMLDivElement` и `control: HTMLElement` как обязательные. Рекомендуется опционализировать поля в рамках согласованного обновления контракта.

## Повторный регресс 2026-12-23

Исправлено: `element` и `control` необязательные, приведения `as` убраны.
