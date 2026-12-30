# Code Review: `Quantity.ts`

## 1. Итоговая сводка и оценка качества

**Оценка:** **98 → 100 / 100 (Grade A)**

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистый оркестратор на базе `DesignLogicAbstract` с полной DI-поддержкой (`QuantityConstructors`) и ленивым созданием `formattedNumber` / `skeleton` через `canCreate` и `callInstance` |
| Dependencies & Usages | A | Повторно используются `AriaStaticInclude`, `EnabledInclude`, `ModelValueInclude`, `TextInclude`, `FormattedNumberInclude`, `SkeletonInclude` |
| Modernity vs Legacy | A | Строгий TypeScript, отсутствие `any`, корректное использование `mergeProps` и `computed` |
| Class Design | A | После авто-фикса восстановлен строгий алфавитный порядок в группе публичных геттеров `get` (`aria`, `ariaInput`, `ariaValue`, `classes`, `slotData`, `valueClasses`) и защищённых методов `get*` |
| Security | A | Отсутствуют опасные DOM-манипуляции, все атрибуты проходят через типизированные привязки Vue |
| Accessibility & ARIA | A | Инкапсулированные геттеры `aria`, `ariaInput` (`spinbutton`, `valuemin/max/now`), `ariaValue` (`aria-live="polite"`, `aria-atomic="true"`), локализованные `ariaLabel` на кнопках и при `labelHide` |
| SSR & Isomorphism | A | Полностью SSR-безопасен, не обращается к браузерным API |
| Memory Safety | A | Жизненный цикл дочерних инстансов управляется через `DesignLogicAbstract` |
| Bugs & Edge Cases | A | Корректное разделение `classes` (только корневые состояния `active`/`collapsed`/`remove`) и `valueClasses` (`skeleton.classes` для `#value`), корректная очистка `valueClasses` при переключении `isSkeleton: true → false`, проброс `isSkeleton` во все 3 кнопки (`add`, `decrement`, `increment`), выбор `Mask` и мобильной клавиатуры |
| Unit Tests | A | 6 тестов в `Quantity.unit.test.ts` покрывают ленивую инстанциацию, `valueClasses` vs `classes` при `isSkeleton` (включая отключение `true → false` и проброс в кнопки), ARIA, `delete`/`decrement`, `slotData`, `labelHide`, `getMaskBinds()` и `getInputBinds()` |
| Project Rules | A | `QuantityConstructors` объявлен в файле оркестратора, нет ручного дублирования модификаторов из `properties.json` в `classes`, все тексты идут через `TextInclude` |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **`packages/constructor/src/constructors/Quantity/Quantity.ts:184-229`** (`P2`, Class Design / Member Ordering)
  - **Причина:** После добавления геттера `get valueClasses()` он оказался перед `get slotData()`, нарушая проектный алфавитный порядок в подгруппе нативных геттеров `get` (`aria` → `ariaInput` → `ariaValue` → `classes` → `slotData` → `valueClasses`).
  - **Изменение:** Геттер `get valueClasses()` перенесён ниже `get slotData()`.
  ```diff
    get classes(): ConstrClassObject { ... }

  - get valueClasses(): ConstrClassObject { ... }
  -
    get slotData(): QuantitySlotData { ... }
  +
  + get valueClasses(): ConstrClassObject { ... }
  ```
  - **Проверка:** `Quantity.unit.test.ts` — 6/6 пройдено (все 7 файлов / 34 теста `Quantity/__tests__/` пройдены), ESLint — 0 ошибок и 0 предупреждений.

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет.
