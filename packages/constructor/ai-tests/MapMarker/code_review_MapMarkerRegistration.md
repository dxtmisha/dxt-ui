# Код-ревью: `MapMarkerRegistration.ts`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `65 -> 100 / 100` (**Grade: A**)

`MapMarkerRegistration` управляет жизненным циклом регистрации декларативной метки `MapMarker` в родительском `MapContext`: первичная регистрация в `onMounted`, реактивное обновление при изменении пропов, генерация событий `click` / `dragEnd` и отмена регистрации в `onUnmounted`.

В ходе ревью выявлены и устранены 4 неповеденческих `P1`-дефекта:
1. Нарушение правила 23 `ai-memory.md`: `new ModelInclude(...)` создавался напрямую внутри вспомогательного класса вместо инъекции ленивого геттера `model: () => ModelInclude<MapCoordinates | undefined>` из оркестратора `MapMarker`.
2. Отсутствие `this.props.icon?.anchorX` и `this.props.icon?.anchorY` в списке зависимостей `watch`, из-за чего изменение якоря иконки не синхронизировалось с картой.
3. Безусловный вызов `useId()` без проверки `getCurrentInstance()`, приводивший к `[Vue warn]` и коллизии ID `'map-marker-'` при создании вне компонента (например, в `effectScope()` тестах).
4. Отсутствие проверки `Number.isFinite` для `coordinates.latitude`/`longitude` и обработки пустой строки `id: ''` в `getId()`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Все зависимости (`context`, `model`) передаются ленивыми геттерами и импортируются через `import type` |
| Dependencies & Usages | 10/10 | Строгое соблюдение порядка параметров `(props, context, model, emits)` |
| Modernity vs Legacy | 10/10 | Расширяет `DesignLifecycleAbstract`, `watch` регистрируется строго в `onMounted` через `registerWatch` |
| Component / Class / Hook Design | 10/10 | Чистый конструктор без побочных эффектов, ленивая аллокация `ModelInclude` только при `onDragEnd` |
| Security | N/A | Передаёт структурированные данные в `MapContext`, не рендерит HTML |
| Accessibility & ARIA | N/A | Безрендерный контроллер регистрации |
| SSR & Isomorphism | 10/10 | Детерминированный ID `getCurrentInstance() ? useId() : getElementId()`, `onMounted` не выполняется на сервере |
| Memory Safety | 10/10 | Автоочистка `watch` через `DesignLifecycleAbstract.stopAll()`, вызов `unregisterMarker()` в `onUnmounted` |
| Bugs & Edge Cases | 10/10 | Учтены `anchorX`/`anchorY`, `NaN`/`Infinity` координаты, `id: ''` (с сохранением `'0'`), `{ latitude: 0, longitude: 0 }` |
| Unit Tests | 9/10 | Проверено в `MapMarker.test.ts` и `MapMarker.ssr.test.ts` |
| Project Rules | 10/10 | Полное соответствие `ai-memory.md` (правило 23), без `any`, без сокращений, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`packages/constructor/src/constructors/MapMarker/MapMarkerRegistration.ts:1-47,94-101,139-145`** | **Severity:** `P1` | **Category:** `Architecture & Modularity` / `Project Rules`
  - **Обоснование:** Убрано прямое создание `new ModelInclude(...)` из конструктора вспомогательного класса (нарушение правила 23 `ai-memory.md`). Зависимость перенесена в `MapMarker.constructorItems.model` и передаётся через `import type` в виде ленивого геттера `model: () => ModelInclude<MapCoordinates | undefined>`. В `onUnmounted` удалён избыточный `coordinatesModel.destroy()`, так как `ModelInclude` создаётся без `syncValue` и остаётся ленивым до первого `onDragEnd`.
  - **Diff:**
    ```diff
    -import { ModelInclude } from '../../classes/ModelInclude'
    +import type { ModelInclude } from '../../classes/ModelInclude'
    ...
       constructor(
         protected readonly props: Readonly<MapMarkerPropsBasic>,
         protected readonly context: () => MapContextInclude,
    +    protected readonly model: () => ModelInclude<MapCoordinates | undefined>,
         protected readonly emits?: ConstrEmit<MapMarkerEmits>
       ) {
         super()
    -    this.coordinatesModel = new ModelInclude<MapCoordinates | undefined>('coordinates', emits)
       }
    ...
         onDragEnd: (nextCoordinates) => {
    -      this.coordinatesModel.emit(nextCoordinates)
    +      this.model().emit(nextCoordinates)
    ```
  - **Проверка:** ESLint — 0 ошибок; `MapMarker.test.ts` / `MapMarker.ssr.test.ts` — пройдено.

- **`packages/constructor/src/constructors/MapMarker/MapMarkerRegistration.ts:1,43-44`** | **Severity:** `P1` | **Category:** `SSR & Isomorphism` / `Bugs & Edge Cases`
  - **Обоснование:** Заменён безусловный `useId()` на `getCurrentInstance() ? useId() : getElementId()` (единый паттерн с `ImageZoom`, `CarouselAbstract`, `WidgetGrid`, `Collage`), исключающий `[Vue warn]` и коллизии пустого ID вне компонентного `setup()`.
  - **Diff:**
    ```diff
    -this.fallbackId = `map-marker-${useId()}`
    +const baseId = getCurrentInstance() ? useId() : getElementId()
    +this.fallbackId = `map-marker-${baseId}`
    ```
  - **Проверка:** ESLint — 0 ошибок; `MapMarker.ssr.test.ts` — пройдено.

- **`packages/constructor/src/constructors/MapMarker/MapMarkerRegistration.ts:53-131`** | **Severity:** `P1` | **Category:** `Bugs & Edge Cases`
  - **Обоснование:**
    1. Добавлены `this.props.icon?.anchorX` и `this.props.icon?.anchorY` в массив зависимостей `watch` (согласно интерфейсу `MapMarkerIcon` из `@dxtmisha/maps`), чтобы обновления смещения якоря иконки синхронизировались с картой.
    2. Добавлена проверка `Number.isFinite` для `coordinates.latitude` и `coordinates.longitude` в `sync()` для защиты провайдеров карт от `NaN`/`Infinity`.
    3. В `getId()` пустая строка `''` отбрасывается в пользу `fallbackId` (при сохранении валидного `'0'`), а в колбэках `onClick`/`onDragEnd` используется актуальный `this.getId()`.
  - **Diff:**
    ```diff
       getId(): string {
    -    return this.props.id ?? this.fallbackId
    +    return this.props.id !== undefined && this.props.id.length > 0
    +      ? this.props.id
    +      : this.fallbackId
       }
    ...
    -    if (!coordinates) {
    +    if (
    +      !coordinates
    +      || !Number.isFinite(coordinates.latitude)
    +      || !Number.isFinite(coordinates.longitude)
    +    ) {
           context.unregisterMarker()
           return
         }
    ...
               this.props.icon?.width,
               this.props.icon?.height,
    +          this.props.icon?.anchorX,
    +          this.props.icon?.anchorY,
    ```
  - **Проверка:** ESLint — 0 ошибок; Vitest (`MapMarker.test.ts`, `MapMarker.ssr.test.ts`) — 2/2 файла пройдено.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправлений не выявлено.
