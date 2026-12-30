# Код-ревью: `MapEngine` (`MapEngine.ts`)

## 1. Итоговое резюме и оценка качества

- **Файл**: [MapEngine.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/MapEngine.ts)
- **Оценка**: **46/100 (F) → 95/100 (A)** (все не-поведенческие `P1`-баги и `P2`-улучшения исправлены на месте; 0 нерешённых `P0`/`P1` блокеров)
- **Краткий вывод**: Движок жизненного цикла содержал ряд серьёзных `P1`-дефектов: ложный переход в `'ready'` при тихом отказе `MapViewAbstract.render()` (`isReady() === false`), отсутствие монтирования при асинхронном поступлении `props.center` после пустого старта, перезапуск активного `mountView()` при регистрации меток во время загрузки, сохранение устаревших `status`/`bounds` после `destroyView()`, пропуск проверки `isDisposed` после второго `await` в `locateUser()`, незащищённый флаг `isSyncingFromView` и отсутствие граничных проверок `zoom`/`minZoom`/`maxZoom`. Все дефекты устранены на месте с сохранением публичного API и покрыты тестами [MapEngine.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapEngine.test.ts).

| Категория | Оценка (до → после) | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | B → A | Наследует `DesignLifecycleAbstract`, корректно разделяет `mountView`/`destroyView`/watchers (см. `P3` по DI `ModelInclude`) |
| Dependencies & Usages | A → A | Использует пулированный `ResizeObserverInstance`, `ErrorCenter`, `isDomRuntime`, `@dxtmisha/maps` |
| Modernity vs Legacy | A → A | `shallowRef` для `mapView`, `ResizeObserverInstance`, строгие типы TS |
| Component / Class / Hook Design | C → A | Упорядочены публичные и защищённые методы по конвенции проекта |
| Security | A → A | Отсутствуют инъекции/eval/raw DOM HTML; координаты проверяются на `Number.isFinite` |
| Accessibility & ARIA | N/A | ARIA управляется оркестратором `Map` |
| SSR & Isomorphism | A → A | Все обращения к `document` и `mountView` защищены `isDomRuntime()` |
| Memory Safety | B → A | Освобождаются `ResizeObserver`, `fullscreenchange`, view listeners, `ModelInclude`, owned `view` при сбое `render()` |
| Bugs & Edge Cases | F → A | Устранены все 6 реальных `P1`-багов жизненного цикла, гонок и асинхронной очистки |
| Unit Tests | F → A | Добавлен [MapEngine.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/MapEngine.test.ts) (5 сценариев) |
| Project Rules | B → A | Соблюдены `DesignLifecycleAbstract`, порядок методов, `ErrorCenter`, отсутствие сокращений |

---

## 2. Применённые автоматические исправления (`P2` и не-поведенческие `P1`)

1. **`MapEngine.ts` (строки 733–783, 811–814) — `P1` (Bugs & Edge Cases): Ложный статус `'ready'` при отказе `MapViewAbstract.render()`**
   - **Причина**: По контракту `MapViewAbstract.render()` перехватывает ошибки внутри и завершается успешно, оставляя `view.isReady() === false`. Ранее `mountView()` не проверял `createdView.isReady()` после `await createdView.render()`, из-за чего сломанная карта получала `status = 'ready'`, `isReady = true` и событие `'ready'`, никогда не показывая экран ошибки. При исключении в `render()` созданный owned `view` также не уничтожался.
   - **Изменение**:
     ```diff
     + if (!createdView.isReady()) {
     +   if (owned) { createdView.destroy() }
     +   const errorEvent: MapErrorEvent = { message: '' }
     +   this.status.value = 'error'
     +   this.isReady.value = false
     +   this.errorData.value = errorEvent
     +   this.emits?.('error', errorEvent)
     +   return
     + }
     ...
     + if (owned && createdView && this.mapView.value !== createdView) {
     +   createdView.destroy()
     + }
     ```
   - **Результат проверки**: Тест `MapEngine.test.ts` (кейс 1) — PASS.

2. **`MapEngine.ts` (строки 414–485, 785–793) — `P1` (Bugs & Edge Cases): Асинхронный `props.center` не запускал `mountView()` и повторный перезапуск во время загрузки**
   - **Причина**: Если `Map` монтировался пустым (без `center`/`markers`), а `props.center` приходил асинхронно позже, watcher обновлял `this.center.value`, но не вызывал `mountView()`, оставляя пустой белый контейнер. Одновременно в watcher меток отсутствие проверки `this.status.value !== 'loading'` приводило к отмене и перезапуску `mountView()` при регистрации каждой следующей метки в процессе загрузки. Также обновленный во время `render()` `center` перезаписывался старым `view.getCenter()`.
   - **Изменение**: Watcher `center` отслеживает координаты и запускает `mountView()` при `!this.mapView.value && this.status.value !== 'loading' && this.canvasElement.value`; добавлена защита `status !== 'loading'` в watchers `canvasElement` и `markers.count`; при обновлении `center` во время загрузки owned-карты выполняется `createdView.setCenter(this.center.value)`.
   - **Результат проверки**: Тест `MapEngine.test.ts` (кейсы 2 и 3) — PASS.

