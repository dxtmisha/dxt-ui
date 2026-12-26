# Спецификация визуального и функционального тестирования: `Switch` (`D1Switch`)

- **Целевой компонент:** `D1Switch` (`packages/d1/src/components/Ui/Switch/D1Switch.vue`) ← `Switch` (`packages/constructor/src/constructors/Switch/Switch.ts`, `SwitchDesign.tsx`, `style.scss`)
- **Демо-страница / URL:** `http://127.0.0.1:4175/component-switch` (`packages/demo/src/pages/components/DemoSwitchPage.vue`)
- **Связанные документы:** [code_review_Switch_entity.md](./code_review_Switch_entity.md)
- **Браузерная матрица:**
  - Google Chrome (Blink, Playwright `{ channel: 'chrome' }`) — полная матрица, `axe-core`, контраст, rAF-анимация, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.10 / 1.4.12
  - Mozilla Firefox (Gecko, Playwright) — Light/Dark/RTL, ключевые интеракции, адаптивность, консоль/сеть
  - WebKit (Playwright) — Light/Dark/RTL, ключевые интеракции, адаптивность, консоль/сеть
- **Непокрываемые окружения:** Проверка на реальных мобильных устройствах (iOS Safari / Android Chrome) и проверка в iOS Simulator фиксируются в отчёте по факту доступности `xcrun simctl`.

---

## Матрица покрытия контракта

| Область контракта | Кейсы |
|---|---|
| Light / Dark / RTL, позиционирование бегунка `__item` внутри `__track` | `TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003` |
| `block`, `itemCenter`, `adaptive` (все 6), `container` (все 5) | `TC-VIS-004` |
| `palette` (все 24), иконки (`iconCheckbox`, `iconIndeterminate`, `null`), слоты (`#default`, `#description`) | `TC-VIS-005` |
| Состояния (`disabled`, `readonly`, `focus`, `loading` bool/object, `indeterminate`, `isSkeleton`), сообщения (`required`, `description`, `helperMessage`, `hasHtmlCode`, `warning`, `validationMessage`, `forceShowMessage`, `fieldMessageAttrs`) | `TC-VIS-006` |
| `v-model`, клик/Space/Enter, цепочечные переходы, внешние контролы | `TC-INT-001` |
| `v-model:selected`, `v-model:modelSelected`, `valueVariant`, `valueVariantHide` | `TC-INT-002` |
| Динамические переключатели состояний и блокировка `disabled` / `readonly` / `loading` | `TC-INT-003` |
| Интеграция с нативным `<form>` (`form`, `name`, `required`, submit/reset) | `TC-INT-004` |
| Expose API (`setValue`, `clear`, `getValue`, `isChanged`, `checkValidity`, `getValidationMessage`) | `TC-INT-005` |
| События (`update:modelValue`, `update:value`, `input`, `inputLite`, `change`, `changeLite`, `focus`, `blur`) и проверка двойного эмита | `TC-INT-006` |
| Плавная rAF-анимация переключения и прерывание/реверс | `TC-INT-007` |
| Граничные значения (`""`, `"   "`, `0`, `-42`, `3.14`, `"A"`, Unicode/emoji, длинный текст, узкий контейнер `220px`) | `TC-BND-001` |
| XSS-экранирование в `label` и `description` | `TC-BND-002` |
| Жизненный цикл `v-if` (unmount / remount) | `TC-BND-003` |
| Адаптивная матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` | `TC-RSP-001` |
| Рефлоу `320×568` (WCAG 1.4.10) | `TC-RSP-002` |
| `axe-core` Light & Dark | `TC-A11Y-001` |
| Контрастность WCAG 1.4.3 (Light & Dark) | `TC-A11Y-002` |
| Семантика `role="switch"`, ARIA-идентификаторы, `:focus-visible`, цель `>= 24×24px`, `Tab`/`Space` | `TC-A11Y-003` |
| `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 text spacing | `TC-A11Y-004` |
| Консоль, `pageerror`, сетевые запросы во всех 3 движках | `TC-LOG-001` |

---

