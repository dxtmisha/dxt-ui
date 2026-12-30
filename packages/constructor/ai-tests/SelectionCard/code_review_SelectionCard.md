# Код-ревью: `SelectionCard.ts`

## 1. Резюме и оценка качества

**Итоговая оценка:** `95/100 (A)` → **`100/100 (A)`** (после применённого `P2`-исправления связывания `aria-labelledby`/`aria-describedby`; `0` неразрешённых замечаний `P0`/`P1`).

Класс-оркестратор [SelectionCard.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectionCard/SelectionCard.ts) координирует зависимости через `DesignLogicAbstract` с ленивой инициализацией (`canCreate` для `icon`, `image`, `skeleton`; изолированные ленивые `model` и `modelSelected`), использует структурированный скелетон через `getSkeletonClass(...)`, сохраняет корректную семантику `readonly` vs `disabled` (`disabled` не ставится при `readonly`, блокировка выполняется через `onInputClick`/`onInputKeydown`/`onInputChange`) и инкапсулирует ARIA-атрибуты в `get aria(): AriaList`. В ходе свежего пост-фикс аудита устранена недоработка связывания `labelId`/`descriptionId` с нативным `<input>` через `aria-labelledby` и `aria-describedby`.

| Категория | Оценка (до → после) | Комментарий |
| :--- | :--- | :--- |
| Архитектура и модульность | `A` → `A` | Чистая оркестрация `DesignLogicAbstract`, алфавитные `SelectionCardConstructors` и `constructorItems`, `canCreate` для `icon`/`image`/`skeleton` |
| Зависимости и использования | `A` → `A` | Соблюдены границы слоёв, нет прокси-геттеров и пустых заглушек |
| Современность vs Legacy | `A` → `A` | `shallowRef` для DOM-ссылки, `isArrow`/`isDomRuntime`/`isFilledOrNumber`, `AriaStaticInclude` |
| Дизайн класса | `A` → `A` | Канонический порядок членов (`inputElement`, `constructorItems`, `get aria/classes/slotData`, `getInputBinds`, `getSkeletonClass`, `focus`, `protected onInput*`) |
| Безопасность | `A` → `A` | Безопасная проверка `typeof HTMLInputElement !== 'undefined' && event.target instanceof HTMLInputElement`, нет инъекций |
| Доступность и ARIA | `B` → `A` | `get aria()` теперь связывает `labelId`/`descriptionId` с `aria-labelledby`/`aria-describedby` без висячих ссылок и конфликта с `ariaLabel` |
| SSR и изоморфность | `A` → `A` | `focus()` защищён `isDomRuntime()`, `onInputChange` безопасен без `HTMLInputElement`; проверено в Node SSR |
| Безопасность памяти | `A` → `A` | Watchers в `ModelValueInclude` создаются в `this.scope.run(...)` и освобождаются при размонтировании |
| Баги и крайние случаи | `A` → `A` | Проверены `modelValue: undefined` + `value: true`, `valueVariant: 0`, `isSkeleton` `false -> true -> false`, `readonly` стрелки и не-input `event.target` |
| Юнит-тесты | `A` → `A` | Покрыт 8 тестами в [SelectionCard.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectionCard/__tests__/SelectionCard.unit.test.ts), 6 интеграционными в [SelectionCard.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectionCard/__tests__/SelectionCard.test.ts) и 2 SSR-тестами в [SelectionCard.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectionCard/__tests__/SelectionCard.ssr.test.ts) |
| Правила проекта | `A` → `A` | Полное соответствие `ai-memory.md` (правила 4, 15, 23–26) и `constructor-architecture-and-scaffolding.md` |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`packages/constructor/src/constructors/SelectionCard/SelectionCard.ts:1-10, 139-153` — `P2` (Доступность и ARIA)**
   - **Причина:** `SelectionCardDesign.tsx` устанавливал `id` на элементах `__label` и `__description` при передаче `labelId` / `descriptionId`, однако `SelectionCard.ts` (`get aria()`) не пробрасывал соответствующие `aria-labelledby` и `aria-describedby` на нативный `<input>`. В результате переданные идентификаторы оставались несвязанными, а при сочетании `ariaLabel` + `descriptionId` скринридеры не озвучивали описание.
   - **Исправление:** В `get aria()` добавлена привязка `AriaStaticInclude.labelledby(labelId)` (только при наличии `label`/слота `label` и отсутствии явного `ariaLabel`, чтобы не создавать висячих ссылок и конфликтов) и `AriaStaticInclude.describedby(descriptionId)` (только при наличии `description`/слота `description`) с `.trim()`.
   - **Diff:**
```diff
 import {
   type ConstrBind,
   type ConstrClassObject,
   type ConstrItems,
   DesignLogicAbstract,
   isArrow,
-  isDomRuntime
+  isDomRuntime,
+  isFilledOrNumber
 } from '@dxtmisha/functional'
...
   get aria(): AriaList {
+    const ariaLabel = this.props.ariaLabel?.trim()
+    const hasLabel = Boolean(this.slots?.label) || isFilledOrNumber(this.props.label)
+    const hasDescription = Boolean(this.slots?.description) || isFilledOrNumber(this.props.description)
+    const labelId = !ariaLabel && hasLabel ? this.props.labelId?.trim() : undefined
+    const descriptionId = hasDescription ? this.props.descriptionId?.trim() : undefined
+
     return {
-      ...AriaStaticInclude.label(this.props.ariaLabel?.trim()),
+      ...AriaStaticInclude.label(ariaLabel),
+      ...AriaStaticInclude.labelledby(labelId),
+      ...AriaStaticInclude.describedby(descriptionId),
       ...AriaStaticInclude.invalid(Boolean(this.props.invalid)),
       ...(this.i('state').isMultiple() ? AriaStaticInclude.readonly(this.i('enabled').isReadonly) : {})
     }
   }
```
   - **Проверка:** Все 32 теста (`npx vitest run src/constructors/SelectionCard/__tests__/`) и `npx eslint packages/constructor/src/constructors/SelectionCard/` пройдены (`0` ошибок, `0` предупреждений).

## 3. Детальные замечания и баги (P0–P3)

Нерешённых замечаний `P0`–`P3` нет.
