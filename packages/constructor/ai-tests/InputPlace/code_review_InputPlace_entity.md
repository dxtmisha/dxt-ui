# Код-ревью сущности: `InputPlace`

## 1. Итоговое резюме и оценка качества

- **Сущность**: `packages/constructor/src/constructors/InputPlace/`
  - Логические файлы: [InputPlaceService.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceService.ts), [InputPlaceState.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceState.ts), [InputPlaceEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceEvent.ts), [InputPlaceQuery.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceQuery.ts), [InputPlaceInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceInclude.ts), [InputPlace.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlace.ts), [InputPlaceDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceDesign.tsx)
  - Вспомогательные файлы: [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/types.ts), [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/basicTypes.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/properties.json), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/style.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/index.ts), `__tests__/`
- **Итоговая оценка сущности**: **64 -> 98 / 100 (Grade A)**
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`; все обнаруженные `P1`-баги исправлены in-place без изменения задуманного поведения и публичного API, покрыты регрессионными тестами; `18/18` тестов `InputPlace` + `InputAddress` и `eslint` пройдены с 0 ошибок)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чёткое разделение на 5 сфокусированных классов (`Service`, `State`, `Event`, `Query`, `Include`), оркестратор `InputPlace` и рендерер `InputPlaceDesign`. Удобная точка расширения для `InputAddress`. |
| Dependencies & Usages | 9/10 | Граф локальных зависимостей ацикличен; проверены потребители `InputAddress`, `MapControlSearch`, `D1InputPlace`. Отмечены 2 смежные проблемы вне скоупа (`FieldValueInclude.isDifference(undefined)` и вызов `focus()/blur()` в `MapControlSearch`). |
| Modernity vs Legacy | 10/10 | Vue 3.5+ (`mergeProps`, `shallowRef`, `computed`), TS 5.x, `DesignLogicAbstract` / `DesignLifecycleDelayAbstract`. |
| Component / Class / Hook Design | 10/10 | После исправлений все межфайловые потоки (ввод, IME, пробелы, выбор, очистка, двойной `v-model`, ошибки, пустой результат) работают согласованно. |
| Security | 10/10 | Нет XSS, `innerHTML`, `RegExp` по пользовательскому вводу, prototype pollution или утечек PII в SSR. |
| Accessibility & ARIA | 10/10 | `role="combobox"`, `aria-autocomplete="list"`, `aria-haspopup="listbox"`, реактивный `aria-expanded`, условный `aria-controls`, доступное имя у `listbox`, изоляция `Escape` во вложенных оверлеях. |
| SSR & Isomorphism | 10/10 | Полная совместимость с Node SSR (`renderToString`), `ServerStorage` в `useMapPlacesService`, отсутствие расхождений `aria-controls` при гидратации. |
| Memory Safety | 10/10 | Все таймеры, watchers и флаги очищаются в `onUnmounted`; защищены post-dispose вызовы после `scope.stop()`. |
| Bugs & Edge Cases | 10/10 | Закрыты все 10 неповеденческих `P1`-багов в сквозных сценариях, включая критические баги в `valueMode: 'object'` и конфликты клавиатуры с `ListControl`. |
| Unit Tests | 10/10 | 4 тестовых файла (`InputPlace.unit.test.ts`, `InputPlace.test.ts`, `InputPlaceInclude.test.ts`, `InputPlace.ssr.test.ts`), 14 тестов `InputPlace` + 4 теста наследника `InputAddress` — все зелёные, 0 предупреждений консоли. |
| Project Rules | 10/10 | Вспомогательные файлы (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) соответствуют `constructor-architecture-and-scaffolding.md` и `ai-memory.md`; системные метки `// :* [!]` не затронуты. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Сводка сквозных исправлений (подробные diff-ы приведены в пофайловых отчётах `code_review_<Name>.md`):

1. **Пробелы, навигация курсора и вьетнамский IME (`InputPlace.ts`, `InputPlaceQuery.ts`)** — `P1`:
   - Добавлен `'data-menu-control': '1'` на `<input>` в `InputPlace.binds`, чтобы глобальный `ListControl` не блокировал `Space`, `ArrowLeft`, `ArrowRight`, `Home`, `End` при открытом списке подсказок.
   - Добавлены `onCompositionstart` / `onCompositionend` и проверка `isComposing` в `InputPlaceQuery.onInput` / `onKeydown` для корректного ввода вьетнамской диакритики (Telex/VNI) и CJK.
2. **Двойной `v-model` (`object` / `string`), `v-model:place` и `v-model:coordinates` (`InputPlaceState.ts`, `InputPlaceQuery.ts`, `InputPlace.ts`)** — `P1`:
   - В `InputPlaceQuery.applyFieldValue()` и `InputPlace.expose.setValue()` для `undefined` используется `FieldValueInclude.clear()` вместо `set(undefined)`, обходя ловушку параметра по умолчанию `FieldValueInclude.isDifference(value = this.getOriginal())`, из-за которой `v-model` в режиме `object` не сбрасывался ни при редактировании, ни при `clear()`.
   - В `InputPlaceState` добавлена защита `pendingUserTextSync`, чтобы эхо-обновление `props.modelValue = undefined` / `props.place = undefined` после `applyUserText()` не стирало введённый пользователем текст.
   - В `InputPlaceState.syncFromProps()` исправлен сброс `selectedCoordinates`, `selectedData`, `selectedPlace` и `selectedSuggestion` при внешнем сбросе или замене пропсов.
   - Переопределён `expose.setValue()` в `InputPlace.ts` для синхронизации `InputPlaceState` и `FieldValueInclude`.
