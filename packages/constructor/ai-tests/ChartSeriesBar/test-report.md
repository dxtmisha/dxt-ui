# Отчёт визуального и функционального тестирования: `ChartSeriesBar`

## 1. Executive Summary

- **Компонент:** `D1ChartSeriesBar` / `ChartSeriesBar`
- **Исходники:** `packages/constructor/src/constructors/ChartSeriesBar/`, `packages/d1/src/components/Ui/ChartSeriesBar/`
- **Демо-стенд:** `http://127.0.0.1:5199/component-chart-series-bar`
- **Дата прогона:** 2026-12-27 (UTC+7)
- **Окружение:** macOS, Puppeteer headless — Chrome `159.0.8154.113` (Blink, `deviceScaleFactor: 2`), Firefox `162.0.1` (Gecko)
- **iOS Simulator:** не запускался (`xcrun simctl` недоступен в окружении)
- **Покрытие:** 10 / 10 кейсов пройдено (✅ 10 / ⚠️ 0 / ❌ 0 / ⏭️ 0)
- **Доступность (`axe-core` WCAG 2.2 AA):** `0` нарушений
- **Логи:** `0` console errors, `0` console warnings, `0` page errors (Chrome и Firefox)

## 2. Baseline Matrix

### VIS
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | `solid`, `subtle`, `direction="y"`, `showConnectors`, `floating`, negative и `[min, max]` range (`1440×900`, light) | ✅ | Все варианты отрисованы чисто, подпись `25` не перекрывает заголовок карточки (Round 2) | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-002` | Dark Mode, `D1Chart` context и RTL (`dir="rtl"`) | ✅ | `rtlSvgScale: "-1 1"`, подписи `55 / 80 / 30` совпадают со столбцами, `Bar A / Bar B` внутри сетки | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) |

### INT
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | `showConnectors` ON и `labelVisibility: edge` | ✅ | `connectors: 2`, `labels: 2` (Chrome и Firefox) | — |
| `TC-INT-002` | `Reset` интерактивной панели | ✅ | Возврат к исходному состоянию (Chrome и Firefox) | — |

### BND
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Standalone режим без `width`/`height` | ✅ | `standaloneHasViewBox: false`, `standalonePolygons: 0`, столбцы не обрезаются (`paddingX: 15`) | — |
| `TC-BND-002` | Отрицательные значения, `[min, max]` и фокус | ✅ | `rangeNegCount: 1`, `rangeMinMaxCount: 1`, `rangeFocusCount: 1` | — |

### RSP
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Отсутствие горизонтального переполнения | ✅ | `1440×900`, `768×1024`, `375×812`, `320×568` — все `scrollWidth === innerWidth` | — |

### A11Y
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Декоративный `aria-hidden="true"` | ✅ | `allAriaHidden: true` (Chrome и Firefox) | — |
| `TC-A11Y-002` | `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) | ✅ | `[]` (`0` нарушений) | — |

### LOG
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Чистая консоль и отсутствие page errors | ✅ | `0` ошибок / `0` предупреждений / `0` исключений (Chrome и Firefox) | — |

## 3. Инженерный и UX-аудит

- В Round 1 выявлено расхождение в RTL между SVG-столбцами и HTML-подписями (отсутствовало горизонтальное отражение `&__svg`), а также выход столбцов за края в демо-карточках.
- В Round 2 добавлен `@include ui.scale(#{ui.isDir()} 1);` на `&__svg` и скорректированы демо-отступы (`__plot`, `:padding-x="16"`/`15"`). Повторный прогон в Chrome `159` и Firefox `162` подтвердил полное совпадение столбцов и подписей.

## 4. Лог дефектов и регрессий

- **Round 1 → Resolved in Round 2:** `TC-VIS-002` (`P1`, рассинхронизация RTL SVG vs HTML labels) — исправлено и подтверждено повторным прогоном Chrome `159` + Firefox `162`.
- **Round 1 → Resolved in Round 2 (demo):** `TC-VIS-001` / `TC-BND-001` (`P2`, перекрытие заголовка `25` и обрезка крайних столбцов) — исправлено и подтверждено.

## Регрессионный прогон 2026-12-31 (изменения `ChartFocus` и `ChartOverlap`)

- **Ревизия:** `7e13a37af` и незакоммиченные изменения. **Окружение:** macOS, Chrome (Playwright, `channel: chrome`), демо на порту 5199.
- **Объём:** 11 автоматических проверок (один кейс может состоять из нескольких). Firefox, снимки тёмной темы и RTL по этому компоненту повторно не проверялись; WebKit и iOS Simulator не запускались (`simctl` недоступен).
- **Результат:** результаты на прежней и новой сборке совпадают; нарушений, вызванных изменениями, нет.
- `TC-INT-001`: соединители рисуются как `rect.d1-chartSeriesBar__connector` с `clip-path: polygon()`, а не как `polygon`. Кейс описывал устаревшую разметку и уточнён; поведение то же и на прежней сборке.
