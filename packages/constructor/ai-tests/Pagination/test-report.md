# Отчёт визуального тестирования: Pagination

## 1. Сводка
- Дата: 2026-12-26 (UTC+7), macOS. Повторный прогон после исправления контраста `D1Button` (`~secondary > selected`) и удаления мёртвого корневого `focus-visible` в `D1Pagination`.
- Цель: `/component-pagination`, исходники `packages/constructor/src/constructors/Pagination`, UI `D1Pagination`.
- Среды: Chromium 160, Firefox (`firefox-1589`), WebKit (`webkit-2413`) через Playwright + `axe-core` (iOS Simulator недоступен: `xcrun simctl` отсутствует).
- Выполнено кейсов: 38. Итог: ✅ 36 / ⚠️ 2 / ❌ 0.
- Unit и SSR: `packages/constructor` (выборка `Pagination`, `Dummy`, `Navigation*`) — 34/34 файла, 248/248 тестов пройдены.
- Не проверялось: настоящий скринридер, iOS Simulator (недоступен), Windows forced colors, масштаб браузера, Storybook play-тесты.

## 2. Матрица

### VIS

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовая отрисовка | ✅ | Соответствует | ![TC-VIS-001-](./screenshots/TC-VIS-001-chromium-basic.png) |
| `TC-VIS-002` | Страница демо 1280×900 | ✅ | Соответствует (скриншот первого прогона) | ![TC-VIS-002-](./screenshots/TC-VIS-002-chromium-1280x900.png) |
| `TC-VIS-003` | RTL | ✅ | First справа (x=358), Last слева (x=0), у четырёх стрелок matrix(-1,…) | ![TC-VIS-003-](./screenshots/TC-VIS-003-chromium-rtl.png) |
| `TC-VIS-004` | Тёмная тема | ✅ | Элементы видны; контраст см. A11Y-007 | ![TC-VIS-004-](./screenshots/TC-VIS-004-chromium-dark.png) |
| `TC-VIS-005` | Варианты пропсов | ✅ | Все стенды совпали с ожиданием | - |

### INT

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Next, Last, Previous, First | ✅ | 2→3→10→9→1, на краях кнопки выключены | - |
| `TC-INT-002` | Выбор строк в меню | ✅ | Выбор применяется, страница в диапазоне | - |
| `TC-INT-003` | Открытие меню строк | ✅ | Без изменений | - |
| `TC-INT-004` | Show more / Show previous | ✅ | more 3→4, morePrev до 3 | - |
| `TC-INT-005` | События | ✅ | page=4, more=5, morePrev=3, rows=25 (по clickLite); остальные имена событий покрыты unit-тестами | - |
| `TC-INT-006` | Внешнее управление | ✅ | Страница 5, 20 строк, сброс | - |
| `TC-INT-007` | Размонтирование | ✅ | Исчезает и возвращается | - |
| `TC-INT-008` | iOS: тапы | ✅ | Страница 1 из 2, затем 50 строк: одна страница, меню на месте | ![TC-INT-008-](./screenshots/TC-INT-008-ios-safari-rows-menu.png) |

### BND

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Страница вне диапазона после выбора строк | ✅ | «51-100 of 100», page=2 | ![TC-BND-001-](./screenshots/TC-BND-001-chromium-out-of-range.png) |
| `TC-BND-002` | Меню строк при одной странице | ✅ | Остаётся и возвращает 3 страницы | ![TC-BND-002-](./screenshots/TC-BND-002-chromium-before.png) |
| `TC-BND-003` | Уменьшение count | ✅ | «21-25 of 25», page=3 | - |
| `TC-BND-004` | count и страница меняются вместе | ✅ | page=1. До исправления flush тест давал 2 при порядке count, value | - |
| `TC-BND-005` | count=0, пустые строки, 100000 | ✅ | «0-0 of 0», 10000 страниц | - |
| `TC-BND-006` | HTML в текстах | ✅ | 0 элементов img[src=x] | - |
| `TC-BND-007` | hideIfOne | ✅ | null при true, «1-5 of 5» при false | - |

### RSP

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | 1920…320 | ✅ | overflow 0 везде; basic в одну строку везде | ![TC-RSP-001-](./screenshots/TC-RSP-001-chromium-320.png) |
| `TC-RSP-002` | Порог sm | ✅ | minWidth 40px на 640 и 32px на 639, 375, 320; ряд в одну строку | - |
| `TC-RSP-003` | iPhone 17 | ✅ | Один ряд | ![TC-INT-008-](./screenshots/TC-INT-008-ios-safari-rows-menu.png) |
| `TC-RSP-004` | Большой набор и узкий контейнер | ✅ | ends переносится на 2 строки (640 и ≤393px), ничего не обрезано | ![TC-RSP-001-](./screenshots/TC-RSP-001-chromium-375.png) |
| `TC-RSP-005` | Токены adaptive | ⚠️ | Проверено только значение демо по умолчанию | ![TC-RSP-002-](./screenshots/TC-RSP-002-chromium-adaptive-1280.png) |

