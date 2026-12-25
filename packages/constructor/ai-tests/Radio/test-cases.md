# Тестовая спецификация: `Radio` (`D1Radio`)

- **Компонент:** `D1Radio` ([D1Radio.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Radio/D1Radio.vue)) ← `Radio` ([Radio.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio/Radio.ts), [RadioDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio/RadioDesign.tsx))
- **Демо-стенд:** `http://127.0.0.1:4173/component-radio` ([DemoRadioPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoRadioPage.vue))
- **Целевая матрица браузеров:** Google Chrome (Blink), Mozilla Firefox (Gecko), WebKit, встроенный интерактивный браузер.

---

## Матрица покрытия контракта

| Область контракта | Тест-кейсы |
|---|---|
| Состояния checked/unchecked (включая одиночный и пустую группу), Light/Dark/RTL | `TC-VIS-001`, `TC-VIS-002`, `TC-VIS-003`, `TC-VIS-004` |
| Все 24 палитры (Light & Dark), `disabled`/`readonly`/`focus`/`loading`/`skeleton`/`indeterminate`, иконки, слоты | `TC-VIS-005`, `TC-VIS-006` |
| Взаимоисключающая группа `v-model:selected`, `v-model:modelSelected`, `ArrowDown`, внешние пресеты | `TC-INT-001`, `TC-INT-002` |
| Защищённые состояния (`disabled`, `readonly`, `loading`), `Blocked Trigger Count` | `TC-INT-003` |
| Программный Expose (`setValue`, `clear`, `checkValidity`, `getValue`, `toFocus`) | `TC-INT-004` |
| Нативный `<form>` (`FormData`) и `<D1Form>` (`required` radio group, submit, reset) | `TC-INT-005`, `TC-INT-006` |
| События (`@input`, `@change`, `@update:*`, `@focus`, `@blur`) | `TC-INT-007` |
| Граничные значения (`""`, `"   "`, `0`, `-42`, `3.14`, `valueVariant: true`, Unicode/Emoji, `240px`), XSS, `v-if` lifecycle | `TC-BND-001`, `TC-BND-002`, `TC-BND-003` |
| Адаптивность (`1920×1080`..`320×568`, `adaptive` 6 режимов, `container` 5 режимов) | `TC-RSP-001`, `TC-RSP-002` |
| Доступность (WCAG 2.2 AA, `axe-core` Light/Dark, контраст, ARIA, `40×40px` target, `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12) | `TC-A11Y-001`, `TC-A11Y-002`, `TC-A11Y-003`, `TC-A11Y-004` |
| Консоль, `pageerror`, сетевые запросы | `TC-LOG-001` |

---

## VIS — Визуальный рендеринг

- **`TC-VIS-001` (P0):** Базовый рендеринг Light Theme (`1440×900`, Chrome / Firefox / WebKit / встроенный): все невыбранные радиокнопки должны отображаться как пустые кольца (без заливки), выбранные — с заливкой и внутренней точкой/кольцом.
- **`TC-VIS-002` (P1):** Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit): читаемые кольца, подписи, статусы и 24 палитры.
- **`TC-VIS-003` (P1):** RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit): зеркальное расположение индикатора, `adaptive="rightAlways"`, описаний и валидации.
- **`TC-VIS-004` (P1):** Выравнивание `item-center` vs `:item-center="false"`, `block` vs `:block="false"`, `Icons` и `Slots`.
- **`TC-VIS-005` (P2):** Все 24 палитры в Light и Dark темах: все отмеченные палитры должны визуально отличаться от неотмеченного кольца.
- **`TC-VIS-006` (P1):** Состояния `Disabled`, `Readonly`, `Focus`, `Indeterminate`, `Loading`, `Skeleton`.

## INT — Функциональное поведение

- **`TC-INT-001` (P0):** Взаимоисключающий выбор в `v-model:selected` (`Space` → клик `Ocean` → `ArrowDown` на `Forest` → пресет `Select Space`) в Chrome, Firefox, WebKit.
- **`TC-INT-002` (P1):** Синхронизация `v-model:modelSelected` (`Alpha` → `Beta`) и `Boolean valueVariant (true)` (`selected="true"`).
- **`TC-INT-003` (P1):** Блокировка `disabled`, `readonly`, `loading` (`Blocked Trigger Count === 0`, состояние не меняется).
- **`TC-INT-004` (P1):** Expose API (`setValue`, `clear`, `checkValidity`, `toFocus()` фокусирует `<input type="radio">`) в Chrome, Firefox, WebKit.
- **`TC-INT-005` (P1):** Нативный `<form>` (`new FormData(form)`): при выборе `Standard Delivery` `formData.get('delivery-tier')` должно быть `"standard"`, без мусорных `"0"`.
- **`TC-INT-006` (P0):** `<D1Form>` с `required`-группой (`D1Form Courier` / `D1Form Pickup`): пустая форма блокируется; при выборе `Courier` отправка проходит успешно; `Reset D1Form` сбрасывает выбор.
- **`TC-INT-007` (P2):** События (`@focus`, `@blur`, `@input`, `@change`, `@update:*`) с `detail`.

## BND — Граничные значения и безопасность

- **`TC-BND-001` (P1):** Числовой `0`, `-42`, `3.14`, пустые/пробельные лейблы, длинный текст, Unicode/Emoji, узкий `240px` контейнер.
- **`TC-BND-002` (P0):** XSS-экранирование `<img src=x onerror=alert(1)>` и `<script>alert('xss')</script>`.
- **`TC-BND-003` (P2):** Жизненный цикл `v-if` (`Toggle Mount` unmount/remount).

## RSP — Адаптивность

- **`TC-RSP-001` (P1):** Матрица разрешений `1920×1080`..`375×812` (Chrome 6 ширин; Firefox & WebKit `375×812`) + `adaptive`/`container` брейкпоинты.
- **`TC-RSP-002` (P1):** Минимальный мобильный рефлоу `320×568` (WCAG 1.4.10).

## A11Y — Доступность (WCAG 2.2 AA)

- **`TC-A11Y-001` (P0):** `axe-core` Light & Dark (`0` нарушений в `D1Radio`).
- **`TC-A11Y-002` (P1):** Контрастность текста, описаний и сообщений статусов WCAG 1.4.3 (Light & Dark ≥ `4.5:1`).
- **`TC-A11Y-003` (P1):** ARIA (`id`, `aria-labelledby`, `aria-describedby`, `aria-label`, отсутствие `aria-checked="mixed"`), размер цели `>= 24×24px` (WCAG 2.5.8).
- **`TC-A11Y-004` (P1):** `prefers-reduced-motion: reduce`, `forced-colors: active`, WCAG 1.4.12 Text Spacing (`640px`).

## LOG — Здоровье рантайма

- **`TC-LOG-001` (P0):** `0` ошибок консоли, `pageerror` и сетевых сбоев в Chrome, Firefox, WebKit и встроенном браузере.
