# Отчёт визуального и функционального тестирования: `ChartAxis`

## 1. Executive Summary

- **Компонент:** `D1ChartAxis` / `ChartAxis`
- **Исходники:** `packages/constructor/src/constructors/ChartAxis/`, `packages/d1/src/components/Ui/ChartAxis/`
- **Демо-стенд:** `http://127.0.0.1:5199/component-chart-axis`
- **Дата прогона:** 2026-12-27 (UTC+7)
- **Окружение:** macOS, Puppeteer headless — Chrome `159.0.8154.113` (Blink, `deviceScaleFactor: 2`), Firefox `162.0.1` (Gecko)
- **iOS Simulator:** не запускался (`xcrun simctl` недоступен в окружении)
- **Покрытие:** 12 / 12 кейсов пройдено (✅ 12 / ⚠️ 0 / ❌ 0 / ⏭️ 0)
- **Доступность (`axe-core` WCAG 2.2 AA):** `0` нарушений (Round 1 выявил `color-contrast` на `.d1-chartAxis__secondary`, исправлено в Round 2 через `{sys.opacity.surface.medium}`)
- **Логи:** `0` console errors, `0` console warnings, `0` page errors (Chrome и Firefox)

## 2. Baseline Matrix

### VIS
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Горизонтальная/вертикальная оси и кастомные метки (`1440×900`, light) | ✅ | Отрисованы 5 X-делений, 4 Y-деления, 3 explicit элемента (`0`, `Mid`, `May 2026`) | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-002` | Dark Mode и RTL (`dir="rtl"`) | ✅ | Контрастные подписи в `.d1-dark .d1-main` и корректное зеркалирование `100 → 0` в RTL | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) |
| `TC-VIS-003` | Встраивание в `D1Chart` | ✅ | Оси X/Y корректно интегрированы с `D1Chart` без перекрытий | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) |

### INT
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переключение `axis: y`, `ticks: 3`, `padX: 50` | ✅ | Класс сменился на `d1-chartAxis--axis--y`, количество делений `3` (Chrome и Firefox) | — |
| `TC-INT-002` | `Reset` интерактивной панели | ✅ | Возврат к `d1-chartAxis--axis--x`, `5` делений (Chrome и Firefox) | — |
| `TC-INT-003` | Unmount / Remount | ✅ | `unmounted: true`, `remounted: true` без ошибок (Chrome и Firefox) | — |

### BND
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Сохранение `0`, скрытие `null`/`''`, отображение `labelSecondary` | ✅ | `explicitCount: 3`, `explicitHasZero: true`, `explicitHasSecondary: true` | — |
| `TC-BND-002` | Дедупликация одинаковых ключей | ✅ | `dupCount: 3` через `ChartMath.getUniqueKey` | — |
| `TC-BND-003` | Подавление `gridLines` с `showLabel: false` | ✅ | Метка `Hidden` отсутствует в DOM | — |

### RSP
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Отсутствие горизонтального переполнения | ✅ | `1440×900`, `768×1024`, `375×812`, `320×568` — все `scrollWidth === innerWidth` | — |

### A11Y
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Декоративный `aria-hidden="true"` | ✅ | `allAriaHidden: true` (Chrome и Firefox) | — |
| `TC-A11Y-002` | `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) | ✅ | `[]` (`0` нарушений после Round 2) | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |

### LOG
| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Чистая консоль и отсутствие page errors | ✅ | `0` ошибок / `0` предупреждений / `0` исключений (Chrome и Firefox) | — |

## 3. Инженерный и UX-аудит

- В Round 1 `axe-core` зафиксировал недостаточный контраст `.d1-chartAxis__secondary` (`color-opacity: {sys.opacity.surface.disabled}`).
- В Round 2 прозрачность изменена на `{sys.opacity.surface.medium}` в `packages/d1/src/components/Ui/ChartAxis/properties.json`, регенерирован `styleToken.scss`; повторный прогон дал `0` нарушений `axe-core` и визуально читаемые вторичные подписи.
- Замечание по DOM: двойной контейнер `measure` + `value` даёт повторение текста в `.textContent` — ожидаемо для расчёта размеров и скрыто визуально через `opacity: 0` (корень `aria-hidden="true"`).

## 4. Лог дефектов и регрессий

- **Round 1 → Resolved in Round 2:** `TC-A11Y-002` (`P1`, `color-contrast`, 3 узла `.d1-chartAxis__secondary`) — исправлено и подтверждено повторным прогоном Chrome `159` + Firefox `162`.

## Регрессионный прогон 2026-12-31 (изменения `ChartFocus` и `ChartOverlap`)

- **Ревизия:** `7e13a37af` и незакоммиченные изменения. **Окружение:** macOS, Chrome (Playwright, `channel: chrome`), демо на порту 5199.
- **Объём:** 12 автоматических проверок (один кейс может состоять из нескольких). Firefox, снимки тёмной темы и RTL по этому компоненту повторно не проверялись; WebKit и iOS Simulator не запускались (`simctl` недоступен).
- **Результат:** результаты на прежней и новой сборке совпадают; нарушений, вызванных изменениями, нет.
- `TC-INT-003` сначала не прошёл из-за ошибки проверочного скрипта (корень оси и есть отмечаемый элемент); отдельная проверка: монтирование, снятие и повторное монтирование работают.
