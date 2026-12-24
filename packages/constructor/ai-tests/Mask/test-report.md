# Отчёт о визуальном и функциональном тестировании (полный регресс): `Mask` (`D1Mask`)

## 1. Исполнительное резюме

- **Цель**: `D1Mask` (`packages/d1/src/components/Ui/Mask/D1Mask.vue`) на конструкторе `Mask` (`packages/constructor/src/constructors/Mask/`)
- **URL**: `http://localhost:3000/component-mask` (`@dxtmisha/demo`, [DemoMaskPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoMaskPage.vue))
- **Ревизия**: локальная ветка `main` после закрытия обоих замороженных `P1` ([`MaskFormat.ts:215-217`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskFormat.ts#L215-L217) `fraction === 0` без `.0`, [`MaskValidation.ts:38-97`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskValidation.ts#L38-L97) `isFull: false` в ошибочных ветках), обновления `DemoMaskPage.vue` (добавлены `Input type=currency VND` и `Input type=date v-model`) и пересборки (`@dxtmisha/media`, `@dxtmisha/functional-basic`, `@dxtmisha/functional`, `@dxtmisha/constructor`, `@dxtmisha/d1`)
- **Дата прогона**: 2026-12-24 (+07:00)
- **Окружение**:
  - Встроенный браузер (`webview_browser`, Chromium-движок, `1440×900`, `375×812`, Light / Dark `.d1-dark`, LTR / RTL)
  - Puppeteer Chromium `Chrome/160.0.8195.19` (`1440×900`, `768×1024`, `375×812`, `320×568`, CDP `Input.imeSetComposition` / `Input.insertText`, эмуляция `forced-colors: active`)
  - Puppeteer Firefox `firefox/161.0` (`Gecko`, `1440×900`, `0` ошибок)
  - Playwright `1.66.1` **WebKit (`webkit-2413`)** (`1440×900` desktop и `375×812` mobile touch `hasTouch: true, isMobile: true, deviceScaleFactor: 3`)
  - Xcode **iOS Simulator `iPhone 18 Pro` (`iOS 27.3`, Mobile Safari / WebKit)** (`xcrun simctl`)
  - Бэкенд-моки: N/A; авторизация: N/A.
- **Ограничения и непроверенные окружения**:
  - Нативный `/usr/bin/safaridriver` вернул таймаут `session not created` при подключении к экземпляру Safari (`sudo safaridriver --enable` не выполнялся); движок WebKit интерактивно проверен через Playwright `webkit-2413`, а визуальный рендер Mobile Safari — на `iPhone 18 Pro` (`iOS 27.3`).
  - Скринридер `VoiceOver` в данном прогоне не запускался.
- **Итог прогона** (17 сценариев / групп матрицы из [test-cases.md](./test-cases.md)): **`16 ✅ / 1 ⚠️ / 0 ❌`** (`0` консольных ошибок, `0` предупреждений гидратации Vue и `0` упавших сетевых запросов во всех проверенных браузерах).

## 2. Матрица базовых проверок

### VIS — Визуальный рендер и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Desktop `1440×900`, Light, LTR (17 секций, 89 `.d1-mask`), атрибуты `<input>` | ✅ | `89` `.d1-mask` (в `webview_browser`, Chromium, Firefox `161.0` и WebKit), `0` элементов с нулевыми размерами, `0` переполнений. Видимые `<input type="text">` (`89`) не имеют `name` (`0`), скрытые `<input type="hidden">` (`5`: `phone-empty`, `phone-filled`, `rubber-field`, `account-code`, `external-account`) все с `name` и `!disabled`. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900-light.png) |
| `TC-VIS-002` | Тёмная тема (`.d1-dark`), `1440×900` | ✅ | Переключено в Dark mode (`html.d1-dark`); плейсхолдеры, значения, фокус-рамка, `--error`, `disabled` и `readonly` контрастны и читаемы; возвращено в Light. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) |
| `TC-VIS-003` & `TC-RSP-002` | RTL (`dir="rtl"`) при `1440×900` (Chromium, Firefox `161.0`, WebKit) | ✅ | При `Direction: RTL` (`html[dir="rtl"]`) `Phone mask with value` сохраняет `d1-mask--dir--ltr`, `+7 (900) 123-45-67` и монотонно неубывающие X-координаты символов (`strictlyIncreasingX: true`, `rtlMonotonic: true`). | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-1440x900-rtl.png) |
| `TC-VIS-004` | `Minimal Smoke Reference`, `Interactive Combinations Playground`, комбинированные карточки и `align × dir × visiblePartly` / `outlineNone` | ✅ | В Playground при `type:text` переключение локали `en-US → ru-RU → th-TH` сохраняет `'123-4'` без переформатирования (`mixTextAfterLocaleSwitch: "123-4"`). | ![TC-VIS-004](./screenshots/TC-VIS-001-chromium-1440x900-light.png) |

