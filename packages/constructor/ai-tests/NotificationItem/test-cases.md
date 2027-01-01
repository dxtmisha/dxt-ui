# Спецификация тестов: NotificationItem (`D1NotificationItem`)

- **Конструктор:** `packages/constructor/src/constructors/NotificationItem`
- **Демо-страница:** `/component-notification-item` (`packages/demo/src/pages/components/DemoNotificationItemPage.vue`)
- **Приоритеты:** `P0` критический, `P1` высокий, `P2` средний, `P3` низкий.

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Все демо-кейсы на 1280, светлая тема
- **Priority:** P1
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Все демо-кейсы на 1280, светлая тема.

### [TC-VIS-002] Тёмная тема (axe `color-contrast`)
- **Priority:** P2
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Тёмная тема (axe `color-contrast`).

---

## INT — Взаимодействие

### [TC-INT-01] `autoHide` убирает уведомление
- **Priority:** P1
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** `autoHide` убирает уведомление.

### [TC-INT-02] Его можно показать снова
- **Priority:** P2
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Его можно показать снова.

### [TC-INT-03] Клик по отступу строки нажимает строку
- **Priority:** P3
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Клик по отступу строки нажимает строку.

### [TC-INT-04] Крестик не нажимает строку
- **Priority:** P0
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Крестик не нажимает строку.

### [TC-INT-05] Кнопки строки лежат выше растянутой области
- **Priority:** P0
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Кнопки строки лежат выше растянутой области.

---

## BND — Граничные значения

### [TC-BND-100] Длинные, многоязычные и пустые значения из демо
- **Priority:** P2
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Длинные, многоязычные и пустые значения из демо.

---

## RSP — Адаптивность

### [TC-RSP-001] Ширины 768, 375 и 320 без горизонтальной прокрутки
- **Priority:** P1
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Ширины 768, 375 и 320 без горизонтальной прокрутки.

---

## A11Y — Доступность

### [TC-A11Y-01] Непрочитанное жирнее прочитанного
- **Priority:** P3
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Непрочитанное жирнее прочитанного.

### [TC-A11Y-100] axe WCAG 2.0–2.2 A/AA на странице
- **Priority:** P1
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** axe WCAG 2.0–2.2 A/AA на странице.

---

## LOG — Консоль и логика

### [TC-LOG-00] Нет ошибок и предупреждений консоли
- **Priority:** P2
- **Steps:** Открыть `/component-notification-item` и выполнить сценарий из названия.
- **Expected:** Нет ошибок и предупреждений консоли.
