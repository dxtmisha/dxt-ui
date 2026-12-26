# Тест-кейсы для визуального и функционального тестирования: `Tabs` (`D1Tabs`)

- **Компонент:** `D1Tabs` (`packages/d1/src/components/Ui/Tabs/D1Tabs.vue`) ← `Tabs` (`packages/constructor/src/constructors/Tabs/`)
- **Демо-страница:** `http://127.0.0.1:4175/component-tabs` (`packages/demo/src/pages/components/DemoTabsPage.vue`)
- **Базовый стандарт:** WCAG 2.2 AA, WAI-ARIA Tabs Pattern, кроссбраузерная матрица (Google Chrome, Mozilla Firefox, WebKit)

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Светлая тема (Light Theme, `1440×900`)
- Priority: P0
- Requirement: Базовый рендеринг всех секций `D1Tabs`, индикатора активной вкладки, иконок, бейджей и контента `tabpanel`.
- Environment: Google Chrome, Mozilla Firefox, WebKit (`1440×900`)
- Steps:
  1. Открыть `http://127.0.0.1:4175/component-tabs`.
  2. Дождаться `networkidle`, `document.fonts.ready` и монтирования Vue.
  3. Проверить наличие всех групп, отсутствие горизонтального переполнения страницы, корректную отрисовку вкладок, иконок, бейджей и панелей `role="tabpanel"`.
- Expected result: Все экземпляры `D1Tabs` отображаются без наложений, обрезки текста, сломанных иконок и горизонтального скролла страницы. Активная вкладка визуально выделена индикатором `::before` и `aria-selected="true"`.
- Evidence: Скриншоты `TC-VIS-001-chrome-light-1440x900.png`, `TC-VIS-001-firefox-light-1440x900.png`, `TC-VIS-001-webkit-light-1440x900.png`.

### [TC-VIS-002] Тёмная тема (Dark Theme `.d1-dark`, `1440×900`)
- Priority: P0
- Requirement: Корректность дизайн-токенов и читаемости в тёмной теме.
- Environment: Google Chrome, Mozilla Firefox, WebKit (`1440×900`)
- Steps:
  1. Переключить корневой элемент в тёмную тему (класс `.d1-dark` на `html`/`body` или корневом контейнере демо).
  2. Проверить контрастность текста, индикатора активной вкладки, разделителя (`divider`), бейджей и disabled-состояний.
- Expected result: Все тексты, иконки, индикаторы и разделители отчётливо видимы и не сливаются с фоном.
- Evidence: Скриншоты `TC-VIS-002-chrome-dark-1440x900.png`, `TC-VIS-002-firefox-dark-1440x900.png`, `TC-VIS-002-webkit-dark-1440x900.png`.

### [TC-VIS-003] Направление справа налево (RTL `dir="rtl"`, `1440×900`)
- Priority: P1
- Requirement: Зеркалирование layout, порядка вкладок, индикатора и иконок в RTL.
- Environment: Google Chrome, Mozilla Firefox, WebKit (`1440×900`)
- Steps:
  1. Установить `dir="rtl"` на `document.documentElement`.
  2. Проверить расположение вкладок (первая справа), выравнивание `tabpanel`, иконок, бейджей и отсутствие горизонтального переполнения.
- Expected result: Вкладки идут справа налево, стрелки навигации инвертированы (`ArrowLeft` → next, `ArrowRight` → prev), нет наложений и обрезки.
- Evidence: Скриншот `TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Палитры, адаптивные режимы, `divider`, `tag` и выравнивание (Chrome)
- Priority: P1
- Requirement: Поддержка `tabItemAttrs` (`palette`, `adaptive: 'iconAlways'`), `tabsNavigationAttrs` (`divider: false`, `tag: 'span'`, `horizontalScrollAlign`, `horizontalScrollBleed`).
- Environment: Google Chrome (`1440×900`)
- Steps:
  1. Осмотреть секции Object Config (`palette: 'blue'`), Icon-only (`adaptive: 'iconAlways'`, `palette: 'emerald'`, `divider: false`) и Centered (`tag: 'span'`, `align: 'center'`).
- Expected result: Палитры применяются к индикатору/фону вкладок, в `iconAlways` видны только иконки, `divider: false` убирает нижнюю линию `::after`, `tag: 'span'` рендерит `<span>` внутри `role="tablist"`.
- Evidence: Скриншот `TC-VIS-004-chrome-variants-closeup.png`.

### [TC-VIS-005] Состояния: `disabled`, `readonly`, `loading`, `skeleton` (Chrome)
- Priority: P1
- Requirement: Визуальная различимость защищённых состояний и skeleton-плейсхолдера.
- Environment: Google Chrome (`1440×900`)
- Steps:
  1. Осмотреть группу `States & Guarded Actions` и группу `Skeleton`.
  2. Проверить наличие визуального индикатора загрузки (`loading`), приглушённого `disabled`, `readonly` и активного `D1Skeleton`.
  3. Нажать `Toggle Skeleton` и убедиться в переключении состояния.
- Expected result: Все состояния чётко различимы; при выключении skeleton контент вкладок становится видимым и доступным.
- Evidence: Скриншот `TC-VIS-005-chrome-states-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Переключение вкладок кликом, внешнее управление `v-model:selected` и синхронизация панели
- Priority: P0
- Requirement: Двусторонняя синхронизация `v-model:selected` и соответствие активной вкладки содержимому `tabpanel`.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. В базовой секции кликнуть вкладку `Search`, затем `Reports`.
  2. Нажать внешние кнопки `Select Overview` → `Select Search`.
  3. Проверить `aria-selected`, содержимое видимого `role="tabpanel"` и readout `Selected Basic`.