## VIS — Визуальный рендеринг и соответствие дизайну

### [TC-VIS-001] Рендеринг в светлой теме (Light, `1440×900`)
- Priority: P0
- Requirement: Базовое отображение всех `D1Switch` без переполнений, обрезаний, наложений и сдвигов бегунка.
- Environment: Chrome, Firefox, WebKit (`1440×900`, `dir="ltr"`).
- Preconditions: Открыта `/component-switch`, загружены шрифты (`document.fonts.ready`), завершён `networkidle`.
- Steps:
  1. Проверить отсутствие горизонтального переполнения страницы и каждого `.d1-switch`.
  2. Измерить геометрию трека (`.d1-switch__track`) и бегунка (`.d1-switch__item` / `.d1-switch__icon`) для выключенного и включённого переключателей: центр иконки внутри левой половины трека при `unchecked` и внутри правой половины при `checked`.
  3. Снять полноэкранный/fullPage скриншот.
- Expected result: `scrollWidth <= clientWidth`, бегунки строго центрированы относительно трека (`|offsetY| <= 1px`), иконка не выходит за ожидаемый край трека.
- Evidence: `TC-VIS-001-chrome-light-1440x900.png` и замеры геометрии.

### [TC-VIS-002] Рендеринг в тёмной теме (Dark, `1440×900`)
- Priority: P0
- Requirement: Корректная адаптация цветов трека, бегунка, иконки, текстов и сообщений при `.d1-dark`.
- Environment: Chrome, Firefox, WebKit (`1440×900`, `.d1-dark`).
- Steps:
  1. Добавить `.d1-dark` на `<html>` / `.d1-main`.
  2. Проверить отсутствие переполнений и читаемость контрастных поверхностей.
  3. Снять скриншот.
- Expected result: Все состояния читаемы, отсутствуют невидимые элементы или сломанные фоны.
- Evidence: `TC-VIS-002-chrome-dark-1440x900.png`.

### [TC-VIS-003] Рендеринг в RTL (`dir="rtl"`, `1440×900`) — регресс-проверка `Fix #1`
- Priority: P0
- Requirement: Зеркалирование верстки и корректное положение бегунка `__item` внутри `__track` в RTL (`--d-dir: -1`).
- Environment: Chrome, Firefox, WebKit (`1440×900`, `dir="rtl"`).
- Steps:
  1. Установить `document.documentElement.dir = 'rtl'` и `--d-dir: -1` (через атрибут `dir="rtl"`).
  2. Измерить положение центра `.d1-switch__item` и `.d1-switch__icon` относительно центра `.d1-switch__track` для `Default` (`unchecked`) и `Checked by default` (`checked`).
  3. Сравнить с ожидаемыми значениями (`_itemX = +10px` для unchecked, `-10px` для checked при `track=40×20`, `item=40×40`).
  4. Снять полноэкранный и крупный скриншоты.
- Expected result: В RTL при `unchecked` бегунок смещён к правому краю трека (`itemCenterX > trackCenterX`), при `checked` — к левому (`itemCenterX < trackCenterX`), без вылета на `20px` за пределы трека; `scrollWidth <= clientWidth`.
- Evidence: `TC-VIS-003-chrome-rtl-1440x900.png`, `TC-VIS-003-chrome-rtl-closeup.png`.

### [TC-VIS-004] Макетные режимы `block`, `itemCenter`, `adaptive` (6), `container` (5)
- Priority: P1
- Requirement: Полнота и корректность визуального порядка трека и текста во всех режимах выравнивания и адаптивности.
- Environment: Chrome (`1440×900` и проверка `order` на `adaptive`/`container`).
- Steps:
  1. Найти группы `Layout & Container (All 5)` и `Adaptive (All 6)`.
  2. Проверить CSS `order` для `rightAlways` (`track.order === "4"`, `info.order === "2"`), а также `block` vs `:block="false"` и `itemCenter` vs `:item-center="false"`.
  3. Снять крупный скриншот.
- Expected result: `rightAlways` ставит трек справа, `block` растягивает `.d1-switch__body`, `itemCenter=false` выравнивает трек по верхнему краю текста.
- Evidence: `TC-VIS-004-chrome-layout-closeup.png`.

