# Отчёт визуального и функционального тестирования: NotificationItem (`D1NotificationItem`)

## 1. Краткое резюме

- **Вывод:** открытых дефектов `P0`–`P3` нет. Найдено и исправлено: 0 `P0`, 1 `P1`, 1 `P2`, 4 `P3`.
- **Ревизия:** `6966eb859` + незакоммиченные изменения
- **Дата:** 2027-01-01, +07:00
- **URL:** `http://localhost:5210/component-notification-item` (временный сервер демо)
- **Окружение:** Chrome 158 headless (Puppeteer), axe-core; iOS Simulator `iPhone 17` (Safari) — только ChatList и NotificationItem
- **Ширины:** `1280`, `768`, `375`, `320`
- **Не проверено:** Firefox, desktop Safari, скринридеры, zoom 200%, forced-colors, клавиатура в iOS
- **Итог:** ✅ 12 из 12

## 2. Базовая матрица

### VIS

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-VIS-001` | Все демо-кейсы на 1280, светлая тема | ✅ | [1280](./screenshots/NotificationItem-light-1280.png) |
| `TC-VIS-002` | Тёмная тема (axe `color-contrast`) | ✅ | [dark](./screenshots/NotificationItem-dark-1280.png) |

### INT

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-INT-01` | `autoHide` убирает уведомление | ✅ | - |
| `TC-INT-02` | Его можно показать снова | ✅ | - |
| `TC-INT-03` | Клик по отступу строки нажимает строку | ✅ | - |
| `TC-INT-04` | Крестик не нажимает строку | ✅ | - |
| `TC-INT-05` | Кнопки строки лежат выше растянутой области | ✅ | - |

### BND

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-BND-100` | Длинные, многоязычные и пустые значения из демо | ✅ | - |

### RSP

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-RSP-001` | Ширины 768, 375 и 320 без горизонтальной прокрутки | ✅ | [768](./screenshots/NotificationItem-light-768.png), [375](./screenshots/NotificationItem-light-375.png), [320](./screenshots/NotificationItem-light-320.png) |

### A11Y

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-A11Y-01` | Непрочитанное жирнее прочитанного | ✅ | - |
| `TC-A11Y-100` | axe WCAG 2.0–2.2 A/AA на странице (кроме `document-title` всего демо) | ✅ | - |

### LOG

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-LOG-00` | Нет ошибок и предупреждений консоли | ✅ | - |

## 3. Найденные и исправленные дефекты

### P1 — На узком экране кнопки `actions` сжимали текст в колонку по 5–6 символов — исправлено

- **Где:** [NotificationItemDesign.tsx:244](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItemDesign.tsx#L244), [style.scss:52](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/style.scss#L52)
- **Было:** Область, кнопки и крестик стояли в одной строке без переноса.
- **Стало:** Область и кнопки обёрнуты в `__body` с переносом: кнопки уходят под текст, крестик остаётся справа. На широких экранах вид не изменился.
- **Проверка:** Скриншоты 320 и 1280, iOS Safari.

```diff
+  &__body { display: flex; flex-wrap: wrap; flex: 1 1 auto; min-width: 0; }
+  &__body > &__area { flex-basis: 12rem; }
```

### P2 — Декоративный аватар имел `role="button"` внутри кнопки уведомления (axe `nested-interactive`) — исправлено

- **Где:** [NotificationItemDesign.tsx:95](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItemDesign.tsx#L95)
- **Было:** Вложенные интерактивные элементы.
- **Стало:** Аватар по умолчанию `readonly`.
- **Проверка:** axe без `nested-interactive`; тест «keeps the decorative avatar…».

```diff
+            readonly: true,
             tabindex: '-1'
```

### P3 — Скрытое уведомление оставалось скрытым, если компонент переиспользован с новым `id` — исправлено

- **Где:** [NotificationItem.ts:97](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/NotificationItem.ts#L97)
- **Было:** Флаг скрытия не привязывался к `id`.
- **Стало:** Запоминается `id` скрытого уведомления.
- **Проверка:** `NotificationItem.test.ts`: «shows itself again…».

```diff
-    return !this.hidden.value
+    return !this.hidden.value || this.hidden.value.id !== this.props.id
```

### P3 — Нажимался только текст, а не вся строка; высота цели 20px — исправлено

- **Где:** [style.scss:36](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NotificationItem/style.scss#L36)
- **Было:** Клик по отступам подсвеченной строки ничего не делал.
- **Стало:** Область растянута на всю строку; кнопки и крестик лежат выше.
- **Проверка:** Клик по отступу даёт событие, клик по крестику — нет.

```diff
+    &::after { content: ''; position: absolute; inset: 0; }
```

### P3 — Непрочитанное отличалось визуально только цветом — исправлено

- **Где:** [properties.json:49](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/NotificationItem/properties.json#L49)
- **Было:** Фон и цвет времени.
- **Стало:** Заголовок и описание непрочитанного набраны жирнее.
- **Проверка:** Сравнение `font-weight` в браузере.

```diff
+    "#title": { "link|font": "{font.titleSmallEmphasized}" },
+    "#description": { "link|font": "{font.bodyMediumEmphasized}" },
```

### P3 — Рамка фокуса лежала вплотную на иконке и тексте — исправлено

- **Где:** [properties.json:17](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/NotificationItem/properties.json#L17)
- **Было:** Отступа у рамки не было.
- **Стало:** Добавлен `outline-offset`.
- **Проверка:** Скриншот фокуса.

```diff
+      "outline-offset": "{ref.spacing.1}"
```
