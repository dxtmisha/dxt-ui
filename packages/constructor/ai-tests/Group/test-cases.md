# Тест-кейсы: `Group` (`D1Group`)

- **Целевой компонент:** `D1Group` ([D1Group.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Group/D1Group.vue)) / конструктор `Group` ([Group.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Group/Group.ts), [GroupDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Group/GroupDesign.tsx), наследует `Block` / `BlockDesign`)
- **Демо-страница:** `http://127.0.0.1:4175/component-group` ([DemoGroupPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoGroupPage.vue))
- **Контракт и источники:** `packages/constructor/src/constructors/Group/`, `packages/constructor/src/constructors/Block/`, `packages/constructor/src/constructors/Header/`, `packages/d1/src/components/Ui/Group/`
- **Браузерная матрица:** Google Chrome (полный прогон + `axe-core`, контраст, rAF, `forced-colors`, `prefers-reduced-motion`, WCAG 1.4.12), Mozilla Firefox (ключевые VIS/INT/RSP/LOG), WebKit (ключевые VIS/INT/RSP/LOG). Примечание: `xcrun simctl` / iOS Simulator недоступен.

---

## Матрица покрытия

| Категория | Кейсы | Охваченный контракт |
| --- | --- | --- |
| VIS | `TC-VIS-001`..`TC-VIS-005` | Анатомия по умолчанию, Light/Dark, RTL, палитры, `iconAttrs`/`headerAttrs`, объектные иконки, `icon=null`, все слоты, составные интеграции |
| INT | `TC-INT-001`..`TC-INT-006` | `tag`, `tagHeader`, `iconTurn`, `iconHide`, `iconDir`, `iconPalette`, `selected`, `captionDecorative`, клики/клавиатура в `#trailing`, `area` контекст, rAF-переходы, `v-if` lifecycle |
| BND | `TC-BND-001`..`TC-BND-004` | Пустой/пробельный/body-only, числовой `0`, отрицательные/дробные числа, Unicode/emoji/длинная строка/узкий контейнер, XSS-экранирование |
| RSP | `TC-RSP-001`..`TC-RSP-002` | `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` (WCAG 1.4.10 Reflow) |
| A11Y | `TC-A11Y-001`..`TC-A11Y-005` | `axe-core` (Light/Dark), контраст WCAG 1.4.3, WAI-ARIA (`aria-labelledby`, `aria-describedby`, `role`), Tab/`:focus-visible`/24×24px, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 |
| LOG | `TC-LOG-001`..`TC-LOG-003` | `console.error`, `pageerror`, сетевые сбои в Chrome, Firefox, WebKit |

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Полная анатомия `D1Group` в Light теме

- Приоритет: P0
- Требование: Базовый рендер `headline`, `label` (`h4`), `caption`, `description`, `icon`, `default` slot и дизайн-токены `d1.group`
- Окружение: Chrome, Firefox, WebKit, `1440×900`, Light
- Предусловия: Открыта `/component-group`, шрифты загружены (`document.fonts.ready`)
- Шаги:
  1. Найти `[data-testid="demo-group-full"]`.
  2. Проверить наличие дочерних элементов `.d1-group__body`, `.d1-group__headline`, `.d1-group__header`, `.d1-group__description` и контента по умолчанию.
  3. Снять вычисленные стили (`gap`, `display`, `font-size`, `color`) и скриншот.
- Ожидаемый результат: Все элементы отображаются без наложений, обрезаний и смещений; корневой тег `DIV`, заголовок `H4`.
- Доказательства: Скриншот полной страницы и крупный план `demo-group-full`, вычисленные стили.

### [TC-VIS-002] Отображение в Dark теме

- Приоритет: P0
- Требование: Корректные цвета и читаемость в `.d1-dark`
- Окружение: Chrome, Firefox, WebKit, `1440×900`, Dark
- Предусловия: Включена тёмная тема через переключатель или класс `.d1-dark` на корневом контейнере
- Шаги:
  1. Активировать Dark тему.
  2. Проверить вычисленные цвета `headline`, `label`, `caption`, `description` и фонов.
  3. Снять скриншоты.
- Ожидаемый результат: Контент читаем, контраст соответствует WCAG 1.4.3, нет «исчезнувшего» тёмного текста на тёмном фоне.
- Доказательства: Скриншот `TC-VIS-002-chrome-dark-1440x900.png` (и Firefox/WebKit).

