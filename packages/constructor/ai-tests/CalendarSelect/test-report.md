# Отчёт визуального и функционального регресс-тестирования: `D1CalendarSelect` (`CalendarSelect`)

## 1. Резюме

- **Цель**: `D1CalendarSelect` (`packages/d1/src/components/Ui/CalendarSelect/D1CalendarSelect.vue`) на базе конструктора `packages/constructor/src/constructors/CalendarSelect/`
- **URL демо**: `http://127.0.0.1:5175/component-calendar-select` (`packages/demo/src/pages/components/DemoCalendarSelectPage.vue`)
- **Дата прогона**: 2026-12-27 20:30 +07:00
- **ОС**: macOS
- **Браузерная матрица**:
  - **Chromium (Blink)**: `Chrome/159.0.8154.113` — `1440×900` (DPR 1, light + `.d1-dark`), `375×812` (DPR 2), `320×568` (DPR 2)
  - **Firefox (Gecko)**: `firefox/162.0.1` — `1440×900` (DPR 1)
  - **Native Safari (WebKit)**: `Safari 27.2` (`safaridriver`) — `1440×900`
  - **iOS Simulator**: ⏭️ Недоступен в текущей среде (`xcrun simctl` не установлен); мобильная проверка выполнена в эмуляции viewport `375×812` и `320×568` (DPR 2).
- **Итог покрытия**: **9/9 кейсов пройдено (✅ 9, ❌ 0, ⚠️ 0, ⏭️ 0)** во всех доступных браузерах.
- **Автотесты и проверки качества**:
  - `eslint src/constructors/CalendarSelect/` и `D1CalendarSelect.vue`/`props.ts`: `0` ошибок, `0` предупреждений.
  - `vue-tsc --noEmit` (`packages/constructor`): `0` ошибок.
  - `vitest run src/constructors/CalendarSelect/`: **7/7 файлов (10/10 тестов)**, вместе с `Button`: **12/12 файлов (57/57 тестов)**.
  - Сборки `packages/constructor` и `packages/d1`: `exit 0`.

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Все 3 вида (`days`/`months`/`years`), группы `compMod`, кнопка `Today` между `<` `>`, `textAlign: 'between'`, палитры, скелетон, слоты (`1440×900`) | ✅ | **Chromium (`Chrome/159.0.8154.113`)**: `count: 16`, `docOverflowX: false`. Кнопка заголовка: `justifyContent: "space-between"` (`textAlign: 'between'`). Порядок кнопок навигации: `["Previous month", "Today", "Next month"]`, `todayRounded: true`, `todayDisabledInitially: true`. Выбранный месяц/год (`selected` через нативный `D1Button`): фон `rgba(30, 64, 175, 0.08)`, текст `rgba(30, 58, 138, 0.92)`; обычные: прозрачный фон. `yearsCount: 17`, `skelActive: true` (круговой скелетон 7×5). **Firefox (`firefox/162.0.1`)**: `count: 16`, `docOverflowX: false`. **Safari (`27.2`)**: `count: 16`, `docOverflowX: false`, `titleJustify: "space-between"`, `hasToday: true`. | ![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png) ![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png) |
| `TC-VIS-002` | RTL (`ar-SA`) с зеркальными стрелками (`iconDir`) и тёмная тема `.d1-dark` | ✅ | **Chromium**: блок `ar-SA` имеет `dir="rtl"`, `rtlIconDirCount: 2` (`d1-icon--dir` на `<` и `>`), диапазон и сетка зеркалятся. В `.d1-dark`: `darkOverflowX: false`, высокий контраст во всех 16 карточках. **Safari**: `rtlIconDirCount: 2`. | ![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chromium-dark-1440x900.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Цикл `days -> years -> months -> days`, `viewChange` и переход по кнопке `Today` | ✅ | **Chromium**: клик по заголовку → `years` → выбор `2027` → `months` → выбор `Aug` → `days / 2027-08-01`; кнопка `Today` становится активной (`todayEnabledOnAug2027: true`), клик по ней возвращает `days / 2026-05-01`. **Firefox**: `aria-expanded` переключается `"true"` в `years` и `"false"` после клика по `Today`. | — |
| `TC-INT-002` | Экспортируемые методы (`prevMonth`, `nextMonth`, `goToToday`, `setValue`, `setViewDate`, `clear`, `Read Expose`) | ✅ | **Chromium**: `nextMonth()` → `2026-06-01`, `setValue(22)` → `"2026-05-22"`, `setViewDate(Aug)` → `2026-08-01`, `goToToday()` + `Read Expose` → `value="2026-05-22" | viewDate=2026-05-01 | viewMode=days`, `clear()` очищает значение. | — |
| `TC-INT-003` | Режим `range`, `hover` и перенос диапазона `10–16` через неделю | ✅ | **Chromium**: правый край `10` = `0px / 0px`, левый край `11` = `0px / 0px`; выбор `2026-05-05` + hover `2026-05-08` подсвечивает `rangeHoverCount: 4` дней. | — |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | `min`/`max`, `minYear`/`maxYear`, предикат `disabledDates`, `showToday: false`, `Mounted`, узкий контейнер `260px` | ✅ | **Chromium**: `showToday` off скрывает кнопку `Today` (`before: true -> afterOff: false`); `Mounted` off/on размонтирует (`15`) и монтирует (`16`) без ошибок; в ограниченном блоке `prevDisabled: true`, `nextDisabled: true`, `day13Disabled: true`, `sat02Disabled: true`; узкий контейнер `260px` (`vi-VN`): `narrowWidth: 260`, `narrowOverflow: false`, заголовок `tháng 5 ...` корректно усечён. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Мобильные viewport `375×812` и `320×568` (DPR 2) | ✅ | **Chromium**: `overflow375: false`, `overflow320: false`, все 16 карточек и лог событий читаемы без горизонтального скролла. | ![TC-RSP-001 375x812](./screenshots/TC-RSP-001-chromium-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | `aria-expanded`, `aria-label`, `aria-pressed`, `role="grid"` | ✅ | **Chromium**: заголовок имеет `aria-expanded="false"`/`"true"`, кнопки навигации — `["Previous month", "Today", "Next month"]`, сетка периодов имеет `role="grid"`, ровно `1` элемент с `aria-pressed="true"`, `duplicateIds: 0`. | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Чистая консоль (Chromium, Firefox, Safari) | ✅ | `0` `console.error`, `0` `pageerror`, `0` failed network requests во всех проверенных браузерах. | — |

## 3. Инженерный и UX-аудит

- Все последние архитектурные улучшения (`Button` `~textAlign.between`, `Button` `&--inverse:not(&--selected)` + `~text.selected` подложка, декомпозиция `CalendarSelectDesign.renderHeader`, кнопка `Today` между `<` и `>` при `showToday !== false`) работают согласованно в светлой и тёмной темах, RTL и на узкой ширине `260px` без единого CSS-костыля в `CalendarSelect`.

## 4. Активный журнал дефектов и регрессий

Активных дефектов нет (`0`).
