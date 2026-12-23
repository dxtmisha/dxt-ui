# Спецификация визуального и функционального тестирования: Window (`D1Window`)

- **Цель тестирования:** `packages/constructor/src/constructors/Window`
- **Реализация UI:** `packages/d1/src/components/Ui/Window/D1Window.vue`
- **Демо-страница:** `http://localhost:3002/component-window` (`packages/demo/src/pages/components/DemoWindowPage.vue`)
- **Язык отчёта:** русский (технические идентификаторы, пути, ID кейсов и сообщения среды без перевода).

## Матрица покрытия

| Требование / контракт | Кейсы |
| --- | --- |
| Обзор страницы, базовые слоты (`#control`, `#title`, `#default`, `#footer`) | `TC-VIS-001`, `TC-VIS-002` |
| Адаптивные режимы (`modal`, `modalDynamic`, `menu`, `menuWindow`, `actionSheetBottom`, `actionSheetRight`, `actionSheet`, `actionSheetToModal`, `static`, `fullscreen`) | `TC-VIS-003`, `TC-VIS-006`, `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003` |
| Выравнивание (13 `alignment`), размеры (`auto`/`sm`/`md`/`lg`/`max`/`custom`), меню `width`, `widthMatch`, `image`/`imagePosition`/`imageSize`, `closeButton`/`divider`/`dense` | `TC-VIS-004`, `TC-VIS-005`, `TC-VIS-006` |
| Оси позиционирования (`x`, `y`, `on`), углы вьюпорта, трекинг скролла и высокий `modalDynamic` clamp | `TC-INT-003`, `TC-INT-004`, `TC-VIS-006` |
| Открытие/закрытие, `persistent`, `autoClose`, `classesWindow.static`/`close`, `contextmenu`, `Escape` LIFO, глубокая вложенность (`4` уровня + sibling + `embedded`) и зависимость закрытия от места клика | `TC-INT-001`, `TC-INT-002`, `TC-INT-007`, `TC-INT-008` |
| Переключение `A -> B` (`WindowFlash`), `transitionend` дочернего элемента, `Tab` rAF, отмена `beforeOpening` при повторном `set(true)` | `TC-INT-006`, `TC-INT-009` |
| Жизненные циклы (`staticMode` toggle, `embedded`, `inDom`, `v-if`), хуки (`preparation`, `beforeOpening`, `opening`, `beforeClosing`, `closing`), `v-model:open`, `v-model:model-open`, `expose` | `TC-INT-005`, `TC-INT-006` |
| Граничные значения (`''`, пробелы, `0`, длинный неразрывный текст, Unicode/emoji, XSS, узкий контейнер) | `TC-BND-001` |
| Адаптивность и мобильная версия (`1440×900`, `768×1024`, `375×812`, `320×568`, coarse pointer `closeMobileHide`, scroll lock, меню clamp) | `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003`, `TC-RSP-004` |
| Доступность (ARIA роли, `aria-label` + split attrs, `aria-modal`, фокус `<input>`, фоновый `<input>` guard, `forced-colors`, `prefers-reduced-motion`, RTL `padding-inline-end`) | `TC-A11Y-001`, `TC-A11Y-002`, `TC-A11Y-003`, `TC-A11Y-004`, `TC-A11Y-005` |
| Здоровье рантайма (консоль, предупреждения Vue, сеть) и SSR-изоморфизм | `TC-LOG-001`, `TC-LOG-002` |

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Обзор демо-страницы (`1440×900`)
- Priority: P1
- Steps:
  1. Открыть `http://localhost:3002/component-window` при `1440×900`.
  2. Проверить отсутствие наложений, горизонтального скролла страницы и корректную загрузку шрифтов/стилей.
- Expected result: Все группы демо-страницы отрисованы аккуратно, `scrollWidth <= clientWidth`.
- Evidence: Скриншот обзора страницы, геометрия `documentElement`.

### [TC-VIS-002] Базовое модальное окно и все слоты (`1440×900`)
- Priority: P0
- Steps:
  1. Нажать `Open Modal`.
  2. Проверить наличие `.d1-window[data-status="open"]`, скрима, `#title`, `#default`, `#footer`, геометрию тела окна и кнопки закрытия.
  3. Снять скриншот и закрыть через `Cancel`.
