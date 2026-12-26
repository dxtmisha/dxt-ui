# Тест-кейсы для `NavigationRailItem` (`D1NavigationRailItem`)

- **Целевой компонент:** `D1NavigationRailItem` (`packages/d1/src/components/Ui/NavigationRailItem/D1NavigationRailItem.vue`) ← `NavigationRailItem` (`packages/constructor/src/constructors/NavigationRailItem/NavigationRailItem.ts`, `NavigationRailItemDesign.tsx`, `style.scss`)
- **Демо-стенд:** `http://127.0.0.1:4175/component-navigation-rail-item` (`packages/demo/src/pages/components/DemoNavigationRailItemPage.vue`)
- **Браузерная матрица:** Google Chrome (Blink, полный набор + `axe-core` + контрастность + rAF + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12), Mozilla Firefox (Gecko), WebKit.

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Рендеринг светлой темы (Light Theme, `1440×900`)
- **Приоритет:** P1
- **Требование:** Базовая визуальная целостность всех вариантов в светлой теме.
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`).
- **Шаги:** Открыть стенд, дождаться `networkidle`, `document.fonts.ready` и монтирования Vue. Проверить отсутствие горизонтального скролла страницы, загрузку иконок и рендеринг всех групп.
- **Ожидаемый результат:** Все элементы отображаются без наложений, обрезки текста и отсутствующих иконок; `scrollWidth === clientWidth`.
- **Доказательства:** `TC-VIS-001-chrome-light-1440x900.png`, `TC-VIS-001-firefox-light-1440x900.png`, `TC-VIS-001-webkit-light-1440x900.png`.

### [TC-VIS-002] Рендеринг тёмной темы (Dark Theme, `.d1-dark`, `1440×900`)
- **Приоритет:** P1
- **Требование:** Читаемость поверхностей, текста, иконок и состояний в `.d1-dark`.
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`).
- **Шаги:** Активировать `.d1-dark`, проверить состояния (`Default`, `Focus`, `Open`, `Selected`, `Selected Child`, `Readonly`, `Disabled`, `Loading`, `Disabled + Selected`).
- **Ожидаемый результат:** Все тексты, иконки и модификаторы состояний контрастны и визуально различимы.
- **Доказательства:** `TC-VIS-002-chrome-dark-1440x900.png`, `TC-VIS-002-chrome-dark-states.png`, `TC-VIS-002-firefox-dark-1440x900.png`, `TC-VIS-002-webkit-dark-1440x900.png`.

### [TC-VIS-003] Зеркалирование в RTL (`dir="rtl"`, `1440×900`)
- **Приоритет:** P1
- **Требование:** Корректное зеркалирование иконок (`icon-dir`), отступов, встроенных бейджей и бейджей с перекрытием в RTL.
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`).
- **Шаги:** Включить `dir="rtl"` и проверить группу `Icons & Badges` и `RTL Preview`.
- **Ожидаемый результат:** Направление `arrow_forward` зеркалится, бейджи не усекаются и не перекрываются, горизонтального переполнения страницы нет.
- **Доказательства:** `TC-VIS-003-chrome-rtl-1440x900.png`, `TC-VIS-003-chrome-rtl-icons.png`, `TC-VIS-003-firefox-rtl-1440x900.png`, `TC-VIS-003-webkit-rtl-1440x900.png`.

### [TC-VIS-004] Иконки и бейджи (круговое и встроенное размещение)
- **Приоритет:** P1
- **Требование:** Корректное отображение `icon` (строка, объект, `null`, `icon-turn`, `icon-dir`, `icon-palette`, `icon-hide`) и `badge` (строка `"new"`, число `12`, объект `{ label: 120, labelMax: 99 }`, точка `badge-dot`, `badge-attrs`, inline без иконки).
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`).
- **Шаги:** Проверить размеры и `scrollWidth <= clientWidth` для `.d1-badge__label` у всех бейджей с перекрытием и встроенных бейджей.
- **Ожидаемый результат:** Тексты `"new"`, `"12"`, `"99+"`, `"VIP"` отображаются полностью без усечения (`...`) и обрезки краёв; обёртки `__context` / `__contextLine` создаются только при наличии зарегистрированного `badge`.
- **Доказательства:** `TC-VIS-004-chrome-icons-badges.png`.

