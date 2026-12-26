# Code Review Entity: `Dropzone` (`src/constructors/Dropzone/`)

- **Сущность:** [packages/constructor/src/constructors/Dropzone](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone) и обёртка [D1Dropzone.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Dropzone/D1Dropzone.vue)
- **Пофайловые отчёты:**
  - [code_review_Dropzone.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Dropzone/code_review_Dropzone.ts.md) — **A (84 → 100 / 100)**
  - [code_review_DropzoneDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Dropzone/code_review_DropzoneDesign.tsx.md) — **A (96 → 100 / 100)**
  - [code_review_DropzoneEvents.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Dropzone/code_review_DropzoneEvents.ts.md) — **A (88 → 100 / 100)**
  - [code_review_DropzoneFiles.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Dropzone/code_review_DropzoneFiles.ts.md) — **A (95 → 100 / 100)**
  - [code_review_DropzoneInclude.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Dropzone/code_review_DropzoneInclude.ts.md) — **A (100 / 100)**
  - [code_review_DropzoneInput.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Dropzone/code_review_DropzoneInput.ts.md) — **A (74 → 100 / 100)**

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (82 → 100 / 100)**.
- **Сводка проверок:**
  - Vitest (`src/constructors/Dropzone`): **`8/8` файлов, `70/70` тестов, `0` warnings / `0` errors** ✅ (включая новый `testWarnings.ts`).
  - `eslint --fix` по всем изменённым и созданным файлам `Dropzone`: **`0` ошибок, `0` предупреждений** ✅.
  - Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `index.ts`, `style.scss`) и D1-обёртка (`D1Dropzone.vue`, `properties.json`, `props.ts`, `styleToken.scss`) проверены на согласованность контракта, токенов и системных меток `// :* [!]`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чёткое разделение `Dropzone` / `DropzoneDesign` / `DropzoneEvents` / `DropzoneFiles` / `DropzoneInclude` / `DropzoneInput`; все зависимости ленивые и через DI. |
