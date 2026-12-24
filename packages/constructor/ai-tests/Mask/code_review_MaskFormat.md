# Код-ревью: `MaskFormat`

## 1. Общее резюме и оценка качества

**Итоговая оценка: `79 / 100` → `100 / 100` — Грейд `A (Fast Track)`** *(после подтверждения разработчиком исправлен поведенческий `P1` в `getValueStandard()` для `fraction === 0` и закрыт `P3` в тестах)*

Класс [`MaskFormat`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskFormat.ts#L18-L405) формирует маски и стандартизованные значения для числовых (`number`, `number-format`) и валютных (`currency`) полей с использованием `GeoIntl` (`currencyFractionDigits`, `numberToParts`, `currency`, `decimal`, `number`). Поддержка не-латинских систем счисления (через `numberToParts` и `toSpecialFromParts`), отрицательного знака, целочисленных валют/форматов (`fraction === 0`) и валидации `fraction` выполнена консистентно, порядок членов и SSR-изоляция соблюдены.

| Категория | Оценка | Комментарий |
|---|---|---|
| Архитектура и модульность | `A` | Чёткая декомпозиция на `fraction`, `mask`, `rubber`, `getValueStandard`, устранено дублирование в `getCurrencyParts`/`getNumberFormat*` |
| Зависимости и использования | `A` | Полная согласованность с `GeoIntl` и потребителями (`MaskValue`, `Input`) включая целочисленные валюты |
| Современность подходов | `A` | `Intl.NumberFormatPart` для не-латинских цифр, Vue 3 `ref` |
| Дизайн класса | `A` | Строгий порядок: публичное свойство -> конструктор -> `ref` -> геттеры -> `is*` -> `get*` -> `set*` -> `reset*` -> остальные |
| Безопасность | `A` | Нет прямого DOM/HTML; невалидные коды валют безопасно перехватываются внутри `GeoIntl.numberObject` |
| Доступность и ARIA | `N/A` | Головной класс числового и валютного форматирования без DOM/ARIA |
| SSR и изоморфизм | `A` | Использует `GeoIntl.getInstance(this.props.language)` (совместим с SSR и `ServerStorage`) |
| Безопасность памяти | `A` | Без подписок, таймеров и ручных кэшей |
| Ошибки и граничные случаи | `A` | **`P1` исправлен:** при `fraction === 0` (`VND`, `JPY`, `number-format` `fraction: 0`) `getValueStandard()` не дописывает `.0` (`'50000'`, `'-1500'`, `'42'`, `'0'`, `'-0'`) |
| Модульные тесты | `A` | `MaskFormat.test.ts`: `33/33` тестов с `import './testWarnings'`, проверкой `fraction === 0` и `getCurrency()` |
| Правила проекта | `A` | Двуязычный JSDoc, строгие типы возврата, ноль `any` и сокращений |

## 2. Применённые исправления (`P1` по согласованию и `P2` / `P3`)

- **[MaskFormat.ts:215-217](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskFormat.ts#L215-L217)** (`P1 -> Fixed`, Confirmed Behavior): добавлена проверка `if (this.fraction === 0) { return `${sign}${value?.n?.value || '0'}` }` в `getValueStandard()`, чтобы целочисленные валюты (`VND`, `JPY`, `KRW`) и `number-format` с `fraction: 0` возвращали целую строку без `.0`, сохраняя `-0` / `0` при пустом значении и `-4990.0` для дробных валют (`RUB`, `USD`, `fraction > 0`).
- **[MaskFormat.ts:169,292-352](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskFormat.ts#L292-L352)** (`P2`, Light Optimizations & Deduplication): выделены `getIntegerDigits()` и `getNumberForString(includeCurrency)`, исключено удаление суффикса валюты через RegExp в `getCurrencyParts()`.
- **[MaskFormat.test.ts:1,203-233](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskFormat.test.ts#L1-L233)** (`P3 -> Fixed`, Unit Tests): добавлены `import './testWarnings'`, прямой тест `getCurrency()` (`currencyHide` true/false) и тесты `getValueStandard()` для `fraction: 0` (`number-format`, `VND`, `JPY`, положительные, отрицательные, `0` и пустые значения).
  - **Проверка (после финальных правок):** `npx eslint`, `npx vue-tsc --noEmit -p packages/constructor/tsconfig.json`, пересборка `@dxtmisha/constructor@2.5.0` и `@dxtmisha/d1@0.122.0`, `MaskFormat.test.ts` (**33/33**), `Mask.test.ts` (**27/27**), весь `Mask` (**30/30** файлов, **409/409** тестов), зависимая группа конструкторов (**109/109** файлов, **983/983** тестов) — все пройдены.

## 3. Подробные замечания и ошибки (`P0`–`P3`)

- **`P0` (Критичных блокеров):** не обнаружено.
- **`P1` (Серьёзных багов):** устранены (`0` нерешённых).
- **`P2` / `P3`:** замечаний не осталось.
