# Test Report: `D1Input` (`Input`)

## 1. Executive Summary

- **Компонент:** `D1Input` (`packages/d1/src/components/Ui/Input`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/Input`)
- **URL стенда:** `http://localhost:3001/component-input?cb=6` (`packages/demo/src/pages/components/DemoInputPage.vue`)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Ревизия приложения:** `d7d31813e` + исправления `code_review_Input.md` (`toMaskValue()` с фильтрацией `NaN`, `import type` в `InputDesign.tsx`, экспорт `InputDesignAbstract` из `Input/index.ts` и обновление импорта в `InputSocialDesign.tsx`). Пакеты `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны (`1m13s`).
- **Дата прогона:** 2026-12-22 (UTC+7; 15:51+07:00)
- **Окружение:** Chromium (встроенный browser subagent), macOS, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), без авторизации и backend-запросов.
- **Покрытие матрицы браузеров:** **Chromium** — все `14` сценариев + smoke-check `D1InputSocial`; Firefox, WebKit и нативные мобильные браузеры не запускались.
- **Сводка результатов (`14` сценариев):**
  - ✅ Passed: **13** (`TC-VIS-002`, `TC-VIS-003`, `TC-INT-001`, `TC-INT-002`, `TC-INT-003`, `TC-INT-004`, `TC-INT-005`, `TC-BND-001`, `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003`, `TC-A11Y-001`, `TC-LOG-001`)
  - ❌ Failed: **0**
  - ⚠️ Warning / Partial: **1** (`TC-VIS-001`)
  - ⏭️ Skipped / Blocked: **0**
- **Проверка свежих исправлений (`cb=6`):**
  1. **`toMaskValue()` (`Input.ts`):** среди всех `96` `<input>` на странице `0` литералов `"NaN"`, `"null"`, `"undefined"`.
  2. **Smoke-check `D1InputSocial` (`/component-input-social`):** HTTP `200`, `19` `.d1-field`, `19` `<input>`, `0` ответов `>= 400`, `0` ошибок консоли в HUD. *(Визуальная заметка: в узких демо-карточках длинные URL-префиксы подрезают `@dxtmish`, `dxt-u`, `@` в `Telegram`/`GitHub`/`Instagram` — см. [smoke-input-social.png](./screenshots/smoke-input-social.png).)*
  3. **Все ранее исправленные дефекты стабильны:** RTL (`FAIL-001`), `-42`/`3.14` (`FAIL-002`), `ru-RU` (`987 654,321` / `4 990,00 ₽`), `<label>` без иконочных лигатур, клик `cancel` без `click`, `toFocus()`, `Filled` зазор, `[Lead:...]` без перекрытия, `.com` не обрезан.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR desktop rendering (`1440×900`) | ⚠️ | Все 6 стилей (`Classic`, `Filled`, `Outlined`, `Tonal`, `Boxed`, `Basic`), размеры (`sm` `32px`, `md` `48px`, `lg` `64px`, `display` `72px`) и выравнивания отрисованы чисто; в `Filled` увеличен вертикальный зазор (`label` `y=295` внутри `y=290`); `Custom Width (280px)` полностью вмещает label; `Leading & Trailing Slots` (`[Lead:ui-10368][Trail]`) без перекрытия; суффикс `.com` не обрезан. **Предупреждения:** в `Prop Prefix, Suffix & Caption` и `With Caption Slot` `0px` зазор перед `caption` (намеренное поведение `Field`); `Forced isValue` обрезает placeholder в `213px` (`Placeholder with isVal`); в `Tonal`/`Boxed`/`Basic` label скрыт (`textHide`). | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) ![TC-VIS-001-slots](./screenshots/TC-VIS-001-slots-prefix-light-ltr.png) |
