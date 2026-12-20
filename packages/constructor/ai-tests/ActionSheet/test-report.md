# Отчёт визуального и функционального тестирования: ActionSheet (`D1ActionSheet`)

## 1. Краткое резюме

- **Цель тестирования:** `packages/constructor/src/constructors/ActionSheet`
- **Демо-страница:** `http://localhost:3001/component-action-sheet` (`packages/demo/src/pages/components/DemoActionSheetPage.vue`)
- **Дата и время прогона:** `2026-12-20T23:53–23:55+07:00` *(после исправления п. 1–5 и пересборки `constructor` + `d1`)*
- **Окружение:** встроенный Chromium-webview (macOS), viewport `1440×900`, `768×1024`, `375×812`, `320×568`, светлая тема, `dir="ltr"`.
- **Ограничения окружения:** `page.emulateMedia()` недоступен (нельзя принудительно включить `(pointer: coarse)` для отображения `.d1-actionSheet__tab`); Firefox, WebKit и нативный Safari не запускались.
- **Сводка (17 кейсов):**
  - ✅ Пройдено: **15**
  - ⚠️ Частично / замечание: **2** (`TC-BND-001` — `12px` касание плавающей кнопки `×` без заголовка, `TC-RSP-002` — нет эмуляции `pointer: coarse`)
  - ❌ Провалено: **0**

---

## 2. Базовая матрица

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Обзор страницы (`1440×900`) | ✅ | 9 секций, 36 элементов управления, без наложений. | ![TC-VIS-001](./screenshots/TC-VIS-001-overview-chromium-1440x900.png) |
| `TC-VIS-002` | Базовый `ActionSheet` (`1440×900`) | ✅ | Боковая панель `640×900` (`x=800`), скрим `1440×900`, кнопка `×` `32×32`, футер `640×92`. | ![TC-VIS-002](./screenshots/TC-VIS-002-basic-chromium-1440x900.png) |
| `TC-VIS-003` | `Bars & Actions` (`1440×900`) | ✅ | `D1Bars` (`640×66`) + `D1Actions` (`640×64`, `role="group"`, `align="auto"`, `Cancel` + `Confirm`). | ![TC-VIS-003](./screenshots/TC-VIS-003-bars-actions-chromium-1440x900.png) |
| `TC-VIS-004` | Ширина, слоты, hide/attrs | ✅ | `sm=512`, `md=640`, `lg=768`, `auto=768`; `barsHide`/`actionsHide`/`closeButton=false` работают чисто. | — |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-INT-001` | Открытие/закрытие | ✅ | Триггер, `×`, `arrow_back`, клик по скриму и `Escape` работают чисто. |
| `TC-INT-002` | `touchClose` | ✅ | При `true`: `__touch` (`count=1`) и `__tab` (`count=1`); при `false`: `count=0`. |
| `TC-INT-003` | `persistent`, `autoClose`, async guards, lifecycle | ✅ | Все режимы и переходы `Mounted: true → false → true` отработали корректно. |
| `TC-INT-004` | События | ✅ | Все ожидаемые события (`actions`, `actionsLite`, `bars`, `barsLite`, `barsBack`, `update:open`, `update:modelOpen`, `window`) приходят. |
| `TC-INT-005` | `v-model` и `expose` | ✅ | `v-model:open`, `v-model:modelOpen`, `toOpen`, `setOpen`, `toClose`, `toggle` синхронны. |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Длинный скролл, `0`, Unicode, XSS, неразрывный токен | ⚠️ | `overflow-wrap: anywhere` убрал горизонтальное переполнение (2 строки на `1440`, 3 строки на `320`, `0` overflow, `0` XSS `<img>`). В кейсе без `#title`/`D1Bars` последние `12px` 1-й строки касаются плавающей кнопки `×`. | ![TC-BND-001](./screenshots/TC-BND-001-unbroken-chromium-320x568.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет `768×1024` | ✅ | Боковая панель `640×1024`, `0` горизонтального скролла страницы. | — |
| `TC-RSP-002` | Мобильный `375×812` | ⚠️ | Bottom-sheet (`375×278` / `375×308`) со скруглённым верхом, `0` переполнения; эмуляция `pointer: coarse` для визуальной проверки `__tab` недоступна в песочнице. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-chromium-375x812.png) |
| `TC-RSP-003` | Узкий мобильный `320×568` | ✅ | Bottom-sheet (`320×302` / `320×332`), `0` переполнения страницы. | ![TC-RSP-003](./screenshots/TC-BND-001-unbroken-chromium-320x568.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-A11Y-001` | `dialog`, `aria-modal`, `role="group"`, focus trap & return | ✅ | `role="dialog"`, `aria-modal="true"`, циклическая ловушка фокуса, возврат фокуса на триггер, футер `role="group"`. |
| `TC-A11Y-002` | `aria-hidden` на `__tab` и имена кнопок | ✅ | `button[data-value="help"]` имеет `aria-label="Help"`. В `ActionSheetDesign.tsx` и собранном `dist/actionSheet.js` на `.d1-actionSheet__tab` задан `"aria-hidden": "true"` (через `AriaStaticInclude.hidden()`); `data-touch` условен на `.d1-window__body`. |

### LOG — Консоль, сеть и SSR

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, предупреждения Vue и сеть | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50` сетевых запросов (`>= 400`: `0`). |
| `TC-LOG-002` | SSR-изоморфизм | ✅ | `ActionSheet.ssr.test.ts` — `4/4` passed. |
