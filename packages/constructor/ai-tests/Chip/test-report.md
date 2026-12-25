# Отчёт визуального тестирования: `Chip` (`D1Chip`)

## 1. Итог

- **Цель:** [Chip](../../src/constructors/Chip) → [D1Chip](../../../d1/src/components/Ui/Chip), стенд `http://127.0.0.1:4173/component-chip` ([DemoChipPage.vue](../../../demo/src/pages/components/DemoChipPage.vue)).
- **Дата:** 25.12.2026 (UTC+7).
- **Окружение:** macOS; Playwright `Chromium` (`channel: 'chrome'`), `Firefox` (`firefox-1589`), `WebKit` (`webkit-2413`); вьюпорты `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`; Light / Dark (`html.d1-dark`), LTR / RTL (`dir="rtl"`), `forced-colors: active`, `prefers-reduced-motion: reduce`; `axe-core` (WCAG 2.2 AA).
- **Результат:** **✅ 14 / ⚠️ 0 / ❌ 0** (все 14 сценариев пройдены на всех 3 браузерных движках).
- **Примечание об iOS Simulator:** проверка в **iOS Simulator** не выполнялась (`xcrun simctl` недоступен в текущей среде). Storybook не запускался.

## 2. Матрица прогона

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Варианты, размеры, палитры, состояния (Light/LTR, `1440×900`) | ✅ | `117` чипов, `docOverflow: false`. Размеры: `XS 24px`, `SM 32px`, `MD 40px`, `LG 48px`; палитры: `25` (`24` + `Inverse`); выравнивание `left`/`center`/`right` корректно. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900-light.png) |
| `TC-VIS-002` | Тёмная тема (`html.d1-dark`, `fullPage`) | ✅ | Все палитры, `selected`, `assistive`, `disabled`, `loading`, а также `tag="button"` (`Native Button Tag`, `Submit Chip`) и `tag="a"` (`Anchor Link`, `Router Link`) наследуют `rgba(248, 250, 252, 0.8)` (и `rgba(2, 6, 23, 0.8)` в светлой теме) во всех 3 движках. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) |
| `TC-VIS-003` | RTL-направление (`dir="rtl"`) | ✅ | Иконки, `iconDir` и `trailingDirOnly` зеркалируются, `rtlOverflow: false` во всех 3 движках. | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-1440x900-rtl.png) |

### INT — Интерактивность и состояния

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переключение `selected` по клику | ✅ | `beforeSelect: false -> afterSelect: true` во всех 3 движках. | — |
| `TC-INT-002` | `click`, `Enter`, `Space`, `value: 0`, `index`, `expose` | ✅ | `click`/`Enter`/`Space` дают `{"type":"click","value":"chip-value","detail":{"source":"chip","step":1}}`; `zeroPayload`: `"value":0`; `indexPayload`: `"value":9`; `getValue()`/`getDetail()`/`Switch Value & Detail` работают. | — |
| `TC-INT-003` | Блокировка событий в `disabled`/`readonly`/`loading` | ✅ | `blockedCount: "0"`, `cursor: default`, `aria-disabled="true"`, `loadingHasClass: true`. | — |
| `TC-INT-004` | Управляемые переключатели состояний | ✅ | После снятия `Skeleton` и переключения: `selected: true`, `assistive: true`, `roundedFull: true`. | — |
| `TC-INT-005` | Формы и роутер `to` без перезагрузки | ✅ | `Form submitted` / `Form reset`; `Router Link (Object)` переходит на `/` с `stayedSameDoc: true`. | — |
| `TC-INT-006` | `Toggle Mount` и потребитель `ChipGroup` | ✅ | `Mounted Chip`: `0` -> `1`. `D1ChipGroup` рендерит `62` элемента `.d1-chip`. | — |

### BND — Граничные случаи и безопасность

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | `""`, `"   "`, `0`, `-42`, `3.14`, Unicode, XSS, `180px` | ✅ | `zeroValueAttr: "0"`, `unicodeExists: true`, `xssEscaped: true` (`0` инъекций), `narrowFits: true` во всех 3 движках. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Ширины `1440`, `1024`, `768`, `375`, `320` | ✅ | `overflow: false` на всех 5 ширинах во всех 3 движках. | ![TC-RSP-375](./screenshots/TC-RSP-chromium-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Роли, `aria-disabled`, `labelId`, `axe-core` | ✅ | После правки `Button/style.scss` и `DemoChipPage.vue` в `axe-core` `0` нарушений на `Chip` **в обеих темах (Light и Dark)** (только `document-title` у `packages/demo/index.html`). | — |
| `TC-A11Y-002` | Фокус `:focus-visible` по `Tab` и `forced-colors` | ✅ | `4px solid rgba(30, 64, 175, 0.72)` во всех 3 движках; в `forced-colors` `selected` имеет `outline-style: solid`. | ![TC-A11Y-003](./screenshots/TC-A11Y-003-chromium-forced-colors.png) |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат (Chromium / Firefox / WebKit) | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Консоль, `pageerror` и HTTP-запросы | ✅ | `0` ошибок консоли, `0` `pageerror`, `0` упавших запросов (1 предупреждение Firefox о Quirks Mode относится к `packages/demo/index.html`). | — |

## 3. Инженерный и UX-аудит

- В исходном коде `Chip` дефектов не обнаружено.
- В демо-стенде исправлены 2 замечания `axe-core`: добавлен `aria-label` на сворачиваемые в иконку `container="full*"` чипы и убран конфликтующий `aria-label` на `Labeled Slot Chip`.
- `D1Skeleton` на светлом фоне имеет низкую контрастность (общий токен `Skeleton`, аналогично `Button`).
- Core Web Vitals и скринридер не измерялись; iOS Simulator недоступен (`xcrun simctl` отсутствует).

## 4. Журнал дефектов и регрессий

Активных дефектов нет (`0`).

### Закрыто (25.12.2026)

| Кейс | Приоритет | Описание | Исправление | Повторная проверка |
| --- | :---: | --- | --- | --- |
| `TC-VIS-001` / `TC-VIS-002` / `TC-A11Y-001` | P1 | У `D1Chip` с `tag="button"` (`Native Button Tag`, `Submit Chip`) и `tag="a"` (`Anchor Link`, `Router Link`) применялись цвета браузера (`#000000` и `#0000ee`), нечитаемые в тёмной теме | `Button/style.scss`: `color: inherit;` и `&:where(button) { font: inherit; letter-spacing: inherit; appearance: none; }` | Chromium, Firefox, WebKit (Light + Dark parity, `fullPage` dark screenshot, `axe-core` Light + Dark = `0` нарушений `Chip`, `D1Button` smoke check `138` кнопок) |