| `TC-VIS-002` | Dark theme (`html.d1-dark`) | ✅ | Высокий контраст меток, рамок, значений и иконок; `Filled`, `Outlined` и `Field Palette Blue` читаемы. | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL mode (`html[dir="rtl"]`) | ✅ | После стабилизации CSS-переходов (`450ms`): стрелка `Back →` не обрезана (`backIconBox.right=1354.5` внутри `backBox.right=1360`); вырез `Outlined` справа без двойных углов; `×` слева не перекрывает текст во всех `appearance` и размерах (`sm`/`md`/`lg`/`display`). Незначительный нюанс: узкий `Forced isValue` (`213px`) усекает placeholder слева (`aceholder with isValue`). | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) ![TC-VIS-003-sizes](./screenshots/TC-VIS-003-sizes-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Text `v-model` controls, clear, reset | ✅ | `Set Sample` → `"Updated Text"`, `Clear` → `""`, `Reset` → `"Hello World"` полностью синхронизированы с `DemoValue`. | - |
| `TC-INT-002` | Password visibility toggle | ✅ | Двойной клик по иконке глаза переключает `type`: `password → text → password` и `aria-label`: `Show password → Hide password → Show password`. | - |
| `TC-INT-003` | Numeric arrows, currency, `ru-RU` localization, masks, validation, states | ✅ | Стрелки: `Standard Number` `42 → 43 → 42`, `Numeric Zero` `0 → 1 → 0`, `Arrow Stepper (step 5)` `10 → 15`, `Arrow Carousel (left)` `3 → 4`. Форматы: `en-US` `"12,345.67"`, `ru-RU` `"987\u00a0654,321"`, `USD` `"$1,499.95"`, `EUR` `"2,500.5"`, `RUB (ru-RU)` `"4\u00a0990,00\u00a0₽"`. Маски: `Phone` `"+7 (900) 123-45-67"`, `Mask Visible False` `"4242-"`, `Mask None` `"raw-123"`, `Mask Custom Attrs` `"123 456"`. Валидация `aria-invalid="true"` подтверждена на всех 5 ошибочных полях; все 7 динамических переключателей отработали чисто. | ![TC-INT-003-ru](./screenshots/TC-INT-003-ru-format.png) ![TC-INT-003-toggles](./screenshots/TC-INT-003-dynamic-toggles.png) |
| `TC-INT-004` | Exposed API (`Read Values`, `setValue`, `clear`, `toFocus`) | ✅ | `Read Values` → `value=Initial, valid=true, changed=true`; `setValue('Preset Value')` → `val="Preset Value"`; `clear()` → `value=undefined, valid=false, message="Заполните это поле."`; `toFocus()` → `focused=true`, активный элемент `#ui-10388` (`Exposed Target*`). | ![TC-INT-004](./screenshots/TC-INT-004-exposed-api-toFocus.png) |
| `TC-INT-005` | Form integration, events, lifecycle mount/unmount | ✅ | Пустая отправка и `"ab"` заблокированы (`aria-invalid="true"`); `"alice"` отправлена (`"Form submitted (alice)"`). `Event Tracker` зафиксировал `blur`; клик по `×` на `Outlined` очистил значение и не перезаписал событие на `click`. `Toggle Mount`: `1 → 0 → 1`. | - |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Empty, whitespace, `0`, negative, decimal, long text, Unicode, XSS, narrow `240px` | ✅ | `Negative Number` = `"-42"`, `Decimal Number` = `"3.14"`, `Numeric Zero` = `"0"`, `aria-invalid=null`, `0` `alert`; пустые/пробельные/`null`/длинные/Unicode значения корректны; XSS экранирован (`img=0`); среди `96` `<input>` `0` литералов `"NaN"`, `"null"`, `"undefined"`; узкий `240px` (`206×48` input) без переполнения. | ![TC-BND-001-neg-dec](./screenshots/TC-BND-001-neg-dec.png) ![TC-BND-001-narrow](./screenshots/TC-BND-001-boundary-narrow-240px.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | `htmlW=768`, `bodyW=768`, `mainW=736`, `maxRight=752`, `overflowEstimatePx=0` (чистый прогон до мутаций). | ![TC-RSP-001](./screenshots/TC-RSP-001-tablet-768x1024.png) |
| `TC-RSP-002` | Mobile `375×812` | ✅ | `htmlW=375`, `bodyW=375`, `mainW=351`, `maxRight=363`, `overflowEstimatePx=0`. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | `htmlW=320`, `bodyW=320`, `mainW=296`, `maxRight=308`, `overflowEstimatePx=0`. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Accessible names, `label`/`for`, `aria-label`, Tab focus | ✅ | Все `96/96` `.d1-field` имеют корень `<div>` (`0` корней `<label>`). `0` иконочных лигатур внутри `<label>`. `Tab` переводит фокус с `Standalone input without visible label` (`ui-10422`) на `Empty String` (`ui-10425`) с видимым focus ring. | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Console and network health | ✅ | `50` сетевых запросов, `0` ответов со статусом `>= 400`, `0` ошибок консоли в HUD браузера (включая `/component-input-social`). | - |

---

## 3. Engineering and UX Audit

1. **Все прежние дефекты `Input` и 3 свежие `P3`-правки подтверждены на пересобранных пакетах (`cb=6`):** RTL (`FAIL-001`), `-42`/`3.14` (`FAIL-002`), локализация `ru-RU`, `<label>` без лигатур, `toMaskValue()` (`0` `"NaN"`/`"null"`/`"undefined"`), `InputSocial` (`HTTP 200`, `19` полей, `0` ошибок).
2. **Оставшиеся незначительные наблюдения (`TC-VIS-001` и демо `InputSocial`):**
   - `0px` зазор между значением и `caption` (`exampleProp caption`, `Input valueNote`) — намеренное поведение `&__body__scoreboard__space` в `Field/style.scss`.
   - В узкой карточке `Forced isValue` (`213px`) placeholder усекается (`Placeholder with isVal` / `aceholder with isValue`).
   - В демо `Appearances & Layout` у `Tonal`/`Boxed`/`Basic` не отображается видимый `label` (штатное `textHide` при `isValue`).
   - В узких карточках `/component-input-social` длинные URL-префиксы подрезают отображаемое значение (`@dxtmish`, `dxt-u`).
3. **Ограничения покрытия:** проверялся только Chromium; Firefox, WebKit, нативные мобильные браузеры, автоматический axe-скан, количество console warnings (не отображается в HUD) и Core Web Vitals не измерялись.

---

## 4. Active Failure and Regression Log

Активных сбоев нет.

### [FAIL-001] `TC-VIS-003` — Поломка вёрстки `D1Input` и кнопки `Back` в режиме RTL — **RESOLVED (2026-12-22)**

- **Исправление:** RTL-фиксы `FieldSize.ts` и `Field/style.scss` (`6915ca5ee`).
- **Повторная проверка (`cb=6`, `2026-12-22 15:51`):** ✅ PASS.

### [FAIL-002] `TC-BND-001` — Потеря знака минус (`-42`) и усечение дробной части (`3.14`) в `type="number"` — **RESOLVED (2026-12-22)**

- **Исправление:** реактивный флаг `negative` и вывод дробной части при явном `fraction` в `Mask` (`6915ca5ee`).
- **Повторная проверка (`cb=6`, `2026-12-22 15:51`):** ✅ PASS.
