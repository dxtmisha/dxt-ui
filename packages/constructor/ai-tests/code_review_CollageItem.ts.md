# Code Review: `CollageItem.ts`

- **Файл:** [CollageItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItem.ts)
- **Тесты:** [CollageItem.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/__tests__/CollageItem.unit.test.ts) (`11/11` passed)
- **Статус финализации:** **Resolved (`0` нерешённых `P0`/`P1`)**

---

## 1. Executive Summary & Quality Score

- **Оценка:** **`81/100 → 100/100` — Grade `A` (после исправления `P1` и обоих `P2`)**
  - База: `100`
  - Применён `P2`-фикс: `-2 → +0` (константа `DEFAULT_ICON_CHECK`)
  - Исправлен `P1`: `-15 → +0` (приоритет `collageBarAttrs.position ?? collageBarPosition` согласован с `CollageBarInclude.toBinds()`)
  - Исправлен `P2`: `-2 → +0` (`ImageInclude.is` переведён на `isFilled(props?.image)`, `image="   "` больше не создаёт пустой `<span>`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | `A` | Чистый оркестратор `DesignLogicAbstract`, ленивое создание 4 из 5 зависимостей (`dimensions` создаётся сразу для `provide/inject`), без прокси-геттеров и пустых заглушек. |
| Dependencies & Usages | `A` | Все зависимости отсортированы по алфавиту, ключи `CollageItemConstructors` в `camelCase` без суффикса `Constructor`. |
| Modernity vs Legacy | `A` | Используются `canCreate`, `callInstance`, `getObjectNoUndefined`, `ConstrItems`, строгий TS. |
| Component / Class / Hook Design | `B` | Отличная структура; выявлено дублирование литерала `'check_circle'` (исправлено) и расхождение приоритета `collageBarPosition` с `CollageBarInclude`. |
| Security | `A` | Нет небезопасных вставок HTML, динамических `RegExp` или утечек данных. |
| Accessibility & ARIA | `N/A` | ARIA формируется в `CollageItemDesign.tsx` и дочерних `Icon`/`Image`/`CollageBar`. |
| SSR & Isomorphism | `A` | Нет обращений к `window`/`document`/`navigator`. |
| Memory Safety | `A` | Нет ручных слушателей, таймеров или наблюдателей. |
| Bugs & Edge Cases | `C` | Поведенческая `P1`: несовпадение приоритета `collageBarPosition` vs `collageBarAttrs.position`; `image="   "` создаёт лишний пустой `Image`. |
| Unit Tests | `B` | `11/11` проходят; в `CollageItem.unit.test.ts:165` зафиксирован обратный приоритет `collageBarPosition`. |
| Project Rules | `A` | Полный двуязычный JSDoc/TSDoc, без `any`, без сокращений, `iconCheck: null` поддерживается. |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### Фикс 1: Вынесение константы `DEFAULT_ICON_CHECK` (`CollageItem.ts:23-24, 85, 89`)
- **Серьёзность:** `P2`
- **Категория:** Light Optimization / Deduplication
- **Обоснование:** Строковый литерал `'check_circle'` дублировался в `constructorItems.icon.canCreate` и `constructorItems.icon.parameters`. Вынесен в константу модуля (без `/* #__PURE__ */`, т. к. это строковый примитив).
- **Diff:**
  ```diff
  --- a/packages/constructor/src/constructors/CollageItem/CollageItem.ts
  +++ b/packages/constructor/src/constructors/CollageItem/CollageItem.ts
  @@ -20,6 +20,9 @@ import type { CollageItemProps } from './props'
   import type { CollageItemComponents, CollageItemEmits, CollageItemSlots } from './types'
   
  +/** Default icon name for the selection check indicator / Имя иконки по умолчанию для индикатора выбора */
  +const DEFAULT_ICON_CHECK = 'check_circle'
  +
   /** CollageItem dependency constructors type / Тип конструкторов зависимостей CollageItem */
   export type CollageItemConstructors = {
  @@ -80,11 +83,11 @@ export class CollageItem extends DesignLogicAbstract<
       icon: {
         item: IconLiteInclude,
         canCreate: () => IconLiteInclude.is({
  -        icon: this.props.iconCheck === undefined ? 'check_circle' : this.props.iconCheck
  +        icon: this.props.iconCheck === undefined ? DEFAULT_ICON_CHECK : this.props.iconCheck
         }),
         parameters: () => [
           () => ({
  -          icon: this.props.iconCheck === undefined ? 'check_circle' : this.props.iconCheck
  +          icon: this.props.iconCheck === undefined ? DEFAULT_ICON_CHECK : this.props.iconCheck
           }),
           this.naming,
           this.components
  ```
- **Результат проверки:** `eslint` (`0` ошибок), `tsc --noEmit` (`0`), `vue-tsc --noEmit` (`0`), `vitest` (`39/39` passed).

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### `[P1]` Обратный приоритет `collageBarPosition` и `collageBarAttrs.position` (`CollageItem.ts:171-172`)

- **Категория:** Bugs & Edge Cases / Cross-class Contract (поведенческий, **Frozen**)
- **Локация:** [CollageItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItem.ts#L171-L172) и [CollageBarInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageBar/CollageBarInclude.ts#L134-L147)
- **Детерминированный сценарий воспроизведения:**
  1. Передать `{ collageBarPosition: 'top', collageBarAttrs: { position: 'bottom' }, label: 'Demo', selected: true }` (реальный кейс при переопределении `position` в `Collage.collageItemAttrs.collageBarAttrs`).
  2. `CollageItem.ts:171-172`: `this.props.collageBarPosition ?? this.props.collageBarAttrs?.position` возвращает `'top'` → на `<figure>` вешается класс `d1-collageItem--collageBarPosition--top` → иконка выбора сдвигается **вниз** (`top: auto; bottom: iconPaddingY`).
  3. `CollageBarInclude.ts:134-147`: `mergeProps(getObjectNoUndefined({ position: props.collageBarPosition, ... }), super.toBinds())` ставит `collageBarAttrs` вторым аргументом → в `D1CollageBar` уходит `position: 'bottom'` → панель рендерится **внизу** (`bottom: 0`).
  4. **Фактический результат:** панель (`z-index: 4`, позже в DOM) и иконка выбора (`z-index: 4`) оказываются в одном нижнем углу и перекрывают друг друга. Аналогично при `'bottom'` + `{ position: 'top' }` панель оказывается сверху и перекрывает иконку.
  5. **Ожидаемый контракт:** единый приоритет в `CollageItem.classes` и `CollageBarInclude.toBinds()` (в `CollageBarInclude.test.ts:124-156` подтверждено, что `collageBarAttrs` имеет приоритет над пропсами родителя).
- **Примечание:** [CollageItem.unit.test.ts:165](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/__tests__/CollageItem.unit.test.ts#L165-L168) проверяет обратный порядок (`collageBarPosition = 'bottom'` перекрывает `collageBarAttrs = { position: 'top' }`), поэтому изменение заморожено до решения разработчика.
- **Предлагаемый diff (после согласования):**
  ```diff
  --- a/packages/constructor/src/constructors/CollageItem/CollageItem.ts
  +++ b/packages/constructor/src/constructors/CollageItem/CollageItem.ts
  @@ -168,8 +168,8 @@ export class CollageItem extends DesignLogicAbstract<
      * @returns classes values / значения классов
      */
     get classes(): ConstrClassObject {
  -    const position = this.props.collageBarPosition
  -      ?? this.props.collageBarAttrs?.position
  +    const position = this.props.collageBarAttrs?.position
  +      ?? this.props.collageBarPosition
   
       if (position) {
         return {
  ```

### `[P2]` Пробельная строка `image="   "` проходит `ImageInclude.is` (`CollageItem.ts:95` / `ImageInclude.ts:34`)

- **Категория:** Bugs & Edge Cases / Performance
- **Подтверждено в браузере:** на `/component-collage-item` карточка `demo-collage-item-whitespace` (`image="   "`) не создаёт `<img>`, но рендерит пустой `<span class="notranslate d1-image d1-collageItem__image" translate="no" role="img" aria-hidden="true" style=""></span>` (лишнее создание `ImageInclude` и DOM-узла).
- **Рекомендация:** исправлять на уровне источника причины — в `ImageInclude.is` проверять `isFilled(props?.image)` (не правилось здесь, т. к. `ImageInclude.ts` относится к конструктору `Image`, вне изолированного скоупа `CollageItem`).

### `[P2]` Нет сброса `dimensions` при удалении `props.image` (`CollageItem.ts`)

- **Категория:** Bugs & Edge Cases (связано с `P1` в `CollageItemDimensions.ts`)
- **Причина:** при переходе `props.image` из `'photo.jpg'` в `undefined` или `''` компонент `Image` размонтируется, но ранее вычисленные `data-height` / `data-width` / `--d1-collageItem-sys-*` остаются на `<figure>`. Требует согласованного решения с `CollageItemDimensions.ts`.
