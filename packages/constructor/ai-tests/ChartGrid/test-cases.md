# Спецификация визуального и функционального тестирования: `ChartGrid` (`D1ChartGrid`)

## Цель
- **Компонент:** `ChartGrid` / `D1ChartGrid`
- **Конструктор:** `packages/constructor/src/constructors/ChartGrid/`
- **UI-обёртка:** `packages/d1/src/components/Ui/ChartGrid/`
- **Демо-страница:** `packages/demo/src/pages/components/DemoChartGridPage.vue` (`http://127.0.0.1:5199/component-chart-grid`)
- **Матрица окружений:** Chrome (Blink, headless Puppeteer + built-in browser), Firefox (Gecko, headless Puppeteer), Mobile Safari (iOS Simulator при наличии), вьюпорты `1440×900`, `768×1024`, `375×812`, `320×568`.

---

## VIS — Визуальное отображение

### [TC-VIS-001] Автономная отрисовка и отсутствие `viewBox="0 0 0 0"`
- **Приоритет:** P0
- **Шаги:** Открыть `/component-chart-grid`, проверить `demo-grid-baseline` и `demo-grid-explicit-size`.
- **Ожидаемый результат:** В `demo-grid-baseline` атрибут `viewBox` отсутствует, отрисовано 8 линий; в `demo-grid-explicit-size` установлен `viewBox="0 0 200 90"`, `stroke-width="0.5"`, отрисовано 9 линий.

### [TC-VIS-002] Стили линий (`solid`, `dashed`, `dotted`) и `showBaseline`
- **Приоритет:** P0
- **Шаги:** Проверить все 6 карточек в секции `Line Styles & Baseline`.
- **Ожидаемый результат:**
  - `solid`: `stroke-dasharray === 'none'`, `stroke-linecap !== 'round'`
  - `dashed`: `stroke-dasharray === '4px, 4px'` (или `'4px 4px'`), `stroke-linecap !== 'round'`
  - `dotted`: `stroke-dasharray === '1px, 3px'` (или `'1px 3px'`), `stroke-linecap === 'round'`
  - `showBaseline: true`: класс `d1-chartGrid--showBaseline`, `border-bottom-width > 0`
  - `showBaseline: false`: класс `d1-chartGrid--showBaseline` отсутствует, `border-bottom-width === '0px'`

### [TC-VIS-003] Режимы видимости осей (`gridVisibility`)
- **Приоритет:** P1
- **Шаги:** Проверить карточки `all`, `x`, `y`, `none` с `tickCountX=4`, `tickCountY=4`.
- **Ожидаемый результат:** Количество `<line>` равно `8` (`all`), `4` (`x`), `4` (`y`), `0` (`none`).

### [TC-VIS-004] Тёмная тема и RTL
- **Приоритет:** P1
- **Шаги:** Проверить карточки `demo-grid-dark` (`.d1-dark .d1-main`) и `demo-grid-rtl` (`dir="rtl"`).
- **Ожидаемый результат:** Линии и базовая линия видимы в тёмной теме; RTL-контейнер отображается без обрезания и наложений.

---

## INT — Интерактивное поведение

### [TC-INT-001] Переключение параметров и `Reset`
- **Приоритет:** P0
- **Шаги:** Последовательно нажать `vis: x`, `style: dashed`, `baseline: OFF`, `tickX: 8`, `res: 4`, `customLines: ON`, затем `Reset`.
- **Ожидаемый результат:** На каждом шаге обновляются реальные классы, число `<line>`, `stroke-width`, `viewBox` и диагностический вывод `Observed DOM`; после `Reset` состояние возвращается к исходному (`all`, `solid`, `true`, `tickX=4`, `tickY=4`, `res=2`, 8 линий).

