# Отчёт о визуальном и функциональном тестировании: CalendarItem (Регресс)

## 1. Резюме (Executive Summary)

- **Тестируемый компонент:** `D1CalendarItem` (`@dxtmisha/constructor/CalendarItem`)
- **Исходные файлы:**
  - `packages/constructor/src/constructors/CalendarItem/` (`CalendarItem.ts`, `CalendarItemDesign.tsx`, `CalendarItemInclude.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`)
  - `packages/d1/src/components/Ui/CalendarItem/` (`D1CalendarItem.vue`, `props.ts`, `styleToken.scss`, `D1CalendarItem.stories.ts`, `D1CalendarItem.mdx`)
  - `packages/wiki/src/media/` (`props/wikiCalendarItem.ts`, `mdx/CalendarItem/*`, `descriptions/wikiDescriptionsCalendarItem.ts`)
- **Демо-страница:** `http://127.0.0.1:5175/component-calendar-item` (`packages/demo/src/pages/components/DemoCalendarItemPage.vue`)
- **Дата и время регресс-прогона:** 2026-12-27T05:11:27Z (12:11+07:00) — усиленное демо (`44` экземпляра, включая перенос через неделю `10 → 11` без скругления, однодневный диапазон, `skeleton`, все палитры; `overflow375: false`, `overflow320: false`, `darkOverflowX: false`, `0` ошибок в Chromium / Firefox / Safari)
- **ОС:** macOS (workspace `/Users/tung/Documents/GitHub/dxt-ui`)
- **Матрица браузеров и устройств:**
  - **Chromium (Blink):** `Chrome/159.0.8154.113` — полная матрица (`1440×900` LTR / RTL / `.d1-dark`, `375×812` DPR 2, `320×568` DPR 2).
  - **Firefox (Gecko):** `firefox/162.0.1` — визуальный и DOM-прогон (`1440×900`).
  - **Safari (WebKit):** `Safari 27.2` (`safaridriver`) — DOM-проверки геометрии, коннекторов и ARIA (`1440×900`; PNG-снимок WebDriver ранее возвращал пустой кадр при перекрытом окне).
  - **iOS Simulator:** ⏭️ Недоступен (`xcrun simctl` не установлен).
- **Автоматизированные проверки:**
  - Code Review (регресс): **A (99 / 100)** — [code_review_CalendarItem_entity.md](./code_review_CalendarItem_entity.md) (`0` `P0`, `0` `P1`, `0` `P2`, `0` открытых `P3`).
  - Vitest (`packages/constructor`): **5/5 файлов, 5/5 тестов пройдено** (`unit`, `integration`, `ssr`, `design`, `include`).
  - Storybook `play`-тесты (`packages/storybook`): **8/8 тестов пройдено** (`D1CalendarItem.stories.ts`).
  - ESLint (`src/constructors/CalendarItem`): `0` ошибок, `0` предупреждений; `vue-tsc --noEmit`: `0` ошибок; сборки `packages/constructor` и `packages/d1`: exit `0`.
- **Покрытие кейсов (`test-cases.md`):** `10/10` сценариев пройдены в реальном браузере (`✅`), `0` провалов (`❌`), `0` ошибок консоли, `0` `pageerror`, `0` проваленных сетевых запросов (`failedRequests: []`).

## 2. Матрица результатов

### VIS — Визуальное отображение и дизайн-токены

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Рендеринг матрицы состояний дня (Chromium 1440×900) | ✅ | `count: 25`, `docOverflowX: false`, размер кнопки `36x36`, `hidden` имеет `opacity: "0"`. Контраст `today + selected`: `rgba(248, 250, 252, 0.92)` на `rgba(30, 64, 175, 0.92)` (`todaySelectedContrastOk: true`). | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Firefox 162.0.1, 1440×900) | ✅ | `count: 25`, `docOverflowX: false`, `rangeStartInset/rangeEndInset/hoverStartInset/hoverEndInset: "6px"`, `0` ошибок консоли. | `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png)` |
| `TC-VIS-001` | Кроссбраузерный базовый рендер (Safari 27.2, 1440×900) | ✅ | DOM-проверки пройдены: `count: 25`, `docOverflowX: false`, `rangeStartInset: "6px"`, `hoverStartInset: "6px"`, `hoverEndInset: "6px"`, `hiddenAria: "true"`, `todayAriaCurrent: "date"`, `0` ошибок. | — |
| `TC-VIS-002` | Соединители диапазона и предпросмотра (LTR / RTL, Chromium 1440×900) | ✅ | LTR и RTL (`dir="rtl"`): `rangeStartInset/rangeEndInset/hoverStartInset/hoverEndInset: "6px"`, `hoverStartBorderLeft: "dashed"`, `hoverEndBorderRight: "dashed"`, `afterBoxSizing: "border-box"`. Вырезов на кругах `11`/`15` и разреза цифр `18`/`22` нет. | `![TC-VIS-002 RTL](./screenshots/TC-VIS-002-chromium-rtl-1440x900.png)` |
| `TC-VIS-003` | Палитры, слот `extra` и тёмная тема `.d1-dark` (Chromium 1440×900) | ✅ | Палитры `blue`, `green`, `rose` и точка в слоте `extra` (`extraDotRendered: true`) отображаются чисто. В `.d1-dark`: `bodyBg: rgb(30, 41, 59)`, `today + selected`: `rgba(2, 6, 23, 0.92)` на `rgba(191, 219, 254, 0.92)`. | `![TC-VIS-003 Dark](./screenshots/TC-VIS-003-chromium-dark-1440x900.png)` |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Выбор дня и лог событий (Chromium) | ✅ | Клики по `15` и `14` записали `select: 2026-05-15` (`after15: true`) и `select: 2026-05-14` (`after14: true`). | — |
| `TC-INT-002` | Блокировки `disabled` и `readonly` (Chromium) | ✅ | `Toggle Disabled`: `buttonDisabled: true`, `disabledBlockedSelect: true`. `Toggle Readonly`: `readonlyBlockedSelect: true`. | — |
| `TC-INT-003` | Экспортируемый метод `focus()` (Chromium) | ✅ | Нажатие `Expose focus()` перевело фокус на `BUTTON[data-value="2026-05-14"]` и записало `expose.focus: called`. | — |

