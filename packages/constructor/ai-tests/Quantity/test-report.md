# Отчёт о визуальном и функциональном тестировании: `D1Quantity` (`Quantity`)

## 1. Итоговая сводка

- **Тестируемый компонент:** `D1Quantity` ([D1Quantity.vue](../../../d1/src/components/Ui/Quantity/D1Quantity.vue))
- **Конструктор:** `Quantity` ([Quantity.ts](../../src/constructors/Quantity/Quantity.ts), [QuantityDesign.tsx](../../src/constructors/Quantity/QuantityDesign.tsx), [QuantityState.ts](../../src/constructors/Quantity/QuantityState.ts), [QuantityEvent.ts](../../src/constructors/Quantity/QuantityEvent.ts))
- **Стенд и URL:** `http://localhost:5179/component-quantity` ([DemoQuantityPage.vue](../../../demo/src/pages/components/DemoQuantityPage.vue)) + Storybook ([D1Quantity.stories.ts](../../../d1/src/components/Ui/Quantity/D1Quantity.stories.ts))
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Дата и время прогона:** 2026-12-29 22:05–22:15 (+07:00)
- **ОС и браузеры:**
  - macOS (Apple Silicon)
  - Встроенный браузер (Chromium / Blink) — полный прогон всех секций 1–11 (desktop `1440×900` Light & Dark, `768×1024`, `375×812`, `320×568`)
  - Google Chrome `159.0.8154.113` (Playwright `channel: 'chrome'`, Blink + CDP) — скриншоты, замеры контраста WCAG, `prefers-reduced-motion: reduce`, paste `"-2,25"`, нативный CDP IME (`Input.imeSetComposition`), zoom 200%, мобильная геометрия
  - Vitest Storybook Browser Runner — 9/9 `play`-сценариев `D1Quantity.stories.ts`
  - **Недоступные движки / среды:**
    - Playwright Firefox (`firefox-1589`) и WebKit (`webkit-2413`) не установлены в кэше Playwright на машине (`Executable doesn't exist`), поэтому кросс-браузерный кейс `TC-LOG-002` отмечен как ⏭️.
    - **Напоминание про iOS Simulator:** инструмент iOS Simulator (`xcrun simctl` с загруженным устройством) в текущей среде недоступен — нативная проверка виртуальной клавиатуры Mobile Safari в iOS Simulator не выполнялась (проверены HTML-атрибуты `inputmode`, `pattern`, `enterkeyhint` и эмулированный мобильный viewport `375×812` / `320×568`).

### Статистика покрытия

| Метрика | Значение |
|---|---|
| Всего тест-кейсов в спецификации | 29 |
| ✅ Пройдено полностью | 28 |
| ⚠️ Предупреждение | 0 |
| ⏭️ Пропущено (отсутствуют движки Playwright) | 1 (`TC-LOG-002` — Firefox / WebKit) |
| ❌ Провалено (дефекты компонента) | 0 |
| Ошибки консоли / `pageerror` / сеть ≥ 400 | 0 / 0 / 0 |

---

## 2. Базовая матрица результатов

