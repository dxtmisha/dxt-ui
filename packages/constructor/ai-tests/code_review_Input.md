# Код-ревью сущности: `Input` (`packages/constructor/src/constructors/Input`)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **99 → 100 / 100 (A)** (все 3 запрошенных `P3`-исправления применены)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`)

| Файл | Оценка | Примечание |
| --- | --- | --- |
| [FieldElementInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/Field/FieldElementInclude.ts) | 100 / 100 (A) | Зависимость (`6915ca5ee`), `isFunction`, `toFocus` |
| [FieldEventInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/Field/FieldEventInclude.ts) | 100 / 100 (A) | Зависимость (`3014ba479`), `watch` в `onMounted` |
| [FieldFormInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/Field/FieldFormInclude.ts) | 100 / 100 (A) | Зависимость (`6915ca5ee`), `toFocus` в `Form` |
| [MaskInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskInclude.ts) | 100 / 100 (A) | Зависимость (`30b655838`, `6915ca5ee`), `language` проброшен |
| [InputPassword.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/InputPassword.ts) | 100 / 100 (A) | Переключатель пароля |
| [InputDesignAbstract.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/InputDesignAbstract.tsx) | 100 / 100 (A) | Экспортируется из `Input/index.ts`, используется в `InputDesign` и `InputSocialDesign` |
| [InputDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/InputDesign.tsx) | 99 → 100 / 100 (A) | Переведено на `import type` |
| [Input.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts) | 99 → 100 / 100 (A) | Добавлен `toMaskValue()` с фильтрацией `NaN` |

| Категория сущности | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Полная декомпозиция на оркестратор `Input`, абстрактный рендерер `InputDesignAbstract`, `InputDesign` и `InputPassword` |
| Dependencies & Usages | A | Все изменённые зависимости (`Field*Include`, `MaskInclude`) актуальны; `InputDesignAbstract` переиспользуется в `InputSocialDesign` |
| Modernity vs Legacy | A | `mergeProps`, ленивая инстанциация `DesignLogicAbstract`, единый `toFocus(): void` |
| Component / Class / Hook Design | A | `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `style.scss` согласованы между `constructor` и `D1Input` |
| Security | A | Нет `v-html`/XSS/prototype pollution/ReDoS |
| Accessibility & ARIA | A | После рефакторинга `Field` (`d7d31813e`) `<label for="...">` очищен от иконочных лигатур и не синтезирует двойной клик |
| SSR & Isomorphism | A | Проверено в Node (`Input.ssr.test.ts` — 4/4) |
| Memory Safety | A | Очистка подписок/формы/таймеров через `DesignLifecycleAbstract` и `onScopeDispose` |
| Bugs & Edge Cases | A | Проверены `0`, `'0'`, `null`, `undefined`, отрицательные и дробные числа, `checkbox`/`radio`, `password` |
| Unit Tests | A | `Input` (`5/5` файлов) и связанные тесты зелёные |
| Project Rules | A | Двуязычный JSDoc, без `any`, без сокращений и алиасов, системные метки не нарушены |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

Применены по запросу разработчика:
1. [Input.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts) — добавлен метод `protected toMaskValue(value?: NumberOrString | null): string | undefined`, который отбрасывает `null`, `undefined` и `NaN` (не допуская `'NaN'` в `MaskInclude`), сохраняя `0` и строку `'NaN'`. Добавлен unit-тест в [Input.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/__tests__/Input.unit.test.ts).
2. [InputDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/InputDesign.tsx#L6-L12) — заменены `import { type ... }` на `import type { ... }`.
3. [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/index.ts#L3) и [InputSocialDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSocial/InputSocialDesign.tsx#L4) — добавлен `export * from './InputDesignAbstract'`, импорт в `InputSocialDesign.tsx` переведён на `'../Input'`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **Оставшаяся `P3` заметка:**
  1. [Input.ts:145](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts#L145) — `maxlength: this.props.maxlength ?? this.props.max` (осознанное поведение из `fd8510f97`).
  2. Вспомогательные файлы `props.ts`, `types.ts`, `basicTypes.ts`, `style.scss`, `properties.json`, а также обёртка `packages/d1/src/components/Ui/Input/D1Input.vue` полностью соответствуют контракту конструктора.
