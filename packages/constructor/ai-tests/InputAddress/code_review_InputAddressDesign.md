# Код-ревью: `InputAddressDesign.tsx`

Файл: [InputAddressDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputAddress/InputAddressDesign.tsx)

## 1. Резюме и оценка качества

- **Оценка:** **A (90/100) → A (99/100)** после применения немедленных `P2`-исправлений (0 `P0`, 0 `P1`, 4 `P2`, 0 `P3`).
- **Статус:** **Fast Track — пройдено** (`0` нерешённых блокеров `P0`/`P1`).

| Категория | Оценка (до → после) | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | A (96 → 100) | Наследует `InputPlaceDesign`, изолирует рендеринг кнопки геолокации в `renderGeolocationButton` и `getFieldSlots()` |
| Dependencies & Usages | A (95 → 100) | Использует `isArray`/`isFunction` из `@dxtmisha/functional`, корректный `mergeProps` |
| Modernity vs Legacy | A (95 → 100) | Убран небезопасный каст `slotProps as never`, добавлен дефолтный 5-й дженерик `EMITS` |
| Component / Class / Hook Design | B (89 → 99) | Не инжектирует пустую обёртку `trailing`, если подкомпонент `button` не зарегистрирован; `renderGeolocationButton` проверяет `showGeolocation` |
| Security | A (100) | Нет небезопасных DOM-инъекций |
| Accessibility & ARIA | A (98 → 100) | Корректно объединяет `buttonAttrs`, `buttonBinds` (`aria-label`, `aria-busy`, `type="button"`) и класс `#geolocation` |
| SSR & Isomorphism | A (100) | Детерминированный SSR-рендер в обоих режимах `showGeolocation: false | true` |
| Memory Safety | A (100) | Не создаёт утечек и подписок |
| Bugs & Edge Cases | A (90 → 99) | Защита при переключении `showGeolocation: true → false`, сохранение пользовательского слота `trailing` любых `VNodeChild` |
| Unit Tests | B (82 → 99) | Добавлены интеграционные и SSR-тесты слота `trailing`, переключения `showGeolocation`, `buttonAttrs` и отсутствующего `button` |
| Project Rules | A (90 → 100) | Системные метки `// :classes [!]` не затронуты, хелперы `@dxtmisha/functional-basic` использованы вместо `Array.isArray` |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

### Исправление 1 (`P2` — Project Rules / Type Safety)
- **Локация:** `InputAddressDesign.tsx:1-15`, `InputAddressDesign.tsx:114-142`
- **Причина:** В `getFieldSlots()` использовался нативный `Array.isArray` вместо `isArray` из `@dxtmisha/functional`, а `slotProps` был типизирован как `Record<string, unknown>` с кастом `slotProps as never` при вызове `userTrailing`. Заменено на `FieldControl`, `isFunction`, `isArray` и `VNodeChild[]` (корректная поддержка текстовых/числовых узлов в пользовательском слоте `trailing`, включая `0` через проверку `!== undefined && !== null`).

### Исправление 2 (`P2` — Boundary Hygiene)
- **Локация:** `InputAddressDesign.tsx:80-86`, `InputAddressDesign.tsx:114-120`
- **Причина:**
  1. `renderGeolocationButton()` не проверял `this.props.showGeolocation`: после однократного создания `geolocation` и последующего переключения `showGeolocation: true → false` прямой вызов `renderGeolocationButton()` всё равно возвращал VNode кнопки (так как `callInstance` пропускает `canCreate`, если экземпляр уже создан).
  2. `getFieldSlots()` оборачивал слот `trailing` даже при отсутствии зарегистрированного компонента `button`, что приводило к рендеру пустого контейнера `bodyScoreboardRight` в `FieldDesign`. Добавлена проверка `!this.components?.is('button')`.

### Исправление 3 (`P2` — Typing Ergonomics)
- **Локация:** `InputAddressDesign.tsx:31-72`
- **Причина:** Добавлен опциональный 5-й типовой параметр `EMITS extends InputAddressEmits = InputAddressEmits` (по аналогии с `InputPlaceDesign`) для безопасного расширения в дочерних дизайн-конструкторах без нарушения обратной совместимости.

- **Diff:**
```diff
-import { mergeProps, type Ref, type VNode } from 'vue'
+import { mergeProps, type Ref, type VNode, type VNodeChild } from 'vue'
 import {
   type ConstrEmit,
   type ConstrOptions,
   type DesignComp,
-  type DesignName
+  type DesignName,
+  isArray,
+  isFunction
 } from '@dxtmisha/functional'

+import type { FieldControl } from '../Field'
 import { InputPlaceDesign } from '../InputPlace'
-import { InputAddress } from './InputAddress'
+import { InputAddress, type InputAddressConstructors } from './InputAddress'
...
 export class InputAddressDesign<
   COMP extends InputAddressComponents,
   EXPOSE extends InputAddressExpose,
   CLASSES extends InputAddressClasses,
-  P extends InputAddressPropsBasic
+  P extends InputAddressPropsBasic,
+  EMITS extends InputAddressEmits = InputAddressEmits
 > extends InputPlaceDesign<
     COMP,
     EXPOSE,
     CLASSES,
     P,
-    InputAddressEmits
+    EMITS
   > {
   /** InputAddress logic orchestrator / Логический оркестратор InputAddress */
-  declare protected readonly item: InputAddress<P>
+  declare protected readonly item: InputAddress<P, InputAddressConstructors, EMITS>
...
   readonly renderGeolocationButton = (): VNode[] => {
+    if (!this.props.showGeolocation) {
+      return []
+    }
+
     const buttonBinds = this.item.callInstance('geolocation', item => item.buttonBinds)
...
   protected override getFieldSlots(): Record<string, unknown> {
     const baseSlots = super.getFieldSlots()

-    if (!this.props.showGeolocation) {
+    if (!this.props.showGeolocation || !this.components?.is('button')) {
       return baseSlots
     }

     const userTrailing = this.slots?.trailing

     return {
       ...baseSlots,
-      trailing: (slotProps: Record<string, unknown>) => {
-        const nodes: VNode[] = []
+      trailing: (slotProps: FieldControl) => {
+        const nodes: VNodeChild[] = []

-        if (userTrailing) {
-          const userNodes = userTrailing(slotProps as never)
+        if (isFunction(userTrailing)) {
+          const userNodes = userTrailing(slotProps)

-          if (Array.isArray(userNodes)) {
+          if (isArray(userNodes)) {
             nodes.push(...userNodes)
-          } else if (userNodes) {
+          } else if (userNodes !== undefined && userNodes !== null) {
             nodes.push(userNodes)
           }
         }
```
- **Результат проверки:** Проверено интеграционными тестами `InputAddress.test.ts` (3/3) и SSR-тестами `InputAddress.ssr.test.ts` (2/2), ESLint — 0 ошибок.

---

## 3. Детальные замечания и баги (P0–P3)

Замечаний уровней `P0`–`P3` после применённых исправлений не осталось.
