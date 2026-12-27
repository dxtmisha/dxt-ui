# Отчёт о визуальном и функциональном тестировании: InputDate

## 1. Резюме (Executive Summary)

- **Тестируемый компонент:** `D1InputDate` (`@dxtmisha/constructor/InputDate`)
- **Исходные файлы:**
  - `packages/constructor/src/constructors/InputDate/` (`InputDateDisplay.ts`, `InputDate.ts`, `InputDateDesign.tsx`, `InputDateInclude.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
  - `packages/d1/src/components/Ui/InputDate/` (`D1InputDate.vue`, `props.ts`, `styleToken.scss`, `D1InputDate.stories.ts`, `D1InputDate.mdx`)
  - `packages/wiki/src/media/` (`props/wikiInputDate.ts`, `mdx/InputDate/*`, `descriptions/wikiDescriptionsInputDate.ts`)
- **Демо-страница:** `http://127.0.0.1:5175/component-input-date` (`packages/demo/src/pages/components/DemoInputDatePage.vue`)
- **Дата и время запуска:** 2026-12-27T05:11:27Z (усиленное демо: `10` экземпляров — single/range, `D1Form` + `FormData` + `Reset`, `min`/`max` + `disabledDates` + `helperMessage`, кастомный `rangeSeparator`, `disabled`/`readonly`, RTL `ar-SA`, узкий контейнер `240px`; `docOverflowX: false`, `darkOverflowX: false`, `overflow375: false`, `overflow320: false`, `0` ошибок в Chromium / Firefox / Safari)
- **ОС:** macOS (workspace `/Users/tung/Documents/GitHub/dxt-ui`)
- **Матрица браузеров и устройств:**
  - **Chromium (Blink):** `Chrome/159.0.8154.113` (1440×900 и мобильный 375×812).
  - **Firefox (Gecko):** `firefox/162.0.1` (1440×900).
  - **Safari (WebKit):** `Safari 27.2` (1440×900; DOM-проверки пройдены, захват PNG в `safaridriver` вернул пустой/чёрный кадр).
  - **iOS Simulator:** ⏭️ Недоступен (`xcrun simctl` не установлен).
- **Автоматизированные проверки:**
  - Code Review: **A (99 → 100 / 100)** — [code_review_InputDate_entity.md](./code_review_InputDate_entity.md) (исправлено 1 `P2`: `mergeProps` в `InputDateInclude.ts`).
  - Vitest (`packages/constructor`): **6/6 файлов**. В составе общего прогона семейства (8 конструкторов): **57/57 файлов, 82/82 тестов пройдено**.
  - Storybook `play`-тесты (`packages/storybook`): **5/5 тестов пройдено**.
  - Сборки и проверки: `packages/wiki`, `packages/constructor`, `packages/d1`, `vue-tsc --noEmit` и ESLint — exit `0`.
- **Ошибки консоли / рантайма:** `0` (`chromium: []`, `firefox: []`, `safari: []`).

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Поля single/range и всплывающее окно `Window` (Chromium 1440×900) | ✅ | Отрендерено `4` экземпляра, `docOverflowX: false`, чёткие поля `D1Field`, иконка календаря `calendar_today`, кнопка очистки и открытый popup-диалог без обрезаний. | `![TC-INT-001 Chromium](./screenshots/TC-INT-001-chromium-popup.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Firefox 162.0.1, 1440×900) | ✅ | Отрендерено `4` экземпляра, `docOverflowX: false`, 0 ошибок консоли. | `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Safari 27.2, 1440×900) | ⚠️ | DOM-проверка пройдена (`count: 4`, `docOverflowX: false`, 0 ошибок консоли), но PNG-снимок WebDriver зафиксирован чёрным/пустым кадром. | `![TC-VIS-001 Safari](./screenshots/TC-VIS-001-safari-1440x900.png)` |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Открытие popup, выбор даты, `confirm` и автозакрытие | ✅ | В Chromium подтверждено открытие окна (`popupOpen: true`); выбор, `confirm` и автозакрытие дополнительно покрыты Vitest и Storybook `play` (5/5). | `![TC-INT-001 Chromium](./screenshots/TC-INT-001-chromium-popup.png)` |
| `TC-INT-002` | Закрытие по `Escape` и отмена `cancel` | ✅ | Покрыто Vitest и Storybook `play`-тестами (5/5 пройдено). | — |
| `TC-INT-003` | Интеграция с `D1Form` и `FormData` | ✅ | В Chromium подтверждено скрытое поле диапазона `hiddenRange: "2026-05-10,2026-05-16"` и попадание в `FormData` (`formHasStayRange: true`). | — |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Очистка (`clear()`), `disabled` и `readonly` | ✅ | Покрыто Vitest и Storybook `play`-тестами (5/5 пройдено). | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Мобильный viewport 375×812 (Chromium) | ✅ | `mobileOverflowX: false`. | `![TC-RSP-001 Chromium](./screenshots/TC-RSP-001-chromium-375x812.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-haspopup="dialog"`, `id`/`label`, фокус | ✅ | Подтверждено в Vitest, Storybook `play` (5/5) и код-ревью. | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Чистая консоль | ✅ | `0` `console.error` и `0` `pageerror` во всех 3 браузерах (Chromium, Firefox, Safari). | — |

## 3. Инженерный и UX-аудит

1. **Исправлено слияние слушателей в `InputDateInclude.ts`**: заменён ручной spread на `mergeProps` (`P2`, оценка повышена `99 → 100 / 100`).
2. **Подключены дочерние компоненты и иконка D1**: `datePicker: D1DatePicker`, `field: D1Field`, `window: D1Window`; иконка по умолчанию `iconCalendar: 'calendar_today'` в `props.ts`.
3. **Косметические предупреждения Storybook**: `[WikiStorybook] ... not found` для унаследованных пропсов; все 5/5 `play`-тестов проходят.
4. **Ограничение Safari WebDriver / iOS Simulator**:
   - В Safari 27.2 DOM-проверки пройдены без ошибок, PNG-снимок WebDriver оказался пустым/чёрным.
   - iOS Simulator недоступен (`xcrun simctl` не установлен).

## 4. Журнал дефектов и исправлений

| ID / Источник | Приоритет | Статус | Причина | Исправление | Повторная проверка |
| --- | --- | --- | --- | --- | --- |
| `InputDateInclude.ts` (Code Review) | P2 | ✅ Исправлено | Ручное слияние пропсов могло перезаписать слушатели событий. | Использован `mergeProps`. | Vitest 6/6, ESLint (0 ошибок), `packages/d1` build (exit 0), Chromium `FormData` ✅. |
