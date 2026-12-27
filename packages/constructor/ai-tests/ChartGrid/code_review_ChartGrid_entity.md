# Код-ревью сущности: `ChartGrid`

## 1. Executive Summary & Quality Score

**Оценка:** **A (88 → 100)**

Охват:
- Файлы с логикой (отдельные отчёты): [ChartGridLines.ts](./code_review_ChartGridLines.md), [ChartGrid.ts](./code_review_ChartGrid.md), [ChartGridDesign.tsx](./code_review_ChartGridDesign.md), [ChartGridInclude.ts](./code_review_ChartGridInclude.md), [D1ChartGrid.vue](./code_review_D1ChartGrid.md).
- Внутрипакетные зависимости (отдельные отчёты): [ChartMath.ts](../code_review_ChartMath.md), [ChartScale.ts](../code_review_ChartScale.md), [ChartContextInclude.ts](../code_review_ChartContextInclude.md).
- Вспомогательные файлы: `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `properties.json`, `style.scss`, тесты `__tests__/`.

| Категория | Оценка |
| --- | :---: |
| Architecture & Modularity | A |
| Dependencies & Usages | A |
| Modernity vs Legacy | A |
| Component / Class / Hook Design | A |
| Security | A |
| Accessibility & ARIA | A |
| SSR & Isomorphism | A |
| Memory Safety | A |
| Bugs & Edge Cases | A |
| Unit Tests | A |
| Project Rules | A |

## 2. Применённые немедленные исправления (`P2` и не поведенческие `P1`)

- Исправлена критичная ошибка невидимого SVG без `width`/`height` (`viewBox="0 0 0 0"`): добавлен `ChartGridLines.hasViewBox()` и условная передача `viewBox` в `ChartGridDesign.tsx`.
- Удалён жёстко заданный `stroke-linecap="round"` в `ChartGridDesign.tsx` (закругление теперь задаётся только в `style.scss` для `--lineStyle--dotted`).
- Добавлена дедупликация VNode-ключей в `ChartGridLines.ts` при `paddingX >= 50` или дубликатах `gridLines[].name`.
- Устранены оба `P3`-замечания по запросу разработчика:
  - Убран `"_default": "solid"` у `~lineStyle` в `ChartGrid/properties.json` (перегенерированы `props.ts` в `constructor` и `d1`). Теперь ручной `<D1Chart grid-line-style="dashed"><template #grid><D1ChartGrid /></template></D1Chart>` наследует `'dashed'` из контекста, а автономный `<D1ChartGrid />` по-прежнему получает `'solid'` через фолбэк `ChartContextInclude.getGridLineStyle()`.
  - В `ChartGridLines.ts` вертикальные линии (`linesX`) ограничены точными границами Y (`startY = basePaddingY + paddingTop * 2%`, `endY = 100 - basePaddingY%`).
- Оптимизированы `ChartMath.ts` (однопроходные циклы вместо spread, `Map` в `getSumMaxValueBySeries`, порядок методов), `ChartScale.ts` (единый `GeoIntl` в `toCoordinates`) и `ChartContextInclude.ts` (порядок `hasContext`, защита от повторного `onScopeDispose`).
- Устранено перекрытие нижней горизонтальной SVG-линии (`y = 100%`) с `border-bottom` у `--showBaseline`: в `ChartGridLines.ts` добавлена проверка `isBottomEdge(position)` (`Math.abs(position - 100) < 1e-6`), пропускающая автоматические деления и пользовательские линии Y на нижней границе при `context.isBaseline() === true`. При `paddingY > 0` (когда нижний тик `< 100%`) и при `showBaseline: false` все линии Y сохраняются.
- Добавлены недостающие наборы тестов: `ChartGridLines.test.ts` (`5/5`), `ChartGridDesign.test.ts` (`2/2`), `ChartGridInclude.test.ts` (`2/2`); расширены `ChartGrid.unit.test.ts`, `ChartGrid.test.ts`, `ChartGrid.ssr.test.ts`, `ChartContextInclude.test.ts`, `ChartMath.test.ts`, `ChartScale.test.ts`.
- Регрессия на коммите `a449c7d51` (27.12.2026): `packages/constructor` — `1037/1037` файлов (`8325/8325` тестов), ESLint по всем `Chart*`/`ChartGrid` файлам — 0 ошибок, `vue-tsc --noEmit` (`constructor`, `wiki`, `d1`) — 0 ошибок, сборка `demo` (SSR + Nitro) — успешно, Storybook `D1ChartGrid.stories.ts` — `7/7`. Повторный аудит `ChartGrid.ts`, `ChartGridDesign.tsx`, `ChartGridLines.ts`, `ChartGridInclude.ts`, `D1ChartGrid.vue`, `props.ts`, `properties.json`, `basicTypes.ts` — новых замечаний `P0`–`P2` нет.

## 3. Детальные находки и архитектурные заметки (`P0`–`P3`)

- Нерешённых находок `P0`–`P3` нет.
- **Чистота границ и безопасности:** `ChartGrid` декоративен (`aria-hidden="true"`, `pointer-events: none`), не содержит `v-html`/пользовательских URL/таймеров/DOM-слушателей, полностью SSR-безопасен.
