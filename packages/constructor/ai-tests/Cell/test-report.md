# Отчёт визуального тестирования: `Cell` (`D1Cell`)

## 1. Итог

- **Цель:** [Cell](../../src/constructors/Cell) → [D1Cell](../../../d1/src/components/Ui/Cell), стенд `http://127.0.0.1:4173/component-cell` ([DemoCellPage.vue](../../../demo/src/pages/components/DemoCellPage.vue)).
- **Дата и ревизия:** 25.12.2026 (UTC+7), после правок код-ревью и пересборки `@dxtmisha/constructor` + `@dxtmisha/d1`.
- **Окружение:** macOS; Playwright `Chromium` (`channel: 'chrome'`), `Firefox` (`firefox-1589`), `WebKit` (`webkit-2413`); вьюпорты `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`; Light / Dark (`html.d1-dark`), LTR / RTL (`dir="rtl"`), `forced-colors: active`, `prefers-reduced-motion: reduce`; `axe-core` (WCAG 2.2 AA).
- **Результат:** **✅ 14 / ⚠️ 0 / ❌ 0** — по 14 кейсам матрицы на трёх браузерных движках (в журнале прогона записано `39/39`, то есть 13 сценариев × 3 движка).
- **Примечание об iOS Simulator:** проверка в **iOS Simulator** не выполнялась, так как утилита `xcrun simctl` недоступна в текущей среде. Также не запускался Storybook.

## 2. Матрица прогона

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Варианты, отступы, разделители, иконки и состояния (Light/LTR, `1440×900`) | ✅ | `83` ячейки, переполнение `false`. `divider` (`1px` между смежными ячейками), `dividerLabel="always"` (`1px` у `__context`), `iconTop` (`align-self: start`), `padding` (`sm` `8/12`, `md` `12/16`, `lg` `16/20`, `ySm` `8/16`, `yMd` `12/16`, `yLg` `16/16`, `none` `8/16`, `paddingByIndent=false` `0/0`), `D1Skeleton` (`d1-skeleton__textVariant`) и `D1Progress` (`.d1-cell__loading`) корректны на всех 3 движках. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900-light.png) |
| `TC-VIS-002` | Тёмная тема (`html.d1-dark`) | ✅ | `Selected State` меняет фон и цвет текста (`rgba(248, 250, 252, 0.8)`) во всех 3 движках, текст читаем. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) |
| `TC-VIS-003` | RTL-направление (`dir="rtl"`) | ✅ | `direction: rtl`, `iconLeft: 1320px`, `trailingRight: 111.7–120px`, `overflowRtl: false` во всех 3 движках. | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-1440x900-rtl.png) |

### INT — Интерактивность и состояния

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Клик, `Enter`, `Space`, fallback `index` и `expose` | ✅ | Клик, `Enter` и `Space` дают `clickLite` с `{"type":"click","value":"my-cell-value","detail":{"category":"demo","step":1}}`; `Index Fallback Cell` даёт `"value":7`; `getValue()`, `getDetail()` и `Switch Value & Detail` возвращают обновлённые значения во всех 3 движках. | — |
| `TC-INT-002` | Блокировка событий в `disabled`, `readonly`, `loading` | ✅ | `Blocked Click Count: 0` после клика, `Enter` и `Space`; `cursor: default` во всех 3 движках. | — |
| `TC-INT-003` | Роутер `to` без перезагрузки и блок недоступных ссылок | ✅ | `Blocked Disabled/Readonly/Loading Link` не имеют `href` и не уходят со страницы; `Cell with Router Object` переходит на `/` с `stayedSameDoc: true` во всех 3 движках. | — |
| `TC-INT-004` | Управляемые состояния (`Selected`, `Loading`, `Skeleton`, `iconTurn`) | ✅ | `Icon Turn Toggle` переключает `d1-icon--turn`; управляемая ячейка получает `d1-cell--selected`, `aria-current="true"`, `aria-disabled="true"` и `.d1-cell__loading` во всех 3 движках. | — |
| `TC-INT-005` | Монтирование (`Toggle Mount`) и потребители (`Surface`, `Accordion`) | ✅ | `Mounted Cell`: `1 -> 0 -> 1` во всех 3 движках. В Chromium `D1Surface` рендерит `49` ячеек, `D1Accordion` — `52` ячейки. | — |

