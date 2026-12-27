# TableFlexItem: отчёт о тестировании

## 1. Итог

- Цель: `src/constructors/TableFlexItem`, `D1TableFlexItem`, `http://localhost:3000/component-table-flex-item`, ревизия `787614439` + локальные правки.
- Регресс: повторный полный прогон на `http://127.0.0.1:4173`; добавлены TC-INT-009 — TC-INT-012.
- Третий прогон на `http://127.0.0.1:4180` после правки `headerTop` (`StickyInclude`): все прежние кейсы с тем же результатом; добавлены TC-INT-013, TC-INT-014, TC-RSP-007. Найдена и исправлена ошибка самой правки (TC-INT-013).
- Четвёртый прогон 2026-12-26 после удержания `stickyTop`-строк в `Table` / `TableFlex` (`TableStickyRows`) и отключения lazy для таких строк: повторены TC-INT-009 — TC-INT-011, добавлены TC-INT-015, TC-RSP-008. Настоящие `D1TableFlex` и `D1Table` в Chromium, Firefox, WebKit (Standards Mode, отдельно Quirks Mode).
- Пятый прогон 2026-12-26 по замечанию разработчика «качаются таблица и закреплённая строка»: добавлен TC-INT-016, повторены все сценарии в трёх движках.
- Шестой прогон 2026-12-26 по записи разработчика «заголовок сломался» (iOS Simulator): добавлен TC-INT-017, повторены все сценарии в трёх движках. В `packages/demo/index.html` добавлен `<!DOCTYPE html>`: демо в dev-режиме открывалось в Quirks Mode.
- Дата: 2026-12-25. macOS. Chrome 159.0.8154.113, Firefox 162.0.1, WebKit 27.2. iPhone 18 Pro (iOS Simulator).
- Результат: **34 ✅ / 7 ⚠️ / 0 ❌**.
- Ширины: 1440, 768, 720, 500, 375, 320. Данные: статические значения демо, запросов к серверу нет.
- Не проверено: реальные устройства, скринридер, forced-colors на реальной Windows, системный zoom, production-сборка демо.

## 2. Матрица

