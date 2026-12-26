# Отчёт визуального и функционального тестирования: `ChartGrid` (`D1ChartGrid`)

## 1. Итог

- **Цель:** [конструктор](../../src/constructors/ChartGrid), [D1ChartGrid](../../../d1/src/components/Ui/ChartGrid), [демо-страница](../../../demo/src/pages/components/DemoChartGridPage.vue), `http://127.0.0.1:5199/component-chart-grid`.
- **Дата и ревизия:** 27.12.2026 (UTC+7), рабочий снимок поверх коммита `537387d99`.
- **Окружение:** macOS;
  - Chrome `159.0.8154.113` (Puppeteer headless, `deviceScaleFactor: 2`),
  - Firefox `162.0.1` (Puppeteer headless),
  - встроенный браузер (интерактивная проверка),
  - `axe-core` (WCAG 2A / 2AA / 2.2 AA).
- **Особенности запуска:** штатный SSR dev-сервер `packages/demo` с Nitro вернул HTTP 500 внутри песочницы (`connect EPERM 127.0.0.1:59234`). Для браузерного прогона использовался временный SPA-конфиг Vite вне репозитория на том же порту `5199` без изменения файлов проекта; продакшн-сборка `packages/demo` проверена отдельно.
- **Результат:** ✅ 12 / ⚠️ 0 / ❌ 0 / ⏭️ 1.
- **Не проверено:** **iOS Simulator (`xcrun simctl`) отсутствует в окружении** (`xcrun: error: unable to find utility "simctl"`), а также настольный Safari, реальное мобильное устройство, масштаб браузера 200% и скринридер.

## 2. Матрица прогона

### VIS

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Автономная отрисовка и отсутствие `viewBox="0 0 0 0"` | ✅ | Chrome `159` и Firefox `162`: `demo-grid-baseline` — `viewBox` отсутствует, 8 `<line>`, `stroke-width="1"`; `demo-grid-explicit-size` — `viewBox="0 0 200 90"`, 9 `<line>`, `stroke-width="0.5"`. | ![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-1440x900-light.png) ![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-1440x900-light.png) |
| `TC-VIS-002` | Стили линий (`solid`, `dashed`, `dotted`) и `showBaseline` | ✅ | Chrome и Firefox: `solid` → `dasharray: none`, `linecap: butt`; `dashed` → `4px, 4px`, `linecap: butt`; `dotted` → `1px, 3px`, `linecap: round`; атрибут `stroke-linecap` отсутствует на DOM; `showBaseline: true` → `border-bottom-width: 1px`, `false` → `0px`. | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-003` | Режимы видимости осей (`gridVisibility`) | ✅ | Chrome и Firefox: `all` → 8 линий, `x` → 4, `y` → 4, `none` → 0. | ![TC-VIS-001](./screenshots/TC-VIS-001-chrome-1440x900-light.png) |
| `TC-VIS-004` | Тёмная тема и RTL | ✅ | Chrome и Firefox: в `.d1-dark` линии `rgba(248, 250, 252, 0.16)`, базовая линия `rgba(226, 232, 240, 0.16)` (тонко, но различимо); в RTL (`dir="rtl"`) подпись выровнена справа, сетка отображается без обрезания. | ![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) ![TC-VIS-003 RTL Firefox](./screenshots/TC-VIS-003-firefox-1440x900-rtl.png) |

### INT

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переключение параметров и `Reset` | ✅ | Встроенный браузер, Chrome `159`, Firefox `162`: после нажатий `vis: x` → `dashed` → `baseline: OFF` → `tickX: 8` → `res: 4` → `customLines: ON` получено `lineCount: 11`, `viewBox: "0 0 100 50"`, `strokeWidth: "0.25"`, `classes: "d1-chartGrid--lineStyle--dashed d1-chartGrid"`. После `Reset`: `lineCount: 8`, `viewBox: "0 0 200 100"`, `strokeWidth: "0.5"`, `solid` + `showBaseline`. | ![TC-INT-001](./screenshots/TC-INT-001-chrome-interactive.png) |
| `TC-INT-002` | Интеграция с `D1Chart`, наследование и переопределение через слот | ✅ | Chrome `159` и Firefox `162`: `demo-grid-chart-context` — `dashed` + `showBaseline` (8 линий); `demo-grid-slot-inherit` (без пропсов) — унаследовал `d1-chartGrid--lineStyle--dashed`, `dasharray: 4px, 4px`, `showBaseline` (8 линий); `demo-grid-slot-override` — `dotted`, без `showBaseline` (`0px`), `gridVisibility: y` (4 линии). | — |
| `TC-INT-003` | Жизненный цикл Mount / Unmount | ✅ | Встроенный браузер, Chrome, Firefox: при размонтировании `demo-grid-lifecycle` отсутствует (`count: 0`), при повторном монтировании возвращается с `dashed`, `showBaseline`, 8 `<line>`. | — |

### BND

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пользовательские `gridLines` (ноль, отрицательные границы, `line: false`) и `padding` | ✅ | Chrome и Firefox: `demo-grid-custom-lines` — ровно 6 линий (`hidden` исключена); `demo-grid-padding` — 10 линий, первая линия `x1="10%"`, `y1="12%"`, `viewBox="0 0 400 180"`; `demo-grid-padding-y` (`paddingY=8, paddingTop=6`) — вертикальные линии строго `y1="20%"`, `y2="92%"`. | ![TC-INT-001](./screenshots/TC-INT-001-chrome-interactive.png) |
| `TC-BND-002` | Вырожденные и экстремальные параметры | ✅ | Chrome и Firefox: `equalBounds` — 2 линии на `50%`; `empty` — 0; `singleTick` — 0; `invalidResolution (0 → 1)` — `viewBox="0 0 300 150"`, `stroke-width="1"`, 7 линий; `padding50` — 5 линий на `50%` без предупреждений Vue о дублирующихся ключах; `dense` — 26 линий. | ![TC-VIS-002](./screenshots/TC-VIS-002-chrome-1440x900-dark.png) |

### RSP

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Вьюпорты `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | После добавления `min-width: 0` на `.demo-chart-grid-page__canvas` переполнение устранено на всех ширинах: Chrome `1440/1440`, `768/768`, `375/375`, `320/320`; Firefox `375×812`: `360/375`. | ![TC-RSP-001 375](./screenshots/TC-RSP-001-chrome-375x812.png) ![TC-RSP-002 320](./screenshots/TC-RSP-002-chrome-320x568.png) |
| `TC-RSP-002` | Проверка в iOS Simulator (Mobile Safari) | ⏭️ | Пропущено: утилита `xcrun simctl` не установлена в текущем окружении. | — |