### [TC-VIS-005] Палитры (24), иконки и слоты (`#default`, `#description`)
- Priority: P1
- Requirement: Все 24 палитры, строковая/объектная/`null` иконка, `iconIndeterminate` и кастомные слоты рендерятся корректно.
- Environment: Chrome (`1440×900`).
- Steps:
  1. Проверить наличие 24 переключателей в `Palettes (All 24)` и различимые фоны трека.
  2. Проверить группу `Icons` (включая `iconIndeterminate="remove"` и `:icon-checkbox="null"`).
  3. Проверить группу `Slots (#default, #description)`: отображение `<strong>Custom Label Slot</strong>` и `<em>Custom Description Slot</em>`.
  4. Снять крупные скриншоты.
- Expected result: Все палитры, иконки и слоты визуально различимы и не обрезаются; контраст иконок во включённом и отключённом состояниях `>= 3:1` в Light и Dark (WCAG 1.4.11).
- Evidence: `TC-VIS-005-chrome-icons-closeup.png`, `TC-VIS-005-chrome-icons-dark-closeup.png`, `TC-VIS-005-chrome-palettes-closeup.png`.

### [TC-VIS-006] Состояния (`disabled`, `readonly`, `focus`, `loading`, `indeterminate`, `isSkeleton`) и сообщения
- Priority: P1
- Requirement: Все визуальные состояния и сообщения (`required`, `description`, `helperMessage`, `hasHtmlCode`, `warning`, `validationMessage`, `forceShowMessage`, `fieldMessageAttrs`) отображаются чисто.
- Environment: Chrome, Firefox, WebKit (`1440×900`).
- Steps:
  1. Проверить визуальные классы и рендеринг групп `Appearances & Messages`, `States & Interactive Toggles`, `Skeleton`.
  2. Убедиться, что `Indeterminate` НЕ выставляет `aria-checked="mixed"` и DOM `input.indeterminate` для `role="switch"`, но отображает иконку `indeterminate` при `checked`.
  3. Убедиться, что `forceShowMessage` показывает helper даже при `disabled`, а `hasHtmlCode` рендерит `<strong>strong</strong>`.
  4. Снять крупный скриншот.
- Expected result: Все состояния визуально различимы, индикаторы загрузки/скелетона и сообщения корректны.
- Evidence: `TC-VIS-006-chrome-states-closeup.png`.

---

## INT — Функциональное поведение и интеракции

### [TC-INT-001] Базовый `v-model`, клик, клавиатура (`Space`) и внешние кнопки управления
- Priority: P0
- Requirement: Двусторонняя синхронизация состояния при реальном клике, `Space` и программном изменении через кнопки `Set True` / `Set False` / `Toggle`.
- Environment: Chrome, Firefox, WebKit.
- Steps:
  1. Проверить начальное значение `Default Value` = `false`.
  2. Кликнуть по `Default` → проверить `checked === true` и `Default Value` = `true`.
  3. Нажать `Space` на сфокусированном переключателе → проверить возврат в `false`.
  4. Последовательно нажать `Set True`, `Set False`, `Toggle` и сверить состояние `<input>` и `DemoValue`.
- Expected result: Состояние `<input>`, визуальный трек и `DemoValue` строго синхронны на каждом шаге.
- Evidence: Логи проверок в `test-report.md`.

### [TC-INT-002] Группы `v-model:selected` и `v-model:modelSelected` (`valueVariant` / `valueVariantHide`)
- Priority: P1
- Requirement: Переключение и сброс строкового значения варианта через `selected` и `modelSelected`.
- Environment: Chrome, Firefox, WebKit.
- Steps:
  1. Проверить начальное `v-model:selected` = `alpha` (`Variant Alpha` checked, `Variant Beta` unchecked).
  2. Кликнуть `Variant Beta` → проверить `selected === 'beta'`.
  3. Кликнуть `Variant Beta` повторно → проверить сброс в `value-variant-hide` (`none`).
  4. Нажать `Select Alpha`, `Clear Variant`.
  5. Проверить `ModelSelected First` ↔ `ModelSelected Second` и сброс в `0`.
