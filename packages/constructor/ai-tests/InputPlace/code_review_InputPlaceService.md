# Код-ревью: `InputPlaceService.ts`

## 1. Итоговое резюме и оценка качества

- **Файл**: [InputPlaceService.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPlace/InputPlaceService.ts)
- **Оценка**: **95 -> 99 / 100 (Grade A)**
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`; применены `2` безопасных `P2`-исправления)

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чёткий сервисный адаптер без зависимости от Vue/DOM; изоляция логики префиксов, опций и маппинга. |
| Dependencies & Usages | 10/10 | Корректные импорты из `@dxtmisha/functional` и `@dxtmisha/maps`, чистый `import type` для `./props`. |
| Modernity vs Legacy | 10/10 | Использование хелперов проекта (`isArray`, `isFilled`, `isObjectNotArray`, `isString`), `readonly`, исчерпывающий `switch`. |
| Component / Class / Hook Design | 10/10 | После автоисправления соблюдён строгий порядок методов класса и строгая проверка в type guard `isPlaceData`. |
| Security | 10/10 | Нет инъекций, `RegExp` или небезопасной работы с DOM; пользовательский ввод только тримится и конкатенируется. |
| Accessibility & ARIA | N/A | Чистый сервисный слой без UI/DOM. |
| SSR & Isomorphism | 10/10 | Полностью изоморфен; `useMapPlacesService` использует request-isolated `ServerStorage`. |
| Memory Safety | 10/10 | Без состояния, таймеров, слушателей и подписок. |
| Bugs & Edge Cases | 9/10 | Усилена проверка типов в `isPlaceData`; при передаче `rules` `useMapPlacesService` не кеширует экземпляр (`P3`). |
| Unit Tests | 10/10 | Покрыты префиксы, дедупликация, все 7 `PlaceType` и валидация `isPlaceData` (`InputPlace.unit.test.ts`). |
| Project Rules | 10/10 | Двуязычный JSDoc, отсутствие `any`, нет сокращений, ошибки маршрутизируются через `ErrorCenter.on`. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`InputPlaceService.ts:37-46`** — `P2` (`Bugs & Edge Cases` / `Type Safety`)
   - **Обоснование**: `static isPlaceData` проверял только наличие ключей (`'formattedAddress' in value && 'country' in value && 'city' in value`) без проверки строкового типа. Объект вида `{ formattedAddress: undefined, country: null, city: 123 }` ложно проходил type guard `value is MapPlaceData`.
   - **Diff**:
     ```diff
      static isPlaceData(value: unknown): value is MapPlaceData {
        return isObjectNotArray(value)
          && 'formattedAddress' in value
          && 'country' in value
          && 'city' in value
     +    && isString(value.formattedAddress)
     +    && isString(value.country)
     +    && isString(value.city)
      }
     ```
   - **Проверка**: `npx vitest run packages/constructor/src/constructors/InputPlace/__tests__` (9/9 unit-тестов пройдены, включая новый тест на некорректные объекты в `isPlaceData`); `eslint` — 0 ошибок.

2. **`InputPlaceService.ts:57-300`** — `P2` (`Project Rules` / `Class Member Ordering`)
   - **Обоснование**: Публичные методы располагались не в алфавитном порядке (`resolveService`, `buildServerQuery`, `buildAutocompleteOptions`, `extractValueFromData`, `extractValueFromSuggestion`, `createFallbackData`, `resolvePlaceData`, `toMenuList`). По стандарту `@dxtmisha/functional-basic` после `get*` (`getPlaceType`) остальные методы сортируются по алфавиту.
   - **Diff**: Переупорядочены публичные методы: `getPlaceType` -> `buildAutocompleteOptions` -> `buildServerQuery` -> `createFallbackData` -> `extractValueFromData` -> `extractValueFromSuggestion` -> `resolvePlaceData` -> `resolveService` -> `toMenuList`.
   - **Проверка**: Все 18 тестов `InputPlace` + `InputAddress` пройдены, `eslint` — 0 ошибок.

## 3. Детальные замечания и баги (`P0`–`P3`)

- **`P2` [ИСПРАВЛЕНО]** `InputPlaceService.ts:37-46`: Слабая проверка формы `MapPlaceData` в `isPlaceData` без проверки `isString(...)` — исправлено in-place.
- **`P2` [ИСПРАВЛЕНО]** `InputPlaceService.ts:57-300`: Нарушение алфавитного порядка публичных методов — исправлено in-place.
- **`P3`** `InputPlaceService.ts:261-277`: При заданном пропе `props.rules` каждый вызов `resolveService()` вызывает `useMapPlacesService({ ..., rules })`, который при наличии `rules` обходит кеш `ServerStorage` и создаёт новый экземпляр сервиса провайдера на каждый запрос `autocomplete` / `getPlaceById`. На практике безопасно (GC собирает временный объект, провайдеры лёгкие), но при частых запросах с тяжёлыми `rules` в будущем можно мемоизировать по ссылке `this.props.rules` + `provider` + `providerCountryCode`.
