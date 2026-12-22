# Код-ревью файла: `Input.ts` (`packages/constructor/src/constructors/Input/Input.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **100 / 100 (A)** (полная регрессия, `2026-12-22`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `0` `P2`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract` из 18 ленивых зависимостей (`constructorItems`) |
| Dependencies & Usages | A | Ключи `constructorItems` и `InputConstructors` строго по алфавиту; DI через `constructors?: Partial<InputConstructors>` |
| Modernity vs Legacy | A | `mergeProps`, ленивые геттеры `() => this.i(...)`, `callInstance` для `canCreate`-зависимостей (`form`, `password`) |
| Component / Class / Hook Design | A | Порядок членов соблюдён (`constructorItems` → `constructor` → `get binds` → `protected toMaskValue`) |
| Security | A | Нет опасного рендеринга, `eval`, ReDoS или prototype pollution |
| Accessibility & ARIA | A | Локализованные `TextInclude` тексты для `match` и `password`; `attributes` + `validation` синхронизированы |
| SSR & Isomorphism | A | Нулевой прямой доступ к `window`/`document`; проверено `Input.ssr.test.ts` (`4/4`) |
| Memory Safety | A | Очистка подписок/формы управляется через `DesignLogicAbstract` и `effectScope` |
| Bugs & Edge Cases | A | `toMaskValue()` отбрасывает `null`, `undefined`, `NaN`, сохраняя `0`, `''` и строку `'NaN'`; `checkbox`/`radio` нормализуются в `text`; `inputAttrs.onInput` безопасно объединяется через `mergeProps` |
| Unit Tests | A | `Input.unit.test.ts` (`12/12`), `Input.test.ts` (`11/11`) |
| Project Rules | A | Двуязычный JSDoc, без `any`, без сокращений и алиасов, `<Name>Constructors` объявлен локально в `Input.ts` |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

Автоматические исправления не потребовались (код изначально чист).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **Заметка `P3` (подтверждённое поведение, не менять):**
  1. [Input.ts:145](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts#L145) — `maxlength: this.props.maxlength ?? this.props.max` (намеренное поведение из `fd8510f97`).
  2. [Input.ts:240](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts#L240) — `isZeroTrue = true` в `FieldValueInclude`: числовой `0` считается заполненным, что также удерживает `d1-field--isValue` при частичном вводе (`-0.00`) и предотвращает наложение плавающего `label` на текст.
