# Test Report: `D1CollageBar`

## 1. Executive Summary

- **Целевой компонент:** `D1CollageBar` (`@dxtmisha/d1/D1CollageBar` / `@dxtmisha/constructor/CollageBar`)
- **Демо-страница:** `http://127.0.0.1:5175/component-collage-bar` ([DemoCollageBarPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCollageBarPage.vue))
- **Дата прогона (ретест после пересборки):** 2026-12-23T09:53:14Z (ICT +07:00)
- **Окружение:** macOS, Puppeteer 26.3.0 / `Chrome/160.0.8195.19` (Blink), `deviceScaleFactor: 2`, Light & Dark (`html.d1-dark`), LTR & RTL (`html[dir="rtl"]`), `1440×900`, `768×1024`, `375×812`, `320×568`
- **Покрытие:** **13 проверок** — **12 ✅ / 1 ⚠️ / 0 ❌**
- **Ограничения окружения:** iOS Simulator (`xcrun simctl`), Firefox (Gecko) и WebKit не установлены в данном окружении и не запускались.

## 2. Baseline Matrix

### VIS
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовые форматы контента (`label`, `desc`, `button`, `icon`, `0`) | ✅ | Все 6 карточек отрендерены, `min-height: 48px`, `0` отображается как `"0"` | ![TC-VIS-001](./screenshots/TC-VIS-001-basic-1440x900.png) |
| `TC-VIS-002` | Позиции `static`, `top`, `bottom` (Light default) | ✅ | `static` relative, `top`/`bottom` absolute (`z-index: 4`, `blur(4.8px)`), белый текст на тёмном scrim | ![TC-VIS-002](./screenshots/TC-VIS-002-positions-default-1440x900.png) |
| `TC-VIS-003` | Позиции `top`, `bottom` в `selected` (Light) | ✅ | Фон `rgba(30,58,138,0.92)`, label `7.02:1`, description `5.01:1` (WCAG AA pass) | ![TC-VIS-003](./screenshots/TC-VIS-003-positions-selected-1440x900.png) |
| `TC-VIS-004` | Слоты `#default`, `#description`, `#trailing`, `#body` | ✅ | Все слоты попали в корректные контейнеры (`NEW` справа вне `__context`) | ![TC-VIS-004](./screenshots/TC-VIS-004-slots-1440x900.png) |
| `TC-VIS-005` | Dark mode (`d1-dark`) `positions` default и selected | ✅ | Default: `rgba(248,250,252,0.92)` на `rgba(2,6,23,0.32)` (**`15.06:1`** — WCAG AA pass); Selected: `rgba(2,6,23,0.92)` на `rgba(96,165,250,0.92)` | ![TC-VIS-006](./screenshots/TC-VIS-006-dark-positions-default-1440x900.png) |
| `TC-VIS-006` | RTL (`dir="rtl"`) зеркалирование | ✅ | Кнопки слева, текст справа, ширина 1278px, обрезаний нет | ![TC-VIS-007](./screenshots/TC-VIS-007-rtl-positions-1440x900.png) |

### INT
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | `selected`, `tag="div"`, `href`, `to` | ✅ | `selected` переключается; `tag="div"` → `<div>`; `href` → `<a href="#collage-bar-link">`; `to` → `<a href="/component-collage-bar">` | ![TC-INT-001](./screenshots/TC-INT-001-states-selected-1440x900.png) |
| `TC-INT-002` | Expose и события `click`/`clickLite` (`value`, `0`, `index`) | ✅ | Expose `value=bar-item-1, detail={"albumId":42,"source":"demo"}, tag=figcaption`; `value=0` → `{"type":"click","value":0}`; `index="bar-index-99"` → **`{"type":"click","value":"bar-index-99"}`** | — |
| `TC-INT-003` | Lifecycle mount / unmount | ✅ | `existsAfterUnmount: false`, `existsAfterRemount: true` | — |

### BND
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Empty, whitespace, числа, Unicode, unbroken, clamp 2/3, XSS | ✅ | `overflows: false` везде, `clamp` `2`/`3`, XSS выведен текстом (`xssInjectedImg: false`, `xssInjectedScript: false`) | ![TC-BND-001](./screenshots/TC-BND-001-boundaries-1440x900.png) |

### RSP
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | `768×1024`, `375×812`, `320×568` | ✅ | На всех 3 ширинах `hasHorizontalOverflow: false` (`768/768`, `375/375`, `320/320`) | ![TC-RSP-320](./screenshots/TC-RSP-320x568.png) |

### A11Y
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | ARIA, target size, focus ring, reduced-motion | ⚠️ | ARIA связаны (`labelId`, `descId`, `aria-label`), кнопка `80×32` (`≥ 24×24`), фокус `4px solid rgba(30,64,175,0.72)`. У `.d1-collageBar` `transitionDuration: 0s`, но у вложенной `D1Button` `0.15s` при `prefers-reduced-motion: reduce`. | — |

### LOG
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Console errors/warnings, pageerror, network | ✅ | `0` ошибок консоли, `0` предупреждений, `0` `pageerror`, `0` упавших запросов | — |

## 3. Engineering and UX Audit

- В Light и Dark mode `D1CollageBar` выглядит чисто, аккуратно и предсказуемо во всех вариантах и на всех ширинах (`1440` → `320`).
- Оба выявленных ранее `P1`-дефекта (`TC-VIS-005` и `TC-INT-002`) исправлены, пересобраны и подтверждены повторным прогоном в Chrome 160:
  1. **Dark mode overlay contrast (`TC-VIS-005`) — ✅ Resolved**: для `~position ~top` и `~bottom` задан фиксированный оверлей `slate-50`/`slate-950` (контраст вырос с `3.06:1` до **`15.06:1`**), для `~selected ~top`/`~bottom` сохранён `onPrimary`.
  2. **Event `index` fallback (`TC-INT-002`) — ✅ Resolved**: `index` пробрасывается в `CollageBar.ts` (`extra`) и `CollageBarInclude.ts` (`toBinds()`), клик по `demo-collage-bar-event-index` эмитит `{"type":"click","value":"bar-index-99"}`.
- Единственное оставшееся замечание вне зоны ответственности `CollageBar`:
  - **Reduced motion на вложенной `D1Button` (`TC-A11Y-001`)**: у самой `.d1-collageBar` `transitionDuration: 0s`, а у вложенной `D1Button` сохраняется `0.15s` при `prefers-reduced-motion: reduce` — относится к `D1Button`.

## 4. Active Failure and Regression Log

Активных сбоев нет (оба `P1`-дефекта исправлены и подтверждены ретестом 2026-12-23):

| Case ID | Severity | Status | Fix |
| --- | --- | --- | --- |
| `TC-VIS-005` | `P1` | ✅ Resolved | `D1CollageBar/properties.json` + `styleToken.scss`: фиксированный `slate-50`/`slate-950` оверлей (`3.06:1 → 15.06:1` в Dark mode), `onPrimary` сохранён для `~selected` |
| `TC-INT-002` | `P1` | ✅ Resolved | `CollageBar.ts` + `CollageBarInclude.ts`: добавлен `index` в `extra` и `toBinds()` (`{"type":"click","value":"bar-index-99"}`) |
