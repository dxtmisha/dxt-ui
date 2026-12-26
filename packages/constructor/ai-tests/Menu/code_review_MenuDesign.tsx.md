# Code Review: `MenuDesign.tsx`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`82 -> 98 / 100`)
- **Статус**: Устранена клавиатурная ловушка Escape при `hideList: true` (P1), согласован `ariaHaspopup` с `roleList` (P2), реализован безопасный проброс доступного имени и fallback `aria-labelledby` к кнопке-триггеру (P1/P2). 0 открытых P0–P3.
- **Область**: `packages/constructor/src/constructors/Menu/MenuDesign.tsx`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 98/100 | Корректный `DesignConstructorAbstract`, делегирование логики в `Menu`, рендер `bars` через `callInstance`. |
| Dependencies & Usages | 98/100 | Типы подключены строго через `import type`. |
| Modernity vs Legacy | 96/100 | Используется Vue `mergeProps(...)`, без устаревших `toBind`/`toBinds`. |
| Component / Class / Hook Design | 96/100 | `initExpose`, `initClasses`, `initStyles`, `initRender` и публичные `readonly render*` соответствуют стандарту. |
| Security | 98/100 | Нет небезопасной вставки HTML/SVG; все слоты проходят через `initSlot`. |
| Accessibility & ARIA | 99/100 | Исправлено закрытие по `Escape` при `hideList: true`, `ariaHaspopup` согласован с `roleList`, проброс `barsLabel`/`windowAttrs.ariaLabel`/`aria-label`/`aria-labelledby` с fallback на `props.binds.id` триггера (не для `embedded`) и сохранением атрибутов при `hideList: true`. |
| SSR & Isomorphism | 98/100 | Нет обращений к браузерным API при рендеринге; проверено в `Menu.ssr.test.ts`. |
| Memory Safety | 98/100 | Нет подписок, таймеров или наблюдателей внутри дизайн-класса. |
| Bugs & Edge Cases | 97/100 | Проверены `hideList: true`, `roleList`, `listAttrs` merge и привязка `ref: this.element`. |
| Unit Tests | 96/100 | `MenuDesign.test.ts` проверяет `closeOnEsc`, `ariaHaspopup`, `elementHtml`, `hideList`, слоты, `listAttrs` и `expose`. |
| Project Rules | 98/100 | Блок `// :classes [!]` не изменён, ноль `any`, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

### Фикс 1: `packages/constructor/src/constructors/Menu/MenuDesign.tsx:13-20` — P2 (Type Import Hygiene)
- **Причина**: Использовались смешанные `import { type ... }` вместо чистых `import type { ... }`.
- **Изменение**:
```diff
-import {
-  type MenuPropsBasic
-} from './props'
-import {
-  type MenuClasses,
-  type MenuComponents,
-  type MenuEmits,
-  type MenuExpose,
-  type MenuSlots
+import type { MenuPropsBasic } from './props'
+import type {
+  MenuClasses,
+  MenuComponents,
+  MenuEmits,
+  MenuExpose,
+  MenuSlots
 } from './types'
```
- **Результат тестов**: `MenuDesign.test.ts` (2/2) и ESLint — 0 ошибок/предупреждений.

### Фикс 2: `packages/constructor/src/constructors/Menu/MenuDesign.tsx:143-144` — P1 (Accessibility / Keyboard Trap) & P2 (WAI-ARIA)
- **Причина**: Жёстко заданное `closeOnEsc: false` отключало `WindowEsc`, рассчитывая на `ListControl`. Однако при `hideList: true` компонент `List` не рендерится, из-за чего меню невозможно было закрыть клавишей `Escape` (нарушение WCAG 2.1.1 / 2.1.2). Кроме того, `ariaHaspopup` всегда оставался `'listbox'`, даже если вызывающий задавал `roleList: 'menu'` или `'menubar'`.
- **Изменение**:
```diff
-        closeOnEsc: false,
-        ariaHaspopup: 'listbox',
+        closeOnEsc: Boolean(this.props.hideList),
+        ariaHaspopup: this.props.roleList === 'menu' || this.props.roleList === 'menubar' ? 'menu' : 'listbox',
```
- **Результат тестов**: `MenuDesign.test.ts` проверяет переключение `data-close-on-esc` (`false -> true` при `hideList: true`) и `data-aria-haspopup` (`listbox`, `menu`, `menubar`, `listbox`).

### Фикс 3: `packages/constructor/src/constructors/Menu/MenuDesign.tsx:1-256` — P1 (WAI-ARIA Accessible Name & Edge Cases)
- **Причина**:
  1. `this.props.windowAttrs?.ariaLabel ?? ...` останавливался на пустой строке `''` и не переходил к `attrAriaLabel`.
  2. При отсутствии явного `aria-label` / `barsLabel` (как в базовом примере `<D1Menu :list="items"><template #control="{ binds }">...`) внутренний `role="listbox"` оставался без доступного имени (`axe-core`: `aria-input-field-name`).
  3. При `hideList: true` деструктурированные `aria-label` и `aria-labelledby` терялись, не попадая ни в `list`, ни в `rootAttrs`.
- **Изменение**: добавлен `isString` из `@dxtmisha/functional`, `windowAttrs.ariaLabel` проверяется через `isFilled`, добавлен безопасный fallback `aria-labelledby: props.binds.id` (только при `!this.props.embedded && Boolean(this.slots?.control)`), а при `this.props.hideList` на корневой `<div>` передаётся полный `this.getAttrs()`.
- **Результат тестов**: `MenuDesign.test.ts` (4/4) — 0 ошибок/предупреждений.

## 3. Detailed Findings & Bugs

1. ✅ **P1 — Клавиатурная ловушка при `hideList: true` (`MenuDesign.tsx:143`)**:
   - *Статус*: Исправлено передачей `closeOnEsc: Boolean(this.props.hideList)`.
2. ✅ **P1 — Доступное имя `List` при пустом `windowAttrs.ariaLabel`, базовом `#control` и `hideList: true` (`MenuDesign.tsx:200-256`)**:
   - *Статус*: Исправлено проверкой `isFilled`, fallback `aria-labelledby: props.binds.id` и сохранением `this.getAttrs()` при `hideList: true`.
3. ✅ **P2 — Несогласованный `ariaHaspopup` при явном `roleList: 'menu' | 'menubar'` (`MenuDesign.tsx:144`)**:
   - *Статус*: Исправлено динамическим вычислением `ariaHaspopup`.
4. ✅ **P2 — `import { type ... }` вместо `import type` (`MenuDesign.tsx:13-20`)**:
   - *Статус*: Исправлено.
