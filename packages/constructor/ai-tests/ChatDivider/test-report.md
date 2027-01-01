# Отчёт визуального и функционального тестирования: ChatDivider (`D1ChatDivider`)

## 1. Краткое резюме

- **Вывод:** открытых дефектов `P0`–`P3` нет. Найдено и исправлено: 0 `P0`, 0 `P1`, 1 `P2`, 0 `P3`.
- **Ревизия:** `6966eb859` + незакоммиченные изменения
- **Дата:** 2027-01-01, +07:00
- **URL:** `http://localhost:5210/component-chat-divider` (временный сервер демо)
- **Окружение:** Chrome 158 headless (Puppeteer), axe-core; iOS Simulator `iPhone 17` (Safari) — только ChatList и NotificationItem
- **Ширины:** `1280`, `768`, `375`, `320`
- **Не проверено:** Firefox, desktop Safari, скринридеры, zoom 200%, forced-colors, клавиатура в iOS
- **Итог:** ✅ 11 из 11

## 2. Базовая матрица

### VIS

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-VIS-001` | Все демо-кейсы на 1280, светлая тема | ✅ | [1280](./screenshots/ChatDivider-light-1280.png) |
| `TC-VIS-002` | Тёмная тема (axe `color-contrast`) | ✅ | [dark](./screenshots/ChatDivider-dark-1280.png) |

### INT

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-INT-01` | Смена `type` меняет вид | ✅ | - |

### BND

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-BND-100` | Длинные, многоязычные и пустые значения из демо | ✅ | - |

### RSP

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-RSP-001` | Ширины 768, 375 и 320 без горизонтальной прокрутки | ✅ | [768](./screenshots/ChatDivider-light-768.png), [375](./screenshots/ChatDivider-light-375.png), [320](./screenshots/ChatDivider-light-320.png) |

### A11Y

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-A11Y-01` | Разделитель с датой — именованный `separator` | ✅ | - |
| `TC-A11Y-02` | Слот без `label` не спрятан в `separator` | ✅ | - |
| `TC-A11Y-03` | Текст слота есть в дереве доступности | ✅ | - |
| `TC-A11Y-100` | axe WCAG 2.0–2.2 A/AA на странице (кроме `document-title` всего демо) | ✅ | - |

### LOG

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-LOG-01` | Явный `label` сохраняется при смене `type` | ✅ | - |
| `TC-LOG-00` | Нет ошибок и предупреждений консоли | ✅ | - |

## 3. Найденные и исправленные дефекты

### P2 — Текст слота без `label` скрывался от скринридера: `role="separator"` прячет потомков — исправлено

- **Где:** [ChatDivider.ts:51](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatDivider/ChatDivider.ts#L51)
- **Было:** Разделитель «Chat started» не имел ни имени, ни читаемого текста.
- **Стало:** Без `label` роль `separator` не ставится, если передан слот.
- **Проверка:** `ChatDivider.test.ts` и дерево доступности.

```diff
+    if (this.slots?.default && !this.getLabel()) {
+      return {}
+    }
```
