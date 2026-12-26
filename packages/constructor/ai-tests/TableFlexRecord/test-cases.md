# Спецификация визуального и функционального тестирования: `TableFlexRecord` (`D1TableFlexRecord`)

- **Компонент:** `D1TableFlexRecord` (`@dxtmisha/d1`) → `TableFlexRecordDesign` / `TableFlexRecord` / `TableFlexRecordLazy` (`@dxtmisha/constructor`)
- **Демо-стенд:** `http://127.0.0.1:4175/component-table-flex-record` (`packages/demo/src/pages/components/DemoTableFlexRecordPage.vue`)
- **Целевая матрица браузеров:**
  - Google Chrome (Blink) — полная матрица (`VIS`, `INT`, `BND`, `RSP`, `A11Y`, `LOG`)
  - Mozilla Firefox (Gecko) — Light/Dark/RTL, ключевые интеракции, responsive, runtime logs
  - WebKit — Light/Dark/RTL, ключевые интеракции, responsive, runtime logs
  - iOS Simulator (`xcrun simctl` / Mobile Safari) — проверка доступности окружения

---

## Матрица покрытия контракта

| Элемент контракта | Кейсы |
| --- | --- |
| `div[role="row"]`, `data-key` (`index`), `columns`, `item`, `tableItemAttrs` (`labelClamp`, `dividerX`, `dividerY`), `tableItemColumnAttrs` (`align`) | `TC-VIS-001`, `TC-VIS-004`, `TC-INT-001` |
| Темы Light / Dark, направление RTL | `TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003`, `TC-VIS-006`, `TC-VIS-007` |
| `lazy` + `defaultHeight` (`48`, `80`, `'4rem'`, `'56'`, `0`, `-10`, `undefined`) + `IntersectionObserver` | `TC-VIS-004`, `TC-INT-002`, `TC-INT-003`, `TC-BND-002` |
| `isHeader`, `@sort` (`SortColumnItem`), `resetSort` | `TC-INT-004`, `TC-A11Y-003` |
| `isFoot`, `#foot-<col>`, `#foot-default` | `TC-VIS-005` |
| По-ячеечный `isHeader`, `#header-<col>`, `#header-default`, `#<col>`, `#default` | `TC-VIS-005` |
| `selected`, `disabled` (`aria-selected`, `aria-disabled`, визуальные состояния) | `TC-INT-005`, `TC-VIS-001`, `TC-VIS-002`, `TC-A11Y-004` |
| `stickyTop` (строка и ячейка), переходы с `lazy=true`, `stickyLeft` | `TC-INT-006`, `TC-INT-007`, `TC-VIS-001` |
| `isSkeleton` (внутри `D1Skeleton`) | `TC-INT-008`, `TC-VIS-005` |
| Граничные данные (`0`, `*none`, длинный токен, Unicode/emoji/RTL, XSS), пустые `columns: []`, `v-if` unmount/remount | `TC-BND-001`, `TC-BND-002`, `TC-BND-003`, `TC-BND-004` |
| Адаптивность (`1920×1080`..`320×568` WCAG 1.4.10) | `TC-RSP-001`..`TC-RSP-006` |
| Доступность (`axe-core`, WCAG 1.4.3, клавиатура, `:focus-visible`, 24×24px, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12) | `TC-A11Y-001`..`TC-A11Y-008` |
| Консоль, `pageerror`, сеть во всех 3 движках | `TC-LOG-001`..`TC-LOG-003` |

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Базовый рендеринг в светлой теме (Chrome, 1440×900)
- **Приоритет:** P0
- **Требование:** Корректная вёрстка, типографика, отступы, выравнивание и разделители `D1TableFlexRecord`.
- **Окружение:** Google Chrome, Light, LTR, `1440×900`.
- **Предусловия:** Открыт `/component-table-flex-record`, дождались `networkidle`, `document.fonts.ready` и монтирования Vue.
- **Шаги:**
  1. Проверить наличие строк `.d1-tableFlexRecord` с `role="row"`, `display: flex`, `data-key`.
  2. Проверить header, обычные строки с `colspan=2`, `description`, `*none`, `dividerX`, `dividerY`, `align: 'right'`.
  3. Снять полностраничный и viewport скриншот.
- **Ожидаемый результат:** Строки рендерятся ровно, без перекрытий, обрезаний и горизонтального переполнения страницы.
- **Доказательства:** `screenshots/TC-VIS-001-chrome-light-1440x900.png`.

