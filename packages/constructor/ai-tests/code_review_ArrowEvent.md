# Код-ревью: `ArrowEvent.ts`

## 1. Executive Summary & Quality Score

- **Файл:** `packages/constructor/src/constructors/Arrow/ArrowEvent.ts`
- **Оценка:** **A — 100/100** (initial: `88` → post-fix: `100`, после исправления `P1` с `{ passive: true, capture: true }` по подтверждению разработчика)
- **Статус:** **PASS (Fast Track)** — блокирующих дефектов `P0`/`P1` не осталось.
- **Проверенные тесты:** `ArrowEvent.test.ts` (8/8 ✅)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Наследует `DesignLifecycleAbstract`, объединяет `EventRef` и `EventItem`, коалесцирует кадры через `startAnimationFrame`. |
| Dependencies & Usages | A | Получает `elementTarget` и `position` через ленивые колбэки. |
| Modernity vs Legacy | A | `window` слушатели `scroll` / `resize` используют `{ passive: true, capture: true }`. |
| Component / Class / Hook Design | A | Дедупликация watcher при повторном `onMounted()`, полная очистка через `stopAll()`. |
| Security | A | Нет недоверенных вводов. |
| Accessibility & ARIA | N/A | Не рендерит DOM. |
| SSR & Isomorphism | A | Проверено тестом вне DOM runtime — `rAF` и слушатели не регистрируются. |
| Memory Safety | A | `onUnmounted` вызывает `stopAll()`, снимая слушатели с теми же опциями `{ passive: true, capture: true }`, watcher и `rAF`. |
| Bugs & Edge Cases | A | Прокрутка вложенных scroll-контейнеров (`overflow: auto`/`scroll`) теперь перехватывается на фазе capture и автоматически обновляет позицию стрелки. |
| Unit Tests | A | 8 тестов: коалесцирование, переключения `auto`/`static`, повторный `onMounted`, SSR и non-bubbling `scroll` внутри вложенного контейнера. |
| Project Rules | A | Двуязычный JSDoc, явные типы возврата, нет `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`ArrowEvent.ts:109`** — **`P1` (исправлено по подтверждению разработчика)**:
  - **Причина:** слушатель `new EventItem(window, ['scroll', 'resize'], this.update)` не задавал `{ passive: true, capture: true }`, поэтому прокрутка вложенных контейнеров не всплывала до `window`, а слушатель `scroll` не был помечен как пассивный.
  - **Diff:**
```diff
       .registerEventItem(
         'body',
-        () => new EventItem(window, ['scroll', 'resize'], this.update)
+        () => new EventItem(window, ['scroll', 'resize'], this.update, { passive: true, capture: true })
       )
```
  - **Проверка:** обновлён `ArrowEvent.test.ts` и добавлен тест на non-bubbling `scroll` во вложенном контейнере (`8/8 passed`), пересобраны `@dxtmisha/constructor` и `@dxtmisha/d1`, подтверждено визуально в Chromium (`TC-INT-006`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (замечание без штрафа) — `ArrowEvent.ts:99-102` vs `ArrowPosition.ts:114-120`**: при `position === 'auto'` оба класса создают по отдельному `ResizeObserver` на том же `this.element`. Функционально безвредно благодаря `startAnimationFrame`.
