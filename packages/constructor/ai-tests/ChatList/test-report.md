# Отчёт визуального и функционального тестирования: ChatList (`D1ChatList`)

## 1. Краткое резюме

- **Вывод:** открытых дефектов `P0`–`P3` нет. Найдено и исправлено: 0 `P0`, 1 `P1`, 1 `P2`, 0 `P3`.
- **Ревизия:** `6966eb859` + незакоммиченные изменения
- **Дата:** 2027-01-01, +07:00
- **URL:** `http://localhost:5210/component-chat-list` (временный сервер демо)
- **Окружение:** Chrome 158 headless (Puppeteer), axe-core; iOS Simulator `iPhone 17` (Safari) — только ChatList и NotificationItem
- **Ширины:** `1280`, `768`, `375`, `320`
- **Не проверено:** Firefox, desktop Safari, скринридеры, zoom 200%, forced-colors, клавиатура в iOS
- **Итог:** ✅ 12 из 12

## 2. Базовая матрица

### VIS

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-VIS-01` | Скрытый статус не выходит из прокручиваемой области | ✅ | - |
| `TC-VIS-001` | Все демо-кейсы на 1280, светлая тема | ✅ | [1280](./screenshots/ChatList-light-1280.png) |
| `TC-VIS-002` | Тёмная тема (axe `color-contrast`) | ✅ | [dark](./screenshots/ChatList-dark-1280.png) |

### INT

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-INT-01` | Клик выбирает строку | ✅ | - |
| `TC-INT-02` | Клик по аватару выбирает строку | ✅ | - |
| `TC-INT-03` | Отключённую строку нельзя выбрать | ✅ | - |

### BND

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-BND-100` | Длинные, многоязычные и пустые значения из демо | ✅ | - |

### RSP

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-RSP-001` | Ширины 768, 375 и 320 без горизонтальной прокрутки | ✅ | [768](./screenshots/ChatList-light-768.png), [375](./screenshots/ChatList-light-375.png), [320](./screenshots/ChatList-light-320.png) |

### A11Y

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-A11Y-01` | `Tab` идёт по строкам, не заходя в аватары | ✅ | [фокус](./screenshots/ChatList-focus.png) |
| `TC-A11Y-02` | `Enter` выбирает строку | ✅ | - |
| `TC-A11Y-100` | axe WCAG 2.0–2.2 A/AA на странице (кроме `document-title` всего демо) | ✅ | - |

### LOG

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-LOG-00` | Нет ошибок и предупреждений консоли | ✅ | - |

## 3. Найденные и исправленные дефекты

### P1 — Строки с роутерным `to` не отправляли `select` и `update:selected` — исправлено

- **Где:** [ChatList.ts:75](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatList/ChatList.ts#L75)
- **Было:** `EventClickInclude` для `to` вызывает только `clickTo`, а список слушал `onClick`.
- **Стало:** Добавлен `onClickTo`.
- **Проверка:** `ChatList.test.ts`: «emits select for a row that opens a router address» (до правки падал).

```diff
-      onClick: () => this.onSelect(item)
+      onClick: () => this.onSelect(item),
+      onClickTo: () => this.onSelect(item)
```

### P2 — Декоративный аватар имел `role="button"` внутри кнопки строки (axe `nested-interactive`) — исправлено

- **Где:** [ChatListItemDesign.tsx:89](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatListItem/ChatListItemDesign.tsx#L89)
- **Было:** 47 нарушений на странице ChatList и 22 на ChatListItem.
- **Стало:** Аватар по умолчанию `readonly`: роли кнопки нет, вид не изменился.
- **Проверка:** axe без `nested-interactive`; клик по аватару выбирает строку.

```diff
+              readonly: true,
               tabindex: '-1',
```
