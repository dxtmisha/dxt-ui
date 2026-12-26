# Тест-кейсы: `TableFlexHeaderItem` (`D1TableFlexHeaderItem`)

- **Компонент:** `D1TableFlexHeaderItem` (`packages/d1/src/components/Ui/TableFlexHeaderItem/D1TableFlexHeaderItem.vue`) ← `TableFlexHeaderItem` (`packages/constructor/src/constructors/TableFlexHeaderItem/`)
- **URL стенда:** `http://127.0.0.1:4175/component-table-flex-header-item` (`packages/demo/src/pages/components/DemoTableFlexHeaderItemPage.vue`)
- **Браузерная матрица:** Google Chrome (полный прогон + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12 + `320×568`), Mozilla Firefox (ключевые VIS/INT/BND/RSP/LOG), WebKit (ключевые VIS/INT/BND/RSP/LOG). *Примечание: `xcrun simctl` / iOS Simulator недоступны.*

---

## VIS — Визуальный рендеринг и соответствие контракту

### [TC-VIS-001] Light Theme, роли и базовые атрибуты (`1440×900`)
- Priority: P1
- Requirement: Базовый рендеринг `D1TableFlexHeaderItem`, `tag`, `role`, `data-*`, отсутствие нативного `scope`
- Environment: Chrome, Firefox, WebKit (`1440×900`, Light)
- Steps:
  1. Открыть стенд, дождаться `networkidle`, `document.fonts.ready` и монтирования Vue.
  2. Проверить наличие всех `.d1-tableFlexHeaderItem`, отсутствие горизонтального переполнения страницы.
  3. Проверить `role="columnheader"` для `col`/`colgroup`, `role="rowheader"` для `row`/`rowgroup`, `tag="span"` для `Rowgroup Scope`, отсутствие атрибута `scope`, наличие `data-value="col-meta"`, `data-index`, `id="demo-header-label-1"`, `id="demo-header-description-1"`.
- Expected result: Все ячейки отрендерены чисто, без переполнения и с точными семантическими атрибутами.
- Evidence: `screenshots/TC-VIS-001-chrome-light-1440x900.png`.

### [TC-VIS-002] Dark Theme (`.d1-dark`, `1440×900`)
- Priority: P1
- Requirement: Корректность цветовых токенов в тёмной теме
- Environment: Chrome, Firefox, WebKit (`1440×900`, `.d1-dark`)
- Steps:
  1. Добавить класс `.d1-dark` на `html`/`body` (или корневой контейнер D1) и дождаться перерисовки.
  2. Проверить читаемость текстов, описаний, иконок, разделителей и sticky-фонов.
- Expected result: Тёмные поверхности, границы, чипы сортировки и иконки подсказок контрастны и читаемы.
- Evidence: `screenshots/TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] RTL направление (`dir="rtl"`, `1440×900`)
- Priority: P1
- Requirement: Логическое зеркалирование в RTL
- Environment: Chrome, Firefox, WebKit (`1440×900`, `dir="rtl"`)
- Steps:
  1. Установить `dir="rtl"` на `document.documentElement`.
  2. Проверить выравнивание `align="left"` / `align="right"`, `border-inline-end` и закрепление `stickyLeft`.
- Expected result: Горизонтальное выравнивание, разделители и закреплённая колонка зеркалятся без наложений и обрезки.
- Evidence: `screenshots/TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Выравнивание, разделители, `labelClamp`, `colspan`/`rowspan`
- Priority: P1
- Requirement: Модификаторы `align`, `alignVertical`, `dividerX`, `dividerY`, `labelClamp`, `colspan`, `rowspan`
- Environment: Chrome (`1440×900`)
- Steps:
  1. Проверить `justify-content` / `text-align` для `left`/`center`/`right` и `align-content` для `top`/`center`/`bottom`.
  2. Проверить отсутствие границ при `dividerX=false`, `dividerY=false`.
  3. Проверить `-webkit-line-clamp: 2` при `labelClamp=true`, `data-colspan="2"` (`flex-grow: 2`) и `data-rowspan="2"`.
