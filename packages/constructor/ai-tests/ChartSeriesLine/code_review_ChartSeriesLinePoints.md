# Код-ревью: `ChartSeriesLinePoints.ts`

## 1. Executive Summary & Quality Score

**Оценка:** **A (97 → 100)**  
Файл: [ChartSeriesLinePoints.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChartSeriesLine/ChartSeriesLinePoints.ts)  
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

- Расчёт видимости точек вынесен в общий метод `ChartMath.isIndexVisible`.
- Round 2 (`VIS / P1`): убрано деление на `resolution` в `radius` (`4`), `focusRadius` (`6`) и `strokeWidth` (`2.5` / `1.5`), так как `pointsSvg` рендерится в CSS-пикселях без `viewBox`; обновлены JSDoc и `ChartSeriesLinePoints.test.ts`.
- Создан модульный тест `ChartSeriesLinePoints.test.ts`.

## 3. Детальные находки (`P0`–`P3`)

- Нерешённых находок `P0`–`P3` нет.
