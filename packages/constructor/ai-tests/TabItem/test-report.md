# Отчёт о визуальном и функциональном тестировании: `TabItem` (`D1TabItem`)

## 1. Executive Summary

- **Компонент:** `D1TabItem` ([D1TabItem.vue](../../../d1/src/components/Ui/TabItem/D1TabItem.vue)) / конструктор `TabItem` ([TabItem.ts](../../src/constructors/TabItem/TabItem.ts))
- **Демо-страница:** [DemoTabItemPage.vue](../../../demo/src/pages/components/DemoTabItemPage.vue) (`http://127.0.0.1:4175/component-tab-item`, пересобранная сборка `constructor` + `d1`)
- **Дата и время прогона:** `2026-12-26T03:50+07:00` (Stage 4 Full Regression после пересборки `TabItem.ts:107-116` с пробросом `() => ({ disabled: this.props.disabled })` в `IconTrailingInclude`)
- **ОС:** macOS
- **Браузерная матрица:**
  - Google Chrome `159.0.8154.113` (полная матрица, `axe-core` Light/Dark, контраст Light/Dark, rAF motion, `prefers-reduced-motion`, `forced-colors`, text spacing, `1920×1080`..`320×568`)
  - Mozilla Firefox `162.0.1` (Light/Dark/RTL, интерактивность, адаптивность `1440`/`768`/`375`, логи)
  - WebKit `27.2` (Light/Dark/RTL, интерактивность, адаптивность `1440`/`768`/`375`, логи)
  - **Напоминание:** iOS Simulator (`xcrun simctl`) недоступен в окружении (`unable to find utility "simctl"`).
- **Скрипт прогона:** `/Users/tung/.gemini/antigravity/brain/2f4c4be7-0e31-4e79-8d25-6fb739209b88/scratch/pw_TabItem.mjs` (песочница разрешает запись scratch-файлов только в каталог артефактов текущей сессии вне репозитория).
- **Unit / Integration / SSR (Vitest):** `4/4` файлов, `58/58` тестов PASS, `0` warnings (`TabItem.ssr.test.ts` 3/3, `TabItem.unit.test.ts` 32/32, `TabItemDesign.test.ts` 5/5, `TabItem.test.ts` 18/18).
- **Итоги (40 сценариев):** **`36 ✅` / `3 ⚠️` / `0 ❌` / `1 ⏭️`**
- **Ключевые результаты:**
  - **`TC-VIS-005` (`Selected + Disabled` SVG-маска `check`) — ЗАКРЫТО ✅:** на всех 3 движках (Chrome Light/Dark, Firefox Light, WebKit Light) `.d1-tabItem--selected.d1-tabItem--disabled` теперь содержит `.d1-icon--disabled` и `.d1-image--disabled`; фоновая заливка SVG-маски приглушена с `rgb(2, 6, 23)` до `rgba(2, 6, 23, 0.36)` (Light) и `rgba(248, 250, 252, 0.36)` (Dark), а метка имеет `rgba(2, 6, 23, 0.12)` / `rgba(248, 250, 252, 0.12)`. Визуально подтверждено на `TC-VIS-005-chrome-selected-disabled.png` и `TC-VIS-001-chrome-closeup-states.png`.
  - **`TC-VIS-007` (завершающие иконки) — подтверждён ✅:** на всех 3 движках `hasLeakedAttr: false`; `Settings` (2 иконки: `settings` `order: 1` + `chevron_right` `data-event-type="icon-trailing"` `order: 99999`), `Trailing icon` (1 иконка `arrow_forward`), `Both icons` (2 иконки: `mail` + `open_in_new`).
  - **`TC-VIS-009` (подчёркивание ссылок `<a>`) — подтверждён ✅:** все 7 `a.d1-tabItem` (и `:hover` на `Anchor href`) имеют `text-decoration-line: none` на всех 3 движках.
  - **`axe-core` (Light & Dark):** **`0` нарушений внутри `D1TabItem`**; контраст WCAG 1.4.3 — **`80/80` проверенных меток без нарушений** в Light и Dark темах; WCAG 2.5.8 target size — **`98/98` вкладок ≥ `24×24px`**.
  - **Консоль / исключения / сеть:** `0` console errors, `0` warnings, `0` pageerrors, `0` failed requests на Chrome, Firefox и WebKit.
  - **Опциональное общее улучшение (`forced-colors: active`):** в `packages/constructor/src/constructors/Image/style.scss` отсутствует `@include ui.mediaForcedColors` для `&--type--public &--background` (передано в `shared_fixes_needed`).

