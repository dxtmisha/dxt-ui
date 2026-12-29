# Код-ревью: `ClockDialDesign.tsx`

Файл: [ClockDialDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ClockDial/ClockDialDesign.tsx) (357 строк)

## 1. Итог и оценка качества

**Оценка: A (100/100)** (начальная `A 98/100` → после исправления `P3`: **`A 100/100`**).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Наследует `DesignConstructorAbstract`, рендер разбит на arrow-методы |
| Зависимости и использование | A | DI через `ItemConstructor: typeof ClockDial = ClockDial` |
| Современность (vs Legacy) | A | Vue 3 `h`, `mergeProps`, функциональный `ref` |
| Дизайн класса | A | Порядок членов и методов соблюдён; системные метки `// :classes [!]` не нарушены |
| Безопасность | A | Нет `v-html`/`innerHTML` |
| Доступность и ARIA | A | `aria-hidden="true"` на `info`, `point`, `censor`; пользовательский `aria-label` из attrs сохраняется и в режиме `clock: true` |
| SSR и изоморфизм | A | Охрана `isDomRuntime()` внутри `ref`-коллбэка |
| Безопасность памяти | A | `select.setElement(index, null)` и `select.reset()` очищают карту ссылок |
| Баги и граничные случаи | A | Работают все 4 типа, `clock`, слоты `#default`/`#item` и перетаскивание без потери элементов |
| Unit-тесты | A | `ClockDialDesign.test.ts` (5 тестов) — все PASS |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any` |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

- **`ClockDialDesign.tsx:338-347`** (`P3`, ARIA) — при наличии `attrs['aria-label']` он сохраняется поверх `this.item.binds['aria-label']` в режиме `clock: true`. Добавлен тест в `ClockDialDesign.test.ts`. Проверено: `vitest` 131/131, `eslint` 0, `vue-tsc` 0.
- **`ClockDialDesign.tsx:83`** (`P1`, ввод указателем, 2026-12-28, одобрено автором) — слой `censor` рисуется и без выбранного значения (кроме режима `clock`): повёрнутые блоки меток перекрываются, и на пустом циферблате нажатие «02» выбирало 14. Тесты `ClockDial` и проверка в Chrome и iOS Safari пройдены.

```diff
- if (this.item.i('value').isSelectVisible()) {
+ if (!this.props.clock) {
```

## 3. Подробные находки (`P0`–`P3`)

Открытых замечаний нет.
