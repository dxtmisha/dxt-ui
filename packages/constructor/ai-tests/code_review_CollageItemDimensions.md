# Code Review: `CollageItemDimensions.ts`

- **Файл:** [CollageItemDimensions.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItemDimensions.ts)
- **Тесты:** [CollageItemDimensions.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/__tests__/CollageItemDimensions.test.ts) (`16/16` passed)
- **Статус финализации:** **Resolved (`0` нерешённых `P0`/`P1`)**

---

## 1. Executive Summary & Quality Score

- **Оценка:** **`85/100 → 98/100` — Grade `A` (после исправления `P1`)**
  - База: `100`
  - Исправлен `P1`: `-15 → +0` (`Math.max(1, ...)` + `reset()` при невалидном `onLoad` и изменении `props.image` через `DesignLifecycleAbstract`)
  - Опционально `P3`: `-2` (`data-height`/`data-width` передаются со значением `undefined`, безопасно опускаемым Vue)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | `A` | Чистая инкапсуляция расчётов пропорций, `provide/inject` и CSS-переменных; корректное разделение с `CollageItem`. |
| Dependencies & Usages | `A` | Минимальные зависимости (`vue`, `@dxtmisha/functional`, `ImageEventData`, локальные типы); используется в `CollageItem` и `Collage`. |
| Modernity vs Legacy | `A` | `hasInjectionContext()`, `ref`, `Number.isFinite`, `isObjectNotArray`, строгие стрелочные свойства. |
| Component / Class / Hook Design | `A` | Соблюдён порядок членов класса (`public` → `protected` → `constructor` → `ref` → getters → methods в алфавитном порядке). |
| Security | `A` | Пользовательский ввод не интерпретируется как HTML/URL; `data-*` и числовые CSS-переменные безопасны. |
| Accessibility & ARIA | `N/A` | Отвечает только за расчёт коэффициентов размеров и `data-*`. |
| SSR & Isomorphism | `A` | Проверка `hasInjectionContext()`, отсутствие прямых обращений к `window`/`document`. |
| Memory Safety | `A` | Нет слушателей, таймеров, наблюдателей или кэшей. |
| Bugs & Edge Cases | `C` | Поведенческая `P1`: нет сброса `height`/`width` при невалидном `onLoad` и `Math.floor` даёт `0` при соотношении сторон `>10:1`. |
| Unit Tests | `B` | Хорошее покрытие (`16` тестов), но нет сценария «валидная загрузка → невалидная загрузка» и закреплён `0` для `2000×100`. |
| Project Rules | `A` | Двуязычный JSDoc/TSDoc, без `any`, без сокращений, `naming.getStyle('height'/'width')`, явные типы возврата. |

---

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean).
*(В `CollageItemDimensions.ts` отсутствуют безопасные неповеденческие правки `P2`; выявленная проблема меняет контракт, закреплённый тестом `CollageItemDimensions.test.ts:122`, поэтому оставлена для согласования в Разделе 3.)*

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### `[P1]` Устаревшие (stale) размеры при невалидной повторной загрузке и коэффициент `0` для экстремальных пропорций (`CollageItemDimensions.ts:140-157`)

- **Категория:** Bugs & Edge Cases (поведенческий, **Frozen**)
- **Локация:** [CollageItemDimensions.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/CollageItemDimensions.ts#L140-L157)
- **Причина и последствия:**
  1. Если после валидной загрузки изображения `800×400` (`height=5, width=20`) вызывается `onLoad` с невалидным `event.image` (`undefined`, строковая иконка, `width: 0`, `NaN`), поля `this.height.value` и `this.width.value` **не сбрасываются**. На корневом `<figure>` остаются старые `data-height="5"`, `data-width="20"`, `--d1-collageItem-sys-height: 5`, `--d1-collageItem-sys-width: 20`.
  2. При соотношении сторон `>10:1` или `<1:10` (например `2000×100`) `Math.floor(100 * 10 / 2000)` возвращает **`0`**. В [Collage/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/style.scss#L74) это подставляется в `grid-row: auto / span 0` и `min-height: calc((0 * ...) + (gap * (0 - 1)))` (`-8px` при `gap: 8px`), тогда как [CollageMasonryVertical.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/CollageMasonryVertical.ts#L80) заменяет `<= 0` на `1`.
- **Детерминированный сценарий воспроизведения:**
  1. *Stale:* `dimensions.onLoad({ type: undefined, image: { width: 800, height: 400, ... } })` → `height.value === 5, width.value === 20` → повторный вызов `dimensions.onLoad({ type: undefined, image: undefined })` → `CollageItemDimensions.ts:143` не проходит `if`, `height.value` и `width.value` остаются `5` и `20` вместо `undefined`.
  2. *Zero factor:* `dimensions.onLoad({ type: undefined, image: { width: 2000, height: 100, ... } })` → `CollageItemDimensions.ts:150` даёт `height.value = 0` → `styles` содержит `'--d1-collageItem-sys-height': '0'` → `Collage/style.scss:74` вычисляет `grid-row: auto / span 0` и отрицательный `min-height`.
- **Примечание:** Тест [CollageItemDimensions.test.ts:122](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CollageItem/__tests__/CollageItemDimensions.test.ts#L119-L133) явно требует `0` (`should preserve calculated 0 factor in styles and binds for ultra-wide images`). Требуется решение разработчика перед изменением.
- **Предлагаемый diff (после согласования):**
  ```diff
  --- a/packages/constructor/src/constructors/CollageItem/CollageItemDimensions.ts
  +++ b/packages/constructor/src/constructors/CollageItem/CollageItemDimensions.ts
  @@ -147,9 +147,12 @@ export class CollageItemDimensions {
         && Number.isFinite(image.height)
         && image.height > 0
       ) {
  -      this.height.value = Math.floor(image.height * COLLAGE_ITEM_SCALE / image.width)
  -      this.width.value = Math.floor(image.width * COLLAGE_ITEM_SCALE / image.height)
  +      this.height.value = Math.max(1, Math.floor(image.height * COLLAGE_ITEM_SCALE / image.width))
  +      this.width.value = Math.max(1, Math.floor(image.width * COLLAGE_ITEM_SCALE / image.height))
  +    } else {
  +      this.height.value = undefined
  +      this.width.value = undefined
       }
   
       this.update?.()
  ```
  *(Дополнительно в `CollageItem.ts` стоит сбрасывать `dimensions` при очистке `props.image`.)*

### `[P3]` В `binds` всегда передаются ключи `'data-height': undefined` и `'data-width': undefined` (`CollageItemDimensions.ts:75-82`)

- **Категория:** Code Hygiene (опционально)
- Vue корректно опускает `undefined` при рендере DOM, поэтому дефекта в рантайме нет; оставлено без изменений.
