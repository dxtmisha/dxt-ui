# Отчёт визуального и функционального тестирования: `ChartSeriesLine`

## 1. Executive Summary

- **Компонент:** `D1ChartSeriesLine` / `ChartSeriesLine`
- **Исходники:** `packages/constructor/src/constructors/ChartSeriesLine/`, `packages/d1/src/components/Ui/ChartSeriesLine/`
- **Демо-стенд:** `http://127.0.0.1:5199/component-chart-series-line`
- **Дата прогона:** 2026-12-27 (UTC+7)
- **Окружение:** macOS, Puppeteer headless — Chrome `159.0.8154.113` (Blink, `deviceScaleFactor: 2`), Firefox `162.0.1` (Gecko)
- **iOS Simulator:** не запускался (`xcrun simctl` недоступен в окружении)
- **Покрытие:** 11 / 11 кейсов пройдено (✅ 11 / ⚠️ 0 / ❌ 0 / ⏭️ 0)
- **Доступность (`axe-core` WCAG 2.2 AA):** `0` нарушений
- **Логи:** `0` console errors, `0` console warnings, `0` page errors (Chrome и Firefox)

## 2. Baseline Matrix

### VIS
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | `smooth`, `linear`/`dashed`/`lg`, `paletteGradient + focus` и краевые подписи (`1440×900`, light) | ✅ | Яркий градиент обводки blue → teal (`stopOpacity: 1, 1`), не обрезанные подписи `20`, `82`, `52` | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-002` | Dark Mode, `D1Chart`, empty placeholder и RTL (`dir="rtl"`) | ✅ | `rtlSvgScale: "-1 1"`, `rtlPointsSvgScale: "-1 1"`, плавное затухание пустого состояния (`0.16 → 0`) | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) |
| `TC-VIS-003` | Круглые маркеры `<circle>` без искажения пропорций | ✅ | `pointsSvgHasViewBox: false`; `circleIsRound`: Chrome `8×8`, Firefox `9.5×9.5` (`ok: true`) | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |

### INT
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | `curve: linear`, `showArea: false`, `pointVisibility: edge` | ✅ | Путь содержит `L`, `area: false`, `circles: 2` (Chrome и Firefox) | — |
| `TC-INT-002` | `Reset` интерактивной панели | ✅ | Возврат к исходному состоянию (Chrome и Firefox) | — |

### BND
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустой массив `data: []` | ✅ | Модификатор `--empty`, `emptyRects: 2`, `emptyFadeFill: url(#v-6-area)`, `emptyStopOpacities: ["0.16", "0"]` | — |
| `TC-BND-002` | `paletteGradient: ['blue', 'teal']` | ✅ | `gradientDefs: 2`, `gradientStroke: url(#v-2-line)`, `gradientStopOpacities: ["1", "1"]` | — |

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

- Проведены 3 раунда визуальной проверки с полным циклом «правка → пересборка → повторное тестирование»:
  - Round 1 выявил сплющенные маркеры `<circle>`, обрезанные краевые подписи, сплошную синюю заглушку пустого состояния и отсутствие RTL-отражения SVG.
  - Round 2 устранил все перечисленные дефекты, но визуальный контроль выявил невидимый градиент линии `paletteGradient` из-за двойного подчёркивания (`__gradient__palette` вместо `__gradient--palette`).
  - Round 3 исправил модификаторы градиента в `ChartSeriesLineDesign.tsx` и подтвердил `gradientStopOpacities: ["1", "1"]` и `emptyStopOpacities: ["0.16", "0"]` в Chrome `159` и Firefox `162`.

## 4. Лог дефектов и регрессий

- **Round 1 → Resolved in Round 2:** `TC-VIS-003` (`P1`, эллиптические `<circle>`), `TC-BND-001` (`P1`, `palette-fill` перекрывал градиент `#emptyFade`), `TC-VIS-002` (`P1`, RTL SVG mirror) и обрезка демо-подписей — исправлено и подтверждено.
- **Round 2 → Resolved in Round 3:** `TC-BND-002` / `TC-VIS-001` (`P1`, `__gradient__palette` и `__gradient__empty` вместо `--palette` / `--empty`) — исправлено и подтверждено повторным прогоном Chrome `159` + Firefox `162`.

## Регрессионный прогон 2026-12-31 (изменения `ChartFocus` и `ChartOverlap`)

- **Ревизия:** `7e13a37af` и незакоммиченные изменения. **Окружение:** macOS, Chrome (Playwright, `channel: chrome`), демо на порту 5199.
- **Объём:** 12 автоматических проверок (один кейс может состоять из нескольких). Firefox, снимки тёмной темы и RTL по этому компоненту повторно не проверялись; WebKit и iOS Simulator не запускались (`simctl` недоступен).
- **Результат:** результаты на прежней и новой сборке совпадают; нарушений, вызванных изменениями, нет.
- `TC-BND-001`: пустое состояние рисуется одной `line.d1-chartSeriesLine__empty`, а не двумя `rect`. Ожидание кейса устарело; поведение то же и на прежней сборке.
