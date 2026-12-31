# Отчёт визуального и функционального тестирования: `ChartLegend`

## 1. Executive Summary

- **Компонент:** `D1ChartLegend` / `ChartLegend`
- **Исходники:** `packages/constructor/src/constructors/ChartLegend/`, `packages/d1/src/components/Ui/ChartLegend/`
- **Демо-стенд:** `http://127.0.0.1:5199/component-chart-legend`
- **Дата прогона:** 2026-12-27 (UTC+7)
- **Окружение:** macOS, Puppeteer headless — Chrome `159.0.8154.113` (Blink, `deviceScaleFactor: 2`, включая `forced-colors: active`), Firefox `162.0.1` (Gecko)
- **iOS Simulator:** не запускался (`xcrun simctl` недоступен в окружении)
- **Покрытие:** 11 / 11 кейсов пройдено (✅ 11 / ⚠️ 0 / ❌ 0 / ⏭️ 0)
- **Доступность (`axe-core` WCAG 2.2 AA):** `0` нарушений
- **Логи:** `0` console errors, `0` console warnings, `0` page errors (Chrome и Firefox)

## 2. Baseline Matrix

### VIS
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый список, кастомный слот `#item` и легенда внутри `D1Chart` (`1440×900`, light) | ✅ | 3 элемента с цветовыми точками, кастомный слот использует `.d1-font--bodySmall` (Round 2) | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-002` | Dark Mode и RTL (`dir="rtl"`) | ✅ | Корректный контраст и порядок элементов справа налево | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) |

### INT
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Клик и нажатие `Enter` на `<button>` | ✅ | Событие `select` сработало дважды (`Select count: 2`), выбран `cost` (Chrome и Firefox) | — |
| `TC-INT-002` | Кнопка `Reset selection` | ✅ | Счётчик сброшен в `Select count: 0` (Chrome и Firefox) | — |

### BND
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Повторяющиеся `name` | ✅ | `dupCount: 2` с уникальными ключами через `ChartMath.getUniqueKey` | — |
| `TC-BND-002` | Пустой массив `items: []` | ✅ | `emptyCount: 0` элементов `<li>` | — |

### RSP
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Отсутствие горизонтального переполнения | ✅ | `1440×900`, `768×1024`, `375×812`, `320×568` — все `scrollWidth === innerWidth` | — |

### A11Y
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Семантика `role="list"`, `aria-label`, `<li role="listitem"> > <button type="button">` | ✅ | `role: "list"`, `ariaLabel: "Revenue legend"`, `buttonCount: 3`, `min-height: 24px` | — |
| `TC-A11Y-002` | `forced-colors: active` (Windows High Contrast) | ✅ | Высокий контраст, маркеры и текст чётко различимы | ![TC-A11Y-002](./screenshots/TC-A11Y-002-chrome-forced-colors.png) |
| `TC-A11Y-003` | `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) | ✅ | `[]` (`0` нарушений) | — |

### LOG
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Чистая консоль и отсутствие page errors | ✅ | `0` ошибок / `0` предупреждений / `0` исключений (Chrome и Firefox) | — |

## 3. Инженерный и UX-аудит

- Семантическая замена интерактивных элементов на `<button type="button">` обеспечила нативную клавиатурную доступность и чистый прогон `axe-core` (`0` нарушений) и `forced-colors`.
- В Round 2 в демо-примере `#item` добавлен класс типографики `d1-font--bodySmall`.

## 4. Лог дефектов и регрессий

- **Round 1 → Resolved in Round 2 (demo):** `TC-VIS-001` (`P2`, дефолтный serif-шрифт в демо-слоте `#item`) — исправлено и подтверждено повторным прогоном Chrome `159` + Firefox `162`.

## Регрессионный прогон 2026-12-31 (изменения `ChartFocus` и `ChartOverlap`)

- **Ревизия:** `7e13a37af` и незакоммиченные изменения. **Окружение:** macOS, Chrome (Playwright, `channel: chrome`), демо на порту 5199.
- **Объём:** 12 автоматических проверок (один кейс может состоять из нескольких). Firefox, снимки тёмной темы и RTL по этому компоненту повторно не проверялись; WebKit и iOS Simulator не запускались (`simctl` недоступен).
- **Результат:** результаты на прежней и новой сборке совпадают; нарушений, вызванных изменениями, нет.