- Expected result: Активная вкладка, `aria-selected="true"`, видимая панель и `DemoValue` полностью синхронны на каждом шаге.
- Evidence: DOM-состояние и текстовый вывод в отчёте.

### [TC-INT-002] Защищённые состояния (`disabled`, `readonly`, `loading`)
- Priority: P1
- Requirement: Заблокированные вкладки не должны менять активное состояние `selected`.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. В группе `States & Guarded Actions` (активна `Active`) по очереди кликнуть `Disabled`, `Readonly`, `Loading`.
  2. Проверить `Selected State Tab`.
  3. Кликнуть `Ready`.
- Expected result: Клики по `Disabled`, `Readonly`, `Loading` не переключают `Selected State Tab` (остаётся `active`). Клик по `Ready` переключает на `ready`.
- Evidence: Значения `Selected State Tab` и `Click Handler Count`.

### [TC-INT-003] Пользовательские ключи (`keyValue`, `keyLabel`) с числовым `0`
- Priority: P1
- Requirement: Корректная обработка `0` как валидного значения вкладки.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. Проверить начальный выбор `0` и текст панели `Numeric value 0 resolved cleanly as the active tabpanel.`.
  2. Переключиться на `1`, затем `2`, затем вернуться на `0` кликом и через кнопку `Select 0`.
- Expected result: Ключ `0` не теряется как falsy-значение; `DemoValue` и видимая панель соответствуют выбранному числу.
- Evidence: DOM-состояние и readout.

### [TC-INT-004] Покадровая проверка анимации `MotionAxis` (`x`, `y`, `z`, `direction: 'next'/'back'`, `animationHeight`)
- Priority: P1
- Requirement: Плавность переходов, отсутствие залипания классов `--previous`/`--preparation`, корректная работа при быстром переключении (прерывании).
- Environment: Google Chrome (`1440×900`)
- Steps:
  1. Запустить `requestAnimationFrame`-семплинг в секции `MotionAxis` (`animationHeight: true`).
  2. Переключить `Short Slide` → `Tall Slide` и зафиксировать изменение высоты контейнера и промежуточные кадры (`opacity`, `transform`, `height`).
  3. Прервать переход быстрым переключением `Tall Slide` → `Summary Slide` через 60 ms.
  4. Проверить финальное settled-состояние для `axis: 'y'`, `axis: 'z'` и `direction: 'back'`.
- Expected result: Анимация проходит без скачков и зависших классов `--previous`; финальная высота и видимый слайд соответствуют выбранной вкладке.
- Evidence: Замеры rAF (кадры, высота, opacity/transform) и скриншот `TC-INT-004-chrome-motion-mid.png`.

### [TC-INT-005] Динамические слоты (добавление и удаление вкладок)
- Priority: P1
- Requirement: Реактивное добавление/удаление вкладок и соответствующих `tabpanel`.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. Нажать `Add Tab` — проверить появление `Panel 3` и автоматический выбор `dyn-3`.
  2. Нажать `Add Tab` ещё раз (`Panel 4`).
  3. Нажать `Remove Last Tab` и проверить возврат к `dyn-1` и корректную панель.
- Expected result: Количество вкладок, `Selected Dynamic` и видимая панель обновляются синхронно без ошибок.
- Evidence: DOM-состояние и readout.

