# Code Review: `Input.ts`

## 1. Executive Summary & Quality Score

- **Файл:** [Input.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts)
- **Оценка:** **98 / 100 (`A`)**
- **Автоисправления:** реализовано подключение фокусировки `() => this.i('elementItem').focus()` в `FieldFormInclude` (по запросу разработчика).
- **Статус финализации:** **Fast Track** (`0` `P0`/`P1`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чистый оркестратор `DesignLogicAbstract` с 18 зависимостями в алфавитном порядке. |
| Dependencies & Usages | 10/10 | Зависимости `password` и `form` закрыты `canCreate` и вызываются через `callInstance`. |
| Modernity vs Legacy | 10/10 | Все межклассовые ссылки передаются ленивыми фабриками `() => this.i(...)`. |
| Component / Class / Hook Design | 10/10 | Нет прокси-геттеров и пустых заглушек; в `get binds()` объединение через `mergeProps`. |
| Security | 10/10 | Нативные атрибуты и валидация делегированы `Field*` классам. |
| Accessibility & ARIA | 10/10 | ARIA, `inputMode`, `pattern`, `match` и `textShow`/`textHide` проброшены корректно. |
| SSR & Isomorphism | 10/10 | `Input.ssr.test.ts` проверяет отсутствие утечек DOM и изоляцию `ServerStorage`. |
| Memory Safety | 10/10 | Жизненный цикл и очистка управляются `DesignLogicAbstract`. |
| Bugs & Edge Cases | 9/10 | Числовой `0` и строка `"0"` сохраняются; `isNull(0)` = `false` → `String(0)` = `'0'`. Отмечен нюанс `maxlength: this.props.maxlength ?? this.props.max` (`P3`). |
| Unit Tests | 10/10 | [Input.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/__tests__/Input.unit.test.ts) и [Input.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/__tests__/Input.test.ts) покрывают ленивость, `form`, `password`, `mask`, `0`, `checkbox`/`radio`. |
| Project Rules | 10/10 | Двуязычный JSDoc, нет `any`, нет сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **[Input.ts:155-165](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts#L155-L165):** передан 5-й параметр `() => this.i('elementItem').focus()` в `FieldFormInclude` для единого метода `toFocus()` на `FormElementItem`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (наблюдение):** [Input.ts:145](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Input/Input.ts#L145) передаёт в `FieldInclude` `maxlength: this.props.maxlength ?? this.props.max`. Для `type="number"` с `max="100"` и `counterShow` верхняя числовая граница `100` может отображаться как лимит символов в счётчике. Не менялось без подтверждения, так как это может быть ожидаемым контрактом `Field`.
