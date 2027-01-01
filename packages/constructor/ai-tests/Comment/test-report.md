# Отчёт визуального и функционального тестирования: Comment (`D1Comment`)

## 1. Краткое резюме

- **Вывод:** открытых дефектов `P0`–`P3` нет. Найдено и исправлено: 0 `P0`, 0 `P1`, 0 `P2`, 3 `P3`.
- **Ревизия:** `6966eb859` + незакоммиченные изменения
- **Дата:** 2027-01-01, +07:00
- **URL:** `http://localhost:5210/component-comment` (временный сервер демо)
- **Окружение:** Chrome 158 headless (Puppeteer), axe-core; iOS Simulator `iPhone 17` (Safari) — только ChatList и NotificationItem
- **Ширины:** `1280`, `768`, `375`, `320`
- **Не проверено:** Firefox, desktop Safari, скринридеры, zoom 200%, forced-colors, клавиатура в iOS
- **Итог:** ✅ 10 из 10

## 2. Базовая матрица

### VIS

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-VIS-001` | Все демо-кейсы на 1280, светлая тема | ✅ | [1280](./screenshots/Comment-light-1280.png) |
| `TC-VIS-002` | Тёмная тема (axe `color-contrast`) | ✅ | [dark](./screenshots/Comment-dark-1280.png) |

### INT

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-INT-01` | «Like» переключает `aria-pressed` и имя | ✅ | - |

### BND

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-BND-01` | У отключённого комментария кнопки отключены | ✅ | - |
| `TC-BND-100` | Длинные, многоязычные и пустые значения из демо | ✅ | - |

### RSP

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-RSP-001` | Ширины 768, 375 и 320 без горизонтальной прокрутки | ✅ | [768](./screenshots/Comment-light-768.png), [375](./screenshots/Comment-light-375.png), [320](./screenshots/Comment-light-320.png) |

### A11Y

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-A11Y-01` | `Enter` переключает «Like» | ✅ | - |
| `TC-A11Y-02` | Рейтинг — именованное изображение только для чтения | ✅ | - |
| `TC-A11Y-100` | axe WCAG 2.0–2.2 A/AA на странице (кроме `document-title` всего демо) | ✅ | - |

### LOG

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-LOG-00` | Нет ошибок и предупреждений консоли | ✅ | - |

## 3. Найденные и исправленные дефекты

### P3 — Под каждым комментарием без ответов оставался пустой блок `replies` с отступом — исправлено

- **Где:** [style.scss:42](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Comment/style.scss#L42)
- **Было:** Слот `reply` есть, но ничего не выводит.
- **Стало:** Пустой блок скрыт.
- **Проверка:** TC-VIS в браузере.

```diff
+    &:empty { display: none; }
```

### P3 — Контраст имени и текста отключённого комментария 3.14:1 в тёмной теме — исправлено

- **Где:** [properties.json:33](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Comment/properties.json#L33)
- **Было:** Гасился информационный текст, а не только кнопки.
- **Стало:** Для текста средняя прозрачность; кнопки отключены как раньше.
- **Проверка:** axe `color-contrast` без нарушений.

```diff
-    "color-opacity": "{sys.opacity.surface.disabled}",
+    "color-opacity": "{sys.opacity.surface.medium}",
```

### P3 — Демо: ссылка в слоте имела контраст 1.58:1 в тёмной теме — исправлено

- **Где:** [DemoCommentPage.vue:89](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoCommentPage.vue#L89)
- **Было:** Цвет ссылки по умолчанию браузера.
- **Стало:** Ссылка наследует цвет.
- **Проверка:** axe.

```diff
+ style="color: inherit"
```