### [TC-INT-006] События (`click`, `clickLite`, `update:selected`, `motionAxis`) и `expose` (`getValue`, `getDetail`)
- Priority: P1
- Requirement: Эмиссия всех публичных событий и доступность методов `expose`.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. В группе `Events & Programmatic Expose` кликнуть `Second Tab`, затем `Third Tab`.
  2. Зафиксировать `Event Name` и `Event Payload`.
  3. Нажать `Read Expose getValue() / getDetail()`.
- Expected result: События `click`/`clickLite`/`update:selected`/`motionAxis` срабатывают с ожидаемыми payload; вызов `getValue()`/`getDetail()` не бросает ошибок (зафиксировать фактическое возвращаемое значение).
- Evidence: Зафиксированные значения `Event Name`, `Event Payload`, `Expose Output`.

### [TC-INT-007] Горизонтальная прокрутка (10 вкладок)
- Priority: P2
- Requirement: Навигация и прокрутка длинного списка вкладок без переполнения страницы.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. В секции `Horizontal Scroll (Many Tabs)` кликнуть последние вкладки (`Music`, `Travel`).
  2. Проверить `scrollWidth` контейнера, видимость выбранной вкладки и отсутствие горизонтального скролла страницы.
- Expected result: Контейнер прокручивается, выбранная вкладка становится видимой, `document.documentElement.scrollWidth <= clientWidth`.
- Evidence: Геометрия прокрутки.

### [TC-INT-008] Приоритет `tabsNavigationAttrs` над `tabs` (регрессия code review)
- Priority: P1
- Requirement: `tabsNavigationAttrs.list` и `tabsNavigationAttrs.keyValue` имеют приоритет над `tabs`.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. Проверить вкладки в последнем блоке приоритета (`Override First`, `Override Second`).
  2. Убедиться, что изначально выбрана `Override First` и видна её панель, а не `From tabs prop`.
- Expected result: Отображаются `Override First` и `Override Second`, активна первая вкладка с соответствующим `tabpanel`.
- Evidence: DOM-текст вкладок и `tabpanel`.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Граничные значения: `'0'`, одиночный символ, длинное неразрывное слово в `280px`, Unicode/emoji
- Priority: P1
- Requirement: Корректный перенос и отсутствие выхода за границы узкого контейнера `280px`.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. В узком контейнере (`280px`) переключиться между `0`, `A`, длинным заголовком (`LongUnbrokenWord...` в панели) и `Привет · Học tiếng Việt · 🚀`.
  2. Проверить отсутствие горизонтального overflow у страницы и корректное отображение emoji/кириллицы/вьетнамской диакритики.
- Expected result: Контент панели переносится (`wrapAnywhere`), Unicode/emoji читаемы, страница не получает горизонтальный скролл.
- Evidence: Геометрия контейнера и скриншот `TC-BND-001-chrome-boundary-closeup.png`.

### [TC-BND-002] XSS-безопасность (экранирование `<img src=x onerror=alert(1)>`)
- Priority: P0
- Requirement: Безопасное отображение HTML-подобных строк как обычного текста.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. Кликнуть вкладку `<img src=x onerror=alert(1)>` в группе Boundary.
  2. Проверить, что внутри вкладки и панели нет созданных `<img>`-элементов и не вызывался `alert`.
- Expected result: Текст выводится буквально, `injectedImgCount === 0`, `dialogTriggered === false`.
- Evidence: DOM-проверка и счётчик диалогов.

### [TC-BND-003] Пустой список `tabs=[]` и жизненный цикл `v-if` (unmount/remount)
- Priority: P1
- Requirement: Отсутствие ошибок и утечек при пустом списке и повторном монтировании.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. Проверить блок с пустым `tabs=[]`.
  2. Нажать `Toggle Mount` (размонтировать), убедиться в исчезновении контейнера вкладок и отсутствии ошибок.
  3. Нажать `Toggle Mount` повторно (смонтировать), проверить восстановление активной вкладки `selectedBoundary` и кликабельность.
- Expected result: `0` ошибок консоли и `pageerror`; после remount компонент полностью работоспособен.
- Evidence: Счётчики DOM и логи.

---

## RSP — Адаптивность и мобильные вьюпорты

### [TC-RSP-001] Матрица разрешений `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`
- Priority: P1
- Requirement: Отсутствие горизонтального скролла страницы и обрезки элементов на всех поддерживаемых разрешениях.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. Проверить `document.documentElement.scrollWidth <= window.innerWidth` на каждом вьюпорте.
  2. Сохранить скриншот для `375×812`.
