# Отчёт о визуальном и функциональном тестировании: CalendarWeekdays

## 1. Резюме (Executive Summary)

- **Тестируемый компонент:** `D1CalendarWeekdays` (`@dxtmisha/constructor/CalendarWeekdays`)
- **Исходные файлы:**
  - `packages/constructor/src/constructors/CalendarWeekdays/` (`CalendarWeekdaysList.ts`, `CalendarWeekdays.ts`, `CalendarWeekdaysDesign.tsx`, `CalendarWeekdaysInclude.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
  - `packages/d1/src/components/Ui/CalendarWeekdays/` (`D1CalendarWeekdays.vue`, `props.ts`, `styleToken.scss`, `D1CalendarWeekdays.stories.ts`, `D1CalendarWeekdays.mdx`)
  - `packages/wiki/src/media/` (`props/wikiCalendarWeekdays.ts`, `mdx/CalendarWeekdays/*`, `descriptions/wikiDescriptionsCalendarWeekdays.ts`)
- **Демо-страница:** `http://127.0.0.1:5175/component-calendar-weekdays` (`packages/demo/src/pages/components/DemoCalendarWeekdaysPage.vue`)
- **Дата и время запуска:** 2026-12-27T05:11:27Z (усиленное демо: `11` экземпляров — все локали `en-GB`/`en-US`/`ru-RU`/`vi-VN`/`ar-SA`/`ja-JP`, `narrow`/`short`/`long`, RTL, `isSkeleton`, узкий контейнер `220px`, слот `#default`; `docOverflowX: false`, `darkOverflowX: false`, `overflow375: false`, `overflow320: false`, `0` ошибок в Chromium / Firefox / Safari)
- **ОС:** macOS (workspace `/Users/tung/Documents/GitHub/dxt-ui`)
- **Матрица браузеров и устройств:**
  - **Chromium (Blink):** `Chrome/159.0.8154.113` (1440×900 и мобильный 375×812).
  - **Firefox (Gecko):** `firefox/162.0.1` (1440×900).
  - **Safari (WebKit):** `Safari 27.2` (1440×900; DOM-проверки пройдены, захват PNG в `safaridriver` вернул пустой/чёрный кадр).
  - **iOS Simulator:** ⏭️ Недоступен (`xcrun simctl` не установлен).
- **Автоматизированные проверки:**
  - Code Review: **A (99 → 100 / 100)** — [code_review_CalendarWeekdays_entity.md](./code_review_CalendarWeekdays_entity.md) (исправлено 1 `P2` в `CalendarWeekdaysList.ts`).
  - Vitest (`packages/constructor`): **6/6 файлов**. В составе общего прогона семейства (8 конструкторов): **57/57 файлов, 82/82 тестов пройдено**.
  - Storybook `play`-тесты (`packages/storybook`): **5/5 тестов пройдено**.
  - Сборки и проверки: `packages/wiki`, `packages/constructor`, `packages/d1`, `vue-tsc --noEmit` и ESLint — exit `0`.
- **Ошибки консоли / рантайма:** `0` (`chromium: []`, `firefox: []`, `safari: []`).

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Форматы `narrow`, `short`, `long` (Chromium 1440×900) | ✅ | Отрендерено `5` экземпляров, `colCount: 7`, `docOverflowX: false`, 7 равных колонок Grid. | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Firefox 162.0.1, 1440×900) | ✅ | Отрендерено `5` экземпляров, `docOverflowX: false`, 0 ошибок консоли. | `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Safari 27.2, 1440×900) | ⚠️ | DOM-проверка пройдена (`count: 5`, `docOverflowX: false`, 0 ошибок консоли), но PNG-снимок WebDriver зафиксирован чёрным/пустым кадром. | `![TC-VIS-001 Safari](./screenshots/TC-VIS-001-safari-1440x900.png)` |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Переключение локали и `firstDayOfWeek` | ✅ | Покрыто Vitest и Storybook `play`-тестами (5/5 пройдено). | — |
| `TC-INT-002` | Экспортируемый метод `getList()` | ✅ | Проверено в Chromium: нажатие кнопки вывело список (`hasListOutput: true`); также покрыто Vitest и Storybook `play` (5/5). | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пользовательский массив `weekdays`, слот `default` и `isSkeleton` | ✅ | На скриншоте Chromium отображается блок custom-подписей; `isSkeleton` и слот `default` покрыты Vitest и Storybook `play` (5/5). | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Мобильный viewport 375×812 (Chromium) | ✅ | `mobileOverflowX: false`, 7 колонок остаются читаемыми. | `![TC-RSP-001 Chromium](./screenshots/TC-RSP-001-chromium-375x812.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Семантика `role="row"` и `role="columnheader"` | ✅ | В Chromium подтверждено `firstRole: "row"` и `colCount: 7`; `role="columnheader"` и `aria-label` дополнительно проверены в Vitest и Storybook `play` (5/5). | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Чистая консоль | ✅ | `0` `console.error` и `0` `pageerror` во всех 3 браузерах (Chromium, Firefox, Safari). | — |

## 3. Инженерный и UX-аудит

1. **Упрощён `CalendarWeekdaysList.ts`**: удалён двойной `.filter()` при формировании списка дней недели (`P2`, оценка повышена `99 → 100 / 100`).
2. **Очищена D1-обёртка `D1CalendarWeekdays.vue`**: удалены неиспользуемые импорты `inArray`, `isFilled`, `propsValues`.
3. **Косметические предупреждения Storybook**: в stderr встречаются `[WikiStorybook] ... not found` для унаследованных пропсов; все 5/5 `play`-тестов проходят.
4. **Ограничение Safari WebDriver / iOS Simulator**:
   - В Safari 27.2 DOM-проверки пройдены без ошибок, PNG-снимок WebDriver оказался пустым/чёрным.
   - iOS Simulator недоступен (`xcrun simctl` не установлен).

## 4. Журнал дефектов и исправлений

| ID / Источник | Приоритет | Статус | Причина | Исправление | Повторная проверка |
| --- | --- | --- | --- | --- | --- |
| `CalendarWeekdaysList.ts` (Code Review) | P2 | ✅ Исправлено | Избыточный двойной `.filter()`. | Упрощена логика фильтрации за один проход. | Vitest 6/6, `packages/constructor` & `packages/d1` build (exit 0) ✅. |
| `D1CalendarWeekdays.vue` | P2 | ✅ Исправлено | Неиспользуемые импорты `inArray`, `isFilled`, `propsValues`. | Импорты удалены. | ESLint (0 ошибок), `vue-tsc --noEmit` (0 ошибок) ✅. |
