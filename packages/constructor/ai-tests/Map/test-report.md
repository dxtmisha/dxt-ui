# Отчёт визуального и функционального тестирования: `D1Map` (`Map`, `MapControls`, `MapControl*`, `MapMarker`, `MapOverlay`)

## 1. Executive Summary

- **Целевой компонент**: `D1Map` и составные компоненты (`D1MapControls`, `D1MapControlZoom`, `D1MapControlGeolocation`, `D1MapControlMapType`, `D1MapControlScale`, `D1MapControlSearch`, `D1MapMarker`, `D1MapOverlay`)
- **Исходный код**: `packages/constructor/src/constructors/Map/` (+ `MapControls`, `MapControl*`, `MapMarker`, `MapOverlay`), `packages/d1/src/components/Ui/Map/`
- **Демо-стенд**: `http://localhost:3000/component-map` (`packages/demo/src/pages/components/DemoMapPage.vue`)
- **Ревизия репозитория**: `a7ba0c405` + локальные исправления по итогам полного регрессионного код-ревью и визуальной проверки
- **Дата и время запуска**: `2026-12-30 23:30–23:43 +07:00`
- **Окружение**: macOS, встроенный Chromium (Blink), Desktop `1440x900` и Mobile `375x812` (эмуляция viewport), светлая тема + проверка секции `.d1-dark`, локаль `en-US` / `ru-RU`
- **Режимы данных**: локальные мок-фикстуры (`createDemoMapView`, `createDemoPlacesService`), живой OpenStreetMap (Leaflet + Nominatim), живой Yandex Maps v3 + Geosuggest (ключи из локального `.env.local`, не логировались и не раскрывались)
- **Покрытие**: **8 / 8** запланированных кейсов пройдено (**✅ 8 Passed, ❌ 0 Failed, ⚠️ 0 Warning, ⏭️ 0 Skipped** в Chromium после исправления и перепроверки `TC-RSP-001`)
- **Ограничения среды**:
  - Кросс-браузерная матрица (Firefox / WebKit / нативный Safari) не запускалась; выполнены полные проверки в Chromium.
  - **iOS Simulator**: проверка в iOS Simulator не выполнялась (`xcrun simctl` отсутствует в окружении).

---

## 2. Базовая матрица тестирования

### VIS — Визуальный рендеринг и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг карты, тайлов, маркеров, оверлеев и горизонтальной группы первичных контролов (`1440x900`) | ✅ | Секции `0.2` (OpenStreetMap) и `1` отрисованы без дефектов. `.d1-mapControls__item` (`178x42px`) выстроен в один горизонтальный ряд (`y=1125.49`: `Zoom in`, `Zoom out`, `My location`, `Map type`, каждая `32x32px`), зазор до поиска `390.33px`. | `![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-VIS-002` | Модульная композиция через слоты, Aspect Ratios, токены и состояния (`empty`, `loading`, `error`, `disabled`, `D1Skeleton`) | ✅ | Все карточки секций `2`–`5` отрисованы чисто. В `disabled`-карте действует `.d1-map--disabled, .d1-map--disabled * { pointer-events: none }`, клики по контролам заблокированы (`z=12` неизменен). | — |

### INT — Функциональное поведение и состояния взаимодействия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Живой поиск мест с пробелами, выравнивание меню, выбор, `flyTo` и очистка (OpenStreetMap и Yandex Maps v3) | ✅ | **OSM**: ввод `Ho Chi Minh` с пробелами работает, меню выровнено по левой границе инпута (`x=13`, `256px`), выбор переместил карту к `10.7737, 106.7166` (`z=16`, `Last search: Ho Chi Minh City, Vietnam`), очистка сбросила ввод. **Yandex**: `status: mounted`, `Error: none`, ввод `Москва Арбат` вернул 10 подсказок Geosuggest, выбор обновил `Last search: Москва, улица Арбат`. | `![TC-INT-001](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-INT-002` | Интерактивное управление картой, контролами, маркерами и слоями (секции `1` и `2`) | ✅ | Секция `1`: `zoomIn()` (`z=14`), `zoomOut()` (`z=13`), `Satellite` (`mapTypeChange`), `+ Add Pin` (`pins=3`), `- Remove Pin` (`pins=2`), `Events` логирует все события. Секция `2`: `Composed state` обновился до `zoom=14 \| layer=satellite`. | — |
| `TC-INT-003` | Восстановление после ошибки (`error` + `Retry` / `Fix Provider & Reload`) | ✅ | Карточка ошибки рендерит сообщение и кнопку `Retry`; после `Fix Provider & Reload` карта восстановилась в `RecoveredMap · roadmap · z=12`, алерт ошибки скрыт (`alertStillVisible=false`). | — |

