# Code Review: `CollageMasonryVertical.ts`

- **Файл:** [CollageMasonryVertical.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/CollageMasonryVertical.ts)
- **Дата:** 2026-12-23
- **Статус:** Завершено (`TC-VIS-005` исправлен и подтверждён ретестом в Chrome 160 — `gridAutoRows: 16.8px`, `Landscape: 141px`)

## 1. Executive Summary & Quality Score

- **Оценка:** **94 / 100 (Grade A)**
- Сам класс разделяет фазу чтения (`getComputedStyle` + `scrollHeight` в `updates`) и фазу записи (`grow.setGrow`), корректно отменяет `rAF` на `onUnmounted()`, проверяет `Number.isFinite(heightRatio) && heightRatio > 0` и использует именованную константу `COLLAGE_MASONRY_SCROLL_TOLERANCE = 4`. Все `12/12` unit-тестов зелёные.
- Однако в реальном Chrome 160 при `cell-size: 80px` и `gap: 8px` (`style.scss` даёт `grid-auto-rows: 0.8px`), `minHeight` для `Landscape` (`height=6`) составляет `44.8px`, а `CollageBar` (`48px`) отличается лишь на `3.2px < 4px` tolerance — `grow` не запускается и карточка остаётся схлопнутой до `45px`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый `DesignLifecycleAbstract`, батчинг DOM-записей |
| Dependencies & Usages | A | DI через геттеры |
| Modernity vs Legacy | A | Строгий TS, `import type` |
| Component / Class / Hook Design | A | Безопасные проверки `NaN`, `<= 0`, `isFinite` |
| Security | A | Нет инъекций |
| Accessibility & ARIA | N/A | Расчёт сетки |
| SSR & Isomorphism | A | Нет вызовов DOM в SSR |
| Memory Safety | A | `stopAnimationFrame()` на `cancel()` / `onUnmounted()` |
| Bugs & Edge Cases | B | В связке с `style.scss` без `max(1px, ...)` и `cell-size <= 80px` карточки сжимаются ниже высоты `CollageBar` |
| Unit Tests | A | 12/12 тестов зелёные |
| Project Rules | A | Двуязычный JSDoc/TSDoc |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

No automated fixes required (code is originally clean; root cause of collapsed rows is in `style.scss:68-75` and `DemoCollagePage.vue:215`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### `P2` — Защита `minHeight` при малых `cell-size` (связано с `P1` в `style.scss`)

- **Место:** [CollageMasonryVertical.ts:82-96](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/CollageMasonryVertical.ts#L82-L96)
- При `style.scss` с `max(1px, ...)` (и адекватным `cell-size` в демо) `heightRatio` всегда будет положительным и достаточным для корректного расчёта `growValue`.
