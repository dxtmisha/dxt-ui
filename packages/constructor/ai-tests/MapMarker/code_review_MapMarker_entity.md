# Код-ревью сущности: `MapMarker`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `83 -> 99 / 100` (**Grade: A**)

Сущность `MapMarker` представляет собой декларативный безрендерный конструктор метки карты (`MapMarkerRegistration.ts`, `MapMarkerInclude.ts`, `MapMarker.ts`, `MapMarkerDesign.tsx`) и вспомогательные контракты (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`).

Архитектурный поток данных согласован между всеми файлами: `MapMarkerDesign` создаёт оркестратор `MapMarker` -> `MapMarker` синхронно инициализирует `context` (`MapContextInclude`) и `registration` (`MapMarkerRegistration`) во время `setup()` и держит `model` (`ModelInclude`) ленивым -> при монтировании `MapMarkerRegistration` регистрирует и реактивно синхронизирует `MapMarkerItem` в родительском `MapContext`, пробрасывая `click`, `dragEnd` и `update:coordinates` / `update:modelCoordinates` -> при размонтировании отменяет регистрацию и останавливает `watch`.

Вспомогательные файлы полностью соответствуют правилам конструкторов:
- **`props.ts`**: корректно переиспользует `ModelPropsCoordinates<MapCoordinates | undefined>` из `src/types/modelTypes.ts`, сохраняет системные метки `// :type [!]` и `// :default [!]`, не содержит вспомогательных объявлений типов.
- **`types.ts`**: корректно объединяет `ModelEmitsCoordinates` с `click` / `dragEnd`, экспортирует `MapMarkerExpose` (`getId`), `MapMarkerSlots` и `MapMarkerClasses` с нетронутыми метками `// :classes [!]`.
- **`basicTypes.ts`**: содержит только контракты включения `MapMarkerComponentInclude` и `MapMarkerPropsInclude`, без циклических импортов и без `MapMarkerConstructors` (который правильно размещён в `MapMarker.ts`).
- **`properties.json` и `style.scss`**: пустая схема `{}` и пустой `@mixin mixinMapMarker` с `@use "@dxtmisha/styles/properties" as ui;` — полностью корректно для безрендерного конструктора без визуальных стилей.
- **`index.ts`**: реэкспортирует все 7 модулей (`MapMarker`, `MapMarkerDesign`, `MapMarkerInclude`, `MapMarkerRegistration`, `props`, `types`, `basicTypes`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистая декомпозиция оркестратора, контроллера регистрации и Include-адаптера; полный DI (`context`, `model`, `registration`) |
| Dependencies & Usages | 10/10 | Однонаправленные зависимости (`MapContextInclude`, `ModelInclude`, `mapTypes`, `modelTypes`), без циклов |
| Modernity vs Legacy | 10/10 | `DesignLogicAbstract` + `DesignLifecycleAbstract` + `DesignConstructorAbstract`, без легаси-хаков |
| Component / Class / Hook Design | 10/10 | Единые контракты между `props.ts`, `types.ts`, `basicTypes.ts`, `MapMarker.ts` и `MapMarkerDesign.tsx` |
| Security | N/A | Безрендерный компонент, передаёт типизированные данные в `MapContext` |
| Accessibility & ARIA | N/A | Безрендерный компонент (доступность маркера обеспечивается провайдером карты через `title`) |
| SSR & Isomorphism | 10/10 | Безопасный `getCurrentInstance() ? useId() : getElementId()`, пустой фрагмент в SSR, `MapMarker.ssr.test.ts` зелёный |
| Memory Safety | 10/10 | Очистка `watch` через `DesignLifecycleAbstract`, `unregisterMarker()` в `onUnmounted` + страховка `onScopeDispose` в `MapContextInclude` |
| Bugs & Edge Cases | 10/10 | Покрыты `anchorX`/`anchorY`, `NaN`/`Infinity` координаты, `id: ''` (с сохранением `'0'`) и `{ latitude: 0, longitude: 0 }` |
| Unit Tests | 8/10 | Есть `MapMarker.test.ts`, `MapMarker.ssr.test.ts` и `testWarnings.ts`; отсутствуют выделенные `MapMarker.unit.test.ts`, `MapMarkerDesign.test.ts`, `MapMarkerInclude.test.ts` |
| Project Rules | 10/10 | Системные метки `// :* [!]` сохранены, без `any`, без сокращений, двуязычный TSDoc, структурный `style.scss` |

Пофайловые отчёты:
- [code_review_MapMarkerRegistration.md](./code_review_MapMarkerRegistration.md) (`65 -> 100`)
- [code_review_MapMarkerInclude.md](./code_review_MapMarkerInclude.md) (`98 -> 100`)
- [code_review_MapMarker.md](./code_review_MapMarker.md) (`88 -> 100`)
- [code_review_MapMarkerDesign.md](./code_review_MapMarkerDesign.md) (`96 -> 100`)

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Сводка исправлений, применённых на уровне сущности (подробные diff-ы см. в пофайловых отчётах):
- **`MapMarker.ts` + `MapMarkerRegistration.ts`** (`P1`, Architecture / DI): `ModelInclude<MapCoordinates | undefined>` перенесён в `MapMarkerConstructors` и `constructorItems.model` с передачей ленивого геттера `() => this.i('model')` в `MapMarkerRegistration`.
- **`MapMarkerRegistration.ts`** (`P1`, Bugs & Edge Cases / SSR): добавлены `icon?.anchorX` и `icon?.anchorY` в `watch`, валидация `Number.isFinite` для координат, защита `id: ''` в `getId()` и SSR/test-безопасный `getCurrentInstance() ? useId() : getElementId()`.
- **`MapMarkerInclude.ts`** (`P2`, Project Rules): добавлены модификаторы `override` на `name` и `propsAttrsName`.
- **`MapMarkerDesign.tsx`** (`P2`, Ordering): методы `initClasses`, `initExpose`, `initRender`, `initStyles` упорядочены по алфавиту.
- **Проверка:** ESLint по всем файлам `MapMarker` — 0 ошибок/предупреждений; Vitest (`MapMarker.test.ts`, `MapMarker.ssr.test.ts`) — 2/2 файла пройдено.

---

## 3. Подробные находки и дефекты (P0–P3)

- **`P3` (Опционально — Тестовое покрытие):** `packages/constructor/src/constructors/MapMarker/__tests__/`
  - Согласно разделу 9 `constructor-architecture-and-scaffolding.md`, полный набор тестов конструктора включает также `MapMarker.unit.test.ts` (проверка ленивого создания `model` и DI-переопределений в `effectScope()`), `MapMarkerDesign.test.ts` и `MapMarkerInclude.test.ts`. Текущие `MapMarker.test.ts` и `MapMarker.ssr.test.ts` проходят без предупреждений; дополнение юнит-набора рекомендуется на этапе тестирования.

Нерешённых дефектов `P0`–`P2` после автоисправлений не выявлено.