- Expected result: Обе модели переключаются и сбрасываются согласно `valueVariant` / `valueVariantHide`.
- Evidence: Логи проверок.

### [TC-INT-003] Динамические флаги и блокировка в `disabled`, `readonly`, `loading`
- Priority: P0
- Requirement: Переключение заблокировано в `disabled`, `readonly` и `loading`; события `input`/`change` не срабатывают; динамический переключатель корректно выходит из каждого состояния.
- Environment: Chrome, Firefox, WebKit.
- Steps:
  1. Кликнуть (с `force: true` и обычным кликом где применимо) и нажать `Space` на `Blocked Disabled`, `Blocked Readonly`, `Blocked Loading`.
  2. Проверить, что `Blocked Trigger Count` остался `0`, а состояние `checked` не изменилось.
  3. В `Dynamic Target Switch` снять `isDynamicSkeleton`, затем по очереди включить/выключить `disabled`, `readonly`, `loading`, `indeterminate` и проверить реальный клик в каждом разрешённом состоянии.
- Expected result: `Blocked Trigger Count === 0`, заблокированные состояния не переключаются, восстановление работает чисто.
- Evidence: Логи проверок.

### [TC-INT-004] Интеграция с нативным `<form>` (`required`, submit, reset)
- Priority: P1
- Requirement: Валидация обязательного поля и сброс формы.
- Environment: Chrome, Firefox, WebKit.
- Steps:
  1. Проверить начальный `Form Status` = `Not submitted`.
  2. Попытаться отправить форму с выключенным required-переключателем → убедиться, что submit заблокирован (нативная валидация `:invalid`).
  3. Включить `Enable required security alerts` и нажать `Submit Form` → проверить `Form submitted (valid)`.
  4. Нажать `Reset Form` → проверить сброс значения в `false` и `Form Status` = `Form reset`.
- Expected result: Форма корректно валидирует и сбрасывает `D1Switch`.
- Evidence: Логи проверок.

### [TC-INT-005] Публичный Expose API (`setValue`, `clear`, `checkValidity`, `isChanged`, `getValidationMessage`)
- Priority: P1
- Requirement: Все методы `SwitchExpose` работают предсказуемо и возвращают корректные результаты.
- Environment: Chrome, Firefox, WebKit.
- Steps:
  1. Нажать `Check Validity` (пустой required) → проверить `valid: false`, `message: "Custom required validation message"`.
  2. Нажать `Set True` → проверить `value: true`, `changed: true`, `valid: true`.
  3. Нажать `Set False` → проверить `value: false`, `valid: false`.
  4. Нажать `Clear` → проверить сброс значения.
- Expected result: Все поля `Expose Output` соответствуют контракту.
- Evidence: Логи проверок.

### [TC-INT-006] Отслеживание событий и диагностика двойного эмита `update:modelValue`
- Priority: P1
- Requirement: Все публичные события (`focus`, `input`, `inputLite`, `change`, `changeLite`, `update:modelValue`, `update:value`, `blur`) срабатывают с корректными payload.
- Environment: Chrome.
- Steps:
  1. Сфокусировать `Event Tracker` (проверить `focus`).
  2. Переключить кликом (проверить `update:modelValue`, `update:value`, `input`, `inputLite`, `change`, `changeLite`, наличие `detail: { source: 'demo-switch' }` в `changeLite`).
  3. Снять фокус (проверить `blur`).
  4. Зафиксировать поведение `update:modelValue` (подтверждение или отсутствие известного P2-бага `FieldEventInclude.ts`).
- Expected result: Все ожидаемые события и payload доставлены; если наблюдается двойной эмит из `FieldEventInclude.ts`, зафиксировать в `shared_fixes_needed` / audit.
- Evidence: Логи событий.