- Expected result: Все модификаторы применяются корректно и без визуальных коллизий.
- Evidence: `screenshots/TC-VIS-004-chrome-align-spans-closeup.png`.

### [TC-VIS-005] Сортировка, подсказки, пользовательские иконки и слоты
- Priority: P1
- Requirement: `#default`, `#description`, `#context`, `#tooltip`, `chipAttrs`, `iconSort`/`iconArrowUp`/`iconArrowDown`, `iconTooltip`
- Environment: Chrome (`1440×900`)
- Steps:
  1. Проверить отображение всех 4 слотов, `aria-label="Sort by salary"` на чипе `Salary`, `aria-label` на иконках подсказки.
- Expected result: Слоты, чипы и иконки отрендерены без наложений и смещений.
- Evidence: `screenshots/TC-VIS-005-chrome-sort-tooltip-slots-closeup.png`.

### [TC-VIS-006] Состояния `selected`, `disabled`, `stickyTop`/`stickyLeft` и `isSkeleton`
- Priority: P1
- Requirement: Визуальные состояния и закрепление ячеек при прокрутке, `data-sticky-top="active"`
- Environment: Chrome (`1440×900`)
- Steps:
  1. Проверить `data-sticky-top="active"` на всех ячейках с `stickyTop`.
  2. Прокрутить `.demo-table-flex-header-item-page__scroll` вниз и вправо; замерить `getBoundingClientRect()` для `Sticky Corner`, `Header 2` и `Row 6`.
  3. Проверить переключение `Toggle Skeleton` (исходное активное состояние и выключение).
- Expected result: Строка `stickyTop` и ячейки `stickyLeft` остаются закреплёнными при прокрутке и имеют непрозрачный фон; скелетон корректно включается и выключается.
- Evidence: `screenshots/TC-VIS-006-chrome-states-skeleton-closeup.png`, `screenshots/TC-VIS-006-chrome-sticky-scrolled.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Трёхфазный цикл сортировки (`asc → desc → undefined → asc`) и пресеты
- Priority: P0
- Requirement: Событие `@sort`, синхронизация `sortColumn`/`sortDir` и `aria-sort`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Проверить начальное состояние `Name` (`aria-sort="ascending"`).
  2. Кликнуть чип сортировки `Name` → `descending`, ещё раз → снятие (`undefined`), ещё раз → `ascending`.
  3. Кликнуть `Age`, `Salary`, `Conversion` и кнопки пресетов (`Sort Name ASC`, `Sort Age DESC`, `Reset Sort`).
- Expected result: DOM `aria-sort`, визуальные иконки и блок readouts (`Last Event`, `Active Column`, `Active Dir`, `Last Sort Payload`) полностью синхронизированы.
- Evidence: Измерения состояния и readouts.

### [TC-INT-002] Защитный сценарий: сортировка без `index` и несортируемая ячейка
- Priority: P1
- Requirement: `TableHeaderItemSort.onSort()` игнорирует клик без `index`; при `showSort=false` чип отсутствует
- Environment: Chrome
- Steps:
  1. Зафиксировать текущий `Active Column`, `Active Dir` и `Last Sort Payload`.
  2. Кликнуть чип сортировки в `No Index (Guard)`.
  3. Проверить отсутствие чипа сортировки в `Notes (Not Sortable)`.
- Expected result: Клик по `No Index (Guard)` не изменяет состояние и не эмитит `sort`.
- Evidence: Измерения readouts и DOM.

### [TC-INT-003] Открытие и закрытие тултипов (hover, focus, Escape)
- Priority: P1
- Requirement: Интерактивный триггер подсказки (`dynamic: true`), `tooltipAttrs.width`, слот `#tooltip`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Навести курсор на иконку подсказки `Revenue`, проверить появление подсказки с текстом `"Gross Revenue"`.
  2. Навести/сфокусировать `Conversion`, проверить ширину ~`220px` и текст `"Conversion Rate"`.
  3. Открыть подсказку у `Custom Tooltip Slot`, проверить текст `"Rendered via #tooltip scoped slot"`.
  4. Закрыть по `Escape` или уводу курсора/фокуса.