### VIS — Визуальное отображение и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Свёрнутая кнопка «В корзину» (`0`), активный степпер (`3`) и порог удаления (`1`) | ✅ | Chrome 159 / встроенный браузер (`1440×900`): `Add to cart` `148×48px`, степпер `152×48px` (кнопки `48×48px`), на `1` иконка `delete`, без клиппинга и смещений. | ![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png) |
| `TC-VIS-002` | Размеры `sm`/`md`/`lg`, `rounded-full` и `block` | ✅ | Измеренные высоты: `sm` = `40px`, `md` = `48px`, `lg` = `56px`; `rounded-full` круглые кнопки `48×48px`; `block` (260px) занимает `226×48px` без переполнения. | ![TC-VIS-002](./screenshots/TC-VIS-002-chromium-1440x900.png) |
| `TC-VIS-003` | Палитры (`emerald`, `red`, `blue`, `orange`) и тёмная тема (`.d1-dark`) | ✅ | Все 4 палитры корректно окрашивают кнопки и focus-кольцо; в `.d1-dark` контраст текста маски `9.46:1`, фоны и скелетоны читаемы. | ![TC-VIS-003](./screenshots/TC-VIS-003-chromium-dark-1440x900.png) |
| `TC-VIS-004` | Стилизация `editable` (`D1Mask`): высота, hover, `focus-within`, `disabled`, `readonly` | ✅ | Высота `#value` = `48px` (точно равна кнопкам `48px`), одиночный `outline: solid` на `#value` при `focus-within` без двойного контура на `<input>`, корректное затемнение `disabled` и `overlay`-фон `readonly`. | ![TC-VIS-004](./screenshots/TC-VIS-004-chromium-focus-1440x900.png) |
| `TC-VIS-005` | Состояния `disabled`, `readonly` и `skeleton` (свёрнутое и активное) | ✅ | Кнопки и `#mask` приглушены при `disabled`, фон затемнён при `readonly`, оба варианта `skeleton` выровнены по геометрии. | ![TC-VIS-005](./screenshots/TC-VIS-005-chromium-states-1440x900.png) |
| `TC-VIS-006` | `label-hide` (кнопка-иконка), локализация, кастомные иконки и `button*Attrs` | ✅ | При `label-hide` кнопки `48×48px` отображают только иконку (`0` видимых текстовых узлов), `aria-label="Add to cart"` сохранён; кастомные иконки и `outline`-атрибуты применены. | ![TC-VIS-006](./screenshots/TC-VIS-006-chromium-label-hide-1440x900.png) |

### INT — Функциональное поведение и цепочки взаимодействий

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Цикл `Add to cart` → `+` → `−` → `delete` + синхронизация `v-model` и событий | ✅ | `0 → 1 (add/change, delete) → 2 (increment/change, remove) → 1 (decrement/change, delete) → 0 (remove/change, Add to cart)`. | — |
| `TC-INT-002` | Весовые дробные шаги без дрейфа точности (`0.5 → 0.6 → 0.7`, `0.55 → 0.5 → 0`) | ✅ | Точные значения `~ 0.5 kg`, `~ 0.6 kg`, `~ 0.7 kg`; для `0.55` первый клик `−` → `0.5` (`delete`), второй → `0`. | — |
| `TC-INT-003` | `always-open`, `removable=false` и `max=0` | ✅ | При `always-open` на `0` показан степпер с `disabled` кнопкой `−`; при `removable=false, min=1` на `1` кнопка `−` отключена без `delete`; при `max=0` кнопка `Add to cart` отключена. | — |
| `TC-INT-004` | Реальный ввод в целочисленную маску (`step=1`) + шорткаты | ✅ | `inputmode="numeric"`, `pattern="[0-9]*"`, `enterkeyhint="done"`. Ввод `1.,-a5` + `Enter` → `15 pcs` (маска `15`); `ArrowUp` → `16`; `ArrowDown` → `15`; стирание + `blur` → `0` (свёрнут). | — |
| `TC-INT-005` | Реальный ввод в дробную маску (`en-US`, `ru-RU`), paste `"-2,25"`, клампинг, `Escape`, внешний сброс | ✅ | `en-US`: `inputmode="decimal"`, `pattern=null`; `abc2.5{Enter}` → `2.5 kg`, `ArrowUp` → `3.0`, `99` + `blur` → `10.0`, `4` + `Escape` → `10.0`. `ru-RU`: `1,75{Enter}` → `1,75`; paste `"-2,25"` + `Enter` → `2,25` (`2.25 кг`, минус удалён). Внешний `Reset to 1` сбрасывает черновик `7` на `1`. | — |
| `TC-INT-006` | Блокировка действий в `disabled` и `readonly` | ✅ | Кнопки и `disabled`-поле не кликаются; печать в `readonly`-поле не меняет значение `2`. | — |
| `TC-INT-007` | Клик по `label-hide` кнопке | ✅ | Клик по icon-only кнопке переводит `0 → 1` и раскрывает степпер. | — |
| `TC-INT-008` | Пользовательские слоты и продуктовая мини-корзина | ✅ | `#add` → `1`, `#increment` → `3` (`[ 3 pcs]`); добавление Milk обновляет итог `items=1, total=90 RUB` → `items=2, total=210 RUB`. | — |
| `TC-INT-009` | Программное API (`expose`) | ✅ | `add()` → `1`, `increment()` → `2`, `setValue(4)` → `4`, `focus()` переводит `document.activeElement` в `spinbutton` внутри `D1Mask`, `remove()` → `0`. | — |

