# Код-ревью: `BadgeDesign.tsx`

- **Файл:** `packages/constructor/src/constructors/Badge/BadgeDesign.tsx`
- **Пакет:** `@dxtmisha/constructor`
- **Ревизия:** `af425be36` (с внесёнными правками)
- **Дата:** 2026-12-20
- **Статус:** **Fast Track (исправлены все `P1`/`P2` в файле)** — добавлен в `packages/constructor/ai-review.md`

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **A — 97 / 100** (исходно `68` → после `P2` `72` → после исправления `P1` **`97`**)

`BadgeDesign` типизирован под `HTMLSpanElement`, использует `callInstanceArray` и ставит `this.item.binds` перед `this.getAttrs()` в `mergeProps(...)`, чтобы явный `role="status"` (или другие ARIA-атрибуты вызывающего кода) корректно переопределяли значение по умолчанию `role="img"`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Тонкий адаптер рендеринга без бизнес-логики |
| Dependencies & Usages | A | Чистый импорт `Badge`, типов и Vue-примитивов |
| Modernity vs Legacy | A | `mergeProps`, `callInstanceArray` |
| Component / Class / Hook Design | A | `HTMLSpanElement` совпадает с `h('span', ...)` |
| Security | A | Нет `innerHTML` и опасных привязок |
| Accessibility & ARIA | A | Явный `role` из `attrs` переопределяет дефолтный `role="img"` из `this.item.binds` |
| SSR & Isomorphism | A | Чистый VNode-рендеринг, 2/2 тестов в `Badge.ssr.test.ts` |
| Memory Safety | A | Нет побочных эффектов и подписок |
| Bugs & Edge Cases | A | Режим `dot` корректно отключает рендер `label`/`icon` |
| Unit Tests | A | `BadgeDesign.test.ts` (4/4) — добавлен тест переопределения `role="status"` |
| Project Rules | A | Системные метки `// :classes [!]` не нарушены, двуязычный TSDoc |

---

## 2. Применённые правки (`P1`, `P2`)

1. **`BadgeDesign.tsx:123-128` (`P2`):** `callInstance(..., [])` → `callInstanceArray(...)`.
2. **`BadgeDesign.tsx:34` (`P1`):** `HTMLDivElement` → `HTMLSpanElement`.
3. **`BadgeDesign.tsx:132-135` (`P1`):** порядок аргументов `mergeProps(this.getAttrs(), this.item.binds, ...)` изменён на `mergeProps(this.item.binds, this.getAttrs(), ...)`, чтобы пользовательские `role`/`aria-*` не перезаписывались дефолтами оркестратора.
- **Результат проверки:** `vitest` 21/21 (`Badge/__tests__`), `eslint` 0 errors, `vue-tsc --noEmit` (`constructor`, `d1`, `demo`) 0 errors.

---

## 3. Оставшиеся замечания (`P0`–`P3`)

### `P3` — Порядок `label` и `icon` в DOM vs CSS `order`
- **Файл:** `packages/constructor/src/constructors/Badge/BadgeDesign.tsx:125-126` (связь с `Button/style.scss:43,57-63`)
- **Описание:** Оставлено без изменений осознанно: селекторы `__label:has(~ &__icon)` в `Button/style.scss` завязаны на порядок `label` → `icon` в DOM.
