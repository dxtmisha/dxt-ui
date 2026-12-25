# Код-ревью: `CheckboxDesign` (`packages/constructor/src/constructors/Checkbox/CheckboxDesign.tsx`)

## 1. Executive Summary & Quality Score

- **Оценка:** **79 / 100 (C) → 100 / 100 (A)** (после переноса `this.item.binds` на `<input>`, поддержки `aria-checked="mixed"` / DOM `.indeterminate`, и доработки `<input type="hidden">`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Наследует `DesignConstructorAbstract`, предоставляет точки расширения `renderChecked` / `renderCheckedItem` для `SwitchDesign` |
| Dependencies & Usages | A | Использует `AriaStaticInclude`, `isDomRuntime`, `Skeleton.getClassesListByDesign`, `Checkbox` |
| Modernity vs Legacy | A | `mergeProps`, `callInstance`, `callInstanceArray`, `callInstanceBoolean`, `isDomRuntime()` |
| Component / Class / Hook Design | A | Методы `render*` публичные, `init*` — `protected`, корректное `ref: this.element` |
| Security | A | Нет небезопасного рендеринга HTML |
| Accessibility & ARIA | A | `id`, `aria-labelledby`, `aria-describedby` привязаны к `<input>`; для `type === 'checkbox'` при отмеченном `indeterminate` выставляются `aria-checked="mixed"` и `.indeterminate` (в DOM); `SwitchDesign` синхронизирован и дополнительно получает `progress.aria` |
| SSR & Isomorphism | A | Клиентское свойство `indeterminate` ограничено `isDomRuntime()`, `Checkbox.ssr.test.ts` (4/4) подтверждает чистый HTML без `indeterminate=""` |
| Memory Safety | A | Нет ручных подписок |
| Bugs & Edge Cases | A | `<input type="hidden">` не рендерится без `name` и наследует `disabled` / `form` при наличии `name` |
| Unit Tests | A | `CheckboxDesign.test.ts` (10/10), `RadioDesign.test.ts` (8/8), `SwitchDesign.test.ts` (9/9), `Checkbox.ssr.test.ts` (4/4) пройдены |
| Project Rules | A | Маркеры `// :classes [!]` не нарушены, двуязычный JSDoc EN/RU |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`packages/constructor/src/constructors/Checkbox/CheckboxDesign.tsx:167-194, 267-276` (`P1` — `binds` на `<input>` вместо `<label>`):**
   - `this.item.binds` (`id`, `aria-labelledby`, `aria-describedby`) перенесён из `initRender()` (`<label>`) в `mergeProps(...)` метода `renderInput()` (`<input>`).
   - Параллельно обновлена переопределённая версия `SwitchDesign.renderInput()` (`packages/constructor/src/constructors/Switch/SwitchDesign.tsx:93-112`), получившая `this.item.binds` и `...this.item.callInstance('progress', item => item.aria.value)`.
2. **`packages/constructor/src/constructors/Checkbox/CheckboxDesign.tsx:168-193` (`P1` — семантика `indeterminate`):**
   - Для `this.props.indeterminate && this.item.i('value').boolean && this.item.type === 'checkbox'` добавлены `AriaStaticInclude.checked('mixed')` и `(isDomRuntime() ? { indeterminate: isIndeterminate } : {})`, обеспечивая корректное объявление `[checked=mixed]` в Accessibility Tree без артефактов на `Radio` / `Switch` и при SSR.
3. **`packages/constructor/src/constructors/Checkbox/CheckboxDesign.tsx:203-214` (`P2` — `<input type="hidden">` для нативных форм):**
   - `renderInputHidden()` возвращает `undefined`, если `this.props.name` не задан, а при наличии `name` пробрасывает `disabled: this.props.disabled` и `form: this.props.form`. Обновлён `@returns` JSDoc.
4. **Тесты:** обновлены `CheckboxDesign.test.ts` (10/10), `RadioDesign.test.ts` (8/8), `SwitchDesign.test.ts` (9/9), `Checkbox.ssr.test.ts` (4/4).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Активных замечаний `P0`–`P3` в `CheckboxDesign.tsx` нет.
