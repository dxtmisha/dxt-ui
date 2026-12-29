# Код-ревью: `Result.ts`

Файл: [Result.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/Result.ts)

## 1. Резюме и оценка качества

**Итоговая оценка:** `37 / 100 (F)` → **`65 / 100 (D)`** после применения немедленных исправлений (грейд ограничен `D` из-за нерешённого блокера `P0`).
**Статус гейта финализации:** **ЗАМОРОЖЕНО (Frozen)** — обнаружен критический поведенческий/контрактный блокер **`P0`** (коллизия слота `#default` с `LabelInclude` и двойной рендер контента).

Оркестратор `Result` структурно хорошо организован: соблюдены алфавитный порядок в `ResultConstructors` и `constructorItems`, ленивая инициализация через `canCreate` и `callInstance`, порядок членов и методов класса (`protected readonly` → `get` → `has*` → `get*`), отсутствие сокращений и SSR-безопасность. Вместе с тем в ходе детальной трассировки реальных сценариев выявлен критический `P0`-дефект конфигурации `LabelInclude`, вызывающий двойной рендер слота `#default`, невалидную HTML-вложенность (`<span><div>`) и некорректную привязку `aria-labelledby`, а также два неповеденческих `P1`-бага (потеря всех пропсов `IconPropsInclude` и скрытие `actionsSecondary` при жёстком `align: 'center'`) и два `P2`-дефекта (`aria-atomic`/`aria-live` для live-region и проверка слота через `Boolean` вместо `isFunction`), которые исправлены на месте.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | B | Чистый оркестратор `DesignLogicAbstract`, корректный DI и `canCreate`; снижено из-за ошибки подключения `LabelInclude` |
| Dependencies & Usages | B+ | Алфавитные импорты, нулевые циклические зависимости; исправлена интеграция с `ActionsInclude` и `IconInclude` |
| Modernity vs Legacy | A | Современные идиомы `DesignLogicAbstract`, `callInstance`, нет устаревших `getRef`/`toBind` |
| Component / Class / Hook Design | B | Чёткое разделение `get`/`has*`/`get*`, порядок методов соответствует `@dxtmisha/functional-basic` |
| Security | A | Нет сырого HTML, динамических RegExp или небезопасных ссылок |
| Accessibility & ARIA | D | Исправлены `aria-atomic="true"` и `aria-live="assertive"`, но `P0` с `LabelInclude` привязывает `aria-labelledby` к слоту `#default` |
| SSR & Isomorphism | A | Полностью изоморфен; нет обращений к браузерным глобалям, таймерам и глобальному состоянию |
| Memory Safety | A | Нет слушателей, таймеров и подписок; ленивые инстансы управляются базовым `DesignLogicAbstract` |
| Bugs & Edge Cases | D | Исправлены потеря `IconPropsInclude` и скрытие `actionsSecondary`; остаётся `P0` с двойным рендером `#default` |
| Unit Tests | F | Отсутствуют обязательные тесты `__tests__/Result.unit.test.ts` и `__tests__/Result.ssr.test.ts` |
| Project Rules | A- | Нет `any`, нет сокращений, полный двуязычный TSDoc, соблюдена сортировка членов и ключей |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`packages/constructor/src/constructors/Result/Result.ts:75-91`** — **`P1` (неповеденческий баг)** (`Bugs & Edge Cases`)
   - **Причина:** В `constructorItems.icon.parameters` в `IconInclude` передавалась фабрика `() => ({ icon: this.getStatusIcon() })`, которая отбрасывала все остальные пропсы из `IconPropsInclude` (`iconAttrs`, `iconDir`, `iconHide`, `iconPalette`, `iconTurn`, `selected`), объявленные в `ResultPropsBasic` и публичном контракте `D1Result`. Выборочная передача всех 7 ключей `IconPropsInclude` восстанавливает контракт без лишних реактивных зависимостей от несвязанных пропсов.
   - **Diff:**
     ```diff
          icon: {
            item: IconInclude,
            canCreate: () => !this.hasImage() && isFilled(this.getStatusIcon()),
            parameters: () => [
     -        () => ({ icon: this.getStatusIcon() }),
     +        () => ({
     +          icon: this.getStatusIcon(),
     +          iconAttrs: this.props.iconAttrs,
     +          iconDir: this.props.iconDir,
     +          iconHide: this.props.iconHide,
     +          iconPalette: this.props.iconPalette,
     +          iconTurn: this.props.iconTurn,
     +          selected: this.props.selected
     +        }),
              this.naming,
              this.components
            ]
          },
     ```
   - **Проверка:** Контракт `IconPropsInclude` полностью сохранён; при отсутствии этих пропсов значения остаются `undefined` (нулевое изменение существующих вызовов). Централизованный прогон `vue-tsc`/`eslint` выполняет оркестратор.

