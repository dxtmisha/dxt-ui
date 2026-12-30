# Код-ревью: `InputPlaceEvent.ts`

## 1. Итоговое резюме и оценка качества

- **Файл**: [InputPlaceEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceEvent.ts)
- **Оценка**: **93 -> 99 / 100 (Grade A)**
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`; применены `2` безопасных `P2`-исправления)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чистое расширение `FieldEventInclude`, устранена необходимость в обёртке `Object.create(event)` в `InputPlace.ts`. |
| Dependencies & Usages | 10/10 | Строго `import type` для всех зависимостей, корректный `super(...)`. |
| Modernity vs Legacy | 10/10 | Современный TS, `override readonly` обработчик `onClear`. |
| Component / Class / Hook Design | 10/10 | Прямой `override readonly onClear` гарантирует согласованную очистку при любых путях вызова. |
| Security | 10/10 | Нет небезопасных операций. |
| Accessibility & ARIA | N/A | Контроллер событий без DOM/ARIA. |
| SSR & Isomorphism | 10/10 | Нет обращений к браузерным глобалам. |
| Memory Safety | 10/10 | Наследует очистку watcher из `FieldEventInclude` (`DesignLifecycleAbstract`). |
| Bugs & Edge Cases | 10/10 | Заполняется `detail.suggestion`, прямой вызов `event.onClear()` теперь корректно сбрасывает таймеры, подсказки и `state`. |
| Unit Tests | 9/10 | Покрывается интеграционными и unit-тестами `InputPlace`; события `input`/`change` с `detail` проверяются в потоке выбора и очистки. |
| Project Rules | 10/10 | Двуязычный JSDoc, отсутствие `any` и сокращений, верный порядок членов класса. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`InputPlaceEvent.ts:60-71`** — `P2` (`Architecture & Modularity` / `Bugs & Edge Cases`)
   - **Обоснование**: Ранее `InputPlace.ts` на каждый рендер создавал прокси-объект `Object.assign(Object.create(event), { onClear: this.i('query').onClear })`, чтобы перехватить очистку в `FieldInclude`, при этом прямой вызов `instance.i('event').onClear()` обходил `InputPlaceQuery.onClear` и оставлял `state.displayText`, подсказки и таймеры неочищенными. Переопределение `override readonly onClear` непосредственно в `InputPlaceEvent` решает корневую причину и позволяет удалить `Object.create`-обёртку.
   - **Diff**:
     ```diff
     +  override readonly onClear = (event?: MouseEvent | KeyboardEvent): void => {
     +    this.query().onClear(event)
     +  }
     ```
   - **Проверка**: Все 18 тестов `InputPlace` + `InputAddress` и `eslint` пройдены.

2. **`InputPlaceEvent.ts:81-89`** — `P2` (`Contract Consistency`)
   - **Обоснование**: В типе `InputPlaceDetail` (`basicTypes.ts`) объявлено поле `suggestion?: PlaceSuggestion`, но `getData()` его не передавал. Добавлено `suggestion: state.selectedSuggestion.value`.
   - **Diff**:
     ```diff
        const detail: InputPlaceDetail = {
          ...(this.props.detail ?? {}),
          place: state.selectedPlace.value,
          data: state.selectedData.value,
     +    suggestion: state.selectedSuggestion.value,
          coordinates: state.selectedCoordinates.value,
          placeType: this.service().getPlaceType(),
          serverQuery: this.query().serverQuery.value
        }
     ```
   - **Проверка**: Все тесты и `eslint` пройдены.

## 3. Детальные замечания и баги (`P0`–`P3`)

- **`P2` [ИСПРАВЛЕНО]** `InputPlaceEvent.ts:60-71`: Отсутствовало переопределение `onClear` на классе `InputPlaceEvent` (из-за чего оркестратор использовал `Object.create` прокси) — исправлено in-place.
- **`P2` [ИСПРАВЛЕНО]** `InputPlaceEvent.ts:81-89`: Не заполнялось объявленное в `InputPlaceDetail` поле `suggestion` — исправлено in-place.
