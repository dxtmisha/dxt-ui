# Отчёт визуального и функционального тестирования: Actions (`D1Actions`)

## 1. Краткое резюме

- **Цель тестирования:** `packages/constructor/src/constructors/Actions`
- **Демо-страница:** `http://localhost:3001/component-actions` (`packages/demo/src/pages/components/DemoActionsPage.vue`)
- **Дата и время прогона:** `2026-12-20T22:51+07:00` *(после перегенерации токенов `Actions`/`Bars`/`Cell`, пересборки `constructor` + `d1` и исправления `renderSpacer()`)*
- **Окружение:** встроенный Chromium-webview (macOS), viewport `1440×900`, `768×1024`, `375×812`, `320×568`, светлая тема, `dir="ltr"`.
- **Ограничения окружения:** Firefox, WebKit и нативный Safari не запускались; SSR проверен через `Actions.ssr.test.ts` (`7/7` passed).
- **Сводка (17 кейсов):**
  - ✅ Пройдено: **17**
  - ⚠️ Частично / замечание: **0**
  - ❌ Провалено: **0**

---

## 2. Базовая матрица

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | `Basic Lists` | ✅ | `list`-only: `Cancel` (`x=1159`), `Apply` (`x=1247`) прижаты вправо; оба списка: `Delete` (`x=113`), `Cancel` (`x=1159`), `Apply` (`x=1247`); `secondary`-only: `Delete` (`x=113`); пустой `<D1Actions />`: `0` spacer. | ![TC-VIS-001](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-002` | `Alignments` | ✅ | Все 6 режимов работают; `align="block"` (`1246×120`, `column`) имеет DOM-порядок `["Apply", "Cancel"]` === визуальному. | ![TC-VIS-002](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
| `TC-VIS-003` | `Paddings` | ✅ | `padding="lg"` при `paddingByIndent: true` по умолчанию корректно переопределяет отступ и даёт **`80px`** (`16px` V / `20px` H). | ![TC-VIS-003](./screenshots/TC-VIS-001-top-chromium-1440x900.png) |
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
| `TC-A11Y-001` | `role` и `aria-label` | ✅ | По умолчанию `role="group"` и `aria-label="Actions"`; `role="toolbar"` сохраняется; `textActions` даёт `role="group"` и кастомную метку. |
| `TC-A11Y-002` | Клавиатура и порядок `block` | ✅ | `Tab` + `Enter` / `Space` активируют кнопки; при `align="block"` DOM-порядок `["Apply", "Cancel"]` полностью совпадает с визуальным (`Apply` сверху). |

### LOG — Консоль, сеть и SSR

| ID | Сценарий | Статус | Фактический результат |
| --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, предупреждения Vue и сеть | ✅ | `0` ошибок консоли, `0` предупреждений Vue, `50` сетевых запросов (`>= 400`: `0`). |
| `TC-LOG-002` | SSR-изоморфизм | ✅ | `Actions.ssr.test.ts` — `7/7` passed. |

---

## 3. Журнал регрессии

- Все ранее найденные замечания (`TC-A11Y-001`, `TC-VIS-003`, `TC-A11Y-002` `column-reverse`, `basicTypes.ts`, пустой `spacer`) исправлены и повторно подтверждены в браузере (**17/17 ✅**).
- Промежуточная регрессия `TC-VIS-001` (смещение `list`-only `align="right"` влево при `isList() && isSecondary()`) поймана браузерной проверкой, исправлена на `isList() || isSecondary()` и подтверждена повторным прогоном (`x=1159, 1247`).
