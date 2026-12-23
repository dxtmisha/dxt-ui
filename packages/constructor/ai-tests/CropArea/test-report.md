# Отчёт о визуальном и функциональном тестировании: `CropArea` (`D1CropArea`)

## 1. Исполнительное резюме

- **Цель**: `D1CropArea` (`packages/d1/src/components/Ui/CropArea/D1CropArea.vue`) на конструкторе `CropArea` (`packages/constructor/src/constructors/CropArea/`)
- **URL**: `http://localhost:3000/component-crop-area` (`@dxtmisha/demo`)
- **Базовая ревизия**: рабочая копия после `9228403db` (все исправления `P1`/`P2` в `style.scss`, `d1/CropArea/properties.json`, `styleToken.scss`, `CropAreaEvents.ts` и `CropAreaPosition.ts` применены; `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны)
- **Дата прогона**: 2026-12-24 (+07:00)
- **Окружение**: встроенный браузер (`webview_browser`, Chromium-движок), macOS, `1440×900`, `375×812`, `320×568`, Light / Dark (`.d1-dark`), LTR / RTL (`dir="rtl"`), бэкенд-моки: N/A, авторизация: N/A.
- **Ограничения инструмента**:
  - В `webview_browser` недоступны `page.evaluate`, `window.getComputedStyle`, `document.styleSheets` и перехват `console.warn` / Vue hydration warnings (CSS-правила и токены проверены по инжектированным `<style>` тегам, геометрия — по `boundingBox()`, ошибки — по `ConsoleErrors:` и `page.networkRequests()`).
  - **Не проверялись**: `iOS Simulator` (`xcrun simctl` отсутствует), `Firefox` (Gecko), `WebKit` desktop и экранный диктор (VoiceOver / NVDA).
- **Итог прогона** (10 тест-кейсов): **`10 ✅ / 0 ⚠️ / 0 ❌`**.
- **Исправленные в рамках цикла регрессии**: RTL-инверсия (`TC-RSP-002`), обрезка `:focus-visible` (`TC-INT-002`), отсутствие `touch-action`/`forced-colors`/курсоров `disabledTop/Right/Bottom/Left` (`TC-A11Y-001`), правый клик и отмена при переходе `disabled` (`CropAreaEvents.ts`), clamping при быстром drag (`P1-F1`, `TC-INT-001`) и clamping отрицательных координат (`P1-F2`, `TC-INT-003`) — все подтверждены в браузере после пересборки.

## 2. Матрица базовых проверок

### VIS — Визуальный рендер и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Desktop `1440×900`, светлая тема, варианты, `disabled`, `readonly` | ✅ | `18` экземпляров `.d1-cropArea` (HTTP `200`). Для `[15, 20, 15, 20]`: root `320×220`, `__left` `64×220`, `__center` `192×220`, `__right` `64×220`, `__crop` `192×154`, 8 `__move` ручек на месте. `--d1-cropArea-handleSize: var(--d1-ref-spacing-8)` (`32px`), рамка `2px` primary. `Static disabled`: `border-width: 0`, `aria-disabled="true"`, scrim `__move` остаётся видимым (`P3`). `Static readonly`: `0` элементов в DOM. | ![TC-VIS-001](file:///Users/tung/.gemini/antigravity/brain/1d3b203f-b8a7-42e7-890e-1cbcdfaf0800/browser_evidence/8474f8a5-b435-43bf-9b1a-6edae809fbb2/final_step_40.png) |
| `TC-VIS-002` | Тёмная тема (`.d1-dark`), `1440×900` | ✅ | Рамка `__crop` переключилась в контрастный светло-синий/белый `2px` контур, scrim `__move` — в светлую полупрозрачную заливку. Тема возвращена в Light. | — |

### INT — Функциональное поведение и состояния взаимодействия

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Реальный drag в LTR (`top`, `center`, `right-bottom`, `right-top`), пресеты, `resize` payload, правый клик и быстрый drag за `min` (`P1-F1`) | ✅ | Штатный drag (`top` `+22px` → `[25, 20, 15, 20]`, `center` → `[34.1, 13.7, 5.9, 26.3]`, `right-bottom` → `[34.1, 18.7, 10.9, 26.3]`), пресеты и `Events Tracking` (`direction: "right-top", value: 19.1, coordinator: [19.1, 16.3, 10, 10]`) работают. `blockSelection` снимается на `mouseup` и не ставится на правый клик. **После фикса `P1-F1`**: одиночные скачки `top` `+145px` и `+350px`, а также 20-шаговый drag `+250px` зажимаются в **`[77, 20, 15, 20]`** (`min=8`). | ![TC-INT-001](file:///Users/tung/.gemini/antigravity/brain/1d3b203f-b8a7-42e7-890e-1cbcdfaf0800/browser_evidence/8474f8a5-b435-43bf-9b1a-6edae809fbb2/final_step_87.png) |
| `TC-INT-002` | Клавиатурная навигация (`ArrowRight`, `Shift+ArrowDown`, `Ctrl+ArrowLeft`, `Alt+ArrowUp`) и inset `:focus-visible` | ✅ | После `Tab` на `Keyboard crop area` (`role="region"`, `tabindex="0"`, `step=5`, `[25, 25, 25, 25]`): `ArrowRight` → `[25, 20, 25, 30]`, `Shift+ArrowDown` → `[25, 20, 20, 30]`, `Ctrl+ArrowLeft` → `[25, 20, 20, 25]`, `Alt+ArrowUp` → `[0, 20, 45, 25]`. **После фикса `outline-offset`**: 4px рамка фокуса отчётливо видна со всех 4 сторон внутри `overflow: hidden`. | ![TC-INT-002](file:///Users/tung/.gemini/antigravity/brain/1d3b203f-b8a7-42e7-890e-1cbcdfaf0800/browser_evidence/8474f8a5-b435-43bf-9b1a-6edae809fbb2/final_step_78.png) |
| `TC-INT-003` | Состояния (`disabled`/`readonly`), блокировки граней, `expose` (`get`/`set`/`reset`, `P1-F2`) и `v-if` lifecycle | ✅ | `Disable`/`Enable`, `Set Readonly`/`Exit Readonly`, `Lock Top`/`Lock Left` (блокировка `top`/`left`/`left-top`, движение `bottom` → `30.2`), `tag="section"`, `get()`/`set([25, 10, 20, 30])`/`reset()` и `v-if` mount/unmount работают. **После фикса `P1-F2`**: `set([-10, 5.55, -4.44, 15.25])` → **`[0, 5.6, 0, 15.3]`**, inline CSS `--d1-cropArea-sys-crop-top: 0%` и `bottom: 0%`. | — |

### BND — Граничные случаи и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | `min=25, max=80, step=5`, `Zero [0, 0, 0, 0]`, `Decimals [12.5, 18.3, 12.5, 18.3]`, длинный текст / Unicode / XSS-строка | ✅ | `Tight [35, 35, 35, 35]` → `Shift+ArrowLeft` / drag `right` внутрь за `min` зажимается в `[35, 40, 35, 35]` (ширина `25%`). `Zero`: `__crop` `220×150`. `Decimals`: `__crop` `139.48×112.5`. Строка `<img src=x onerror=alert(1)>` отрендерена как текст, `0` инъекций, `0` alert. | — |

### RSP — Адаптивность и RTL

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Мобильные ширины `375×812` и `320×568` | ✅ | `375×812`: `main` `351`, `maxCropRight: 332` (`0` overflow). `320×568`: `main` `296`, первый `.d1-cropArea` `296×220`, `maxCropRight: 308` (`0` overflow). | — |
| `TC-RSP-002` | RTL (`dir="rtl"`) при `1440×900` — геометрия и направление drag | ✅ | **После фикса `direction: ltr`**: для `set([25, 10, 20, 30])` `__left` (`30%`) находится слева (`1020..1098`, `78px`), `__center` `1098..1254`, `__right` (`10%`) справа (`1254..1280`, `26px`); drag `__crop` `+40px` вправо переводит `[15, 20, 15, 20]` → `[15, 7.5, 15, 32.5]` и сдвигает рамку вправо на `+40px` (`1024..1216` → `1064..1256`). | — |

### A11Y — Доступность и CSS-правила

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | ARIA, `tabindex`, `handleSize` (WCAG 2.2 SC 2.5.8), `touch-action`, `forced-colors`, `disabledTop/Right/Bottom/Left` | ✅ | `--d1-cropArea-handleSize` = `32px` (проходит `24×24px`; fallback `16px`). Активный `<style>` (`5019` → `6285` байт) содержит `direction: ltr`, `touch-action: none/auto`, `outline-offset: calc(0px - var(--d1-ref-spacing-1))`, `@media (forced-colors: active)` (`Highlight`/`CanvasText`) и `cursor: default` для `--disabledTop/Right/Bottom/Left`. `disabled`: `aria-disabled="true"`, без `tabindex`; `tabindex="-1"` работает. | — |

### LOG — Консоль, сеть и runtime-здоровье

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Ошибки консоли и сетевые запросы | ✅ | `ConsoleErrors: 0` во всех прогонах; `50` сетевых запросов, `0` ошибок (`status >= 400`). | — |

## 3. Инженерный и UX-аудит

- Все найденные дефекты `P1` и `P2` исправлены на корневом уровне и подтверждены перепрогоном:
  - `direction: ltr;` в [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CropArea/style.scss) (RTL).
  - `outline-offset: calc(0px - {ref.spacing.1})` в [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CropArea/properties.json) + регенерация [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/CropArea/styleToken.scss).
  - `touch-action: none/auto`, `@media (forced-colors: active)` и `cursor: default` для `--disabledTop/Right/Bottom/Left`.
  - `event.button !== 0` guard и отмена drag при переходе `disabled` в `true` в [CropAreaEvents.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CropArea/CropAreaEvents.ts).
  - Clamping к `[minCandidate, maxCandidate]` в `moveSingle()` и `Math.max(0, ...)` в `toCoordinate()` в [CropAreaPosition.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CropArea/CropAreaPosition.ts).
- **Некритичные `P3` наблюдения**: в `disabled` scrim-фон `__move` остаётся видимым при скрытой границе `__crop`; `role`/`aria-label` задаются потребителем явно (на демо `17/18` без `role`, `10/18` без `aria-label`).

## 4. Активный журнал дефектов и регрессий

Активных дефектов нет (`0 ❌`). Все ранее зафиксированные регрессии (`TC-RSP-002`, `TC-INT-002`, `TC-INT-001` / `P1-F1`, `TC-INT-003` / `P1-F2`) **закрыты и перепроверены ✅**.
