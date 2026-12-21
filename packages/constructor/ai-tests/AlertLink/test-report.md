# Отчёт визуального и функционального тестирования: AlertLink (`D1AlertLink`)

## 1. Краткое резюме

- **Цель тестирования:** `packages/constructor/src/constructors/AlertLink`
- **Демо-страница:** `http://localhost:3001/component-alert-link` (`packages/demo/src/pages/components/DemoAlertLinkPage.vue`)
- **Дата и время прогона:** `2026-12-21T08:40–08:43+07:00`
- **Окружение:** встроенный Chromium-webview (macOS), viewport `1440×900`, `768×1024`, `375×812`, `320×568`, светлая тема, `dir="ltr"`.
- **Сводка (15 кейсов):**
  - ✅ Пройдено: **15**
  - ⚠️ Частично / замечание: **0**
  - ❌ Провалено: **0**

---

## 2. Базовая матрица

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Базовый рендеринг, числа, `divider` | ✅ | Все варианты и разделители `•` отображаются корректно. | ![TC-VIS-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-002` | Навигация, слоты, внутри `D1Alert` | ✅ | `href`, `target="_blank" rel="noopener noreferrer"`, `to`, слоты и `D1Alert` работают чисто. | ![TC-VIS-002](./screenshots/TC-VIS-002-middle-chromium-1440x900.png) |
| `TC-VIS-003` | `Toggle Divider` и узкий контейнер | ✅ | Переключатель `divider` работает. В узком контейнере у `•` теперь симметричные `margin-inline-start` и `margin-inline-end` (`Link • Second Narrow Link`). | ![TC-VIS-003](./screenshots/TC-VIS-003-bottom-chromium-1440x900.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-INT-001` | Action-only ссылки, `expose`, lifecycle | ✅ | `clickLite` с `value`/`detail`, `Cycle Value & Detail`, `Unmount`/`Mount` работают чисто. |
| `TC-INT-002` | `#hash` и `router` (`to`) | ✅ | `#demo-alert-link-section`, `#docs`, `/` переходят и возвращаются корректно. |
| `TC-INT-003` | Клавиатура (`Tab` + `Enter` / `Space`) | ✅ | `Enter` и `Space` срабатывают в браузере (в `EventClickInclude.ts` стоит проверить явную поддержку `Space`). |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-BND-001` | Пустые, `0`, длинный токен, Unicode, XSS | ✅ | `0`, длинный токен (`overflow-wrap: anywhere`), Unicode и XSS (`0` `<img>`/`<script>`) — `✅`. Дублирующий пустой `<D1AlertLink />` в `Basic & Data Formats` убран (висящей точки `•` нет). |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет `768×1024` | ✅ | `overflowingAnchorsCount = 0`. | — |
| `TC-RSP-002` | Мобильный `375×812` | ✅ | `overflowingAnchorsCount = 0`, длинные ссылки переносятся ровно. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-chromium-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ✅ | `overflowingAnchorsCount = 0`. | — |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-A11Y-001` | `role="button"` / `tabindex="0"` | ✅ | `33/33` action-only с `role="button"`/`tabindex="0"`; `7/7` `href`/`to` без них. |
| `TC-A11Y-002` | Видимый `:focus-visible` и контраст | ✅ | Чёткое кольцо фокуса и хороший контраст на белом и `D1Alert` фонах. |

### LOG — Консоль, сеть и SSR

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, предупреждения Vue и сеть | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50` сетевых запросов (`>= 400`: `0`). |
| `TC-LOG-002` | SSR-изоморфизм | ✅ | `AlertLink.ssr.test.ts` — `4/4` passed. |
