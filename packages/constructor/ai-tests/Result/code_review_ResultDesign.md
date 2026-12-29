# Код-ревью: `ResultDesign.tsx`

Файл: [ResultDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Result/ResultDesign.tsx)

## 1. Резюме и оценка качества

**Итоговая оценка:** `57 / 100 (F)` → **`79 / 100 (C)`** после применения немедленных исправлений (грейд ограничен `C` из-за нерешённого поведенческого/архитектурного блокера `P1`).
**Статус гейта финализации:** **ЗАМОРОЖЕНО (Frozen)** — остаётся нерешённый поведенческий **`P1`-блокер** в `renderMedia()` (дублирование BEM-классов `__icon` и `__image` на обёртках и внутренних компонентах `D1Icon`/`D1Image`, плюс выпадение `D1Image` из потока разметки).

Класс `ResultDesign` следует архитектуре `DesignConstructorAbstract`: соблюдён порядок членов и методов (`protected readonly item`, `constructor`, публичные стрелочные `renderActions`/`renderExtra`/`renderHeader`/`renderMedia` в алфавитном порядке, защищённые `initClasses`/`initExpose`/`initRender`/`initStyles` в алфавитном порядке), сохранена системная метка `// :classes [!]`, привязана ссылка `ref: this.element`, используется `mergeProps(...)` на корневом узле. В ходе ревью на месте исправлены два неповеденческих `P1`-бага (рендер пустых DOM-обёрток `__media`/`__image` при пустом выводе `ImageInclude` и ложное скрытие фокусируемой `dynamic`-иконки внутри `aria-hidden="true"`) и `P2`-дефект прямого вызова слотов без `isFunction`/`initSlot`. Нерешённым блокером остаётся структура обёрток в `renderMedia()`, вызывающая двойное применение BEM-стилей `__icon`/`__image` и выпадение `D1Image` из контейнера.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | C | Корректная декомпозиция `render*` и `init*`, но обёртки `__icon`/`__image` дублируют BEM-классы дочерних `Include` |
| Dependencies & Usages | A | Чистые импорты, `description` рендерится напрямую через `callInstanceArray` без лишнего wrapper-метода |
| Modernity vs Legacy | A | Используются `mergeProps`, `initSlot` (`renderSlot`), стрелочные свойства рендереров |
| Component / Class / Hook Design | B | Соблюдена видимость (`public` для `render*`, `protected` для `init*`), точные типы возврата |
| Security | A | Нет `innerHTML`, `v-html` или небезопасных динамических атрибутов |
| Accessibility & ARIA | B+ | Исправлен баг `aria-hidden="true"` вокруг `dynamic`-иконки; отмечено ограничение `aria-hidden` на слоте `#icon` |
| SSR & Isomorphism | A | Чистый рендер VNode без браузерных API; `initSlot` корректно формирует SSR-фрагменты |
| Memory Safety | A | Нет подписок, таймеров или утечек DOM-ссылок |
| Bugs & Edge Cases | C | Исправлен пустой контейнер `__image` и `isFunction`; остаётся `P1` дублирования классов/позиционирования медиа и зависимость от `P0` слота `#default` |
| Unit Tests | F | Отсутствуют обязательные тесты `__tests__/ResultDesign.test.ts`, `__tests__/Result.test.ts`, `__tests__/Result.ssr.test.ts` |
| Project Rules | A | Нулевые сокращения, двуязычный TSDoc, системные метки `// :classes [!]` не нарушены |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`packages/constructor/src/constructors/Result/ResultDesign.tsx:144-152`** — **`P1` (неповеденческий баг)** (`Bugs & Edge Cases`)
   - **Причина:** В `renderMedia()` при `this.item.hasImage() === true` (передан проп `image`, но компонент `image` не зарегистрирован в `components` или `ImageInclude.render()` вернул `[]`) код безусловно добавлял пустой `<div class="...__image"></div>` и оборачивал его в `<div class="...__media"></div>`. Добавлена проверка `if (imageNodes.length > 0)`, аналогичная `PlaceholderDesign.tsx:78-89` и ветке `iconNodes.length > 0` ниже.
   - **Diff:**
     ```diff
          } else if (this.item.hasImage()) {
     -      children.push(
     -        h('div', this.getKeyClass('image'), this.item.callInstanceArray('image', item => item.render()))
     -      )
     +      const imageNodes = this.item.callInstanceArray('image', item => item.render())
     +
     +      if (imageNodes.length > 0) {
     +        children.push(
     +          h('div', this.getKeyClass('image'), imageNodes)
     +        )
     +      }
          }
     ```
   - **Проверка:** При наличии отрендеренного изображения вывод полностью идентичен; при пустом массиве пустые DOM-обёртки не создаются.

