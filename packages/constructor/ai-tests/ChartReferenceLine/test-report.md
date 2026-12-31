# Отчёт визуального и функционального тестирования: `ChartReferenceLine`

## 1. Executive Summary

- **Компонент:** `D1ChartReferenceLine` / `ChartReferenceLine`
- **Исходники:** `packages/constructor/src/constructors/ChartReferenceLine/`, `packages/d1/src/components/Ui/ChartReferenceLine/`
- **Демо-стенд:** `http://127.0.0.1:5199/component-chart-reference-line`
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
| `TC-VIS-001` | Стили `solid`, `dashed`, `dotted` и центрированные бейджи (`1440×900`, light) | ✅ | Все 3 стиля с модификаторами `--lineStyle--*`, бейджи точно отцентрированы по линии | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-002` | Dark Mode, RTL и слот внутри `D1Chart` | ✅ | `SLA 13k` чисто внутри диапазона графика, бейдж `Top` не перекрывает заголовок (Round 2), RTL зеркален | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) |

### INT
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | `lineStyle: dotted`, `showLabel: false`, `y: 80` | ✅ | Класс `--lineStyle--dotted`, `labelCount: 0` (Chrome и Firefox) | — |
| `TC-INT-002` | `Reset` интерактивной панели | ✅ | Возврат к исходному состоянию (Chrome и Firefox) | — |

### BND
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Сохранение `0`, подавление `''` | ✅ | `boundaryLabels: ["0", "Top"]` (Chrome и Firefox) | — |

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

- Вертикальное центрирование `&__label` через `top: 0; translateY(-50%)` и поддержка `0` работают стабильно во всех режимах, включая RTL.
- В Round 2 в демо-странице выделена flex-column область `__plot` ниже заголовка и скорректировано значение `SLA 13k` для диапазона `chartCompactData`.

## 4. Лог дефектов и регрессий

- **Round 1 → Resolved in Round 2 (demo):** `TC-VIS-002` (`P2`, перекрытие `SLA 8k` с меткой оси `1` и `Top` с заголовком карточки) — исправлено и подтверждено повторным прогоном Chrome `159` + Firefox `162`.

## Регрессионный прогон 2026-12-31 (изменения `ChartFocus` и `ChartOverlap`)

- **Ревизия:** `7e13a37af` и незакоммиченные изменения. **Окружение:** macOS, Chrome (Playwright, `channel: chrome`), демо на порту 5199.
- **Объём:** 10 автоматических проверок (один кейс может состоять из нескольких). Firefox, снимки тёмной темы и RTL по этому компоненту повторно не проверялись; WebKit и iOS Simulator не запускались (`simctl` недоступен).
- **Результат:** результаты на прежней и новой сборке совпадают; нарушений, вызванных изменениями, нет.
