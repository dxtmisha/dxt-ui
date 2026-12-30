# Код-ревью: `MapControlGeolocationAction.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A — 72 → 100 / 100** (исправлены 2 неповеденческих бага `P1` и 1 замечание `P2`)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Файл**: [MapControlGeolocationAction.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocationAction.ts)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Наследует `DesignLifecycleAbstract`, инкапсулирует асинхронный цикл геолокации и обработку ошибок через `ErrorCenter` |
| Dependencies & Usages | A | Получает `context: () => MapContextInclude` как чистую фабрику-геттер; использует `useMapGeolocation` из `@dxtmisha/maps` |
| Modernity vs Legacy | A | Строгий TS, удалено избыточное приведение типа `as PlaceAbstract<unknown> | undefined` |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён; `isActiveRequest(requestId)` надёжно защищает все асинхронные переходы |
| Security | A | Безопасная обработка ошибок через `ErrorCenter.on(...)` без прямых `console.*` |
| Accessibility & ARIA | N/A | Управляет реактивным состоянием `loading`, ARIA формируется в `MapControlGeolocation` |
| SSR & Isomorphism | A | Полностью SSR-безопасен (`useMapGeolocation` использует `ServerStorage`, `requestBrowserCoordinates` проверяет `isDomRuntime()`) |
| Memory Safety | A | Монотонный `requestId` + `isDisposed` полностью исключают сайд-эффекты (`flyTo`, `emits`, повторные запросы, мутацию `loading`) после размонтирования и при повторном монтировании |
| Bugs & Edge Cases | A | Исправлены гонки при размонтировании/перемонтировании и дублирующий вызов `getCoordinates` в ветке `resolvePlace` |
| Unit Tests | A | Создан [MapControlGeolocationAction.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/__tests__/MapControlGeolocationAction.test.ts) (7/7 пройдено) |
| Project Rules | A | Двуязычный JSDoc, отсутствие сокращений, централизованная обработка ошибок через `ErrorCenter` |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

### Исправление 1 — Полная защита от асинхронных гонок при размонтировании и повторном монтировании
- **Файл и строки**: `packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocationAction.ts:31-203`
- **Критичность**: `P1` (неповеденческий баг async race / unmount safety)
- **Категория**: Memory Safety / Bugs & Edge Cases
- **Обоснование**:
  1. Ранее при использовании `props.geolocation` внутри `Map` проверка `if (this.isDisposed)` выполнялась *после* `context.flyTo(payload.coordinates, this.props.zoom)` — размонтированный контрол всё равно перемещал камеру карты после завершения промиса.
  2. В `locateStandalone()` после `await geolocation.getPlace(...)` не проверялось размонтирование, из-за чего размонтированный компонент запускал дополнительный запрос `geolocation.getCoordinates(...)`.
  3. Вызов `locate()` после `onUnmounted()` (например, через сохранённый ref `expose.locate()`) не проверял `this.isDisposed`, устанавливал `this.loading.value = true` и не сбрасывал его в `finally`.
  4. При цикле `unmount -> remount` (`<KeepAlive>`) устаревший запрос из прошлого монтирования мог завершиться после старта нового и преждевременно сбросить `loading.value = false` или эмитировать устаревшие координаты.
  Добавлен монотонный счётчик `protected requestId: number = 0`, инкрементируемый при старте запроса и в `onUnmounted()`, с проверкой `isActiveRequest(requestId)` на входе и после каждого `await`.
- **Diff**:
```diff
+  /** Monotonic request generation token guarding stale async completions / Монотонный счётчик поколений запросов для защиты от устаревших ответов */
+  protected requestId: number = 0
...
-    if (context.isDisabled() || this.isLoading()) {
+    if (this.isDisposed || context.isDisabled() || this.isLoading()) {
       return undefined
     }

+    const currentRequestId = ++this.requestId
     this.loading.value = true
...
-        payload = await this.locateStandalone()
+        payload = await this.locateStandalone(currentRequestId)
+
+        if (!this.isActiveRequest(currentRequestId)) {
+          return undefined
+        }
...
   override readonly onUnmounted = (): void => {
     this.isDisposed = true
+    this.requestId += 1
     this.loading.value = false
   }
```
- **Результат проверки**: Все 4 сценария покрыты тестами в `MapControlGeolocationAction.test.ts` (7/7 пройдено).

### Исправление 2 — Исключение повторного вызова `getCoordinates` при `resolvePlace: true`
- **Файл и строки**: `packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocationAction.ts:175-194`
- **Критичность**: `P1` (неповеденческий баг дублирующего вызова геолокации)
- **Категория**: Bugs & Edge Cases
- **Обоснование**: Если `props.resolvePlace` был `true`, `place.hasData()` возвращал `true`, `data.coordinates` отсутствовали, а фолбэк `await geolocation.getCoordinates(...)` возвращал `undefined`, управление выходило из блока `if` и вызывало `await geolocation.getCoordinates(...)` повторно. Теперь при `!coordinates` метод сразу возвращает `undefined`.
- **Diff**:
```diff
       if (place && place.hasData()) {
         const data = place.toJSON()
         const coordinates = data.coordinates ?? await geolocation.getCoordinates(this.props.geolocationOptions)

-        if (coordinates) {
-          return {
-            coordinates,
-            place,
-            data: data.coordinates ? data : { ...data, coordinates }
-          }
+        if (!this.isActiveRequest(requestId) || !coordinates) {
+          return undefined
         }
+
+        return {
+          coordinates,
+          place,
+          data: data.coordinates ? data : { ...data, coordinates }
+        }
       }
```
- **Результат проверки**: Проверено тестом в `MapControlGeolocationAction.test.ts` (`expect(getCoordinatesSpy).toHaveBeenCalledTimes(1)`).

### Исправление 3 — Удаление избыточного приведения типа и неиспользуемого импорта `PlaceAbstract`
- **Файл и строки**: `packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocationAction.ts:7`, `176`
- **Критичность**: `P2`
- **Категория**: Dead Code / Typing Hygiene
- **Обоснование**: `MapGeolocationContract.getPlace` уже возвращает `Promise<PlaceAbstract<unknown> | undefined>`, поэтому приведение `as PlaceAbstract<unknown> | undefined` и импорт `type PlaceAbstract` были избыточны.
- **Diff**:
```diff
-import {
-  type PlaceAbstract,
-  useMapGeolocation
-} from '@dxtmisha/maps'
+import { useMapGeolocation } from '@dxtmisha/maps'
...
-      const place = await geolocation.getPlace(this.props.geolocationOptions) as PlaceAbstract<unknown> | undefined
+      const place = await geolocation.getPlace(this.props.geolocationOptions)
```
- **Результат проверки**: Vitest и ESLint пройдены без ошибок.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний уровней `P0`–`P3` нет.