### [TC-VIS-003] Направление RTL и зеркалирование

- Приоритет: P1
- Требование: Корректный RTL-макет (`dir="rtl"`) для всего компонента и иконок `iconDir`
- Окружение: Chrome, Firefox, WebKit, `1440×900`, `dir="rtl"`
- Предусловия: Страница или контейнер `[data-testid="demo-group-icon-rtl"]` имеет `dir="rtl"`
- Шаги:
  1. Проверить локальный RTL-блок `demo-group-icon-rtl` и страницу в `dir="rtl"`.
  2. Убедиться, что порядок элементов и выравнивание зеркалируются, а `iconDir` добавляет соответствующий класс/трансформацию.
- Ожидаемый результат: Нет перекрытий, горизонтального переполнения или физического «прилипания» текста к неверному краю.
- Доказательства: Скриншот `TC-VIS-003-chrome-rtl-1440x900.png` и `demo-group-icon-rtl`.

### [TC-VIS-004] Палитра `.d1-palette--blue`, объектная иконка и `icon=null`

- Приоритет: P1
- Требование: `iconPalette`, `iconAttrs`, `headerAttrs`, объектный формат `icon` и отключение иконки при `icon=null`
- Окружение: Chrome, `1440×900`
- Шаги:
  1. Проверить `[data-testid="demo-group-icon-attrs"]` (класс `.demo-group-header-extra`, атрибут `[data-group-icon="repo"]`, наследование палитры `.d1-palette--blue`).
  2. Проверить `[data-testid="demo-group-icon-object"]` (наличие иконки `star`).
  3. Проверить `[data-testid="demo-group-icon-null"]` (отсутствие элемента `.d1-icon`).
- Ожидаемый результат: Атрибуты объединены без потерь, `icon=null` не создаёт пустой узел иконки.
- Доказательства: DOM-ассерты и скриншот секции.

### [TC-VIS-005] Все слоты и составные интеграции

- Приоритет: P1
- Требование: Слоты `#headline`, `#label`, `#caption`, `#trailing`, `#description`, `#default`; интеграция `D1Badge`, `D1Bleed`, `D1Alert`
- Окружение: Chrome, `1440×900`
- Шаги:
  1. Проверить рендер всех 6 слотов в `[data-testid="demo-group-slots"]`.
  2. Проверить вёрстку `[data-testid="demo-group-compound"]` (наличие `D1Badge`, `D1Bleed`, `D1Alert`).
- Ожидаемый результат: Все слоты и вложенные D1-компоненты отображаются без наложений и обрезаний.
- Доказательства: Крупный план `TC-VIS-005-chrome-slots-compound.png`.

---

## INT — Функциональное поведение и интерактивные состояния

### [TC-INT-001] Реактивная смена `tag` и `tagHeader`

- Приоритет: P0
- Требование: Полиморфные корневой тег (`div`, `section`, `article`, `aside`) и тег заголовка (`h1`..`h6`)
- Окружение: Chrome, Firefox, WebKit
- Шаги:
  1. Нажать кнопки `section`, `article`, `aside`, затем вернуть `div`.
  2. Нажать кнопки `header: h2`, `header: h5`, затем `header: h4`.
  3. После каждого клика проверить `tagName` корня `[data-testid="demo-group-reactive-tags"]`, тег заголовка и `DemoValue`.
- Ожидаемый результат: DOM-теги мгновенно меняются, `label-id` и `description-id` сохраняются.
- Доказательства: Лог проверок в отчёте.

### [TC-INT-002] Интерактивные флаги иконки, `selected` и `captionDecorative`

- Приоритет: P1
- Требование: Реактивные `iconTurn`, `iconHide`, `iconDir`, `iconPalette`, `selected`, `captionDecorative`
- Окружение: Chrome
- Шаги:
  1. Переключить каждую из 6 кнопок в секции «Icons, States, Decorative Caption & headerAttrs».
  2. Проверить изменение классов/стилей иконки (`--turn`, `--hide`, `--dir`, `--palette`), смену `star` ↔ `favorite` и `aria-hidden` на декоративной подписи `(private)`.
- Ожидаемый результат: Каждое состояние корректно входит и выходит без «залипания».
- Доказательства: Измерения DOM/computed styles и скриншот после переключения.

### [TC-INT-003] Интерактивный слот `#trailing` (мышь и клавиатура)

