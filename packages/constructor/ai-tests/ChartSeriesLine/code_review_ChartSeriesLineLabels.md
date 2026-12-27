# Код-ревью: `ChartSeriesLineLabels.ts`

## 1. Executive Summary & Quality Score

**Оценка:** **A (97 → 100)**  
Файл: [ChartSeriesLineLabels.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChartSeriesLine/ChartSeriesLineLabels.ts)  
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

- Расчёт видимости подписей вынесен в общий метод `ChartMath.isIndexVisible`.
- Round 2 (`P2`): добавлена проверка границ по оси Y (`point.percentNumberY < 0 || point.percentNumberY > 100`) для горизонтальной ориентации `direction === 'y'`.
- Создан модульный тест `ChartSeriesLineLabels.test.ts`.

## 3. Детальные находки (`P0`–`P3`)

- Нерешённых находок `P0`–`P3` нет.
