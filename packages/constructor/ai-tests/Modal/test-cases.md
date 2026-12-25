# Спецификация визуального и функционального тестирования: Modal (`D1Modal`)

- **Компонент:** `D1Modal` (`@dxtmisha/d1`) ← `Modal` / `ModalAbstract` / `ModalDesign` / `ModalDesignAbstract` (`@dxtmisha/constructor`)
- **Исходные файлы:**
  - `packages/constructor/src/constructors/Modal/` (`ModalAbstract.ts`, `Modal.ts`, `ModalDesignAbstract.tsx`, `ModalDesign.tsx`, `props.ts`, `types.ts`, `style.scss`, `properties.json`)
  - `packages/d1/src/components/Ui/Modal/` (`D1Modal.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `D1Modal.stories.ts`)
- **Демонстрационная страница:** `packages/demo/src/pages/components/DemoModalPage.vue`
- **Целевой URL:** `http://127.0.0.1:4173/component-modal`
- **Матрица браузеров:** Chrome (Blink, `{ channel: 'chrome' }`), Firefox (Gecko), WebKit, плюс живая проверка во встроенном браузере (`browser` subagent). *(iOS Simulator на текущей машине недоступен — фиксируется в отчёте.)*

---

## Матрица покрытия контракта

| Область контракта | Покрытые сценарии |
| --- | --- |
| Базовый рендер, скрим, слоты `#control`/`#title`/`#header`/`#default`/`#footer` | `TC-VIS-001`, `TC-VIS-002` |
| Интеграция `Bars` (`barsLabel`, `barsDescription`, `barsBackHide`, `barsList`, `barsAttrs`, `barsHide`) и `Actions` (`actionsList`, `actionsSecondary`, `actionsAttrs`, `actionsHide`) | `TC-VIS-002`, `TC-INT-004`, `TC-BND-002`, `TC-A11Y-002` |
| Ширина `width` (`sm`, `md`, `lg`, `xl`, `auto`) | `TC-VIS-003` |
| Изображение (`image`, `imageAttrs`, `imagePosition`: `top`, `left`, `adaptiveSm`..`adaptive2xl`) | `TC-VIS-004`, `TC-RSP-002` |
| Режимы окна (`persistent`, `closeButton`, `closeOnEsc`, `fullscreen`, `disabled`, `autoClose`, `disableFocusReturn`, `inDom`) | `TC-VIS-005`, `TC-INT-002`, `TC-INT-008`, `TC-INT-009` |
| Управление состоянием (`v-model:open`, `v-model:model-open`, expose `toOpen`/`toClose`/`toggle`/`setOpen`/`getId`/`getOpen`/`getControl`/`getWindowElement`) | `TC-INT-003` |
| События (`update:open`, `update:modelOpen`, `window`, `bars`, `barsLite`, `barsBack`, `actions`, `actionsLite`) | `TC-INT-004` |
| Вложенные модальные окна (изоляция `Escape`, счётчик `inert`) | `TC-INT-005` |
| Ввод внутри модального окна и защита IME (`isComposing`) | `TC-INT-006` |
| Анимация открытия/закрытия, прерывание в середине перехода, `prefers-reduced-motion` | `TC-INT-007` |
| Длинный скролл, числовой `0`, XSS, Unicode, неразрывный текст, пробельный `barsLabel` | `TC-BND-001`..`TC-BND-004` |
| Адаптивность (`1920`..`320`), `dir="rtl"`, Dark Mode, `forced-colors`, WCAG 1.4.12 | `TC-VIS-006`, `TC-VIS-007`, `TC-RSP-001`..`TC-RSP-003` |
| Доступность (`axe-core` Light/Dark, `role="dialog"`/`alertdialog`, `aria-labelledby`/`aria-describedby`, focus trap, `inert`, возврат фокуса, target size ≥ 24×24) | `TC-A11Y-001`..`TC-A11Y-004` |
| Консоль, `pageerror`, отсутствие утечек DOM и блокировок скролла | `TC-LOG-001`, `TC-LOG-002` |

---

## VIS — Визуальный рендеринг и соответствие дизайн-системе

### [TC-VIS-001] Базовое отображение модального окна (Light & Dark)
- **Приоритет:** P0
- **Среда:** Chrome, Firefox, WebKit (`1440×900`), встроенный браузер
- **Шаги:** Открыть `Basic Modal Dialog` в светлой и тёмной (`.d1-dark`) темах.
- **Ожидаемый результат:** Модальное окно центрировано по экрану поверх полупрозрачного скрима, видны `#title`, `#default`, `#footer` и кнопка закрытия `×`, без клиппинга и смещений.
- **Доказательства:** Скриншоты и замеры геометрии.

### [TC-VIS-002] Все слоты, Bars & Actions и скрытие Bars/Actions
- **Приоритет:** P1
- **Среда:** Chrome (`1440×900`)
- **Шаги:** Открыть `All Slots Modal`, затем `Bars & Actions Modal`, затем `Hidden Bars & Actions`.
- **Ожидаемый результат:** В `All Slots` отображаются `.d1-modal__title`, `.d1-modal__header`, `.d1-modal__body`, `.d1-modal__footer`; в `Bars & Actions` отображаются `D1Bars` с кнопкой «Назад», описанием и кнопкой помощи (при скрытой кнопке `×` окна) и `D1Actions` с основными и вторичными кнопками; в `Hidden` панели и действия отсутствуют в DOM.

### [TC-VIS-003] Предустановленные ширины (`sm`, `md`, `lg`, `xl`, `auto`)
- **Приоритет:** P1
- **Среда:** Chrome, Firefox, WebKit (`1440×900`)
- **Шаги:** Последовательно открыть модальные окна с `width="sm"`, `md`, `lg`, `xl`, `auto` и измерить ширину `.d1-window__body`.
- **Ожидаемый результат:** Выполняется строгая монотонность `sm < md < lg < xl`, а `width="auto"` подстраивает ширину под содержимое (не фиксируется на ширине `md` от `D1Window`).

### [TC-VIS-004] Позиции изображения (`top`, `left`, `adaptive*`) и проброс `imageAttrs`
- **Приоритет:** P1
- **Среда:** Chrome, Firefox, WebKit (`1440×900`)
- **Шаги:** Открыть `Image Top`, `Image Left`, `Image Object & imageAttrs` (`:image-attrs="{ coordinator: [10, 10, 10, 10] }"`).
- **Ожидаемый результат:** В `top` изображение расположено сверху (`flex-direction: column`), в `left` — слева (`flex-direction: row`), а в `Image Object & imageAttrs` параметры `imageAttrs` реально доходят до `D1Image` (присутствует стиль/координация от `coordinator`).

### [TC-VIS-005] Полноэкранный режим (`fullscreen`) и скрытие кнопки закрытия (`closeButton: false`)
- **Приоритет:** P2
- **Среда:** Chrome (`1440×900`)
- **Шаги:** Открыть `Fullscreen Modal`, затем `Hide Close Button`.
- **Ожидаемый результат:** `Fullscreen` занимает `100%` ширины и высоты вьюпорта без скруглений (`border-radius: 0`); в `Hide Close Button` кнопка `.d1-window__close` не рендерится.

### [TC-VIS-006] Контрастность в Light/Dark и режим `forced-colors: active`
- **Приоритет:** P1
- **Среда:** Chrome (`1440×900`, `colorScheme: 'dark'`, `forcedColors: 'active'`)
- **Шаги:** Открыть `Bars & Actions Modal` в Dark Mode и при `forcedColors: 'active'`.
- **Ожидаемый результат:** Текст ≥ 4.5:1, UI-элементы ≥ 3:1; при `forced-colors: active` поверхность `.d1-window__body` имеет видимую системную рамку (`border`).

### [TC-VIS-007] Поддержка RTL (`dir="rtl"`)
- **Приоритет:** P2
- **Среда:** Chrome (`1440×900`, `document.documentElement.dir = 'rtl'`)
- **Шаги:** Включить `dir="rtl"` и открыть `Basic Modal` и `Image Left`.
- **Ожидаемый результат:** Кнопка закрытия `.d1-window__close` зеркалируется к левому краю (логический `end`), текст выровнен справа, без горизонтального переполнения.

---

## INT — Функциональное поведение и переходы состояний

### [TC-INT-001] Базовый жизненный цикл: открытие, закрытие (`Escape`, `×`, `classesWindow.close`, клик по скриму) и возврат фокуса
- **Приоритет:** P0
- **Среда:** Chrome, Firefox, WebKit
- **Шаги:** Открыть `Basic Modal` клавиатурой (`Enter`), закрыть `Escape`; открыть снова и закрыть кнопкой `×`; открыть снова и закрыть кнопкой `Confirm` (`classesWindow.close`); открыть снова и кликнуть по скриму.
- **Ожидаемый результат:** Каждый способ корректно закрывает модальное окно и возвращает фокус на кнопку-триггер.

### [TC-INT-002] Защитные режимы (`persistent`, `closeOnEsc: false`, `autoClose`, `disabled`)
- **Приоритет:** P1
- **Среда:** Chrome, Firefox, WebKit
- **Шаги:**
  1. Открыть `Persistent Modal`, нажать `Escape` и кликнуть по скриму — убедиться, что окно остаётся открытым (и срабатывает анимация `persistent`), закрыть кнопкой `Dismiss Explicitly`.
  2. Открыть `Disable Escape Close`, нажать `Escape` — остаётся открытым; закрыть кнопкой `Close`.
  3. Открыть `Auto Close Modal`, кликнуть по телу — закрывается автоматически.
  4. Попытаться кликнуть по `Disabled Modal` — окно не открывается.
- **Ожидаемый результат:** Все четыре режима строго соблюдают контракт.

### [TC-INT-003] Управляемые модели (`v-model:open`, `v-model:model-open`) и Expose API
- **Приоритет:** P0
- **Среда:** Chrome, Firefox, WebKit
- **Шаги:** Переключить `v-model:open` и `v-model:model-open` внешними кнопками и закрыть кнопками внутри; проверить expose-кнопки `toOpen`, `toClose`, `setOpen(true)`, `setOpen(false)`, `toggle` и readout `getId()`, `getOpen()`, `getWindowElement()`.
- **Ожидаемый результат:** Состояние окна и отображаемые реактивные значения полностью синхронизированы на каждом шаге.

### [TC-INT-004] Последовательность и отсутствие дублирования событий
- **Приоритет:** P0
- **Среда:** Chrome
- **Шаги:** Нажать `Clear Event History`, открыть `Open All Events Modal`, кликнуть по кнопке помощи в `Bars`, по кнопке «Назад» в `Bars`, по кнопке `Confirm` в `Actions`, затем закрыть окно.
- **Ожидаемый результат:** Фиксируются события `window`, `update:open`, `update:modelOpen`, `bars`, `barsLite`, `barsBack`, `actions`, `actionsLite`; на одно открытие и на одно закрытие `update:open` и `update:modelOpen` эмитируются ровно по **1 разу** (без дублей).

### [TC-INT-005] Вложенные модальные окна (изоляция `Escape` и счётчик `inert`)
- **Приоритет:** P0
- **Среда:** Chrome, Firefox, WebKit
- **Шаги:** Открыть `Outer Nested Modal` → внутри открыть `Inner Nested Modal` → нажать `Escape` → проверить состояние обоих окон → нажать `Escape` ещё раз.
- **Ожидаемый результат:** Первый `Escape` закрывает **только** `Inner Nested Modal` (`outer: true, inner: false`); второй `Escape` закрывает `Outer Nested Modal` (`outer: false, inner: false`) и полностью снимает `inert`/`aria-hidden` с корня приложения.

### [TC-INT-006] Реальный ввод внутри модального окна и IME-защита (`isComposing`)
- **Приоритет:** P1
- **Среда:** Chrome (CDP / реальный ввод)
- **Шаги:** Открыть `ARIA Dialog + Focus Trap`, ввести реальный текст в `D1Input`, переключить `D1Checkbox`, отправить событие `keydown` `Escape` с `isComposing: true` (или через CDP IME composition), затем обычный `Escape`.
- **Ожидаемый результат:** Поля принимают ввод и сохраняют состояние; `Escape` во время IME-композиции не закрывает модальное окно; обычный `Escape` закрывает его.

### [TC-INT-007] Покадровая проверка анимации (rAF), прерывание перехода и `prefers-reduced-motion`
- **Приоритет:** P1
- **Среда:** Chrome (`1440×900`)
- **Шаги:**
  1. Запустить `requestAnimationFrame`-сэмплирование `opacity`, `transform`, `data-status`, `boundingBox` до клика открытия `Basic Modal`, зафиксировать траекторию открытия и закрытия.
  2. Прервать открытие на `~40ms` (быстрое закрытие/повторное открытие) через `v-model:open` и проверить отсутствие зависшего `data-status`, ghost-элементов или коллапса размеров.
  3. Повторить при `reducedMotion: 'reduce'`.
- **Ожидаемый результат:** Плавная монотонная анимация без скачков, чистое восстановление после прерывания, мгновенный переход (`~0.1ms`) при `prefers-reduced-motion: reduce`.

### [TC-INT-008] Подавление возврата фокуса (`disableFocusReturn`)
- **Приоритет:** P2
- **Среда:** Chrome
- **Шаги:** Открыть `Disable Focus Return`, закрыть кнопкой `Close`, проверить `document.activeElement`.
- **Ожидаемый результат:** Фокус не возвращается на кнопку-триггер.

### [TC-INT-009] `inDom: true` и условное монтирование `v-if`
- **Приоритет:** P1
- **Среда:** Chrome
- **Шаги:**
  1. Открыть и закрыть `In-DOM Modal` — убедиться, что узел остаётся в DOM со статусом `close`.
  2. Открыть `Mounted Modal`, затем нажать `Unmount Modal` (`v-if = false`), проверить отсутствие `inert` на странице и ошибок; нажать `Mount Modal` и открыть снова.
- **Ожидаемый результат:** Нет утечек телепортированных узлов, блокировок `inert` и ошибок консоли.

---

## BND — Граничные случаи и устойчивость

### [TC-BND-001] Длинный прокручиваемый контент (18 параграфов)
- **Приоритет:** P1
- **Среда:** Chrome, Firefox, WebKit (`1440×900` и `375×812`)
- **Шаги:** Открыть `Long Scrollable Content`, прокрутить тело модального окна вниз.
- **Ожидаемый результат:** Прокручивается внутренний контейнер `[data-window-body]`, заголовок и футер остаются доступными, основная страница не скроллится.

### [TC-BND-002] Числовой `0` в `barsLabel` и `actionsList`
- **Приоритет:** P1
- **Среда:** Chrome
- **Шаги:** Открыть `Numeric 0 Label Boundary`.
- **Ожидаемый результат:** Заголовок `D1Bars` отображает `"0"`, кнопка действия отображает `"0"` (не пустую строку и не скрывается).

### [TC-BND-003] XSS, Unicode и длинная неразрывная строка
- **Приоритет:** P1
- **Среда:** Chrome
- **Шаги:** Открыть `XSS, Unicode & Unbroken Text`.
- **Ожидаемый результат:** `<img src=x onerror=alert(1)>` отображается как экранированный текст (не исполняется), Unicode (`Tiếng Việt / Кириллица / 🚀🔥✨`) отображается корректно, 52-символьная строка переносится без горизонтального переполнения.

### [TC-BND-004] Пробельный `barsLabel="   "` и узкий контейнер триггера (240px)
- **Приоритет:** P2
- **Среда:** Chrome
- **Шаги:** Проверить кнопку триггера в 240px контейнере и открыть `Narrow Trigger Modal`.
- **Ожидаемый результат:** Триггер помещается в контейнер без переполнения; при пробельном `barsLabel` модальное окно открывается и корректно закрывается без артефактов.

---

## RSP — Адаптивность и устройства

### [TC-RSP-001] Матрица вьюпортов (`1920`, `1440`, `1024`, `768`, `375`, `320`)
- **Приоритет:** P1
- **Среда:** Chrome (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`), Firefox (`1440×900`, `375×812`), WebKit (`1440×900`, `375×812`)
- **Шаги:** Проверить страницу и открытое модальное окно (`Basic` и `Bars & Actions`) на каждом разрешении.
- **Ожидаемый результат:** `scrollWidth <= clientWidth` для страницы и модального тела, элементы управления видны и кликабельны.

### [TC-RSP-002] Переключение адаптивного `imagePosition` на брейкпоинте (`adaptiveMd`)
- **Приоритет:** P1
- **Среда:** Chrome (`767×900` vs `768×900`)
- **Шаги:** Открыть `adaptiveMd` при ширине `767px` и `768px`, замерить `flex-direction` `.d1-window__body` и расположение `.d1-window__image`.
- **Ожидаемый результат:** При `767px` изображение сверху (`column`), при `768px` — слева (`row`).

### [TC-RSP-003] WCAG 1.4.12 Text Spacing и рефлоу на 320px
- **Приоритет:** P2
- **Среда:** Chrome (`320×568`)
- **Шаги:** Применить стили WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) и открыть `Bars & Actions Modal`.
- **Ожидаемый результат:** Текст не обрезается и не перекрывает кнопку закрытия или действия.

---

## A11Y — Доступность и инклюзивное взаимодействие

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark, закрытое и открытые состояния)
- **Приоритет:** P0
- **Среда:** Chrome (`1440×900`, Light и Dark)
- **Шаги:** Запустить `axe-core` (WCAG 2.2 AA) на закрытой странице, при открытом `Basic Modal` (слот `#title`), при открытом `Bars & Actions Modal` и при открытом `AlertDialog Role`.
- **Ожидаемый результат:** 0 нарушений со стороны `D1Modal` (отдельно от предсуществующего `heading-order` на демо-странице).

### [TC-A11Y-002] Семантика ARIA и целостность связей ID
- **Приоритет:** P0
- **Среда:** Chrome, Firefox, WebKit
- **Шаги:** Проверить на открытых `Basic Modal`, `Bars & Actions Modal`, `AlertDialog Role`: `role`, `aria-modal="true"`, существование целевых элементов для `aria-labelledby` и `aria-describedby`, а также `aria-haspopup`/`aria-expanded`/`aria-controls` на триггере.
- **Ожидаемый результат:** Все указанные `aria-labelledby` и `aria-describedby` ссылаются на существующие в DOM элементы; диалог всегда имеет корректное доступное имя.

### [TC-A11Y-003] Фокус-трап (`Tab` / `Shift+Tab`), `inert` фона и возврат фокуса
- **Приоритет:** P0
- **Среда:** Chrome, Firefox, WebKit
- **Шаги:** Открыть `ARIA Dialog + Focus Trap`, проверить `inert`/`aria-hidden` на `#app`, пройти `Tab` и `Shift+Tab` по всем интерактивным элементам диалога, убедиться, что фокус циклически остаётся внутри и не уходит на фон, затем закрыть `Escape`.
- **Ожидаемый результат:** Начальный фокус внутри диалога, `Tab`/`Shift+Tab` зациклены внутри, фон имеет `inert` и `aria-hidden="true"`, после закрытия фокус возвращается на триггер, а `inert` снимается.

### [TC-A11Y-004] Минимальный размер интерактивных целей (WCAG 2.2 SC 2.5.8 ≥ 24×24px)
- **Приоритет:** P1
- **Среда:** Chrome (`1440×900`, `375×812`)
- **Шаги:** Замерить `boundingBox` кнопки закрытия `×`, кнопки «Назад» и кнопок действий внутри `Bars & Actions Modal` и `Basic Modal`.
- **Ожидаемый результат:** Все интерактивные элементы имеют размер ≥ 24×24 CSS px.

---

## LOG — Консоль, события и здоровье рендеринга

### [TC-LOG-001] Чистота консоли, сети и отсутствие Vue-предупреждений
- **Приоритет:** P0
- **Среда:** Chrome, Firefox, WebKit
- **Шаги:** Собрать `console.error`, `console.warn` (Vue warnings), `pageerror` и `requestfailed` на протяжении всего прогона.
- **Ожидаемый результат:** 0 ошибок JS/сети и 0 предупреждений Vue.

### [TC-LOG-002] Чистота teardown после закрытия всех модальных окон
- **Приоритет:** P1
- **Среда:** Chrome, Firefox, WebKit
- **Шаги:** После закрытия всех модальных окон проверить `body > *` на отсутствие `inert` / `aria-hidden="true"` / `data-window-block`, проверить отсутствие видимых `[data-status="open"]` и разблокированный скролл `body`.
- **Ожидаемый результат:** Полная очистка всех глобальных эффектов окна.