- Приоритет: P1
- Требование: Действия внутри слота `#trailing` реагируют на клик, `Enter` и `Space`
- Окружение: Chrome, Firefox, WebKit
- Шаги:
  1. Найти кнопку `Edit` внутри `[data-testid="demo-group-slots"]`.
  2. Выполнить клик мышью, нажатие `Enter` и `Space` в фокусе.
  3. Проверить рост `DemoValue` (`actionClicks`: `0` → `1` → `2` → `3`).
- Ожидаемый результат: Каждое действие инкрементирует счётчик ровно на 1.
- Доказательства: Фактические значения счётчика.

### [TC-INT-004] Каскадирование контекста `area` (`group` ↔ `compact`)

- Приоритет: P1
- Требование: `HeaderInclude`/`Header` пробрасывает `area="header"` в `#trailing`, а тело наследует `area` от `D1Group`
- Окружение: Chrome
- Шаги:
  1. Проверить исходное состояние (`area = group`): trailing показывает `#header`, тело показывает `#group`.
  2. Нажать кнопку `area = compact`.
  3. Проверить, что trailing остаётся `#header`, а тело переключается на `#compact`.
- Ожидаемый результат: Изоляция области шапки и реактивное обновление области контента.
- Доказательства: Тексты `[data-testid="demo-group-trailing-area"]` и `[data-testid="demo-group-body-area"]`.

### [TC-INT-005] Проверка rAF-перехода при переключении `iconTurn`

- Приоритет: P2
- Требование: Плавная трансформация без артефактов, корректное завершение при быстром переключении
- Окружение: Chrome
- Шаги:
  1. Запустить `requestAnimationFrame`-семплирование `transform` и `getBoundingClientRect()` на иконке `demo-group-icon-attrs`.
  2. Нажать `Toggle Icon Turn`, подождать ~60ms и снова переключить обратно (reversal), затем включить и дождаться стабилизации.
- Ожидаемый результат: Нет NaN/скачков координат, иконка возвращается в корректное состояние, нет зависших inline-стилей.
- Доказательства: Количество кадров и измеренные `transform`.

### [TC-INT-006] Жизненный цикл `v-if` (Unmount → Mount)

- Приоритет: P1
- Требование: Корректное удаление и повторное монтирование без ошибок и дублирования ID
- Окружение: Chrome
- Шаги:
  1. Проверить наличие `[data-testid="demo-group-lifecycle"]`.
  2. Нажать `Unmount Group`, проверить отсутствие в DOM.
  3. Нажать `Mount Group`, проверить повторный рендер, корректность `aria-labelledby`/`aria-describedby` и отсутствие ошибок в консоли.
- Ожидаемый результат: Чистый цикл размонтирования/монтирования.
- Доказательства: Лог DOM-проверок и счётчик консольных ошибок.

---

## BND — Граничные значения, отказоустойчивость и безопасность

### [TC-BND-001] Пустой, пробельный и body-only `D1Group`

- Приоритет: P1
- Требование: Не рендерить пустую обёртку `.d1-group__body`, если `headline`, `header` и `description` отсутствуют или содержат только пробелы
- Окружение: Chrome
- Шаги:
  1. Проверить `[data-testid="demo-group-empty"]` — нет `.d1-group__body`, нет `aria-labelledby`/`aria-describedby`.
  2. Проверить `[data-testid="demo-group-whitespace"]` — нет `.d1-group__body`.
  3. Проверить `[data-testid="demo-group-body-only"]` — нет `.d1-group__body`, отображается `<p>` контента.
- Ожидаемый результат: Чистый DOM без пустых обёрток и висячих ARIA-ссылок.
- Доказательства: DOM-ассерты.

### [TC-BND-002] Числовой `0`, отрицательные/дробные числа и 1-символьный `label`

- Приоритет: P1
- Требование: Falsy-число `0` не отбрасывается (`isFilledOrNumber`)
- Окружение: Chrome
- Шаги:
  1. Проверить `[data-testid="demo-group-zero"]` — `headline`, `label`, `caption`, `description` выводят `0`.
  2. Проверить `[data-testid="demo-group-numeric"]` — `-42`, `A`, `99.95`, `-12.5`.
- Ожидаемый результат: Все числовые значения отрендерены, `aria-labelledby` и `aria-describedby` указывают на существующие узлы.
- Доказательства: Текстовые и ARIA-проверки.