### VIS

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-VIS-001` | Базовый рендер: метка, описание, число, свой тег | ✅ | ячеек 4, роли cell, теги DIV/DIV/DIV/SPAN, ширины 320/320/320/319px | ![TC-VIS-001-chromium](./screenshots/TC-VIS-001-chromium.png) |
| `TC-VIS-002` | align left / center / right | ✅ | text-align left/center/right | ![TC-VIS-002-chromium](./screenshots/TC-VIS-002-chromium.png) |
| `TC-VIS-003` | alignVertical top / center / bottom | ✅ | отступ метки сверху top/center/bottom 7/41/74px, высота ячейки 96px, снизу у bottom 6px. До исправления все три стояли на 7px | ![TC-VIS-003-chromium](./screenshots/TC-VIS-003-chromium.png) |
| `TC-VIS-004` | colspan 2 и 3 | ⚠️ | ширины: 1→320, 2→632, 3→952px; граница колонки 3 в строках 1 и 2 расходится на 8.5px | ![TC-VIS-004-chromium](./screenshots/TC-VIS-004-chromium.png) |
| `TC-VIS-005` | dividerX / dividerY | ✅ | right/top d1:1px/1px d2:0px/1px d3:0px/1px d4:0px/1px d5:1px/0px d6:0px/0px d7:0px/0px d8:0px/0px | ![TC-VIS-005-chromium](./screenshots/TC-VIS-005-chromium.png) |
| `TC-VIS-006` | Вид selected и disabled | ✅ | selected bg rgba(30, 58, 138, 0.08); disabled color rgba(2, 6, 23, 0.36) | ![TC-VIS-006-chromium](./screenshots/TC-VIS-006-chromium.png) |
| `TC-VIS-007` | RTL | ✅ | text-align right/center/left; при прокрутке -250 закреплённая колонка справа, зазор 0px | ![TC-VIS-007-chromium](./screenshots/TC-VIS-007-chromium.png) |
| `TC-VIS-008` | Тёмная тема | ✅ | цвет текста rgba(2, 6, 23, 0.8) → rgba(248, 250, 252, 0.8); фон закреплённой ячейки rgb(30, 41, 59) | ![TC-VIS-008-sticky-chromium](./screenshots/TC-VIS-008-sticky-chromium.png) |

### INT

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-INT-001` | Переключение selected / disabled мышью и клавиатурой | ✅ | после включения aria-disabled=true, aria-selected=null, фон изменился; после выключения всё вернулось (мышь и клавиатура) | — |
| `TC-INT-002` | stickyLeft при горизонтальной прокрутке | ✅ | position sticky, scrollLeft 250: ID остаётся на 0px, соседняя колонка уехала 130→-120px. До исправления position был relative | ![TC-INT-002-chromium](./screenshots/TC-INT-002-chromium.png) |
| `TC-INT-003` | stickyTop при вертикальной прокрутке | ✅ | строка заголовка sticky; scrollTop 90, 120 и 179 (конец): смещение ячеек 0px, при scrollLeft 200 угол «ID» остаётся сверху и слева. iOS Safari: то же при прокрутке пальцем. До исправления заголовок уезжал | ![TC-INT-003-chromium](./screenshots/TC-INT-003-chromium.png) ![TC-INT-003-ios-sticky-top](./screenshots/TC-INT-003-ios-sticky-top.png) |
| `TC-INT-004` | Скелетон | ✅ | классов скелетона 4; после выключения 4 (класс остаётся от is-skeleton, активность задаёт обёртка), после включения 4 | ![TC-INT-004-chromium](./screenshots/TC-INT-004-chromium.png) |
| `TC-INT-005` | Mount / unmount | ✅ | ячеек 6 → 0 → 6 | — |
| `TC-INT-006` | Слоты default, description, context | ✅ | Custom Default Label / With Description SlotRendered via #description slot / With Context SlotVerified | ![TC-INT-006-chromium](./screenshots/TC-INT-006-chromium.png) |
| `TC-INT-007` | data-атрибуты | ✅ | data-index=meta, data-value=meta-value, data-colspan=2, data-rowspan=2, нативных colspan/rowspan нет | — |
| `TC-INT-008` | Соседние компоненты с той же основой | ⚠️ | Строки TableFlexRecord (в том числе ленивые) закрепляются вместе с ячейкой со stickyTop. Две колонки stickyLeft без настройки обе встают на 0px; с переменной ячейки --d1-tableFlexItem-sys-sticky-left вторая встаёт на 130px (три движка) | — |
| `TC-INT-009` | stickyTop в настоящей TableFlex с данными | ✅ | Chromium, Firefox, WebKit: строка на 0px при вертикальной и горизонтальной прокрутке, stickyLeft на 0px; без stickyTop строки не закрепляются. С headerTop строка стоит под шапкой | — |
| `TC-INT-010` | stickyTop в TableFlex с настройками по умолчанию (stickyScrollBottom) | ✅ | Три движка: строка на 0px в своей области, при прокрутке страницы и под headerTop, с --d1-sys-sticky-top: 40px на 40px; нижний скролл на месте и синхронен. То же в D1Table. Без CSS scroll-driven animations и в Quirks Mode работает скриптовый путь | — |
| `TC-INT-011` | stickyTop у ленивой строки в середине списка | ✅ | Строка со stickyTop больше не ленивая: строки 15 из 40 и 60 из 120 держатся и после прыжка мимо них. До исправления выгруженная строка теряла ячейки и не возвращалась | — |
| `TC-INT-012` | Соседние демо-страницы после правила для строки | ✅ | закреплённых строк 1 / 1 / 0, лишних нет, переполнения 0px, консоль чистая (три движка) | — |
| `TC-INT-013` | headerTop: выключить и снова включить кнопкой демо (TableFlex и Table) | ✅ | Chromium 159: сначала шапка вставала на 120px вместо 0px (режим определялся до обновления DOM), исправлено в `StickyInclude`; после исправления 0px. Firefox и WebKit: 0px | — |
| `TC-INT-014` | headerTop при настройках по умолчанию (stickyScrollBottom) в своей области прокрутки | ✅ | Chromium, Firefox, WebKit: при прокрутке 300px в углу остаётся шапка («ID», «NAME») | — |
| `TC-INT-015` | Длинная таблица: прокрутить за конец и вернуться | ✅ | Три движка и iOS Safari: после возврата строка снова сверху | — |
| `TC-INT-016` | Строка под headerTop и сама таблица не дрожат во время прокрутки (Chrome, покадрово, Quirks и Standards Mode) | ✅ | Строка на всех 106–117 кадрах на одной высоте с низом шапки; высота таблицы и положение строк не меняются. До исправления строка прыгала на 16px | — |
| `TC-INT-017` | Шапка с headerTop остаётся видимой во время прокрутки, когда её и строку удерживает TableStickyRows (iOS 27.3 Simulator, покадрово) | ⚠️ | Шапка есть на всех кадрах, на демо-странице шапка и строка неподвижны. До исправления шапка пропадала во время прокрутки, над строкой была дыра | На тестовой странице при резкой смене направления строка около 0,5 с заезжала под шапку на несколько пунктов. На реальном устройстве и при прокрутке скриптом (Quirks Mode, без анимации по прокрутке) не измерялось покадрово после исправления |

