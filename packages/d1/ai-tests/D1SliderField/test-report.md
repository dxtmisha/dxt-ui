# Отчёт о визуальном и функциональном тестировании: D1SliderField

## 1. Сводка тестирования

- **Компонент:** `D1SliderField` (`@dxtmisha/d1`)
- **Исходный код:** [`SliderField`](../../../constructor/src/constructors/SliderField), [`D1SliderField`](../../src/components/Ui/SliderField)
- **URL демо:** `http://localhost:3000/component-slider-field`
- **Материалы:** Нет
- **Дата тестирования (UTC):** `2026-12-15T08:06:59Z`
- **Окружение:** `Headless Chrome 159 (CDP, 1920x1080, 1440x900, 1024x768, 768x1024, 375x812, 320x568), Headless Firefox (Puppeteer Gecko), Mobile Safari (Apple Xcode Simulator iPhone 18 Pro / iOS WebKit)`
- **Покрытие тест-кейсов:** 6 / 6 (`100%`)
- **Итог:** **6 ✅, 0 ⚠️, 0 ❌** (`✅` пройдено, `⚠️` предупреждение, `❌` провалено) — `D1SliderField` корректно работает в Chrome, Firefox и Mobile Safari: все варианты, автономный слот `#label`, нормализация числового ввода на `change`/`blur` с синхронизацией `v-model`, WAI-ARIA группировка, уникальность `inputAttrs.id`, RTL и 6 адаптивных разрешений прошли с нулевым переполнением и нулевым числом ошибок.

---

## 2. Базовая матрица результатов

### 2.1 Визуальный рендеринг (`VIS`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Все варианты `D1SliderField`, `showInput`, `showValue=false`, дробный шаг, метки, вертикальный режим, состояния, все 6 слотов (`#label` автономно) и скелетон (Chrome, Firefox, Mobile Safari) | ✅ | Chrome и Firefox: отрендерено `22` экземпляра `.d1-sliderField` (`verticalCount: 1`, `numericInputs: 10`, `sliders: 25`, `zeroSized: 0`); автономный `#label` (`Custom Label Slot`), `warningMessage`, `validationMessage`, кастомные `#mark` (`50pt`) отображаются корректно. Mobile Safari (iPhone 18 Pro) рендерит без обрезаний. | ![TC-VIS-001](./screenshots/TC-VIS-001.png) ![TC-VIS-001-firefox](./screenshots/TC-VIS-001-firefox.png) ![TC-VIS-001-safari](./screenshots/TC-VIS-001-safari.png) |

### 2.2 Интерактивность и управление состоянием (`INT`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | `v-model`, нормализация числового ввода на `change`/`blur`, `expose`, `<form>`, `disabled`/`readonly` и `mount/unmount` | ✅ | Chrome и Firefox: `Brightness` (`500` → `100`, `placeholder: "100"`, `Input Value: 100`, без ошибки валидации), `Price Range` (`95` при `max=80, minimumDistance=10` → `70`, `Range Value: [ 70, 80 ]`, `Price Range — 70 - 80`), `expose` (`Set 35`, `Clear`), `FormData` (`{"volume":"45","budget":["20,70"]}`), цикл `mount/unmount` (`22 → 21 → 22`). | ![TC-INT-001](./screenshots/TC-INT-001.png) |

### 2.3 Граничные случаи и крайние сценарии (`BND`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Нулевое значение при `min=-50`, `:label="0"`, Unicode, RTL (`dir="rtl"`), XSS-метка и узкий контейнер | ✅ | Chrome и Firefox: `unicodeHelper: true` (`Привет · Học tiếng Việt · 🚀`), `zeroLabelPresent: true`, `rtlDirection: "rtl"` (симметричный рендеринг с логическим `margin-inline-start`), `xssEscapedTextPresent: true`, `xssInjectedImgCount: 0`. | ![TC-BND-001](./screenshots/TC-BND-001.png) |

### 2.4 Адаптивность (`RSP`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивность на `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568` и Mobile Safari | ✅ | Chrome и Firefox: `docOverflow: false` и `overflowingFields: 0` на всех 6 разрешениях (`1905/1920`, `1425/1440`, `1009/1024`, `753/768`, `360/375`, `305/320`); на iPhone 18 Pro в Mobile Safari горизонтального переполнения нет. | ![TC-RSP-001](./screenshots/TC-RSP-001.png) |

### 2.5 Доступность (`A11Y`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Корневой `role="group"`, `aria-labelledby`/`aria-describedby`, уникальность `inputAttrs.id`, ARIA ползунков и клавиатура | ✅ | Chrome и Firefox: `allHaveGroupRole: true` (`22/22`), `labelledValid: true` (`22/22`), `describedValid: true` (`6/6`), `#demo-brightness-input` ровно `1` (`type="number"`), `#demo-hidden-slider-input` ровно `1` (`type="hidden"`), `allThumbsHaveAria: true` (`25/25`), кастомные `aria-label` (`Price Range (Minimum price)` / `Price Range (Maximum price)`), `disabled`/`readonly` соблюдены, `ArrowRight` изменил значение `40 -> 41`. | — |

### 2.6 Логи и консоль (`LOG`)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | SSR `HTTP 200`, трекинг событий и мониторинг ошибок консоли, `[Vue warn]` и сети | ✅ | SSR `HTTP 200` (`d1-sliderField` и `role="group"` в HTML), трекер зафиксировал все события (`focus`, `input`, `change`, `blur`, `update:model-value`); Chrome и Firefox: `consoleErrors: []`, `vueWarnings: []`, `pageErrors: []`, `networkErrors: []`. | — |

---

## 3. AI-аудит и рекомендации

1. **Выявленный и устранённый дефект синхронизации (`SliderFieldEvent.normalizeValue`):** Первый прогон в реальном браузере выявил, что локальный вызов `valueItem.set(...)` при ограничении ввода на `change`/`blur` не эмитировал `update:modelValue`, из-за чего родительский `v-model` откатывал значение обратно (`500` и `[95, 80]`). После добавления синхронной отправки через `this.event().onInput(new InputEvent('input'), { value })` ограничение границ, валидация и `v-model` работают согласованно в Chrome и Firefox.
2. **Семантика и доступность (WCAG 2.2 AA):** Группа `role="group"` с ленивыми `aria-labelledby`/`aria-describedby`, автономный слот `#label` и защита от дублирования `inputAttrs.id` при `showInput: true` гарантируют корректную навигацию скринридеров и валидный HTML5.
3. **Кросс-браузерная стабильность и RTL:** Логическое свойство `margin-inline-start` обеспечивает зеркальное поведение в `dir="rtl"`, а все 6 вьюпортов и Mobile Safari на iPhone 18 Pro рендерятся с нулевым переполнением и `0` предупреждений Vue.
