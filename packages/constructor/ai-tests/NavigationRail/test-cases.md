# Тест-кейсы: `NavigationRail` (`D1NavigationRail`)

- **Компонент:** `D1NavigationRail` (`packages/d1/src/components/Ui/NavigationRail/D1NavigationRail.vue`) ← `NavigationRail` (`packages/constructor/src/constructors/NavigationRail/`)
- **Стенд:** `http://127.0.0.1:4175/component-navigation-rail` (`packages/demo/src/pages/components/DemoNavigationRailPage.vue`)
- **Браузерная матрица:** Google Chrome (полная матрица + `axe-core` + контраст + адаптив + `prefers-reduced-motion` + `forced-colors`), Mozilla Firefox (ключевые сценарии + Dark/RTL + адаптив + логи), WebKit (ключевые сценарии + Dark/RTL + адаптив + логи).

## VIS — Визуальный рендеринг

### [TC-VIS-001] Light Theme (`1440×900`)
- **Приоритет:** P1
- **Требование:** Корректный рендеринг всех 18 `D1NavigationRail` в светлой теме без переполнения и обрезания.
- **Шаги:** Открыть стенд в `1440×900`, дождаться `networkidle` и `document.fonts.ready`, проверить `scrollWidth <= clientWidth` и снять полный скриншот.
- **Ожидаемый результат:** Все элементы, иконки, бейджи, разделители и подзаголовки читаемы, `docOverflow: false`.

### [TC-VIS-002] Dark Theme (`.d1-dark`, `1440×900`)
- **Приоритет:** P1
- **Требование:** Читаемость поверхностей, границ, текста, иконок и выбранных пунктов в тёмной теме.
- **Шаги:** Включить `.d1-dark` с `colorScheme: 'dark'` и проверить все 3 движка.
- **Ожидаемый результат:** Нет невидимого текста, некорректных фонов или потерь контраста.

### [TC-VIS-003] RTL (`dir="rtl"`, `1440×900`)
- **Приоритет:** P1
- **Требование:** Зеркальное выравнивание и отсутствие горизонтального переполнения в RTL.
- **Шаги:** Установить `dir="rtl"` на `documentElement` и `body`, проверить переполнение и сделать скриншот.
- **Ожидаемый результат:** Раскладка зеркальна, наложений и скролла нет.

### [TC-VIS-004] Подменю, вложенное подменю, `subtitle`, `line`, `space`, `html`
- **Приоритет:** P1
- **Требование:** Отображение `type: 'subtitle'` (с `title`), `line`, `space`, `html` (слот + inline HTML), подменю `Tools` и вложенного подменю `Advanced` с `iconArrowRight`.
- **Шаги:** Открыть `Tools`, затем `Advanced`, проверить видимость `Profiler`/`Logs` и стрелки `keyboard_arrow_right`.
- **Ожидаемый результат:** Все структурные типы и вложенное подменю рендерятся корректно.

### [TC-VIS-005] Состояния пунктов, палитры, `tag="a"` и `tag="button"`
- **Приоритет:** P2
- **Требование:** Покрытие `loading`, `isSkeleton`, `readonly`, `palette` (`emerald`, `blue`, `rose`), `badge`, `badgeDot`, `divider`, `tag="a"` и `tag="button"`.
- **Шаги:** Осмотреть группу `Item States & Palettes` и `Tags, Custom Roles & Item Attributes`.
- **Ожидаемый результат:** Активный `emerald` выделен палитрой, бейджи окрашены в `blue`/`rose`, `loading` показывает спиннер, `locked` без `href`.

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Одиночный выбор, внешнее управление и `focus`
- **Приоритет:** P1
- **Требование:** Синхронизация `selected`, `focus`, клик по пункту, блокировка `disabled`-пункта (`billing`).
- **Шаги:** Кликнуть `Explore`, кнопку `Select Inbox`, `Billing` (`force: true`), `Clear Single`, `Focus Explore`.
- **Ожидаемый результат:** `selected (single)` обновляется на `explore` → `inbox` → не меняется от `billing` → очищается; `Explore` получает `--focus`.

### [TC-INT-002] Множественный выбор (`aria-multiselectable="true"`)
- **Приоритет:** P1
- **Требование:** Добавление, снятие и очистка значений в массиве `selected`.
- **Шаги:** Кликнуть `Settings`, затем `Home`, затем кнопку `Clear Multiple`.
- **Ожидаемый результат:** `["home","inbox"]` → `["home","inbox","settings"]` → `["inbox","settings"]` → `[]`.

### [TC-INT-003] `Record`-список и маппинг ключей (`keyLabel`/`keyValue`)
- **Приоритет:** P2
- **Требование:** Работа с объектным датасетом и кастомными ключами `captionText`/`codeKey`.
- **Шаги:** Кликнуть `Files` во втором рельсе группы `Record List & Custom Key Mapping`.
- **Ожидаемый результат:** `selectedCustomKey: files`.

### [TC-INT-004] Подменю, disabled-меню и закрытие по `Escape`
- **Приоритет:** P1
- **Требование:** Открытие `Tools` (`aria-expanded="true"`), блокировка disabled-меню `Restricted`, закрытие по `Escape`.
- **Шаги:** Кликнуть `Tools`, нажать `Escape`, затем кликнуть `Restricted` (`force: true`).
- **Ожидаемый результат:** `Tools` открывается и закрывается по `Escape`; `Restricted` остаётся `aria-expanded="false"`.

### [TC-INT-005] Expose API и события (`click`, `clickLite`)
- **Приоритет:** P1
- **Требование:** Работа `isSelected`, `getSelectedList`, `getSelectedNames`, `getSelectedValues` и событий `click`/`clickLite`.
- **Шаги:** Нажать `Read Expose State`, кликнуть `Settings`, повторно нажать `Read Expose State`.
- **Ожидаемый результат:** Значения `expose`, `eventName` и `eventPayload` точно отражают выбор.