### BND

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-BND-001` | 0, пустая и пробельная метка | ✅ | 0 выводится; пустая метка: «Empty label»; пробельная метка: высота ячейки 49px | — |
| `TC-BND-002` | HTML-строка в метке | ✅ | HTML-строка выведена текстом, img нет | — |
| `TC-BND-003` | Длинное слово и Unicode | ✅ | длинное слово: ширина ячейки 133px без переполнения, высота метки 40px; Unicode и эмодзи целы | ![TC-BND-003-chromium](./screenshots/TC-BND-003-chromium.png) |
| `TC-BND-004` | labelClamp на узком экране | ✅ | при 375px метка без clamp 116px, с clamp 40px | ![TC-BND-004-chromium](./screenshots/TC-BND-004-chromium.png) |

### RSP

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-RSP-001` | Ширина 1440 и 768 | ✅ | переполнения нет, три движка | ![TC-RSP-1440-chromium](./screenshots/TC-RSP-1440-chromium.png) |
| `TC-RSP-002` | Ширина 375 | ✅ | переполнения нет, три движка | — |
| `TC-RSP-003` | Ширина 320 | ✅ | переполнения нет, три движка | ![TC-RSP-320-chromium](./screenshots/TC-RSP-320-chromium.png) |
| `TC-RSP-004` | Ячейки не выходят за свои рамки | ✅ | переполненных ячеек нет | — |
| `TC-RSP-005` | iOS Safari: раскладка, касание, прокрутка пальцем | ✅ | alignVertical, разделители, clamp, слоты, переключатели касанием и stickyLeft пальцем работают. До загрузки стилей dev-сервера страница кратко без оформления | ![TC-RSP-005-ios-layout](./screenshots/TC-RSP-005-ios-layout.png) ![TC-RSP-005-ios-sticky-left](./screenshots/TC-RSP-005-ios-sticky-left.png) ![TC-RSP-005-ios-states](./screenshots/TC-RSP-005-ios-states.png) |
| `TC-RSP-006` | iOS Safari: тёмная тема и RTL | ✅ | работает | ![TC-RSP-006-ios-dark-rtl](./screenshots/TC-RSP-006-ios-dark-rtl.png) |
| `TC-RSP-007` | iOS Safari: шапка headerTop в TableFlex при прокрутке пальцем | ⚠️ | После остановки шапка стоит сверху. Пока страница катится по инерции, она запаздывает: на одном снимке в движении её не было. Это скриптовый путь, правка его не меняла | ![TC-RSP-007-ios-header-top](./screenshots/TC-RSP-007-ios-header-top.png) |
| `TC-RSP-008` | iOS Safari: строка stickyTop при прокрутке пальцем (настоящая TableFlex, 90 строк, stickyScrollBottom) | ⚠️ | Строка остаётся сверху, в том числе после возврата из-за конца таблицы. Пока Safari меняет панели, около 0,5 с она дрожит по вертикали примерно на 7pt. headerTop вместе со строкой в симуляторе не проверялся | ![TC-RSP-008-ios-sticky-row](./screenshots/TC-RSP-008-ios-sticky-row.png) |