2. **`packages/constructor/src/constructors/Result/Result.ts:59-64`** — **`P1` (неповеденческий баг)** (`Bugs & Edge Cases`)
   - **Причина:** Передача жёсткого `align: 'center'` в `ActionsInclude` приводила к навешиванию класса `.d1-actions--align--center`, в котором стили `Actions` (`packages/constructor/src/constructors/Actions/properties.json:9-13`) принудительно скрывают `.d1-actions__secondary` через `display: none`. В результате задокументированный проп `actionsSecondary` (из `ActionsPropsInclude`) никогда не отображался. Исправлено по каноническому паттерну `Placeholder.ts:52-55`: при наличии `actionsSecondary` передаётся `align: 'right'`, иначе сохраняется `'center'` (а явный `actionsAttrs.align` по-прежнему имеет приоритет в `ComponentIncludeAbstract.toBinds()`).
   - **Diff:**
     ```diff
              () => ({
     -          align: 'center'
     +          align: ActionsInclude.isSecondary(this.props)
     +            ? 'right'
     +            : 'center'
              }),
     ```
   - **Проверка:** При отсутствии `actionsSecondary` поведение идентично (`align: 'center'`).

3. **`packages/constructor/src/constructors/Result/Result.ts:132-145`** — **`P2`** (`Accessibility & ARIA`)
   - **Причина:** По требованиям `a11y-web-ui-accessibility-wcag-and-aria.md` и паттерну `SnackbarItem.ts:237-239` / `ListDesign.tsx:341-343` / `SnippetStatus.ts:45-47` для `role="status"` требуется `aria-live="polite"` + `aria-atomic="true"`, а для `role="alert"` — явные `aria-live="assertive"` + `aria-atomic="true"` для стабильного озвучивания полного блока во всех скринридерах. Дополнительно убрана мутация `Object.assign` за счёт прямого возврата результата `AriaStaticInclude.labelledby`/`describedby`.
   - **Diff:**
     ```diff
        get aria(): AriaList {
     -    const status: ResultStatus = this.props.status ?? 'info'
     -    const aria: AriaList = status === 'error'
     -      ? AriaStaticInclude.role('alert')
     -      : {
     -          ...AriaStaticInclude.role('status'),
     -          ...AriaStaticInclude.live('polite')
     -        }
     +    const isError = (this.props.status ?? 'info') === 'error'
          const labelId = this.callInstance('label', item => (item.is ? item.id : undefined))
          const descriptionId = this.callInstance('description', item => (item.is ? item.id : undefined))

     -    if (labelId) {
     -      Object.assign(aria, AriaStaticInclude.labelledby(labelId))
     -    }
     -
     -    if (descriptionId) {
     -      Object.assign(aria, AriaStaticInclude.describedby(descriptionId))
     -    }
     -
     -    return aria
     +    return {
     +      ...AriaStaticInclude.role(isError ? 'alert' : 'status'),
     +      ...AriaStaticInclude.live(isError ? 'assertive' : 'polite'),
     +      ...AriaStaticInclude.atomic(true),
     +      ...AriaStaticInclude.labelledby(labelId),
     +      ...AriaStaticInclude.describedby(descriptionId)
     +    }
        }
     ```
   - **Проверка:** Семантика ролей `alert`/`status` полностью сохранена, добавлены стандартные live-region атрибуты.

