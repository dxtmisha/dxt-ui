# Код-ревью: `WindowStatic.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowStatic.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 100/100`, `P3`-дублирование устранено)**

---

## 1. Резюме и оценка качества

**Оценка:** `98 → 100` (**A**)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистое отслеживание `--STATIC--` по `resize` через `DesignLifecycleAbstract` |
| Dependencies & Usages | A | `EventItem`, `setRef`, `isDomRuntime` |
| Modernity vs Legacy | A | Чистый TypeScript |
| Component / Class / Hook Design | A | Идиоматичные `start()`, `stop()`, `static is()`, `isStatic()` через `WindowElement.isStaticType()` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Режим отображения |
| SSR & Isomorphism | A | Проверки `isDomRuntime()` и `onMounted` |
| Memory Safety | A | `this.stopAll()` в `onUnmounted()`, `stopAnimationFrame()` и `stopEventAll()` в `stop()` |
| Bugs & Edge Cases | A | Без замечаний; поддерживается fallback `props.adaptive === 'static'` при пустом CSS-токене |
| Unit Tests | A | `WindowStatic.test.ts` — `6/6` passed *(добавлен кейс fallback `props.adaptive === 'static'` и приоритета CSS-токена)* |
| Project Rules | A | `eslint` и `vue-tsc --noEmit` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowStatic.ts:112-114`** | `P2`/`P3` (дедупликация) | Architecture & Modularity
  - **Обоснование:** `isStatic()` переведён на `this.element().isStaticType()`, устраняя прямое чтение `--STATIC--` из `getTypeBody()` и добавляя fallback на `props.adaptive === 'static'` при пустом `--sys-type-body`.
  - **Diff:**
```diff
   protected isStatic(): boolean {
-    return this.element()
-      .getTypeBody()
-      .includes('--STATIC--')
+    return this.element().isStaticType()
   }
```
  - **Результат тестов:** `WindowStatic.test.ts` — `6/6` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [Resolved P3] `WindowStatic.ts:112-114` — дублирование проверки `__WINDOW_TYPE_BODY_NAME`
- **Исправлено:** Делегировано в `WindowElement.isStaticType()`.
