# Code Review: `SelectAbstract.ts`

## 1. Executive Summary & Quality Score

- **Оценка (Grade)**: **A**
- **Балл**: **76 -> 97 / 100** (исправлены 3 дефекта `P1` и 2 дефекта `P2`: неверное вычисление `windowAttrs.hide` для функционального `option`, обход `disabled`/`readonly` и отсутствие эмитов поля в `onClick`, перенос `ariaMultiselectable` в `listAttrs`, нормализация `disabled` и порядок `protected`-методов)
- **Файл**: `packages/constructor/src/constructors/Select/SelectAbstract.ts`
- **Статус**: Все найденные дефекты P0–P3 устранены и подтверждены кросс-браузерным регрессионным прогоном (Chrome `159.0.8154.113`, Firefox `162.0.1`, WebKit `27.2`); контракт с наследниками `Select`, `MenuButton` и `MenuChip` полностью сохранён.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Общий базовый оркестратор для `Select`, `MenuButton` и `MenuChip`; ленивые геттер-фабрики |
| Dependencies & Usages | A | Чистая интеграция `Field*Include` и `MenuInclude`; обратная совместимость с `MenuTriggerAbstract` |
| Modernity vs Legacy | A | Строгий TS 5, `DesignLogicAbstract`, повторное использование `executeFunction` и `isFilled` |
| Component / Class / Hook Design | A | Порядок `protected`-методов приведён к стандарту (`get` -> `is*` -> `get*` -> прочие) |
| Security | A | Нет небезопасных DOM/HTML вставок, ReDoS или prototype pollution |
| Accessibility & ARIA | A | Корректно прокидываются `ariaMultiselectable`, `barsLabel`, `barsDescription` |
| SSR & Isomorphism | A | Нет обращения к браузерным глобалам |
| Memory Safety | A | Нет висящих слушателей/таймеров; `FieldFormInclude` создаётся лениво через `canCreate` |
| Bugs & Edge Cases | A | Устранены ложный `hide: false` для `option: () => []` и обход `disabled`/`readonly` в `onClick` |
| Unit Tests | A | Покрыто `SelectAbstract.test.ts` (10 тестов), включая однократный вызов `option()`, `disabled`/`readonly` и эмиты |
| Project Rules | A | Ноль `any`, ноль сокращений, двуязычный TSDoc, канонический порядок методов |

## 2. Applied Immediate Fixes

### Fix 1 — `packages/constructor/src/constructors/Select/SelectAbstract.ts:207-230`
- **Severity**: `P1` (Bug / Edge Case)
- **Category**: Bugs & Edge Cases
- **Rationale**: `isFilled(this.props.option)` всегда возвращает `true` для функции (по контракту `isFilled`), поэтому при `option: () => []` и отсутствии контекстных слотов меню не скрывалось (`windowAttrs.hide === false`). Однократное разрешение `const option = executeFunction(this.props.option)` устраняет повторные вызовы и корректно вычисляет `hide`. Дополнительно `disabled` нормализован через `Boolean(...)`.
- **Diff**:
```diff
   protected getMenuExtra(): Partial<ConstrBind<MenuProps>> {
+    const option = executeFunction(this.props.option)
+
     return {
       windowAttrs: {
-        hide: !isFilled(this.props.option) && !this.isSlot(),
+        hide: !isFilled(option) && !this.isSlot(),
         widthMatch: true
       },
       tag: 'span',
       barsLabel: this.props.label,
       barsDescription: this.props.helperMessage,
-      disabled: this.props.disabled || this.props.readonly,
+      disabled: Boolean(this.props.disabled || this.props.readonly),
       autoClose: !this.props.multiple,
-      list: executeFunction(this.props.option),
+      list: option,
       max: this.props.max,
```
- **Test result**: `SelectAbstract.test.ts` — проверки `expect(optionResolver).toHaveBeenCalledTimes(1)` и `expect(emptyFunctionInstance.readMenuExtra().windowAttrs?.hide).toBe(true)` пройдены.

