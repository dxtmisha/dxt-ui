# Код-ревью: `MaskSpecial.ts`

## 1. Общее резюме и оценка качества

- **Оценка**: **99 / 100** (Грейд: **A**)
- **Проверяемый файл**: [MaskSpecial.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskSpecial.ts)
- **Связанные тесты**: [MaskSpecial.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskSpecial.test.ts) — `9/9` тестов пройдено (`vitest run`). ESLint: `0` ошибок и предупреждений.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (10/10) | Инкапсулирует разрешение списка спецсимволов маски и их метаданных (`defaultValue`, `match`, `pattern`, `view`, `rubber`) с делегированием числовых и датовых режимов в `MaskFormat` и `MaskDate`. |
| Dependencies & Usages | A (10/10) | Ленивые DI-геттеры `date`, `format`, `type`; переиспользует `forEach`, `isArray`, `isObjectNotArray` из `@dxtmisha/functional`. |
| Modernity vs Legacy | A (10/10) | Используются `computed`, `ReadonlySet` для O(1)-поиска `isSpecial`, `Object.create(null)`, `Object.hasOwn`. |
| Component / Class / Hook Design | A (10/10) | Строгий порядок членов: `constructor` -> `computed` поля (`item`, `itemSet`, `special`) -> `get rubberList` -> `is*` -> `get*` -> `protected getSpecialItem`. |
| Security | A (10/10) | Защита от prototype pollution/leak через `Object.create(null)` в `rubberList` и `Object.hasOwn` в `getSpecialItem`. |
| Accessibility & ARIA | N/A | Логический справочник спецсимволов без UI/DOM/ARIA. |
| SSR & Isomorphism | A (10/10) | Отсутствуют браузерные API и глобальное разделяемое состояние. |
| Memory Safety | A (10/10) | Хранит только `computed` без внешних подписок, таймеров и слушателей. |
| Bugs & Edge Cases | A (10/10) | В `item` корректно соблюдён порядок `isTime()` перед `isDate()`; поддерживаются объект, массив, строка, пустая строка `''` -> `[]` и дефолт `'*'`. |
| Unit Tests | A (9/10) | 9 тестов проверяют `expectTypeOf`, все формы `special`, делегирование, `rubberList`, метаданные групп, ключи `Object.prototype` и изоляцию экземпляров; отсутствует явный кейс для `props.special = ''`. |
| Project Rules | A (10/10) | Полное соблюдение порядка членов `@dxtmisha/functional-basic`, двуязычного JSDoc (`English / Russian`), нулевого `any` и запрета сокращений. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Автоматические исправления не требуются (код изначально чист; аудит выполнен в режиме только для чтения без изменения исходных файлов и тестов).

## 3. Детальные замечания и ошибки (P0–P3)

### [P3] Непокрытая ветка `props.special = ''` в модульных тестах (`-1`)
- **Файл и строки**: [MaskSpecial.ts:67](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskSpecial.ts#L67), [MaskSpecial.test.ts:68-89](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskSpecial.test.ts#L68-L89)
- **Суть**: В тесте `item.value` проверены объект, массив, непустая строка `'#'` и `undefined`, но ветка `special === '' ? [] : [special]` при `mockProps.special = ''` не проверяется напрямую (в строке 111 проверяется лишь `isSpecial('')` при `special` как объекте `{ d, w }`).
- **Почему важно**: При рефакторинге условия `special === ''` регрессия с возвратом `['']` вместо `[]` осталась бы незамеченной тестом `MaskSpecial.test.ts`.
