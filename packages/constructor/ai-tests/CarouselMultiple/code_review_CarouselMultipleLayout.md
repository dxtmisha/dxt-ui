# Код-ревью: `CarouselMultipleLayout.ts`

**Файл:** [CarouselMultipleLayout.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CarouselMultiple/CarouselMultipleLayout.ts)
**Дата ревью:** 2026-12-27

## 1. Итоговая оценка и сводка

**Оценка:** `90 -> 100 / 100` (**Grade A**) — после добавления `this.props.vertical` и `{ flush: 'post' }` в реактивный watcher `onMounted`, дедупликации форматирования `peek` через `formatCssLength` без type-cast и переноса реактивных `ref`-свойств сразу после конструктора.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Изолированный калькулятор многослайдового макета (`columns`, `itemWidth`, `itemAuto`, условный `peek`, `step`, остановки пагинации). |
| Dependencies & Usages | 10/10 | Зависимость `CarouselTrack` инжектится ленивым геттером, чистый подкласс `DesignLifecycleAbstract`. |
| Modernity vs Legacy | 10/10 | Нативный CSS Grid + `getComputedStyle` для `columnGap`/`rowGap`, `rem`/`px` парсинг, post-flush DOM measurement watcher. |
| Component / Class / Hook Design | 10/10 | Реактивные `ref` размещены сразу после `constructor`, методы строго упорядочены (`get` → `is*` → `get*` → `update` → `onMounted` → `protected`). |
| Security | 10/10 | Отрицательные и нулевые значения `gap`/`peek`/`itemWidth` безопасно отсекаются. |
| Accessibility & ARIA | N/A | Расчётный класс (передаёт точное число достижимых остановок для ARIA пагинации). |
| SSR & Isomorphism | 10/10 | `update()` и `getComputedStyle` защищены `isDomRuntime()`, watcher регистрируется в `onMounted`. |
| Memory Safety | 10/10 | `registerWatch` / `stopWatch` гарантируют очистку при размонтировании (`stopAll`). |
| Bugs & Edge Cases | 10/10 | Исправлен пропуск `this.props.vertical` и тайминг `{ flush: 'post' }` в watcher `onMounted` (замеры `getComputedStyle`/`getBoundingClientRect` выполняются после патча DOM). |
| Unit Tests | 10/10 | `CarouselMultipleLayout.test.ts` — 8/8 тестов PASS, включая проверку post-flush watcher по `columns` и `vertical`. |
| Project Rules | 10/10 | Без сокращений, без `any`, двуязычный TSDoc, порядок членов класса по стандарту. |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`CarouselMultipleLayout.ts:397-414` (`P1`, Bugs & Edge Cases — без изменения контракта API):**
   - **Проблема:** при динамическом переключении `props.vertical`, `props.gap` или `props.itemAuto` после монтирования watcher без `vertical` не срабатывал, а при `flush: 'pre'` (по умолчанию) вызывал `update()` до обновления DOM-классов и CSS-переменных (считывая старые `getComputedStyle`/`getBoundingClientRect`).
   - **Исправление:** добавлены `this.props.vertical` и `{ flush: 'post' }` в `watch(...)` внутри `onMounted()`. Покрыто тестом в `CarouselMultipleLayout.test.ts`.
2. **`CarouselMultipleLayout.ts:96-102` (`P2`, Deduplication & Typing Hygiene):**
   - **Исправление:** ветки `typeof peek === 'number'` и `isString(peek)` объединены через `typeof this.props.peek !== 'boolean'` + `formatCssLength(this.props.peek)` без лишнего type-cast `as number | string`.
3. **`CarouselMultipleLayout.ts:53-77` (`P2`, Project Rules / Ordering):**
   - **Исправление:** реактивные поля `viewportSize`, `measuredGap`, `measuredVisible` перенесены сразу после `constructor` по стандарту `@dxtmisha/functional-basic`.

## 3. Детальные замечания (`P0`–`P3`)

Замечаний `P0`–`P3` нет.