### INT — Функциональное поведение и реальный ввод

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Телефон, Cut (`Meta+x` / `!altKey`), Paste (`extra()`), `Backspace`/`Delete`, `groupSave` ON/OFF | ✅ | `Empty phone`: `'9991234567'` → `'+7 (999) 123-45-67'`, `Meta+Alt+x` не вырезает (`+7 (999) 123-45-67`), `Meta+x` на `13..15` → `'+7 (999) 123-67-'`, вставка `'ab90012cd34567'` → `'+7 (900) 123-45-67'`; `Group save enabled` при `Backspace` сохраняет группу (`'13-456'`), `disabled` сдвигает (`'134-56'`). | — |
| `TC-INT-002` | `number-format`: очистка, ведущие `'-'`, `'.'`, `'2'`, `'3'`, частичное выделение `'-5'` и `-42` | ✅ | Выделение всё + `Backspace` + `'-'` + `'.23'` → `'-0.23'`, ввод `'5'` → `'-5.23'`, замена частичного выделения `'-5'` на `'7'` → `'7.23'` и `numberValue: 7.23`. | ![TC-INT-002](./screenshots/TC-INT-002-chromium-number-negative.png) |
| `TC-INT-003` | Смена локали на пустом `number-format` (`Empty Number ru-RU`) | ✅ | До переключения `'0.00'` без `d1-mask--value`; после клика `Empty Number ru-RU` → `'0,00'` (класс `d1-mask--value` отсутствует); ввод `'5'` → `'5,00'` с появлением `d1-mask--value` (проверено в Chromium и `webview_browser`). | — |
| `TC-INT-004` & `TC-INT-005` | `dynamicMask`, `multi-pattern`, `date`: `02302023` error и `02292024` valid | ✅ | `Dynamic mask` (`**-**-**`) → `'12-34-56'`; `Multi-pattern` (`+ '78'`) → `'1234-5678'`; `Interactive date mask` для `'02302023'` ставит `2` `--error` и сбрасывает `dateValue`, для `'02292024'` даёт `dateValue: 2024-02-29`. | — |
| `TC-INT-006` | `rubber` (`*-n-n`), `Global check`, `Combined rules` (`isFull: false`) | ✅ | `Rubber transition` (`'12-ab'`) → `rubberRepeatedValue: 12-a-b`; `Global check` (`'1234'`) → `0` `--error`; в `Combined rules` ввод `'012'` стабильно выводит `combinedStatus: Invalid / full=false` и пустой `combinedSafe` в Chromium, Firefox `161.0`, WebKit и `webview_browser`. | — |
| `TC-INT-007` | `readonly`, `Exposed API` (`toFocus`), `Lifecycle` (mount/unmount) | ✅ | `Readonly` блокирует набор и `Backspace` (`'654-321'`); `Focus Mask` переводит фокус (`focusedMatch: "Exposed API mask"`); `Unmount Mask` / `Mount Mask` (`1 → 0 → 1`) без ошибок. | ![TC-INT-007](./screenshots/TC-INT-007-chromium-exposed-events.png) |
| `TC-INT-008` | ISO 4217 (`VND`, `JPY` без `.0`) и не-латинские `EGP ar-EG` | ✅ | `Currency VND 0 decimals` + `'5'` → `'1.500.005 ₫'`, `VND: 1500005` (без `.0`, в Firefox `'1500500'`, в WebKit `'1505000'`); `Currency JPY 0 decimals` + `'0'` → `'￥15,000'` (`U+FFE5`) и `JPY: 15000` (без `.0`; в WebKit `'￥10,500'` / `'10500'`); `EGP ar-EG` в WebKit `'‏98٫76 ج.م.‏'`. | — |
| `TC-INT-009` | Короткие `GeoDate` (`day-month` → `month` + `Backspace` x2 → `'07'`) | ✅ | Переключение `day-month` → `month` + 2× `Backspace` с конца чисто сбрасывает маску до `'mm'`, последующий ввод `'07'` даёт `'07'` и `shortDateValue: 07`. | ![TC-INT-009](./screenshots/TC-INT-009-chromium-short-geodate-pass.png) |
| `TC-INT-010` | `D1Input + MaskInclude` (`EUR`, `VND v-model`, `Date invalid keeps input`) и внешняя `<form>` | ✅ | `EUR` очистка + `'275.85'` → `inputMaskObject: 275.85`; `Input type=currency VND 0 decimals` + `'5'` → `'1.500.005 ₫'`, `inputCurrencyVnd: 1500005` (без `.0`); `Input type=date en-US` при замене `'28'` → `'30'` сохраняет `'02/30/2023'` в поле, ставит `2` `--error`, сбрасывает `inputDate`, а при `'27'` восстанавливает `'2023-02-27'` (`0` `--error`) — во всех 3 движках и `webview_browser`; `Submit External Form` → `{"external-account":"777-888"}`. | ![TC-INT-010a](./screenshots/TC-INT-010-chromium-maskinclude-pass.png) ![TC-INT-010b](./screenshots/TC-INT-010-chromium-extform-pass.png) |
| `TC-INT-011` | Контракт `Events`: арность, `skipChange`, `lastValueEvent`, `reset` | ✅ | Выделение префикса `+7 (` (`0..3`) + `Backspace`/`Delete` даёт `prefixEventCounts: input=0, change=0`; отклонённый `'a'` + `blur` → `eventCounts: input=0, change=0, reset=0`; ввод `'1234'` + `blur` → `lastValueEvent: change:InputEvent(type=beforeinput)`, `input=1, change=1`. | ![TC-INT-011](./screenshots/TC-INT-011-chromium-events-expanded.png) |

