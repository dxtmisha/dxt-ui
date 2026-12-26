# Отчёт о визуальном и функциональном тестировании: `MenuLanguage` (`D1MenuLanguage`)

## 1. Executive Summary

- **Целевой компонент:** `D1MenuLanguage` ([D1MenuLanguage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/MenuLanguage/D1MenuLanguage.vue)) ← `MenuLanguage` ([MenuLanguage.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/MenuLanguage.ts), [MenuLanguageDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/MenuLanguageDesign.tsx)) ← `MenuCountry` ([MenuCountry.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuCountry/MenuCountry.ts))
- **URL стенда:** `http://127.0.0.1:4175/component-menu-language` ([DemoMenuLanguagePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoMenuLanguagePage.vue))
- **Дата и время прогона:** `2026-12-26T04:27:06+07:00` (`macOS`, Vite dev + HMR, Stage 4 Full Regression)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + `axe-core` WCAG 2.2 AA & `best-practice` + CDP IME + rAF motion + `forced-colors` + `prefers-reduced-motion` + 6 viewport)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Unit/SSR тесты (`src/constructors/MenuLanguage`):** **`6/6` файлов, `25/25` тестов, `0` предупреждений** (`npx vitest run src/constructors/MenuLanguage`).
- **Обновления демо-стенда ([DemoMenuLanguagePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoMenuLanguagePage.vue)) в этом регрессионном прогоне (проверено вживую через Vite HMR и `npx eslint --fix`):**
  - `Multiple (max: 3)`: переведено на `:is-selected-by-value="false"`, `menuAttrs.autoClose: false` и обработчик `@click-lite="onMultipleClickLite"` с ограничением `max: 3` (ранее `is-selected-by-value` перезаписывал массив `["en", "vi"]` скаляром `"ru"`).
  - `Custom Keys`: переведено с удалённых из DOM полей `nationalLanguage`/`standard` на валидные поля `description`/`value` (`selectedCustomKeys = 'en'`).
