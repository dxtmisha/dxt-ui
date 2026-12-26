# Спецификация визуального и функционального тестирования: `Dialog` (`D1Dialog`)

- **Компонент:** `D1Dialog` (`packages/d1/src/components/Ui/Dialog/D1Dialog.vue`) ← `Dialog` (`packages/constructor/src/constructors/Dialog/`)
- **URL стенда:** `http://127.0.0.1:4175/component-dialog` (`packages/demo/src/pages/components/DemoDialogPage.vue`)
- **Матрица браузеров:** Google Chrome (Blink, полный набор + `axe-core` + rAF + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12), Mozilla Firefox (Gecko), WebKit. `xcrun simctl` / iOS Simulator недоступны.

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Light Theme (1440×900)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`, светлая тема)
- **Шаги:** Открыть стенд, дождаться `networkidle` и `document.fonts.ready`, проверить отсутствие переполнения страницы, открыть базовый диалог (`Open Dialog`), снять скриншоты страницы и открытого диалога.
- **Ожидаемый результат:** Все секции и открытый `D1Dialog` отображаются без наложений, обрезаний и горизонтального переполнения.

### [TC-VIS-002] Dark Theme (1440×900)
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit (`.d1-dark`, `1440×900`)
- **Шаги:** Включить `.d1-dark` на корневом элементе (или через тему), открыть базовый диалог, проверить читаемость фона, текста, границ и кнопок, снять скриншот.
- **Ожидаемый результат:** Тёмная тема корректно применяется к поверхности диалога, backdrop и кнопкам; контраст текста сохраняется.

### [TC-VIS-003] RTL (dir="rtl", 1440×900)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`dir="rtl"`, `1440×900`)
- **Шаги:** Переключить `document.documentElement.dir = 'rtl'`, открыть диалог с `imagePosition="left"` и кнопками (`Confirm`/`Cancel`), проверить зеркалирование layout и отступов.
- **Ожидаемый результат:** Изображение, заголовок, описание и кнопки корректно зеркалятся без обрезания и наложений.

### [TC-VIS-004] Статусные состояния и иконки
- **Приоритет:** P1
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Последовательно открыть `Success Dialog`, `Error Dialog`, `Custom Icon`, `Custom iconSuccess`, `Custom iconError`.
- **Ожидаемый результат:** Цвета иконок `success` (`--d1-sys-palette-success`) и `error` (`--d1-sys-palette-error`) применяются; кастомные `icon`, `iconAttrs`, `iconSuccess='verified'` и `iconError='dangerous'` отображаются.

### [TC-VIS-005] Варианты ширины (`sm`, `md`, `lg`, `auto`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`)
- **Шаги:** Открыть по очереди `Width (sm)`, `Width (md)`, `Width (lg)`, `Width (auto)`, измерить `getBoundingClientRect().width` элемента `.d1-window__body`.
- **Ожидаемый результат:** `sm < md < lg`, а `auto` не сваливается в фиксированную ширину `md` (`768px`) и подстраивается под содержимое (регрессионная проверка P1-фикса `D1Dialog/properties.json`).

### [TC-VIS-006] Позиции изображений (`imagePosition`: `top`, `left`, `adaptive*`)
- **Приоритет:** P1
- **Окружение:** Chrome (`1440×900` и `375×812`)
- **Шаги:** Открыть диалоги для `top`, `left`, `adaptiveSm`, `adaptiveMd`, `adaptiveLg`, `adaptiveXl`, `adaptive2xl`, проверить наличие классов `.d1-window--imagePosition--*` и корректную загрузку `<img>` (`complete && naturalWidth > 0`) без перекрытия текста.
- **Ожидаемый результат:** На `1440×900` все `adaptive*` (кроме выше порога) отображаются с боковым баннером, на `375×812` — с верхним; текст и кнопки доступны.

### [TC-VIS-007] Слоты и scoped bindings
- **Приоритет:** P1
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Открыть `Open All Slots Dialog`, проверить отрисовку `#control` (`All Slots Open`), `#title`, `#label`, `#description`, `#header`, `#default` (`open: true`), `#footer`, а также закрытие через `Footer Close` (`classesWindow.close`).
- **Ожидаемый результат:** Все 7 слотов и scoped-переменные рендерятся корректно; кнопка с `classesWindow.close` закрывает диалог.

