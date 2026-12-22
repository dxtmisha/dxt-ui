# Код-ревью: `WindowOrigin.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowOrigin.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 100/100`, `P3`-дублирование устранено)**

---

## 1. Резюме и оценка качества

**Оценка:** `97 → 100` (**A**)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактный класс расчёта `transform-origin` |
| Dependencies & Usages | A | Только `import type` (`WindowClient`, `WindowElement`, `WindowPosition`), делегирует проверку меню в `WindowElement` |
| Modernity vs Legacy | A | Чистый TypeScript |
| Component / Class / Hook Design | A | Безопасные null-проверки, fallback на `props.adaptive === 'menu'` и `reset()` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Анимационный расчёт |
| SSR & Isomorphism | A | Через `WindowElement.isMenuType()` (`isDomRuntime()` защищает `getComputedStyle`) |
| Memory Safety | A | Нет подписок и DOM-ссылок |
| Bugs & Edge Cases | A | Замечаний нет |
| Unit Tests | A | `WindowOrigin.test.ts` — `6/6` passed *(добавлен кейс fallback `props.adaptive === 'menu'`)* |
| Project Rules | A | `eslint` и `vue-tsc --noEmit` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowOrigin.ts:65`** | `P2`/`P3` (дедупликация) | Architecture & Modularity
  - **Обоснование:** Заменено прямое чтение `this.element().getTypeBody().includes('--MENU--')` на `this.element().isMenuType()`, что также обеспечило fallback на `props.adaptive === 'menu'` при пустом `--sys-type-body` без изменения сигнатуры конструктора `WindowOrigin`.
  - **Diff:**
```diff
-    } else if (
-      this.element()
-        .getTypeBody()
-        .includes('--MENU--')
-    ) {
+    } else if (this.element().isMenuType()) {
```
  - **Результат тестов:** `WindowOrigin.test.ts` — `6/6` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P3] `WindowOrigin.ts:65` — дублирование проверки `--MENU--`
- **Исправлено:** Делегировано в `WindowElement.isMenuType()`.
