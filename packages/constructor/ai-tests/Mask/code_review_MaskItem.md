# Код-ревью: `MaskItem`

## 1. Резюме и оценка качества

- **Файл:** [MaskItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskItem.ts)
- **Связанные тесты:** [MaskItem.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskItem.test.ts) (11 из 11 пройдены)
- **ESLint:** 0 ошибок и 0 предупреждений
- **Итоговая оценка:** **100 / 100 (Класс: `A`)**

Класс `MaskItem` (`MaskItem.ts:21-249`) вычисляет активный шаблон маски (`item`), индексную карту специальных символов (`info`), максимальную длину (`maxLength`) и предоставляет методы поиска/подсчёта символов. Реактивные вычисления корректно разделены с помощью `computed`, корректно обрабатывают массивы масок, резиновое расширение и 4-байтовые символы Unicode.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чётко делегирует специфику типов в `MaskFormat`, `MaskDate`, `MaskRubberItem`, `MaskSpecial`, `MaskType` и `MaskCharacterLength` через ленивый DI (`MaskItem.ts:34-43`). |
| Dependencies & Usages | 10/10 | Единственный runtime-импорт `computed` и `isArray` (`@dxtmisha/functional`); используется в `MaskCharacter`, `MaskData`, `MaskSelection`, `MaskValue`, `MaskValueBasic`, `MaskView`. |
| Modernity vs Legacy | 10/10 | Использование Vue `computed`, `Array.from` и `for...of` для корректной работы с кодовыми точками Unicode. |
| Component / Class / Hook Design | 10/10 | Тяжёлые вычисления (`item`, `info`, `maxLength`) оформлены как `computed`, простые обращения к полям/индексам — как методы и `protected get`. |
| Security | N/A | Не выполняет DOM-инъекций, парсинг HTML или динамическую компиляцию RegExp. |
| Accessibility & ARIA | N/A | Логика структуры шаблона маски без взаимодействия с DOM или ARIA. |
| SSR & Isomorphism | 10/10 | Не использует браузерных API (`window`, `document`) и разделяемого состояния модуля. |
| Memory Safety | 10/10 | Реактивные `computed` не создают подписок вне эффекта-владельца, нет таймеров или ручных слушателей. |
| Bugs & Edge Cases | 10/10 | Безопасная обработка `undefined` и `[]` в `props.mask` (`MaskItem.ts:215,228`), границ в `get`/`getByChar`/`getQuantity`, 4-байтовых эмодзи (`🚀`) и массивов масок переменной длины. |
| Unit Tests | 10/10 | 11 тестов в `MaskItem.test.ts:1-232` покрывают типы, строковые/числовые/датовые/массивные маски, резиновое расширение, `get`, `getByChar`, `getQuantity`, пустые пропсы, эмодзи и изоляцию. |
| Project Rules | 10/10 | Порядок членов соблюдён (`constructor` -> `computed` -> `public get*` по алфавиту -> `protected get` -> `protected get*`), двуязычный JSDoc (EN/RU), нет сокращений и `any`. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Автоматические исправления не требовались (код изначально чист).

## 3. Детальные замечания и дефекты (`P0`–`P3`)

Критических (`P0`), значительных (`P1`), минорных (`P2`) и стилистических (`P3`) проблем не выявлено.

### Проверенные сценарии и факты

1. **Выбор активной маски и вычисление `maxLength` (`MaskItem.ts:50-60,93-111,201-248`):**
   - Для числовых, валютных и датовых масок `item` делегирует в `format().mask` и `date().mask` (`MaskItem.ts:51-57`).
   - Для текстовых масок `maskActive` (`MaskItem.ts:211-220`) при массиве масок выбирает первый шаблон, чьё число спецсимволов `>= characterLength().get()`, либо последний шаблон/пустую строку; `basic` (`MaskItem.ts:201-203`) расширяет активную маску через `rubberItem().expandMask(...)` и раскладывает по кодовым точкам `Array.from`.
   - `maxLength` (`MaskItem.ts:93-111`) учитывает как уже расширенную активную маску (`this.item.value.length`), так и длину вариантов в массиве через `Array.from(item).length`, сохраняя корректность с суррогатными парами.
2. **Методы поиска и подсчёта (`MaskItem.ts:121-193`):**
   - `get(index)` безопасно возвращает `''` при выходе индекса за границы (`MaskItem.ts:121-123`).
   - `getByChar(char, selection = -1)` (`MaskItem.ts:133-146`) ограничивает нижнюю границу `Math.max(0, selection)`, обходит маску с конца и возвращает `selection` при отсутствии совпадения (используется в `MaskData.ts:118-121` при переходе с резиновой группы).
   - `getQuantity(start, end)` (`MaskItem.ts:176-193`) возвращает `1` при `start === end`, а для диапазона корректно зажимает границы `[Math.max(0, start), Math.min(end, this.item.value.length))` и безопасно возвращает `0` при `start > end`.
3. **Соответствие правилам проекта (`MaskItem.ts:1-249`):**
   - Публичные методы: `get`, `getByChar`, `getLength`, `getLengthBySpecial`, `getQuantity` (строго группа `get*` по алфавиту).
   - Защищённые члены: нативные геттеры `basic`, `maskActive` (`201, 211`), далее `getMask`, `getSpecialLength` (`227, 238`).
   - Замечание по покрытию тестов (не дефект кода): в `MaskItem.test.ts:110-162` переключение длины для массивов масок проверяется на отдельных экземплярах с моком `mockCharacterLength.get`, при этом реактивное переключение в сборе проверяется в `Mask.test.ts`.
