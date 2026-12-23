# Код-ревью: `WindowEvent.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowEvent.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 97/100`, поведение `embedded` подтверждено как витрина и отражено в JSDoc)**

---

## 1. Резюме и оценка качества

**Оценка:** `68 → 97` (**A**) *(исправлены `onTransition`, `Tab` через `rAF`, сброс `WindowFlash.setControl()`, `P2` в `onGlobal` и уточнён JSDoc `start()` для режима витрины `embedded`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Наследует `DesignLifecycleAbstract`, централизует `click`/`contextmenu`/`keydown`/`transitionend` |
| Dependencies & Usages | A | Все зависимости передаются ленивыми геттерами |
| Modernity vs Legacy | B | `event.keyCode` fallback; нет `KeyboardEvent` `ContextMenu`/`Shift+F10` |
| Component / Class / Hook Design | B | Учёт `event.isComposing` и `openOnArrowDown`; `onTransition` теперь передаёт `event` |
| Security | A | Безопасно |
| Accessibility & ARIA | A | `Tab` проверяет фактический `document.activeElement` на следующем кадре через `startAnimationFrame`; остаётся `P2` по клавиатурному открытию `contextmenu` |
| SSR & Isomorphism | A | Слушатели регистрируются только в `onMounted` |
| Memory Safety | A | `this.stopAll()` в `onUnmounted` |
| Bugs & Edge Cases | A | Исправлены `onTransition`, `Tab` и `finally`; пропуск `'global'` при `embedded: true` является намеренным контрактом витрины |
| Unit Tests | A | `WindowEvent.test.ts` — `9/9` passed *(добавлен тест `Tab` через `rAF`)* |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowEvent.ts:160-174`** | `P2` (JSDoc) | Project Rules
  - **Обоснование:** Уточнён JSDoc метода `start()`: указано, что `global` слушатель намеренно отключается в режиме витрины (`embedded`), так как встроенное окно не должно закрываться действиями пользователя (см. также JSDoc в `props.ts:108-112` и `wikiTechnical.ts:94-104`).
- **`WindowEvent.ts:265-270`** | `P2` | Dead Code & Boundary Hygiene
  - **Обоснование:** Удалена недостижимая проверка `|| this.isTab(event as KeyboardEvent)` внутри `onGlobal`: глобальный `EventItem` слушает только `['click', 'contextmenu']`, а клавиша `Tab` обрабатывается в `onKeydown`.
- **`WindowEvent.ts:137-148`** | `P1` | Accessibility & ARIA / Bugs & Edge Cases
  - **Обоснование:** При `Tab` с `#control` `keydown` срабатывает до перемещения фокуса. Проверка перенесена в `this.startAnimationFrame(...)` с передачей фактического `document.activeElement` (отменяется автоматически в `onUnmounted()` через `stopAll()`).
  - **Результат тестов:** `WindowEvent.test.ts` — `9/9` passed.
- **`WindowEvent.ts:272-279`** | `P1` | Bugs & Edge Cases
  - **Обоснование:** Добавлен `finally { this.flash().setControl() }` после `await this.verification().update(...)`, чтобы флаг переключения `WindowFlash.control` не залипал.
- **`WindowEvent.ts:145-151`** | `P1` (неповеденческий) | Bugs & Edge Cases
  - **Обоснование:** `onTransition` отбрасывал объект `event`, из-за чего `WindowOpen.closeForEvent` не мог отфильтровать всплывающие `transitionend` дочерних элементов.
  - **Diff:**
```diff
   /**
    * Event of animation end when closing the window.
    *
    * Событие окончания анимации при закрытии окна.
+   * @param event transition end event / событие окончания CSS-перехода
    */
-  readonly onTransition = (): void => this.open().closeForEvent()
+  readonly onTransition = (event?: Event): void => this.open().closeForEvent(event)
```
  - **Результат тестов:** `WindowEvent.test.ts` — `8/8` passed (тест обновлён для проверки проброса `event`).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved] Поведение `embedded: true` в `start()` (`WindowEvent.ts:168-174`)
- Разработчик подтвердил, что `embedded` является режимом витрины и не должен никак закрываться; отключение глобальных событий в `start()` зафиксировано в JSDoc (`WindowEvent.ts`, `props.ts`, `wikiTechnical.ts`).

### [P2] `WindowEvent.ts:109-114, 128-136` — отсутствие клавиатурного открытия при `contextmenu: true`
- В режиме `contextmenu: true` `onClick` не выполняется (`WindowEvent.ts:97`), поэтому `Enter` / `ArrowDown` ничего не делают; клавиши `ContextMenu` / `Shift+F10` не поддержаны (WCAG 2.1.1).

### [P3] `WindowEvent.ts:245-247, 265-266` — приведение `event.target as HTMLElement` без проверки `instanceof Element`
- При синтетических событиях на текстовом узле или `document` вызов `.closest()` в `WindowVerification` / `WindowFlash` выбросит `TypeError`. В обычных кликах браузера целью является `Element` (`HTMLElement`/`SVGElement`).

## Повторный регресс 2026-12-23

Исправлено: `Shift+F10` открывает контекстное окно у центра кнопки (проверено в Chrome); цель события проверяется через `instanceof Element`.
