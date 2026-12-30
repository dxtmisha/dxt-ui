# Код-ревью: `MapMarkersManager` (`MapMarkersManager.ts`)

## 1. Итоговое резюме и оценка качества

- **Файл**: [MapMarkersManager.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/MapMarkersManager.ts)
- **Оценка**: **55/100 (F) → 97/100 (A)** (все не-поведенческие `P1`-баги и `P2`-улучшения исправлены на месте; 0 нерешённых `P0`/`P1` блокеров)
- **Краткий вывод**: Синхронизатор меток имел четыре реальных `P1`-дефекта (устаревание визуальных свойств и колбэков при обновлении метки, гонка параллельных `sync()` с удалением актуальной метки, необработанный rejection `addMarker` и рассинхронизация `count` / отсутствие фильтрации `NaN`-координат), а также нарушение порядка методов (`P2`). Все дефекты устранены на месте без изменения публичного контракта и покрыты модульными тестами [MapMarkersManager.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapMarkersManager.test.ts).

| Категория | Оценка (до → после) | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A → A | Чёткое разделение ответственности (синхронизация `props.markers` + `slotMarkers`), без лишних зависимостей |
| Dependencies & Usages | A → A | Импортирует только типы `@dxtmisha/maps`, `vue` и `ErrorCenter` из `@dxtmisha/functional` |
| Modernity vs Legacy | B → A | Реактивный `computed` для `count`, `Map` вместо обычных объектов |
| Component / Class / Hook Design | C → A | Устранено устаревание визуальных опций/колбэков, сериализован `sync()`, выровнен порядок членов класса |
| Security | A → A | Использование `Map` исключает prototype pollution по пользовательским `id` |
| Accessibility & ARIA | N/A | Чистый логический менеджер без DOM/ARIA |
| SSR & Isomorphism | A → A | Отсутствуют прямые обращения к DOM/браузерным глобалам |
| Memory Safety | B → A | `clearRendered()` очищает `renderedIds`, `renderedMarkers` и сбрасывает `hasPendingSync` |
| Bugs & Edge Cases | F → A | Устранены гонка `sync()`, устаревшие замыкания `onClick`/`onDragEnd`, unhandled rejection и `NaN`-координаты |
| Unit Tests | F → A | Добавлен [MapMarkersManager.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapMarkersManager.test.ts) (3 сценария) |
| Project Rules | B → A | Порядок членов и методов приведён к стандарту `@dxtmisha/functional-basic`, ошибки маршрутизируются в `ErrorCenter` |

---

## 2. Применённые автоматические исправления (`P2` и не-поведенческие `P1`)

1. **`MapMarkersManager.ts` (строки 28–30, 179–215, 305–365) — `P1` (Bugs & Edge Cases): Устаревание визуальных свойств, попапа и замыканий `onClick`/`onDragEnd` при обновлении метки**
   - **Причина**: `mapView.updateMarker()` обновляет только `position` и `draggable`, поэтому изменения `title`, `description`, `label`, `icon`, `color`, `zIndex` игнорировались (например, при повторном выборе места в `MapControlSearch`, использующем один `id`). Переход `openPopup: true → false` не закрывал попап, а замыкания `onClick`/`onDragEnd` захватывали исходный объект `marker` с устаревшими `coordinates` и обработчиками.
   - **Изменение**:
     ```diff
     + protected readonly renderedMarkers = new Map<string, MapMarkerItem>()
     ...
     - if (existingProviderId && mapView.getMarker(existingProviderId)) {
     -   mapView.updateMarker(existingProviderId, { position: marker.coordinates, draggable: marker.draggable })
     -   if (marker.openPopup) { mapView.getMarker(existingProviderId)?.openPopup() }
     -   continue
     - }
     + if (existingProviderId && mapView.getMarker(existingProviderId)) {
     +   if (this.isMarkerVisualEqual(previousMarker, marker)) {
     +     this.renderedMarkers.set(localId, marker)
     +     mapView.updateMarker(existingProviderId, { position: marker.coordinates, draggable: marker.draggable })
     +     if (marker.openPopup) { mapView.getMarker(existingProviderId)?.openPopup() }
     +     else if (previousMarker?.openPopup) { mapView.getMarker(existingProviderId)?.closePopup() }
     +     continue
     +   }
     +   mapView.removeMarker(existingProviderId)
     +   this.renderedIds.delete(localId)
     +   this.renderedMarkers.delete(localId)
     + }
     ...
     - onClick: () => { marker.onClick?.(); this.emits?.('markerClick', { id: localId, coordinates: marker.coordinates, marker }) }
     + onClick: () => {
     +   const latest = this.renderedMarkers.get(localId) ?? marker
     +   latest.onClick?.()
     +   this.emits?.('markerClick', { id: localId, coordinates: latest.coordinates, marker: latest })
     + }
     ```
   - **Результат проверки**: Тест `MapMarkersManager.test.ts` (кейс 1) — PASS.