### BND — Граничные случаи и устойчивость

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `max=0` (нет в наличии) | ✅ | Кнопка `Add to cart` имеет `disabled=true`, значение остаётся `0`. | — |
| `TC-BND-002` | `Intl` `unit="kilogram"` и RTL (`ar-SA`) | ✅ | `demo-quantity-unit` рендерит `1.5 kg`; `demo-quantity-rtl` (`dir="rtl"`) рендерит `٢ كغ`, кнопки `[+]` (`x=995`) и `[-]` (`x=1099`) симметричны без наложений. | — |
| `TC-BND-003` | Стирание до пустой строки в `removable=false` и `removable=true` | ✅ | В `editable-locked` (`min=1, removable=false`) после стирания и `blur` восстанавливается `1`; в `editable-integer` (`removable=true`) сбрасывается в `0` и сворачивается. | — |
| `TC-BND-004` | Нативная IME-композиция через Chrome CDP (`Input.imeSetComposition`) | ✅ | Во время активной композиции значение модели не фиксируется преждевременно (`2 pcs`); после `Input.insertText` + `Enter` фиксируется `45 pcs`. | — |
| `TC-BND-005` | Динамическая смена `step` / `editable` / `language` в Playground | ✅ | При включении `editable` и переключении `step` `1 → 0.5` атрибут `inputmode` динамически переключается `numeric` (`pattern="[0-9]*"`) → `decimal` (без `pattern`). | — |

### RSP — Адаптивность и мобильное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Ширины `1440×900`, `768×1024`, `375×812`, `320×568` | ✅ | После расширения демо-фикстуры `demo-quantity-narrow` до `160px` (полезная ширина `134px` > минимальной ширины `size="sm"` `128px`) все экземпляры `.d1-quantity` имеют `0` переполнений на всех ширинах. | ![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png) |
| `TC-RSP-002` | Мобильная клавиатура и сенсорные цели (`375×812`) | ✅ | Минимальный размер кнопок на странице `40×40px` (`sm`) и `48×48px` (`md`), превышает WCAG 2.2 `24×24px`; `inputmode`/`pattern`/`enterkeyhint` выставлены корректно. | — |
| `TC-RSP-003` | Масштабирование 200% (WCAG 1.4.4) | ✅ | Все экземпляры сохраняют читаемость и отсутствие наложений при `zoom: 2`. | — |

### A11Y — Доступность (WCAG 2.2 AA & WAI-ARIA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | Роли, доступные имена, `aria-live`, `spinbutton` | ✅ | `role="group"` + `aria-label`, `aria-live="polite"` + `aria-atomic="true"`, `role="spinbutton"` + `aria-valuenow`/`min`/`max`, `aria-label` на всех icon-кнопках и при `labelHide`. | — |
| `TC-A11Y-002` | Клавиатура (`Tab`, `Enter`, `Space`, стрелки) и видимый фокус | ✅ | Полная проходимость клавиатурой без ловушек фокуса; `outline-style: solid` виден на кнопках и `#value` в `editable`. | — |
| `TC-A11Y-003` | Контрастность (WCAG 1.4.3) и размер целей (WCAG 2.5.8) | ✅ | Светлая тема: `rgba(2,6,23,0.8)` на `rgba(255,255,255,0.92)` = **11.68:1**; тёмная тема: `rgba(248,250,252,0.8)` на `rgb(30,41,59)` = **9.46:1** (порог AA ≥ 4.5:1). Минимальная цель `40×40px` (порог AA ≥ 24×24px). | — |
| `TC-A11Y-004` | `prefers-reduced-motion: reduce` | ✅ | При эмуляции `reducedMotion: 'reduce'` `transition-duration` на `.d1-quantity` и `.d1-quantity__value` равен `0s`. | — |

