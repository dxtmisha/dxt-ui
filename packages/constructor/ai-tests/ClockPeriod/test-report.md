# Отчёт о визуальном и функциональном тестировании: `ClockPeriod`

## 1. Сводка

| Параметр | Значение |
| --- | --- |
| Компонент | `ClockPeriod` (`packages/constructor/src/constructors/ClockPeriod`, `packages/d1/src/components/Ui/ClockPeriod`) |
| Стенд | `http://localhost:3000/component-clock-period` (`@dxtmisha/demo`) |
| Дата прогона | 24.12.2026 (полный регресс после исправления всех `P1`–`P2` и пересборки `constructor` и `d1`) |
| Браузер и окружение | Встроенный браузер (macOS, `1440×900`, `375×812`, `320×568`, светлая/тёмная тема, LTR/RTL) |
| Данные бэкенда | Не используются |
| Итог | **12 ✅ / 0 ⚠️ / 0 ❌** |
| Связанное код-ревью | [code_review_ClockPeriod_entity.md](./code_review_ClockPeriod_entity.md) — **A (100/100)** |
| Качество кода и сборка | `vitest`: 7/7 файлов (45/45 PASS), `eslint`: 0, `vue-tsc`: 0, build `@dxtmisha/constructor` + `@dxtmisha/d1`: exit `0` |

**Не проверялось:** `iOS Simulator` (`CoreSimulatorService` недоступен в песочнице), `Firefox`, `WebKit desktop`, скринридер.

## 2. Матрица проверок

### VIS — Визуальный рендер и темы

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-VIS-001` | Ориентации (`vertical` / `horizontal`) | ✅ | Вертикальный (`border-bottom`), горизонтальный (`border-inline-end`, AM `x=158.54, w=54.55, h=40`, PM `x=213.09, w=53.55, h=40`) рендерятся корректно |
| `TC-VIS-002` | Состояния (`disabled+selected`, `readonly`, темы, палитры) | ✅ | В `disabled` (светлая и `.d1-dark`) выбранный `AM` сохраняет фон `0.12` (невыбранный `PM` — `0`) и визуально различим. В `readonly` применена прозрачность `surface-medium` (`0.64`) на тексте, рамке и выделении. В палитрах `~selected` использует `palette-color` — текст выбранного элемента окрашивается в цвет палитры |
| `TC-VIS-003` | Фокус-кольцо (`Tab`) | ✅ | `.d1-clockPeriod:focus-visible` рисует сплошное кольцо `var(--d1-ref-spacing-1)` primary (`0.72`); `.d1-clockPeriod__item:focus-visible` имеет `outline-offset: calc(0px - var(--d1-ref-spacing-2px))` (внутри кнопки, не обрезается `overflow: hidden`) |

### INT — Интерактивность и состояния

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-INT-001` | Клик и события | ✅ | Клик по `PM`/`AM` обновляет `aria-checked`, `.d1-clockPeriod--selected`, `clickLite` (`[{"type":"item","value":"pm"}]`); повторный клик по уже выбранному пункту ничего не эмитит |
| `TC-INT-002` | Клавиатурная навигация (LTR) | ✅ | `ArrowLeft`/`ArrowUp` → `AM`, `ArrowRight`/`ArrowDown` → `PM`, `Space`/`Enter` → переключение |
| `TC-INT-003` | Блокировка `disabled` / `readonly` | ✅ | Клики и клавиатура не меняют значение (`Blocked Click Count: 0`) |
| `TC-INT-004` | Контролы, `expose` и жизненный цикл | ✅ | `Toggle Vertical`, `Reset Horizontal`, `set(pm/am/undefined)`, `setByHour(0/9/12/21)`, `get()`, `Unmount`/`Mount` (`40 → 39 → 40`) — PASS |

### BND — Граничные значения

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-BND-001` | Пустые, Unicode, XSS и длинные подписи | ✅ | `["AM", ""]`, `["Sáng / Утро ☀️", "Tối / Вечер 🌙"]`, XSS экранирован (`0` тегов `<img>`), узкий контейнер `226×98` (`234×98` на `320 px`) корректно переносит текст |

### RSP — Адаптивность и RTL

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-RSP-001` | `375×812` и `320×568` | ✅ | `0 px` переполнения на обеих ширинах; минимальный размер кнопки `50.87×40 px` (≥ `24×24 px`) |
| `TC-RSP-002` | RTL (`dir="rtl"`) | ✅ | `0 px` переполнения; `AM` справа (`x=1067.08`), `PM` слева (`x=1013.52`), разделитель `border-inline-end` между ними; `ArrowLeft` → `PM`, `ArrowRight` → `AM` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-A11Y-001` | `aria-activedescendant` и `forced-colors` | ✅ | `aria-activedescendant` динамически переключается `"ui-10011-am" ↔ "ui-10011-pm"` в точном соответствии с `id` кнопок; в `<style>` активны все 6 правил `@media (forced-colors:active)` (`ButtonText`, `GrayText`, `Highlight`, `HighlightText`, `Canvas`, `[aria-checked=true]:disabled`, `:focus-visible`) |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | :---: | --- |
| `TC-LOG-001` | Ошибки консоли и запросы | ✅ | `0` ошибок консоли / предупреждений Vue, `50/50` запросов успешно |

## 3. Инженерный и UX-аудит

Все ранее выявленные дефекты (`TC-VIS-003` фокус-кольцо и `outline-offset`, `TC-VIS-002` `disabled+selected` / `readonly` / цвет текста в палитрах, `TC-A11Y-001` `aria-activedescendant` и `forced-colors`, `TC-RSP-002` RTL-инверсия стрелок) устранены, пересобраны в `dist` (`constructor` и `d1`) и подтверждены полным браузерным регрессом.

## 4. Активные дефекты

Активных дефектов нет.