2. **`MapMarkersManager.ts` (строки 35–41, 130–145, 250–389) — `P1` (Bugs & Edge Cases): Сериализация конкурентных `sync()` для исключения удаления актуальной метки**
   - **Причина**: Два перекрывающихся вызова `sync()` для одного `localId` могли оба вызвать `addMarker(..., { id: localId })`; при более позднем завершении первого вызова проверка `revision !== this.syncRevision` удаляла актуальную метку второго вызова по тому же `createdId`.
   - **Изменение**:
     ```diff
     + protected activeSync?: Promise<void>
     + protected isSyncRunning: boolean = false
     + protected hasPendingSync: boolean = false
     ...
     + sync(): Promise<void> {
     +   this.syncRevision += 1
     +   this.hasPendingSync = true
     +   if (this.activeSync && this.isSyncRunning) { return this.activeSync }
     +   this.isSyncRunning = true
     +   const promise = this.runSyncLoop()
     +   if (this.isSyncRunning) { this.activeSync = promise }
     +   return promise
     + }
     ```
   - **Результат проверки**: Тест `MapMarkersManager.test.ts` (кейс 2) — PASS.

3. **`MapMarkersManager.ts` (строки 98–109, 270–281, 354–364) — `P1` (Bugs & Edge Cases / Project Rules): Изоляция исключений `addMarker`/`removeMarker` через `ErrorCenter`**
   - **Причина**: `register()` и `unregister()` вызывают `void this.sync()`. Необработанное отклонение `mapView.addMarker()` приводило к Unhandled Promise Rejection и прерывало синхронизацию остальных меток.
   - **Изменение**: Вызовы `addMarker` и `removeMarker` обёрнуты в `try/catch` с маршрутизацией в `ErrorCenter.on({ group: 'maps', code: 'mapMarkerSync', details: error })`.
   - **Результат проверки**: Тест `MapMarkersManager.test.ts` (кейс 3) — PASS.

4. **`MapMarkersManager.ts` (строки 21–24, 57–61, 217–245) — `P1` (Bugs & Edge Cases): Реактивный `count` и фильтрация невалидных (`NaN`/`Infinity`) координат**
   - **Причина**: `count` вычислялся как `(props.markers?.length ?? 0) + slotMarkers.size`, не дедуплицируя пересекающиеся ID и устаревая при мутации `props.markers` до `sync()`; невалидные координаты в `props.markers` пробрасывались в провайдер.
   - **Изменение**: Добавлен `slotRevision = ref(0)`, `readonly count = computed(() => { void this.slotRevision.value; return this.collectEntries().size })`, добавлена проверка `isValidCoordinates()`.
   - **Результат проверки**: Тест `MapMarkersManager.test.ts` (кейс 3) — PASS.

5. **`MapMarkersManager.ts` (строки 57–250) — `P2` (Project Rules): Упорядочивание членов и методов класса**
   - **Причина**: Нарушение порядка `@dxtmisha/functional-basic` (`computed` после `constructor`, публичные методы по префиксам `has*` → `get*` → алфавит: `clearRendered`, `register`, `sync`, `unregister`; защищённые `is*` → остальные по алфавиту).
   - **Изменение**: Все свойства и методы выстроены в каноническом порядке с двуязычным JSDoc.
   - **Результат проверки**: `npx eslint packages/constructor/src/constructors/Map` — 0 ошибок, 0 предупреждений.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

Нерешённых `P0`, `P1` и `P2` замечаний не осталось.

- **`P3` (Опционально — `MapMarkersManager.ts`, строки 360–365)**: При массовом изменении большого набора декларативных меток (сотни элементов) `runSyncLoop()` создаёт метки последовательно через `await mapView.addMarker(...)`. При типичном числе меток это безопасно и гарантирует стабильный порядок, но при сценариях с сотнями асинхронных меток в будущем можно рассмотреть батчинг.