- Expected result: Подсказки открываются и закрываются корректно, контент соответствует пропам и слоту.
- Evidence: `screenshots/TC-INT-003-chrome-tooltip-open.png`.

### [TC-INT-004] Динамические состояния `selected` и `disabled` (блокировка сортировки)
- Priority: P0
- Requirement: `aria-selected`, `aria-disabled`, атрибут `disabled` на чипе сортировки и блокировка `@sort`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Кликнуть `Toggle Selected` → проверить `aria-selected="true"` и `.d1-tableFlexHeaderItem--selected`.
  2. Кликнуть `Toggle Disabled` → проверить `aria-disabled="true"` на заголовке и `disabled`/`aria-disabled` на чипе сортировки.
  3. Попытаться кликнуть (и активировать с клавиатуры) отключённый чип сортировки `Interactive Header`.
- Expected result: Событие `sort` не эмитится при `disabled=true`, предыдущее состояние сортировки сохраняется.
- Evidence: Измерения DOM и readouts.

### [TC-INT-005] Клавиатурное управление сортировкой (`Tab`, `Enter`, `Space`)
- Priority: P1
- Requirement: Полная клавиатурная доступность чипа сортировки (WCAG 2.1.1)
- Environment: Chrome
- Steps:
  1. Перевести фокус клавиатурой (`focus()` / `Tab`) на чип сортировки `Name`.
  2. Нажать `Enter`, затем `Space`.
- Expected result: Каждое нажатие переключает `aria-sort` и обновляет readouts.
- Evidence: Измерения `aria-sort` и `:focus-visible`.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Граничные значения: `0`, `""`, Unicode/эмодзи и длинное неразрывное слово в `300px`
- Priority: P1
- Requirement: Корректный вывод `0`, пустой строки, кириллицы/вьетнамского/эмодзи и `wrapAnywhere`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Проверить ячейку `:label="0"` (текст `"0"`, чип `aria-label="0"`).
  2. Проверить ячейку `label=""` с `description="Empty header"`.
  3. Проверить `Привет · Học tiếng Việt · 🚀` и `Superlongunbrokenheaderlabelwithoutanyspacesforwrapping` внутри контейнера `max-width: 300px`.
- Expected result: `0` отображается и имеет `aria-label="0"`, длинная строка переносится без горизонтального переполнения.
- Evidence: `screenshots/TC-BND-001-chrome-boundary-closeup.png`.

### [TC-BND-002] Экранирование XSS-строки
- Priority: P0
- Requirement: Отсутствие HTML-инъекций при передаче небезопасной строки в `label`
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Проверить ячейку `index="xss"` (`<img src=x onerror=alert(1)>`).
- Expected result: Текст отрендерен буквально, внутри нет тегов `<img>`, `alert` не вызывается.
- Evidence: Проверка `textContent` и `querySelectorAll('img').length === 0`.

### [TC-BND-003] Жизненный цикл `v-if` (unmount / remount)
- Priority: P2
- Requirement: Корректное размонтирование и повторное монтирование без ошибок
- Environment: Chrome
- Steps:
  1. Кликнуть `Toggle Mount` (размонтировать boundary-таблицу), проверить отсутствие ячеек.
  2. Повторно кликнуть `Toggle Mount` (смонтировать), проверить восстановление всех ячеек.
- Expected result: `0` ошибок консоли, DOM полностью очищается и восстанавливается.
- Evidence: Подсчёт узлов и лог консоли.

---

## RSP — Адаптивность и рефлоу

