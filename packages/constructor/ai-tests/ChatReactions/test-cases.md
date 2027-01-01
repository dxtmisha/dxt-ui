# Спецификация тестов: ChatReactions (`D1ChatReactions`)

- **Конструктор:** `packages/constructor/src/constructors/ChatReactions`
- **Демо-страница:** `/component-chat-reactions` (`packages/demo/src/pages/components/DemoChatReactionsPage.vue`)
- **Приоритеты:** `P0` критический, `P1` высокий, `P2` средний, `P3` низкий.

---

## VIS — Визуальный рендеринг

### [TC-VIS-001] Все демо-кейсы на 1280, светлая тема
- **Priority:** P1
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** Все демо-кейсы на 1280, светлая тема.

### [TC-VIS-002] Тёмная тема (axe `color-contrast`)
- **Priority:** P2
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** Тёмная тема (axe `color-contrast`).

---

## INT — Взаимодействие

### [TC-INT-01] Клик нажимает реакцию и увеличивает счётчик
- **Priority:** P0
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** Клик нажимает реакцию и увеличивает счётчик.

---

## BND — Граничные значения

### [TC-BND-01] Отключённые реакции не нажимаются
- **Priority:** P2
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** Отключённые реакции не нажимаются.

### [TC-BND-100] Длинные, многоязычные и пустые значения из демо
- **Priority:** P2
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** Длинные, многоязычные и пустые значения из демо.

---

## RSP — Адаптивность

### [TC-RSP-001] Ширины 768, 375 и 320 без горизонтальной прокрутки
- **Priority:** P1
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** Ширины 768, 375 и 320 без горизонтальной прокрутки.

---

## A11Y — Доступность

### [TC-A11Y-01] Реакции — фокусируемые кнопки с `aria-pressed`
- **Priority:** P1
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** Реакции — фокусируемые кнопки с `aria-pressed`.

### [TC-A11Y-02] `Space` отжимает реакцию
- **Priority:** P1
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** `Space` отжимает реакцию.

### [TC-A11Y-03] `Enter` нажимает снова
- **Priority:** P1
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** `Enter` нажимает снова.

### [TC-A11Y-04] Кнопка добавления имеет имя
- **Priority:** P2
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** Кнопка добавления имеет имя.

### [TC-A11Y-100] axe WCAG 2.0–2.2 A/AA на странице
- **Priority:** P1
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** axe WCAG 2.0–2.2 A/AA на странице.

---

## LOG — Консоль и логика

### [TC-LOG-00] Нет ошибок и предупреждений консоли
- **Priority:** P2
- **Steps:** Открыть `/component-chat-reactions` и выполнить сценарий из названия.
- **Expected:** Нет ошибок и предупреждений консоли.