- **Итоговый баланс:** **29 кейсов выполнены** (**`27 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Все 4 предыдущих дефекта (`❌`) полностью закрыты и подтверждены в браузере:**
    1. `axe-core` `label` & `aria-input-field-name` (Light & Dark, закрытое и открытое меню) → **`0` WCAG 2.2 AA нарушений** внутри `D1MenuLanguage` (`searchAriaLabel: "Search"`, `listboxAriaLabel: "Language menu 1"`).
    2. Контрастность `D1ListItem` selected description в Dark mode → **`6.50:1`** (было `4.14:1` < `4.5:1`).
    3. `MenuCountryList.ts` (`flag.countryCode` + удаление `...flag` спреда) → **`0` утекших DOM-атрибутов** на `20/20` embedded и `50/79` popup элементов, RTL телефонные коды `+1`, `+33`, `+7`, `+84` строго `direction: ltr; unicode-bidi: isolate;`.
    4. `DemoMenuLanguagePage.vue` `Multiple (max: 3)` → меню остаётся открытым, добавляет `ru` (`["en","vi","ru"]`), отключает `ja` (`aria-disabled="true"`), при снятии `ru` возвращает `["en","vi"]` и разблокирует `ja`.
- **Примечания по оболочке демо-страницы (pre-existing wrapper notes):**
  - `packages/demo/index.html` вызывает Quirks Mode notice в Firefox и пустой `<title>` (`axe-core` `document-title`).
  - `D1Group` (`h4`) внутри `D1Page` (`h1`) вызывает `heading-order` на оболочке демо-страницы.
  - Телепортируемое окно меню (`document.body > .d1-window`) в `axe-core` `best-practice` (не WCAG 2.2 AA) даёт `region` (moderate, 2 узла: поиск + `role="listbox"` вне `<main>`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все `14` групп отрендерены чисто во всех 3 движках (`scrollWidth=1440 === innerWidth=1440`). | `![TC-VIS-001 Light](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Тёмная тема активна во всех 3 движках, текст на выбранном синем фоне `rgb(91, 155, 235)` стал глубоким тёмным `rgb(9, 18, 40)` (`6.50:1`). | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-phonecode-closeup.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) + `show-phone-code` | ✅ | Разметка зеркалирована во всех 3 движках; телефонные коды `+1`, `+33`, `+7`, `+84` имеют `direction: ltr; unicode-bidi: isolate;`. | `![TC-VIS-003 RTL Phone Code](./screenshots/TC-VIS-003-chrome-rtl-phonecode-closeup.png)` |
| `TC-VIS-004` | Открытое базовое меню (`Basic Usage`, Chrome) | ✅ | Отрендерены `79` языков, поле поиска с `aria-label="Search"`, `role="listbox"` с `aria-label="Language menu 1"`, флаги и выбранный `English`. | `![TC-VIS-004 Basic Open](./screenshots/TC-VIS-004-chrome-basic-open.png)` |
| `TC-VIS-005` | `embedded`, `staticMode` и `show-phone-code` (Chrome) | ✅ | Все 3 режима отрендерены чисто; `embedded`: `+1`, `+33`, `+7`, `+84`; popup: `+1`, `+33`, `+49`, `+81`, `+7`, `+84`. | `![TC-VIS-005 Phone Code](./screenshots/TC-VIS-005-chrome-phonecode-closeup.png)` |
| `TC-VIS-006` | Слоты (`#control`, `#title`, `#contextTop`, `#contextBottom`, `#footer`, Chrome) | ✅ | Все 5 слотов с scoped-привязками отображаются корректно внутри открытого окна. | `![TC-VIS-006 Slots](./screenshots/TC-VIS-006-chrome-slots-open.png)` |
| `TC-VIS-007` | Состояния `multiple checkbox` при `max: 3` (Chrome) | ✅ | Отмечены `English`, `Russian`, `Vietnamese` (`Multiple (3)`), а `French` и `Japanese` визуально заблокированы (`aria-disabled="true"`). | `![TC-VIS-007 Multiple](./screenshots/TC-VIS-007-chrome-states-multiple.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Базовый выбор языка в попап-меню (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках открыто `79` языков; выбор `Vietnamese` обновил `selected: vi` и текст триггера `Vietnamese`. | — |
| `TC-INT-002` | `Custom Language List` (`8` → `4` → `[]`, Chrome / Firefox / WebKit) | ✅ | Chrome: `8` → `4` → `79`; Firefox & WebKit: `list: []` → `79` элементов. | — |
| `TC-INT-003` | Локализация (`language`: `en` → `ru` → `vi` → `fr`, Chrome / Firefox / WebKit) | ✅ | Chrome/Firefox: `Vietnamese` → `вьетнамский` → `Tiếng Việt` → `vietnamien`; WebKit: `Вьетнамский` (различие капитализации ICU CLDR). | — |
| `TC-INT-004` | Режимы выбора (`Multiple max: 3`, `By Value`, `v-model:model-selected`, Chrome) | ✅ | `stillOpenAfterRu: true`, `selectedMultiple`: `["en","vi"]` → `["en","vi","ru"]`, `jaAriaDisabledAtMax: "true"`; снятие `ru` → `["en","vi"]`, `jaAriaDisabledAfterUntoggle: null`. `byValueAfter: "fr"`, `modelSelectedAfter: "vi"`. | `![TC-VIS-007 Multiple](./screenshots/TC-VIS-007-chrome-states-multiple.png)` |
| `TC-INT-005` | Программная мутация `v-model:selected` (Chrome) | ✅ | `Set vi` → `vi`, `Set ja` → `ja`, `Clear Selection` → `""` (`Controlled: None (empty)`). | — |
| `TC-INT-006` | Поиск (`filter-mode`, `highlight-length-start="2"`), очистка и CDP IME (Chrome) | ✅ | `"vi"` → `1` элемент с подсветкой `["Vi"]`; очистка + `"ja"` → `1` элемент; CDP IME `"にほん"` → `"日本語"` → `1` элемент (`Japanese日本語`), выбор → `selectedSearchMode: ja`. | — |
| `TC-INT-007` | Custom Keys (`description`/`value`), `No Search`, `Forced Lite`, `disable-focus-return` (Chrome) | ✅ | `customKeysCount: 4`, `customKeysVal: "en"`, `noSearchHasInput: false`, `forcedLiteCount: 8`, `focusReturnedWhenDisabled: false`. | — |
| `TC-INT-008` | Защищённые состояния (`disabled`, `ajax`, Chrome / Firefox / WebKit) | ✅ | `isDisabledAttr: true`, `disabledSelected: "fr"`; `ajax` загружает `4` элемента (`ajaxRequestCount: 1`) во всех 3 движках. | — |
| `TC-INT-009` | Scoped-привязки слотов (`previous`, `next`, `Done`, Chrome) | ✅ | `ja` → `fr` → `ja`; все 4 слота присутствуют; `Done` (`classesWindow.close`) закрыл окно (`closedByFooter: true`). | — |
| `TC-INT-010` | Expose API, события и rAF-анимация (Chrome) | ✅ | `windowOpen: "true"`, `exposeStatus`: `open=true, hasControl=true, hasMenuElement=true, values=["en"], names=["English"]`; `next()` → `fr`, `previous()` → `en`. rAF (23 кадра): `opacity: 0.37 -> 1`, `transform: scale(0.8658) -> none`; прерывание `toggle()` чисто завершилось. | — |

### BND — Граничные значения, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `''`, `'   '`, `undefined`, `['zz','xx','en','vi']`, `[]` (Chrome) | ✅ | Все граничные триггеры стабильны; `Empty List ([])` открывает полный список (`79` элементов). | — |
| `TC-BND-002` | XSS и Unicode/emoji (`<img src=x onerror=alert(1)>`, `Tiếng Việt / Кириллица / 🚀🔥✨`, Chrome) | ✅ | `xssAlert: false`, `hasLiteralXss: true`, `hasUnicode: true`, `brokenImgs: 0`. | `![TC-BND-004 Narrow](./screenshots/TC-BND-004-chrome-narrow.png)` |
| `TC-BND-003` | `inDom` и `v-if` unmount/remount (Chrome) | ✅ | `beforeUnmount: 1` → `afterUnmount: 0` → `afterRemount: 1`, `0` ошибок. | — |
| `TC-BND-004` | Узкий контейнер (`240px`, Chrome) | ✅ | `clientWidth: 238`, `scrollWidth: 238`, `overflows: false`. | `![TC-BND-004 Narrow](./screenshots/TC-BND-004-chrome-narrow.png)` |
| `TC-BND-005` | Утечка полей `GeoFlagNational` в HTML-атрибуты (Chrome) | ✅ | `embedded`: `20/20` проверено, **`leaked: []`**; `popup`: `50/79` проверено, **`leaked: []`**. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` (Chrome / Firefox / WebKit) | ✅ | `hasOverflow: false` на всех разрешениях во всех 3 движках (включая `320×568` WCAG 1.4.10 reflow). | `![TC-RSP-002 320x568](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light Theme (закрытое и открытое меню, Chrome) | ✅ | **`0` нарушений WCAG 2.2 AA** внутри `D1MenuLanguage` (закрытое и открытое). `searchAriaLabel: "Search"`, `listboxAriaLabel: "Language menu 1"`. *(Shell: `document-title`. Best-practice в открытом портале: `region` 2 узла).* | — |
| `TC-A11Y-002` | `axe-core` Dark Theme (закрытое и открытое меню, Chrome) | ✅ | **`0` нарушений WCAG 2.2 AA** внутри `D1MenuLanguage` (закрытое и открытое). *(Shell: `document-title`. Best-practice в открытом портале: `region` 2 узла).* | — |
| `TC-A11Y-003` | Клавиатурная навигация и `:focus-visible` (Chrome) | ⚠️ | `Tab` даёт `:focus-visible` (`4px solid rgba(30, 64, 175, 0.72)`), `Enter` открывает меню, `Escape` закрывает и возвращает фокус на `BUTTON`. *Наблюдение (shared `Window`/`ListControl`):* при открытии через `Enter` `document.activeElement` остаётся на `BODY` после `Enter` и `ArrowDown`. | — |
| `TC-A11Y-004` | `forced-colors`, `prefers-reduced-motion`, WCAG 1.4.12, `24×24px` (Chrome) | ✅ | `forced-colors: active` чётко отрисовывает рамки и выбранный пункт; `spacingOverflow: false`; **`52/52` кнопок `>= 24×24px`** (`small: []`); `reducedMotionActive: true`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |
| `TC-A11Y-005` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: label `11.68:1`, desc `6.29:1`, selected label/desc `7.03:1`. Dark: label `7.26:1`, desc `5.30:1`, caption `6.61:1`, **selected label/desc/caption `6.50:1`** (все ≥ `4.5:1`). | `![TC-VIS-002 Dark Contrast](./screenshots/TC-VIS-002-chrome-dark-phonecode-closeup.png)` |

### LOG — Рантайм, события и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ⚠️ | `consoleErrors: []`, `consoleWarnings: []`, `pageErrors: []`, `failedRequests: []` во всех 3 движках. *Pre-existing demo wrapper note:* `packages/demo/index.html` Quirks Mode / пустой `<title>` и `D1Group` `h4` heading order. | — |

---

## 3. Engineering & UX Audit

1. **Полная верификация всех фиксов регрессии:** `MenuLanguage` и `D1MenuLanguage` проходят `100%` Vitest (`6/6` файлов, `25/25` тестов, `0` предупреждений), ESLint (`0` ошибок), кроссбраузерный Playwright (Chrome, Firefox, WebKit) без единого компонентного дефекта (`0 ❌`).
2. **Контрастность тёмной темы:** переключение текста выбранного пункта на `rgb(9, 18, 40)` на фоне `rgb(91, 155, 235)` подняло контраст с `4.14:1` до **`6.50:1`** для `label`, `description` и `caption` (значительно выше порога WCAG 1.4.3 `4.5:1`).
3. **Устранена утечка DOM-атрибутов:** удаление `...flag` из `MenuCountryList.ts` полностью очистило `<a data-item="true">` от служебных полей `GeoFlagNational` (`0` утечек в embedded и popup).
4. **Наблюдение по клавиатурному фокусу (`Window`/`ListControl`):** при открытии попап-меню через `Enter` на триггере фокус не переносится автоматически внутрь поля поиска / списка (остаётся на `BODY`), хотя `Escape` всё равно корректно закрывает окно и возвращает фокус на кнопку-триггер.
5. **Примечание по `axe-core` `best-practice` `region`:** телепортируемый `.d1-window` рендерится напрямую в `document.body` за пределами `<main>`, поэтому `best-practice` правило `region` отмечает 2 узла в открытом состоянии. На критерии WCAG 2.2 AA это не влияет (`0` нарушений).
6. **Мелкий JSDoc nit в общем `MenuCountryList.ts:55-68`:** два блока JSDoc подряд стоят перед `getBaseItem`, оставляя `getCountryItem` без собственного doc-комментария.

---

## 4. Active Failure & Regression Log

Активных компонентных отказов (`❌`) нет (`0`).

| Статус | ID | Описание | Итог ретеста |
|---|---|---|---|
| **Resolved** | `TC-A11Y-001` / `002` (`label`) | Поиск `<input data-menu-control="1">` без `aria-label` | **Закрыто:** `aria-label="Search"`, `0` нарушений WCAG 2.2 AA. |
| **Resolved** | `TC-A11Y-001` / `002` (`aria-input-field-name`) | `<div role="listbox">` без accessible name | **Закрыто:** `aria-label="Language menu 1"`, `0` нарушений WCAG 2.2 AA. |
| **Resolved** | `TC-A11Y-005` | `dark-selected-desc` `4.14:1` < `4.5:1` | **Закрыто:** `6.50:1` (`rgb(9, 18, 40)` на `rgb(91, 155, 235)`). |
| **Resolved** | `TC-INT-004` | `Multiple` сбрасывал массив в скаляр `"ru"` | **Закрыто:** `DemoMenuLanguagePage.vue` обновлён (`:is-selected-by-value="false"`, `menuAttrs.autoClose: false`, `@click-lite`). Проверено: `["en","vi"]` → `["en","vi","ru"]` (`ja` disabled) → `["en","vi"]`. |
| **Resolved** | `TC-BND-005` | Утечка полей `GeoFlagNational` в HTML-атрибуты | **Закрыто:** `0` утечек в `20/20` embedded и `50/79` popup элементов. |
| **Resolved** | `TC-INT-007` | `Custom Keys` выбирал `"0"` после удаления `...flag` | **Закрыто:** `DemoMenuLanguagePage.vue` переведён на `keyLabel: 'description', keyValue: 'value'`, выбирает `"en"`. |
| **Info (`shared_fixes_needed`)** | `TC-A11Y-003` | При открытии через `Enter` фокус остаётся на `BODY` (`Window`/`ListControl`) | Вынесено в `shared_fixes_needed`. |
| **Info (`shared_fixes_needed`)** | `MenuCountryList.ts:55-68` | Сдвоенный JSDoc перед `getBaseItem` | Вынесено в `shared_fixes_needed`. |
