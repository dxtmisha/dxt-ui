# Отчёт о визуальном и функциональном тестировании: `ListGroup` (`D1ListGroup`)

## 1. Итоговая сводка

- **Целевой компонент:** `D1ListGroup` (`@dxtmisha/d1/D1ListGroup`), конструктор [`@dxtmisha/constructor/ListGroup`](../../../src/constructors/ListGroup)
- **URL тестирования:** `http://localhost:3000/component-list-group` (`packages/demo/src/pages/components/DemoListGroupPage.vue`)
- **Дата и время запуска:** 2026-12-25 00:18 (+07:00)
- **Среда:** macOS, встроенный Chromium-браузер, вьюпорты `1440x900`, `768x1024`, `375x812`, `320x568`
- **Покрытие:** **13 / 13** запланированных сценариев выполнены (**13 ✅ / 0 ⚠️ / 0 ❌**)
- **Вердикт:** **PASS** — после добавления пропущенного `disabled` на `D1ListGroup` в демо-стенде (`DemoListGroupPage.vue#L201`) все сценарии пройдены без ошибок.
- **Примечание по среде:** Проверка в iOS Simulator не выполнялась.

---

## 2. Матрица результатов

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Начальный рендер страницы и всех секций | ✅ | Все 10 `.d1-group` (17 `.d1-listGroup`) отрисованы на `1440x900` без наложений и обрезаний. | ![TC-VIS-001](./screenshots/TC-VIS-001-desktop-1440x900.png) |
| `TC-VIS-002` | Разделители (`divider` и соседство с `ListItem`) | ✅ | `Second Group` (`45px`, `data-divider="divider"`) и `Group After ListItem` (`45px`) отображают `border-top`; `First`/`Third` (`44px`) — без рамки. | ![TC-VIS-002](./screenshots/TC-VIS-002-dividers.png) |

### INT — Функциональное поведение и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Раскрытие/сворачивание по клику и `open` | ✅ | Клик и кнопки `Set open=true/false`, `Toggle` синхронно меняли `data-open="open"|"close"` и видимость элементов списка. | ![TC-INT-001](./screenshots/TC-INT-001-expanded-nested.png) |
| `TC-INT-002` | Вложенные группы (`Nested Groups`) | ✅ | `Nested Child Group` раскрылся (`Nested Leaf A/B` видимы), родительская группа осталась `open`. | — |
| `TC-INT-003` | Блокировка кликов при `disabled` | ✅ | После добавления `disabled` на `D1ListGroup` (`aria-disabled="true"`), клики по заголовку не раскрывают группу (`data-open="close"`, `Blocked Trigger Clicks: 0`). | ![TC-INT-003](./screenshots/TC-INT-003-disabled.png) |
| `TC-INT-004` | Метод `expose` (`getOpen()`) | ✅ | `Check getOpen()` вернул `false` до клика и `true` после раскрытия группы. | — |
| `TC-INT-005` | Жизненный цикл и `v-if` (`Toggle Mount`) | ✅ | `Toggle Mount` размонтировал (`1→0`) и повторно смонтировал (`0→1`) группу. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустой слот, `0`, Unicode, XSS и узкий `240px` | ✅ | `0` отображается, `<img src=x onerror=alert(1)>` экранирован (`0` `<img>`), длинный заголовок переносится в `240px` с `0` переполнений. | ![TC-BND-001](./screenshots/TC-BND-001-boundary-lifecycle.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Desktop `1440x900` | ✅ | `bodyWidth=1440`, `mainWidth=1280`, `groupOverflows=0`, `lgOverflows=0`. | — |
| `TC-RSP-002` | Tablet `768x1024` | ✅ | `bodyWidth=768`, `mainWidth=736`, `groupOverflows=0`, `lgOverflows=0`. | — |
| `TC-RSP-003` | Mobile `375x812` и `320x568` | ✅ | `375x812` (`mainWidth=351`), `320x568` (`mainWidth=296`), `groupOverflows=0`, `lgOverflows=0`. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-375x812.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `role="group"`, `aria-label`, `Enter`/`Space` | ✅ | Все `17/17` имеют `role="group"`, `aria-label="Workspace navigation group"` присутствует, `Enter`/`Space` переключают `aria-expanded` (`false ↔ true`). | — |

### LOG — Консоль и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Отсутствие ошибок консоли и сетевых сбоев | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50/50` сетевых запросов успешны (`200 OK`). | — |

---

## 3. Инженерный и UX-аудит

- В демо-стенде [DemoListGroupPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoListGroupPage.vue#L201) был пропущен `disabled` на `<D1ListGroup>` в секции `Blocked & Disabled Trigger`; после исправления блокировка через `MotionTransform` (`clickOpen: !this.props.disabled`) сработала корректно.

---

## 4. Журнал активных ошибок и регрессий

Активных ошибок не выявлено.
