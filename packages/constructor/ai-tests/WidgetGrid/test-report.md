# Отчёт визуального и функционального тестирования: `WidgetGrid` (`D1WidgetGrid`)

## 1. Executive Summary

- **Цель**: `D1WidgetGrid` на конструкторе `packages/constructor/src/constructors/WidgetGrid/`
- **Страница**: `http://localhost:5199/component-widget-grid`
- **Требование**: Сетка виджетов: авто и ручные режимы, редактирование мышью, касанием, нажатиями и клавиатурой
- **Ревизия**: `4577b1f65` + незакоммиченные исправления этого ревью
- **Дата и время**: 2026-12-29, повторный прогон после исправлений P2/P3 завершён около 18:25 +07:00
- **Браузеры**: Chrome for Testing 158.0.8127.91 (все кейсы), Firefox 162.0.1 (ключевые кейсы), headless, macOS; встроенный браузер среды — для первичного осмотра
- **Вьюпорты**: 1920×1080, 1440×900, 1024×768, 768×1024, 375×812, 320×568; 390×844 с эмуляцией касания
- **Темы, язык, данные**: светлая, тёмная, forced-colors; английский; локальные демо-данные, бэкенда и авторизации нет
- **Итог**: 39 кейсов (VIS: 4, INT: 20, BND: 3, RSP: 6, A11Y: 5, LOG: 1); комбинаций «кейс × браузер» 52: ✅ 52, ❌ 0 (после исправлений)
- **Не проверялось**: WebKit и нативный Safari (для управления нужно включить удалённую автоматизацию в Safari), iOS Simulator (нет `simctl`), реальное сенсорное устройство, программа чтения с экрана, масштаб 200%

## 2. Базовая матрица

### VIS — Внешний вид

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-VIS-001 | Дашборд в режиме просмотра, 1440 | ✅ | 4 колонки, обрезанных 0, маркеров 0, inert 0; Firefox — тот же результат | [TC-VIS-001-chromium-1440x900.png](screenshots/TC-VIS-001-chromium-1440x900.png), [Firefox](screenshots/TC-VIS-001-firefox-1440x900.png) |
| TC-VIS-002 | Тёмная тема и контраст | ✅ | Нарушений 0 | [TC-VIS-002-chromium-dark-1440x900.png](screenshots/TC-VIS-002-chromium-dark-1440x900.png) |
| TC-VIS-003 | RTL: зеркальная раскладка и размер | ✅ | Sales правее Orders; ширина 302 → 519 px | [TC-VIS-003-chromium-rtl.png](screenshots/TC-VIS-003-chromium-rtl.png) |
| TC-VIS-004 | Режим высокой контрастности | ✅ | Контуры видны (вне области виджетов: полосы D1ProgressBar невидимы) | [TC-VIS-004-chromium-forced-colors.png](screenshots/TC-VIS-004-chromium-forced-colors.png) |

