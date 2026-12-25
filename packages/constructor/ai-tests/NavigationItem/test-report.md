# Отчёт о визуальном и функциональном тестировании `NavigationItem`

## 1. Краткое резюме (Executive Summary)

- **Компонент:** `NavigationItem` ([`packages/constructor/src/constructors/NavigationItem`](../../src/constructors/NavigationItem)) -> [`D1NavigationItem`](../../../d1/src/components/Ui/NavigationItem/D1NavigationItem.vue) *(наследует [`ListItem`](../../src/constructors/ListItem) / [`D1ListItem`](../../../d1/src/components/Ui/ListItem/properties.json))*
- **Демо-стенд:** [`DemoNavigationItemPage.vue`](../../../demo/src/pages/components/DemoNavigationItemPage.vue) (`http://127.0.0.1:4173/component-navigation-item`)
- **Дата и время прогона:** `2026-12-25T22:32:20+07:00` (`2026-12-25T15:32:20Z`, полный регресс после пересборки `wiki`, `constructor`, `d1` и синхронизации Storybook-историй)
- **Окружения и матрица браузеров:**
  - **OS:** macOS (`darwin`)
  - **Встроенный браузер-субагент (`f90ab9af-b59a-4bcb-9285-f8f66b0db27d`):** финальная интерактивная и визуальная проверка после полного регресса и жёсткой перезагрузки на `http://127.0.0.1:4173/component-navigation-item` (`200 OK`, title `"NavigationItem"`, `50` запросов, `0` failed, `0` JS/Vue ошибок, переключение `Selection Checkbox`/`Radio Alpha`/`Beta`, `Tab` мимо `inert`-контрола к `Query: 'app'`, `375×812` без горизонтального скролла)
  - **Chromium (`Chrome 159.0.8154.113`, Playwright):** полная матрица (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `640×900` WCAG 1.4.12, `375×812`, `320×568`, Light/Dark, LTR/RTL, `prefers-reduced-motion`, `forced-colors`, `axe-core` Light & Dark)
  - **Firefox (`162.0.1`, Gecko, Playwright):** кросс-браузерный прогон (`1440×900`, `375×812`, состояния, selection styles, фильтр, события, ссылки/кнопки)
  - **WebKit (`27.2`, Playwright):** кросс-браузерный прогон (`1440×900`, `375×812`, состояния, selection styles, фильтр, события, ссылки/кнопки)
  - **iOS Simulator:** не запускался, так как `xcrun simctl` недоступен в текущей среде (`unable to find utility "simctl"`); перед релизом на iOS рекомендуется дополнительная проверка в iOS Simulator / Mobile Safari.
- **Итог покрытия (`21` тест-кейс):**
  - ✅ **Пройдено (`Passed`):** `20 / 21` (`TC-VIS-001`..`TC-VIS-007`, `TC-INT-001`..`TC-INT-006`, `TC-BND-001`..`TC-BND-002`, `TC-RSP-001`..`TC-RSP-002`, `TC-A11Y-001`..`TC-A11Y-003`)
  - ⚠️ **Предупреждения (`Warning / Partial`):** `1 / 21` (`TC-LOG-001` — `2` системных предупреждения шаблона SPA `Quirks Mode` в Firefox, не относящихся к `NavigationItem`)
  - ❌ **Провалено (`Failed`):** `0 / 21`
  - ⏭️ **Пропущено (`Skipped`):** `0 / 21`

---

## 2. Матрица результатов (Baseline Matrix)

