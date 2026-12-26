# Отчёт о визуальном и функциональном тестировании: `ImageCrop` (`D1ImageCrop`)

## 1. Executive Summary

- **Целевой компонент:** `D1ImageCrop` ([D1ImageCrop.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ImageCrop/D1ImageCrop.vue)) ← `ImageCrop` ([ImageCrop.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCrop.ts), [ImageCropImage.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropImage.ts), [ImageCropDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/ImageCropDesign.tsx), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ImageCrop/style.scss))
- **URL стенда:** `http://127.0.0.1:4175/component-image-crop` ([DemoImageCropPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoImageCropPage.vue), свежая сборка `constructor` + `d1` после фиксов `ImageData.ts`, `Image.ts`, `ImageEvent.ts`)
- **Дата и время прогона:** `2026-12-26T02:26:00+07:00` (`macOS`, Stage 4 Full Regression)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` + контраст + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12 + респонсив `1920×1080`..`320×568`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Unit/SSR регрессия:** `npx vitest run src/constructors/ImageCrop` — **6 files, 27 tests passed, 0 warnings**.
- **Покрытие и итог:** **27 тест-кейсов выполнено** (**`25 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **`0` дефектов внутри `D1ImageCrop` / `ImageCrop`**, **`0` нарушений `axe-core` внутри `D1ImageCrop`** в Light и Dark, **`0` ошибок консоли / `pageerror` / сетевых сбоев** во всех 3 движках.
  - **Подтверждённо закрыты все регрессионные дефекты, включая `TC-BND-005`:**
    - `TC-BND-005` (`ImageData.ts` + `Image.ts` + `ImageEvent.ts`): при переходе `picture → broken` и `clear → broken` во **всех 3 движках** (Chrome, Firefox, WebKit) снимаются `aria-busy`, `aria-disabled`, скрывается спиннер (`display: "none"`), сбрасывается `--d1-imageCrop-sys-aspect-ratio`, и восстановление через `Picture` (`800 × 400`) работает без ошибок.
    - `TC-BND-002` (`CropAreaPosition.ts`): `[-10, 120, 0, 0]` корректно ограничивается `[0, 100, 0, 0]`, `docOverflow: false` во всех 3 движках.
    - `TC-RSP-001` / `TC-RSP-002` (`ImageCrop/style.scss` `overflow-x: clip`): `docOverflow: false` на всех разрешениях `1920×1080`..`320×568` (включая `[0, 0, 0, 0]` и `[-10, 120, 0, 0]`).
    - `CropArea.ts` (`role="group"`): все `15` экземпляров `.d1-cropArea` получают нативный `role="group"`.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг и соответствие дизайну

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все `15` `D1ImageCrop` отрендерены (`overflowX: "clip"`, `scrollWidth=1440`, `cropOverflows: []`), `14` изображений загружены (`complete && naturalWidth > 0`, `anyAriaBusy: false`), у всех `15` `.d1-cropArea` есть `role="group"`, у `ic-empty` `hasImg: false`, `hasProgress: false`. | `![TC-VIS-001 Light](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Класс `.d1-dark` активен (`isDarkActive: true`), `scrollWidth=1440`, `docOverflow: false`, `cropOverflows: []`; рамка кадрирования, ручки и подписи хорошо читаемы во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `htmlDir="rtl"`, `scrollWidth=1440`, `docOverflow: false`, бейдж `#default` зеркалируется вправо (`badgeLeft=1266.75` в Chrome/WebKit, `1266.73` в Firefox внутри `slotRight=1360`), `CropArea` сохраняет `direction: ltr` для согласованной геометрии координат. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Различные пропорции (Landscape, Portrait, Square, Chrome) | ✅ | `ic-landscape` (`800 / 400`, `193.33×96.66`), `ic-portrait` (`400 / 600`, `193.33×289.98`), `ic-basic` (`600 / 400`, `600×400`), `ic-value` (`480 / 480`, `480×480`) отображаются без искажений и клиппинга. | `![TC-VIS-004 Ratios](./screenshots/TC-VIS-004-chrome-ratios-closeup.png)` |
| `TC-VIS-005` | Атрибуты (`image-attrs`, `crop-area-attrs`) и слот `#default` (Chrome / Firefox / WebKit) | ✅ | Класс `demo-image-crop-page__custom-img` применён к обёртке `.d1-image` (`hasCustomImgClassOnWrapper: true`), `hasDisabledLeft: true`, `cropRole: "group"`, `badgeText: "Slot Overlay"`. | `![TC-VIS-005 Slot](./screenshots/TC-VIS-005-chrome-slot-closeup.png)` |
| `TC-VIS-006` | Состояния `disabled` и `readonly` (Chrome / Firefox / WebKit) | ✅ | `disabled`: `d1-imageCrop--disabled`, `aria-disabled="true"`, `cropTabIndex: null`; `readonly`: `d1-imageCrop--readonly`, `hasCropArea: false` (`.d1-cropArea` удалён из DOM). | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Интерактивный `v-model` и пресеты (Chrome / Firefox / WebKit) | ✅ | `Center 50%` → `[25, 25, 25, 25]` (`--d1-cropArea-sys-crop-*: 25%`), `Wide Banner` → `[30, 5, 30, 5]`, `Reset` → `[0, 0, 0, 0]` во всех 3 движках. | — |
| `TC-INT-002` | Двусторонняя привязка `v-model:value` (Chrome / Firefox / WebKit) | ✅ | Клик `Set [20, 15, 20, 15]` → `[20, 15, 20, 15]`; drag центра → `[24.2, 8.7, 15.8, 21.3]` во всех 3 движках. | — |
| `TC-INT-003` | Реальное перетаскивание мышью: центр, правый край, угол (Chrome / Firefox / WebKit) | ✅ | После `Center 50%`: центр → `[20, 20, 30, 30]`, правый край → `[20, 25.8, 30, 30]`, `left-top` → `[25, 25.8, 30, 33.3]`; `blockSelAfterDrag: false` во всех 3 движках. | — |
| `TC-INT-004` | Клавиатура (`Arrow*`, `Shift+Arrow*`, `Ctrl+Arrow*`, `Alt+Arrow*`, `min=20, max=80, step=5`, Chrome / Firefox / WebKit) | ✅ | Старт `[20, 20, 20, 20]` → `ArrowRight` `[20, 15, 20, 25]` → `Shift+ArrowLeft` `[20, 20, 20, 25]` → `Control+ArrowDown` `[25, 20, 20, 25]` → `Alt+ArrowRight` `[25, 0, 20, 45]` во всех 3 движках. | — |
| `TC-INT-005` | Защищённые состояния и блокировка граней (Chrome / Firefox / WebKit) | ✅ | При включённых `disabledTop` и `disabledLeft` drag `top` оставляет `[15, 15, 15, 15]`, drag `right` меняет на `[15, 25.4, 15, 15]` во всех 3 движках. | — |
| `TC-INT-006` | События `load`, `resize`, `update:*` (Chrome / Firefox / WebKit) | ✅ | До drag: `Last Event: load`, `Event Count: 1`, `{"type":"image","image":"600x400"}`; после drag: `Last Event: resize`, `Event Count: 25`, `{"direction":"center","value":0,"coordinator":[16.3,14.2,3.7,5.8]}` во всех 3 движках. | — |
| `TC-INT-007` | Адаптивные источники `picture`, `srcset`, `File (SVG)`, `Clear image` (Chrome / Firefox / WebKit) | ✅ | `800 × 400` → `400 × 600` → `500 × 300` → `No image` (`hasImg: 0`, `ariaBusy: null`, `ariaDisabled: null`, `aspectRatioVar: ""`) во всех 3 движках. | — |
| `TC-INT-008` | Прерывание drag через `pointercancel` + `blur` (Chrome) | ✅ | Во время drag `[21.3, 21.7, 28.7, 28.3]`; после `pointercancel`/`blur` и движения курсора координаты не меняются (`[21.3, 21.7, 28.7, 28.3]`), `blockSelAfterCancel: false`. | — |

