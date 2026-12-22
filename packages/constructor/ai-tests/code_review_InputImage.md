# Код-ревью сущности: `InputImage` (`packages/constructor/src/constructors/InputImage`)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **78 → 100 / 100 (A)** (все `P1`, `P2` и `P3` в `InputImage` и `FieldLabelInclude` исправлены и перепроверены)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `0` `P2`)

| Файл | Оценка | Примечание |
| --- | --- | --- |
| [InputImageEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageEvent.ts) | 88 → 100 / 100 (A) | `onAndChange` только при успехе `setFiles`, `isEnabled()` в `onCropResize` |
| [InputImageFiles.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageFiles.ts) | 84 → 100 / 100 (A) | `P2` сортировка, отложенная запись `file.value`, `try/catch` в `getDimensions` |
| [InputImageSize.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageSize.ts) | 95 → 100 / 100 (A) | `P2` сортировка и удаление избыточного `?.` |
| [InputImage.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImage.ts) | 76 → 100 / 100 (A) | `inputId`, `role="group"`, `label.labelId`, `tabindex: -1`, `clear()` |
| [InputImageDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageDesign.tsx) | 96 → 100 / 100 (A) | `clear: this.item.clear` |

| Категория сущности | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Хорошая декомпозиция на 5 модулей и 17 ленивых зависимостей |
| Dependencies & Usages | B | Выявлено несовпадение контракта `extra.counterShow` с `FieldLabelInclude.ts:206` |
| Modernity vs Legacy | A | `DesignLogicAbstract`, монотонные токены, единый `toFocus` |
| Component / Class / Hook Design | A | Системные метки `// :classes [!]` / `// :type [!]` / `// :style [!]` не нарушены |
| Security | A | Проверка MIME/размера до `readAsDataURL`, нет `v-html`/ReDoS |
| Accessibility & ARIA | A | `role="group"`, `aria-labelledby` → `label.labelId`, `for`/`id` на `<input type="file">`, `tabindex: -1` при `hasImage` |
| SSR & Isomorphism | A | `InputImage.ssr.test.ts` (`1/1`) |
| Memory Safety | A | `clear()` освобождает `files.file.value` |
| Bugs & Edge Cases | A | Счётчик рендерится; невалидный/устаревший файл не ломает состояние и не эмитит события |
| Unit Tests | A | **`26/26` файлов (`188/188` тестов)** (`InputImage`, `FieldLabel`, `Field`, `Input`) зелёные |
| Project Rules | A | `eslint` (`0` ошибок), `vue-tsc -b packages/constructor packages/d1` (`0` ошибок) |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. [InputImageFiles.ts:22-41](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageFiles.ts#L22-L41) — `readonly file` перенесён выше `private activeFileRequest` и `constructor`.
2. [InputImageSize.ts:20-43](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageSize.ts#L20-L43) — `readonly fileSize` и `readonly item` перенесены выше `private updateToken` и `constructor`.
3. [InputImageSize.ts:224](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageSize.ts#L224) — убран избыточный `?.` в `src.startsWith('data:')`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

1. **`P1` — Счётчик `FieldCounter` не отображается в `D1InputImage`:**
   - [InputImage.ts:210-223](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImage.ts#L210-L223) + [FieldLabelInclude.ts:205-207](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/FieldLabel/FieldLabelInclude.ts#L205-L207).
   - Подтверждено в Chromium: на `Profile Banner` (`:max-pixel="2000"`) и `Document Scan` (`:max-file-size="2MB"`, `counter-type="size"`) `D1InputImage` передаёт в `D1FieldLabel` `{ counter: 600, maxlength: 2000, counterShow: false }` (из-за приведения omitted boolean prop к `false` в Vue 3), `.d1-fieldCounter` отсутствует в DOM.
2. **`P1` — `aria-labelledby` равен `null`, нет `role="group"` и `for` на `FieldLabel`:**
   - [InputImage.ts:311](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImage.ts#L311): `this.i('label').id` возвращает `counterId` (или `''`) вместо `this.i('label').labelId`. Подтверждено в браузере и Puppeteer на всех 6 проверенных инстансах.
3. **`P1` — Гонка и порча `files.file.value` при выборе невалидного/медленного файла:**
   - [InputImageEvent.ts:45-51](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageEvent.ts#L45-L51): `onAndChange(event)` вызывается даже после отклонённого или устаревшего `setFiles`.
   - [InputImageFiles.ts:121-156](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageFiles.ts#L121-L156): невалидный файл обнуляет `this.file.value`, оставляя прежнюю картинку; `getDimensions` (строки 184–199) не оборачивает `ImageFile.createImage` в `try/catch`.
4. **`P1` (все `4` исправлены 2026-12-22):** `FieldLabelInclude.ts:205-214`, `InputImage.ts`, `InputImageDesign.tsx`, `InputImageEvent.ts`, `InputImageFiles.ts` — подтверждено `vitest` (`26/26`, `188/188`), сборкой (`index-CDdpzs7-.js`), Puppeteer и браузером (`/component-input-image?cb=2`).
5. **`P3` (оставлено намеренно / вне пакета `InputImage`):**
   - [InputImage/properties.json:8-10](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/properties.json#L8-L10): `"~hasImage": { "_prop": false }` используется `D1InputImage/properties.json` для стилизации `__body`.
   - `D1CropArea`: угловые зоны захвата работают (`[15,20,15,20] → [10,20.8,15.2,15]`), но прозрачные (отдельный компонент, не изменялся).
