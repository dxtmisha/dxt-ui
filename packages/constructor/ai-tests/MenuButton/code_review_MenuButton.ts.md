# Code Review: `MenuButton.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **A** (`98 -> 99 / 100`)
- **Файл**: `packages/constructor/src/constructors/MenuButton/MenuButton.ts`
- **Статус**: Повторная регрессионная проверка (Stage 4): подтверждён фикс `isFilled(this.props.icon)` для нормализации пустого объекта иконки (`{}`) в `ButtonInclude`. Ошибок уровней `P0`–`P3` не обнаружено.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | 100/100 | Корректное наследование от `MenuTriggerAbstract`; `MenuButtonConstructors` объявлен локально в `MenuButton.ts` (`ai-memory.md` #26), ключ `button` без суффикса `Constructor`. |
| Dependencies & Usages | 100/100 | Чистые зависимости (`isFilled`, `ConstrItems`, `ButtonInclude`, `MenuTriggerAbstract`, `SelectAbstractConstructors`), отсутствие циклических импортов. |
| Modernity vs Legacy | 100/100 | Используется фабричная стрелочная функция `() => ({ ... })` вместо getter-proxy объектов и устаревших `toBind`/`toBinds`. |
| Component / Class / Hook Design | 100/100 | `createConstructorItems()` корректно собирает `constructorItems` до вызова `initializeField()` в базовом классе; `label` намеренно не передаётся в `ButtonInclude`, чтобы избежать дублирования со слотом `#default`. |
| Security | N/A | Файл не обрабатывает HTML, URL, регулярные выражения, `postMessage` или внешние структуры данных. |
| Accessibility & ARIA | N/A | ARIA-атрибуты формируются в `Button`, `Menu` и `Window`. |
| SSR & Isomorphism | 100/100 | Отсутствуют обращения к DOM-глобалам и глобальному мутабельному состоянию. |
| Memory Safety | 100/100 | Нет ручных подписок, таймеров, слушателей событий или наблюдателей. |
| Bugs & Edge Cases | 100/100 | `icon` нормализуется через `isFilled(this.props.icon) ? this.props.icon : undefined`, поэтому `{}` / `{ icon: undefined }` не создают пустой `.d1-button__icon`. `disabled`, `readonly`, `iconTrailing` передаются реактивно. |
| Unit Tests | 96/100 | Покрыто в `MenuButton.unit.test.ts` (6 тестов, включая регресс-тест на `icon: {}`). Общий прогон: `4 files, 19 tests passed, 0 warnings`. |
| Project Rules | 100/100 | Ноль `any`, явный возвращаемый тип `ConstrItems<MenuButtonConstructors>`, двуязычный TSDoc `English / Russian`, отсутствие сокращений и алиасов. |

## 2. Applied Immediate Fixes

### Fix 1 (предыдущий раунд, подтверждено регрессом) — Нормализация `icon` через `isFilled` (`P1`)
- **Файл/строки**: `packages/constructor/src/constructors/MenuButton/MenuButton.ts:1,49`
- **Серьёзность**: `P1`
- **Категория**: `Bugs & Edge Cases`
- **Обоснование**: При передаче пустого объекта `icon: {}` в `MenuButton` дочерний `ButtonInclude` получал truthy-объект и рендерил пустой `.d1-button__icon` с лишним отступом.
- **Diff**:
```diff
-import type { ConstrItems } from '@dxtmisha/functional'
+import { isFilled, type ConstrItems } from '@dxtmisha/functional'
...
           () => ({
-            icon: this.props.icon,
+            icon: isFilled(this.props.icon) ? this.props.icon : undefined,
             disabled: this.props.disabled,
             readonly: this.props.readonly,
             iconTrailing: this.iconTrailing
           })
```
- **Результат тестов**: `npx vitest run src/constructors/MenuButton`: `4 passed (4), 19 passed (19), 0 warnings`; визуальный регресс `TC-VIS-004` / `TC-BND-001` подтвердил `emptyIconHasIconSpan: false`.

## 3. Detailed Findings & Bugs

Открытых дефектов уровней `P0`–`P3` в `packages/constructor/src/constructors/MenuButton/MenuButton.ts` не выявлено.