2. **`packages/constructor/src/constructors/Result/ResultDesign.tsx:160-171`** — **`P1` (неповеденческий баг доступности)** (`Accessibility & ARIA`)
   - **Причина:** После исправления проброса `iconAttrs` в `Result.ts` пользователь может передать `iconAttrs: { dynamic: true, ariaLabel: '...' }` или `icon: { icon: 'refresh', dynamic: true }`. В этом случае `D1Icon` рендерит фокусируемый элемент (`role="button" tabindex="0"`), однако внешняя обёртка `<div class="...__icon">` в `ResultDesign.tsx` безусловно выставляла `aria-hidden="true"`, что является прямым нарушением WCAG 4.1.2 / WAI-ARIA (фокусируемый потомок внутри `aria-hidden="true"`). Добавлена проверка `isDynamic`, оставляющая `aria-hidden="true"` для всех статических (неинтерактивных) иконок и снимающая его при `dynamic: true`.
   - **Diff:**
     ```diff
          } else {
            const iconNodes = this.item.callInstanceArray('icon', item => item.renderIcon())

            if (iconNodes.length > 0) {
     +        const isDynamic = this.item.callInstanceBoolean('icon', item => Boolean(item.iconBind.dynamic))
     +
              children.push(
                h('div', {
                  ...this.getKeyClass('icon'),
     -            ...AriaStaticInclude.hidden()
     +            ...(isDynamic ? {} : AriaStaticInclude.hidden())
                }, iconNodes)
              )
            }
          }
     ```
   - **Проверка:** Для дефолтных (статических) иконок `aria-hidden="true"` сохраняется без изменений; при `dynamic: true` исключается недопустимое сокрытие интерактивного элемента.

3. **`packages/constructor/src/constructors/Result/ResultDesign.tsx:1-8, 74-159`** — **`P2`** (`Modernity vs Legacy` / `Bugs & Edge Cases`)
   - **Причина:** В методах `renderActions`, `renderExtra`, `renderHeader` и `renderMedia` слоты проверялись через truthiness (`this.slots?.<name>`) и вызывались напрямую `[this.slots.<name>()]`, вместо типобезопасной проверки `isFunction(this.slots?.<name>)` и стандартного `this.initSlot('<name>')` (`renderSlot`, как в `AlertDesign.tsx:74-80`). Использование `initSlot` обеспечивает корректные фрагменты Vue/SSR и защиту от не-функциональных значений.
   - **Diff:**
     ```diff
      import {
        type ConstrOptions,
        type ConstrStyles,
        DesignConstructorAbstract,
     -  isFilled
     +  isFilled,
     +  isFunction
      } from '@dxtmisha/functional'
     ...
        readonly renderActions = (): VNode[] => {
     -    if (this.slots?.actions) {
     +    if (isFunction(this.slots?.actions)) {
            return [
     -        h('div', this.getKeyClass('actions'), [this.slots.actions()])
     +        h('div', this.getKeyClass('actions'), this.initSlot('actions'))
            ]
          }
     ...
        readonly renderExtra = (): VNode[] => {
     -    if (!this.slots?.default) {
     +    if (!isFunction(this.slots?.default)) {
            return []
          }

          return [
     -      h('div', this.getKeyClass('extra'), [this.slots.default()])
     +      h('div', this.getKeyClass('extra'), this.initSlot('default'))
          ]
        }
     ...
     -    if (this.slots?.subtitle) {
     +    if (isFunction(this.slots?.subtitle)) {
            children.push(
     -        h('div', this.getKeyClass('subtitle'), [this.slots.subtitle()])
     +        h('div', this.getKeyClass('subtitle'), this.initSlot('subtitle'))
            )
          }
     ...
     -    if (this.slots?.image) {
     +    if (isFunction(this.slots?.image)) {
            children.push(
     -        h('div', this.getKeyClass('image'), [this.slots.image()])
     +        h('div', this.getKeyClass('image'), this.initSlot('image'))
            )
          }
     ...
     -    } else if (this.slots?.icon) {
     +    } else if (isFunction(this.slots?.icon)) {
            children.push(
              h('div', {
                ...this.getKeyClass('icon'),
                ...AriaStaticInclude.hidden()
     -        }, [this.slots.icon()])
     +        }, this.initSlot('icon'))
            )
          }
     ```
   - **Проверка:** Соответствует паттерну `AlertDesign.tsx` и `BlockDesign.tsx`.

## 3. Детальные замечания и баги (P0–P3)

