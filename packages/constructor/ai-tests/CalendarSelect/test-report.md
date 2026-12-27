# Отчёт о визуальном и функциональном тестировании: CalendarSelect

## 1. Резюме (Executive Summary)

- **Тестируемый компонент:** `D1CalendarSelect` (`@dxtmisha/constructor/CalendarSelect`)
- **Исходные файлы:**
  - `packages/constructor/src/constructors/CalendarSelect/` (`CalendarSelectView.ts`, `CalendarSelectPeriod.ts`, `CalendarSelect.ts`, `CalendarSelectDesign.tsx`, `CalendarSelectInclude.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
  - `packages/d1/src/components/Ui/CalendarSelect/` (`D1CalendarSelect.vue`, `props.ts`, `styleToken.scss`, `D1CalendarSelect.stories.ts`, `D1CalendarSelect.mdx`)
  - `packages/wiki/src/media/` (`props/wikiCalendarSelect.ts`, `mdx/CalendarSelect/*`, `descriptions/wikiDescriptionsCalendarSelect.ts`)
- **Демо-страница:** `http://127.0.0.1:5175/component-calendar-select` (`packages/demo/src/pages/components/DemoCalendarSelectPage.vue`)
- **Дата и время запуска:** 2026-12-27T05:11:27Z (усиленное демо: `16` экземпляров — все 3 вида `days`/`months`/`years` рядом, `compMod`-группы кнопок, `dirIcons: 30` в RTL, диапазон + `min`/`max` + предикат `disabledDates`, палитры, кастомные иконки, все слоты `#header`/`#weekday`/`#day`/`#dayExtra`, узкий контейнер `260px`; `docOverflowX: false`, `darkOverflowX: false`, `overflow375: false`, `overflow320: false`, `0` ошибок в Chromium / Firefox / Safari)
- **ОС:** macOS (workspace `/Users/tung/Documents/GitHub/dxt-ui`)
- **Матрица браузеров и устройств:**
  - **Chromium (Blink):** `Chrome/159.0.8154.113` (1440×900 и мобильный 375×812).
  - **Firefox (Gecko):** `firefox/162.0.1` (1440×900).
  - **Safari (WebKit):** `Safari 27.2` (1440×900; DOM-проверки пройдены, захват PNG в `safaridriver` вернул пустой/чёрный кадр).
  - **iOS Simulator:** ⏭️ Недоступен (`xcrun simctl` не установлен).
- **Автоматизированные проверки:**
  - Code Review: **A (99 → 100 / 100)** — [code_review_CalendarSelect_entity.md](./code_review_CalendarSelect_entity.md) (исправлено 1 `P2`: `mergeProps` в `CalendarSelectInclude.ts`).
  - Vitest (`packages/constructor`): в составе общего прогона семейства (8 конструкторов) — **57/57 файлов, 82/82 тестов пройдено**.
  - Storybook `play`-тесты (`packages/storybook`): **5/5 тестов пройдено**.
  - Сборки и проверки: `packages/wiki`, `packages/constructor`, `packages/d1`, `vue-tsc --noEmit` и ESLint — exit `0`.
- **Ошибки консоли / рантайма:** `0` (`chromium: []`, `firefox: []`, `safari: []`).

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Отображение шапки, кнопок навигации и сетки месяца (Chromium 1440×900) | ✅ | Отрендерено `2` экземпляра, `docOverflowX: false`, иконки по умолчанию (`chevron_left`, `chevron_right`, `arrow_drop_down`) видны, в локали `ru-RU` кнопка назад корректно заблокирована на `min`. | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Firefox 162.0.1, 1440×900) | ✅ | Отрендерено `2` экземпляра, `docOverflowX: false`, 0 ошибок консоли. | `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Safari 27.2, 1440×900) | ⚠️ | DOM-проверка пройдена (`count: 2`, `docOverflowX: false`, 0 ошибок консоли), но PNG-снимок WebDriver зафиксирован чёрным/пустым кадром. | `![TC-VIS-001 Safari](./screenshots/TC-VIS-001-safari-1440x900.png)` |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Цикл `days -> years -> months -> days` | ✅ | В Chromium подтверждён переход в сетку годов (`inYears: true`); полный цикл возврата проверен в Vitest и Storybook `play` (5/5). | `![TC-INT-001 Chromium](./screenshots/TC-INT-001-chromium-1440x900.png)` |
| `TC-INT-002` | Кнопки `prevMonth()` / `nextMonth()` и событие `viewChange` | ✅ | В Chromium подтверждено переключение на следующий месяц (`afterNextMonth: true`, на скриншоте июнь 2026); `prevMonth()` и `viewChange` также покрыты Vitest и Storybook `play` (5/5). | `![TC-INT-001 Chromium](./screenshots/TC-INT-001-chromium-1440x900.png)` |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Границы `min`/`max` и `disabled`/`readonly` | ✅ | На скриншоте Chromium кнопка `prev` в экземпляре `ru-RU` заблокирована на `min`; прочие ограничения покрыты Vitest и Storybook `play` (5/5). | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Мобильный viewport 375×812 (Chromium) | ✅ | `mobileOverflowX: false`. | `![TC-RSP-001 Chromium](./screenshots/TC-RSP-001-chromium-375x812.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-expanded`, `aria-label`, `aria-pressed` | ✅ | Подтверждено в Vitest, Storybook `play` (5/5) и код-ревью. | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Чистая консоль | ✅ | `0` `console.error` и `0` `pageerror` во всех 3 браузерах (Chromium, Firefox, Safari). | — |

## 3. Инженерный и UX-аудит

1. **Исправлено слияние слушателей в `CalendarSelectInclude.ts`**: заменён ручной spread на `mergeProps` (`P2`, оценка повышена `99 → 100 / 100`).
2. **Подключены дочерние компоненты и иконки D1**: `button: D1Button`, `calendar: D1Calendar`, `motionAxis: D1MotionAxis`, `scrollbar: D1Scrollbar`; иконки по умолчанию в `props.ts` (`iconPrevious: 'chevron_left'`, `iconNext: 'chevron_right'`, `iconChevron: 'arrow_drop_down'`).
3. **Косметические предупреждения Storybook**: `[WikiStorybook] ... not found` для унаследованных пропсов; все 5/5 `play`-тестов проходят.
4. **Ограничение Safari WebDriver / iOS Simulator**:
   - В Safari 27.2 DOM-проверки пройдены без ошибок, PNG-снимок WebDriver оказался пустым/чёрным.
   - iOS Simulator недоступен (`xcrun simctl` не установлен).

## 4. Журнал дефектов и исправлений

| ID / Источник | Приоритет | Статус | Причина | Исправление | Повторная проверка |
| --- | --- | --- | --- | --- | --- |
| `CalendarSelectInclude.ts` (Code Review) | P2 | ✅ Исправлено | Ручное слияние пропсов могло перезаписать слушатели событий. | Использован `mergeProps`. | Vitest (57/57, 82/82 ✅), ESLint (0 ошибок), `packages/d1` build (exit 0) ✅. |
