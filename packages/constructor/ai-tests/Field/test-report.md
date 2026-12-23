# Test Report: `D1Field` (`Field`)

## 1. Executive Summary

- **Компонент:** `D1Field` (`packages/d1/src/components/Ui/Field`) → конструктор `@dxtmisha/constructor` (`packages/constructor/src/constructors/Field`)
- **URL стенда:** `http://localhost:3001/component-field?cb=3` (`packages/demo/src/pages/components/DemoFieldPage.vue`)
- **Спецификация:** [test-cases.md](./test-cases.md)
- **Ревизия приложения:** `6915ca5ee` + рефакторинг корневого элемента `Field` (`div` вместо `label`, внутренний `<label for="...">` только на `.d1-field__body__title__label__text`, делегирование клика по `.d1-field__body` на `[data-input]`), `flex-shrink: 0` для `&__left`/`&__right`, увеличенный зазор `Filled`, документация `counterTop` (только `classic`), обёртка `<D1Skeleton :active="interactiveSkeleton">` в `DemoFieldPage.vue`. Пакеты `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны.
- **Дата прогона:** 2026-12-22 (UTC+7; 14:46+07:00)
- **Окружение:** Chromium (встроенный browser subagent), macOS, Light/Dark (`html.d1-dark`), LTR/RTL (`html[dir="rtl"]`), без авторизации и backend-запросов.
- **Покрытие матрицы браузеров:** **Chromium** — все `12` сценариев; Firefox, WebKit и реальные мобильные браузеры не запускались.
- **Сводка результатов (`12` сценариев):**
  - ✅ Passed: **11** (`TC-VIS-002`, `TC-VIS-003`, `TC-INT-001`, `TC-INT-002`, `TC-INT-003`, `TC-BND-001`, `TC-RSP-001`, `TC-RSP-002`, `TC-RSP-003`, `TC-A11Y-001`, `TC-LOG-001`)
  - ❌ Failed: **0**
  - ⚠️ Warning / Partial: **1** (`TC-VIS-001`)
  - ⏭️ Skipped / Blocked: **0**
- **Главные подтверждённые исправления этой регрессии:**
  1. **`TC-INT-002` (`FAIL-001`) — ✅ RESOLVED:** все `83/83` `.d1-field` имеют корень `DIV` без атрибута `for`; клик по `.d1-field__cancel` очищает значение и логирует `type: "cancel"` без перезаписи на `type: "click"`; клик по пустой зоне `.d1-field__body` переводит фокус на `[data-input]`.
  2. **`TC-A11Y-001` — ✅ PASS:** `innerText` и `textContent` `<label for="...">` на `Leading & Trailing Icons` (`"Leading & Trailing Icons"`) и `Cancel Auto (Shown)` (`"Cancel Auto (Shown)"`) больше **не содержат** лигатуры иконок (`search`, `visibility`, `close`).
  3. **`TC-VIS-001` (`Filled` и `flex-shrink: 0`) — подтверждено:** `Filled` показывает чёткий вертикальный зазор между `Filled` и `Filled value` (`5px` верхний отступ label внутри `body` `h=48px`, label `y=357.5..375.5`, `inputCenterY=376.5`); слоты `.d1-field__body__scoreboard__left`/`__right` (`L`, `T`) сохраняют `20×24px` на `1440`, `768`, `375` и `320px`.
  4. **`TC-INT-001` (`counterTop`) — подтверждено:** счётчик `11 / 50` отображается в `classic` и скрыт в остальных стилях (осознанное поведение, зафиксировано в JSDoc и wiki).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Light / LTR desktop rendering (`1440×900`) | ⚠️ | Все 6 стилей (`Classic`, `Basic`, `Boxed`, `Tonal`, `Filled`, `Outlined`) имеют корень `DIV`, `for=null`, чёткий рендеринг; в `Filled` вертикальный зазор label↔value исправлен и хорошо читается (`body` `h=48px`, label `h=18px`, `5px` top offset); 24 палитры чёткие (`white` рамка сливается с белым фоном). **Оставшиеся наблюдения:** `Price` (`$ 199.00Tax incl.`) и `Slots` (`Slot contentCAP`) — `0px` зазор перед `caption` (оставлено как есть по решению разработчика); в демо `Slots` одновременно заданы `label="Label prop"` и `<template #label>` (`Label propCustom Label Slot`); в `Basic`/`Boxed`/`Tonal` при `isValue` плавающая метка скрыта (`textHide`). | ![TC-VIS-001-styles](./screenshots/TC-VIS-001-styles-light-ltr.png) ![TC-VIS-001-styles-bottom](./screenshots/TC-VIS-001-styles-bottom-light-ltr.png) ![TC-VIS-001-prefix-slots](./screenshots/TC-VIS-001-prefix-slots-light-ltr.png) ![TC-VIS-001-palettes](./screenshots/TC-VIS-001-palettes-light-ltr.png) |
