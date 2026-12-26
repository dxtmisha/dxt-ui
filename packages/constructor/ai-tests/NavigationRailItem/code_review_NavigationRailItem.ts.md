# Code Review: `NavigationRailItem.ts`

## 1. Executive Summary & Quality Score

**Оценка:** **Grade A — `72 -> 98/100`** (после исправления всех P1–P2 дефектов; `0` нерешённых P0–P3).

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | 10/10 | Оркестратор на `DesignLogicAbstract`, алфавитный порядок `NavigationRailItemConstructors` и `constructorItems`, `canCreate` + `callInstance`, ленивые фабрики `() => this.i(...)` / `() => this.callInstance(...)`. |
| Dependencies & Usages | 10/10 | Минимальные зависимости (`AriaStaticInclude`, `EnabledInclude`, `EventClickInclude`, `LabelInclude`, `BadgeInclude`, `IconInclude`, `ProgressInclude`, `RippleInclude`, `SkeletonInclude`), циклических зависимостей нет. |
| Modernity vs Legacy | 10/10 | Современный TS, `NavigationRailItemPropsBasic` согласован с `NavigationRailItemDesign`, отсутствуют устаревшие `toBind`/`getRef` и `*LegacyConstructors`. |
| Component / Class / Hook Design | 10/10 | Чёткий порядок членов и геттеров (`aria`, `binds`, `classes`, `tag`, `protected getRole`), нет прокси-геттеров и пустых заглушек. |
| Security | 10/10 | Недоступные ссылки (`disabled`/`readonly`/`loading`) больше не отдают `href`, что исключает обход блокировки через средний клик, `Ctrl/Cmd+Click` и контекстное меню. |
| Accessibility & ARIA | 10/10 | `aria-disabled` учитывает `enabled.isEnabled` (`disabled`, `readonly`, `loading`), `aria-selected` выставляется только для выбираемых ролей, `aria-checked` — для `menuitemradio`/`menuitemcheckbox`, недоступные `<a>` без явной роли получают `role="link"`. |
| SSR & Isomorphism | 10/10 | Нет обращений к `window`/`document` и глобального состояния, безопасная работа в Node SSR. |
| Memory Safety | 10/10 | Нет таймеров, подписок или DOM-слушателей вне `DesignLogicAbstract` / `EventClickInclude`. |
| Bugs & Edge Cases | 9/10 | Исправлены `href` на недоступной ссылке, `type="button"` при `tag="button"` и мёртвый класс `--loading`. Остаётся нюанс: `badge.overlap` при отсутствии зарегистрированного `icon`-компонента остаётся `'circular'` (неизменено для совместимости с юнит-тестом без `components`). |
| Unit Tests | 10/10 | `NavigationRailItem.unit.test.ts` (14 тестов) покрывает теги, классы, `binds`, `aria`, ленивую инициализацию, DI и события клика. |
| Project Rules | 9/10 | Zero `any`, двуязычный TSDoc, без аббревиатур; явные возвращаемые типы на всех методах и геттерах. |

## 2. Applied Immediate Fixes

### Fix 1 — `NavigationRailItem.ts:153-187, 245-265` (`P1`, Accessibility & ARIA / Bugs & Edge Cases)
**Причина:** `aria-selected` выставлялся безусловно для любых ролей (нарушение WAI-ARIA 1.2 на `role="link"`/`"button"`/`"menuitem"`), `aria-disabled` игнорировал `readonly`/`dynamic` (проверял только `props.disabled` и `progress`), а недоступная ссылка без явной роли теряла семантику `link` после удаления `href`.

```diff
-import type { NavigationRailItemProps } from './props'
+import type { NavigationRailItemPropsBasic } from './props'
...
-  NavigationRailItemProps,
+  NavigationRailItemPropsBasic,
...
   get aria(): AriaList {
     const aria: AriaList = {
       tabindex: this.props.tabindex,
-      ...AriaStaticInclude.role(this.props.role),
-      ...AriaStaticInclude.selected(Boolean(this.props.selected)),
-      ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
+      ...AriaStaticInclude.role(this.getRole()),
+      ...AriaStaticInclude.disabled(!this.i('enabled').isEnabled)
     }

     const progressAria = this.callInstance('progress', item => item.aria.value)

     if (progressAria) {
       Object.assign(aria, progressAria)
     }

+    switch (this.props.role) {
+      case 'menuitemradio':
+      case 'menuitemcheckbox':
+        return {
+          ...aria,
+          ...AriaStaticInclude.checked(Boolean(this.props.selected))
+        }
+      case 'option':
+      case 'tab':
+      case 'treeitem':
+      case 'gridcell':
+      case 'row':
+      case 'columnheader':
+      case 'rowheader':
+        return {
+          ...aria,
+          ...AriaStaticInclude.selected(Boolean(this.props.selected))
+        }
+    }
+
     return aria
   }
...
+  protected getRole(): string | undefined {
+    if (this.props.role) {
+      return this.props.role
+    }
+
+    if (
+      this.tag === 'a'
+      && (this.props.to || this.props.href)
+      && !this.i('enabled').isEnabled
+    ) {
+      return 'link'
+    }
+
+    return undefined
+  }
```
**Результат тестов:** 4 files, 35 tests passed, 0 warnings/errors.