### [TC-VIS-002] Рендеринг в тёмной теме (Chrome, 1440×900)
- **Приоритет:** P1
- **Требование:** Корректная адаптация токенов (фон, текст, selected/disabled, sticky) под `.d1-dark`.
- **Окружение:** Google Chrome, Dark (`colorScheme: 'dark'` + `.d1-dark`), LTR, `1440×900`.
- **Шаги:**
  1. Переключить страницу в тёмную тему (`.d1-dark` на root и/или `emulateMedia({ colorScheme: 'dark' })`).
  2. Снять скриншот и проверить видимость текста и контраст.
- **Ожидаемый результат:** Читаемый текст, корректный фон для `selected`, `stickyTop`, `stickyLeft`, отсутствие артефактов.
- **Доказательства:** `screenshots/TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] Рендеринг в RTL-режиме (Chrome, 1440×900)
- **Приоритет:** P1
- **Требование:** Логическое зеркалирование `align`, `dividerX`, `stickyLeft` при `dir="rtl"`.
- **Окружение:** Google Chrome, Light, RTL (`document.documentElement.dir = 'rtl'`), `1440×900`.
- **Шаги:**
  1. Установить `dir="rtl"`.
  2. Проверить выравнивание и позицию `stickyLeft` ячеек.
  3. Снять скриншот.
- **Ожидаемый результат:** Верстка корректно зеркалируется, контент не обрезается и не перекрывается.
- **Доказательства:** `screenshots/TC-VIS-003-chrome-rtl-1440x900.png`.

### [TC-VIS-004] Форматы `defaultHeight` на ленивых строках (`48`, `80`, `'4rem'`)
- **Приоритет:** P1
- **Требование:** Корректная установка CSS-переменной `--d1-tableFlexRecord-sys-minHeight` и `contain-intrinsic-height`.
- **Окружение:** Google Chrome, Light, `1440×900`.
- **Шаги:**
  1. Проверить inline CSS-переменную на строках `height-48`, `height-80`, `height-4rem`.
  2. Проверить вычисленные `display` и высоту.
- **Ожидаемый результат:** Переменные равны `48px`, `80px`, `4rem` соответственно.
- **Доказательства:** DOM-измерения.

### [TC-VIS-005] Варианты слотов, `isFoot`, по-ячеечный `isHeader`, `isSkeleton`
- **Приоритет:** P1
- **Требование:** Корректное отображение `#foot-<col>`, `#foot-default`, `#header-<col>`, `#header-default`, `#<col>`, `#default` и `D1Skeleton`.
- **Окружение:** Google Chrome, Light, `1440×900`.
- **Шаги:**
  1. Проверить DOM-вывод всех именованных и default-слотов.
  2. Проверить наличие `.d1-skeleton__textVariant` в активном скелетоне.
  3. Снять крупный план секции слотов/скелетона.
- **Ожидаемый результат:** Все слоты и скелетон отображаются корректно без дублирования и поломки флекс-сетки.
- **Доказательства:** `screenshots/TC-VIS-005-chrome-slots-skeleton.png`.

### [TC-VIS-006] Кросс-браузерный рендеринг: Firefox (Light, Dark, RTL)
- **Приоритет:** P1
- **Требование:** Идентичная работа flex-строк, sticky, слотов и тем в Gecko.
- **Окружение:** Mozilla Firefox, `1440×900`, Light / Dark / RTL.
- **Ожидаемый результат:** 0 визуальных поломок, все строки `role="row"` отображаются.
- **Доказательства:** `screenshots/TC-VIS-006-firefox-light-1440x900.png`.

### [TC-VIS-007] Кросс-браузерный рендеринг: WebKit (Light, Dark, RTL)
- **Приоритет:** P1
- **Требование:** Идентичная работа flex-строк, `:has(> .d1-tableFlexItem--stickyTop)`, `content-visibility` и тем в WebKit.
- **Окружение:** WebKit, `1440×900`, Light / Dark / RTL.
- **Ожидаемый результат:** 0 визуальных поломок, `:has()` sticky работает предсказуемо.
- **Доказательства:** `screenshots/TC-VIS-007-webkit-light-1440x900.png`.

---

## INT — Функциональное поведение и интерактивные состояния

### [TC-INT-001] Проверка базовых привязок (`role="row"`, `data-key`, `colspan`, `*none`, `align`)
- **Приоритет:** P0
- **Требование:** Семантическая корректность строк, ключей и ячеек.
- **Окружение:** Google Chrome, Firefox, WebKit.
- **Шаги:**
  1. Проверить атрибуты строк `data-key="1"`, `data-key="2"`, `data-key="header-basic"`.
  2. Проверить `data-colspan="2"` и `d1-tableFlexRecord--none` для `*none`.
