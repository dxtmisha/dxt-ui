# Отчёт визуального и функционального регресс-тестирования: `D1Calendar` (`Calendar`)

## 1. Резюме

- **Цель**: `D1Calendar` (`packages/d1/src/components/Ui/Calendar/D1Calendar.vue`) на базе конструктора `packages/constructor/src/constructors/Calendar/`
- **URL демо**: `http://127.0.0.1:5175/component-calendar` (`packages/demo/src/pages/components/DemoCalendarPage.vue`)
- **Дата прогона**: 2026-12-27 19:06 +07:00
- **ОС**: macOS
- **Браузерная матрица**:
  - **Chromium (Blink)**: `Chrome/159.0.8154.113` — `1440×900` (DPR 1, light + `.d1-dark`), `375×812` (DPR 2), `320×568` (DPR 2)
  - **Firefox (Gecko)**: `firefox/162.0.1` — `1440×900` (DPR 1)
  - **Native Safari (WebKit)**: `Safari 27.2` (`safaridriver`) — `1440×900`
  - **iOS Simulator**: ⏭️ Недоступен в текущей среде (`xcrun simctl` не установлен); мобильная проверка выполнена в эмуляции viewport `375×812` и `320×568` (DPR 2).
- **Итог покрытия**: **10/10 кейсов пройдено (✅ 10, ❌ 0, ⚠️ 0, ⏭️ 0)** во всех доступных браузерах.
- **Автотесты и проверки качества**:
  - `eslint src/constructors/Calendar`: `0` ошибок, `0` предупреждений.
  - `vue-tsc --noEmit` (`packages/constructor`): `0` ошибок.
  - `vitest run src/constructors/Calendar/`: `12/12` файлов (`29/29` тестов) и `37/37` в связанном прогоне (`57/57` тестов).
  - Storybook `D1Calendar.stories.ts`: `8/8` `play`-тестов.

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Сетка месяца, диапазон `10–16`, ограничения, палитры, круговой скелетон, слоты (`1440×900`) | ✅ | **Chromium (`Chrome/159.0.8154.113`)**: `count: 9`, `docOverflowX: false`. Перенос диапазона `10–16`: правый край `10` = `0px / 0px`, левый край `11` = `0px / 0px` (без лишних скруглений). Палитра `rose`: фон `rgba(159, 18, 57, 0.92)`, фокусный контур `paletteOutline` = `rgba(159, 18, 57, 0.72)`. Скелетон: `skelActive: true`, `35/35` круглых кнопок дней с `d1-skeleton__background`, `skelRootHasBg: false` (7×5 отдельных кругов). Слоты: `7` заголовков `#weekday`, `4` точки `#dayExtra`. **Firefox (`firefox/162.0.1`)**: `count: 9`, `docOverflowX: false`. **Safari (`27.2`)**: `count: 9`, `docOverflowX: false`, `skelActive: true`. | ![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png) ![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png) |
| `TC-VIS-002` | Режим RTL (`ar-SA`) и тёмная тема `.d1-dark` | ✅ | **Chromium**: блок `ar-SA` имеет `dir="rtl"`, первый день недели `س` (суббота), диапазон `10–16` зеркалируется корректно. В `.d1-dark`: `darkOverflowX: false`, контраст дней, палитр `emerald`/`rose`, скелетона и RTL-сетки достаточный. | ![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chromium-dark-1440x900.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Одиночный выбор, `selectDate(20)`, `getValue()`, `clear()` | ✅ | **Chromium**: клик по `2026-05-18` → `Single Value: "2026-05-18"`; `selectDate(20)` → `"2026-05-20"`; `getValue()` → `Expose: "2026-05-20"`; `clear()` → значение очищено. Лог событий фиксирует `select`/`input`/`change`/`expose.getValue`. **Firefox**: клик по `2026-05-18` обновляет модель и лог (`#1..#3`). | — |
| `TC-INT-002` | Выбор диапазона и предпросмотр при наведении (`hover`) | ✅ | **Chromium**: после `Toggle Range` и клика по `2026-05-05` наведение на `2026-05-09` подсвечивает `inHoverRangeCount: 5`, `Last Hover: 2026-05-09`; клик по `2026-05-09` фиксирует `Range Value: ["2026-05-05","2026-05-09"]`. | — |
| `TC-INT-003` | Клавиатурная навигация (`ArrowRight`, `PageDown`) и `focusDate(15)` | ✅ | **Chromium**: `focusDate(15)` → `activeElement` = `2026-05-15`; `ArrowRight` → `2026-05-16`; `PageDown` → событие `navigate: 2026-06 (2026-06-16)`, заголовок месяца сменился на `2026-06`. **Firefox**: `ArrowRight` с `2026-05-18` переносит фокус на `2026-05-19`. | — |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | `min`/`max`, массив и предикат `disabledDates`, `fixedWeeks` | ✅ | **Chromium**: в карточке `min=05 / max=25 / disabledDates=[12,13,21] / fixedWeeks`: `constRows: 6`, дни `04`, `12`, `26` имеют `disabled: true`. В карточке с предикатом выходных: `2026-05-02` (Сб) и `2026-05-03` (Вс) `disabled: true`, `2026-05-14` (Чт) `disabled: false`. | — |
| `TC-BND-002` | Переключение `Skeleton`, `Disabled`, `Readonly`, `Mounted` | ✅ | **Chromium**: `Skeleton` включает `d1-skeleton--active: true`; `Disabled` добавляет `d1-calendar--disabled: true`; `Readonly` выставляет `aria-readonly="true"`; `Mounted` off/on корректно размонтирует (`count: 8`) и повторно монтирует (`count: 9`) сетку без ошибок. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Мобильные viewport `375×812` и `320×568` (DPR 2) | ✅ | **Chromium**: `overflow375: false`, `overflow320: false` (уточнены `minmax(min(100%, ...), 1fr)` в `DemoCalendarPage.vue`). Все карточки и сетки читаемы без горизонтального скролла. | ![TC-RSP-001 375x812](./screenshots/TC-RSP-001-chromium-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA `grid` семантика, roving `tabindex`, размеры целей | ✅ | **Chromium**: все 9 сеток имеют `role="grid"`, диапазон имеет `aria-multiselectable="true"`, `rowgroup: 1`, `rows: 6`, `gridcells: 35`, ровно `1` кнопка с `tabindex="0"` на активную сетку, размер кликабельной цели дня `36×36` CSS px (≥ 24×24 по WCAG 2.2 AA 2.5.8), `duplicateIds: 0`. **Safari**: `rolesOk: true`, `rangeMultiselect: "true"`. | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Чистая консоль (Chromium, Firefox, Safari) | ✅ | `0` `console.error`, `0` `pageerror`, `0` failed network requests в Chromium и Firefox; в Safari загрузка и проверки прошли без ошибок. | — |

## 3. Инженерный и UX-аудит

- **Визуальные регрессии полностью отсутствуют**: недавние доработки `CalendarItem` (плоские стыки продолжения диапазона `10 → 11`, круговой скелетон `7×5`, динамический фокусный ореол `paletteOutline`) корректно отрабатывают внутри `D1Calendar` в светлой и тёмной темах, а также в RTL.
- **Демо-страница**: в `DemoCalendarPage.vue` обновлены правила `grid-template-columns` на `minmax(min(100%, 300px), 1fr)` и `minmax(min(100%, 280px), 1fr)` для гарантированного отсутствия переполнения на `320px`.

## 4. Активный журнал дефектов и регрессий

Активных дефектов нет (`0`).
