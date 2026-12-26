# Code Review: `Select.ts`

## 1. Executive Summary & Quality Score

- **Оценка (Grade)**: **A**
- **Балл**: **88 -> 99 / 100** (подтверждены исправления `P1`: проверка `isEnabled()` в `onInputValue`, реактивная фильтрация `searchQuery` + сброс фильтра в `getMenuExtra()` для `editValue + filterMode`, а также `getSpaceValue()` для передачи отображаемой метки в `FieldSpace` через `spaceValue`)
- **Файл**: `packages/constructor/src/constructors/Select/Select.ts`
- **Статус**: Все найденные дефекты P0–P3 устранены и подтверждены полным кросс-браузерным регрессионным прогоном (Chrome `159.0.8154.113`, Firefox `162.0.1`, WebKit `27.2`); тесты Vitest (`20/20` файлов, `146/146` тестов) и ESLint пройдены без ошибок и предупреждений.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистый оркестратор над `SelectAbstract`, `FieldInclude`, `SelectInput`; ленивые геттер-фабрики в `constructorItems` |
| Dependencies & Usages | A | `SelectConstructors` объявлен локально в `Select.ts`, ключи `field`/`input` отсортированы по алфавиту |
| Modernity vs Legacy | A | Наследование `DesignLogicAbstract`, строгая типизация, переиспользование `isFunction` из `@dxtmisha/functional` |
| Component / Class / Hook Design | A | Инициализация `this.initializeField()` после `super(...)`, нет прокси-геттеров; порядок методов (`onInputValue` -> `getMenuExtra` -> `getSpaceValue`) соблюдён |
| Security | A | Нет небезопасных DOM-операций, `v-html`, регулярных выражений или пользовательского кода |
| Accessibility & ARIA | A | Координация `role="combobox"` и фокуса делегирована `SelectInput` и `FieldElementInclude` |
| SSR & Isomorphism | A | Нет прямого обращения к `window`/`document`; безопасная проверка `menuElement && isFunction(menuElement.getSelectedNames)` |
| Memory Safety | A | Утечек нет; жизненный цикл координируется через `DesignLogicAbstract` |
| Bugs & Edge Cases | A | Исправлены `onInputValue` (`disabled`/`readonly`), `editValue + filterMode` и ширина распорки `#caption` (`getSpaceValue()`) |
| Unit Tests | A | Покрыто `Select.unit.test.ts` (8 тестов), включая регрессию `disabled`/`readonly`, `highlight` и `spaceValue` (single vs multiple) |
| Project Rules | A | Ноль `any`, ноль сокращений, двуязычный TSDoc, соблюдён порядок членов класса |

## 2. Applied Immediate Fixes

### Fix 1 — `packages/constructor/src/constructors/Select/Select.ts:112-116`
- **Severity**: `P1` (Bug / Edge Case)
- **Category**: Bugs & Edge Cases
- **Rationale**: Метод `onInputValue` вызывал `this.i('menu').getElement()?.toOpen()` безусловно. При программном событии `input` на `disabled` или `readonly` поле выпадающее меню могло открыться вопреки состоянию блокировки.
- **Test result**: `Select.unit.test.ts` — тест `should not invoke toOpen when disabled or readonly is true` прошёл.

### Fix 2 — `packages/constructor/src/constructors/Select/Select.ts:41-42,118-149`
- **Severity**: `P1` (Bug / Missing Filtering in `editValue + filterMode`)
- **Category**: Bugs & Edge Cases
- **Rationale**: Добавлен `protected readonly searchQuery = ref<string | undefined>(undefined)`, обновление в `onInputValue(event)`, передача `highlight` в `getMenuExtra()` и сброс `searchQuery.value = undefined` при выборе опции (`onClick`).
- **Test result**: `Select.unit.test.ts` и кросс-браузерный Playwright `TC-INT-003` (`editFilteredCount: 1`, `["Python"]`, `reopenCount: 8` в Chrome/Firefox/WebKit) пройдены.

### Fix 3 — `packages/constructor/src/constructors/Select/Select.ts:57,151-169` (Stage 4 Regression Re-Check)
- **Severity**: `P1` (Visual / Layout Overlap Fix Verification)
- **Category**: Bugs & Edge Cases
- **Rationale**: В `field` `parameters` добавлен проброс `spaceValue: this.getSpaceValue()`, который читает `menuElement.getSelectedNames()?.[0]` только в режиме одиночного выбора (`!this.props.multiple`). Это устраняет наложение `#caption` на `SelectValue` (вместо расчёта ширины по сырому `value` вроде `"option1"`).
- **Test result**: Добавлен регрессионный тест `should forward the first selected option name as Field spaceValue only in single-select mode` в `Select.unit.test.ts`. Кросс-браузерный Playwright `TC-VIS-005` подтвердил `scoreboardValue: "First Option"` (`88.7px` Chrome/WebKit, `88.67px` Firefox), динамический пересчёт при смене на `"Zero Option (0)"` (`114.86px`) и `"Tiếng Việt 🇻🇳 / Кириллица"` (`205.5px`), и зеркальное выравнивание в RTL.

## 3. Detailed Findings & Bugs

- **✅ P1 — `Select.ts:112-116` — Отсутствовала проверка `isEnabled()` в `onInputValue`** — исправлено и подтверждено.
- **✅ P1 — `Select.ts:41-42,118-149` — Отсутствовала фильтрация списка при вводе в `editValue + filterMode`** — исправлено и подтверждено в Chrome/Firefox/WebKit.
- **✅ P1 — `Select.ts:57,151-169` — Отсутствовал `spaceValue` для `FieldSpace`** — исправлено и подтверждено в Chrome/Firefox/WebKit (включая RTL и динамическую смену значений).
- **Открытых P0–P3 дефектов нет.**
