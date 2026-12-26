# Код-ревью сущности: MotionScroll

## 1. Оценка качества

**A — 100/100** (до исправлений: **B — 84/100**). Все пять логических файлов и вспомогательные контракты согласованы; все выявленные `P1`/`P2` дефекты устранены на месте.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Архитектура и модульность | A | Чёткое разделение: `MotionScroll` (оркестратор), `MotionScrollState` (состояние), `MotionScrollObserver` (сенсоры и скролл), `MotionScrollDesign` (рендер), `MotionScrollInclude` (встраивание). |
| Зависимости и вызовы | A | `constructor` → `D1MotionScroll` → `DemoMotionScrollPage` / `Storybook`; циклических зависимостей нет. Используется в `CalendarMultiple`. |
| Современные API | A | `IntersectionObserver`, passive `scroll` fallback, `requestAnimationFrame` через `FrameAbstract`, `mergeProps`, `getBoundingClientRect()`. |
| Проектирование | A | Контракты `props.ts`, `types.ts`, `basicTypes.ts`, `MotionScrollInclude`, `D1MotionScroll` полностью согласованы (`ModelPropsPage<number>` / `ModelEmitsPage<number>`). |
| Безопасность | A | Слот не использует `v-html`/`innerHTML`; XSS-строка экранируется (подтверждено в `TC-BND-003`). |
| Доступность и ARIA | A | Сенсоры скрыты через `AriaStaticInclude.hidden(true)` (26/26 в браузере), поддержка `role="region"` и клавиатурного скролла. |
| SSR и изоморфность | A | Детерминированный рендер в Node без доступа к `window`/`document` (`MotionScroll.ssr.test.ts`). |
| Память | A | Полная очистка `IntersectionObserver`, `EventItem`, `watch`, `rAF` и сброс `isCompensating` при размонтировании. |
| Ошибки и граничные случаи | A | Закрыты ложное срабатывание при монтировании, запуск fallback-слушателя, реактивные `minPage`/`maxPage`, дробный `step`, вложенный `offsetParent`, пробельный `tag`, `mergeProps` в include. |
| Тесты | A | `MotionScroll` + `CalendarMultiple`: **14/14 файлов, 20/20 тестов**; Storybook: **9/9 play-тестов**; кроссбраузерный прогон (`Chromium`, `Firefox`, `Safari`) и живой тест скользящего окна DOM. |
| Правила проекта | A | `style.scss` без хардкодных цветов и без лишних миксинов на сенсорах; `properties.json` согласован; двуязычный TSDoc EN/RU; ESLint и `vue-tsc` — 0 ошибок. |

### Проверенные отчёты по файлам
- [code_review_MotionScrollState.md](./code_review_MotionScrollState.md)
- [code_review_MotionScrollObserver.md](./code_review_MotionScrollObserver.md)
- [code_review_MotionScroll.md](./code_review_MotionScroll.md)
- [code_review_MotionScrollDesign.md](./code_review_MotionScrollDesign.md)
- [code_review_MotionScrollInclude.md](./code_review_MotionScrollInclude.md)

## 2. Применённые исправления (`P2` и не-поведенческие `P1`)

Сводка всех исправлений (подробные `diff` приведены в пофайловых отчётах):
- **`P1` · `MotionScrollObserver.ts`**: подавление ложного первичного снимка `IntersectionObserver` на `scrollTop = 0`, сброс `isCompensating = false` в `onUnmounted()`.
- **`P1` · `MotionScrollObserver.ts`**: добавлен `isStart = true` в `registerEventItem('scroll', ..., true)` для резервного слушателя `scroll`.
- **`P1` · `MotionScrollObserver.ts`**: расчёт позиции через `getBoundingClientRect()` в `scrollToPage()` при `offsetParent !== container`.
- **`P1` · `MotionScrollState.ts`**: реактивное пере-клампирование `currentPage` при изменении `minPage`/`maxPage` и усечение дробного `step` (fallback к `1`).
- **`P1` · `MotionScrollInclude.ts`**: объединение обработчиков событий через `mergeProps` в `toBinds()` без перезаписи пользовательских колбэков.
- **`P2` · `MotionScroll.ts`, `MotionScrollObserver.ts`, `MotionScrollState.ts`, `MotionScrollInclude.ts`**: нормализация пробельного `tag`, `isFunction`, `defaultValue: 0` для `expose.getPage()`, сортировка protected-методов.

**Проверка вспомогательных файлов:**
- `basicTypes.ts`, `props.ts`, `types.ts`: строгая типизация без `any` (кроме возвращаемого типа слота по правилам проекта), корректное наследование от `ModelPropsPage<number>` / `ModelEmitsPage<number>`.
- `style.scss`: `flexStretchY`, `fluid`, `overflow-y: auto`, `overflow-x: hidden`, `overscroll-behavior: contain`, сенсоры `height: 1px; flex-shrink: 0; pointer-events: none;`.
- `properties.json`, `index.ts`, `packages/constructor/src/library/motionScroll.ts`, `packages/d1/src/components/Ui/MotionScroll/D1MotionScroll.vue`: все экспорты, системные маркеры и импорты согласованы.

## 3. Детальные замечания и дефекты (`P0`–`P3`)

Нерешённых дефектов `P0`–`P3` нет. Информационное наблюдение из Storybook/визуального тестирования:
- При запуске Storybook выводится предупреждение `[WikiStorybook] onUpdate:modelPage not found` / `onUpdate:page not found` (от унаследованных типов `ModelPropsPage`); на выполнение play-тестов не влияет.
- В Chromium нативный `overflow-anchor: auto` дополнительно сохраняет `scrollTop` при `preserveScroll: false`; поведение `preserveScroll: false` без scroll anchoring подтверждено модульным тестом.