| `TC-VIS-002` | Dark theme (`html.d1-dark`) | ✅ | Высокий контраст меток, рамок, значений и вспомогательных сообщений во всех 6 стилях; `Filled` и `Outlined` читаются чётко. | ![TC-VIS-002](./screenshots/TC-VIS-002-desktop-dark-ltr.png) |
| `TC-VIS-003` | RTL mode (`html[dir="rtl"]`) | ✅ | Выравнивание справа (`--d1-field-sys-left/right/title: 23px`, `Basic: 16px`), кнопка `Back` (`→`), вырез `Outlined`/`Focused`/`Selected` справа без двойных углов. На `Cancel Auto (Shown)` (`cancelBox x=453.2, w=24`, `--d1-field-sys-right: 51px`) и `Cancel Always` (`cancelBox x=196.2, w=24`, `--d1-field-sys-right: 51px`) кнопка `×` слева **не перекрывает текст** (в ширине `241px` label усекается слева `...ncel Auto (Shown)`). **Примечания:** кадр `TC-VIS-003-styles-rtl.png` снят в момент переключения LTR→RTL, поэтому на `Classic`/`Boxed` видны мимолётные вертикальные следы перехода рамки (в установившемся предыдущем кадре их не было); в `Price` bidi выносит точку (`.Tax incl199.00 $`). | ![TC-VIS-003-styles](./screenshots/TC-VIS-003-styles-rtl.png) ![TC-VIS-003-styles-bottom](./screenshots/TC-VIS-003-styles-bottom-rtl.png) ![TC-VIS-003-cancel](./screenshots/TC-VIS-003-cancel-rtl.png) |

### INT — Интерактивность и состояния

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Interactive style cycle & state toggles | ✅ | Все переключатели (`Focus`, `Selected`, `Warning`, `Validation` с приоритетом над warning, `Force Show`, `Loading` со спиннером, `Disabled`, `Readonly`, `Blur`, `Skeleton`) обновляют классы, атрибуты и `State` JSON. `Counter Top` показывает `11 / 50` в `classic` и скрывает в остальных стилях (осознанное поведение). После оборачивания в `<D1Skeleton :active="interactiveSkeleton">` (`DemoFieldPage.vue:715`) кнопка `Skeleton` включает `.d1-skeleton--active.d1-skeleton--visible[aria-busy="true"][inert]` и отрисовывает серые полосы скелетона; повторное нажатие полностью снимает классы/атрибуты и возвращает поле (`aria-busy="false"`, `isSkeleton: false`). | ![TC-INT-001-counter-top](./screenshots/TC-INT-001-counter-top-classic.png) ![TC-INT-001-states](./screenshots/TC-INT-001-interactive-states.png) ![TC-INT-001-skeleton](./screenshots/TC-INT-001-interactive-skeleton-on.png) |
| `TC-INT-002` | Scoreboard click, cancel clear, body click focus delegation, and blocked actions | ✅ | `Interactive Field` (`outlined`): корень `DIV`, `for=null` (`#ui-10194`). Клик по `.d1-field__cancel` сбрасывает значение (`"Hello Field" → ""`) и записывает `clickLite` с `{"type":"cancel","value":"Hello Field","detail":{"source":"demo-field"}}` (перезапись на `type:"click"` устранена!). Клик по `<label>` и неинтерактивному краю `.d1-field__body` фокусирует `#ui-10194` (и `#ui-10009` на `classic`). `Blocked Disabled Field` и `Readonly Field` удерживают `Blocked Click Count: 0`, у readonly `0` иконок `cancel`. Примечание: в демо кнопки стрелок Carousel/Stepper не привязаны к обработчику, поэтому значения `"Slide 1"` / `"42"` не меняются. | - |
| `TC-INT-003` | Form integration & lifecycle mount/unmount | ✅ | Пустая отправка блокируется (`required`); `test@example.com` отправляется (`Form submitted (test@example.com)`); `Reset Form` сбрасывает поле и статус (`Form reset`); `Toggle Mount` корректно размонтирует и монтирует поле (`1 → 0 → 1`). | - |

