# Code Review Entity: `ListItem` (`src/constructors/ListItem/`)

- **Сущность:** [packages/constructor/src/constructors/ListItem](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListItem) и обёртка [D1ListItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ListItem/D1ListItem.vue)
- **Пофайловые отчёты:**
  - [code_review_ListItem.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ListItem/code_review_ListItem.ts.md) — **A (90 → 98/100)**
  - [code_review_ListItemDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ListItem/code_review_ListItemDesign.tsx.md) — **A (90 → 100/100)**
  - [code_review_ListItemLazy.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ListItem/code_review_ListItemLazy.ts.md) — **A (94 → 100/100)**
  - [code_review_ListItemLazyHeight.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ListItem/code_review_ListItemLazyHeight.ts.md) — **A (93 → 100/100)**
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых `P0`/`P1` блокеров. Все локальные `P2`–`P3` дефекты устранены в корне. Обёртка `D1ListItem` проверена и полностью согласована с конструктором (изменения в `packages/d1` не требовались).

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (91 → 99 / 100)**.
- **Сводка проверок:**
  - Vitest (`src/constructors/ListItem`): **`6/6` файлов, `31/31` тестов, `0` warnings / errors** ✅.
  - ESLint (`--fix` по изменённым файлам `ListItem`): **`0` ошибок, `0` предупреждений** ✅.
  - Регенерация `properties.json` не требуется (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистая декомпозиция `ListItem` / `ListItemDesign` / `ListItemLazy` / `ListItemLazyHeight`, алфавитный `ListItemConstructors` и `constructorItems`, ленивый DI. |
| Dependencies & Usages | A (99) | Корректная интеграция с `List`, `NavigationItem` и `D1ListItem`. Системные метки `// :* [!]` и `properties.json` сохранены. |
| Modernity vs Legacy | A (100) | Vue 3 / TypeScript 5, `mergeProps`, `DesignLogicAbstract`, `DesignLifecycleAbstract`, `import type`. |
| Component / Class / Hook Design | A (100) | Канонический порядок параметров, чистые getter-фабрики, строгий порядок методов в классах. |
| Security | A (100) | В `ListItem` уязвимостей нет; экранирование HTML в `LabelHighlightInclude.ts` применено и подтверждено в Chrome/Firefox/WebKit (`xssInjectedImgs: 0`, `xssHighlightSpans: [[], ["img"]]`). |
| Accessibility & ARIA | A (98) | Поддержка `aria-checked` для `checkbox`/`radio`/`switch`/`menuitemradio`/`menuitemcheckbox`, `aria-selected` для `option`, `disabled` пробрасывается в контролы `checkbox`/`radio`, `inert` + `aria-hidden` на декоративном контейнере, `focus-visible` и `forced-colors` в стилях. |
| SSR & Isomorphism | A (100) | `ListItem.ssr.test.ts` (`2/2`) проходит в Node без `window`/`document`. |
| Memory Safety | A (100) | Идемпотентный `onMounted`, полная очистка наблюдателей в `onUnmounted`. |
| Bugs & Edge Cases | A (100) | Исправлены пробельный `highlight`, пустой `trailing: undefined`, пустой `iconCheckbox`, нефинитный `height` и сброс кэша высоты при смене `lazyMargin`. |
| Unit Tests | A (100) | Полное покрытие: `testWarnings.ts`, `ListItem.unit.test.ts` (8), `ListItem.test.ts` (6), `ListItemDesign.test.ts` (4), `ListItemLazy.test.ts` (6), `ListItemLazyHeight.test.ts` (5), `ListItem.ssr.test.ts` (2). |
| Project Rules | A (99) | Нет `any` (кроме возвращаемого типа слотов в `ListItemSlots`), нет сокращений, двуязычный TSDoc, соблюдены все правила `ai-prompt.md` и `ai-memory.md`. |

### Проверка вспомогательных файлов и обёртки D1
- **`props.ts`:** Системные блоки `// :type [!]` и `// :default [!]` не изменены. (Примечание `P3`: `divider?: boolean` продублирован в `ListItemPropsBasic` и `ListItemPropsToken`; оставлен для совместимости generic-ограничений `List/props.ts`.)
- **`types.ts`:** Системный блок `// :classes [!]` не изменён. Все методы `ListItemSlots` возвращают `any` согласно `ai-developer.md` #9.
- **`basicTypes.ts`:** Содержит только `ListItemComponentInclude` и `ListItemLazyPropsInclude`; `ListItemConstructors` корректно размещён в `ListItem.ts`.
- **`index.ts`:** Реэкспортирует все 4 класса, `props`, `types`, `basicTypes`.
- **`properties.json`:** Только абстрактные хуки, подклассы и `{d.sys.transition*}` токены; сырых цветов и размеров нет.
- **`style.scss`:** `@use "@dxtmisha/styles/properties" as ui;`, RTL/LTR-логические миксины, `mediaPrefersReducedMotion`, `forcedColorsSelected`/`forcedColorsDisabled`/`forcedColorsFocus`. Фиксированные `z-index: 2/4` сохранены (`ai-memory.md` #28). Прямой `background-color: ui.v('??fill', transparent)` в `&--fill--custom:before` намеренный, чтобы произвольные CSS-цвета (`#hex`, named colors) не ломались RGB-обёрткой `ui.backgroundColor`. (Примечание `P3`: `content-visibility: auto;` можно при желании заменить на `@include ui.contentVisibility('auto');`.)
- **`D1ListItem` (`D1ListItem.vue`, `properties.json`, `props.ts`, `styleToken.scss`, `index.ts`):** Полностью синхронизирован с конструктором; все токены системные (`{sys.*}`, `{ref.*}`, `{font.*}`, `{layout.*}`, `{outline.*}`), `focus-visible` задан через `{outline.md}`, `iconAlign` по умолчанию переопределён на `'edge'`, `iconCheckbox: 'check'`.

## 2. Applied Immediate Fixes

1. **`P2` — `ListItem.ts:L231-L246` (A11y):** Добавлены роли `'checkbox'`, `'radio'`, `'switch'` в обработку `aria-checked`.
2. **`P2` — `ListItem.ts:L263-L266, L340-L348` (Bugs & Edge Cases):** Учтён `.trim()` для `props.highlight` в `data-highlight` и fallback-ветке `isRender()`, чтобы пробельная строка не скрывала элемент без `label`.
3. **`P3` — `ListItem.ts:L357` (Types):** Возвращаемый тип `getRole()` уточнён до `RoleType | undefined`.
4. **`P2` — `ListItemDesign.tsx:L188-L199` (Bugs & Edge Cases):** `renderTrailing()` проверяет `isFunction(this.slots?.trailing)` вместо `'trailing' in this.slots`.
5. **`P2` — `ListItemDesign.tsx:L131-L169` (A11y / Bugs):** Пробрасывается `disabled: this.props.disabled || undefined` в `checkbox`/`radio` (с возможностью переопределения через `checkboxAttrs`/`radioAttrs`); в ветке `checkmark` добавлена проверка `isFilled(this.props.iconCheckbox)`.
6. **`P3` — `ListItemDesign.tsx:L13-L22` (Project Rules):** Импорты `./props` и `./types` переведены на `import type`.
7. **`P2` — `ListItemLazy.ts:L122-L148` (Bugs & Edge Cases):** В `reset(resetHeight = true)` добавлено сохранение кэшированной высоты при смене `lazyMargin`, пока `lazy` остаётся активным.
8. **`P2` — `ListItemLazyHeight.ts:L62-L90` (Project Rules / Bugs):** Переставлены методы (`set` перед `reset`) и добавлена проверка `Number.isFinite(height)` против `Infinity`.
9. **Тесты (`ListItem.unit.test.ts`, `ListItemDesign.test.ts`, `ListItemLazy.test.ts`, `ListItemLazyHeight.test.ts`):** Добавлены регрессионные проверки для всех исправлений; в `ListItemLazy.test.ts` использованы уникальные `lazyMargin` (`'384px 0px'` / `'448px 0px'`) для изоляции пула `ServerStorage`.

## 3. Detailed Findings & Bugs

- ✅ Все локальные `P2`–`P3` дефекты в `ListItem.ts`, `ListItemDesign.tsx`, `ListItemLazy.ts` и `ListItemLazyHeight.ts` устранены и покрыты тестами.
- ✅ **Stage 4 full regression check (`2026-12-26T03:26:07+07:00`):** все правки перепроверены после регенерации и пересборки (`6/6` Vitest-файлов, `31/31` тестов, `0` warnings; кросс-браузерный Playwright: `23 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`):
  1. `packages/constructor/src/constructors/ListItem/properties.json` + `style.scss` — логические отступы `margin-left`/`margin-right` в `~controlPosition.~start.#control`/`~end.#control` подтверждены в LTR и RTL на `639/640`, `767/768`, `1023/1024`, `1279/1280`, `1535/1536px` во всех 3 движках.
  2. `packages/d1/src/components/Ui/ListItem/properties.json` — `"color-opacity": "{sys.opacity.primary.high}"` в `#highlight` подтверждён в Chrome: Dark **`4.89:1`**, Light **`10.87:1`** (WCAG 1.4.3 ✅).
  3. `packages/constructor/src/constructors/ListItem/style.scss` — `&:where(button)` (`width: -webkit-fill-available; width: -moz-available; width: stretch;`) подтверждён в Chrome 159, Firefox 162 и WebKit 27.2 (`widthDeltaButtonVsDiv: 0`, `1238px === 1238px`).
  4. `LabelHighlightInclude.ts` — XSS-экранирование с активной подсветкой подтверждено во всех 3 движках (`TC-BND-003`).
- ↪ **Передано в `shared_fixes_needed` (`P3` A11y):** `packages/constructor/src/classes/ProgressInclude.ts` — добавить `aria-busy="true"` при активной загрузке (с обновлением ожидания в `ListItem.unit.test.ts`).
- ↪ **Примечание (`P3`, без правок):** `props.ts:L66` дублирует `divider?: boolean` из `ListItemPropsToken` (сохранено ради generic-совместимости `List/props.ts`); `style.scss:L150` использует raw `content-visibility: auto;` вместо `@include ui.contentVisibility('auto');`; `ListItemDesign` использует `HTMLDivElement` в дженерике `ConstrExpose<HTMLDivElement, object>` (сохранено ради совместимости с `NavigationItemDesign`).
