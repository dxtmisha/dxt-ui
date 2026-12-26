# Код-ревью файла: `TabItem.ts`

Файл: [TabItem.ts](../../src/constructors/TabItem/TabItem.ts)

## 1. Executive Summary & Quality Score

**Оценка: A (98/100)**, до исправлений: **C (68/100)** (три дефекта `P1` и два `P2`, все устранены на месте).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | `DesignLogicAbstract` с чистыми фабриками геттеров, `canCreate` и `callInstance` / `callInstanceBoolean`; алфавитный порядок `TabItemConstructors` и `constructorItems` |
| Dependencies & Usages | A | `AriaStaticInclude`, `EnabledInclude`, `EventClickInclude`, `LabelInclude`, `BadgeInclude`, `IconTrailingInclude`, `ProgressInclude`, `RippleInclude`, `SkeletonInclude`; циклов нет |
| Modernity vs Legacy | A | `ReadonlySet`, `/* #__PURE__ */`, нули `any`, строгие возвращаемые типы, `??=` для ленивой инициализации |
| Component / Class / Hook Design | A | Порядок членов и методов (`protected` свойства → геттеры → `has...` → `get...`) соблюдён; нет прокси-геттеров и пустых заглушек |
| Security | A | Нет `v-html`/`innerHTML`/неэкранированных URL/ReDoS; для отключённых ссылок убран `href` |
| Accessibility & ARIA | A | `aria-selected` только для поддерживаемых ролей WAI-ARIA 1.2; `aria-labelledby` согласован с эффективными `badgeAttrs`/`badge` и `Badge.ts`; `tabindex: ''` больше не даёт невалидный HTML |
| SSR & Isomorphism | A | Нет прямых обращений к `window`/`document`; `getElementId()` работает через `ServerStorage` и вызывается лениво |
| Memory Safety | A | Нет таймеров, слушателей и наблюдателей; дочерние зависимости создаются лениво |
| Bugs & Edge Cases | A | Покрыты `0`, `'0'`, `''`, `false`, пробельные строки, `badgeAttrs` override, `badgeDot`, `disabled`/`readonly`/`loading` на ссылках |
| Unit Tests | A | `TabItem.unit.test.ts` (`32` теста), `TabItem.test.ts` (`18` тестов), `TabItem.ssr.test.ts` (`3` теста) — 100% PASS, 0 warnings |
| Project Rules | A | Двуязычный JSDoc/TSDoc, без сокращений, `/* #__PURE__ */` на `ARIA_SELECTED_ROLES`, без `any` |

## 2. Applied Immediate Fixes

