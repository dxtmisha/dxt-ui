# Отчёт о визуальном и функциональном тестировании (Stage 4 Regression): `InputFileItem` (`D1InputFileItem`)

## 1. Executive Summary

- **Целевой компонент:** `D1InputFileItem` ([D1InputFileItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputFileItem/D1InputFileItem.vue)) ← `InputFileItem` ([InputFileItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileItem/InputFileItem.ts), [InputFileItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileItem/InputFileItemDesign.tsx), [InputFileItemFile.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileItem/InputFileItemFile.ts), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileItem/style.scss))
- **URL стенда:** `http://127.0.0.1:4175/component-input-file-item` ([DemoInputFileItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoInputFileItemPage.vue)) — `40` экземпляров `D1InputFileItem`.
- **Дата и время прогона:** `2026-12-26T03:25:29+07:00` (`macOS`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + `axe-core` + контраст WCAG 1.4.3 + rAF + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Скрипт Playwright:** `/Users/tung/.gemini/antigravity/brain/c928edb3-43ca-413d-80be-23c083452919/scratch/pw_InputFileItem.mjs`
- **Покрытие и итог Stage 4 Regression:** **23 кейса выполнены** (**`22 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Code Review Re-Check:** повторно проверены все изменённые файлы (`InputFileItem.ts`, `InputFileItemDesign.tsx`, `InputFileItemFile.ts`, `style.scss`, `properties.json`); Vitest: **`13` файлов, `163` теста прошло, `0` предупреждений**; отчёты `code_review_*.md` обновлены (**Grade A**, `0` открытых P0–P2).
  - **Все 4 ранее выявленных дефекта (`FAIL-1`..`FAIL-4`) подтверждены как исправленные** во всех 3 браузерах (`Chrome`, `Firefox`, `WebKit`) и визуально на скриншотах.
  - **Единственное предупреждение (`1 ⚠️`, `TC-A11Y-001`):** предсуществующие замечания обёртки демо-страницы (`document-title` в `packages/demo/index.html` и `heading-order` для `h3` внутри `D1Page`/`D1Section`); внутри самого `D1InputFileItem` **`0` нарушений `axe-core`** в Light и Dark темах.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 40 `D1InputFileItem` отрендерены без переполнения (`docScrollWidth=1440`, `docOverflow: false`, `overflowingItems: []`) во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все поверхности, границы, подписи, статусы и кнопки читаемы во всех 3 движках; `docOverflow: false`, `overflowingItems: []`. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Миниатюра, текст, подпись и кнопки действий корректно зеркально выровнены без наложений и переполнения во всех 3 движках. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Режимы `list`, `compact`, `tile` и статусы (Chrome / Firefox / WebKit) | ✅ | **Регресс `FAIL-3` пройден:** `compact` + `status="uploading"` (`archive.zip`) рендерит круговой индикатор прогресса (`24×24px`, `hasProgress: true` во всех 3 движках, визуально подтверждён синий спиннер). `list` корректно отображает `idle`, `uploading` (determinate/indeterminate/`loading: true`), `loading: { visible: false }` (остаётся `idle`, `500 kB`), `uploaded` и `error`. | `![TC-VIS-004 Appearances](./screenshots/TC-VIS-004-chrome-appearances-closeup.png)` |
| `TC-VIS-005` | Наложение действий в `tile` (`hover`/`:focus-within`) и fallback иконки без миниатюры (Chrome / Firefox / WebKit) | ✅ | `hover` и `:focus-within` переводят `.d1-inputFileItem__actions` из `opacity: 0; pointer-events: none` в `opacity: 1; pointer-events: auto`. **Регресс `FAIL-4` пройден:** 4-я плитка `broken.png` (без `src`/`file`/`thumbnail`) отображает fallback-иконку документа `PNG` (`112×112px`, `hasIcon: true` во всех 3 движках). | `![TC-VIS-005 Tile Hover](./screenshots/TC-VIS-005-chrome-tile-hover-closeup.png)` |
| `TC-VIS-006` | Состояния `selected`, `focus`, `disabled`, `palette` и `D1Skeleton` (Chrome) | ✅ | Все модификаторы визуально различимы; палитры `blue`, `emerald`, `red`, `amber` применяются корректно; `D1Skeleton` скрывает содержимое. | `![TC-VIS-006 States & Palettes](./screenshots/TC-VIS-006-chrome-states-palettes-closeup.png)` |
| `TC-VIS-007` | Кастомные тексты/иконки, `image` override, диалоги `Crop` и `Confirm Delete` (Chrome) | ✅ | Кастомные тексты и иконки отображаются; `crop="false"` скрывает кнопку кадрирования (`noCropBtnCount: 0`); `image` перекрывает иконку; оба диалога корректно открываются и отрисовываются. | `![TC-VIS-007 Crop](./screenshots/TC-VIS-007-chrome-crop-dialog.png)` `![TC-VIS-008 Delete](./screenshots/TC-VIS-008-chrome-delete-dialog.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Немедленное удаление (`confirmDelete: false`) и `retry` во всех режимах (Chrome / Firefox / WebKit) | ✅ | `retry #1: corrupted.zip`, `delete #2: corrupted.zip`, `retry #3: failed-compact.csv`, `delete #4: photo-1.svg` во всех 3 браузерах. | — |
| `TC-INT-002` | Диалог подтверждения удаления (`confirmDelete: true`, Chrome / Firefox / WebKit) | ✅ | `role="dialog"`, `aria-labelledby="ui-10210"` (`"Delete"`), `Escape` закрывает (`confirmDialogAfterEscape: 0`), возвращает фокус (`focusRestoredAfterEscape: true`), не вызывает `delete` (`confirmCancelNoEmit: true`); `OK` вызывает `delete #5: confirm-delete-me.pdf` и закрывает диалог. | `![TC-VIS-008 Delete](./screenshots/TC-VIS-008-chrome-delete-dialog.png)` |
| `TC-INT-003` | Диалог кадрирования (`crop: true`), внешний `crop` и сохранение (Chrome / Firefox / WebKit) | ✅ | `Update External Crop` синхронизируется с `getCrop()` (`crop=[20,20,20,20]`); `OK` в диалоге вызывает `crop #6: [20,20,20,20]` и закрывает диалог во всех 3 движках. | `![TC-VIS-007 Crop](./screenshots/TC-VIS-007-chrome-crop-dialog.png)` |
| `TC-INT-004` | Динамические переключатели `disabled`, `readonly`, `selected`, `status` (Chrome / Firefox / WebKit) | ✅ | `disabled` → `aria-disabled="true"` и `button.disabled=true`; `readonly` → `actions` count `0`; `selected` → `--selected`; цикл статусов корректно переключает `aria-busy`, прогресс, иконки и `buttonRetry`. | — |
| `TC-INT-005` | Expose API (`getFile`, `getStatus`, `getCrop`, `delete`, `retry`, Chrome / Firefox / WebKit) | ✅ | `file=invoice-2026.pdf, status=error, crop=[20,20,20,20]`; `delete #7: invoice-2026.pdf`; `retry #8: invoice-2026.pdf`. | — |
| `TC-INT-006` | Сэмплирование `rAF` для `tile` hover (Chrome) | ✅ | Стабильная геометрия (`rafSampleCount: 14`, `transitionDuration: 0s`) и конечное состояние `opacity: 1; pointer-events: auto` без `NaN` и залипших состояний. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Пустой `value`, `size: 0`, длинное неразрывное имя, Unicode/эмодзи, RTL, узкий `260px` (Chrome / Firefox / WebKit) | ✅ | **Регресс `FAIL-1` пройден:** пустой `value` рендерится без падений, `size: 0` → `0 byte`, Unicode/эмодзи и RTL отображаются корректно. `ifi-long-unbroken` (`overflow-wrap: anywhere`) и `ifi-narrow` (`218px` внутренняя ширина: `thumbW=48px`, `thumbH=48px`, `flex-shrink: 0`) не имеют переполнения (`rootScrollW === rootClientW`) и наложений (`textOverlapsActions: false`) во всех 3 браузерах. | `![TC-BND-001 Narrow](./screenshots/TC-BND-001-chrome-narrow-closeup.png)` |
| `TC-BND-002` | XSS-экранирование имени файла (Chrome / Firefox / WebKit) | ✅ | `window.__ifiXss === undefined`, `injectedImgCount: 0`, строка отображена буквально (`<img src=x onerror=window.__ifiXss=1>.pdf`). | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount, Chrome / Firefox / WebKit) | ✅ | `unmountedCount: 0`, `remountedCount: 1`, `0` ошибок консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | **Регресс `FAIL-1` пройден:** `docOverflow: false`, `overflowingItems: []` на всех 5 разрешениях во всех 3 браузерах; на `375×812` миниатюра `48×48px`, `textOverlapsActions: false`. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome / Firefox / WebKit) | ✅ | **Регресс `FAIL-1` пройден:** `docScrollWidth=320`, `docOverflow: false`, `overflowingItems: []` во всех 3 браузерах; на всех обычных строках (`288px` ширина) `thumbW=48px`, `bodyW=116px`, `actionsW=68px`, `textOverlapsActions: false`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `D1InputFileItem`** в Light и Dark. Замечания уровня обёртки демо-страницы: `document-title` (`packages/demo/index.html`) и `heading-order` (`h3` `#ui-10007` внутри `D1Page`/`D1Section`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | **Регресс `FAIL-2` пройден:** все 12 проверенных элементов в Light (`min: 5.91:1` на `uploaded caption`, `rgba(22, 101, 52, 0.92)` на белом; `idle label: 11.68:1`, `error caption: 7.15:1`) и в Dark (`min: 6.00:1` на `selected caption`; `uploaded caption: 10.44:1`, `error caption: 8.78:1`, `idle label: 9.46:1`) проходят порог `≥ 4.5:1`. | — |
| `TC-A11Y-003` | ARIA, клавиатурный `:focus-visible` и размер целей (WCAG 2.4.7 / 2.5.8, Chrome) | ✅ | Все `79` кнопок — `≥ 24×24px` (`tooSmall: []`), `missingLabel: []`, `aria-busy` и `aria-disabled` корректны, `:focus-visible` (`4px solid rgba(30, 64, 175, 0.72)`), `Escape` возвращает фокус на триггер. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | **Регресс `FAIL-1` пройден:** `prefers-reduced-motion: reduce` (`itemTransition: 0s`, `tileActionsTransition: 0s`); `forced-colors: active` (контрастное кольцо фокуса и границы); WCAG 1.4.12 (`640px`): `docScrollWidth=640`, `docOverflow: false`, `overflowingItems: []`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests во всех 3 движках (`Chrome 159.0.8154.113`, `Firefox 162.0.1`, `WebKit 27.2`). | — |

---

## 3. Engineering & UX Audit

- **Подтверждённая стабильность кросс-браузерно:** все визуальные, интерактивные, граничные, адаптивные и runtime-проверки проходят без ошибок в Chrome 159, Firefox 162 и WebKit 27.2 (`22 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`).
- **Доступность:** `0` нарушений `axe-core` внутри `.d1-inputFileItem` в обеих темах; контрастность всех 12 текстовых состояний в Light (`5.91:1`–`11.68:1`) и Dark (`6.00:1`–`10.44:1`) превышает WCAG 1.4.3 `4.5:1`; все `79` интерактивных кнопок соответствуют WCAG 2.5.8 (`≥ 24×24px`) и имеют доступные имена.
- **UX-рекомендация для сверх-узких контейнеров (`< 240px` внутренняя ширина):** на скриншоте `TC-BND-001-chrome-narrow-closeup.png` (`max-width: 260px` `DemoBox` с `40px` внутренних отступов → `218px` внутри) при `appearance="list"` для `.d1-inputFileItem__body` остаётся `38px` (`48px` миниатюра + `68px` кнопки + отступы), поэтому `wrapAnywhere` переносит подпись `File uploaded successfully` по 1–2 символа в строку (переполнения и наложений нет). На `320×568` (`288px` ширина строки) `bodyW=116px` и текст читается комфортно. Для контейнеров `< 260px` потребителям рекомендуется использовать `appearance="compact"` или `appearance="tile"`.
- **Неблокирующие наблюдения (P3, из code review):**
  - `InputFileItemDesign.tsx` / `types.ts`: слоты `default`, `thumbnail`, `actions` объявлены в `InputFileItemSlots`, но не рендерятся.
  - В `caption` для `uploaded`/`error` оба узла иконок (`cancel`, `check_circle`) присутствуют в DOM (`IconInclude`), неактивная скрывается визуально.
  - В режимах `compact` и `tile` статус передаётся только декоративной иконкой без текстовой подписи для скринридеров.

---

## 4. Active Failure & Regression Log

Активных сбоев (**`0 ❌`**) нет. Все ранее открытые дефекты подтверждены как закрытые в Stage 4 Regression:

- **`[FAIL-1]` `TC-BND-001`, `TC-RSP-001`, `TC-RSP-002`, `TC-A11Y-004` — ✅ Закрыто:** [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileItem/style.scss) (`flex-shrink: 0` для `&__thumbnail` и `@include ui.wrapAnywhere` для `&__label`/`&__caption`). Подтверждено `docOverflow: false` и `overflowingItems: []` на `1920`..`320px` (Chrome/Firefox/WebKit) и WCAG 1.4.12 (`640px`).
- **`[FAIL-2]` `TC-A11Y-002` — ✅ Закрыто:** [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputFileItem/properties.json) и [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputFileItem/styleToken.scss) (`color-opacity: "{sys.opacity.primary.high}"` на `~status.~uploaded.#caption`). Контраст в Light Mode вырос с `3.14:1` до **`5.91:1`** (Dark Mode: **`10.44:1`**).
- **`[FAIL-3]` `TC-VIS-004` — ✅ Закрыто:** [InputFileItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileItem/InputFileItemDesign.tsx) (`...this.renderProgress()` в `renderCompact()`). Подтверждено в Chrome/Firefox/WebKit (`24×24px` круговой прогресс) и визуально на `TC-VIS-004-chrome-appearances-closeup.png`.
- **`[FAIL-4]` `TC-VIS-005` — ✅ Закрыто:** [InputFileItemFile.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileItem/InputFileItemFile.ts) (fallback на `this.getIcon()` при отсутствии `src`/`file`/`thumbnail` у изображения). Подтверждено в Chrome/Firefox/WebKit (`112×112px` иконка документа `PNG`) и визуально на `TC-VIS-004-chrome-appearances-closeup.png`.
