# TableItem: отчёт о тестировании

## 1. Итог

- Цель: `src/constructors/TableItem`, `D1TableItem`, `http://localhost:3000/component-table-item`, ревизия `108358559` + локальные правки.
- Дата: 2026-12-25. macOS. Chrome 159.0.8154.113, Firefox 162.0.1, WebKit 27.2.
- Результат: **21 ✅ / 2 ⚠️ / 0 ❌** (регрессионный прогон и iOS Simulator).
- Не проверено: реальные устройства (iOS проверен только в симуляторе), скринридер, forced-colors на реальной Windows (только эмуляция), системный zoom, `TableFlexItem` / `TableHeaderItem`, `TableItemInclude` в браузере (покрыт только unit-тестами). Скриншоты просмотрены выборочно, остальное сравнивалось по замерам.
- Демо: расширены sticky-примеры (20 строк, оба направления прокрутки, отдельный блок `stickyTop`).
- Повторная проверка `TC-INT-004…006` выполнена после пересборки `constructor` и `d1`.

## 2. Матрица

### VIS

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-VIS-001` | Базовый рендер, align, alignVertical, разделители | ✅ | left/center/right; top/middle/bottom при высоте 96px; разделители 1px отключаются пропсами. Три движка | ![](./screenshots/TC-VIS-001-page-1440-chromium.png) |
| `TC-VIS-002` | RTL | ✅ | align left/right логически меняются местами, закреплённая колонка уходит вправо | ![](./screenshots/TC-VIS-002-rtl-firefox.png) |
| `TC-VIS-003` | Тёмная тема | ✅ | Текст и разделители читаемы (осмотрен Chromium) | ![](./screenshots/TC-VIS-003-dark-chromium.png) |

### INT

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-INT-001` | selected / disabled, мышь и клавиатура | ✅ | Фон и цвет меняются вместе с кнопками демо, Enter работает; `aria-selected` у `td` намеренно отсутствует | — |
| `TC-INT-002` | labelClamp при ширине 375 | ✅ | Высота метки 40px → 136/137/116px после отключения (Chromium/Firefox/WebKit) | — |
| `TC-INT-003` | isSkeleton, mount/unmount | ✅ | Скелетон отображается; таблица удаляется и возвращает 6 ячеек | ![](./screenshots/TC-INT-003-skeleton-chromium.png) |
| `TC-INT-004` | Закреплённый угол при вертикальной прокрутке | ✅ | На пересобранном `d1` сверху corner в трёх движках | ![](./screenshots/TC-INT-007-sticky-both-light-chromium.png) |
| `TC-INT-005` | Фон закреплённой сверху ячейки | ✅ | Непрозрачный surface, светлая и тёмная темы | ![](./screenshots/TC-INT-007-sticky-top-light-chromium.png) |
| `TC-INT-006` | selected + stickyLeft | ✅ | surface плюс градиент цвета выбора; три движка | ![](./screenshots/TC-INT-007-sticky-both-dark-chromium.png) |
| `TC-INT-007` | value → data-value, keyItem → ключ рендеринга | ✅ | `data-value` на демо: standard и 0; лишних атрибутов `value` / `keyitem` нет; три движка | — |
| `TC-INT-008` | tag=th: aria-selected по переключателю | ✅ | true → атрибут снят → true; три движка | ![](./screenshots/TC-INT-008-header-selected-chromium.png) |
| `TC-INT-009` | stickyTop: прокрутка с клавиатуры | ✅ | Стрелки и PageDown прокручивают область, заголовок остаётся сверху и непрозрачен; три движка | ![](./screenshots/TC-INT-009-sticky-top-only-chromium.png) |

