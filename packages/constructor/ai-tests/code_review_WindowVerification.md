# Код-ревью: `WindowVerification.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowVerification.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 94/100`, 1 неповеденческий P1 исправлен)**

---

## 1. Резюме и оценка качества

**Оценка:** `82 → 94` (**A**) *(исправлен мёртвый селектор `[data-window-open="open"]` в `isNotBlockChildren()`)*

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Защита от циклов `Set<HTMLElement>` в `isChildren()`, `DesignLifecycleDelayAbstract` |
| Dependencies & Usages | A | Чистые геттеры, `isDomRuntime` |
| Modernity vs Legacy | A | `Set`, `closest`, `dataset` |
| Component / Class / Hook Design | B | Чёткое дерево проверок в `update()`, однако дублирует `isMenu()` |
| Security | A | Безопасно |
| Accessibility & ARIA | N/A | Логика закрытия/открытия |
| SSR & Isomorphism | A | Проверки `isDomRuntime()` и `isMounted` |
| Memory Safety | A | `clearTimers()` и сброс DOM-ссылок `target`/`focus` в `onUnmounted()` |
| Bugs & Edge Cases | A | Мёртвый селектор `[data-window-open="open"]` заменён на `[data-status="open"], [data-status="flash"]` |
| Unit Tests | A | `WindowVerification.test.ts` — `11/11` passed *(расширен регрессионной проверкой)* |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowVerification.ts:310-311`** | `P1` (неповеденческий) | Bugs & Edge Cases
  - **Обоснование:** Атрибут `data-window-open="open"` нигде в репозитории не устанавливается (`WindowStatus.ts:76` задаёт `data-status="open"` / `"flash"`). Из-за этого клик по фону родительского модала закрывал его даже при открытом `embedded`-дочернем окне внутри тела.
  - **Diff:**
```diff
     return !body?.querySelector(`.${this.classes().list.blockChildren}`)
-      && !body?.querySelector('[data-window-open="open"]')
+      && !body?.querySelector('[data-status="open"], [data-status="flash"]')
```
  - **Результат тестов:** `WindowVerification.test.ts` — `11/11` passed (добавлены проверки `[data-status="open"]` и `[data-status="flash"]`).

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P2] `WindowVerification.ts:279-289` — дублирование проверки `__WINDOW_TYPE_BODY_NAME` без fallback на `props.adaptive === 'menu'`
- См. также `WindowOpen.ts:412`, `WindowOrigin.ts:74`, `WindowStatic.ts:113`.

### [P3] `WindowVerification.ts:357-359` — `isTargetInBody()` через `closest('body')`
- Не работает внутри Shadow DOM (для текущего light DOM приложения безопасно).
