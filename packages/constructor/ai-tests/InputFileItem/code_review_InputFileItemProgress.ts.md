# Code Review: `InputFileItemProgress.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`80 -> 97 / 100`)
- **Файл**: `packages/constructor/src/constructors/InputFileItem/InputFileItemProgress.ts`
- **Статус**: Исправлены P2-дефекты (`isDeterminate()` при `value: undefined`, `isObjectNotArray`, фабрики зависимостей и алфавитный порядок параметров); `InputFileItemProgress.test.ts` (12/12) зелёный.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Зависимости переведены на фабрики `() => ...` в алфавитном порядке (`appearance`, `file`, `status`). |
| Dependencies & Usages | 10/10 | Переиспользует `isObjectNotArray` и `toNumber`. |
| Modernity vs Legacy | 10/10 | Чистый TypeScript без `any`. |
| Component / Class / Hook Design | 10/10 | Порядок методов: геттеры `max`, `progressProps`, `value`, затем `isDeterminate`. |
| Security | 10/10 | Без уязвимостей. |
| Accessibility & ARIA | N/A | Атрибуты прогресса формирует `Progress`. |
| SSR & Isomorphism | 10/10 | Полностью изоморфный класс. |
| Memory Safety | 10/10 | Нет подписок и таймеров. |
| Bugs & Edge Cases | 9.5/10 | `{ visible: true, value: undefined }` остаётся неопределённым (indeterminate); `value: 0` сохраняется. |
| Unit Tests | 10/10 | Добавлены кейсы `value: 0` и `value: undefined` + `testWarnings`. |
| Project Rules | 9.5/10 | `Readonly<InputFileItemPropsBasic>`, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

1. **`InputFileItemProgress.ts` (`P2`, Bugs & Edge Cases / Architecture / Project Rules)**
   - **Причина**: Проверка `'value' in this.props.loading` ошибочно считала `{ visible: true, value: undefined }` определённым прогрессом (`0 / size`); использовался `isObject` вместо `isObjectNotArray`; зависимости передавались прямыми экземплярами в неалфавитном порядке (`file`, `appearance`, `status`).
   - **Исправление**:
     ```diff
     -import { isObject, toNumber } from '@dxtmisha/functional'
     +import { isObjectNotArray, toNumber } from '@dxtmisha/functional'
     ```
     ```diff
     -    protected readonly props: InputFileItemPropsBasic,
     -    protected readonly file: InputFileItemFile,
     -    protected readonly appearance: InputFileItemAppearance,
     -    protected readonly status: InputFileItemStatus
     +    protected readonly props: Readonly<InputFileItemPropsBasic>,
     +    protected readonly appearance: () => InputFileItemAppearance,
     +    protected readonly file: () => InputFileItemFile,
     +    protected readonly status: () => InputFileItemStatus
     ```
     ```diff
       isDeterminate(): boolean {
     -    return isObject(this.props.loading) && 'value' in this.props.loading
     +    return isObjectNotArray(this.props.loading)
     +      && this.props.loading.value !== undefined
       }
     ```
   - **Проверка**: `InputFileItemProgress.test.ts` (12/12) прошёл с 0 предупреждений.

## 3. Detailed Findings & Bugs

- **✅ P2 — `InputFileItemProgress.ts`**: `loading: { visible: true, value: undefined }` давал `isDeterminate() === true`, проставляя `value: 0` и `max: file.size`. Исправлено на `isObjectNotArray` + `value !== undefined`.
- **✅ P2 — `InputFileItemProgress.ts`**: Прямые зависимости и неалфавитный порядок аргументов, отсутствие `Readonly<>`. Исправлено.
