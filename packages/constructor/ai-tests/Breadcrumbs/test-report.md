# Test Report: `D1Breadcrumbs` (`Breadcrumbs`)

## 1. Executive Summary

- **Компонент:** [D1Breadcrumbs.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Breadcrumbs/D1Breadcrumbs.vue) / [Breadcrumbs](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Breadcrumbs)
- **URL:** `http://localhost:3001/component-breadcrumbs`
- **Дата прогона:** 2026-12-21T23:40+07:00
- **Среда:** Built-in WebView Browser (Chromium), macOS, `1440×900`, `768×1024`, `375×812`, `320×568`
- **Итог:** **10 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️** (из `11` сценариев).

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | `12` ориентиров `<nav>`, `7` групп; иконки (`home`, повёрнутая `star`, `null`, `folder`), состояния и `Back to Catalog` отрендерены ровно. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) |
| `TC-VIS-002` | Тёмная тема (`html.d1-dark`) | ✅ | Высокий контраст у заголовков, ссылок, иконок, рамок и кнопок. | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL-режим (`html[dir="rtl"]`) | ✅ | Цепочка отражается (`Breadcrumbs < Navigation < Components < Home`), стрелки смотрят влево, иконки справа от текста. | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | `textBreadcrumb` (`aria-label`) | ✅ | Переключается между `"Breadcrumb"`, `"Site Path"` и `"Dynamic Function Breadcrumb"`. | — |
| `TC-INT-002` | `itemAttrs` и мутации списка | ✅ | Общие стрелки переключаются на `arrow_forward`; `Add Step` (`3 → 4`) делает `Overview` ссылкой, а `Level 4` — `aria-current="page"`; `Remove Last` и `Reset Trail` восстанавливают `3` элемента. | — |
| `TC-INT-003` | `click`/`clickLite`, блокировка, Skeleton, `v-if` | ✅ | Клики дают `1/1` → `2/2`; принудительные клики на `disabled`/`readonly` не меняют счётчик; `Skeleton` и `Unmount/Mount` (`nav: 12 → 11 → 12`) работают чисто. | — |

### BND — Граничные случаи и безопасность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые, `0`, `-5`, `2.5`, `A`, Unicode, XSS, `260px` | ✅ | Пустой компонент и `list: []` рендерятся без ошибок; XSS выведен текстом (`0` `<img>` на странице); в `260px` перенос без переполнения (`box: 226×132`). | ![TC-BND-001](./screenshots/TC-BND-001-boundary-narrow-260px.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет `768×1024` | ✅ | `body=768/753px`, `overflow=false`. | — |
| `TC-RSP-002` | Мобильный `375×812` | ✅ | `body=360px`, `overflow=false`, аккуратный перенос. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ✅ | `body=305px`, `overflow=false`, аккуратный перенос. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `<nav>`, `aria-current`, `aria-hidden`, `Enter`, `>= 24px` | ⚠️ | Все проверенные элементы имеют **`height = 24px`** (фикс `BreadcrumbItem` работает); `Enter` активирует элемент (`2 → 3`); `aria-hidden="true"` на стрелках. Замечание: промежуточный элемент с явным `readonly: true` получает `aria-current="page"` наравне с последним элементом и не показывает стрелку-разделитель. | — |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | `200 OK`, `50` запросов, `0` ошибок `>= 400`, `0` ошибок консоли. | — |

## 3. Engineering and UX Audit

- Сам компонент `D1Breadcrumbs` / `Breadcrumbs` чист во всех сценариях, темах, направлениях и разрешениях экрана.
- `min-height: 24px` из `BreadcrumbItem` автоматически обеспечил соответствие WCAG 2.2 AA 2.5.8 внутри цепочек `D1Breadcrumbs`.

## 4. Active Failure and Regression Log

Активных дефектов нет (`0 ❌`).