### A11Y

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | Декоративная семантика и `axe-core` | ✅ | Chrome и Firefox: у всех `.d1-chartGrid` установлены `aria-hidden="true"` и `pointer-events: none`. `axe-core` (WCAG 2A / 2AA / 2.2 AA): **0 нарушений**. | — |
| `TC-A11Y-002` | Режим `forced-colors: active` | ✅ | Chrome: `borderBottomColor: rgb(255, 255, 255)` и `lineStroke: rgb(255, 255, 255)` — все линии и базовая линия чётко видны. | ![TC-A11Y-002](./screenshots/TC-A11Y-002-chrome-forced-colors.png) |

### LOG

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Отсутствие ошибок и предупреждений | ✅ | Chrome `159`: 0 `console.error`, 0 `console.warn`, 0 `pageerror`. Firefox `162`: 0 `console.error`, 0 `console.warn`, 0 `pageerror`. Встроенный браузер: 0 ошибок. | — |

## 3. Аудит

- **Дефектов компонента `ChartGrid` (`D1ChartGrid`) не выявлено.** Критичный баг невидимого SVG без `width`/`height` (`viewBox="0 0 0 0"`), жёстко заданный `stroke-linecap="round"` и оба `P3`-замечания (наследование `lineStyle` через слот `D1Chart` и вертикальные границы `linesX` при `paddingY > 0`) устранены и подтверждены в обоих браузерах.
- **Переполнение на `768×1024` (`TC-RSP-001`) устранено:** причина была в `min-width: 128px` у `DemoBox` на узкой колонке `md="2"`; добавление `min-width: 0` на `.demo-chart-grid-page__canvas` полностью убрало сдвиг (`768/768`).
- **Наблюдение по тёмной теме:** линии сетки в `.d1-dark` имеют токенную непрозрачность `sys.opacity.border = 0.16` (`rgba(248, 250, 252, 0.16)`) — визуально они заметно сдержаннее, чем в светлой теме, но остаются различимыми.
- **Наблюдение по шрифту иконок на скриншотах:** иконка «Back» в шапке демо-приложения отображалась текстом лигатуры `v_` при запуске без внешней загрузки Google Fonts Material Icons (особенность SPA-стенда в изолированной среде, не относится к `ChartGrid`).

## 4. Активные дефекты

Нет.
