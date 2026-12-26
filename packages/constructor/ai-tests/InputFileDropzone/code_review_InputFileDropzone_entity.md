# Code Review Entity: `InputFileDropzone` (`src/constructors/InputFileDropzone/`)

- **Сущность:** [packages/constructor/src/constructors/InputFileDropzone](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileDropzone) и обёртка [D1InputFileDropzone.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputFileDropzone/D1InputFileDropzone.vue)
- **Пофайловые отчёты:**
  - [code_review_InputFileDropzone.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputFileDropzone/code_review_InputFileDropzone.ts.md) — **A (66 → 98/100)**
  - [code_review_InputFileDropzoneDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputFileDropzone/code_review_InputFileDropzoneDesign.tsx.md) — **A (84 → 100/100)**
  - [code_review_InputFileDropzoneEvent.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputFileDropzone/code_review_InputFileDropzoneEvent.ts.md) — **A (90 → 100/100)**
  - [code_review_InputFileDropzoneFiles.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputFileDropzone/code_review_InputFileDropzoneFiles.ts.md) — **A (82 → 100/100)**
  - [code_review_InputFileDropzoneInclude.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/InputFileDropzone/code_review_InputFileDropzoneInclude.ts.md) — **A (96 → 96/100)**

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (74 → 99 / 100)**
- **Сводка проверок:**
  - Vitest (`src/constructors/InputFileDropzone`): **`7 files, 29 tests passed, 0 warnings`** ✅.
  - ESLint (`--fix` на всех изменённых `.ts`/`.tsx` файлах): **`0 errors, 0 warnings`** ✅.
  - Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) и обёртка `D1InputFileDropzone` (`D1InputFileDropzone.vue`, `props.ts`, `properties.json`, `styleToken.scss`) проверены и полностью согласованы; регенерация `properties.json` не требуется (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (99) | Чёткое разделение `InputFileDropzone` / `Design` / `Event` / `Files` / `Include`; `InputFileDropzoneConstructors` в оркестраторе; системные метки `// :* [!]` сохранены. |
| Dependencies & Usages | A (95) | Канонические `FieldLabelInclude.is` и `FieldMessageInclude.is`; `D1InputFileDropzone/props.ts` точно повторяет порядок дженериков `InputFileDropzonePropsBasic`. Ограничение `mergeProps` для `dropzoneAttrs.inputAttrs` зафиксировано в `shared_fixes_needed`. |
| Modernity vs Legacy | A (100) | Vue 3 `mergeProps`, TS 5, `DesignLogicAbstract`, `getElementId()` через `ServerStorage`/`useId`. |
| Component / Class / Hook Design | A (100) | Ленивая инициализация `label`/`message`, `getElement()` вместо повторного `expose`, отсутствие прокси-геттеров и пустых заглушек. |
| Security | A (100) | Нет `v-html`/`innerHTML`, безопасная фильтрация в `getObjectNoUndefined`, валидация `maxFileSize`. |
| Accessibility & ARIA | A (98) | `role="group"`, `aria-labelledby` через `labelId`, связь `<label for>` ↔ `<input id>`, `aria-describedby` и `aria-invalid="true"` на `<input type="file">`, возможность переопределения ARIA через `$attrs`. |
| SSR & Isomorphism | A (100) | `InputFileDropzone.ssr.test.ts` (Node без DOM, `ServerStorage.init`, 2 изолированных запроса) проходит без ошибок `Error Center`. |
| Memory Safety | A (100) | Устранены повторная аллокация `expose`-прокси и лишний `Array.from(files)`; нет утечек слушателей или таймеров. |
| Bugs & Edge Cases | A (100) | Исправлены `aria-labelledby`, `role="group"`, `message.canCreate`, `maxFileSize: NaN / < 0`, утечка слота `default` в `FieldLabel`, приоритет `$attrs`. |
| Unit Tests | A (100) | Добавлен `testWarnings.ts`, обновлены все 7 тестовых файлов (unit, integration, design, event, files, include, ssr) — 29/29 ✅. |
| Project Rules | A (100) | Двуязычный TSDoc с `@template`, порядок членов и методов, возврат `any` только в `*Slots`, без `any` в остальном коде, без сокращений. |

## 2. Applied Immediate Fixes

1. **`InputFileDropzone.ts:1-243` — `P1` — Accessibility & Bugs:** добавлен `role="group"`; исправлен `aria-labelledby` (`label.labelId` вместо `label.id`, защищён `hasLabel`); `label.canCreate` и `message.canCreate` переведены на канонические `FieldLabelInclude.is(this.props, undefined, this.slots)` и `FieldMessageInclude.is(this.props)`; добавлены `getDropzoneExtra()`, `getDropzoneInputAttrs()`, `getInputId()` для связи `<label for>` ↔ `<input id>` и `aria-describedby`/`aria-invalid="true"` на `<input type="file">` (с учётом `disabled` и `forceShowMessage`).
2. **`InputFileDropzoneDesign.tsx:23-174` — `P2` — Accessibility & Project Rules:** `this.item.aria` перенесён до `this.getAttrs()` в `mergeProps(...)`, проброс слотов в `FieldLabel` ограничен `{ label: this.slots.label }`, добавлены `@template` в TSDoc, методы упорядочены (`public render*` перед `protected init*`).
3. **`InputFileDropzoneEvent.ts:25-46` — `P2` — Performance & Ordering:** `this.dropzone().expose.open?.()` заменён на `this.dropzone().getElement()?.open?.()`, методы упорядочены (`onDropzoneInput`, `open`).
4. **`InputFileDropzoneFiles.ts:39-61` — `P1` — Bugs & Edge Cases:** добавлена защита `hasMaxFileSize` от `NaN` и отрицательных значений при сохранении `0` и `Infinity`; убран дублирующийся `Array.from(files)` с пропуском отсутствующих элементов.
5. **`__tests__/*` — `P2` — Unit / Integration / SSR Tests:** создан `testWarnings.ts`, исправлена инициализация `ServerStorage.init(() => storage)` в `InputFileDropzone.ssr.test.ts` (устранена ошибка `Storage context is missing`), исправлен `id` в `FieldMessageStub` в `InputFileDropzone.test.ts`, добавлены регрессионные проверки всех исправлений.

- **Результат верификации:** Vitest `7 files, 29 tests passed, 0 warnings`; ESLint `0 errors, 0 warnings`.

## 3. Detailed Findings & Bugs

- **✅ Все `P1`–`P2` дефекты внутри изолированной директории `InputFileDropzone` устранены** (см. подробности в пофайловых отчётах).
- **✅ Вспомогательные файлы и D1-обёртка:**
  - `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `properties.json`, `style.scss` — соответствуют контракту и правилам (`#body`/`#dropzone`/`~disabled`/`~readonly` без дизайн-токенов, `InputFileDropzoneSlots.default` возвращает `any`, `InputFileDropzonePropsInclude` синхронизирован с `InputFileDropzoneInclude.toBinds()`).
  - `D1InputFileDropzone.vue`, `D1InputFileDropzone/props.ts`, `D1InputFileDropzone/properties.json`, `D1InputFileDropzone/styleToken.scss` — полностью согласованы с конструктором. Высота `#body` (`{ref.spacing.64}`) соответствует паттерну `InputImage`, а внутренний `Dropzone` имеет `overflow-y: auto` и `justify-content: safe center` для масштабирования 200%.
- **⚠️ Вынесено в `shared_fixes_needed` (`P2`) — `packages/constructor/src/constructors/Dropzone/DropzoneInclude.ts`:** `ComponentIncludeAbstract.toBinds()` выполняет неглубокий `mergeProps(extra, props.dropzoneAttrs)`, из-за чего при передаче пользователем `dropzoneAttrs.inputAttrs` перезаписываются внутренние `extra.inputAttrs` (`id`, `aria-describedby`, `aria-invalid`) от родительского компонента (`InputFileDropzone` / `InputImage`). Рекомендуется объединять `extra?.inputAttrs` и `props.dropzoneAttrs?.inputAttrs` через `mergeProps` в `DropzoneInclude.toBinds()`.
