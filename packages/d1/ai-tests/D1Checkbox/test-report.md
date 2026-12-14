# Отчёт визуального и функционального тестирования: D1Checkbox

## 1. Сводка выполнения

- **Компонент:** `D1Checkbox` (`@dxtmisha/d1`)
- **Исходный код:** [`D1Checkbox`](../../src/components/Ui/Checkbox), [`Checkbox`](../../../constructor/src/constructors/Checkbox), [`DemoCheckboxPage.vue`](../../../demo/src/pages/components/DemoCheckboxPage.vue)
- **Целевой URL:** `http://localhost:3000/component-checkbox`
- **Материалы (`materials/`):** `Отсутствуют`
- **Дата тестирования (UTC):** `2026-12-14T14:29:00Z`
- **Окружение:** `Headless Chrome (CDP, 1920×1080, 1440×900, 1024×768, 768×1024, 375×812, 320×568), Firefox Headless (Gecko, 1440×900), Mobile Safari (iOS 27.2 Simulator iPhone 18 Pro)`
- **Покрытие тест-кейсов:** `19 / 19` (`100%`)
- **Итог:** **19 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` ошибка) — все 19 сценариев пройдены в Headless Chrome, Firefox Headless (Gecko) и Mobile Safari (iOS Simulator) после исправления `CheckboxSelected` (`modelSelected ?? selected`) и блокировки взаимодействия в состоянии `loading`; ошибок консоли, предупреждений Vue и сетевых сбоев нет (`SSR HTTP 200`).

---

## 2. Матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовые состояния, `indeterminate`, `required` и сообщения (`helperMessage`, `warningMessage`, `validationMessage`, автономное сообщение) | ✅ | Иконки `check`/`remove`, маркер `*` для `required`, вспомогательные, предупреждающие (`warning`), валидационные сообщения (`fieldMessageAttrs`) и автономное сообщение без метки/описания рендерятся корректно. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) |
| `TC-VIS-002` | Макет, все 5 `container` (`rightSm`–`right2xl`) и все 6 `adaptive` (`rightAlways`–`right2xl`) | ✅ | Режимы `block`, `itemCenter`, все 5 вариантов `container` внутри `DemoBox container` и все 6 вариантов `adaptive` применяют ожидаемые классы; при `adaptive="rightAlways"` `order` индикатора `4`, информации `2`. | ![TC-VIS-002](./screenshots/TC-VIS-002.png) |
| `TC-VIS-003` | Состояния (`disabled`, `readonly`, `focus`, `loading`) и `isSkeleton` внутри `D1Skeleton` | ✅ | Классы `.d1-checkbox--disabled`, `.d1-checkbox--focus`, спиннер `.d1-progress` (`2` шт.) и классы скелетона `.d1-skeleton__text` / `.d1-skeleton__background` отображаются без дублирования DOM. | ![TC-VIS-003](./screenshots/TC-VIS-003.png) |
| `TC-VIS-004` | Все 24 палитры (`palette`), кастомные иконки (`iconCheckbox`, `iconIndeterminate`, `null`) и слоты (`#default`, `#description`) | ✅ | Все 24 класса `d1-palette--*`, иконки (строка/объект/`null`) и слоты `#default` (`Custom Label Slot`) / `#description` (`Custom Description Slot`) рендерятся корректно. | ![TC-VIS-004](./screenshots/TC-VIS-004.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Двусторонняя привязка `v-model` и программные кнопки управления | ✅ | `Set True`, `Set False` и 4 быстрых переключения `Toggle` синхронно обновляют `input.checked` и `DemoValue`; за 10 кадров `requestAnimationFrame` геометрия стабильна (`stableGeometry: true`). | ![TC-INT-001](./screenshots/TC-INT-001.png) |
| `TC-INT-002` | Синхронизация `v-model:selected`, `v-model:modelSelected` и `valueVariant` | ✅ | Оба режима (`v-model:selected` и `v-model:modelSelected`) синхронизируют начальное состояние (`initial: [true, false, true, false]`) и взаимное переключение (`afterModelSecond: [false, true]`). | ![TC-INT-002](./screenshots/TC-INT-002.png) |
| `TC-INT-003` | Динамические переключатели состояний и жизненный цикл `v-if` | ✅ | Переключатели состояний реактивно обновляют `Dynamic Target Checkbox`; `Toggle Mount` чисто размонтирует (`1 → 0 → 1`) компонент. | ![TC-INT-003](./screenshots/TC-INT-003.png) |
| `TC-INT-004` | Блокировка интерактивности в режимах `disabled`, `readonly` и `loading` (`Blocked & Guarded Actions`) | ✅ | Клики по `Blocked Disabled`, `Blocked Readonly` и `Blocked Loading` не меняют состояние (`beforeStates === afterStates: [false, true, false]`, `unchanged: true`, `Blocked Trigger Count: 0`). | ![TC-INT-004](./screenshots/TC-INT-004.png) |
| `TC-INT-005` | Программное управление через `expose` (`setValue`, `clear`, `isChanged`, `checkValidity`, `getValidationMessage`) | ✅ | `Expose Output` отражает `checkValidity()` (`false → true → false`), `setValue(true/false)` и `clear()`. | ![TC-INT-005](./screenshots/TC-INT-005.png) |
| `TC-INT-006` | Интеграция с формой (`<form>`, `submit`, `reset`, `required`) | ✅ | Отправка формы переводит статус в `"Form submitted (valid)"`, `Reset Form` сбрасывает отметку (`uncheckedAfterReset: true`) и статус в `"Form reset"`. | ![TC-INT-006](./screenshots/TC-INT-006.png) |

