# Спецификация тестов: NotificationList (`D1NotificationList`)

- **Конструктор:** `packages/constructor/src/constructors/NotificationList`
- **Демо-страница:** `/component-notification-list` (`packages/demo/src/pages/components/DemoNotificationListPage.vue`)
- **Приоритеты:** `P0` критический, `P1` высокий, `P2` средний, `P3` низкий.

---

## VIS — Визуальный рендеринг

### [TC-VIS-01] Скрытый статус не выходит из строки
- **Priority:** P3
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** Скрытый статус не выходит из строки.

### [TC-VIS-001] Все демо-кейсы на 1280, светлая тема
- **Priority:** P1
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** Все демо-кейсы на 1280, светлая тема.

### [TC-VIS-002] Тёмная тема (axe `color-contrast`)
- **Priority:** P2
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** Тёмная тема (axe `color-contrast`).

---

## INT — Взаимодействие

### [TC-INT-01] Клик выбирает уведомление
- **Priority:** P0
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** Клик выбирает уведомление.

### [TC-INT-02] Крестик убирает одну строку
- **Priority:** P0
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** Крестик убирает одну строку.

### [TC-INT-03] «Прочитать всё» скрывает свою кнопку
- **Priority:** P1
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** «Прочитать всё» скрывает свою кнопку.

### [TC-INT-04] `autoHide` оставляет только строки без крестика
- **Priority:** P1
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** `autoHide` оставляет только строки без крестика.

---

## BND — Граничные значения

### [TC-BND-100] Длинные, многоязычные и пустые значения из демо
- **Priority:** P2
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** Длинные, многоязычные и пустые значения из демо.

---

## RSP — Адаптивность

### [TC-RSP-001] Ширины 768, 375 и 320 без горизонтальной прокрутки
- **Priority:** P1
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** Ширины 768, 375 и 320 без горизонтальной прокрутки.

---

## A11Y — Доступность

### [TC-A11Y-01] Фокус переходит на следующий крестик
- **Priority:** P2
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** Фокус переходит на следующий крестик.

### [TC-A11Y-02] После «прочитать всё» фокус в списке
- **Priority:** P2
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** После «прочитать всё» фокус в списке.

### [TC-A11Y-03] После последнего крестика фокус не на `body`
- **Priority:** P2
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** После последнего крестика фокус не на `body`.

### [TC-A11Y-100] axe WCAG 2.0–2.2 A/AA на странице
- **Priority:** P1
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** axe WCAG 2.0–2.2 A/AA на странице.

---

## LOG — Консоль и логика

### [TC-LOG-00] Нет ошибок и предупреждений консоли
- **Priority:** P2
- **Steps:** Открыть `/component-notification-list` и выполнить сценарий из названия.
- **Expected:** Нет ошибок и предупреждений консоли.
