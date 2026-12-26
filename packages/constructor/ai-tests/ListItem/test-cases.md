# Тестовая спецификация: `ListItem` (`D1ListItem`)

- **Компонент:** `D1ListItem` (`packages/d1/src/components/Ui/ListItem/D1ListItem.vue`) ← `ListItem` (`packages/constructor/src/constructors/ListItem/`)
- **Стенд:** `http://127.0.0.1:4175/component-list-item` (`packages/demo/src/pages/components/DemoListItemPage.vue`)
- **Браузерная матрица:**
  - Google Chrome (Blink, Playwright `{ channel: 'chrome' }`) — полная матрица + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + адаптивность `1920×1080`..`320×568`
  - Mozilla Firefox (Gecko, Playwright) — Light/Dark/RTL, интеракции, ширина `<button>`, адаптивность `1440×900`..`320×568`, логи
  - WebKit (Playwright) — Light/Dark/RTL, интеракции, ширина `<button>`, адаптивность `1440×900`..`320×568`, логи
  - iOS Simulator — недоступен (`xcrun simctl` отсутствует)

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Светлая тема (Light, `1440×900`)
- Priority: P1
- Requirement: Базовый рендеринг всех групп без переполнения и обрезки
- Environment: Chrome, Firefox, WebKit (`1440×900`)
- Steps:
  1. Открыть `http://127.0.0.1:4175/component-list-item`, дождаться `networkidle` и `document.fonts.ready`.
  2. Измерить `scrollWidth`/`clientWidth` документа и каждого `.d1-listItem`, сделать скриншот.
- Expected result: `overflow: false`, `itemOverflows: []`, все иконки, тексты и разделители чётко отрисованы.
- Evidence: `TC-VIS-001-{chrome,firefox,webkit}-light-1440x900.png`

### [TC-VIS-002] Тёмная тема (Dark, `.d1-dark`, `1440×900`)
- Priority: P1
- Requirement: Корректные цвета поверхностей и текста в тёмной теме
- Environment: Chrome, Firefox, WebKit (`1440×900`)
- Steps:
  1. Добавить класс `d1-dark` на `html`, `body`, `.d1-main`.
  2. Проверить визуально все состояния и сделать скриншот.
- Expected result: Все состояния читаемы, отсутствуют артефакты прозрачности или инверсии.
- Evidence: `TC-VIS-002-{chrome,firefox,webkit}-dark-1440x900.png`, `TC-VIS-002-chrome-dark-states-closeup.png`

### [TC-VIS-003] RTL-направление (`dir="rtl"`, `1440×900`)
- Priority: P1
- Requirement: Зеркальное отображение иконок, подписей, бейджей и отступов
- Environment: Chrome, Firefox, WebKit (`1440×900`)
- Steps:
  1. Установить `dir="rtl"` на `document.documentElement`.
  2. Проверить переполнение и зеркалирование `iconDir`, `trailing`, `badge`, `suffix`, сделать скриншот.
- Expected result: `overflow: false`, все элементы логически отзеркалены без наложений.
- Evidence: `TC-VIS-003-{chrome,firefox,webkit}-rtl-1440x900.png`, `TC-VIS-003-chrome-rtl-icons-closeup.png`

### [TC-VIS-004] Иконки, бейджи, размеры, dense, разделители, палитры и custom fill
- Priority: P1
- Requirement: Полное покрытие визуальных модификаторов
- Environment: Chrome (`1440×900`)
- Steps:
  1. Прокрутить к группам `Icons & Alignment`, `Badges`, `Sizes, Dense & Dividers`, `Palettes & Custom Fill`.
  2. Сделать крупные скриншоты и проверить отсутствие наложений/обрезки.
- Expected result: Все 24 палитры, `hex`/`rgb`/`rgba` fill, `sm`/`md`/`lg`, `dense`, `divider`, бейджи и выравнивание иконок (`center`/`edge`/`iconTop`) отображаются корректно.
- Evidence: `TC-VIS-{icons,badges,sizes,palettes}-chrome-closeup.png`

### [TC-VIS-005] Стили выбора (`none`/`checkbox`/`radio`/`checkmark`) и `controlPosition` (`start`/`end`/`auto*`)
- Priority: P1
- Requirement: Единые логические отступы контрола при `start` и всех `auto*`-брейкпоинтах
- Environment: Chrome (`1440×900`)
- Steps:
  1. Измерить `order`, `marginLeft`, `marginRight` и смещение `.d1-listItem__control` относительно левого края `.d1-listItem` для `start`, `end`, `autoSm`..`auto2xl`.
  2. Сделать крупный скриншот.
- Expected result: Когда `auto*` переносит контрол в позицию `start` (`order: 4`), он имеет `marginLeft = paddingX` (16px) и `marginRight = 0px`, совпадая со статичным `controlPosition="start"`.
- Evidence: `TC-VIS-selection-chrome-closeup.png`

