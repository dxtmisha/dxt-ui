# Отчёт о визуальном и функциональном тестировании: `CalendarBoardViews` (`D1CalendarBoardViews`)

## 1. Итоговая сводка (Executive Summary)

- **Целевой компонент**: `D1CalendarBoardViews` ([D1CalendarBoardViews.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CalendarBoardViews/D1CalendarBoardViews.vue))
- **Конструктор**: `CalendarBoardViews` ([CalendarBoardViews.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CalendarBoardViews/CalendarBoardViews.ts))
- **Демо-страница**: `http://127.0.0.1:5175/component-calendar-board-views` ([DemoCalendarBoardViewsPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCalendarBoardViewsPage.vue))
- **Спецификация тест-кейсов**: [test-cases.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/CalendarBoardViews/test-cases.md)
- **Дата прогона**: `2026-12-28 16:49 +07:00`
- **Среда**: macOS, встроенный браузер (Chromium / Blink), viewport `1440×900` и мобильный `375×812`.
- **Покрытие**: **11 / 11** запланированных сценариев в Chromium выполнены (**11 ✅ Passed**, **0 ❌ Failed**, **0 ⚠️ Warning**, **0 ⏭️ Skipped**).
- **Ограничения матрицы**: Кроссбраузерная проверка в **Firefox (Gecko)**, **WebKit** и **iOS Simulator** не выполнялась в данном прогоне (инструменты не запускались).
- **Итог**: Все визуальные, интерактивные, граничные, адаптивные и A11Y-проверки в Chromium пройдены без дефектов. Исправление режима `readonly` подтверждено в реальном браузере (визуальный индикатор `SegmentControl` не рассинхронизируется при попытке клика).

---

## 2. Матрица результатов (Baseline Matrix)

### VIS — Визуальное отображение и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-VIS-001` | Базовый рендеринг на десктопе `1440×900` | ✅ | Секции `Default Example` (`232.34×40px`), `Interactive Controls & Filtering` (`232.34×40px`) и `Presets` отрендерены чисто без обрезаний и наложений; 4 вкладки (`Day`, `Week`, `Month`, `Year`), активна `Month` (`aria-selected="true"`). | `![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png)` |
| `TC-VIS-002` | Пресеты (`Workweek`, `Overview`, `Single Visible`, `Custom Labels`) | ✅ | `Workweek` (`113.09×40px`, 2 вкладки, активна `Week`), `Overview` (`123.24×40px`, 2 вкладки, активна `Month`), `Single Visible` (`69.15×40px`, 1 вкладка `Month`), `Custom Labels` (`195.94×40px`, `1D`/`7D`/`30D`/`12M`, активна `1D`). | `![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900.png)` |

### INT — Функциональное поведение и состояния взаимодействия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-INT-001` | Клики по вкладкам, `v-model`, `select`, `change` | ✅ | Клик `Week` → `Active View: week`, `Last select: week`, `Last change: week`; клик `Day` → `day` (синхронизировано с `Default Example`); повторный клик `Day` без сбоев. | — |
| `TC-INT-002` | Фильтрация флагами `showDay`/`showWeek`/`showMonth`/`showYear` | ✅ | Отключение `Day` и `Year` сократило список до `Week`, `Month` (`Visible views: week, month`); визуальный выбор компонента выполнил fallback с `Day` на `Week` (`aria-selected="true"`), не мутируя принудительно родительский `v-model` (`day`), благодаря чему обратное включение `Day` восстановило исходный выбор `Day`. | — |
| `TC-INT-003` | Программное управление `expose.setValue(...)` | ✅ | `Expose: Year` → `Active View/Last select/Last change: year`; `Expose: Month` → `month`; оба переключателя синхронизированы. | — |
| `TC-INT-004` | Состояния `disabled` и `readonly` без рассинхронизации | ✅ | В `disabled` и `readonly` клики по `Day` заблокированы; `Active View` остался `month`, `aria-disabled="true"`, `aria-readonly` отсутствует, классы `--disabled` / `--readonly` применены корректно, активная вкладка (`aria-selected="true"`) внутри `SegmentControl` осталась `Month`. | — |

### BND — Граничные случаи

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-BND-001` | Автоскрытие `hideSingle` (1 и 0 видимых видов) | ✅ | При 1 виде (`Month`) и `hideSingle = true` элемент отсутствует в DOM (`0`); при `hideSingle = false` появляется с 1 вкладкой `Month`; при 0 видах скрывается даже при `hideSingle = false`; после восстановления всех 4 видов возвращается полностью. | — |
| `TC-BND-002` | RTL-направление (`dir="rtl"`) | ✅ | Контейнер получил `dir="rtl"`, вкладки выстроились справа налево (`Day` x=1101.41 → `Year` x=922.66, ширина `232.34×40px`) без наложений; клик по `Year` обновил `Active View: year`. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-RSP-001` | Мобильный viewport `375×812` | ✅ | Ширина `html`/`body` = `360px` (без горизонтального переполнения), `main` = `336px`, переключатель `232.34px` (`x=25..257.34 <= 375px`), текст не обрезан; клик `Month` отработал корректно. | — |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-A11Y-001` | WAI-ARIA и клавиатурная навигация | ✅ | Все 6 корневых `.d1-calendarBoardViews` имеют `role="group"`, `aria-label="Calendar"`, без невалидного `aria-readonly`, и дочерний `role="tablist"`. Навигация `ArrowRight`+`Enter` (`week`), `ArrowRight`+`Space` (`month`), `ArrowLeft` (`aria-activedescendant` переключился на `week`) + `Enter` (`week`) работает полностью. | — |

### LOG — Консоль, сеть и стабильность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| :--- | :--- | :---: | :--- | :--- |
| `TC-LOG-001` | Консоль и сетевые запросы | ✅ | `50` сетевых запросов, `0` ошибок (`status >= 400`), `0` ошибок консоли в браузерном прогоне. | — |

---

## 3. Инженерный и UX-аудит

- **Визуальная целостность**: Компонент на базе `D1SegmentControl` (`size: 'sm'`) сохраняет компактную высоту `40px`, ровные отступы и чёткое выделение активного сегмента во всех пресетах, RTL и на мобильной ширине `375px`.
- **Поведение `readonly`**: После переноса `readonly` в элементы `options` и удаления невалидного `aria-readonly` с `role="group"` режим «только для чтения» работает консистентно — не допускает ни изменения модели, ни ложного сдвига визуального индикатора `SegmentControl`.
- **Доступность**: Корректная модель `role="group"` + `role="tablist"` с `aria-activedescendant`, `ArrowLeft`/`ArrowRight` и активацией по `Enter`/`Space`.
- **Наблюдение по демо-стенду**: На странице `DemoCalendarBoardViewsPage.vue` `Default Example` и `Interactive Controls & Filtering` делят один `activeView`; при скрытии текущего активного режима через `showDay = false` компонент выполняет чистый визуальный fallback на первый доступный режим без побочной мутации внешнего `v-model`, что соответствует стандартной контролируемой модели Vue.

---

## 4. Журнал активных дефектов и регрессий

Активных дефектов и регрессий не обнаружено.