### VIS — Визуальное соответствие

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендеринг и текстовые форматы | ✅ | Chrome `159`, Firefox `162.0.1`, WebKit `27.2`: корректный рендер строк, числовых `0`, `Full Text Composition` и `Decorative Caption`. | `![Chrome](./screenshots/TC-VIS-001-chromium-1440x900-basic.png)` `![Firefox](./screenshots/TC-VIS-001-firefox-1440x900-basic.png)` `![WebKit](./screenshots/TC-VIS-001-webkit-1440x900-basic.png)` |
| `TC-VIS-002` | Состояния (`Default`..`Skeleton`, `Selected + Disabled`, `Disabled Metadata`, `Loading Hidden Object`) | ✅ | `Selected + Disabled` сбрасывает фон в `rgba(0, 0, 0, 0)`; `Disabled Metadata` приглушает `caption` и `suffix` до `rgba(2, 6, 23, 0.36)`; все состояния чётко различимы. | `![TC-VIS-002](./screenshots/TC-VIS-002-chromium-states.png)` |
| `TC-VIS-003` | Иконки (`iconAlign`, `iconTop`, `iconDir`, `iconTurn`) и бейджи | ✅ | `iconTopAligned`: `iconTopY: -5727`, `bodyTopY: -5731` (`bodyHeight: 52`); иконки и статические слоты бейджей выровнены чисто. | `![TC-VIS-003](./screenshots/TC-VIS-003-chromium-icons.png)` |
| `TC-VIS-004` | Размеры (`sm`/`md`/`lg`), `divider`, `dense` и `controlPosition` | ✅ | Измеренные высоты в Chrome: `sm = 40px`, `md = 48px`, `lg = 56px`; разделители и `controlPosition` (`start`/`end`/`auto*`) корректны. | `![TC-VIS-004](./screenshots/TC-VIS-004-chromium-sizes-dividers.png)` |
| `TC-VIS-005` | `24` палитры и `Custom Fill` (Light и Dark Mode) | ✅ | Все `24` D1-палитры (`selected`): Light `5.98:1`–`17.29:1`, Dark `5.53:1`–`16.63:1`; `Custom Hex/RGB/RGBA` и `Custom Fill + Checkbox`: Light `11.68:1`, Dark `11.15:1`; `&__control` имеет `z-index: 4` поверх `--fill--custom:before` (`z-index: 2`). | `![Light](./screenshots/TC-VIS-005-chromium-palettes-light.png)` `![Dark](./screenshots/TC-VIS-005-chromium-palettes-dark.png)` |
| `TC-VIS-006` | Теги и ссылки (`button`, `a href`, `to`, `disabled/readonly`) в Light и Dark | ✅ | В 3 движках `Tag Button` занимает `1246px` с `fontSize: "16px"`, `textAlign: "start"`, Dark `color: "rgba(248, 250, 252, 0.8)"`; `Anchor Link (href)` и `to` имеют `color: "rgba(2, 6, 23, 0.8)"` / `"rgba(248, 250, 252, 0.8)"` и `textDecoration: "none"`; у `Disabled Link` / `Readonly Link` `href: null`, `role: "link"`, `ariaDisabled: "true"`. | `![Light](./screenshots/TC-VIS-006-chromium-tags-links-light.png)` `![Dark](./screenshots/TC-VIS-006-chromium-tags-links-dark.png)` |
| `TC-VIS-007` | Направление RTL (`dir="rtl"`) | ✅ | `dir: "rtl"`, элементы перестроены справа налево, `scrollWidth: 1440 === innerWidth: 1440`. | `![TC-VIS-007](./screenshots/TC-VIS-007-chromium-rtl.png)` |

### INT — Функциональность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Динамические состояния и guarded-клики | ✅ | В 3 движках `blockedTriggerCount: 0` после кликов по `Readonly`/`Disabled`/`Loading`/неактивным ссылкам; `Loading Hidden Object` (`aria-disabled: null`) при клике эмиттит `'payload: {"type":"click"}'`; тумблеры синхронно обновляют `Dynamic Controlled Item`. | — |
| `TC-INT-002` | `selectionStyle` (`checkbox`, `radio`, `checkmark`) и `inert` | ✅ | Чекбокс и радиогруппа переключаются в Chrome/Firefox/WebKit (`chk: true -> false`, `Alpha: true -> false`, `Beta: false -> true`); `.d1-navigationItem__control` отмечен `aria-hidden="true"` и `inert` (`controlInertCount: 12`), нажатие `Tab` на `Selection None` сразу переходит на `Query: 'app'`. | `![TC-INT-002](./screenshots/TC-INT-002-chromium-selection.png)` |
| `TC-INT-003` | Фильтрация и подсветка (`filterMode`, `highlight`) | ✅ | Во всех 3 движках переключение `Query: 'ban'` -> `Clear Query` -> `Query: 'app'` меняет счёт видимых элементов строго `1 -> 6 -> 4`. | — |
| `TC-INT-004` | События, клавиатура и `Expose API` | ✅ | Во всех 3 движках: `expose = { value: "navigation-item-value", detail: { source: "demo" } }`, `payload` совпадает, `Enter` + `Space` на `Keyboard Focusable Item` дают `keyboardActivationCount: 2`. | — |
| `TC-INT-005` | Ленивый рендеринг и Lifecycle (`Unmount` / `Mount`) | ✅ | Прокрутка `.demo-navigation-item-page__lazy` уменьшает число скрытых элементов с `16` до `12`; `Unmount Item` -> `0`, `Mount Item` -> `1`. | — |
| `TC-INT-006` | Переключение `Skeleton` | ✅ | `isSkeleton: true -> false` переключает `.d1-skeleton__textVariant` (`7` узлов) и обратно без артефактов. | — |

