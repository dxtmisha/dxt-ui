# Code Review: `SelectValueDesign.tsx`

- **Файл:** [SelectValueDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectValue/SelectValueDesign.tsx)
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых `P0`–`P3` дефектов.

## 1. Executive Summary & Quality Score

- **Итоговая оценка файла:** **A (78 → 98 / 100)**.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистый наследник `DesignConstructorAbstract`, декомпозиция на `renderData`/`renderItem`/`renderList` и общий `getItemLabel`. |
| Dependencies & Usages | A (100) | Переиспользует `mergeProps`, `getObjectNoUndefined`, `isFilled` и `this.components?.renderOne`. |
| Modernity vs Legacy | A (100) | Без legacy `toBind`/`toBinds`/`getRef`, привязан `ref: this.element`. |
| Component / Class / Hook Design | A (98) | Устранена перезапись `chipAttrs` значениями `undefined`, добавлено слияние `iconAttrs` и стабильные ключи VNode. |
| Security | A (100) | Нет `v-html`/`innerHTML` — все метки рендерятся как текстовые узлы Vue. |
| Accessibility & ARIA | A (100) | Внешние ARIA-атрибуты прокидываются через `this.getAttrs()`, а `iconTrailing` получает `ariaLabel` из `SelectValue`. |
| SSR & Isomorphism | A (100) | `SelectValue.ssr.test.ts` (`3/3`) проходит чисто в Node без DOM. |
| Memory Safety | A (100) | Без локальных подписок, таймеров и DOM-наблюдателей. |
| Bugs & Edge Cases | A (99) | Исправлены дубли ключей `"undefined"`, перезапись `chipAttrs`, откат пустого `label: ''` и отсутствующего `label` к `item.value` в обоих режимах, обработка `'false'`/`'null'`/`NaN`/`0`. |
| Unit Tests | A (100) | `SelectValueDesign.test.ts` (`5/5`) и `SelectValue.test.ts` (`2/2`) покрывают все сценарии, включая регрессию `label: '' → item.value`. |
| Project Rules | A (100) | Нет `any`, нет сокращений, двуязычный TSDoc, строгий порядок методов (`public render*` перед `protected get*/init*`). |

## 2. Applied Immediate Fixes (`P2` — Решено)

1. **`SelectValueDesign.tsx:L76-L195` — `P2` (Bugs & Edge Cases / Project Rules):**
   - **Причина:** `String(item.index)` давал дублирующийся ключ `'undefined'` при отсутствии `item.index`; `mergeProps(chipAttrs, { ... })` перезаписывал `chipAttrs.icon` / `chipAttrs.disabled` / `chipAttrs.iconAttrs` значениями `undefined` и игнорировал `props.iconAttrs`; в `renderList()` без компонента `chip` не было отката к `item.value`, а `isFilled` отбрасывал строковые метки `'false'` и `'null'`; методы `protected init*` стояли перед `public render*`.
   - **Diff:**
```diff
 import {
   type ConstrOptions,
   type ConstrStyles,
   DesignConstructorAbstract,
+  getObjectNoUndefined,
   isFilled
 } from '@dxtmisha/functional'
 ...
+  // public renderData, renderItem, renderList moved before protected methods
+  readonly renderItem = (
+    item: ChipGroupItem,
+    listIndex?: number
+  ): VNode | undefined => {
+    const dataValue = item.index ?? item.value
+    const iconAttrs = this.props.iconAttrs
+      ? (
+          this.props.chipAttrs?.iconAttrs
+            ? mergeProps(this.props.chipAttrs.iconAttrs, this.props.iconAttrs)
+            : this.props.iconAttrs
+        )
+      : undefined
+    const chipBinds = getObjectNoUndefined({
+      'class': this.classes?.value.item,
+      'icon': this.props.iconShow && item.icon ? item.icon : undefined,
+      'iconAttrs': iconAttrs,
+      'iconTrailing': this.item.iconTrailing,
+      'label': this.getItemLabel(item),
+      'data-value': dataValue,
+      'readonly': true,
+      'disabled': this.props.disabled,
+      'value': item.value,
+      'detail': item.detail,
+      'onClick': this.item.onClick
+    })
+
+    return this.components?.renderOne(
+      'chip',
+      mergeProps(this.props.chipAttrs ?? {}, chipBinds),
+      undefined,
+      String(dataValue ?? listIndex ?? '')
+    )
+  }
 ...
+  protected getItemLabel(item?: ChipGroupItem): string | undefined {
+    return this.formatLabelValue(item?.label) ?? this.formatLabelValue(item?.value)
+  }
+
+  protected formatLabelValue(value: unknown): string | undefined {
+    if (typeof value === 'number') {
+      return Number.isNaN(value) ? undefined : String(value)
+    }
+
+    if (typeof value === 'string') {
+      return value.length > 0 ? value : undefined
+    }
+
+    return isFilled(value, true) ? String(value) : undefined
+  }
```
   - **Проверка (регрессионный перепрогон):** `npx vitest run src/constructors/SelectValue` — `5/5` файлов, `18/18` тестов, `0` предупреждений; `eslint` — `0` ошибок; Playwright (Chrome/Firefox/WebKit) подтверждает `sv-empty-label-fallback` → `"fallback-val"`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- ✅ **P2 (`SelectValueDesign.tsx:L119-L143`)** — дубли ключей VNode (`String(item.index)` → `'undefined'`) при отсутствии `item.index` — исправлено на `String(dataValue ?? listIndex ?? '')` с `dataValue = item.index ?? item.value`.
- ✅ **P2 (`SelectValueDesign.tsx:L112-L138`)** — перезапись `chipAttrs` значениями `undefined` и игнорирование `props.iconAttrs` — исправлено через `getObjectNoUndefined(...)` и слияние `iconAttrs` с `chipAttrs.iconAttrs`.
- ✅ **P2 (`SelectValueDesign.tsx:L150-L190`)** — расхождение логики отката `item.value` между `renderData` и `renderList` (без `chip`), а также потеря строковых меток `'false'`/`'null'` — унифицировано через `getItemLabel()`.
- ✅ **P2 (`SelectValueDesign.tsx:L76-L246`)** — порядок методов нарушал правило `public → protected` и алфавитную сортировку внутри подгрупп — исправлено.
- ✅ **P1 (`SelectValueDesign.tsx:L170-L194`, регрессионный фикс)** — `item.label: ''` не откатывался к `item.value` при использовании `??` — вынесено в `formatLabelValue()`, используется в `getItemLabel()` и `renderItem()`, подтверждено Vitest (`5/5`) и в 3 браузерах.
