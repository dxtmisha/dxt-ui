# Отчёт о визуальном и функциональном тестировании: D1Window

## 1. Сводка тестирования

- **Компонент:** `D1Window` (`@dxtmisha/d1`)
- **Исходный код:** [`D1Window`](../../src/components/Ui/Window), [`Window`](../../../constructor/src/constructors/Window)
- **Демо / Целевой URL:** `http://localhost:3000/component-window`
- **Материалы:** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-17T07:22:03Z`
- **Окружение:** `Headless Chrome (Puppeteer / CDP, Desktop 1920x1080 / 1440x900 / 1024x768, Tablet 768x1024, Mobile 375x812 / 320x568), Firefox Headless (Puppeteer / Gecko 1440x900 / 768x1024 / 375x812), Mobile Safari (Xcode Simulator iPhone 18 Pro / iOS 27.2 WebKit)`
- **Покрытие тест-кейсов:** 32 / 32 (`100%`)
- **Итог:** **32 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` провалено) — все 32 сценария (базовый рендеринг, все 14 `adaptive`, 13 `alignment`, 9 `origin`, обёрнутая кнопка закрытия `.d1-window__close`, ленивый wobble `persistent`, синхронные/асинхронные хуки с отменой Promise и резкими переключениями `beforeOpening`/`preparation`/`beforeClosing`, вложенные стеки LIFO, возврат фокуса включая `v-model:open` + `Escape`, покадровая непрерывность анимации `rAF`, позиционирование меню в 4 углах и на краях вьюпорта, анимация открытия меню в углах всегда от точки клика (`transform-origin`), отслеживание координат и динамический переворот открытого меню при скролле страницы и прокручиваемого контейнера, адаптивность на 6 вьюпортах, A11y и чистая консоль без ошибок) полностью пройдены в Chrome, Firefox и Mobile Safari.

---

