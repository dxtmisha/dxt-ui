# Отчёт о визуальном и функциональном тестировании: `Mask` (`D1Mask`)

## 1. Executive Summary

- **Целевой компонент:** `D1Mask` (`packages/d1/src/components/Ui/Mask/D1Mask.vue`) → `MaskDesign` / `Mask` (`packages/constructor/src/constructors/Mask/`)
- **URL стенда:** `http://localhost:3001/component-mask?cb=1` (первичный прогон), `?cb=2` (ретест фиксов `MaskData.ts` / `DemoMaskPage.vue`), `?cb=3` (полный регресс после правок `basicTypes.ts`, `MaskInclude.ts`, `MaskEmit.ts`, `MaskEvent.ts`, `MaskData.ts` и полной пересборки `constructor`, `d1`, `demo`)
- **Ревизия:** база `7b56623e1` + локальные исправления `MaskData.ts`, `Mask.ts`, `MaskEmit.ts`, `MaskEvent.ts`, `MaskInclude.ts`, `basicTypes.ts`, `DemoMaskPage.vue`, тестов, `expose.{en,ru}.mdx` и `code-review-js-ts-architecture-security-and-quality.md` (не закоммичены)
- **Дата прогона:** `2026-12-22` (`+07:00`)
- **Окружение:** встроенный Chromium webview (`http://localhost:3001`, HTTP `200`, `63` экземпляра `.d1-mask`), macOS, viewport `1440×900` (а также `768×1024`, `375×812`, `320×568`), темы Light и Dark (`.d1-dark`), направления LTR и RTL, локали `en-US` и `ru-RU`
- **Бэкенд / моки:** не применимо (клиентский компонент без сетевых запросов)
- **Аутентификация:** не требуется
- **Покрытие:** `13 / 13` сценариев выполнены (**`13` ✅ после исправлений и повторного прогона**; ограничения песочницы отмечены в `⚠️` комментариях: нет `page.evaluate`/`getComputedStyle`, `console.warn`/`pageerror` и прокрутка `document.documentElement.scrollWidth` — замерены через DOM-классы, bounding box, HUD `ConsoleErrors:` и скриншоты).
- **Обнаруженные и исправленные дефекты:**
  1. **Компонент (`MaskData.ts`, `P1`):** при вводе `-`, `.`, `2`, `3` в пустом `number-format` ведущая точка не переводила курсор в дробную часть (`-23.0` вместо `-0.23`). Исправлено автоподстановкой `'0'` при переходе из пустой группы `'n'` в дробную группу. Повторно подтверждено на `?cb=2` (`-0.23`, `0.56`, `0,23`, `-0,45`).
  2. **Компонент (`MaskData.ts`, `P1` — найдено на код-ревью):** частичное выделение с минусом (`[0, 1]` и `[0, 2]`) не сбрасывало отрицательный знак. Исправлено и подтверждено в браузере через `Shift+Home` (`-5.23` → `0.23` / `7.23` / `5.23`).
  3. **Компонент (`Mask.ts`, `P1` — найдено на код-ревью):** смена `language` на пустом `number-format`/`currency` материализовала `'0'`. Исправлено и подтверждено в браузере (`TC-INT-003`).
  4. **Стенд (`DemoMaskPage.vue`):** исправлено чтение `maskReference.value?.elementHtml` (Vue 3 разворачивает `Ref` на template ref → `toFocus() -> focused=true`) и пример `Global check pattern` (`check="^1234$"`, `value="1299"` → `4` `--error` на старте, `0` после ввода `1234`).

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Рендеринг масок (Light, `1440×900`, LTR) | ✅ | Загружены `63` экземпляра `.d1-mask`. `Visible mask`: `+1 (___) ___` (`86×24`), `Hidden mask placeholder`: оверлей скрыт (`86×24`), `Partly visible mask`: `+1 (` (`86×24`). `align` (`left`/`center`/`right`), `dir` (`ltr`/`rtl`) и `d1-mask--end` на `number-format`/`currency` присутствуют корректно. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900-light.png) |
| `TC-VIS-002` | Тёмная тема (`.d1-dark`, `1440×900`) | ✅ | Переключение темы применяет `.d1-dark` и возвращает светлую тему. Заполненные/пустые маски читаемы; `.d1-mask__character__item--error` окрашивается в красный. Примечание: в самом `D1Mask` нет отдельного визуального димминга для `disabled`/`readonly` (эти стили живут на уровне `D1Field`/`D1Input`). | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900-dark.png) |
| `TC-VIS-003` | RTL-направление (`dir="rtl"`) | ✅ | `RTL mask` имеет классы `d1-mask--value d1-mask--end d1-mask d1-mask--visible d1-mask--dir--rtl`, оверлей `12__`, `34.42×24px`. | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-1440x900-rtl.png) |

