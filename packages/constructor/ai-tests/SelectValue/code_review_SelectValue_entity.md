# Code Review Entity: `SelectValue` (`src/constructors/SelectValue/`)

- **Сущность:** [packages/constructor/src/constructors/SelectValue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectValue) и обёртка [D1SelectValue.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/SelectValue/D1SelectValue.vue)
- **Пофайловые отчёты:**
  - [code_review_SelectValue.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectValue/code_review_SelectValue.ts.md) — **A (80 → 98/100)**
  - [code_review_SelectValueDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectValue/code_review_SelectValueDesign.tsx.md) — **A (78 → 98/100)**
  - [code_review_SelectValueInclude.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectValue/code_review_SelectValueInclude.ts.md) — **A (86 → 100/100)**
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых `P0`–`P3` дефектов.

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (80 → 98 / 100)**.
- **Сводка проверок (после Stage 4 регрессионного перепрогона):**
  - Vitest (`src/constructors/SelectValue`): **`5/5` файлов, `18/18` тестов, `0` предупреждений** ✅.
  - ESLint (`--fix` на всех изменённых/созданных `.ts`/`.tsx` файлах `SelectValue`): **`0` ошибок, `0` предупреждений** ✅.
  - Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) и D1-обёртка (`D1SelectValue.vue`, `properties.json`, `props.ts`, `styleToken.scss`, `index.ts`) сверены полностью; `properties.json` не менялись (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`, `needs_d1_rebuild: false`).
  - Кросс-браузерный Playwright регресс (`http://127.0.0.1:4175/component-select-value`): **`22 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`** (Chrome `159`, Firefox `162`, WebKit `27.2`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Согласованная связка `SelectValue` (оркестратор) / `SelectValueDesign` (VNode-адаптер) / `SelectValueInclude` (встраивание). |
| Dependencies & Usages | A (100) | Контракт полностью совместим с `Select` (`SelectDesign.tsx`), `Chip` и `D1SelectValue`. |
| Modernity vs Legacy | A (100) | `DesignLogicAbstract`, `mergeProps`, `getObjectNoUndefined`, `getBind`, без legacy `toBind`/`getRef`. |
| Component / Class / Hook Design | A (98) | Устранены фантомный `iconTrailing`, потеря `iconAttrs`, дубли VNode-ключей и затирание `chipAttrs`/`selectValueAttrs` значениями `undefined`. |
| Security | A (100) | Нет `v-html`/`innerHTML`, `eval`, динамических `RegExp` или небезопасных ссылок. |
| Accessibility & ARIA | A (98) | Добавлен `TextCancelPropsInclude` + `TextInclude` для `ariaLabel` на интерактивной `dynamic: true` иконке отмены (WCAG 4.1.2). |
| SSR & Isomorphism | A (100) | `SelectValue.ssr.test.ts` (`3/3`) проверяет отсутствие DOM-глобалов и изоляцию `TextInclude` через `ServerStorage` между запросами. |
| Memory Safety | A (100) | Ленивая инициализация всех зависимостей (`enabled`, `event`, `text`, `window`), без утечек. |
| Bugs & Edge Cases | A (98) | Проверены `0`, `'0'`, `'false'`, `'null'`, `NaN`, `''`, `[]`, `undefined`, объектный `iconCancel`, `disabled`/`readonly`, отсутствие `chip`. |
| Unit Tests | A (100) | Добавлен `testWarnings.ts`, расширены unit, design, integration (с обратной связью родителя), include и SSR тесты (`5/5`, `18/18`). |
| Project Rules | A (100) | Системные метки `// :* [!]` не затронуты, `z-index: 12` сохранён (`ai-memory.md` #28), ноль `any`, ноль сокращений, двуязычный TSDoc. |

## 2. Applied Immediate Fixes (`P2` — Все устранены)

1. **`props.ts:L6-L24` — `P2` (Accessibility & TSDoc):** добавлен `TextCancelPropsInclude` в `SelectValuePropsBasic` для локализуемого `ariaLabel` кнопки отмены чипа; добавлен двуязычный TSDoc для `SelectValuePropsBasic`.
2. **`SelectValue.ts` — `P2`:** подключён ленивый `TextInclude`, исправлены фантомный `iconTrailing` без `iconCancel`, вложение объектного `iconCancel`, потеря `iconAttrs`, отсутствие `ariaLabel`, тип `IconPropsBasic`, порядок геттеров и `@returns` в TSDoc.
3. **`SelectValueDesign.tsx` — `P2`:** исправлены дубли ключей VNode при отсутствии `item.index`, перезапись `chipAttrs` значениями `undefined`, потеря `iconAttrs`, расхождение отката `item.value` без `chip`, обработка `'false'`/`'null'`/`NaN`/`0` и порядок методов (`public` → `protected`).
4. **`SelectValueInclude.ts` — `P2`:** добавлен возвращаемый тип `toBinds()`, устранено затирание `selectValueAttrs.disabled` при `props.disabled === undefined`, дополнен `@returns` у `override get is()`.
5. **`__tests__/*` — `P2`:** добавлен `testWarnings.ts` и расширены все 5 тестовых наборов (родительская петля обратной связи в `SelectValue.test.ts`, изоляция `ServerStorage` в `SelectValue.ssr.test.ts`, граничные случаи и DI).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- ✅ **Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`)**:
  - `properties.json`: содержит только `#item`, `#trailing`, `~placeholder` (`_prop: false`) — соответствует правилам, изменений не требует.
  - `style.scss`: структурный миксин `@mixin mixinSelectValue`, `@use "@dxtmisha/styles/properties" as ui;`, нет raw-цветов/медиазапросов; `z-index: 12` сохранён согласно `ai-memory.md` #28.
  - `types.ts`, `basicTypes.ts`, `index.ts`: контракты чистые, без циклических зависимостей, все системные метки `// :classes [!]` не затронуты.
- ✅ **Обёртка D1 (`packages/d1/src/components/Ui/SelectValue/*`)**:
  - `D1SelectValue.vue`, `properties.json` (`main: "{d.selectValue}"`, `gap: "{sys.spacing.xs}"`, `~placeholder`), `props.ts` (`defaults.chipAttrs: { size: 'xs' }`, `defaults.iconCancel: 'close_small'`), `styleToken.scss` (`&__trailing { --d1-icon-width: var(--d1-ref-spacing-6); }`) и `index.ts` полностью согласованы с конструктором; пересобраны и подтверждены в браузере (`24×24px` WCAG 2.5.8).
- ✅ **Итог визуального регресса:**
  - `FAIL-1` (`Button.ts` nested-interactive / `aria-disabled` / двойные таб-стопы) — **подтверждён исправленным** (`0` нарушений `axe-core` внутри `D1SelectValue` в Light & Dark, стандартный `locator.click()` проходит во всех 3 движках, `3` таб-стопа на `3` чипа).
  - `FAIL-2` (`SelectValueDesign.tsx` `label: '' → item.value`) — **подтверждён исправленным** во всех 3 движках.
  - `FAIL-3` (`D1SelectValue/styleToken.scss` `24×24px` target) — **подтверждён исправленным** во всех 3 движках.
  - Неблокирующее примечание `P3` (общий файл `Button/style.scss`): отрицательный `margin-inline-start: -7.68px` у `__label ~ &__trailing` ставит край `2px` `:focus-visible` рамки вплотную к последнему символу метки чипа (`"Design"`, `"Selected Blue"`).
