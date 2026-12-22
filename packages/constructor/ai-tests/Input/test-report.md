# Test Report: `D1Input` (`Input`)

## 1. Executive Summary

- **Компонент:** `D1Input` (`packages/d1/src/components/Ui/Input`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/Input`)
- **URL стенда:** `http://localhost:3001/component-input?cb=12` (`packages/demo/src/pages/components/DemoInputPage.vue`)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Ревизия приложения:** `7b56623e1` + незакоммиченные правки `Mask` (`Mask.ts`, `MaskData.ts`, `MaskEmit.ts`, `MaskEvent.ts`, `MaskInclude.ts`, `basicTypes.ts`, `style.scss` с `color: transparent !important;`). Пакеты `@dxtmisha/constructor`, `@dxtmisha/d1` и `@dxtmisha/demo` пересобраны.
- **Дата прогона:** 2026-12-22 (UTC+7; 21:11+07:00)
- **Окружение:** Chromium (встроенный browser subagent), macOS, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), viewport `1440×900` / `768×1024` / `375×812` / `320×568`, без авторизации и backend-запросов.
- **Покрытие матрицы браузеров:** **Chromium** — все `16` сценариев (`TC-VIS-001..003`, `TC-INT-001..007`, `TC-BND-001`, `TC-RSP-001..003`, `TC-A11Y-001`, `TC-LOG-001`). Firefox, WebKit и нативные мобильные браузеры не запускались.
- **Сводка результатов (`16` сценариев):**
  - ✅ Passed: **14** (`TC-VIS-002`, `TC-VIS-003`, `TC-INT-001`, `TC-INT-002`, `TC-INT-004`, `TC-INT-005`, `TC-INT-006`, `TC-INT-007`, `TC-BND-001`, `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003`, `TC-A11Y-001`, `TC-LOG-001`)
  - ❌ Failed: **0**
  - ⚠️ Warning / Partial: **2** (`TC-VIS-001`, `TC-INT-003`)
  - ⏭️ Skipped / Blocked: **0**
- **Ключевое подтверждение (`cb=12`):**
  1. На всех `22/22` маскированных `<input class="d1-mask__input">` сохранён `d1-field__body__input`, а `color: transparent !important;` в `Mask/style.scss:31` полностью убрал просвечивание чёрного нативного текста и сохранил точную позицию каретки (`|0,000`, `123,45|0`, `-0.23|`, `|0,00 ₽`).
  2. Новые сценарии реального клавиатурного ввода (`TC-INT-006`, `TC-INT-007`) прошли полностью (очистка, ввод без ведущего нуля, степперы, `Delete`/`Backspace`, `-` + `.` + `2` + `3`, сохранение дробной части, Dynamic Fraction clamp, валюты, неполная дата, префикс телефона).
  3. Выявлено **1 функциональное расхождение в `Field`** (`TC-INT-003`): ввод с клавиатуры (`x`, `Backspace`) в `Blocked Loading` увеличил `Blocked Trigger Count` с `0` до `2`, так как `FieldEventInclude.isEnabled()` проверяет только `disabled` и `readonly` (не `loading`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR desktop rendering (`1440×900`) | ⚠️ | `h1="Input"`, 4-колоночная сетка. `Classic` `241×72`, `Filled` `241×48`, `Outlined` `241×48`, `Custom Width (280px)` `280×48`, `Block Width` `241×48`, `Field Palette Blue` `241×48`, `sm` `205×56`, `md` `241×72`, `lg` `350.5×88`, `display` `368.5×96`, выравнивания `left`/`center`/`right` `241×72`. Слоты `[Lead:ui-10368] [Trail]`, `https://`, `.com`, `.dev`, `Note`, `Label: Custom` корректны. Все `22/22` маскированных `<input>` без просвечивания чёрного текста (`2,500.5` + серый `0`, `4 990` + серые `,00 ₽`). **Незначительные демо-заметки:** `Forced isValue` (`213×48`) усекает placeholder (`Placeholder with isVal`); у `Tonal`/`Boxed`/`Basic` label скрыт (`textHide`). | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) ![TC-VIS-001-masks](./screenshots/TC-VIS-001-masks-initial.png) |
