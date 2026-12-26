# Тест-кейсы для `SelectValue` (`D1SelectValue`)

- **Целевой компонент:** `D1SelectValue` (`packages/d1/src/components/Ui/SelectValue/D1SelectValue.vue`) ← `SelectValue` (`packages/constructor/src/constructors/SelectValue/`)
- **URL демо-стенда:** `http://127.0.0.1:4175/component-select-value` (`packages/demo/src/pages/components/DemoSelectValuePage.vue`)
- **Язык спецификации:** русский (в соответствии с проектной конвенцией `ai-tests/`)

---

## Матрица покрытия

| Контракт / свойство / риск | Кейсы |
| --- | --- |
| Светлая / тёмная тема, RTL | `TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003` |
| `placeholder`, single, `0`, `false`, `[]`, `NaN`, `disabled` single | `TC-VIS-004`, `TC-BND-001` |
| `multiple`, `iconShow`, live-события `click` / `clickLite` | `TC-VIS-005`, `TC-INT-001`–`TC-INT-004` |
| `chipAttrs`, `iconAttrs`, `iconCancel`, `textCancel`, объектный `iconCancel`, `iconCancel=""`, без `index` | `TC-VIS-006`, `TC-INT-006` |
| Удаление чипов мышью и клавиатурой (`Enter`/`Space`), возврат к `placeholder` | `TC-INT-001`, `TC-INT-002` |
| `Add Chip` / `Reset Chips`, `disabled`-защита, клик по метке | `TC-INT-003`, `TC-INT-005` |
| Длинный Unicode, неразрывная строка, перенос, XSS, `v-if` | `TC-BND-002`, `TC-BND-003` |
| Адаптивность `1920×1080`–`320×568` (WCAG 1.4.10) | `TC-RSP-001`, `TC-RSP-002` |
| `axe-core`, контраст WCAG 1.4.3/1.4.11, `Tab`/`:focus-visible`, цели `24×24px` (WCAG 2.5.8), `reduced-motion`, `forced-colors`, text-spacing (WCAG 1.4.12) | `TC-A11Y-001`–`TC-A11Y-006` |
| Консоль, `pageerror`, сеть во всех 3 движках | `TC-LOG-001` |

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Рендеринг в светлой теме (`1440×900`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`, Light Theme)
- **Шаги:** Открыть `http://127.0.0.1:4175/component-select-value`, дождаться `networkidle` и `document.fonts.ready`, снять полностраничный скриншот.
- **Ожидаемый результат:** Все экземпляры `D1SelectValue` отображаются без наложений, обрезки, сломанных иконок и горизонтального переполнения.
- **Артефакты:** `TC-VIS-001-{chrome,firefox,webkit}-light-1440x900.png`

### [TC-VIS-002] Рендеринг в тёмной теме (`.d1-dark`, `1440×900`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`, Dark Theme)
- **Шаги:** Переключить демо в Dark Theme (`.d1-dark`), дождаться отрисовки, снять скриншот.
- **Ожидаемый результат:** Все чипы, иконки, тексты и плейсхолдеры читаемы на тёмных поверхностях.
- **Артефакты:** `TC-VIS-002-{chrome,firefox,webkit}-dark-1440x900.png`

### [TC-VIS-003] Рендеринг в RTL (`dir="rtl"`, `1440×900`)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit (`1440×900`, RTL)
- **Шаги:** Переключить направление на RTL (`dir="rtl"`), проверить зеркалирование иконок, порядка чипов и обрезки `ellipsis`.
- **Ожидаемый результат:** Ведущие иконки расположены в `inline-start` (справа), кнопки отмены — в `inline-end` (слева), арабский текст и обрезка корректно зеркалируются.
- **Артефакты:** `TC-VIS-003-{chrome,firefox,webkit}-rtl-1440x900.png`

### [TC-VIS-004] Базовые режимы (`placeholder`, single, `0`, `'false'`, `[]`, `NaN`, `disabled` single)
- **Приоритет:** P1
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Визуально проверить группу «Basic Modes».
- **Ожидаемый результат:** `placeholder`, одиночное значение, `0`, `'false'`, пустые состояния и `disabled` single отображаются корректно и различимо.
- **Артефакты:** `TC-VIS-004-chrome-basic-closeup.png`

### [TC-VIS-005] Интерактивная группа (`multiple`, `iconShow`, live-события)
- **Приоритет:** P1
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Снять крупный план группы «Multiple Chips, Icons & Interactive Removal».
- **Ожидаемый результат:** Три чипа с ведущими и завершающими иконками отображаются в одну строку с ровным отступом `gap`; readouts событий расположены отдельно от компонента.
- **Артефакты:** `TC-VIS-005-chrome-interactive-closeup.png`

### [TC-VIS-006] Кастомизация (`chipAttrs`, `iconAttrs`, `iconCancel`, `textCancel`, без `index`, `multiple+disabled`)
- **Приоритет:** P2
- **Окружение:** Chrome (`1440×900`)
- **Шаги:** Снять крупный план группы «Customization».
- **Ожидаемый результат:** Синие `selected`-чипы с иконкой `delete`, `sm` rounded chips со звёздочкой/молнией, чипы без иконки отмены (`iconCancel=""`), объектный `iconCancel`, скрытая ведущая иконка (`iconShow=false`), чипы без `index` и отключённые чипы без иконки отмены отображаются корректно.
- **Артефакты:** `TC-VIS-006-chrome-custom-closeup.png`

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Удаление чипа кликом мыши по иконке отмены
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Выполнить стандартный `locator.click()` по `.d1-selectValue__trailing` первого чипа (`design`), затем проверить сырой `page.mouse.click` по центру элемента после `scrollIntoViewIfNeeded()`.
- **Ожидаемый результат:** Иконка отмены активна (не заблокирована `aria-disabled` родителя), клик удаляет чип и обновляет `Click count`, `clickLite count` и payloads.

### [TC-INT-002] Удаление чипа с клавиатуры (`Enter`, `Space`) и возврат к `placeholder`
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Сфокусировать `.d1-selectValue__trailing`, нажать `Enter`, затем на следующем чипе — `Space`; после удаления всех чипов проверить текст и класс `d1-selectValue--placeholder`.
- **Ожидаемый результат:** Клавиши `Enter` и `Space` удаляют соответствующие чипы; при пустом списке появляется `"All chips removed"` с классом `d1-selectValue--placeholder`.

### [TC-INT-003] Управление списком (`Add Chip`, `Reset Chips`) и синхронизация readouts
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Нажать `Add Chip`, проверить увеличение количества чипов; нажать `Reset Chips`, проверить возврат к 3 чипам.
- **Ожидаемый результат:** Чипы реактивно добавляются и сбрасываются без расхождения с `Selected items`.

### [TC-INT-004] Переключение `iconShow` и `multiple` на лету
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Нажать `Icons: On` → проверить исчезновение ведущих иконок; нажать `Mode: Multiple` → проверить одиночный текст и возврат к `multiple`.
- **Ожидаемый результат:** При `iconShow=false` ведущие иконки исчезают (`3 → 0`); в режиме `single` выводится `"Design"` без чипов (`0`).

### [TC-INT-005] Защищённое состояние `disabled` и клик по телу чипа
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Нажать `Disable` → убедиться, что иконки отмены скрыты и клик не удаляет чип. Включить обратно, кликнуть по `.d1-chip__label`.
- **Ожидаемый результат:** В `disabled` нет `.d1-selectValue__trailing`, клик не удаляет элемент; клик по метке `readonly`-чипа не генерирует удаление (`delta: 0`).

### [TC-INT-006] `textCancel`, объектный `iconCancel` и слияние `iconAttrs`
- **Приоритет:** P2
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Проверить атрибуты и содержимое `sv-custom-cancel`, `sv-object-cancel`, `sv-custom-sm`, `sv-no-cancel-icon`, `sv-no-index`.
- **Ожидаемый результат:** `aria-label` соответствует `textCancel` / `iconCancel.ariaLabel`, иконка соответствует `iconCancel`, `iconAttrs` и `chipAttrs.iconAttrs` объединяются, `iconCancel=""` не рендерит иконку.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Falsy-значения и откат пустого `label: ''` к `item.value`
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Проверить текст `sv-zero-label`, `sv-zero-fallback`, `sv-false-string`, `sv-empty-label-fallback`, `sv-empty-placeholder`, `sv-empty-plain`, `sv-nan`.
- **Ожидаемый результат:** `0`, `'false'` и fallback для `label: ''` (`'fallback-val'`) отображаются явно; `[]` без плейсхолдера и `NaN` остаются пустыми.

### [TC-BND-002] Длинный Unicode, неразрывная строка, перенос чипов и XSS
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Проверить `sv-long-unicode` (`220px`), `sv-unbroken` (`220px`), `sv-wrap-multi` (`240px`, combining `e\u0301`, эмодзи), `sv-xss` (`<img src=x onerror=...>`).
- **Ожидаемый результат:** Одиночные длинные строки обрезаются с `text-overflow: ellipsis` без переполнения родителя; 4 чипа переносятся в 2 строки; XSS выводится буквально (`<img>` count = `0`, `window.__selectValueXss === false`).
- **Артефакты:** `TC-VIS-007-chrome-boundary-closeup.png`

### [TC-BND-003] Жизненный цикл `v-if` (unmount / remount)
- **Приоритет:** P2
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Нажать `Toggle Mount (v-if)` дважды, проверить отсутствие/появление `sv-lifecycle` и чистоту консоли.
- **Ожидаемый результат:** `unmountedCount: 0`, `remountedCount: 1`, `0` ошибок.

---

## RSP — Адаптивность

### [TC-RSP-001] Матрица разрешений `1920×1080`–`375×812`
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Пройти `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, проверить `scrollWidth <= clientWidth` у документа и контейнеров.
- **Ожидаемый результат:** Горизонтальное переполнение отсутствует на всех разрешениях во всех 3 движках.
- **Артефакты:** `TC-RSP-001-chrome-375x812.png`

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Установить viewport `320×568`, проверить `scrollWidth === clientWidth`.
- **Ожидаемый результат:** `docScrollW === 320 === docClientW`, `docOverflow: false`.
- **Артефакты:** `TC-RSP-002-chrome-320x568.png`

---

## A11Y — Доступность и инклюзивное взаимодействие

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark)
- **Приоритет:** P0
- **Окружение:** Chrome (`axe-core`)
- **Шаги:** Запустить `axe.run('.demo-select-value-page')` и `axe.run(document)` в Light и Dark темах.
- **Ожидаемый результат:** **`0` нарушений внутри `D1SelectValue`** (допускаются только предсуществующие примечания обёртки демо `heading-order` и `document-title`).

### [TC-A11Y-002] Контрастность текста и UI (WCAG 1.4.3 / 1.4.11)
- **Приоритет:** P1
- **Окружение:** Chrome (Light & Dark)
- **Шаги:** Рассчитать реальную контрастность с учётом alpha-blending для `placeholder`, `single`, чипа и иконки отмены.
- **Ожидаемый результат:** Обычный текст `>= 4.5:1`, нетекстовые иконки `>= 3.0:1` (disabled-элементы исключены по WCAG).

### [TC-A11Y-003] Навигация `Tab` и индикатор `:focus-visible`
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Перейти клавишей `Tab` к интерактивной группе, проверить количество таб-стопов, `matches(':focus-visible')` и видимость `outline`.
- **Ожидаемый результат:** 1 таб-стоп на одну кнопку отмены чипа, чёткий `outline` (`>= 3:1`) без наложения на текст.
- **Артефакты:** `TC-A11Y-003-chrome-focus-visible.png`

### [TC-A11Y-004] Размер кликабельных целей (WCAG 2.5.8)
- **Приоритет:** P1
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Измерить `getBoundingClientRect()` у `.d1-selectValue__trailing` на `xs` (по умолчанию) и `sm` чипах.
- **Ожидаемый результат:** Ширина и высота интерактивной иконки отмены не менее `24×24px`.

### [TC-A11Y-005] `prefers-reduced-motion: reduce` и `forced-colors: active`
- **Приоритет:** P2
- **Окружение:** Chrome
- **Шаги:** Эмулировать `reducedMotion: 'reduce'` (проверить `transitionDuration`) и `forcedColors: 'active'` (снять скриншот).
- **Ожидаемый результат:** Анимация иконки отключается (`0s`), интерфейс остаётся читаемым в `forced-colors`.
- **Артефакты:** `TC-A11Y-004-chrome-forced-colors-closeup.png`

### [TC-A11Y-006] Интервал текста WCAG 1.4.12
- **Приоритет:** P2
- **Окружение:** Chrome
- **Шаги:** Применить `line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`, `margin-bottom: 2em` и проверить переполнение и обрезку.
- **Ожидаемый результат:** `docOverflow: false`, `clippedMulti: 0`, `clippedChips: 0`.

---

## LOG — Консоль, ошибки и сеть

### [TC-LOG-001] Отсутствие ошибок консоли, `pageerror` и сбоев сети
- **Приоритет:** P0
- **Окружение:** Chrome, Firefox, WebKit
- **Шаги:** Собрать все события `console` (`error`/`warning`), `pageerror`, `requestfailed` и HTTP `>= 400` на протяжении всего сценария.
- **Ожидаемый результат:** `0` ошибок консоли, `0` `pageerror`, `0` failed requests во всех 3 движках.
