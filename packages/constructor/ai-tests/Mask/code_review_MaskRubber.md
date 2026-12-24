# Код-ревью: `MaskRubber`

## 1. Резюме и оценка качества

- **Файл:** [MaskRubber.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskRubber.ts)
- **Связанные тесты:** [MaskRubber.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskRubber.test.ts) (14 из 14 пройдены)
- **ESLint:** 0 ошибок и 0 предупреждений
- **Итоговая оценка:** **100 / 100 (Класс: `A`)**

Класс `MaskRubber` (`MaskRubber.ts:24-162`) управляет «резиновыми» (динамически расширяемыми) группами символов маски, определяет символы перехода (`isTransition`), хранит объединение инструкций из `MaskFormat` и `MaskSpecial` и координирует расширение/сокращение в `MaskRubberItem` и `MaskRubberTransition`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чёткое разделение ролей между `MaskRubber`, `MaskRubberItem`, `MaskRubberTransition`, `MaskFormat`, `MaskMatch`, `MaskSpecial` и `MaskType` через ленивый DI (`MaskRubber.ts:34-44`). |
| Dependencies & Usages | 10/10 | Переиспользует утилиты `@dxtmisha/functional` (`getColumn`, `isArray`, `isSelected`, `isString`, `replaceRecursive`); используется в `MaskData.ts:112,373` и `MaskView.ts:148`. |
| Modernity vs Legacy | 10/10 | Использует `computed`, `ReadonlySet<string>` для поиска `O(1)` в `isTransition` (`MaskRubber.ts:71,81-83`) и `Object.hasOwn` против прототипных ключей. |
| Component / Class / Hook Design | 10/10 | Не мутирует переданные данные `FieldMasks`, возвращает `this` в `reset()`, аккуратно разделяет вычисления в `computed`. |
| Security | 10/10 | Безопасный доступ к словарям через `Object.hasOwn(list, groupName)` (`MaskRubber.ts:94`) и `Object.hasOwn(data, groupName)` (`MaskRubber.ts:114`), исключающий доступ к `toString`/`constructor`. |
| Accessibility & ARIA | N/A | Чистая логика управления резиновыми группами маски без DOM/ARIA. |
| SSR & Isomorphism | 10/10 | Отсутствуют браузерные API и глобальное состояние уровня модуля. |
| Memory Safety | 10/10 | Все структуры ограничены локальными `computed`, отсутствуют таймеры, слушатели и неограниченные кэши. |
| Bugs & Edge Cases | 10/10 | Корректно обрабатывает `transitionChar` как строку и массив, `maxLength`, не-резиновые группы (`rubber: false`), отсутствие группы и флаг `rubberTransition.isChar` при вставке. |
| Unit Tests | 10/10 | 14 тестов в `MaskRubber.test.ts:1-348` покрывают `get` (включая прототипные ключи), `isTransition`, слияние с `format.rubber`, `transitionChar`, `maxLength`, `rubber: false`, `reset`, `pop`, изоляцию и `expectTypeOf`. |
| Project Rules | 10/10 | Порядок членов соблюдён (`constructor` -> `computed` -> `isTransition` -> `get` -> `update` -> `reset` -> `pop`), двуязычный JSDoc (EN/RU), нет сокращений и `any`. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не требовались (код изначально чист).

## 3. Детальные замечания и дефекты (`P0`–`P3`)

Критических (`P0`), значительных (`P1`), минорных (`P2`) и стилистических (`P3`) проблем не выявлено.

### Проверенные сценарии и факты

1. **Объединение конфигурации `list` (`MaskRubber.ts:47-58`):**
   - В числовом/валютном режиме (`this.type().isCurrencyOrNumber()`) `MaskSpecial.special` возвращает `this.format().special` (`MaskSpecial.ts:81-83`), где ни у одной группы нет `rubber: true`, поэтому `special` представляет собой пустой объект `Object.create(null)`, а `replaceRecursive(this.format().rubber, special)` безопасно копирует плоские настройки `n`/`f` (`rubber`, `transitionChar`, `maxLength`) без объектов `RegExp` или функций.
   - В текстовом режиме возвращается `this.special().rubberList` напрямую без лишнего копирования.
2. **Обработка перехода и расширения группы в `update()` (`MaskRubber.ts:108-140`):**
   - При отсутствии группы или `item.rubber !== true` метод сразу возвращает `false`, не трогая `rubberTransition` и `rubberItem` (например, для фиксированной дробной части `f` в валюте).
   - При вводе `transitionChar` (`isSelected(char, item.transitionChar)`) или достижении `item.maxLength <= value.chars.length` выставляет `this.rubberTransition().set(groupName)` и возвращает `false`, сигнализируя `MaskData.add` о необходимости перехода к следующей группе.
   - Условие `!this.rubberTransition().isChar(groupName)` (`MaskRubber.ts:130`) защищает от ошибочного расширения резиновой группы при вставке значений вроде `'12.34'` в целое число без дробной части (`fraction: false`).
3. **Соответствие правилам проекта (`MaskRubber.ts:1-162`):**
   - Порядок членов: `constructor` (`34-44`) -> `protected readonly` `computed`-свойства (`47-71`) -> `isTransition` (`is...`, `81`) -> `get` (`get...`, `92`) -> `update` (`update...`, `108`) -> `reset` (`reset...`, `148`) -> `pop` (остаточный, `159`).
   - Вся документация двуязычная (EN/RU), все параметры и возвращаемые типы указаны явно.