### BND — Граничные условия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Скелетон и размонтирование `v-if` (Chromium) | ✅ | `Toggle Skeleton`: `hasSkeleton: true`. `Toggle Mount`: `unmountedCount: 1` → повторное включение `remountedCount: 2` без ошибок. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Мобильные viewport `375×812` и `320×568` (Chromium, DPR 2) | ✅ | `overflow375: false`, `overflow320: false`, ячейки не обрезаются. | `![TC-RSP-001 Chromium](./screenshots/TC-RSP-001-chromium-375x812.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | ARIA-семантика `gridcell` и WCAG 2.5.8 (Chromium, Safari) | ✅ | `allGridcells: true`, `selectedAria: "true"`, `disabledAria: "true"`, `hiddenAria: "true"`, `todayAriaCurrent: "date"`, `smallTargets: 0` (все кнопки `36×36 ≥ 24×24`), `duplicateIds: []`. | — |

### LOG — Ошибки и рантайм

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Чистая консоль и сеть (Chromium, Firefox, Safari) | ✅ | `0` `console.error`, `0` `pageerror`, `failedRequests: []` во всех 3 браузерах. | — |

## 3. Инженерный и UX-аудит

1. **Регресс-проверка `style.scss` пройдена полностью**:
   - Исправленный единый отступ `calc(50% - #{ui.v('??daySize')} / 2)` с `box-sizing: border-box` на `::after` и торцевым пунктиром `border-inline-start/end` подтверждён в Chromium, Firefox и Safari (`6px` на всех 4 концах в LTR и RTL).
   - Устранены оба визуальных дефекта: разрез цифр `18`/`22` пунктирной капсулой и выемки/шов на крайних `selected`-кругах `11`/`15`.
2. **Контраст и тёмная тема**:
   - И в светлой, и в тёмной (`.d1-dark`) темах состояние `today + selected` сохраняет высокий контраст.
3. **Ограничение среды**:
   - iOS Simulator недоступен (`xcrun simctl` не установлен), поэтому проверка Mobile Safari на iOS Simulator не выполнялась.

## 4. Журнал дефектов и исправлений

| ID / Источник | Приоритет | Статус | Причина | Исправление | Повторная проверка |
| --- | --- | --- | --- | --- | --- |
| `D1CalendarItem/properties.json` | P1 | ✅ Исправлено | При сочетании `today` и `selected` правило `~today` перебивало цвет текста. | Вложенное правило `"&.??--selected"` внутри `"~today"`. | Chromium (light + `.d1-dark`): высокий контраст подтверждён ✅. |
| `D1CalendarItem.vue` | P2 | ✅ Исправлено | Отсутствовала привязка `ripple: D1Ripple` и оставался неиспользуемый импорт `isFilled`. | Подключён `D1Ripple`, удалён `isFilled`. | ESLint (0 ошибок), `vue-tsc` (0 ошибок), Storybook 8/8 ✅. |
| `CalendarItem/style.scss` | P1 | ✅ Исправлено | `rangeStart`/`rangeEnd` и `hoverStart`/`hoverEnd` использовали `left/right: 50%` с `border-radius: dayRadius` — у `hover` капсула резала цифры, а у `selected`-диапазона были вырезы и стык по центру кругов. | Единый отступ `calc(50% - #{ui.v('??daySize')} / 2)`, `box-sizing: border-box` на `::after`, пунктир `border-inline-start/end` для невыбранных `hover`-концов. | Регресс-прогон 2026-12-27: Vitest 5/5, Storybook 8/8, Chromium (LTR/RTL/dark/mobile) + Firefox 162 + Safari 27.2 (`6px`, 0 ошибок) ✅. |