- Expected result: Центрированное окно шириной `768px` (`md`), затемнённый фон, видимые заголовок, тело и футер.

### [TC-VIS-003] Адаптивные режимы (`menu`, `actionSheetRight`, `actionSheetBottom`, `fullscreen`, `modalDynamic`, `static`)
- Priority: P1
- Steps:
  1. Последовательно открыть `Adaptive: menu`, `Adaptive: modalDynamic`, `Adaptive: actionSheetRight`, `Adaptive: actionSheetBottom`, `Fullscreen Mode`.
  2. Замерить bounding box `.d1-window__body`, `position`, `border-radius`, `padding`, `background-opacity`.
  3. Проверить статическое окно `Adaptive: static` в обычном потоке документа.
- Expected result: Каждый режим соответствует токенам `styleToken.scss`; у `menu` фон прозрачный, у `actionSheetRight` высота `100%` у правого края, у `actionSheetBottom` ширина `100%` у нижнего края, у `fullscreen` `100%×100%`.

### [TC-VIS-004] Размеры (`auto`, `sm`, `md`, `lg`, `max`, `420x260px`) и выравнивания (`alignment`)
- Priority: P1
- Steps:
  1. Открыть окна с пресетами `auto`, `sm`, `md`, `lg`, `max`, `420x260px` и замерить размеры `.d1-window__body`.
  2. Проверить крайние выравнивания `topLeft`, `topFull`, `rightFull`, `bottomFull`, `leftFull`, `bottomRight`.
- Expected result: `sm=512px/256px`, `md=768px/384px`, `lg=1024px/512px`, `custom=420px/260px`, `max` ограничен safe padding.

### [TC-VIS-005] Анатомия: `divider`, `closeButton`, `dense`, `scrollbar`, `image`, `imagePosition`, `imageSize`, `widthMatch`
- Priority: P1
- Steps:
  1. Открыть `Dividers + Close + Dense + Scrollbar`, `Image Pos: left` (`sm`), `Image Size: half`, `Match Control Width (Width Match)`.
  2. Проверить позицию кнопки `×` (не перекрывает текст/границы), рендер изображения и совпадение `min-width` меню с шириной триггера.
- Expected result: Все элементы корректно скомпонованы, без клиппинга и наложений.

### [TC-VIS-006] Регрессия ширины в режиме меню (`auto`, `420px`, `max`) и высокий `modalDynamic` (`top >= 0`)
- Priority: P1
- Steps:
  1. Открыть `Menu Width: auto` и `Menu Width: 420px (Custom)` — замерить ширину `.d1-window__body` и убедиться, что `420px` не уменьшено вдвое через `menuSizeMultiplier: 0.5`.
  2. Прокрутить страницу вниз и открыть `Tall ModalDynamic + Child Transition`, замерить `body.getBoundingClientRect().top` и CSS `--d1-window-sys-location`.
- Expected result: `Menu Width: 420px` имеет ширину `420px` (`auto` зависит от контента), высокий `modalDynamic` прижат не выше `top >= 0` (без ухода за верхний край вьюпорта).

## INT — Функциональное поведение и состояния

### [TC-INT-001] Вложенные окна, каскадные меню (3 уровня) и Escape LIFO
- Priority: P0
- Steps:
  1. Открыть `Nested Windows & Escape LIFO` → `Open Child Window`.
  2. Нажать `Escape` дважды, проверяя порядок закрытия.
  3. Открыть `Open Cascade Menu (3 Levels)` → L2 → L3, проверить `classesWindow.static` (не закрывает меню) и лист L3 (`autoClose`).
- Expected result: `Escape` закрывает строго верхнее окно (LIFO); `static` удерживает меню открытым.

### [TC-INT-002] `persistent` (wobble + flash), `autoClose`, `contextmenu`, `disabled`
- Priority: P1
- Steps:
  1. Открыть `Persistent (Wobble + Flash)`, кликнуть по скриму и нажать `Escape` — окно должно остаться открытым и добавить класс `d1-window--persistent`. Закрыть кнопкой `Explicit Close`.
  2. Открыть `Auto Close on Content Click`, кликнуть по кнопке внутри — окно закрывается.
  3. Сделать правый клик по `Right Click Me (Context Menu)` (и проверить, что обычный левый клик не открывает).
  4. Проверить, что `Disabled Window` не открывается.
