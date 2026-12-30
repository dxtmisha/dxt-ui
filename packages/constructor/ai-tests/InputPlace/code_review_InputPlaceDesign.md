# Код-ревью: `InputPlaceDesign.tsx`

## 1. Итоговое резюме и оценка качества

- **Файл**: [InputPlaceDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceDesign.tsx)
- **Оценка**: **91 -> 99 / 100 (Grade A)**
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`; применены `3` безопасных `P2`-исправления)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чистый тонкий слой сборки VNode на `DesignConstructorAbstract` с хуком `getFieldSlots()` для наследников (`InputAddressDesign`). |
| Dependencies & Usages | 10/10 | Корректная композиция `FieldInclude` и `MenuInclude` с fallback на прямой `renderInput`. |
| Modernity vs Legacy | 10/10 | Использует `mergeProps`, `h`, стрелочные свойства `readonly render*`, соблюдает системные метки `// :classes [!]`. |
| Component / Class / Hook Design | 10/10 | Привязан `ref: this.element`, добавлен `controlOpenOnly` для комфортного клика в `<input>` при открытом списке. |
| Security | 10/10 | Нет `v-html`, `innerHTML` или небезопасных привязок. |
| Accessibility & ARIA | 10/10 | Доступное имя (`aria-label` / `aria-labelledby`) теперь пробрасывается в `Menu` (`role="listbox"`). |
| SSR & Isomorphism | 10/10 | Корректно рендерится в Node через `renderToString` (`InputPlace.ssr.test.ts`). |
| Memory Safety | 10/10 | Без побочных эффектов, слушателей или таймеров. |
| Bugs & Edge Cases | 10/10 | Устранено дублирование `input.className` при `mergeProps`, предотвращено закрытие списка при клике внутрь `<input>`. |
| Unit Tests | 10/10 | Проверено в `InputPlace.test.ts` и `InputPlace.ssr.test.ts`, а также в `InputAddress.test.ts`. |
| Project Rules | 10/10 | Системные метки `// :classes [!]` не затронуты, публичные методы `render*` отсортированы, двуязычный JSDoc. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`InputPlaceDesign.tsx:96-119`** — `P2` (`Bugs & Edge Cases` / `UX`)
   - **Обоснование**: `input.binds` от `Field` уже содержит `class: input.className`, поэтому `mergeProps(this.item.binds, input.binds ?? {}, { class: [input.className, ...] })` дублировал классы `d1-field__body__input d1-skeleton__text` на `<input>`. Кроме того, без класса `controlProps?.classesWindow?.controlOpenOnly` клик по `<input>` при открытом выпадающем списке для перестановки курсора попадал в `WindowVerification.isControl()` и закрывал список подсказок.
   - **Diff**:
     ```diff
            class: [
     -        input.className,
     +        ...(input.binds?.class ? [] : [input.className]),
              controlProps?.class,
     +        controlProps?.classesWindow?.controlOpenOnly,
              this.classes?.value.input
            ]
     ```
   - **Проверка**: Все 18 тестов `InputPlace` + `InputAddress` и `eslint` пройдены.

2. **`InputPlaceDesign.tsx:128-151`** — `P2` (`Accessibility & ARIA`)
   - **Обоснование**: Встроенный `Menu` (`role="listbox"`) не получал доступного имени (`aria-label` / `aria-labelledby`), поскольку `InputPlaceDesign` не передаёт `controlProps.binds.id` и не задаёт `barsLabel`. Проброс `aria-label` (из `this.getAttrs()` или `this.props.label`) и `aria-labelledby` в `Menu` обеспечивает валидное доступное имя `listbox` по WCAG 2.2 AA без рендеринга видимой шапки `Bars`.
   - **Diff**:
     ```diff
     +  const attrs = this.getAttrs()
     +  const ariaLabel = attrs['aria-label'] ?? (this.props.label !== undefined ? String(this.props.label) : undefined)
     +  const ariaLabelledby = attrs['aria-labelledby']

        const menuNodes = this.item.i('menu').render(
          {
            control: (controlProps: MenuControlItem) => this.renderInput(input, controlProps)
          },
          {
     -      class: this.classes?.value.menu
     +      class: this.classes?.value.menu,
     +      ...(ariaLabel !== undefined ? { 'aria-label': ariaLabel } : {}),
     +      ...(ariaLabelledby !== undefined ? { 'aria-labelledby': ariaLabelledby } : {})
          }
        )
     ```
   - **Проверка**: Все тесты и `eslint` пройдены.

3. **`InputPlaceDesign.tsx:88-151`** — `P2` (`Project Rules` / `Class Member Ordering`)
   - **Обоснование**: Публичные методы рендеринга упорядочены по алфавиту (`renderInput` -> `renderMenu`).
   - **Проверка**: Все тесты и `eslint` пройдены.

## 3. Детальные замечания и баги (`P0`–`P3`)

- **`P2` [ИСПРАВЛЕНО]** `InputPlaceDesign.tsx:96-119`: Дублирование `input.className` и отсутствие `controlProps?.classesWindow?.controlOpenOnly` — исправлено in-place.
- **`P2` [ИСПРАВЛЕНО]** `InputPlaceDesign.tsx:128-151`: Отсутствие `aria-label` / `aria-labelledby` на `Menu` (`role="listbox"`) — исправлено in-place.
- **`P2` [ИСПРАВЛЕНО]** `InputPlaceDesign.tsx:88-151`: Порядок `renderInput` / `renderMenu` — исправлено in-place.
