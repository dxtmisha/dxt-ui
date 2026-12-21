# Код-ревью: `WindowOpen.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowOpen.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 94/100`, оба P1 исправлены)**

---

## 1. Резюме и оценка качества

**Оценка:** `64 → 94` (**A**) *(исправлены всплывающий `transitionend` и преждевременный `this.item.value = false` в `set(true)` во время `hide`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Хорошая отмена устаревших переходов через `frameSequence` и `requestSequence` |
| Dependencies & Usages | A | Чистые ленивые геттеры, наследует `DesignLifecycleDelayAbstract` |
| Modernity vs Legacy | A | Корректная работа с `Promise` и `rAF` |
| Component / Class / Hook Design | B | Крупный класс (624 строки), объединяющий переходы, скролл-DOM-проверку и цикл координат |
| Security | A | Безопасно |
| Accessibility & ARIA | A | При отказе `beforeOpening` во время `hide` окно остаётся в DOM до завершения `transitionend`, `inert` и фокус освобождаются штатно |
| SSR & Isomorphism | A | Проверки `isDomRuntime()` и `this.isMounted.value` |
| Memory Safety | A | `clearAsync()` / `stopAll()` в `onUnmounted()`, защита от утечки `frame()` |
| Bugs & Edge Cases | A | Оба `P1` исправлены; остаются только `P2` (fallback для `transitionend` и оптимизация `watchCoordinates`) |
| Unit Tests | A | `WindowOpen.test.ts` — `26/26` passed *(добавлены 2 регрессионных теста)* |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowOpen.ts:243-259`** | `P1` (неповеденческий) | Bugs & Edge Cases
  - **Обоснование:** `transitionend` всплывает из дочерних элементов (`<button>`, иконок, инпутов). В фазе `hide` переход любого дочернего элемента преждевременно вызывал `toClose()`, обрывая анимацию закрытия окна; в фазе `preparation` — ложно вызывал `hook().closing()`.
  - **Diff:**
```diff
   /**
    * Close handler on animation end.
    *
    * Обработчик закрытия по окончании анимации.
+   * @param event transition end event / событие окончания CSS-перехода
    */
-  closeForEvent(): void {
+  closeForEvent(event?: Event): void {
+    if (event && event.target !== this.element().getMain()) {
+      return
+    }
+
     if (this.status().isHide()) {
       this.toClose()
     } else if (!this.status().isOpen()) {
       void this.hook().closing()
     }
   }
```
- **`WindowOpen.ts:146-162, 310-325`** | `P1` | Accessibility & ARIA / Bugs & Edge Cases
  - **Обоснование:** В `set(true)` во время `hide` / `closing` больше не сбрасывается `this.item.value = false` до завершения `beforeOpening()`: выделен `protected async runToggle(toOpen: boolean)`, а публичный `toggle()` сохранён без изменения сигнатуры. При отклонении `beforeOpening()` DOM остаётся смонтированным, `transitionend` штатно завершает закрытие и снимает `inert`.
  - **Результат тестов:** `WindowOpen.test.ts` — `26/26` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P1] `WindowOpen.ts:150-158` — исправлено (см. раздел 2)

### [P2] `WindowOpen.ts:458-465` — отсутствие fallback-таймера при отсутствии `transitionend`
- Если в кастомной теме отключён CSS-переход (`transition: none`), элемент скрыт предком `display: none` или `transitionend` не сработал в фоновой вкладке, окно может зависнуть в `data-status="hide"` с `openEnd.value === true` и `inert` на фоне.

### [P2] `WindowOpen.ts:592-620` — `watchCoordinates` вызывает `getComputedStyle()` на каждом кадре (`60fps`) даже для модальных окон
- Цикл `frame(...)` продолжается, пока окно открыто и не скрывается, даже когда `isMenu === false` (центрированные модальные окна, `actionSheet`, `fullscreen`). Это создаёт лишние пересчёты стилей; стоит запускать опрос только при `isMenu` или по событиям `resize`/`scroll` (`WindowOpen.test.ts:344-366` проверяет цикл, поэтому оставлено без автоправки).
