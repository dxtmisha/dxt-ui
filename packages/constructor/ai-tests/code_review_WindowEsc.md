# Код-ревью: `WindowEsc.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowEsc.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 96/100`, все `P1` и динамический `active` исправлены)**

---

## 1. Резюме и оценка качества

**Оценка:** `76 → 96` (**A**) *(исправлены `this.stop()` при `this.on`, исключение `embedded` в `is()`, участие `closeOnEsc: false` / `persistent: true` в `activeEscStack` и проверка `active` в `listener`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Любое открытое не-`embedded` окно регистрируется в LIFO-стеке `activeEscStack`; IME `event.isComposing` учтён |
| Dependencies & Usages | A | Проверено также во всех тестах `MotionTransform` (`11/11`, `81/81` passed) |
| Modernity vs Legacy | B | Устаревший fallback `event.keyCode === 27` |
| Component / Class / Hook Design | A | Проверка `executeFunction(unref(this.active))` перенесена в `listener`, что поддерживает динамическое изменение `closeOnEsc` без перезапуска подписки |
| Security | A | Безопасно |
| Accessibility & ARIA | A | `Escape` не проваливается в открывающего родителя под защищённым дочерним окном и сохраняет LIFO при отклонённом `beforeClosing` |
| SSR & Isomorphism | A | Мутация `activeEscStack` только внутри `isDomRuntime()` с очисткой в `stop()` / `onUnmounted()` |
| Memory Safety | A | `stopEventAll()` и удаление из стека в `stop()` / `onUnmounted()` |
| Bugs & Edge Cases | A | Защита `Parent (closeOnEsc: true) -> Child (closeOnEsc: false / persistent)` и отключение для витрины (`embedded`) покрыты тестами |
| Unit Tests | A | `WindowEsc.test.ts` — `9/9` passed *(добавлены тесты защиты родителя и `WindowEsc.is`)* |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **2026-12-23, `listener()`** | `P1` | Accessibility & ARIA
  - **Обоснование:** проверка `active` перенесена выше `preventDefault()` / `stopImmediatePropagation()`. Раньше неактивное окно гасило `Escape`, и список `D1Select` его не получал. Описание ниже о проверке после `stopPropagation()` этим заменено.
  - **Результат тестов:** `WindowEsc.test.ts` проходит, включая новый кейс о передаче события следующим слушателям.

- **`WindowEsc.ts:168-174`** | `P1` | Accessibility & ARIA / Bugs & Edge Cases
  - **Обоснование:** `this.stop()` вызывается только для прямого закрытия `this.open.value = false`; при `this.on` остановку выполняет `watch(this.open)` после фактического закрытия, поэтому отклонённый `beforeClosing()` не отключает `Escape`.
- **`WindowEsc.ts:31-35, 61-71, 159-167` + `Window.ts:147`** | `P1` (подтверждено разработчиком) | Bugs & Edge Cases
  - **Обоснование:** (1) В `static is(props)` добавлено `!props?.embedded`, чтобы режим витрины (`embedded`) никогда не закрывался по `Escape`. (2) `watch(this.open)` теперь вызывает `this.start()` для любого открытого не-`embedded` окна независимо от `this.active`, а `executeFunction(unref(this.active))` проверяется в `listener()` после `preventDefault()` / `stopPropagation()`. Это гарантирует, что `closeOnEsc: false` / `persistent: true` остаётся на вершине `activeEscStack` и не пропускает `Escape` к родителю, а также автоматически решает прежний `P2` с динамическим переключением `closeOnEsc`.
  - **Результат тестов:** `WindowEsc.test.ts` — `9/9`, `Window.test.ts` — `15/15`, `Window.unit.test.ts` — `21/21`, `MotionTransform` — `81/81` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P1 & P2]
- `WindowEsc.ts:168-174` (`beforeClosing` + `Escape`) — исправлено и подтверждено в браузере (`TC-INT-006`).
- `Window.ts:147` + `WindowEsc.ts:31-35, 61-71, 159-167` (`Protected Child` + `Escape` + `embedded` витрина + динамический `active`) — исправлено, покрыто Vitest (`9/9` + `15/15`) и подтверждено в браузере после пересборки (`TC-INT-008`: `Protected Child`, `Persistent Child` и динамическое переключение `closeOnEsc`).

### [P3] `WindowEsc.ts:141` — устаревший `event.keyCode === 27`
- Безопасный fallback, можно убрать при следующем рефакторинге.
