# Код-ревью: `Steps.ts`

## 1. Резюме и оценка качества

- **Оценка**: **F (34/100) -> C (76/100)** *(грейд ограничен `C` из-за 2 нерешённых поведенческих `P1`)*
- **Файл**: [Steps.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Steps/Steps.ts)
- **Назначение**: Основной оркестратор логики компонента `Steps` на базе `DesignLogicAbstract` — координация `EnabledInclude`, `ModelValueInclude`, `SkeletonInclude`, `StepsState`, `TextInclude`, генерация ARIA/привязок/классов шагов и клавиатурная навигация с поддержкой RTL.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Удалена мёртвая зависимость `icon: IconInclude`; ключи `StepsConstructors`, `constructorItems` и методы строго упорядочены; инкапсулированы ARIA шага (`getItemAria`) и хелперы поиска доступного индекса. |
| Dependencies & Usages | A | Использует проектные утилиты `isRtl`, `isMetaKey`, `AriaStaticInclude`, `TextInclude`, ленивый `SkeletonInclude` через `canCreate`. |
| Modernity vs Legacy | A | Удалена ручная проверка `getComputedStyle(this.element.value!).direction` с non-null assertion `!` в пользу `isRtl()`. |
| Component / Class / Hook Design | C | `() => this.props.readonly` в `model` фактически не работает (не вызывается `ModelValueInclude.onClick`); `getItemClasses()` вешает блочные модификаторы `--disabled`/`--clickable` на `<li>`. |
| Security | A | Безопасные DOM-запросы по BEM-селектору компонента, сырого HTML нет. |
| Accessibility & ARIA | B | Исправлены пропуск disabled-шагов, `Home`/`End` с `linear`, защита `isComposing`/`isMetaKey`, `isRtl` и фокус по scoped-селектору кнопки; остаётся поведенческая проблема с `disabled` на кнопке в режиме `readonly`. |
| SSR & Isomorphism | A | Все DOM-вызовы защищены через `isDomRuntime()` и `isRtl()`. |
| Memory Safety | A | Подписки `ModelValueInclude` создаются внутри `EffectScope` оркестратора и освобождаются при размонтировании; слушатели навешиваются декларативно через VNode. |
| Bugs & Edge Cases | B | Исправлены 3 неповеденческих `P1`-бага клавиатурной навигации; остаются поведенческие дефекты `readonly` и модификаторов элементов. |
| Unit Tests | F | Тесты `Steps.unit.test.ts` и `Steps.ssr.test.ts` отсутствуют. |
| Project Rules | A | Двуязычный TSDoc, строгий порядок методов, нулевые сокращения, явные возвращаемые типы. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`Steps.ts:241-343`** — **`P1` (неповеденческие баги), Accessibility & ARIA / Bugs & Edge Cases**:
   - **Причина**: В `onKeydown` присутствовали 3 объективных дефекта:
     1. Стрелки (`ArrowRight`/`ArrowLeft`/`ArrowDown`/`ArrowUp`) проверяли только соседний `index ± 1` и обрывались при первом же отключённом шаге (`item.disabled: true`), делая следующие доступные шаги недостижимыми с клавиатуры; `Home` и `End` проверяли только `0` и `items.length - 1`, ничего не делая, если первый шаг отключён или последний недоступен из-за `linear: true`; нажатие `Home`/`End` на уже сфокусированном крайнем шаге испускало лишнее событие `click`.
     2. Отсутствовала проверка `event.isComposing || isMetaKey(event)`, из-за чего перехватывались системные сочетания браузера (`Alt+ArrowLeft` / `Cmd+ArrowLeft` для истории) и активный ввод IME.
     3. Фокус искался через `this.element.value.querySelectorAll<HTMLButtonElement>('button')`, что при наличии `<button>` внутри слотов (`label`, `description`, `default`) переводило фокус на произвольную кнопку слота вместо кнопки шага.
   - **Исправление**: Добавлены защищённые методы `getEdgeClickableIndex()` и `getNextClickableIndex()` (в алфавитном порядке до `onKeydown`), добавлен guard `event.isComposing || isMetaKey(event)`, исключён повторный выбор текущего индекса (`targetIndex === index`), а селектор фокуса сужен до `` `button.${this.naming.getSubClass('button')}` ``.
   ```diff
   +  protected getEdgeClickableIndex(fromEnd: boolean): number | undefined { ... }
   +  protected getNextClickableIndex(index: number, step: 1 | -1): number | undefined { ... }
   +
      protected onKeydown(event: KeyboardEvent, index: number): void {
        const state = this.i('state')
        const items = state.getItems()
   
   -    if (items.length === 0 || !this.props.clickable) {
   +    if (
   +      event.isComposing
   +      || isMetaKey(event)
   +      || items.length === 0
   +      || !this.props.clickable
   +    ) {
          return
        }
   
   -    const isRtl = isDomRuntime()
   -      && Boolean(this.element.value)
   -      && getComputedStyle(this.element.value!).direction === 'rtl'
   +    const isRightToLeft = isRtl(this.element.value)
   ...
   -    if (targetIndex === undefined || targetIndex < 0 || targetIndex >= items.length) {
   -      return
   -    }
   -
   -    if (!state.isItemClickable(targetIndex)) {
   +    if (targetIndex === undefined || targetIndex === index) {
          return
        }
   ...
        if (isDomRuntime() && this.element.value) {
   -      const buttons = this.element.value.querySelectorAll<HTMLButtonElement>('button')
   +      const buttons = this.element.value.querySelectorAll<HTMLButtonElement>(
   +        `button.${this.naming.getSubClass('button')}`
   +      )
          buttons[targetIndex]?.focus()
        }
      }
   ```
   - **Проверка**: Локальная трассировка сценариев: `[enabled, disabled, enabled]` — `ArrowRight` переходит `0 -> 2`; `[disabled, enabled, enabled]` — `Home` с `2` переходит на `1`; `linear: true, current = 2, len = 4` — `End` с `0` переходит на `2`, `ArrowRight` с `2` остаётся на месте; `Alt+ArrowLeft` игнорируется; `<button>` в слоте `#description` не сбивает индекс фокуса.

