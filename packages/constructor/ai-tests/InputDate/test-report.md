# Отчёт регрессионного и визуального тестирования: `D1InputDate` (`InputDate`)

## 1. Резюме

- **Цель**: `D1InputDate` ([D1InputDate.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputDate/D1InputDate.vue)) / `InputDate` ([InputDate.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputDate/InputDate.ts))
- **URL**: `http://127.0.0.1:5175/component-input-date`
- **Дата прогона**: `2026-12-27 22:00 +07:00`
- **ОС**: macOS
- **Проверенные браузеры**:
  - **Chrome (Blink)**: `Chrome/159.0.8154.113` (полный набор: `1440×900`, `768×900`, `767×900`, `375×812`, `320×568`, светлая и тёмная темы)
  - **Firefox (Gecko)**: `firefox/162.0.1` (`1440×900` десктоп-меню и `375×812` мобильное окно)
  - **WebKit / Safari**: не запускался в headless-автоматизации (нет установленного Playwright WebKit / `safaridriver` remote automation)
  - **iOS Simulator**: проверка в iOS Simulator не выполнялась (`xcrun simctl` не установлен в окружении).
- **Покрытие**: **9/9** кейсов пройдено (✅), **0** провалено (❌), **0** заблокировано.
- **Обнаруженный и исправленный дефект**: `P1` — клик по `readonly` полю открывал popup из-за перезаписи `extra.disabled` значением `props.disabled: false` в `WindowInclude.toBinds()`. Исправлено передачей геттер-фабрики `props` в `WindowInclude` в `InputDate.ts`; повторный прогон `TC-BND-001` подтвердил `openCountAfterClicks: 0`.

## 2. Матрица результатов

### VIS — Визуальное отображение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Светлая тема `1440×900` (Chrome + Firefox): single/range, форма, RTL `ar-SA`, узкий `240px` | ✅ | Chrome: `10` полей, `rtlDir: true`, `docOverflowX: false`. Firefox: `docOverflowX: false`, меню открывается корректно. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chromium-1440x900.png)` / `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900-menu.png)` |
| `TC-VIS-002` | Тёмная тема `.d1-dark` и десктоп-меню `width: auto` | ✅ | `--sys-type-body: "--MENU--"`, `data-window-menu="menu"`, `290×448`, контраст и граница корректны. | `![TC-VIS-002](./screenshots/TC-VIS-002-chromium-dark-1440x900.png)` |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Клик -> открытие меню -> выбор `20` -> `OK` -> автозакрытие | ✅ | `openWindows: 0`, поле `20 May 2026`, readout `2026-05-20`. | `![TC-INT-001](./screenshots/TC-INT-001-chromium-desktop-menu.png)` |
| `TC-INT-002` | `Escape` без изменения значения + очистка кнопкой `×` | ✅ | После `Escape`: `openWindows: 0`, значение `20 May 2026`; после `×`: `""`. | — |
| `TC-INT-003` | `D1Form` `Submit Form` (`FormData`) + `Reset Form` | ✅ | `stayRange: "2026-05-20,2026-05-25"` сериализован, `Reset Form` очистил `bookingDate` (`""`). | — |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | `disabled`, `readonly` не открывают popup; `Mounted` (`v-if`) | ✅ | После фикса `P1`: `openCountAfterClicks: 0` для обоих полей; `Mounted` `10 -> 9 -> 10` без ошибок. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Брейкпоинт `768px` (меню) / `767px` (окно), `375×812`, `320×568` (Chrome + Firefox `375×812`) | ✅ | `768px`: `"--MENU--"` / `menu`; `767px`, `375×812`, `320×568`: `"--MENU-WINDOW--"` / `modal`, `bodyFitsViewport: true`, `docOverflowX: false`. | `![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812-modal.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-haspopup="dialog"`, `aria-expanded`, `id`/`label`, `Escape` | ✅ | Все `10/10` полей имеют `id`, `<label for>` и `aria-haspopup="dialog"`; `aria-expanded="true"` при открытии; `Escape` закрывает popup. | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Чистая консоль в Chrome и Firefox | ✅ | `0` `console.error`, `0` `pageerror` в обоих браузерах. | — |

## 3. Инженерный и UX-аудит

- **Адаптивное поведение (`menuWindow`)**: переход между всплывающим меню (`>= 768px`) и модальным окном (`< 768px`) работает точно на границе `768px`/`767px` в Chrome и Firefox, с естественной шириной `width: auto` (`290×448`).
- **Наблюдение (`P3`, зафиксировано в код-ревью)**: при переполнении длинного диапазона в узком поле нативный `<input type="text" readonly>` создаёт внутренний горизонтальный скролл (`main thread scroll repaint` в Chrome DevTools). При желании может быть переведён на паттерн `SelectDesign` (`truncate` + фокусный `<input>`).

## 4. Журнал активных и решённых регрессий

- **`[РЕШЕНО] TC-BND-001` (`P1`, 2026-12-27)**:
  - **Симптом**: клик по `<D1InputDate readonly />` открывал popup (`openCount: 1`).
  - **Причина**: `WindowInclude.toBinds()` перезаписывал `extra.disabled: true` значением `props.disabled: false` из Vue-дефолтов `D1InputDate`.
  - **Исправление**: в [InputDate.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputDate/InputDate.ts) передана геттер-фабрика `props` с `disabled: Boolean(this.props.disabled || this.props.readonly)`.
  - **Повторная проверка**: `InputDate.unit.test.ts` + `Window` (`30/30` файлов, `222/222` теста) + Chrome QA (`openCountAfterClicks: 0`).