### 2.3 Граничные случаи и устойчивость (`BND`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Пустые/пробельные метки и числовые значения (`0`, `-42`, `3.14`, `"A"`) | ✅ | Значения `0`, `-42`, `3.14` и `"A"` отображаются явно без отбрасывания как falsy; пустые и пробельные метки не ломают макет. | — |
| `TC-BND-002` | `hasHtmlCode` и `forceShowMessage` при `disabled` | ✅ | HTML-тег `<strong>` рендерится при `hasHtmlCode`, а сообщение `"Visible even when disabled"` остаётся видимым при `disabled + forceShowMessage`. | — |
| `TC-BND-003` | Unicode, вьетнамский/кириллица/эмодзи и экранирование XSS (`<img src=x onerror=alert(1)>`) | ✅ | Строка `"Tiếng Việt / Кириллица / 🚀 & <>"` отображается без искажений, XSS-строки полностью экранированы (`badImgs: 0`, `badScripts: 0`, `hasEscapedXss: true`). | ![TC-BND-003](./screenshots/TC-BND-003.png) |
| `TC-BND-004` | Длинный текст и неразрывная строка в узком `DemoBox` | ✅ | Неразрывные строки переносятся внутри узкого `.demo-checkbox-page__narrow` (`scrollWidth: 218 === clientWidth: 218`, `narrowOverflow: false`, `narrowCbOverflow: false`). | ![TC-BND-004](./screenshots/TC-BND-004.png) |

### 2.4 Адаптивность и вьюпорты (`RSP`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Отображение на десктопе (`1920×1080`, `1440×900`, `1024×768`) и планшете (`768×1024`) | ✅ | Горизонтальное переполнение отсутствует на всех разрешениях в Chrome (`overflow: false`) и Firefox Headless (`90` компонентов, `overflow: false`, переключение работает). | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |
| `TC-RSP-002` | Отображение на мобильном экране (`375×812` и `320×568`) и iOS Safari | ✅ | На `375×812` и `320×568` `overflow: false`, `adaptive="rightSm"` переключает `order` на `4` (`0 → 4`); проверено в Mobile Safari на Xcode Simulator (`iPhone 18 Pro`, оба варианта `Option Alpha` и `ModelSelected First` отмечены на старте). | ![TC-RSP-002](./screenshots/TC-RSP-002.png) ![TC-RSP-002-safari](./screenshots/TC-RSP-002-safari.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Семантика HTML, WAI-ARIA атрибуты и явные идентификаторы | ✅ | Атрибуты `aria-labelledby="demo-checkbox-label-id"`, `aria-describedby="demo-checkbox-desc-id"`, `aria-hidden="true"` на всех `.d1-checkbox__item`, `aria-invalid="true"`, `aria-readonly="true"`, `aria-disabled="true"` (при `loading`), `tabindex="0"` и `aria-label` через `inputAttrs` валидны. | — |
| `TC-A11Y-002` | Клавиатурная навигация (`Tab` и `Space`) | ✅ | Фокус на `<input type="checkbox">` и нажатие `Space` переключают состояние чекбокса (`false → true`). | — |

### 2.6 Консоль и стабильность runtime (`LOG`)

| ID | Сценарий | Статус | Наблюдаемый результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Генерация событий (`update:modelValue`, `input`, `change`, `focus`, `blur`) и чистота консоли | ✅ | SSR-ответ `HTTP 200` (`hasComponent: true`); события фиксируются с ожидаемым payload; `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Устранённые регрессии (`CheckboxSelected.ts`, `Checkbox.ts`, `CheckboxDesign.tsx`):** Поддержка `modelSelected ?? selected` восстановила полную двустороннюю синхронизацию `v-model:modelSelected`, а проверка `!this.i('enabled').isEnabled` в `onClick`/`onInput` вместе с `aria-disabled="true"` через `ProgressInclude.aria` полностью блокирует клики, переключение и события `@input`/`@change` во время `loading`.
2. **Адаптивность, перенос текста и анимация:** За 10 кадров `requestAnimationFrame` при быстрых переключениях геометрия компонента не дрожит; перенос длинных неразрывных строк (`218 === 218`), `adaptive="rightSm"` (`order: 0 → 4`) и отображение в Chrome, Firefox Gecko и iOS Mobile Safari работают без переполнений.
3. **Runtime, SSR и A11y:** Страница отдаёт SSR `HTTP 200`, все WAI-ARIA связи, клавиатурное управление (`Tab` + `Space`) и жизненный цикл `v-if` проходят с нулём ошибок консоли, предупреждений Vue и сетевых ошибок.
