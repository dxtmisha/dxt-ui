# Тест-спецификация: `TableHeaderItem` (`D1TableHeaderItem`)

- **Компонент:** `D1TableHeaderItem` (`packages/d1/src/components/Ui/TableHeaderItem/D1TableHeaderItem.vue`) ← `TableHeaderItem` (`packages/constructor/src/constructors/TableHeaderItem/`)
- **Демо-страница:** `http://127.0.0.1:4175/component-table-header-item` (`packages/demo/src/pages/components/DemoTableHeaderItemPage.vue`)
- **Браузеры:** Google Chrome (Blink — полная матрица + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12), Mozilla Firefox (Gecko), WebKit.
- **Примечание:** `xcrun simctl` / iOS Simulator недоступны в текущем окружении.

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Базовый рендеринг в Light Theme (`1440×900`)
- Приоритет: P0
- Окружение: Chrome, Firefox, WebKit (`1440×900`, Light)
- Предусловия: Страница загружена (`networkidle`, `document.fonts.ready`).
- Шаги: Проверить все `D1TableHeaderItem` на переполнение, видимость и корректность границ `dividerX`/`dividerY` (`border-top: none`, `border-bottom` задан), выравнивание и иконки.
- Ожидаемый результат: Все ячейки отображаются без клиппинга, наложений и сломанных иконок; `dividerX: false` убирает правую границу, `dividerY: false` убирает нижнюю.
- Свидетельства: `TC-VIS-001-chrome-light-1440x900.png` (+ Firefox/WebKit).

### [TC-VIS-002] Dark Theme (`.d1-dark`, `1440×900`)
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit (`1440×900`, Dark)
- Шаги: Переключить кнопку `Theme: Light` → `Theme: Dark`.
- Ожидаемый результат: Все поверхности, `selected`, `disabled`, `sticky`, иконки, описания и границы читаемы и корректно инвертированы.
- Свидетельства: `TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] RTL-режим (`dir="rtl"`, `1440×900`)
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit (`1440×900`, RTL)
- Шаги: Переключить кнопку `Direction: LTR` → `Direction: RTL`.
- Ожидаемый результат: Текст, выравнивание (`align="left|center|right"`), `dividerX` (`border-inline-end`), `stickyLeft`, чип сортировки и иконка тултипа корректно зеркалируются без наложений.
- Свидетельства: `TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Области заголовка (`scope`), `colspan`/`rowspan`, `tag="td"` и `align`/`alignVertical`
- Приоритет: P1
- Окружение: Chrome (`1440×900`)
- Шаги: Проверить атрибуты `scope` на `<th>` (`col`, `colgroup`, `row`, `rowgroup`) и отсутствие `scope` на `tag="td"`; проверить `data-value`, `id` метки/описания, `colspan`/`rowspan`, а также горизонтальное и вертикальное выравнивание.
- Ожидаемый результат: `scope` присутствует только на `<th>`; на `<td>` атрибут `scope` отсутствует; `align` и `alignVertical` соответствуют контракту.
- Свидетельства: `TC-VIS-004-chrome-align-closeup.png`.

### [TC-VIS-005] Кастомные иконки сортировки, `chipAttrs`, слоты и `tooltip`
- Приоритет: P1
- Окружение: Chrome (`1440×900`)
- Шаги: Проверить группы `Custom Sort Icons & Chip Attributes`, `Tooltip Integration` и `Slots (#default, #description, #context, #tooltip)`.
- Ожидаемый результат: `data-custom-chip="score-sort"` и палитра `indigo` применены к чипу; все 4 слота отображаются без наложений.
- Свидетельства: `TC-VIS-005-chrome-slots-tooltip-closeup.png`.

### [TC-VIS-006] Состояния `selected`, `disabled`, `stickyTop`/`stickyLeft` и `isSkeleton`
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit (`1440×900`)
- Шаги: Проверить классы и стили `selected`, `disabled`, `stickyTop`/`stickyLeft`, `d1-skeleton--active`/`aria-busy="true"`; прокрутить контейнер sticky-таблицы.
- Ожидаемый результат: `stickyTop`/`stickyLeft` остаются закреплёнными с непрозрачным фоном; скелетон отображается корректно и отключается по кнопке.
- Свидетельства: `TC-VIS-006-chrome-states-closeup.png`.

