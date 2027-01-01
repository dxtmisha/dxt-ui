# Отчёт визуального и функционального тестирования: NotificationList (`D1NotificationList`)

## 1. Краткое резюме

- **Вывод:** открытых дефектов `P0`–`P3` нет. Найдено и исправлено: 0 `P0`, 1 `P1`, 2 `P2`, 0 `P3`.
- **Ревизия:** `6966eb859` + незакоммиченные изменения
- **Дата:** 2027-01-01, +07:00
- **URL:** `http://localhost:5210/component-notification-list` (временный сервер демо)
- **Окружение:** Chrome 158 headless (Puppeteer), axe-core; iOS Simulator `iPhone 17` (Safari) — только ChatList и NotificationItem
- **Ширины:** `1280`, `768`, `375`, `320`
- **Не проверено:** Firefox, desktop Safari, скринридеры, zoom 200%, forced-colors, клавиатура в iOS
- **Итог:** ✅ 14 из 14

## 2. Базовая матрица

### VIS

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-VIS-01` | Скрытый статус не выходит из строки | ✅ | - |
| `TC-VIS-001` | Все демо-кейсы на 1280, светлая тема | ✅ | [1280](./screenshots/NotificationList-light-1280.png) |
| `TC-VIS-002` | Тёмная тема (axe `color-contrast`) | ✅ | [dark](./screenshots/NotificationList-dark-1280.png) |

### INT

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-INT-01` | Клик выбирает уведомление | ✅ | - |
| `TC-INT-02` | Крестик убирает одну строку | ✅ | - |
| `TC-INT-03` | «Прочитать всё» скрывает свою кнопку | ✅ | - |
| `TC-INT-04` | `autoHide` оставляет только строки без крестика | ✅ | - |

### BND

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-BND-100` | Длинные, многоязычные и пустые значения из демо | ✅ | - |

### RSP

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-RSP-001` | Ширины 768, 375 и 320 без горизонтальной прокрутки | ✅ | [768](./screenshots/NotificationList-light-768.png), [375](./screenshots/NotificationList-light-375.png), [320](./screenshots/NotificationList-light-320.png) |

### A11Y

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-A11Y-01` | Фокус переходит на следующий крестик | ✅ | [фокус](./screenshots/NotificationList-focus.png) |
| `TC-A11Y-02` | После «прочитать всё» фокус в списке | ✅ | - |
| `TC-A11Y-03` | После последнего крестика фокус не на `body` | ✅ | - |
| `TC-A11Y-100` | axe WCAG 2.0–2.2 A/AA на странице (кроме `document-title` всего демо) | ✅ | - |

### LOG

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-LOG-00` | Нет ошибок и предупреждений консоли | ✅ | - |

## 3. Найденные и исправленные дефекты

### P1 — Строки с роутерным `to` не отправляли `select` — исправлено

- **Где:** [NotificationList.ts:144](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L144)
- **Было:** Тот же дефект: слушался только `onClick`.
- **Стало:** Добавлен `onClickTo`.
- **Проверка:** `NotificationList.test.ts`: «emits select for a row that opens a router address».

```diff
       onClick: () => this.emits?.('select', item.id, item),
+      onClickTo: () => this.emits?.('select', item.id, item),
```

### P2 — Скрытое через `autoHide` уведомление не показывалось после возврата в `list` (например, «Отменить») — исправлено

- **Где:** [NotificationList.ts:193](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L193)
- **Было:** Идентификаторы скрытых строк копились навсегда.
- **Стало:** Идентификаторы, покинувшие `list`, забываются.
- **Проверка:** `NotificationList.test.ts`: «shows a dismissed row again…».

```diff
+    watch(() => this.props.list?.map(item => item.id), this.onListChange)
```

### P2 — После крестика или «прочитать всё» фокус клавиатуры падал на `body` — исправлено

- **Где:** [ListFocusInclude.ts:9](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/classes/ListFocusInclude.ts#L9), [NotificationList.ts:170](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationList/NotificationList.ts#L170)
- **Было:** Элемент с фокусом удалялся из DOM, а фокус никуда не переносился (WCAG 2.4.3).
- **Стало:** Фокус переходит на крестик соседней строки; после «прочитать всё» — на первую строку; если строк с кнопками нет — на список или пустое состояние.
- **Проверка:** `NotificationList.test.ts`, `ListFocusInclude.test.ts`, TC-A11Y в браузере.

```diff
+    const restore = this.focus.capture(true)
     this.emits?.('remove', item.id, item)
+    restore()
```
