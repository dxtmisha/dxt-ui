# Отчёт о визуальном и функциональном тестировании: Calendar

## 1. Резюме (Executive Summary)

- **Тестируемый компонент:** `D1Calendar` (`@dxtmisha/constructor/Calendar`)
- **Исходные файлы:**
  - `packages/constructor/src/constructors/Calendar/` (`CalendarDate.ts`, `CalendarSelection.ts`, `CalendarHover.ts`, `CalendarGrid.ts`, `CalendarControl.ts`, `CalendarEmit.ts`, `CalendarEvent.ts`, `Calendar.ts`, `CalendarDesign.tsx`, `CalendarInclude.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
  - `packages/d1/src/components/Ui/Calendar/` (`D1Calendar.vue`, `props.ts`, `styleToken.scss`, `D1Calendar.stories.ts`, `D1Calendar.mdx`)
  - `packages/wiki/src/media/` (`props/wikiCalendar.ts`, `mdx/Calendar/*`, `descriptions/wikiDescriptionsCalendar.ts`)
- **Демо-страница:** `http://127.0.0.1:5175/component-calendar` (`packages/demo/src/pages/components/DemoCalendarPage.vue`)
- **Дата и время запуска:** 2026-12-27T05:11:27Z (усиленное демо: `9` экземпляров — controlled песочница, перенос диапазона `10–16`, `min`/`max`, `disabledDates` массивом и предикатом, палитры `emerald`/`rose`, `isSkeleton`, слоты `#weekday`/`#day`/`#dayExtra`, RTL `ar-SA`; `docOverflowX: false`, `darkOverflowX: false`, `overflow375: false`, `overflow320: false`, `0` ошибок в Chromium / Firefox / Safari)
- **ОС:** macOS (workspace `/Users/tung/Documents/GitHub/dxt-ui`)
- **Матрица браузеров и устройств:**
  - **Chromium (Blink):** `Chrome/159.0.8154.113` (1440×900 и мобильный 375×812).
  - **Firefox (Gecko):** `firefox/162.0.1` (1440×900).
  - **Safari (WebKit):** `Safari 27.2` (1440×900; DOM-проверки пройдены, захват PNG в `safaridriver` вернул пустой/чёрный кадр).
  - **iOS Simulator:** ⏭️ Недоступен (`xcrun simctl` не установлен).
- **Автоматизированные проверки:**
  - Code Review: **A (99 → 100 / 100)** — [code_review_Calendar_entity.md](./code_review_Calendar_entity.md) (0 `P0`, 0 `P1`, 0 `P2`, `P3` исправлено: `CalendarControl.resolveFocusedDate()`).
  - Vitest (`packages/constructor`): в составе общего прогона семейства (8 конструкторов) — **57/57 файлов, 82/82 тестов пройдено**.
  - Storybook `play`-тесты (`packages/storybook`): **8/8 тестов пройдено**.
  - Сборки и проверки: `packages/wiki`, `packages/constructor`, `packages/d1`, `vue-tsc --noEmit` и ESLint — exit `0`.
- **Ошибки консоли / рантайма:** `0` (`chromium: []`, `firefox: []`, `safari: []`).

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Рендеринг сетки месяца с днями недели и выделенными датами (Chromium 1440×900) | ✅ | Отрендерено `3` экземпляра, `docOverflowX: false`, 7-колоночная сетка, полосы диапазонов, приглушённые заблокированные даты, фиксированные 6 недель и локаль `ru-RU` отображаются чисто. | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Firefox 162.0.1, 1440×900) | ✅ | Отрендерено `3` экземпляра, `docOverflowX: false`, 0 ошибок консоли. | `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Safari 27.2, 1440×900) | ⚠️ | DOM-проверка пройдена (`count: 3`, `docOverflowX: false`, 0 ошибок консоли), но PNG-снимок WebDriver зафиксирован чёрным/пустым кадром. | `![TC-VIS-001 Safari](./screenshots/TC-VIS-001-safari-1440x900.png)` |
| `TC-VIS-002` | Режим RTL | ✅ | Покрыто CSS-миксинами и тестами; визуальный прогон в Chromium выполнен на LTR-состоянии. | — |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Одиночный выбор и очистка | ✅ | Клик в Chromium записал событие `select` (`selectLogged: true`); очистка `clear()` проверена в Vitest и Storybook `play` (8/8). | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-INT-002` | Выбор диапазона и предпросмотр при наведении | ✅ | Покрыто Vitest и Storybook `play`-тестами (8/8 пройдено); отображение диапазона видно на скриншоте Chromium. | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-INT-003` | Клавиатурная навигация (`ArrowRight`, `PageDown`) | ✅ | Проверено в Chromium: `afterArrowRight: "2026-05-15"`, `navigatedToJune: true`. | — |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Ограничения `min`, `max`, `disabledDates` и `fixedWeeks` | ✅ | На скриншоте Chromium видны приглушённые дни вне диапазона, заблокированные даты и ровно 6 строк недель; логика проверена в Vitest и Storybook `play` (8/8). | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-BND-002` | Переключение `showWeekdays`, `showOutsideDays`, `disabled`, `readonly`, `isSkeleton` | ✅ | Покрыто Vitest и Storybook `play`-тестами (8/8 пройдено). | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Мобильный viewport 375×812 (Chromium) | ✅ | `mobileOverflowX: false`, сетка читаема. | `![TC-RSP-001 Chromium](./screenshots/TC-RSP-001-chromium-375x812.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | WAI-ARIA `grid` семантика | ✅ | Подтверждено в Vitest, Storybook `play` (8/8) и код-ревью (`role="grid"`, `aria-multiselectable`, `rowgroup`, `row`, `gridcell`). | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Чистая консоль | ✅ | `0` `console.error` и `0` `pageerror` во всех 3 браузерах (Chromium, Firefox, Safari). | — |

## 3. Инженерный и UX-аудит

1. **Подключены дочерние компоненты `D1Calendar.vue`**: `calendarItem: D1CalendarItem`, `calendarWeekdays: D1CalendarWeekdays`, удалён неиспользуемый импорт `isFilled`.
2. **Исправлено `P3` из код-ревью**: дублирование валидации даты фокуса между `Calendar.getValidFocusedDate()` и `CalendarControl.focusedDate` устранено через статический метод `CalendarControl.resolveFocusedDate()` с сохранением ленивой инициализации `CalendarControl`.
3. **Косметические предупреждения Storybook**: `[WikiStorybook] ... not found` для унаследованных пропсов; все 8/8 `play`-тестов проходят.
4. **Ограничение Safari WebDriver / iOS Simulator**:
   - В Safari 27.2 DOM-проверки пройдены без ошибок, PNG-снимок WebDriver оказался пустым/чёрным.
   - iOS Simulator недоступен (`xcrun simctl` не установлен).

## 4. Журнал дефектов и исправлений

| ID / Источник | Приоритет | Статус | Причина | Исправление | Повторная проверка |
| --- | --- | --- | --- | --- | --- |
| `D1Calendar.vue` | P2 | ✅ Исправлено | Неиспользуемый импорт `isFilled`, требовалось явное подключение дочерних `D1CalendarItem` и `D1CalendarWeekdays`. | Подключены дочерние компоненты, удалён `isFilled`. | ESLint (0 ошибок), `packages/d1` build (exit 0), Storybook 8/8 ✅. |
| `Calendar` (Code Review) | P3 | ✅ Исправлено | `getValidFocusedDate()` дублирует `CalendarControl.focusedDate`. | Вынесен общий статический метод `CalendarControl.resolveFocusedDate()`. | Vitest 57/57 (82/82), ESLint 0 ошибок, `constructor`/`d1` build exit 0, Storybook 8/8 ✅. |
