# Code Review: `SliderField.ts`

- **Файл:** [SliderField.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/SliderField.ts)
- **Связанные тесты:** [SliderField.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/__tests__/SliderField.unit.test.ts) (`8/8`), [SliderField.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/__tests__/SliderField.test.ts) (`5/5`), [SliderField.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/__tests__/SliderField.ssr.test.ts) (`3/3`)

## 1. Executive Summary & Quality Score

- **Оценка:** **A (86 → 100 / 100)**
- Добавлены `aria-invalid` и `aria-describedby` на числовые поля ввода (`ariaInputMin` / `ariaInputMax`) для соответствия WCAG 3.3.1/3.3.3, унифицирована проверка наличия `label` через `isFilledOrNumber`, упорядочены геттеры `ariaInputMin` → `ariaInputMax`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистый `DesignLogicAbstract`-оркестратор, алфавитные `SliderFieldConstructors` и `constructorItems`. |
| Dependencies & Usages | A (100) | Ленивые `() => this.i(...)`, `canCreate` + `callInstance`, `TextInclude`, нет proxy/stub геттеров. |
| Modernity vs Legacy | A (100) | Vue 3, TypeScript 5, `DesignLogicAbstract`. |
| Component / Class / Hook Design | A (100) | Порядок пары `ariaInputMin` → `ariaInputMax`, общий `protected getInputAria(bound)`. |
| Security | N/A | Не использует `innerHTML`/`v-html`/URL/RegExp. |
| Accessibility & ARIA | A (100) | `role="group"`, `aria-labelledby`, `aria-describedby` на корне; `aria-label`, `aria-invalid`, `aria-describedby` на числовых полях. |
| SSR & Isomorphism | A (100) | Безопасно выполняется в Node SSR без DOM-глобалей (`3/3`). |
| Memory Safety | A (100) | Все lifecycle-зависимости (`value`, `event`, `form`) корректно очищаются при размонтировании. |
| Bugs & Edge Cases | A (100) | Исправлены пробельный `label` и проброс состояния ошибки валидации на числовые `<input>`. |
| Unit Tests | A (100) | Подключён `testWarnings.ts`, добавлен тест `ariaInputMin`/`ariaInputMax` с `validationMessage`, `'   '` и `0` (`8/8`). |
| Project Rules | A (100) | Нет `any`, нет сокращений, двуязычный TSDoc, `SliderFieldConstructors` объявлен в `SliderField.ts`. |

## 2. Applied Immediate Fixes

- **`SliderField.ts:8,255-275,323-355`** — **`P1` (`Accessibility & ARIA`) + `P2` (`Component Design` / `Bugs & Edge Cases`)**:
  - Добавлен общий `protected getInputAria(bound: 'min' | 'max'): AriaList`, возвращающий `aria-label`, `aria-invalid` (при непустом `this.i('validation').message`) и `aria-describedby` (при наличии `fieldMessage.id`).
  - Геттеры упорядочены как пара `ariaInputMin` → `ariaInputMax`.
  - В `getInputAriaLabel` проверка `!isNull(this.props.label) && String(this.props.label) !== ''` заменена на `isFilledOrNumber(this.props.label)` (удалён ставший неиспользуемым импорт `isNull`).
  ```diff
  -  isNull
  +  isFilledOrNumber
  ...
  -  get ariaInputMax(): AriaList {
  -    return AriaStaticInclude.label(this.getInputAriaLabel('max'))
  -  }
  -
  -  get ariaInputMin(): AriaList {
  -    return AriaStaticInclude.label(this.getInputAriaLabel('min'))
  -  }
  +  get ariaInputMin(): AriaList {
  +    return this.getInputAria('min')
  +  }
  +
  +  get ariaInputMax(): AriaList {
  +    return this.getInputAria('max')
  +  }
  +
  +  protected getInputAria(bound: 'min' | 'max'): AriaList {
  +    return {
  +      ...AriaStaticInclude.label(this.getInputAriaLabel(bound)),
  +      ...AriaStaticInclude.invalid(Boolean(this.i('validation').message)),
  +      ...AriaStaticInclude.describedby(
  +        this.callInstance('fieldMessage', item => item.id)
  +      )
  +    }
  +  }
  ```
  - *Тесты:* `SliderField.unit.test.ts` — `8/8` passed, `0` warnings.

## 3. Detailed Findings & Bugs

- **✅ `P1` — Отсутствие `aria-invalid` и `aria-describedby` на числовых `<input>` при ошибке валидации (`SliderField.ts:255-270`)**
  - *Трасса воспроизведения:* `showInput: true, validationMessage: 'Range error'` → фокус на `<input type="number">` → скринридер не получает `aria-invalid="true"` и ссылку `aria-describedby` на текст ошибки.
  - *Статус:* исправлено через `getInputAria(bound)`, покрыто тестами в `unit`, `design` и `integration` наборах.
- **✅ `P2` — Пробельный `label` учитывался в `aria-label` числовых полей и порядок `ariaInputMax` перед `ariaInputMin` (`SliderField.ts:255-325`)**
  - *Статус:* исправлено через `isFilledOrNumber` и переупорядочивание `ariaInputMin` → `ariaInputMax`.