| Dependencies & Usages | A (100) | Согласованы потребители `InputImage` и `InputFileDropzone`; внешние контракты `DropzoneInclude`, `DropzonePropsInclude`, `DropzoneEmits` не нарушены. |
| Modernity vs Legacy | A (100) | `DesignLogicAbstract`, `DesignLifecycleAbstract`, `shallowRef`, `toRaw`, `mergeProps`, чистые `import type`. |
| Component / Class / Hook Design | A (100) | Системные метки `// :type [!]`, `// :default [!]`, `// :classes [!]` не изменены; `properties.json` не требовал перегенерации. |
| Security | A (100) | Нет XSS, prototype pollution, ReDoS или утечек данных; строгая фильтрация типов файлов. |
| Accessibility & ARIA | A (100) | Исправлены: `<span>` вместо `<div>` внутри `<label>`, `aria-describedby` на `<input type="file">`, видимый `:focus-visible` контур (`outline-offset: -2px`), `forcedColorsFocus`/`Selected`/`Disabled`, `mediaPrefersReducedMotion`. |
| SSR & Isomorphism | A (100) | `Dropzone.ssr.test.ts` (5/5) проходит в Node без браузерных глобалов, с изоляцией `ServerStorage` / `TextInclude`. |
| Memory Safety | A (100) | Watchers в `DropzoneFiles` регистрируются через `registerWatch` и очищаются через `stopAll()`. |
| Bugs & Edge Cases | A (100) | Закрыты `accept="*/*"`, WebIDL `TypeError` в `clear()`, фильтрация не-файлов в `DropzoneEvents`, `toRaw()` в `DropzoneFiles.set()`, `isFunction(this.slots?.default)`. |
| Unit Tests | A (100) | Добавлен `testWarnings.ts`, подключён во всех 8 тестовых файлах, добавлены регрессионные тесты на все исправления. |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc, сохранены `z-index: 8` и `z-index: 18` (`ai-memory.md` #28), `D1Dropzone` не требует изменений. |

## 2. Applied Immediate Fixes

1. **`P1` — `accept="*/*"` отклонял все файлы:** [DropzoneInput.ts:L164-L168](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts#L164-L168) — добавлен ранний возврат `true` для `token === '*/*'`. Тест: `DropzoneInput.test.ts`, `Dropzone.test.ts` ✅.
2. **`P1` — WebIDL `TypeError` в `DropzoneInput.clear()`:** [DropzoneInput.ts:L117-L127](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts#L117-L127) — присваивание `files = null` обёрнуто в `try/catch`. Тест: `DropzoneInput.test.ts` ✅.
3. **`P1` — Невалидная вложенность `<div>` внутри `<label>`:** [Dropzone.ts:L66-L75](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/Dropzone.ts#L66-L75) — передан тег `'span'` в `DescriptionInclude`. Тест: `Dropzone.unit.test.ts`, `Dropzone.test.ts`, `Dropzone.ssr.test.ts` ✅.
4. **`P1` — Невидимый фокус на `<input type="file">` (`opacity: 0`):** [style.scss:L41-L65](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/style.scss#L41-L65) — добавлен `&:has(> &__input:focus-visible)` с `outline-style: solid; outline-width: 2px; outline-offset: -2px;` и `@include ui.forcedColorsFocus`.
5. **`P2` — Связка `aria-describedby` на `<input type="file">`:** [Dropzone.ts:L104-L114](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/Dropzone.ts#L104-L114), [DropzoneInput.ts:L32-L70](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts#L32-L70), [L197-L221](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts#L197-L221) — дедупликация и объединение внешнего и внутреннего `aria-describedby`. Тест: `DropzoneInput.test.ts`, `Dropzone.test.ts` ✅.
6. **`P2` — Игнорирование non-file drag и `preventDefault()` в `onDragenter`:** [DropzoneEvents.ts:L43-L92](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneEvents.ts#L43-L92). Тест: `DropzoneEvents.test.ts` ✅.
7. **`P2` — `toRaw()` в `DropzoneFiles.set()`:** [DropzoneFiles.ts:L105-L115](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneFiles.ts#L105-L115). Тест: `DropzoneFiles.test.ts` ✅.
8. **`P2` — `isFunction(this.slots?.default)` в `Dropzone.getLabel()`:** [Dropzone.ts:L241](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/Dropzone.ts#L241). Тест: `Dropzone.unit.test.ts` ✅.
9. **`P2` — Доступность и UX в `style.scss`:** [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/style.scss) — `cursor: pointer` на `&__input`, `forcedColorsSelected` на `&--enter`, `forcedColorsDisabled` на `&--disabled`, `@include ui.mediaPrefersReducedMotion { transition-duration: 0s; }`.
10. **`P2` — `@template` в `DropzoneDesign.tsx` и `P3` — `import type` / `NumberOrString`:** [DropzoneDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneDesign.tsx), [basicTypes.ts:L27](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/basicTypes.ts#L27).
11. **Тестовая инфраструктура:** создан [testWarnings.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/__tests__/testWarnings.ts) и подключён во всех 8 тестовых файлах `Dropzone`.

## 3. Detailed Findings & Bugs

- Все подтверждённые замечания `P1`–`P3` устранены на уровне первопричины (✅).
- **Проверка вспомогательных файлов и D1:**
  - `properties.json` (constructor и d1) корректны, перегенерация не требуется (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`).
  - `props.ts` и `types.ts` имеют нетронутые блоки системных меток `// :* [!]`.
  - `index.ts` экспортирует все 9 модулей в алфавитном порядке.
  - `D1Dropzone.vue` и `styleToken.scss` полностью соответствуют контракту конструктора; пересборка `constructor` и `d1` выполнена перед регресс-прогоном Stage 4.
- **Информационные заметки (контракт сохраняется намеренно):**
  - `Dropzone.aria` отдаёт `aria-disabled`, `aria-labelledby`, `aria-describedby` на корневом `<label>` (недопустимый `aria-readonly` удалён в `Dropzone.ts:163-166`, подтверждено `0` нарушениями `axe-core` внутри `.d1-dropzone` в Light & Dark); `aria-describedby` дополнительно проброшен на `<input type="file">`.
  - `DropzoneInput.onClick` очищает нативный `input.files` перед открытием системного диалога (см. `code_review_DropzoneInput.ts.md`).
