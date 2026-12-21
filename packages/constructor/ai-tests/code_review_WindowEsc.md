# Код-ревью: `WindowEsc.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowEsc.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 94/100`, P1 исправлен по подтверждению разработчика)**

---

## 1. Резюме и оценка качества

**Оценка:** `76 → 94` (**A**) *(P1 с преждевременным `this.stop()` исправлен)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Реализует LIFO-стек вложенных окон и защиту IME `event.isComposing` |
| Dependencies & Usages | A | Переиспользуется также в `MotionTransform` |
| Modernity vs Legacy | B | Устаревший fallback `event.keyCode === 27` |
| Component / Class / Hook Design | B | Не отслеживает динамическое изменение `active` |
| Security | A | Безопасно |
| Accessibility & ARIA | A | `Escape` остаётся активным и сохраняет LIFO при отклонённом `beforeClosing` |
| SSR & Isomorphism | A | Мутация `activeEscStack` только внутри `isDomRuntime()` с очисткой в `stop()` / `onUnmounted()` |
| Memory Safety | A | `stopEventAll()` и удаление из стека в `stop()` / `onUnmounted()` |
| Bugs & Edge Cases | A | Исправлен `this.stop()` при `this.on`; остаётся только динамическое наблюдение `this.active` (`P2`) |
| Unit Tests | A | `WindowEsc.test.ts` — `7/7` passed *(добавлен тест отклонённого закрытия и LIFO)* |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowEsc.ts:160-166`** | `P1` | Accessibility & ARIA / Bugs & Edge Cases
  - **Обоснование:** При наличии callback `this.on` (`close()`) `this.stop()` вызывался синхронно даже при отклонённом `beforeClosing()`, навсегда отключая `Escape` на открытом окне и ломая LIFO-стек. Теперь `this.stop()` вызывается только для прямого закрытия `this.open.value = false`; при `this.on` остановку выполняет `watch(this.open)` после фактического закрытия.
  - **Diff:**
```diff
       if (this.on) {
         this.on()
       } else {
         this.open.value = false
+        this.stop()
       }
-
-      this.stop()
```
  - **Результат тестов:** `WindowEsc.test.ts` — `7/7` passed; `MotionTransform` — `11/11` файлов passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P1] `WindowEsc.ts:160-166` — исправлено (см. раздел 2)
- Влияние и воспроизведение (`TC-INT-006`) устранены; требуется пересборка `packages/constructor` для повторного прогона в браузере.

### [P2] `WindowEsc.ts:56-68` — `watch(this.open)` не отслеживает изменение `this.active`
- При динамическом переключении `closeOnEsc` (`true ↔ false`) у уже открытого окна слушатель `Escape` не снимается / не подключается до следующего изменения `open`.

### [P3] `WindowEsc.ts:137` — устаревший `event.keyCode === 27`
- Безопасный fallback, можно убрать при следующем рефакторинге.
