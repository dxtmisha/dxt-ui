# Код-ревью: `MaskFormat` (`packages/constructor/src/constructors/Mask/MaskFormat.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **100 / 100 (A)** (проверены изменения после `30b655838` → коммит `6915ca5ee`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Инкапсулирует форматирование `number`, `number-format`, `currency`, `fraction` и знак `negative` |
| Dependencies & Usages | A | Использует `GeoIntl.getInstance(this.props.language)`, `isNumber`, `strFill`; зависимости `rubberItem` и `type` через геттеры |
| Modernity vs Legacy | A | `ref<boolean>(false)`, строгие геттеры и чистый цепочный API (`setNegative`/`resetNegative`/`toggleNegative`) |
| Component / Class / Hook Design | A | Строгий порядок членов (`public` поля → конструктор → геттеры → `is*` → `get*` → `set*` → `reset*` → `toggle*` → `protected`) |
| Security | A | Нет инъекций или небезопасных RegExp |
| Accessibility & ARIA | N/A | Форматирование маски |
| SSR & Isomorphism | A | Локаль изолирована через `GeoIntl` / `ServerStorage` |
| Memory Safety | A | Нет слушателей, наблюдателей или таймеров |
| Bugs & Edge Cases | A | `isNumber()` в `@dxtmisha/functional-basic` гарантирует `Number.isFinite` и строгий regex `/^[+-]?[0-9]+(\.[0-9]+)?$/` (защищает от `Infinity`/`NaN`/`'2px'`) |
| Unit Tests | A | `MaskFormat.test.ts` покрывает `negative`, `fraction`, `currencyHide`, локали и невалидные значения (`462/462` тестов зелёные) |
| Project Rules | A | Двуязычный JSDoc, строгие типы, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

Автоматические исправления не потребовались (код изначально чист).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **P3 (наблюдение):** В `MaskFormat.ts:189-209` (`getValueStandard`): для `type = 'number'` при пустой целой части и `negative = true` возвращается `''` (чтобы один символ `-` не эмитился как число; зафиксировано тестом `MaskFormat.test.ts:166-168`), а для `number-format`/`currency` при пустом значении и `negative = true` возвращается `'-0'` (сохраняет введённый минус до появления цифр). Поведение намеренное и согласовано с `MaskControl`/`MaskEmit`.