### BND

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-BND-001` | 0, пустая строка, пробелы, Unicode, HTML-строка | ✅ | 0 выводится, HTML экранирован (img: 0) | — |
| `TC-BND-002` | colspan, rowspan, tag=th | ✅ | Атрибуты TH/TD соответствуют пропсам | — |
| `TC-BND-003` | labelClamp и длинное слово без пробелов | ✅ | `overflow-wrap: anywhere`, узкая таблица 246px вместо 785px, метка в 2 строки; три движка | — |

### RSP

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-RSP-001` | 1440 / 768 / 375 / 320 | ✅ | Горизонтального переполнения страницы нет; широкие таблицы прокручиваются внутри групп демо | ![](./screenshots/TC-RSP-001-320-webkit.png) |
| `TC-RSP-002` | Safari на iOS Simulator (iPhone 18 Pro, iOS 27.3) | ✅ | Раскладка, отключение labelClamp касанием, закрепление при прокрутке пальцем (угол и заголовок сверху), тёмная тема и RTL. До загрузки скриптов dev-сервера страница секунды показывается без стилей | ![](./screenshots/TC-RSP-002-ios-dark-rtl.png) |

### A11Y

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-A11Y-001` | axe по странице демо | ✅ | После исправления `aria-allowed-attr` нет; `td[aria-selected]`: 0; три движка | — |
| `TC-A11Y-002` | Замечания axe по самой демо-странице | ⚠️ | heading-order: разметка демо, не компонент | — |
| `TC-A11Y-003` | forced-colors: selected и disabled | ✅ | Сначала ❌ (состояния неотличимы); после правки у выбранной рамка, у отключённой серый текст (Chromium, Firefox). WebKit режим не эмулирует | ![](./screenshots/TC-A11Y-003-forced-colors-chromium.png) |
| `TC-A11Y-004` | Интервалы текста WCAG 1.4.12, 720px | ✅ | Горизонтальной прокрутки страницы и обрезанных ячеек без labelClamp нет; три движка | — |

### LOG

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль | ⚠️ | Ошибок компонента нет. Dev-сервер демо отдаёт скрипт Vite перед `<!DOCTYPE html>`, поэтому страница во всех трёх движках в Quirks Mode (Firefox предупреждает). В обычном режиме (подмена ответа в тесте) все 220 ячеек совпадают по размерам и стилям | — |
| `TC-LOG-002` | Гидратация | ✅ | Сообщений о расхождении в трёх движках нет. Ранний сбой был из-за устаревших dist и исправлен пересборкой | — |

## 3. Аудит

Выравнивание, разделители, состояния, слоты и граничные значения ведут себя одинаково в трёх движках. Выбор одиночной ячейки данных передаётся только цветом: ARIA для него в обычной таблице нет, скринридер узнаёт о выборе по строке (`TableRecord`).

## 4. Активные дефекты

Активных дефектов нет.

Регрессия: `TC-INT-004…006` и `TC-A11Y-001` провалились и исправлены 2026-12-25.


---

## Регрессионный кроссплатформенный прогон (2026-12-26)

- **Стенд:** `http://127.0.0.1:4186/component-table-item` (`Chrome 159`, `Firefox 162`, `WebKit 27.2`).
- **Результат:** `0` ошибок консоли/`pageerror`, `overflow: false` на `1920×1080`..`320×568`, Light/Dark/RTL, `axe-core` **`0` нарушений внутри `D1TableItem`** (Light & Dark). `count: 220`, `selected: 11`, `disabled: 2`, `stickyTop: 9`, `stickyLeft: 21`, `dividerX: 218`, `dividerY: 218`, `labelClamp: 2`, `tdWithAriaSelected: 0`.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в окружении; проверка на нативном iOS Simulator не выполнялась.
- **Скриншоты:** `REG-TableItem-chrome-light-1440x900.png`, `REG-TableItem-chrome-dark-1440x900.png`, `REG-TableItem-chrome-rtl-1440x900.png`, `REG-TableItem-chrome-forced-colors.png`.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Код сущности перепроверен вместе с `Table` / `TableFlex`; новых дефектов нет.
