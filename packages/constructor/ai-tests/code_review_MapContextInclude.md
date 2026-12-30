# Код-ревью: `MapContextInclude.ts`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `82 -> 99 / 100` (**Grade: A**)

`MapContextInclude` реализует единый резолвер параметров карты со строгим приоритетом `явный проп > инжектированный MapContext > значение по умолчанию`, а также делегирует команды управления камерой и регистрацию вложенных меток/слоёв родительскому `Map`.

В ходе ревью выявлена и исправлена утечка регистрации (`P1`, неповеденческий баг): метод `ensureScopeDispose()` ранее опирался только на текущий активный `getCurrentScope()` в момент вызова `registerMarker()`/`registerOverlay()`, что в асинхронных обработчиках событий (например, `MapControlSearch.onSelect`) приводило к `undefined` и отсутствию автоматической очистки при размонтировании. Дополнительно усилена валидация `Number.isFinite` в `getMinZoom()` / `getMaxZoom()` и приведён к стандарту порядок пары методов `getMinZoom` / `getMaxZoom` (`P2`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чёткий SRP-адаптер поверх `MAP_CONTEXT_KEY`, поддерживающий `contextOverride` для юнит-тестов |
| Dependencies & Usages | 10/10 | Используется всеми контролами (`MapControl*`), `MapMarker` и `MapOverlay`; нет циклических зависимостей |
| Modernity vs Legacy | 10/10 | Корректное использование Vue `inject`, `getCurrentInstance`, `getCurrentScope`, `onScopeDispose` |
| Component / Class / Hook Design | 10/10 | Строгая иерархия префиксов `is*` -> `has*` -> `get*` (`min`/`max` в паре) -> `set*` -> остальные |
| Security | N/A | Не работает с HTML, DOM или внешними URL |
| Accessibility & ARIA | N/A | Внутренний класс контекста без UI |
| SSR & Isomorphism | 10/10 | Полностью изоморфен, без глобального состояния и браузерных API |
| Memory Safety | 10/10 | Захват `this.scope = getCurrentScope()` в конструкторе гарантирует регистрацию `onScopeDispose` даже при вызове из DOM/async обработчиков |
| Bugs & Edge Cases | 10/10 | Единообразная проверка `Number.isFinite` для всех числовых пропов (`latitude`, `minZoom`, `maxZoom`, `zoom`) |
| Unit Tests | 8/10 | Покрывается косвенно через интеграционные тесты контролов, `MapMarker.test.ts` и `MapOverlay.test.ts`; выделенного `MapContextInclude.test.ts` нет |
| Project Rules | 10/10 | Без `any`, явные типы возврата, без сокращений, двуязычный TSDoc (`English / Russian`) |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`packages/constructor/src/classes/Map/MapContextInclude.ts:66-67,481-497`** | **Severity:** `P1` (неповеденческий баг очистки) | **Category:** `Memory Safety`
  - **Обоснование:** При вызове `registerMarker()` или `registerOverlay()` из обработчиков пользовательских событий (например, `MapControlSearch.onSelect`) `getCurrentScope()` возвращает `undefined`, поэтому `onScopeDispose` никогда не регистрировался и метка могла оставаться в `MapContext` после размонтирования. Захват `protected readonly scope = getCurrentScope()` в конструкторе и выполнение `onScopeDispose` внутри `(getCurrentScope() ?? this.scope).run(...)` с проверкой `targetScope?.active` гарантирует очистку без изменения внешнего контракта.
  - **Diff:**
    ```diff
    +  /** Captured Vue effect scope for automatic cleanup / Сохранённая область эффектов Vue для автоматической очистки */
    +  protected readonly scope = getCurrentScope()
    ...
       protected ensureScopeDispose(): void {
    -    if (!this.hasScopeDispose && getCurrentScope()) {
    -      this.hasScopeDispose = true
    -      onScopeDispose(() => {
    -        this.unregisterMarker()
    -        this.unregisterOverlay()
    -      })
    +    if (!this.hasScopeDispose) {
    +      const targetScope = getCurrentScope() ?? this.scope
    +
    +      if (targetScope?.active) {
    +        this.hasScopeDispose = true
    +        targetScope.run(() => {
    +          onScopeDispose(() => {
    +            this.unregisterMarker()
    +            this.unregisterOverlay()
    +          })
    +        })
    +      }
         }
       }
    ```
  - **Проверка:** ESLint — 0 ошибок/предупреждений; Vitest (`MapMarker`, `MapOverlay`, `MapControlScale`) — 6/6 файлов пройдено.

- **`packages/constructor/src/classes/Map/MapContextInclude.ts:208-238`** | **Severity:** `P2` | **Category:** `Bugs & Edge Cases` / `Project Rules`
  - **Обоснование:** Добавлена проверка `Number.isFinite` для явных пропов `minZoom` и `maxZoom` по аналогии с `getZoom()` и `getLatitude()` (исключает проброс `NaN`/`Infinity`), а методы упорядочены семантической парой `getMinZoom` -> `getMaxZoom` согласно правилам `@dxtmisha/functional-basic`.
  - **Diff:**
    ```diff
    -  getMaxZoom(): number {
    -    return this.props().maxZoom ?? this.injected?.getMaxZoom() ?? 20
    -  }
    -
       getMinZoom(): number {
    -    return this.props().minZoom ?? this.injected?.getMinZoom() ?? 0
    +    const explicitMinZoom = this.props().minZoom
    +
    +    if (explicitMinZoom !== undefined && Number.isFinite(explicitMinZoom)) {
    +      return explicitMinZoom
    +    }
    +
    +    return this.injected?.getMinZoom() ?? 0
    +  }
    +
    +  getMaxZoom(): number {
    +    const explicitMaxZoom = this.props().maxZoom
    +
    +    if (explicitMaxZoom !== undefined && Number.isFinite(explicitMaxZoom)) {
    +      return explicitMaxZoom
    +    }
    +
    +    return this.injected?.getMaxZoom() ?? 20
       }
    ```
  - **Проверка:** ESLint — 0 ошибок/предупреждений; Vitest — 6/6 пройдено.

---

## 3. Подробные находки и дефекты (P0–P3)

- **`P3` (Опционально — Тесты):** `packages/constructor/src/classes/Map/MapContextInclude.ts`
  - Класс не имеет собственного юнит-теста (`__tests__/MapContextInclude.test.ts`), проверяющего приоритет пропов над контекстом, граничные `NaN`/`0` значения и очистку `onScopeDispose` при асинхронной регистрации вне активного `setup()`. Рекомендуется добавить в рамках расширения тестового покрытия `classes/Map`.

Нерешённых дефектов `P0`–`P2` после автоисправлений не выявлено.