### INT — Функциональное поведение и цепочки состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Телефон: ввод, `Delete` перед разделителем/префиксом, `groupSave` | ✅ | Ввод `9991234567` → `+7 (999) 123-45-67`; `Delete` перед `-` удаляет цифру за разделителем, `+7 (` не повреждён. `Group save enabled`: `1_3-456` (`groupSaveOn: 1~3-456`, группа `456` сохранена). `Group save disabled`: `134-56_` (`groupSaveOff: 134-56`). | — |
| `TC-INT-002` | `number-format`, `currency`, минус `-`, частичное выделение и ведущий разделитель (ретест `?cb=2`) | ✅ | Очистка → `0.0` (`numberValue: 0`, `d1-mask--value=false`). **Ретест ведущей точки/запятой:** `-`, `.`, `2`, `3` → `-0.23` (`numberValue: -0.23`); `.`, `5`, `6` → `0.56`; `ru-RU` `,`, `2`, `3` → `0,23` (`emptyNumberValue: 0.23`); `-`, `,`, `4`, `5` → `-0,45` (`-0.45`). Частичное выделение (`Shift+Home`): `-5` + `Backspace` → `0.23`; `-5` + `7` → `7.23`; `-` + `Backspace` → `5.23`. `negativeNumberValue`: `-42` ↔ `42`. `currency`: `EUR` → `USD` → `Hide Currency` (снимает `--end`) → `Show Currency` (возвращает `--end`), `currencyValue: 123456.7`. | ![TC-INT-002](./screenshots/TC-INT-002-chromium-number-negative.png) |
| `TC-INT-003` | Смена `language` на пустом `number-format` | ✅ | `en-US` → `0.00` (`d1-mask--value=false`), `ru-RU` → `0,00` (`d1-mask--value=false`), ввод `5` → `5,00` (`5.0`). После сброса ввод `-` → `-0,00` (`d1-mask--value=false`), переключение `en-US` → `-0.00` (`d1-mask--value=false`, `emptyNumberValue: -0`). | — |
| `TC-INT-004` | Динамическая смена маски и multi-pattern | ✅ | `Mask **-**-**` → `12-34-56`, `Mask ***-***` → `123-456` (`dynamicMask: 123456`). `Multi-pattern mask`: `123-456` + `78` → `1234-5678`. | — |
| `TC-INT-005` | `date` и `time`: календарная валидация и локаль | ✅ | `Date ru-RU` → `12.02.2005` (`2005-02-12`). `02302023` → `02/30/2023` (`2` `--error`, `dateValue` пуст). `02292024` → `02/29/2024` (`0` `--error`, `dateValue: 2024-02-29`). | — |
| `TC-INT-006` | `rubber`, `match`, `pattern`, `check`, `fullOnly` (ретест `?cb=2`) | ✅ | `Rubber mask` (`123.45`) → `123-45`. `RegExp hex` отклоняет `z`, `String letter` отклоняет `1`. `Pattern validation error state`: `3` `--error`. **`Global check pattern` (ретест):** `1299` → `4` `--error` (красный), после ввода `1234` → `0` `--error`. `Function check`: `9999` → `Invalid` (`4` `--error`), `1234` → `Valid` (`0` `--error`). `Full only`: `12` → пусто, `34` → `1234`. | ![TC-INT-006](./screenshots/TC-INT-006-chromium-global-check-error.png) |
| `TC-INT-007` | `disabled`/`readonly`, `Form`, `Exposed API` (`toFocus`), `Events`, `Lifecycle` (ретест `?cb=2`) | ✅ | `readonly` игнорирует `9`/`Backspace` (`654-321`), `disabled === true`. Форма: `123456` → `Submit Form` (`Submitted (valid)`, `{"account-code":"123-456"}`), `Reset Form` → `___-___`. Exposed API: `Read Values`, `Set 987654`, `Set Empty`, `Clear` (`000-___`), **`Focus Mask` (ретест): `:focus` на `Exposed API mask`, `lastActionResult: toFocus() -> focused=true`**. `Events` (`keyup`, `reset`, `focus`) и `Lifecycle` (`Unmount` → `Mount`, `456-789`) работают корректно. | ![TC-INT-007](./screenshots/TC-INT-007-chromium-exposed-events.png) |

### BND — Границы, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые значения, Unicode/emoji, XSS, переполнение `240px` | ✅ | `""`, `"   "`, `undefined` → `____`. `Unicode mask`: `Học tiếng Việt / Привет 🚀🔥✨_____` без `\uFFFD`, один `Backspace` удаляет `✨` без разрыва суррогатной пары. `XSS`: `<img src=x onerror=alert(1)>__` выведен как текст (`0` `<img>`, без alert). `Overflow`: контейнер `240px`, маска `219.6px`, без горизонтального переполнения. | ![TC-BND-001](./screenshots/TC-BND-001-chromium-boundaries.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | `768×1024`, `375×812`, `320×568` | ✅ | По bounding box горизонтального переполнения нет: `768px` (`body=753px`, `maxRight=737px`), `375px` (`body=360px`, `maxRight=348px`), `320px` (`body=305px`, `maxRight=293px`). | ![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-hidden`, `aria-label`, `aria-describedby`, `Tab` | ✅ | `62/62` отрендеренных `.d1-mask__character` имеют `aria-hidden="true"` (1 скрытая маска без оверлея). `Accessible security code`: `aria-label`, `aria-describedby="demo-mask-a11y-hint"` (элемент существует), `inputmode="numeric"`, `0` дубликатов `id` из `44`, фокус через `Tab` работает. | — |