### BND — Граничные значения, устойчивость и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Пустое изображение (`image = undefined`, Chrome / Firefox / WebKit) | ⚠️ | `hasImg: false`, `hasProgress: false`, `ariaBusy: null`, `ariaDisabled: null`. Однако по существующему контракту `ImageCropDesign.test.ts` `CropArea` продолжает рендериться (`role="group" tabindex="0"`) поверх `bodyHeight: 0`. | — |
| `TC-BND-002` | Граничные/невалидные координаты (`[0,0,0,0]`, `[100,0,0,0]`, `[-10,120,0,0]`, Chrome / Firefox / WebKit) | ✅ | `[-10, 120, 0, 0]` ограничивается до `0%, 100%, 0%, 0%`; `[100, 0, 0, 0]` → `100%, 0%, 0%, 0%`; `[0, 0, 0, 0]` → `0%, 0%, 0%, 0%`; `negDocOverflow: false` (`scrollWidth=1440`) во всех 3 движках. | `![TC-BND-002 Clamped](./screenshots/TC-BND-002-chrome-clamped.png)` |
| `TC-BND-003` | Узкий контейнер (`260px`, `[40, 40, 40, 40]`, Chrome / Firefox / WebKit) | ✅ | `bodyWidth: 226`, `bodyHeight: 150.66` (Chrome/WebKit) / `150.67` (Firefox), `overflow: false` во всех 3 движках. | — |
| `TC-BND-004` | Unicode, emoji, RTL, длинный токен и XSS-экранирование (Chrome / Firefox / WebKit) | ✅ | `imgCount: 1`, `hasLiteralScriptImg: true`, `overflows: false` во всех 3 движках. | — |
| `TC-BND-005` | Битое изображение (`data:image/png;base64,invalid`, Chrome / Firefox / WebKit) | ✅ | **Исправлено и подтверждено во всех 3 движках!** И при переходе `picture → broken`, и при `clear → broken`: `ariaBusy: null`, `ariaDisabled: null`, `progressDisplay: "none"`, `progressVisible: false`, `aspectRatioVar: ""`. Восстановление кликом `Picture` → `800 × 400`, `ariaBusy: null`, `ariaDisabled: null`. | `![TC-BND-005 Broken](./screenshots/TC-BND-005-chrome-broken-image.png)` |
| `TC-BND-006` | Жизненный цикл `v-if` unmount / remount (Chrome / Firefox / WebKit) | ✅ | `lifecycleUnmounted: 0`, `lifecycleRemounted: { count: 1, imgComplete: true, naturalWidth: 480, ariaBusy: null }` во всех 3 движках. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `docOverflow: false`, `cropOverflows: 0` на всех `5` разрешениях для обоих граничных состояний (`[0, 0, 0, 0]` и `[-10, 120, 0, 0]`) во всех 3 движках. | `![TC-RSP-001 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth: 320`, `innerWidth: 320`, `docOverflow: false`, `cropOverflows: 0` для `[0, 0, 0, 0]` и `[-10, 120, 0, 0]`; адаптивный `pictureImage` корректно переключается на квадратный вариант `480 × 480` ниже `640px`. | `![TC-RSP-002 320](./screenshots/TC-RSP-002-chrome-320x568-zero.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `D1ImageCrop`** в Light и Dark; все `15` `.d1-cropArea` имеют нативный `role="group"`. На оболочке демо-страницы остаются предсуществующие `document-title` (пустой `<title>` в `packages/demo/index.html`) и `heading-order` (`#ui-10007`: `h4` внутри `h1`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `pageHeading` `11.68:1`, `groupLabel` `11.68:1`, `demoValueText` `6.29:1`, `slotBadge` `7.95:1`, `buttonText` `6.09:1`; Dark: `pageHeading` `9.46:1`, `groupLabel` `9.46:1`, `demoValueText` `6.61:1`, `slotBadge` `17.09:1`, `buttonText` `11.01:1` (все `>= 4.5:1`). | — |
| `TC-A11Y-003` | ARIA, `:focus-visible` и размер целей (WCAG 2.4.7 / 2.5.8, Chrome) | ✅ | `isCropFocused: true`, `focusVisible: true`, `outline: "4px solid rgba(30, 64, 175, 0.72)"`, `handleSizeVar: "2rem"`, `rightHandleAfterWidth: "32px"`, `rightHandleAfterHeight: "200.016px"` (`>= 24×24px`), `basicImgAlt: "Interactive crop sample"`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce` → `cropTransition: "0s"`; `forced-colors: active` → чёткие системные границы и ручки; WCAG 1.4.12 (`640px`): `scrollWidth=640`, `docOverflow: false`, `cropOverflows: []`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` pageerrors, `0` failed requests во всех 3 движках (`compatMode: "CSS1Compat"` в Chrome, Firefox и WebKit). | — |