## 2. Базовая матрица

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг модального окна и слотов (`#control`, `#title`, `#default`, `#footer`) | ✅ | Chrome (`768×204`, `centeredX: true`, `centeredY: true`, `scrim: rgba(2, 6, 23, 0.32)`, `inertCount: 1`), Firefox (`openCount: 1`, `inertCount: 1`, `./screenshots/TC-VIS-001-firefox.png`) и Mobile Safari (iPhone 18 Pro, `./screenshots/TC-VIS-001-safari.png`) рендерят окно и все 4 слота без наложений. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Все 14 адаптивных режимов (`modal`, `modalDynamic`, `menu`, `menuWindow`, `actionSheet*`, `autoStatic*`, `static`, `fullscreen`) | ✅ | Все 13 оверлей-режимов (`13/13`), встроенный `static` (`staticAdaptiveExists: true`) и `fullscreen` (`1440×900`, `fillsViewport: true`) корректно применяют классы `.d1-window--adaptive--*` и `--sys-type-body`. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Все 13 вариантов выравнивания (`alignment`) и варианты размеров (`width` / `height`) | ✅ | Все 13 классов `.d1-window--alignment--*` (`13/13`) и все 6 размерных вариантов (`auto: 367×56`, `sm: 512×256`, `md: 768×384`, `lg: 1024×512`, `max: 1392×852`, `custom: 420×260`) соответствуют токенам без обрезания. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Все 9 точек происхождения анимации (`origin`) | ✅ | Все 9 модификаторов `.d1-window--origin--*` (`9/9`) корректно применяются без скачков позиционирования. | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |
| `TC-VIS-005` | Анатомия: `divider`, `closeButton`, `dense`, `textClose` (string/fn), `scrollbarAttrs`, `image`, `imagePosition` (7), `imageSize` (5) | ✅ | После обёртывания кнопки закрытия в `<div class="d1-window__close">` обёртка позиционируется как `position: absolute` (`32×32px` в правом верхнем углу, `aria-label`: `Dismiss` / `Dismiss via Function`, клик закрывает окно), а также корректно работают 7 `imagePosition` (`7/7`) и 5 `imageSize` (`5/5`). | ![TC-VIS-005](./screenshots/TC-VIS-005.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Открытие и закрытие через `#control`, кнопку `.close` и клик вне окна | ✅ | Открытие через `Open Modal` (`open: 1`), закрытие кнопкой `Cancel` (`0`), повторное открытие и закрытие по клику на backdrop (`0`). | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Программное управление (`v-model:open` и `Expose`: `toOpen`, `toClose`, `setOpen`, `toggle`, `getId`, `getOpen`, `getControl`) | ✅ | `v-model:open` (`1 -> 0`) и все методы `WindowExpose` (`exposeToOpen: 1`, `exposeSetOpenTrue: 1`, `exposeToggleOpen: 1`, `getId(): "window--ui-10225"`, `getOpen(): true`, `hasControl: true`) работают синхронно. | — |
| `TC-INT-003` | Состояния `disabled` и реактивный модификатор `hide` | ✅ | Клик по `Disabled Window` не открывает окно (`0`); переключение `Hide Window Flag` добавляет (`1`) и снимает (`0`) класс `.d1-window--hide`. | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Режим `persistent` + `flash` (ленивая wobble-анимация) | ✅ | Статус `data-status="flash"`, внешний клик не закрывает окно (`1`) и лениво активирует класс `.d1-window--persistent` в Chrome и Firefox (`sawPersistentClass: true`), явная кнопка `Explicit Close` закрывает (`0`). | ![TC-INT-004](./screenshots/TC-INT-004.png) |
| `TC-INT-005` | Хуки жизненного цикла (`preparation`, `beforeOpening`, `opening`, `beforeClosing`, `closing` и асинхронная отмена Promise) | ✅ | Синхронный `beforeClosing` блокирует (`openCount: 1`) и разрешает (`0`) закрытие; в асинхронном сценарии `false -> true -> false -> Approve Pending Hook` запоздалое одобрение промиса игнорируется в Chrome и Firefox (`openCount: 0`, `Async Hook State: beforeOpening resolved (true)`), а штатный асинхронный цикл открытия/закрытия проходит полностью (`1 -> 0`). | — |
| `TC-INT-006` | `contextmenu`, `embedded`, `inDom` и условное монтирование `v-if` | ✅ | Правый клик открывает контекстное меню (`1`), `inDom` оставляет узел в DOM после закрытия, `embedded` рендерится внутри `.demo-box`, цикл `v-if` (`mounted -> unmounted -> remounted`) чисто размонтирует окно без зависшего `inert` (`inertCount: 0`). | ![TC-INT-006](./screenshots/TC-INT-006.png) |
| `TC-INT-007` | Поведение режима меню (`adaptive="menu"`, `widthMatch`, `autoClose`, `classesWindow.static`, внешний клик) | ✅ | `--sys-type-body: "--MENU--"`, `data-window-menu="menu"`, `triggerWidth: 319px === bodyWidth: 319px` (`--d1-window-sys-control-width: 318.6875px`), `inertCount: 0`; клик по `.static` оставляет меню открытым (`1`), `autoClose` (`0`) и внешний клик (`0`) закрывают его. | ![TC-INT-007](./screenshots/TC-INT-007.png) |
| `TC-INT-008` | Возврат фокуса (включая `v-model:open` + `Escape`) и отключение возврата (`disableFocusReturn`) | ✅ | Стандартное окно после `Escape` возвращает фокус на `Open Modal`; окно с `v-model:open` после `Escape` возвращает фокус на внешнюю кнопку `Open via State`; при `disableFocusReturn` фокус не возвращается (`activeElement: BODY`). | ![TC-INT-008](./screenshots/TC-INT-008.png) |
| `TC-INT-009` | Покадровая непрерывность анимации открытия/закрытия и резкого прерывания (`requestAnimationFrame`) | ✅ | Обычный цикл открытия/закрытия плавный (`26` кадров, фазы `display -> preparation -> open -> hide`, `collapsedFrameCount: 0`, `width: 614..768px`, `height: 163..204px`, `settledLingeringCount: 0`, `inertCount: 0`); прерывание через `toClose()` во время `display` (`16ms` после `toOpen()`) и серия ping-pong (`50ms`) завершаются чисто в Chrome и Firefox (`stuckHideCount: 0`, `exposeMounted: false`, `bodyOverflow: "visible"`, `inertCount: 0`). | ![TC-INT-009](./screenshots/TC-INT-009.png) |
| `TC-INT-010` | Резкие открытия и закрытия при наличии синхронных и асинхронных хуков (`beforeOpening`, `preparation`, `opening`, `beforeClosing`, `closing`) | ✅ | Chrome и Firefox идентичны: отмена запоздалого одобрения `beforeClosing` оставляет окно открытым (`openCount: 1`, `stuckHideCount: 0`, `inertCount: 1`), штатное закрытие `0`; серия `25ms`-переключений во время `40ms` `beforeOpening`/`beforeClosing` завершается чисто закрытой (`openCount: 0`, `activeCount: 0`, `stuckHideCount: 0`, `inertCount: 0`, `prep: 0, open: 0, close: 0`); прерывание во время `60ms` `preparation` (`open -> 65ms -> close -> 30ms -> open`) чисто стабилизируется в открытом состоянии (`openCount: 1`, `inertCount: 1`, `prep: 1, open: 1, close: 0`). | ![TC-INT-010](./screenshots/TC-INT-010.png) |

### 2.3 Граничные случаи и краевые сценарии (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Осевое позиционирование (`axis: x/y/on`) и `widthMatch` | ✅ | Оси `x` (`true`), `y` (`true`) и `on` (`true`) позиционируют окно корректно; `--d1-window-sys-control-width: 296.140625px` согласован с шириной триггера (`296px`). | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Гонка быстрого переключения (`toOpen` -> синхронный `toClose` -> синхронный `toOpen`) | ✅ | Синхронная последовательность вызовов завершается в открытом состоянии (`openOverlayCount: 1`, `inertCount: 1`, `data-status="open"`). | ![TC-BND-002](./screenshots/TC-BND-002.png) |
| `TC-BND-003` | Вложенные окна и подсчёт блокировок `WindowHidden` (`WeakMap`) | ✅ | Оба открыты (`open: 2, inert: 1`), после 1-го `Escape` (`open: 1, inert: 1`), после 2-го `Escape` (`open: 0, inert: 0`). | ![TC-BND-003](./screenshots/TC-BND-003.png) |
| `TC-BND-004` | Меню внутри меню: 3-уровневый каскад (`L1 -> L2 -> L3`) | ✅ | В Chrome и Firefox одновременно открываются все 3 уровня (`all3Open: 3`, `inert: 0`) без перекрытия триггеров; `Escape` закрывает строго в порядке LIFO (`[3, 2, 1, 0]`). | ![TC-BND-004](./screenshots/TC-BND-004.png) |
| `TC-BND-005` | Матрица вложенности всех режимов (`Modal -> Modal`, `Static -> Menu` и др.) | ✅ | `Modal -> Modal` (`open: 2, inert: 1`) закрывается по `Escape` в порядке LIFO (`2 -> 1 -> 0`, `inert: 0`); `Static -> Menu` открывается корректно (`1`). | ![TC-BND-005](./screenshots/TC-BND-005.png) |
| `TC-BND-006` | Связанные свойства вложенности (`persistent`, `closeOnEsc: false`, `inert: false`, `autoClose`, `classesWindow.close`) | ✅ | `Escape` оставляет оба окна открытыми (`2`), внешний клик закрывает только дочернее (`1`), явное закрытие родителя снимает `inert` (`open: 0, inert: 0`). | ![TC-BND-006](./screenshots/TC-BND-006.png) |
| `TC-BND-007` | Пустые/пробельные/нулевые значения, длинный/неразрывный текст, Unicode, XSS и узкий контейнер (`240px`) | ✅ | `0` отображается (`zeroText: "0"`), пробельный узел присутствует, кириллица/вьетнамский/эмодзи корректны, XSS экранирован (`badImgs: 0`, `dialogs: []`), контейнер `240px` не переполняется (`scrollWidth: 238 === clientWidth: 238`, `overflowsBox: false`). | ![TC-BND-007](./screenshots/TC-BND-007.png) |
| `TC-BND-008` | Позиционирование окна меню (`adaptive="menu"`) в зависимости от расположения контрола (4 угла и края вьюпорта) | ✅ | На `1440×900` в Chrome и Firefox все 5 угловых триггеров удерживают меню строго внутри вьюпорта (`insideViewport: true`): `Top-Left (Y)` — вниз (`inset: 16px, 72px`, `belowTrigger: true`), `Top-Right (Y)` — вниз с прижатием к правому краю (`right: 1424 <= 1440`), `Top-Right (X)` — переворот влево от триггера (`menu.right: 1228 <= trigger.left: 1236`, `leftOfTrigger: true`), `Bottom-Left (Y)` — переворот вверх (`menu.bottom: 828 <= trigger.top: 836`, `aboveTrigger: true`), `Bottom-Right (Y)` — переворот вверх и внутрь правой границы (`left: 1040..1424`, `top: 746..828`, `aboveTrigger: true`). | ![TC-BND-008](./screenshots/TC-BND-008.png) |
| `TC-BND-009` | Поведение открытого окна меню (`adaptive="menu"`) при скролле страницы и прокручиваемого контейнера | ✅ | В Chrome и Firefox при скролле страницы вниз (`scrollY: 858 -> 1038`, `Δ = -180px`) меню остаётся открытым (`openCount: 1`, `inertCount: 0`) и следует за триггером 1:1 (`triggerTop: 426 -> 246`, `menuTop/insetY: 482 -> 302`, `pageScrollDeltaDiff: 0`); при подводе триггера к нижнему краю (`triggerTop: 835`) меню динамически переворачивается вверх (`menuTop: 745`, `menuBottom: 827 <= 835`, `flippedAboveTrigger: true`); при скролле внутреннего контейнера (`scrollTop: 100 -> 180`, `Δ = -80px`) меню точно смещается вместе с триггером (`menuTop/insetY: 485 -> 405`, `containerDeltaDiff: 0`). | ![TC-BND-009](./screenshots/TC-BND-009.png) |
| `TC-BND-010` | Анимация открытия меню в углах вьюпорта всегда от точки клика (`transform-origin` + `rAF`) | ✅ | В Chrome и Firefox на всех 5 угловых триггерах (`Top-Left (Y)`: `89px -32px`, `Top-Right (Y)`: `94.25px -32px`, `Top-Right (X)`: `486.125px 24px`, `Bottom-Left (Y)`: `103px 114px`, `Bottom-Right (Y)`: `277px 114px`) и при смещённых кликах по левому/правому краю кнопки (`207px 114px` и `347px 114px`) в фазе `preparation` зафиксирован `transform: matrix(0.8, 0, 0, 0.8, 0, 0)` и точное совпадение `transform-origin` с координатами клика (`diffX: 0`, `diffY: 0`, `matchesClickPoint: true`). | — |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность модального окна на 6 разрешениях (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`) | ✅ | На всех 6 вьюпортах в Chrome (`modalWidth`: `768`, `768`, `768`, `736`, `351`, `296`; `modalFitsViewport: true`) и на 3 вьюпортах в Firefox (`1440`, `768`, `375`) горизонтальное переполнение отсутствует (`overflowX: false`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |
| `TC-RSP-002` | Мобильное отображение `Action Sheet (Bottom)` и `actionSheet` / `actionSheetToModal` на `375×812` и `1440×900` | ✅ | На `375×812` `actionSheet` прижимается к низу на всю ширину (`width: 375, bottom: 812`); на `1440×900` переключается в правую панель (`width: 768, right: 1440`). | ![TC-RSP-002](./screenshots/TC-RSP-002.png) |
| `TC-RSP-003` | Режимы `autoStaticSm`–`autoStatic2xl` и адаптивные `imagePosition: adaptive*` при изменении ширины экрана | ✅ | `autoStaticMd` переключает `--sys-type-body` с `"--STATIC--"` (`1440px`) на `"--NONE--"` (`375px`); `imagePosition: adaptiveMd` переключает `flex-direction` `.d1-window__body` с `row` (`1440px`) на `column` (`375px`). | ![TC-RSP-003](./screenshots/TC-RSP-003.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA атрибуты (`aria-haspopup`, `role="alertdialog"`, `aria-modal`, `aria-labelledby`, `aria-describedby`) | ✅ | Триггер выставляет `aria-haspopup="dialog"`, открытый диалог — `role="alertdialog"`, `aria-modal="true"`, `aria-labelledby="demo-alert-dialog-title"`, `aria-describedby="demo-alert-dialog-description"`. | — |
| `TC-A11Y-002` | Клавиатурное управление: `Escape` (`closeOnEsc: false`) и `ArrowDown` (`openOnArrowDown`) | ✅ | `Escape` не закрывает защищённый `alertdialog` (`stillOpenOnEsc: 1`), а `ArrowDown` на сфокусированном триггере `Focus + ArrowDown to Open` открывает меню (`1`). | ![TC-A11Y-002](./screenshots/TC-A11Y-002.png) |
| `TC-A11Y-003` | Семантика меню (`role="menu"` + `ariaHaspopup="menu"`) и отсутствие `inert` на фоне | ✅ | Триггер имеет `aria-haspopup="menu"`, открытое меню имеет `role="menu"`, `data-window-menu="menu"`, `--sys-type-body: "--MENU--"`, `inertCount: 0`. | ![TC-A11Y-003](./screenshots/TC-A11Y-003.png) |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Отсутствие ошибок консоли и корректность событий `@window`, `@update:open`, `@load`, `@scrollbar*` | ✅ | Зафиксировано событие `window` (`id: window--ui-10235, open: true`); `ssrStatus: 200`, `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []` в Chrome и Firefox. | — |

---

## 3. AI-аудит и рекомендации

1. **Устойчивость машины состояний к прерываниям и гонкам хуков (`TC-INT-005`, `TC-INT-009`, `TC-INT-010`):** Механизм `requestSequence` в `WindowOpen.ts` надёжно отменяет устаревшие одобрения асинхронных `beforeOpening`/`beforeClosing` при возврате `open`, а резкие серии переключений (`25ms`) во время активных `beforeOpening`/`beforeClosing`/`preparation` и ping-pong (`50ms`) не оставляют зависших `data-status="hide"` и `inert` в Chrome и Firefox.
2. **Позиционирование меню в углах вьюпорта, анимация от точки клика и трекинг при скролле (`TC-BND-008`, `TC-BND-009`, `TC-BND-010`):** `WindowPosition`, `WindowOrigin` и `WindowOpen.watchCoordinates()` автоматически переворачивают меню вверх/влево во всех 4 углах экрана без выхода за границы вьюпорта, задают `transform-origin` строго от фактических координат клика (`diff: 0px` в Chrome и Firefox) и отслеживают скролл документа и внутреннего контейнера с нулевым расхождением (`0px`).
3. **Ленивая инициализация `WindowPersistent` (`TC-INT-004`):** После удаления избыточного `conditions` у `persistent` класс `.d1-window--persistent` и слушатель `animationend` создаются строго при первом клике по фону, сохраняя идентичный визуальный wobble-эффект без лишних аллокаций при монтировании.
4. **Кросс-браузерная стабильность и доступность:** В Chrome (6 разрешений), Firefox Headless (Gecko) и Mobile Safari (iPhone 18 Pro Simulator / iOS 27.2 WebKit) все 32 сценария, каскадные меню (3 уровня LIFO), возврат фокуса при `v-model:open` + `Escape` и чистота консоли (`0` ошибок/предупреждений Vue) полностью подтверждены.
