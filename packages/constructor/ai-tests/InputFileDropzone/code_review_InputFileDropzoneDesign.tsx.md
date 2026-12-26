# Code Review: `InputFileDropzoneDesign.tsx`

- **Файл:** [InputFileDropzoneDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileDropzone/InputFileDropzoneDesign.tsx)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (84 → 100 / 100)**
- **Сводка:** Исправлены порядок `mergeProps` (пользовательские `role`/`aria-labelledby`/`aria-describedby` в `$attrs` больше не перезаписываются), узкий проброс слота `{ label: this.slots.label }` в `FieldLabel`, порядок методов (`public` → `protected`, `initClasses` → `initExpose` → `initRender` → `initStyles`) и добавлены двуязычные `@template` в TSDoc.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Наследование `DesignConstructorAbstract`, чистые `renderBody`/`renderDropzone`, системные блоки `// :classes [!]` не затронуты. |
| Dependencies & Usages | A (100) | Только Vue `h`/`mergeProps` и `InputFileDropzone`. |
| Modernity vs Legacy | A (100) | Используется `mergeProps`, нет `toBind`/`getRef`. |
| Component / Class / Hook Design | A (100) | `ref: this.element` привязан, публичные `render*` до `protected init*`. |
| Security | A (100) | Безопасная сборка VNode через `h()`. |
| Accessibility & ARIA | A (100) | Атрибуты `this.item.aria` применяются как значения по умолчанию и могут переопределяться через `$attrs`. |
| SSR & Isomorphism | A (100) | Детерминированный рендер в Node (`InputFileDropzone.ssr.test.ts`). |
| Memory Safety | A (100) | Нет побочных эффектов и подписок. |
| Bugs & Edge Cases | A (100) | Устранена утечка слота `default` в `FieldLabel` и перезапись пользовательских ARIA-атрибутов. |
| Unit Tests | A (100) | `InputFileDropzoneDesign.test.ts` (2/2 ✅). |
| Project Rules | A (100) | Двуязычный TSDoc с `@template`, корректный порядок членов класса, ноль `any`. |

## 2. Applied Immediate Fixes

1. **`InputFileDropzoneDesign.tsx:23-29` — `P2` — Project Rules / TSDoc:** добавлены двуязычные `@template` для `COMP`, `EXPOSE`, `CLASSES`, `P`.
2. **`InputFileDropzoneDesign.tsx:78-174` — `P2` — Project Rules / Ordering:** публичные стрелочные методы `renderBody`, `renderDropzone` перенесены выше `protected`-методов (`initClasses`, `initExpose`, `initRender`, `initStyles`).
3. **`InputFileDropzoneDesign.tsx:146-162` — `P2` — Accessibility & Edge Cases:** `this.item.aria` перенесён перед `this.getAttrs()` в `mergeProps(...)`, а в `label.render(...)` передаётся только `{ label: this.slots.label }` при его наличии.

```diff
   protected initRender(): VNode {
     return h(
       'div',
       mergeProps(
+        this.item.aria,
         this.getAttrs(),
         {
           ref: this.element,
           class: this.classes?.value.main,
-          style: this.styles?.value,
-          ...this.item.aria
+          style: this.styles?.value
         }
       ),
       [
-        ...this.item.callInstance('label', item => item.render(this.slots), []),
+        ...this.item.callInstance(
+          'label',
+          item => item.render(this.slots?.label ? { label: this.slots.label } : undefined),
+          []
+        ),
         ...this.renderBody(),
         ...this.item.callInstance('message', item => item.render(), [])
       ]
     )
   }
```

- **Результат верификации:** `InputFileDropzoneDesign.test.ts` (2/2 ✅), ESLint `0 errors, 0 warnings`.

## 3. Detailed Findings & Bugs

- **✅ `P2` — `InputFileDropzoneDesign.tsx:120-127` (`mergeProps` перезаписывал пользовательские ARIA-атрибуты):** `this.item.aria` располагался после `this.getAttrs()`. Перенос `this.item.aria` первым аргументом разрешил корректное переопределение `role`/`aria-labelledby`/`aria-describedby` вызывающим кодом.
- **✅ `P2` — `InputFileDropzoneDesign.tsx:130` (проброс полного `this.slots` в `FieldLabel`):** теперь передаётся только `{ label: this.slots.label }` по аналогии с `renderDropzone`.
- **✅ `P2` — `InputFileDropzoneDesign.tsx:26-168` (порядок методов и `@template` TSDoc):** приведено к стандартам `functional-basic` и `DropzoneDesign.tsx`.
