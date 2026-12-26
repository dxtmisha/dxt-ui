# Код-ревью: `Dialog.ts`

- **Файл:** [`packages/constructor/src/constructors/Dialog/Dialog.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog/Dialog.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A — `82/100 → 98/100`** *(исправлены 1 не-поведенческий `P1` и 2 `P2`; 1 архитектурное улучшение вынесено в `shared_fixes_needed`, так как требует изменения `ModalAbstract.ts`)*
- **Статус тестов и линтера:**
  - `npx vitest run src/constructors/Dialog`: **4 файла, 20 тестов — 100% pass, 0 warnings/errors**
  - `npx eslint --fix src/constructors/Dialog/Dialog.ts`: **0 ошибок, 0 предупреждений**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | Good | Ленивая инициализация `description`, `icon`, `label`, `text`, `windowClasses`; перевод на `constructorItems` заблокирован не-дженериковой сигнатурой `ModalAbstract` (вынесено в `shared_fixes_needed`) |
| Dependencies & Usages | Pass | Удалены неиспользуемые импорты `getBind`, `isFilledOrNumber`, `BarsInclude`; нет циклических зависимостей |
| Modernity vs Legacy | Pass | Заменён legacy `getBind` на нативный `mergeProps` из Vue для безопасной композиции обработчиков и классов |
| Component / Class / Hook Design | Pass | Вынесен переиспользуемый `getButtonBind`, удалены дублирующиеся проверки `Bars` и избыточные `ariaLabelledby`/`ariaDescribedby` в `extraWindow` |
| Security | Pass | Нет `v-html`/`innerHTML`/опасных URL; `overrides` копируется через spread и безопасно передаётся в `mergeProps` |
| Accessibility & ARIA | Pass | Полная согласованность `getTitleId()`, `getLabelId()`, `getDescriptionId()`, `getAriaLabelledby()` и `getAriaDescribedby()` с `ModalAbstract` без дублирующихся ID |
| SSR & Isomorphism | Pass | 0 обращений к DOM API, тексты через `TextInclude` (`ServerStorage`), детерминированные ID из `ModalAbstract` |
| Memory Safety | Pass | Нет ручных слушателей, таймеров или наблюдателей; ленивые экземпляры не выделяются при отсутствии данных |
| Bugs & Edge Cases | Pass | Устранена потеря `@ok`/`@close` при пользовательском `onClick` на кнопках, защита от `label: undefined`/`value: undefined`, паритет с `hasBarsDescription()` |
| Unit Tests | Pass | `Dialog.unit.test.ts` (8 тестов) покрывает композицию `onClick`/`class`, `label: 0`, `''`, `undefined`, `getTitleId()`, whitespace `barsDescription` и DI |
| Project Rules | Pass | Строгая типизация (0 `any`), двуязычный TSDoc `EN / RU`, порядок членов `public -> protected`, отсутствие сокращений |

## 2. Applied Immediate Fixes

### Fix 1 — `Dialog.ts:1,251-278,346-383` (`P1`, Bugs & Edge Cases / Modernity vs Legacy)
- **Причина:** `getBind` (обёртка над legacy `toBind`) перезаписывал `base.onClick` пользовательским `buttonOk.onClick` / `buttonClose.onClick`, из-за чего события `@ok` и `@close` молча не эмитились. Также отсутствовала защита от затирания дефолтов значениями `label: undefined` / `value: undefined`.
- **Результат тестов:** `Dialog.unit.test.ts` (8/8 pass) и `Dialog.test.ts` (4/4 pass) подтверждают вызов обоих обработчиков, композицию классов и сохранение дефолтов при `undefined`.

```diff
-import type { Ref, VNode } from 'vue'
+import { mergeProps, type Ref, type VNode } from 'vue'
 import {
   type ConstrBind,
   type ConstrEmit,
   type DesignComp,
   type DesignName,
-  getBind,
-  isFilledOrNumber,
-  isFunction
+  isFunction,
+  isString
 } from '@dxtmisha/functional'
...
     if (this.props.buttonClose !== null) {
       list.push(
-        getBind(
+        this.getButtonBind(
           this.props.buttonClose,
           {
             label: this.getText().close,
             value: 'close',
             class: this.getWindowClasses().get().close,
             onClick: () => this.emits?.('close')
-          },
-          'label',
-          true
+          }
         )
       )
     }

     if (this.props.buttonOk !== null) {
       list.push(
-        getBind(
+        this.getButtonBind(
           this.props.buttonOk,
           {
             label: this.getText().ok,
             value: 'ok',
             ...(this.props.clickOkAndClose ? { class: this.getWindowClasses().get().close } : {}),
             onClick: () => this.emits?.('ok')
-          },
-          'label',
-          true
+          }
         )
       )
     }
+
+  protected getButtonBind(
+    button: string | ConstrBind<ButtonPropsBasic> | undefined,
+    base: ConstrBind<ButtonPropsBasic>
+  ): ConstrBind<ButtonPropsBasic> {
+    if (isString(button)) {
+      return { ...base, label: button }
+    }
+
+    if (!button) {
+      return base
+    }
+
+    const overrides: ConstrBind<ButtonPropsBasic> = { ...button }
+
+    if (overrides.label === undefined) {
+      delete overrides.label
+    }
+
+    if (overrides.value === undefined) {
+      delete overrides.value
+    }
+
+    return mergeProps(base, overrides) as ConstrBind<ButtonPropsBasic>
+  }
```

### Fix 2 — `Dialog.ts:14,393-431` (`P2`, Bugs & Edge Cases / DRY)
- **Причина:** `getDescriptionId()` и `getLabelId()` дублировали `BarsInclude.is(this.props) && isFilledOrNumber(...)` вместо вызова унаследованных `this.hasBarsDescription()` и `this.hasBarsLabel()` из `ModalAbstract`, что приводило к расхождению проверок (`isFilled(value, true)` vs `isFilledOrNumber(value)` и игнорированию `extraBars`).
- **Результат тестов:** `Dialog.unit.test.ts` подтверждает паритет с `ModalAbstract` при пробельном `barsDescription: '   '` и заполненном `barsDescription: 'Bar Subtitle'`.

```diff
-import { BarsInclude } from '../Bars'
...
   protected getDescriptionId(): string | undefined {
     if (this.props.descriptionId) {
       return this.props.descriptionId
     }

-    if (
-      BarsInclude.is(this.props)
-      && isFilledOrNumber(this.props.barsDescription)
-    ) {
+    if (this.hasBarsDescription()) {
       return undefined
     }

     return this.descriptionId
   }
...
   protected getLabelId(): string | undefined {
     if (this.props.labelId) {
       return this.props.labelId
     }

-    if (
-      BarsInclude.is(this.props)
-      && isFilledOrNumber(this.props.barsLabel)
-    ) {
+    if (this.hasBarsLabel()) {
       return undefined
     }

     return this.labelId
   }
```

### Fix 3 — `Dialog.ts:121-126` (`P2`, Dead / Redundant Code)
- **Причина:** `extraWindow` повторно пробрасывал `ariaLabelledby: this.props.labelId` и `ariaDescribedby: this.props.descriptionId`, хотя `ModalAbstract` уже передаёт их через переопределённые `this.getAriaLabelledby()` и `this.getAriaDescribedby()`.
- **Результат тестов:** `Dialog.unit.test.ts` подтверждает сохранение `custom-label-id` и `custom-description-id` в привязках `Window`.

```diff
         ...(this.props.imagePosition !== undefined ? { imagePosition: this.props.imagePosition } : {}),
-        ...(this.props.closeButton !== undefined ? { closeButton: this.props.closeButton } : {}),
-        ...(this.props.labelId ? { ariaLabelledby: this.props.labelId } : {}),
-        ...(this.props.descriptionId ? { ariaDescribedby: this.props.descriptionId } : {})
+        ...(this.props.closeButton !== undefined ? { closeButton: this.props.closeButton } : {})
       }),
```

## 3. Detailed Findings & Bugs

- **✅ `P1` — Потеря `@ok` / `@close` при передаче `onClick` в `buttonOk` / `buttonClose` (`Dialog.ts:255-285`):**
  - *Трассировка:* `<Dialog :button-ok="{ onClick: customOk }" @ok="onOk" />` → `Dialog.ts:274` → `getBind(buttonOk, { ..., onClick: () => this.emits?.('ok') }, 'label', true)` → `toBind` перезаписывает `onClick` пользовательской функцией → событие `ok` не вызывается.
  - *Статус:* ✅ Исправлено через `getButtonBind` + `mergeProps`, покрыто unit- и интеграционным тестами.
- **✅ `P2` — Расхождение логики `getDescriptionId()` / `getLabelId()` с `ModalAbstract` (`Dialog.ts:365-402`):**
  - *Статус:* ✅ Исправлено переиспользованием `this.hasBarsDescription()` / `this.hasBarsLabel()`, удалены неиспользуемые импорты `BarsInclude` и `isFilledOrNumber`.
- **✅ `P2` — Избыточный проброс `ariaLabelledby`/`ariaDescribedby` в `extraWindow` (`Dialog.ts:124-125`):**
  - *Статус:* ✅ Удалён.
- **ℹ️ `shared_fixes_needed` (не заблокировано, архитектурное улучшение) — Ручные поля `*Constructor` / `*Instance` в `Dialog.ts:57-77`:**
  - *Причина:* `ModalAbstract` фиксирует `CONSTRUCTORS` как `ModalConstructors` вместо дженерик-параметра `<CONSTRUCTORS extends ModalConstructors = ModalConstructors>`, из-за чего `Dialog` (и `ActionSheet`) не могут регистрировать свои зависимости в `constructorItems` и использовать `this.i(...)`.
  - *Файл:* `packages/constructor/src/constructors/Modal/ModalAbstract.ts` (вне зоны изоляции `Dialog`, не редактировался).