### [TC-INT-007] rAF-анимация переключения и прерывание/реверс
- Priority: P2
- Requirement: Плавное смещение `.d1-switch__item` без рывков, `NaN`, исчезновения и зависших стилей при быстром обратном переключении.
- Environment: Chrome.
- Steps:
  1. Запустить `requestAnimationFrame`-семплинг `getComputedStyle(item).transform` и `track.getBoundingClientRect()`.
  2. Переключить `Default` в `true`, через 60 мс переключить обратно в `false`.
  3. Проверить промежуточные кадры и финальное установившееся положение.
- Expected result: Промежуточные значения трансформации конечны, размеры трека неизменны, итоговое положение точно совпадает с исходным.
- Evidence: Логи rAF-замеров.

---

## BND — Граничные значения, устойчивость и безопасность

### [TC-BND-001] Пустые, числовые, Unicode/emoji, длинные строки и узкий контейнер `220px`
- Priority: P1
- Requirement: Корректный рендеринг `""`, `"   "`, `0`, `-42`, `3.14`, `"A"`, `"Привет · Học tiếng Việt · 🚀"`, длинного текста и непрерывной строки в `220px`.
- Environment: Chrome, Firefox, WebKit.
- Steps:
  1. Проверить видимый текст для `0`, `-42`, `3.14`, `"A"`, Unicode/emoji.
  2. Проверить отсутствие горизонтального переполнения внутри `.demo-switch-page__narrow` (`max-width: 220px`).
- Expected result: Число `0` не теряется (отображается как `"0"`), длинные строки переносятся без переполнения и перекрытия трека.
- Evidence: Логи замеров и скриншот `TC-BND-001-chrome-boundary-closeup.png`.

### [TC-BND-002] XSS-экранирование в `label` и `description`
- Priority: P0
- Requirement: Потенциально опасные строки `<img src=x onerror=alert(1)>` и `<script>alert('xss')</script>` отображаются буквально как текст.
- Environment: Chrome.
- Steps:
  1. Проверить отсутствие вставленных `<img src="x">` / `<script>` элементов и срабатываний `alert`.
  2. Проверить наличие литеральных строк в `textContent`.
- Expected result: `xssInjectedCount === 0`, `dialogTriggered === false`, литеральный текст сохранён.
- Evidence: Логи проверок.

### [TC-BND-003] Жизненный цикл `v-if` (unmount / remount)
- Priority: P1
- Requirement: Корректная очистка и повторная инициализация при размонтировании и монтировании `D1Switch`.
- Environment: Chrome.
- Steps:
  1. Убедиться, что `Mounted Switch` присутствует (`Mounted: true`).
  2. Нажать `Toggle Mount` → убедиться, что компонент удалён (`Mounted: false`), `0` ошибок в консоли.
  3. Нажать `Toggle Mount` повторно → убедиться, что компонент снова смонтирован с `checked === true`.
- Expected result: Нет ошибок консоли, состояние `modelValue` корректно восстановлено.
- Evidence: Логи проверок.

---

## RSP — Адаптивность

### [TC-RSP-001] Адаптивная матрица (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`)
- Priority: P1
- Requirement: Отсутствие горизонтального скролла и корректное срабатывание `adaptive` breakpoints.
- Environment: Chrome, Firefox, WebKit.
- Steps:
  1. Пройти по всем 5 разрешениям.
  2. На каждом разрешении проверить `document.documentElement.scrollWidth <= document.documentElement.clientWidth`.
  3. В Chrome проверить переключение `order` для `adaptive="rightMd"` (`< 768px` → `4`, `>= 768px` → не `4`).
- Expected result: `overflow: false` на всех разрешениях во всех 3 движках.
- Evidence: `TC-RSP-001-chrome-375x812.png`, `TC-RSP-001-firefox-375x812.png`, `TC-RSP-001-webkit-375x812.png`.

### [TC-RSP-002] Мобильный рефлоу `320×568` (WCAG 1.4.10)
- Priority: P1
- Requirement: Использование при ширине `320 CSS px` без горизонтальной прокрутки.
- Environment: Chrome.
- Steps:
  1. Установить viewport `320×568`.
  2. Проверить `scrollWidth <= clientWidth` и читаемость переключателей.
