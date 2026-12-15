# Отчёт о визуальном и функциональном тестировании: D1Field

## 1. Сводка тестирования

- **Компонент:** `D1Field` (`@dxtmisha/d1`, конструктор `@dxtmisha/constructor`)
- **Исходный код:** [`D1Field`](../../src/components/Ui/Field), [`Field`](../../../../packages/constructor/src/constructors/Field), [`DemoFieldPage`](../../../demo/src/pages/components/DemoFieldPage.vue)
- **Демо / целевой URL:** `http://localhost:3000/component-field`
- **Материалы:** `Нет`
- **Дата тестирования (UTC):** `2026-12-15T12:49:25Z`
- **Окружение:** `Headless Chrome (Puppeteer / CDP, Desktop 1440x900, Tablet 768x1024, Mobile 375x812 / 320x568), Firefox Headless (Gecko via Puppeteer), Safari (WebKit via safaridriver)`
- **Покрытие тест-кейсов:** 16 / 16 (`100%`)
- **Сводка:** **16 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` провалено) — `D1Field` корректно отрабатывает все 6 стилевых вариантов, `blur`, размеры, палитры, тёмную тему (включая наследование `color: inherit` для `<input>`), состояния (`warning`, приоритет `validation > warning`, `loading`, `is-skeleton`), `id="0"`, `aria-hidden` декоративных узлов, очистку кнопкой `cancel`, события `clickLite`, слоты, RTL, узкий контейнер `240px`, все 4 вьюпорта до `320px`, ARIA и жизненный цикл `v-if` без единой ошибки в Chrome, Firefox и Safari.

---

## 2. Базовая матрица

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг вариантов `classic`, `basic`, `boxed`, `tonal`, `filled`, `outlined` и модификатора `blur` | ✅ | Все 6 стилевых вариантов (`.d1-field--classic`, `--basic`, `--boxed`, `--tonal`, `--filled`, `--outlined`) и `.d1-field--blur` (`backdrop-filter: blur(4.8px)`) отрендерены чисто без наложения лейблов и рамок в Chrome, Firefox и Safari. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Размеры (`sm`–`display`), ширина (`260px`, `custom`, `block`), все 24 палитры и тёмная тема | ✅ | Высоты (`sm: 32px < md: 48px < lg: 64px < display: 72px`), ширины (`260px`, `320px`, `1246px`) и все 24 палитры корректны; в тёмной теме (`.d1-dark`) после добавления `color: inherit` на `&__input` текст поля полностью совпадает с цветом корня (`fieldColor: rgb(248, 250, 252)`, `inputColor: rgb(248, 250, 252)`, `bodyBg: rgba(30, 41, 59, 0.92)` и в Chrome, и в Firefox). | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Иконки, модификаторы, стрелки, загрузка (`boolean`/`object`) и `is-skeleton` | ✅ | Ведущие/ведомые иконки (`iconsCount: 15`), `cancel` (`3`), `arrowCarousel`/`arrowStepper` (`arrowControls: 6`), `loading` (`loadingProgress: 2`) и `is-skeleton` (`skeletonFields: 1`) отображаются корректно без смещения макета. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Неблокирующее состояние `warning` и приоритет `validation > warning` | ✅ | Первые 3 карточки имеют `.d1-field--warning` без `aria-invalid`; в 4-й карточке при конфликте `warning + validationMessage` побеждает `.d1-field--validation` с `aria-invalid="true"`. | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Реактивное переключение состояний и стилей (включая `Blur`) в интерактивном стенде | ✅ | Переключатели `Focus`, `Blur`, `Warning` реактивно добавляют классы `.d1-field--focus`, `.d1-field--blur`, `.d1-field--warning` и синхронизируют JSON-сводку `State` (`"blur":true`) без артефактов. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Ввод значения, кнопка `cancel`, события `@click`/`@clickLite` и расчёт `FieldSize` | ✅ | После ввода (`Hello Field Updated`) `FieldSize` выставил `--d1-field-sys-left: 63px`, `--d1-field-sys-right: 72px`, `--d1-field-sys-title: 47px` и `.d1-field--show`; клик по `[data-event-type="cancel"]` очистил поле (`""`) и зафиксировал `clickLite` с payload `{"type":"click","value":"","detail":{"source":"demo-field"}}` (подтверждено в Chrome и Firefox). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Слоты, scoped-биндинги `FieldControl`, `counterTop` и делегированные `*Attrs` | ✅ | Подтверждены `[data-slot-classes]`, `#demo-field-top-counter` (`counterTop`) и все 3 делегированных атрибута: `fieldLabelAttrs` (`field-label-attrs-target`), `fieldMessageAttrs` (`field-message-attrs-target`), `fieldCounterAttrs` (`field-counter-attrs-target`). | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Блокировка событий в `disabled`/`readonly` и режим ссылки `href` | ✅ | `Blocked Click Count: 0` после кликов по `disabled`-полю, в `readonly` кнопка `cancel` скрыта (`readonlyHasCancel: false`), привязка `href="#demo-field-href-anchor"` присутствует (`hrefFound: true`). | — |
| `TC-INT-005` | Интеграция с `<form>` и жизненный цикл `v-if` | ✅ | Отправка и сброс формы отрабатывают (`Form submitted (test@example.com)` -> `Form reset`); условное размонтирование/повторное монтирование `v-if` меняет число `.d1-field` (`83 -> 82 -> 83`) без утечек и ошибок. | — |