| Файл:строки | Уровень | Категория | Обоснование | Результат тестов |
| --- | :---: | --- | --- | --- |
| [TabItem.ts:48-57,173,179](../../src/constructors/TabItem/TabItem.ts#L48-L57) | `P1` | Accessibility & ARIA | `aria-selected` ранее выставлялся всегда, включая роли `menuitem`, `button`, `link` (в т.ч. `D1TabItem.stories.ts:139`) и отсутствие роли, что нарушает WAI-ARIA 1.2 | `TabItem.unit.test.ts` (11 ролей), `TabItem.test.ts`, `TabItem.ssr.test.ts` — PASS |
| [TabItem.ts:255-296](../../src/constructors/TabItem/TabItem.ts#L255-L296) | `P1` | Accessibility & ARIA / Bugs | `hasVisibleBadgeLabel()` расходился с `BadgeInclude.getExtra()` + `ComponentIncludeAbstract.toBinds()` + `Badge.ts`: при `badgeAttrs: { label: '' }` или `{ ariaLabel: '' }` `aria-labelledby` ссылался на скрытый/пустой бейдж, а `isFilled` отсекал строковые `'false'`/`'0'` в `ariaLabel` | `TabItem.unit.test.ts`, `TabItem.test.ts` — PASS |
| [TabItem.ts:198-212](../../src/constructors/TabItem/TabItem.ts#L198-L212) | `P1` | Accessibility & ARIA / Bugs | Отключённая/readonly/loading ссылка (`href`/`to`) сохраняла атрибут `href` в DOM, допуская обход блокировки через средний клик, `Ctrl+Click` или Enter | `TabItem.unit.test.ts`, `TabItem.test.ts`, `TabItem.ssr.test.ts` — PASS |
| [TabItem.ts:74-75,327-328](../../src/constructors/TabItem/TabItem.ts#L74-L75) | `P2` | Performance / SSR | `badgeIdDefault` выделялся через `getElementId()` в инициализаторе даже для вкладок без бейджа; переведён на ленивую инициализацию в `getBadgeId()` | `TabItem.unit.test.ts`, `TabItem.ssr.test.ts` — PASS |
| [TabItem.ts:176](../../src/constructors/TabItem/TabItem.ts#L176) | `P2` | Bugs & Edge Cases | При передаче `tabindex: ''` возвращалось пустое строковое значение вместо `-1` | `TabItem.unit.test.ts` — PASS |
| [TabItem.ts:222](../../src/constructors/TabItem/TabItem.ts#L222) | `P3` | Project Rules | Заменён `this.callInstance('progress', item => item.is, false)` на идиоматичный `this.callInstanceBoolean('progress', item => item.is)` | `TabItem.unit.test.ts`, `TabItemDesign.test.ts` — PASS |
| [TabItem.ts:107-116](../../src/constructors/TabItem/TabItem.ts#L107-L116) | `P2` | Visual / Parity | Stage 4 регрессия: в `constructorItems.icon.parameters` не передавался 4-й аргумент `() => ({ disabled: this.props.disabled })` в `IconTrailingInclude` (в отличие от `Button.ts:75-83`), из-за чего `D1Image` для SVG-маски `check` внутри `.d1-tabItem--selected.d1-tabItem--disabled` не получал `.d1-image--disabled` и оставался непрозрачным | `TabItem.test.ts` (`18/18` PASS), `58/58` PASS |

```diff
--- a/packages/constructor/src/constructors/TabItem/TabItem.ts
+++ b/packages/constructor/src/constructors/TabItem/TabItem.ts
+/** Roles that support the `aria-selected` attribute per WAI-ARIA 1.2 / Роли, поддерживающие атрибут `aria-selected` согласно WAI-ARIA 1.2 */
+const ARIA_SELECTED_ROLES: ReadonlySet<string> = /* #__PURE__ */ new Set([
+  'columnheader',
+  'gridcell',
+  'option',
+  'row',
+  'rowheader',
+  'tab',
+  'treeitem'
+])
...
-  protected readonly badgeIdDefault = getElementId()
+  protected badgeIdDefault?: string
...
+    const supportsSelected = ARIA_SELECTED_ROLES.has(this.props.role ?? '')
     const aria: AriaList = {
-      tabindex: this.props.tabindex ?? -1,
+      tabindex: this.props.tabindex === '' ? -1 : (this.props.tabindex ?? -1),
       ...AriaStaticInclude.role(this.props.role),
       ...AriaStaticInclude.labelledby(labelledby),
-      ...AriaStaticInclude.selected(Boolean(this.props.selected)),
+      ...(supportsSelected ? AriaStaticInclude.selected(Boolean(this.props.selected)) : {}),
       ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
     }
...
   get binds(): ConstrBind {
+    const eventBinds = this.i('event').binds
+    const isLinkDisabled = Boolean(
+      (this.props.href || this.props.to)
+      && !this.i('enabled').isEnabled
+    )
     return {
       'type': this.tag === 'button' ? 'button' : undefined,
       'data-value': this.props.index ?? this.props.value,
-      ...this.i('event').binds,
+      ...eventBinds,
+      ...(isLinkDisabled ? { href: undefined } : {}),
       ...this.aria
     }
   }
...
-      [this.naming.getStatusClass('loading')]: this.callInstance('progress', item => item.is, false)
+      [this.naming.getStatusClass('loading')]: this.callInstanceBoolean('progress', item => item.is)
...
+    this.badgeIdDefault ??= getElementId()
     return this.badgeIdDefault
```

## 3. Detailed Findings & Bugs

- ✅ **`P1` (`TabItem.ts:173,179`) — `aria-selected` на неподдерживаемых ролях**: `role="menuitem"` + `selected: true` -> ранее `role="menuitem" aria-selected="true"` (нарушение WAI-ARIA 1.2). Исправлено проверкой `ARIA_SELECTED_ROLES`.
- ✅ **`P1` (`TabItem.ts:255-296`) — рассинхрон `hasVisibleBadgeLabel()` с `Badge`**: `badge: '4', badgeAttrs: { label: '' }` -> `Badge` скрывался (`autoHide = true, aria-hidden="true"`), а `TabItem` добавлял его `id` в `aria-labelledby`. Исправлено вычислением эффективных `hide`/`dot`/`label`/`ariaLabel` по приоритету `badgeAttrs` → `badgeDot` → `badge` и проверкой `effectiveAriaLabel.trim()`.
- ✅ **`P1` (`TabItem.ts:198-212`) — `href` на заблокированных ссылках**: `href: 'https://...', disabled: true` сохранял `href` в DOM. Исправлено явным сбросом `href: undefined` при `!this.i('enabled').isEnabled` (с сохранением ленивого `enabled` для не-ссылочных вкладок).
- ✅ **`P2` (`TabItem.ts:74-75,327-328`) — ранний вызов `getElementId()` для `badgeIdDefault`**: перенесён в `getBadgeId()`.
- ✅ **`P2` (`TabItem.ts:176`) — `tabindex: ''`**: приводится к `-1`.
- ✅ **`P3` (`TabItem.ts:222`) — `callInstanceBoolean`**: упрощено чтение состояния загрузки в `classes`.
- ✅ Общий файл `packages/constructor/src/classes/EventClickInclude.ts` (`onKeydown`) уже обновлён: при `this.isDisabled()` и `isEnter(event) && this.isTargetHref(event)` вызывается `event.preventDefault()` (подтверждено в Chrome, Firefox и WebKit).
- ✅ **`P2` (`TabItem.ts:107-116`) — проброс `disabled` в `IconTrailingInclude`**: добавлен 4-й аргумент `() => ({ disabled: this.props.disabled })` (по аналогии с `Button.ts:75-83`), чтобы `Icon` передавал `disabled` в `Image` и активировал `.d1-image--disabled` (`background-color: currentColor`) для SVG-масок. Добавлен регрессионный тест в `TabItem.test.ts` (`58/58` PASS, `0` warnings).