- **Ожидаемый результат:** Все атрибуты и модификаторы соответствуют контракту `TableRecord`/`TableFlexRecord`.

### [TC-INT-002] Переключение `lazy` в реальном скролл-контейнере
- **Приоритет:** P0
- **Требование:** Виртуализация ячеек вне зоны видимости через `IntersectionObserver` и мгновенный рендер при выключении `lazy`.
- **Окружение:** Google Chrome, Firefox, WebKit.
- **Шаги:**
  1. Проверить начальное состояние строк `lazy-1..lazy-16` (нижние строки вне контейнера скрыты либо с классом `--lazy`).
  2. Прокрутить скролл-контейнер до `lazy-16` и проверить появление ячеек.
  3. Нажать `Toggle Lazy`, убедиться что класс `--lazy` исчез и все 16 строк отрендерили ячейки.
  4. Нажать `Toggle Lazy` повторно и проверить восстановление `--lazy`.
- **Ожидаемый результат:** `Lazy Enabled` синхронизирован с DOM, ячейки появляются/скрываются без ошибок и утечек.

### [TC-INT-003] Динамическое изменение `defaultHeight` (`48` → `80` → `'4rem'` → `'56'` → `0` → `-10` → `undefined`)
- **Приоритет:** P1
- **Требование:** Реактивное обновление `--d1-tableFlexRecord-sys-minHeight` и игнорирование отрицательных / пустых значений.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Последовательно нажимать кнопки `Height: 80`, `Height: 4rem`, `Height: '56'`, `Height: 0`, `Height: -10`, `Height: none`.
  2. На каждом шаге читать `getPropertyValue('--d1-tableFlexRecord-sys-minHeight')` на строке `lazy-1`.
- **Ожидаемый результат:** `80px`, `4rem`, `56px`, `0px`, затем пустая строка для `-10` и `undefined`.

### [TC-INT-004] Сортировка в `isHeader` (`@sort`) и сброс `Reset Sort`
- **Приоритет:** P0
- **Требование:** Клик по кнопке сортировки в `D1TableFlexHeaderItem` всплывает через `D1TableFlexRecord` с `SortColumnItem`.
- **Окружение:** Google Chrome, Firefox, WebKit.
- **Шаги:**
  1. Кликнуть по сортировке колонки `Role`.
  2. Проверить обновление `Last Event`, `Sort Column`, `Sort Dir`, `Sort Payload`.
  3. Кликнуть по `Role` повторно (смена направления `asc` → `desc`).
  4. Нажать `Reset Sort`.
- **Ожидаемый результат:** Направление сортировки и payload обновляются корректно; сброс очищает `Sort Column` и `Sort Dir`.

### [TC-INT-005] Интерактивное переключение `selected` и `disabled`
- **Приоритет:** P0
- **Требование:** Синхронное обновление классов `--selected`/`--disabled` и `aria-selected`/`aria-disabled`.
- **Окружение:** Google Chrome, Firefox, WebKit.
- **Шаги:**
  1. Нажать `Toggle Selected`, проверить `aria-selected="true"` и `.d1-tableFlexRecord--selected`.
  2. Нажать `Toggle Disabled`, проверить `aria-disabled="true"` и `.d1-tableFlexRecord--disabled`.
  3. Снять оба состояния, проверить отсутствие `aria-selected` и `aria-disabled` (нет ложноположительных `"false"`).
- **Ожидаемый результат:** Все классы и ARIA-атрибуты строго синхронизированы.

### [TC-INT-006] Переходы `stickyTop` на не-заголовочной `lazy: true` строке (row-level и per-cell)
- **Приоритет:** P0
- **Требование:** Строка с `stickyTop` (из пропса или ячейки) никогда не бывает ленивой; снятие `stickyTop` включает `lazy`.
- **Окружение:** Google Chrome, Firefox, WebKit.
- **Шаги:**
  1. Проверить начальное состояние `sticky-dynamic-lazy` и `sticky-per-cell-lazy` (обе без `--lazy`, ячейки отрендерены).
  2. Нажать `Toggle StickyTop Row` → убедиться, что `sticky-dynamic-lazy` получила `--lazy` и CSS-переменную `52px`.
  3. Нажать `Toggle StickyTop Row` повторно → `--lazy` снят, ячейки видны.
  4. Повторить с `Toggle Per-Cell StickyTop` для `sticky-per-cell-lazy`.
- **Ожидаемый результат:** Переходы между `stickyTop` и `lazy` выполняются детерминированно без потери ячеек.

