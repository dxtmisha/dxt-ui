# Код-ревью: `WindowClassesData.ts`

- **Файл:** `packages/constructor/src/constructors/Window/WindowClassesData.ts`
- **Пакет:** `@dxtmisha/constructor`
- **Дата:** 2026-12-22
- **Статус:** **PASS (`A — 100/100`)**

**Регресс 2026-12-23:** добавлен `findControls()` с проверкой `isDomRuntime()`. Новых замечаний нет.

---

## 1. Резюме и оценка качества

**Оценка:** `98 → 100` (**A**) после `P2`-исправления.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Изолированная работа с BEM-классами, селекторами и уникальными ID |
| Dependencies & Usages | A | Минимальные зависимости (`domQuerySelector`, `getElementId`, `DesignName`) |
| Modernity vs Legacy | A | Чистый TS; глобальный `window__control` сохранён для обратной совместимости |
| Component / Class / Hook Design | A | Единый источник селектора контроля после P2-правки |
| Security | A | Селекторы формируются только из внутренних имён классов/ID |
| Accessibility & ARIA | N/A | Утилитарный класс имён и селекторов |
| SSR & Isomorphism | A | `getElementId()` детерминирован в рамках `ServerStorage` (`Window.ssr.test.ts:91-97`) |
| Memory Safety | A | Нет слушателей, таймеров и кэшей |
| Bugs & Edge Cases | A | Корректные guard-ы для `undefined` |
| Unit Tests | A | `WindowClassesData.test.ts` — `14/14` passed |
| Project Rules | A | `eslint` и `vue-tsc` без ошибок |

---

## 2. Применённые исправления (`P2` и неповеденческие `P1`)

- **`WindowClassesData.ts:171`** | `P2` | Дедупликация
  - **Обоснование:** `findControl()` дублировал шаблон селектора из `getSelectorControl()`.
  - **Diff:**
```diff
   findControl(): HTMLElement | undefined {
-    return domQuerySelector<HTMLElement>(`.${this.list.control}.${this.id}`)
+    return domQuerySelector<HTMLElement>(this.getSelectorControl())
   }
```
  - **Результат тестов:** `WindowClassesData.test.ts` — `14/14` passed.

---

## 3. Детальные находки и баги (`P0`–`P3`)

### [P3] `WindowClassesData.ts:53` — неиспользуемый внутри репозитория глобальный класс `window__control`
- `controlId` включает `` `${className}__control window__control ${id}` ``. В `packages/constructor/src` и `packages/d1/src` обращений к `.window__control` не найдено; оставлено без удаления, чтобы не нарушать возможные внешние селекторы.