### [TC-VIS-006] Теги (`button`/`div`/`span`/`li`/`a`), отключённая ссылка и слоты
- Priority: P1
- Requirement: Равенство ширины `<button>` и `<div>`, пропуск `href` у disabled-ссылки, отображение всех 8 слотов
- Environment: Chrome, Firefox, WebKit (`1440×900`)
- Steps:
  1. Сравнить `width`, `height`, `marginLeft`, `marginRight` у `Tag Button`, `Tag Div`, `Tag Span`, `Tag Li`, `Anchor Link`.
  2. Проверить `href`, `role`, `aria-disabled` у `Disabled Link (omits href)`.
  3. Проверить наличие всех 8 слотов (`leading`, `prefix`, `default`, `caption`, `suffix`, `description`, `body`, `trailing`).
- Expected result: `widthDeltaButtonVsDiv === 0` во всех 3 браузерах; у disabled-ссылки `href === null`, `role="link"`, `aria-disabled="true"`; все 8 слотов отрендерены.
- Evidence: `TC-VIS-tags-chrome-closeup.png`, `TC-VIS-slots-chrome-closeup.png`

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Динамические управляемые состояния (`focus`, `open`, `selected`, `disabled`, `readonly`, `loading`)
- Priority: P1
- Requirement: Реактивная синхронизация пропов с классами, ARIA и индикатором загрузки
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Поочерёдно нажать кнопки переключения всех 6 состояний в `States & Blocked Guards`.
  2. Проверить классы, `aria-disabled="true"` и `.d1-listItem__loading`, затем сбросить состояния обратно.
- Expected result: Все классы и индикатор загрузки включаются и сбрасываются без остаточных состояний.

### [TC-INT-002] Блокировка кликов в защищённых состояниях (`readonly`, `disabled`, `loading`)
- Priority: P0
- Requirement: Запрет срабатывания клика при недоступности элемента
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Выполнить принудительный клик (`force: true`) по `Readonly (guarded)`, `Disabled (guarded)`, `Loading Boolean (guarded)`.
  2. Проверить счётчик `blockedTriggerCount`.
- Expected result: `blockedTriggerCount: 0` во всех 3 движках.

### [TC-INT-003] Интерактивное переключение `checkbox` и `radio`
- Priority: P1
- Requirement: Синхронизация визуального контрола и внешнего состояния
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Дважды кликнуть `Selection Checkbox (click to toggle)`, проверяя `input.checked`.
  2. Кликнуть `Selection Radio Beta`, проверить переключение с `Alpha` на `Beta`, вернуть `Alpha`.
- Expected result: `checkbox`: `true → false → true`; `radio`: `betaChecked: true, alphaChecked: false`.

### [TC-INT-004] Подсветка и фильтрация (`highlight`, `filterMode`, `highlightLengthStart`, `search`)
- Priority: P1
- Requirement: Корректная фильтрация, обрезка пробелов, подсветка по `label`/`value`/`search`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Проверить начальный запрос `'app'`, переключиться на `'ban'`, затем короткий `'a'`, очистить, выключить `filterMode`.
- Expected result: При `'app'` видны 4 совпадения с `.d1-listItem__highlight`; при `'ban'` — 1 (`Banana`); при `'a'` — все 6 без подсветки; при очистке — `data-highlight === null`; при `filterMode: false` — все 6.

### [TC-INT-005] Переключение скелетона (`isSkeleton`)
- Priority: P1
- Requirement: Активация и снятие `D1Skeleton` без дублирования шаблона
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Проверить наличие `.d1-skeleton--active` / `[aria-busy="true"]`.
  2. Нажать `isSkeleton: true` → проверить снятие → вернуть `true`.
- Expected result: Активное состояние скелетона корректно включается и отключается.

### [TC-INT-006] Ленивый рендеринг (`lazy`, `lazyMargin`, `lazyCacheHeight`)
- Priority: P1
- Requirement: Отложенный рендеринг элементов вне области видимости через `IntersectionObserver`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Прокрутить `.demo-list-item-page__lazy` в область видимости и измерить видимые/скрытые элементы.
  2. Прокрутить контейнер вниз и повторно измерить классы.
- Expected result: Изначально видимы только первые 4 элемента (12 скрыты); после прокрутки набор видимых элементов обновляется (`firstVisible: false`).

### [TC-INT-007] События (`clickLite`), `expose` (`getValue`, `getDetail`) и активация с клавиатуры
- Priority: P1
- Requirement: Корректный payload событий, возврат значений из expose и реакция на `Enter`/`Space`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Кликнуть `Interactive ListItem`, нажать `Read Expose Methods`, проверить `expose`, `event`, `payload`.
  2. Сфокусировать `Keyboard Focusable Item` и нажать `Enter`, затем `Space`.
- Expected result: `expose` содержит `value: "list-item-value"` и `detail: { source: "demo" }`; `event: clickLite`; `keyboardActivationCount: 2`.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Нулевые, пустые значения и Unicode/emoji
- Priority: P1
- Requirement: Числовой `0` не теряется как falsy; пустые и Unicode-строки рендерятся стабильно
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Проверить отображение `:label="0" :caption="0" :description="0" :badge="0"`.
  2. Проверить `""`, `"   "`, `undefined`, `"A"` и `"Học tiếng Việt / Привет мир 🚀🔥✨"`.
