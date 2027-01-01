# Спецификация тестов: ChatListItem (`D1ChatListItem`)

- **Конструктор:** `packages/constructor/src/constructors/ChatListItem`
- **Демо-страница:** `/component-chat-list-item` (`packages/demo/src/pages/components/DemoChatListItemPage.vue`)
- **Приоритеты:** `P0` критический, `P1` высокий, `P2` средний, `P3` низкий.

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Все демо-кейсы на 1280, светлая тема
- **Priority:** P1
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Все демо-кейсы на 1280, светлая тема.

### [TC-VIS-002] Тёмная тема (axe `color-contrast`)
- **Priority:** P2
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Тёмная тема (axe `color-contrast`).

---

## INT — Взаимодействие

### [TC-INT-01] Клик считается один раз
- **Priority:** P1
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Клик считается один раз.

---

## BND — Граничные значения

### [TC-BND-01] Отключённая строка — `button disabled`
- **Priority:** P2
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Отключённая строка — `button disabled`.

### [TC-BND-100] Длинные, многоязычные и пустые значения из демо
- **Priority:** P2
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Длинные, многоязычные и пустые значения из демо.

---

## RSP — Адаптивность

### [TC-RSP-001] Ширины 768, 375 и 320 без горизонтальной прокрутки
- **Priority:** P1
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Ширины 768, 375 и 320 без горизонтальной прокрутки.

---

## A11Y — Доступность

### [TC-A11Y-01] Внутри декоративного аватара нет фокусируемых элементов
- **Priority:** P1
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Внутри декоративного аватара нет фокусируемых элементов.

### [TC-A11Y-02] Выбранная строка имеет `aria-current`
- **Priority:** P2
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Выбранная строка имеет `aria-current`.

### [TC-A11Y-03] Строка-ссылка — `a` с адресом
- **Priority:** P2
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Строка-ссылка — `a` с адресом.

### [TC-A11Y-100] axe WCAG 2.0–2.2 A/AA на странице
- **Priority:** P1
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** axe WCAG 2.0–2.2 A/AA на странице.

---

## LOG — Консоль и логика

### [TC-LOG-00] Нет ошибок и предупреждений консоли
- **Priority:** P2
- **Steps:** Открыть `/component-chat-list-item` и выполнить сценарий из названия.
- **Expected:** Нет ошибок и предупреждений консоли.