### BND — Граничные случаи и безопасность

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | `""`, `"   "`, `0`, `-42`, `3.14`, Unicode, XSS, узкий контейнер `220px` | ✅ | `0`, `-42`, `3.14`, `Tiếng Việt / Кириллица / 🚀 & <>` отрендерены; XSS-теги экранированы (`<img>`/`<script>` = `0`); в `220px` `narrowScrollOverflow: false`, `narrowFitsParent: true`, `narrowLabelFits: true` во всех 3 движках. | ![TC-BND-001](./screenshots/TC-BND-001-chromium-boundaries.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Ширины `1440`, `1024`, `768`, `375`, `320` и `dividerLabel` | ✅ | `overflow: false` на всех 5 ширинах во всех 3 движках (`scrollW === clientW`). `Divider Label adaptiveSm`/`adaptiveMd`: `0px` на `1440`/`1024`/`768` и `1px` на `375`/`320`. | ![TC-RSP-375](./screenshots/TC-RSP-chromium-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Семантика, ARIA и `axe-core` (WCAG 2.2 AA) | ✅ | Недоступные ссылки имеют `role="link"`, `aria-disabled="true"`, `href: null`; `Selected Role Option` имеет `aria-selected="true"`; `Selected State` — `aria-current="true"`; `labelId`/`descriptionId` связаны через `aria-describedby`. В `axe-core` `0` нарушений у компонента (только штатный низкий контраст `disabled`-текста по WCAG 1.4.3 и пустой `<title>` оболочки демо). | — |
| `TC-A11Y-002` | Видимый фокус `:focus-visible` | ✅ | `outline: 4px solid rgba(30, 64, 175, 0.72)` в Chromium, WebKit и Firefox (при переходе по `Tab`). | — |
| `TC-A11Y-003` | `forced-colors: active` и `prefers-reduced-motion: reduce` | ✅ | `Selected State` — `outline: solid`, `Focus State` — `outline: dashed` во всех 3 движках. | ![TC-A11Y-003](./screenshots/TC-A11Y-003-chromium-forced-colors.png) |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Консоль, ошибки страницы и сеть | ✅ | `0` ошибок консоли, `0` `pageerror`, `0` упавших HTTP-запросов в Chromium, Firefox и WebKit (1 предупреждение Firefox о Quirks Mode относится к оболочке `packages/demo/index.html` без `<!DOCTYPE html>`, не к `Cell`). | — |

## 3. Инженерный и UX-аудит

- В процессе проверки выявлен и исправлен в `Cell.ts` дефект доступности: недоступные ссылки (`to`/`href` с `disabled`/`readonly`/`loading`) после удаления `href` получали неявную роль `generic` при наличии `aria-disabled="true"`; теперь им выставляется `role="link"`.
- В `DemoCellPage.vue` приведены к требованиям WAI-ARIA родительские контейнеры (`role="list"`, `role="menu"`, `role="listbox"`), добавлены примеры `Blocked Disabled Link`, `Blocked Loading Link` и `Selected Role Option`.
- Все стили `tag="button"` приведены к единому виду с `div`/`section`/`a` (сброшены фон, отступы, рамка, шрифт, выравнивание и `appearance`, добавлена `width: 100%` через `&:where(button)` без повышения специфичности).
- Core Web Vitals и скринридер не измерялись; iOS Simulator недоступен (`xcrun simctl` отсутствует).

## 4. Журнал дефектов и регрессий

Активных дефектов нет (`0`).

### Закрыто в текущем прогоне (25.12.2026)

| Кейс | Приоритет | Описание | Исправление | Повторная проверка |
| --- | :---: | --- | --- | --- |
| `TC-A11Y-001` | P1 | У недоступной ссылки (`href`/`to` + `disabled`/`readonly`/`loading`) отсутствовал `role="link"` при снятом `href` и наличии `aria-disabled="true"` | `Cell.ts:get role()` | Chromium, Firefox, WebKit, `Cell.aria.test.ts` |
| `TC-A11Y-001` | Fixture | Примеры `listitem`/`menuitem`/`option` и `aria-labelledby` в демо нарушали правила `axe-core` (`aria-required-parent`, `label-content-name-mismatch`) | `DemoCellPage.vue` | Chromium `axe-core` (`0` нарушений `Cell`) |
| `TC-VIS-001` / `TC-RSP-001` | P3 | При `tag="button"` сохранялись стандартный фон `<button>`, шрифт UA, выравнивание по центру, отступы UA и ширина по содержимому вне flex-колонки | `Cell/style.scss` (`background-color: transparent`, `border-width: 0`, `box-sizing: border-box`, `&:where(button)`) | Chromium, Firefox, WebKit (`diffs: {}`, `blockRectW: 500`, `selectedBg: rgba(30, 58, 138, 0.08)`) |

### Итоговый регресс-прогон (25.12.2026)

- Повторно проверены все 13 сценариев на Chromium, Firefox и WebKit (`39/39` ✅): `buttonDiffs: {}`, `blockRectW: 500`, `blockPadding: 0px / 0px`, `buttonSelectedBg: rgba(30, 58, 138, 0.08)`, `divAlwaysBorder: 1px solid rgba(30, 41, 59, 0.16)`, `rtl.buttonTextAlign: start`, `tabFocus: 4px solid rgba(30, 64, 175, 0.72)`, `blockedCount: 0`, `stayedSameDoc: true`, `boundariesOk: true`, `overflow: false` (`1440`/`1024`/`768`/`375`/`320`), `0` ошибок консоли и сети, `axe-core` — `0` нарушений у `Cell`.
- Потребители: `D1Surface` (`49` ячеек), `D1Accordion` (`52` ячейки).
- `properties.json` (`border-color: "{??borderColor}"`) валиден (`JSON.parse` OK); генераторы (`npm run constructor` / `npm run ui`) не запускались автоматически.