## 2. Baseline Matrix

### VIS — Визуальное отображение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Светлая тема `1440×900` (Chrome, Firefox, WebKit) | ✅ | Рендер стабилен на всех 3 движках; отступы, индикатор и бейджи выровнены без клиппинга и наложений | `![TC-VIS-001-basic](./screenshots/TC-VIS-001-chrome-closeup-basic.png)` |
| `TC-VIS-002` | Тёмная тема `1440×900` (Chrome, Firefox, WebKit) | ✅ | `d1-dark` активен, контраст текста и индикаторов корректный на всех 3 движках | `![TC-VIS-002](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | Направление RTL `1440×900` (Chrome, Firefox, WebKit) | ✅ | Порядок `Overview` → `Analytics` → `Settings`, иконки, бейджи и индикатор корректно отзеркалены справа налево | `![TC-VIS-003](./screenshots/TC-VIS-003-chrome-closeup-rtl.png)` |
| `TC-VIS-004` | Состояния (`Default`, `Selected`, `Focus`, `Open`, `Readonly`, `Disabled`, `Loading`) | ✅ | Все состояния визуально различимы; при `Loading` показан спиннер `.d1-progress`, текст и иконка скрыты | `![TC-VIS-004](./screenshots/TC-VIS-001-chrome-closeup-states.png)` |
| `TC-VIS-005` | `Selected + Disabled` с SVG-маской (`check`) | ✅ | Chrome (Light/Dark), Firefox, WebKit: `.d1-icon--disabled` и `.d1-image--disabled` присутствуют; `imageBg`: `rgba(2, 6, 23, 0.36)` (Light) / `rgba(248, 250, 252, 0.36)` (Dark), `labelColor`: `rgba(2, 6, 23, 0.12)` / `rgba(248, 250, 252, 0.12)`, индикатор `beforeOpacity: 1` сохранён | `![TC-VIS-005](./screenshots/TC-VIS-005-chrome-selected-disabled.png)` |
| `TC-VIS-006` | Все 24 цветовые палитры (`red`..`white`) | ✅ | Все 24 палитры рендерятся с соответствующими цветами индикатора в Light и Dark темах | `![TC-VIS-006](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-007` | Завершающие иконки (`icon-trailing`) | ✅ | Chrome/FF/WK: `hasLeakedAttr: false`; `Settings` (2 иконки: `d1-tabItem__icon` + `d1-tabItem__trailing` `chevron_right`), `Trailing icon` (1 иконка `arrow_forward`), `Both icons` (2 иконки: `mail` + `open_in_new`), `order: 99999` | `![TC-VIS-007](./screenshots/TC-VIS-001-chrome-closeup-icons-badges.png)` |
| `TC-VIS-008` | Бейджи (string, number, dot, object, cleared, hidden, custom ARIA, `0`) и icon-only | ✅ | Все варианты отображаются корректно; `badge-dot` без текста, cleared/hidden скрыты, `icon-only` рендерит только иконку | `![TC-VIS-008](./screenshots/TC-VIS-001-chrome-closeup-icons-badges.png)` |
| `TC-VIS-009` | Полиморфные ссылки (`<a>` с `href`, `to`, `role="link"`) | ✅ | Chrome/FF/WK: все 7 `a.d1-tabItem` (и `:hover` на `Anchor href`) имеют `text-decoration-line: none` | `![TC-VIS-009](./screenshots/TC-VIS-001-chrome-closeup-tags-links.png)` |
| `TC-VIS-010` | Адаптивные/контейнерные режимы и `D1Skeleton` | ✅ | `iconAlways` скрывает метку (`display: none`); `D1Skeleton` включает/снимает `.d1-skeleton--active` | `![TC-VIS-010](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |

### INT — Интерактивность и функциональность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Выбор вкладок кликом (`Overview → Analytics → Settings → Overview`) | ✅ | Chrome/FF/WK: `analytics` → `settings` → `overview`, `aria-selected="true"` и `Selected Tab` синхронизированы | — |
| `TC-INT-002` | Блокировка кликов в `Readonly`, `Disabled`, `Loading`, заблокированных `<a>` и router link | ✅ | Chrome/FF/WK: `Blocked Clicks: 0` после принудительных кликов по всем 7 заблокированным вариантам | — |
| `TC-INT-003` | Нажатие `Enter` на `Disabled anchor` | ✅ | Chrome/FF/WK: URL остался `http://127.0.0.1:4175/component-tab-item` (перехода к `#blocked-anchor` нет) | — |
| `TC-INT-004` | События `click` и `clickLite` (mouse, `Enter`, `Space`) | ✅ | Chrome/FF/WK: `clickCount: 3`, `clickLiteCount: 3`, payload `{"value":"tracked-tab","detail":{"section":"events","index":1}}` | — |
| `TC-INT-005` | Программный `expose` (`getValue`, `getDetail`, `elementHtml`) | ✅ | Chrome/FF/WK: `{"value":"tracked-tab","detail":{"section":"events","index":1},"hasElement":true}` | — |
| `TC-INT-006` | Контролируемые переходы состояний и `Reset` | ✅ | Chrome/FF/WK: клик → `1` (`aria-selected="true"`); в `disabled` и `readonly` остаётся `1`; `open`/`focus` применяются; `Reset` сбрасывает к `0` и `aria-selected="false"` | — |
| `TC-INT-007` | Переключение `Toggle Loading` и `Toggle Skeleton` | ✅ | Chrome/FF/WK: `loading` снимает `d1-tabItem--loading` и `aria-disabled`; `skeleton` переключает `.d1-skeleton--active` (`true → false`) | — |
| `TC-INT-008` | Анимация индикатора (`requestAnimationFrame`, Chrome) | ✅ | `25` кадров: `::before` переходит `opacity: 0 → 1`, `transitionProperty: none → left, width`, `left: 16px`, `width: 401px` | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустая `""`, пробельная `"   "`, одиночная `"A"` метки | ✅ | Рендерятся корректно без ошибок; пустая и пробельная имеют `aria-label` | `![TC-BND-001](./screenshots/TC-BND-001-chrome-closeup-narrow.png)` |
| `TC-BND-002` | Числовой `0` (`label=0`, `badge=0`, `value='zero-label'`) и `2026`+`0` | ✅ | Отображается `"0"`, `data-value="zero-label"`, `aria-labelledby` на `2026` включает оба узла (`"2026"` и `"0"`) | `![TC-BND-002](./screenshots/TC-VIS-001-chrome-closeup-icons-badges.png)` |
| `TC-BND-003` | Приоритет `index` над `value` и `tabindex=""` | ✅ | `data-value="idx-priority"`, пустой `tabindex` приведён к `tabindex="-1"` | — |
| `TC-BND-004` | Длинные многословные и неразрывные строки в `240px` контейнере | ✅ | Прокрутка ограничена контейнером `.demo-tab-item-page__narrow`; переполнения страницы нет | `![TC-BND-004](./screenshots/TC-BND-001-chrome-closeup-narrow.png)` |
| `TC-BND-005` | Мультиязычный Unicode и emoji (`Привет · Học tiếng Việt · 🚀`) | ✅ | Текст отображается полностью без артефактов | `![TC-BND-005](./screenshots/TC-BND-001-chrome-closeup-narrow.png)` |
| `TC-BND-006` | XSS-строка `<img src=x onerror=alert(1)>` и `v-if` цикл | ✅ | Строка экранирована как текст (`xssHasInjectedImg: false`); unmount/remount: `9 → 0 → 9` на всех 3 движках | `![TC-BND-006](./screenshots/TC-BND-001-chrome-closeup-narrow.png)` |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Десктоп и планшет (`1920×1080`, `1440×900`, `1024×768`, `768×1024`) | ✅ | `overflow: false` на всех ширинах в Chrome и на `1440`/`768` в Firefox и WebKit | — |
| `TC-RSP-002` | Мобильная ширина `375×812` (Chrome, Firefox, WebKit) | ✅ | `scrollWidth === 375`, `overflow: false` на всех 3 движках | `![TC-RSP-002](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-003` | WCAG 1.4.10 Reflow `320×568` (Chrome) | ✅ | `scrollWidth === 320`, `overflow: false` | `![TC-RSP-003](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность и WAI-ARIA

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `axe-core` Light внутри `D1TabItem` | ✅ | **`0` нарушений** внутри `D1TabItem` | — |
| `TC-A11Y-002` | `axe-core` Dark внутри `D1TabItem` | ✅ | **`0` нарушений** внутри `D1TabItem` | — |
| `TC-A11Y-003` | Оболочка демо-страницы (`axe-core`) | ⚠️ | Предустановленное замечание демо-оболочки: `document-title` (`serious`, 1 узел вне `D1TabItem`); ранее также отмечался `heading-order` (`best-practice`, `D1Group h4` внутри `D1Page h1`) | — |
| `TC-A11Y-004` | WAI-ARIA 1.2 `aria-selected` по ролям | ✅ | `tab`/`option` имеют `aria-selected`; `menuitem`, `button`, `link` — не имеют | — |
| `TC-A11Y-005` | Выравнивание `aria-labelledby` с видимыми бейджами | ✅ | `Analytics` → `["Analytics","4"]`; `badge-dot`, cleared и hidden исключены; `Custom badge ARIA` → `["Custom badge ARIA","Featured"]` (`#demo-custom-badge-id`); `2026` → `["2026","0"]` | — |
| `TC-A11Y-006` | Удаление `href` у заблокированных ссылок и icon-only `aria-label` | ✅ | `Disabled anchor`, `Readonly anchor`, `Loading anchor`, `Disabled router link` — `hasHref: false`; icon-only имеет `aria-label="Notifications tab"` | — |
| `TC-A11Y-007` | Контраст WCAG 1.4.3 (Light & Dark) | ✅ | `80/80` проверенных активных видимых меток в Light и `80/80` в Dark — `0` нарушений | — |
| `TC-A11Y-008` | Клавиатура `Tab`/`Shift+Tab`, `:focus-visible`, target size WCAG 2.5.8 | ✅ | Roving `tabindex="0"`, видимый `outline: 1px auto rgb(0, 95, 204)`; все `98/98` вкладок ≥ `24×24px` | `![TC-A11Y-008](./screenshots/TC-A11Y-003-chrome-focus-visible.png)` |
| `TC-A11Y-009` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 text spacing | ⚠️ | `prefers-reduced-motion`: `transition-property: none` ✅; text spacing: `docOverflow: false`, `clipped: []` ✅; `forced-colors: active` (эмуляция Chrome): selected/focus/disabled различимы и `check` видим (`rgba(2, 6, 23, 0.36)`), однако в общем `Image/style.scss` отсутствует `@include ui.mediaForcedColors` для гарантированной видимости SVG-масок в нативном Windows High Contrast | `![TC-A11Y-009](./screenshots/TC-A11Y-004-chrome-forced-colors-states.png)` |

### LOG — Логи, исключения и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Google Chrome `159.0.8154.113` | ✅ | `0` console errors, `0` warnings, `0` pageerrors, `0` failed requests | — |
| `TC-LOG-002` | Mozilla Firefox `162.0.1` | ⚠️ | `0` console errors, `0` warnings, `0` pageerrors, `0` failed requests; примечание демо-оболочки: `packages/demo/index.html` (Quirks Mode notice) | — |
| `TC-LOG-003` | WebKit `27.2` | ✅ | `0` console errors, `0` warnings, `0` pageerrors, `0` failed requests | — |
| `TC-LOG-004` | Нативный iOS Simulator (`xcrun simctl`) | ⏭️ | Пропущено: `xcrun simctl` недоступен в текущем окружении macOS | — |

## 3. Engineering & UX Audit

1. **Все дефекты компонента `TabItem` (`D1TabItem`) закрыты (`0 ❌`):**
   - `TC-VIS-005` (`TabItem.ts:107-116`): после пересборки `() => ({ disabled: this.props.disabled })` в `IconTrailingInclude` иконка `check` получает `.d1-icon--disabled` и `.d1-image--disabled` (`rgba(2, 6, 23, 0.36)` Light / `rgba(248, 250, 252, 0.36)` Dark) во всех 3 браузерах.
   - `TC-VIS-007` (`TabItem/props.ts`): `icon-trailing` рендерит `.d1-tabItem__trailing` (`order: 99999`) без утечки атрибута в DOM во всех 3 браузерах.
   - `TC-VIS-009` (`TabItem/style.scss`): все полиморфные `<a>` вкладки (включая `:hover`) не имеют подчёркивания во всех 3 браузерах.
2. **Опциональное общее улучшение (`shared_fixes_needed`, P2 a11y):** `packages/constructor/src/constructors/Image/style.scss` не содержит `@include ui.mediaForcedColors` для `&--type--public &--background`, что рекомендуется добавить для гарантированной видимости SVG-масок в нативном Windows High Contrast Mode (при этом в эмуляции Chromium `forced-colors: active` на `TC-A11Y-004-chrome-forced-colors-states.png` иконка `check` сейчас отображается).
3. **Замечание по демо-контейнеру (`DemoTabItemPage.vue`, не дефект компонента):** в блоке `Container query modes` родительский `.demo-tab-item-page` не задаёт `container-type: inline-size`, поэтому все 10 вкладок отображают полную форму (иконка + текст).
4. **Кроссбраузерная стабильность:** Chrome `159.0.8154.113`, Firefox `162.0.1` и WebKit `27.2` показали полностью идентичное поведение по визуалу, интерактивности, границам, адаптивности (`0` переполнений) и здоровью рантайма (`0` ошибок/предупреждений/сетевых сбоев).

## 4. Active Failure & Regression Log

| ID | Приоритет | Статус | Проблема и корневая причина | Что нужно для закрытия |
| --- | :---: | :---: | --- | --- |
| `TC-VIS-005` | P2 | **Закрыто ✅** | `packages/constructor/src/constructors/TabItem/TabItem.ts:107-116`: проброс `() => ({ disabled: this.props.disabled })` в `IconTrailingInclude` пересобран и подтверждён во всех 3 браузерах (`Light` + `Dark`, `.d1-icon--disabled`, `.d1-image--disabled`, `rgba(2, 6, 23, 0.36)` / `rgba(248, 250, 252, 0.36)`). | — |
| `TC-VIS-007` | P1 | **Закрыто ✅** | `TabItem/props.ts` (`IconTrailingPropsInclude`) подтверждён во всех 3 браузерах. | — |
| `TC-VIS-009` | P2 | **Закрыто ✅** | `TabItem/style.scss` (`text-decoration: none`) подтверждён во всех 3 браузерах. | — |
| `TC-A11Y-009` | P2 (optional shared) | **Отложено (`shared_fixes_needed`)** | `packages/constructor/src/constructors/Image/style.scss`: отсутствует `@include ui.mediaForcedColors` для `&--type--public &--background`. | Добавить `mediaForcedColors` (`background-color: CanvasText` / `GrayText` для disabled) в общий `Image/style.scss`. |
