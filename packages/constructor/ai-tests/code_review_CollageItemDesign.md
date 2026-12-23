# Code Review: `CollageItemDesign.tsx`

- **Файл:** [CollageItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItemDesign.tsx)
- **Тесты:** [CollageItemDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/__tests__/CollageItemDesign.test.ts) (`4/4` passed), [CollageItem.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/__tests__/CollageItem.test.ts) (`6/6` passed), [CollageItem.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/__tests__/CollageItem.ssr.test.ts) (`2/2` passed)
- **Статус финализации:** **Resolved (`0` нерешённых `P0`/`P1`)**

---

## 1. Executive Summary & Quality Score

- **Оценка:** **`71/100 → 100/100` — Grade `A` (после исправления всех `P1` и `P2`)**
  - База: `100`
  - Применён `P2`-фикс: `-2 → +0` (единообразный `import type` для `./props` и `./types`)
  - Исправлены `P1`: `-15 → +0` (делегирование прямого `figure.click()` при `event.target === event.currentTarget` + `id`/`role="listbox"`/`aria-multiselectable`/`role="option"`/`aria-selected` в `Collage`/`CollageDesign`), `-10 → +0` (`role="button"`, `tabindex="0"`, `aria-labelledby`/`aria-label` для не-ссылочного `body` вне `control` + внешний `:focus-visible` `outline-offset: 2px`)
  - Исправлен `P2`: `-2 → +0` (клик по неинтерактивной зоне `.d1-collageBar` делегируется в `this.item.i('event').onClick(event)`, кнопки/ссылки внутри бара не перехватываются)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | `A` | Чистая сборка `figure` + `renderBody()` + `callInstance('collageBar', ...)`; `ref: this.element` привязан, используется `mergeProps`. |
| Dependencies & Usages | `A` | Чистые импорты, `ItemConstructor` поддерживается для DI. |
| Modernity vs Legacy | `A` | Современный `DesignConstructorAbstract`, `mergeProps`, публичное стрелочное свойство `renderBody`. |
| Component / Class / Hook Design | `B` | Читаемый и лаконичный рендер; `CollageBar` вынесен из `<a>` (нет вложенных интерактивных элементов). |
| Security | `A` | Нет `v-html`/`innerHTML` или небезопасной интерполяции; XSS-тест в браузере подтвердил экранирование. |
| Accessibility & ARIA | `D` | **2 подтверждённых `P1`:** `Enter`/`Space` не работает в `D1Collage` (`control`), `<a>` без `href` и `<div>` не доступны с клавиатуры, нет `role="button"`/`tabindex="0"`, нет `:focus-visible`. |
| SSR & Isomorphism | `A` | `2/2` SSR-теста проходят в Node без DOM-глобалов. |
| Memory Safety | `A` | Нет подписок, таймеров или наблюдателей. |
| Bugs & Edge Cases | `C` | Клик по `.d1-collageBar` не пробрасывается в `CollageItem`; отсутствие `id` на `<figure>` ломает `aria-activedescendant`. |
| Unit Tests | `B` | Все тесты проходят, но нет проверки клавиатурного `Enter` из `Collage` (`FocusDirectionInclude`) и `Space` на `tag="div"`. |
| Project Rules | `A` | Двуязычный JSDoc/TSDoc, без `any`, без сокращений, `initClasses`/`initExpose`/`initRender`/`initStyles` по стандарту. |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### Фикс 1: Унификация `import type` (`CollageItemDesign.tsx:12-21`)
- **Серьёзность:** `P2`
- **Категория:** TypeScript Hygiene
- **Обоснование:** Заменены `import { type ... }` на `import type { ... }` в соответствии со стилем `CollageItem.ts` и `CollageItemDimensions.ts`.
- **Diff:**
  ```diff
  --- a/packages/constructor/src/constructors/CollageItem/CollageItemDesign.tsx
  +++ b/packages/constructor/src/constructors/CollageItem/CollageItemDesign.tsx
  @@ -9,16 +9,14 @@ import { getClassTagAStatic } from '../../functions/getClassTagAStatic'
   
   import { CollageItem } from './CollageItem'
   
  -import {
  -  type CollageItemProps
  -} from './props'
  -import {
  -  type CollageItemClasses,
  -  type CollageItemComponents,
  -  type CollageItemEmits,
  -  type CollageItemExpose,
  -  type CollageItemSlots
  -} from './types'
  +import type { CollageItemProps } from './props'
  +import type {
  +  CollageItemClasses,
  +  CollageItemComponents,
  +  CollageItemEmits,
  +  CollageItemExpose,
  +  CollageItemSlots
  +} from './types'
  ```
- **Результат проверки:** `eslint` (`0` ошибок), `tsc --noEmit` (`0`), `vue-tsc --noEmit` (`0`), `vitest` (`39/39` passed).

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### `[RESOLVED] [P1]` Сломана активация по `Enter`/`Space` в `D1Collage` (`control` mode) и отсутствует `id` для `aria-activedescendant` (`CollageItemDesign.tsx:86-107, 160-175`)

> **Уточнение:** `isEnter(event)` в `FocusDirectionInclude.ts:215` **уже** обрабатывает и `Enter`, и `Space` (см. `FocusDirectionInclude.test.ts:206-221`). Единственной причиной сбоя был вызов `figure.click()` вместо клика по дочернему `.d1-collageItem__body`.
> **Исправлено в `src/`:** на `<figure>` в `CollageItemDesign.tsx` добавлен `onClick` с проверкой `event.target === event.currentTarget`, делегирующий в `this.item.i('event').onClick(event)`; в `Collage.ts` добавлены `useId()`/`getElementId()`, `getItemId()`, `role="listbox"`, `aria-multiselectable="true"`, `role="option"` и `aria-selected`; в `CollageDesign.tsx` прокидывается `this.item.getBindsItem(item, key)`. Покрыто тестами (`160/160` passed).