### BND — Граничные случаи

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Empty/whitespace labels, `0` props, long text, XSS, RTL box, narrow `240px` | ✅ | Пустой `label=""` (`#ui-10238`) и пробельный `label="   "` (`#ui-10243`) рендерят `<span>` (`innerLabelCount=0`, `labelsForIdCount=0`). Числовой `:id="0" :label="0"` рендерит `<label for="0">0</label>` и `0 / 0 / 0 / 0 / 0 / 10`. XSS-строки экранируются (`xssImgCount=0`, `pageImgCount=0`). Длинный label усекается многоточием; встроенный `dir="rtl"` блок и узкий контейнер `240px` (`w=214px, h=92px`) не вызывают переполнения. | ![TC-BND-001](./screenshots/TC-BND-001-boundaries.png) |

### RSP — Адаптивность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Tablet `768×1024` | ✅ | `bodyW=768`, `htmlW=768`, `mainRight=752`, `maxFieldRight=752`, `overflowPx === 0`; слоты `L`/`T` сохраняют `20×24px`. | ![TC-RSP-001](./screenshots/TC-RSP-001-tablet-768x1024.png) |
| `TC-RSP-002` | Mobile `375×812` | ✅ | `bodyW=375`, `htmlW=375`, `mainRight=363`, `maxFieldRight=363`, `overflowPx === 0`; слоты `L`/`T` сохраняют `20×24px`. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-375x812.png) |
| `TC-RSP-003` | Narrow mobile `320×568` | ✅ | `bodyW=320`, `htmlW=320`, `mainRight=308`, `maxFieldRight=308`, `overflowPx === 0`; слоты `L`/`T` сохраняют `20×24px` (не сжимаются), усекается `Slot contentC...`. | ![TC-RSP-003](./screenshots/TC-RSP-003-mobile-320x568.png) ![TC-RSP-003-slots](./screenshots/TC-RSP-003-slots-320px.png) |

### A11Y — Доступность

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | ARIA bindings, `aria-describedby`, `aria-invalid`, IDs, clean `<label>`, keyboard focus | ✅ | Все `83/83` `.d1-field` имеют корень `DIV` (`0` корней `LABEL`). `Leading & Trailing Icons` (`#ui-10133`): `input.labels.length=1`, `innerText`/`textContent` строго `"Leading & Trailing Icons"` (без `"search"`/`"visibility"`). `Cancel Auto (Shown)` (`#ui-10136`): `"Cancel Auto (Shown)"` (без `"close"`). `#demo-field-a11y`: `aria-describedby` связывает все 4 существующих ID (`prefix`, `suffix`, `helper`, `counter`), label `"Accessible Identifiers"`. `#101` (`classic`): корень `DIV`, `FieldLabel` `<label for="101">`, внутренний `.d1-field__body__title` имеет `aria-hidden="true"`, `aria-invalid="true"`, `aria-describedby="demo-field-a11y-validation"`. `Tab` переводит фокус `#demo-field-a11y → #101`. | - |

### LOG — Состояние рантайма

| ID | Scenario | Status | Actual Result | Screenshot |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Console and network health | ✅ | `50` сетевых запросов, `0` ответов со статусом `>= 400`, `0` ошибок консоли в HUD. | - |

---

## 3. Engineering and UX Audit

1. **Рефакторинг `<label>` → `<div>` полностью закрыл обе проблемы:**
   - `FAIL-001` (`TC-INT-002`): дублирующий синтетический клик `<label>` на `<input>` исчез на уровне корневой причины; `cancel` срабатывает ровно один раз с `type: "cancel"`.
   - `TC-A11Y-001`: сырой `innerText`/`textContent` тега `<label for="...">` теперь полностью очищен от текстовых лигатур Material Symbols (`search`, `visibility`, `close`).
2. **Пустые/пробельные метки и число `0`:** `FieldElement.labelTag` корректно рендерит `<span>` для `""` / `"   "` и `<label for="0">` для `:label="0"` / `"0"`.
3. **Зазор `Filled` и не-сжимаемые слоты:** `Filled` визуально аккуратен (`sys.title.shift = calc(sys.shift * 1.25)`, `sys.title.scale = 0.75`); слоты `L`/`T` (`flex-shrink: 0`) не сжимаются даже на `320px`.
4. **Наблюдения по демо-фикстуре (не дефекты компонента):**
   - `DemoFieldPage.vue:654-660`: переданы одновременно `label="Label prop"` и `<template #label>` (`Label propCustom Label Slot`).
   - Кнопки стрелок в демо не подключены к состоянию.
   - *(Исправлено: `Interactive Field` обёрнут в `<D1Skeleton :active="interactiveSkeleton">` на строке 715.)*