2. **`Steps.ts:7-9, 250`** — **`P2`, Project Rules / RTL**:
   - **Причина**: Ручная проверка `getComputedStyle(this.element.value!).direction === 'rtl'` дублировала готовую функцию `isRtl()` из `@dxtmisha/functional`, содержала non-null assertion `!` и не учитывала атрибут `dir="rtl"` на предках при отсутствии вычисленных стилей (например, в jsdom).
   - **Исправление**: Заменено на `const isRightToLeft = isRtl(this.element.value)`.

3. **`Steps.ts:12-38, 53-68`** — **`P2`, Dead Code / Tree-Shaking**:
   - **Причина**: Зависимость `icon: IconInclude` в `StepsConstructors` и `constructorItems` нигде не вызывалась (иконки отдельных шагов рендерятся напрямую в `StepsDesign` через `this.components?.render('icon', ...)`), при этом `StepsProps` не содержит свойства `icon`, а сам импорт `IconInclude` тянул лишний runtime-код в бандл. Внешних использований `StepsConstructors` в репозитории нет.
   - **Исправление**: Удалены `IconInclude` из runtime-импортов и ключ `icon` из `StepsConstructors` и `constructorItems`; сохранён `import type { IconValue } from '../Icon'`.

4. **`Steps.ts:103-163`** — **`P2`, ARIA Encapsulation & Boundary Hygiene**:
   - **Причина**:
     - В `getItemButtonBinds()` условие `disabled || !clickable` содержало дублирующую булеву проверку (поскольку `isItemClickable()` уже проверяет `isItemDisabled()`), вызывая `isItemDisabled(index)` дважды на каждый шаг.
     - Атрибут `aria-current="step"` формировался инлайн в `StepsDesign.tsx` в обход правила инкапсуляции ARIA в логическом классе (`ai-memory.md` п. 15).
     - В геттерах `aria` и `classes` выполнялось избыточное клонирование объектов `{ ... }`.
   - **Исправление**: Добавлен `getItemAria(index: number): AriaList` через `AriaStaticInclude.current('step')`, упрощён `getItemButtonBinds` до `disabled: !state.isItemClickable(index)`, убраны лишние spread-обёртки в `aria` и `classes`.

## 3. Детальные замечания и баги (P0–P3)