### [TC-BND-003] Unicode, длинная неразрывная строка и узкий контейнер (`260px`)

- Приоритет: P1
- Требование: Корректный перенос (`wrapAnywhere` / `fluid`) без горизонтального переполнения
- Окружение: Chrome
- Шаги:
  1. Проверить `[data-testid="demo-group-unicode-xss"]` (Tiếng Việt, кириллица, emoji 🚀, длинная строка).
  2. Проверить `[data-testid="demo-group-narrow"]` (`max-width: 260px`).
  3. Сравнить `scrollWidth` и `clientWidth` каждого контейнера.
- Ожидаемый результат: Текст переносится внутри контейнера без обрезания и горизонтального скролла (`scrollWidth <= clientWidth + 2`).
- Доказательства: Измерения геометрии и скриншот `TC-BND-003-chrome-narrow-unicode.png`.

### [TC-BND-004] Безопасность: экранирование XSS-полезной нагрузки

- Приоритет: P0
- Требование: `<script>alert('xss')</script>` и `<img src=x onerror=alert(1)>` отображаются как буквальный текст
- Окружение: Chrome, Firefox, WebKit
- Шаги:
  1. Проверить отсутствие `dialog` (`alert`), новых элементов `<script>` и `<img>` внутри `[data-testid="demo-group-unicode-xss"]`.
  2. Проверить, что `textContent` содержит исходные строки буквально.
- Ожидаемый результат: Никакого выполнения кода, безопасное экранирование Vue.
- Доказательства: DOM-ассерты и флаг `dialogsTriggered === 0`.

---

## RSP — Адаптивность и поведение на разных ширинах

### [TC-RSP-001] Десктоп и планшет (`1920×1080`, `1440×900`, `1024×768`, `768×1024`)

- Приоритет: P1
- Требование: Отсутствие горизонтального скролла и наложений на всех контрольных ширинах
- Окружение: Chrome (`1920×1080`, `1440×900`, `1024×768`, `768×1024`)
- Шаги:
  1. Изменить размер viewport на каждую ширину.
  2. Проверить `document.documentElement.scrollWidth <= window.innerWidth + 1` и ширину `D1Group`.
- Ожидаемый результат: Компоненты корректно растягиваются и сжимаются по сетке.
- Доказательства: Измерения геометрии.

### [TC-RSP-002] Мобильный Reflow (`375×812`, `320×568` — WCAG 1.4.10)

- Приоритет: P0
- Требование: Нет горизонтального скролла страницы и компонентов на ширине 320px и 375px
- Окружение: Chrome, Firefox, WebKit (`375×812`, `320×568`)
- Шаги:
  1. Установить viewport `375×812` и `320×568`.
  2. Проверить `scrollWidth <= innerWidth + 1` и `scrollWidth` ключевых `.d1-group`.
  3. Снять скриншоты.
