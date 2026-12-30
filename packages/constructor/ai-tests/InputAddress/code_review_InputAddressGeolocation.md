# Код-ревью: `InputAddressGeolocation.ts`

Файл: [InputAddressGeolocation.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputAddress/InputAddressGeolocation.ts)

## 1. Резюме и оценка качества

- **Оценка:** **B (83/100) → A (97/100)** после применения немедленных исправлений (1 неповеденческий `P1`, 4 `P2`; 0 нерешённых `P0`/`P1`, 1 опциональное `P3`).
- **Статус:** **Fast Track — пройдено** (`0` нерешённых блокеров `P0`/`P1`).

| Категория | Оценка (до → после) | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | A (96 → 98) | Чистая декомпозиция геолокации на базе `DesignLifecycleAbstract`, ленивые геттеры зависимостей |
| Dependencies & Usages | A (96 → 98) | Корректное использование `@dxtmisha/maps`, `ErrorCenter`, `AriaStaticInclude` |
| Modernity vs Legacy | A (95 → 98) | Убран лишний `as`-каст и неиспользуемый импорт |
| Component / Class / Hook Design | B (88 → 97) | Выровнен порядок методов, `buttonBinds` защищён от перезаписи `buttonAttrs.icon` значением `undefined` и учитывает `buttonAttrs.disabled` |
| Security | A (100) | Нет XSS/инъекций/утечек данных |
| Accessibility & ARIA | A (93 → 98) | `type="button"`, `aria-label` через `TextInclude`, добавлен `aria-busy="true"` во время поиска |
| SSR & Isomorphism | A (98) | Отсутствуют прямые обращения к `window`/`navigator` |
| Memory Safety | C (78 → 98) | Закрыты гонки после размонтирования/перемонтирования (`requestId` + `isDisposed`) |
| Bugs & Edge Cases | C (76 → 96) | Устранён пропуск `isDisposed` после второго `await getCoordinates()`, добавлена защита от `locate()` после unmount и при отключении поля в полёте |
| Unit Tests | C (75 → 98) | Добавлены юнит-тесты всех веток и гонок в `InputAddress.unit.test.ts` (9 тестов) |
| Project Rules | B (88 → 100) | Порядок методов приведён к `@dxtmisha/functional-basic`, двуязычный JSDoc, ноль сокращений |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

### Исправление 1 (`P1` — неповеденческий баг, Memory Safety / Bugs & Edge Cases)
- **Локация:** `InputAddressGeolocation.ts:45-225`
- **Причина:**
  1. Отсутствовала проверка `this.isDisposed` на входе `locate()`: вызов после размонтирования выставлял `loading.value = true`, а `finally` пропускал сброс при `this.isDisposed === true`, оставляя `loading` навсегда в `true`.
  2. После второго `await geolocation.getCoordinates(...)` внутри ветки `if (place && place.hasData())` отсутствовала проверка `this.isDisposed`, из-за чего размонтированный компонент вызывал `commitPlace()` и эмитировал `locate`/`select`.
  3. Отсутствовал монотонный счётчик поколений `requestId`: при сценарии `locate() → unmount → remount → locate()` завершение устаревшего запроса #1 могло сбрасывать `loading.value = false` активного запроса #2 или применять устаревший адрес.
  4. Если поле становилось `disabled`/`readonly` во время ожидания асинхронного геокодирования, `commitPlace()` частично применял данные в отключённое поле.
- **Diff:**
```diff
   /** Guard indicating the component has unmounted / Флаг размонтирования компонента */
   protected isDisposed: boolean = false
+
+  /** Monotonic request generation token guarding stale async completions / Монотонный счётчик поколений запросов для защиты от устаревших ответов */
+  protected requestId: number = 0
...
   async locate(domEvent?: Event): Promise<MapGeolocationEvent | undefined> {
-    if (!this.event().isEnabled() || this.loading.value) {
+    if (this.isDisposed || !this.event().isEnabled() || this.loading.value) {
       return undefined
     }
...
+    const currentRequestId = ++this.requestId
     this.loading.value = true

     try {
-      const place = await geolocation.getPlace(this.props.geolocationOptions) as PlaceAbstract<unknown> | undefined
+      const place = await geolocation.getPlace(this.props.geolocationOptions)

-      if (this.isDisposed) {
+      if (!this.isActiveRequest(currentRequestId) || !this.event().isEnabled()) {
         return undefined
       }

       if (place && place.hasData()) {
         const data = place.toJSON()
         const coordinates = data.coordinates ?? await geolocation.getCoordinates(this.props.geolocationOptions)
+
+        if (!this.isActiveRequest(currentRequestId) || !this.event().isEnabled()) {
+          return undefined
+        }
...
       const coordinates = await geolocation.getCoordinates(this.props.geolocationOptions)

-      if (this.isDisposed || !coordinates) {
+      if (!this.isActiveRequest(currentRequestId) || !this.event().isEnabled() || !coordinates) {
         return undefined
       }
...
     } catch (error) {
-      if (!this.isDisposed) {
+      if (this.isActiveRequest(currentRequestId)) {
...
     } finally {
-      if (!this.isDisposed) {
+      if (this.isActiveRequest(currentRequestId)) {
         this.loading.value = false
       }
     }
   }
...
   override readonly onUnmounted = (): void => {
     this.isDisposed = true
+    this.requestId += 1
     this.loading.value = false
   }
+
+  protected isActiveRequest(requestId: number): boolean {
+    return !this.isDisposed && this.requestId === requestId
+  }
```
- **Результат проверки:** Проверено тестами `InputAddress.unit.test.ts` (unmount mid-`getCoordinates`, post-unmount `locate()`, unmount/remount race, mid-flight `disabled`), 16/16 тестов пройдены, 0 ошибок ESLint.