- Expected result: Все режимы работают согласно контракту.

### [TC-INT-003] Угловое позиционирование меню (флипы у краёв вьюпорта)
- Priority: P1
- Steps:
  1. Нажать `Show Corner Triggers`.
  2. Открыть меню в Top-Left, Top-Right (Y и X), Bottom-Left, Bottom-Right.
  3. Замерить bounding box меню и убедиться, что оно полностью внутри `[0, viewportWidth] × [0, viewportHeight]`.
- Expected result: Меню разворачивается внутрь вьюпорта без выхода за границы экрана.

### [TC-INT-004] Трекинг скролла страницы и вложенного контейнера
- Priority: P2
- Steps:
  1. Открыть `Open Page-Scroll Menu`, прокрутить страницу на `150px` вниз, сравнить координаты триггера и меню.
  2. Открыть `Open Container-Scroll Menu`, прокрутить `.demo-window-page__scroll-box`, сравнить координаты.
- Expected result: Позиция меню синхронно следует за триггером.

### [TC-INT-005] `embedded`, `inDom`, `v-if` и реактивное переключение `staticMode`
- Priority: P1
- Steps:
  1. Открыть `Open Embedded Window`, убедиться, что `.d1-window` внутри родительского контейнера, а не в `[data-window-teleport]`.
  2. Открыть и закрыть `SSR Persistent inDom Window` — после закрытия DOM-узел остаётся в `[data-window-teleport]`.
  3. Переключить `Toggle Lifecycle Mount` (`true → false → true`).
  4. Переключить `Switch to Inline (staticMode: true)` и обратно.
- Expected result: Все режимы жизненного цикла корректно монтируют, обновляют и очищают DOM без утечек и ошибок.

### [TC-INT-006] Хуки, `v-model:open`, `v-model:model-open`, `expose` и события
- Priority: P1
- Steps:
  1. В `Lifecycle Hooks` переключить `Allow Close: false`, открыть `Guarded Window`, нажать `Try Close` — окно не закрывается. Затем нажать `Allow & Close` → `Try Close`. Попытаться закрыть через `Escape` при `Allow Close: false` и затем проверить, работает ли `Escape` после `Allow Close: true` (проверка P1 бага `WindowEsc`!).
  2. Протестировать `v-model:open` (`Open via State`) и методы `expose` (`toOpen`, `toClose`, `setOpen`, `toggle`).
  3. Открыть `Trigger Window Events` и проверить лог событий (`window`, `update:open`, `load`, скроллбар).
- Expected result: Все события и привязки синхронны; `Escape` остаётся рабочим после отклонённого `beforeClosing`.

### [TC-INT-007] Глубокая вложенность (`4` уровня + соседние меню + `embedded`) и закрытие по месту клика
- Priority: P0
- Steps:
  1. Открыть `Deep Mixed Cascade (4 Levels + Embedded)` последовательно до `L4` (`L1 Modal → L2 Menu → L3 Menu → L4 Menu`), всего `4` открытых окна (`L4` сконфигурировано с `:auto-close="true"`, `L2`/`L3` — без `:auto-close`).
  2. В `L4` (`:auto-close="true"`) кликнуть `L4 Stay Open (.static)` — все `4` остаются открыты; затем кликнуть по обычной области/заголовку `L4` или `L4 Leaf Action (autoClose)` — `L4` закрывается (`autoClose`).
  3. Снова открыть `L4`, затем кликнуть в пустую область родителя `L3` (`deep-l3-body-area`, без `:auto-close`) — закрывается только `L4`, а `L1..L3` (`3`) остаются открытыми.
  4. Снова открыть `L4`, кликнуть по области родителя `L1` (`deep-l1-body-area`) — закрываются `L2`, `L3`, `L4`, остаётся открытым только `L1` (`1`).
  5. Открыть `L2`, затем кликнуть триггер соседа `Open Deep L2-Alt Sibling` внутри `L1` — `L2` закрывается, `L2-Alt` открывается (итого `L1 + L2-Alt`), `L1` остаётся открыт.
  6. Открыть `Open L1 Embedded Child` (`embedded`, режим витрины) внутри `L1`, кликнуть по скриму `L1` — `L1` не закрывается, пока открыт `embedded`-виджет; нажать `Embedded .close (stays open)` (`.close`) и повторно `#control` — `embedded`-окно остаётся открытым (контракт режима витрины); скрыть витрину кнопкой состояния `Toggle L1 Embedded Showcase State`, затем кликнуть по скриму `L1` — `L1` закрывается.
  7. Открыть `L1 → L2 → L3`, кликнуть по скриму `L1` — закрывается вся ветка (`0` открытых).
  8. В `Deep L4` нажать `L4 Explicit Close (.close)` и убедиться в закрытии окна по `.d1-window--close`.