- Ожидаемый результат: Полный reflow без обрезания кнопок и заголовков.
- Доказательства: `TC-RSP-001-chrome-375x812.png`, `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность и инклюзивное взаимодействие

### [TC-A11Y-001] `axe-core` в Light теме

- Приоритет: P0
- Требование: `0` нарушений `axe-core` внутри `.d1-group` (исключая предсуществующий shell-уровень `heading-order` на обёртке `D1Page` h1 → `D1Group` h4)
- Окружение: Chrome, Light, `1440×900`
- Шаги:
  1. Запустить `axe.run()` на странице и отдельно проанализировать узлы, относящиеся к `.d1-group`.
  2. Разделить нарушения оболочки демо-страницы и самого `D1Group`.
- Ожидаемый результат: Внутри `D1Group` 0 нарушений (все находки, включая возможный `aria-prohibited-attr` на `<div>`, подробно протоколируются!).
- Доказательства: Полный JSON-свод правил `axe-core`.

### [TC-A11Y-002] `axe-core` и контраст WCAG 1.4.3 в Dark теме

- Приоритет: P0
- Требование: `0` нарушений `axe-core` внутри `.d1-group` в Dark теме; контраст обычного текста ≥ 4.5:1, крупного ≥ 3:1
- Окружение: Chrome, Dark, `1440×900`
- Шаги:
  1. Включить `.d1-dark`.
  2. Запустить `axe.run()` (включая правило `color-contrast`) и отдельно замерить контраст `headline`, `label`, `caption`, `description`.
- Ожидаемый результат: 0 нарушений контраста и структуры внутри `D1Group`.
- Доказательства: Значения контраста и сводка `axe-core`.

### [TC-A11Y-003] WAI-ARIA семантика, `aria-labelledby`, `aria-describedby` и отсутствие висячих ID

- Приоритет: P0
- Требование: Валидные связи ID для `labelId`, `descriptionId`, `headerAttrs.labelId`, отсутствие висячих ссылок и корректность `role` на корневом `div` vs `section`
- Окружение: Chrome
- Шаги:
  1. Для всех `.d1-group` на странице проверить, что каждый ID в `aria-labelledby`/`aria-describedby` существует в DOM (`document.getElementById`).
  2. Проверить `demo-group-a11y` (`role="region"`) и `demo-group-a11y-header-attrs` (fallback `headerAttrs.labelId`).
  3. Проверить, какие экземпляры `<div>` имеют `aria-labelledby` без явной роли (`aria-prohibited-attr`).
- Ожидаемый результат: 0 висячих ID; все ссылки корректны; любые нарушения `role`/`aria-prohibited-attr` фиксируются.
- Доказательства: Сводка проверок по каждому `data-testid`.

### [TC-A11Y-004] Навигация клавиатурой, `:focus-visible` и размер целей ≥ 24×24px (WCAG 2.5.8)

- Приоритет: P1
- Требование: Фокус перемещается по кнопкам внутри `D1Group` через `Tab`, виден индикатор `:focus-visible`, цели не меньше `24×24px`
- Окружение: Chrome
- Шаги:
  1. Сфокусировать `Header Action` и `Body Action` в `[data-testid="demo-group-a11y"]` через `Tab`.
  2. Проверить `outline`/`box-shadow` в состоянии `:focus-visible` и размеры `getBoundingClientRect()` всех кнопок внутри `.d1-group`.
- Ожидаемый результат: Чёткий индикатор фокуса, все интерактивные цели ≥ `24×24px`.
- Доказательства: Измеренные размеры и стиль фокуса.

### [TC-A11Y-005] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 Text Spacing

- Приоритет: P1
- Требование: Корректный рендер при `prefers-reduced-motion: reduce`, `forced-colors: active` и расширенных интервалах текста
- Окружение: Chrome
- Шаги:
  1. Эмулировать `forcedColors: 'active'` и снять `TC-A11Y-004-chrome-forced-colors.png`.
  2. Эмулировать `reducedMotion: 'reduce'` и проверить `transitionDuration` на иконке `iconTurn`.
  3. Применить стили WCAG 1.4.12 (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`, `margin-bottom: 2em` на абзацах) и проверить отсутствие обрезания/горизонтального переполнения.
- Ожидаемый результат: Интерфейс остаётся читаемым и полностью доступным во всех 3 режимах.
- Доказательства: Скриншот `TC-A11Y-004-chrome-forced-colors.png` и замеры.

---

## LOG — Здоровье рантайма, события и сеть

### [TC-LOG-001] Консоль, `pageerror` и сеть — Google Chrome

- Приоритет: P0
- Требование: 0 `console.error`, 0 `pageerror`, 0 failed network requests (`status >= 400` или `requestfailed`)
- Окружение: Google Chrome
- Шаги: Собрать все события консоли, исключения страницы и сетевые сбои за весь цикл тестов.
- Ожидаемый результат: 0 ошибок.
- Доказательства: Сводка логов в отчёте.

### [TC-LOG-002] Консоль, `pageerror` и сеть — Mozilla Firefox

- Приоритет: P0
- Требование: 0 `console.error`, 0 `pageerror`, 0 failed network requests (учёт известного уведомления Quirks Mode в `packages/demo/index.html`)
- Окружение: Mozilla Firefox
- Шаги: Собрать все события консоли, исключения страницы и сетевые сбои.
- Ожидаемый результат: 0 ошибок (`Quirks Mode` отмечается как `⚠️` заметка обёртки).
- Доказательства: Сводка логов в отчёте.

### [TC-LOG-003] Консоль, `pageerror` и сеть — WebKit

- Приоритет: P0
- Требование: 0 `console.error`, 0 `pageerror`, 0 failed network requests
- Окружение: WebKit
- Шаги: Собрать все события консоли, исключения страницы и сетевые сбои.
- Ожидаемый результат: 0 ошибок.
- Доказательства: Сводка логов в отчёте.
