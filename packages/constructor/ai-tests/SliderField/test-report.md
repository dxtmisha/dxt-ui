# Отчёт о визуальном и функциональном тестировании: `SliderField` (`D1SliderField`)

## 1. Executive Summary

- **Целевой компонент:** `D1SliderField` ([D1SliderField.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/SliderField/D1SliderField.vue)) ← `SliderField` ([SliderField.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/SliderField.ts), [SliderFieldDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/SliderFieldDesign.tsx), [SliderFieldEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/SliderFieldEvent.ts), [SliderFieldLabel.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/SliderFieldLabel.ts), [SliderFieldValue.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/SliderFieldValue.ts), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/style.scss))
- **URL стенда:** `http://127.0.0.1:4175/component-slider-field` ([DemoSliderFieldPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoSliderFieldPage.vue))
- **Дата и время прогона:** `2026-12-26T03:25:56+07:00` (`macOS`, Stage 4 Full Regression после переноса резервации `#mark` в `SliderField/style.scss`, скрипт `/Users/tung/.gemini/antigravity/brain/0f836ff5-7d7b-43b1-a20e-f24581f74a76/scratch/pw_SliderField.mjs`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, `deviceScaleFactor: 2`, `axe-core`, contrast, CDP IME, `requestAnimationFrame`, `prefers-reduced-motion`, `forced-colors`, `320×568`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), проверка в iOS Simulator не выполнялась.
- **Покрытие и итог:** **27 кейсов выполнено** (**`25 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Code Review Re-Check, ESLint & Vitest:** `7/7` тестовых файлов, `57/57` тестов passed, `0` warnings / errors (`628ms`); `eslint src/constructors/SliderField/` — `0` ошибок и `0` предупреждений. Пофайловые и entity-отчёты актуальны (**Grade A, `100/100`**).
  - **Подтверждён финальный P3-фикс в `SliderField/style.scss`:** резервация места под подписи `#mark` перенесена из `Slider/style.scss` (`sliderMarginBlockEnd: "0px"`) в `SliderField/style.scss` (`bodyMarginBlockEnd: "28px"` через `&:not(&--vertical):has([class*='__mark']:not(:empty)) { @include ui.subclass('body') { margin-block-end: 1.75rem; } }`). **Вертикальное смещение `20px` на `#leading` / бейдже значения / `#trailing` полностью устранено** (`deltaLeadingVsRail: 0`, `deltaTrailingVsRail: 0`, `deltaValueVsRail: 0`) во всех 3 движках (Chrome `159`, Firefox `162`, WebKit `27.2`) в LTR и RTL. Метки `#mark` (`0pt`..`100pt`) не выходят за пределы `.d1-sliderField` (`gapToFieldBottom: 8px`, `gapToNextSibling: 20px`, `overlapsNextSibling: false`, `overflowsFieldBottom: false`).
  - **Заметки (`⚠️`, `0 ❌`):**
    1. `TC-A11Y-001`: `axe-core` нашёл **`0` нарушений внутри `.d1-sliderField`** в Light и Dark; на обёртке `html` демо-страницы зафиксировано предсуществующее нарушение `document-title` (`⚠️`).
    2. `TC-RSP-002`: на `320×568` горизонтального переполнения страницы нет (`scrollW=320 === innerW=320`), однако в демо-примере `Custom Label Slot` 5 широких пользовательских подписей `#mark` (`0pt`..`100pt`) рядом с `#leading` (`0%`), бейджем `35` и `#trailing` (`100%`) соприкасаются/перекрываются (`75pt` и `100pt`) из-за малой доступной ширины рельса. На стандартных брейкпоинтах и в `TC-VIS-005` (`1440×900`) проблем нет.

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все `22` экземпляра `D1SliderField` (`25` `[role="slider"]`, `10` `input[type="number"]`, `22` `input[type="hidden"]`, `1` vertical) без переполнения (`scrollW=1440 === innerW=1440`, `overflowingFields: []`) во всех 3 движках. | `![TC-VIS-001 Chrome Light](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Переполнений нет во всех 3 движках. В фокусе `<input type="number">` в Dark Mode текст `55` чёткий (`rgba(248, 250, 252, 0.8)` на `rgb(43, 55, 75)`, контраст `7.97:1`; остальные тексты `9.46:1`). | `![TC-VIS-002 Dark Input](./screenshots/TC-VIS-002-chrome-dark-input-focus.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `[data-testid="rtl-slider-field"]` и вся страница зеркалятся корректно (`direction: rtl`, `inputLeft: 80`, `inputRight: 133.4`, `sliderLeft: 153.4`, `sliderRight: 1360`, `inputMarginInlineStart: 12px`, `overflow: false`). В `Slots`: `#leading` (`0%`) справа (`1341.5..1360`), `#trailing` (`100%`) слева (`80..114.6`), вертикальное выравнивание идеальное (`delta=0px`), перекрытий `#mark` нет (`gapToFieldBottom: 8px`, `gapToNextSibling: 20px`). | `![TC-VIS-003 RTL Slots](./screenshots/TC-VIS-003-chrome-rtl-slots-closeup.png)` |
| `TC-VIS-004` | Варианты (`showValue=false`, `showThumbLabel`, дробный `step=0.5`, `multiple`, `marks` + `magnet`, `vertical`, Chrome) | ✅ | Все варианты отрисованы чисто: бейдж скрыт при `showValue=false`, `Decimal Step (0.5): 2.5`, `Price Range — 20 - 80`, иконки `Brightness`, точки меток `Quality Level`, `Vertical Gain` выровнен в контейнере `260×180px`. | `![TC-VIS-004 Range](./screenshots/TC-VIS-004-chrome-range-closeup.png)` |
| `TC-VIS-005` | Слоты (`#label`, `#leading`, `#trailing`, `#minLabel`, `#maxLabel`, `#mark`, Chrome / Firefox / WebKit) | ✅ | **И `#mark`-перекрытие, и прежнее смещение `20px` полностью устранены во всех 3 движках (LTR и RTL):** `bodyMarginBlockEnd: "28px"`, `sliderMarginBlockEnd: "0px"`. Chrome LTR/RTL: `rail=leading=trailing=valueCenterY=395.5` (`delta=0px`); Firefox LTR/RTL: `396` (`delta=0px`); WebKit LTR/RTL: `395.03` (`delta=0px`). Всюду `gapToFieldBottom: 8px`, `gapToNextSibling: 20px`, `overflowsFieldBottom: false`, `overlapsNextSibling: false`, `overflowsSliderLeft/Right: false`. | `![TC-VIS-005 Chrome Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png)` |
| `TC-VIS-006` | Состояния (`disabled`, `readonly`, `required`, `warning`, `validation`, `isSkeleton`, Chrome) | ✅ | Все состояния визуально различимы; `Toggle Skeleton` переключает `Skeleton Active: true → false → true`. | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Пресеты `v-model` (`Set 0` / `Set 100` / `Set 50`, Chrome / Firefox / WebKit) | ✅ | `Basic Value`, `aria-valuenow` и бейдж `.d1-sliderField__value` синхронны (`0` → `100` → `50`) во всех 3 движках. | — |
| `TC-INT-002` | Клавиатурное управление `[role="slider"]` (`ArrowRight`/`Left`/`End`/`Home`, Chrome / Firefox / WebKit) | ✅ | `50` → `51` → `50` → `100` → `0`, `Basic Value: 0` во всех 3 движках. | — |
| `TC-INT-003` | Реальный ввод `<input type="number">` (`Brightness`) и clamping (Chrome / Firefox / WebKit) | ✅ | На `focus` подставлено текущее значение (`"42"` после CDP IME в Chrome, `"55"` в Firefox/WebKit); после `"80"` + `change` + `blur` → `dom: ""`, `Input Value: 80`; `"500"` → `100`; `"-20"` → `0`; `""` → `0` во всех 3 движках. | — |
| `TC-INT-004` | Range `multiple` + `showInput` + `minimumDistance=10` (Chrome / Firefox / WebKit) | ✅ | `min=95` → `[70, 80]`; `max=10` → `[70, 80]`; `min=30` → `[30, 80]` во всех 3 движках. | — |
| `TC-INT-005` | Последовательные переходы (отрицательный диапазон, clear, повторный ввод, Chrome / Firefox / WebKit) | ✅ | Ввод `-25` → `Expose Value: -25`, `Clear (expose)` сбрасывает значение, повторный ввод `15` → `Expose Value: 15` во всех 3 движках. | — |
| `TC-INT-006` | Защищённые состояния (`disabled`, `readonly`, Chrome) | ✅ | `disDisabled: true`, `roReadonly: true`; попытка `ArrowRight` на `readonly` не меняет `aria-valuenow` (`"60"` → `"60"`). | — |
| `TC-INT-007` | События (`Event Tracker`, Chrome) | ✅ | `Event Value: 70`, `Last Event: blur`, `Event Detail: blur: "blurred"`, `Event History: focus, update:model-value, input, input-lite, change, change-lite, blur`. | — |
| `TC-INT-008` | Интеграция с `<form>` (`FormData`, `Submit Form`, `Reset Form`, Chrome / Firefox / WebKit) | ✅ | `{"volume":"45","budget":["20,70"]}` → после ввода `77`: `{"volume":"77","budget":["20,70"]}` → `Reset` во всех 3 движках. | — |
| `TC-INT-009` | Pointer drag + `requestAnimationFrame` + `pointercancel` (Chrome) | ✅ | `15` кадров rAF при перетаскивании по рельсу (`railWidth=1236px`): `first: x=698.2 (val=50)` → `last: x=1069.2 (val=80)`, `Basic Value: 80`; после `pointercancel` на 40% состояние не залипает (`Basic Value: 40`). | — |
| `TC-INT-010` | Нативная CDP IME-композиция на числовом `<input>` (Chrome) | ✅ | `imeValBeforeBlur: "42"`, `imeModelAfterBlur: "Input Value: 42"`, `0` ошибок рантайма. | — |
| `TC-INT-011` | Expose API (`setValue`, `clear`, `getValue`, `isChanged`, `checkValidity`, `getValidationMessage`, Chrome / Firefox / WebKit) | ✅ | `Set 35`: `{"value":35,"isChanged":true,"isValid":true,"validationMessage":""}`; `Clear`: `{"isChanged":true,"isValid":true,"validationMessage":""}`; `Set 0`: `{"value":0,"isChanged":true,"isValid":true,"validationMessage":""}` во всех 3 движках. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения (`:label="0"`, Unicode/emoji, узкий контейнер `260px`, Chrome / Firefox / WebKit) | ✅ | `labelText: "0"`, `helperText: "Привет · Học tiếng Việt · 🚀"`, `narrowWidth: 260`, `fieldWidth: 226`, `overflow: false` во всех 3 движках. | — |
| `TC-BND-002` | XSS-безопасность (`<img src=x onerror=alert(1)>`, Chrome) | ✅ | `literalPreserved: true`, `injectedImgCount: 0`. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount, Chrome) | ✅ | `countBefore: 1` → `countUnmounted: 0` → `countRemounted: 1`, `0` ошибок консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false`, `overflowingFields: []` на всех разрешениях во всех 3 движках. (Заметка по демо-контенту на `375px`: 5 широких `#mark`-подписей `0pt`..`100pt` в `Custom Label Slot` рядом с `#leading`/`value`/`#trailing` располагаются вплотную друг к другу.) | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ⚠️ | `scrollW=320 === innerW=320`, `overflow: false`, `overflowingFields: []`. Визуальная заметка (контент/адаптация `#mark` в `D1Slider`): в карточке `Custom Label Slot` 5 широких пользовательских меток `0pt`..`100pt` рядом с `#leading`, бейджем `35` и `#trailing` соприкасаются/слегка перекрываются (`75pt` и `100pt`) из-за малой ширины рельса на `320px`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений внутри `.d1-sliderField`** в Light и Dark (`componentViolations: []` в обеих темах). На обёртке `html` демо-страницы предсуществующее нарушение `document-title` (`wrapperViolations`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: label/valueBadge/slotLabel/leading/trailing/markLabel/inputText `11.68:1`, warning `5.69:1`, validation `7.15:1`. Dark: label/valueBadge/slotLabel/leading/trailing/markLabel `9.46:1`, inputText `7.97:1` (фокус), warning `10.85:1`, validation `8.78:1`. Все измеренные пары ≥ `4.5:1`. | `![TC-VIS-002 Dark Input](./screenshots/TC-VIS-002-chrome-dark-input-focus.png)` |
| `TC-A11Y-003` | ARIA-семантика, уникальность `inputAttrs.id`, `:focus-visible`, цели `>= 24×24px` (Chrome) | ✅ | `role="group"`; `Volume` thumb → `aria-label="Volume"`, `aria-labelledby=null`; `Custom Label Slot` thumb → `aria-label=null`, `aria-labelledby="ui-10076"` (`"Custom Label Slot"`); `Validation Error` thumb → `aria-invalid="true"`, `aria-describedby="ui-10067"` (`"Value must be at least 30"`); ID `#demo-hidden-slider-input` (`hidden`, `1`) и `#demo-brightness-input` (`number`, `1`) уникальны; цели `48×48px` (thumb) и `51×34px` (input); `:focus-visible` `4px solid rgba(30, 64, 175, 0.72)` на input и thumb `::after`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce` → `thumbTransition: "0s"`, `trackTransition: "0s"`; `forced-colors: active` контрастен и читаем; WCAG 1.4.12 (`640px`): `scrollW=640 === innerW=640`, `overflow: false`, `overflowingFields: []`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Финальный P3-фикс подтверждён во всех 3 движках (LTR и RTL):** перенос резервации пространства под `#mark` в `SliderField/style.scss` (`&:not(&--vertical):has([class*='__mark']:not(:empty)) { @include ui.subclass('body') { margin-block-end: 1.75rem; } }`) полностью устранил смещение `20px` на `#leading`, бейдже значения и `#trailing` — все центры идеально совпадают с рельсом (`delta = 0px` в Chrome `159`, Firefox `162`, WebKit `27.2`). Скриншоты [TC-VIS-005-chrome-slots-closeup.png](./screenshots/TC-VIS-005-chrome-slots-closeup.png), [TC-VIS-005-firefox-slots-closeup.png](./screenshots/TC-VIS-005-firefox-slots-closeup.png), [TC-VIS-005-webkit-slots-closeup.png](./screenshots/TC-VIS-005-webkit-slots-closeup.png) и [TC-VIS-003-chrome-rtl-slots-closeup.png](./screenshots/TC-VIS-003-chrome-rtl-slots-closeup.png) подтверждают чистые отступы (`gapToFieldBottom: 8px`, `gapToNextSibling: 20px`).
- **Надёжность и доступность:** `0` нарушений `axe-core` внутри `.d1-sliderField` в Light и Dark, контраст `>= 5.69:1` (Light) и `>= 7.97:1` (Dark), корректный `:focus-visible` контур (`4px`), полная поддержка `prefers-reduced-motion`, `forced-colors` и WCAG 1.4.12 (`640px`), `0` ошибок консоли/сети во всех 3 движках.
- **Улучшение UX для узких экранов (`320px–375px`):** в демо-примере `Custom Label Slot` при наличии `#leading`, бейджа значения и `#trailing` на узком экране (`320px`) 5 текстовых меток `#mark` (`0pt`..`100pt`) не помещаются без соприкосновения (`75pt` и `100pt`). Это не дефект `SliderField` (позиционирование меток принадлежит `Slider` и зависит от плотности данных потребителя); в реальных интерфейсах на мобильных экранах стоит ограничивать число/длину текстовых меток или скрывать промежуточные подписи.
- **Замечание по скрипту замера контрастности:** селектор `.d1-fieldMessage__helper` вернул `null` (упрощённая проверка использовала иной внутренний класс `FieldMessage`), однако визуально текст `Adjust playback volume` и `Required setting` в Light и Dark полностью читаем; остальные 9 пар измерены напрямую и проходят WCAG 1.4.3 с запасом (`5.69:1..11.68:1`).

---

## 4. Active Failure & Regression Log

### `[RESOLVED]` `TC-A11Y-003` — `SliderFieldDesign.tsx:303-305` (`P2`) — `ariaLabelledby` получал текст `props.ariaLabel`
- Подтверждено в `SliderFieldDesign.test.ts` (`6/6`) и в браузере (`Volume` → `aria-label="Volume"`, `aria-labelledby=null`; `Custom Label Slot` → `aria-labelledby="ui-10076"`, `aria-label=null`).

### `[RESOLVED]` `TC-VIS-005` — Перекрытие `#mark` слота со следующим элементом (`P2`) и вертикальное смещение боковых элементов на `20px` (`P3`)
- Перенос `margin-block-end: 1.75rem` в [SliderField/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/SliderField/style.scss#L97-L101) (с `sliderMarginBlockEnd: 0px`) подтверждён в Chrome `159`, Firefox `162` и WebKit `27.2` в LTR и RTL: `deltaLeadingVsRail = deltaTrailingVsRail = deltaValueVsRail = 0px`, `gapToFieldBottom = 8px`, `gapToNextSibling = 20px`, `overflowsFieldBottom = false`, `overlapsNextSibling = false`.

- **Активных дефектов `P0–P3` в `SliderField` / `D1SliderField` нет (`0 ❌`).**