- Expected result: Точно предсказуемое закрытие слоёв в зависимости от области клика и флагов `.static` / `.close` / `embedded` без залипания фокуса и `inert`.

### [TC-INT-008] Смешанный стек (`Menu → Modal → Modal → Menu`) и `Parent (closeOnEsc: true) → Child (closeOnEsc: false)`
- Priority: P0
- Steps:
  1. Открыть `Mixed Stack: Menu -> Modal -> Modal -> Menu` до `L4` (`4` открытых окна), проверить `Escape` LIFO (`L4 → L3 → L2 → L1 → 0`), а также клик по скриму `L3` (закрывает `L4` и `L3`, оставляя `L2` с активным `inert` на `#app`, затем `L1`).
  2. Открыть `Closable Parent -> Protected Child (no Esc)` → `Open Protected Child` (`closeOnEsc: false`), нажать `Escape` и убедиться, что `Protected Child` остаётся открытым и блокирует закрытие родителя (`2 → 2`). Нажать `Enable closeOnEsc: true` внутри открытого `Protected Child`, снова нажать `Escape` — закрывается только `Protected Child` (`2 → 1`), следующее `Escape` закрывает `Closable Parent` (`1 → 0`).
  3. Снова открыть `Closable Parent` → `Open Persistent Child` (`persistent: true`), нажать `Escape` и кликнуть по скриму — оба окна остаются открытыми (`2 → 2`); закрыть `Persistent Child` кнопкой `Close Persistent Child`, затем закрыть `Parent` через `Escape`.
- Expected result: В `Mixed Stack` счётчик `inert` восстанавливается без утечек; `Protected Child` (`closeOnEsc: false` и `persistent: true`) защищает родителя от закрытия по `Escape`, а динамическое переключение `closeOnEsc: true` сразу активирует закрытие.

### [TC-INT-009] Мгновенное переключение `A → B` (`WindowFlash`), анимация своего закрытия и всплытие `transitionend`
- Priority: P1
- Steps:
  1. Открыть `Switch Menu A`, дождаться `data-status="open"`, затем повторно кликнуть по его тригеру `Switch Menu A` — окно проходит через фазу `data-status="hide"` (с анимацией).
  2. Снова открыть `Switch Menu A`, затем кликнуть триггер `Switch Menu B` — `Menu A` закрывается мгновенно, а `Menu B` открывается без анимации через `data-status="flash"`.
  3. Открыть `Tall ModalDynamic + Child Transition`, нажать `Expand Animated Child` (запускает и завершает CSS-переход дочернего блока с `transitionend`) — убедиться, что модальное окно остаётся открытым (`data-status="open"`).
  4. Проверить повторный `set(true)` во время `beforeClosing` / `hide` на `Delayed Async Hooks Window` или `Guarded Window`.
- Expected result: Свой триггер закрывает окно с анимацией, переключение на чужой контрол `A → B` убирает анимацию, а всплытие `transitionend` от дочернего узла не закрывает окно.

### [TC-INT-010] Клик по фону окна с раскрытой группой `List`
- Priority: P1
- Steps:
  1. Открыть `Window With Expandable List`.
  2. Раскрыть `Expandable Group`.
  3. Кликнуть по фону.
- Expected: окно закрывается; раскрытая группа не считается вложенным окном.

### [TC-INT-011] Закрытие и повторное открытие во время анимации
- Priority: P2
- Steps:
  1. Открыть окно и нажать `Escape` через 0–200 мс.
  2. В меню нажать `Escape` и через 8, 30, 60, 120 мс кликнуть по `#control`.
- Expected: окно не застревает в DOM, повторный клик открывает его, фокус возвращается на `#control`.

## BND — Граничные значения и безопасность