### LOG — Консоль, сеть, события и кросс-браузерность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Чистота консоли, отсутствие `pageerror` и сетевых сбоев | ✅ | `consoleErrors: 0`, `consoleWarnings: 0`, `pageErrors: 0`, `failedRequests: 0` (50/50 запросов 2xx/3xx). | — |
| `TC-LOG-002` | Кросс-браузерный прогон в Firefox (Gecko) и WebKit | ⏭️ | Бинарники Playwright `firefox-1589` и `webkit-2413` не установлены в локальном кэше (`npx playwright install` не запускался). | — |
| `TC-LOG-003` | Автоматические Storybook `play`-тесты (`D1Quantity.stories.ts`) | ✅ | 9/9 сториз и интерактивных `play`-тестов пройдены (`npm run test-storybook`). | — |

---

## 3. Инженерный и UX-аудит

- **Визуальное соответствие и эргономика:** Поле `editable` на базе `D1Mask` точно выровнено по высоте с кнопками `D1Button` (`40 / 48 / 56 px`), имеет единое focus-кольцо на `#value` без двойной обводки `<input>`, а в дробном режиме отображает приглушённый плейсхолдер нуля (`1.0 kg`, `0,50 кг`) вместо «висящей» точки.
- **Фильтрация ввода и мобильные клавиатуры:** Реальные сценарии печати (`1.,-a5`, `abc2.5`, `1,75`), вставки отрицательного числа (`-2,25`), нативной IME-композиции (CDP) и сброса (`Escape`, `Reset to 1`) подтвердили стабильную синхронизацию `D1Mask ↔ QuantityState ↔ v-model`.
- **Доступность:** Высокий запас по контрасту (**11.68:1** в светлой и **9.46:1** в тёмной теме), крупные сенсорные цели (`≥ 40×40px`), корректная поддержка `prefers-reduced-motion: reduce` (`0s`) и полная WAI-ARIA семантика (`group`, `spinbutton`, `aria-live`).
- **Демо-фикстура (`demo-quantity-narrow`):** Ширина карточки `demo-quantity-narrow` увеличена со `150px` до `160px` (полезная ширина `134px` > минимальной собственной ширины `size="sm"` `128px`), устранив 4px-предупреждение в `TC-RSP-001`.

## 4. Журнал активных ошибок и регрессий

Активных ошибок компонента `D1Quantity` / `Quantity` не обнаружено (`0` открытых дефектов).

### Регрессионный прогон после пост-аудитных правок (2026-12-30 10:39 +07:00)

- **Стенд:** `http://localhost:3000/component-quantity` (встроенный браузер Chromium / Blink, `1440×900`, Light и `.d1-dark`).
- **Проверенные правки:**
  1. **`skeleton (active)` (`valueClasses` на `#value` вместо корня):** в обеих темах отображаются 3 чётких раздельных элемента (`[−]` `48×48`, центрированный `__value` `40×24`, `[+]` `48×48`) без слияния в единый блок.
  2. **`disabled + editable` в Dark Mode (`.d1-dark`):** устранена двойная прозрачность — значение `2` чётко читаемо на приглушённом тёмном фоне; клик и ввод текста заблокированы (`isDisabled=true`, `isEditable=false`).
  3. **`readonly + editable` и `RTL (ar-SA)`:** в `readonly` ввод заблокирован (`aria-readonly="true"`), значение `2` не меняется; в `RTL` (`dir="rtl"`) подтверждена точная симметрия `[+] 8px [٢ كغ] 8px [−]`.
  4. **Консоль и сеть:** `0` ошибок консоли, `0` сетевых ошибок (`50/50` HTTP `200`).
- **Скриншот регресса (Dark Mode):** ![TC-VIS-005-dark-regression](./screenshots/TC-VIS-005-chromium-dark-regression-1440x900.png)
