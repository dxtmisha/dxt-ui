# Отчёт визуального и функционального тестирования: Alert (`D1Alert`)

## 1. Краткое резюме

- **Цель тестирования:** `packages/constructor/src/constructors/Alert`
- **Демо-страница:** `http://localhost:3001/component-alert` (`packages/demo/src/pages/components/DemoAlertPage.vue`)
- **Дата и время прогона:** `2026-12-21T08:29–08:32+07:00`
- **Окружение:** встроенный Chromium-webview (macOS), viewport `1440×900`, `768×1024`, `375×812`, `320×568`, светлая тема, `dir="ltr"`.
- **Ограничения окружения:** Firefox, WebKit и нативный Safari не запускались; SSR проверен через `Alert.ssr.test.ts` (`3/3` passed).
- **Сводка (16 кейсов):**
  - ✅ Пройдено: **16**
  - ⚠️ Частично / наблюдение: **0**
  - ❌ Провалено: **0**

---

## 2. Базовая матрица

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | `primary`/`secondary`, иконки, `closeButton` | ✅ | Все варианты (`822×68` / `822×40`) отрендерены ровно без наложений. | ![TC-VIS-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-002` | 24 палитры и `itemCenter` | ✅ | Все 24 палитры и `itemCenter: true/false` — `✅`. `Palette: white` отображается в `.d1-dark` контейнере с чётким контрастом (`0` ошибок). | ![TC-VIS-002](./screenshots/TC-VIS-002-palettes-chromium-1440x900.png) |
| `TC-VIS-003` | Слоты, `AlertLink`, `D1Actions`, `isSkeleton` | ✅ | Все слоты, ссылки, `D1Actions` и скелетон отображаются корректно. | ![TC-VIS-003](./screenshots/TC-VIS-003-actions-links-chromium-1440x900.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-INT-001` | Закрытие и восстановление | ✅ | Fade-out + удаление из DOM (`1 → 0`), `Restore Dismissed Alerts` возвращает (`0 → 1`). |
| `TC-INT-002` | События и `disabled` кнопка | ✅ | `clickLite`, `linkLite`, `actionsLite`, `close` с точным payload; `Disabled Action` заблокирован. |
| `TC-INT-003` | Динамические переключатели | ✅ | `iconTurn`, `iconHide`, `actionsHide`, `isSkeleton`, `Unmount`/`Mount` (`1 → 0 → 1`) работают чисто. |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые, `0`, `-12.5`, длинный токен, Unicode, XSS | ✅ | `0`/`0` и `-12.5` видны; длинный токен переносится без overflow (`822×116` и `246×164`); XSS экранирован (`0` `<img>`, `0` `<script>`). | ![TC-BND-001](./screenshots/TC-BND-001-boundary-chromium-1440x900.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет `768×1024` | ✅ | `overflowCount=0`. | — |
| `TC-RSP-002` | Мобильный `375×812` | ✅ | `overflowCount=0`, trailing + close кнопки выровнены в границах `363px`. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-chromium-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ✅ | `overflowCount=0`, длинный токен переносится (`296×356`). | — |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-A11Y-001` | `role`, `aria-live`, `aria-labelledby`/`describedby` | ✅ | `0` висящих ссылок по всем 60 `role="alert"`; переопределения `status`/`region` и `aria-live` корректны. |
| `TC-A11Y-002` | Метки кнопок, `role="group"`, клавиатура | ✅ | `Close`, `Dismiss notification`, `Open details`, `role="group"` у `D1Actions`; `Tab` + `Enter`/`Space` работают на всех элементах. |

### LOG — Консоль, сеть и SSR

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, предупреждения Vue и сеть | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50` сетевых запросов (`>= 400`: `0`). |
| `TC-LOG-002` | SSR-изоморфизм | ✅ | `Alert.ssr.test.ts` — `3/3` passed. |