### [TC-RSP-001] Матрица разрешений `1920×1080` .. `375×812`
- Priority: P1
- Requirement: Отсутствие непреднамеренного горизонтального переполнения страницы
- Environment: Chrome, Firefox, WebKit (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`)
- Steps:
  1. Изменять viewport по списку разрешений.
  2. Сравнивать `document.documentElement.scrollWidth` и `clientWidth`.
- Expected result: `scrollWidth <= clientWidth` на всех разрешениях во всех 3 движках.
- Evidence: `screenshots/TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Priority: P1
- Requirement: WCAG 1.4.10 Reflow at 320 CSS px
- Environment: Chrome (`320×568`)
- Steps:
  1. Установить viewport `320×568`.
  2. Проверить `scrollWidth <= clientWidth` и отсутствие обрезанного текста.
- Expected result: Горизонтальный скролл страницы отсутствует (кроме явного `.demo-table-flex-header-item-page__scroll`).
- Evidence: `screenshots/TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark)
- Priority: P0
- Requirement: `0` нарушений WCAG 2.2 AA внутри `D1TableFlexHeaderItem`
- Environment: Chrome (Light & Dark)
- Steps:
  1. Запустить `axe.run()` на странице и отдельно проанализировать узлы внутри `.d1-tableFlexHeaderItem`.
  2. Отделить нарушения внутри компонента от предсуществующего `heading-order` обёртки демо-страницы.
- Expected result: `0` нарушений внутри `D1TableFlexHeaderItem` в Light и Dark.
- Evidence: JSON-отчёт `axe-core`.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark)
- Priority: P1
- Requirement: `>= 4.5:1` для обычного текста, `>= 3:1` для графики/иконок
- Environment: Chrome (Light & Dark)
- Steps:
  1. Измерить фактический коэффициент контраста текста заголовка, описания, иконки подсказки, выбранного заголовка.
- Expected result: Текст `>= 4.5:1`, иконки `>= 3:1` в Light и Dark.
- Evidence: Измеренные значения luminance/ratio.

### [TC-A11Y-003] Семантика триггера подсказки, `:focus-visible` и размеры целей (WCAG 2.4.7 / 2.5.8)
- Priority: P0
- Requirement: `role="button"`, `tabindex="0"`, `aria-label`, `>= 24×24px`, видимое кольцо фокуса
- Environment: Chrome
- Steps:
  1. Проверить триггер подсказки (`.d1-tableFlexHeaderItem__tooltip`): `role="button"`, `tabindex="0"`, `aria-label`, размер `>= 24×24px`.
  2. Проверить чип сортировки: `aria-label`, размер `>= 24×24px` (или допустимый интервал), наличие `:focus-visible`.
  3. Сфокусировать клавиатурой (`Tab`) триггер подсказки и чип сортировки, замерить `outline` / `box-shadow`.
- Expected result: Все интерактивные элементы фокусируемы, подписаны, имеют видимый фокус и достаточный размер цели.
- Evidence: Замеры DOM и CSS.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 text spacing
- Priority: P1
- Requirement: Поддержка системных режимов доступности и увеличенных интервалов текста (`640px`)
- Environment: Chrome
- Steps:
  1. Включить `prefers-reduced-motion: reduce` и проверить переходы.
  2. Включить `forced-colors: active` и снять скриншот; проверить отображение `selected`, `disabled`, `:focus-visible` на триггере подсказки.
  3. Применить WCAG 1.4.12 overrides (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) на `640px` и проверить отсутствие переполнения.
- Expected result: Все состояния различимы в `forced-colors`, переходы минимизированы, текст не обрезается.
- Evidence: `screenshots/TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сеть во всех 3 браузерах
- Priority: P0
- Requirement: `0` ошибок консоли, `0` uncaught exceptions, `0` упавших сетевых запросов
- Environment: Chrome, Firefox, WebKit
- Steps:
  1. Собирать события `console` (`error`), `pageerror`, `requestfailed`, HTTP `>= 400` на протяжении всего прогона.
- Expected result: `0` ошибок и `0` сбойных запросов во всех 3 движках (отдельно отметить предсуществующее уведомление Quirks Mode в Firefox из `packages/demo/index.html`).
- Evidence: Лог прогона Playwright.
