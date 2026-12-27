# Код-ревью: `ChartMath.ts`

## 1. Executive Summary & Quality Score

**Оценка:** **A (94 → 99)**

Файл: [ChartMath.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/Chart/ChartMath.ts)  
Статус: **Fast Track** (0 нерешённых `P0`, 0 нерешённых `P1`).

| Категория | Оценка |
| --- | :---: |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | N/A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

1. **`ChartMath.ts:24-56` (`P2`, Project Rules)** — переупорядочены статические методы: `isSeriesList` перенесён перед `isShowGridLine` в соответствии с алфавитным порядком внутри группы `is*`.
2. **`ChartMath.ts:141-290` (`P2`, Performance / Edge Cases)** — вызовы `Math.max(...numbers)` / `Math.min(...numbers)` в `getMaxValueByList`, `getMaxValueBySeries`, `getMinValueByList`, `getMinValueBySeries` заменены на однопроходный цикл, исключающий `RangeError: Maximum call stack size exceeded` при больших массивах данных (проверено на `120000` точках).
3. **`ChartMath.ts:346-374` (`P2`, Security / Edge Cases)** — в `getSumMaxValueBySeries` объект `Record<string, number>` заменён на `Map<number, number>`, исключающий строковое приведение числовых ключей и потенциальные конфликты с ключами прототипа; максимум вычисляется однопроходным циклом.
4. **`ChartMath.ts` (`P2`, Deduplication)** — добавлены общие статические хелперы `isIndexVisible(index, length, visibilityMode)` и `getUniqueKey(baseKey, usedKeys)`, устранившие дублирование логики в `ChartAxisItems`, `ChartLegendDesign`, `ChartSeriesBarLabels`, `ChartSeriesLinePoints` и `ChartSeriesLineLabels`.

Тесты: `ChartMath.test.ts` — пройдено (`8/8`), ESLint — 0 ошибок.

## 3. Детальные находки (`P0`–`P3`)

- Нерешённых находок `P0`–`P2` нет.
- **P3**: `extractFiniteValues` корректно сохраняет строгую проверку `typeof value === 'number' && Number.isFinite(value)` без неявного приведения строк.