### [TC-BND-001] Пустые значения, `0`, длинный неразрывный текст, Unicode/emoji, XSS, узкий контейнер
- Priority: P1
- Steps:
  1. Открыть `Empty & Zero Content Window`, проверить видимость `0`.
  2. Открыть `Long, Unicode & XSS Content Window`, проверить отсутствие внедрённых `<img>` XSS-элементов, корректный рендер `Привет / Học tiếng Việt / 🚀`, отсутствие горизонтального переполнения.
  3. Проверить `Narrow Static Window` (`max-width: 240px`).
- Expected result: `0` отображается, XSS экранирован как текст, переполнения нет.

## RSP — Адаптивность

### [TC-RSP-001] Планшет (`768×1024`)
- Priority: P1
- Steps:
  1. Установить viewport `768×1024`.
  2. Проверить `Adaptive: actionSheet` (переходит на right drawer), `Adaptive: autoStaticMd` (статический) и отсутствие горизонтального скролла страницы.

### [TC-RSP-002] Мобильный (`375×812`)
- Priority: P1
- Steps:
  1. Установить viewport `375×812`.
  2. Открыть `Open Modal`, `Adaptive: actionSheet`, `Adaptive: actionSheetToModal` и `Adaptive: menu`.
  3. Проверить, что `actionSheet` и `actionSheetToModal` открываются снизу (bottom-sheet), `menu` не выходит за границы экрана, нет горизонтального скролла.

### [TC-RSP-003] Узкий мобильный (`320×568`)
- Priority: P1
- Steps:
  1. Установить viewport `320×568`.
  2. Открыть `Long, Unicode & XSS Content Window`, `Menu Width: lg (Mobile Clamp)` и `Open Modal`, проверить отсутствие обрезания кнопок и горизонтального переполнения.

### [TC-RSP-004] Мобильные взаимодействия: `closeMobileHide` (touch/coarse), `scroll-lock`, высокий `modalDynamic` и вложенность (`375×812`)
- Priority: P1
- Steps:
  1. При `375×812` с эмуляцией coarse pointer (`hover: none`, `pointer: coarse`) открыть `Object Icon + closeMobileHide` и проверить скрытие кнопки закрытия; при fine pointer она видна.
  2. Проверить блокировку прокрутки страницы (`body[data-scroll="scroll"]`) и отсутствие горизонтального сдвига (`scrollWidth <= 375`) при открытии `Open Modal` и `Adaptive: actionSheet`.
  3. Открыть `Tall ModalDynamic + Child Transition` внизу страницы на `375×812` и проверить `body.top >= 0` и прокручиваемость тела.
  4. Открыть на `375×812` цепочку `Mixed Stack` (`Menu → Modal → Modal → Menu`) и `Deep Mixed Cascade` (`L1 → L2 → L3 → L4`), проверить клик по `.static` vs телу `L3`/`L1` vs скрим, а также пошаговое закрытие `Escape` (`4 → 3 → 2 → 1 → 0`).
- Expected result: Все мобильные адаптации, сенсорные модификаторы и вложенные слои работают в пределах `375×812` без горизонтального скролла и клиппинга.

## A11Y — Доступность

### [TC-A11Y-001] ARIA-атрибуты триггера и окна (`dialog`, `alertdialog`, `menu`, `staticMode`)
- Priority: P0
- Steps:
  1. Проверить триггер: `aria-haspopup`, `aria-expanded`, `aria-controls` (до/после открытия).
  2. Открыть `Open Modal`: проверить `role="dialog"`, `aria-modal="true"`.
  3. Открыть `closeOnEsc: false (alertdialog)`: проверить `role="alertdialog"`, `aria-labelledby`, `aria-describedby`, блокировку `Escape`.
  4. Открыть `role: menu + ariaHaspopup: menu`: проверить `role="menu"` и `aria-modal` (проверка P1 бага `Window.ts:367`!).
  5. Проверить `close` кнопку: `aria-label`, размер `>= 24×24px`.