### [TC-VIS-008] Конфигурация кнопок, `actions`, `textOk`/`textClose`, `fullscreen`
- **Приоритет:** P1
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Проверить `Button Objects`, `No Action Buttons (null)` (наличие `closeButton`, отсутствие OK/Close), `textOk / textClose`, `Actions Config` (`actionsList`, `actionsSecondary`), `actionsHide=true`, `Fullscreen`.
- **Ожидаемый результат:** Все конфигурации отображаются в точном соответствии с контрактом; `fullscreen` занимает viewport.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Базовое открытие и закрытие
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Открыть `Open Dialog` → закрыть кнопкой `Proceed`; снова открыть → закрыть кнопкой `Close`/`Cancel` (если есть) или Escape; снова открыть → закрыть кликом по backdrop (`.d1-window`).
- **Ожидаемый результат:** Диалог корректно открывается и закрывается всеми предусмотренными способами.

### [TC-INT-002] `clickOkAndClose=false`
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Открыть `clickOkAndClose=false`, нажать `Confirm (Stays Open)`, проверить, что диалог остаётся открытым и зафиксировано событие `ok:stay-open`, затем нажать `Close`.
- **Ожидаемый результат:** Кнопка OK не закрывает диалог автоматически; кнопка Close закрывает.

### [TC-INT-003] Защищённые состояния (`disabled`, `persistent`, `closeOnEsc=false`, `autoClose=true`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Проверить, что `Disabled Trigger` недоступен и `Disabled Open State` = `false`; в `Persistent` проверить блокировку Escape и backdrop-клика и закрытие через `Acknowledge`; в `closeOnEsc=false` проверить блокировку Escape и закрытие кнопкой; в `autoClose=true` проверить закрытие при клике внутри тела диалога.
- **Ожидаемый результат:** Все охранные условия соблюдаются строго по контракту.

### [TC-INT-004] Двустороннее связывание `v-model:open` и `v-model:modelOpen`
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Нажать `Open v-model:open`, проверить индикатор `Models` и закрытие кнопкой `Dismiss`; повторить для `Open v-model:modelOpen`.
- **Ожидаемый результат:** Состояние диалогов и live-readout `Models` синхронизированы в обе стороны.

### [TC-INT-005] Programmatic Expose API
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Вызвать `toOpen()`, `toClose()`, `toggle()`, `setOpen(true)`, `setOpen(false)`, `Rapid Open / Close`, проверить readout `Expose State` (`getId()`, `getOpen()`, `hasControl`, `hasWindowElement`).
- **Ожидаемый результат:** Все публичные методы expose работают, `getId()` возвращает `"demo-expose-dialog"`, финальное состояние после `Rapid Open / Close` консистентно (`open: true`).

### [TC-INT-006] Трекинг событий
- **Приоритет:** P1
- **Окружение:** Chrome
- **Шаги:** Открыть `Open All Events Dialog`, взаимодействовать с `Confirm (ok)`, `Cancel (close)`, `bars`, `actions`, `barsBack`, проверить `Last Event`, `History`, `Event Payload`.
- **Ожидаемый результат:** Регистрируются события `update:open`, `update:modelOpen`, `window`, `ok`, `close`, а также `actions`/`actionsLite`/`bars`/`barsLite`/`barsBack` при наличии интерактивных контролов.

### [TC-INT-007] Покадровая rAF-анимация и прерывание
- **Приоритет:** P2
- **Окружение:** Chrome
- **Шаги:** Запустить `requestAnimationFrame`-семплирование перед кликом `toOpen()`, измерить изменение `opacity`/`transform`/геометрии; выполнить `Rapid Open / Close` во время перехода; дождаться стабилизации.
- **Ожидаемый результат:** Переход плавный, нет `NaN`/скачков размеров, после завершения нет залипших оверлеев или временных стилей.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Граничные значения: `0`, пустая строка, длинный неразрывный текст + Unicode, узкий контейнер
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Открыть `Numeric 0 Label & Desc` (проверить, что `"0"` реально отображается в заголовке и описании), `Empty & Whitespace`, `Long Unbroken & Unicode` (проверить отсутствие горизонтального выхода за пределы диалога и сохранность вьетнамского/кириллицы/emoji), проверить триггер в `240px` `DemoBox`.
- **Ожидаемый результат:** `0` не теряется как falsy; длинный текст не ломает раскладку окна и viewport; Unicode корректно отображается.

### [TC-BND-002] XSS-экранирование
- **Приоритет:** P0
- **Окружение:** Chrome
- **Шаги:** Открыть `Escaped XSS Text`, проверить, что строки `<img src=x onerror=alert(1)>` и `<script>alert('xss')</script>` отображаются буквально как текст и нет внедрённых элементов `img[src="x"]` / `script` и срабатывания `alert`.
- **Ожидаемый результат:** Содержимое экранировано; `xssInjectedImgCount === 0`.

