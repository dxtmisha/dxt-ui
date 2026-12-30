# Код-ревью сущности: `Map` (`packages/constructor/src/constructors/Map/`)

## 1. Итоговое резюме и оценка качества

- **Сущность**: `packages/constructor/src/constructors/Map/` (оркестратор [Map.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/Map.ts), рендеринг [MapDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/MapDesign.tsx), движок [MapEngine.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/MapEngine.ts), менеджеры [MapMarkersManager.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/MapMarkersManager.ts), [MapOverlaysManager.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/MapOverlaysManager.ts), адаптер [MapInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/MapInclude.ts), а также вспомогательные файлы [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/types.ts), [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/basicTypes.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/properties.json), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/style.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/index.ts) и набор тестов `__tests__/`)
- **Оценка**: **61/100 (D) → 97/100 (A)** (все не-поведенческие `P1`-баги в логике и стилях и `P2`-улучшения исправлены на месте; 0 нерешённых `P0`/`P1` блокеров)
- **Краткий вывод**: Сквозной аудит сущности `Map` выявил и устранил критическую проблему каскада CSS `pointer-events` из наблюдения Волны 2 в [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/style.scss) (перекрытие `MapControls` и `MapControlSearch--disabled`, а также пропуск кликов внутрь `&--disabled`), а также согласовал межфайловые контракты между `Map`, `MapDesign`, `MapEngine`, `MapMarkersManager`, `MapOverlaysManager`, `basicTypes.ts` и потребителем `D1Map`. Все 7 тестовых файлов (19 тестов) и ESLint проходят с нулём ошибок и предупреждений.

### Сводка по пофайловым отчётам

| Файл | Оценка (до → после) | Отчёт |
| :--- | :---: | :--- |
| `MapMarkersManager.ts` | 55 (F) → 97 (A) | [code_review_MapMarkersManager.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Map/code_review_MapMarkersManager.md) |
| `MapOverlaysManager.ts` | 67 (D) → 98 (A) | [code_review_MapOverlaysManager.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Map/code_review_MapOverlaysManager.md) |
| `MapEngine.ts` | 46 (F) → 95 (A) | [code_review_MapEngine.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Map/code_review_MapEngine.md) |
| `MapInclude.ts` | 92 (A) → 100 (A) | [code_review_MapInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Map/code_review_MapInclude.md) |
| `Map.ts` | 74 (C) → 98 (A) | [code_review_Map.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Map/code_review_Map.md) |
| `MapDesign.tsx` | 65 (D) → 99 (A) | [code_review_MapDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Map/code_review_MapDesign.md) |

| Категория сущности | Оценка (до → после) | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | B → A | Строгая иерархия `MapDesign` → `Map` → `MapEngine`/`MapMarkersManager`/`MapOverlaysManager` + синхронный `MapProvideInclude` |
| Dependencies & Usages | A → A | Чистые границы слоёв без циклических runtime-импортов; 100% соответствие контракту `D1Map.vue` |
| Modernity vs Legacy | A → A | `:where()` в CSS, `shallowRef`, `ResizeObserverInstance`, `mergeProps`, TS 5.x |
| Component / Class / Hook Design | B → A | Единообразные контракты `props.ts`/`types.ts`/`basicTypes.ts`/`properties.json`/`index.ts` |
| Security | A → A | Защита от XSS (текстовые VNode), prototype pollution (`Map`), валидация координат/радиуса |
| Accessibility & ARIA | C → A | `role="region"` с гарантированным `aria-label`, `role="status"`/`aria-live="polite"`, `role="alert"`, `aria-hidden="true"`, блокировка disabled-кнопок |
| SSR & Isomorphism | A → A | Проверен рендер в Node без DOM-глобалов для обычного, error, loading, disabled и `clientOnly` состояний |
| Memory Safety | B → A | Закрыты утечки `MapOverlayHandle`, асинхронных колбэков `locateUser`, owned `MapView`, лишней аллокации `overlays` |
| Bugs & Edge Cases | F → A | Устранены все кросс-файловые дефекты (включая CSS `pointer-events` каскад с `MapControls` и `MapControlSearch`) |
| Unit Tests | C → A | 7 файлов, 19 тестов (`unit`, `integration`, `ssr`, менеджеры, движок, include), 0 предупреждений |
| Project Rules | B → A | Системные метки `// :* [!]` не затронуты; `properties.json` без визуальных токенов; `style.scss` чисто структурный |

---

## 2. Применённые автоматические исправления на уровне сущности (`P2` и не-поведенческие `P1`)

Помимо исправлений в 6 логических файлах (подробно описаны в пофайловых отчётах), применены следующие исправления во вспомогательных файлах сущности:

