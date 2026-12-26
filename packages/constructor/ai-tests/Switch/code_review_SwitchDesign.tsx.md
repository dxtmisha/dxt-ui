# Code Review: `SwitchDesign.tsx`

- **Файл:** [SwitchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/SwitchDesign.tsx)
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых `P0`–`P3` дефектов.

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (90 → 100 / 100)**.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Наследует `CheckboxDesign`, переопределяет только `renderChecked`, `renderInput` и `initClasses`. |
| Dependencies & Usages | A (100) | Использует `mergeProps`, `AriaStaticInclude`, `Skeleton.getClassesListByDesign`, `Switch`. |
| Modernity vs Legacy | A (100) | `import type`, `protected declare readonly item: Switch`, модификаторы `override`. |
| Component / Class / Hook Design | A (100) | Порядок членов класса строго соблюдён (`item` → `constructor` → `public renderChecked/renderInput` → `protected initClasses`). |
| Security | A (100) | Нет небезопасного HTML / `innerHTML` / динамических URL. |
| Accessibility & ARIA | A (100) | Использует `...this.item.aria` после `listForCheckbox`, гарантируя приоритет `role="switch"`, `aria-readonly`, `aria-invalid`, `aria-disabled`. |
| SSR & Isomorphism | A (100) | `Switch.ssr.test.ts` (`4/4`) подтверждает чистый рендер в Node без `window`/`document`. |
| Memory Safety | A (100) | Нет подписок, таймеров или наблюдателей. |
| Bugs & Edge Cases | A (100) | `ref: this.element` наследуется из `CheckboxDesign.initRender()`, `elementHtml` привязан к `<label>`, `aria-checked="mixed"` не выставляется для `role="switch"`. |
| Unit Tests | A (100) | `SwitchDesign.test.ts` (`11/11`) покрывает `initClasses`, `elementHtml`, `mergeProps`, приоритет `role="switch"` над `inputAttrs`, `skeleton`, `progress`, `ripple`, `expose`, DI. |
| Project Rules | A (100) | Маркеры `// :classes [!]` не нарушены, двуязычный TSDoc EN/RU с `@template`, нет `any`, нет сокращений. |

## 2. Applied Immediate Fixes

### Fix #1: Порядок членов, `override`, `@template` TSDoc, `protected declare readonly item: Switch` и перенос ARIA в `this.item.aria` (`P2`)
- **Файл и строки:** [SwitchDesign.tsx:L1-L133](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/SwitchDesign.tsx#L1-L133)
- **Категория:** Project Rules / Component Design / Accessibility & ARIA
- **Обоснование:**
  1. Отсутствовали двуязычные `@template`-теги (`COMP`, `EXPOSE`, `CLASSES`, `P`) в TSDoc класса (приведено к стандарту `RadioDesign.tsx`).
  2. Методы `renderChecked`, `renderInput` и `initClasses` не имели модификатора `override`.
  3. Порядок членов нарушал стандарт (`protected initClasses` находился перед публичными `renderInput` и `renderChecked`, а `renderInput` — перед `renderChecked`).
  4. Инлайн-сборка `role`/`aria-readonly`/`aria-invalid`/`progress.aria` заменена на `...this.item.aria` с сужением типа `protected declare readonly item: Switch` (паттерн `NavigationListDesign.tsx` / `TableFlexDesign.tsx`).
  5. Упрощены `import type`-инструкции.
- **Diff:**
```diff
-import {
-  type ConstrOptions
-} from '@dxtmisha/functional'
+import type { ConstrOptions } from '@dxtmisha/functional'
...
  * Класс конструктора дизайна для компонента Switch.
  * Расширяет CheckboxDesign для рендеринга обёртки трека вокруг индикатора переключателя.
+ * @template COMP Connected components map / Карта подключённых компонентов
+ * @template EXPOSE Exposed API properties and methods / Экспортируемые свойства и методы API
+ * @template CLASSES Generated CSS classes map / Карта сгенерированных CSS-классов
+ * @template P Input properties interface / Интерфейс входных свойств
  */
 export class SwitchDesign<...> extends CheckboxDesign<...> {
+  /** Switch logic instance / Экземпляр логики Switch */
+  protected declare readonly item: Switch
...
-  protected initClasses(): Partial<CLASSES> { ... }
-  readonly renderInput = (): VNode => {
-    ...
-    ...AriaStaticInclude.role('switch'),
-    ...AriaStaticInclude.readonly(Boolean(this.props.readonly)),
-    ...AriaStaticInclude.invalid(this.item.i('validation').isError()),
-    ...this.item.callInstance('progress', item => item.aria.value)
-  }
-  readonly renderChecked = (): VNode[] => { ... }
+  override readonly renderChecked = (): VNode[] => { ... }
+  override readonly renderInput = (): VNode => {
+    ...
+    ...this.item.aria
+  }
+  protected override initClasses(): Partial<CLASSES> { ... }
```
- **Результат тестов:** `SwitchDesign.test.ts` — `11/11` passed, `eslint` — `0` errors / `0` warnings.

## 3. Detailed Findings & Bugs

- **✅ `[P2]` Отсутствовали `@template` TSDoc, `override` и нарушен порядок членов ([SwitchDesign.tsx:L23-L132](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/SwitchDesign.tsx#L23-L132)):** Исправлено в Fix #1.
- **✅ `[P2]` Инлайн-сборка ARIA в `renderInput()` ([SwitchDesign.tsx:L95-L110](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/SwitchDesign.tsx#L95-L110)):** Заменена на `...this.item.aria` из `Switch.ts`.
- **ℹ️ `[P3]` Вложенный `aria-hidden="true"` на `__item` внутри `__track`:** Унаследовано из `CheckboxDesign.renderCheckedItem()`, где `__item` не обёрнут в `__track`. Безвредно по спецификации WAI-ARIA.