### BND — Границы, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Empty, Unicode суррогатные пары, XSS и узкий `240px` | ✅ | XSS `<img src=x onerror=alert(1)>` выводится как буквальный текст (`injectedImgs: 0`); `Unicode mask` после `Backspace` даёт `'Học tiếng Việt / Привет 🚀🔥'` (`hasReplacement: false`). | ![TC-BND-001](./screenshots/TC-BND-001-chromium-boundaries.png) |
| `TC-BND-002` | Chromium CDP IME, Firefox `161.0`, WebKit `webkit-2413` (`1440×900` и touch `375×812`) и `iOS Simulator` (`iOS 27.3`) | ⚠️ | **Chromium CDP:** `imeSetComposition('900')` + `insertText('9001234')` → `'+7 (900) 123-4'`, Unicode `'🚀🔥'`. **Firefox `161.0`:** `89` масок, `'￥1,500'`, `'VND'`, `Invalid / full=false`, `'02/30/2023'`, RTL `rtlMonotonic: true`. **WebKit `webkit-2413`:** desktop + touch `375×812` (`tap` + `'+7 (911) 222-33-44'`, `scrollWidth: 375`). **iOS Simulator (`iPhone 18 Pro`, `iOS 27.3`):** чистый рендер Mobile Safari подтверждён скриншотом; нативный `safaridriver` (таймаут создания сессии без `sudo safaridriver --enable`) и `VoiceOver` не запускались. | ![TC-BND-002a](./screenshots/TC-BND-002-chromium-ime.png) ![TC-BND-002b](./screenshots/TC-BND-002-firefox-1440x900.png) ![TC-BND-002c](./screenshots/TC-BND-002-webkit-1440x900.png) ![TC-BND-002d](./screenshots/TC-BND-002-webkit-375x812.png) ![TC-BND-002e](./screenshots/TC-BND-002-ios-simulator-iphone18pro.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Ширины `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | Во всех 4 разрешениях (Chromium + WebKit `375×812` + `webview_browser` `375×812`): `scrollWidth === innerWidth` (`1440`, `768`, `375`, `320`), `0` горизонтального скролла. | ![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png) |

### A11Y — Доступность, `outlineNone` и `forced-colors`

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` & `TC-A11Y-002` | `aria-hidden`, `outlineNone: false`, `Tab`/`Shift+Tab` и `forced-colors: active` | ✅ | Все `89` `.d1-mask__character` имеют `aria-hidden="true"`. `Accessible security code` (`outlineNone: false`) получает фокус по `Tab`/`Shift+Tab` с `outlineStyle: auto`; при CDP `forced-colors: active` отображается пунктирный контур фокуса и высококонтрастные плейсхолдеры. | ![TC-A11Y-002a](./screenshots/TC-A11Y-002-chromium-outline-focus.png) ![TC-A11Y-002b](./screenshots/TC-A11Y-002-chromium-forced-colors.png) |

### LOG — Консоль, сеть и runtime-здоровье

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли, hydration warnings и сетевые запросы | ✅ | В `webview_browser`, Puppeteer Chromium, Firefox `161.0` и Playwright WebKit: **`0` `consoleErrors`, `0` `consoleWarnings`, `0` `pageErrors`, `0` `failedRequests`**. | — |

## 3. Инженерный и UX-аудит

- В ходе регресса после фикса обоих `P1` подтверждена полная детерминированность обоих сценариев в реальных браузерах:
  1. Целочисленные валюты (`VND`, `JPY`) при живом вводе как через автономный `D1Mask`, так и через двусторонний `v-model` `D1Input` отдают чистые целые строки (`1500005`, `15000`) без ложного суффикса `.0`.
  2. При ошибке групповой проверки (`Combined rules` → `Invalid / full=false`) или календарной ошибки (`Input type=date` `'02/30/2023'`) невалидное значение не утекает в `v-model` (`inputDate` сбрасывается в `undefined`), а видимый текст пользователя в `<input>` сохраняется для исправления (`02/30/2023` → `02/27/2023`).
- На `D1Mask` и `D1Input + D1Mask` во всех проверенных темах (`Light`/`Dark`), направлениях (`LTR`/`RTL`), режимах (`forced-colors: active`) и движках (`Chromium 160`, `Firefox 161.0`, `WebKit webkit-2413`, `iOS 27.3 Mobile Safari`) дефектов вёрстки, наложений и скролла не выявлено.

## 4. Активный журнал дефектов и регрессий

- Активных функциональных и визуальных дефектов нет (`0 ❌`).
- Единственное частичное покрытие `TC-BND-002` (`⚠️`): автоматизация нативного `/usr/bin/safaridriver` вернула таймаут создания сессии без `sudo safaridriver --enable`, а `VoiceOver` не запускался; поведение WebKit покрыто в Playwright `webkit-2413` (desktop + mobile touch) и нативным рендером Mobile Safari на `iPhone 18 Pro` (`iOS 27.3`).