### [TC-INT-007] Поведение `stickyTop` и `stickyLeft` при прокрутке контейнера
- **Приоритет:** P1
- **Требование:** Закрепление шапки при вертикальном скролле и колонок `id`, `name` при горизонтальном скролле; фиксация геометрии через `rAF`/bounding boxes.
- **Окружение:** Google Chrome, WebKit.
- **Шаги:**
  1. Прокрутить `.demo-table-flex-record-page__scroll` (sticky таблицу) вертикально и горизонтально.
  2. Измерить `getBoundingClientRect().top` у `sticky-header` и `left` у `stickyLeft` ячеек.
  3. Снять скриншот в прокрученном состоянии.
- **Ожидаемый результат:** `sticky-header` удерживается у верхнего края контейнера; проверить, не перекрываются ли `stickyLeft` колонки `id` и `name`.
- **Доказательства:** `screenshots/TC-INT-007-chrome-sticky-scroll.png`.

### [TC-INT-008] Переключение `isSkeleton`
- **Приоритет:** P1
- **Требование:** Активация и снятие skeleton-заглушки без дублирования разметки.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Проверить активный скелетон (`.d1-skeleton__textVariant` присутствует, `aria-busy` или активный класс).
  2. Нажать `Toggle Skeleton`.
  3. Проверить снятие скелетона и возврат видимости контента.
- **Ожидаемый результат:** `Skeleton Active` становится `false`, текст читаем.

---

## BND — Граничные случаи, устойчивость и безопасность

### [TC-BND-001] Нулевое значение `0`, `*none`, Unicode/emoji/RTL, длинный неразрывный токен
- **Приоритет:** P1
- **Требование:** Безопасное отображение граничных скаляров, многоязычного текста и длинных строк без переполнения.
- **Окружение:** Google Chrome, Firefox, WebKit.
- **Шаги:**
  1. Проверить строку `boundary`: ячейка `id` содержит `"0"`, `status` скрыт (`--none`), `name` содержит `Привет · Học tiếng Việt · مرحبا بالعالم · 🚀`, `salary` переносится без выпадения за пределы `300px` контейнера.
- **Ожидаемый результат:** Значение `0` не теряется, `*none` скрыт, длинный токен переносится через `overflow-wrap: anywhere`.

### [TC-BND-002] XSS-экранирование строкового контента
- **Приоритет:** P0
- **Требование:** `<img src=x onerror=alert(1)>` отображается как обычный текст, скрипт не исполняется.
- **Окружение:** Google Chrome, Firefox, WebKit.
- **Шаги:**
  1. Проверить, что внутри строки `boundary` нет созданного `<img>` с `onerror`, а `textContent` содержит буквальную строку `<img src=x onerror=alert(1)>`.
  2. Проверить отсутствие диалогов `alert`.
- **Ожидаемый результат:** HTML-теги экранированы как текст, `dialog` не срабатывал.

### [TC-BND-003] Пустые `columns: []` и `item: {}`
- **Приоритет:** P1
- **Требование:** Рендеринг пустой строки `role="row"` без ошибок и лишних дочерних элементов.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Найти строку `data-key="empty-columns"`.
  2. Проверить `children.length === 0`, отсутствие ошибок в консоли.
- **Ожидаемый результат:** Пустая строка рендерится стабильно.

### [TC-BND-004] Размонтирование и повторное монтирование (`v-if`)
- **Приоритет:** P1
- **Требование:** Корректная очистка наблюдателей/подписок при unmount и восстановление при remount.
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Нажать `Toggle Mount` (размонтировать boundary-таблицу).
  2. Проверить отсутствие `data-key="boundary"` в DOM.
  3. Нажать `Toggle Mount` повторно и проверить полное восстановление строки.
- **Ожидаемый результат:** DOM полностью очищается и восстанавливается без ошибок консоли.

---

## RSP — Адаптивная вёрстка

### [TC-RSP-001] `1920×1080` (Wide Desktop)
- **Приоритет:** P2
- **Окружение:** Google Chrome, `1920×1080`.
- **Ожидаемый результат:** Нет горизонтального скролла `document.documentElement`, layout корректный.

### [TC-RSP-002] `1440×900` (Standard Desktop)
- **Приоритет:** P1
- **Окружение:** Google Chrome, Firefox, WebKit, `1440×900`.
- **Ожидаемый результат:** Нет горизонтального скролла страницы, все таблицы читаемы.

### [TC-RSP-003] `1024×768` (Landscape Tablet)
- **Приоритет:** P2
- **Окружение:** Google Chrome, `1024×768`.
- **Ожидаемый результат:** Нет горизонтального переполнения страницы.

