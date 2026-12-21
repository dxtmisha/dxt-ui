# Код-ревью: `WindowHidden.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowHidden.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 94/100`, P1 исправлен по подтверждению разработчика)**

---

## 1. Резюме и оценка качества

**Оценка:** `76 → 94` (**A**) *(P1 с `isInput(document.activeElement)` исправлен)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Хороший подсчёт ссылок через `WeakMap` для вложенных окон (`/* #__PURE__ */ new WeakMap()`) |
| Dependencies & Usages | A | Использует `AriaStaticInclude.hidden()`, `TeleportInclude`, `isInput` |
| Modernity vs Legacy | A | `WeakMap`, `DesignLifecycleAbstract`, `inert` |
| Component / Class / Hook Design | B | Учёт `isMenu` и `staticMode` |
| Security | A | Безопасно |
| Accessibility & ARIA | A | Модальные окна с `<input>` внутри теперь корректно ставят `inert` и `aria-hidden="true"` на фон |
| SSR & Isomorphism | A | Вызовы DOM защищены `isDomRuntime()` и `onMounted` |
| Memory Safety | A | `WeakMap`, полная очистка `blockedElements` и `stopWatch()` в `onUnmounted()` |
| Bugs & Edge Cases | A | `isInput` пропускает только внешние поля ввода; ограничение общего `#teleports` отмечено как `P2` |
| Unit Tests | A | `WindowHidden.test.ts` — `6/6` passed *(добавлен кейс `<input>` внутри/вне модального окна)* |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок, `/* #__PURE__ */` на месте |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowHidden.ts:144-160`** | `P1` | Accessibility & ARIA
  - **Обоснование:** При фокусе на `<input>`/`<textarea>`/`<select>`/`[contenteditable]` внутри самого модального окна (после `tabIndex().goTo()`) `toHidden()` возвращался раньше времени, оставляя фон интерактивным.
  - **Diff:**
```diff
+    if (!isDomRuntime()) {
+      return
+    }
+
+    const activeElement = document.activeElement
+
     if (
       this.hidden
       || !this.props.autoTabIndex
-      || !isDomRuntime()
-      || isInput(document.activeElement)
+      || (
+        isInput(activeElement)
+        && !activeElement.closest(`.${this.classes().getId()}`)
+      )
     ) {
       return
     }
```
  - **Результат тестов:** `WindowHidden.test.ts` — `6/6` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P1] `WindowHidden.ts:149` — исправлено (см. раздел 2)

### [P2] `WindowHidden.ts:132-137, 167` — общий контейнер `#teleports` при SSR-телепортации
- При использовании общего SSR-таргета `#teleports` `this.teleport().isTeleportElement(element)` пропускает весь `#teleports`, поэтому соседние немодальные телепортированные элементы и нижние окна внутри `#teleports` не получают `aria-hidden="true"`.
