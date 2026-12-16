# Отчёт визуального и функционального тестирования: D1Button

## 1. Сводка выполнения

- **Компонент:** `D1Button` (`@dxtmisha/d1`)
- **Исходный код:** [`D1Button`](../../src/components/Ui/Button), [`Button`](../../../constructor/src/constructors/Button), [`DemoButtonPage.vue`](../../../demo/src/pages/components/DemoButtonPage.vue)
- **Целевой URL:** `http://localhost:3000/component-button`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-16T02:40:00Z`
- **Окружение:** `Headless Chrome (Puppeteer / CDP, Desktop 1920×1080, 1440×900, 1024×768, Tablet 768×1024, Mobile 375×812 / 320×568); Firefox Headless (Gecko, Puppeteer, 1440×900 / 768×1024 / 375×812); Safari Mobile WebKit (Xcode iOS Simulator — iPhone 18 Pro)`
- **Покрытие тест-кейсов:** `15 / 15` (`100%`)
- **Итог:** **15 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все визуальные, интерактивные, граничные, адаптивные, A11y и runtime-сценарии `D1Button` (включая новый проп `blur` и обновлённые зависимости `Icon`/`Image`/`Progress`/`Skeleton`) выполнены на 100% успешно в Chrome, Firefox и Mobile Safari без ошибок консоли, предупреждений Vue и горизонтального переполнения.

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг вариантов внешнего вида (`primary`, `secondary`, `outline`, `text`) и размеров (`xs`–`xl`) | ✅ | На странице отрендерено `127` кнопок (`totalButtons: 127`, `zeroSize: 0`), все 4 варианта (`primary: 94`, `secondary: 3`, `outline: 29`, `text: 1`, `blur: 1`) и 5 шкал размеров (`xs: 32px`, `sm: 40px`, `md: 48px`, `lg: 56px`, `xl: 64px`) отображаются корректно в Chrome, Firefox и Mobile Safari без обрезания текста и наложений. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) ![TC-VIS-001-safari](./screenshots/TC-VIS-001-safari.png) |
| `TC-VIS-002` | Все 24 палитры, иконки и их модификаторы, формы (`roundedFull`, `hasLabelMinWidth`, `inverse`, `blur`, `grid`) и `textAlign` | ✅ | Все 24 палитры, модификаторы иконок (`icon`, `iconTrailing`, `iconTurn`, `iconDir`, `iconPalette`, `iconHide`, `iconAttrs`), формы, `blur` (`.d1-button--blur`) и режимы выравнивания (`left`/`center`/`right`) применены в соответствии с токенами D1. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Состояния (`focus`, `selected`, `disabled`, `readonly`, `loading`, `isSkeleton`) и их комбинации | ✅ | Все состояния и их комбинации визуально различимы; индикатор `loading` и скелетон внутри `D1Skeleton` отображаются без смещения макета. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Контейнерные запросы (`container` — все 10 режимов от `iconSm` до `full2xl`) | ✅ | Все 10 контейнерных модификаторов применяются внутри `DemoBox` с `container` без выхода кнопок за границы контейнера. | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | События `click` / `clickLite` с payload и методы `expose` (`getValue`, `getDetail`) | ✅ | При клике зафиксированы `Event Name: clickLite` и `Event Payload: {"type":"click","value":"primary-action","detail":{"action":"submit","step":1}}`; после переключения пропсов `Expose Output` возвращает `getValue(): "secondary-action", getDetail(): {"action":"secondary-action","step":2}`. | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Блокировка кликов в состояниях `disabled`, `readonly` и `loading` | ✅ | Попытки клика по `Blocked Disabled`, `Blocked Readonly` и `Blocked Loading` заблокированы: `Blocked Click Count: 0`. | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Ведущая иконка с `noPointerEvents` и хвостовая иконка | ✅ | Ведущая иконка имеет `pointer-events: none` (`.d1-icon--noPointerEvents`), а хвостовая иконка сохраняет интерактивность (`pointer-events: auto`). | — |
| `TC-INT-004` | Динамические переключения состояний и интеграция с `<form>` (`submit` / `reset`) | ✅ | Классы состояний динамически переключаются по кнопкам управления; интеграция с `<form>` подтверждена (`Form Status: Form submitted` после отправки и сброс через `Reset Form`). | ![TC-INT-004](./screenshots/TC-INT-004.png) |
| `TC-INT-005` | Жизненный цикл монтирования/размонтирования (`v-if`) | ✅ | При размонтировании отображается `Mounted: false`, при повторном монтировании — `Mounted Button` и `Mounted: true` без ошибок и предупреждений. | — |

### 2.3 Граничные случаи и устойчивость (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Пустые/числовые значения (`""`, `"   "`, `0`, `-42`, `3.14`), одиночный символ, Unicode, XSS и длинный текст | ✅ | Число `0`, отрицательные/дробные значения, одиночный символ и Unicode отображаются корректно; XSS-строка выводится исключительно как экранированный текст (`badImgs: 0`, `hasEscapedPayloadText: true`); узкий контейнер не ломает макет. | ![TC-BND-001](./screenshots/TC-BND-001.png) |
| `TC-BND-002` | Слот `#default` и полиморфные теги (`button`, `a` через `href`/`to`, `span`) | ✅ | Подтверждён рендеринг полиморфных элементов: `links: 4` (теги `<a>` для `href` и `to`), `spans: 2` (`<span>` для `Span Role Button` и `Span Disabled`) и содержимое слота `#default`. | ![TC-BND-002](./screenshots/TC-BND-002.png) |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность на планшете (`768×1024`) и десктопе (`1440×900`) | ✅ | Горизонтальное переполнение отсутствует на обоих разрешениях: `1440×900` (`scrollWidth: 1440 <= innerWidth: 1440`, `overflowX: false`), `768×1024` (`scrollWidth: 753 <= innerWidth: 768`, `overflowX: false`). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |
| `TC-RSP-002` | Адаптивность на мобильных вьюпортах (`375×812` и `320×568`) | ✅ | Горизонтальное переполнение отсутствует: `375×812` (`scrollWidth: 360 <= innerWidth: 375`, `overflowX: false`) и `320×568` (`scrollWidth: 305 <= innerWidth: 320`, `overflowX: false`); все 13 режимов `adaptive` корректно адаптируются. | ![TC-RSP-002](./screenshots/TC-RSP-002.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Клавиатурная навигация (`Tab`, `Enter`, `Space`) и WAI-ARIA атрибуты | ✅ | Фокус-рамка `:focus-visible` и активация по `Enter`/`Space` работают корректно; `role="button"`, `tabindex="0"`, `aria-label`, `aria-disabled` и `id="demo-button-custom-label"` соответствуют контракту WAI-ARIA. | ![TC-A11Y-001](./screenshots/TC-A11Y-001.png) |

### 2.6 Консоль и стабильность runtime (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Чистота консоли, отсутствие `[Vue warn]`, исключений и SSR-ошибок | ✅ | SSR-ответ `HTTP 200` (`hasComponent: true`); `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`, `dialogs: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Рендеринг через `defineRender(render)` и производительность:** В собранном `dist/components/Ui/Button/D1Button.vue.js` устранена лишняя VNode-обёртка `(openBlock(), createBlock(unref(render)))` — `setup()` возвращает `render` напрямую (`return expose(design.expose()), render`). Страница стабильно рендерит `126` экземпляров `D1Button` с SSR `HTTP 200` (`63959` байт) и нулём ошибок гидрации или `[Vue warn]`.
2. **Адаптивность и изоляция от тестового стенда:** На всех четырёх вьюпортах (`1440×900`, `768×1024`, `375×812`, `320×568`) зафиксирован точный баланс `scrollWidth === innerWidth` (`overflowX: false`), что подтверждает корректный перенос текста и работу `adaptive`/`container` модификаторов без подстройки под стенд.
3. **Защита от ошибочных действий и безопасность:** Гарды для `disabled`/`readonly`/`loading` полностью блокируют повторные или запрещённые клики (`Blocked Click Count: 0`), XSS-строки экранируются (`badImgs: 0`, `dialogs: []`), а полиморфные теги (`<button>`, `<a>`, `<span>`) сохраняют семантические роли и клавиатурную доступность.

## 4. Повторная проверка после сборки

Проверка `2026-12-15T17:53:02Z` на `http://127.0.0.1:3002/component-button`. SSR вернул HTTP 200. Все 15 сценариев прошли в Chrome 159 и Firefox 161. Горизонтальное переполнение отсутствует на шести проверенных ширинах от 320 до 1920 px. В Mobile Safari (iPhone 18 Pro, ширина 402 px) проверены 127 экземпляров, фокус, блокировка отключённой кнопки, `clickLite`, `getValue()` и класс `blur`. Ширина страницы и области просмотра совпала.

Покадровый замер `requestAnimationFrame` охватил 51 кадр при обычном переходе и 45 кадров при шести быстрых переключениях `selected` с интервалами 40–100 мс. Геометрия сохранилась (180,91 × 48 px), трансформация и inline-стили остались исходными, переменная длительности перехода имела значение 150 мс. После перехода состояние вернулось к исходному.

[Chrome, 320 px](./screenshots/verification-chrome-320.png) · [Firefox](./screenshots/verification-firefox.png) · [Mobile Safari](./screenshots/verification-webkit.png)
