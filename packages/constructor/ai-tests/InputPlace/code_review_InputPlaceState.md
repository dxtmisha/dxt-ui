# Код-ревью: `InputPlaceState.ts`

## 1. Итоговое резюме и оценка качества

- **Файл**: [InputPlaceState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceState.ts)
- **Оценка**: **70 -> 97 / 100 (Grade A)**
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`; применены `2` неповеденческих `P1`-исправления и `2` `P2`-исправления)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 9/10 | Чёткий координатор состояния двойного `v-model`; `ModelInclude` создаются внутри (как в `FieldEventInclude`), что отмечено как `P3`. |
| Dependencies & Usages | 10/10 | Корректные зависимости от `ModelInclude`, `InputPlaceService` (через lazy getter) и `DesignLifecycleAbstract`. |
| Modernity vs Legacy | 10/10 | `shallowRef` для тяжёлых экземпляров `PlaceAbstract` и `PlaceSuggestion`, реактивные `ref` и `registerWatch` в `onMounted`. |
| Component / Class / Hook Design | 10/10 | После исправления корректно разделены эхо-обновления от ручного ввода и внешние программные обновления пропсов. |
| Security | 10/10 | Нет небезопасных операций, только типобезопасная синхронизация refs. |
| Accessibility & ARIA | N/A | Координатор состояния без DOM/ARIA. |
| SSR & Isomorphism | 10/10 | Начальное состояние инициализируется синхронно для SSR (`renderToString`), watcher регистрируется только в `onMounted`. |
| Memory Safety | 10/10 | `registerWatch` автоматически останавливается в `DesignLifecycleAbstract`, `placeModel.destroy()` и `coordinatesModel.destroy()` вызываются в `onUnmounted`. |
| Bugs & Edge Cases | 10/10 | Устранены стирание ввода пользователя в режиме `object` и залипание `selectedCoordinates`/`selectedPlace`/`selectedData`. |
| Unit Tests | 10/10 | Покрыто unit- и integration-тестами (`InputPlace.unit.test.ts`, `InputPlace.test.ts`), включая режим `object` и внешний сброс. |
| Project Rules | 10/10 | Порядок методов, двуязычный JSDoc, нет `any` и сокращений. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`InputPlaceState.ts:54,132-164,244-299`** — `P1` (`Bugs & Edge Cases` — неповеденческое исправление бага)
   - **Обоснование**: В режиме `valueMode: 'object'` (или при неуправляемом `v-model` с привязанным `v-model:place`) редактирование ранее выбранного места (например, нажатие `Backspace`: `'Hanoi'` -> `'Hano'`) эмитировало `update:modelValue(undefined)` / `update:place(undefined)`. Когда родитель реактивно обновлял проп в `undefined`, `watch` вызывал `syncFromProps()`, который безусловно выполнял `this.displayText.value = ''` и мгновенно стирал введённый пользователем текст.
   - **Diff**:
     ```diff
     +  protected pendingUserTextSync: boolean = false
     ...
        if (textValue !== currentExtracted) {
     +    this.pendingUserTextSync = textValue.length > 0 && (
     +      this.isObjectMode()
     +      || this.props.place !== undefined
     +      || this.props.modelPlace !== undefined
     +    )
     ...
        if (incomingValue === undefined) {
     -    this.displayText.value = ''
     +    if (this.pendingUserTextSync) {
     +      this.pendingUserTextSync = false
     +    } else {
     +      this.displayText.value = ''
     +    }
     ```
   - **Проверка**: Новый интеграционный тест в `InputPlace.test.ts` подтверждает сохранение `'Hano'` при `props.modelValue = undefined` и полную очистку при внешнем сбросе пропсов.

2. **`InputPlaceState.ts:241-300`** — `P1` (`Bugs & Edge Cases` — неповеденческое исправление бага)
   - **Обоснование**: В `syncFromProps()` при внешнем сбросе пропсов (`modelValue = undefined`, `place = undefined`, `coordinates = undefined`) ветка `if (incomingCoordinates !== undefined)` никогда не сбрасывала `selectedCoordinates.value`; при программной смене `modelValue` на строку (`''` или `'Hanoi'`) оставались устаревшие `selectedData`, `selectedPlace`, `selectedCoordinates`; при замене `modelValue`/`place` на другой `MapPlaceData` оставалась устаревшая модель `selectedPlace` от предыдущего места.
   - **Diff**:
     ```diff
      if (InputPlaceService.isPlaceData(incomingValue)) {
     +  this.pendingUserTextSync = false
     +  if (incomingValue !== this.selectedData.value) {
     +    this.selectedPlace.value = undefined
     +    this.selectedSuggestion.value = undefined
     +  }
        ...
      }
      ...
      if (isString(incomingValue)) {
        this.pendingUserTextSync = false
        this.displayText.value = incomingValue
     +  if (this.selectedData.value) {
     +    const currentExtracted = this.service().extractValueFromData(this.selectedData.value)
     +    if (incomingValue !== currentExtracted) {
     +      this.selectedData.value = undefined
     +      this.selectedPlace.value = undefined
     +      this.selectedSuggestion.value = undefined
     +      this.selectedCoordinates.value = incomingCoordinates
     +      return
     +    }
     +  }
      }
      if (incomingValue === undefined) {
        ...
        this.selectedData.value = undefined
        this.selectedPlace.value = undefined
        this.selectedSuggestion.value = undefined
     +  this.selectedCoordinates.value = incomingCoordinates
      }
     ```
   - **Проверка**: Протестировано в `InputPlace.test.ts`; все 18 тестов и `eslint` пройдены.

3. **`InputPlaceState.ts:44,121,155,175`** — `P2` (`Contract Consistency`)
   - **Обоснование**: Добавлен `readonly selectedSuggestion = shallowRef<PlaceSuggestion | undefined>()`, синхронизируемый в `applySelectedPlace`, `applyUserText`, `clear` и `syncFromProps`, чтобы `InputPlaceEvent.getData()` корректно заполнял `InputPlaceDetail.suggestion`.
   - **Проверка**: Все тесты пройдены, `eslint` — 0 ошибок.

4. **`InputPlaceState.ts:87-166`** — `P2` (`Project Rules` / `Class Member Ordering`)
   - **Обоснование**: Упорядочены публичные методы по стандарту (`isObjectMode` -> `getModelValue`, `getValueMode` -> `applySelectedPlace`, `applyUserText`, `clear`, `onMounted`, `onUnmounted`).
   - **Проверка**: Все тесты пройдены, `eslint` — 0 ошибок.

## 3. Детальные замечания и баги (`P0`–`P3`)

- **`P1` [ИСПРАВЛЕНО]** `InputPlaceState.ts:261-263` (до исправления): Стирание введённого пользователем текста при редактировании выбранного места в режиме `valueMode: 'object'` или с `v-model:place`.
  - *Трассировка воспроизведения*: `<D1InputPlace v-model="placeObj" value-mode="object" />` с `placeObj = HANOI_DATA` -> пользователь нажимает Backspace (`'Hano'`) -> `InputPlaceQuery.onInput` -> `InputPlaceState.applyUserText('Hano')` (`displayText = 'Hano'`, возвращает `undefined`) -> эмит `update:modelValue(undefined)` -> родитель устанавливает `props.modelValue = undefined` -> `watch` вызывает `InputPlaceState.syncFromProps()` -> ветка `else if (incomingValue === undefined)` устанавливает `this.displayText.value = ''` -> поле ввода мгновенно очищается вместо отображения `'Hano'`. Исправлено in-place через `pendingUserTextSync`.
- **`P1` [ИСПРАВЛЕНО]** `InputPlaceState.ts:242-272` (до исправления): Устаревшие `selectedCoordinates`, `selectedData` и `selectedPlace` при внешнем сбросе или замене пропсов.
  - *Трассировка воспроизведения*:
    1. Выбрано место `HANOI_DATA` -> родитель сбрасывает `modelValue = undefined`, `place = undefined`, `coordinates = undefined` -> `syncFromProps()` проверял `if (incomingCoordinates !== undefined)`, оставляя `selectedCoordinates.value` равным координатам Ханоя.
    2. Выбрано место `HANOI_DATA` -> родитель устанавливает `modelValue = DA_NANG_DATA` -> `syncFromProps()` обновлял `selectedData`, но оставлял `selectedPlace.value` указывающим на старый `PlaceAbstract(HANOI_DATA)`.
    3. Выбрано место `HANOI_DATA` -> родитель сбрасывает `modelValue = ''` (режим `string`) -> ветка `incomingValue === undefined` не выполнялась, оставляя `selectedData`/`selectedPlace`/`selectedCoordinates` на Ханое. Исправлено in-place.
- **`P2` [ИСПРАВЛЕНО]** `InputPlaceState.ts`: Добавлено хранение `selectedSuggestion` и отсортированы публичные методы.
- **`P3`** `InputPlaceState.ts:68-71`: `ModelInclude` (`placeModel`, `coordinatesModel`) создаются внутри конструктора `InputPlaceState` (аналогично `FieldEventInclude`), а `syncFromProps()` вызывается в конструкторе для корректного SSR-рендеринга начального значения (в объектном режиме это вызывает `this.service()` во время инициализации). Изменение сигнатуры конструктора нарушило бы контракт `InputPlaceConstructors`, поэтому оставлено без изменений.
