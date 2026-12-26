# Code Review: `Dropzone.ts`

## 1. Executive Summary & Quality Score

- **Оценка:** **A (84 → 100 / 100)**
- **Файл:** [Dropzone.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/Dropzone.ts)
- **Сводка проверок:** `eslint --fix` — `0` ошибок/предупреждений; Vitest `Dropzone` — `8/8` файлов, `70/70` тестов, `0` warnings/errors.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистый оркестратор `DesignLogicAbstract`, ленивые `constructorItems`, `canCreate` + `callInstance`, `conditions` для `files`. |
| Dependencies & Usages | A (100) | Алфавитный порядок `DropzoneConstructors` и `constructorItems`, передача коллбэков без ранних `this.i(...)`. |
| Modernity vs Legacy | A (100) | TypeScript 5, чистые фабрики, нет `toBind`/`getRef`. |
| Component / Class / Hook Design | A (100) | `DescriptionInclude` рендерится тегом `span` внутри `<label>`, `aria-describedby` прокидывается в `DropzoneInput`. |
| Security | A (100) | Нет `innerHTML`, `eval`, небезопасных URL или глобального состояния. |
| Accessibility & ARIA | A (100) | Исправлена вложенность `<div>` внутри `<label>` (`'span'`), `aria-describedby` связан с `<input type="file">`. |
| SSR & Isomorphism | A (100) | Нет прямых обращений к `window`/`document`, локализация через `TextInclude` + `ServerStorage`. |
| Memory Safety | A (100) | Все жизненные циклы делегированы `DesignLifecycleAbstract`. |
| Bugs & Edge Cases | A (100) | `getLabel()` проверяет `isFunction(this.slots?.default)`, корректно сохраняет `0`. |
| Unit Tests | A (100) | `Dropzone.unit.test.ts` (13 тестов), `Dropzone.test.ts` (10 тестов), `Dropzone.ssr.test.ts` (5 тестов). |
| Project Rules | A (100) | Нет `any`, нет сокращений, двуязычный TSDoc, соблюдены все правила `ai-memory.md`. |

## 2. Applied Immediate Fixes

1. **`P1` — Невалидная HTML5-вложенность (`<div>` внутри `<label>`):** [Dropzone.ts:L66-L75](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/Dropzone.ts#L66-L75)
   - **Категория:** Accessibility & ARIA / HTML5 Validity
   - **Обоснование:** `DescriptionInclude` по умолчанию рендерит `<div>`, что нарушает модель содержимого `<label>` (допустим только phrasing content). Передача `'span'` 5-м аргументом устраняет нарушение без визуальных изменений (родитель `<label>` использует `@include ui.flexY`).
   ```diff
       description: {
         item: DescriptionInclude,
         canCreate: () => DescriptionInclude.is(this.props, this.slots),
         parameters: () => [
           this.props,
           this.naming,
           this.slots,
   -       () => this.callInstance('skeleton', item => item)
   +       () => this.callInstance('skeleton', item => item),
   +       'span'
         ]
       },
   ```
   - **Тест:** пройдено (`Dropzone.unit.test.ts`, `Dropzone.test.ts`, `Dropzone.ssr.test.ts`).

2. **`P2` — Передача `descriptionId` в `DropzoneInput` для `aria-describedby`:** [Dropzone.ts:L104-L114](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/Dropzone.ts#L104-L114)
   - **Категория:** Accessibility & ARIA
   - **Обоснование:** Скринридеры при фокусе на `<input type="file">` не всегда наследуют `aria-describedby` с родительского `<label>`. Передан ленивый геттер ID описания.
   ```diff
       input: {
         item: DropzoneInput,
         parameters: () => [
           this.props,
           () => this.i('events'),
           () => this.i('files'),
   -       this.emits
   +       this.emits,
   +       () => this.callInstance('description', item => item.is ? item.id : undefined)
         ]
       },
   ```
   - **Тест:** пройдено (`Dropzone.test.ts`).

3. **`P2` — Согласованная проверка `slots.default`:** [Dropzone.ts:L238-L246](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/Dropzone.ts#L238-L246)
   - **Категория:** Bugs & Edge Cases
   - **Обоснование:** `LabelInclude.hasSlot()` проверяет `isFunction(slots.default)`. Замена truthy-проверки на `isFunction(this.slots?.default)` защищает от некорректного не-функционального значения слота.
   ```diff
   - if (this.slots?.default) {
   + if (isFunction(this.slots?.default)) {
       return undefined
     }
   ```
   - **Тест:** пройдено (`Dropzone.unit.test.ts`).

## 3. Detailed Findings & Bugs

- ✅ **`P1` (`Dropzone.ts:66-75`):** `DescriptionInclude` рендерил `<div>` внутри `<label>`. Исправлено передачей `'span'`.
- ✅ **`P2` (`Dropzone.ts:104-114`):** `descriptionId` не передавался на `<input type="file">`. Исправлено через ленивый коллбэк.
- ✅ **`P2` (`Dropzone.ts:241`):** truthy-проверка `this.slots?.default` вместо `isFunction(...)`. Исправлено.
- ✅ **`P0` (`Dropzone.ts:163-166`, Stage 4 regression re-check):** Удалён недопустимый `aria-readonly="true"` с корневого `<label>` (`axe-core: aria-allowed-attr`). Нативный `<input type="file">` по-прежнему получает `disabled` при `readonly` через `DropzoneInput.ts`. Проверено в Chrome (`0` нарушений `axe-core` внутри `.d1-dropzone` в Light & Dark), Firefox и WebKit (`aria-readonly: null`, `input.disabled: true`).
- ℹ️ **Примечание по контракту ARIA (`Dropzone.aria`):** на корневом `<label>` сохраняются `aria-disabled`, `aria-labelledby`, `aria-describedby` для совместимости с публичным контрактом `Dropzone.aria` / `Dropzone.binds` (не вызывают нарушений `axe-core`).
