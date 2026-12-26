# Тест-кейсы для `TableRecord` (`D1TableRecord`)

- **Целевой компонент:** `D1TableRecord` (`packages/d1/src/components/Ui/TableRecord/D1TableRecord.vue`) ← `TableRecord` (`packages/constructor/src/constructors/TableRecord/`)
- **Стенд:** `http://127.0.0.1:4175/component-table-record` (`packages/demo/src/pages/components/DemoTableRecordPage.vue`)
- **Браузерная матрица:** Google Chrome (полная матрица + `axe-core` + CDP Accessibility Tree + контраст + `prefers-reduced-motion` + `forced-colors` + рефлоу), Mozilla Firefox и WebKit (Light/Dark/RTL, интеракции, адаптивность, консоль/сеть).

---

## Матрица покрытия

| Контракт / требование | Кейсы |
|---|---|
| Базовые строки, форматы значений, `selected`/`disabled`, `stickyTop`/`stickyLeft`, атрибуты ячеек | `TC-VIS-001`..`TC-VIS-009` |
| Слоты (`#<col>`, `#default`, `#header-<col>`, `#header-default`, `#foot-<col>`, `#foot-default`) | `TC-VIS-005`, `TC-VIS-008` |
| Явный `scope` (`colgroup`/`rowgroup`), `isHeader`, `isFoot`, приоритет `data-key` | `TC-VIS-010`, `TC-INT-005`, `TC-A11Y-003` |
| `@sort`, переключение `selected`/`disabled`, `isSkeleton`, `v-if` unmount/remount, прокрутка `sticky` | `TC-INT-001`..`TC-INT-006` |
| `0`, пустые строки, `'*none'`, длинный неразрывный текст, Unicode/эмодзи, XSS, узкий контейнер | `TC-BND-001`..`TC-BND-003` |
| Адаптивность `1920×1080`..`320×568` (WCAG 1.4.10) | `TC-RSP-001`, `TC-RSP-002` |
| `axe-core` Light & Dark, WCAG 1.4.3, `:focus-visible`, 24×24px, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 | `TC-A11Y-001`..`TC-A11Y-004` |
| Консоль, `pageerror`, сеть | `TC-LOG-001` |

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Light Theme (`1440×900`, Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Базовый рендеринг всех групп `D1TableRecord` в светлой теме
- Environment: Chrome, Firefox, WebKit, `1440×900`, `theme: light`
- Preconditions: Стенд загружен, шрифты готовы, Vue смонтирован
- Steps: 1. Открыть стенд. 2. Проверить отсутствие горизонтального переполнения документа и таблиц. 3. Снять скриншот.
- Expected result: Все 28 строк `D1TableRecord` отрендерены без клиппинга, наложений и `docOverflow`.
- Evidence: Скриншоты Chrome/Firefox/WebKit, геометрия.

### [TC-VIS-002] Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Корректность цветовых токенов в тёмной теме
- Environment: Chrome, Firefox, WebKit, `1440×900`
- Preconditions: Светлая тема загружена
- Steps: 1. Переключить тему кнопкой `Theme: Light`. 2. Убедиться, что добавлен `.d1-dark`. 3. Снять скриншот Chrome.
- Expected result: Все тексты, границы, выделенные строки и чипы читаемы, переполнения нет.
- Evidence: `TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Зеркалирование колонок, выравнивания и разделителей в RTL
- Environment: Chrome, Firefox, WebKit, `1440×900`
- Steps: 1. Переключить направление кнопкой `Direction: LTR`. 2. Проверить `dir="rtl"` и отсутствие `docOverflow`. 3. Снять скриншоты.
- Expected result: Порядок колонок, `text-align`, разделители и иконки отзеркалены без наложений.
- Evidence: `TC-VIS-003-chrome-rtl-1440x900.png`, `TC-VIS-003-firefox-rtl-1440x900.png`, `TC-VIS-003-webkit-rtl-1440x900.png`.

### [TC-VIS-004] Строка заголовка (`isHeader`), сортировка и tooltip (Chrome)
- Priority: P1
- Requirement: Рендер `D1TableHeaderItem` с `scope="col"`, `tooltip`, `showSort`
- Expected result: Крупный план показывает ровные границы, `ID ?`, `Name ↑`, `Role ⇅`, `Salary ⇅`.
- Evidence: `TC-VIS-004-chrome-header-sort-closeup.png`.

### [TC-VIS-005] Строка подвала (`isFoot`) и слоты `#foot-<col>` / `#foot-default` (Chrome)
- Priority: P1
- Requirement: Рендер `<tfoot>` через `isFoot` и футер-слоты
- Expected result: Чистый рендер `Total [id]`, `2 Members [name]`, `All Teams [role]`, `$17,500 (foot-salary)`.
- Evidence: `TC-VIS-005-chrome-foot-closeup.png`.

### [TC-VIS-006] Состояния `selected` и `disabled` (Chrome)
- Priority: P1
- Requirement: Визуальная индикация выбранной и отключённой строк
- Expected result: Выбранная строка выделена фоновым оттенком, отключённая приглушена по токену opacity.
- Evidence: `TC-VIS-006-chrome-states-closeup.png`.

### [TC-VIS-007] Закрепление `stickyTop` и `stickyLeft` при прокрутке (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Поведение `stickyTop` и `stickyLeft` при реальном вертикальном и горизонтальном скролле
- Steps: 1. Прокрутить `.demo-table-record-page__scroll` вниз и вправо. 2. Измерить `th[data-index="id"]` относительно контейнера.
- Expected result: `th[data-index="id"]` закреплён в `top: 0, left: 0`; `td[data-index="id"]` закреплён в `left: 0`.
- Evidence: `TC-VIS-007-chrome-sticky-scrolled.png`.

### [TC-VIS-008] Слоты `#<col>`, `#default`, `#header-<col>`, `#header-default` (Chrome)
- Priority: P1
- Requirement: Проекция именованных и дефолтных слотов заголовков и ячеек
- Expected result: Слоты рендерятся корректно, чип `Product Design` в `#role` и метки `Col: ...` / `Header Slot: Name` без наложений.
- Evidence: `TC-VIS-008-chrome-slots-closeup.png`.

### [TC-VIS-009] Состояние `isSkeleton` внутри `D1Skeleton` (Chrome)
- Priority: P1
- Requirement: Скелетон-заглушки и `aria-busy="true"`
- Expected result: Показаны плейсхолдеры для всех 4 колонок, предок имеет `aria-busy="true"`.
- Evidence: `TC-VIS-009-chrome-skeleton-closeup.png`.

### [TC-VIS-010] Явный `scope` (`colgroup`/`rowgroup`) и приоритет `data-key` (Chrome)
- Priority: P1
- Requirement: Сохранение явного `cell.scope` и приоритет ключей строки
- Expected result: `Period (colgroup)` и `Metrics (colgroup)` сохраняют `scope="colgroup"`, `North Region (rowgroup)` сохраняет `scope="rowgroup"`; `colspan="2"` выровнен чисто.
- Evidence: `TC-VIS-010-chrome-scope-keys-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Программное и пользовательское управление сортировкой `@sort` (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Проброс события `sort` из `TableHeaderItem` через `TableRecord` и обновление `aria-sort`
- Steps: 1. Нажать `Sort Salary Desc` → проверить `salary aria-sort="descending"`. 2. Кликнуть чип сортировки `Role` → проверить `role aria-sort="ascending"` и payload `{"column":"role","dir":"asc"}`. 3. Нажать `Enter` на чипе `Name` (Chrome) → проверить `name aria-sort="ascending"`. 4. Нажать `Reset Sort` → проверить сброс `aria-sort`.
- Expected result: Все переходы синхронны и корректно эмитят `@sort`.

### [TC-INT-002] Переключение состояний `selected` и `disabled` (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Реактивная синхронизация `aria-selected`, `aria-disabled` и CSS-классов строки/ячеек
- Steps: 1. Нажать `Toggle Selected` и `Toggle Disabled`. 2. Проверить атрибуты на `<tr>` и `<td>`. 3. Вернуть исходное состояние.
- Expected result: `tr` получает `aria-disabled="true"` и теряет `aria-selected`; `td` получает `d1-tableItem--disabled` и `aria-disabled="true"`, но НЕ `aria-selected`.

### [TC-INT-003] Переключение `D1Skeleton` (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Переключение `aria-busy` с `true` на `false`
- Expected result: До клика `busyBefore: true`, после `busyAfter: false`.

### [TC-INT-004] Размонтирование и повторное монтирование `v-if` (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Безопасный жизненный цикл без ошибок и утечек
- Expected result: `unmounted === 0`, `remounted === 1`, `0` ошибок консоли.

### [TC-INT-005] Разрешение `data-key` (приоритеты и fallback) (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: `props.index` > `item.index` (включая `0`) > `item.value` > внешний `data-key`
- Expected result: Присутствуют `tr[data-key="explicit-row-1"]`, `tr[data-key="0"]`, `tr[data-key="record-from-value"]`, `tr[data-key="external-fallback-key"]`, `tr[data-key="props-index-wins"]`; `ignored-external-key` отсутствует.

### [TC-INT-006] Ячейки `'*none'` и объединение `colspan` (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Скрытие перекрытых ячеек через `.d1-tableRecord--none` (`display: none`)
- Expected result: Все ячейки со значением `'*none'` (в `merged-span` и `scope-header`) имеют `display: none`.

---

## BND — Граничные значения и безопасность

### [TC-BND-001] Граничные значения: `0`, Unicode/эмодзи, длинный неразрывный текст в узком контейнере `280px` (Chrome / Firefox / WebKit)
- Priority: P1
- Requirement: Корректный рендер `id: 0`, `Привет · Học tiếng Việt · 🚀` и `LongUnbrokenToken_TableRecord_1234567890_End`
- Expected result: Данные не теряются, документ не переполняется.

### [TC-BND-002] Защита от XSS (`<img src=x onerror=alert(1)>`, Chrome)
- Priority: P0
- Requirement: Безопасное экранирование строковых значений ячеек
- Expected result: `injectedImgCount === 0`, литеральный текст присутствует в DOM.

### [TC-BND-003] Пустая строка данных (`item: {}`, Chrome / Firefox / WebKit)
- Priority: P2
- Requirement: Отсутствие исключений при пустом объекте строки
- Expected result: Строка `empty-row` рендерит 4 пустые ячейки без ошибок.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: Отсутствие горизонтального переполнения страницы во всех поддерживаемых ширинах
- Expected result: `docOverflow: false` на всех разрешениях; таблицы прокручиваются внутри `.d1-group`.
- Evidence: `TC-RSP-001-chrome-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome)
- Priority: P0
- Requirement: `scrollWidth === clientWidth === 320`
- Expected result: `docOverflow: false`, контент доступен через внутренний скролл групп.
- Evidence: `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] `axe-core` Light & Dark (Chrome)
- Priority: P0
- Requirement: `0` нарушений внутри `.d1-tableRecord` в Light и Dark; фиксация нарушений обёртки демо-страницы
- Expected result: `componentViolations.length === 0` в обеих темах.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark, Chrome)
- Priority: P1
- Requirement: Контраст основного/вторичного текста ≥ `4.5:1` в Light и Dark (отключённые ячейки исключены по WCAG 1.4.3)
- Expected result: Все активные метки, описания, заголовки, выбранные строки и подвал ≥ `4.5:1`.

### [TC-A11Y-003] Семантика `scope`, `tfoot` AX-роли, `:focus-visible`, цели `24×24px` (WCAG 2.4.7 / 2.5.8, Chrome)
- Priority: P1
- Requirement: Проверка ролей через CDP `Accessibility.getFullAXTree`, реальная навигация `Tab` и размеры интерактивных иконок
- Expected result: Tooltip и sort контролы ≥ `24×24px` с видимым `:focus-visible` outline при `Tab`; задокументированы роли `tfoot th`.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome)
- Priority: P1
- Requirement: Поддержка системных режимов доступности и увеличенных интервалов текста
- Expected result: `tableItemTransition: "0s"`, читаемый режим `forced-colors`, `overflow: false` при WCAG 1.4.12 на `640px`.
- Evidence: `TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: `0` ошибок консоли, `0` `pageerror`, `0` неудачных сетевых запросов
- Expected result: Полная чистота рантайма во всех 3 движках (кроме предсуществующего предупреждения Quirks Mode в Firefox из `packages/demo/index.html`).