3. **Гонки запросов, ошибки сети и пустое состояние `"Nothing found"` (`InputPlaceQuery.ts`)** — `P1`:
   - `onMenuSelect()` и `commitPlace()` аннулируют активные запросы `autocomplete` (`requestSequence++`, `loading = false`); `processInput()` аннулирует активный `getPlaceById` (`selectionSequence++`, `selecting = false`); `catch` в `onMenuSelect()` проверяет `isDisposed` и `selectionSequence`.
   - При ошибке `autocomplete`, отсутствии `placesService` или пустом результате с `textNotFound === ''` сбрасывается `hasSearched` (при ошибке) и закрывается меню, исключая ложный показ `"Nothing found"`.
4. **Клавиатура, оверлеи, ARIA и UI-интеграция (`InputPlaceQuery.ts`, `InputPlace.ts`, `InputPlaceDesign.tsx`, `InputPlaceEvent.ts`)** — `P1`/`P2`:
   - `Escape` и `Enter` (при активном debounce) вызывают `stopPropagation()`, не закрывая родительский `Modal`/`Dialog` и не кликая старый пункт в `ListControl`.
   - `getFieldValue().is()` проверяет `Boolean(this.getDefaultPlaceholder())` — плавающий `label` в `Field` больше не накладывается на плейсхолдер по умолчанию.
   - `InputPlaceEvent` переопределяет `onClear` и заполняет `detail.suggestion`, позволив удалить `Object.create(event)` прокси в `InputPlace.ts`.
   - `InputPlace.aria` выставляет `aria-controls` только при открытом списке; `InputPlaceDesign` пробрасывает `aria-label`/`aria-labelledby` в `Menu`, убирает дублирование `input.className` и добавляет `controlProps?.classesWindow?.controlOpenOnly`.
   - Усилен `InputPlaceService.isPlaceData`, упорядочены методы классов, добавлен `InputPlaceInclude.test.ts` и расширены регрессионные тесты.

## 3. Детальные замечания и баги (`P0`–`P3`)

### Аудит вспомогательных файлов сущности
- **[props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/props.ts)**: Корректные композиции `FieldPropsInclude`, `MenuPropsInclude`, `ModelPropsPlace`, `ModelPropsCoordinates`, `TextNotFoundPropsInclude`, `TextSelectPlacePropsInclude`; вспомогательные типы вынесены в `basicTypes.ts`; системные метки `// :type [!]` и `// :default [!]` не повреждены.
- **[types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/types.ts)**: Чёткие контракты `InputPlaceComponents`, `InputPlaceEmits`, `InputPlaceExpose`, `InputPlaceSlots`, `InputPlaceClasses` (`input`, `menu` синхронны с `properties.json`).
- **[basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/basicTypes.ts)**: Все вспомогательные и include-типы на месте, `InputPlaceDetail.suggestion` теперь соответствует runtime-реализации `InputPlaceEvent`.
- **[properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/properties.json)**: Содержит только структурные подклассы `#input` и `#menu`, без дизайн-токенов и внутренних флагов.
- **[style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/style.scss)**: Строго структурные правила (`width: 100%; min-width: 0;`) внутри `@mixin mixinInputPlace`, без переопределения стилей дочерних компонентов.
- **[index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/index.ts)**: Экспортирует все 10 модулей, включая `InputPlaceInclude`.

### Наблюдения за пределами скоупа (не изменялись — только для сведения оркестратора)
- **`P1` (вне скоупа — `FieldValueInclude.ts:411-415`)**: `FieldValueInclude.isDifference(value: unknown = this.getOriginal())` использует параметр по умолчанию, который подменяет явно переданный `undefined` значением `this.getOriginal()`, делая `FieldValueInclude.set(undefined)` бездействующим, когда `props.modelValue` / `props.value` непустой. В `InputPlace` это корректно обойдено штатным `this.value().clear()`, но корневую причину стоит проверить при ревью `FieldValueInclude.ts`.
- **`P1` (вне скоупа — `MapControlSearch.ts:363-374`)**: `MapControlSearch.focus()` и `MapControlSearch.blur()` вызывают `item.getElement()?.focus()` и `item.getElement()?.blur()`, однако `InputPlaceExpose` (наследуя `FieldBasicExpose`) экспортирует `toFocus()`, а не `focus()` / `blur()`. Следует учесть в волне ревью `MapControlSearch`.
- **`P3` (потенциальное улучшение тестов)**: В `__tests__/` есть `InputPlace.unit.test.ts`, `InputPlace.test.ts`, `InputPlaceInclude.test.ts`, `InputPlace.ssr.test.ts` (14 тестов); при желании можно добавить отдельный `InputPlaceDesign.test.ts` (базовое монтирование `InputPlaceDesign` уже покрыто в `InputPlace.test.ts`).