### [TC-VIS-005] Визуальные состояния, `loading` и `disabled + selected`
- **Приоритет:** P1
- **Требование:** Чёткое отображение `focus`, `open`, `selected`, `selectedChild`, `readonly`, `disabled`, `loading` (boolean и object), `disabled + selected`.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить классы, прозрачный фон у `disabled + selected`, отображение кругового спиннера `D1Progress` и затемнение соседних элементов при `loading`.
- **Ожидаемый результат:** `disabled + selected` имеет прозрачный фон (без тусклого текста на `primaryVariant`), `loading` добавляет `--loading` и `aria-disabled="true"`.
- **Доказательства:** `TC-VIS-005-chrome-states.png`, `TC-VIS-002-chrome-dark-states.png`.

### [TC-VIS-006] Палитры (все 24 палитры)
- **Приоритет:** P2
- **Требование:** Корректное применение всех 24 значений `palette` с `selected`, `open`, `focus`, `selectedChild`.
- **Окружение:** Chrome.
- **Шаги:** Проверить визуальное различие и читаемость подписей на всех 24 палитрах (`red`..`white`).
- **Ожидаемый результат:** Все палитры имеют читаемый контраст и корректные классы `d1-palette--*`.
- **Доказательства:** `TC-VIS-006-chrome-palettes.png`.

### [TC-VIS-007] Слоты (`#default`, `#leading`, `#body`, комбинированные)
- **Приоритет:** P1
- **Требование:** Проекция всех публичных слотов и совместная работа с `label`.
- **Окружение:** Chrome.
- **Шаги:** Проверить отображение `Default Slot`, `Leading Slot`, `Body Slot`, `Combined Slots` и `Prop + Slot Suffix`.
- **Ожидаемый результат:** Все слоты рендерятся без переполнения и перекрытий (`scrollWidth <= clientWidth`).
- **Доказательства:** `TC-VIS-007-chrome-slots.png`.

### [TC-VIS-008] Разделители (`divider`) и стили выбора (`selectionStyle`)
- **Приоритет:** P2
- **Требование:** Корректная верхняя граница у смежных элементов с `data-divider="active"`; проверка поведения `selectionStyle`.
- **Окружение:** Chrome.
- **Шаги:** Измерить `borderTopWidth` и `borderTopStyle` у элементов с `divider`.
- **Ожидаемый результат:** У элементов с `divider` после соседа отрисовывается `1px solid` верхняя граница и `margin: 0; border-radius: 0;`.
- **Доказательства:** `TC-VIS-009-chrome-dividers.png`.

### [TC-VIS-009] Теги и ссылки (`div`, `button`, `span`, `li`, `href`, `to`)
- **Приоритет:** P1
- **Требование:** Корректный HTML-тег, `type="button"` для `<button>`, удаление `href` и fallback `role="link"` для недоступных ссылок.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить `tagName`, `type`, `href`, `role`, `aria-disabled` для всех элементов группы `Tags & Links`.
- **Ожидаемый результат:** `button` имеет `type="button"`, `a` создаётся при `href`/`to`, у `disabled`/`readonly`/`loading` ссылок отсутствует `href` и установлен `role="link"`, `aria-disabled="true"`.
- **Доказательства:** `TC-VIS-010-chrome-tags-links.png`.

---

## INT — Функциональное поведение и состояния взаимодействия

### [TC-INT-001] Блокировка событий в состояниях `readonly`, `disabled`, `loading`
- **Приоритет:** P1
- **Требование:** Недоступные элементы не должны вызывать `click` / `clickLite` и должны иметь `cursor: default` и `aria-disabled="true"`.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Принудительно кликнуть `Readonly`, `Disabled`, `Loading Boolean` и проверить `blockedTriggerCount`.
- **Ожидаемый результат:** `blockedTriggerCount` остаётся `0`.

