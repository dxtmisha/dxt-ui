# Спецификация тестов: ChatDivider (`D1ChatDivider`)

- **Конструктор:** `packages/constructor/src/constructors/ChatDivider`
- **Демо-страница:** `/component-chat-divider` (`packages/demo/src/pages/components/DemoChatDividerPage.vue`)
- **Приоритеты:** `P0` критический, `P1` высокий, `P2` средний, `P3` низкий.

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Все демо-кейсы на 1280, светлая тема
- **Priority:** P1
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Все демо-кейсы на 1280, светлая тема.

### [TC-VIS-002] Тёмная тема (axe `color-contrast`)
- **Priority:** P2
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Тёмная тема (axe `color-contrast`).

---

## INT — Взаимодействие

### [TC-INT-01] Смена `type` меняет вид
- **Priority:** P2
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Смена `type` меняет вид.

---

## BND — Граничные значения

### [TC-BND-100] Длинные, многоязычные и пустые значения из демо
- **Priority:** P2
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Длинные, многоязычные и пустые значения из демо.

---

## RSP — Адаптивность

### [TC-RSP-001] Ширины 768, 375 и 320 без горизонтальной прокрутки
- **Priority:** P1
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Ширины 768, 375 и 320 без горизонтальной прокрутки.

---

## A11Y — Доступность

### [TC-A11Y-01] Разделитель с датой — именованный `separator`
- **Priority:** P1
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Разделитель с датой — именованный `separator`.

### [TC-A11Y-02] Слот без `label` не спрятан в `separator`
- **Priority:** P2
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Слот без `label` не спрятан в `separator`.

### [TC-A11Y-03] Текст слота есть в дереве доступности
- **Priority:** P2
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Текст слота есть в дереве доступности.

### [TC-A11Y-100] axe WCAG 2.0–2.2 A/AA на странице
- **Priority:** P1
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** axe WCAG 2.0–2.2 A/AA на странице.

---

## LOG — Консоль и логика

### [TC-LOG-01] Явный `label` сохраняется при смене `type`
- **Priority:** P3
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Явный `label` сохраняется при смене `type`.

### [TC-LOG-00] Нет ошибок и предупреждений консоли
- **Priority:** P2
- **Steps:** Открыть `/component-chat-divider` и выполнить сценарий из названия.
- **Expected:** Нет ошибок и предупреждений консоли.
