# Отчёт о визуальном и функциональном тестировании: `NavigationRailItem` (`D1NavigationRailItem`)

## 1. Executive Summary

- **Целевой компонент:** `D1NavigationRailItem` ([D1NavigationRailItem.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/NavigationRailItem/D1NavigationRailItem.vue)) ← `NavigationRailItem` ([NavigationRailItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRailItem/NavigationRailItem.ts), [NavigationRailItemDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRailItem/NavigationRailItemDesign.tsx), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRailItem/style.scss))
- **URL стенда:** `http://127.0.0.1:4175/component-navigation-rail-item` ([DemoNavigationRailItemPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoNavigationRailItemPage.vue))
- **Дата и время прогона:** `2026-12-26T02:53:42+07:00` (`macOS`, Stage 4 полный регрессионный прогон после пересборки `constructor` и `d1`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полный набор + `axe-core` + контрастность + rAF + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12 + адаптивность `1920×1080`..`320×568`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright, Light/Dark/RTL, взаимодействия, адаптивность, консоль/сеть)
  - WebKit `27.2` (Playwright, Light/Dark/RTL, взаимодействия, адаптивность, консоль/сеть)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог:** **26 кейсов выполнены** (**`25 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Регрессия `FAIL-1` (`TC-VIS-004` и `TC-VIS-003`) полностью ЗАКРЫТА (`✅`)!** После пересборки `constructor` и `d1` правило `&__context > &__badge { max-width: none; }` применилось во всех 3 браузерах (`badgeMaxWidth: "none"`, `truncated: []` из 17 бейджей в LTR и RTL). Все подписи (`"new"`, `"12"`, `"99+"` / `"+99"` в RTL, `"VIP"`, `"live"`, `"0"`, `"3"`, `"4"`, `"5"`) отображаются полностью без усечения и обрезки в Chrome, Firefox и WebKit.
  - **Единственное предупреждение (`1 ⚠️`, `TC-A11Y-001`):** **`0` нарушений `axe-core` внутри `D1NavigationRailItem`** в Light и Dark темах (`inComponent: 0`)! Зафиксированы только предсуществующие замечания оболочки демо-страницы (`document-title` в `packages/demo/index.html` и `heading-order`: `D1Group` `h4` внутри `D1Page` `h1`).
  - **Покрытие Vitest:** `npx vitest run src/constructors/NavigationRailItem` → `4 passed (4), 36 passed (36), 0 warnings`.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 113 `D1NavigationRailItem` отрисованы без переполнения документа (`scrollWidth=1440 === clientWidth=1440`, `overflow: false`, `compatMode: "CSS1Compat"`) во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Поверхности, тексты, иконки и состояния чётко читаются во всех 3 движках (`overflow: false`); `disabled + selected` отображается на прозрачном фоне без потери читаемости. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Направление `icon-dir` (`arrow_forward`) зеркалится влево, переполнения страницы нет (`overflow: false`). Все 17 бейджей отображаются полностью (`truncated: []`, `badgeMaxWidth: "none"`): `"12"`, `"new"`, `"VIP"`, `"+99"` (bidi-отзеркаленный `"99+"` в RTL) без усечения в Chrome, Firefox и WebKit. | `![TC-VIS-003 Chrome RTL Icons](./screenshots/TC-VIS-003-chrome-rtl-icons.png)` |
| `TC-VIS-004` | Иконки и бейджи (Chrome / Firefox / WebKit) | ✅ | **`truncated: []` из 17 бейджей** во всех 3 движках (`badgeMaxWidth: "none"`): `Badge String` `"new"` (`39/39px`), `Badge Number` `"12"` (`30/30px`), `Badge Object` `"99+"` (`38/38px`), `Badge Attrs` `"VIP"` (`36/36px`), `Lifecycle Managed Item` `"live"` (`36/36px`), `0` (`23/23px`), `3` (`23/23px`), `4` (`23/23px`). Визуально подтверждено на скриншотах Chrome, Firefox и WebKit. | `![TC-VIS-004 Chrome](./screenshots/TC-VIS-004-chrome-icons-badges.png)` |
| `TC-VIS-005` | Состояния и `disabled + selected` (Chrome / Firefox / WebKit) | ✅ | `Default`, `Focus`, `Open`, `Selected`, `Selected Child`, `Readonly`, `Disabled`, `Loading Boolean/Object`, `Disabled + Selected` визуально различимы; `disabled + selected` имеет прозрачный фон (`rgba(0, 0, 0, 0)`), `loading` ставит `--loading` и `aria-disabled="true"`, `readonly`/`disabled` имеют `cursor: "default"` и `aria-disabled="true"`. | `![TC-VIS-005 States](./screenshots/TC-VIS-005-chrome-states.png)` |
| `TC-VIS-006` | Палитры (все 24 значения, Chrome) | ✅ | Все 24 палитры (`red`..`white`) и комбинации `Blue Open`, `Green Focus`, `Rose Selected Child` отрисованы корректно с читаемым текстом. | `![TC-VIS-006 Palettes](./screenshots/TC-VIS-006-chrome-palettes.png)` |
| `TC-VIS-007` | Слоты (`#default`, `#leading`, `#body`, комбинированные, Chrome) | ✅ | Все 5 примеров слотов (`Default Slot {}`, `Leading Slot`, `Body Slot Beta`, `Combined Slots 3`, `Prop + Slot Suffix`) отображаются чисто (`overflow: false`, `nestedInteractive: 0`). | `![TC-VIS-007 Slots](./screenshots/TC-VIS-007-chrome-slots.png)` |
| `TC-VIS-008` | Разделители и `selectionStyle` (Chrome) | ✅ | `Item 2 (Divider)` и `Item 3 (Divider)` имеют `borderTopWidth: "1px"`, `borderTopStyle: "solid"`, `margin: "0px"`, `borderRadius: "0px"`, `data-divider="active"`. Замечание по неиспользуемому `selectionStyle` зафиксировано в секции 3. | `![TC-VIS-009 Dividers](./screenshots/TC-VIS-009-chrome-dividers.png)` |
| `TC-VIS-009` | Теги и ссылки (`div`, `button`, `span`, `li`, `href`, `to`, disabled/readonly/loading links) | ✅ | `button` имеет `type="button"`, `href`/`to` создают `<a>`, у `Disabled Link`, `Readonly Link`, `Loading Link` удалён `href` (`null`), установлены `role="link"` и `aria-disabled="true"` во всех 3 движках. | `![TC-VIS-010 Tags & Links](./screenshots/TC-VIS-010-chrome-tags-links.png)` |

### INT — Функциональное поведение и состояния взаимодействия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Блокировка в `readonly`, `disabled`, `loading` (Chrome / Firefox / WebKit) | ✅ | Принудительные клики не увеличивают счётчик: `blockedTriggerCount: 0` во всех 3 движках; `cursor: "default"`, `aria-disabled="true"`. | — |
| `TC-INT-002` | Динамическое переключение всех 7 флагов состояния (Chrome / Firefox / WebKit) | ✅ | Классы `--focus`, `--open`, `--selected`, `--selectedChild`, `--disabled`, `--readonly`, `--loading` и `aria-disabled="true"` / `aria-selected="true"` корректно добавляются и полностью очищаются (`d1-a--static d1-navigationRailItem`, `ariaDisabled: null`, `ariaSelected: "false"`) во всех 3 движках. | — |
| `TC-INT-003` | Переключение Skeleton (`isSkeleton`, Chrome / Firefox / WebKit) | ✅ | `d1-skeleton--active d1-skeleton--visible d1-skeleton--invisible d1-skeleton` ↔ `d1-skeleton` ↔ обратно во всех 3 движках. | — |
| `TC-INT-004` | События (`click`, `clickLite`, `clickTo`) и Expose (`getValue`, `getDetail`) | ✅ | `Inspectable Rail Item` эмитит payload `{"type":"click","value":"dashboard-route","detail":{"section":"overview","order":1}}`; `Read Expose` и `Switch Value & Detail` возвращают `settings-route`; `indexFallbackValue` равен `"fallback-index-7"` во всех 3 движках. | — |
| `TC-INT-005` | Клавиатура (`Tab`/`Shift+Tab`, `Enter`, `Space`, Chrome / Firefox / WebKit) | ✅ | `:focus-visible` активен с рамкой `4px solid rgba(30, 64, 175, 0.72)`; `keyboardActivationCount: 2` во всех 3 движках. | `![TC-A11Y-003 Focus](./screenshots/TC-A11Y-003-chrome-focus-visible.png)` |
| `TC-INT-006` | Анимация переходов (`requestAnimationFrame`, Chrome / Firefox / WebKit) | ✅ | 20 кадров за ~326–330 ms, `transitionDuration: "0.15s"`, финальное состояние `rgba(30, 58, 138, 0.92)` во всех 3 движках. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения (`0`, `-42`, `3.14`, пустые, Unicode/emoji) | ✅ | В `Basic & Data Formats` проверен DOM: `{"dataValue":"0","text":"exposure_zero00","label":"0","badge":"0"}` (`0` не теряется как falsy). В `Boundary & Edge Cases`: `Tiếng Việt / Кириллица / 日本語 🚀✨` отображается без искажений во всех 3 движках. | `![TC-VIS-008 Boundary](./screenshots/TC-VIS-008-chrome-boundary.png)` |
| `TC-BND-002` | Длинный текст, 64×`A` и узкий контейнер `96px` (Chrome / Firefox / WebKit) | ✅ | Контейнер `.demo-navigation-rail-item-page__narrow` (`94px`): `scrollW=94 === clientW=94`, `overflow: false`. Длинный текст и 64×`A` переносятся построчно; у элемента с `badge="99+"` перекрывающий бейдж выходит на `9px` за ширину `54px`-элемента (`scrollW=63`), оставаясь целиком внутри `94px`-контейнера без обрезки. | `![TC-VIS-008 Boundary](./screenshots/TC-VIS-008-chrome-boundary.png)` |
| `TC-BND-003` | XSS-экранирование (`<img src=x onerror=alert(1)>`) | ✅ | `xssLiteralPreserved: true`, `xssInjectedImgs: 0` во всех 3 движках. | — |
| `TC-BND-004` | Жизненный цикл `v-if` mount / unmount (Chrome / Firefox / WebKit) | ✅ | Количество элементов меняется `[1, 0, 1]`, ошибок консоли `0` во всех 3 движках. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех 5 разрешениях во всех 3 движках (`1920:1920`, `1440:1440`, `1024:1024`, `768:768`, `375:375`). | `![TC-RSP-001 375x812](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Рефлоу `320×568` (WCAG 1.4.10, Chrome / Firefox / WebKit) | ✅ | `scrollWidth=320 === clientWidth=320`, `overflow: false` во всех 3 движках. | `![TC-RSP-002 320x568](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `D1NavigationRailItem`** в Light и Dark темах (`inComponent: 0`)! Зафиксированы только предсуществующие замечания оболочки демо-страницы: `document-title` (`html`, `inComponent: 0`) и `heading-order` (`#ui-10007`: `D1Group` `h4` под `D1Page` `h1`, `inComponent: 0`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 Light & Dark (Chrome) | ✅ | Light: `selected` `7.02:1`, `open` `10.47:1`, `focus` `11.65:1`, `selectedChild` `10.39:1`, `red` `7.03:1`, `blue` `7.02:1`, `yellow` `6.00:1`, `white` `17.28:1`, `black` `14.99:1`; Dark: `selected` `6.50:1`, `open` `7.60:1`, `focus` `9.44:1`, `selectedChild` `8.21:1`, `red` `6.05:1`, `blue` `6.50:1`, `yellow` `10.35:1`, `white` `15.04:1`, `black` `16.49:1` (все активные ≥ `4.5:1`; `disabled`: `2.46:1` Light / `3.10:1` Dark — освобождены по WCAG 1.4.3). | — |
| `TC-A11Y-003` | ARIA, `:focus-visible` (WCAG 2.4.7), дубли ID, вложенность (Chrome) | ✅ | `dupIds: 0`, `nestedInteractive: 0`, `menuitemradio`/`menuitemcheckbox`: `aria-checked="true"`, `aria-current="page"`, `:focus-visible` `4px solid rgba(30, 64, 175, 0.72)`; 4 пустых граничных фикстуры (`8×8px`) намеренно тестируют пустое состояние. | `![TC-A11Y-003 Focus](./screenshots/TC-A11Y-003-chrome-focus-visible.png)` |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `reducedMotion`: `transitionDuration: "0s", transitionProperty: "none"`; `forced-colors`: `selected` `2px solid`, `focus` `2px dashed` (приоритет над `selected`/`disabled`), `disabled` `3px none`; WCAG 1.4.12 (`640px`): `overflow: false` (`640/640`). | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` pageerrors, `0` failed requests во всех 3 движках (`compatMode: "CSS1Compat"`). | — |

---

## 3. Engineering & UX Audit

1. **Подтверждение фикса усечения бейджей (`FAIL-1` → RESOLVED):** Правило `&__context > &__badge { max-width: none; }` в [NavigationRailItem/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRailItem/style.scss#L55-L58) полностью устранило обрезку во всех 3 движках (`badgeMaxWidth: "none"`, `truncated: []` в LTR и RTL). Глобальная первопричина остаётся в общем файле [Badge/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Badge/style.scss#L5) (`@include button.mixinButton;` → `max-width: 100%`) и передана в `shared_fixes_needed` (рекомендуется не ограничивать `max-width: 100%` для перекрывающих бейджей на уровне `Badge`).
2. **Доступность (`axe-core` и WCAG 2.2 AA):** Внутри `D1NavigationRailItem` зафиксировано **`0` нарушений** в Light и Dark темах, полный контраст `>= 6.00:1` во всех активных состояниях и палитрах, корректное поведение `prefers-reduced-motion`, `forced-colors` (видимый фокус поверх `selected`/`disabled`) и WCAG 1.4.12 (`640px`).
3. **Некритические архитектурные наблюдения (P2/P3, без блокировки):**
   - **`P2` (`defaultsNavigationRailItem.role = 'option'` перекрывает `getRole()` fallback `'link'` в Vue):** При `<D1NavigationRailItem href="..." disabled />` без явного `role` Vue `withDefaults` подставляет `'option'`, поэтому ветка `return 'link'` в `NavigationRailItem.getRole()` не срабатывает в Vue-рантайме (сохранено для совместимости с контрактом тестов).
   - **`P2` (`&:where(button)` `width: stretch` в flex-row):** В горизонтальном flex-контейнере демо-страницы `Tag Button` растягивается на всю строку (`TC-VIS-010-chrome-tags-links.png`), тогда как в вертикальном `NavigationRail` это нужно для выравнивания кнопок с `<div>`.
   - **`P3` (`selectionStyle` не используется):** Проп объявлен в `props.ts`, но не влияет на разметку/классы `NavigationRailItem`.
   - **`P3` (`aria-busy` при `loading`):** `ProgressInclude` выставляет `aria-disabled="true"`, но не `aria-busy="true"`; круговой спиннер `D1Progress` центрируется поверх текста элемента при `loading`.
   - **`P3` (RTL bidi `"99+"` -> `"+99"`):** В `dir="rtl"` строка `"99+"` отображается как `"+99"` стандартным алгоритмом Unicode Bidi (при необходимости строгого LTR-порядка счётчиков стоит задавать `dir="ltr"` / `<bdi>` на метке бейджа).

---

## 4. Active Failure & Regression Log

**Активных падений нет (`0 ❌`).**

### История закрытых регрессий

- **`[FAIL-1]` `TC-VIS-004` / `TC-VIS-003` — Усечение бейджей с перекрытием внутри `.d1-navigationRailItem__context` (`P1`, RESOLVED `2026-12-26T02:53:42+07:00`)**
  - **Причина:** `d1-badge` наследовал `max-width: 100%` от `mixinButton` (`Badge/style.scss`), ограничивая ширину перекрывающего бейджа `24px`-обёрткой `__context`.
  - **Фикс:** Добавлено `&__context > &__badge { max-width: none; }` в [NavigationRailItem/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRailItem/style.scss#L55-L58) и регресс-тест в [NavigationRailItemDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRailItem/__tests__/NavigationRailItemDesign.test.ts).
  - **Подтверждение после пересборки `constructor` + `d1`:** `truncated: []` из 17 бейджей в LTR и RTL во всех 3 браузерах (Chrome `159.0.8154.113`, Firefox `162.0.1`, WebKit `27.2`). Визуально подтверждено на `TC-VIS-004-{chrome,firefox,webkit}-icons-badges.png`, `TC-VIS-003-{chrome,firefox,webkit}-rtl-icons.png` и `TC-VIS-003-chrome-rtl-preview.png`.
