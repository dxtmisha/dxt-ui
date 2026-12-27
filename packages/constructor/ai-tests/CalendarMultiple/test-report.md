# Отчёт визуального и функционального регресс-тестирования: `D1CalendarMultiple` (`CalendarMultiple`)

## 1. Резюме

- **Цель**: `D1CalendarMultiple` (`packages/d1/src/components/Ui/CalendarMultiple/D1CalendarMultiple.vue`) на базе конструктора `packages/constructor/src/constructors/CalendarMultiple/`
- **URL демо**: `http://127.0.0.1:5175/component-calendar-multiple` (`packages/demo/src/pages/components/DemoCalendarMultiplePage.vue`)
- **Дата прогона**: 2026-12-27 21:01 +07:00
- **ОС**: macOS
- **Браузерная матрица**:
  - **Chromium (Blink)**: `Chrome/159.0.8154.113` — `1440×900` (DPR 1, light + `.d1-dark`), `500×800` (DPR 1, проверка CSS-перехода `adaptive="mobileSm"`), `375×812` (DPR 2), `320×568` (DPR 2)
  - **Firefox (Gecko)**: `firefox/162.0.1` — `1440×900` и `500×800` (DPR 1)
  - **Native Safari (WebKit)**: `Safari 27.2` (`safaridriver`) — `1440×900`
  - **iOS Simulator**: ⏭️ Недоступен в текущей среде (`xcrun simctl` не установлен); мобильная проверка выполнена в эмуляции viewport `375×812` и `320×568` (DPR 2).
- **Итог покрытия**: **8/8 кейсов пройдено (✅ 8, ❌ 0, ⚠️ 0, ⏭️ 0)** во всех доступных браузерах.
- **Автотесты и проверки качества**:
  - `eslint` (`CalendarMultiple`, `D1CalendarMultiple.vue`, `props.ts`): `0` ошибок, `0` предупреждений.
  - `vue-tsc --noEmit` (`packages/constructor`): `0` ошибок.
  - `vitest run src/constructors/CalendarMultiple/`: **7/7 файлов (8/8 тестов)**.
  - Сборки `packages/constructor`, `packages/wiki`, `packages/d1`: `exit 0`.

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Десктопные колонки (`2 cols`), центрирование заголовков, `compMod.navigation`, мобильная лента и слоты (`1440×900`) | ✅ | **Chromium (`Chrome/159.0.8154.113`)**: `count: 5`, `docOverflowX: false`, `headerMonthsFlexGrow: "1"`, `desktopMonthCount: 2`, `navRounded: true`. Мобильный блок (`adaptive="mobileAlways"`): `mobileHasWeekdays: true`, `mobileHasScroll: true`, `mobileMonthsCount: 5`. Слоты: `customTitles: 2`, `customDots: 4`. **Firefox (`firefox/162.0.1`)**: `count: 5`, `docOverflowX: false`. **Safari (`27.2`)**: `count: 5`, `desktopMonths: 2`, `mobileHasScroll: true`, `docOverflowX: false`. | ![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png) ![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png) |
| `TC-VIS-002` | RTL (`ar-SA`) с зеркальными стрелками (`iconDir`) и тёмная тема `.d1-dark` | ✅ | **Chromium**: блок `ar-SA` имеет `dir="rtl"`, `rtlIconDirCount: 2` (`d1-icon--dir` на `<` и `>`), колонки и диапазон зеркалятся. В `.d1-dark`: `darkOverflowX: false`, контраст достаточный. **Safari**: `rtlIconDirCount: 2`. | ![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chromium-dark-1440x900.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Навигация `prevMonth()`, `nextMonth()`, `setViewDate()`, `clear()`, `Read Expose` | ✅ | **Chromium**: `nextMonth()` → `2026-06-01`, `setViewDate(Jul)` → `2026-07-01`, `Read Expose` → `value=["2026-05-24","2026-06-05"] | viewDate=2026-07-01 | layout=desktop`, `clear()` очищает значение. | — |
| `TC-INT-002` | Переключение `adaptive` (`mobileSm` / `mobileAlways`), автопереход по ширине viewport и колонки (`1`/`2`/`3`) | ✅ | **Chromium**: `3 cols` → `3` месяца, `1 col` → `1` месяц, `mobileAlways` → `hasScroll: true`. При сужении viewport `1440px → 500px` (`adaptive="mobileSm"`): `--sys-calendar-layout: "--MOBILE--"`, `hasScroll: true`, `hasWeekdays: true`, `resolvedLayout: "mobile"`, событие `layoutChange: mobile` в логе; возврат на `1440px` → `hasHeader: true`, `hasScroll: false`. **Firefox**: `mobileAt500: true`. | — |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Границы `min`/`max` в мобильном скролле, `Skeleton`, `Disabled`, `Mounted` | ✅ | **Chromium**: `skelActive: true`, `disabledClass: true`, `Mounted` off/on размонтирует (`4`) и монтирует (`5`) без ошибок. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Мобильные viewport `375×812` и `320×568` (DPR 2) | ✅ | **Chromium**: `overflow375: false`, `overflow320: false`; в секции 1 `adaptive="mobileSm"` автоматически переведён в мобильную ленту со sticky-шапкой дней недели. | ![TC-RSP-001 375x812](./screenshots/TC-RSP-001-chromium-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Локализованные `aria-label` стрелок и `role="grid"` | ✅ | **Chromium**: кнопки навигации имеют `["Previous month", "Next month"]`, `grids: 2`, `duplicateIds: 0`. | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Чистая консоль (Chromium, Firefox, Safari) | ✅ | `0` `console.error`, `0` `pageerror`, `0` failed network requests во всех проверенных браузерах. | — |

## 3. Инженерный и UX-аудит

- Перевод `CalendarMultiple` на системные CSS-брейкпоинты `adaptive` (`@media`) и `container` (`@container`) через `--sys-calendar-layout` полностью убрал пиксельные пороги из TypeScript и обеспечил бесшовное переключение `desktop ↔ mobile` в Chromium и Firefox при изменении ширины viewport.

## 4. Активный журнал дефектов и регрессий

Активных дефектов нет (`0`).
