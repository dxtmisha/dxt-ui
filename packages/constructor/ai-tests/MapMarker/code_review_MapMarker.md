# Код-ревью: `MapMarker.ts`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `88 -> 100 / 100` (**Grade: A**)

`MapMarker` — оркестратор на базе `DesignLogicAbstract` для декларативной метки карты. Управляет зависимостями `context` (`MapContextInclude`), `model` (`ModelInclude<MapCoordinates | undefined>`) и `registration` (`MapMarkerRegistration`). Вызовы `this.i('context')` и `this.i('registration')` в конструкторе оправданы необходимостью синхронного выполнения `inject()` и `useId()` во время `setup()`, тогда как `model` остаётся строго ленивым до события `dragEnd`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Полный DI всех зависимостей через `MapMarkerConstructors` и `constructorItems` |
| Dependencies & Usages | 10/10 | Зависимости и `constructorItems` отсортированы строго по алфавиту (`context`, `model`, `registration`) |
| Modernity vs Legacy | 10/10 | Актуальный `DesignLogicAbstract`, ленивые геттеры `() => this.i(...)`, без прокси-геттеров и пустых заглушек |
| Component / Class / Hook Design | 10/10 | Корректная сигнатура конструктора и минимальный публичный API (`get expose()`) |
| Security | N/A | Без рендеринга HTML и сетевых операций |
| Accessibility & ARIA | N/A | Безрендерный компонент |
| SSR & Isomorphism | 10/10 | Безопасен в Node SSR (`MapMarker.ssr.test.ts` проходит) |
| Memory Safety | 10/10 | Жизненный цикл `registration` управляется `DesignLogicAbstract` |
| Bugs & Edge Cases | 10/10 | `model` не аллоцируется, если метка не перетаскивается |
| Unit Tests | 9/10 | Проверено интеграционно и в SSR (`MapMarker.test.ts`, `MapMarker.ssr.test.ts`) |
| Project Rules | 10/10 | Без `any`, без суффикса `Constructor` в ключах, без сокращений, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`packages/constructor/src/constructors/MapMarker/MapMarker.ts:9-75`** | **Severity:** `P1` | **Category:** `Architecture & Modularity` / `Project Rules`
  - **Обоснование:** В соответствии с правилом 23 `ai-memory.md` зависимость `ModelInclude<MapCoordinates | undefined>` вынесена из `MapMarkerRegistration` в `MapMarkerConstructors` (`model`) и `constructorItems.model` в алфавитном порядке, а в `registration.parameters` передан ленивый геттер `() => this.i('model')`.
  - **Diff:**
    ```diff
    +import type { MapCoordinates } from '@dxtmisha/maps'
    +
     import { MapContextInclude } from '../../classes/Map/MapContextInclude'
    +import { ModelInclude } from '../../classes/ModelInclude'
     import { MapMarkerRegistration } from './MapMarkerRegistration'
    ...
     export type MapMarkerConstructors = {
       context: typeof MapContextInclude
    +  model: typeof ModelInclude<MapCoordinates | undefined>
       registration: typeof MapMarkerRegistration
     }
    ...
    +    model: {
    +      item: ModelInclude<MapCoordinates | undefined>,
    +      parameters: () => [
    +        'coordinates',
    +        this.emits
    +      ]
    +    },
         registration: {
           item: MapMarkerRegistration,
           parameters: () => [
             this.props,
             () => this.i('context'),
    +        () => this.i('model'),
             this.emits
           ]
         }
    ```
  - **Проверка:** ESLint — 0 ошибок/предупреждений; Vitest (`MapMarker.test.ts`, `MapMarker.ssr.test.ts`) — 2/2 файла пройдено.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправлений не выявлено.
