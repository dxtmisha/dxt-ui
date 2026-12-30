# Код-ревью сущности: `MapControls`

## 1. Резюме и оценка качества

- **Оценка**: **A — 76 → 99 / 100** (после применённых исправлений в файлах логики, `style.scss` и расширения тестового набора)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Состав сущности**:
  - Файлы логики (проверены отдельно снизу вверх):
    - [code_review_MapControlsInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControls/code_review_MapControlsInclude.md) — **100 / 100**
    - [code_review_MapControls.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControls/code_review_MapControls.md) — **75 → 100 / 100**
    - [code_review_MapControlsDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControls/code_review_MapControlsDesign.md) — **71 → 100 / 100**
  - Вспомогательные файлы и тесты: `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`, `__tests__/*`

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чёткое разделение `MapControlsInclude` / `MapControls` / `MapControlsDesign`; корректная работа в режиме слотовой композиции, декларативных `show*`-флагов, внутри `MapContext` и автономно |
| Dependencies & Usages | A | Чистые зависимости на прошедшие Wave 1 модули (`MapContextInclude`, `MapControlZoom`, `MapControlGeolocation`, `MapControlMapType`, `MapControlScale`); `index.ts` реэкспортирует все 6 модулей; полная согласованность с `Map` и `D1MapControls` |
| Modernity vs Legacy | A | Строгий TS, `mergeProps`, `ErrorCenter.on`, логические CSS-свойства (`inset-inline-start`/`inset-inline-end`), маркеры `// :* [!]` сохранены нетронутыми |
| Component / Class / Hook Design | A | `props.ts`, `types.ts`, `basicTypes.ts` и `properties.json` полностью синхронизированы; возвращаемый тип слота `default` — `any` по правилу пакета; `mapControlZoom` получает `direction: 'horizontal'` с возможностью переопределения через `mapControlZoomAttrs` |
| Security | A | Отсутствуют XSS/инъекции, небезопасные URL и утечки состояния |
| Accessibility & ARIA | A | `role="toolbar"`, локализованный `aria-label` через `TextInclude`, `aria-orientation`, `aria-disabled`, `aria-pressed`, чистый нативный `<button>` без невалидных атрибутов, `@include ui.forcedColorsDisabled` |
| SSR & Isomorphism | A | Проверено в Node SSR без `window`/`document` (`MapControls.ssr.test.ts`), детерминированный вывод HTML |
| Memory Safety | A | Нет подписок, таймеров, глобального состояния или утечек; при передаче `#default` слота авто-контролы не инстанцируются |
| Bugs & Edge Cases | A | Исправлены 4 неповеденческих `P1`-бага: реактивное скрытие `show*`, утечка `icon`/`selected` в нативный `<button>`, обход disabled в `onFitMarkers` при 0 метках, необработанный reject `toggleFullscreen` и `pointer-events: auto` у прямых дочерних элементов в `--disabled` |
| Unit Tests | A | 5 тестовых файлов (`MapControls.unit.test.ts`, `MapControlsInclude.test.ts`, `MapControlsDesign.test.ts`, `MapControls.test.ts`, `MapControls.ssr.test.ts`), 10/10 тестов пройдено без предупреждений |
| Project Rules | A | `style.scss` строго структурный (`@use "@dxtmisha/styles/properties" as ui`, `ui.v('??gap', 0)`, `ui.v('??inset', 0)`, `z-index: 5` допустим для внутреннего стекинга конструкторов), `properties.json` без визуальных токенов, двуязычный JSDoc, нет сокращений |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Исправления в файлах логики (`MapControls.ts`, `MapControlsDesign.tsx`) подробно описаны в соответствующих пофайловых отчётах. Ниже зафиксировано исправление во вспомогательном файле `style.scss` и расширение тестового набора.

### Исправление 1 — Блокировка `pointer-events` у прямых дочерних элементов в состоянии `--disabled`
- **Файл и строки**: `packages/constructor/src/constructors/MapControls/style.scss:52-59`
- **Критичность**: `P1` (неповеденческий CSS-баг)
- **Категория**: Bugs & Edge Cases / Pointer-Events Layering
- **Обоснование**: Базовое правило задаёт `pointer-events: none;` на корне и `> * { pointer-events: auto; }` на прямых потомках (`.__item`, `.__button`, `MapControlScale`, элементы слота `#default`), чтобы клики по пустым промежуткам проходили сквозь панель к карте. Однако в `&--disabled` задавалось `pointer-events: none;` только на корневом элементе — явное правило `> * { pointer-events: auto; }` переопределяло унаследованное `pointer-events: none`, оставляя все дочерние элементы (включая пользовательские виджеты слота `#default`) кликабельными в отключённом состоянии. Добавлено `> * { pointer-events: none; }` внутри `&--disabled` (та же специфичность `(0, 1, 0)`, расположенная ниже, без повышения специфичности активного состояния).
- **Diff**:
```diff
   &--disabled {
     @include ui.forcedColorsDisabled;
     pointer-events: none;
+
+    > * {
+      pointer-events: none;
+    }
   }
```
- **Результат проверки**: Визуально-структурный анализ каскада (LTR/RTL, `vertical`/`horizontal`, 4 угловых позиции `topStart`/`topEnd`/`bottomStart`/`bottomEnd`, `disabled`), маркеры `// :* [!]` и `properties.json` не затронуты.