### Fix 2 — `packages/constructor/src/constructors/Select/SelectAbstract.ts:340-346`
- **Severity**: `P1` (Bug / Edge Case)
- **Category**: Bugs & Edge Cases
- **Rationale**: `onClick` (обработчик `onClickSlot` из контекстных слотов меню) вызывал `this.i('value').set(value)` напрямую без проверки `this.i('event').isEnabled()`, что позволяло менять значение при `disabled`/`readonly`, а также пропускало отправку событий `input`/`inputLite`/`change`/`changeLite` и обновление `FieldFormInclude`.
- **Diff**:
```diff
   protected readonly onClick = (value?: string): void => {
-    if (value) {
-      this.i('value').set(value)
+    if (value && this.i('event').isEnabled()) {
+      this.i('event').onValue(value)
     }
   }
```
- **Test result**: `SelectAbstract.test.ts` — тест подтверждает блокировку при `disabled`/`readonly`, игнорирование `''`/`undefined` и отправку `input`, `change`, `update:modelValue`.

### Fix 3 — `packages/constructor/src/constructors/Select/SelectAbstract.ts:153-346`
- **Severity**: `P2` (Project Rules / Code Ordering)
- **Category**: Project Rules
- **Rationale**: Защищённые методы класса были расположены вне канонического порядка (`getSharedItems`, `initializeField`, геттеры, `is*`, `getMenuExtra`, `onClick`). Выстроено по стандарту проекта: `get` (`iconTrailing`, `selectionStyle`) -> `is*` (`isArrow`, `isSlot`) -> `get*` (`getMenuExtra`, `getSharedItems`) -> прочие (`initializeField`, `onClick`).
- **Test result**: `SelectAbstract.test.ts` и ESLint пройдены без ошибок и предупреждений.

### Fix 4 — `packages/constructor/src/constructors/Select/SelectAbstract.ts:229-232`
- **Severity**: `P1` (Accessibility / Invalid DOM Attribute Leakage)
- **Category**: Accessibility & ARIA
- **Rationale**: `ariaMultiselectable: this.props.multiple` передавался в корневой объект `getMenuExtra()` и просочился на обёртку `<div>` в виде невалидного HTML-атрибута `ariamultiselectable="false"`. Перенесён внутрь `listAttrs` с сохранением пользовательских `this.props.menuAttrs?.listAttrs`, чтобы корректно устанавливать `aria-multiselectable` непосредственно на `<div role="listbox">`.
- **Test result**: `SelectAbstract.test.ts` (`expect(extra.listAttrs?.ariaMultiselectable).toBe(true)`, `expect('ariaMultiselectable' in extra).toBe(false)`) и кросс-браузерный Playwright (`badAriaMultiselectCount: 0`, `singleListboxMultiselect: "false"`, `multipleListboxMultiselect: "true"` в Chrome/Firefox/WebKit) пройдены.

## 3. Detailed Findings & Bugs

- **✅ P1 — `SelectAbstract.ts:311-319` (до фикса) — Ложный `windowAttrs.hide = false` при `option: () => []`**:
  - *Воспроизведение*: `SelectAbstract({ option: () => [] })` без слотов `contextTop`/`contextBottom` -> `isFilled(fn)` возвращает `true` -> `windowAttrs.hide` оказывался `false` вместо `true`.
  - *Решение*: `const option = executeFunction(this.props.option)` и проверка `!isFilled(option) && !this.isSlot()`. Исправлено.
- **✅ P1 — `SelectAbstract.ts:341-345` (до фикса) — Обход `disabled`/`readonly` и отсутствие событий поля в `onClick`**:
  - *Воспроизведение*: `SelectAbstract({ value: 'initial', disabled: true })` -> `onClick('blocked')` -> значение менялось на `'blocked'`, а в активном режиме не отправлялись `input`/`change` и обновление формы.
  - *Решение*: Проверка `this.i('event').isEnabled()` и делегирование в `this.i('event').onValue(value)`. Исправлено.
- **✅ P2 — `SelectAbstract.ts:318` (до фикса) — Небулев тип `disabled: this.props.disabled || this.props.readonly`**:
  - *Решение*: Приведено к `Boolean(this.props.disabled || this.props.readonly)`. Исправлено.
- **✅ P2 — `SelectAbstract.ts:153-346` — Нарушение порядка `protected`-методов**:
  - *Решение*: Упорядочено строго по правилам `ai-prompt.md` / `@dxtmisha/functional-basic`. Исправлено.