- Expected result: `scrollWidth <= 320`, трек не схлопывается (`width === 40px`).
- Evidence: `TC-RSP-002-chrome-320x568.png`.

---

## A11Y — Доступность (WCAG 2.2 AA)

### [TC-A11Y-001] Автоматический аудит `axe-core` (Light & Dark)
- Priority: P0
- Requirement: `0` нарушений `axe-core` внутри `D1Switch` в светлой и тёмной темах.
- Environment: Chrome.
- Steps:
  1. Подключить `axe-core` и запустить `axe.run()` в Light и Dark.
  2. Отделить нарушения внутри `.d1-switch` от предсуществующих нарушений обёртки демо-страницы (`heading-order` на `D1Group` `h4` под `D1Page` `h1`).
- Expected result: `0` нарушений внутри `D1Switch` в обеих темах.
- Evidence: Подробный список узлов `axe-core` в отчёте.

### [TC-A11Y-002] Контрастность WCAG 1.4.3 (Light & Dark)
- Priority: P0
- Requirement: Нормальный текст `>= 4.5:1`, нетекстовые элементы/UI-индикаторы `>= 3:1`.
- Environment: Chrome.
- Steps:
  1. Вычислить контрастность для label, description, helperMessage, warningMessage, validationMessage и фона трека в Light и Dark.
- Expected result: Все текстовые элементы `>= 4.5:1`.
- Evidence: Измеренные коэффициенты в `test-report.md`.

### [TC-A11Y-003] ARIA-семантика, клавиатурная навигация, `:focus-visible` и размер цели (WCAG 2.4.7 / 2.5.8)
- Priority: P0
- Requirement: Нативный `<input type="checkbox" role="switch">`, корректные `aria-labelledby`/`aria-describedby`/`aria-readonly`/`aria-disabled`, видимый outline `>= 2px`, размер цели `>= 24×24px`.
- Environment: Chrome.
- Steps:
  1. Проверить `#demo-switch-a11y`: `role="switch"`, `labelId`, `descriptionId`, `helperId`, `aria-label` на standalone-переключателе.
  2. Сфокусировать переключатель через `Tab` и проверить `:focus-visible` outline на `.d1-switch__track`.
  3. Измерить размер интерактивной цели (`input` / `label` / `track`).
- Expected result: Все связи ARIA корректны, outline видим, цель `>= 24×24px` (`40×40px` в D1).
- Evidence: `TC-A11Y-003-chrome-focus-visible.png` и замеры.

### [TC-A11Y-004] `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 text spacing
- Priority: P1
- Requirement: Корректная работа системных предпочтений доступности и переопределённых интервалов текста.
- Environment: Chrome.
- Steps:
  1. Включить `reducedMotion: 'reduce'` и проверить `transitionDuration` на `.d1-switch__track` / `.d1-switch__item`.
  2. Включить `forcedColors: 'active'`, проверить видимость рамок/заливок (включая `checked` и `disabled`) и снять скриншот.
  3. Применить WCAG 1.4.12 text spacing (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) и проверить отсутствие горизонтального переполнения.
- Expected result: Анимация отключена/уменьшена, `forced-colors` сохраняет чёткие границы/контраст, text spacing не ломает вёрстку.
- Evidence: `TC-A11Y-004-chrome-forced-colors.png`.

---

## LOG — Здоровье рантайма

### [TC-LOG-001] Консоль, `pageerror` и сетевые запросы (Chrome / Firefox / WebKit)
- Priority: P0
- Requirement: `0` ошибок консоли, `0` неперехваченных исключений (`pageerror`), `0` проваленных сетевых запросов.
- Environment: Chrome, Firefox, WebKit.
- Steps:
  1. Собирать `console`, `pageerror`, `requestfailed`, `response` (`status >= 400`) от первой загрузки до окончания всех сценариев.
  2. Отдельно зафиксировать предсуществующее уведомление Firefox Quirks Mode (`packages/demo/index.html`).
- Expected result: `0` console errors, `0` pageerrors, `0` failed requests во всех 3 движках.
- Evidence: Сводные логи в `test-report.md`.