4. **`packages/constructor/src/constructors/Result/Result.ts:1-8, 177-179`** — **`P2`** (`Project Rules` / Boundary Hygiene)
   - **Причина:** В `hasImage()` проверка слота выполнялась через `Boolean(this.slots?.image)` вместо типобезопасного гарда `isFunction(this.slots?.image)` из `@dxtmisha/functional` (как в `LabelInclude.ts`, `Actions.ts`, `Dialog.ts` и `ResultDesign.tsx`).
   - **Diff:**
     ```diff
      import {
        type ConstrBind,
        type ConstrClassObject,
        type ConstrItems,
        DesignLogicAbstract,
     -  isFilled
     +  isFilled,
     +  isFunction
      } from '@dxtmisha/functional'
     ...
        hasImage(): boolean {
     -    return ImageInclude.is(this.props) || Boolean(this.slots?.image)
     +    return ImageInclude.is(this.props) || isFunction(this.slots?.image)
        }
     ```
   - **Проверка:** Поведение для валидных Vue-слотов идентично, исключено ложное срабатывание при не-функциональных значениях.

## 3. Детальные замечания и баги (P0–P3)

- **`P0` (БЛОКЕР — ЗАМОРОЖЕНО) — Коллизия слота `#default` с `LabelInclude`: двойной рендер `#default`, невалидная вложенность HTML (`<span><div>`), сломанный `aria-labelledby` и неработающий слот `#label`** (`packages/constructor/src/constructors/Result/Result.ts:100-108, 134`, кросс-файл с `types.ts:36-39`, `ResultDesign.tsx:91-99, 112`)
  - **Описание:** В `constructorItems.label` экземпляр `LabelInclude` создаётся с `this.slots` и без 7-го аргумента `alternativeSlots = true`, а `canCreate` вызывает `LabelInclude.is(this.props, this.slots)`. При `alternativeSlots === undefined` класс `LabelInclude` использует слот **`#default`** (а не `#label`), тогда как `ResultDesign.renderExtra()` использует тот же слот `#default` для блока `__extra` под описанием.
  - **Детерминированная трасса воспроизведения:**
    - **Вход:** `<D1Result label="Order placed"><template #default><div class="wiki-storybook-card">Total paid: \$47.40</div></template></D1Result>` (буквально история `ResultMediaAndExtra` в `packages/d1/src/components/Ui/Result/D1Result.stories.ts:97-113`).
    - **Путь выполнения:**
      1. `ResultDesign.initRender()` (`ResultDesign.tsx:222`) → `renderHeader()` (`ResultDesign.tsx:112`) → `this.item.callInstanceArray('label', item => item.render())`.
      2. `Result.ts:102` `canCreate`: `LabelInclude.is(this.props, this.slots)` → `true` (из-за `props.label` и/или `'default' in slots`).
      3. `LabelInclude.render()` (`LabelInclude.ts:132-135`) вызывает `this.initLabel()` (`['Order placed']`) **и** `this.initSlot()` (`LabelInclude.ts:303`, так как `this.alternativeSlots` не задан), который вызывает `this.slots.default({})` и рендерит `<div class="wiki-storybook-card">Total paid: \$47.40</div>` **внутри** `<span id="..." class="d1-result__label">`.
      4. Далее `ResultDesign.initRender()` (`ResultDesign.tsx:224`) вызывает `this.renderExtra()` (`ResultDesign.tsx:91-99`), который **повторно** вызывает слот `default` и рендерит `<div class="wiki-storybook-card">Total paid: \$47.40</div>` второй раз внутри `<div class="d1-result__extra">`.
      5. В сценарии без `props.label` (`<D1Result><template #default>Extra</template></D1Result>`) `LabelInclude.is()` всё равно возвращает `true`, создаёт `<span class="d1-result__label">Extra</span>` и выставляет `aria-labelledby` корня на содержимое `#default`, а переданный слот `#label` (документированный в `D1Result.mdx:45`) полностью игнорируется.
    - **Сломанный результат vs ожидаемый контракт:** Слот `#default` дублируется в DOM (с невалидным `<div>` внутри `<span>`) и загрязняет `aria-labelledby`, а слот `#label` не работает. Ожидается, что `#default` рендерится только в `__extra`, а заголовок берётся из `props.label` и (если поддерживается) именованного слота `#label` (как в `Dialog.ts:212-218, 440-445`).
  - **Почему заморожено:** Исправление требует согласованного изменения публичного интерфейса `ResultSlots` в `types.ts` (`LabelSlots` → `LabelAlternativeSlots` или удаление `LabelSlots` и правка `D1Result.mdx`) и последующей перегенерации `packages/d1/src/components/Ui/Result/wikiData.ts` через `npm run ui -- --name result`.
  - **Предлагаемый diff (по паттерну `Dialog.ts`, после согласования с разработчиком):**
    ```diff
    // packages/constructor/src/constructors/Result/Result.ts
     label: {
       item: LabelInclude,
    -  canCreate: () => LabelInclude.is(this.props, this.slots),
    +  canCreate: () => LabelInclude.is(this.props, this.getLabelSlots()),
       parameters: () => [
         this.props,
         this.naming,
         undefined,
    -    this.slots
    +    this.getLabelSlots(),
    +    undefined,
    +    undefined,
    +    true
       ]
     },
    +
    +protected getLabelSlots(): LabelAlternativeSlots | undefined {
    +  return isFunction(this.slots?.label)
    +    ? { label: this.slots.label }
    +    : undefined
    +}
    ```

