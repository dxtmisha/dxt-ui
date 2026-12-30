# Код-ревью сущности: `MapControlSearch`

## 1. Резюме и оценка качества

- **Оценка**: **D — 62 / 100 -> A — 98 / 100** (все `P1`-баги и `P2`-замечания исправлены на месте; остаётся 1 некритичное замечание `P3`)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Область**: `packages/constructor/src/constructors/MapControlSearch/`
  - Логика (индивидуальные отчёты): [code_review_MapControlSearchInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlSearch/code_review_MapControlSearchInclude.md), [code_review_MapControlSearch.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlSearch/code_review_MapControlSearch.md), [code_review_MapControlSearchDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlSearch/code_review_MapControlSearchDesign.md)
  - Вспомогательные файлы: [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/types.ts), [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/basicTypes.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/properties.json), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/style.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/index.ts), `__tests__/`

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чёткое разделение: `MapControlSearchInclude` (адаптер встраивания), `MapControlSearch` (оркестратор и ARIA), `MapControlSearchDesign` (VNode-композиция) |
| Dependencies & Usages | A | Корректно интегрирован в `Map.ts` (`MapControlSearchInclude`) и `D1MapControlSearch.vue`; циклических зависимостей нет; `InputPlace` и `MapContextInclude` подключаются с соблюдением реальных контрактов |
| Modernity vs Legacy | A | Строгий TS, `mergeProps`, `ModelProps`/`ModelEmits`, отсутствие `any` (кроме возврата слота по правилу проекта) |
| Component / Class / Hook Design | A | Единообразные контракты между `props.ts`, `types.ts`, `basicTypes.ts`, `MapControlSearch.ts` и `MapControlSearchDesign.tsx` |
| Security | A | Валидация конечных координат и масштаба, отсутствие DOM-инъекций и утечек серверного контекста |
| Accessibility & ARIA | A | Лендмарк `role="search"`, доступные имена на контейнере, `InputPlace` и нативном фолбэке, защита IME-композиции (Vietnamese Telex/VNI, CJK), `@include ui.forcedColorsDisabled` |
| SSR & Isomorphism | A | Проверено в Node-среде без `window`/`document`, включая изоляцию локализации между запросами через `ServerStorage` |
| Memory Safety | A | Автоочистка маркера через `MapContextInclude.ensureScopeDispose()`, автоматическая остановка всех `watch` при размонтировании |
| Bugs & Edge Cases | A | Пройден полный цикл `init -> search -> select -> flyTo -> marker -> focus/blur -> clear -> unmount`, режимы `MapContext` и standalone, `strict: false`, пустой `markerId`, `NaN` zoom/координаты |
| Unit Tests | A | Полный набор из 5 тест-сьютов (15/15 тестов пройдено, 0 предупреждений в `testWarnings.ts`): `Include`, `Unit`, `Design`, `Integration`, `SSR` |
| Project Rules | A | `properties.json` и `style.scss` строго структурные; системные метки `// :* [!]` не изменены; `index.ts` экспортирует все публичные модули |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Помимо исправлений в [MapControlSearch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearch.ts) и [MapControlSearchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/MapControlSearchDesign.tsx) (подробно описанных в их индивидуальных отчётах), внесены согласующие правки на уровне контрактов и тестов сущности:

### Исправление 1 (`P2`, Typing Ergonomics) — [props.ts:11-45](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/props.ts#L11-L45) и [types.ts:8-44](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/types.ts#L8-L44)
- **Причина**: В `MapControlSearchPropsBasic` и `MapControlSearchEmits` для `place` и `coordinates` использовались канонические типы `ModelPropsPlace`/`ModelEmitsPlace` и `ModelPropsCoordinates`/`ModelEmitsCoordinates`, а для `value`/`modelValue` поля были описаны вручную без `ModelProps<InputPlaceValue>` (из-за чего отсутствовали типизированные обработчики `'onUpdate:value'` и `'onUpdate:modelValue'` в `ConstrBind<MapControlSearchPropsBasic>`).
- **Изменение**: Подключены `ModelProps<InputPlaceValue>` в `props.ts` и `ModelEmits<InputPlaceValue>` в `types.ts` без изменения публичного контракта и без правки системных меток `// :type [!]`, `// :default [!]`, `// :classes [!]`.
- **Результат проверки**: ESLint — 0 ошибок, Vitest — 15/15 пройдено.