### INT — Взаимодействия

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-INT-001 | Вход в редактирование | ✅ | 10 из 10: маркер, tabindex, inert; аватар не фокусируется; Firefox — тот же результат | [TC-INT-001-chromium-1440x900.png](screenshots/TC-INT-001-chromium-1440x900.png) |
| TC-INT-002 | Перетаскивание мышью (dense) | ✅ | Заполнитель 1; порядок orders, visitors, revenue; Firefox — тот же результат | [TC-INT-002-chromium-dragging.png](screenshots/TC-INT-002-chromium-dragging.png) |
| TC-INT-003 | Изменение размера маркером | ✅ | 184 → 392 px; Firefox — тот же результат | — |
| TC-INT-004 | Перемещение двумя нажатиями | ✅ | Выбран revenue → порядок orders, revenue; выбор снят; Firefox — тот же результат | — |
| TC-INT-005 | Выбор сбрасывается при выходе из редактирования | ✅ | До исправления FAIL (выбор оставался); после — выбора нет; Firefox — тот же результат | [TC-INT-005-chromium-view-after-pick.png](screenshots/TC-INT-005-chromium-view-after-pick.png) |
| TC-INT-006 | Escape отменяет перетаскивание | ✅ | Порядок прежний, заполнителей 0; Firefox — тот же результат | — |
| TC-INT-007 | Свободный режим: перенос вниз | ✅ | top 312 → 520 px, left без изменений | — |
| TC-INT-008 | noMove, noResize, static | ✅ | Не сдвинулись; курсор News default | — |
| TC-INT-009 | Столкновения prevent и swap | ✅ | prevent: без изменений; swap: orders вниз, tasks вверх | — |
| TC-INT-010 | Режимы rows и compact | ✅ | News: 312 (free) → 208 (rows, compact) px | — |
| TC-INT-011 | Клавиатура: стрелки и Shift | ✅ | left 652 → 761; ширина 302 → 411; «Column 8, row 4, width 4, height 1»; Firefox — тот же результат | — |
| TC-INT-012 | blur и pointercancel во время жеста | ✅ | Оба события: порядок прежний, следов 0 | — |
| TC-INT-013 | drag-handle и кнопка внутри виджета | ✅ | Тело не тащит; pressed 1; ручка меняет порядок | — |
| TC-INT-014 | move() и resize() из кода | ✅ | orders:0,4; weather:6,3 6x2 | — |
| TC-INT-015 | Вложенная сетка | ✅ | Внутренний top 0 → 264; внешний порядок прежний | — |
| TC-INT-016 | Касание: долгое нажатие | ✅ | sales, orders, visits → sales, visits, orders | [TC-INT-016-chromium-touch-390.png](screenshots/TC-INT-016-chromium-touch-390.png) |
| TC-INT-017 | Касание: быстрый свайп прокручивает | ✅ | Виджет уехал с 382 до 22 px, порядок прежний | — |
| TC-INT-018 | Движение перетаскиваемого виджета по кадрам | ✅ | 30 кадров, разброс смещения 0 px, следов 0 | — |
| TC-INT-019 | Нажатие на ячейку после Enter на маркере | ✅ | 184 → 392 px, выбора нет; Firefox — тот же результат | — |
| TC-INT-020 | Свободная строка только без лимита строк | ✅ | 0px при rows 4; 88–145 px без лимита; Firefox — тот же результат | — |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-BND-001 | Минимум и максимум ширины | ✅ | 6 и 2 колонки | — |
| TC-BND-002 | Боковые границы сетки | ✅ | left 0 и right = 1280 = ширина сетки | — |
| TC-BND-003 | Лимит строк | ✅ | 5 строк, виджет в 5-й | [TC-BND-003-chromium-rows.png](screenshots/TC-BND-003-chromium-rows.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-RSP-001 | 1920x1080 | ✅ | сетка 1280, 4 колонки | [TC-RSP-001-chromium-1920x1080.png](screenshots/TC-RSP-001-chromium-1920x1080.png) |
| TC-RSP-002 | 1440x900 | ✅ | сетка 1280, 4 колонки | [TC-RSP-002-chromium-1440x900.png](screenshots/TC-RSP-002-chromium-1440x900.png) |
| TC-RSP-003 | 1024x768 | ✅ | сетка 928, 4 колонки | [TC-RSP-003-chromium-1024x768.png](screenshots/TC-RSP-003-chromium-1024x768.png) |
| TC-RSP-004 | 768x1024 | ✅ | сетка 736, 2 колонки | [TC-RSP-004-chromium-768x1024.png](screenshots/TC-RSP-004-chromium-768x1024.png) |
| TC-RSP-005 | 375x812 | ✅ | сетка 351, 1 колонка | [TC-RSP-005-chromium-375x812.png](screenshots/TC-RSP-005-chromium-375x812.png) |
| TC-RSP-006 | 320x568 | ✅ | сетка 296, 1 колонка | [TC-RSP-006-chromium-320x568.png](screenshots/TC-RSP-006-chromium-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-A11Y-001 | Видимый фокус | ✅ | solid 4 px у обоих; Firefox — тот же результат | [TC-A11Y-001-chromium-focus.png](screenshots/TC-A11Y-001-chromium-focus.png) |
| TC-A11Y-002 | Размер цели и имена | ✅ | 24×24, «Resize widget», group | — |
| TC-A11Y-003 | Стрелки на маркере размера | ✅ | 184 → 392 px, фокус на маркере | — |
| TC-A11Y-004 | axe-core в редактировании | ✅ | Нарушений 0 | — |
| TC-A11Y-005 | Описание маркера, Enter и пробел | ✅ | Подсказка «Use arrow keys to change the size of the widget»; выбор 1 → 0; Firefox — тот же результат | [TC-A11Y-005-chromium-handle-enter.png](screenshots/TC-A11Y-005-chromium-handle-enter.png) |

### LOG — Ошибки и логи

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-LOG-001 | Консоль | ✅ | До исправления — предупреждение Vue про DemoFlex; после — пусто; Firefox — тот же результат | — |

## 3. Инженерный и UX-аудит

- **Найдено и исправлено в прогоне**: выбор двумя нажатиями оставался после выключения редактирования (TC-INT-005); в демо-секции дашборда не был импортирован `DemoFlex` (TC-LOG-001).
- **Найдено ревью, проверено модульным тестом**: возврат прежнего списка через `v-model:list` игнорировался. В демо нет кнопки «Отмена», поэтому в браузере не проверялось.
- **Движение**: CSS-переходов нет; перетаскиваемый виджет следует за указателем без скачков (TC-INT-018). Настройка reduced-motion не влияет, так как анимаций нет.
- **UX**: в режиме `dense` после изменения размера могут оставаться пустые ячейки — их видно по сетке-подсказке.

## 4. Журнал активных дефектов

Открытых дефектов `Widget`/`WidgetGrid`, ломающих сценарии, нет.

| Наблюдение | Серьёзность | Где |
|---|---|---|
| В forced-colors полосы `D1ProgressBar` не видны (белое на белом) | вне области этих компонентов | `D1ProgressBar` |

Закрыты после ревью: контуры перенесены в `d1` (вычисленные стили до и после совпали), Enter/Space и описание маркера (TC-A11Y-005), свободная строка при лимите строк (TC-INT-020).

Исправленные в этом прогоне (повторно проверены в Chromium и Firefox): TC-INT-005, TC-LOG-001.