- **`P1` (БЛОКЕР — ЗАМОРОЖЕНО) — Дублирование BEM-классов `__icon` и `__image` на обёртках `<div>` и внутренних компонентах `D1Icon`/`D1Image`, плюс выпадение `D1Image` из потока разметки** (`packages/constructor/src/constructors/Result/ResultDesign.tsx:144-171`, кросс-файл с `Result/style.scss:16-24` и `packages/d1/src/components/Ui/Result/properties.json`)
  - **Описание:**
    1. Ветка `icon`: `IconInclude.renderIcon()` (`IconInclude.ts:73`, `IconLiteInclude.ts:107-113`) автоматически присваивает дочернему `<D1Icon>` класс `this.naming.getSubClass('icon')` (`d1-result__icon`). Затем `ResultDesign.tsx:164-169` оборачивает его во второй элемент `<div class="d1-result__icon">`. Оба узла одновременно получают правила `.d1-result__icon` и `.d1-result--status--* .d1-result__icon` (двойной полупрозрачный фон поверх самого себя и растягивание внутреннего `<D1Icon>` до полного размера внешнего круга `4rem × 4rem`).
    2. Ветка `image`: `ImageInclude.render()` (`ComponentIncludeAbstract.ts:141, 255`) аналогично вешает класс `d1-result__image` на `<D1Image>`, а `ResultDesign.tsx:148-150` оборачивает его в `<div class="d1-result__image">`. При этом `Image/style.scss:10` задаёт на `.d1-image` абсолютное позиционирование (`@include ui.absolute;`, `position: absolute; inset: 0`), а ни `.d1-result`, ни `.d1-result__media`, ни `.d1-result__image` не имеют `position: relative` и размеров (и в `ImageInclude` не передаётся `static: true`).
  - **Детерминированная трасса воспроизведения:**
    - **Сценарий 1 (Иконка):** `<D1Result status="success" label="Paid" />` → `ResultDesign.tsx:160-169` рендерит `<div class="d1-result__icon"><span class="d1-icon ... d1-result__icon">...</span></div>` → `D1Result/styleToken.scss:22-27, 67-72` применяет `width: 4rem; height: 4rem; background-color: rgba(success, 0.08)` к обоим узлам, удваивая непрозрачность фона (~15.4%) и ломая соотношение круга и глифа.
    - **Сценарий 2 (Изображение):** `<D1Result image="https://example.com/ok.png" label="Done" />` → `ResultDesign.tsx:144-151` рендерит `<div class="d1-result__image"><span class="d1-image d1-image--type--image d1-result__image"></span></div>` → `Image/style.scss:10` применяет `position: absolute; inset: 0` → из-за отсутствия `position: relative` в `Result/style.scss:1-25` и отсутствия размеров `#image` в `D1Result/properties.json` изображение вырывается за пределы `D1Result` на ближайшего позиционированного предка или весь viewport (а с одним `position: relative` без размеров или `static: true` схлопывается в `0×0 px`).
  - **Почему заморожено:** Решение требует согласования архитектуры медиа-узлов (убрать лишнюю обёртку или разделить классы `#iconBox`/`#icon`, а для `Image` выбрать между `static: true` по умолчанию и `position: relative` + токенами размеров `#image` в `D1Result/properties.json`) и последующего запуска `npm run constructor` / `npm run ui`.
  - **Предлагаемый diff (ориентир после согласования):**
    ```diff
    // Вариант для Result.ts (если иллюстрация должна течь в потоке по умолчанию):
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        this.emits,
    +   () => ({ static: true })
      ]
    },
    ```
    И для `icon` — либо рендерить `iconNodes` напрямую (стилизуя `<D1Icon>` через `compMod` / `circle` / `width` и `D1Result/properties.json`), либо вынести класс контейнера круга отдельно от `d1-result__icon`.

- **`P1` (Кросс-файловое следствие `P0` из `Result.ts`) — Двойной рендер `#default` в `renderHeader()` и `renderExtra()`** (`packages/constructor/src/constructors/Result/ResultDesign.tsx:91-99, 112, 222-224`)
  - **Описание:** В `initRender()` последовательно вызываются `renderHeader()` (внутри которого `label.render()` забирает `#default` из-за отсутствия `alternativeSlots = true` в `Result.ts`) и `renderExtra()` (который снова рендерит `#default` в `<div class="...__extra">`). Корневая причина и diff исправления подробно описаны в [code_review_Result.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Result/code_review_Result.md) и [code_review_Result_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Result/code_review_Result_entity.md).

- **`P2` — Отсутствуют обязательные тесты `__tests__/ResultDesign.test.ts`, `__tests__/Result.test.ts`, `__tests__/Result.ssr.test.ts`** (`packages/constructor/src/constructors/Result/ResultDesign.tsx:1-259`)
  - **Описание:** В каталоге компонента нет тестовых файлов, проверяющих DOM-иерархию, классы `initClasses()`, `expose().elementHtml`, слоты и SSR-изоморфизм.

- **`P3` — Безусловный `aria-hidden="true"` на слоте `#icon` и порядок `mergeProps` для `role`/`aria-live`** (`packages/constructor/src/constructors/Result/ResultDesign.tsx:153-159, 230-239`)
  - **Описание:**
    1. Слот `#icon` обёрнут в `aria-hidden="true"`, что скроет информативный SVG с `<title>`/`role="img"` или интерактивный элемент, если разработчик передаст его в слот `#icon`.
    2. `mergeProps(this.getAttrs(), this.item.binds, ...)` соответствует шаблону `DesignConstructorAbstract`, но не позволяет потребителю переопределить `role`/`aria-live` через внешние attrs до добавления соответствующих пропсов (`AriaRolePropsInclude`, `AriaLivePropsInclude`) в `ResultPropsBasic`.
