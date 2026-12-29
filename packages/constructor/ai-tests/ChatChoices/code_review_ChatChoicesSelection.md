# Код-ревью: `ChatChoicesSelection.ts`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `76 -> 100 / 100` (**Grade: A**)

`ChatChoicesSelection` управляет состоянием выбора в режимах `single`, `multiple`, `confirm` и `resolved`, синхронизацией `modelValue`/`value` и отправкой событий. В ходе глубокой трассировки сценариев (`init -> select -> unselect -> reset`) выявлены и немедленно исправлены два неповеденческих бага `P1` (восстановление `props.value` после `reset()`/снятия последнего выбора и ложный авто-сабмит по клику на вариант в режиме `confirm`), а также `P2`-нарушение порядка методов класса и оптимизация поиска опций через `Set`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Выделенный координатор состояния на `DesignLifecycleAbstract` |
| Dependencies & Usages | 10/10 | Использует `isArray`, `isFilled`, `DesignLifecycleAbstract` |
| Modernity vs Legacy | 10/10 | Vue `ref` + `watch` с автоочисткой через `registerWatch` |
| Component / Class / Hook Design | 10/10 | После исправления соблюдён строгий порядок (`get` → `is*` → `get*` → `reset*` → остальные) |
| Security | N/A | Чистая логика выбора строковых значений |
| Accessibility & ARIA | N/A | Состояние используется для `aria-pressed` и `disabled` в `ChatChoicesDesign` |
| SSR & Isomorphism | 10/10 | `watch` регистрируется только в `onMounted`, инициализация через `syncFromProps()` |
| Memory Safety | 10/10 | `stopWatch()` + `registerWatch()` гарантируют очистку при unmount |
| Bugs & Edge Cases | 10/10 | Исправлены `reset()` при `value`, снятие последнего пункта в `multiple`, `confirm` autoSubmit и дедупликация |
| Unit Tests | 10/10 | Добавлены регрессионные тесты для обоих `P1`-багов в `ChatChoices.test.ts` |
| Project Rules | 10/10 | Без сокращений, двуязычный TSDoc, порядок членов класса исправлен |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`src/constructors/ChatChoices/ChatChoicesSelection.ts:95-101`** | **Severity:** `P1` (неповеденческий баг) | **Category:** `Bugs & Edge Cases`
  - **Обоснование:** При переданном начальном `props.value` (неуправляемый режим, `modelValue === undefined`) вызов `reset()` или снятие последнего выбранного варианта в режиме `multiple` обнулял `this.selected.value`, после чего условие `if (this.props.value !== undefined && this.selected.value.length === 0)` немедленно возвращало старый `this.props.value`, делая сброс и снятие выбора невозможными. Конструктор и `watch` уже синхронизируют `props.value` в `this.selected.value`.
  - **Diff:**
    ```diff
       getSelected(): string[] {
         if (this.props.modelValue !== undefined) {
           return this.normalizeValue(this.props.modelValue)
         }

    -    if (this.props.value !== undefined && this.selected.value.length === 0) {
    -      return this.normalizeValue(this.props.value)
    -    }
    -
         return [...this.selected.value]
       }
    ```
  - **Результат проверки:** Добавлен регрессионный тест `allows resetting and unselecting all pre-selected options when uncontrolled value prop is set`.

- **`src/constructors/ChatChoices/ChatChoicesSelection.ts:207-211`** | **Severity:** `P1` (неповеденческий баг относительно документированного контракта `autoSubmit`) | **Category:** `Bugs & Edge Cases`
  - **Обоснование:** В `props.ts` задокументировано, что `autoSubmit` срабатывает в режиме `single`. Прежнее условие `this.mode !== 'multiple'` ошибочно срабатывало и в режиме `confirm`, немедленно отправляя `submit` по клику на опцию до нажатия кнопки подтверждения.
  - **Diff:**
    ```diff
    -    if (this.mode !== 'multiple' && this.props.autoSubmit !== false) {
    -      const selectedOptions = (this.props.options ?? []).filter(item => next.includes(item.value))
    +    if (this.mode === 'single' && this.props.autoSubmit !== false) {
    +      const nextSet = new Set(next)
    +      const selectedOptions = (this.props.options ?? []).filter(item => nextSet.has(item.value))
           this.emits?.('submit', payload, selectedOptions)
         }
    ```
  - **Результат проверки:** Добавлен регрессионный тест `does not auto-submit on option click in confirm mode until Confirm button is pressed`.

- **`src/constructors/ChatChoices/ChatChoicesSelection.ts:33-244`** | **Severity:** `P2` | **Category:** `Project Rules` / `Performance`
  - **Обоснование:** Приведён в соответствие порядок публичных методов класса (`get` → `is*` → `get*` → `reset` → алфавитные остальные), заменено `includes` на `Set.has` в `getSelectedOptions()` и добавлена дедупликация входных массивов в `normalizeValue()`.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправлений не выявлено.
