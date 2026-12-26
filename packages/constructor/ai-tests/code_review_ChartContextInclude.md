# Код-ревью: `ChartContextInclude.ts`

## 1. Executive Summary & Quality Score

**Оценка:** **A (93 → 99)**

Файл: [ChartContextInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/Chart/ChartContextInclude.ts)  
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

1. **`ChartContextInclude.ts:124-198` (`P2`, Project Rules)** — метод `hasContext()` перенесён после группы `is*` (`isBaseline`, `isCompact`, `isDisabled`, `isShowTooltip`, `isStacked` → `hasContext`) в соответствии с порядком методов `@dxtmisha/functional-basic`.
2. **`ChartContextInclude.ts:96, 679-702` (`P2`, Memory Safety)** — добавлен флаг `private hasScopeDispose: boolean = false`, предотвращающий повторную регистрацию колбэка `onScopeDispose` при циклах `registerSeries()` → `unregisterSeries()` → `registerSeries()` в пределах одного Vue `effectScope`.

Тесты: `ChartContextInclude.test.ts` — пройдено (`4/4`), ESLint — 0 ошибок.

## 3. Детальные находки (`P0`–`P3`)

- Нерешённых находок `P0`–`P2` нет.
- Приоритет разрешения параметров (`explicit prop !== undefined` → `injected ChartContext` → `local ChartScale`) реализован чисто и предсказуемо.