5. **Примечание по `TC-VIS-003`:** при мгновенном динамическом переключении `dir="ltr" → "rtl"` на `Classic`/`Boxed` виден мимолётный след перехода `border-radius`/`border-inline-*` (в установившемся предыдущем кадре границы чистые).
6. **Ограничения покрытия:** проверялся только Chromium; Firefox, WebKit, нативные мобильные браузеры, автоматический axe-скан, количество console warnings (не выводится в HUD) и Core Web Vitals не измерялись.

---

## 4. Active Failure and Regression Log

Активных сбоев нет.

### [FAIL-001] `TC-INT-002` — Повторное событие `click`/`clickLite` с `type: "click"` после клика по `.d1-field__cancel` — **RESOLVED (2026-12-22)**

- **Исправление:** корневой элемент не-`classic` `Field` переведён с `<label for="...">` на `<div>`, `<label for="...">` обёрнут строго вокруг `.d1-field__body__title__label__text` (для непустых меток, включая `0`/`'0'`), а клики по неинтерактивным областям `.d1-field__body` делегируются на `[data-input].focus()` ([FieldElement.ts](../../src/constructors/Field/FieldElement.ts), [FieldDesign.tsx](../../src/constructors/Field/FieldDesign.tsx)).
- **История:**
  - `2026-12-22 13:44` — ❌ FAIL (ревизия `6915ca5ee`): клик по `.d1-field__cancel` перезаписывал событие на `type: "click"`.
  - `2026-12-22 14:28` — ✅ PASS (пересобраны `@dxtmisha/constructor` и `@dxtmisha/d1`): `83/83` `.d1-field` имеют корень `DIV`, клик по `.d1-field__cancel` очищает поле и оставляет `clickLite` с `type: "cancel"`.

## Прогон 2026-12-23
Headless Chrome (Puppeteer), `http://localhost:3001/component-field`; iOS Simulator `iPhone 17`, iOS `27.3`. Firefox и настольный Safari не проверялись.

| ID | Статус | Результат | Снимок |
| --- | --- | --- | --- |
| `TC-VIS-001` | ⚠️ | 6 стилей и состояния отрисованы; `199.00Tax incl.` без зазора. | - |
| `TC-VIS-002` | ✅ | Тёмная тема. | ![dark](./screenshots/TC-VIS-002-dark.png) |
| `TC-VIS-003` | ✅ | RTL: префикс и суффикс зеркалятся. | ![rtl](./screenshots/TC-VIS-003-rtl-prefix.png) |
| `TC-VIS-004` | ✅ | После правки подписи не перечёркнуты. | ![forced](./screenshots/TC-VIS-004-forced-colors.png) |
| `TC-INT-002` | ✅ | Очистка даёт одно событие с `type: "cancel"`. | - |
| `TC-INT-004` | ✅ | До правки `1, 2, 3`; после `10, 11, 12, 11`. | - |
| `TC-INT-005` | ✅ | До правки отступы `0px`; после `107px` / `83px`. | ![before](./screenshots/TC-INT-005-before-fix.png) |
| `TC-INT-006` | ✅ | Значение `5` не меняется. | - |
| `TC-RSP-001…003` | ✅ | `1440`, `375`, `320`: 85 видимых полей, горизонтальной прокрутки нет. Автопроверка пересечений отметила только RTL-поле; по снимку это ложное срабатывание. | - |
| `TC-A11Y-001` | ✅ | 86 полей: нет битых `aria-describedby`, повторных `id` и полей без имени. | - |
| iOS | ✅ | Страница и состояния отрисованы в Safari. | - |
| `TC-LOG-001` | ✅ | Ошибок в консоли `0`. | - |

`TC-INT-001`: счётчик при `Counter Top` в `outlined` пропадает (открытое `P2`). `TC-INT-003` и `TC-BND-001` в этом прогоне не повторялись.

**Повторная проверка после правок:** `Counter Top` в `outlined` оставляет счётчик `11 / 50` снизу (`TC-INT-001` ✅), в `classic` счётчик в метке; длинный placeholder при ширине `260px` обрезается многоточием (`TC-BND-001`, часть про длинный placeholder ✅). Тесты `938/938`.

Повторный прогон: в `readonly` стрелки бледные, с `aria-disabled`, вне обхода `Tab`.