### [TC-INT-002] Динамическое переключение всех флагов состояния
- **Приоритет:** P1
- **Требование:** Реактивное добавление и снятие `--focus`, `--open`, `--selected`, `--selectedChild`, `--disabled`, `--readonly`, `--loading` и ARIA-атрибутов.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Последовательно включить все 7 флагов на `Dynamic Target`, проверить классы и ARIA, затем выключить все 7 флагов.
- **Ожидаемый результат:** Все классы и `aria-disabled` / `aria-selected` добавляются и полностью очищаются без остатков.

### [TC-INT-003] Переключение состояния Skeleton (`isSkeleton`)
- **Приоритет:** P2
- **Требование:** Синхронное включение/выключение классов `d1-skeleton--active` вокруг `D1NavigationRailItem`.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Нажать кнопку переключения `isSkeleton` туда и обратно.
- **Ожидаемый результат:** Классы `d1-skeleton--active` корректно снимаются и возвращаются.

### [TC-INT-004] События (`click`, `clickLite`, `clickTo`) и Expose API (`getValue`, `getDetail`)
- **Приоритет:** P1
- **Требование:** Эмиты с корректным payload, fallback `index` при отсутствии `value`, обновление значений из `expose`.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Кликнуть `Inspectable Rail Item`, нажать `Read Expose`, `Switch Value & Detail`, кликнуть `Index Fallback Item`, кликнуть `Router clickTo Item`.
- **Ожидаемый результат:** Payload содержит `value`, `detail`; `indexFallbackValue` равен `"fallback-index-7"`; `Switch Value & Detail` обновляет `expose` до `settings-route`.

### [TC-INT-005] Клавиатурная активация (`Enter`, `Space`) и переход фокуса (`Tab`/`Shift+Tab`)
- **Приоритет:** P1
- **Требование:** Операбельность с клавиатуры (WCAG 2.1.1).
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Сфокусировать `Keyboard Focusable`, нажать `Tab`, `Shift+Tab`, `Enter` и `Space`.
- **Ожидаемый результат:** `:focus-visible` активен с видимой рамкой `4px solid`, `keyboardActivationCount` равен `2`.

### [TC-INT-006] Анимация переходов (`requestAnimationFrame`)
- **Приоритет:** P2
- **Требование:** Плавный переход свойств (`transition-duration: 0.15s`) при смене `selected`.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Запустить rAF-семплирование во время переключения флага `selected` на `Dynamic Target`.
- **Ожидаемый результат:** Переход длится `0.15s`, финальные стили совпадают с целевым состоянием без артефактов и зависаний.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Граничные значения (`0`, `-42`, `3.14`, пустые строки, `undefined`, Unicode/emoji)
- **Приоритет:** P1
- **Требование:** Корректный рендер числового нуля (`data-value="0"`, `label="0"`, `badge="0"`), отрицательных/дробных чисел, пустых значений и многоязычных строк (`Tiếng Việt / Кириллица / 日本語 🚀✨`).
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить DOM-атрибуты и отсутствие ошибок.
- **Ожидаемый результат:** `0` не теряется как falsy; все Unicode-глифы и emoji рендерятся чисто.

### [TC-BND-002] Длинный текст, неразрывная строка (64×`A`) и узкий контейнер (`96px`)
- **Приоритет:** P2
- **Требование:** Перенос слов без горизонтального переполнения благодаря `wrapAnywhere` (`ui.fluid`).
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить `scrollWidth` и `clientWidth` контейнера `.demo-navigation-rail-item-page__narrow` (`max-width: 96px`) и элементов внутри.
- **Ожидаемый результат:** `boxScrollW === boxClientW`, все строки переносятся внутри контейнера.

### [TC-BND-003] XSS-безопасность (`<img src=x onerror=alert(1)>`)
- **Приоритет:** P0
- **Требование:** Безопасное экранирование строковых меток без инъекции HTML.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Проверить текст элемента и отсутствие `img[src="x"]` в DOM.
- **Ожидаемый результат:** Строка отображается буквально, `xssInjectedImgs === 0`.