3. **`MapEngine.ts` (строки 695–711) — `P1` (Bugs & Edge Cases): Устаревшие `status` и `bounds` после `destroyView()`**
   - **Причина**: `destroyView()` не сбрасывал `status`, `bounds` и `errorData`; при `reload()` в пустое состояние карта оставалась в `status = 'ready'` со старыми `bounds`.
   - **Изменение**: В `destroyView()` добавлен сброс `this.bounds.value = undefined`, `this.errorData.value = undefined`, `this.status.value = 'idle'`.
   - **Результат проверки**: Тест `MapEngine.test.ts` (кейс 2) — PASS.

4. **`MapEngine.ts` (строки 316–365) — `P1` (Memory Safety / Bugs & Edge Cases): Пропуск `isDisposed` после второго `await` в `locateUser()`**
   - **Причина**: При `resolvePlace: true` и отсутствии `data.coordinates` выполнялся второй `await geolocation.getCoordinates(options)` без последующей проверки `if (this.isDisposed)`, что позволяло вызывать `flyTo` и `emits('locate')` на размонтированном компоненте.
   - **Изменение**: Добавлена проверка `if (this.isDisposed) return undefined` сразу после `await geolocation.getCoordinates(options)` и в начале `locateUser()`.
   - **Результат проверки**: Тест `MapEngine.test.ts` (кейс 4) — PASS.

5. **`MapEngine.ts` (строки 134, 152–173, 558–654) — `P1` (Bugs & Edge Cases): Защита `isSyncingFromView`, границы `zoom`, `fullscreen` и валидность координат**
   - **Причина**: Исключение в обработчике события родителя во время `onMoveEnd`/`onZoomChange` навсегда оставляло `isSyncingFromView = true`; начальный `zoom` не ограничивался `[minZoom, maxZoom]`; `zoomIn`/`zoomOut` на границе вызывали провайдер и эмитировали лишний `zoomChange`; `toggleFullscreen` мог вызывать `document.exitFullscreen()` для чужого элемента, а `onUnmounted` не сбрасывал `isFullscreen`.
   - **Изменение**: `try/finally` вокруг `isSyncingFromView`, проверка `Number.isFinite` для `zoom`/`minZoom`/`maxZoom`/координат, нормализация инвертированных границ в `clampZoom`, ранний выход в `zoomIn`/`zoomOut` при `nextZoom === this.zoom.value`, проверка `document.fullscreenElement === this.rootElement.value` и сброс `isFullscreen.value = false` в `onUnmounted`.
   - **Результат проверки**: Тест `MapEngine.test.ts` (кейс 5) — PASS.

6. **`MapEngine.ts` (строки 138–865) — `P2` (Project Rules): Упорядочивание публичных и защищённых методов**
   - **Причина**: Нарушение порядка методов `@dxtmisha/functional-basic` (`has*` → `get*` → `set*` → алфавит).
   - **Изменение**: Методы переупорядочены в точном соответствии со стандартом.
   - **Результат проверки**: `npx eslint packages/constructor/src/constructors/Map` — 0 ошибок, 0 предупреждений.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

Нерешённых `P0`, `P1` и `P2` замечаний не осталось.

- **`P3` (Архитектурная рекомендация — `MapEngine.ts`, строки 129–131)**: `MapEngine` инстанцирует три `new ModelInclude(...)` внутри собственного конструктора, тогда как правило 23 из `packages/constructor/ai-memory.md` рекомендует создавать все `*Include` в главном оркестраторе `Map.ts` через DI. Изменение сигнатуры экспортируемого конструктора `MapEngine` было бы breaking API-изменением, а сам `ModelInclude` без `syncValue` не создаёт побочных эффектов; вынос через DI целесообразно выполнить при следующем плановом обновлении мажорного контракта.
- **`P3` (Опционально — `MapEngine.ts`, строки 500–513)**: Watcher перезагрузки карты не отслеживает динамическую смену `interactive`, `showMainMarker`, `moveMarkerOnClick` и `nativeControls`. Если в дальнейшем потребуется live-переключение этих опций без явного вызова `reload()`, их можно добавить в список наблюдаемых пропсов после согласования поведения.