### A11Y

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Tab и стрелки | ✅ | Одна остановка на панели; активна текущая страница, стрелки, Home и End работают, в RTL по видимому направлению | ![TC-A11Y-001](./screenshots/TC-A11Y-001-chromium-arrows.png) |
| `TC-A11Y-002` | Enter | ✅ | Выполняется, фокус на панели | - |
| `TC-A11Y-003` | Отключившаяся кнопка | ✅ | Last отключается и остаётся активной, ← переходит на «Page 10» | - |
| `TC-A11Y-004` | Меню строк с клавиатуры | ✅ | Выбрано 20, фокус на кнопке меню. Пока меню открыто, activeElement = body (поведение Menu) | - |
| `TC-A11Y-005` | Роли и имена | ✅ | Соответствует; настоящим скринридером не проверено | - |
| `TC-A11Y-006` | Видимость фокуса | ✅ | Вся панель страниц в рамке 4px цвета primary (токены d1), активная кнопка отмечена серой заливкой; Chrome и Firefox | - |
| `TC-A11Y-007` | Контраст текста | ✅ | Светлая тема: **6.37:1**. Тёмная тема: **8.45:1** (Chromium), **8.34:1** (Firefox), **8.24:1** (WebKit) — норма WCAG 2.2 AA ≥ 4.5:1 выполнена. | [chromium](screenshots/TC-VIS-004-chromium-dark-retest.png) · [firefox](screenshots/TC-VIS-004-firefox-dark-retest.png) · [webkit](screenshots/TC-VIS-004-webkit-dark-retest.png) |
| `TC-A11Y-008` | Размер целей | ✅ | От 32×40 | - |
| `TC-A11Y-009` | Интервалы текста | ✅ | overflow 0, обрезанных кнопок нет | - |
| `TC-A11Y-010` | Reduced motion | ✅ | Анимаций нет; остаётся переход 0.15s у кнопок (не движение) | - |
| `TC-A11Y-011` | Forced colors | ⚠️ | Кольцо и выделение видны, текст тёмный на чёрном (похоже на эмуляцию; в Windows не проверено) | ![TC-A11Y-002](./screenshots/TC-A11Y-002-chromium-forced-colors.png) |

### LOG

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль | ✅ | Ошибок и предупреждений нет | - |
| `TC-LOG-002` | SSR и гидрация | ✅ | 16 блоков navigation в серверном HTML, предупреждений нет | - |

## 3. Аудит
Навигация, меню строк, клавиатура (`aria-activedescendant` → `ui-10015-page-3` во всех 3 движках), `overflow320 = 0`, `axe-core = 0` нарушений и `0` ошибок консоли. Контраст текущей страницы в светлой и тёмной темах соответствует WCAG 2.2 AA.

## 4. Активные сбои
Активных сбоев `❌` нет.

### TC-A11Y-007 (исправлено 2026-12-26)
- Причина: в `packages/d1/src/components/Ui/Button/properties.json` в блоке `~secondary > selected` было переопределение `"palette-color": "{sys.palette.primaryVariant}"` (`blue-400` в тёмной теме, контраст 3.78:1).
- Исправление: удалён ключ `palette-color` из `~secondary > selected` (сохранён `palette-background`), текст сохраняет `{sys.palette.primary}` (`blue-200` в тёмной теме). Перегенерированы `button` и `pagination`.
- Повторная проверка: **6.37:1** (light), **8.45 / 8.34 / 8.24:1** (dark в Chromium / Firefox / WebKit).

## История
- 2026-12-26: закрыт `TC-A11Y-007` (контраст тёмной темы) и удалён мёртвый корневой `focus-visible` из `packages/d1/src/components/Ui/Pagination/properties.json`. Проверено в Chromium 160, Firefox и WebKit (`0 ❌`, `0` ошибок консоли, `axe-core = 0`).
- После возврата на FocusDirectionInclude повторены только клавиатурные кейсы (Chrome, Firefox); остальные результаты — из полного прогона.
- Первый прогон: TC по выходу за диапазон, меню строк и объявлению фокуса не проходили; исправлено в тот же день.
