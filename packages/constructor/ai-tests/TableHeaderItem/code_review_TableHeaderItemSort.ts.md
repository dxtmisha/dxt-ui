# Code Review: `TableHeaderItemSort.ts`

- **Файл:** [TableHeaderItemSort.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableHeaderItem/TableHeaderItemSort.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **A (`74 → 99 / 100`)**.
- **Сводка:** Класс `TableHeaderItemSort` корректно реализует 3-позиционный цикл сортировки (`asc → desc → undefined`), работу с числовым `index = 0` и приоритет инжектированных `Ref` над `props`. Выявлены, исправлены и проверены в браузерах **4 `P1`-дефекта**: блокировка клика/эмита и проброс `disabled` при `props.disabled = true`, доступное имя (`ariaLabel`) на icon-only кнопке сортировки, guard на пустой `index`, а также `FAIL-2` — двойная вложенность `{ icon: { icon: ... } }` для объектных `iconArrowUp`/`iconArrowDown`. Открытых P0–P3 замечаний внутри файла: **0**.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Изолированная логика сортировки со static-предикатом `is(props)`. |
| Dependencies & Usages | A (100) | Использует только type-импорты и `getCurrentInstance`/`inject` из `vue`. |
| Modernity vs Legacy | A (100) | Строгая типизация `Readonly<TableHeaderItemProps>`, явные возвращаемые типы. |
| Component / Class / Hook Design | A (100) | Порядок членов и методов (`static is` → поля → `constructor` → геттеры → `isSorted` → `getSortColumn` → `chipExtra` → `onSort` → `protected getAriaLabel` → `protected getNextDir`) соблюдён. |
| Security | A (100) | Нет небезопасных операций. |
| Accessibility & ARIA | A (96) | Исправлено: `chipExtra()` пробрасывает `ariaLabel` (`label` с поддержкой `0`, иначе `column`) и `disabled: true`. Локализованный шаблон `"Sort [label]"` требует добавления ключа в общий `TextInclude`. |
| SSR & Isomorphism | A (100) | Безопасный `inject` за `getCurrentInstance()`, нет DOM-вызовов. |
| Memory Safety | A (100) | Нет подписок, таймеров и утечек. |
| Bugs & Edge Cases | A (100) | `disabled: true` и пустой `column` блокируют `onSort`; `index = 0` и `label = 0` работают корректно; whitespace-метки триммятся. |
| Unit Tests | A (100) | `TableHeaderItemSort.test.ts` расширен до `14` тестов (включая `disabled`, пустой `column`, `ariaLabel`, `0` и whitespace). |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

1. **`TableHeaderItemSort.ts:125-187` — `P1` (Bugs & Edge Cases — `disabled` state bypassed)**
   - **Причина:** При `props.disabled = true` метод `chipExtra()` не передавал `disabled: true` в `Chip`, а `onSort()` продолжал эмитить событие `sort`.
   - **Решение:** В `chipExtra()` пробрасывается `disabled: true` (опускается при falsy), в `onSort()` добавлен guard `if (this.props.disabled || !this.column) { return }`.
   - **Проверка:** `TableHeaderItemSort.test.ts` (`14/14`) и `TableHeaderItem.test.ts` (`5/5`) — пройдены.

2. **`TableHeaderItemSort.ts:125-149, 171-187` — `P1` (Accessibility & ARIA — WCAG 4.1.2 `button-name`)**
   - **Причина:** Иконка-чип сортировки рендерилась как `<span role="button">` без видимого текста и без `aria-label`.
   - **Решение:** Добавлен protected-метод `getAriaLabel()` (`String(label).trim()` → fallback `this.column || undefined`), пробрасываемый в `chipExtra()` только при непустом значении.
   - **Проверка:** `TableHeaderItemSort.test.ts` и `TableHeaderItem.test.ts` (`aria-label="Price"`) — пройдены.

3. **`TableHeaderItemSort.ts:158-161` — `P1` (Bugs & Edge Cases — empty `index`)**
   - **Причина:** При отсутствии `index` (`this.column === ''`) `isSorted()` всегда возвращал `false`, а каждый вызов `onSort()` эмитил невалидный `{ column: '', dir: 'asc' }`.
   - **Решение:** Guard `if (this.props.disabled || !this.column) { return }`.
   - **Проверка:** `TableHeaderItemSort.test.ts` — пройдено.

4. **`TableHeaderItemSort.ts:133-150` — `P1` (`FAIL-2`, Visual / Functional — object icon config double-nesting)**
   - **Причина:** При передаче `iconArrowUp`/`iconArrowDown` объектами `ConstrBind<Icon>` оборачивание в `{ icon: this.props.iconArrowUp, iconActive: this.props.iconArrowDown, active }` создавало двойную вложенность `{ icon: { icon: '...' } }`, из-за чего чип сортировки `Rank` отображался пустым квадратом.
   - **Решение:** Добавлена проверка `isObjectNotArray(this.props.iconArrowUp) || isObjectNotArray(this.props.iconArrowDown)` — объектный конфиг передаётся напрямую с сохранением всех пропсов `Icon`, строковые имена сохраняют анимацию `{ icon, iconActive, active }`.
   - **Проверка:** `TableHeaderItemSort.test.ts` (`14/14`) и визуальная/DOM-проверка `Rank` в Chrome/Firefox/WebKit (`sort` → `keyboard_arrow_up` → `keyboard_arrow_down`, `21×21px`, `opacity: 1`).

## 3. Detailed Findings & Bugs

1. ✅ **`P1` (`TableHeaderItemSort.ts:125-161`) — Игнорирование `props.disabled`.** Исправлено и проверено.
2. ✅ **`P1` (`TableHeaderItemSort.ts:125-149, 171-187`) — Кнопка сортировки без доступного имени.** Исправлено и проверено.
3. ✅ **`P1` (`TableHeaderItemSort.ts:158-161`) — Эмит `{ column: '', dir: 'asc' }` при пустом `index`.** Исправлено и проверено.
4. ✅ **`P1` (`TableHeaderItemSort.ts:133-150`, `FAIL-2`) — Двойная вложенность объектных `iconArrowUp`/`iconArrowDown`.** Исправлено и проверено в Chrome/Firefox/WebKit (`TC-VIS-005`).
5. **`P3` (Info / shared, вне границ файла):** Для локализованного шаблона кнопки сортировки (`"Sort [label]"`) можно добавить ключ в общие файлы `src/types/textTypes.ts`, `src/classes/TextIncludeInstance.ts` и `src/classes/TextInclude.ts`.
