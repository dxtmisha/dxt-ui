# Код-ревью: `WindowDesign.tsx`

- **Файл:** `packages/constructor/src/constructors/Window/WindowDesign.tsx`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 96/100`, P1 исправлен)**

---

## 1. Резюме и оценка качества

**Оценка:** `78 → 96` (**A**) *(ARIA-атрибуты именования вынесены на `renderMain()`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистая декомпозиция `renderMain`, `renderBody`, `renderBodyClose`, `renderBodyGroup`, `renderBodyContext` |
| Dependencies & Usages | A | Корректные вызовы `callInstance` для `image`, `scrollbar`, `staticMode` |
| Modernity vs Legacy | A | `mergeProps`, `AriaStaticInclude.label`, `TextInclude` для кнопки закрытия |
| Component / Class / Hook Design | B | Пустой `initStyles()` (`WindowDesign.test.ts:115` проверяет его) |
| Security | A | Нет `v-html` / небезопасного HTML |
| Accessibility & ARIA | A | `aria-label`, `aria-labelledby`, `aria-describedby` из fallthrough attrs попадают на `renderMain()` (`role="dialog"`), а `props` сохраняют приоритет |
| SSR & Isomorphism | B | `staticMode: true` на SSR рендерится в `teleport` (`Window.ssr.test.ts:78-89`) — даёт сдвиг при гидратации после `rAF` |
| Memory Safety | A | Нет ручных подписок |
| Bugs & Edge Cases | B | Невалидный HTML-атрибут `divider` на нативном `<div>` при отсутствии `scrollbar` |
| Unit Tests | A | `WindowDesign.test.ts` — `8/8` passed *(добавлен тест маршрутизации `aria-*`)* |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок, `// :classes [!]` сохранён |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowDesign.tsx:83-99, 193-228`** | `P1` | Accessibility & ARIA
  - **Обоснование:** Добавлен `protected getSplitAttrs()`, который направляет `aria-label`, `aria-labelledby`, `aria-describedby` в `renderMain()` (до `this.item.binds`, чтобы явные пропсы имели приоритет), а все остальные атрибуты (`data-*`, `class`, `style`) оставляет на `.d1-window__body`.
  - **Результат тестов:** `WindowDesign.test.ts` — `8/8` passed; `Window.test.ts` — `13/13` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P1] `WindowDesign.tsx:83-99, 193-206` — исправлено (см. раздел 2)

### [P3] `WindowDesign.tsx:142, 150-154` — нестандартный атрибут `divider` на нативном `<div>`
- При отсутствии компонента `scrollbar` объект `binds` (включая `divider: this.props.divider`) передаётся на обычный `<div>`. Оставлено без изменений, т.к. `WindowDesign.test.ts:253` явно проверяет `'divider': true`.

### [P3] `WindowDesign.tsx:295-297` — пустая заглушка `initStyles()`
- Возвращает `{}`; оставлено из-за прямого вызова в `WindowDesign.test.ts:115`.

## Повторный регресс 2026-12-23

Исправлено: `divider` передаётся только в `scrollbar`.
