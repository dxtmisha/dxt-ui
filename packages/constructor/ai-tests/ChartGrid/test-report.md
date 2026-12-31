# Отчёт визуального и функционального тестирования: `ChartGrid` (`D1ChartGrid`)

## 1. Итог

- **Цель:** [конструктор](../../src/constructors/ChartGrid), [D1ChartGrid](../../../d1/src/components/Ui/ChartGrid), [демо-страница](../../../demo/src/pages/components/DemoChartGridPage.vue), `http://127.0.0.1:5199/component-chart-grid`.
- **Дата и ревизия:** 27.12.2026 01:19 (UTC+7), коммит `a449c7d51` (регрессия после исправления перекрытия `y = 100%` с `showBaseline`).
- **Окружение:** macOS;
  - Chrome `159.0.8154.113` (Puppeteer headless, `deviceScaleFactor: 2`),
  - Firefox `162.0.1` (Puppeteer headless),
  - встроенный браузер (интерактивная проверка открытой вкладки `/component-chart-grid`),
  - `axe-core` (WCAG 2A / 2AA / 2.2 AA).
- **Особенности запуска:** штатный SSR dev-сервер `packages/demo` с Nitro внутри песочницы не используется для прогона; браузерная регрессия выполнена через временный Vite SPA на порту `5199` (после прогона остановлен). Продакшн-сборка `packages/demo` (SSR + Nitro) проверена отдельно и завершилась успешно.
- **Результат:** ✅ 12 / ⚠️ 0 / ❌ 0 / ⏭️ 1.
- **Не проверено:** **iOS Simulator (`xcrun simctl`) отсутствует в окружении**, а также настольный Safari, реальное мобильное устройство, масштаб браузера 200% и скринридер.

## 2. Матрица прогона

### VIS

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Автономная отрисовка и отсутствие `viewBox="0 0 0 0"` | ✅ | Chrome `159` и Firefox `162`: `demo-grid-baseline` — `viewBox` отсутствует, 7 `<line>`, `hasBottomEdgeLine: false`, `stroke-width="1"`; `demo-grid-explicit-size` — `viewBox="0 0 200 90"`, 8 `<line>`, `hasBottomEdgeLine: false`, `stroke-width="0.5"`. | ![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-1440x900-light.png) ![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900-light.png) |
| `TC-VIS-002` | Стили линий (`solid`, `dashed`, `dotted`) и `showBaseline` | ✅ | Chrome, Firefox и встроенный браузер: `solid` → `dasharray: none`, `linecap: butt`; `dashed` → `4px, 4px`, `linecap: butt`; `dotted` → `1px, 3px`, `linecap: round`; атрибут `stroke-linecap` отсутствует на DOM. При `showBaseline: true`: `border-bottom-width: 1px`, 7 линий, `hasBottomEdgeLine: false`. При `showBaseline: false`: `border-bottom-width: 0px`, 8 линий, `hasBottomEdgeLine: true`. | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-003` | Режимы видимости осей (`gridVisibility`) | ✅ | Chrome, Firefox и встроенный браузер: `all` → 7 линий (`hasBottomEdgeLine: false`), `x` → 4, `y` → 3 (`hasBottomEdgeLine: false`, `firstY1: 66.66666666666666%`), `none` → 0. | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-004` | Тёмная тема и RTL | ✅ | Chrome и Firefox: в `.d1-dark` линии `rgba(248, 250, 252, 0.16)`, базовая линия `rgba(226, 232, 240, 0.16)` (7 линий, `hasBottomEdgeLine: false`); в RTL (`dir="rtl"`) сетка и подпись отображаются без обрезания (7 линий, `firstX1: 10%`, `hasBottomEdgeLine: false`). | ![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) ![TC-VIS-003 RTL Firefox](./screenshots/TC-VIS-003-firefox-1440x900-rtl.png) |

### INT

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переключение параметров и `Reset` | ✅ | Встроенный браузер, Chrome `159`, Firefox `162`: после `vis: x` → `dashed` → `baseline: OFF` → `tickX: 8` → `res: 4` → `customLines: ON` получено `lineCount: 11`, `viewBox: "0 0 100 50"`, `strokeWidth: "0.25"`, `classes: "d1-chartGrid--lineStyle--dashed d1-chartGrid"`. После `Reset`: `lineCount: 7`, `viewBox: "0 0 200 100"`, `strokeWidth: "0.5"`, `solid` + `showBaseline`. | ![TC-INT-001](./screenshots/TC-INT-001-chrome-interactive.png) |
| `TC-INT-002` | Интеграция с `D1Chart`, наследование и переопределение через слот | ✅ | Chrome `159` и Firefox `162`: `demo-grid-chart-context` — `dashed` + `showBaseline` (7 линий); `demo-grid-slot-inherit` — унаследовал `dashed` + `showBaseline` (7 линий, `hasBottomEdgeLine: false`, `firstStrokeWidth: 0.5`); `demo-grid-slot-override` — `dotted`, `border-bottom-width: 0px`, `gridVisibility: y` (4 линии, `hasBottomEdgeLine: true`, `firstY1: 100%`). | — |
| `TC-INT-003` | Жизненный цикл Mount / Unmount | ✅ | Chrome и Firefox: при размонтировании `demo-grid-lifecycle` отсутствует (`unmountedPresent: false`), при повторном монтировании возвращается с `dashed`, `showBaseline`, 7 `<line>`. | — |

