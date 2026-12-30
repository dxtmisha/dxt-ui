# Код-ревью сущности: `MapOverlay`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `88 -> 99 / 100` (**Grade: A**)

Сущность `MapOverlay` реализует декларативный безрендерный конструктор геометрических слоёв карты (`polyline`, `polygon`, `circle`), включающий логические файлы (`MapOverlayRegistration.ts`, `MapOverlayInclude.ts`, `MapOverlay.ts`, `MapOverlayDesign.tsx`) и вспомогательные контракты (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`).

Архитектурный поток данных согласован и прозрачен: `MapOverlayDesign` создаёт `MapOverlay` -> `MapOverlay` синхронно инициализирует `context` (`MapContextInclude`) и `registration` (`MapOverlayRegistration`) во время `setup()` -> при монтировании `MapOverlayRegistration` валидирует геометрию (минимум 2 точки для `polyline`, 3 для `polygon`, конечные `center` и положительный `radius` для `circle`), регистрирует `MapOverlayItem` в `MapContext`, реактивно отслеживает изменения пропов (включая глубокие изменения `points`) и удаляет слой при размонтировании.

Проверка вспомогательных файлов:
- **`props.ts`**: строгая типизация всех пропов геометрии и стилей, использование `readonly MapCoordinates[]`, сохранены системные метки `// :type [!]` и `// :default [!]`, дефолт `type: 'polyline'`, без посторонних объявлений типов.
- **`types.ts`**: `MapOverlayComponents`, `MapOverlayEmits`, `MapOverlayExpose` (`getId`), `MapOverlaySlots`, `MapOverlayClasses` с нетронутыми системными метками `// :classes [!]`.
- **`basicTypes.ts`**: содержит только лёгкие контракты включения `MapOverlayComponentInclude` и `MapOverlayPropsInclude`; `MapOverlayConstructors` правильно объявлен в `MapOverlay.ts`.
- **`properties.json` и `style.scss`**: пустая схема `{}` и пустой `@mixin mixinMapOverlay` с `@use "@dxtmisha/styles/properties" as ui;` — корректно для безрендерного конструктора.
- **`index.ts`**: полный реэкспорт всех 7 модулей (`MapOverlay`, `MapOverlayDesign`, `MapOverlayInclude`, `MapOverlayRegistration`, `props`, `types`, `basicTypes`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистая декомпозиция без дублирования и циклических зависимостей |
| Dependencies & Usages | 10/10 | Однонаправленные зависимости (`MapContextInclude`, `mapTypes`), полный DI |
| Modernity vs Legacy | 10/10 | `DesignLogicAbstract` + `DesignLifecycleAbstract` + `DesignConstructorAbstract` |
| Component / Class / Hook Design | 10/10 | Контракты `props.ts`, `types.ts`, `basicTypes.ts` полностью согласованы с логикой |
| Security | N/A | Безрендерный компонент, передаёт типизированную геометрию в `MapContext` |
| Accessibility & ARIA | N/A | Безрендерный компонент |
| SSR & Isomorphism | 10/10 | Безопасный `getCurrentInstance() ? useId() : getElementId()`, пустой фрагмент в SSR, `MapOverlay.ssr.test.ts` зелёный |
| Memory Safety | 10/10 | Очистка `watch` через `DesignLifecycleAbstract`, `unregisterOverlay()` в `onUnmounted` + страховка `onScopeDispose` в `MapContextInclude` |
| Bugs & Edge Cases | 10/10 | Валидируются `NaN`/`Infinity` в `radius`, `center` и вершинах `points`, пустой `id: ''` (с сохранением `'0'`), нулевые `weight`/`opacity` через `??` |
| Unit Tests | 8/10 | Есть `MapOverlay.test.ts`, `MapOverlay.ssr.test.ts` и `testWarnings.ts`; отсутствуют выделенные `MapOverlay.unit.test.ts`, `MapOverlayDesign.test.ts`, `MapOverlayInclude.test.ts` |
| Project Rules | 10/10 | Системные метки `// :* [!]` сохранены, без `any`, без сокращений, двуязычный TSDoc, структурный `style.scss` |

Пофайловые отчёты:
- [code_review_MapOverlayRegistration.md](./code_review_MapOverlayRegistration.md) (`76 -> 100`)
- [code_review_MapOverlayInclude.md](./code_review_MapOverlayInclude.md) (`98 -> 100`)
- [code_review_MapOverlay.md](./code_review_MapOverlay.md) (`100 / 100`)
- [code_review_MapOverlayDesign.md](./code_review_MapOverlayDesign.md) (`96 -> 100`)

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Сводка исправлений, применённых на уровне сущности (подробные diff-ы см. в пофайловых отчётах):
- **`MapOverlayRegistration.ts`** (`P1`, Bugs & Edge Cases / SSR): безопасный `getCurrentInstance() ? useId() : getElementId()`, валидация конечности чисел `Number.isFinite` для `radius`, `center` и всех точек `points` (`isValidCoordinates()`), защита от пустой строки `id: ''` в `getId()`.
- **`MapOverlayInclude.ts`** (`P2`, Project Rules): добавлены модификаторы `override` на `name` и `propsAttrsName`.
- **`MapOverlayDesign.tsx`** (`P2`, Ordering): методы `initClasses`, `initExpose`, `initRender`, `initStyles` упорядочены по алфавиту.
- **Проверка:** ESLint по всем файлам `MapOverlay` — 0 ошибок/предупреждений; Vitest (`MapOverlay.test.ts`, `MapOverlay.ssr.test.ts`) — 2/2 файла пройдено.

---

## 3. Подробные находки и дефекты (P0–P3)

- **`P3` (Опционально — Тестовое покрытие):** `packages/constructor/src/constructors/MapOverlay/__tests__/`
  - Рекомендуется дополнить набор выделенными тестами `MapOverlay.unit.test.ts` (проверка ветвлений `polyline`/`polygon`/`circle` и некорректной геометрии в `effectScope()`), `MapOverlayDesign.test.ts` и `MapOverlayInclude.test.ts`. Текущие `MapOverlay.test.ts` и `MapOverlay.ssr.test.ts` проходят без предупреждений.

Нерешённых дефектов `P0`–`P2` после автоисправлений не выявлено.
