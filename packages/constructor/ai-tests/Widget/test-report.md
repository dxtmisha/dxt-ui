# Отчёт визуального и функционального тестирования: `Widget` (`D1Widget`)

## 1. Executive Summary

- **Цель**: `D1Widget` на конструкторе `packages/constructor/src/constructors/Widget/`
- **Страница**: `http://localhost:5199/component-widget`
- **Требование**: Место и размер виджета в ячейках, свои значения на точках перелома, режим редактирования
- **Ревизия**: `4577b1f65` + незакоммиченные исправления этого ревью
- **Дата и время**: 2026-12-29, повторный прогон после исправлений P2/P3 завершён около 18:25 +07:00
- **Браузеры**: Chrome for Testing 158.0.8127.91 (все кейсы), Firefox 162.0.1 (ключевые кейсы), headless, macOS; встроенный браузер среды — для первичного осмотра
- **Вьюпорты**: 1920×1080, 1440×900, 1024×768, 768×1024, 375×812, 320×568
- **Темы, язык, данные**: светлая; английский; локальные демо-данные, бэкенда и авторизации нет
- **Итог**: 13 кейсов (VIS: 3, INT: 1, BND: 1, RSP: 6, A11Y: 1, LOG: 1); комбинаций «кейс × браузер» 17: ✅ 17, ❌ 0 (после исправлений)
- **Не проверялось**: WebKit и нативный Safari (для управления нужно включить удалённую автоматизацию в Safari), iOS Simulator (нет `simctl`), реальное сенсорное устройство, программа чтения с экрана, масштаб 200%

## 2. Базовая матрица

### VIS — Внешний вид

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-VIS-001 | Заданные колонка и строка | ✅ | колонка 2, ширина 2, строка 1 | [TC-VIS-001-chromium-1440x900.png](screenshots/TC-VIS-001-chromium-1440x900.png) |
| TC-VIS-002 | Матрица параметров | ✅ | 32 виджета, за краем 0, пустых 0 | [TC-VIS-002-chromium-full.png](screenshots/TC-VIS-002-chromium-full.png) |
| TC-VIS-003 | RTL | ✅ | отступ справа 652 px, слева 0 | [TC-VIS-003-chromium-rtl.png](screenshots/TC-VIS-003-chromium-rtl.png) |

### INT — Взаимодействия

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-INT-001 | Включение и выключение editing | ✅ | handle 0→1→0, inert и dashed только в редактировании | [TC-INT-001-chromium-1440x900.png](screenshots/TC-INT-001-chromium-1440x900.png) |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-BND-001 | Ширина больше числа колонок | ✅ | 4 колонки | [TC-VIS-001-chromium-1440x900.png](screenshots/TC-VIS-001-chromium-1440x900.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-RSP-001 | 1920x1080 | ✅ | сетка 1280: 12 колонок, без горизонтальной прокрутки | [TC-RSP-001-chromium-1920x1080.png](screenshots/TC-RSP-001-chromium-1920x1080.png) |
| TC-RSP-002 | 1440x900 | ✅ | сетка 1280: ширины 6, 3, 3 из 12; Firefox — тот же результат | [TC-RSP-002-chromium-1440x900.png](screenshots/TC-RSP-002-chromium-1440x900.png) |
| TC-RSP-003 | 1024x768 | ✅ | сетка 928: md, 8 колонок (8, 4, 4) | [TC-RSP-003-chromium-1024x768.png](screenshots/TC-RSP-003-chromium-1024x768.png) |
| TC-RSP-004 | 768x1024 | ✅ | сетка 736: base, 4 колонки (4, 2, 2); Firefox — тот же результат | [TC-RSP-004-chromium-768x1024.png](screenshots/TC-RSP-004-chromium-768x1024.png) |
| TC-RSP-005 | 375x812 | ✅ | сетка 351: 4, 2, 2; прокрутки по горизонтали нет; Firefox — тот же результат | [TC-RSP-005-chromium-375x812.png](screenshots/TC-RSP-005-chromium-375x812.png) |
| TC-RSP-006 | 320x568 | ✅ | сетка 296: 4, 2, 2; прокрутки по горизонтали нет | [TC-RSP-006-chromium-320x568.png](screenshots/TC-RSP-006-chromium-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-A11Y-001 | axe-core: редактируемый виджет | ✅ | Нарушений 0 | — |

### LOG — Ошибки и логи

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| TC-LOG-001 | Консоль | ✅ | Пусто; Firefox — тот же результат | — |

## 3. Инженерный и UX-аудит

- Размещение выполняется только CSS, уровни переключаются по ширине самой сетки, а не окна: при окне 1024 px сетка 928 px получает уровень `md`.
- Анимаций нет, покадровая выборка для одиночного виджета не применима (движение при перетаскивании — TC-INT-018 в отчёте `WidgetGrid`).
- Видимый фокус, размер маркера и клавиатура проверены в отчёте `WidgetGrid` (TC-A11Y-001…003): клавиатура принадлежит сетке.

## 4. Журнал активных дефектов

Открытых дефектов нет. Маркер размера получил описание и реакцию на Enter/Space (TC-A11Y-005 в отчёте `WidgetGrid`).
