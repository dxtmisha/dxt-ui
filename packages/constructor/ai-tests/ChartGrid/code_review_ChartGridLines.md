# Код-ревью: `ChartGridLines.ts`

## 1. Executive Summary & Quality Score

**Оценка:** **A (86 → 100)**

Файл: [ChartGridLines.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChartGrid/ChartGridLines.ts)  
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

1. **`ChartGridLines.ts:152-162` (`P1` без изменения задуманного контракта, Rendering Bug)** — добавлен метод `hasViewBox(): boolean` (`context.getWidth() > 0 && context.getHeight() > 0`), чтобы `ChartGridDesign.tsx` не выводил `viewBox="0 0 0 0"` в автономном режиме без явных `width`/`height` (что отключает отрисовку SVG в браузерах).
2. **`ChartGridLines.ts:24-99, 164-189` (`P2`, Edge Cases / Vue Warnings)** — добавлена дедупликация VNode-ключей через приватный хелпер `getUniqueKey(baseKey, usedKeys)`. В обычных сценариях ключи не меняются (`tick-x-0%`, `custom-x-zero`), а при `paddingX >= 50` (когда все деления схлопываются в `50%`) или повторяющихся `name` в `gridLines` предотвращаются предупреждения Vue о дублирующихся ключах.
3. **`ChartGridLines.ts:30-56` (`P3`, Alignment / Edge Cases)** — вертикальные линии (`linesX`) теперь вычисляют точные вертикальные границы области графика по формулам `ChartScale.buildTickList('y', ...)`: `basePaddingY = context.getPaddingY() - context.getPaddingTop()`, `startY = basePaddingY + context.getPaddingTop() * 2%`, `endY = 100 - basePaddingY%`. При `paddingY: 8, paddingTop: 6` линии строго совпадают с крайними делениями Y (`20%`..`92%`).
4. **`ChartGridLines.ts:65-108, 174-185` (`P2`, Rendering Bug / Baseline Overlap)** — добавлен приватный метод `isBottomEdge(position: number): boolean` (`Math.abs(position - 100) < 1e-6`). Когда `context.isBaseline()` равно `true`, горизонтальные деления и пользовательские линии Y на координате `100%` пропускаются, чтобы не перекрывать `border-bottom` у `--showBaseline` (исключено удвоение толщины/яркости нижней линии на `solid` и наложение штрихов/точек на `dashed`/`dotted`). При `paddingY > 0` (`position < 100%`) и при `showBaseline: false` все горизонтальные линии рендерятся полностью.

Тесты: `ChartGridLines.test.ts` — пройдено (`5/5`), ESLint — 0 ошибок. Регрессия на коммите `a449c7d51` (27.12.2026): полный прогон `packages/constructor` — `1037/1037` файлов (`8325/8325` тестов), `vue-tsc --noEmit` — 0 ошибок.

## 3. Детальные находки (`P0`–`P3`)

- Нерешённых находок `P0`–`P3` нет.
