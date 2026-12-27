# Отчёт о визуальном и функциональном тестировании: DatePicker

## 1. Резюме (Executive Summary)

- **Тестируемый компонент:** `D1DatePicker` (`@dxtmisha/constructor/DatePicker`)
- **Исходные файлы:**
  - `packages/constructor/src/constructors/DatePicker/` (`DatePickerState.ts`, `DatePickerDisplay.ts`, `DatePicker.ts`, `DatePickerDesign.tsx`, `DatePickerInclude.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
  - `packages/d1/src/components/Ui/DatePicker/` (`D1DatePicker.vue`, `props.ts`, `styleToken.scss`, `D1DatePicker.stories.ts`, `D1DatePicker.mdx`)
  - `packages/wiki/src/media/` (`props/wikiDatePicker.ts`, `mdx/DatePicker/*`, `descriptions/wikiDescriptionsDatePicker.ts`)
- **Демо-страница:** `http://127.0.0.1:5175/component-date-picker` (`packages/demo/src/pages/components/DemoDatePickerPage.vue`)
- **Дата и время запуска:** 2026-12-27T05:11:27Z (усиленное демо: `5` экземпляров — controlled draft/confirm, ручной ввод `inputMode` с границами, `autoConfirm` + `showActions=false` + `emerald`, кастомные слоты `#header`/`#footer`/`#dayExtra` + `rose`, RTL `ar-SA`, `nestedActions: 0`, `compMod.modeToggle`; `docOverflowX: false`, `darkOverflowX: false`, `overflow375: false`, `overflow320: false`, `0` ошибок в Chromium / Firefox / Safari)
- **ОС:** macOS (workspace `/Users/tung/Documents/GitHub/dxt-ui`)
- **Матрица браузеров и устройств:**
  - **Chromium (Blink):** `Chrome/159.0.8154.113` (1440×900 и мобильный 375×812).
  - **Firefox (Gecko):** `firefox/162.0.1` (1440×900).
  - **Safari (WebKit):** `Safari 27.2` (1440×900; DOM-проверки пройдены, захват PNG в `safaridriver` вернул пустой/чёрный кадр).
  - **iOS Simulator:** ⏭️ Недоступен (`xcrun simctl` не установлен).
- **Автоматизированные проверки:**
  - Code Review: **A (96 → 100 / 100)** — [code_review_DatePicker_entity.md](./code_review_DatePicker_entity.md) (исправлены 1 неповеденческий `P1` — двойной emit `onCalendarSelect` в `DatePickerDesign.tsx`, и 2 `P2` — `isString` в `DatePickerState.ts`, `mergeProps` в `DatePickerInclude.ts`).
  - Vitest (`packages/constructor`): **7/7 файлов** (включая регрессионный тест в `DatePicker.test.ts`: `selectCount === 1`, `confirmCount === 1` при `autoConfirm: true`). В составе общего прогона семейства (8 конструкторов): **57/57 файлов, 82/82 тестов пройдено**.
  - Storybook `play`-тесты (`packages/storybook`): **6/6 тестов пройдено**.
  - Сборки и проверки: `packages/wiki`, `packages/constructor`, `packages/d1`, `vue-tsc --noEmit` и ESLint — exit `0`.
- **Ошибки консоли / рантайма:** `0` (`chromium: []`, `firefox: []`, `safari: []`).

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Рендеринг панели с заголовком, календарём и действиями (Chromium 1440×900) | ✅ | Отрендерено `2` экземпляра, `docOverflowX: false`, чёткая типографика, скругления и контраст. Одинарная линия-разделитель над блоком действий (`actionsCount: 2`, `nestedActionsCount: 0`, `borderTopWidth: "1px"`, `paddingTop: "12px"`, `width: 328/360`). | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Firefox 162.0.1, 1440×900) | ✅ | Отрендерено `2` экземпляра, `docOverflowX: false`, визуально совпадает с Chromium, 0 ошибок консоли. | `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Safari 27.2, 1440×900) | ⚠️ | DOM-проверка пройдена (`count: 2`, `docOverflowX: false`, 0 ошибок консоли), но PNG-снимок WebDriver зафиксирован чёрным/пустым кадром. | `![TC-VIS-001 Safari](./screenshots/TC-VIS-001-safari-1440x900.png)` |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Черновик `draftValue` и подтверждение `confirm` | ✅ | Подтверждено в Chromium: до нажатия `OK` `committedStill14: true`, `draftIs18: true`; после `OK` `confirmHits: 1` (регрессия двойного emit полностью устранена). | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-INT-002` | Отмена `cancel` возвращает подтверждённое значение | ✅ | Покрыто Vitest (7/7) и Storybook `play`-тестами (6/6 пройдено). | — |
| `TC-INT-003` | Ручной ввод (`inputMode`) и валидация `min`/`max` | ✅ | В Chromium подтверждено наличие полей ввода (`hasInputs: true`); валидация границ `min`/`max` покрыта Vitest и Storybook `play` (6/6). | `![TC-INT-003 Chromium](./screenshots/TC-INT-003-chromium-input-mode.png)` |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | `autoConfirm`, скрытые `header`/`actions`, `disabled`/`readonly` | ✅ | Покрыто Vitest (включая регрессионный тест `autoConfirm: true` → `selectCount === 1`, `confirmCount === 1`) и Storybook `play` (6/6). | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Мобильный viewport 375×812 (Chromium) | ✅ | `mobileOverflowX: false`. | `![TC-RSP-001 Chromium](./screenshots/TC-RSP-001-chromium-375x812.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-label`, `aria-pressed` и доступные подписи полей ввода | ✅ | Подтверждено в Vitest, Storybook `play` (6/6) и код-ревью. | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Чистая консоль | ✅ | `0` `console.error` и `0` `pageerror` во всех 3 браузерах (Chromium, Firefox, Safari). | — |

## 3. Инженерный и UX-аудит

1. **Устранён баг двойного emit (`P1`) в `DatePickerDesign.tsx`**:
   - Ранее обработчик `onUpdate:modelValue` вызывал `state.onCalendarSelect`, из-за чего при клике по дню (когда дочерний календарь эмитит и `update:modelValue`, и `select`) события `select`, `input` и `confirm` срабатывали дважды.
   - Теперь `onUpdate:modelValue` обновляет только `state.draftValue.value`. Подтверждено unit-тестом (`DatePicker.test.ts`) и живым браузером (`confirmHits: 1`).
2. **Применены `P2` исправления и D1-проводка**: `isString` в `DatePickerState.ts`, `mergeProps` в `DatePickerInclude.ts`; подключены `actions: D1Actions`, `bars: D1Bars`, `button: D1Button`, `calendarMultiple: D1CalendarMultiple`, `calendarSelect: D1CalendarSelect`, `input: D1Input`, `motionAxis: D1MotionAxis`; иконки по умолчанию `iconEdit: 'edit'`, `iconCalendar: 'calendar_today'`.
3. **Устранён дублирующийся разделитель на `#actions` (`DatePickerDesign.tsx:259-261`)**: при наличии `actionNodes` из `ActionsInclude` результат возвращается напрямую без лишней обёртки `<div class="d1-datePicker__actions">`, так как `ActionsInclude` сам навешивает этот класс. Добавлена проверка в `DatePicker.test.ts` (`nestedActionsCount === 0`, `actionsCount === 1`). Подтверждено визуально в Chromium 159 и Firefox 162.
4. **Косметические предупреждения Storybook**: `[WikiStorybook] ... not found` для унаследованных пропсов; все 6/6 `play`-тестов проходят.
5. **Ограничение Safari WebDriver / iOS Simulator**:
   - В Safari 27.2 DOM-проверки пройдены без ошибок, PNG-снимок WebDriver оказался пустым/чёрным.
   - iOS Simulator недоступен (`xcrun simctl` не установлен).

## 4. Журнал дефектов и исправлений

| ID / Источник | Приоритет | Статус | Причина | Исправление | Повторная проверка |
| --- | --- | --- | --- | --- | --- |
| `DatePickerDesign.tsx` (Code Review) | P1 | ✅ Исправлено | `onUpdate:modelValue` вызывал `state.onCalendarSelect`, дублируя `select`/`input`/`confirm`. | `onUpdate:modelValue` теперь обновляет только `state.draftValue.value`; добавлен регрессионный тест в `DatePicker.test.ts`. | Vitest 7/7 (`selectCount === 1`, `confirmCount === 1`), Chromium 159 (`confirmHits: 1`) ✅. |
| `DatePickerState.ts`, `DatePickerInclude.ts` (Code Review) | P2 | ✅ Исправлено | Прямой `typeof` и ручное слияние пропсов. | Заменено на `isString` и `mergeProps`. | ESLint (0 ошибок), `packages/d1` build (exit 0) ✅. |
| `DatePickerDesign.tsx:259-261` (Визуальный аудит) | P3 | ✅ Исправлено | Двойной класс `.d1-datePicker__actions` на обёртке `div` и самом `D1Actions` даёт двойной `border-top`/`padding-top`. | При `actionNodes.length > 0` возвращается `actionNodes` напрямую (обёртка сохранена для слота `footer` и fallback-кнопок); добавлена проверка в `DatePicker.test.ts`. | Vitest 57/57 (82/82), ESLint 0 ошибок, `constructor`/`d1` build exit 0, Storybook 6/6 ✅, Chromium 159 и Firefox 162 (`actionsCount: 2`, `nestedActionsCount: 0`, 0 ошибок) ✅, скриншоты проверены. |
