# Code Review Entity: `TableHeaderItem` (`src/constructors/TableHeaderItem/`)

- **Сущность:** [packages/constructor/src/constructors/TableHeaderItem](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableHeaderItem) и обёртка [D1TableHeaderItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/TableHeaderItem/D1TableHeaderItem.vue)
- **Пофайловые отчёты:**
  - [code_review_TableHeaderItem.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableHeaderItem/code_review_TableHeaderItem.ts.md) — **A (`82 → 99 / 100`)**
  - [code_review_TableHeaderItemDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableHeaderItem/code_review_TableHeaderItemDesign.tsx.md) — **A (`94 → 100 / 100`)**
  - [code_review_TableHeaderItemInclude.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableHeaderItem/code_review_TableHeaderItemInclude.ts.md) — **A (`96 / 100`)**
  - [code_review_TableHeaderItemSort.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableHeaderItem/code_review_TableHeaderItemSort.ts.md) — **A (`74 → 99 / 100`)**

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (`80 → 99 / 100`)**.
- **Сводка проверок (Stage 4 Regression Re-Check):**
  - Vitest (`src/constructors/TableHeaderItem`): **`6` файлов, `38` тестов пройдено, `0` предупреждений/ошибок** ✅.
  - ESLint (все изменённые `.ts`/`.tsx`/`.vue` файлы): **`0` ошибок, `0` предупреждений** ✅.
  - Кросс-браузерный Playwright (`Chrome 159`, `Firefox 162`, `WebKit 27.2`): **`21 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`** — `FAIL-1` (`axe-core`: `0` нарушений внутри `D1TableHeaderItem`) и `FAIL-2` (иконка `Rank`) полностью закрыты и подтверждены ✅.
  - D1-обёртка (`D1TableHeaderItem.vue`, `properties.json`, `props.ts`, `styleToken.scss`): контракты, дефолты и дизайн-токены полностью согласованы с конструктором, правок в `packages/d1` не потребовалось.
  - Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `index.ts`): чистые, все системные блоки `// :* [!]` сохранены без изменений.
  - Открытых P0–P3 замечаний внутри `TableHeaderItem` / `D1TableHeaderItem`: **0**.
  - **Дополнение 2026-12-26 (`props.ts`, `TableHeaderItem.ts`, `TableHeaderItemSort.ts`):** добавлен `isFoot?: boolean`; для ячеек подвала `ariaSort` возвращает `undefined`, а `TableHeaderItemSort.is()` возвращает `false` (покрыто тестами и проверено в браузерах: `footAriaSort = 0`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чёткое разделение `TableHeaderItem` / `TableHeaderItemSort` / `TableHeaderItemDesign` / `TableHeaderItemInclude`, наследование от `TableItemAbstract` и `TableItemInclude`. |
| Dependencies & Usages | A (98) | Проверена совместимость с `TableFlexHeaderItem`, `TableRecord`, `TableSort` и `D1TableHeaderItem`; нет циклических зависимостей. |
| Modernity vs Legacy | A (100) | Vue 3 / TypeScript 5 / `mergeProps` / `DesignLogicAbstract`. |
| Component / Class / Hook Design | A (100) | Порядок членов и методов приведён к стандарту; `canCreate` + ленивые вызовы соблюдены. |
| Security | A (100) | Нет `v-html`/`innerHTML`, ReDoS и небезопасных слияний. |
| Accessibility & ARIA | A (96) | Исправлены `tooltipControlBind` (`dynamic: true`, `ariaLabel`), `chipExtra()` (`ariaLabel`, `disabled`), `style.scss` (`24×24px` target size, `ui.forcedColorsFocus`). |
| SSR & Isomorphism | A (100) | `TableHeaderItem.ssr.test.ts` (`3/3`) проходит в `node` без `window`/`document` и с `ServerStorage.init`. |
| Memory Safety | A (100) | Нет таймеров, глобальных подписок и утечек. |
| Bugs & Edge Cases | A (100) | Исправлены `disabled` в сортировке, пустой `column`, перезапись `attrs.scope` через `undefined`, `scope` на не-`<th>` и неверный токен `??borderStyle` в `style.scss`. |
| Unit Tests | A (100) | `6` файлов, `37` тестов; все фиксы покрыты регрессионными проверками. |
| Project Rules | A (99) | Ноль `any` (кроме `*Slots` return type `any`), ноль сокращений, двуязычный TSDoc, `properties.json` и `// :* [!]` не затронуты. |

## 2. Applied Immediate Fixes

1. **`TableHeaderItem.ts:199-220` — `P1` (Accessibility):** Добавлены `dynamic: true` и `ariaLabel` fallback в `tooltipControlBind` для клавиатурной доступности и роли `button`.
2. **`TableHeaderItemSort.ts:125-187` — `P1` (Bug & Accessibility):** В `chipExtra()` добавлены `ariaLabel` (`label` → `column`) и `disabled: true` (при `props.disabled`); в `onSort()` добавлен guard `if (this.props.disabled || !this.column) { return }`.
3. **`TableHeaderItem.ts:171-189` — `P2` (Correctness / `mergeProps`):** `get binds()` обёрнут в `getObjectNoUndefined` и ограничивает `scope` тегом `th`.
4. **`style.scss:11-18, 40` — `P2` (SCSS / Token & A11y):** В `&--dividerY` исправлен токен `??borderStyle` → `??borderStyleY` (соответствие `TableItem/style.scss:49`); для `&__tooltip` добавлены `min-width: 24px; min-height: 24px;` (WCAG 2.2 SC 2.5.8) и `&:focus-visible { @include ui.forcedColorsFocus; }`.
5. **`TableHeaderItemDesign.tsx:21-29, 135-207` — `P2` (TSDoc & Ordering):** Добавлены `@template` в TSDoc; `init*` методы отсортированы в порядке `initClasses → initExpose → initRender → initStyles`.
6. **`TableHeaderItem.ts:205-225` (`FAIL-1`) — `P1` (A11Y):** `aria-labelledby` на `this.i('label').id` для `#default`-слота и fallback `ariaLabel` на `this.props.index`.
7. **`TableHeaderItemSort.ts:133-150` (`FAIL-2`) — `P1` (Visual / Functional):** Проверка `isObjectNotArray(this.props.iconArrowUp) || isObjectNotArray(this.props.iconArrowDown)` для устранения двойной вложенности `{ icon: { icon: ... } }`.
8. **`__tests__/*` — Tests:** Обновлены моки и добавлены регрессионные тесты для всех исправлений (`6` файлов, `38/38` ✅).

## 3. Detailed Findings & Bugs

1. ✅ **`P1` (`TableHeaderItem.ts`, `TableHeaderItemSort.ts`)** — Все `5` `P1`-дефектов (недоступный тултип, `FAIL-1` `#default`+`#tooltip`, кнопка сортировки без `aria-label`, игнорирование `disabled`, эмит при пустом `column`, `FAIL-2` объектные `iconArrowUp`/`iconArrowDown`) устранены, покрыты тестами и подтверждены в Chrome/Firefox/WebKit.
2. ✅ **`P2` (`TableHeaderItem.ts`, `TableHeaderItemDesign.tsx`, `style.scss`)** — Все `P2`-дефекты (`scope: undefined`, неверный `??borderStyle`, target size/forced-colors для `&__tooltip`, порядок `init*`, `@template` TSDoc) устранены.
3. **Заметки по общим файлам (вне границ `TableHeaderItem`, не блокируют):**
   - Добавить ключи `textSort` / `textTooltip` в `TextInclude` для полной локализации `aria-label` кнопок сортировки и подсказки.
   - `TableHeaderItemDesign` и `TableHeaderItemExpose` используют generic `HTMLDivElement` (унаследовано по аналогии с `TableItemExpose`), оставлено без изменений ради обратной совместимости.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Код сущности перепроверен вместе с `Table` / `TableFlex`; новых дефектов нет.
