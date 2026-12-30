# Отчёт визуального и функционального тестирования: `D1InputPlace` (`InputPlace`)

## 1. Executive Summary

- **Целевой компонент**: `D1InputPlace` (`packages/constructor/src/constructors/InputPlace/`, `packages/d1/src/components/Ui/InputPlace/`)
- **Демо-стенд**: `http://localhost:3000/component-input-place` (`packages/demo/src/pages/components/DemoInputPlacePage.vue`)
- **Ревизия репозитория**: `a7ba0c405` + локальные исправления по итогам полного регрессионного код-ревью и визуальной проверки
- **Дата и время запуска**: `2026-12-30 23:31–23:43 +07:00`
- **Окружение**: macOS, встроенный Chromium (Blink), Desktop `1440x900` и Mobile `375x812` (эмуляция viewport), светлая тема, локаль `en-US`
- **Режимы данных**: живой OpenStreetMap (Nominatim) + детерминированные мок-фикстуры (`normal`, `empty`, `error (503)`) + симулятор out-of-order гонок (`createRaceDemoPlacesService`)
- **Покрытие**: **8 / 8** запланированных кейсов пройдено (**✅ 8 Passed, ❌ 0 Failed, ⚠️ 0 Warning, ⏭️ 0 Skipped** в Chromium после исправления и перепроверки `TC-LOG-001`)
- **Ограничения среды**:
  - Кросс-браузерная матрица (Firefox / WebKit / нативный Safari) не запускалась; выполнены полные проверки в Chromium.
  - **iOS Simulator**: проверка в iOS Simulator не выполнялась (`xcrun simctl` отсутствует в окружении).

---

## 2. Базовая матрица тестирования

### VIS — Визуальный рендеринг и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Отрисовка `D1InputPlace`, выравнивание выпадающего списка и отображение всех 7 типов `placeType` (`1440x900`) | ✅ | Страница без горизонтального переполнения (`html/main=1265px`). Все 7 `placeType` (3-колоночная сетка `405.66x48px`) и состояния (`disabled`/`readonly`/`loading`/`skeleton`) отрисованы чисто. Выпадающий список `.d1-window` выровнен точно по полю ввода (`628px`), подсветка совпадений (`Da`) работает. | `![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png)` |

### INT — Функциональное поведение и состояния взаимодействия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Реальный ввод с пробелами и стрелками при открытом меню, скрытые префиксы, выбор, очистка и повторный ввод | ✅ | После ввода `Da` и открытия меню ввод пробела + `Nang` (`Da Nang`) и нажатия `ArrowLeft`/`ArrowRight` не закрывали меню (`aria-expanded="true"`). `Outgoing serverQuery` = `Vietnam, Da Nang` (`{"countryCode":"VN"}`), инпут остался `Da Nang`. Выбор обновил `v-model`, `v-model:place` и `v-model:coordinates`; после Clear и ввода `Ha` выбран `Hanoi` (`21.0285, 105.8542`). | `![TC-INT-001](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-INT-002` | Двойной режим `v-model` (`valueMode="object"`): очистка, ввод без стирания и повторный выбор | ✅ | Начальное значение `Ho Chi Minh City (VN)`. После Clear сводка стала `undefined`, инпут очистился. Ввод `Da Nang` сохранился без сброса текста; выбор через клавиатуру (`ArrowDown` + `Enter`) обновил объект до `Da Nang (VN) @ 16.0544, 108.2022`. | — |
| `TC-INT-003` | Живой OpenStreetMap Nominatim и валидация `D1Form` | ✅ | В секции `0` живой Nominatim по запросу `Hanoi` вернул подсказку `Hà Nội / Vietnam`. В `D1Form` пустая отправка заблокирована (`D1Form invalid (blocked)`), после выбора `Da Nang` форма прошла (`D1Form valid: {"destinationCity":"Da Nang"}`). | — |

### BND — Граничные случаи и защита от гонок запросов

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Out-of-order гонка запросов, `empty` («Nothing found») и `error` (503) | ✅ | `empty` + `Xyz`: открыто меню с `"Nothing found"`. `error (503)` + `Err`: меню закрыто (`aria-expanded="false"`), ложный `"Nothing found"` не показан. В симуляторе гонок после релиза `#2 (Ha)` и последующего устаревшего `#1 (Da)` в меню остались 10 результатов для `Ha`. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивная верстка и выпадающее меню на `375x812` | ✅ | `html/body=360px`, `main=336px`, поле `336x48px`, `htmlBoxAfterWheel.x=0` (нет горизонтального переполнения), открытое меню полностью умещается в `375px`. | — |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Combobox ARIA-атрибуты и закрытие по `Escape` | ✅ | Закрытое состояние: `role="combobox"`, `aria-expanded="false"`, `aria-controls=null` (нет висячей ссылки). Открытое: `aria-expanded="true"`, `aria-controls="window--ui-10042"` (`controlsTargetExists: true`). `Escape` закрывает меню и снимает `aria-controls`. | — |

### LOG — Консоль и SSR-гидрация

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Чистая консоль, отсутствие hydration warnings и `pageerror` (перепроверено после фикса `DemoInputPlacePage.vue`) | ✅ | `0` console errors, `0` Vue hydration warnings, `0` uncaught `pageerror` на загрузке, выборе и нажатии Clear (`Last input event: click: ""`). | — |

---

## 3. Инженерный и UX-аудит

- **Подтверждение исправлений код-ревью**: Все ключевые фиксы первой волны (`data-menu-control="1"` против перехвата `Space`/`ArrowLeft`, `valueMode="object"` очистка и защита от стирания текста, разделение `empty` vs `error`, условный `aria-controls`, защита от out-of-order гонок) проверены живыми взаимодействиями в браузере и работают без сбоев.
- **Качество выравнивания**: Удаление лишнего `&__menu { width: 100%; display: flex; }` из `InputPlace/style.scss` гарантирует точное позиционирование `.d1-window` под полем на desktop и mobile.

---

## 4. Журнал дефектов и регрессий

### [RESOLVED] `TC-LOG-001` — `TypeError` в обработчике `handleFieldInput` демо-страницы при нажатии Clear
- **Приоритет / Серьёзность**: P2 (Дефект демо-стенда, не компонента)
- **Дата обнаружения**: `2026-12-30` (первый прогон Chromium `1440x900`)
- **Причина**: В `packages/demo/src/pages/components/DemoInputPlacePage.vue` обработчик `handleFieldInput` читал `domEvent.type` без проверки на `undefined`, тогда как `FieldEventInclude.onClear` допускает вызов без DOM-события.
- **Исправление**: Обновлена сигнатура и обращение `domEvent?.type ?? 'clear'` в `packages/demo/src/pages/components/DemoInputPlacePage.vue`.
- **Статус перепроверки**: **✅ Исправлено и подтверждено (`2026-12-30`)** — при очистке `0` ошибок консоли и `0` `pageerror`.