1. **`P1` (поведенческий / заморожен) — Аргумент `() => this.props.readonly` в `ModelValueInclude` не действует** (`Steps.ts:62-77`):
   - **Описание**: `Steps.ts:76` передаёт `() => this.props.readonly` пятым аргументом в `ModelValueInclude<number>`. Однако в `ModelValueInclude.ts:127-146` проверка `!this.isReadonly()` выполняется только в методе `onClick()`, тогда как `StepsState` вызывает исключительно `model().get()` и `model().set()` (`ModelValueInclude.ts:103-105`), которые игнорируют флаг `readonly`.
   - **Детерминированная трасса**:
     `<D1Steps readonly :value="0" :items="items" />` -> вызов `stepsRef.setCurrent(1)` -> `StepsState.setCurrent(1)` (`StepsState.ts:171`) -> `ModelValueInclude.set(1)` (`ModelValueInclude.ts:104`) -> значение модели изменяется на `1`, `ModelInclude` испускает `update:value` и `update:modelValue`, `StepsState` испускает `change` несмотря на `readonly: true`.
   - **Рекомендация**: Согласовать с разработчиком поведение `readonly` для `StepsExpose` (`setCurrent`/`next`/`previous`): либо проверять `!this.enabled().isEnabled` в `StepsState.setCurrent()`, либо явно задокументировать, что `readonly` блокирует только пользовательский ввод, и убрать неработающий аргумент `readonly` из `ModelValueInclude`.

2. **`P1` (поведенческий / заморожен) — Смешение блочных и элементных модификаторов в `getItemClasses(index)` и недоступность кнопок фокусу в режиме `readonly`** (`Steps.ts:154-184`):
   - **Описание**:
     - `getItemClasses(index)` добавляет на каждый `<li>` модификаторы уровня блока `d1-steps--disabled` и `d1-steps--clickable` (идентичные корневым модификаторам на `<nav>`). В сочетании с `StepsState.isItemDisabled()` при `readonly: true` каждый `<li>` получает класс `d1-steps--disabled`, а `<button>` получает нативный атрибут `disabled: true` (удаляющий кнопку из Tab-порядка, хотя по WAI-ARIA `readonly` элементы должны оставаться фокусируемыми).
     - Кроме того, в `D1Steps` (`styleToken.scss`) селекторы статуса `.d1-steps .d1-steps__item.d1-steps--status--*` имеют более высокую специфичность `(0,4,0)` и переопределяют `.d1-steps--disabled` `(0,1,0)`, делая класс `d1-steps--disabled` на `<li>` визуально неэффективным для текста заголовка и индикатора.
   - **Детерминированная трасса**:
     `<D1Steps readonly clickable :items="[{ label: 'Cart' }, { label: 'Pay' }]" />` -> `Steps.getItemClasses(0)` (`Steps.ts:180`) возвращает `{ 'd1-steps--disabled': true, ... }` -> `Steps.getItemButtonBinds(0)` (`Steps.ts:159`) возвращает `{ type: 'button', disabled: true, ... }` -> пользователь не может сфокусироваться на шаге клавишей `Tab`, а элемент помечен как `disabled` вместо `readonly`.
   - **Предлагаемое изменение (требует согласования контракта DOM/CSS)**:
     Отделить `readonly` от `disabled` в `StepsState.isItemDisabled()` и в `getItemButtonBinds()` использовать `disabled: state.isItemDisabled(index) || (Boolean(this.props.linear) && index > state.getCurrent())` + `...AriaStaticInclude.readonly(this.i('enabled').isReadonly)`.

3. **`P3` — Семантика режима `linear` при возврате на предыдущий шаг** (`Steps.ts:241-343`, `StepsState.ts:59-61`):
   - **Описание**: По текущему контракту `props.ts:38` (`index <= current`), если пользователь в режиме `linear` находится на шаге `2` и возвращается кликом или стрелкой на шаг `0`, шаги `1` и `2` немедленно блокируются (`index > 0`), и пользователь не может вернуться обратно на шаг `2` кликом по степперу. Это соответствует текущему TSDoc, но отличается от классического паттерна «maxReachedStep»; стоит проверить требования продукта.

4. **`P3` — Отсутствует набор тестов (`Steps.unit.test.ts`, `Steps.ssr.test.ts`)**:
   - **Описание**: Покрыть ленивую инициализацию зависимостей (`skeleton` не создаётся при `isSkeleton !== true`), переопределение `constructors`, клавиатурную навигацию (LTR/RTL, `disabled`, `linear`, `Home`/`End`, `isMetaKey`, `isComposing`, кнопки в слотах) и SSR.
