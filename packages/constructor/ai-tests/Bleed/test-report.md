# Test Report: `D1Bleed` (`Bleed`)

## 1. Executive Summary

- **Компонент:** [D1Bleed.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Bleed/D1Bleed.vue) / [Bleed](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bleed)
- **URL:** `http://localhost:3001/component-bleed`
- **Дата прогона:** 2026-12-21T20:13+07:00
- **Среда:** Built-in WebView Browser (Chromium), macOS, `1440×900` (фактическая ширина макета `854px`), `768×1024`, `375×812`, `320×568`
- **Итог:** **10 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️** (все `12` сценариев; `0` дефектов в самом `D1Bleed`).

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый full-bleed Light / LTR | ✅ | `.d1-bleed` расширяется симметрично до границ рамки: `x=17, w=820` внутри `.demo-box` (`x=16, w=822`), `<p>` остался в отступах (`x=33, w=788`). Вложенный `D1Block` + `D1Bars` выровнен аналогично. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) |
| `TC-VIS-002` | Тёмная тема (`html.d1-dark`) | ⚠️ | Сам `D1Bleed` и баннеры выглядят чётко с хорошим контрастом; общая ссылка демо-обёртки `Black` ([DemoLinkBlack.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/components/DemoLinkBlack.vue#L6)) имеет низкий контраст. | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL-режим (`html[dir="rtl"]`) | ✅ | Симметричное расширение сохранено: `.d1-bleed` `x=17, w=820` внутри `.demo-box` `x=16, w=822`; `<p>` `x=33, w=788`. | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Динамические теги (`div`..`footer`) | ✅ | Все `7/7` тегов (`div`, `section`, `article`, `figure`, `aside`, `header`, `footer`) переключаются и обновляют корневой DOM-элемент. | — |
| `TC-INT-002` | Слияние атрибутов и вложенные компоненты | ✅ | `[data-testid="demo-bleed-merged"]` рендерится как `<section class="d1-bleed demo-bleed-page__custom">`; `D1Alert` и `D1Block`+`D1Bars` корректны. | — |
| `TC-INT-003` | Жизненный цикл (`v-if`) | ✅ | `Unmount Bleed` (`15` → `14` элементов, `Mounted: false`) и `Mount Bleed` (`14` → `15`, `Mounted: true`) работают чисто. | — |

### BND — Граничные случаи и безопасность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой, `0`, `-12.5`, `A`, длинный токен, Unicode, XSS, `280px` | ✅ | Все граничные значения рендерятся ровно; длинный токен переносится на 2 строки без переполнения; XSS выведен текстом (`0` `<img>`); в узком `280px` контейнере `.d1-bleed` `x=17, w=278` внутри `x=16, w=280`. | ![TC-BND-001](./screenshots/TC-BND-001-boundary-narrow-lifecycle.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет `768×1024` | ✅ | `bodyWidth=768, overflow=false`, `.d1-bleed` `x=17, w=734` внутри `x=16, w=736`. | — |
| `TC-RSP-002` | Мобильный `375×812` | ✅ | `bodyWidth=375, overflow=false`, `.d1-bleed` `x=13, w=349` внутри `x=12, w=351`. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ✅ | `bodyWidth=320, overflow=false`, `.d1-bleed` `x=13, w=294` внутри `x=12, w=296`. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `role="region"`, `aria-label`, фокус и заголовки | ⚠️ | `role="region"` и `aria-label` проброшены на `<section>`; кнопка `Focus Action` (`115×40px`) получает фокус через `Tab`. На демо-странице иерархия заголовков прыгает `<h1>` → `<h4>` / `<h3>` (особенность `D1Group` без `tag-header="h2"`). | — |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | `200 OK`, `0` неуспешных запросов (`>= 400`), ошибок консоли нет. | — |

## 3. Engineering and UX Audit

- Сам компонент `D1Bleed` / `Bleed` работает безупречно во всех темах, направлениях (`LTR`/`RTL`), размерах экранов и с вложенными компонентами.
- Единственные `⚠️` относятся к общей обёртке демо-страниц (`DemoLinkBlack.vue` и заголовки `D1Group`).

## 4. Active Failure and Regression Log

Активных дефектов нет (`0 ❌`).
