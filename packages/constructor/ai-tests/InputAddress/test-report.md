# Отчёт визуального и функционального тестирования: `D1InputAddress` (`InputAddress`)

## 1. Executive Summary

- **Целевой компонент**: `D1InputAddress` (`packages/constructor/src/constructors/InputAddress/`, `packages/d1/src/components/Ui/InputAddress/`)
- **Демо-стенд**: `http://localhost:3000/component-input-address` (`packages/demo/src/pages/components/DemoInputAddressPage.vue`)
- **Ревизия репозитория**: `a7ba0c405` + локальные исправления по итогам полного регрессионного код-ревью
- **Дата и время запуска**: `2026-12-30 23:34–23:36 +07:00`
- **Окружение**: macOS, встроенный Chromium (Blink), Desktop `1440x900` и Mobile `375x812` (эмуляция viewport), светлая тема, локаль `en-US`
- **Режимы данных**: локальные мок-фикстуры геолокации (`success`, `coordinatesOnly`, `delayed`, `denied`) и адресов + секция живого OpenStreetMap (Nominatim)
- **Покрытие**: **8 / 8** запланированных кейсов пройдено (**✅ 8 Passed, ❌ 0 Failed, ⚠️ 0 Warning, ⏭️ 0 Skipped** в Chromium)
- **Ограничения среды**:
  - Кросс-браузерная матрица (Firefox / WebKit / нативный Safari) не запускалась; выполнены полные проверки в Chromium.
  - **iOS Simulator**: проверка в iOS Simulator не выполнялась (`xcrun simctl` отсутствует в окружении).

---

## 2. Базовая матрица тестирования

### VIS — Визуальный рендеринг и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Отрисовка `D1InputAddress` с кнопкой геолокации в слоте `trailing` и выравнивание меню подсказок (`1440x900`) | ✅ | Секции `0`–`5` отрисованы без переполнения (`html/main=1265px`). Кнопка геолокации `32x32px` аккуратно размещена рядом с кнопкой очистки (`24x24px`, зазор `4px`, без перекрытия текста). Выпадающее меню (`Bach`) выровнено ровно под полем (`628px`). | `![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png)` |

### INT — Функциональное поведение и состояния взаимодействия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Автозаполнение по геолокации (`success`, `coordinatesOnly`, `denied`) | ✅ | `success`: заполнен `42 Bach Dang, Hai Chau, Da Nang, Vietnam`, `v-model:place` и `v-model:coordinates` (`16.0678, 108.2244`), события `locate` и `select`. `coordinatesOnly`: обновлены координаты и `locate` (`formattedAddress: null`). `denied`: залогировано событие `error`, UI остался стабильным. | `![TC-INT-001](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-INT-002` | Ручной ввод с пробелами, каскадные скрытые префиксы (`Country -> City -> Address`) и очистка | ✅ | В секции `2` ввод `Bach Dang` отправил `Outgoing address serverQuery: Vietnam, Da Nang, Bach Dang` и обновил `Resolved coordinates: 16.0678, 108.2244`. Очистка и последующий ввод `Le Loi` / `Central` корректно обновили `serverQuery` и выбрали `10 Central Street, Hai Chau, Da Nang, Vietnam`. | — |
| `TC-INT-003` | Режим `valueMode="object"`, валидация `D1Form` и императивный `expose.locate()` | ✅ | Секция `3`: очистка сбросила `Object address` в `undefined`, ввод `Bach Dang` и выбор записали новый объект. Секция `4`: пустая `D1Form` заблокирована (`Form invalid (blocked)`). Секция `5`: кнопка `locate()` корректно вызвала `expose.locate()` (`Locate returned undefined` без ошибок в headless-среде). | — |

### BND — Граничные случаи

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Восстановление после ошибки `denied` и пустой поиск («Nothing found») | ✅ | Сразу после `denied` ввод `NoSuchStreet999` показал `"Nothing found"`; очистка и ввод `Tverskaya` выбрали `Tverskaya Street, Tverskoy, Moscow, Russia` (`55.7616, 37.6095`). | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Адаптивное отображение на `375x812` | ✅ | `html/body=360px`, `main=336px`, поле `336x48px`, кнопка геолокации `32x32px` (`x=268.8`), `htmlBoxAfterWheel.x=0` (горизонтального переполнения нет). | — |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Доступные имена кнопки геолокации, поля адреса и размер целевой области | ✅ | Кнопка геолокации: `<button type="button" aria-label="My location">`, размер `32x32px` (`>= 24x24px`). Поле адреса: `role="combobox"`, `aria-expanded` синхронизирован (`false` без `aria-controls` / `true` с `aria-controls="window--ui-10041"`). | — |

### LOG — Консоль и SSR-гидрация

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Чистая консоль, отсутствие hydration warnings и `pageerror` | ✅ | `0` Vue hydration warnings, `0` `pageerror`, `0` неожиданных `console.error` (3 ожидаемые записи `ErrorCenter: addressGeolocation` только в намеренном тесте `denied`). | — |

---

## 3. Инженерный и UX-аудит

- **Слот `trailing` и кнопка геолокации**: Плавное сосуществование с кнопкой очистки (`Cancel`) и пользовательским слотом `#trailing` (проверено в секциях `1` и `5`), без обрезаний и перекрытий на `1440px` и `375px`.
- **Мелкое наблюдение по демо-стенду (не дефект компонента)**: В секции `5` карточка `<D1Block class="d1-dark">` рендерит тёмные токены текста поверх прозрачного `D1Block` (без тёмного фона `D1Surface`), из-за чего подпись `Dark Address` имеет низкий контраст на светлом фоне страницы; сам компонент `D1InputAddress` корректно наследует `.d1-dark`.

---

## 4. Журнал дефектов и регрессий

Активных дефектов и открытых регрессий нет (**0**).
