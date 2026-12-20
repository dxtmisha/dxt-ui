# Отчёт визуального и функционального тестирования: Actions (`D1Actions`)

## 1. Краткое резюме

- **Цель тестирования:** `packages/constructor/src/constructors/Actions`
- **Демо-страница:** `http://localhost:3001/component-actions` (`packages/demo/src/pages/components/DemoActionsPage.vue`)
- **Дата и время прогона:** `2026-12-20T22:20–22:24+07:00`
- **Окружение:** встроенный Chromium-webview (macOS), viewport `1440×900`, `768×1024`, `375×812`, `320×568`, светлая тема, `dir="ltr"`.
- **Ограничения окружения:** Firefox, WebKit и нативный Safari не запускались; SSR проверен через `Actions.ssr.test.ts` (`7/7` passed).
- **Сводка (17 кейсов):**
  - ✅ Пройдено: **15**
  - ⚠️ Частично / замечание: **2** (`TC-VIS-003`, `TC-A11Y-001`)
  - ❌ Провалено: **0**

---

## 2. Базовая матрица

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | `Basic Lists` | ✅ | Все 3 комбинации выровнены ровно (`h=64`, `padding: 16px`, `gap: 8px`). `spacer` (`height: 0`) не сдвигает кнопки. | ![TC-VIS-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-002` | `Alignments` | ✅ | Все 6 режимов (`right`, `left`, `center`, `block`, `auto`, `none`) работают как задано; `center`/`block`/`auto` скрывают `secondary`. | ![TC-VIS-002](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-003` | `Paddings` | ⚠️ | Все 7 вариантов с `:paddingByIndent="false"` корректны (`64/72/80/48px`). При `padding="lg"` без `:paddingByIndent="false"` `.d1-actions--paddingByIndent` перекрывает `padding="lg"` (`64px` вместо `80px`). | ![TC-VIS-003](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-004` | `Shared Button Attributes` | ✅ | `size` (`xs/sm/xl`), `palette` (`teal/red`) и `outline` корректно разделяются между `buttonAttrs` и `buttonSecondaryAttrs`. | ![TC-VIS-004](./screenshots/TC-VIS-003-states-chromium-1440x900.png) |
| `TC-VIS-005` | `Slots` | ✅ | `#default`, `#secondary`, оба слота и комбинация с `list` рендерятся корректно (`h=64`). | ![TC-VIS-005](./screenshots/TC-VIS-003-states-chromium-1440x900.png) |
| `TC-VIS-006` | `States`, `Skeleton`, `Wrap`, `Flexibility` | ✅ | Все 8 состояний кнопок, скелетон (`1246×64`), `wrap: true/false` и все 11 `flexible`-режимов работают по брейкпоинтам (`adaptive2xl` и `containerXl/2xl` складываются на `1440px`). | ![TC-VIS-006](./screenshots/TC-VIS-003-states-chromium-1440x900.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Состояния и переключатели | ✅ | `Disabled`/`Loading` заблокированы, `Readonly` не меняет `Last Enabled Click`, `Enabled` записывает `'enabled'`; 3 переключателя работают чисто. | — |
| `TC-INT-002` | События и композиция обработчиков | ✅ | `click`/`clickLite` отдают корректный payload; порядок вызова `Save & Notify` — `emit + buttonAttrs + item`. | ![TC-INT-002](./screenshots/TC-INT-002-events-chromium-1440x900.png) |
| `TC-INT-003` | `Dynamic Controls & Lifecycle` | ✅ | Все 12 кнопок (`align ×6`, `Add`, `Reorder`, `Clear`, `Reset`, `Unmount`/`Mount`) работают точно (`50 → 49 → 50` баров). | ![TC-INT-003](./screenshots/TC-INT-002-events-chromium-1440x900.png) |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые, числа, длинный текст, Unicode, XSS | ✅ | `0`, `-10`, `3.14`, Unicode/emoji корректны; XSS `<img src=x onerror=alert(1)>` экранирован (`imgCount: 0`). Пустые лейблы `''`/`'   '` схлопываются в узкую полоску (особенность `D1Button` без `min-width`). | ![TC-BND-001](./screenshots/TC-BND-001-boundary-chromium-1440x900.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | `1440×900` | ✅ | Без горизонтального переполнения. | ![TC-RSP-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-RSP-002` | `768×1024` и `375×812` | ✅ | `overflows: 0`, `adaptive*`/`container*` корректно перестраиваются, длинный токен усекается с `ellipsis` (`301×48`). | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-chromium-375x812.png) |
| `TC-RSP-003` | `320×568` | ✅ | `overflows: 0`, все кнопки помещаются (`246×48`). | — |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-A11Y-001` | `role` и `aria-label` | ⚠️ | `role="toolbar"` корректно задаёт роль; однако по умолчанию `<D1Actions>` рендерит `aria-label="Actions"` с `role=null` (то же при `textActions`). |
| `TC-A11Y-002` | Клавиатура и порядок `block` | ✅ | `Tab` + `Enter` / `Space` активируют кнопки; при `align="block"` зафиксировано расхождение DOM-порядка (`[Cancel, Apply]`) и визуального (`Apply` сверху из-за `column-reverse`). |

### LOG — Консоль, сеть и SSR

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, предупреждения Vue и сеть | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50` сетевых запросов (`>= 400`: `0`). |
| `TC-LOG-002` | SSR-изоморфизм | ✅ | `Actions.ssr.test.ts` — `7/7` passed. |

---

## 3. Сводка найденных проблем

1. **`P1` (`TC-A11Y-001`)**: `<D1Actions>` по умолчанию имеет `aria-label="Actions"` при `role=null`.
2. **`P2` (`TC-VIS-003`)**: `.d1-actions--paddingByIndent` (default `true`) в D1 перекрывает `.d1-actions--padding--*`.
3. **`P2` (A11Y)**: `flex-direction: column-reverse` в `align="block"` / `flexible` меняет визуальный порядок относительно DOM/Tab.
4. **`P3` (DOM)**: `.d1-actions__spacer` рендерится даже при пустом или единственном списке.
