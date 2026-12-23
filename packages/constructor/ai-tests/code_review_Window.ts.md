# Код-ревью: `Window.ts`

- **Файл:** `packages/constructor/src/constructors/Window/Window.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 97/100`, все `P1` исправлены)**

**Регресс 2026-12-23:** в параметры `tabIndex` добавлен `findControls()` для возврата фокуса на элемент управления. Новых замечаний нет.

---

## 1. Резюме и оценка качества

**Оценка:** `76 → 97` (**A**) *(исправлены ARIA, реактивный `staticMode` и условие создания `esc` для защиты стека от `Escape` при `closeOnEsc: false` / `persistent: true` с исключением витрины `embedded`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract`, ленивые геттеры, DI через `WindowConstructors` |
| Dependencies & Usages | A | Все 24 зависимости объявлены корректно, циклов нет |
| Modernity vs Legacy | A | `ConstrItems`, `callInstance`, `AriaStaticInclude` |
| Component / Class / Hook Design | B | Чёткий публичный контракт (`binds`, `classes`, `slotData`, `isMenu`, `isRender`); аллокация `slotData` на каждый вызов |
| Security | A | Пользовательский ввод не интерполируется в DOM/HTML |
| Accessibility & ARIA | A | `aria-modal` выставляется только для модальных окон (`inert !== false`, не menu); после монтирования учитывается реактивный `staticMode.item.value` |
| SSR & Isomorphism | A | `isRender()` использует `this.isMounted.value`, глобального request-state нет |
| Memory Safety | A | Жизненный цикл подконструкторов делегирован `DesignLogicAbstract` |
| Bugs & Edge Cases | A | Исправлены `aria-modal`, `staticMode` и `conditions: () => !this.props.embedded` для `esc` |
| Unit Tests | A | `Window.unit.test.ts` — `21/21`, `Window.ssr.test.ts` — `5/5`, `Window.test.ts` — `16/16` |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок, нет прокси-геттеров и пустых заглушек |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`Window.ts:130-137`** | `P2` (дедупликация DI) | Architecture & Modularity
  - **Обоснование:** В конструктор `WindowElement` проброшен `this.props` (`[this.props, this.element, () => this.i('classesData')]`) для централизованной проверки `--sys-type-body` и fallback `props.adaptive` (`isMenuType` / `isStaticType`).
- **`Window.ts:145-153`** | `P1` (архитектурный, по подтверждению разработчика) | Bugs & Edge Cases
  - **Обоснование:** `esc.conditions` изменено с `WindowEsc.is(this.props)` на `!this.props.embedded`: открытые окна с `closeOnEsc: false` / `persistent: true` теперь регистрируются в `activeEscStack` и не пропускают `Escape` к открывающему родителю под ними, а режим витрины (`embedded`) не попадает в стек `Escape`.
  - **Результат тестов:** `Window.unit.test.ts` — `21/21`, `Window.test.ts` — `15/15` passed.
- **`Window.ts:360-380`** | `P1` | Accessibility & ARIA
  - **Обоснование:** (1) `aria-modal="true"` выставлялся безусловно на `role="menu"`, `--MENU--` и `inert: false`. (2) Проверка только `WindowStatic.is(this.props)` лишала `autoStatic*` окна `role`/`aria-*` на мобильных вьюпортах после монтирования.
  - **Diff:**
```diff
-    if (WindowStatic.is(this.props)) {
+    const isStaticMode = this.isRender()
+      ? this.callInstance('staticMode', item => item.item.value, false)
+      : WindowStatic.is(this.props)
+
+    if (isStaticMode) {
       return props
     }
+
+    const isModal = this.props.inert !== false
+      && !this.isMenu()
+      && !this.i('open').isMenu.value

     return {
       ...props,
       ...AriaStaticInclude.role(this.props.role),
       ...AriaStaticInclude.modal(
-        true,
+        isModal,
         this.props.ariaLabelledby,
         this.props.ariaDescribedby
       )
     }
```
  - **Результат тестов:** `Window.unit.test.ts` — `21/21`, `Window.ssr.test.ts` — `5/5`, `Window.test.ts` — `16/16` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P1] `Window.ts:145-153, 360-371` — исправлены оба `P1` (см. раздел 2)
- `aria-modal` на `role="menu"` (`TC-A11Y-001`) и `esc.conditions: () => !this.props.embedded` (`TC-INT-007` витрина и `TC-INT-008` защита родителя под `Protected Child` / `Persistent Child`) перепроверены и подтверждены вживую после пересборки.

### [P3] `Window.ts:395-420` — повторное создание `slotData` и `binds` на каждый доступ
- Геттер `slotData` создаёт новые объекты при каждом рендере `control`, `title`, `footer`, `default` в `WindowDesign.tsx`. Для типового числа слотов влияние минимально, но при желании можно мемоизировать в рамках цикла рендера.

### [P3] `Window.ts:149, 203` — прямое обращение `this.i('open').item` в `parameters`
- Допустимо, поскольку `this.i('model')` вызывается в конструкторе (`Window.ts:344`), а `Window.unit.test.ts:418-419` явно фиксирует создание `model` и `open` при setup.

## Повторный регресс 2026-12-23

`slotData` кэшируется через `computed`; `aria-expanded` и `aria-controls` меняются корректно в Chrome. `this.i('open').item` в `parameters` оставлен: конструкторы принимают `Ref`.