- Expected result: Все четыре `0` отображаются; пустые и многоскриптовые строки не вызывают ошибок или артефактов.

### [TC-BND-002] Длинный текст, неразрывная строка и узкий контейнер `240px`
- Priority: P1
- Requirement: Перенос слов без горизонтального переполнения
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Измерить `scrollWidth`/`clientWidth` у узкого `.demo-list-item-page__narrow` (`240px`) и неразрывной строки из 72 символов.
- Expected result: `overflow: false`, `itemScrollWidth === itemClientWidth === 232`.
- Evidence: `TC-VIS-boundary-chrome-closeup.png`

### [TC-BND-003] Защита от XSS (обычная метка и с активной подсветкой `highlight="img"`)
- Priority: P0
- Requirement: Безопасное экранирование HTML в `LabelHighlightInclude` и `LabelInclude`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Проверить DOM на отсутствие `img[src="x"]`.
  2. Проверить буквальное отображение `<img src=x onerror=alert(1)>` в обоих экземплярах и наличие `<span class="d1-listItem__highlight">img</span>` во втором.
- Expected result: `xssInjectedImgs === 0`, `xssLiteralCount === 2`, `xssHighlightSpans: [[], ["img"]]`.
- Evidence: `TC-VIS-boundary-chrome-closeup.png`

### [TC-BND-004] Жизненный цикл `v-if` (unmount / remount ленивого элемента)
- Priority: P1
- Requirement: Чистое освобождение и повторная регистрация `IntersectionObserver`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Прокрутить к группе `Lifecycle (Mount / Unmount)`, нажать `Unmount Item` → проверить количество `0`.
  2. Нажать `Mount Item` → дождаться `IntersectionObserver` → проверить количество `1`.
- Expected result: `countAfterUnmount: 0`, `countAfterRemount: 1`, `0` ошибок консоли.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица ширин `1920×1080`..`375×812` и брейкпоинты `auto*`
- Priority: P1
- Requirement: Отсутствие горизонтального скролла и переключение `order` у `autoSm`..`auto2xl`
- Environment: Chrome (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`), Firefox и WebKit (`1440×900`, `375×812`)
- Expected result: `overflow: false` на всех разрешениях; `order` переключается с `28` на `4` строго на соответствующих брейкпоинтах.
- Evidence: `TC-RSP-001-chrome-375x812.png`

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Priority: P1
- Requirement: Корректный рефлоу без горизонтальной прокрутки при ширине `320px`
- Environment: Chrome, Firefox, WebKit (`320×568`)
- Expected result: `scrollWidth === clientWidth === 320`, `overflow: false`.
- Evidence: `TC-RSP-002-chrome-320x568.png`

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light и Dark)
- Priority: P1
- Requirement: `0` нарушений `axe-core` внутри `D1ListItem`
- Environment: Chrome (Light & Dark)
- Expected result: `0` нарушений внутри компонента (предсуществующие замечания оболочки демо `document-title` и `heading-order` фиксируются отдельно как `⚠️`).

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light и Dark)
- Priority: P1
- Requirement: Контраст текста `≥ 4.5:1` в Light и Dark темах (за исключением disabled)
- Environment: Chrome (Light & Dark)
- Expected result: `simpleLabel`, `selectedLabel`, `prefix`, `caption`, `suffix`, `description`, `highlight`, `openLabel`, `selectedChildLabel` ≥ `4.5:1` в обеих темах.

### [TC-A11Y-003] ARIA-роли, ID, декоративный `caption`, `:focus-visible`, цели `≥ 24×24px`
- Priority: P1
- Requirement: Корректная семантика всех ролей (`option`, `menuitem`, `menuitemradio`, `menuitemcheckbox`, `checkbox`, `radio`, `switch`), видимый фокус и минимальный размер цели
- Environment: Chrome
- Expected result: `aria-checked`/`aria-selected` точны для всех ролей; пользовательские ID применены; декоративный `caption` имеет `aria-hidden="true"`; `:focus-visible` имеет контур `4px solid`; все 133 элемента ≥ `24×24px`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (текстовые интервалы)
- Priority: P1
- Requirement: Соблюдение пользовательских настроек доступности ОС и интервалов текста на `640px`
- Environment: Chrome
- Expected result: `transitionDuration: "0s"`, `transitionProperty: "none"`; в `forced-colors` видны границы фокуса/выбора; при увеличенных интервалах `overflow: false`.
- Evidence: `TC-A11Y-004-chrome-forced-colors.png`

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы
- Priority: P1
- Requirement: `0` ошибок консоли, `0` предупреждений, `0` неперехваченных исключений и `0` сбойных запросов
- Environment: Chrome, Firefox, WebKit
- Expected result: Чистые логи на всех 3 движках (допустимо только предсуществующее уведомление Quirks Mode в Firefox из `packages/demo/index.html`).