### Расширение тестового покрытия (`packages/constructor/src/constructors/MapControls/__tests__/`)
- Создан [MapControls.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/__tests__/MapControls.unit.test.ts) — ARIA, standalone-режим, предикаты `is*Shown`, ленивое инстанцирование, защита `onFitMarkers` при 0 метках в `MapContext`, перехват отклонённого `toggleFullscreen` через `ErrorCenter`, DI-переопределение `context`.
- Создан [MapControlsInclude.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/__tests__/MapControlsInclude.test.ts) — проверка `is`, слияние `extra` + `mapControlsAttrs` + BEM-подкласса и `render()`.
- Создан [MapControlsDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/__tests__/MapControlsDesign.test.ts) — привязка `expose().elementHtml` и генерация подклассов `initClasses()`.
- Расширен [MapControls.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/__tests__/MapControls.test.ts) — проверка отсутствия `icon`/`selected` на нативном `<button>`, передача `icon`/`selected`/`buttonAttrs`/`compMod` в `MockButton`, реактивное переключение `showZoom`/`showGeolocation`/`showMapType`/`showScale` (`true -> false -> true`) и удаление пустой обёртки `.__item`, переопределение `direction` через `mapControlZoomAttrs`, проброс `{ disabled, isFullscreen }` в слот `#default`.
- Расширен [MapControls.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/__tests__/MapControls.ssr.test.ts) — проверка `typeof document === 'undefined'`, `aria-orientation`, отсутствие `icon=`/`selected=` в SSR HTML, рендер кастомного слота `#default` и `aria-disabled="true"`.

**Результат проверки**: Vitest `MapControls/__tests__` — 5 файлов, 10/10 тестов пройдено (0 предупреждений); ESLint `MapControls` — 0 ошибок и 0 предупреждений.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

### `P3` — Наблюдения по архитектуре, вспомогательным файлам и межкомпонентному взаимодействию
1. **Осознанное объявление `position`, `direction` и `disabled` в `MapControlsPropsBasic` и `MapControlsPropsToken`**:
   - **Файл**: `packages/constructor/src/constructors/MapControls/props.ts:17-53`
   - **Пояснение**: Поля продублированы в `MapControlsPropsBasic` аналогично `MapControlZoom/props.ts`, чтобы логический класс `MapControls` и `MapControlsInclude` (типизированные на `MapControlsPropsBasic`) имели строгий доступ к этим пропам. Системные блоки `// :type [!]` и `// :default [!]` полностью синхронизированы с `properties.json`.
2. **Межкомпонентный каскад `pointer-events` внутри `Map` (за пределами области Wave 2)**:
   - **Смежный файл (вне правок Wave 2)**: `packages/constructor/src/constructors/Map/style.scss:31-39`
   - **Пояснение**: В родительском `Map/style.scss` правило `&__controls > * { pointer-events: auto; }` имеет специфичность `(0, 1, 0)` — такую же, как `.d1-mapControls { pointer-events: none; }`. Если в итоговой сборке стили `Map` подключаются после стилей `MapControls`, правило `.d1-map__controls > *` перебивает `pointer-events: none` на корне `.d1-mapControls`, из-за чего пустое пространство в ограничивающем прямоугольнике панели (например, слева от кнопок `fitMarkers`/`fullscreen` под широкой строкой `.__item`) может перехватывать жесты перетаскивания карты. Рекомендуется учесть при ревью `Map` (Wave 3).
3. **Клавиатурная навигация WAI-ARIA `toolbar` (опциональное улучшение)**:
   - **Файлы**: `packages/constructor/src/constructors/MapControls/MapControls.ts:143-150`, `MapControlsDesign.tsx`
   - **Пояснение**: Все кнопки панели доступны по `Tab` / `Shift+Tab` и активируются `Enter` / `Space` (соответствует WCAG 2.2 AA). При дальнейшем развитии можно рассмотреть опциональную поддержку roving `tabindex` со стрелками согласно WAI-ARIA APG Toolbar pattern.
