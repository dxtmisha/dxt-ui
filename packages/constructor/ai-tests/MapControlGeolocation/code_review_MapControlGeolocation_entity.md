# Код-ревью сущности: `MapControlGeolocation`

## 1. Резюме и оценка качества

- **Оценка**: **A — 80 → 99 / 100** (после исправления асинхронных гонок, утечки нативных атрибутов и расширения тестов)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Состав сущности**:
  - Файлы логики (проверены отдельно снизу вверх):
    - [code_review_MapControlGeolocationAction.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlGeolocation/code_review_MapControlGeolocationAction.md) — **72 → 100 / 100**
    - [code_review_MapControlGeolocationInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlGeolocation/code_review_MapControlGeolocationInclude.md) — **100 / 100**
    - [code_review_MapControlGeolocation.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlGeolocation/code_review_MapControlGeolocation.md) — **94 → 100 / 100**
    - [code_review_MapControlGeolocationDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MapControlGeolocation/code_review_MapControlGeolocationDesign.md) — **86 → 100 / 100**
  - Вспомогательные файлы и тесты: `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`, `__tests__/*`

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чёткое разделение `Action` / `Include` / `Orchestrator` / `Design`; соблюдены все контракты DI и жизненного цикла |
| Dependencies & Usages | A | Чистые границы слоёв; `index.ts` реэкспортирует все 7 модулей; согласовано с `MapControls`, `Map` и `D1MapControlGeolocation` |
| Modernity vs Legacy | A | Строгий TS, `mergeProps`, корректные системные маркеры `// :* [!]` |
| Component / Class / Hook Design | A | `props.ts`, `types.ts`, `basicTypes.ts` и `properties.json` полностью синхронизированы; возвращаемый тип слота `any` соответствует правилу пакета |
| Security | A | Централизованная обработка ошибок через `ErrorCenter.on({ group: 'maps', code: 'mapControlGeolocation', details })` без прямого `console.*` |
| Accessibility & ARIA | A | Локализованный `aria-label` через `TextInclude`, `aria-busy="true"` во время геолокации, нативный `disabled`, отсутствие невалидного `aria-disabled` на `<div>` без роли, `@include ui.forcedColorsDisabled` |
| SSR & Isomorphism | A | Проверено в Node SSR (`MapControlGeolocation.ssr.test.ts`), без обращений к `window`/`navigator` |
| Memory Safety | A | Монотонный `requestId` + `isDisposed` полностью защищают от гонок при unmount и remount |
| Bugs & Edge Cases | A | Исправлены гонки при размонтировании (`flyTo`, повторные вызовы `getCoordinates`, `locate()` после unmount), дублирование `getCoordinates` в `resolvePlace` и утечка `icon`/`loading` на нативный `<button>` |
| Unit Tests | A | 5 тестовых файлов (`MapControlGeolocationAction.test.ts`, `MapControlGeolocation.unit.test.ts`, `MapControlGeolocationInclude.test.ts`, `MapControlGeolocation.test.ts`, `MapControlGeolocation.ssr.test.ts`), 12/12 тестов пройдено без предупреждений |
| Project Rules | A | `style.scss` строго структурный (`display: inline-flex`, `align-items: center`, `forcedColorsDisabled`), двуязычный JSDoc, нет сокращений |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Все исправления в файлах логики (`MapControlGeolocationAction.ts`, `MapControlGeolocation.ts`, `MapControlGeolocationDesign.tsx`) подробно задокументированы в пофайловых отчётах. Во вспомогательных файлах (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) нарушений не обнаружено; маркеры `// :* [!]` не изменялись.

Дополнительно расширено тестовое покрытие в `packages/constructor/src/constructors/MapControlGeolocation/__tests__/`:
- Создан [MapControlGeolocationAction.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/__tests__/MapControlGeolocationAction.test.ts) (7 тестов: делегирование `MapContext.locateUser`, защита от `flyTo`/`emits`/повторного `getCoordinates` после unmount, защита от пост-unmount `locate()`, защита от устаревшего запроса при `unmount -> remount`, отсутствие двойного `getCoordinates` при `resolvePlace`, обработка ошибок через `ErrorCenter` и эмит `error`).
- Создан [MapControlGeolocation.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/__tests__/MapControlGeolocation.unit.test.ts) (проверка `isLoading()` и `aria-busy`).
- Создан [MapControlGeolocationInclude.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/__tests__/MapControlGeolocationInclude.test.ts) (2 теста: регистрация компонента, слияние `extra` + `mapControlGeolocationAttrs` и `render`).
- Расширен [MapControlGeolocation.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/__tests__/MapControlGeolocation.test.ts) (проверка отсутствия `icon`/`loading` на нативной кнопке и реактивных переходов `aria-busy="true"` / `disabled` на отложенном промисе).

**Результат проверки**: Vitest `MapControlGeolocation/__tests__` — 5 файлов, 12/12 тестов пройдено; ESLint — 0 ошибок и 0 предупреждений.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

### `P3` — Заметка по вспомогательным файлам и `expose.loading`
1. **`props.ts` (`disabled` в `MapControlGeolocationPropsBasic` и `MapControlGeolocationPropsToken`)**:
   - **Файл**: `packages/constructor/src/constructors/MapControlGeolocation/props.ts:15-46`
   - **Пояснение**: `disabled?: boolean` присутствует и в `MapControlGeolocationPropsToken` (генерируется из `properties.json`), и в `MapControlGeolocationPropsBasic`, что необходимо для типизации `MapControlGeolocation.ts` и `MapControlGeolocationInclude.ts` (`MapControls` передаёт `disabled: this.isDisabled()` через `extra`).
2. **`types.ts` (`MapControlGeolocationExpose.loading: Ref<boolean>`)**:
   - **Файл**: `packages/constructor/src/constructors/MapControlGeolocation/types.ts:33`
   - **Пояснение**: Как отмечено в отчёте `code_review_MapControlGeolocation.md`, `expose.loading` сохраняет тип `Ref<boolean>` (локальный `action.loading`) для совместимости публичного контракта, тогда как UI-состояние кнопки через `isLoading()` учитывает также родительский `MapContext.isLocating()`.
