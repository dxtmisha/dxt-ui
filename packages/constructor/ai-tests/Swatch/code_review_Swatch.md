# Code Review: `Swatch.ts`

Цель: [Swatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/Swatch.ts)

## 1. Итоговая сводка и оценка качества

**Оценка:** **84 → 100 / 100 (Grade A)** *(все ранее замороженные `P1`-блокеры закрыты до текущего прохода; в ходе свежего пост-фикс аудита обнаружены и немедленно устранены 1 неповеденческий `P1`-баг в `ariaList` и 2 `P2`-дефекта в `getItemBinds` / `getRovingTabIndex`; добавлены модульные и интеграционные тесты)*

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чистый оркестратор на базе `DesignLogicAbstract`, полная DI-поддержка (`SwatchConstructors` очищен от неиспользуемых `icon`/`image`), ленивое создание `label`, `skeleton` и `text`. |
| Dependencies & Usages | A | Переиспользует `AriaStaticInclude`, `EnabledInclude`, `LabelInclude`, `ModelValueInclude`, `SkeletonInclude`, `TextInclude`, `isDomRuntime`, `isFilled`, `isMetaKey`, `isRtl`, `isString`. |
| Modernity vs Legacy | A | Использует `computed`, `isRtl(this.element.value)` и `AriaStaticInclude`; строгий TS без `any`. |
| Component / Class / Hook Design | A | Порядок членов (`static`, `protected` поля, `computed`, публичные геттеры/методы по префиксам `is*` -> `get*`, защищённые методы) соблюдён; `activeTabIndex` переводит расчёт roving `tabindex` из `O(n^2)` в `O(n)`. |
| Security | A | `Swatch.sanitizeColor()` с линейным regex (без ReDoS) отклоняет `;{}<>'"\\\r\n`, `/* */`, `url(`, `expression(`, `@import`, полностью закрывая CSS-инъекции в SSR и DOM. |
| Accessibility & ARIA | A | Корректный `role="radiogroup"` + roving `tabindex` (`0`/`-1`) vs `role="group"` + `aria-pressed`, `aria-readonly` без ложного срабатывания при `readonly: undefined`, включение видимого `item.caption` в `aria-label`, RTL-стрелки и гарды IME/`isMetaKey`. |
| SSR & Isomorphism | A | Полностью изоморфен: обращения к DOM в `onKeydown` защищены `isDomRuntime()` и `isRtl()`; `sanitizeColor()` защищает SSR `stringifyStyle`. |
| Memory Safety | A | Все реактивные сущности (`ModelValueInclude`, `activeTabIndex`) управляются внутри `effectScope` оркестратора; слушателей `window`/`document` и таймеров нет. |
| Bugs & Edge Cases | A | Устранён баг с `AriaStaticInclude.readonly(undefined)` -> `aria-readonly="true"`, скрытием `caption` в `aria-label` и `O(n^2)` сканированием в `getRovingTabIndex`. |
| Unit Tests | A | 7 тестов в [Swatch.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/__tests__/Swatch.unit.test.ts) + 7 интеграционных тестов в [Swatch.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/__tests__/Swatch.test.ts) + 2 SSR-теста в [Swatch.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/__tests__/Swatch.ssr.test.ts). |
| Project Rules | A | `SwatchConstructors` объявлен в файле оркестратора, нет сокращений, нет `any`, все тексты (`textUnavailable`) идут через `TextInclude`, двуязычный EN/RU TSDoc соблюдён. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`packages/constructor/src/constructors/Swatch/Swatch.ts:170`** (`P1`, Неповеденческий баг / Accessibility & ARIA)
   - **Причина:** Метод `AriaStaticInclude.readonly(isReadonly: boolean = true)` имеет значение параметра по умолчанию `true`. Передача `this.props.readonly` напрямую, когда проп не задан (`undefined`), активировала дефолт `isReadonly = true` и ошибочно выставляла `aria-readonly="true"` на `role="radiogroup"` / `role="group"` у не-readonly экземпляров (включая прямой рендер через `SwatchDesign` и `Swatch` в SSR/юнит-тестах).
   - **Дифф:**
```diff
-      ...AriaStaticInclude.readonly(this.props.readonly)
+      ...AriaStaticInclude.readonly(Boolean(this.props.readonly))
```
   - **Проверка:** `Swatch.unit.test.ts`, `Swatch.test.ts`, `Swatch.ssr.test.ts` — подтверждено отсутствие `aria-readonly` при `readonly: undefined/false` и наличие `aria-readonly="true"` при `readonly: true`.

2. **`packages/constructor/src/constructors/Swatch/Swatch.ts:207-220`** (`P2`, Accessibility & ARIA — WCAG 1.3.1 / 2.5.3)
   - **Причина:** `getItemBinds()` формировал `aria-label` только из `item.label` и `unavailableText`. Для текстовых вариантов с дополнительной подписью `item.caption` (например, `500 g` + `Popular`) атрибут `aria-label` перекрывал текстовое содержимое `<button>` и скрывал `caption` от скринридеров.
   - **Дифф:**
```diff
     const unavailableText = item.outOfStock ? this.i('text').unavailable : undefined
-    const ariaLabel = item.outOfStock && unavailableText
-      ? `${item.label}, ${unavailableText}`
-      : item.label
+    const caption = !this.isVisualSwatch(item) ? item.caption?.trim() : undefined
+    const ariaLabelParts = [item.label]
+
+    if (caption) {
+      ariaLabelParts.push(caption)
+    }
+
+    if (item.outOfStock && unavailableText) {
+      ariaLabelParts.push(unavailableText)
+    }
+
+    const ariaLabel = ariaLabelParts.join(', ')
```
   - **Проверка:** `Swatch.unit.test.ts`, `Swatch.test.ts`, `Swatch.ssr.test.ts` — 100% пройдено.

3. **`packages/constructor/src/constructors/Swatch/Swatch.ts:144-156,315-321`** (`P2`, Performance & A11y — `O(n^2)` -> `O(n)` roving `tabindex`)
   - **Причина:** `getRovingTabIndex()` вызывал `items.some(...)` и `items.findIndex(...)` для каждого невыбранного элемента при рендере списка (`O(n^2)` за цикл рендера), а при дублирующихся `item.value` мог выставить `tabindex="0"` более чем одной кнопке. Вынесение расчёта в ленивый `protected readonly activeTabIndex = computed<number>(...)` сокращает сложность до `O(n)` и гарантирует не более одной точки `Tab` в `radiogroup`.
   - **Дифф:**
```diff
+  protected readonly activeTabIndex = computed<number>(() => {
+    const state = this.i('state')
+    const items = state.getItems()
+    const selectedIndex = items.findIndex(
+      entry => state.isSelected(entry.value) && !state.isItemDisabled(entry)
+    )
+
+    if (selectedIndex >= 0) {
+      return selectedIndex
+    }
+
+    return items.findIndex(entry => !state.isItemDisabled(entry))
+  })
...
-  protected getRovingTabIndex(index: number, selected: boolean, disabled: boolean): number {
+  protected getRovingTabIndex(index: number, disabled: boolean): number {
     if (disabled) {
       return -1
     }

-    if (selected) {
-      return 0
-    }
-    ...
+    return index === this.activeTabIndex.value ? 0 : -1
   }
```
   - **Проверка:** `Swatch.unit.test.ts` (7/7), `Swatch.test.ts` (7/7), ESLint — 0 ошибок.

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет.
