# Код-ревью: `SnackbarItem.ts`

- **Файл:** [`packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts)
- **Статус:** ✅ **Пройдено (`Grade A — 98/100`)**

---

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A — `88/100 → 98/100`** *(все подтверждённые замечания `P2` в файле устранены; 2 архитектурных вопроса по общим файлам вынесены в `shared_fixes_needed`)*
- **Применённые авто-правки:** `3` (`P2`: `isFilled(this.props.iconClose)` в `buttonClose`, защита явного `role` без `ariaLive` в `get aria()`, замена `as ActionsProps` на `satisfies Partial<ActionsProps>`)
- **Нерешённые блокеры в файле:** `0 P0`, `0 P1`

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | Pass | Оркестратор `DesignLogicAbstract`, строгая алфавитная сортировка `SnackbarItemConstructors` и `constructorItems`, `AreaInclude` инициализируется в `constructor` для Vue `provide/inject`, остальные 8 зависимостей ленивые с `canCreate` |
| Dependencies & Usages | Pass | Используются общие `ActionsInclude`, `ButtonInclude`, `IconTrailingInclude`, `AreaInclude`, `AriaStaticInclude`, `DescriptionInclude`, `EventClickInclude`, `LabelInclude`, `TextInclude`; циклов нет |
| Modernity vs Legacy | Pass | `mergeProps`, `satisfies Partial<ActionsProps>`, чистые getter-фабрики без прокси-обёрток |
| Component / Class / Hook Design | Pass | Нет прокси-геттеров и пустых заглушек; строгая сортировка членов и методов (`aria`, `onClose`); нет `any` и сокращений |
| Security | Pass | Безопасная обработка `textClose` через `TextInclude`; `onClose` эмитит только `this.props.value` |
| Accessibility & ARIA | Good | Исправлен конфликт `role` + противоречивый `aria-live` при явном переопределении `role` на `error`/`success`; нейтральное уведомление намеренно отдаёт только `aria-atomic="true"` по текущему контракту (`wikiDescriptionsSnackbarItem.ts`) |
| SSR & Isomorphism | Pass | Полностью изоморфный код без прямых обращений к `window`/`document`; `TextInclude` использует `ServerStorage` |
| Memory Safety | Pass | `AreaInclude` создаётся в `setup`-scope (`DesignLogicAbstract.scope`), его watcher автоматически останавливается при размонтировании и `scope.stop()` |
| Bugs & Edge Cases | Pass | Устранён баг пустой кнопки закрытия при `iconClose: '' \| '   ' \| {}` (`closeButton: true`); `button` покрывает `0`, `''`, `'   '`, `NaN`, `{}` |
| Unit Tests | Pass | `SnackbarItem.unit.test.ts` (16/16 тестов), включая `effectScope()`, ленивое создание, `canCreate`, DI-переопределения, граничные значения и регрессии |
| Project Rules | Pass | Двуязычный TSDoc, `SnackbarItemConstructors` внутри `SnackbarItem.ts` (`ai-memory.md` #26), отсутствие `useTranslateRef` и `any` |

---

## 2. Applied Immediate Fixes

### Fix 1 (`P2` — Bugs & Edge Cases): Консистентная проверка `isFilled(this.props.iconClose)` в `buttonClose`
- **Локация:** [`SnackbarItem.ts:110-121`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts#L110-L121)
- **Категория:** Bugs & Edge Cases
- **Обоснование:** `canCreate` проверял `Boolean(this.props.closeButton && this.props.iconClose)`, тогда как коллбэк `extra()` проверял только `this.props.closeButton`. При реактивной смене `props.iconClose` с `'close'` на `''` (или `'   '` / `{}`) уже созданный `buttonClose` возвращал `{ icon: '', ... }`, а `getObjectNoUndefined` сохраняет пустую строку; из-за проверки `'icon' in this.binds.value` в `ButtonInclude.is` рендерилась пустая кнопка закрытия без иконки.
- **Diff:**
```diff
     buttonClose: {
       item: ButtonInclude,
-      canCreate: () => Boolean(this.props.closeButton && this.props.iconClose),
+      canCreate: () => Boolean(this.props.closeButton && isFilled(this.props.iconClose)),
       parameters: () => [
         undefined,
         this.naming,
         this.components,
         () => (
-          this.props.closeButton
+          this.props.closeButton && isFilled(this.props.iconClose)
             ? {
                 icon: this.props.iconClose,
                 class: this.naming.getSubClass('close'),
```
- **Результат проверки:** `SnackbarItem.unit.test.ts` (16/16), `SnackbarItem.test.ts` (7/7), `eslint` — **0 ошибок/предупреждений**.

### Fix 2 (`P2` — Accessibility & ARIA): Отсутствие противоречивого `aria-live` при явном `props.role`
- **Локация:** [`SnackbarItem.ts:224-234`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts#L224-L234)
- **Категория:** Accessibility & ARIA
- **Обоснование:** При `{ error: true, role: 'status' }` (без `ariaLive`) ранее устанавливался `aria-live="assertive"`, что противоречило неявному `polite` роли `status` (аналогично `{ success: true, role: 'alert' }` получал `aria-live="polite"`). Значения по умолчанию `role` и `live` теперь задаются только когда `role` не переопределён явно; если задан только `ariaLive`, роль по умолчанию (`alert`/`status`) сохраняется.
- **Diff:**
```diff
     if (this.props.error) {
-      role ??= 'alert'
-      live ??= 'assertive'
+      if (!role) {
+        role = 'alert'
+        live ??= 'assertive'
+      }
     } else if (this.props.success) {
-      role ??= 'status'
-      live ??= 'polite'
+      if (!role) {
+        role = 'status'
+        live ??= 'polite'
+      }
     }
```
- **Результат проверки:** `SnackbarItem.unit.test.ts` (16/16), `eslint` — **0 ошибок/предупреждений**.

### Fix 3 (`P2` — Modernity vs Legacy / Strict TS): Замена небезопасного каста `as ActionsProps`
- **Локация:** [`SnackbarItem.ts:76`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SnackbarItem/SnackbarItem.ts#L76)
- **Категория:** Project Rules / Strict TS
- **Обоснование:** `{ align: 'left' } as ActionsProps` ложно утверждал полноту типа `ActionsProps`. `ComponentIncludeExtra<ActionsProps>` принимает `Partial<ConstrBind<ActionsProps>>`, поэтому `satisfies Partial<ActionsProps>` строго проверяет литерал `'left'` без подавления типов.
- **Diff:**
```diff
-        { align: 'left' } as ActionsProps,
+        { align: 'left' } satisfies Partial<ActionsProps>,
```
- **Результат проверки:** `SnackbarItem.unit.test.ts` (16/16), `SnackbarItem.test.ts` (7/7), `eslint` — **0 ошибок/предупреждений**.

---

## 3. Detailed Findings & Bugs

- **✅ Fix 1 (`P2`):** Неконсистентная проверка `iconClose` в `buttonClose` (`SnackbarItem.ts:110-121`) — исправлено.
- **✅ Fix 2 (`P2`):** Конфликт `aria-live` при явном `props.role` без `props.ariaLive` (`SnackbarItem.ts:224-234`) — исправлено.
- **✅ Fix 3 (`P2`):** Избыточный каст `as ActionsProps` (`SnackbarItem.ts:76`) — исправлено.
- **➡️ Передано в `shared_fixes_needed` (`ButtonInclude.ts`):** `ButtonInclude.is` проверяет наличие ключей (`'label' in binds || 'icon' in binds || 'iconTrailing' in binds`), а не заполненность значений (`isFilledOrNumber` / `isFilled`), поэтому объект `props.button = { label: '' }` или `{ icon: '' }` отрендерит пустую кнопку. Вне изолированной области `SnackbarItem`.
- **➡️ Передано в `shared_fixes_needed` (`Snackbar.ts`):** `Snackbar.onClose` принимает `value: string`, тогда как `SnackbarItemEmits` определяет `close: [value: string | undefined]`. Рекомендуется расширить сигнатуру в `Snackbar.ts` до `(value?: string): void` с ранним выходом при отсутствии значения.
- **ℹ️ Примечание по контракту A11y (`P3`, намеренно сохранено):** Нейтральный `SnackbarItem` (без `error`, `success`, `role`, `ariaLive`) возвращает только `{ 'aria-atomic': 'true' }` — это зафиксировано в TSDoc, `wikiDescriptionsSnackbarItem.ts` и тесте `should return atomic=true without role by default`. Изменение поведения по умолчанию на `role="status"` / `aria-live="polite"` требует отдельного продуктового решения.
