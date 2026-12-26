# Отчёт о визуальном и функциональном тестировании: `Page` (`D1Page`)

## 1. Executive Summary

- **Целевой компонент:** `D1Page` ([D1Page.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Page/D1Page.vue)) ← `Page` ([Page.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Page/Page.ts), [PageDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Page/PageDesign.tsx)) ← `Block` ([Block.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Block/Block.ts), [BlockDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Block/BlockDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-page` ([DemoPagePage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoPagePage.vue))
- **Дата и время прогона:** `2026-12-26T02:46:11+07:00` (`macOS`, полный кроссбраузерный прогон; временный скрипт: `/Users/tung/.gemini/antigravity/brain/c01e3963-cf62-4aa5-ba77-b2602fdce842/scratch/pw_Page.mjs`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` + контрастность WCAG 1.4.3 + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12 + `320×568` reflow)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright, Light/Dark/RTL, ключевые интеракции, адаптивность `1920×1080`..`375×812`, консоль/сеть)
  - WebKit `27.2` (Playwright, Light/Dark/RTL, ключевые интеракции, адаптивность `1920×1080`..`375×812`, консоль/сеть)
  - *Примечание по iOS Simulator:* `xcrun simctl` недоступен в текущем окружении (`unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Аудит демо-покрытия (`DemoPagePage.vue`):** Покрытие признано полным — все публичные свойства (`tag`, `tagHeader`, `area`, `headline`, `label`, `labelId`, `caption`, `captionDecorative`, `description`, `descriptionId`, `icon`, `iconTurn`, `iconHide`, `iconDir`, `iconPalette`, `iconAttrs`, `selected`, `headerAttrs`), все 6 слотов (`#headline`, `#label`, `#caption`, `#trailing`, `#description`, `#default`), составные интеграции (`D1Badge`, `D1Bleed`, `D1Alert`), граничные значения, Unicode/emoji/XSS, узкий контейнер `280px`, `v-if` lifecycle и A11Y-сценарии представлены и проверены без изменений в `DemoPagePage.vue`.
- **Примечание по применимости:** `Page` — семантический контейнер без редактируемых `<input>`, `v-model`, форм и сетевых запросов, поэтому CDP IME-композиция и покадровый rAF-анализ к нему не применимы.
- **Итоговый счёт:** **21 кейс выполнен** — **`20 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**
  - **`0` дефектов в `D1Page` / `Page` / `Block`**, **`0` нарушений `axe-core` внутри всех 19 самостоятельных примеров `D1Page`** в Light и Dark темах, **`0` ошибок консоли / `pageerror` / сети** во всех 3 движках.
  - **Единственное предупреждение (`1 ⚠️`, `TC-A11Y-001`):** относится к оболочке демо-страницы (`heading-order` от `D1Group` `h4` внутри `D1Page` `h1`, `document-title` в `packages/demo/index.html`, и множественные `<main>` в рамках одного демо-документа).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light Theme и полная анатомия (`1440×900`, Chrome / Firefox / WebKit) | ✅ | 21 экземпляр `.d1-page`, `tagName: MAIN`, `headerTag: H1`, `gap: 24px`, `headline`/`header`/`caption`/`description`/`icon`/`body` присутствуют, `Roboto` и `Material Symbols Outlined` загружены, `docOverflow: false`, `overflowingPages: []` во всех 3 движках. | `![TC-VIS-001 Light](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Full](./screenshots/TC-VIS-001-chrome-full-closeup.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все поверхности, заголовки, `headline`, `caption` и `description` чётко читаются во всех 3 движках без визуальных артефактов. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` `![TC-VIS-002 Firefox](./screenshots/TC-VIS-002-firefox-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | В `demo-page-rtl` `computedDir: "rtl"`, иконка с `iconDir` зеркалируется (`matrix(-1, 0, 0, 1, 0, 0)`), `overflow: false`; полный RTL-документ без переполнения (`rtlFullOverflow: false`) во всех 3 движках. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` `![TC-VIS-003 Closeup](./screenshots/TC-VIS-003-chrome-rtl-closeup.png)` `![TC-VIS-003 WebKit](./screenshots/TC-VIS-003-webkit-rtl-1440x900.png)` |
| `TC-VIS-004` | Иконки, палитра, `captionDecorative`, `headerAttrs`, `icon=null` (Chrome / Firefox / WebKit) | ✅ | `data-page-icon="settings"` и `.demo-page-header-extra` применены; `(read-only)` имеет `aria-hidden="true"`; `icon=null` не рендерит `.d1-icon` (`nullIconRendered: false`); переполнения нет. | `![TC-VIS-004 Icons](./screenshots/TC-VIS-004-chrome-icons-closeup.png)` |
| `TC-VIS-005` | Все 6 слотов (`#headline`, `#label`, `#caption`, `#trailing`, `#description`, `#default`) (Chrome / Firefox / WebKit) | ✅ | Все слоты отрисованы аккуратно без перекрытий, кнопка `Refresh` в `#trailing` полностью внутри шапки и страницы (`btnWithinPage: true`, `btnWithinHeader: true`, `overflow: false`). | `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png)` |
| `TC-VIS-006` | Составные интеграции (`D1Badge`, `D1Bleed`, `D1Alert`) (Chrome / Firefox / WebKit) | ✅ | Все 3 компонента отрисованы корректно (`hasBadge/hasBleed/hasAlert: true`), `overflow: false` на `1440×900`. | `![TC-VIS-006 Compound](./screenshots/TC-VIS-006-chrome-compound-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Полиморфный `tag` (`main`/`section`/`article`/`div`/`aside`) и `tagHeader` (`h1`..`h6`) (Chrome / Firefox / WebKit) | ✅ | Все 5 корневых тегов и все 6 уровней заголовков переключаются реактивно во всех 3 движках; `aria-labelledby="demo-page-custom-label-id"` и `aria-describedby="demo-page-custom-desc-id"` валидны (`labelIdExists: true`, `descIdExists: true`). | — |
| `TC-INT-002` | Переключения `iconTurn`, `iconHide`, `selected` (Chrome / Firefox / WebKit) | ✅ | `iconTurn` добавляет `.d1-image--turn` (`rotate: 180deg`); `iconHide` добавляет `.d1-icon--hide` (`clip-path: inset(0px 100% 0px 0px)`); `selected` плавно переключает иконки `star` ↔ `favorite`. Повторный клик возвращает исходное состояние во всех 3 движках. | `![TC-INT-002 Turn](./screenshots/TC-INT-002-chrome-turn.png)` `![TC-INT-002 Turn+Hide](./screenshots/TC-INT-002-chrome-turn-hide.png)` |
| `TC-INT-003` | Кнопка `Refresh` в `#trailing` (мышь + `Enter` + `Space`, Chrome / Firefox / WebKit) | ✅ | После 2 кликов мышью, `Enter` и `Space` индикатор показывает `actionClicks: 4` во всех 3 движках. | — |
| `TC-INT-004` | Каскадирование контекста `area` (`page`/`block`/`compact` vs `#header`) (Chrome / Firefox / WebKit) | ✅ | Во всех 3 движках `#trailing` всегда получает `#header` (`Trailing Area: #header`), а `#default` реактивно меняется: `#block` → `#compact` → `#page`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой компонент, пустые строки, пробелы, body-only (Chrome / Firefox / WebKit) | ✅ | Во всех 4 случаях `.d1-page__body` не рендерится и отсутствует висячий `aria-labelledby`; `bodyOnlyHasCustomClass: true` во всех 3 движках. | — |
| `TC-BND-002` | Числовой `0`, `-42`, `A`, `99.95`, `-12.5` (Chrome / Firefox / WebKit) | ✅ | В `demo-page-zero` все 4 поля (`headline`, `label`, `caption`, `description`) показывают `"0"` с валидными `aria-labelledby`/`aria-describedby`. В `demo-page-numeric` отображаются `-42`, `A`, `99.95`, `-12.5`. | — |
| `TC-BND-003` | Unicode/emoji, длинная неразрывная строка, XSS и узкий контейнер `280px` (Chrome / Firefox / WebKit) | ✅ | `Unicode • Tiếng Việt • Кириллица 🚀` и длинное слово корректно переносятся (`wrapAnywhere`); `<script>alert('xss')</script> — <img src=x onerror=alert(1)>` экранирован буквально (`imgCount: 0`, `scriptCount: 0`); узкий контейнер `280px`: `scrollWidth: 246 === clientWidth: 246`, `overflow: false`. | `![TC-BND-003 XSS](./screenshots/TC-BND-003-chrome-unicode-xss-closeup.png)` `![TC-BND-003 Narrow](./screenshots/TC-BND-003-chrome-narrow-closeup.png)` |
| `TC-BND-004` | Жизненный цикл `v-if` (unmount / remount, Chrome / Firefox / WebKit) | ✅ | `countUnmounted: 0`, `countRemounted: 1`, `0` ошибок консоли во всех 3 движках. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `docOverflow: false` на всех разрешениях во всех 3 движках (`scrollWidth === clientWidth`). В `demo-page-compound` `D1Bleed` штатно расширяется на `-12px` с каждой стороны внутри `DemoBox` (`349px` в контейнере `325px` на `375px`), не вызывая переполнения страницы. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` `![TC-RSP-001 Compound](./screenshots/TC-RSP-001-chrome-compound-375x812.png)` `![TC-RSP-001 Firefox 375](./screenshots/TC-RSP-001-firefox-375x812.png)` `![TC-RSP-001 WebKit 375](./screenshots/TC-RSP-001-webkit-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth: 320 === clientWidth: 320`, `overflow: false`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри всех 19 самостоятельных примеров `D1Page`** в Light и Dark. На уровне оболочки всего документа зафиксированы только предсуществующие демо-замечания: `heading-order` (`D1Group` `h4` внутри `D1Page` `h1`, 9 узлов), `document-title` (`packages/demo/index.html`) и `landmark-main-is-top-level` / `landmark-no-duplicate-main` / `landmark-unique` из-за размещения множества демо-примеров `<D1Page>` (`<main>`) внутри одной страницы. | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 Light & Dark (Chrome) | ✅ | Light: `headline` `7.19:1`, `label` (`h1`, `32px`) `11.68:1`, `caption` `6.29:1`, `description` `6.29:1`. Dark: `headline` `8.95:1`, `label` `9.46:1`, `caption` `6.61:1`, `description` `6.61:1` (все выше порогов `4.5:1` / `3.0:1`). | — |
| `TC-A11Y-003` | ARIA, клавиатурная навигация, `:focus-visible`, цели (WCAG 2.4.7 / 2.5.8, Chrome / Firefox / WebKit) | ✅ | `demo-page-a11y-default`: авто-ID `ui-10067`/`ui-10068` валидны. `demo-page-a11y`: `role="region"`, `headerAttrs.labelId` (`demo-page-header-attrs-id`) и `descriptionId` валидны; `Header Action` `123×40px`, `Body Action` `1246×40px` (≥ `24×24px`); `Tab`/`Shift+Tab` переключает фокус с `:focus-visible` (`4px solid rgba(30, 64, 175, 0.72)`). | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640×900`, Chrome) | ✅ | `reducedMotion`: `prefersReduced: true`, `iconTransitionDuration: "0s"`, `pageTransitionDuration: "0s"`; `forcedColors`: `active: true`, `overflow: false`; WCAG 1.4.12 (`640×900`): `scrollWidth: 640 === clientWidth: 640`, `docOverflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` `pageerror`, `0` failed requests, `0` HTTP ≥ `400` во всех 3 движках. *Примечание:* в Firefox `packages/demo/index.html` предсущественно может выдавать служебное уведомление Quirks Mode (в данном прогоне Playwright его не зафиксировал). | — |

---

## 3. Engineering & UX Audit

- **Архитектура и качество рендеринга:** `D1Page` чисто наследует `Block` и рендерит семантически корректную структуру (`<main>`, `<h1>`, `.d1-page__body`, `.d1-page__headline`, `.d1-page__header`, `.d1-page__description`) без лишних обёрток при пустых/пробельных значениях, с полной поддержкой `0`, отрицательных/десятичных чисел, Unicode/emoji, RTL, Dark Mode, `forced-colors`, `prefers-reduced-motion` и безопасного экранирования XSS.
- **Проверка `D1Bleed` внутри `demo-page-compound`:** отрицательные горизонтальные поля `-12px` на мобильных/планшетных разрешениях — штатное поведение `D1Bleed`, визуально подтверждённое на `TC-RSP-001-chrome-compound-375x812.png`, при этом горизонтальный скролл документа отсутствует (`375 === 375`, `320 === 320`).
- **Неблокирующее инженерное наблюдение (вне области `Page`):** в общем файле [Block.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Block/Block.ts#L204-L208) метод `getHeaderLabelId()` возвращает `this.props.labelId` без `.trim()`, тогда как `HeaderInclude.ts` выполняет `.trim()` перед fallback на `this.labelId`. На текущих сценариях демо дефект не проявляется, однако при передаче `labelId="   "` возможно расхождение `aria-labelledby` и фактического `id` заголовка (общий файл не редактировался).
- **Уровни заголовков и landmark в демо-оболочке:** рекомендуется на уровне демо-страниц использовать `tag="section"`/`tag="article"` для вложенных примеров `D1Page` (если потребуется полностью убрать `landmark-main-is-top-level` / `landmark-no-duplicate-main` на уровне `axe-core` всего документа). На качество самого `D1Page` это не влияет.

---

## 4. Active Failure & Regression Log

Активных сбоев P0–P3 **нет** (`0` открытых).