### [TC-A11Y-002] Управление фокусом, `Tab` trap, возврат фокуса, `disableFocusReturn`, `openOnArrowDown`
- Priority: P0
- Steps:
  1. Открыть `Open Modal` с клавиатуры (`Enter`), проверить перенос фокуса внутрь, цикл `Tab`/`Shift+Tab`, закрытие по `Escape` и возврат фокуса на кнопку-триггер.
  2. Проверить `disableFocusReturn` — после закрытия фокус не возвращается на триггер.
  3. Сфокусировать `Focus + ArrowDown to Open` и нажать `ArrowDown` — меню открывается.

### [TC-A11Y-003] `inert` / `aria-hidden` на фоне (включая `inert: false`)
- Priority: P0
- Steps:
  1. Открыть `Open Modal` и проверить наличие `inert` и `aria-hidden="true"` на фоновых `body > *`.
  2. Открыть `Non-Inert Background` и проверить отсутствие `inert` на фоне.
  3. Открыть `role: menu + ariaHaspopup: menu` и проверить отсутствие `inert` на фоне.

### [TC-A11Y-004] Разделение ARIA (`ariaLabel`), `<input>` внутри/вне окна (`WindowHidden`) и `Tab` с триггера
- Priority: P0
- Steps:
  1. Открыть `ARIA Label + Body Attr Split`: проверить `aria-label="Accessible Settings Window"` на `.d1-window` и `data-body-custom="true"` на `.d1-window__body`.
  2. Открыть `Modal With First Input`: убедиться, что фокус попал на `[data-testid="modal-first-input"]`, а фон **получил** `inert` + `aria-hidden="true"`.
  3. Сфокусировать внешний `[data-testid="bg-focus-input"]` и открыть `Non-Focus Modal (autoTabIndex: false)`: убедиться, что фон **не скрыт** (нет `inert` на `#app`).
  4. Открыть меню с клавиатуры (`Tab` с триггера на следующий фокусируемый элемент вне меню) и проверить реакцию `WindowEvent.onKeydown` rAF.
- Expected result: Все исправленные ARIA и focus-защиты работают по спецификации.

### [TC-A11Y-005] `prefers-reduced-motion`, `forced-colors` и RTL (`padding-inline-end`)
- Priority: P1
- Steps:
  1. Включить эмуляцию `prefers-reduced-motion: reduce` и проверить computed `animation-duration`/`transition-duration` (`0.1ms`) и работоспособность закрытия/persistent.
  2. Включить эмуляцию `forced-colors: active` и проверить computed `outline` у `.d1-window:not(.d1-window--staticMode) .d1-window__body`.
  3. Установить `dir="rtl"` на `documentElement` при прокручиваемой странице и открытом модальном окне — проверить наличие `padding-inline-end` / `--sys-scrollbar-offset`.
- Expected result: Все медиа-правила и RTL-отступ срабатывают в браузере согласно `style.scss`.

## LOG — Консоль, сеть и SSR

### [TC-LOG-001] Консоль, предупреждения Vue и сетевые запросы
- Priority: P0
- Steps:
  1. Зафиксировать все `console.error`, `console.warn`, `pageerror` и сетевые запросы со статусом `>= 400` на протяжении всей сессии тестирования.
- Expected result: `0` ошибок консоли, `0` предупреждений Vue, `0` упавших сетевых запросов.

### [TC-LOG-002] SSR-изоморфизм (`Window.ssr.test.ts`)
- Priority: P0
- Steps:
  1. Выполнить `npx vitest run packages/constructor/src/constructors/Window/__tests__/Window.ssr.test.ts`.
- Expected result: `5/5` passed, отсутствие обращений к browser globals.

## Повторный регресс 2026-12-23
| ID | Сценарий | Ожидаемый результат |
|---|---|---|
| `TC-INT-012` | `Shift+F10` на кнопке контекстного окна | Окно у центра кнопки, `Escape` возвращает фокус |
| `TC-INT-013` | Рост и уменьшение содержимого `modalDynamic` | Окно остаётся в пределах экрана и возвращается на место |
| `TC-INT-014` | Клики по уровням `Deep Mixed Cascade` | Тело `L3` закрывает `L4`, тело `L1` закрывает `L2`–`L4` |
| `TC-INT-015` | Прокрутка страницы с открытым меню | Меню следует за кнопкой |
| `TC-INT-016` | Закрытие при `transition: none` и анимация при `animation: none` | Окно закрывается, анимация повторяется |
| `TC-INT-017` | Прокрутка страницы за модальным окном | `body` с `overflow: hidden` |