### Исправление 2 (`P2` — Boundary Hygiene / Accessibility & ARIA)
- **Локация:** `InputAddressGeolocation.ts:82-97`
- **Причина:** В `buttonBinds` ключ `icon: this.props.iconGeolocation` при значении `undefined` перезаписывал `buttonAttrs.icon` при объединении через `mergeProps(this.props.buttonAttrs ?? {}, buttonBinds, ...)`; отсутствовал `aria-busy="true"` во время активного поиска (в отличие от `MapControlGeolocation`); также не учитывался явно переданный `buttonAttrs.disabled`.
- **Diff:**
```diff
   get buttonBinds(): ConstrBind {
     const label = this.text().mapGeolocation
+    const loading = this.loading.value

     return {
       ...AriaStaticInclude.label(label),
+      ...(loading ? AriaStaticInclude.busy(true) : {}),
       type: 'button',
-      icon: this.props.iconGeolocation,
-      loading: this.loading.value,
-      disabled: !this.event().isEnabled() || this.loading.value,
+      ...(this.props.iconGeolocation !== undefined ? { icon: this.props.iconGeolocation } : {}),
+      loading,
+      disabled: Boolean(this.props.buttonAttrs?.disabled) || !this.event().isEnabled() || loading,
       onClick: this.onClick
     }
   }
```
- **Результат проверки:** Проверено тестами `InputAddress.unit.test.ts` и `InputAddress.test.ts`.

### Исправление 3 (`P2` — Project Rules / Member Ordering & Typing Ergonomics)
- **Локация:** `InputAddressGeolocation.ts:10-12`, `InputAddressGeolocation.ts:100-210`
- **Причина:**
  1. Нарушен алфавитный порядок в группе оставшихся публичных методов (`onClick` находился перед `locate`, тогда как по правилам `@dxtmisha/functional-basic` должно быть `locate → onClick → onMounted → onUnmounted`).
  2. Удалён избыточный type assertion `as PlaceAbstract<unknown> | undefined` и ставший неиспользуемым импорт `PlaceAbstract` (`MapGeolocationContract.getPlace` уже возвращает `Promise<PlaceAbstract<unknown> | undefined>`).
  3. Параметр `onClick` расширен с `MouseEvent` до `Event` (без нарушения контракта `Button`, безопасно для клавиатурных/pointer событий).
- **Результат проверки:** `npx eslint packages/constructor/src/constructors/InputAddress` — 0 ошибок, 0 предупреждений.

---

## 3. Детальные замечания и баги (P0–P3)

### [P3] Повторный вызов `geolocation.getCoordinates(options)` при отказе GPS или `force: true`
- **Локация:** `InputAddressGeolocation.ts:154`
- **Описание:** Когда используется стандартный `MapGeolocation` и `getPlace(options)` возвращает `undefined` (например, пользователь отклонил разрешение геолокации или истёк таймаут GPS, либо передано `geolocationOptions: { force: true }` и обратное геокодирование вернуло пустой результат), fallback-вызов `await geolocation.getCoordinates(this.props.geolocationOptions)` запускает повторный запрос к `navigator.geolocation.getCurrentPosition`.
- **Почему не изменено автоматически:** Изменение аргументов `getCoordinates` (например, сброс `force: false`) или пропуск fallback-вызова изменяет контракт взаимодействия с внешними реализациями `MapGeolocationContract`, где `getPlace` может не заполнять кеш `getCoordinates`. Оставлено как `P3`-рекомендация для будущего согласования с `@dxtmisha/maps`.