---

## INT — Функциональное поведение и состояния взаимодействия

### [TC-INT-001] 3-шаговый цикл сортировки (`asc → desc → none`) и синхронизация `aria-sort`
- Приоритет: P0
- Окружение: Chrome, Firefox, WebKit
- Шаги: Проверить начальный `aria-sort="descending"` на колонке `Age` (`desc`); кликнуть по чипу сортировки `Age` → `none`, затем `Name` → `ascending` → `descending` → `none`; проверить пресеты `Sort Age Asc` / `Clear Sort`.
- Ожидаемый результат: `aria-sort`, `Active Column`, `Active Direction` и `Payload` (`@sort`) строго синхронизированы на каждом шаге.

### [TC-INT-002] Кастомная сортировка (`Score` / `Rank`)
- Приоритет: P2
- Окружение: Chrome, Firefox, WebKit
- Шаги: Кликнуть по чипу сортировки `Rank`, затем повторно; проверить `aria-sort`, выбранное состояние чипа и видимость иконок `sort` → `keyboard_arrow_up` → `keyboard_arrow_down`.
- Ожидаемый результат: Сортировка переключается на `Rank` (`ascending` → `descending` → `none`), `Score` теряет `aria-sort`, иконки объектного конфига рендерятся корректно.

### [TC-INT-003] Интерактивный тултип (hover, click, клавиатура `Enter`/`Space`/`Escape`)
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit
- Шаги: Нажать/сфокусировать иконку-триггер тултипа (`Default Tooltip`, `Custom Tooltip Icon`, `Slotted Tooltip`), проверить появление содержимого тултипа и закрытие по `Escape`/вне области.
- Ожидаемый результат: Триггер имеет `role="button"`, `tabindex="0"`, `aria-label`; тултип открывается и закрывается без залипания.
- Свидетельства: `TC-INT-003-chrome-tooltip-open.png`.

### [TC-INT-004] Переключатели `selected`, `disabled` и блокировка `@sort` при `disabled`
- Приоритет: P0
- Окружение: Chrome, Firefox, WebKit
- Шаги: Нажать `Controlled Header` sort chip при `disabled=false` (проверить `Controlled Sort Count` += 1), затем нажать `Toggle Disabled` (`disabled=true`), проверить `disabled`/`aria-disabled` на чипе и попытаться кликнуть/активировать с клавиатуры.
- Ожидаемый результат: В состоянии `disabled=true` чип заблокирован и `Controlled Sort Count` не увеличивается.

### [TC-INT-005] Динамические переключатели `Toggle Label Clamp` и `Toggle Skeleton`
- Приоритет: P2
- Окружение: Chrome
- Шаги: Переключить `Toggle Label Clamp` (`true → false → true`) и `Toggle Skeleton` (`true → false → true`).
- Ожидаемый результат: Класс `d1-tableHeaderItem--labelClamp` и `aria-busy`/`inert` скелетона реактивно обновляются.

### [TC-INT-006] Sticky-прокрутка по X и Y
- Приоритет: P2
- Окружение: Chrome
- Шаги: Прокрутить `.demo-table-header-item-page__scroll` на `scrollLeft = 220`, `scrollTop = 60` и измерить координаты `Pinned Header`.
- Ожидаемый результат: `Pinned Header` остаётся закреплённым с `z-index` выше обычных ячеек и непрозрачным фоном.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Граничные значения (`0`, `""`, Unicode/emoji, длинная неразрывная строка, отсутствие `index`)
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit
- Шаги: Проверить рендеринг `:label="0"`, `label=""`, Unicode `"Привет · Học tiếng Việt · 🚀"`, `label-clamp` на неразрывном токене в `280px` контейнере; кликнуть `No Index Sort` и проверить, что `Controlled Sort Count` не меняется.
- Ожидаемый результат: `0` рендерится как `"0"`; пустая метка не создаёт пустой `__body`; длинная строка переносится/обрезается без поломки таблицы; клик без `index` не эмитит `@sort`.

