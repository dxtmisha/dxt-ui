# Отчёт о тестировании: `Badge` (`D1Badge`)

## 1. Executive summary

- **Компонент:** `D1Badge` ([D1Badge.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Badge/D1Badge.vue))
- **Конструктор:** [Badge](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Badge)
- **URL:** `http://localhost:3001/component-badge`
- **Демо-страница:** [DemoBadgePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoBadgePage.vue)
- **Дата прогона:** 2026-12-21T17:06+07:00
- **Среда:** Chromium (webview), macOS, `1440×900`, `768×1024`, `375×812`, `320×568`, Light/Dark, LTR/RTL
- **Итог:** **6 ✅ / 2 ⚠️ / 0 ❌** (всего 8 сводных групп проверок)
- **Автоматические проверки:** `vitest` — **5/5 файлов, 23/23 тестов пройдено**; `eslint` — **0 ошибок**; `vue-tsc` (`constructor`) — **0 ошибок**.

## 2. Baseline matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Types, Dot, Icons & Numbers | ✅ | `8` (`primary`), `new` (`secondary`), `2` (`outline`); 3 overlay + 2 static точки; `Toggle Icon Turn`/`Hide` работают; `Add +25` (`0 → 25 → 50`) и `Reset to 0` обновляют счётчик; `99+`, `9,999+`, `12 500` отформатированы верно. | ![TC-VIS-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-002` | States, Sizes, Overlaps & Positions (9-grid) | ✅ | `Toggle Selected`/`Hide` работают (`opacity: 0; pointer-events: none; aria-hidden="true"`), 3 `.d1-badge--hideAuto` скрыты; `sm` `23.15×20`, `md` `33.48×24`, `lg` `54.95×28`; `rectangular`/`circular`/`static` и все 9 точек сетки `3×3` позиционированы ровно. | ![TC-VIS-002](./screenshots/TC-VIS-002-mid-chromium-1440x900.png) |
| `TC-VIS-003` | All 24 Palettes (Light, Dark & RTL) | ⚠️ | Все 72 палитры (`24 × primary/secondary/outline`) отрисованы ярко и чётко в Light и Dark; `RTL` корректно зеркалит `Positions`, `Types` и `Compound Integrations`. Низкий контраст только у буквальных `white` (`secondary`/`outline` в светлой) и `black` (`secondary`/`outline` в тёмной) на совпадающем фоне страницы. | ![TC-VIS-003 dark](./screenshots/TC-VIS-003-dark-ltr-chromium-1440x900.png) ![TC-VIS-003 rtl](./screenshots/TC-VIS-003-dark-rtl-chromium-1440x900.png) |

### INT — Функциональное поведение

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Blur, Skeleton & Lifecycle | ✅ | `Disable/Enable Blur` переключает `d1-badge--blur` на всех 3 бейджах; `Disable/Enable Skeleton` переключает `aria-busy` на `.d1-skeleton` (5 плейсхолдеров); `Unmount/Mount Badge` переключает `Mounted` (`1 → 0 → 1`). | ![TC-INT-001](./screenshots/TC-INT-001-bottom-chromium-1440x900.png) |

### BND — Граничные значения

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Empty, whitespace, numeric, Unicode, XSS, Narrow Box | ✅ | Пустой (`demo-badge-empty`) и пробельный бейджи скрыты (`hideAuto`); `A`, `-5`, `12.5`, Unicode/emoji корректны; XSS `<img src=x onerror=alert(1)>` и `<script>` экранированы (`0` внедрённых узлов); длинный токен усекается многоточием в `220px` (`186px`). | ![TC-BND-001](./screenshots/TC-INT-001-bottom-chromium-1440x900.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | `overflowsViewport: false` на всех 4 разрешениях. | ![TC-RSP-001](./screenshots/TC-RSP-001-mobile-chromium-375x812.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `role`, `aria-label`, `aria-hidden` и заголовки | ⚠️ | `role="status"`, `aria-live="polite"`, `aria-label`, `aria-hidden` на внутренней метке и скрытых бейджах работают корректно. Замечание только к `DemoBadgePage.vue`: заголовки перепрыгивают `<h1> → <h4>` (`h1=1, h2=0, h3=0, h4=15`). | — |

### LOG — Runtime и сеть

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | **0** ошибок в консоли, **0** неудачных запросов (`>= 400`) из **50**. | — |

## 3. Engineering and UX audit

- Конструктор `Badge` (`Badge.ts`, `BadgeDesign.tsx`, `BadgeInclude.ts`, `style.scss`) чистый — дополнительных правок не требуется.
- `Compound Integrations` на `/component-badge` использует `D1Avatar` — после пересборки `constructor`/`d1` применится фикс `z-index: 16` из `Avatar/style.scss`.
- Незначительные замечания: контраст буквальных `white` (Light) / `black` (Dark) у `secondary`/`outline` и уровни заголовков `DemoBadgePage.vue` (`<h1> → <h4>`).

## 4. Active failure and regression log

Активных провалов (`❌`) нет.