- Expected result: `overflow === false` на всех разрешениях во всех 3 браузерах.
- Evidence: Скриншот `TC-RSP-001-chrome-375x812.png` и таблица размеров.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Priority: P1
- Requirement: Корректный рефлоу без горизонтального скролла страницы при ширине `320 CSS px`.
- Environment: Google Chrome (`320×568`)
- Steps:
  1. Установить viewport `320×568`.
  2. Проверить `scrollWidth <= clientWidth` и читаемость вкладок/панелей.
- Expected result: Горизонтальный скролл страницы отсутствует, вкладки прокручиваются внутри своего контейнера.
- Evidence: Скриншот `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark)
- Priority: P0
- Requirement: `0` нарушений `axe-core` внутри `D1Tabs` в светлой и тёмной темах.
- Environment: Google Chrome (`1440×900`)
- Steps:
  1. Инжектировать `axe-core` и выполнить `axe.run()` в Light и Dark темах.
  2. Отфильтровать нарушения, относящиеся к `D1Tabs` (`.d1-tabs`, `.d1-tabsNavigation`, `.d1-tabItem`), отдельно отметить предсуществующее замечание обёртки демо (`heading-order` `h4` внутри `h1`).
- Expected result: `0` нарушений `axe-core` внутри `D1Tabs` в обеих темах.
- Evidence: Список нарушений `axe-core` (с разделением компонент vs демо-обёртка).

### [TC-A11Y-002] Контрастность текста и активных элементов (WCAG 1.4.3, Light & Dark)
- Priority: P1
- Requirement: Коэффициент контрастности ≥ `4.5:1` для обычного текста вкладок и панелей в Light и Dark.
- Environment: Google Chrome (`1440×900`)
- Steps:
  1. Рассчитать контрастность для неактивной и активной вкладки (`color` vs эффективный `backgroundColor`) и текста `tabpanel` в Light и Dark.
- Expected result: Все измеренные контрасты ≥ `4.5:1`.
- Evidence: Измеренные значения контраста.

### [TC-A11Y-003] WAI-ARIA семантика, клавиатурная навигация (`ArrowLeft`/`ArrowRight`/`Home`/`End`/`Enter`/`Space`), `:focus-visible` и размеры целей `>= 24×24px` (WCAG 2.1.1, 2.4.7, 2.5.8)
- Priority: P0
- Requirement: Полное соответствие клавиатурного взаимодействия WAI-ARIA Tabs Pattern.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. Проверить роли `tablist`, `tab`, `tabpanel`, `aria-orientation="horizontal"`, `aria-selected`, `aria-labelledby` (связь `tabpanel` → `tab`).
  2. Проверить, что минимальные размеры кликабельных вкладок ≥ `24×24px`.
  3. Сфокусировать `tablist` через клавиатуру (`Tab`) и проверить `:focus-visible` outline.
  4. Нажать `ArrowRight`, проверить `aria-activedescendant`, затем `Enter` для активации вкладки.
  5. Нажать `End`, затем `Home`, затем `Space`.
  6. В режиме RTL проверить инверсию `ArrowLeft` / `ArrowRight`.
- Expected result: Все роли и связи валидны, `:focus-visible` видим, стрелки/Home/End/Enter/Space работают корректно, цели ≥ `24×24px`.
- Evidence: Скриншот фокуса `TC-A11Y-003-chrome-focus-visible.png` и логи клавиатурных переходов.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (text spacing)
- Priority: P1
- Requirement: Уважение системных настроек доступности и устойчивость к переопределению межстрочных/межбуквенных интервалов.
- Environment: Google Chrome
- Steps:
  1. Включить `reducedMotion: 'reduce'` и проверить `transition-duration` слайда и индикатора.
  2. Включить `forcedColors: 'active'`, сохранить скриншот `TC-A11Y-004-chrome-forced-colors.png`.
  3. Применить стили WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) на `640px` и проверить отсутствие переполнения/обрезки.
- Expected result: При `reduced-motion` переходы сведены к ~`0.1ms`/`0s`; в `forced-colors` активная вкладка и текст различимы; при text spacing нет критического overflow.
- Evidence: Скриншот `TC-A11Y-004-chrome-forced-colors.png` и измеренные значения CSS.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Отсутствие ошибок консоли, неперехваченных исключений и неудавшихся сетевых запросов.
- Environment: Google Chrome, Mozilla Firefox, WebKit
- Steps:
  1. Подписаться на `console`, `pageerror` и `requestfailed`/`response >= 400` на протяжении всего прогона в каждом браузере.
  2. Отдельно отметить предсуществующее уведомление Quirks Mode в Firefox (`packages/demo/index.html`).
- Expected result: `0` console errors, `0` page errors, `0` failed network requests во всех 3 движках.
- Evidence: Агрегированные счётчики логов по каждому движку.