### [TC-BND-003] Жизненный цикл `inDom` и `v-if` unmount/remount
- **Приоритет:** P1
- **Окружение:** Chrome
- **Шаги:** Убедиться, что при закрытом `inDom`-диалоге его узел существует в DOM; открыть `Open Lifecycle Dialog`, нажать `Unmount Dialog` (убедиться, что диалог закрыт/удалён и нет ошибок), затем `Mount Dialog` и снова открыть.
- **Ожидаемый результат:** Нет утечек оверлея, залипшего scroll lock или ошибок консоли после размонтирования/повторного монтирования.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица разрешений `1920×1080`..`375×812`
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`)
- **Шаги:** Проверить `scrollWidth <= clientWidth` на странице и с открытым базовым диалогом / `Width (lg)` на каждом разрешении; снять скриншот `375×812`.
- **Ожидаемый результат:** Нет горизонтального переполнения и обрезания кнопок действий.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- **Приоритет:** P1
- **Окружение:** Chrome (`320×568`)
- **Шаги:** Проверить страницу, открытый `Confirm Action` и `Long Unbroken & Unicode` на ширине `320px`; снять скриншот.
- **Ожидаемый результат:** Контент переносится/помещается в `320px` без горизонтального скролла страницы (`scrollWidth <= 320`).

---

## A11Y — Доступность (WCAG 2.2 AA / WAI-ARIA)

### [TC-A11Y-001] `axe-core` в Light и Dark темах
- **Приоритет:** P0
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Запустить `axe-core` отдельно по открытому `D1Dialog` и по странице целиком в Light и Dark темах.
- **Ожидаемый результат:** `0` нарушений `axe-core` внутри `D1Dialog` в обеих темах; предсуществующее `heading-order` обёртки демо-страницы (`D1Group h4` внутри `D1Page h1`) фиксируется как `⚠️`.

### [TC-A11Y-002] ARIA-семантика, ID и контраст WCAG 1.4.3
- **Приоритет:** P0
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Открыть `Open ARIA IDs Dialog`, проверить `role="dialog"`, `aria-modal="true"`, совпадение `aria-labelledby="demo-dialog-a11y-label"` и `aria-describedby="demo-dialog-a11y-desc"` с уникальными элементами в DOM; проверить отсутствие дубликатов `id`; проверить контраст текста заголовка, описания и кнопок в Light и Dark (`>= 4.5:1` для обычного текста, `>= 3:1` для крупного).
- **Ожидаемый результат:** Связи ARIA валидны, дубликатов `id` нет, контраст соответствует WCAG 1.4.3.

### [TC-A11Y-003] Клавиатурная навигация, focus trap и возврат фокуса
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Сфокусировать `Open Dialog` → нажать `Enter` → убедиться, что фокус внутри диалога → выполнить серию `Tab`/`Shift+Tab` (в macOS WebKit также `Option+Tab` / `Shift+Option+Tab`, т.к. стандартный `Tab` на macOS пропускает `<button>`) → нажать `Escape` → убедиться, что фокус вернулся на `Open Dialog`. Повторить с `disableFocusReturn` и убедиться, что фокус НЕ возвращается на триггер.
- **Ожидаемый результат:** Полная управляемость с клавиатуры, удержание и восстановление фокуса соответствуют контракту.

### [TC-A11Y-004] `:focus-visible`, размеры целей (WCAG 2.5.8), `prefers-reduced-motion`, `forced-colors`, text spacing (WCAG 1.4.12)
- **Приоритет:** P1
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Проверить видимое кольцо `:focus-visible`, измерить габариты кнопок внутри диалога (`>= 24×24px`), проверить `emulateMedia({ reducedMotion: 'reduce' })`, `emulateMedia({ forcedColors: 'active' })` (снять скриншот) и инъекцию CSS WCAG 1.4.12 (`line-height: 1.5; letter-spacing: 0.12em; word-spacing: 0.16em`).
- **Ожидаемый результат:** Цели `>= 24×24px`, фокус видим, в `forced-colors` границы и текст читаемы, при `text spacing` нет обрезаний.

---

## LOG — Рантайм, консоль, сеть и гигиена DOM

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Собирать `console.error`, `console.warn`, `pageerror` и неуспешные ответы (`status >= 400`) на протяжении всего прогона в каждом браузере.
- **Ожидаемый результат:** `0` `console.error`, `0` `pageerror`, `0` failed network requests. Предсуществующее предупреждение Firefox Quirks Mode из `packages/demo/index.html` фиксируется как `⚠️`.
