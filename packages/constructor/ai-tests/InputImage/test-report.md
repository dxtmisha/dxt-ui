# Test Report: `D1InputImage` (`InputImage`)

## 1. Executive Summary

- **Компонент:** `D1InputImage` (`packages/d1/src/components/Ui/InputImage`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/InputImage`)
- **URL стенда:** `http://localhost:3001/component-input-image?cb=3` (`packages/demo/src/pages/components/DemoInputImagePage.vue`)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Дата прогона:** 2026-12-22 (UTC+7; 23:32+07:00, полный регресс после всех фиксов `P1`/`P3`)
- **Окружение:** Chromium (встроенный browser subagent + Puppeteer headless для реальных `File`-загрузок, `maxPixel`-ресайза и регресса соседей), macOS, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), `1440×900` / `768×1024` / `375×812` / `320×568`.
- **Напоминание про iOS Simulator:** на данной машине `xcrun simctl` не установлен (только Command Line Tools без Xcode), поэтому проверка в эмуляторе iOS не выполнялась.
- **Сводка (`14` сценариев):**
  - ✅ Passed: **14** (`TC-VIS-001..003`, `TC-INT-001..005`, `TC-BND-001`, `TC-RSP-001..003`, `TC-A11Y-001`, `TC-LOG-001`)
  - ⚠️ Warning / Partial: **0**
  - ❌ Failed: **0** (`FAIL-001`, `FAIL-002` и RTL-bidi в `FieldCounter` **исправлены и перепроверены** на `?cb=4`)

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `Basic` `__body` `724×288`, `sm=240`, `md=288`, `lg=320`, `#label` Unicode (`Tiếng Việt / Кириллица`), иконки, состояния и `240px` чисты. Счётчики отображаются (`User Avatar` = `600`, `Profile Banner` = `600 / 2000`, `Document Scan` = `0 / 2097152`, `Hidden Counter Mode` скрыт, `Lifecycle` = `400 / 1200`). *(Угловые зоны `D1CropArea` прозрачные — отдельный компонент.)* | ![TC-VIS-001](./screenshots/final_step_66.png) |
| `TC-VIS-002` | Dark (`html.d1-dark`, `1440×900`) | ✅ | Контрастные счётчики (`600 / 2000`, `0 / 2097152`, `600`, `400`), пунктир dropzone, scrim, рамка crop, кнопки действий, `disabled`/`readonly`/`skeleton` и текст ошибок. | - |
| `TC-VIS-003` | RTL (`html[dir="rtl"]`, `1440×900`) | ✅ | `Back →` справа, подписи/счётчики/действия отзеркалены без наложений (`8px` зазор), crop по центру (`432×288`). После добавления пропа `dir` (`~dir` в `FieldCounter`) по умолчанию `direction: ltr; unicode-bidi: isolate;` (`600 / 2000`, `0 / 2097152`), а при `dir: true` (`.d1-fieldCounter--dir`) — `direction: rtl; unicode-bidi: normal;`. | - |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Interactive `v-model` & Actions | ✅ | `Set Image 1` (`"600"`) → `Set Image 2` (`"400"`) → `Clear` (счётчик исчезает, dropzone видна) → `Cancel` очищает изображение (`counterCount=0`). | - |
| `TC-INT-002` | Dynamic `Disabled`, `Readonly`, `Skeleton` | ✅ | `Disabled`/`Readonly` скрывают кнопки действий (`3→1`), `Disabled` снимает `tabindex` у `CropArea`, `Readonly` размонтирует `CropArea`, `Skeleton` рендерится; при выключении состояние восстанавливается. | - |
| `TC-INT-003` | Expose API & real `File` uploads (Puppeteer) | ✅ | `open()` (`filechooser=true`), `clear()`, `setValue()`, `Read Expose State` работают. Puppeteer: `2400×1200` SVG в `Profile Banner` (`max-pixel="2000"`) сжал счётчик **`600 / 2000` → `2000 / 2000`**; `Document Scan`: `valid.png` (`70B`) → `70 / 2097152`, `invalid.txt`/`large.png` сохраняют `70 / 2097152`, `Cancel` сбрасывает в `0 / 2097152` (`inputTabIndex=null`); `Event Tracker`: `invalid.txt` не эмитит событие. | - |
| `TC-INT-004` | `CropArea` drag resize | ✅ | Перетаскивание `right-bottom` обновило `crop` с `[10, 15, 10, 15]` до `[10, 21.9, 16.9, 15]`. | - |
| `TC-INT-005` | Lifecycle `v-if` | ✅ | Unmount (`1→0`) и remount (`0→1`) без ошибок. | - |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Narrow `240px` & Counters | ✅ | `240px` блок (`214×348`, `Change`/`Cancel` в `x=33.99..239.0`, счётчик `600`, `0px` overflow). `Profile Banner` = `600 / 2000`, `Document Scan` = `0 / 2097152` → `70 / 2097152` (сохраняется после `invalid.txt` и `large.png`), `Hidden Counter Mode` = скрыт. | ![TC-BND-001](./screenshots/final_step_66.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | `htmlW=768`, `bodyW=768`, `mainW=736`, `maxRight=752`, `overflowEstimatePx=0`. | - |
| `TC-RSP-002` | Mobile `375×812` | ✅ | `htmlW=375`, `bodyW=375`, `mainW=351`, `maxRight=363`, `overflowEstimatePx=0`. | - |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | `htmlW=320`, `bodyW=320`, `mainW=296`, `maxRight=308`, `overflowEstimatePx=0`. | - |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `role`, ARIA IDs, `Tab` focus | ✅ | На всех проверенных инстансах `role="group"`, `aria-labelledby` → текст `<span class="d1-fieldLabel__label">`, `aria-describedby` → `1:1` DOM ID, `<label for>` === `<input id>`. При `--hasImage` `<input type="file">` имеет `tabindex="-1"` (`Tab`: `.d1-cropArea` → `Change`), после `Clear` `tabindex=null` и `Tab` попадает на `.d1-dropzone__input`. | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Console and network health | ✅ | `0` ошибок в консоли (встроенный браузер + Puppeteer), `50` запросов, `0` `>= 400`. | - |

---

## 3. Engineering and UX Audit

1. **`P1` (`FieldCounter` сломан в `D1InputImage`):** Vue 3 приводит отсутствующий `counterShow?: boolean` к `false`, и `FieldLabelInclude.ts:206` затирает `extra.counterShow: true` из `InputImage.ts:216`.
2. **`P1` (A11Y / `aria-labelledby` & focus ring):** `InputImage.ts:311` передаёт `label.id` (ID счётчика) вместо `label.labelId`; при `--hasImage` `Tab` попадает на невидимый `<input type="file">` (`opacity: 0`, `outline: 3px none`).
3. **`P1` (загрузка файлов):** `onDropzoneInput` эмитит `onAndChange` даже при устаревшем/отклонённом файле; `setFile` обнуляет `file.value` при невалидном файле поверх уже загруженной картинки.
4. **`P3` (UX `CropArea`):** угловые зоны захвата работают, но визуально прозрачны (отдельный компонент `D1CropArea`, не изменялся).
5. **`P3` (RTL bidi в общем `FieldCounter`) — RESOLVED (2026-12-22):** добавлен проп `dir?: boolean` (`"~dir": {}` в [FieldCounter/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/FieldCounter/properties.json), как у `Icon`), стили в [FieldCounter/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/FieldCounter/style.scss): по умолчанию `direction: ltr; unicode-bidi: isolate;`, с `--dir` — `direction: inherit; unicode-bidi: normal;`. Проверено в Chromium (`cb=fc-dir`).

---

## 4. Active Failure and Regression Log

- **[FAIL-001] `TC-VIS-001` / `TC-BND-001` (`P1`):** `.d1-fieldCounter` не рендерится на `D1InputImage` (`FieldLabelInclude.ts:206`). Статус: **RESOLVED (2026-12-22)** — проверено на `?cb=2` и Puppeteer (`600 / 2000`, `0 / 2097152`, `70 / 2097152`).
- **[FAIL-002] `TC-A11Y-001` (`P1`):** `aria-labelledby=null`, нет `role="group"`, нет `for`, невидимый фокус на `<input type="file">` при `--hasImage`. Статус: **RESOLVED (2026-12-22)** — проверено на `?cb=2` и Puppeteer.