### A11Y

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-A11Y-001` | axe по странице демо | ⚠️ | нарушений у ячеек нет; остаются document-title и heading-order разметки демо. scrollable-region-focusable исправлен в демо | — |
| `TC-A11Y-002` | Интервалы текста WCAG 1.4.12 | ✅ | переполнение 0px, обрезанных ячеек 0 | — |
| `TC-A11Y-003` | forced-colors (Chromium, Firefox) | ✅ | selected: solid 2px; disabled color rgb(96, 0, 0) против rgb(0, 0, 0). WebKit режим не эмулирует | ![TC-A11Y-003-chromium](./screenshots/TC-A11Y-003-chromium.png) |

### LOG

| ID | Scenario | Status | Actual Result | Screenshot |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль за весь прогон | ⚠️ | Chromium и WebKit без сообщений; Firefox предупреждает о Quirks Mode: dev-сервер демо отдаёт скрипт перед `<!DOCTYPE html>` | — |

## 3. Аудит

Выравнивание, разделители, состояния, слоты и граничные значения ведут себя одинаково во всех трёх движках. До прогона не работали `stickyLeft` и `alignVertical`: оба исправлены в стилях конструктора.

Два заметных изменения после исправления: содержимое flex-ячеек по умолчанию теперь по центру по вертикали (значение `alignVertical` по умолчанию), и `stickyLeft` начал действовать в `TableFlex`.

## 4. Активные дефекты

Активных дефектов нет.

### Решено 2026-12-26

- TC-INT-017 (P1): в Safari шапку во время прокрутки прятало правило `data-sticky-scroll`, а закреплённая строка оставалась, и над ней была дыра. Теперь при наличии `stickyTop`-строк шапку удерживает тот же механизм, что и строки, и она не прячется. Без таких строк поведение прежнее.
- TC-INT-016 (P1): под `headerTop` строку двигал скрипт или анимация даже там, где CSS sticky работает, и в Quirks Mode она отставала от прокрутки. Теперь в этом случае строку держит сам браузер с отступом на высоту шапки. Отдельно демо-таблица с 28 ленивыми строками без `default-height` меняла высоту при прокрутке, в ней `lazy` выключен.
- TC-INT-010 (P1): `stickyTop` в `TableFlex` / `Table` с `stickyScrollBottom` не держался в Firefox и Safari, потому что `overflow-y: clip` у `ScrollSticky` там вычисляется как `hidden`. Строку теперь удерживает `TableStickyRows`: CSS scroll-driven animation, без поддержки скрипт. Нижний скролл не менялся.
- TC-INT-011: выгруженная lazy-строка со `stickyTop` теряла ячейки и переставала закрепляться. `TableFlexRecordLazy` такие строки не выгружает.

## 5. Замечания без провала

- На телефоне `TableFlex` из девяти колонок без прокрутки сжимает их так, что слова переносятся по буквам (`wrapAnywhere` в базе ячейки, было и раньше). Обход: дать таблице минимальную ширину внутри области прокрутки.
- Несколько строк `stickyTop` встают на одну и ту же высоту: более поздняя закрывает предыдущую, стопкой они не складываются.
- Под закреплённой строкой нет разделительной линии, поэтому проезжающая под ней строка визуально к ней прилегает.
- `stickyTop` закрепляет всю строку (`role="row"`): задавайте его всем ячейкам строки, иначе остальные будут прозрачными поверх прокручиваемого текста.
- Несколько колонок `stickyLeft`: смещение каждой следующей задаётся переменной `--d1-tableFlexItem-sys-sticky-left`, автоматически оно не считается.
- `colspan`: внутренние отступы считаются один раз на ячейку, поэтому границы колонок расходятся на 8,5px.
- `rowspan` выводится только как `data-rowspan`, во flex-строке ячейка выше не становится.


---

## Регрессионный кроссплатформенный прогон (2026-12-26)

- **Стенд:** `http://127.0.0.1:4186/component-table-flex-item` (`Chrome 159`, `Firefox 162`, `WebKit 27.2`).
- **Результат:** `0` ошибок консоли/`pageerror`, `overflow: false` на `1920×1080`..`320×568`, Light/Dark/RTL, `axe-core` **`0` нарушений внутри `D1TableFlexItem`** (Light & Dark). `count: 112`, `role="cell": 112`, `data-colspan: 2`, `alignContentCenter: "center"`, `stickyTop: 6`, `stickyLeft: 11`.
- **Примечание по iOS Simulator:** `xcrun simctl` недоступен в окружении; проверка на нативном iOS Simulator не выполнялась.
- **Скриншоты:** `REG-TableFlexItem-chrome-light-1440x900.png`, `REG-TableFlexItem-chrome-dark-1440x900.png`, `REG-TableFlexItem-chrome-rtl-1440x900.png`, `REG-TableFlexItem-chrome-forced-colors.png`.

## Регресс 2026-12-27

- Chrome `159` и Firefox `162` (headless): все `8` демо-страниц таблиц на `1440×900`, `320×568` и `375×812` в тёмной теме с RTL — переполнения страницы нет, ошибок в консоли `0`.
- Vitest `51` файл `383/383`; Storybook-проверки таблиц `49/49`; ESLint, `vue-tsc`, `vite build` — без ошибок.
- Код сущности перепроверен вместе с `Table` / `TableFlex`; новых дефектов нет.
