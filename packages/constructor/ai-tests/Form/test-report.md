# Form — отчёт о визуальном и функциональном тестировании

## 1. Резюме

- **Компонент и исходники**: `Form` ([packages/constructor/src/constructors/Form](../../src/constructors/Form)) и обёртка `D1Form` ([D1Form.vue](../../../d1/src/components/Ui/Form/D1Form.vue)).
- **Демонстрационный стенд**: `http://127.0.0.1:5175/component-form` (`DemoFormPage.vue`, ревизия `6e8bc0c0e`, без сетевых запросов и авторизации).
- **Дата и время прогона**: `2026-12-24` (~`19:02 +07`, ОС macOS `arm64`).
- **Проверенные браузеры и движки**:
  - `Chromium` (`chrome-headless-shell` `160.0.8195.19`, Blink) — Playwright (`1280×800`, адаптивные ширины, `reducedMotion`, `forcedColors`).
  - `Firefox` (`161.0`, Gecko) — Puppeteer WebDriver BiDi (`1280×800`, адаптивные ширины, `ui.prefersReducedMotion: 1`).
  - `WebKit` (`27.2`) — Playwright WebKit (`1280×800`, адаптивные ширины, `reducedMotion`, `forcedColors`).
  - **Непроверенное окружение**: `iOS Simulator` (`xcrun simctl`) в среде недоступен (`unable to find utility "simctl"`), поэтому проверка Mobile Safari на симуляторе не выполнялась.
- **Покрытие матрицы**: `16` сценариев × `3` браузера = `48` комбинаций (**`45 ✅`**, **`3 ⚠️`**, **`0 ❌`**, **`0 ⏭️`**). После исправления `Form.ts`, `FormDesign.tsx` и `FormEvent.ts` все ключевые сценарии ввода, программных методов `FormExpose`, нативного режима, валидации, адаптивности и SSR пройдены; во всех трёх браузерах зафиксировано `0` ошибок консоли, `0` предупреждений консоли, `0` `pageerror` и `0` упавших сетевых запросов.

## 2. Матрица базовых проверок

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендеринг `<form>`, слотов и пустой формы (`Chromium`, `Firefox`, `WebKit`) | ✅ | Первая `<form class="d1-form">` содержит 3 дочерних блока в строгом порядке `header -> default -> footer` (`slotOrderCorrect: true`); `<D1Form/>` рендерит `<form class="d1-form" novalidate>` с `0` дочерних узлов во всех 3 движках | `![TC-VIS-001 Chromium](./screenshots/TC-VIS-001-chromium.png)` `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox.png)` `![TC-VIS-001 WebKit](./screenshots/TC-VIS-001-webkit.png)` |
| `TC-VIS-002` | Тёмная тема (`.d1-dark`) и `dir="rtl"` (`Chromium`, `Firefox`, `WebKit`) | ✅ | `isDark: true`, `dir: "rtl"` применяются корректно, контролы `D1Form` и `D1Input` адаптируются без наложений во всех 3 движках | `![TC-VIS-002 Chromium](./screenshots/TC-VIS-002-dark-rtl-chromium.png)` `![TC-VIS-002 Firefox](./screenshots/TC-VIS-002-dark-rtl-firefox.png)` `![TC-VIS-002 WebKit](./screenshots/TC-VIS-002-dark-rtl-webkit.png)` |

