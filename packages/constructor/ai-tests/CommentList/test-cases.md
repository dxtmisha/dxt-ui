# Спецификация тестов: CommentList (`D1CommentList`)

- **Конструктор:** `packages/constructor/src/constructors/CommentList`
- **Демо-страница:** `/component-comment-list` (`packages/demo/src/pages/components/DemoCommentListPage.vue`)
- **Приоритеты:** `P0` критический, `P1` высокий, `P2` средний, `P3` низкий.

---

## VIS — Визуальный рендеринг

### [TC-VIS-01] Пустой блок ответов не занимает места
- **Priority:** P3
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** Пустой блок ответов не занимает места.

### [TC-VIS-02] Нет пустых блоков после открытия формы
- **Priority:** P3
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** Нет пустых блоков после открытия формы.

### [TC-VIS-001] Все демо-кейсы на 1280, светлая тема
- **Priority:** P1
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** Все демо-кейсы на 1280, светлая тема.

### [TC-VIS-002] Тёмная тема (axe `color-contrast`)
- **Priority:** P2
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** Тёмная тема (axe `color-contrast`).

---

## INT — Взаимодействие

### [TC-INT-01] «Reply» открывает форму под одним комментарием
- **Priority:** P0
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** «Reply» открывает форму под одним комментарием.

### [TC-INT-02] «Delete» удаляет комментарий с ответами
- **Priority:** P0
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** «Delete» удаляет комментарий с ответами.

---

## BND — Граничные значения

### [TC-BND-01] Вложенные комментарии отрисованы
- **Priority:** P1
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** Вложенные комментарии отрисованы.

### [TC-BND-02] `maxDepth: 0` не теряет комментарии
- **Priority:** P2
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** `maxDepth: 0` не теряет комментарии.

### [TC-BND-100] Длинные, многоязычные и пустые значения из демо
- **Priority:** P2
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** Длинные, многоязычные и пустые значения из демо.

---

## RSP — Адаптивность

### [TC-RSP-001] Ширины 768, 375 и 320 без горизонтальной прокрутки
- **Priority:** P1
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** Ширины 768, 375 и 320 без горизонтальной прокрутки.

---

## A11Y — Доступность

### [TC-A11Y-01] После удаления фокус остаётся в списке
- **Priority:** P2
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** После удаления фокус остаётся в списке.

### [TC-A11Y-100] axe WCAG 2.0–2.2 A/AA на странице
- **Priority:** P1
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** axe WCAG 2.0–2.2 A/AA на странице.

---

## LOG — Консоль и логика

### [TC-LOG-00] Нет ошибок и предупреждений консоли
- **Priority:** P2
- **Steps:** Открыть `/component-comment-list` и выполнить сценарий из названия.
- **Expected:** Нет ошибок и предупреждений консоли.
