# Отчёт визуального и функционального тестирования: ChatListItem (`D1ChatListItem`)

## 1. Краткое резюме

- **Вывод:** открытых дефектов `P0`–`P3` нет. Найдено и исправлено: 0 `P0`, 0 `P1`, 1 `P2`, 2 `P3`.
- **Ревизия:** `6966eb859` + незакоммиченные изменения
- **Дата:** 2027-01-01, +07:00
- **URL:** `http://localhost:5210/component-chat-list-item` (временный сервер демо)
- **Окружение:** Chrome 158 headless (Puppeteer), axe-core; iOS Simulator `iPhone 17` (Safari) — только ChatList и NotificationItem
- **Ширины:** `1280`, `768`, `375`, `320`
- **Не проверено:** Firefox, desktop Safari, скринридеры, zoom 200%, forced-colors, клавиатура в iOS
- **Итог:** ✅ 11 из 11

## 2. Базовая матрица

### VIS

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-VIS-001` | Все демо-кейсы на 1280, светлая тема | ✅ | [1280](./screenshots/ChatListItem-light-1280.png) |
| `TC-VIS-002` | Тёмная тема (axe `color-contrast`) | ✅ | [dark](./screenshots/ChatListItem-dark-1280.png) |

### INT

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-INT-01` | Клик считается один раз | ✅ | - |

### BND

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-BND-01` | Отключённая строка — `button disabled` | ✅ | - |
| `TC-BND-100` | Длинные, многоязычные и пустые значения из демо | ✅ | - |

### RSP

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-RSP-001` | Ширины 768, 375 и 320 без горизонтальной прокрутки | ✅ | [768](./screenshots/ChatListItem-light-768.png), [375](./screenshots/ChatListItem-light-375.png), [320](./screenshots/ChatListItem-light-320.png) |

### A11Y

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-A11Y-01` | Внутри декоративного аватара нет фокусируемых элементов | ✅ | - |
| `TC-A11Y-02` | Выбранная строка имеет `aria-current` | ✅ | - |
| `TC-A11Y-03` | Строка-ссылка — `a` с адресом | ✅ | - |
| `TC-A11Y-100` | axe WCAG 2.0–2.2 A/AA на странице (кроме `document-title` всего демо) | ✅ | - |

### LOG

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-LOG-00` | Нет ошибок и предупреждений консоли | ✅ | - |

## 3. Найденные и исправленные дефекты

### P2 — Декоративный аватар имел `role="button"` внутри кнопки строки (axe `nested-interactive`) — исправлено

- **Где:** [ChatListItemDesign.tsx:89](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatListItem/ChatListItemDesign.tsx#L89)
- **Было:** 47 нарушений на странице ChatList и 22 на ChatListItem.
- **Стало:** Аватар по умолчанию `readonly`: роли кнопки нет, вид не изменился.
- **Проверка:** axe без `nested-interactive`; клик по аватару выбирает строку.

```diff
+              readonly: true,
               tabindex: '-1',
```

### P3 — Скрытый текст статуса не имел позиционированного предка — исправлено

- **Где:** [style.scss:5](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ChatListItem/style.scss#L5)
- **Было:** Риск выхода за прокручиваемую область (исправлено профилактически, на демо не воспроизводилось).
- **Стало:** `position: relative` на строке.
- **Проверка:** TC-VIS в браузере.

```diff
+  position: relative;
```

### P3 — Демо: аватар из слота получал фокус внутри `aria-hidden` — исправлено

- **Где:** [DemoChatListItemPage.vue:83](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoChatListItemPage.vue#L83)
- **Было:** axe `aria-hidden-focus`.
- **Стало:** В демо `tabindex="-1" readonly`. Свой аватар в слоте пользователь должен передавать так же.
- **Проверка:** axe.

```diff
-<D1Avatar icon="groups" label="Team"/>
+<D1Avatar icon="groups" label="Team" tabindex="-1" readonly/>
```
