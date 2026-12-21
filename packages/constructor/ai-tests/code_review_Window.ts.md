# Код-ревью: `Window.ts`

- **Файл:** `packages/constructor/src/constructors/Window/Window.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 97/100`, 2 P1 исправлены по подтверждению разработчика)**

---

## 1. Резюме и оценка качества

**Оценка:** `76 → 97` (**A**) *(оба `P1` по ARIA и реактивному `staticMode` исправлены)*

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
| Bugs & Edge Cases | A | Оба `P1` исправлены и покрыты юнит-тестами |
| Unit Tests | A | `Window.unit.test.ts` — `21/21`, `Window.ssr.test.ts` — `5/5`, `Window.test.ts` — `13/13` |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок, нет прокси-геттеров и пустых заглушек |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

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
  - **Результат тестов:** `Window.unit.test.ts` — `21/21`, `Window.ssr.test.ts` — `5/5`, `Window.test.ts` — `13/13` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P1] `Window.ts:360-371` — исправлены оба замечания (см. раздел 2)
- Требуется пересборка `packages/constructor` для повторного прогона `TC-A11Y-001` в браузере.

### [P3] `Window.ts:395-420` — повторное создание `slotData` и `binds` на каждый доступ
- Геттер `slotData` создаёт новые объекты при каждом рендере `control`, `title`, `footer`, `default` в `WindowDesign.tsx`. Для типового числа слотов влияние минимально, но при желании можно мемоизировать в рамках цикла рендера.

### [P3] `Window.ts:149, 203` — прямое обращение `this.i('open').item` в `parameters`
- Допустимо, поскольку `this.i('model')` вызывается в конструкторе (`Window.ts:344`), а `Window.unit.test.ts:418-419` явно фиксирует создание `model` и `open` при setup.
