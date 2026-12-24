# Код-ревью: `MaskRight`

## 1. Резюме и оценка качества

- **Файл:** [MaskRight.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskRight.ts)
- **Связанные тесты:** [MaskRight.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskRight.test.ts) (9 из 9 пройдены)
- **ESLint:** 0 ошибок и 0 предупреждений
- **Итоговая оценка:** **100 / 100 (Класс: `A`)**

Класс `MaskRight` (`MaskRight.ts:12-49`) инкапсулирует правила выравнивания значения маски вправо и по концу строки с учётом `align`, направления `dir` и типов маски (`currency`, `number-format`). Код минималистичен, не содержит побочных эффектов и точно соответствует контрактам `Mask`, `MaskControl`, `MaskEvent` и `style.scss`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чёткая декомпозиция правил выравнивания с ленивым DI `() => MaskType` и `Readonly<MaskProps>` (`MaskRight.ts:20-23`). |
| Dependencies & Usages | 10/10 | Только `import type` (`MaskType`, `MaskProps`); используется в `Mask.ts:424`, `MaskControl.ts:61` и `MaskEvent.ts:675`. |
| Modernity vs Legacy | 10/10 | Чистый TypeScript 5+, явные типы возврата, никаких устаревших паттернов. |
| Component / Class / Hook Design | 10/10 | Короткие логические предикаты `isEnd()` и `isRight()` с корректным short-circuit вычислением без лишнего обращения к `type()`. |
| Security | N/A | Читает только нормализованные пропсы и тип маски; не работает с пользовательским вводом или DOM. |
| Accessibility & ARIA | N/A | Вычисляет флаги выравнивания без изменения DOM/ARIA. |
| SSR & Isomorphism | 10/10 | Детерминированная чистая логика без браузерных API и общего состояния. |
| Memory Safety | 10/10 | Нет подписок, таймеров, кэшей и изменяемого внутреннего состояния. |
| Bugs & Edge Cases | 10/10 | Явный `align: 'left'` корректно отключает `isEnd()`/`isRight()`, `currencyHide: true` отключает конец только в LTR, `align: 'right'` активирует `isRight()` независимо от `isEnd()`. |
| Unit Tests | 10/10 | 9 тестов в `MaskRight.test.ts:1-111` покрывают `ltr`/`rtl`, `align: left/center/right`, `currency` + `currencyHide`, `number-format`, short-circuit без вызова `getType`, типы и изоляцию. |
| Project Rules | 10/10 | Порядок членов (`constructor` -> `isEnd` -> `isRight`), двуязычный JSDoc (EN/RU), нет сокращений и `any`. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не требовались (код изначально чист).

## 3. Детальные замечания и дефекты (`P0`–`P3`)

Критических (`P0`), значительных (`P1`), минорных (`P2`) и стилистических (`P3`) проблем не выявлено.

### Проверенные сценарии и факты

1. **Согласованность правил выравнивания с потребителями (`MaskRight.ts:32-48`):**
   - `isEnd()` (`MaskRight.ts:32-38`) возвращает `true` при `props.align !== 'left'`, если задано `dir === 'rtl'`, активен `currency` без `currencyHide` или активен `number-format`. Это напрямую управляет CSS-классом `--end` в `Mask.ts:424` (`style.scss:134-137`).
   - `isRight()` (`MaskRight.ts:46-48`) объединяет явный `align === 'right'` и `isEnd()`, обеспечивая заполнение хвостовых плейсхолдеров в `MaskControl.basic` (`MaskControl.ts:61-68`) и ограничение позиции курсора в `MaskEvent.makeToEnd` (`MaskEvent.ts:675-688`).
   - При `align === 'left'` условие `this.props.align !== 'left'` отсекает вызов `this.type()`, сохраняя ленивость зависимости `MaskType`.
2. **Соответствие правилам проекта (`MaskRight.ts:1-49`):**
   - Методы отсортированы строго в группе `is...` по алфавиту (`isEnd` -> `isRight`).
   - Двуязычный JSDoc и явные возвращаемые типы присутствуют на всех элементах.