### BND — Граничные случаи и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Нулевые (`0`), пустые (`""`, `"   "`), `undefined`, `'A'` | ✅ | Все `0` (`label`, `prefix`, `caption`, `suffix`, `description`, `badge`), пустые значения и одиночный символ отображаются стабильно. | — |
| `TC-BND-002` | `72×'A'`, Unicode/диакритика, `240px` и XSS | ✅ | Длинная строка, вьетнамский/кириллица/эмодзи и `240px` контейнер переносятся без горизонтального переполнения; `xssImgCount: 0`, literal text `<img src=x onerror=alert(1)>`. | `![TC-BND-002](./screenshots/TC-BND-002-chromium-boundaries.png)` |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Десктоп и планшет (`1920`, `1440`, `1024`, `768`) | ✅ | Во всех разрешениях `scrollWidth === innerWidth` (`1920`, `1024`, `768`); `controlPosition="auto*"` перестраивается на соответствующих брейкпоинтах. | — |
| `TC-RSP-002` | Мобильные `375×812` и `320×568` (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках на `375×812`: `scrollWidth: 375 === innerWidth: 375`, `Caption` (`50×20px`) и `Shortcut` (`293×20px`) не рвутся посимвольно; на `320×568`: `scrollWidth: 320 === innerWidth: 320`. | `![Chrome 375](./screenshots/TC-RSP-002-chromium-375x812-basic.png)` `![Firefox 375](./screenshots/TC-RSP-002-firefox-375x812-basic.png)` `![WebKit 375](./screenshots/TC-RSP-002-webkit-375x812-basic.png)` `![320px](./screenshots/TC-RSP-002-chromium-320x568-boundaries.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Аудит `axe-core` (Light и Dark Mode) | ✅ | `axeLight: []` (`0` нарушений), `axeDark: []` (`0` нарушений). | — |
| `TC-A11Y-002` | Фокус клавишей `Tab`, `forced-colors` и `200%` text spacing | ✅ | При фокусе `Tab` на `Keyboard Focusable Item`: `focusVisible: true`, `outline: "4px solid rgba(30, 64, 175, 0.72)"`; при `forcedColors: 'active'` — `forcedFocusStyle: "dashed"`; WCAG 1.4.12 на `640×900` — `scrollWidth: 640 === innerWidth: 640`. | `![Tab Focus](./screenshots/TC-A11Y-002-chromium-tab-focus.png)` `![Forced Colors](./screenshots/TC-A11Y-002-chromium-forced-colors-states.png)` |
| `TC-A11Y-003` | `prefers-reduced-motion: reduce` | ✅ | В Chrome с `reducedMotion: 'reduce'` измерено `reducedTransition: "0s"`, а в скомпилированном CSS присутствует `@media (prefers-reduced-motion:reduce){.d1-navigationItem.d1-navigationItem{transition-property:none;transition-duration:0s}}`. | — |

### LOG — Консоль, сеть и навигация

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Консоль, JS-ошибки, сеть и перезагрузка (Chrome / Firefox / WebKit) | ⚠️ | Chrome и WebKit: `0` ошибок, `0` предупреждений, `0` failed requests; встроенный браузер: `50` запросов, `0` failed, `0` JS/Vue ошибок; Firefox: `0` ошибок, `0` failed requests, `2` системных предупреждения шаблона SPA `Quirks Mode` (`<!DOCTYPE html>`), не связанных с компонентом. | — |

---

## 3. Аудит инженерии и UX

1. **Единообразие поведения и токенов:** после исправлений базового [`ListItem`](../../src/constructors/ListItem) и [`D1ListItem/properties.json`](../../../d1/src/components/Ui/ListItem/properties.json) все теги (`a`, `button`, `div`, `span`, `li`), состояния (`focus-visible`, `selected + disabled`, `disabled/readonly + href`, `loading: { visible: false }`) и цветовые схемы (`24` палитры + `fill` в Light/Dark) ведут себя консистентно во всех трёх браузерных движках.
2. **Доступность (`WCAG 2.2 AA`):** аудит `axe-core` на реальной демо-странице даёт `0` нарушений в Light и Dark; фокусное кольцо `:focus-visible` чётко видимо и поддерживается в `forced-colors`; вложенные контролы выбора изолированы через `aria-hidden="true"` + `inert` и не создают лишних `Tab`-остановок; анимации переходов сбрасываются в `0s` при `prefers-reduced-motion: reduce`.
3. **Замечание уровня приложения (не дефект компонента):** на dev-сервере демо в Firefox фиксируются `2` предупреждения `Quirks Mode` из-за HTML-шаблона демо-стенда; на сам компонент `NavigationItem` и его стили это не влияет.

---

## 4. История дефектов и регресса (`Resolved Failure Log`)

Все `6 ❌` и `2 ⚠️` проблемных кейса из базового прогона (`2026-12-25T22:01:29+07:00`: `12 ✅ / 3 ⚠️ / 6 ❌`) повторно проверены и подтверждены исправленными в регресс-прогоне `2026-12-25T22:32:20+07:00` (а также пройдены `11/11` Storybook-тестов [`D1NavigationItem.stories.ts`](../../../d1/src/components/Ui/NavigationItem/D1NavigationItem.stories.ts) после пересборки `@dxtmisha/wiki` и регенерации `d1`):

| ID кейса | Приоритет | Причина (базовый прогон) | Что исправлено | Статус регресса |
| --- | :---: | --- | --- | --- |
| `TC-VIS-002` / `TC-VIS-005` | `P2` | `selected + disabled` сохранял фон, `#caption`/`#suffix` имели `opacity: 0`, `&__control` был под `fill:before` (`z-index`), малоконтрастный `fill` в демо | `background-color: transparent`, `{sys.opacity.surface.disabled}` в `D1ListItem/properties.json`, `z-index: 4` у `&__control`, контрастные `fill` в `DemoNavigationItemPage.vue` | **Исправлено (✅)** |
| `TC-VIS-006` | `P1` | `Tag Button` узкий с UA-стилями; `a[href]` синий/подчёркнутый; `disabled/readonly` оставляли `href` | Сброс `color: inherit`, `text-decoration: none`, `&:where(button)` в `ListItem/style.scss`; `getRole()` + `AriaStaticInclude.disabled(!enabled)` + удаление `href`/`to` в `ListItem.ts` | **Исправлено (✅)** |
| `TC-INT-002` / `TC-A11Y-001` | `P1` | `aria-selected` на `role="menuitem"`, `nested-interactive` и `label` на `<input>` в `__control`, семантика и слоты демо | Удалён `case 'menuitem':` в `ListItem.ts`, `aria-hidden="true"` + `inert` на `__control` в `ListItemDesign.tsx`, исправлены роли/слоты/заголовки/title в `DemoNavigationItemPage.vue` (`0` нарушений `axe-core`) | **Исправлено (✅)** |
| `TC-A11Y-002` | `P1` | `"outline": "none"` без `:focus-visible`, `forcedFocusStyle: "none"` | `"focus-visible": { "outline": "{outline.md}" }` в `D1ListItem/properties.json` + `@include ui.forcedColorsFocus` в `ListItem/style.scss` | **Исправлено (✅)** |
| `TC-A11Y-003` | `P2` | `transitionDuration: 0.15s` при `prefers-reduced-motion: reduce` | `&#{&} { @include ui.mediaPrefersReducedMotion { transition-duration: 0s; transition-property: none; } }` в `ListItem/style.scss` | **Исправлено (✅)** |
| `TC-RSP-002` | `P2` | Посимвольный разрыв `Caption` и `Shortcut` на `375px` (`flexDynamic` + `overflow-wrap: anywhere`) | `flex: 0 1 auto` / `flex: 1 1 auto` + `overflow-wrap: break-word` в `ListItem/style.scss`; статический `D1Badge` (`overlap="static"`) в `DemoNavigationItemPage.vue` | **Исправлено (✅)** |
