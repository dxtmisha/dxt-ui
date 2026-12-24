# Divider — визуальное и функциональное тестирование

**16 ✅ / 4 ⚠️ / 0 ❌**. Выполнены 60 из 60 сочетаний сценария и движка. 24.12.2026, 20:53 ICT, macOS 27.2.1, ревизия 8d3d7d7bd. [Сценарии](test-cases.md) · [Страница D1](http://127.0.0.1:5175/component-divider) · [Конструктор](../../src/constructors/Divider). Playwright подключал исходный модуль Vite вместо собранного Divider. Стили из локальной сборки D1. Снимки сверены с токенами и геометрией. Нативный iOS Simulator недоступен. Скринридер не запускался.

| Движок | Основной прогон | Клавиатура, темы и доступность |
| --- | --- | --- |
| Chrome 160.0.8195.19 | [Замеры](regression-16/chromium.json) | [Повтор](regression-16/chromium-keyboard.json) |
| Firefox 153.0 | [Замеры](regression-16/firefox.json) | [Повтор](regression-16/firefox-keyboard.json) |
| WebKit 26.5 | [Замеры](regression-16/webkit.json) | [Повтор](regression-16/webkit-keyboard.json) |

## VIS

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-VIS-001 | Базовая линия | ✅ | DIV, 1 px solid, 0 px отступов, ширина 1246 px | [chromium](regression-16/screenshots/basic-chromium.png) · [firefox](regression-16/screenshots/basic-firefox.png) · [webkit](regression-16/screenshots/basic-webkit.png) |
| TC-VIS-002 | Размеры | ✅ | 1, 2, 4 px | — |
| TC-VIS-003 | Отступы | ✅ | 0, 12, 16, 20 px сверху и снизу | — |
| TC-VIS-004 | Матрица | ✅ | 12/12, линии без наложений | [chromium](regression-16/screenshots/matrix-chromium.png) · [firefox](regression-16/screenshots/matrix-firefox.png) · [webkit](regression-16/screenshots/matrix-webkit.png) |
| TC-VIS-005 | Тема и направление | ✅ | Light/LTR → Dark/LTR → Dark/RTL → Light/RTL → Light/LTR. Ширина 1246 px | [chromium](regression-16/screenshots/dark-chromium.png) · [firefox](regression-16/screenshots/dark-firefox.png) · [webkit](regression-16/screenshots/dark-webkit.png) |

## INT

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-INT-001 | Переключатели | ✅ | 12/12, один класс размера и один отступа | [chromium](regression-16/screenshots/interactive-chromium.png) · [firefox](regression-16/screenshots/interactive-firefox.png) · [webkit](regression-16/screenshots/interactive-webkit.png) |
| TC-INT-002 | Сброс | ✅ | Толщина 1 px, отступы 0 | — |
| TC-INT-003 | Касание | ✅ | lg/none → lg/md → sm/none, DPR 2 | — |

## BND

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-BND-001 | Короткий и длинный текст | ✅ | 238 px доступной ширины и 238 px содержимого | [chromium](regression-16/screenshots/narrow-chromium.png) · [firefox](regression-16/screenshots/narrow-firefox.png) · [webkit](regression-16/screenshots/narrow-webkit.png) |
| TC-BND-002 | Экранирование | ✅ | Тег виден как текст, элементов img 0 | — |

## RSP

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-RSP-001 | Ширина | ✅ | 29 разделителей на каждой ширине, переполнение 0 px | [chromium](regression-16/screenshots/mobile-chromium.png) · [firefox](regression-16/screenshots/mobile-firefox.png) · [webkit](regression-16/screenshots/mobile-webkit.png) |
| TC-RSP-002 | Ориентация | ✅ | 325 → 746 → 270 px | — |

## A11Y

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-A11Y-001 | Семантика | ✅ | 28 separator, 1 presentation с aria-hidden, оба имени доступны, tabindex −1. axe без нарушений на корнях | — |
| TC-A11Y-002 | Клавиатура | ⚠️ | Enter и Space работают. В Chrome и Firefox фокус переходит на lg и обратно. WebKit переводит фокус на body. Кнопки принадлежат демо | — |
| TC-A11Y-003 | Контраст | ⚠️ | Светлая тема 1,36:1, тёмная 1,56–1,58:1. Токен D1 задаёт непрозрачность 16% | — |
| TC-A11Y-004 | Принудительные цвета | ⚠️ | Chrome и Firefox показывают чёрную линию на белом фоне. WebKit сохраняет исходный цвет, 1,36:1 | [chromium](regression-16/screenshots/forced-chromium.png) · [firefox](regression-16/screenshots/forced-firefox.png) · [webkit](regression-16/screenshots/forced-webkit.png) |
| TC-A11Y-005 | Масштаб и движение | ✅ | Все 29 линий в пределах блоков, transition-duration 0s | — |

## LOG

| ID | Сценарий | Статус | Результат | Снимки |
| --- | --- | --- | --- | --- |
| TC-LOG-001 | SSR и гидратация | ✅ | 29/29, совпали роли и классы | — |
| TC-LOG-002 | Жизненный цикл | ✅ | 0 → 1, размер lg и отступ sm сохранены | — |
| TC-LOG-003 | Перезагрузка и консоль | ⚠️ | sm/none, ошибок гидратации нет. Firefox сообщает Quirks Mode, document.compatMode = BackCompat, doctype отсутствует | — |

## Анализ

Сравнение пикселей в центре снимков на строках 30 и 33 показало светлый фон RGB(255,255,255) и линию RGB(219,221,223). В тёмной теме фон RGB(30,41,59), линия около RGB(61,71,89). Для декоративного варианта контраст не определяет доступность. Если линия служит единственной смысловой границей, необходимо проверить читаемость в реальном контексте. Цвет и прозрачность задаёт D1 в styleToken.scss. В демо присутствуют текстовые подписи. При forced-colors в WebKit сохранилась исходная полупрозрачная линия. Результаты клавиатурной проверки относятся к переключателям демо. Сам Divider не получает фокус.

## Регрессия

24.12.2026, 20:53 ICT. Повторены 20 сценариев в трёх движках после изменения sys.opacity.border с 12% до 16%. Значение подтверждено в исходном токене, собранном CSS и вычисленных стилях. Контраст вырос с 1,26:1 до 1,36:1 в светлой теме и с 1,39–1,40:1 до 1,56–1,58:1 в тёмной. [Исходный снимок](screenshots/basic-chromium.png) · [При 16%](regression-16/screenshots/basic-chromium.png). Все 12 сочетаний размера и отступа совпадают со статической матрицей. Открытых ошибок конструктора нет. Повторный прогон подтвердил различие в Tab и предупреждение Firefox. [Код-ревью](code_review_Divider_entity.md).