### [TC-BND-002] XSS-экранирование
- Приоритет: P0
- Окружение: Chrome
- Шаги: Проверить ячейку `<img src=x onerror=alert(1)>`.
- Ожидаемый результат: Текст отображается буквально, количество вставленных `<img>` внутри ячейки равно `0`.

### [TC-BND-003] Жизненный цикл `v-if` (unmount / remount)
- Приоритет: P1
- Окружение: Chrome
- Шаги: Нажать `Toggle Mount` дважды (`true → false → true`).
- Ожидаемый результат: Таблица полностью размонтируется (`0` ячеек) и повторно монтируется (`6` ячеек) без ошибок в консоли.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица разрешений (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`)
- Приоритет: P1
- Окружение: Chrome, Firefox, WebKit
- Шаги: Проверить отсутствие горизонтального переполнения на уровне документа (`scrollWidth <= clientWidth`).
- Ожидаемый результат: `overflow: false` на всех разрешениях во всех 3 движках (широкие таблицы прокручиваются внутри `.d1-group`).
- Свидетельства: `TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Приоритет: P1
- Окружение: Chrome (`320×568`)
- Шаги: Проверить `document.documentElement.scrollWidth <= 320`.
- Ожидаемый результат: Нет горизонтального скролла страницы.
- Свидетельства: `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] `axe-core` аудит (Light & Dark)
- Приоритет: P0
- Окружение: Chrome (Light & Dark)
- Шаги: Запустить `axe.run()` на странице и отдельно проверить, принадлежат ли нарушения элементам `.d1-tableHeaderItem`.
- Ожидаемый результат: `0` нарушений `axe-core` внутри `D1TableHeaderItem` в Light и Dark (предсуществующий `heading-order` обёртки демо-страницы отмечается как `⚠️`).

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark)
- Приоритет: P1
- Окружение: Chrome (Light & Dark)
- Шаги: Измерить контраст метки, описания, иконки тултипа и активного чипа сортировки.
- Ожидаемый результат: Нормальный текст ≥ `4.5:1`, нетекстовые элементы/границы/иконки ≥ `3:1`.

### [TC-A11Y-003] Клавиатурная навигация, `:focus-visible`, ARIA и размеры целей (WCAG 2.4.7 / 2.5.8)
- Приоритет: P0
- Окружение: Chrome
- Шаги: Проверить `role="button"`, `aria-label`, `tabindex="0"` и минимальный размер `24×24px` у всех триггеров тултипа и чипов сортировки; сфокусировать триггер тултипа и чип сортировки с клавиатуры (`Tab`), проверить видимый фокус.
- Ожидаемый результат: Все интерактивные цели ≥ `24×24px`, имеют доступное имя, фокусируются с клавиатуры с видимым `:focus-visible` индикатором.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 text spacing
- Приоритет: P1
- Окружение: Chrome
- Шаги: Проверить режимы `reducedMotion: 'reduce'`, `forcedColors: 'active'` (включая фокус на тултип-триггере и `selected`-ячейку) и переопределение интервалов текста (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) на ширине `640px`.
- Ожидаемый результат: Очертание фокуса (`forcedColorsFocus`) и `selected` различимы в high-contrast режиме; text spacing не вызывает горизонтального переполнения страницы.
- Свидетельства: `TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы
- Приоритет: P0
- Окружение: Chrome, Firefox, WebKit
- Шаги: Собрать все события `console` (`error`), `pageerror` и `response` (`status >= 400`) на протяжении всего прогона.
- Ожидаемый результат: `0` console errors, `0` page errors, `0` failed network requests во всех 3 движках (замечание Quirks Mode в Firefox — предсуществующая обёртка `packages/demo/index.html`).