### [TC-BND-004] Жизненный цикл (`v-if` mount / unmount)
- **Приоритет:** P2
- **Требование:** Чистое размонтирование и повторное монтирование без ошибок консоли и утечек.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Нажать `Unmount Item`, затем `Mount Item`, проверить число элементов.
- **Ожидаемый результат:** `1 -> 0 -> 1`, ошибок консоли `0`.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица вьюпортов `1920×1080` .. `375×812`
- **Приоритет:** P1
- **Требование:** Отсутствие горизонтальной прокрутки страницы на всех стандартных брейкпоинтах.
- **Окружение:** Chrome, Firefox, WebKit (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`).
- **Шаги:** Проверить `scrollWidth <= clientWidth` на каждом вьюпорте.
- **Ожидаемый результат:** `overflow: false` на всех разрешениях во всех 3 браузерах.
- **Доказательства:** `TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Рефлоу на `320×568` (WCAG 1.4.10)
- **Приоритет:** P1
- **Требование:** Работа без горизонтального скролла на ширине `320px`.
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Установить вьюпорт `320×568` и измерить `scrollWidth`/`clientWidth`.
- **Ожидаемый результат:** `scrollWidth === 320 === clientWidth`.
- **Доказательства:** `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark)
- **Приоритет:** P1
- **Требование:** `0` нарушений `axe-core` внутри `D1NavigationRailItem` в Light и Dark темах.
- **Окружение:** Chrome.
- **Шаги:** Запустить `axe.run` со стандартами `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice` в Light и Dark темах.
- **Ожидаемый результат:** `0` нарушений внутри `D1NavigationRailItem` (задокументированы только предсуществующие замечания оболочки демо-страницы `heading-order` и `document-title`).

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark)
- **Приоритет:** P1
- **Требование:** Контраст обычного текста `>= 4.5:1` во всех активных состояниях и ключевых палитрах (`disabled` освобождён от порога по WCAG 1.4.3).
- **Окружение:** Chrome.
- **Шаги:** Вычислить отношение контраста для `selected`, `open`, `focus`, `selectedChild`, `disabled`, `disabledSelected` и палитр `red`, `blue`, `yellow`, `white`, `black` в Light и Dark.
- **Ожидаемый результат:** Все не-disabled состояния `>= 4.5:1`.

### [TC-A11Y-003] Семантика ARIA, `:focus-visible` (WCAG 2.4.7) и размер целей (WCAG 2.5.8)
- **Приоритет:** P1
- **Требование:** Корректные `aria-selected` (`option`/`tab`), `aria-checked` (`menuitemradio`/`menuitemcheckbox`), `aria-disabled` (`disabled`/`readonly`/`loading`), `aria-current`, видимый контур фокуса, отсутствие дублирующихся ID и вложенных интерактивных элементов, цели `>= 24×24px`.
- **Окружение:** Chrome.
- **Шаги:** Проверить все ARIA-атрибуты, `:focus-visible` через `Tab`/`Shift+Tab`, размеры целей и уникальность ID.
- **Ожидаемый результат:** Все проверки пройдены, `:focus-visible` имеет рамку `4px solid`.
- **Доказательства:** `TC-A11Y-003-chrome-focus-visible.png`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 text spacing
- **Приоритет:** P1
- **Требование:** Отключение анимации при `reducedMotion: reduce`, видимые системные цвета в `forced-colors: active` (приоритет `focus` над `selected`/`disabled`), отсутствие переполнения при увеличенных интервалах текста на `640px`.
- **Окружение:** Chrome.
- **Шаги:** Эмулировать соответствующие медиа-запросы и применить оверрайд интервалов WCAG 1.4.12.
- **Ожидаемый результат:** `transitionDuration: "0s"`, чёткие рамки в `forced-colors`, `overflow: false` на `640px`.
- **Доказательства:** `TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы
- **Приоритет:** P1
- **Требование:** `0` console errors, `0` uncaught exceptions, `0` failed network requests (`>= 400`).
- **Окружение:** Chrome, Firefox, WebKit.
- **Шаги:** Собрать события `console`, `pageerror`, `requestfailed`, `response >= 400` за весь цикл прогона.
- **Ожидаемый результат:** Все массивы ошибок пусты во всех 3 браузерах.