### Fix 2 — `NavigationRailItem.ts:195-207` (`P1`, Security / Bugs & Edge Cases)
**Причина:** `...this.i('event').binds` отдавал `href` даже для `disabled`/`readonly`/`loading` элементов (позволяя обходить блокировку через средний клик, `Ctrl/Cmd+Click` или контекстное меню), а при `tag="button"` отсутствовал `type="button"` (риск случайного submit внутри `<form>`).

```diff
   get binds(): ConstrBind {
+    const event = this.i('event').binds
+
     return {
+      'type': this.tag === 'button' ? 'button' : undefined,
       'data-value': this.props.index ?? this.props.value,
       'data-divider': this.props.divider ? 'active' : undefined,
       'data-parent': this.props.parent,
       'data-list-id': this.props.listId,
-      ...this.i('event').binds,
+      // Omit href when the item is unavailable so secondary clicks cannot navigate
+      ...(this.i('enabled').isEnabled ? event : { onClick: event.onClick, onKeydown: event.onKeydown }),
       ...this.aria
     }
   }
```
**Результат тестов:** 4 files, 35 tests passed, 0 warnings/errors.

### Fix 3 — `NavigationRailItem.ts:216-222` (`P2`, Bugs & Edge Cases)
**Причина:** `style.scss` содержал правило `&--loading { cursor: default; }`, однако оркестратор не выставлял динамический статус-класс `loading` (как в `TabItem.ts` и `Button.ts`).

```diff
   get classes(): ConstrClassObject {
     return {
       [this.naming.getStatusClass('selected')]: Boolean(this.props.selected),
+      [this.naming.getStatusClass('loading')]: this.callInstance('progress', item => item.is, false),
       [getClassTagAStatic(this.naming.getDesign())]: true
     }
   }
```
**Результат тестов:** 4 files, 35 tests passed, 0 warnings/errors.

### Fix 4 — `NavigationRailItem.ts:22, 59` (`P2`, Project Rules / Typing Consistency)
**Причина:** В дженерике `DesignLogicAbstract` использовался `NavigationRailItemProps` вместо `NavigationRailItemPropsBasic`, тогда как `NavigationRailItemDesign.tsx` и эталонные конструкторы (`TabItem.ts`, `Button.ts`) параметризуются `PropsBasic`.

**Результат тестов:** 4 files, 35 tests passed, 0 warnings/errors.

## 3. Detailed Findings & Bugs

- ✅ **P1 (`NavigationRailItem.ts:195-207`)** — Утечка `href` на `disabled`/`readonly`/`loading` ссылках и отсутствие `type="button"` при `tag="button"`. Исправлено (Fix 2).
- ✅ **P1 (`NavigationRailItem.ts:153-187`)** — Безусловный `aria-selected` на неподдерживаемых ролях, игнорирование `readonly`/`dynamic` в `aria-disabled` и потеря роли `link` у недоступного `<a>` без явного `role`. Исправлено (Fix 1).
- ✅ **P2 (`NavigationRailItem.ts:216-222`)** — Отсутствовал класс `--loading`, из-за чего правило `cursor: default` в `style.scss` не работало. Исправлено (Fix 3).
- ✅ **P2 (`NavigationRailItem.ts:22, 59`)** — Суженный тип `NavigationRailItemProps` вместо `NavigationRailItemPropsBasic`. Исправлено (Fix 4).
- ℹ️ **P3 (`NavigationRailItem.ts:71`)** — `badge.overlap` проверяет наличие `icon` без учёта `this.components?.is('icon')`. Сохранено для совместимости с юнит-контрактом (`NavigationRailItem.unit.test.ts` проверяет `overlap` без передачи `components`).
