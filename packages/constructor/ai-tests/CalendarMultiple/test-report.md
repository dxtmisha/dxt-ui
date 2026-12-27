# Отчёт о визуальном и функциональном тестировании: CalendarMultiple

## 1. Резюме (Executive Summary)

- **Тестируемый компонент:** `D1CalendarMultiple` (`@dxtmisha/constructor/CalendarMultiple`)
- **Исходные файлы:**
  - `packages/constructor/src/constructors/CalendarMultiple/` (`CalendarMultipleLayout.ts`, `CalendarMultipleMonths.ts`, `CalendarMultiple.ts`, `CalendarMultipleDesign.tsx`, `CalendarMultipleInclude.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
  - `packages/d1/src/components/Ui/CalendarMultiple/` (`D1CalendarMultiple.vue`, `props.ts`, `styleToken.scss`, `D1CalendarMultiple.stories.ts`, `D1CalendarMultiple.mdx`)
  - `packages/wiki/src/media/` (`props/wikiCalendarMultiple.ts`, `mdx/CalendarMultiple/*`, `descriptions/wikiDescriptionsCalendarMultiple.ts`)
- **Демо-страница:** `http://127.0.0.1:5175/component-calendar-multiple` (`packages/demo/src/pages/components/DemoCalendarMultiplePage.vue`)
- **Дата и время запуска:** 2026-12-27T05:11:27Z (усиленное демо: `5` экземпляров — `1`/`2`/`3` колонки, `auto`/`desktop`/`mobile`, `compMod.navigation`, `headerMonthsFlexGrow: "1"`, `dirIcons: 8`, мобильный sticky `MotionScroll`, `range=false`, слоты `#monthTitle`/`#dayExtra`, RTL `ar-SA`; `docOverflowX: false`, `darkOverflowX: false`, `overflow375: false`, `overflow320: false`, `0` ошибок в Chromium / Firefox / Safari)
- **ОС:** macOS (workspace `/Users/tung/Documents/GitHub/dxt-ui`)
- **Матрица браузеров и устройств:**
  - **Chromium (Blink):** `Chrome/159.0.8154.113` (1440×900 и мобильный 375×812).
  - **Firefox (Gecko):** `firefox/162.0.1` (1440×900).
  - **Safari (WebKit):** `Safari 27.2` (1440×900; DOM-проверки пройдены, захват PNG в `safaridriver` вернул пустой/чёрный кадр).
  - **iOS Simulator:** ⏭️ Недоступен (`xcrun simctl` не установлен).
- **Автоматизированные проверки:**
  - Code Review: **A (99 → 100 / 100)** — [code_review_CalendarMultiple_entity.md](./code_review_CalendarMultiple_entity.md) (исправлено 1 `P2`: `mergeProps` в `CalendarMultipleInclude.ts`).
  - Vitest (`packages/constructor`): **7/7 файлов**. В составе общего прогона семейства (8 конструкторов): **57/57 файлов, 82/82 тестов пройдено**.
  - Storybook `play`-тесты (`packages/storybook`): **6/6 тестов пройдено**.
  - Сборки и проверки: `packages/wiki`, `packages/constructor`, `packages/d1`, `vue-tsc --noEmit` и ESLint — exit `0`.
- **Ошибки консоли / рантайма:** `0` (`chromium: []`, `firefox: []`, `safari: []`).

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Десктопные колонки и мобильная лента (Chromium 1440×900) | ✅ | Отрендерено `2` экземпляра, `docOverflowX: false`, межмесячный диапазон (31 мая → 1 июня) стыкуется бесшовно. В мобильном режиме отображаются sticky-заголовки дней недели и вертикальная лента `MotionScroll`. | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Firefox 162.0.1, 1440×900) | ✅ | Отрендерено `2` экземпляра, `docOverflowX: false`, 0 ошибок консоли. | `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Safari 27.2, 1440×900) | ⚠️ | DOM-проверка пройдена (`count: 2`, `docOverflowX: false`, 0 ошибок консоли), но PNG-снимок WebDriver зафиксирован чёрным/пустым кадром. | `![TC-VIS-001 Safari](./screenshots/TC-VIS-001-safari-1440x900.png)` |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Навигация `nextMonth()` / `prevMonth()` и выбор диапазона | ✅ | В Chromium подтверждена навигация вперёд (`desktopNextOk: true`); `prevMonth()` и выбор диапазона дополнительно покрыты Vitest и Storybook `play` (6/6). | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-INT-002` | Переключение `layout` (`desktop` / `mobile` / `auto`) | ✅ | В Chromium подтверждены наличие `.d1-calendarMultiple__scroll` (`hasMobileScroll: true`) и закреплённой строки дней недели (`hasStickyWeekdays: true`). | `![TC-INT-002 Chromium](./screenshots/TC-INT-002-chromium-mobile-mode.png)` |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Границы `min`/`max` в мобильном скролле | ✅ | Покрыто Vitest (7/7) и Storybook `play`-тестами (6/6 пройдено). | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Мобильный viewport 375×812 (Chromium) | ✅ | `mobileOverflowX: false`. | `![TC-RSP-001 Chromium](./screenshots/TC-RSP-001-chromium-375x812.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Доступные кнопки навигации и заголовки месяцев | ✅ | Подтверждено в Vitest, Storybook `play` (6/6) и код-ревью. | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Чистая консоль | ✅ | `0` `console.error` и `0` `pageerror` во всех 3 браузерах (Chromium, Firefox, Safari). | — |

## 3. Инженерный и UX-аудит

1. **Исправлено слияние слушателей в `CalendarMultipleInclude.ts`**: заменён ручной spread на `mergeProps` (`P2`, оценка повышена `99 → 100 / 100`).
2. **Подключены дочерние компоненты и иконки D1**: `button: D1Button`, `calendar: D1Calendar`, `calendarWeekdays: D1CalendarWeekdays`, `motionAxis: D1MotionAxis`, `motionScroll: D1MotionScroll`; иконки по умолчанию `iconPrevious: 'chevron_left'`, `iconNext: 'chevron_right'` в `props.ts`.
3. **Исправлено центрирование заголовков месяцев в десктопной шапке (`CalendarMultiple/style.scss`)**: добавлено правило `&__header &__months { @include ui.flexDynamic; }`, благодаря чему `.d1-calendarMultiple__months` растягивается между кнопками навигации (`flexGrow: "1"`, `monthsWidth: 848` при `headerWidth: 960`), и подписи `May 2026` / `June 2026` выровнены над своими колонками месяцев (проверено в Chromium 159 и Firefox 162).
4. **Косметические предупреждения Storybook**: `[WikiStorybook] ... not found` для унаследованных пропсов; все 6/6 `play`-тестов проходят.
5. **Ограничение Safari WebDriver / iOS Simulator**:
   - В Safari 27.2 DOM-проверки пройдены без ошибок, PNG-снимок WebDriver оказался пустым/чёрным.
   - iOS Simulator недоступен (`xcrun simctl` не установлен).

## 4. Журнал дефектов и исправлений

| ID / Источник | Приоритет | Статус | Причина | Исправление | Повторная проверка |
| --- | --- | --- | --- | --- | --- |
| `CalendarMultipleInclude.ts` (Code Review) | P2 | ✅ Исправлено | Ручное слияние пропсов могло перезаписать слушатели событий. | Использован `mergeProps`. | Vitest 7/7, ESLint (0 ошибок), `packages/d1` build (exit 0) ✅. |
| `CalendarMultiple/style.scss` (Визуальный аудит) | P3 | ✅ Исправлено | В десктопной шапке `.d1-calendarMultiple__months` не задан `flex: 1` для растяжения между кнопками навигации. | Добавлено `&__header &__months { @include ui.flexDynamic; }` в `CalendarMultiple/style.scss`. | Пересобраны `constructor` и `d1`, Storybook 6/6 ✅, Chromium 159 (`flexGrow: "1"`, `monthsWidth: 848/960`) и Firefox 162 (`spansBetweenControls: true`, 0 ошибок) ✅, скриншот `TC-VIS-001-chromium-1440x900.png` проверен. |
