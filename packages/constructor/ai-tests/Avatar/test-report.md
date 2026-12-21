# Отчёт о тестировании: `Avatar` (`D1Avatar`)

## 1. Executive summary

- **Компонент:** `D1Avatar` ([D1Avatar.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Avatar/D1Avatar.vue))
- **Конструктор:** [Avatar](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Avatar)
- **URL:** `http://localhost:3001/component-avatar`
- **Демо-страница:** [DemoAvatarPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoAvatarPage.vue)
- **Дата прогона:** 2026-12-21T16:56+07:00
- **Среда:** Chromium (webview), macOS, `1440×900`, `768×1024`, `375×812`, `320×568`, Light/Dark, LTR/RTL
- **Итог:** **7 ✅ / 3 ⚠️ / 0 ❌** (всего 10 кейсов)
- **Автоматические проверки:** `vitest` — **4/4 файлов, 12/12 тестов пройдено**; `eslint` — **0 ошибок**; `vue-tsc` (`constructor`) — **0 ошибок**.

## 2. Baseline matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендер, сокращение инициалов и размеры (`xs..xl`) | ✅ | `MI`, `Misha Ivanov` (при `reduction=false` обрезается кругом `48×48`), `A`, `0`, `NV`, `ИП`, `🚀A`. Размеры точны: `xs=32`, `sm=40`, `md=48`, `lg=56`, `xl=64px`. | ![TC-VIS-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-002` | Изображения, иконки и `imageAttrs` | ✅ | Все 8 элементов загружены без ошибок; `tagImg: true` рендерит `<img alt="Avatar image tag">`. | ![TC-VIS-002](./screenshots/TC-VIS-003-mid-chromium-1440x900.png) |
| `TC-VIS-003` | Бейджи и `badgeAttrs` | ⚠️ | На текстовых аватарах (`JD`, `JS`, `ZB`, `BA`) `.d1-avatar__label` (`z-index: 12`) частично перекрывал `.d1-avatar__badge` (`z-index: 8`). **Исправлено** в `Avatar/style.scss` (`z-index: 16`) — требуется пересборка `constructor`/`d1` для повторной визуальной проверки. | ![TC-VIS-003](./screenshots/TC-VIS-003-mid-chromium-1440x900.png) |
| `TC-VIS-004` | 24 палитры, тёмная тема и `RTL` | ⚠️ | Все 24 палитры отрисованы; `RTL` корректно зеркалит ряды и бейджи (`horizontal: 'left'` → снизу справа). Замечания по контрасту D1-токенов: `Primary Disabled` (`PD`) очень бледный в светлой теме, `white` (`W`) сливается с белым фоном, `black` (`B`) имеет низкий контраст в тёмной теме. | ![TC-VIS-004 dark](./screenshots/TC-VIS-004-dark-chromium-1440x900.png) ![TC-VIS-004 rtl](./screenshots/TC-VIS-004-dark-rtl-chromium-1440x900.png) |

### INT — Функциональное поведение

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Интерактивные действия, блокировки, события и `expose` | ✅ | `getValue`/`getDetail` обновляются (`user-42 → user-99`); `clickLite` срабатывает; `disabled`/`readonly` переключают `role="img"`, снимают `tabindex` и блокируют клики; `Toggle Skeleton` добавляет `.d1-skeleton__background`; `Toggle Image` эмитит `load`. | — |
| `TC-INT-002` | Ссылки, слоты и `Mount / Unmount` | ✅ | 3 ссылки рендерятся как `<a>` без `role="button"`; слот `VIP ({})` работает; `Non-tabbable` имеет `tabindex="-1"`; `Unmount`/`Mount` чисто удаляет и восстанавливает аватар с бейджем. | — |

### BND — Граничные значения

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые, числовые, длинные и XSS-значения | ✅ | Все 9 вариантов отрендерились `48×48` без переполнения; XSS экранирован (`0` внедрённых `<img>`). (Замечание только по демо: `DemoValue` выводит полный base64 `image1` после события `@load`.) | — |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | `0px` горизонтального переполнения на всех 4 разрешениях (`htmlWidth === viewportWidth`). | ![TC-RSP-001](./screenshots/TC-RSP-001-mobile-chromium-375x812.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | Роли, `tabindex`, `aria-label` и заголовки | ⚠️ | Роли и `tabindex` корректны; `0` не получает `aria-label` (штатное поведение `AriaStaticInclude.label`). Замечание только по демо: заголовки перепрыгивают `<h1> → <h4>` (`tag-header` не задан на `<D1Group>`). | — |

### LOG — Runtime и сеть

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | **0** ошибок в консоли, **0** неудачных запросов (`>= 400`) из **50**. | — |

## 3. Engineering and UX audit

- **Конструктор `Avatar`:** исправлен `z-index` у `&__badge` (`8 → 16` в `Avatar/style.scss`), чтобы бейдж не перекрывался `&__label` (`12`).
- **D1-токены (`packages/d1/src/components/Ui/Avatar/properties.json`, без правок):** `Primary Disabled` (`PD`) почти невидим в светлой теме; `white` в светлой и `black` в тёмной имеют низкий контраст.
- **Демо-страница (`DemoAvatarPage.vue`):** можно добавить `tag-header="h2"` на `<D1Group>` и обрезать base64-строку `image1` при выводе `Payload` для `@load`.

## 4. Active failure and regression log

Активных провалов (`❌`) нет. После явной пересборки `constructor`/`d1` стоит перепроверить `TC-VIS-003` (визуальный слой бейджа над меткой).
