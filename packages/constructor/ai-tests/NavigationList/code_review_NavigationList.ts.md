# Code Review: `NavigationList.ts`

## 1. Executive Summary & Quality Score

- **Файл**: `packages/constructor/src/constructors/NavigationList/NavigationList.ts`
- **Оценка**: **Grade A — 98/100** *(исходная: `78/100 (Grade C)` -> после исправлений: `98/100 (Grade A)`)*
- **Нерешённые блокеры P0/P1**: 0

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Наследует `List`, убрано дублирование `aria`, `getItem`, `getItemGroup`, `getItemMenu`, `withDisabled`. |
| Dependencies & Usages | 10/10 | Удалены неиспользуемые импорты `mergeProps`, `AriaStaticInclude`, `AriaList`. Зависит только от `../List` и типов. |
| Modernity vs Legacy | 10/10 | Строгая типизация, `import type`, `Readonly<NavigationListProps>`, DI `Partial<ListConstructors>`. |
| Component / Class / Hook Design | 10/10 | Порядок членов класса соблюдён (`constructor` -> `get binds` -> `getItemDisabled`). Прокси-геттеры и пустые заглушки отсутствуют. |
| Security | 10/10 | Нет небезопасных операций, DOM-мутаций или `innerHTML`. |
| Accessibility & ARIA | 10/10 | Исправлен P1-дефект: снято затенение `List.aria`, восстановлен `aria-orientation="horizontal"` при `axis="x"` для ролей `listbox`, `menu`, `menubar`. |
| SSR & Isomorphism | 10/10 | Нет обращений к `window`/`document` или глобального mutable-состояния; `id` изолирован в `List` через `ServerStorage`. |
| Memory Safety | 10/10 | Подписки и watchers управляются базовым классом `List` и `DesignLifecycleAbstract`. |
| Bugs & Edge Cases | 9/10 | Проверены `disabled`, `tabindex: 0/-1`, `selected: ''/0/false`, `ariaMultiselectable: true/false`, `axis: 'x'/'y'`, `getItemDisabled` возвращает строгий `boolean`. |
| Unit Tests | 10/10 | `NavigationList.unit.test.ts` (6 тестов), `NavigationList.test.ts` (4 теста), `NavigationList.ssr.test.ts` (2 теста) — все пройдены, 0 предупреждений. |
| Project Rules | 9/10 | Без `any`, без сокращений, двуязычный TSDoc, соответствие правилам конструктора. |

## 2. Applied Immediate Fixes

### 2.1. Восстановлен `aria-orientation="horizontal"` через наследование `List.aria`
- **Файл / строки**: `packages/constructor/src/constructors/NavigationList/NavigationList.ts:60-68`
- **Критичность**: `P1` (Accessibility / Functional Bug — затенение родительского геттера)
- **Категория**: Accessibility & ARIA / Bugs & Edge Cases
- **Обоснование**: Переопределение `get aria()` полностью затеняло `List.aria` и теряло `aria-orientation="horizontal"` при `axis: 'x'` для ролей `'listbox'`, `'menu'`, `'menubar'`. Удаление затеняющего переопределения возвращает корректное поведение из `List` без дублирования логики.

```diff
-  get aria(): AriaList {
-    return {
-      ...AriaStaticInclude.role(this.props.role),
-      ...(this.props.ariaMultiselectable !== undefined
-        ? AriaStaticInclude.multiselectable(this.props.ariaMultiselectable)
-        : {}),
-      ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
-    }
-  }
```

- **Результат тестов**: `NavigationList.unit.test.ts`, `NavigationList.test.ts`, `NavigationListDesign.test.ts`, `NavigationList.ssr.test.ts` — пройдены.

### 2.2. Удалены избыточные переопределения `getItem`, `getItemGroup`, `getItemMenu` и `withDisabled`
- **Файл / строки**: `packages/constructor/src/constructors/NavigationList/NavigationList.ts:1,10,13,88-151`
- **Критичность**: `P2` (Dead / Duplicate Code & Extra Allocations)
- **Категория**: Architecture & Modularity / Performance
- **Обоснование**: Базовый `List` уже пробрасывает `disabled: true` в `getItem()`, `getItemGroup()` и `getItemMenu()`. Повторный вызов `mergeProps(binds, { disabled: true })` создавал лишние аллокации на каждый элемент при `disabled=true`. Переопределение `getItemDisabled(item): boolean` сохранено для строгого булева возвращаемого типа.

```diff
-import { mergeProps, type Ref } from 'vue'
+import type { Ref } from 'vue'
-import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
-import type { AriaList } from '../../types/ariaTypes'
-  override getItem(
-    item: ConstrBind<ListDataItem>
-  ): ConstrBind<ListDataItem> {
-    return this.withDisabled(super.getItem(item))
-  }
-  override getItemGroup(
-    item: ConstrBind<ListDataItem>
-  ): ConstrBind<ListDataItem> {
-    return this.withDisabled(super.getItemGroup(item))
-  }
-  override getItemMenu(
-    item: ConstrBind<ListDataItem>
-  ): ConstrBind<ListDataItem> {
-    return this.withDisabled(super.getItemMenu(item))
-  }
-  protected withDisabled(
-    binds: ConstrBind<ListDataItem>
-  ): ConstrBind<ListDataItem> {
-    if (this.props.disabled) {
-      return mergeProps(binds, { disabled: true }) as ConstrBind<ListDataItem>
-    }
-
-    return binds
-  }
```

- **Результат тестов**: `5 files, 20 tests passed, 0 warnings`. ESLint — 0 ошибок и 0 предупреждений.

## 3. Detailed Findings & Bugs

- **✅ P1 — `NavigationList.ts:60-68` (исправлено)**: Затенение `List.aria` теряло `aria-orientation="horizontal"` при `axis="x"` и ролях `listbox` / `menu` / `menubar`.
  - *Трассировка*: `{ axis: 'x', role: 'listbox', list: [{ value: 'a', label: 'A' }] }` -> `NavigationList.aria` возвращал `{ role: 'listbox' }` вместо `{ role: 'listbox', 'aria-orientation': 'horizontal' }`. Исправлено удалением избыточного переопределения.
- **✅ P2 — `NavigationList.ts:88-151` (исправлено)**: Дублирование проброса `disabled: true` в `getItem`, `getItemGroup`, `getItemMenu` и лишний `withDisabled`. Удалено вместе с неиспользуемыми импортами.
- **ℹ️ P3 — `List.ts` (вне области изоляции, см. `shared_fixes_needed`)**: В базовом `List.getItemDisabled(item)` возвращается `boolean | undefined`; в `NavigationList` сохранено строгое приведение к `boolean`.
