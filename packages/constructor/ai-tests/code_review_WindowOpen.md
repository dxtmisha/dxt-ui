# Код-ревью: `WindowOpen.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowOpen.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 96/100`, все `P1` и `P2`-дедупликация `checkMenuType` исправлены)**

---

## 1. Резюме и оценка качества

**Оценка:** `64 → 96` (**A**) *(исправлены всплывающий `transitionend`, пропуск `transitionend` с `.d1-window__body` в режиме `adaptive="menu"`, преждевременный `this.item.value = false` в `set(true)` во время `hide` и дублирование `checkMenuType`)*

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
| Bugs & Edge Cases | A | Все обнаруженные `P1` исправлены; остаются только `P2` (fallback для `transitionend` и оптимизация `watchCoordinates`) |
| Unit Tests | A | `WindowOpen.test.ts` — `26/26` passed *(проверяет `mainElement`, `bodyElement` и отсев всплытия от потомков)* |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowOpen.ts:249-266`** | `P1` (регрессия из `adaptive="menu"`, неповеденческий) | Bugs & Edge Cases
  - **Обоснование:** Первоначальная проверка `event.target !== this.element().getMain()` отсекала всплывающие события дочерних узлов, но заодно отбросила `transitionend` с `.d1-window__body`. В режиме `adaptive="menu"` (`background-opacity: 0` и на открытии, и на скрытии) у главного элемента фон не меняется, поэтому `transitionend` испускает только `__body` при переходе `opacity: 1 -> 0`. Из-за этого меню застревало в `data-status="hide"` (ломая `TC-INT-008` `Escape` LIFO, `TC-INT-009` повторный клик и вызывая ложный `WindowFlash.isClose()` на следующих окнах). Исправлено на допуск `getMain()` или `getBody()`.
  - **Diff:**
```diff
   closeForEvent(event?: Event): void {
-    if (event && event.target !== this.element().getMain()) {
+    const target = event?.target
+    const element = this.element()
+
+    if (
+      event
+      && target !== element.getMain()
+      && target !== element.getBody()
+    ) {
       return
     }
```
  - **Результат тестов:** `WindowOpen.test.ts` — `26/26` passed (`eslint` `0`, `vue-tsc --noEmit` `0`), пересобрано и подтверждено в браузере (`TC-INT-008` LIFO `4→3→2→1→0` и `TC-INT-009` повторное закрытие `Menu A`/`Menu B` без утечек `data-status="hide"`).
- **`WindowOpen.ts:395, 597`** | `P2` (дедупликация) | Architecture & Modularity
  - **Обоснование:** Удалена локальная обёртка `checkMenuType()`, дублировавшая чтение `--sys-type-body` и fallback на `props.adaptive === 'menu'`. Вызовы в `watchPosition()` и `watchCoordinates()` переведены напрямую на `this.element().isMenuType(element)`.
  - **Результат тестов:** `WindowOpen.test.ts` — `26/26` passed.
- **`WindowOpen.ts:146-162, 310-325`** | `P1` | Accessibility & ARIA / Bugs & Edge Cases
  - **Обоснование:** В `set(true)` во время `hide` / `closing` больше не сбрасывается `this.item.value = false` до завершения `beforeOpening()`: выделен `protected async runToggle(toOpen: boolean)`, а публичный `toggle()` сохранён без изменения сигнатуры. При отклонении `beforeOpening()` DOM остаётся смонтированным, `transitionend` штатно завершает закрытие и снимает `inert`.
  - **Результат тестов:** `WindowOpen.test.ts` — `26/26` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P1] `WindowOpen.ts:150-158` — исправлено (см. раздел 2)

### [P2] `WindowOpen.ts:443-450` — отсутствие fallback-таймера при отсутствии `transitionend`
- Если в кастомной теме отключён CSS-переход (`transition: none`), элемент скрыт предком `display: none` или `transitionend` не сработал в фоновой вкладке, окно может зависнуть в `data-status="hide"` с `openEnd.value === true` и `inert` на фоне.

### [P2] `WindowOpen.ts:577-610` — `watchCoordinates` вызывает `getComputedStyle()` на каждом кадре (`60fps`) даже для модальных окон
- Цикл `frame(...)` продолжается, пока окно открыто и не скрывается, даже когда `isMenu === false` (центрированные модальные окна, `actionSheet`, `fullscreen`). Это создаёт лишние пересчёты стилей; стоит запускать опрос только при `isMenu` или по событиям `resize`/`scroll` (`WindowOpen.test.ts:344-366` проверяет цикл, поэтому оставлено без автоправки).

## Повторный регресс 2026-12-23

Исправлено: повторное открытие во время закрытия; запасной таймер `1000ms` без `transitionend` (проверено в Chrome с `transition: none`). Замечание про кадры: разработчик считает пересчёт на каждом кадре нормой.

- **[P3]** Если переход закрытия длится дольше `1000ms`, `transitionend` придёт после запасного закрытия и `closeForEvent()` вызовет хук `closing` второй раз (по коду, не воспроизводилось).