### [TC-INT-002] Интеграция с `D1Chart` и переопределение через слот
- **Приоритет:** P1
- **Шаги:** Проверить `demo-grid-chart-context` и `demo-grid-slot-override`.
- **Ожидаемый результат:** Встроенная сетка `D1Chart` наследует `grid-line-style="dashed"`; слот `<D1ChartGrid grid-visibility="y" line-style="dotted" :show-baseline="false" />` переопределяет все три параметра.

### [TC-INT-003] Жизненный цикл Mount / Unmount
- **Приоритет:** P1
- **Шаги:** Нажать `btn-grid-toggle-mount` дважды.
- **Ожидаемый результат:** При размонтировании `demo-grid-lifecycle` исчезает из DOM; при повторном монтировании возвращается с 8 линиями и классом `d1-chartGrid--lineStyle--dashed`.

---

## BND — Граничные случаи

### [TC-BND-001] Пользовательские `gridLines` (ноль, отрицательные границы, `line: false`)
- **Приоритет:** P1
- **Шаги:** Проверить `demo-grid-custom-lines` и `demo-grid-padding`.
- **Ожидаемый результат:** В `demo-grid-custom-lines` ровно 6 линий (3 X + 3 Y; запись `hidden` с `line: false` пропущена); в `demo-grid-padding` `x1` у первой линии равен `10%`, `y1` равен `12%`.

### [TC-BND-002] Вырожденные и экстремальные параметры
- **Приоритет:** P1
- **Шаги:** Проверить `demo-grid-equal-bounds`, `demo-grid-empty`, `demo-grid-single-tick`, `demo-grid-invalid-resolution`, `demo-grid-padding-50`, `demo-grid-dense`.
- **Ожидаемый результат:** Равные границы центрируются на `50%` (2 линии); `empty` и `single-tick` дают `0` линий; `resolution=0` нормализуется к `1` (`stroke-width="1"`, `viewBox="0 0 300 150"`); `paddingX=50` даёт 5 линий без предупреждений о дублирующихся ключах; `dense` даёт 26 линий.

---

## RSP — Адаптивность

### [TC-RSP-001] Вьюпорты `1440×900`, `768×1024`, `375×812`, `320×568`
- **Приоритет:** P1
- **Шаги:** Проверить `document.documentElement.scrollWidth <= window.innerWidth` и видимость карточек на всех 4 вьюпортах.
- **Ожидаемый результат:** Горизонтальное переполнение страницы отсутствует, сетка корректно масштабируется в широких, средних и узких контейнерах.

### [TC-RSP-002] Проверка в iOS Simulator (Mobile Safari)
- **Приоритет:** P2
- **Шаги:** Открыть страницу в доступном iPhone-симуляторе и сделать скриншот.
- **Ожидаемый результат:** Страница и линии сетки корректно отрисовываются в Mobile Safari.

---

## A11Y — Доступность

### [TC-A11Y-001] Декоративная семантика и `axe-core`
- **Приоритет:** P1
- **Шаги:** Проверить `aria-hidden="true"`, `pointer-events: none` на всех `.d1-chartGrid` и запустить `axe-core`.
- **Ожидаемый результат:** Все `.d1-chartGrid` имеют `aria-hidden="true"` и `pointer-events: none`; по компоненту `ChartGrid` нарушений `axe-core` нет.

### [TC-A11Y-002] Режим `forced-colors: active`
- **Приоритет:** P1
- **Шаги:** Эмулировать `forced-colors: active` в Chrome и проверить вычисленные стили линий и базовой линии.
- **Ожидаемый результат:** Линии сетки и базовая линия остаются видимыми (системные цвета контрастности).

---

## LOG — Консоль и здоровье рантайма

### [TC-LOG-001] Отсутствие ошибок и предупреждений Vue/браузера
- **Приоритет:** P0
- **Шаги:** Собрать все `console.error`, `console.warn`, `pageerror` за всё время прогона.
- **Ожидаемый результат:** 0 ошибок, 0 предупреждений Vue (в том числе по дублирующимся ключам VNode).
