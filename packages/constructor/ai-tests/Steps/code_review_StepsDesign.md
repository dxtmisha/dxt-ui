# Код-ревью: `StepsDesign.tsx`

## 1. Резюме и оценка качества

- **Оценка**: **D (67/100) -> C (79/100)** *(расчётный балл после правок 86/100, ограничен грейдом `C` из-за 1 нерешённого поведенческого/A11y `P1`)*
- **Файл**: [StepsDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/StepsDesign.tsx)
- **Назначение**: Vue-адаптер рендеринга компонента `Steps` на базе `DesignConstructorAbstract` — построение `<nav><ol><li>...`, индикаторов (точка, иконка, номер), слотов (`default`, `item`, `indicator`, `label`, `description`), разделителей-коннекторов и экспортируемого API (`StepsExpose`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Разделение `renderIndicator` / `renderItem` / `initRender`, корректный `DesignConstructorAbstract`, системные метки `// :classes [!]` не нарушены. |
| Dependencies & Usages | A | Использует `mergeProps`, `getBind`, `isFilled`, `isFilledOrNumber`, `AriaStaticInclude`; делегирует рендер иконки в `this.components?.render('icon', ...)`. |
| Modernity vs Legacy | A | Чистый Vue `h()` + `mergeProps()`, без `toBind` и без прямых DOM-мутаций. |
| Component / Class / Hook Design | A | Ленивое обращение к `this.item.i('state')` в `initExpose()`, валидная HTML5-вложенность (`<span>` внутри `<button>`). |
| Security | A | Отсутствуют `innerHTML`/`v-html` и небезопасные атрибуты. |
| Accessibility & ARIA | C | Исправлена инкапсуляция `aria-current="step"`; остаётся нерешённая проблема WCAG 1.4.1 / 4.1.2 — статусы `error`/`finish`/`wait` скрыты от скринридеров (`aria-hidden="true"` на всех индикаторах), а в режиме `dot` различаются только цветом. |
| SSR & Isomorphism | A | Детерминированный рендер без браузерных API; корректно обрабатывает пустой список `items`. |
| Memory Safety | A | Собственных таймеров и слушателей нет. |
| Bugs & Edge Cases | A | Исправлены объектные `IconValue` через `getBind()` и возможная коллизия Vue-ключей между `entry.value` и `index`. |
| Unit Tests | F | Тесты `StepsDesign.test.ts`, `Steps.test.ts`, `Steps.ssr.test.ts` отсутствуют. |
| Project Rules | A | Двуязычный TSDoc, алфавитный порядок `render*` и `init*`, нет `any` и сокращений. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`StepsDesign.tsx:100-118`** — **`P1` (неповеденческий баг), Bugs & Edge Cases**:
   - **Причина**: Поля `StepsItem.icon`, `StepsPropsBasic.iconFinish` и `StepsPropsBasic.iconError` типизированы как `IconValue<Icon>` (`string | ConstrBind<Icon> | null`). Однако `renderIndicator` передавал `icon` напрямую внутрь объекта `{ icon, class: ... }` без `getBind(icon, ..., 'icon')`. При передаче объектного значения (например, `{ icon: 'check', turn: true, size: 'sm' }`) в `D1Icon` уходило вложенное свойство `{ icon: { icon: 'check', ... } }`, из-за чего иконка не отображалась, а дополнительные свойства терялись.
   - **Исправление**: Привязки иконки формируются через `getBind(icon, mergeProps(this.props.iconAttrs ?? {}, { class: this.classes?.value.icon }), 'icon')` (аналогично `IconLiteInclude.ts:56-64` и `IconInclude.ts:62-80`).
   ```diff
   -        this.components?.render(
   -          'icon',
   -          mergeProps(
   -            this.props.iconAttrs ?? {},
   -            {
   -              icon,
   -              class: this.classes?.value.icon
   -            }
   -          ),
   +        this.components?.render(
   +          'icon',
   +          getBind(
   +            icon,
   +            mergeProps(
   +              this.props.iconAttrs ?? {},
   +              {
   +                class: this.classes?.value.icon
   +              }
   +            ),
   +            'icon'
   +          ),
              undefined,
              `icon-${slotData.index}`
            ) ?? []
   ```
   - **Проверка**: Строковые иконки (`'check'`) дают тот же объект `{ ...iconAttrs, class, icon: 'check' }`; объектные иконки (`{ icon: 'check', turn: true }`) корректно разворачиваются в плоские пропсы для `D1Icon`.

2. **`StepsDesign.tsx:135-177`** — **`P2`, Project Rules (ARIA Encapsulation)**:
   - **Причина**: Атрибут `...(slotData.active ? { 'aria-current': 'step' } : {})` был захардкожен инлайн в двух ветках `renderItem`, нарушая правило инкапсуляции ARIA в логическом классе (`ai-memory.md` п. 15).
   - **Исправление**: Вынесено в `this.item.getItemAria(index)` (через `AriaStaticInclude.current('step')`).
   ```diff
   +    const itemAria = this.item.getItemAria(index)
   ...
   -          ...(slotData.active ? { 'aria-current': 'step' } : {})
   +          ...itemAria
   ```

3. **`StepsDesign.tsx:131-134`** — **`P2`, Bugs & Edge Cases (VNode key collision)**:
   - **Причина**: Выражение `key: entry.value ?? index` при смешанном списке (например, `[{ value: 1, label: 'A' }, { label: 'B' }]`) порождало одинаковый VNode-ключ `1` для двух элементов (предупреждение Vue `Duplicate keys found`), а при `value: ''` использовало пустую строку как ключ.
   - **Исправление**: Использован хелпер `isFilledOrNumber(entry.value)` с разделением пространств ключей: `` `value-${entry.value}` `` vs `` `index-${index}` `` (число `0` сохраняется как `'value-0'`, пустая строка безопасно откатывается к `'index-...'`).

## 3. Детальные замечания и баги (P0–P3)

1. **`P1` (поведенческий / A11y / заморожен) — Статусы шага (`error`, `finish`, `wait`) не передаются вспомогательным технологиям, а в режиме `dot` кодируются исключительно цветом** (`StepsDesign.tsx:78-127`, `StepsDesign.tsx:167-185`):
   - **Описание**: Все варианты индикатора (слот `#indicator`, точка `dot`, иконка `iconFinish`/`iconError` и порядковый номер) обёрнуты в `span` с `AriaStaticInclude.hidden()` (`aria-hidden="true"`). При этом в текстовом содержимом или ARIA-атрибутах элемента `<li>`/`<button>` нет никакой индикации статуса `error`, `finish` или `wait` (передаётся только `aria-current="step"` для активного шага). Пользователь скринридера не узнает, что шаг находится в состоянии ошибки (`status="error"`) или уже завершён (`status="finish"`). В режиме `dot` статусы к тому же не имеют иконки и визуально различаются только цветом, что нарушает WCAG 2.2 AA SC 1.4.1 (Use of Color) и SC 4.1.2 (Name, Role, Value).
   - **Детерминированная трасса**:
     `<D1Steps :value="1" status="error" :items="[{ label: 'Order' }, { label: 'Payment' }, { label: 'Done' }]" />` -> `StepsDesign.renderItem()` (`StepsDesign.tsx:130-186`) -> для шага 0 (`finish`) рендерится `<span class="...__indicator" aria-hidden="true"><D1Icon icon="check" /></span>`, для шага 1 (`error`) — `<span class="...__indicator" aria-hidden="true"><D1Icon icon="close" /></span>` и `<li aria-current="step">` -> дерево доступности содержит лишь `Order`, `Payment (current step)`, `Done` без признаков завершения шага 0 и ошибки на шаге 1.
   - **Предлагаемое изменение (требует подтверждения разработчика, т.к. меняет DOM и требует ключей в `TextInclude` вне директории `Steps`)**:
     Добавить визуально скрытый статус (`visuallyHidden`) через локализуемые ключи `TextInclude` (для `finish`/`error` или всех статусов) либо пробрасывать `aria-invalid="true"` при `status === 'error'` (и уточнить визуальную дифференциацию в режиме `dot` — например, контур/форма/штрих помимо цвета).

2. **`P3` — Повторные вычисления состояния в рамках одного вызова `renderItem`** (`StepsDesign.tsx:129-165`):
   - **Описание**: В течение одного `renderItem` последовательно вызываются `getSlotData()`, `getItemClasses()`, `renderIndicator() -> getItemIcon()` и `getItemButtonBinds()`, каждый из которых повторно обращается к `StepsState.getItemStatus()`, `isActive()`, `isItemDisabled()` и `isItemClickable()`. Для типичного степпера (3–7 шагов) накладные расходы минимальны, но при желании их можно сократить за счёт переиспользования вычисленного `slotData`.

3. **`P3` — Слот `#item` не рендерит коннектор `#connector` без явного упоминания в TSDoc** (`StepsDesign.tsx:140-150`):
   - **Описание**: При использовании слота `#item` возвращается `<li>` только с содержимым слота (без `<span class="...__connector">`). Это логично для полного переопределения шага, но стоит явно отразить в описании слота `StepsSlots.item`, чтобы потребители не ожидали автоматический коннектор.

4. **`P3` — Отсутствуют тесты `StepsDesign.test.ts`, `Steps.test.ts`, `Steps.ssr.test.ts`**:
   - **Описание**: Необходимо добавить тесты рендера всех слотов, `dot`-режима, строковых и объектных `IconValue`, `expose`-методов и SSR-изоморфизма.
