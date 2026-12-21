# Test Report: `D1Bars` (`Bars`)

## 1. Executive Summary

- **Компонент:** [D1Bars.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Bars/D1Bars.vue) / [Bars](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bars)
- **URL:** `http://localhost:3001/component-bars`
- **Дата прогона:** 2026-12-21T18:07+07:00
- **Среда:** Built-in WebView Browser (Chromium), macOS, `1440×900`, `768×1024`, `375×812`, `320×568`
- **Ограничение инструмента:** `page.evaluate` недоступен в `webview_browser`, поэтому проверки отступов, RTL-зеркалирования, высоты и 2-строчного клампинга выполнены через геометрию `boundingBox()`, DOM-классы/атрибуты и визуальную инспекцию скриншотов.
- **Итог:** **14 ✅ / 5 ⚠️ / 0 ❌ / 0 ⏭️** (из `19` сценариев; проверены все `27` экземпляров `.d1-bars` и `53` кнопки).

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендеринг Light / LTR и все 7 `padding` + default | ✅ | Все варианты корректны: `sm` (`66px`, `pl=12, pt=8`), `md` (`74px`, `pl=16, pt=12`), `lg` (`82px`, `pl=20, pt=16`), `ySm` (`66px`, `pl=0, pt=8`), `yMd` (`74px`, `pl=0, pt=12`), `yLg` (`82px`, `pl=0, pt=16`), `none` (`50px`, `pl=0, pt=0`), default `paddingByIndent` (`66px`, `pl=16, pt=8`). | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-light-ltr.png) |
| `TC-VIS-002` | Тёмная тема (`html.d1-dark`) | ⚠️ | Сам `D1Bars` отображается отлично с высоким контрастом; на обёртке демо-страницы ссылка `<a href="/">Black</a>` (опечатка от «Back») остаётся тёмно-синей на тёмном фоне. | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL-режим (`html[dir="rtl"]`) и `margin-inline-end` | ✅ | Стрелка «Назад» зеркалится (`←` → `→`), кнопка «Назад» справа (`padRightRTL=16px`), зазор до текста `backGapRTL=8px` (зеркало LTR `8px`), кнопки действий слева. | ![TC-VIS-003](./screenshots/TC-VIS-003-desktop-light-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Базовые клики (`Search`, `Refresh`, `Save`) | ✅ | Кнопки кликабельны, эмитят `click` / `clickLite` с ожидаемым `value`. Числовые `0` / `0` отображаются. | — |
| `TC-INT-002` | Action Mode (`v-model:action`) | ✅ | Добавляется `.d1-bars--action`, фон становится тёмным с белым текстом, показываются `Selected Item State`, `×` и Share/Edit/Delete; клик по `×` закрывает action-режим. | ![TC-INT-002](./screenshots/TC-INT-002-action-mode-active.png) |
| `TC-INT-003` | Model Action и `back-action-hide` | ✅ | При `modelAction=true` показаны `0` / `0` и `Done`, кнопка «Назад» скрыта; при закрытии всё восстанавливается. | — |
| `TC-INT-004` | Заблокированные кнопки (`disabled` / `loading`) | ✅ | Обе кнопки имеют `disabled`; контрольная кнопка `Enabled` эмитит `clickLite` с `value: "allowed-click"`. | — |
| `TC-INT-005` | Skeleton и Lifecycle (`v-if`) | ✅ | Скелетон отображает аккуратные заглушки; `Unmount Bars` / `Mount Bars` работают чисто (`Mounted: true`). | ![TC-INT-005](./screenshots/TC-INT-005-skeleton-and-paddings.png) |
| `TC-INT-006` | Слоты (`#default`, `#description`, `#bars`, `#actionBars`) | ✅ | В action-режиме слот `#actionBars` (`Delete`) заменяет `#bars` (`Search`, `Refresh`). | — |
| `TC-INT-007` | Раздел Events (`click`, `clickLite`, `update:action`, `update:modelAction`) | ⚠️ | Все 4 события эмитятся; обнаружен нюанс синхронизации на демо-стенде после одновременного переключения `modelAction` и `action` (при повторном `Toggle action` бар остался в `.d1-bars--action`, так как `isEventModelAction` всё ещё оставался `true`). | — |

### BND — Граничные случаи и безопасность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустой `<D1Bars />`, пробелы, `0`, `-15.5` | ✅ | Пустой бар рендерится высотой `48px` с пустым `.d1-bars__context`; `A`, `0`, `-15.5` отображаются корректно. | — |
| `TC-BND-002` | Длинная строка, Unicode/emoji, XSS-экранирование | ✅ | Длинный заголовок обрезается до 2 строк с многоточием (`labelH=58px`); Unicode/emoji корректны; `xssImgCount=0`, теги выводятся как текст. | — |
| `TC-BND-003` | Узкий контейнер `280px` | ⚠️ | Нет горизонтального обрезания (`barW=246px, barH=134px`), но слово `"Constrained"` переносится посередине (`"Constraine"` / `"d Narrow..."`) из-за `wrapAnywhere`. | — |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет `768×1024` | ✅ | `htmlW=768, mainW=736, firstBarW=702, overflow=false`. | — |
| `TC-RSP-002` | Мобильный `375×812` | ✅ | `htmlW=375, mainW=351, firstBarW=325, overflow=false`. Плотно, но читаемо. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ⚠️ | `overflow=false`, но на базовом баре с 4 кнопками (Back + Search + Refresh + Save) текстовая область сжимается так сильно, что `Page Title` усекается до `Pa / g...`, а описание переносится на **8 строк**. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-live="polite"`, `label-id`, `description-id`, `aria-label` | ✅ | `aria-live="polite"` присутствует ровно у 4 баров с настроенным action-режимом и отсутствует у остальных 23; `#demo-bars-title` и `#demo-bars-desc` уникальны; `aria-label` кнопки «Назад» (`Close`, `Close bar`, `Dismiss action bar`) подтверждены. | — |
| `TC-A11Y-002` | Touch targets (`>= 24×24px`) и иерархия заголовков | ⚠️ | Все `53` кнопки внутри `.d1-bars` имеют размер `>= 24×24` CSS px (иконки `32×32px`, `Save` `80×32px`). На демо-странице иерархия заголовков прыгает `<h1>` → `<h4>` (особенность `D1Group` без `tag-header="h2"`). | — |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль и сеть | ✅ | `200 OK`, `0` неуспешных сетевых запросов (`>= 400`), ошибок консоли нет. | — |

## 3. Engineering and UX Audit

- **Подтверждённые улучшения:** правка `margin-right` → `margin-inline-end` в [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bars/style.scss#L6) работает в RTL идеально (зеркальный зазор `8px`, `padRightRTL=16px`).
- **Замечание по компоненту (320px):** при наличии 3+ правых кнопок (особенно текстовой кнопки `Save`) на ширине `320px` `@include ui.wrapAnywhere` вместе с `flex` без `min-width` сжимает `.d1-bars__context` до 5–6 символов в строку. Это ожидаемо для переполненной панели действий на узком экране, но при желании можно ограничивать/скрывать часть кнопок на мобильных или не использовать `wrapAnywhere` для обычных слов.
- **Замечания по демо-странице (не баги `D1Bars`):**
  1. Ссылка `<a href="/">Black</a>` в `DemoLinkBlack.vue` имеет опечатку и низкий контраст в тёмной теме.
  2. `<D1Group>` на `DemoBarsPage.vue` рендерит `<h4>` сразу после `<h1>`.
  3. В разделе `Events` одновременное использование `action` и `modelAction` оставляет `d1-bars--action` активным, пока оба не станут `false` (это соответствует формуле `Boolean(props.action || props.modelAction)` в `BarsAction.ts:40`).

## 4. Active Failure and Regression Log

Критических дефектов (`❌`) нет. Все зафиксированные наблюдения — `⚠️` (адаптивная плотность на `320px`, `wrapAnywhere` на узких контейнерах и мелочи демо-обёртки).
