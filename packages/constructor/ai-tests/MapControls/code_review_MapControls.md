# Код-ревью: `MapControls.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A — 75 → 100 / 100** (исправлены 2 неповеденческих бага `P1` и применены 2 улучшения `P2`)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Файл**: [MapControls.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/MapControls.ts)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract`, ленивые `constructorItems` с `canCreate`, синхронный `this.i('context')` в `constructor` для привязки Vue `inject` |
| Dependencies & Usages | A | Все зависимости (`MapContextInclude`, `MapControl*Include`, `TextInclude`, `AriaStaticInclude`) импортированы корректно и отсортированы по алфавиту |
| Modernity vs Legacy | A | Строгий TypeScript, `ConstrBind`/`AriaList`, `ErrorCenter.on(...)` вместо необработанных отклонений промисов |
| Component / Class / Hook Design | A | Канонические ключи `MapControlsConstructors`, единый источник истины для предикатов `isFitMarkersDisabled()` и `is*Shown()` |
| Security | A | Отсутствуют XSS/инъекции и небезопасные операции |
| Accessibility & ARIA | A | `role="toolbar"`, локализованный `aria-label` через `TextInclude`, `aria-orientation`, `aria-disabled`, `aria-pressed` и динамический `aria-label` на кнопке fullscreen |
| SSR & Isomorphism | A | Полностью изоморфный оркестратор без DOM-глобалов и глобального состояния |
| Memory Safety | A | Нет утечек, подписок или таймеров |
| Bugs & Edge Cases | A | Устранён обход блокировки `onFitMarkers` при отсутствии меток в `MapContext` и риск `UnhandledPromiseRejection` в `onToggleFullscreen` |
| Unit Tests | A | Создан [MapControls.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControls/__tests__/MapControls.unit.test.ts) (2/2 теста пройдено, 0 предупреждений) |
| Project Rules | A | Двуязычный JSDoc (EN / RU), строгий алфавитный порядок членов и методов (`get` -> `is*` -> `on*`), отсутствие сокращений |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

### Исправление 1 — Защита `onFitMarkers` от срабатывания при отсутствии меток в `MapContext`
- **Файл и строки**: `packages/constructor/src/constructors/MapControls/MapControls.ts:179-189`, `226-237`, `292-302`
- **Критичность**: `P1` (неповеденческий баг рассогласования состояния `disabled` и обработчика)
- **Категория**: Bugs & Edge Cases
- **Обоснование**: В `fitMarkersButtonBinds` кнопка помечалась отключённой при `this.isDisabled() || (context.hasContext() && !context.hasMarkers())`, однако `onFitMarkers` проверял только `this.isDisabled()`. При программном вызове или использовании пользовательской кнопки без подавления клика на `disabled` происходил нежелательный вызов `context.fitMarkers()` и эмиссия события `'fitMarkers'` при отсутствии меток на карте. Выделен общий предикат `isFitMarkersDisabled()`, используемый и в `fitMarkersButtonBinds`, и в `onFitMarkers`.
- **Diff**:
```diff
   get fitMarkersButtonBinds(): ConstrBind {
-    const context = this.i('context')
-
     return {
       ...AriaStaticInclude.label(this.i('text').mapFitMarkers),
       type: 'button',
       icon: this.props.iconFitMarkers,
-      disabled: this.isDisabled() || (context.hasContext() && !context.hasMarkers()),
+      disabled: this.isFitMarkersDisabled(),
       onClick: this.onFitMarkers
     }
   }
...
+  isFitMarkersDisabled(): boolean {
+    const context = this.i('context')
+
+    return this.isDisabled() || (context.hasContext() && !context.hasMarkers())
+  }
...
   readonly onFitMarkers = (): void => {
-    if (this.isDisabled()) {
+    if (this.isFitMarkersDisabled()) {
       return
     }
```
- **Результат проверки**: Проверено тестом в `MapControls.unit.test.ts` (при `hasMarkers() === false` в `MapContext` `onFitMarkers()` не вызывает `context.fitMarkers()` и не эмитит `'fitMarkers'`; в автономном режиме без `MapContext` кнопка остаётся активной).

### Исправление 2 — Обработка отклонения промиса `toggleFullscreen()` через `ErrorCenter`
- **Файл и строки**: `packages/constructor/src/constructors/MapControls/MapControls.ts:2-10`, `309-322`
- **Критичность**: `P1` (неповеденческий баг — необработанное отклонение асинхронного вызова)
- **Категория**: Bugs & Edge Cases / Project Rules (`ErrorCenter`)
- **Обоснование**: Вызов `void this.i('context').toggleFullscreen()` не перехватывал отклонение промиса. При отказе браузерного Fullscreen API или пользовательской реализации `MapContext.toggleFullscreen()` возникал `UnhandledPromiseRejection`. Добавлен `.catch(...)` с маршрутизацией в `ErrorCenter.on({ group: 'maps', code: 'mapFullscreen', details: error })` (идентично `MapEngine.ts`), при сохранении синхронной эмиссии `'fullscreenToggle'`.
- **Diff**:
```diff
     const nextState = !this.isFullscreen()
-    void this.i('context').toggleFullscreen()
+    void this.i('context').toggleFullscreen().catch((error) => {
+      ErrorCenter.on({
+        group: 'maps',
+        code: 'mapFullscreen',
+        details: error
+      })
+    })
     this.emits?.('fullscreenToggle', nextState)
```
- **Результат проверки**: Проверено тестом в `MapControls.unit.test.ts` с отклоняющимся `toggleFullscreenSpy` — ошибка перехвачена и доставлена в `ErrorCenter` без необработанных исключений.

### Исправление 3 — Выделение предикатов видимости `isGeolocationShown` / `isMapTypeShown` / `isScaleShown` / `isZoomShown`
- **Файл и строки**: `packages/constructor/src/constructors/MapControls/MapControls.ts:71-110`, `250-285`
- **Критичность**: `P2`
- **Категория**: Architecture & Modularity / DRY
- **Обоснование**: Правила видимости авто-контролов (`showZoom !== false`, `Boolean(showGeolocation)`, `Boolean(showMapType)`, `Boolean(showScale)`) переиспользуются как в `constructorItems[*].canCreate`, так и в `MapControlsDesign.renderAutoControls()` для исправления реактивного скрытия ранее созданных контролов. Вынесены в публичные методы `is*Shown()` в алфавитном порядке подгруппы `is*`.
- **Diff**:
```diff
     mapControlGeolocation: {
       item: MapControlGeolocationInclude,
-      canCreate: () => Boolean(this.props.showGeolocation) && Boolean(this.components?.is('mapControlGeolocation')),
+      canCreate: () => this.isGeolocationShown() && Boolean(this.components?.is('mapControlGeolocation')),
```
- **Результат проверки**: Проверено в `MapControls.unit.test.ts` и `MapControls.test.ts`.

### Исправление 4 — Уточнение двуязычного JSDoc конструктора для синхронной инициализации `context`
- **Файл и строки**: `packages/constructor/src/constructors/MapControls/MapControls.ts:119-134`
- **Критичность**: `P2`
- **Категория**: Project Rules / JSDoc
- **Обоснование**: Документирован инвариант синхронного вызова `this.i('context')` в конструкторе во время `setup`, чтобы `inject` гарантированно связывался с родительским `Map` (по аналогии с `MapControlZoom.ts`).
- **Результат проверки**: ESLint — 0 ошибок и 0 предупреждений.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний уровней `P0`–`P3` нет.
