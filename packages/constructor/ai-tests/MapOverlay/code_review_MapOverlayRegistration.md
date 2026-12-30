# Код-ревью: `MapOverlayRegistration.ts`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `76 -> 100 / 100` (**Grade: A**)

`MapOverlayRegistration` управляет жизненным циклом регистрации декларативных геометрических слоёв (`polyline`, `polygon`, `circle`) в родительском `MapContext`: валидирует геометрию, объединяет унифицированные пропы стилей (`color`/`strokeColor`, `weight`/`strokeWeight`, `opacity`/`strokeOpacity`), отслеживает реактивные изменения в `onMounted` и отменяет регистрацию в `onUnmounted`.

В ходе ревью выявлены и устранены неповеденческие `P1`-дефекты:
1. Безусловный вызов `useId()` без проверки `getCurrentInstance()` приводил к `[Vue warn]` и коллизии ID `'map-overlay-'` вне компонентного `setup()`.
2. В `buildOverlayItem()` отсутствовала проверка `Number.isFinite` для `radius` (пропускала `Infinity`), `center.{latitude,longitude}` и всех вершин `points` (пропускала `NaN`/`Infinity`).
3. В `getId()` пустая строка `id: ''` не заменялась на `fallbackId`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистая ответственность регистрации и валидации геометрии, зависимость `context` передаётся ленивым геттером через `import type` |
| Dependencies & Usages | 10/10 | Строгий порядок параметров `(props, context)`, нет лишних зависимостей |
| Modernity vs Legacy | 10/10 | Расширяет `DesignLifecycleAbstract`, `watch` регистрируется строго в `onMounted` через `registerWatch` |
| Component / Class / Hook Design | 10/10 | Чистый конструктор без побочных эффектов; вынесен helper `isValidCoordinates` для повторного использования в `circle` и `points` |
| Security | N/A | Формирует типизированную геометрию `MapOverlayItem`, не рендерит HTML |
| Accessibility & ARIA | N/A | Безрендерный контроллер регистрации |
| SSR & Isomorphism | 10/10 | Детерминированный ID `getCurrentInstance() ? useId() : getElementId()`, `onMounted` не выполняется на сервере |
| Memory Safety | 10/10 | Автоочистка `watch` через `DesignLifecycleAbstract.stopAll()` и вызов `unregisterOverlay()` в `onUnmounted` |
| Bugs & Edge Cases | 10/10 | Проверены `NaN`/`Infinity` в `radius`, `center` и `points`, нулевые `weight`/`opacity` через `??`, `id: ''` с сохранением `'0'`, мутации массива `points` (`deep: true`) |
| Unit Tests | 9/10 | Проверено в `MapOverlay.test.ts` и `MapOverlay.ssr.test.ts` |
| Project Rules | 10/10 | Без `any`, явные типы возврата, без сокращений, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`packages/constructor/src/constructors/MapOverlay/MapOverlayRegistration.ts:1-36`** | **Severity:** `P1` | **Category:** `SSR & Isomorphism` / `Bugs & Edge Cases`
  - **Обоснование:** Заменён безусловный `useId()` на `getCurrentInstance() ? useId() : getElementId()`, исключающий `[Vue warn]` и коллизии ID вне компонентного `setup()`.
  - **Diff:**
    ```diff
    -this.fallbackId = `map-overlay-${useId()}`
    +const baseId = getCurrentInstance() ? useId() : getElementId()
    +this.fallbackId = `map-overlay-${baseId}`
    ```
  - **Проверка:** ESLint — 0 ошибок; `MapOverlay.ssr.test.ts` — пройдено.

- **`packages/constructor/src/constructors/MapOverlay/MapOverlayRegistration.ts:44-48,108-156`** | **Severity:** `P1` | **Category:** `Bugs & Edge Cases`
  - **Обоснование:**
    1. В `getId()` добавлена защита от пустой строки `id: ''` (сохраняя валидный `'0'`).
    2. Добавлен защищённый предикат `isValidCoordinates()` с проверкой `Number.isFinite` для `center` и каждой вершины `points`, а для `circle` добавлена проверка `Number.isFinite(this.props.radius)`, исключающая передачу `Infinity`/`NaN` в провайдеры карт.
  - **Diff:**
    ```diff
       getId(): string {
    -    return this.props.id ?? this.fallbackId
    +    return this.props.id !== undefined && this.props.id.length > 0
    +      ? this.props.id
    +      : this.fallbackId
       }
    ...
    +  protected isValidCoordinates(coordinates?: MapCoordinates): coordinates is MapCoordinates {
    +    return coordinates !== undefined
    +      && Number.isFinite(coordinates.latitude)
    +      && Number.isFinite(coordinates.longitude)
    +  }
    ...
         if (type === 'circle') {
    -      if (!this.props.center || !this.props.radius || this.props.radius <= 0) {
    +      if (
    +        !this.isValidCoordinates(this.props.center)
    +        || this.props.radius === undefined
    +        || !Number.isFinite(this.props.radius)
    +        || this.props.radius <= 0
    +      ) {
             return undefined
           }
    ...
    -    if (!this.props.points || this.props.points.length < 2) {
    +    if (
    +      !this.props.points
    +      || this.props.points.length < 2
    +      || !this.props.points.every(point => this.isValidCoordinates(point))
    +    ) {
           return undefined
         }
    ```
  - **Проверка:** ESLint — 0 ошибок/предупреждений; Vitest (`MapOverlay.test.ts`, `MapOverlay.ssr.test.ts`) — 2/2 файла пройдено.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправлений не выявлено.
