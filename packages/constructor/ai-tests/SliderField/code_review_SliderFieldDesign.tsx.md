# Code Review: `SliderFieldDesign.tsx`

- **Файл:** [SliderFieldDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/SliderFieldDesign.tsx)
- **Связанные тесты:** [SliderFieldDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/__tests__/SliderFieldDesign.test.ts) (`6/6`), [SliderField.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/__tests__/SliderField.test.ts) (`5/5`), [SliderField.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/__tests__/SliderField.ssr.test.ts) (`3/3`)

## 1. Executive Summary & Quality Score

- **Оценка:** **A (84 → 100 / 100)**
- Устранён `P1`-дефект потери `ariaLabel`, `textMin` и `textMax` при пробросе пропсов во встроенный компонент `Slider` (ползунки `<button role="slider">` теряли доступное имя), а также упорядочены `protected init*` методы (`initClasses` → `initExpose` → `initRender` → `initStyles`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Модульные публичные `render*` arrow-методы, прямой вызов `callInstance(...).render()`. |
| Dependencies & Usages | A (100) | `mergeProps` для объединения внешних и внутренних атрибутов, `ref: this.element` привязан. |
| Modernity vs Legacy | A (100) | Vue 3 `h`/`mergeProps`, нет legacy `toBind`/`toBinds` или `getRef`. |
| Component / Class / Hook Design | A (100) | Алфавитный порядок `initClasses` → `initExpose` → `initRender` → `initStyles`. |
| Security | A (100) | Нет `innerHTML`/`v-html`/небезопасных привязок. |
| Accessibility & ARIA | A (100) | Встроенный `Slider` получает `ariaLabel` (с откатом к `props.label`), `textMin`, `textMax`; числовые `<input>` получают `ariaInputMin`/`ariaInputMax`. |
| SSR & Isomorphism | A (100) | Детерминированный вывод в Node SSR (`3/3`). |
| Memory Safety | A (100) | Не создаёт слушателей, таймеров или наблюдателей. |
| Bugs & Edge Cases | A (100) | Явный `ariaLabel` имеет приоритет над `props.label`; `label: 0` сохраняется, `'   '` игнорируется. |
| Unit Tests | A (100) | Подключён `testWarnings.ts`, добавлены проверки проброса `ariaLabel`/`textMin`/`textMax` и `aria-invalid`/`aria-describedby` (`6/6`). |
| Project Rules | A (100) | Блок `// :classes [!]` не изменён; нет `any`, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

- **`SliderFieldDesign.tsx:8,268-274,361-428`** — **`P1` (`Accessibility & ARIA` / `Contract`) + `P2` (`Method Ordering`)**:
  - В `renderSlider()` добавлен проброс `ariaLabel` (с fallback на `String(this.props.label)` при `isFilledOrNumber(this.props.label)`), `textMin` и `textMax`.
  - Упорядочены `protected`-методы: `initClasses` → `initExpose` → `initRender` → `initStyles`.
  ```diff
  +  isFilledOrNumber,
  ...
             showThumbLabel: this.props.showThumbLabel,
             vertical: this.props.vertical,
             isSkeleton: this.props.isSkeleton,
  +          ariaLabel: this.props.ariaLabel ?? (isFilledOrNumber(this.props.label) ? String(this.props.label) : undefined),
  +          textMin: this.props.textMin,
  +          textMax: this.props.textMax,
             inputAttrs: this.props.showInput ? undefined : this.props.inputAttrs
  ```
- **`SliderFieldDesign.tsx:303-305`** — **`P2` (`Accessibility & ARIA` / Regression Re-Check)**:
  - Исправлена ошибка копирования: при переданном `this.props.ariaLabel` в `Slider` передавалось `ariaLabelledby: this.props.ariaLabel` (текст вместо ID элемента). Теперь при наличии `ariaLabel` или заполненного `label` передаётся `undefined`, а `fieldLabel.labelId` используется только для слота `#label`.
  ```diff
  -          ariaLabelledby: this.props.ariaLabel ?? (isFilledOrNumber(this.props.label) ? undefined : this.item.callInstance('fieldLabel', item => item.labelId)),
  +          ariaLabelledby: this.props.ariaLabel || isFilledOrNumber(this.props.label)
  +            ? undefined
  +            : this.item.callInstance('fieldLabel', item => item.labelId),
  ```
  - *Тесты:* `SliderFieldDesign.test.ts` (`6/6` с проверками `data-aria-labelledby`, `data-aria-describedby`, `data-aria-invalid`), `SliderField.test.ts` (`5/5`), `SliderField.ssr.test.ts` (`3/3`), `0` warnings.

## 3. Detailed Findings & Bugs

- **✅ `P1` — Потеря `ariaLabel`, `textMin`, `textMax` при рендере встроенного `Slider` (`SliderFieldDesign.tsx:246-272`)**
  - *Трасса воспроизведения:* `<D1SliderField label="Volume" />` (или `ariaLabel="Master"`, `multiple`, `textMin="From"`, `textMax="To"`) → `renderSlider()` не передаёт `ariaLabel`/`textMin`/`textMax` в `Slider` → `<button role="slider">` рендерится без `aria-label` (нарушение WCAG 4.1.2) и игнорирует локализованные тексты ползунков диапазона.
  - *Статус:* исправлено и покрыто тестами (`SliderFieldDesign.test.ts`, `SliderField.test.ts`, `SliderField.ssr.test.ts`).
- **✅ `P2` — Нарушение алфавитного порядка `protected`-методов (`initExpose` стоял до `initClasses`, `initStyles` — до `initRender`)**
  - *Статус:* исправлено (`initClasses` → `initExpose` → `initRender` → `initStyles`).