### INT — Функциональное поведение и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Клавиатурный ввод (1× эмиссия), `blur -> changeValues` и `submit` (`Chromium`, `Firefox`, `WebKit`) | ✅ | При вводе `X` в `Username` события `update:value`, `update:modelValue`, `input`, `inputLite`, `inputValues` срабатывают строго `1` раз без дублирования; при `blur` появляется `changeValues`; отправка фиксирует `Last Triggered Event: submit` во всех 3 движках | — |
| `TC-INT-002` | Цепочка `FormExpose` (`set`, `getValues`, `reset`, `setValues`, `setValuesAll`, `submit`) (`Chromium`, `Firefox`, `WebKit`) | ✅ | После `Set Username`: `inputVal: "updated_user"`, `vmodelUser: "username: updated_user"`, `snapshot: "updated_user / john.doe@example.com"`; после `Expose Reset`: `inputVal: "johndoe"`, `vmodelUser: "username: johndoe"`; `Fill Sample Data` -> `"alice_wonder"`, `Clear Form` -> `""`, `Programmatic Submit` -> `"Last Triggered Event: submit"` во всех 3 движках | — |
| `TC-INT-003` | Нативный режим `native=true`, радио/чекбокс и `Reset Native` (`Chromium`, `Firefox`, `WebKit`) | ✅ | Редактирование даёт `"Edited Native"` в DOM и `Native Values`; `Fill Native` обновляет до `"Updated Native Title"` / `"priority":"high"`; `Reset Native` возвращает DOM и `v-model` к `"Native Form Title"` / `"priority":"normal"`; отправка даёт `native-submit` во всех 3 движках | — |
| `TC-INT-004` | Контролируемый режим `:value` и HTML-атрибуты формы (`Chromium`, `Firefox`, `WebKit`) | ✅ | `action="/api/search"`, `method="get"`, `enctype="application/x-www-form-urlencoded"`, `target="_blank"`, `autocomplete="off"`, `novalidate=true`; кнопки `Apply :value Prop` и `Read getValues()` возвращают `{"coupon":"WELCOME50","region":"eu"}` во всех 3 движках | — |
| `TC-INT-005` | Поток валидации `checkValidity()` и восстановление (`Chromium`, `Firefox`, `WebKit`) | ✅ | Пустая форма -> `valid=false \| values={}`; ввод `'CODE-1'` -> `valid=true \| values={"requiredCode":"CODE-1"}`; очистка -> `valid=false \| values={"requiredCode":""}`; `Fill Valid Code` -> `valid=true \| values={"requiredCode":"VALID-2026"}`; `Reset to Initial` -> `valid=false \| values={"requiredCode":""}` во всех 3 движках | — |
| `TC-INT-006` | Радиогруппа, чекбокс и кнопка `<button type="reset">` (`Chromium`, `Firefox`, `WebKit`) | ✅ | После переключения `sms` и снятия `agreement` кнопка `Reset Form` восстанавливает `agreement: true`, `notification: email` и последовательность `reset, update:value, update:modelValue, input, inputLite, inputValues, ..., changeValues` во всех 3 движках | — |

### BND — Границы, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Значение `'0'`, пробелы, Unicode и XSS-пейлоад (`Chromium`, `Firefox`, `WebKit`) | ✅ | `zeroInput: "0"`, `unicodeInput: "Tiếng Việt / Кириллица / 🚀🔥✨"`, `xssInput: "<img src=x onerror=alert(1)>"` при `imgsInsideBox: 0` и `boxOverflow: false` во всех 3 движках | — |
| `TC-BND-002` | Пустая форма (`<D1Form/>`) (`Chromium`, `Firefox`, `WebKit`) | ✅ | `emptyFormClass: "d1-form"`, `emptyFormChildren: 0` без ошибок во всех 3 движках | — |

### RSP — Адаптивность и раскладка

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Вьюпорты `1280×800`, `768×1024`, `375×812`, `320×568` (`Chromium`, `Firefox`, `WebKit`) | ✅ | Во всех 4 разрешениях и во всех 3 движках `scrollWidth === innerWidth` (`overflow: false`) | `![TC-RSP-001 Chromium](./screenshots/TC-RSP-001-320-chromium.png)` `![TC-RSP-001 Firefox](./screenshots/TC-RSP-001-320-firefox.png)` `![TC-RSP-001 WebKit](./screenshots/TC-RSP-001-320-webkit.png)` |

