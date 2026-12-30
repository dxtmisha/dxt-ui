# Код-ревью: `MapScaleMath.ts`

## 1. Краткое резюме и оценка качества

**Итоговая оценка:** `92 -> 100 / 100` (**Grade: A**)

`MapScaleMath` реализует чистые геодезические расчёты линейки масштаба для проекции Web Mercator (метрическая и имперская системы, картографическое округление `1/2/5 × 10^n`, локализованное форматирование через `GeoIntl.getInstance().unit(...)`).

В ходе ревью выполнены безопасные улучшения `P2`: упорядочены статические методы по правилам `@dxtmisha/functional-basic` (`get*` перед `calculate`, защищённые методы по алфавиту `calculateImperial` -> `calculateMetric`), вынесены документированные константы вместо магических чисел (`100`, `12`, `24`, `1000`), а локальная переменная `intl` переименована в `geoIntl` в соответствии с политикой отсутствия сокращений.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистый статический математический утилитарный класс без состояния |
| Dependencies & Usages | 10/10 | Использует `GeoIntl` из `@dxtmisha/functional`, потребляется в `MapControlScale` |
| Modernity vs Legacy | 10/10 | Локализованное форматирование единиц через `GeoIntl.unit()` без хардкода суффиксов |
| Component / Class / Hook Design | 10/10 | Методы упорядочены строго по префиксам (`getMetersPerPixel`, `getRoundNumber`, `calculate`; `calculateImperial`, `calculateMetric`) |
| Security | N/A | Чистая математика |
| Accessibility & ARIA | N/A | Вычислительный модуль без UI |
| SSR & Isomorphism | 10/10 | `GeoIntl.getInstance()` опирается на request-isolated `Geo`/`ServerStorage`, без браузерных API |
| Memory Safety | 10/10 | Без состояния, кэшей и подписок |
| Bugs & Edge Cases | 10/10 | Клампинг широты `±85.05112878°` исключает деление на 0; защита `Number.isFinite` для `latitude`, `zoom`, `maxWidthPixels`, `value` |
| Unit Tests | 10/10 | Проверено в `MapControlScale.test.ts` (метрическая и имперская шкалы) |
| Project Rules | 10/10 | Без `any`, явные типы возврата, константы в `UPPER_SNAKE_CASE`, без сокращений, двуязычный TSDoc |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- **`packages/constructor/src/classes/Map/MapScaleMath.ts:5-166`** | **Severity:** `P2` | **Category:** `Project Rules` / `Component / Class / Hook Design`
  - **Обоснование:**
    1. Упорядочены публичные статические методы по правилу префиксов (`getMetersPerPixel`, `getRoundNumber` перед `calculate`), а защищённые — по алфавиту (`calculateImperial` перед `calculateMetric`).
    2. Вынесены именованные константы `DEFAULT_MAX_WIDTH_PIXELS`, `DEFAULT_ZOOM`, `MAX_ZOOM`, `METERS_PER_KILOMETER` вместо дублирующихся магических чисел.
    3. Локальная переменная `intl` переименована в `geoIntl`.
  - **Diff:**
    ```diff
    +/** Default maximum scale bar width in CSS pixels / Максимальная ширина линейки масштаба по умолчанию в пикселях CSS */
    +const DEFAULT_MAX_WIDTH_PIXELS = 100
    +
    +/** Fallback zoom level when non-finite zoom is provided / Резервный уровень масштаба при передаче некорректного значения */
    +const DEFAULT_ZOOM = 12
    ...
    +/** Maximum clamped Web Mercator zoom level / Максимальный уровень масштаба Web Mercator */
    +const MAX_ZOOM = 24
    +
    +/** Number of meters in one kilometer / Количество метров в одном километре */
    +const METERS_PER_KILOMETER = 1000
    ...
    -  static calculate(...)
    -  static getMetersPerPixel(...)
    -  static getRoundNumber(...)
    -  protected static calculateMetric(...)
    -  protected static calculateImperial(...)
    +  static getMetersPerPixel(...)
    +  static getRoundNumber(...)
    +  static calculate(...)
    +  protected static calculateImperial(...)
    +  protected static calculateMetric(...)
    ```
  - **Проверка:** ESLint — 0 ошибок/предупреждений; Vitest (`MapControlScale.test.ts`, `MapControlScale.ssr.test.ts`) — 2/2 файла пройдено.

---

## 3. Подробные находки и дефекты (P0–P3)

Нерешённых дефектов `P0`–`P3` после автоисправлений не выявлено.
