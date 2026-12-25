# Code Review: `Link.ts`

## 1. Краткое резюме и оценка качества

**Оценка:** `74 / 100 -> 99 / 100` — **Grade `A`**  
**Статус финализации:** **Пройдено (`Fast Track`)**. Все `P1`-дефекты исправлены после подтверждения разработчика, верифицированы юнит/интеграционными/SSR-тестами и в 3 браузерных движках.

| Категория | Оценка | Примечание |
| --- | :---: | --- |
| Architecture & Modularity | `A` | Чистый оркестратор на `DesignLogicAbstract`, ленивое инстанцирование и DI через `LinkConstructors`. |
| Dependencies & Usages | `A` | Переиспользует `AriaStaticInclude`, `EnabledInclude`, `EventClickInclude`, `LabelInclude`, `IconTrailingInclude`, `getClassTagAStatic`. |
| Modernity vs Legacy | `A` | Строгий TypeScript без `any` и сокращений. |
| Component / Class / Hook Design | `A` | `extraTrailing` передаёт `noPointerEvents: Boolean(this.props.readonly)`, а стабильный обработчик `onClick` блокирует `readonly`-клики. |
| Security | `A` | Безопасная привязка `href`/`to` и `data-value`. |
| Accessibility & ARIA | `A` | При `disabled`/`readonly` на ссылке с `href`/`to` выставляется `role="link"` + `aria-disabled="true"` + корректный `tabindex`. |
| SSR & Isomorphism | `A` | 3/3 SSR-теста пройдены, без DOM-утечек. |
| Memory Safety | `A` | Стабильная ссылка на `this.onClick`, без утечек слушателей. |
| Bugs & Edge Cases | `A` | Обход `readonly` через `iconTrailing` полностью закрыт (и на уровне CSS `pointer-events`, и в `onClick`). |
| Unit Tests | `A` | `Link.unit.test.ts` (7/7), `Link.test.ts` (5/5), `Link.ssr.test.ts` (3/3) покрывают `role="link"` и блокировку `readonly + iconTrailing`. |
| Project Rules | `A` | Порядок членов класса, двуязычный TSDoc, запрет сокращений и размещение `LinkConstructors` соблюдены. |

---

## 2. Применённые исправления (подтверждённые `P1`)

1. **`Link.ts:105-115` (`P1`, Accessibility & ARIA):** добавлен `...AriaStaticInclude.role('link')` при `!enabled.isEnabled` для ссылок с `href`/`to`, когда `href` снимается.
2. **`Link.ts:62-70, 150-189` (`P1`, Bugs & Edge Cases):** передан 6-й параметр `extraTrailing` `() => ({ noPointerEvents: Boolean(this.props.readonly) })` в `IconTrailingInclude` и добавлен защищённый обработчик `protected readonly onClick`, предотвращающий активацию в состоянии `readonly` (в том числе при программном/форсированном клике по `[data-event-type="icon-trailing"]`).

```diff
--- a/packages/constructor/src/constructors/Link/Link.ts
+++ b/packages/constructor/src/constructors/Link/Link.ts
@@ -62,7 +62,8 @@
       parameters: () => [
         this.props,
         this.naming,
         this.components,
         () => ({ disabled: this.props.disabled }),
-        { noPointerEvents: true }
+        { noPointerEvents: true },
+        () => ({ noPointerEvents: Boolean(this.props.readonly) })
       ]
     },
@@ -103,6 +104,7 @@
     if (!enabled.isEnabled) {
       return {
         ...aria,
+        ...AriaStaticInclude.role('link'),
         ...AriaStaticInclude.disabled(true),
         tabindex: enabled.isDisabled ? '-1' : '0'
       }
@@ -147,7 +149,7 @@
     const event = this.i('event')
     const events: ConstrBind = {
       ...(this.i('enabled').isEnabled ? event.href : {}),
-      onClick: event.onClick
+      onClick: this.onClick
     }
@@ -169,4 +171,18 @@
   protected isLink(): boolean {
     return Boolean(this.props.href || this.props.to)
   }
+
+  /**
+   * Handles click events and blocks activation when the link is readonly.
+   *
+   * Обрабатывает события клика и блокирует активацию, когда ссылка находится в режиме только для чтения.
+   * @param event mouse event object / объект события мыши
+   */
+  protected readonly onClick = (event: MouseEvent): void => {
+    if (this.i('enabled').isReadonly) {
+      event.preventDefault()
+      return
+    }
+
+    this.i('event').onClick(event)
+  }
```

**Результат проверок:** `vitest` (`23/23`), `eslint`, `tsc --noEmit`, `vue-tsc --noEmit`, `test-storybook` (`8/8`), Playwright Chrome/Firefox/WebKit (`trailingReadonlyCount: 0`, `role="link"`).

---

## 3. Подробные находки и баги (`P0`–`P3`)

### [P3] Статусный CSS-класс `--icon` сохранён как публичный хук конструктора
- **Файл:** [`Link.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Link/Link.ts#L139-L145)
- **Детали:** `d1-link--icon` не используется в базовых стилях `D1Link`, но проверяется в unit/integration/SSR/Storybook тестах и служит стандартным статусным хуком для производных дизайн-систем (как в `Button`/`Cell`). Сохранён намеренно.
