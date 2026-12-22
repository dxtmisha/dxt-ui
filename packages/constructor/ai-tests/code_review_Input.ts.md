# Код-ревью: `Input.ts` (`packages/constructor/src/constructors/Input/Input.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **99 → 100 / 100 (A)** (исправлено `NaN` при передаче в `MaskInclude`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract` с 18 подконструкторами в алфавитном порядке |
| Dependencies & Usages | A | Все 4 изменённых зависимости (`FieldElementInclude`, `FieldEventInclude`, `FieldFormInclude`, `MaskInclude`) перепроверены — `100/100` |
| Modernity vs Legacy | A | Ленивые фабрики `() => this.i(...)`, `canCreate` для `form` и `password`, `mergeProps` в `binds` |
| Component / Class / Hook Design | A | Канонический порядок ключей `InputConstructors` и `constructorItems`, нет прокси-геттеров |
| Security | A | Нет инъекций, XSS или ReDoS |
| Accessibility & ARIA | A | Проброс `ariaLabel` пароля, `describedby`/`invalid` через `Field`, `toFocus()` в `form` |
| SSR & Isomorphism | A | Нет браузерных глобалов |
| Memory Safety | A | Осознанный eager-старт только для `event`, `validation`, `form`; остальные ленивые |
| Bugs & Edge Cases | A | `isNull(...)` сохраняет `0` и `''` при передаче в `MaskInclude`; смена `type` между `password` и `text` безопасна |
| Unit Tests | A | `Input.unit.test.ts` и `Input.test.ts` полностью покрывают ленивость, `0`, `'0'`, `password`, `match`, `form`, `Mask` |
| Project Rules | A | Двуязычный JSDoc, без `any`, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- [Input.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts) — добавлен метод `protected toMaskValue(value?: NumberOrString | null): string | undefined` (`isNull(value) || Number.isNaN(value) ? undefined : String(value)`), добавлен тест в [Input.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/__tests__/Input.unit.test.ts).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (семантика `maxlength` для числовых полей):** в [Input.ts:145](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts#L145) `maxlength: this.props.maxlength ?? this.props.max` передаёт числовой `max` (например `100`) в `FieldCounter` как лимит длины строки. Это осознанное изменение автора (`fd8510f97`: *«Исправлена работа maxlength в Input»*), оставлено без изменений.
