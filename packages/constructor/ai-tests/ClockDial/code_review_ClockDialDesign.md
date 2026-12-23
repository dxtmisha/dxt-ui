# Код-ревью: `ClockDialDesign.tsx`

Файл: [ClockDialDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ClockDial/ClockDialDesign.tsx) (352 строки)

## 1. Итог и оценка качества

**Оценка: A (98/100)**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Наследует `DesignConstructorAbstract`, рендер разбит на arrow-методы (`renderCensor`, `renderDial`, `renderInfo`, `renderList`, `renderPoint`) |
| Зависимости и использование | A | DI через `ItemConstructor: typeof ClockDial = ClockDial` |
| Современность (vs Legacy) | A | Vue 3 `h`, `mergeProps`, функциональный `ref` |
| Дизайн класса | A | Порядок членов и методов соблюдён; системные метки `// :classes [!]` не нарушены |
| Безопасность | A | Нет `v-html`/`innerHTML` |
| Доступность и ARIA | A | `aria-hidden="true"` на `info`, `point`, `censor`; `mergeProps(this.getAttrs(), this.item.binds, ...)` защищает ключевые ARIA-атрибуты |
| SSR и изоморфизм | A | Охрана `isDomRuntime()` внутри `ref`-коллбэка |
| Безопасность памяти | A | `select.setElement(index, null)` и `select.reset()` очищают карту ссылок |
| Баги и граничные случаи | A | Работают все 4 типа, `clock`, слоты `#default`/`#item` и перетаскивание без потери элементов (подтверждено в браузере) |
| Unit-тесты | A | `ClockDialDesign.test.ts` (4 теста) — все PASS |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any` |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

No automated fixes required (code is originally clean).

## 3. Подробные находки (`P0`–`P3`)

- **P3 (порядок `mergeProps` в режиме `clock`)** — `ClockDialDesign.tsx:338-346`.
  - Из-за `mergeProps(this.getAttrs(), this.item.binds, ...)` в режиме `clock: true` автоматически генерируемый `aria-label` (форматированное время) перезаписывает пользовательский `aria-label`, переданный через attrs. Для интерактивного режима (`clock: false`) пользовательский `aria-label` сохраняется корректно.