### Исправление 2 (`P2`, Test Coverage) — `__tests__/`
- **Причина**: Отсутствовали обязательные сьюты `MapControlSearchInclude.test.ts`, `MapControlSearch.unit.test.ts` и `MapControlSearchDesign.test.ts`; мок `MockInputPlace` в `MapControlSearch.test.ts` экспонировал несуществующие `focus()`/`blur()` вместо реального контракта `InputPlaceExpose` (`toFocus`, `elementHtml`), из-за чего скрывал реальный `P1`-краш.
- **Изменение**:
  - Созданы [MapControlSearchInclude.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/__tests__/MapControlSearchInclude.test.ts), [MapControlSearch.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/__tests__/MapControlSearch.unit.test.ts) и [MapControlSearchDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/__tests__/MapControlSearchDesign.test.ts).
  - Обновлён [MapControlSearch.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/__tests__/MapControlSearch.test.ts) с реалистичным `InputPlaceExpose` и проверкой полного жизненного цикла (включая автоочистку маркера при `app.unmount()`).
  - Расширен [MapControlSearch.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/__tests__/MapControlSearch.ssr.test.ts) проверкой `focus()`/`blur()`/`search()` в Node и изоляцией локализации между SSR-запросами.
- **Результат проверки**: `npx vitest run packages/constructor/src/constructors/MapControlSearch/__tests__` — **5/5 файлов, 15/15 тестов пройдено**; `npx eslint packages/constructor/src/constructors/MapControlSearch` — **0 ошибок, 0 предупреждений**.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

### Нерешённые замечания

- **`P3` (Архитектурное наблюдение, без блокировки)** — [properties.json:9](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/properties.json#L9) / [style.scss:12-15](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/style.scss#L12-L15):
  - `properties.json` объявляет `"~disabled": {}` без `"_class": false`, поэтому в производных UI-компонентах (например, `D1MapControlSearch.vue`) CSS-модификатор `--disabled` (`pointer-events: none`, `color-opacity`) вычисляется исключительно из `props.disabled`. Если `MapControlSearch` вложен внутрь `<D1Map disabled>` через пользовательский слот без явной передачи пропа `disabled`, `isDisabled()` корректно возвращает `true` (блокируя `InputPlace`, нативный `<input>`, `onSelect` и выставляя `aria-disabled="true"`), но корневой CSS-класс `--disabled` на обёртке не добавляется (в авто-режиме `Map.ts` передаёт `disabled: Boolean(this.props.disabled)` явно).
  - *Почему не изменено*: В соответствии с `ai-memory.md` п. 25 ручной маппинг модификаторов из `properties.json` в `classes` запрещён; перевод `"~disabled"` на `"_class": false` требует последующей регенерации `npm run constructor` и `npm run ui` в производном пакете `d1`. При необходимости можно выполнить отдельным шагом с регенерацией токенов.

### Проверка вспомогательных файлов

- [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/basicTypes.ts): чисто, все поля `readonly`, типы `MapControlSearchSlotData`, `MapControlSearchComponentInclude`, `MapControlSearchPropsInclude` соответствуют контрактам.
- [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/properties.json): содержит только внешние структурные хуки (`width`, `maxWidth`, `#input`, `~disabled`), без дизайн-токенов и без внутренних динамических флагов.
- [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/style.scss): структурные правила, `ui.v('??width', 280px)`, `ui.v('??maxWidth', 100%)` (безопасно для 320px reflow), `@include ui.forcedColorsDisabled`, без переопределения внутренних стилей дочернего `InputPlace`.
- [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlSearch/index.ts): экспортирует все 6 модулей сущности, включая `MapControlSearchInclude`.

Нерешённых блокеров `P0`/`P1` нет.
