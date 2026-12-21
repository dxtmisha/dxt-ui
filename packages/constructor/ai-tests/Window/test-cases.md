# Спецификация визуального и функционального тестирования: Window (`D1Window`)

- **Цель тестирования:** `packages/constructor/src/constructors/Window`
- **Реализация UI:** `packages/d1/src/components/Ui/Window/D1Window.vue`
- **Демо-страница:** `http://localhost:3002/component-window` (`packages/demo/src/pages/components/DemoWindowPage.vue`)
- **Язык отчёта:** русский (технические идентификаторы, пути, ID кейсов и сообщения среды без перевода).

## Матрица покрытия

| Требование / контракт | Кейсы |
| --- | --- |
| Обзор страницы, базовые слоты (`#control`, `#title`, `#default`, `#footer`) | `TC-VIS-001`, `TC-VIS-002` |
| Адаптивные режимы (`modal`, `modalDynamic`, `menu`, `menuWindow`, `actionSheetBottom`, `actionSheetRight`, `actionSheet`, `actionSheetToModal`, `static`, `fullscreen`) | `TC-VIS-003`, `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003` |
| Выравнивание (13 `alignment`), размеры (`auto`/`sm`/`md`/`lg`/`max`/`custom`), `widthMatch`, `image`/`imagePosition`/`imageSize`, `closeButton`/`divider`/`dense` | `TC-VIS-004`, `TC-VIS-005` |
| Оси позиционирования (`x`, `y`, `on`), углы вьюпорта и трекинг скролла | `TC-INT-003`, `TC-INT-004` |
| Открытие/закрытие, `persistent`, `autoClose`, `classesWindow.static`/`close`, `contextmenu`, `Escape` LIFO, вложенные окна, каскадные меню | `TC-INT-001`, `TC-INT-002` |
| Жизненные циклы (`staticMode` toggle, `embedded`, `inDom`, `v-if`), хуки (`preparation`, `beforeOpening`, `opening`, `beforeClosing`, `closing`), `v-model:open`, `v-model:model-open`, `expose` | `TC-INT-005`, `TC-INT-006` |
| Граничные значения (`''`, пробелы, `0`, длинный неразрывный текст, Unicode/emoji, XSS, узкий контейнер) | `TC-BND-001` |
| Адаптивность (`1440×900`, `768×1024`, `375×812`, `320×568`) | `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003` |
| Доступность (ARIA роли, `aria-modal`, `aria-expanded`/`aria-controls`/`aria-haspopup`, focus trap/restore, `inert`, `disableFocusReturn`, `closeOnEsc: false`, `openOnArrowDown`, `role="menu"`, размеры кликабельных целей, `prefers-reduced-motion`) | `TC-A11Y-001`, `TC-A11Y-002`, `TC-A11Y-003` |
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
- Expected result: Все события и привязки синхронны; зафиксировано фактическое поведение `Escape` после отменённого `beforeClosing`.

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
  2. Открыть `Long, Unicode & XSS Content Window` и `Open Modal`, проверить отсутствие обрезания кнопок и горизонтального переполнения.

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
