# Код-ревью: `AccordionDesign.tsx`

- **Файл:** [AccordionDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Accordion/AccordionDesign.tsx)
- **Пакет:** `@dxtmisha/constructor`
- **Ревизия:** локальные правки поверх `4a07558b2` *(актуализирован после исправления `P0` и `P2`)*
- **Дата:** 2026-12-20
- **Статус:** **PASS (`A — 98 / 100`, Fast Track)**

---

## 1. Резюме и оценка качества

**Итоговая оценка:** **A — 98 / 100** *(после исправления: `0` `P0`, `0` `P1`, `0` `P2`, `1` `P3`)*

Проблема дублирования `id`, `role="button"`, `tabindex="0"`, `aria-controls`, `aria-expanded` и двойного `onKeydown`/`onClick` полностью устранена: `renderHead()` деструктурирует только `{ isOpen }` и не пробрасывает `binds` из `MotionTransform` внутрь `Cell`. В живом браузере (`TC-A11Y-001`, `TC-A11Y-002`) подтверждён один уникальный триггер без вложенных `role="button"`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Лаконичная сборка через `MotionTransformInclude` и `Cell`, `HEAD_SLOTS` вынесен в константу |
| Dependencies & Usages | A | Чистые type-only импорты `CellClassesSub`, `MotionTransformControlItem` |
| Modernity vs Legacy | A | `mergeProps`, `as const`, `isFunction` |
| Component / Class / Hook Design | A | Чёткое разделение ролей: триггер и ARIA на `.d1-motionTransform__head`, `Cell` — презентационный |
| Security | A | Без `innerHTML` и небезопасных атрибутов |
| Accessibility & ARIA | A | Подтверждено в браузере: уникальный `id`, один `role="button"` и `tabindex="0"`, работают `Enter` и `Space` |
| SSR & Isomorphism | A | `Accordion.ssr.test.ts` (`7/7` passed) |
| Memory Safety | A | Нет слушателей и таймеров |
| Bugs & Edge Cases | A | Дублирование `onClick`/`onKeydown` устранено |
| Unit Tests | A | `AccordionDesign.test.ts` (`4/4` passed), `Accordion.test.ts` (`12/12` passed) |
| Project Rules | A | Системные метки `// :classes [!]` сохранены, двуязычный TSDoc, без `any` |

---

## 2. Применённые исправления

- **Исправлен `P0` (`AccordionDesign.tsx:155-169`):** из аргумента `renderHead` убран `binds` (оставлен только `{ isOpen }`), благодаря чему `id`, `role="button"`, `tabindex="0"`, `aria-controls` и `aria-expanded` больше не дублируются на внутреннем `Cell`. Подтверждено в браузере (`TC-A11Y-001` — `✅`).
- **Исправлен `P2`:** устранён двойной обработчик `onClick`/`onKeydown` между `Cell` и `MotionTransform`; поддержка `Space` добавлена в `MotionTransformEvent.ts`.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

### `P3` (необязательное улучшение) — `AccordionDesign.tsx:131-146` — `initRender()` передаёт `this.getAttrs()` внутрь `.d1-motionTransform`
- **Описание:** внешние `class` / `style` / `data-*` передаются через `MotionTransformInclude.render()` на внутренний элемент `.d1-motionTransform`, а не на обёртку `.d1-motionTransform__context`. Селекторы разделителей `divider` в `style.scss` уже адаптированы через `:has()`, поэтому функционально это не мешает.