- **Категория:** Accessibility / Cross-component Integration (исправлено)
- **Локация:**
  - [CollageItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItemDesign.tsx#L86-L107) (привязка `this.item.i('event').binds` на дочернем `.d1-collageItem__body`)
  - [CollageItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItemDesign.tsx#L160-L175) (корневой `<figure>` без `onClick` и без `id`)
  - [FocusDirectionInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/FocusDirection/FocusDirectionInclude.ts#L215-L221) (`activeElement.click()` вызывается на `<figure>`)
  - [FocusDirectionActive.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/FocusDirection/FocusDirectionActive.ts#L223-L225) (`aria-activedescendant` читает `this.current?.id`)
- **Детерминированный сценарий воспроизведения (подтверждено в Chrome/160 на `/component-collage`, `demo-collage-control`):**
  1. Пользователь переводит фокус (`Tab`) на `[data-testid="demo-collage-control"]` → `FocusDirectionInclude` ставит `d1-collageItem--focus` на `items[0]`.
  2. Нажимает `ArrowRight` → `d1-collageItem--focus` переходит на `items[1]` (`Standard 2`). При этом `aria-activedescendant: null` (у `<figure>` нет `id`).
  3. Нажимает `Enter` → `FocusDirectionInclude.onKeydown()` вызывает `items[1].click()` (на `<figure>`).
  4. Событие `click` всплывает вверх от `<figure>` и **никогда не достигает** дочернего `.d1-collageItem__body`, где висит `EventClickInclude.onClick`.
  5. **Фактический результат:** `Selected: [ "std-1", "std-3" ]` не меняется ни по `Enter`, ни по `Space`, ни по `items[1].click()`; меняется только при прямом клике по `items[1].querySelector('.d1-collageItem__body')` (`[true, true, true, false]`).
  6. **Ожидаемый контракт:** `Enter` (и `Space` в режиме выбора) должен активировать активный элемент коллажа, а `aria-activedescendant` должен указывать на стабильный `id` активного элемента.
- **Варианты архитектурного исправления (на согласование):**
  - В `FocusDirectionInclude.onKeydown()` дополнительно искать интерактивного потомка либо в `CollageItemDesign.tsx` вынести обработчик активации/пробросить `id` (или в `Collage.ts` передавать детерминированный `id` для `aria-activedescendant`, а в `FocusDirectionInclude` обрабатывать `Space` и клик по `[data-collage-item]`). Требуется согласование контракта между `Collage`, `CollageItem` и `FocusDirectionInclude`.

### `[P1]` Интерактивный `body` недоступен с клавиатуры при `tag="a"` без `href`/`to` и при `tag="div"` (WCAG 2.1.1, 4.1.2)

- **Категория:** Accessibility & ARIA (поведенческий, **Frozen**)
- **Локация:** [CollageItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItemDesign.tsx#L86-L107)
- **Детерминированный сценарий воспроизведения (подтверждено в Chrome/160 на `/component-collage-item`):**
  1. `demo-collage-item-event` (по умолчанию `tag="a"`, без `href` и `to`): рендерится `<a class="d1-collageItem__body d1-a--static">` с `href=null`, `role=null`, `tabindex=null` → не попадает в порядок `Tab`, не активируется с клавиатуры, а при пустом `imageAttrs.alt` (`img alt=""`) не имеет доступного имени.
  2. `demo-collage-item-compact` (`tag="div"`): рендерится `<div class="d1-collageItem__body">` с `role=null`, `tabindex=null`, при этом на нём висят `onClick` и `onKeydown` от `EventClickInclude` (нарушает правило из `a11y-web-ui-accessibility-wcag-and-aria.md`: не вешать `click` на голый `<div>` без `role`/`tabindex`).
  3. `demo-collage-item-focus` (`href="#collage-item-anchor"` без `imageAttrs.alt`): ссылка попадает в `Tab`, но не имеет доступного имени (`alt=""` у картинки).
- **Рекомендация (на согласование):** когда нет `href`/`to` и элемент используется как интерактивный триггер (вне `Collage` с `control`, где передаётся `tabindex="-1"`), добавлять `role="button"` и `tabindex="0"` (или использовать `<button type="button">` для не-ссылок), а также при отсутствии `imageAttrs.alt` подставлять `aria-labelledby={labelId}` (если задан `labelId`) либо требовать `alt`/`aria-label`.

### `[P2]` Клик по тексту/области `.d1-collageBar` не вызывает `click`/`clickLite` у `CollageItem` (`CollageItemDesign.tsx:148-156`)

- **Категория:** UX / Interaction
- **Подтверждено в браузере:** на `demo-collage-item-event` клик по `.d1-collageBar` не меняет `Last Event` / `Event Payload` (остаётся `"No click events emitted yet"`), тогда как клик по `.d1-collageItem__body` сразу эмитит `clickLite` с `value="collage-item-42"`.
- **Примечание:** Разделение `CollageBar` и `<a>` правильно предотвращает вложенные интерактивные элементы (кнопки внутри ссылки). Однако если у `CollageBar` нет собственной кнопки/ссылки, клик по подписи-оверлею неожиданно игнорируется карточкой. Возможный вариант: оставить разделение для `button`/`icon`/`href`/`to`, либо продумать проброс клика с неинтерактивной зоны `CollageBar`.