### [TC-RSP-004] `768×1024` (Portrait Tablet)
- **Приоритет:** P2
- **Окружение:** Google Chrome, `768×1024`.
- **Ожидаемый результат:** Нет горизонтального переполнения страницы.

### [TC-RSP-005] `375×812` (Mobile)
- **Приоритет:** P1
- **Окружение:** Google Chrome, Firefox, WebKit, `375×812`.
- **Ожидаемый результат:** Нет горизонтального переполнения страницы (широкая sticky-таблица остаётся внутри `.demo-table-flex-record-page__scroll`).
- **Доказательства:** `screenshots/TC-RSP-005-chrome-375x812.png`.

### [TC-RSP-006] `320×568` (WCAG 1.4.10 Reflow)
- **Приоритет:** P1
- **Окружение:** Google Chrome, `320×568`.
- **Ожидаемый результат:** Нет горизонтального скролла страницы, содержимое остаётся доступным.
- **Доказательства:** `screenshots/TC-RSP-006-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` в Light теме
- **Приоритет:** P0
- **Окружение:** Google Chrome, Light, `1440×900`.
- **Шаги:**
  1. Инжектить `axe.js`, прогнать анализ на странице и отдельно отфильтровать нарушения внутри `.d1-tableFlexRecord`.
- **Ожидаемый результат:** 0 нарушений внутри `D1TableFlexRecord`. Предуществующее `heading-order` оболочки демо (`D1Page` `h1` → `D1Group` `h4`) фиксируется как `⚠️`.

### [TC-A11Y-002] Автоматический аудит `axe-core` в Dark теме
- **Приоритет:** P0
- **Окружение:** Google Chrome, Dark, `1440×900`.
- **Ожидаемый результат:** 0 нарушений внутри `D1TableFlexRecord`.

### [TC-A11Y-003] Контрастность WCAG 1.4.3, семантика ARIA и клавиатурная навигация
- **Приоритет:** P0
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Проверить роли `row`, `columnheader`, `rowheader`, `cell`, `scope="col"` / `scope="row"`, `aria-selected`, `aria-disabled`.
  2. Сфокусировать кнопку сортировки через `Tab`, активировать `Enter`/`Space`, проверить `:focus-visible` outline.
  3. Проверить минимальный размер интерактивных целей (`>= 24×24px`, WCAG 2.5.8).
- **Ожидаемый результат:** Полная клавиатурная доступность, читаемый контраст (`>= 4.5:1`), видимый фокус, цели `>= 24×24px`.

### [TC-A11Y-004] Режим повышенной контрастности `forced-colors: active`
- **Приоритет:** P1
- **Окружение:** Google Chrome (`emulateMedia({ forcedColors: 'active' })`).
- **Шаги:**
  1. Включить `forced-colors: active`.
  2. Проверить, что `selected` и `disabled` ячейки сохраняют различимое системное выделение (`Highlight`/`GrayText` или outline/border).
  3. Снять скриншот.
- **Ожидаемый результат:** Состояния читаемы и различимы без опоры только на цвет фона.
- **Доказательства:** `screenshots/TC-A11Y-004-chrome-forced-colors.png`.

### [TC-A11Y-005] `prefers-reduced-motion: reduce`
- **Приоритет:** P2
- **Окружение:** Google Chrome (`emulateMedia({ reducedMotion: 'reduce' })`).
- **Ожидаемый результат:** Нет навязчивых или необратимых анимаций, компонент стабильно интерактивен.

### [TC-A11Y-006] Переопределение интервалов текста (WCAG 1.4.12)
- **Приоритет:** P2
- **Окружение:** Google Chrome.
- **Шаги:**
  1. Применить `line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`.
  2. Проверить отсутствие критического обрезания или наложения строк.
- **Ожидаемый результат:** Контент остаётся читаемым и не перекрывается.

---

## LOG — Здоровье рантайма, консоль и сеть

### [TC-LOG-001] Google Chrome: 0 console errors, 0 pageerrors, 0 failed requests
- **Приоритет:** P0
- **Ожидаемый результат:** Чистые консоль и сеть на всём протяжении сценариев.

### [TC-LOG-002] Mozilla Firefox: 0 console errors, 0 pageerrors, 0 failed requests
- **Приоритет:** P0
- **Ожидаемый результат:** 0 ошибок JS/сети (допустимо предупреждение Quirks Mode от `packages/demo/index.html` как `⚠️`).

### [TC-LOG-003] WebKit: 0 console errors, 0 pageerrors, 0 failed requests
- **Приоритет:** P0
- **Ожидаемый результат:** 0 ошибок JS/сети на всём протяжении сценариев.
