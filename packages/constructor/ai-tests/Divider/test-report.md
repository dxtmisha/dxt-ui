# Divider — визуальное и функциональное тестирование

**16 ✅ / 4 ⚠️ / 0 ❌**. Выполнены 60 из 60 сочетаний сценария и движка. 24.12.2026, 16:53 ICT, macOS 27.2.1, ревизия 8d3d7d7bd. [Сценарии](test-cases.md) · [Страница D1](http://127.0.0.1:5175/component-divider) · [Конструктор](../../src/constructors/Divider). Playwright подключал исходный модуль Vite вместо собранного Divider. Стили из локальной сборки D1. Снимки сверены с токенами и геометрией. Нативный iOS Simulator недоступен. Скринридер не запускался.

| Движок | Основной прогон | Клавиатура, темы и доступность |
| --- | --- | --- |
| Chrome 160.0.8195.19 | [Замеры](chromium.json) | [Повтор](chromium-keyboard.json) |
| Firefox 153.0 | [Замеры](firefox.json) | [Повтор](firefox-keyboard.json) |
| WebKit 26.5 | [Замеры](webkit.json) | [Повтор](webkit-keyboard.json) |

## VIS

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-VIS-001 | Базовая линия | ✅ | DIV, 1 px solid, 0 px отступов, ширина 1246 px | [chromium](screenshots/basic-chromium.png) · [firefox](screenshots/basic-firefox.png) · [webkit](screenshots/basic-webkit.png) |
| TC-VIS-002 | Размеры | ✅ | 1, 2, 4 px | — |
| TC-VIS-003 | Отступы | ✅ | 0, 12, 16, 20 px сверху и снизу | — |
| TC-VIS-004 | Матрица | ✅ | 12/12, линии без наложений | [chromium](screenshots/matrix-chromium.png) · [firefox](screenshots/matrix-firefox.png) · [webkit](screenshots/matrix-webkit.png) |
| TC-VIS-005 | Тема и направление | ✅ | Light/LTR → Dark/LTR → Dark/RTL → Light/RTL → Light/LTR. Ширина 1246 px | [chromium](screenshots/dark-chromium.png) · [firefox](screenshots/dark-firefox.png) · [webkit](screenshots/dark-webkit.png) |

## INT

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-INT-001 | Переключатели | ✅ | 12/12, один класс размера и один отступа | [chromium](screenshots/interactive-chromium.png) · [firefox](screenshots/interactive-firefox.png) · [webkit](screenshots/interactive-webkit.png) |
| TC-INT-002 | Сброс | ✅ | Толщина 1 px, отступы 0 | — |
| TC-INT-003 | Касание | ✅ | lg/none → lg/md → sm/none, DPR 2 | — |

## BND

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-BND-001 | Короткий и длинный текст | ✅ | 238 px доступной ширины и 238 px содержимого | [chromium](screenshots/narrow-chromium.png) · [firefox](screenshots/narrow-firefox.png) · [webkit](screenshots/narrow-webkit.png) |
| TC-BND-002 | Экранирование | ✅ | Тег виден как текст, элементов img 0 | — |

## RSP

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-RSP-001 | Ширина | ✅ | 29 разделителей на каждой ширине, переполнение 0 px | [chromium](screenshots/mobile-chromium.png) · [firefox](screenshots/mobile-firefox.png) · [webkit](screenshots/mobile-webkit.png) |
| TC-RSP-002 | Ориентация | ✅ | 325 → 746 → 270 px | — |

## A11Y

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-A11Y-001 | Семантика | ✅ | 28 separator, 1 presentation с aria-hidden, оба имени доступны, tabindex −1. axe без нарушений на корнях | — |
| TC-A11Y-002 | Клавиатура | ⚠️ | Enter и Space работают. В Chrome и Firefox фокус переходит на lg и обратно. WebKit переводит фокус на body. Кнопки принадлежат демо | — |
| TC-A11Y-003 | Контраст | ⚠️ | Светлая тема 1,26:1, тёмная 1,39–1,40:1. Токен D1 задаёт непрозрачность 12% | — |
| TC-A11Y-004 | Принудительные цвета | ⚠️ | Chrome и Firefox показывают чёрную линию на белом фоне. WebKit сохраняет исходный цвет, 1,26:1 | [chromium](screenshots/forced-chromium.png) · [firefox](screenshots/forced-firefox.png) · [webkit](screenshots/forced-webkit.png) |
| TC-A11Y-005 | Масштаб и движение | ✅ | Все 29 линий в пределах блоков, transition-duration 0s | — |

## LOG

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-LOG-001 | SSR и гидратация | ✅ | 29/29, совпали роли и классы | — |
| TC-LOG-002 | Жизненный цикл | ✅ | 0 → 1, размер lg и отступ sm сохранены | — |
| TC-LOG-003 | Перезагрузка и консоль | ⚠️ | sm/none, ошибок гидратации нет. Firefox сообщает Quirks Mode, document.compatMode = BackCompat, doctype отсутствует | — |

## Анализ

Сравнение пикселей в центре снимков на строках 30 и 33 показало светлый фон RGB(255,255,255) и линию RGB(228,229,231). В тёмной теме фон RGB(30,41,59), линия около RGB(53,64,81). Для декоративного варианта контраст не определяет доступность. Если линия служит единственной смысловой границей, необходимо проверить читаемость в реальном контексте. Цвет и прозрачность задаёт D1 в styleToken.scss. В демо присутствуют текстовые подписи. При forced-colors в WebKit сохранилась исходная полупрозрачная линия. Результаты клавиатурной проверки относятся к переключателям демо. Сам Divider не получает фокус.

## Регрессия

Открытых ошибок конструктора нет. Повторный прогон подтвердил различие в Tab и предупреждение Firefox. [Код-ревью](code_review_Divider_entity.md).
