# Code Review: `SelectValue.ts`

- **Файл:** [SelectValue.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SelectValue/SelectValue.ts)
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых `P0`–`P3` дефектов.

## 1. Executive Summary & Quality Score

- **Итоговая оценка файла:** **A (80 → 98 / 100)**.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистый оркестратор `DesignLogicAbstract` с ленивыми `constructorItems` (`enabled`, `event`, `text`, `window`) и поддержкой DI. |
| Dependencies & Usages | A (100) | Переиспользует `EnabledInclude`, `EventClickInclude`, `TextInclude`, `WindowClassesInclude`, `getBind`, `isFilled`, `mergeProps`. |
| Modernity vs Legacy | A (100) | Современный TypeScript, чистая типизация `IconPropsBasic`, без устаревших обёрток и костылей. |
| Component / Class / Hook Design | A (98) | `iconTrailing` корректно возвращает `undefined` без `iconCancel`, поддерживает объектный `iconCancel`, пробрасывает `iconAttrs` и `ariaLabel` через `TextInclude`. |
| Security | A (100) | Нет `innerHTML`, `eval`, динамических `RegExp` или небезопасных URL. |
| Accessibility & ARIA | A (100) | Интерактивная завершающая иконка (`dynamic: true`, `role="button"`, `tabindex="0"`) получает локализуемое `ariaLabel` через `TextInclude` (`textCancel` / `'Cancel'`). |
| SSR & Isomorphism | A (100) | Без прямых обращений к `window`/`document`; `TextInclude` изолирован через `ServerStorage`. |
| Memory Safety | A (100) | Без утечек слушателей/таймеров; зависимости создаются строго по требованию. |
| Bugs & Edge Cases | A (98) | Исправлен фантомный `iconTrailing` при пустом/отсутствующем `iconCancel`, устранено вложение объекта `icon` и игнорирование `iconAttrs`. |
| Unit Tests | A (100) | `SelectValue.unit.test.ts` (`6/6`) проверяет ленивость, DI, `disabled`/`readonly`, пустой/объектный `iconCancel`, `iconAttrs`, `textCancel` и `onClick`. |
| Project Rules | A (100) | Нет `any`, нет сокращений, двуязычный TSDoc с `@returns`, строгий алфавитный порядок (`classes` → `iconTrailing`, `enabled` → `event` → `text` → `window`). |

## 2. Applied Immediate Fixes (`P2` — Решено)

1. **`SelectValue.ts:L1-L157` — `P2` (Bugs & Edge Cases / Accessibility & ARIA / Project Rules):**
   - **Причина:** `get iconTrailing()` возвращал `{ icon: undefined, dynamic: true, class: [...] }` при отсутствии/пустоте `props.iconCancel` (из-за чего `Chip` считал, что иконка задана), оборачивал объектный `iconCancel` в `{ icon: { ... } }`, игнорировал `props.iconAttrs` и не передавал `ariaLabel` на интерактивную кнопку-иконку (`role="button"`). Также использовался тип `IconProps` вместо `IconPropsBasic`, порядок геттеров был `iconTrailing` → `classes`, отсутствовал `@returns` в TSDoc.
   - **Diff:**
```diff
-import { type Ref } from 'vue'
+import { mergeProps, type Ref } from 'vue'
 import {
   ...
   type DesignName,
+  getBind,
   isFilled
 } from '@dxtmisha/functional'
-import { type IconProps } from '../Icon'
+import { TextInclude } from '../../classes/TextInclude'
+import type { IconPropsBasic } from '../Icon'

 export type SelectValueConstructors = {
   enabled: typeof EnabledInclude
   event: typeof EventClickInclude
+  text: typeof TextInclude
   window: typeof WindowClassesInclude
 }
 ...
+    text: {
+      item: TextInclude,
+      parameters: () => [this.props]
+    },
 ...
-  get iconTrailing(): ConstrBind<IconProps> | undefined {
-    if (this.i('enabled').isEnabled) {
-      return {
-        icon: this.props.iconCancel,
-        dynamic: true,
-        class: [
-          this.naming.getSubClass('trailing'),
-          this.i('window').get().controlStatic
-        ]
-      }
-    }
-    return undefined
-  }
-
   get classes(): ConstrClassObject { ... }
+
+  get iconTrailing(): ConstrBind<IconPropsBasic> | undefined {
+    if (
+      isFilled(this.props.iconCancel)
+      && this.i('enabled').isEnabled
+    ) {
+      const ariaLabel = this.i('text').cancel
+      const baseBinds: ConstrBind<IconPropsBasic> = {
+        dynamic: true,
+        ...(ariaLabel ? { ariaLabel } : {}),
+        class: [
+          this.naming.getSubClass('trailing'),
+          this.i('window').get().controlStatic
+        ]
+      }
+
+      return getBind(
+        this.props.iconCancel,
+        this.props.iconAttrs ? mergeProps(baseBinds, this.props.iconAttrs) : baseBinds,
+        'icon'
+      )
+    }
+
+    return undefined
+  }
```
   - **Проверка:** `npx vitest run src/constructors/SelectValue` — `5/5` файлов, `17/17` тестов, `0` предупреждений; `eslint` — `0` ошибок.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- ✅ **P2 (`SelectValue.ts:L125-L152`)** — фантомный `iconTrailing` при отсутствии/пустом `iconCancel` (`undefined`, `null`, `''`, `{}`) — исправлено через `isFilled(this.props.iconCancel)`.
- ✅ **P2 (`SelectValue.ts:L140-L147`)** — некорректная вложенность объектного `iconCancel` и потеря `props.iconAttrs` — исправлено через `getBind(...)` и `mergeProps(...)`.
- ✅ **P2 (`SelectValue.ts:L131-L135`)** — отсутствие доступного имени (`ariaLabel`) на интерактивной `dynamic: true` иконке отмены (WCAG 4.1.2) — исправлено через `TextInclude` (`textCancel` / `'Cancel'`).
- ✅ **P2 (`SelectValue.ts:L114-L152`)** — тип возвращаемого значения `IconProps` вместо `IconPropsBasic`, порядок геттеров (`classes` после `iconTrailing`) и отсутствие `@returns` в TSDoc — исправлено.
