# Code Review: `MenuLanguageInclude.ts` (`src/constructors/MenuLanguage/MenuLanguageInclude.ts`)

- **Файл:** [MenuLanguageInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/MenuLanguageInclude.ts)
- **Класс:** `MenuLanguageInclude` (наследник `ComponentIncludeAbstract`)
- **Статус гейта:** **PASSED / FAST TRACK** — исправлен `P1`-дефект инвертированного приоритета привязок в `toBinds()`, открытых `P0`–`P2` нет.

## 1. Executive Summary & Quality Score

- **Оценка:** **A (85 → 100 / 100)** (до правки: 1 × `P1` `-15` → после автофикса: `100/100`).
- **Сводка проверок:** Vitest (`MenuLanguageInclude.test.ts` `6/6`, `MenuLanguage.ssr.test.ts` `2/2`) и ESLint — **`0` ошибок и `0` предупреждений** ✅.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Наследует `ComponentIncludeAbstract`, использует общий `MENU_EXPOSE_ITEMS`. |
| Dependencies & Usages | A (100) | Использует `getObjectNoUndefined` и `mergeProps` по единому контракту с `MenuCountryInclude`. |
| Modernity vs Legacy | A (100) | Vue 3 `mergeProps`, строгий TS без `any`, сохранение `ComponentIncludeProps`. |
| Component / Class / Hook Design | A (100) | Восстановлен приоритет `extra > direct props > menuLanguageAttrs` и явная обработка `hasInitElement`. |
| Security | A (100) | Безопасное объединение пропсов без прототипной мутации. |
| Accessibility & ARIA | N/A | Пробрасывается внутрь `MenuLanguage` / `Menu`. |
| SSR & Isomorphism | A (100) | Безопасен в Node SSR (`MenuLanguage.ssr.test.ts`). |
| Memory Safety | A (100) | Ссылка на элемент хранится через `shallowRef` базового класса. |
| Bugs & Edge Cases | A (100) | `disabled: false` / `true` больше не перезаписывается из `menuLanguageAttrs`; значения `undefined` отфильтровываются. |
| Unit Tests | A (100) | Обновлён и расширен `MenuLanguageInclude.test.ts` (`4` → `6` тестов), покрыт весь порядок приоритетов и `hasInitElement`. |
| Project Rules | A (100) | Двуязычный TSDoc, порядок полей и методов соблюдены. |

## 2. Applied Immediate Fixes

### Фикс 1 — `P1` (`MenuLanguageInclude.ts:4,43-64`): восстановлен приоритет привязок `extra > прямые пропсы > menuLanguageAttrs`
- **Категория:** Bugs & Edge Cases / Parity with `MenuCountryInclude`
- **Обоснование:** раньше `toBinds()` вызывал `mergeProps({ disabled }, super.toBinds())`. Поскольку `super.toBinds()` шёл вторым аргументом, `menuLanguageAttrs.disabled` перезаписывал явный прямой проп `props.disabled` (а в старом `MenuLanguageInclude.test.ts:28` это маскировалось удалением `disabled` из `menuLanguageAttrs`). Аналогичный баг был исправлен в `MenuCountryInclude.ts` (коммит `8ed4a032f`).
- **Diff:**
```diff
-import type { ConstrBind } from '@dxtmisha/functional'
+import { type ConstrBind, getObjectNoUndefined } from '@dxtmisha/functional'
...
   protected override toBinds(): Partial<ConstrBind<MenuLanguageProps>> {
     const props = this.getProps()
+    const mappedProps: Partial<ConstrBind<MenuLanguageProps>> = {
+      ...(props.disabled !== undefined ? { disabled: props.disabled } : {})
+    }
 
-    return mergeProps(
-      {
-        ...(props.disabled !== undefined ? { disabled: props.disabled } : {})
-      },
-      super.toBinds()
+    const binds = mergeProps(
+      getObjectNoUndefined(this.getPropsAttrs() ?? {}),
+      mappedProps,
+      getObjectNoUndefined(this.getExtra() ?? {}),
+      { class: this.getClassName() }
     ) as Partial<ConstrBind<MenuLanguageProps>>
+
+    if (this.hasInitElement) {
+      return {
+        ref: this.element,
+        ...binds
+      }
+    }
+
+    return binds
   }
```
- **Тест:** `MenuLanguageInclude.test.ts` (`6/6`, включая `should enforce extra > direct props > menuLanguageAttrs priority and ignore undefined overrides` и `should bind element ref only when hasInitElement is enabled`) — ✅.

## 3. Detailed Findings & Bugs

1. **✅ `P1` — `MenuLanguageInclude.ts:43-52` — `menuLanguageAttrs.disabled` перезаписывал прямой проп `props.disabled`.**
   - *Трасса:* `props = { disabled: false, menuLanguageAttrs: { disabled: true } }` → `mergeProps({ disabled: false }, super.toBinds())` → итоговый `binds.disabled === true` вместо `false`.
   - *Статус:* Исправлено на месте (`getObjectNoUndefined` + порядок `menuLanguageAttrs` → `mappedProps` → `extra` + обработка `hasInitElement`).
2. **ℹ️ `P3` — `MenuLanguageInclude.ts` / `basicTypes.ts` — ограниченный набор пробрасываемых пропсов в `MenuLanguagePropsInclude`.**
   - *Примечание:* в отличие от `MenuCountryPropsInclude`, `MenuLanguagePropsInclude` объявляет только `disabled` и `menuLanguageAttrs` (остальные свойства передаются через `menuLanguageAttrs`). Расширение публичного контракта не производилось, поскольку прямых потребителей `MenuLanguageInclude` в репозитории нет и задача не требовала изменения API.