### LOG — Консоль, сеть и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Ошибки консоли и сети | ✅ | `50` сетевых запросов, `0` ошибок `4xx`/`5xx`, `0` `ConsoleErrors` в обоих прогонах (`?cb=1` и `?cb=2`). Ограничение песочницы: отдельные слушатели `console.warn` и `pageerror` недоступны. | — |

## 3. Engineering and UX Audit

- **Компонент (`Mask` / `D1Mask`):**
  - Вся клавиатурная навигация, отрицательный знак, локализация `en-US` ↔ `ru-RU`, динамическая дробная часть, автоподстановка `'0'` при ведущем десятичном разделителе, `groupSave`, календарная валидация, `fullOnly`, `Unicode`/суррогатные пары и XSS-экранирование работают стабильно.
  - Наблюдение UX (не дефект `Mask`): `ArrowLeft` / `Shift+ArrowLeft` клампятся на границе первого спецсимвола (справа от `-` в отрицательных числах), поэтому выделение минуса с клавиатуры идёт через `Shift+Home` или `Meta+a`.
  - Наблюдение стилей: `D1Mask` сам не диммит `disabled`/`readonly` (стиль задаётся на уровне обёртки `D1Field`/`D1Input`).
- **Стенд (`DemoMaskPage.vue`):** обновлён кнопкой `Focus Mask` (`toFocus()`), интерактивным пустым `number-format` с переключателем локали, интерактивным отрицательным `number` и корректным `Global check pattern` (`check="^1234$"`, `value="1299"`).
- **Ограничения измерения:** встроенная браузерная песочница не предоставляет `page.evaluate` / `getComputedStyle` и перехват `console.warn` / `pageerror`; визуальное соответствие, классы, bounding boxes, фокус, `ConsoleErrors` и сеть подтверждены полностью.

## 4. Active Failure and Regression Log

Активных сбоев нет.

### Закрытые дефекты и регресс (`2026-12-22`, `?cb=3`)
- **Регрессионный прогон `?cb=3` после пересборки `@dxtmisha/constructor`, `@dxtmisha/d1` и `@dxtmisha/demo` (клиент + Nitro SSR):**
  - `TC-INT-001` (`+7 (999) 123-45-67`, `Home` + `Delete` до `+7 (`, `Backspace` после `+7 (`): префикс цел, сдвига цифр нет.
  - `TC-INT-002` (`-`, `.`, `2`, `3` → `-0.23`; `-5.23` → `Shift+Home` + `7` → `7.23`; `ru-RU` `,`, `2`, `3` → `0,23`): ✅.
  - `TC-INT-005` (`date` `ru-RU` → `12.02.2005`, `2005-02-12`), `TC-INT-006` (`1299` → `4` `--error`, `1234` → `0` `--error`; `fullOnly` `12` → пусто, `34` → `1234`): ✅.
  - `TC-INT-007` (`readonly`, `disabled`, `toFocus() -> focused=true`), `TC-BND-001` (Unicode, XSS `0` `<img>`), `TC-A11Y-001` (`aria-hidden="true"`), `TC-RSP-001` (`375×812`, `bodyWidth=360`, `maxRight=348`), `TC-LOG-001` (`50` запросов, `0` failed, `0` `ConsoleErrors`): ✅.
  - Подавление фиктивного `input` в `onBeforeinput` для no-op `Delete`/`Backspace` и повторный `isBlocked(event)` в async `onPaste` дополнительно подтверждены в `MaskEvent.test.ts` (`68/68` файлов, `728/728` тестов зелёные); однослотовый `DemoValue` на `Events tracker mask` перезаписывается последним `keyup`.
- **`TC-INT-002` (MaskData.ts, `P1` — исправлено):** ввод `-`, `.`, `2`, `3` в пустом `number-format` давал `-23.0` вместо `-0.23`. Исправлено в `packages/constructor/src/constructors/Mask/MaskData.ts:112-129`, покрыто `MaskData.test.ts` и `Mask.test.ts`, повторно проверено на `?cb=2` и `?cb=3`.
- **`TC-INT-006` (DemoMaskPage.vue, стенд — исправлено):** пример `Global check pattern` содержал `check="^[0-9]{4}$"` с `value="12"`, поэтому `1299` не давал ошибку. Обновлено на `check="^1234$"` / `value="1299"`, повторно проверено на `?cb=2` (`4` `--error` → `0` `--error`).
- **`TC-INT-007` (DemoMaskPage.vue, стенд — исправлено):** Vue 3 разворачивает `elementHtml` на template ref, из-за чего `maskReference.value?.elementHtml?.value` выдавало `focused=false`. Исправлено на `maskReference.value?.elementHtml`, повторно проверено на `?cb=2` (`toFocus() -> focused=true`).
