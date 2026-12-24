# Код-ревью: `MaskDate.ts`

## 1. Общее резюме и оценка качества

- **Оценка**: **98 / 100** (Грейд: **A**)
- **Проверяемый файл**: [MaskDate.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskDate.ts)
- **Связанные тесты**: [MaskDate.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskDate.test.ts) — `32/32` тестов пройдено (`vitest run`). ESLint: `0` ошибок и предупреждений.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (10/10) | Чётко изолирует логику локализованных шаблонов даты/времени, динамической календарной валидации и стандартизации `GeoDate` (`MaskItem.ts`, `MaskSpecial.ts`, `MaskPattern.ts`, `MaskData.ts`, `MaskValue.ts`, `MaskView.ts`). |
| Dependencies & Usages | A (10/10) | Использует проектные `Datetime` и `isObjectNotArray` из `@dxtmisha/functional`, а `MaskType` передаётся через ленивый геттер `() => MaskType`. |
| Modernity vs Legacy | A (10/10) | Используются `ReadonlyMap`, `/* #__PURE__ */`, `Intl.DateTimeFormatPartTypes`, `Object.entries`, `Number.isInteger`, `Number.isNaN`, `padStart`. |
| Component / Class / Hook Design | A (9/10) | Строгий порядок членов (`constructor` -> `get mask` -> `get*` по алфавиту -> `protected normalizeDateInput`), клонирование объектов паттерна в `getPattern()`, 2 незначительных микро-оптимизационных P3. |
| Security | A (10/10) | Защита от prototype lookup (`VIEW_LIST` на `ReadonlyMap`), отсутствие динамических RegExp из пользовательского ввода, строгая проверка переполнения дат в `getValueStandardFull()`. |
| Accessibility & ARIA | N/A | Логический класс обработки форматов дат без UI/DOM/ARIA. |
| SSR & Isomorphism | A (10/10) | Нет обращений к DOM; `getDatetime()` при построении шаблона опирается на фиксированный эталон `'1987-12-18T10:20:30'`, а в тестах проверяется в изоляции `ServerStorage`. |
| Memory Safety | A (10/10) | Нет слушателей, таймеров, наблюдателей или растущих кэшей на экземпляр. |
| Bugs & Edge Cases | A (10/10) | Учтены 12/24-часовые локали (`setHour24(true)` + `valueMap`), нелатинские локали (`ar-EG`, `ar-SA`, `fa-IR`, `bn-BD`, `th-TH`), високосные годы (`2024`, `2000` для `day-month`), защита от rollover (`2023-02-29` -> `''`) и нормализация коротких `GeoDate` значений (`month`, `day`, `day-month`, `hour`, `minute`, `second`). |
| Unit Tests | A (10/10) | 32 теста проверяют `expectTypeOf`, все 13 типов `GeoDate` (round-trip `getValueStandard <-> getValue`), неполный ввод, високосные годы, отказ на rollover, прототипные ключи в `getView()` и изоляцию экземпляров. |
| Project Rules | A (10/10) | Соблюдены порядок методов `@dxtmisha/functional-basic`, двуязычный JSDoc (`English / Russian`), `/* #__PURE__ */` на верхнеуровневых `new Map`, отсутствие `any` и сокращений. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Автоматические исправления не требуются (код не содержит `P0`/`P1`/`P2` дефектов; аудит выполнен в режиме только для чтения без изменения исходных файлов и тестов).

## 3. Детальные замечания и ошибки (P0–P3)

### [P3] Избыточное преобразование `number -> string -> number` для месяца в `PATTERN_FOR_DATE.D` (`-1`)
- **Файл и строки**: [MaskDate.ts:20-25](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskDate.ts#L20-L25)
- **Суть**: В генераторе правила дня `D` переменная `monthNumber` (уже проверенный integer `1..12`) сначала преобразуется в строку `String(monthNumber).padStart(2, '0')` в `monthValue`, а затем на строке 25 сразу же приводится обратно к числу через `Number(monthValue)` для `date.setUTCFullYear(Number(yearValue), Number(monthValue), 0)`.
- **Почему важно**: Незначительное лишнее преобразование типов при каждой пересборке паттерна; можно использовать числовое значение `monthIndex = Number.isInteger(monthNumber) && monthNumber >= 1 && monthNumber <= 12 ? monthNumber : 1` напрямую.

### [P3] Повторное создание `new Map` на каждый вызов `getValue()` (`-1`)
- **Файл и строки**: [MaskDate.ts:175-182](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskDate.ts#L175-L182)
- **Суть**: В `getValue()` при каждом вызове с валидной датой создаётся новый объект `new Map<Intl.DateTimeFormatPartTypes, string>([...])` из 6 записей.
- **Почему важно**: Микроаллокация при каждом форматировании/сбросе даты; при желании можно заменить на простой `switch (part.type)` или локальный хелпер, не создающий `Map` на каждый вызов.