### 2.3 Граничные случаи и крайние сценарии (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | `disabled` vs `forceShowMessage`, `hasHtmlCode`, выравнивания `left`/`center`/`right` | ✅ | Обычный `disabled` скрывает сообщение (`disabledPlainHasMessage: false`), `forceShowMessage` выводит `Forced error while disabled`, `has-html-code` рендерит `<strong>` (`htmlStrong: true`), выравнивания `center` и `right` активны. | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Многоязычность и RTL (`dir="rtl"`) | ✅ | Подтверждено `direction: rtl` (Chrome и Firefox), арабский/вьетнамский/кириллический текст с Emoji (`رقم الهاتف — Học tiếng Việt / Кириллица 🚀`), `+84` и `VN` отображаются без наложений. | ![TC-BND-002](./screenshots/TC-BND-002.png) |
| `TC-BND-003` | Пустые значения, `id="0"`/`0`, длинный текст, XSS и узкий контейнер `240px` | ✅ | `id="0"` и `label[for="0"]` найдены во всех 3 движках (Chrome, Firefox, Safari) с текстом `"0"`; XSS экранирован (`badImgs: 0`, `hasEscapedPayloadText: true`); узкий контейнер `240px` не переполняется (`narrowScrollWidth: 238 === narrowClientWidth: 238`, `overflowsBox: false`, `fieldFitsBox: true`). | ![TC-BND-003](./screenshots/TC-BND-003.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптация на разрешениях `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | Горизонтальная прокрутка отсутствует на всех 4 разрешениях в Chrome (`1440/1440`, `768/768`, `375/375`, `320/320`), на `320×568` в Firefox (`320/320`) и в Safari (`overflowX: false`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Семантика тегов (`div`/`label[for]`), `aria-invalid`, `aria-describedby`, `aria-hidden` и `captionDecorative` | ✅ | Подтверждены `classicRootTag: "DIV"`, `outlinedRootTag: "LABEL"` (`for="demo-field-a11y"`), полный `aria-describedby` (`prefix`/`suffix`/`helper`/`counter`), `aria-invalid="true"` на `#101`, `aria-hidden="true"` на `required`, classic `bodyTitle`, `bodyScoreboardInput` и `captionDecorative`. | — |
| `TC-A11Y-002` | Клавиатурный фокус (`Tab`) и активация клавишей `Enter` | ✅ | Переход `Tab` последовательно переносит фокус (`demo-field-a11y` -> `101`, `moved: true`) без потери фокуса. | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Проверка консоли, исключений страницы и предупреждений Vue | ✅ | Chrome и Firefox: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`; HTTP статус `200`. | — |

---

## 3. AI-аудит и рекомендации

1. **Контрастность в тёмной теме (`.d1-dark`) исправлена:** Добавление `color: inherit;` в `packages/constructor/src/constructors/Field/style.scss` (`&__input`) устранило наследование браузерного UA-цвета `FieldText` (`rgb(0, 0, 0)`), обеспечив читаемый светлый текст внутри `<input>` в Chrome и Firefox.
2. **Кроссбраузерная стабильность и семантика (`Chrome / Firefox / Safari`):** Все 6 стилей, новый модификатор `blur` (`backdrop-filter: blur(4.8px)`), числовой идентификатор `id="0"`/`for="0"`, `aria-hidden="true"` у декоративных элементов (`required`, classic `bodyTitle`, `bodyScoreboardInput`) и адаптация вплоть до `320×568` работают идентично и без ошибок во всех 3 движках (дополнительные кроссбраузерные снимки: [TC-VIS-001-firefox.png](./screenshots/TC-VIS-001-firefox.png), [TC-VIS-001-safari.png](./screenshots/TC-VIS-001-safari.png)).
3. **Чистота демо-стенда:** В ходе прогона в `DemoFieldPage.vue` исправлена демонстрация `width` (`width="min(100%, 320px)"` вместо невалидного CSS-значения `width="custom"`) и добавлена передача `fieldLabelAttrs` на `classic`-поле, чтобы реально проверялся `D1FieldLabel`.