### A11Y — Доступность и инклюзивное взаимодействие

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | `aria-label`, `<fieldset>/<legend>` и аудит `axe-core` (`Chromium`, `Firefox`, `WebKit`) | ✅ | `hasAriaLabel: true`, `hasFieldset: true`, `hasLegend: true`, `violations: []` во всех 3 движках | — |
| `TC-A11Y-002` | Клавиатурный ввод и отправка через `Enter` (`Chromium`, `Firefox`, `WebKit`) | ✅ | Ввод `a11y@example.com` в `contactEmail` и нажатие `Enter` вызывают `Last Triggered Event: a11y-submit` во всех 3 движках | — |
| `TC-A11Y-003` | Масштаб текста `200%` на `320 px`, `prefers-reduced-motion` и `forced-colors` (`Chromium`, `Firefox`, `WebKit`) | ⚠️ | `Chromium` и `WebKit`: `reducedMotionMatch: true`, `forcedColorsMatch: true` подтверждены (`formCount: 8`); `Firefox`: `reducedMotionMatch: true` через `ui.prefersReducedMotion: 1` (Puppeteer BiDi не эмулирует `forced-colors`). На уровне обёртки демо-страницы при `fontSize: 200%` на ширине `320 px` зафиксирован `scrollWidth: 376` (`overflow: true` из-за дочерних блоков демо-страницы, не из-за `D1Form`) | — |

### LOG — Жизненный цикл, SSR и консоль

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Размонтирование и повторное монтирование формы (`Chromium`, `Firefox`, `WebKit`) | ✅ | После размонтирования `hasInput: false`, `Mounted: false`; после повторного монтирования `D1Input` принимает ввод `'Reborn'` без ошибок во всех 3 движках | — |
| `TC-LOG-002` | SSR-разметка, гидратация, консоль и сеть (`Chromium`, `Firefox`, `WebKit`) | ✅ | `ssrHasFormClass: true`, `ssrHasNovalidate: true`, `formCount: 8`, `h1Text: "Form"`, `consoleErrors: []`, `consoleWarnings: []`, `pageErrors: []`, `failedRequests: []` во всех 3 движках | — |

## 3. Инженерный и UX-аудит

1. **Синхронизация состояния и модели (`v-model` / `:value`)**: Программные методы `set`, `setValues`, `setValuesAll`, `reset` и пользовательский ввод / сброс формы стабильно держат DOM-поля, `getValues()` и привязки модели согласованными как для дочерних компонентов (`FieldFormInclude`), так и для `native=true`.
2. **Атрибуция ширины при 200% масштабе текста (`TC-A11Y-003`)**: Конструктор `Form` рендерит семантический тег `<form>` без жёсткой ширины и собственных CSS-правил (`style.scss`), поэтому наблюдаемый на демо-странице `scrollWidth: 376` при `320 px` / `fontSize: 200%` относится к дочерним блокам и длинным JSON-строкам `DemoValue` на `DemoFormPage.vue` (ограничение стенда, не дефект `Form`). В секции нативных элементов на тёмной теме браузерный `<input>` без классов D1 использует системные цвета агента.

## 4. Журнал дефектов и исправленных регрессий

Все выявленные в ходе базового тестирования дефекты конструктора исправлены и повторно подтверждены зелёным прогоном в `Chromium`, `Firefox` и `WebKit`; открытых дефектов со статусом `❌` нет:

- **Исправлено (`P1`) · `TC-INT-001` (`FormEvent.ts`)**: До исправления каждый клавишный ввод в `D1Input` внутри `D1Form` вызывал `FormEvent.onInput` дважды (сначала из `FormProvide.updateData`, затем при всплытии того же `InputEvent` до `<form onInput>`), что удваивало эмиссии `update:value`, `update:modelValue`, `input`, `inputLite`, `inputValues`. После добавления `WeakSet<Event>` дедупликации все 5 событий срабатывают ровно по `1` разу на нажатие клавиши во всех 3 движках.
- **Исправлено (`P1`) · `TC-INT-002`, `TC-INT-003` (`Form.ts`, `FormDesign.tsx`)**: До исправления программные вызовы `expose.set(name, value)` и `expose.reset()` обновляли только поля и `getValues()`, оставляя `v-model` (`formValues` и `nativeValues`) устаревшим. После добавления `readonly set` и `readonly reset` на `Form` с синхронизацией `model.emit(formValue.get())` модель синхронно обновляется во всех 3 движках.