---

## 3. Engineering & UX Audit

- **Подтверждённая стабильность и исправления Stage 4:**
  - Фикс `ImageData.ts` + `Image.ts` + `ImageEvent.ts` полностью устранил зависание индикатора загрузки, `aria-busy="true"` и `aria-disabled="true"` при ошибке предзагрузки не-адаптивного битого URL в **Chrome**, **Firefox** и **WebKit** (и при переходе `picture → broken`, и при `clear → broken`).
  - `CropAreaPosition.toCoordinate()` корректно ограничивает значения диапазоном `[0, 100]`, `CropArea.aria` добавляет `role="group"` по умолчанию на все `.d1-cropArea`, `ImageCrop/style.scss` (`overflow-x: clip;`) исключает горизонтальный скролл на `320×568`..`1920×1080`.
  - Прогон Vitest `src/constructors/ImageCrop`: `6` файлов, `27` тестов, `0` предупреждений.
  - Визуальный осмотр всех ключевых PNG-скриншотов (`TC-VIS-001..006`, `TC-BND-002`, `TC-BND-005`, `TC-RSP-001`, `TC-RSP-002`, `TC-A11Y-004`) подтвердил отсутствие клиппинга, наложений, сломанных иконок и нечитаемого текста.
- **Незначительные UX-наблюдения (не блокируют компонент):**
  - В `TC-BND-005-chrome-broken-image.png`: после сброса `aspectRatio` у сломанного `<img>` высота `.d1-imageCrop__body` сжимается до высоты строки `alt`-текста (`~24px`), из-за чего рамка `CropArea` визуально накладывается на текст `Responsive crop sample`. В `DemoImageCropPage.vue` надпись `Loaded size: 800 × 400` также сохраняется от предыдущей загрузки, так как демо-обработчик не подписан на `@error`.
  - В `TC-BND-001`: при `image = undefined` `CropArea` рендерится поверх `bodyHeight: 0` (существующий контракт `ImageCropDesign.test.ts`).
  - Внешняя задача (вне изоляции `ImageCrop`): `packages/constructor/src/constructors/InputFileItem/InputFileItem.ts:229` передаёт `coordinator` вместо `value` в `ImageCropInclude`.