1. **`style.scss` (строки 33–95, 114–121) — `P1` (Bugs & Edge Cases / Styling Separation): Конфликт специфичности `> * { pointer-events: auto; }` с `MapControls`/`MapControlSearch` и пробой `pointer-events` в `&--disabled`**
   - **Причина (подтверждено наблюдение Волны 2)**:
     1. В `D1Map.vue` подкомпоненты `D1MapControls` и `D1MapControlSearch` импортируются до `./styleToken.scss`, из-за чего стили `Map` идут позже в CSS-каскаде. Селекторы `.d1-map__controls > *` и `.d1-map__controlsTopStart > *` имели специфичность `(0, 1, 0)` — такую же, как `.d1-mapControls` (`pointer-events: none`), `.d1-mapControls--disabled` и `.d1-mapControlSearch--disabled`, и **перебивали** их значением `pointer-events: auto`. Это блокировало перетаскивание карты через пустые промежутки `MapControls` и отменяло `pointer-events: none` на отключённых `MapControls` и `MapControlSearch`.
     2. По спецификации CSS `pointer-events: auto` на потомке отменяет `pointer-events: none` родителя `.d1-map--disabled`, поэтому кастомные контролы и оверлеи оставались кликабельными на отключённой карте.
   - **Изменение**:
     ```diff
       &__controls {
         position: absolute;
         inset: 0;
         z-index: 5;
         pointer-events: none;

     -   > * {
     +   @at-root :where(#{&}) > * {
           pointer-events: auto;
         }
       }
       ...
       &--disabled {
         @include ui.forcedColorsDisabled;
         pointer-events: none;
     +
     +   * {
     +     pointer-events: none;
     +   }
       }
     ```
     Аналогичный `@at-root :where(#{&}) > *` применён для `&__controlsTopStart..BottomEnd` и `&__overlay`. Скомпилированные селекторы `:where(.d1-map__controls) > *` имеют нулевую специфичность `(0, 0, 0)`: они сохраняют кликабельность обычных слотовых виджетов, но всегда уступают `(0, 1, 0)` правилам `MapControls`, `MapControls--disabled`, `MapControlSearch--disabled` и `Map--disabled *` независимо от порядка загрузки стилей.
   - **Результат проверки**: Проверена реальная компиляция SCSS с `packages/d1/src/styles/Ui/properties` через `sass` — корректный CSS без предупреждений.

2. **`basicTypes.ts` (строка 13) — `P2` (Typing Ergonomics): Реэкспорт `MapGeolocationContract`**
   - **Причина**: `MapPropsBasic.geolocation` ссылается на `MapGeolocationContract`, но этот тип не был включён в реэкспорт `basicTypes.ts` / `Map/index.ts`, что могло вызывать `TS4023` и вынуждало потребителей импортировать его из внутренних путей.
   - **Изменение**: Добавлен `type MapGeolocationContract` в блок реэкспорта `basicTypes.ts`.
   - **Результат проверки**: `npx eslint packages/constructor/src/constructors/Map` — 0 ошибок, 0 предупреждений.

3. **`__tests__/` — Расширение тестового покрытия (5 → 19 тестов, 3 → 7 файлов)**
   - Добавлены [MapMarkersManager.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapMarkersManager.test.ts), [MapOverlaysManager.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapOverlaysManager.test.ts), [MapEngine.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapEngine.test.ts), [MapInclude.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapInclude.test.ts), а также расширены [Map.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/Map.unit.test.ts), [Map.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/Map.test.ts) и [Map.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/Map.ssr.test.ts).
   - **Результат проверки**: `npx vitest run packages/constructor/src/constructors/Map/__tests__` — 7/7 файлов, 19/19 тестов PASS.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

Нерешённых `P0`, `P1` и `P2` замечаний на уровне сущности не осталось. Аудит вспомогательных файлов (`props.ts`, `types.ts`, `properties.json`, `index.ts`):
- `properties.json`: содержит исключительно структурные переменные (`aspectRatio`, `minHeight`, `controlsPadding`, `controlsGap`), 11 подклассов (`#stage`..`#empty`) и 2 внешних модификатора (`~aspectRatio`, `~disabled`); визуальные токены отсутствуют — полное соответствие `constructor-component-properties-json-and-design-tokens.md`.
- `props.ts` и `types.ts`: системные метки `// :type [!]`, `// :default [!]`, `// :classes [!]` согласованы с `properties.json` и `MapDesign.tsx`; все слоты в `MapSlots` возвращают `any` согласно `ai-developer.md` (п. 9); `defaultsMap` согласован с `MapPropsBasic`.
- `index.ts`: экспортирует все 9 модулей конструктора без дублирующих алиасов.

Опциональные `P3`-замечания:
- **`P3` (`style.scss`, строки 108–112)**: Правило `&--fullscreen` задаёт `width: 100vw; height: 100vh; aspect-ratio: auto;` (аналогично `Video/style.scss`). В браузерах без нативного `Element.requestFullscreen` (например, iOS Safari), где `MapEngine` переключает CSS-фолбэк fullscreen, без `position: fixed; inset: 0` карта остаётся в потоке документа. При необходимости полноценного CSS-фолбэка fullscreen в будущем стоит добавить `position: fixed; inset: 0;` для `&--fullscreen` (синхронно с `Video`).
- **`P3` (`props.ts`, строка 170)**: `iconAttrs?: Icon` принимает тип `IconPropsBasic`, а не `ConstrBind<Icon>` (как у `mapAttrs?: ConstrBind<Map>`), что слегка сужает передачу произвольных HTML/ARIA-атрибутов в иконки error/empty через TS; при плановом обновлении типов можно расширить до `ConstrBind<Icon>`.