### BND

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пользовательские `gridLines` (ноль, отрицательные границы, `line: false`) и `padding` | ✅ | Chrome и Firefox: `demo-grid-custom-lines` — 6 линий (`hasBottomEdgeLine: false`, `hidden` исключена); `demo-grid-padding` — 9 линий (`hasBottomEdgeLine: false`, `firstX1="10%"`, `firstY1="12%"`, `viewBox="0 0 400 180"`); `demo-grid-padding-y` (`paddingY=8, paddingTop=6`) — 6 линий (`hasBottomEdgeLine: false`, `y1="20%"`, `y2="92%"`). | ![TC-INT-001](./screenshots/TC-INT-001-chrome-interactive.png) |
| `TC-BND-002` | Вырожденные и экстремальные параметры | ✅ | Chrome и Firefox: `equalBounds` — 2 линии на `50%`; `empty` — 0; `singleTick` — 0; `invalidResolution (0 → 1)` — `viewBox="0 0 300 150"`, `stroke-width="1"`, 6 линий (`hasBottomEdgeLine: false`); `padding50` — 5 линий на `50%` без предупреждений Vue; `dense` — 25 линий (`hasBottomEdgeLine: false`). | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) |

### RSP

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Вьюпорты `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | Chrome: `1440/1440`, `768/768`, `375/375`, `320/320` (`ok: true`). Firefox: `1425/1440`, `753/768`, `360/375`, `305/320` (`ok: true`). | ![TC-RSP-001 375](./screenshots/TC-RSP-001-chrome-375x812.png) ![TC-RSP-002 320](./screenshots/TC-RSP-002-chrome-320x568.png) |
| `TC-RSP-002` | Проверка в iOS Simulator (Mobile Safari) | ⏭️ | Пропущено: утилита `xcrun simctl` не установлена в текущем окружении. | — |

### A11Y

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Декоративная семантика и `axe-core` | ✅ | Chrome и Firefox: у всех 31 `.d1-chartGrid` установлены `aria-hidden="true"` и `pointer-events: none`. `axe-core` (WCAG 2A / 2AA / 2.2 AA, Chrome): **0 нарушений**. | — |
| `TC-A11Y-002` | Режим `forced-colors: active` | ✅ | Chrome: `borderBottomColor: rgb(255, 255, 255)`, `lineStroke: rgb(255, 255, 255)`. Визуально подтверждено отсутствие двойной/наложенной нижней линии на `solid`/`dashed`/`dotted` при `showBaseline: true`. | ![TC-A11Y-002](./screenshots/TC-A11Y-002-chrome-forced-colors.png) |

### LOG

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Отсутствие ошибок и предупреждений | ✅ | Chrome `159`: 0 `console.error`, 0 `console.warn`, 0 `pageerror`. Firefox `162`: 0 `console.error`, 0 `console.warn`, 0 `pageerror`. Встроенный браузер: 0 ошибок/предупреждений. | — |

## 3. Смежная регрессия (`test-chart-regression.mjs`)

- **`/component-chart`** (Chrome `159` и Firefox `162`): 68 `.d1-chartGrid` (все `aria-hidden="true"`), `standaloneGridLines: 7`, `propOverrideGridClasses: "d1-chartGrid--lineStyle--dashed d1-chartGrid"`; известные предсуществующие особенности страницы (`overflow1440: true`, `zeroSizeGridSvgs: 2`) без изменений.
- **`/component-chart-bar-simple`** (Chrome `159` и Firefox `162`): 13 экземпляров, 6 базовых элементов, интерактивное переключение процентов и `maxItems: 3` работает корректно, `overflow1440: false`.
- **Storybook (`D1Chart*`)**: 8/9 файлов (14/15 тестов) прошли, `D1ChartGrid.stories.ts` — **7/7**; единственное предсуществующее падение — заглушка `D1ChartBarSimple.stories.ts` (`Cannot read properties of undefined (reading 'length')`).

## 4. Аудит

- **Дефектов компонента `ChartGrid` (`D1ChartGrid`) не выявлено.** Исправление перекрытия `y = 100%` с `showBaseline` подтверждено в Chrome `159`, Firefox `162`, встроенном браузере и на скриншотах (светлая тема, тёмная тема, `forced-colors: active`).
- **Наблюдение по тёмной теме:** линии в `.d1-dark` используют `sys.opacity.border = 0.16` (`rgba(248, 250, 252, 0.16)`) — выглядят приглушёнными на тёмном фоне, как и задано токенами.
- **Наблюдение по шрифту иконок на скриншотах:** иконка «Back» в шапке демо-приложения отображается как `v_` в изолированном SPA-стенде без внешней загрузки Google Fonts Material Icons (не относится к `ChartGrid`).

## 5. Активные дефекты

Нет.

## Регрессионный прогон 2026-12-31 (изменения `ChartFocus` и `ChartOverlap`)

- **Ревизия:** `7e13a37af` и незакоммиченные изменения. **Окружение:** macOS, Chrome (Playwright, `channel: chrome`), демо на порту 5199.
- **Объём:** 32 автоматических проверок (один кейс может состоять из нескольких). Firefox, снимки тёмной темы и RTL по этому компоненту повторно не проверялись; WebKit и iOS Simulator не запускались (`simctl` недоступен).
- **Результат:** результаты на прежней и новой сборке совпадают; нарушений, вызванных изменениями, нет.