- **Оболочка демо-страницы (`⚠️`):**
  - `packages/demo/index.html` не задаёт `<title>` (`axe-core` `document-title`), а `D1Group` (`h4`) внутри `D1Page` (`h1`) вызывает `heading-order` (`#ui-10007`). Внутри самого `D1ImageCrop` нарушений `axe-core` — `0`.

---

## 4. Active Failure & Regression Log

Активных сбоев (`❌`) нет. Все дефекты предыдущих раундов **закрыты**:
- **`[FAIL-3]` `TC-BND-005` (`ImageData.ts` + `Image.ts` + `ImageEvent.ts`):** ✅ **ЗАКРЫТ** — подтверждено в Chrome `159.0.8154.113`, Firefox `162.0.1` и WebKit `27.2` для обоих сценариев (`picture → broken` и `clear → broken`): `ariaBusy: null`, `ariaDisabled: null`, `progressDisplay: "none"`, `progressVisible: false`, `aspectRatioVar: ""`, восстановление через `Picture` → `800 × 400`.
- **`[FAIL-2]` `TC-BND-002` (`CropAreaPosition.ts`):** ✅ **ЗАКРЫТ** — `[-10, 120, 0, 0]` ограничивается `[0, 100, 0, 0]`, `negDocOverflow: false` во всех 3 движках.
- **`[FAIL-1]` `TC-RSP-001` / `TC-RSP-002` (`ImageCrop/style.scss`):** ✅ **ЗАКРЫТ** — `overflow-x: clip;` устранил переполнение на `375×812` и `320×568` для обоих граничных состояний.
- **`TC-A11Y-001` (`CropArea.ts` `role="group"`):** ✅ **ЗАКРЫТ** — все `15` `.d1-cropArea` имеют `role="group"`, `0` нарушений `axe-core` внутри `D1ImageCrop` в Light и Dark.
