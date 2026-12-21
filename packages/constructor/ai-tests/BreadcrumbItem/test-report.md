# Test Report: `D1BreadcrumbItem` (`BreadcrumbItem`)

## 1. Executive Summary

- **Компонент:** [D1BreadcrumbItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/BreadcrumbItem/D1BreadcrumbItem.vue) / [BreadcrumbItem](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/BreadcrumbItem)
- **URL:** `http://localhost:3001/component-breadcrumb-item`
- **Дата прогона:** 2026-12-21T23:28+07:00
- **Среда:** Built-in WebView Browser (Chromium), macOS, `1440×900`, `768×1024`, `375×812`, `320×568`
- **Итог:** **12 ✅ / 0 ⚠️ / 0 ❌ / 0 ⏭️** (из `12` сценариев; регресс после правок прошёл на `100%`).

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR (`1440×900`) | ✅ | Все `5` форматов ссылок (`href`, `to` string/object, `value`, `index`), строковые/объектные/`null` иконки и кастомные стрелки отрендерены в одну ровную строку. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) |
| `TC-VIS-002` | Тёмная тема (`html.d1-dark`) | ✅ | Высокий контраст у обычных, `disabled`, `readonly` ссылок и иконок. | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL-режим (`html[dir="rtl"]`) | ✅ | Стрелки-разделители (`dir: true`) зеркалятся (`<`, `←`), ведущие иконки перемещаются справа от текста, кнопка `Back` зеркалит стрелку. | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | `disabled`, `readonly`, `back` | ✅ | `disabled` убирает `role`/`tabindex` и ставит `aria-disabled="true"`; `readonly` меняет `<a>` → `<span>`, ставит `aria-current="page"` и убирает стрелку; `back` меняет стрелку (`chevron_left` / `arrow_back`) и порядок элементов (`order: 2/4/6`). | ![TC-INT-001](./screenshots/TC-INT-001-back-mode-active.png) |
| `TC-INT-002` | `click` / `clickLite` и блокировка | ✅ | Клик по активному элементу дал `counts: 1/1` (`value: "event-item"`); принудительные клики по `disabled` и `readonly` не увеличили счётчик. | — |
| `TC-INT-003` | Expose API, Skeleton и `v-if` | ✅ | `getValue`/`getDetail` возвращают `initial-step` → `updated-step` → `initial-step`; `Skeleton` и `Unmount/Mount` работают чисто. | — |

### BND — Граничные случаи и безопасность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | `0`, `-42`, `3.14`, `A`, слоты, пустые, Unicode, XSS, `220px` | ✅ | `0` (`readonly` на демо) рендерится как `<span>`; `-42`/`3.14`/`A` — `<a>`; XSS экранирован (`0` `<img>` на странице); длинные строки в `220px` переносятся чисто без переполнения. | ![TC-BND-001](./screenshots/TC-BND-001-boundary-narrow-220px.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет `768×1024` | ✅ | `body=768px`, `overflowCount=0`. | — |
| `TC-RSP-002` | Мобильный `375×812` | ✅ | `body=375px`, `overflowCount=0`, аккуратный перенос строк. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ✅ | `body=320px`, `overflowCount=0`, чистое вертикальное выравнивание. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | ARIA, `Enter`/`Space`, `aria-hidden`, target size | ✅ | Перенесено в D1 по правилам: `"min-height": "{sys.spacing.size.sm}"` (`var(--d1-sys-spacing-size-sm)` = `24px`) в `packages/d1/src/components/Ui/BreadcrumbItem/properties.json`; все **`33/33`** элементов имеют высоту **`>= 24px`** (`min=24px`, `max=100px`, `0` элементов `< 24px`) с точным вертикальным центрированием. `Enter` (`1/1 → 2/2`), `Space` (`2/2 → 3/3`), `aria-hidden="true"` подтверждены. | — |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | `200 OK`, `50` запросов, `0` ошибок `>= 400`, `0` ошибок консоли. | — |

## 3. Engineering and UX Audit

- Компонент `D1BreadcrumbItem` / `BreadcrumbItem` полностью исправен во всех режимах, темах, направлениях (`LTR`/`RTL`) и разрешениях экрана.
- Единственное `⚠️` — высота кликабельной строки `20–21px` (при необходимости для standalone-навигации можно добавить минимальную высоту `24px`).

## 4. Active Failure and Regression Log

Активных дефектов нет (`0 ❌`).
