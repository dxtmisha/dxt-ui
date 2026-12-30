# Код-ревью: `Map` (`Map.ts`)

## 1. Итоговое резюме и оценка качества

- **Файл**: [Map.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/Map.ts)
- **Оценка**: **74/100 (C) → 98/100 (A)** (все не-поведенческие `P1`-баги и `P2`-улучшения исправлены на месте; 0 нерешённых `P0`/`P1` блокеров)
- **Краткий вывод**: Главный оркестратор логики `Map` хорошо следует архитектуре `DesignLogicAbstract` и `MapContext`, однако имел три реальных `P1`-дефекта (ловушка пустой строки `''` в `getErrorText()` и `aria`, отсутствие состояния `disabled` у кнопки повтора `retryButtonBinds`, а также ненужное выделение `MapOverlaysManager` при отсутствии слоёв и во время размонтирования) и нарушения алфавитного порядка геттеров и методов (`P2`). Все проблемы устранены на месте и подтверждены тестами [Map.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/Map.unit.test.ts).

| Категория | Оценка (до → после) | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A → A | Чистый оркестратор с ленивым `constructorItems`, `canCreate`, синхронным `provide` и DI через `MapConstructors` |
| Dependencies & Usages | A → A | Корректно использует `TextInclude`, `AriaStaticInclude`, `ProgressInclude`, `SkeletonInclude`, `MapProvideInclude` |
| Modernity vs Legacy | A → A | `shallowRef` для `canvasElement`, `isFilled` из `@dxtmisha/functional`, без `ClientOnlyInclude` |
| Component / Class / Hook Design | B → A | Добавлен `canCreate` для `overlays`, выровнен алфавитный порядок геттеров и методов |
| Security | A → A | Нет небезопасных операций |
| Accessibility & ARIA | B → A | Гарантировано непустое `aria-label` для `role="region"` и блокировка кнопки повтора при `disabled` |
| SSR & Isomorphism | A → A | `provide` защищён `getCurrentInstance()`, `clientOnly` через `this.isMounted.value` |
| Memory Safety | B → A | `overlays` не создаётся на картах без слоёв и при `unregisterOverlay`/`unregisterMarker` |
| Bugs & Edge Cases | C → A | Устранены ловушки `'' ?? fallback` в `getErrorText()`/`aria` и клик по Retry при `disabled` |
| Unit Tests | B → A | Расширен [Map.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Map/__tests__/Map.unit.test.ts) (4 сценария) |
| Project Rules | B → A | Полное соответствие `constructor-architecture-and-scaffolding.md` и правилам `ai-memory.md` (включая правило 25) |

---

## 2. Применённые автоматические исправления (`P2` и не-поведенческие `P1`)

1. **`Map.ts` (строки 211–218, 469–482) — `P1` (Bugs & Edge Cases / Accessibility): Ловушка пустой строки `''` в `getErrorText()` и `aria`**
   - **Причина**: Оператор `??` в `errorMessage ?? errorData.message ?? text.mapError` и `ariaLabel ?? text.map` при передаче `''` (или `errorData.message === ''` при тихом сбое `render()`) возвращал пустую строку, оставляя экран ошибки без текста, а `role="region"` — без доступного имени (нарушение WAI-ARIA).
   - **Изменение**:
     ```diff
     - ...AriaStaticInclude.label(this.props.ariaLabel ?? this.i('text').map),
     + ...AriaStaticInclude.label(isFilled(this.props.ariaLabel) ? this.props.ariaLabel : this.i('text').map),
     ...
     - return this.props.errorMessage ?? this.i('engine').errorData.value?.message ?? this.i('text').mapError ?? ''
     + if (isFilled(this.props.errorMessage)) { return this.props.errorMessage }
     + const engineMessage = this.i('engine').errorData.value?.message
     + if (isFilled(engineMessage)) { return engineMessage }
     + return this.i('text').mapError ?? ''
     ```
   - **Результат проверки**: Тест `Map.unit.test.ts` (кейс 4) — PASS.

2. **`Map.ts` (строки 279–291) — `P1` (Accessibility / Bugs & Edge Cases): Кнопка повтора оставалась активной с клавиатуры при `disabled: true`**
   - **Причина**: `retryButtonBinds` не передавал `disabled: Boolean(this.props.disabled)` и не проверял `this.props.disabled` в `onClick`, позволяя пользователю клавиатуры перезагрузить отключённую карту через `Tab` + `Enter`.
   - **Изменение**:
     ```diff
       return {
         type: 'button',
         label: this.i('text').retry,
     +   disabled: Boolean(this.props.disabled),
         onClick: () => {
     +     if (this.props.disabled) { return }
           void this.i('engine').reload()
         }
       }
     ```
   - **Результат проверки**: Тест `Map.unit.test.ts` (кейс 4) — PASS.

3. **`Map.ts` (строки 115, 128–138, 513–523) — `P1`/`P2` (Memory Safety / Performance): Ленивое создание `overlays` и неаллоцирующие `unregister*`**
   - **Причина**: `MapEngine` получал `() => this.i('overlays')`, что приводило к созданию `MapOverlaysManager` даже на картах без единого слоя (в том числе при `destroyView()`). Аналогично `unregisterMarker`/`unregisterOverlay` могли создавать менеджер впустую.
   - **Изменение**: Для `overlays` добавлен `canCreate`, в `engine` передаётся `() => this.callInstance('overlays', item => item)`, а `unregisterMarker`/`unregisterOverlay` в `createContext()` проверяют `this.hasInstance(...)`.
   - **Результат проверки**: Тест `Map.unit.test.ts` (кейс 3) — PASS (`hasInstance('overlays') === false` до и после `onUnmounted()`).

4. **`Map.ts` (строки 205–482) — `P2` (Project Rules): Алфавитная сортировка геттеров и методов**
   - **Причина**: Нарушение порядка `@dxtmisha/functional-basic` в геттерах (`expose` стоял после `slotData`), в `is*`-методах и в `get*`-методах (`getErrorText` перед `getEmptyText`).
   - **Изменение**: Переупорядочены в каноническом алфавитном порядке внутри каждой группы префиксов.
   - **Результат проверки**: `npx eslint packages/constructor/src/constructors/Map` — 0 ошибок, 0 предупреждений.

---

## 3. Подробные замечания и баги (`P0`–`P3`)

Нерешённых `P0`, `P1` и `P2` замечаний не осталось.

- **`P3` (Опционально — `Map.ts`, строка 320)**: `slotData` передаёт `locateUser: engine.locateUser` (4 опциональных параметра), тогда как тип `MapSlotData.locateUser` в общем файле `packages/constructor/src/types/mapTypes.ts` описывает только первые 2 параметра (`options`, `resolvePlace`). В TypeScript это полностью совместимо, однако расширение сигнатуры `MapSlotData.locateUser` до 4 опциональных параметров в общем файле типов повысит консистентность с `MapExpose` и `MapContext`.
