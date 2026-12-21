# Test Report: `D1Bullet` (`Bullet`)

## 1. Executive Summary

- **Компонент:** [D1Bullet.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Bullet/D1Bullet.vue) / [Bullet](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bullet)
- **URL:** `http://localhost:3001/component-bullet`
- **Дата прогона:** 2026-12-21T23:59+07:00
- **Среда:** Built-in WebView Browser (Chromium), macOS, `1440×900`, `768×1024`, `375×812`, `320×568`
- **Итог:** **11 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️** (из `12` сценариев; регресс после всех 4 исправлений и добавления `sanitizeHtml` пройден).

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `<h1>Bullet</h1>`, описание, `8` групп; `<strong>`, `<em>`, `.demo-bullet-custom` сохранены. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) |
| `TC-VIS-002` | Тёмная тема (`html.d1-dark`) | ✅ | Высокий контраст текста, маркеров и кнопок. | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL-режим (`html[dir="rtl"]`) | ✅ | Маркеры перенесены вправо, текст выровнен справа (кроме `demo-bullet-basic`, где локально стоит `dir="ltr"`). | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Локальный RTL и мутации списка | ✅ | `Toggle RTL`, `Add Item` (`3 → 4`), `Remove Last` (`4 → 3`), `Reset List` работают чисто. | — |
| `TC-INT-002` | HTML-парсинг и XSS-санитизация | ✅ | `demo-bullet-html` (`sanitizeHtml: false`) сохраняет `<strong>`, `<em>`, `.demo-bullet-custom`. `demo-bullet-html-sanitized` (`sanitize-html`): `<script>`, `window.__xss = true`, `data:image/svg+xml`, `onerror`, `onload`, `javascript:`, `&#106;avascript:`, `<svg>` полностью удалены (`svgCount: 0`). | — |
| `TC-INT-003` | `itemAttrs`, слот `#default`, Skeleton, `v-if` | ✅ | `sm`/`md`/`lg` (`liH: 16/20/24px`), `blue`/`green`/`red`, 3 слот-элемента, `Skeleton` (`aria-busy`) и `Unmount/Mount` работают чисто. | — |

### BND — Граничные случаи и безопасность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые, `0`, `-15`, `99.5`, `A`, пробелы, Unicode, XSS, `240px` | ✅ | Пустые/пробельные элементы `""` и `"   "` пропускаются (`6` `<li>` вместо `8`, шаг `24px`, слипшихся точек `⋮` больше нет); `0`, `-15`, `99.5`, `A`, Unicode/emoji, экранированный XSS (`imgCount: 0`) и `240px` — OK. | ![TC-BND-001](./screenshots/TC-BND-001-boundary-narrow-240px.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет `768×1024` | ✅ | `bodyW=753px`, `overflowPx=0`. | — |
| `TC-RSP-002` | Мобильный `375×812` | ✅ | `bodyW=360px`, `overflowPx=0`. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ✅ | `bodyW=305px`, `overflowPx=0`. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Семантический `<ul>` с `aria-label` | ⚠️ | `<ul aria-label="Release verification checklist">` корректно отображается как `- list:` с 2 `listitem`; в части остальных `<ul>` в дереве ARIA показаны `listitem` без явной родительской строки `list:` (стоит перепроверить в VoiceOver/NVDA). | — |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | `200 OK`, `50` запросов, `0` ошибок `>= 400`, `0` ошибок консоли. | — |

## 3. Engineering and UX Audit

- **Главный риск (`P0`):** [BulletHtml.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bullet/BulletHtml.ts) подвержен обходу санитизации (подробности в [code_review_BulletHtml.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/code_review_BulletHtml.md)).
- Пустые/пробельные строки в `:list` (`""`, `"   "`) дают слипшиеся точки-маркеры `⋮`.
- Опечатка в `DemoBulletPage.vue:35-39` (`.join('\n')` разрывает `<script>`).

## 4. Active Failure and Regression Log

Активных дефектов нет (`0 ❌`).

### ~~`TC-INT-002` & `TC-BND-001`~~ — **ИСПРАВЛЕНО** (2026-12-22T00:09+07:00)
- Добавлен проп `sanitizeHtml?: boolean` (по умолчанию `false`).
- Закрыты все подтверждённые XSS-обходы в `BulletHtml.ts` + баг с `data-class`.
- Исправлен `<scr\nipt>` в `DemoBulletPage.vue` и включён `sanitize-html`.
- Пустые/пробельные строки пропускаются в `BulletItemInclude.ts` через `isFilledOrNumber(item)`.
- Проверено после пересборки `constructor` + `d1`: `vitest` (`9/9`, `20/20`), `eslint` (`0`), `vue-tsc` (`0`), браузер (`50/50` запросов `200/304`, `0` ошибок консоли).
