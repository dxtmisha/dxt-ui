# Код-ревью: `ArrowDesign.tsx`

## 1. Executive Summary & Quality Score

- **Файл:** `packages/constructor/src/constructors/Arrow/ArrowDesign.tsx`
- **Оценка:** **A — 100/100** (пост-проверка: без правок)
- **Статус:** **PASS (Fast Track)** — блокирующих дефектов `P0`/`P1` не обнаружено.
- **Проверенные тесты:** `ArrowDesign.test.ts` (4/4 ✅), `Arrow.test.ts` (3/3 ✅), `Arrow.ssr.test.ts` (2/2 ✅)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Наследует `DesignConstructorAbstract`, делегирует логику в `Arrow`, рендер вынесен в `renderArrow` и `renderBorder`. |
| Dependencies & Usages | A | Внедрение `ItemConstructor` через конструктор; нет прямых импортов нижележащих утилит. |
| Modernity vs Legacy | A | Использует `onCleanup` внутри `watch`, `mergeProps`, корректные дженерики `ArrowComponents`/`ArrowExpose`/`ArrowClasses`/`ArrowPropsBasic`. |
| Component / Class / Hook Design | A | `initRender()` возвращает `undefined` до монтирования; `renderArrow`/`renderBorder` оформлены как `readonly` стрелочные методы. |
| Security | A | Нет `v-html`, `innerHTML` или недоверенных атрибутов. |
| Accessibility & ARIA | A | Корневой `div` получает `this.item.binds` (`aria-hidden="true"`). |
| SSR & Isomorphism | A | При `isMounted === false` watcher выходит сразу, `initRender()` возвращает `undefined` (`<!---->`). |
| Memory Safety | A | `active = false` и `cancelAnimationFrame(frameId)` в `onCleanup` предотвращают обновление `points` после размонтирования (подтверждено тестом). |
| Bugs & Edge Cases | A | `points` пересчитывается при изменении `isMounted` и `classes.value` (включая `direction` и `size`). |
| Unit Tests | A | 4 теста `ArrowDesign.test.ts` покрывают классы, `expose`, pre-mount, отмену rAF и DI `ItemConstructor`. |
| Project Rules | A | Двуязычный JSDoc, системные метки `// :classes [!]` сохранены, нет `any` и сокращений. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (замечание без штрафа) — `ArrowDesign.tsx:103-115`**: цепочка `nextTick().then(...)` опирается на флаг `active` из `onCleanup`; при обычной работе `this.item.points` безопасен и не бросает исключений. Отдельный `.catch()` не требуется, так как внутри нет асинхронных I/O.