- **`P2` — Отсутствуют обязательные тесты `__tests__/Result.unit.test.ts` и `__tests__/Result.ssr.test.ts`** (`packages/constructor/src/constructors/Result/Result.ts:1-207`)
  - **Описание:** Не реализованы unit- и SSR-тесты, требуемые `packages/constructor/ai-developer.md` (раздел 6).
  - **Почему это важно:** Именно отсутствие модульных тестов не позволило сразу обнаружить потерю `IconPropsInclude`, скрытие `actionsSecondary` и `P0`-коллизию `LabelInclude` со слотом `#default`.

- **`P3` — Неоднозначность отключения иконки статуса (`icon: null` vs `iconHide`)** (`packages/constructor/src/constructors/Result/Result.ts:187-206`)
  - **Описание:** Тип `IconValue` допускает `null`, но `getStatusIcon()` проверяет `isFilled(this.props.icon)` и при `:icon="null"` откатывается на иконку статуса (`iconInfo` и т. д.). При этом `iconHide: true` скрывает лишь внутренний `<D1Icon>`, оставляя внешний цветной круг `<div class="...__icon">` видимым. Стоит явно определить контракт отключения иконки (например, проп `iconHide` на уровне медиа-секции или трактовка `icon === null`).

- **`P3` — Крупнозернистый скелетон корня (`classBackground`) вместо поэлементного скелетона** (`packages/constructor/src/constructors/Result/Result.ts:110-118, 165-169`)
  - **Описание:** `SkeletonInclude` добавляет `classBackground` на весь корневой элемент `Result`, из-за чего в активном `<D1Skeleton>` весь экран результата превращается в единый сплошной прямоугольник (в отличие от `Alert.ts`, где `skeleton` передаётся в `LabelInclude`, `DescriptionInclude`, `ActionsInclude` и медиа-элемент по отдельности).

- **`P3` — Отсутствие настраиваемых `role` / `ariaLive` (`AriaRolePropsInclude`, `AriaLivePropsInclude`)** (`packages/constructor/src/constructors/Result/Result.ts:132-145`)
  - **Описание:** `Result` всегда выставляет `role="status"` / `aria-live="polite"` даже для статичного `status="empty"` при первичной загрузке страницы, а в `ResultDesign.tsx` `this.item.binds` перебивает внешние `attrs`. Добавление `AriaRolePropsInclude` и `AriaLivePropsInclude` (как в `AlertPropsBasic`) позволит отключать live-озвучивание для статичных empty-экранов.
