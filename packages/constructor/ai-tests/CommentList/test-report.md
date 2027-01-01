# Отчёт визуального и функционального тестирования: CommentList (`D1CommentList`)

## 1. Краткое резюме

- **Вывод:** открытых дефектов `P0`–`P3` нет. Найдено и исправлено: 0 `P0`, 0 `P1`, 1 `P2`, 2 `P3`.
- **Ревизия:** `6966eb859` + незакоммиченные изменения
- **Дата:** 2027-01-01, +07:00
- **URL:** `http://localhost:5210/component-comment-list` (временный сервер демо)
- **Окружение:** Chrome 158 headless (Puppeteer), axe-core; iOS Simulator `iPhone 17` (Safari) — только ChatList и NotificationItem
- **Ширины:** `1280`, `768`, `375`, `320`
- **Не проверено:** Firefox, desktop Safari, скринридеры, zoom 200%, forced-colors, клавиатура в iOS
- **Итог:** ✅ 13 из 13

## 2. Базовая матрица

### VIS

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-VIS-01` | Пустой блок ответов не занимает места | ✅ | - |
| `TC-VIS-02` | Нет пустых блоков после открытия формы | ✅ | - |
| `TC-VIS-001` | Все демо-кейсы на 1280, светлая тема | ✅ | [1280](./screenshots/CommentList-light-1280.png) |
| `TC-VIS-002` | Тёмная тема (axe `color-contrast`) | ✅ | [dark](./screenshots/CommentList-dark-1280.png) |

### INT

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-INT-01` | «Reply» открывает форму под одним комментарием | ✅ | [форма ответа](./screenshots/CommentList-reply.png) |
| `TC-INT-02` | «Delete» удаляет комментарий с ответами | ✅ | - |

### BND

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-BND-01` | Вложенные комментарии отрисованы | ✅ | - |
| `TC-BND-02` | `maxDepth: 0` не теряет комментарии | ✅ | - |
| `TC-BND-100` | Длинные, многоязычные и пустые значения из демо | ✅ | - |

### RSP

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-RSP-001` | Ширины 768, 375 и 320 без горизонтальной прокрутки | ✅ | [768](./screenshots/CommentList-light-768.png), [375](./screenshots/CommentList-light-375.png), [320](./screenshots/CommentList-light-320.png) |

### A11Y

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-A11Y-01` | После удаления фокус остаётся в списке | ✅ | - |
| `TC-A11Y-100` | axe WCAG 2.0–2.2 A/AA на странице (кроме `document-title` всего демо) | ✅ | - |

### LOG

| ID | Сценарий | Статус | Скриншот |
| --- | --- | --- | --- |
| `TC-LOG-00` | Нет ошибок и предупреждений консоли | ✅ | - |

## 3. Найденные и исправленные дефекты

### P2 — После «Delete» фокус клавиатуры падал на `body` — исправлено

- **Где:** [CommentList.ts:99](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CommentList/CommentList.ts#L99)
- **Было:** Родитель удаляет комментарий, фокус теряется.
- **Стало:** Фокус переходит на соседний комментарий. Работает, когда родитель удаляет сразу в обработчике; удаление после ответа сервера не отслеживается.
- **Проверка:** `CommentList.test.ts`, TC-A11Y в браузере.

```diff
+    const restore = this.focus.capture()
     this.emits?.('remove', item.id, item)
+    restore()
```

### P3 — Под каждым комментарием без ответов оставался пустой блок `replies` с отступом — исправлено

- **Где:** [style.scss:42](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Comment/style.scss#L42)
- **Было:** Слот `reply` есть, но ничего не выводит.
- **Стало:** Пустой блок скрыт.
- **Проверка:** TC-VIS в браузере.

```diff
+    &:empty { display: none; }
```

### P3 — При `maxDepth` больше 2 в колонке 320px кнопка «Delete» обрезалась до «Dele…» — исправлено

- **Где:** [styleToken.scss:41](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CommentList/styleToken.scss#L41)
- **Было:** Отступ рос на каждом уровне.
- **Стало:** После третьего уровня отступ не растёт.
- **Проверка:** Скриншот узкой колонки.

```diff
+  .d1-commentList__replies .d1-commentList__replies .d1-comment__replies {
+    margin-inline-start: calc(0px - var(--d1-ref-spacing-10) - var(--d1-sys-spacing-sm));
+  }
```