### [TC-INT-006] Клавиатурное управление (`control: true`) и guard `disabled`-рельса
- **Приоритет:** P1
- **Требование:** Навигация `ArrowDown`/`End`/`Enter`/`Escape` (`close`), блокировка кликов на `disabled`-рельсе.
- **Шаги:** Включить `Enable Keyboard Control`, нажать `ArrowDown`, `End`, `Enter`, `Escape`; кликнуть `Home` на отключённом рельсе.
- **Ожидаемый результат:** `End` фокусирует `Settings`, `Escape` вызывает `close` и сбрасывает кнопку; `Blocked Click Count: 0`.

## BND — Граничные значения и безопасность

### [TC-BND-001] Пустые списки, `0`, пустой `label` и disabled-ссылка без `href`
- **Приоритет:** P1
- **Требование:** Корректный рендер `list: []`, `list: undefined`, `0` как label/value/selected, `'aria-label'` на пустом `label`, отсутствие `href` у disabled `<a href>`.
- **Шаги:** Проверить DOM групп `Tags, Custom Roles` и `Disabled Rail Guard & Boundary Cases`.
- **Ожидаемый результат:** `0` выделен (`aria-selected="true"`), у `locked` `href: null` и `aria-disabled="true"`.

### [TC-BND-002] Узкий контейнер (`120px`), длинное неразрывное слово и Unicode
- **Приоритет:** P2
- **Требование:** Корректный перенос длинного текста, строки `AAAA...` и `Tiếng Việt / Кириллица` без горизонтального переполнения.
- **Шаги:** Измерить `scrollWidth` и `clientWidth` узкого контейнера и страницы.
- **Ожидаемый результат:** `overflow: false`.

### [TC-BND-003] XSS-экранирование
- **Приоритет:** P1
- **Требование:** Безопасный вывод `<img src=x onerror=alert(1)>` в `item.label` как буквального текста.
- **Шаги:** Проверить отсутствие `img[src="x"]` в DOM и `0` ошибок/alert.
- **Ожидаемый результат:** `xssImgCount === 0`.

### [TC-BND-004] Жизненный цикл `v-if`
- **Приоритет:** P2
- **Требование:** Безопасное размонтирование и повторное монтирование.
- **Шаги:** Нажать `Toggle Mount` дважды.
- **Ожидаемый результат:** `0` → `1` экземпляр, `0` ошибок консоли.

## RSP — Адаптивность

### [TC-RSP-001] Десктоп/планшет/мобильная матрица (`1920×1080`..`375×812`)
- **Приоритет:** P1
- **Требование:** Отсутствие горизонтального скролла на `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`.
- **Шаги:** Изменить размер viewport и проверить `docOverflow` и `railOverflows` во всех 3 браузерах.
- **Ожидаемый результат:** `overflow: false` на всех разрешениях.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- **Приоритет:** P1
- **Требование:** Работа без горизонтальной прокрутки при ширине `320px`.
- **Шаги:** Установить `320×568`, проверить `scrollWidth === clientWidth` и снять скриншот.
- **Ожидаемый результат:** `overflow: false`.

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] `axe-core` в Light и Dark (закрытое и открытое меню)
- **Приоритет:** P1
- **Требование:** `0` нарушений `axe-core` внутри `D1NavigationRail` и открытого `D1Window[role="menu"]` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`).
- **Шаги:** Запустить `axe.run` в темах Light и Dark (`.d1-dark`), в закрытом состоянии и при открытом подменю `Tools`.
- **Ожидаемый результат:** `0` нарушений внутри компонента во всех 4 состояниях (`light-closed`, `light-open`, `dark-closed`, `dark-open`).

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark)
- **Приоритет:** P1
- **Требование:** Контраст текста пунктов, выбранного состояния, бейджей и подзаголовков `subtitle` ≥ `4.5:1`.
- **Шаги:** Вычислить luminance-контраст в Light и Dark (после завершения CSS-перехода темы).
- **Ожидаемый результат:** Все измеренные пары ≥ `4.5:1`.

### [TC-A11Y-003] `:focus-visible` и размеры целей (WCAG 2.4.7 / 2.5.8)
- **Приоритет:** P1
- **Требование:** Видимая рамка `:focus-visible` и минимальный размер всех интерактивных элементов ≥ `24×24px`.
- **Шаги:** Сфокусировать рельс и измерить все `.d1-navigationRailItem`.
- **Ожидаемый результат:** `matchesFocusVisible: true`, `below24: 0`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (`640px`)
- **Приоритет:** P2
- **Требование:** `transitionDuration: 0s` при `reducedMotion: 'reduce'`, читаемые границы в `forcedColors: 'active'`, отсутствие переполнения при увеличенном межстрочном/межбуквенном интервале (`640px`).
- **Шаги:** Проверить эмуляцию `reducedMotion` и `forcedColors`, внедрить WCAG 1.4.12 CSS на `640px`.
- **Ожидаемый результат:** `reducedMotion === '0s'`, границы видны, `overflow: false`.

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сеть
- **Приоритет:** P1
- **Требование:** `0` ошибок консоли, `0` `pageerror`, `0` неуспешных запросов в Chrome, Firefox и WebKit.
- **Шаги:** Собрать события `console`, `pageerror`, `requestfailed`, `response >= 400` за весь прогон.
- **Ожидаемый результат:** Всё по нулям (кроме предсуществующего уведомления Quirks Mode в Firefox от `packages/demo/index.html`).