| `TC-VIS-002` | Dark theme (`html.d1-dark`) | ✅ | Высокий контраст стилей, рамок ошибок/предупреждений, заполненных масок (`1,000`), очищенных placeholder (`0.0`, `0.00`, `0,00 ₽` без просвечивания) и каретки (`9|.23`). | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) ![TC-VIS-002-masks](./screenshots/TC-VIS-002-dark-masks.png) |
| `TC-VIS-003` | RTL mode (`html[dir="rtl"]`) | ✅ | После стабилизации переходов (`450ms`): стрелка `Back →` не обрезана (`width=99.2`), `Classic`/`Filled`/`Outlined`/`Tonal`/`Basic`/`Boxed` зеркально отражены, вырез `Outlined` справа без дефектов, `×` слева не наезжает на текст. | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Text `v-model` controls, clear, reset | ✅ | `"Hello World"` → `Set Sample`: `"Updated Text"` → `Clear`: `""` → `Reset`: `"Hello World"`. `Value:` синхронизирован на каждом шаге. | - |
| `TC-INT-002` | Password visibility toggle | ✅ | Двойной клик по иконке глаза переключает `type`: `password → text → password` и `aria-label`: `Show password → Hide password → Show password`. | - |
| `TC-INT-003` | Numeric arrows, validation, dynamic toggles, blocked actions, unmodified blur | ⚠️ | Стрелки: `Standard Number` `42→43→42`, `Numeric Zero` `0→1→0`, `Arrow Auto` `5→6→5`, `Arrow Stepper` `10→15`, `Arrow Carousel` `3→4`. Все 5 ошибочных полей с `aria-invalid="true"` + `aria-describedby` + `alert`; `Warning State` без `aria-invalid`. Все 7 переключателей работают (`Disabled`/`Readonly`/`Loading`/`Focus`/`Selected`/`Warning`/`Skeleton`). Немодифицированный `blur` не эмитит `change`. **Замечание (`FAIL-003`):** `Blocked Trigger Count` остался `0` для `disabled`/`readonly`/кликов по `loading`, но вырос `0 → 2` при клавиатурном вводе (`x` + `Backspace`) внутри `Blocked Loading` (текст остался `"Loading"`). | - |
| `TC-INT-004` | Exposed API (`Read Values`, `setValue`, `clear`, `toFocus`) | ✅ | `Read Values` → `value=Initial, ref=Initial, valid=true, changed=true, message=none`; `setValue('Preset Value')` → `value=Preset Value`; `clear()` → `value=undefined, valid=false, message="Заполните это поле."`; `toFocus()` → `focused=true`, фокус на `Exposed Target` (`#ui-10388`). | - |
| `TC-INT-005` | Form integration, events, lifecycle mount/unmount | ✅ | Пустая форма и `"ab"` заблокированы (`"ab"` с `aria-invalid="true"`), `"alice"` отправлена (`"Form submitted (alice)"`). `Event Tracker`: ввод → `update:modelValue`, `blur` → `blur`, клик по `×` на `Outlined` не перезаписал `click`. `Toggle Mount`: `1 → 0 → 1`. | - |
| `TC-INT-006` | Real keyboard editing in `number-format` & `currency` masks | ✅ | `ru-RU` (`fraction="3"`): `Meta+a+Backspace` → `"0,000"` серый (без просвечивания, `|0,000`, `Value:` пустой); ввод `123,45` → `"123,450"` (`123,45|0`, `Value: 123.45`); степперы `-,- ,+,+` → `"-1,000"/"-1"` → `"-2,000"/"-2"` → `"-1,000"/"-1"` → `"0,000"/"0"`; `Meta+a+Delete` → `"0,000"`; `-` → `"-1,000"`, `Meta+ArrowLeft+Delete` → `"1,000"/"1.0"`; `Backspace` в начале — no-op. `en-US` (`fraction=2`): очищенный `"0.00"` серый → `-`, `.`, `2`, `3` → `"-0.23"` (`-0.23|`, `Value: -0.23`); частичное удаление в `"5.23"` → `"0.23"` (дробь сохранена) → `9` → `"9.23"`. `Dynamic Fraction`: `"0.0"` серый → `123.45678` обрезано до `"123.4567"` → `Meta+a+Delete` → `"0.0"`. `EUR` и `RUB`: очищенные `"0.00"` и `"0,00 ₽"` серые с кареткой `|0,00 ₽`. | ![TC-INT-006-ru-cleared](./screenshots/TC-INT-006-ru-cleared.png) ![TC-INT-006-ru-typed](./screenshots/TC-INT-006-ru-cleared-and-typed.png) ![TC-INT-006-en](./screenshots/TC-INT-006-en-neg-decimal.png) ![TC-INT-006-cur](./screenshots/TC-INT-006-currencies-cleared.png) |
| `TC-INT-007` | Real keyboard editing in `date` & pattern masks | ✅ | `Date (en-US)`: `"05/11/2025"` → `Backspace` → `"05/11/202y"` (предыдущие сегменты не сброшены, `Value:` пустой) → ввод `5` → `"05/11/2025"` / `2025-05-11`. `Phone Mask`: `Delete` в начале — no-op; `Backspace` через разделитель → `"+7 (900) 123-4_-__"`; повторный ввод → `"+7 (900) 123-49-87"`. | - |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Empty, whitespace, `0`, negative, decimal, long text, Unicode, XSS, narrow `240px` | ✅ | `Empty String=""`, `Whitespace Value="   "`, `Null Value=""`, `Single Character="A"`, `Negative Number="-42"`, `Decimal Number="3.14"` (`aria-invalid=null`), длинный текст и Unicode/emoji (`Привет / Học tiếng Việt 🚀✨`) корректны, XSS экранирован (`xssImgCount=0`), `Narrow Container Unbroken` (`206×72`), `0` литералов `"NaN"`/`"null"`/`"undefined"` среди всех `96` полей и масок. | ![TC-BND-001](./screenshots/TC-BND-001-boundary.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | `htmlW=768`, `bodyW=768`, `mainW=736`, `maxFieldRight=752`, `overflowEstimatePx=0`. | - |
| `TC-RSP-002` | Mobile `375×812` | ✅ | `htmlW=375`, `bodyW=375`, `mainW=351`, `maxFieldRight=363`, `overflowEstimatePx=0`. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | `htmlW=320`, `bodyW=320`, `mainW=296`, `maxFieldRight=308`, `overflowEstimatePx=0`. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Accessible names, `label`/`for`, `aria-label`, Tab focus | ✅ | Все `96/96` `.d1-field` имеют корень `<div>` (`0` корней `<label>`). `95` `<label>` (`0` иконочных лигатур внутри `<label>`). Standalone `aria-label="Standalone input without visible label"`. `Tab` переходит `ui-10009 → Cancel (ariaLabel="Cancel") → ui-10013`. | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Console and network health | ✅ | `50` сетевых запросов, `0` ответов со статусом `>= 400`, `0` ошибок консоли в HUD браузера. | - |

---

## 3. Engineering and UX Audit

1. **Прозрачность нативного `<input>` маски подтверждена на всём стенде:** `color: transparent !important;` в `packages/constructor/src/constructors/Mask/style.scss:31` устраняет наложение чёрного текста в Light и Dark темах, сохраняя выравнивание каретки `.d1-mask--end` за счёт `d1-field__body__input`.
2. **Незначительные демо-наблюдения (`TC-VIS-001`):** `Forced isValue` (`213px`) усекает placeholder (`Placeholder with isVal`); у `Tonal`/`Boxed`/`Basic` label скрыт штатным `textHide`.
3. **Найденное расхождение в `Field` (`FAIL-003`):** `FieldEventInclude.isEnabled()` блокирует `disabled` и `readonly`, но не проверяет `loading`, и `FieldAttributesInclude` не выставляет `readonly`/`disabled` при `loading`. В результате клики при `loading` блокируются (`Field.ts` через `EnabledInclude`), а клавиатурный ввод продолжает вызывать `input`-события.
4. **Ограничения песочницы:** `page.evaluate`, `getComputedStyle()`, `document.documentElement.scrollWidth` и `page.on('console')` недоступны в песочнице браузерного агента; прозрачность текста и каретка проверены визуально по скриншотам и собранному CSS, переполнение — по `boundingBox` (`overflowEstimatePx`), консоль — по HUD. Firefox, WebKit, нативные мобильные браузеры, axe и Core Web Vitals не запускались.

---

## 4. Active Failure and Regression Log

### [FAIL-003] `TC-INT-003` — Клавиатурный ввод в `loading` поле вызывает события `input` (Severity: P2 / требует решения по контракту `Field`)

- **Дата / окружение:** 2026-12-22, Chromium, `http://localhost:3001/component-input?cb=12` (`1440×900`, Light, LTR).
- **Шаги воспроизведения:** сфокусировать `Blocked Loading` (`<D1Input label="Blocked Loading" loading value="Loading" />`), нажать `x` и `Backspace`.
- **Ожидание (по демо-группе `Blocked & Guarded Actions`):** `Blocked Trigger Count` остаётся `0`.
- **Фактический результат:** `Blocked Trigger Count` увеличился с `0` до `2` (само отображаемое значение осталось `"Loading"`). Для `disabled`, `readonly` и кликов по `loading` счётчик остался `0`.
- **Подтверждённая причина:**
  - [FieldEventInclude.ts:61-64](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/Field/FieldEventInclude.ts#L61-L64): `isEnabled()` проверяет только `this.props.disabled !== true && this.props.readonly !== true`, без проверки `loading`.
  - [FieldAttributesInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/Field/FieldAttributesInclude.ts): при `loading` на `<input>` не добавляются `disabled` или `readonly`.
- **Рекомендация:** согласовать контракт — либо проверять `!this.props.loading` в `FieldEventInclude.isEnabled()` (и решить, ставить ли `readonly`/`disabled` при `loading`), либо уточнить в `DemoInputPage.vue`, что `loading` блокирует только клики/иконки.
- **Проверка после исправления:** перезапустить `TC-INT-003` (`Blocked & Guarded Actions`).

### [FAIL-001] `TC-VIS-003` — Поломка вёрстки `D1Input` и кнопки `Back` в режиме RTL — **RESOLVED (2026-12-22)**
- **Повторная проверка (`cb=12`, `2026-12-22 21:11`):** ✅ PASS.

### [FAIL-002] `TC-BND-001` — Потеря знака минус (`-42`) и усечение дробной части (`3.14`) в `type="number"` — **RESOLVED (2026-12-22)**
- **Повторная проверка (`cb=12`, `2026-12-22 21:11`):** ✅ PASS.
