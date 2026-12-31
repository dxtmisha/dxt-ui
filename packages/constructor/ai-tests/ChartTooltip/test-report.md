# Отчёт визуального и функционального тестирования: `ChartTooltip`

## 1. Executive Summary

- **Компонент:** `D1ChartTooltip` / `ChartTooltip`
- **Исходники:** `packages/constructor/src/constructors/ChartTooltip/`, `packages/d1/src/components/Ui/ChartTooltip/`
- **Демо-стенд:** `http://127.0.0.1:5199/component-chart-tooltip`
- **Дата прогона:** 2026-12-27 (UTC+7)
- **Окружение:** macOS, Puppeteer headless — Chrome `159.0.8154.113` (Blink, `deviceScaleFactor: 2`), Firefox `162.0.1` (Gecko)
- **iOS Simulator:** не запускался (`xcrun simctl` недоступен в окружении)
- **Покрытие:** 9 / 9 кейсов пройдено (✅ 9 / ⚠️ 0 / ❌ 0 / ⏭️ 0)
- **Доступность (`axe-core` WCAG 2.2 AA):** `0` нарушений
- **Логи:** `0` console errors, `0` console warnings, `0` page errors (Chrome и Firefox)

## 2. Baseline Matrix

### VIS
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | `direction="x"`, `direction="y"`, закрытое состояние и слот `#item` (`1440×900`, light) | ✅ | Элементы слота `#item` корректно разнесены по строкам (`Revenue: 1,234` / `Profit: 420`, Round 2) | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-002` | Dark Mode и RTL (`dir="rtl"`) | ✅ | Читаемые цвета в тёмной теме и зеркальная раскладка точек справа в RTL | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) |

### INT
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переключение `direction: y` и `disabled: true` | ✅ | Класс `d1-chartTooltip--direction--y`, `aria-hidden="true"` на `.body` (Chrome и Firefox) | — |
| `TC-INT-002` | `Reset` интерактивной панели | ✅ | Возврат к исходному состоянию (Chrome и Firefox) | — |

### BND
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | `Number.NaN` в координате `x` | ✅ | `nanOpen: false` (подсказка остаётся закрытой) | — |

### RSP
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Отсутствие горизонтального переполнения | ✅ | `1440×900`, `768×1024`, `375×812`, `320×568` — все `scrollWidth === innerWidth` | — |

### A11Y
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Живой регион `role="status"`, `aria-live="polite"`, `aria-hidden` на закрытом `.body` | ✅ | `role: "status"`, `live: "polite"`, `closedAriaHidden: "true"` | — |
| `TC-A11Y-002` | `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) | ✅ | `[]` (`0` нарушений) | — |

### LOG
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Чистая консоль и отсутствие page errors | ✅ | `0` ошибок / `0` предупреждений / `0` исключений (Chrome и Firefox) | — |

## 3. Инженерный и UX-аудит

- Защита `Number.isFinite` и `aria-hidden` на закрытом `.body` работают корректно в Chrome и Firefox.
- В Round 2 в демо-слоте `#item` элементы переведены на `display: block` с `d1-font--bodySmall`.

## 4. Лог дефектов и регрессий

- **Round 1 → Resolved in Round 2 (demo):** `TC-VIS-001` (`P2`, склеивание текста `"Revenue: 1,234Profit: 420"` в демо-слоте `#item`) — исправлено и подтверждено повторным прогоном Chrome `159` + Firefox `162`.

## Регрессионный прогон 2026-12-31 (изменения `ChartFocus` и `ChartOverlap`)

- **Ревизия:** `7e13a37af` и незакоммиченные изменения. **Окружение:** macOS, Chrome (Playwright, `channel: chrome`), демо на порту 5199.
- **Объём:** 10 автоматических проверок (один кейс может состоять из нескольких). Firefox, снимки тёмной темы и RTL по этому компоненту повторно не проверялись; WebKit и iOS Simulator не запускались (`simctl` недоступен).
- **Результат:** результаты на прежней и новой сборке совпадают; нарушений, вызванных изменениями, нет.
