# Test Report: `D1Collage`

## 1. Executive Summary

- **Целевой компонент:** `D1Collage` (`@dxtmisha/d1/D1Collage` / `@dxtmisha/constructor/Collage`)
- **Демо-страница:** `http://127.0.0.1:5175/component-collage` ([DemoCollagePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCollagePage.vue))
- **Дата прогона (ретест после пересборки):** 2026-12-23T10:35:00Z (ICT +07:00)
- **Окружение:** macOS, Puppeteer 26.3.0 / `Chrome/160.0.8195.19` (Blink), `deviceScaleFactor: 2`, Light & Dark (`html.d1-dark`), LTR & RTL (`html[dir="rtl"]`), `1440×900`, `768×1024`, `375×812`, `320×568`
- **Покрытие:** **15 проверок** — **13 ✅ / 2 ⚠️ / 0 ❌**
- **Ограничения окружения:** iOS Simulator (`xcrun simctl`), Firefox (Gecko) и WebKit не установлены в данном окружении и не запускались.

## 2. Baseline Matrix

### VIS
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | `standard` (4 колонки) | ✅ | 4 равных квадратных карточки, `overflow: false` | ![TC-VIS-001](./screenshots/TC-VIS-001-standard-1440x900.png) |
| `TC-VIS-002` | `quilted` (все span) | ⚠️ | Все 6 span применены корректно, `overflow: false`, но порядок + dense оставляет два 1×1 пробела справа от `Large` и `Banner` (особенность данных демо) | ![TC-VIS-002](./screenshots/TC-VIS-002-quilted-1440x900.png) |
| `TC-VIS-003` | `woven` (3 колонки) | ✅ | Шахматное чередование `[false, true, false, true, false, true]`, высоты `562px` / `449px` | ![TC-VIS-003](./screenshots/TC-VIS-003-woven-1440x900.png) |
| `TC-VIS-004` | `masonryHorizontal` + Expose | ✅ | 5 элементов в одной строке (`1280px`), `overflow: false`, `Updates: 1`, `getValue(): undefined | getDetail(): undefined` | ![TC-VIS-004](./screenshots/TC-VIS-004-masonry-horizontal-1440x900.png) |
| `TC-VIS-005` | `masonryVertical` | ✅ | При `cell-size: 240px`, `gap: 8px`: `gridAutoRows: 16.8px`, `Tall Pin: 438px`, `Square: 240px`, `Portrait: 314px`, `Landscape: 141px`, `Tall Pin 2: 389px` (`overflow: false`) | ![TC-VIS-005](./screenshots/TC-VIS-005-masonry-vertical-1440x900.png) |
| `TC-VIS-006` | `CollageBar` позиции (Light & Dark) | ✅ | В обеих темах высокий контраст (`darkMode`: `rgba(248,250,252,0.92)` на `rgba(2,6,23,0.32)`) | ![TC-VIS-009](./screenshots/TC-VIS-009-dark-bar-positions-1440x900.png) |
| `TC-VIS-007` | Динамические колонки `1`, `2`, `4`, `12` | ✅ | `1` (`1280×1280`), `2` (`636×636`), `4` (`314×314`), `12` (`99×99`), везде `overflow: false` | ![TC-VIS-007-12](./screenshots/TC-VIS-007-cols-12.png) |
| `TC-VIS-008` | Слоты `#default`, `#barBody`, `#barTrailing` | ✅ | Корректная проекция `Custom #barBody` и `#barTrailing` | ![TC-VIS-008](./screenshots/TC-VIS-008-slot-1440x900.png) |
| `TC-VIS-009` | RTL (`dir="rtl"`) на `woven` | ✅ | Зеркалирование справа налево, `compact`: `[false, true, false, true, false, true]` | ![TC-VIS-010](./screenshots/TC-VIS-010-rtl-woven-1440x900.png) |

### INT
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Control (`ArrowRight`, `Space`, `Enter`, `control=false`) | ✅ | Focus `v-7-0-std-1 → v-7-1-std-2`; `Space` добавил `std-2`, `Enter` снял `std-2`; при `control=false` клик не изменил `selected` | ![TC-INT-001](./screenshots/TC-INT-001-control-1440x900.png) |
| `TC-INT-002` | Lifecycle mount / unmount | ✅ | `existsAfterUnmount: false`, `existsAfterRemount: true` | — |

### BND
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Custom keys, empty, narrow, XSS | ✅ | Лейблы `["0", "-12.5", "Tiếng Việt / Кириллица / 🚀", "<img src=x onerror=alert(1)>"]`, `xssInjectedImg: false`, `xssInjectedScript: false`, `emptyItemCount: 0`, `narrowOverflows: false` (`238/238`) | ![TC-BND-001](./screenshots/TC-BND-001-custom-keys-1440x900.png) |

### RSP
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | `768×1024`, `375×812`, `320×568` (все 5 вариантов) | ⚠️ | `hasHorizontalOverflow: false` и `variantOverflow: false` на всех 5 вариантах и всех ширинах, но на `375px` `standard` с фиксированными `columns="4"` (демо) сжимает карточки до ~88px | ![TC-RSP-375](./screenshots/TC-RSP-standard-375x812.png) |

### A11Y
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `listbox` / `option` / отсутствие вложенных `role="button"` | ✅ | `role="listbox"`, `aria-multiselectable="true"`, `tabindex="0"`, `aria-label`; элементы имеют `role="option"`, `aria-selected`, `tabindex="-1"`, а у `.__body` `nestedBodyRole: null`, `nestedBodyTabindex: null` | — |

### LOG
| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Console, `pageerror`, network | ✅ | `0` ошибок консоли, `0` предупреждений, `0` `pageerror`, `0` упавших запросов | — |

## 3. Engineering and UX Audit

- `D1Collage` демонстрирует очень зрелую архитектуру (ленивый DI, container queries, RTL-aware `woven`, чистая ARIA-иерархия `listbox` / `option`).
- Выявленный ранее дефект **`TC-VIS-005` (`P1`) — ✅ Resolved**: добавлен `max(1px, ...)` в [Collage/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/style.scss#L66-L77) и `:cell-size="240"` в [DemoCollagePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCollagePage.vue). После пересборки в Chrome 160 `gridAutoRows: 16.8px`, `Landscape: 141px`, `Square: 240px`, `Tall Pin: 438px`.
- Некритичные наблюдения демо (`⚠️`): `TC-VIS-002` (две пустые 1×1 ячейки в `quilted` из-за набора/порядка span в демо) и `TC-RSP-001` (фиксированные 4 колонки на 375px в `DemoCollagePage.vue`).

## 4. Active Failure and Regression Log

Активных сбоев нет:

| Case ID | Severity | Status | Root Cause & Fix |
| --- | --- | --- | --- |
| `TC-VIS-005` | `P1` | ✅ Resolved | Добавлен `max(1px, ...)` в [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Collage/style.scss#L66-L77) и `:cell-size="240"` в [DemoCollagePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCollagePage.vue). Подтверждено ретестом в Chrome 160 (`13 ✅ / 2 ⚠️ / 0 ❌`). |
