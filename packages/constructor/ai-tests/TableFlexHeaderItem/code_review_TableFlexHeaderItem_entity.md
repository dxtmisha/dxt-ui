# Code Review Entity: `TableFlexHeaderItem` (`src/constructors/TableFlexHeaderItem/`)

- **Сущность:** [packages/constructor/src/constructors/TableFlexHeaderItem](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlexHeaderItem) и обёртка [D1TableFlexHeaderItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/TableFlexHeaderItem/D1TableFlexHeaderItem.vue)
- **Пофайловые отчёты:**
  - [code_review_TableFlexHeaderItem.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableFlexHeaderItem/code_review_TableFlexHeaderItem.ts.md) — **A (`86 → 100 / 100`)**
  - [code_review_TableFlexHeaderItemDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/TableFlexHeaderItem/code_review_TableFlexHeaderItemDesign.tsx.md) — **A (`94 → 100 / 100`)**

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (`86 → 99 / 100`)**.
- **Сводка проверок:**
  - Vitest (`src/constructors/TableFlexHeaderItem`): **`4` файла, `21` тест пройдено, `0` предупреждений/ошибок** ✅.
  - ESLint (`--fix` на всех изменённых `.ts`/`.tsx` файлах): **`0` ошибок, `0` предупреждений** ✅.
  - Вспомогательные файлы конструктора (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`): согласованы с `TableHeaderItem` и `TableFlexItem`, все системные блоки `// :* [!]` сохранены без изменений.
  - D1-обёртка (`D1TableFlexHeaderItem.vue`, `properties.json`, `props.ts`, `styleToken.scss`, `index.ts`): контракты, значения по умолчанию и дизайн-токены полностью согласованы с конструктором, правок в `packages/d1` не потребовалось.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Минимальный и чистый слой адаптации над `TableHeaderItem` / `TableHeaderItemDesign`. |
| Dependencies & Usages | A (100) | Корректно интегрируется с `TableHeaderItemInclude`, `TableFlexItem/style.scss`, `TableHeaderItem/style.scss` и `D1TableFlexHeaderItem`. |
| Modernity vs Legacy | A (100) | Vue 3 / TypeScript 5 / `override` / `getObjectNoUndefined` / `mergeProps` (в родителе). |
| Component / Class / Hook Design | A (100) | Порядок членов и методов соответствует стандартам; ленивые `constructorItems` наследуются от `TableHeaderItem` и `TableItemAbstract`. |
| Security | A (100) | Нет `v-html`/`innerHTML`, XSS-векторов и небезопасных слияний; SSR-тест проверяет экранирование `<script>` и атрибутов. |
| Accessibility & ARIA | A (98) | `role="columnheader"` / `role="rowheader"`, `aria-selected`, `aria-disabled`, `aria-sort`; наследуемые `tooltipControlBind` (`dynamic: true`, `ariaLabel`), `chipExtra()` (`ariaLabel`, `disabled`), `24×24px` target size и `ui.forcedColorsFocus`. |
| SSR & Isomorphism | A (100) | `TableFlexHeaderItem.ssr.test.ts` (`3/3`) проходит в `node` без `window`/`document` с `ServerStorage.init`. |
| Memory Safety | A (100) | Нет глобального состояния запроса, таймеров, подписок или утечек. |
| Bugs & Edge Cases | A (100) | Исправлен пропуск `data-sticky-top` в `TableFlexHeaderItem.binds`; проверены границы `0`, `''`, `false`, `undefined`, Unicode и XSS. |
| Unit Tests | A (100) | Исправлен регрессионный тест `tooltipControlBind`, добавлено покрытие `data-sticky-top`, `data-value`, `keyItem`, `disabled`-сортировки, `ariaLabel`, `initClasses()` и `role="rowheader"` во всех 4 сьютах. |
| Project Rules | A (100) | Ноль `any` (кроме `*Slots` return type `any`), ноль сокращений, двуязычный TSDoc с `@template`, `properties.json` и `// :* [!]` не затронуты. |

## 2. Applied Immediate Fixes

1. **`TableFlexHeaderItem.ts:35-52` — `P1` (Bug / Contract Parity):** Добавлен `'data-sticky-top': this.props.stickyTop ? 'active' : undefined` в `get binds()` (паритет с `TableItemAbstract.binds` и `TableFlexItem.binds` и совместимость с `TableStickyRows`); дополнен TSDoc.
2. **`TableFlexHeaderItemDesign.tsx:14-22, 63` — `P2` (TSDoc & TypeScript Strictness):** Добавлены `@template` теги для `COMP`, `EXPOSE`, `CLASSES`, `P` и модификатор `override` для `protected initClasses()`.
3. **`__tests__/TableFlexHeaderItem.unit.test.ts` — `P2` (Test Regression & Coverage):** Исправлена падавшая проверка `tooltipControlBind` (добавлен `dynamic: true` и проверен fallback `ariaLabel`: `label: 0` → `tooltipDescription` → `tooltipLabel`); добавлены проверки `data-sticky-top`, `data-value` (`0` и строка) и `key` (`keyItem`).
4. **`__tests__/TableFlexHeaderItem.test.ts` — Tests:** В моки `MockChip` и `MockIcon` добавлены `disabled`, `ariaLabel`, `dynamic`; добавлены интеграционные проверки `data-sticky-top="active"`, `data-value`, блокировки `sort` при `props.disabled = true` и `data-dynamic="true"` на иконке подсказки.
5. **`__tests__/TableFlexHeaderItemDesign.test.ts` — Tests:** Добавлена проверка ключей `initClasses()` и отдельный тест для `scope: 'row'` (`role="rowheader"`, отсутствие нативного `scope`, наличие `data-sticky-top="active"`).
6. **`__tests__/TableFlexHeaderItem.ssr.test.ts` — Tests:** Добавлены проверки `role="rowheader"`, `data-sticky-top="active"` и `data-value` в SSR HTML.
7. **`TableFlexHeaderItem.ts` — `P2` (WAI-ARIA, 2026-12-26):** Для ячеек подвала (`isFoot: true`) `get aria()` задаёт `role="cell"` вместо `columnheader`/`rowheader`, а `isAriaSelected()` возвращает `false`. Покрыто unit- и SSR-тестами (`footAriaSort = 0`).

## 3. Detailed Findings & Bugs

1. ✅ **`P1` (`TableFlexHeaderItem.ts:44-52`)** — Пропуск `data-sticky-top` в `get binds()` исправлен; восстановлен паритет с `TableItemAbstract` и `TableFlexItem`.
2. ✅ **`P2` (`TableFlexHeaderItemDesign.tsx:14-22, 63`)** — Добавлены `@template` описания в TSDoc и модификатор `override` на `initClasses()`.
3. ✅ **`P2` (`__tests__/TableFlexHeaderItem.unit.test.ts:337`)** — Устранено падение теста (`1 failed | 19 passed → 21 passed`) из-за обновления `TableHeaderItem.tooltipControlBind` (`dynamic: true`).
4. **`P3` (Deferred / shared):**
   - Добавить ключи `textSort` / `textTooltip` в общие `packages/constructor/src/types/textTypes.ts`, `packages/constructor/src/classes/TextIncludeInstance.ts` и `packages/constructor/src/classes/TextInclude.ts` для полной локализации `aria-label` кнопок сортировки и подсказки, наследуемых от `TableHeaderItem`.
   - `style.scss` содержит `@use "@dxtmisha/styles/properties" as ui;` без прямых вызовов `ui.*` (требование шаблона конструктора; оставлено без изменений).
   - `style.scss` подключает `tableFlexItem.mixinTableFlexItemBase`, где `[role="row"]:has(> &--stickyTop)` корректно разворачивается Sass в `[role="row"]:has(> .d1-tableFlexHeaderItem--stickyTop)`; внутренние `z-index` в `TableItem/style.scss` и `TableFlexItem/style.scss` допустимы по `ai-memory.md` #28.

---

## Регрессия 2026-12-26

- В `TableFlexHeaderItem.ts` добавлены WAI-ARIA атрибуты `aria-colspan` и `aria-rowspan` (при значении `>= 2`), согласованные с `TableFlexItem` и обновлением `TableFlexHeaderItem.ssr.test.ts`.
- **Проверки:** ESLint `0`, Vitest (`TableFlexHeaderItem.unit.test.ts` `8/8`, общий прогон `47/47`, `389/389`), 3-браузерный прогон Playwright (`0` ошибок, `footAriaSort: 0`). Оценка: **`A — 99 / 100`**.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Код сущности перепроверен вместе с `Table` / `TableFlex`; новых дефектов нет.