### BND — Граничные случаи и отказоустойчивость

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Поиск несуществующего места («Nothing found») и повторный поиск | ✅ | Ввод `ZzzNotExistingPlace999` отобразил пункт `"Nothing found"` в выпадающем списке; после очистки и ввода `Hanoi` выбран результат `Hanoi, Vietnam` (`21.0285, 105.8542`, `z=16`). | — |

### RSP — Адаптивность и мобильный viewport

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Отображение карты, поиска и контролов на `375x812` (перепроверено после фикса `MapControls/style.scss`) | ✅ | Горизонтального переполнения нет (`html/body=360px`, `main=336px`, `htmlBoxAfterWheel.x=0`). В секциях `0.2` и `1` `searchBox` (`x=21..208.5`, `187.5x32`) и `Zoom in` (`x=266..298`, `32x32`) разделены чистым зазором **`57.5px`** (`My location` и `Map type` вертикально выстроены ниже по правому краю). На `1440x900` сохранён один горизонтальный ряд. | `![TC-RSP-001](./screenshots/TC-RSP-001-chromium-375x812.png)` |

### A11Y — Доступность и клавиатурная навигация

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | Семантика, ARIA-атрибуты, размеры целей и закрытие по `Escape` | ✅ | Карта: `role="region"`, `aria-label="Map"`, `aria-busy="false"`. Шкала: `role="status"`, `aria-live="polite"`, `aria-label="Map scale"` (`200 m`). Поиск: `role="combobox"`, `aria-label="Search on map"`. Все 6 кнопок контролов `32x32px` (`>= 24x24px`). `Escape` закрывает меню (`aria-expanded: true -> false`), сохраняя текст. | — |

### LOG — Консоль, runtime-ошибки и SSR-гидрация

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Отсутствие необработанных ошибок консоли, hydration mismatch и `pageerror` | ✅ | `0` Vue hydration warnings, `0` `pageerror`, `0` неожиданных `console.error` (единственные 3 записи — ожидаемые логи `ErrorCenter` из намеренного демо-сценария ошибки инициализации в секции `5`). | — |

---

## 3. Инженерный и UX-аудит

- **Визуальная целостность и выравнивание**: Горизонтальная группировка первичных кнопок (`Zoom` + `Geolocation` + `MapType`) на desktop и адаптивный вертикальный стек на `< 640px` обеспечивают предсказуемую эргономику на всех ширинах от `320px` до `1440px+`. Выпадающий список `MapControlSearch` выровнен ровно под полем ввода без смещения.
- **Слои `pointer-events`**: Фикс нулевой специфичности `@at-root :where(#{&}) > *` в `packages/constructor/src/constructors/Map/style.scss` подтверждён в браузере — состояние `disabled` корректно блокирует все вложенные контролы.
- **Живые провайдеры**: Подтверждена стабильная работа без ключей (OpenStreetMap + Nominatim) и с ключами (Yandex Maps v3 + Geosuggest).

---

## 4. Журнал дефектов и регрессий

### [RESOLVED] `TC-RSP-001` — Перекрытие `topStart` поиска с `topEnd` кнопкой `Zoom in` на мобильном экране `375x812`
- **Приоритет / Серьёзность**: P1 (Визуальное перекрытие кликабельного элемента)
- **Дата обнаружения**: `2026-12-30` (первый прогон Chromium `375x812`)
- **Причина**: В `packages/constructor/src/constructors/MapControls/style.scss` блок `&__item` всегда имел `flex-direction: row` (`width: 178px`), поэтому на карте шириной `336px` в паре с `MapControlSearch` (`50dvw = 187.5px`) происходило перекрытие на `34.5px`.
- **Исправление**: Добавлен `@include ui.mediaMaxWidth('sm') { flex-direction: column; align-items: inherit; }` в `packages/constructor/src/constructors/MapControls/style.scss`, пересобраны `packages/constructor` и `packages/d1`.
- **Статус перепроверки**: **✅ Исправлено и подтверждено (`2026-12-30`)** — зазор на `375x812` составляет `57.5px` (0 перекрытий), на `1440x900` сохранён горизонтальный ряд.
