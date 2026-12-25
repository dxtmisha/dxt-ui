# Отчёт визуального и функционального тестирования: Modal (`D1Modal`)

## 1. Executive Summary

- **Целевой компонент:** `D1Modal` (`packages/d1/src/components/Ui/Modal/`) ← `Modal` / `ModalAbstract` / `ModalDesign` / `ModalDesignAbstract` (`packages/constructor/src/constructors/Modal/`)
- **Демонстрационная страница:** [`DemoModalPage.vue`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoModalPage.vue) (`http://127.0.0.1:4173/component-modal`)
- **Спецификация тестов:** [`test-cases.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Modal/test-cases.md)
- **Дата и время последнего регрессионного прогона:** `2026-12-26 01:25 +07:00` *(полная регрессия после исправления всех `P1`–`P3`, оптимизации `ModalAbstract.ts` и пересборки `constructor` + `d1`)*
- **ОС:** macOS (Apple Silicon)
- **Проверенные браузеры и движки:**
  - **Встроенный браузер (`browser` subagent):** живая интерактивная проверка при `1440×900` (`Basic`, `Bars & Actions`, `Image Left`, `Nested Modals`)
  - **Chrome (Blink):** `159.0.8154.113` (`{ channel: 'chrome' }`) — полная матрица (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `767×900`, `375×812`, `320×568`), Light + Dark (`.d1-dark`), `forced-colors: active`, `prefers-reduced-motion: reduce`, `dir="rtl"`, `axe-core` WCAG 2.2 AA, `requestAnimationFrame` motion + прерывание перехода, CDP IME `isComposing`
  - **Firefox (Gecko):** `162.0.1` — `1440×900` и `375×812`
  - **WebKit:** `27.2` — `1440×900` и `375×812`
  - **iOS Simulator:** *на текущей машине недоступен (`xcrun simctl` / iOS Simulator отсутствует) — проверка в iOS Simulator не выполнялась.*
- **Итог покрытия (29 кейсов):** **29 ✅ Passed / 0 ⚠️ Warning / 0 ❌ Failed / 0 ⏭️ Skipped**
- **Статус дефектов:** Все 5 ранее провалившихся кейсов (`TC-VIS-003`, `TC-VIS-004`, `TC-INT-004`, `TC-A11Y-001`, `TC-A11Y-002`) исправлены и повторно подтверждены как **✅ Passed** во всех назначенных браузерах.

---

## 2. Базовая матрица результатов

### VIS — Визуальный рендеринг и соответствие дизайн-системе

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовое отображение модального окна (Chrome, Firefox, WebKit, встроенный браузер, `1440×900`) | ✅ | Центрированный диалог (`768×228px`) поверх полупрозрачного скрима, кнопка `×` (`32×32px`) в правом верхнем углу; идентичный чистый рендер в Chrome, Firefox (`768px`), WebKit (`768px`) и встроенном браузере | ![Chrome](./screenshots/TC-VIS-001-chrome-basic-light.png) ![Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png) ![WebKit](./screenshots/TC-VIS-001-webkit-1440x900.png) |
| `TC-VIS-002` | Все слоты (`#title`, `#header`, `#default`, `#footer`), `Bars & Actions` и `Hidden Bars & Actions` | ✅ | В `All Slots` отрендерены все 4 подкласса (`__title`, `__header`, `__body`, `__footer`); в `Bars & Actions` активны `D1Bars` и `D1Actions`, кнопка `×` окна скрыта (`barsBackHide=false`); в `Hidden` оба подкомпонента отсутствуют в DOM | ![All Slots](./screenshots/TC-VIS-002-chrome-all-slots.png) ![Bars & Actions](./screenshots/TC-VIS-002-chrome-bars-actions.png) |
| `TC-VIS-003` | Предустановленные ширины `sm`, `md`, `lg`, `xl`, `auto` (Chrome, Firefox, WebKit) | ✅ | Chrome: `sm=512px`, `md=768px`, `lg=1024px`, `xl=1280px`, **`auto=607px`** (`--d1-window-width: auto`); Firefox: `sm=512px`, **`auto=608px`**; WebKit: `sm=512px`, **`auto=608px`**. `width="auto"` корректно подстраивается под содержимое | ![Width SM](./screenshots/TC-VIS-003-chrome-width-sm.png) ![Width Auto](./screenshots/TC-VIS-003-chrome-width-auto.png) |
| `TC-VIS-004` | Позиции изображения (`top`, `left`) и проброс `imageAttrs` | ✅ | `top` (`flex-direction: column`, `768×256px`), `left` (`flex-direction: row`, `256×204px`), а в `Image Object & imageAttrs` проп `coordinator: [10, 10, 10, 10]` корректно применился к `D1Image` (`background-position: 50% 50%; background-size: auto 125%`) | ![Image Left](./screenshots/TC-VIS-004-chrome-image-left.png) ![Image Attrs](./screenshots/TC-VIS-004-chrome-image-imageAttrs.png) |
| `TC-VIS-005` | Полноэкранный режим (`fullscreen`) и скрытие кнопки закрытия (`closeButton: false`) | ✅ | `Fullscreen`: `1440×900px`, `border-radius: 0px`; `Hide Close Button`: `.d1-window__close` отсутствует в DOM | ![Fullscreen](./screenshots/TC-VIS-005-chrome-fullscreen.png) |
| `TC-VIS-006` | Dark Mode (`.d1-dark`), контрастность и `forced-colors: active` | ✅ | Dark Mode: чистый тёмный фон, контрастный текст, `0` нарушений контраста `axe-core`; при `forced-colors: active` поверхность `.d1-window__body` получает `outline: 2px solid` (`CanvasText`) | ![Dark Mode](./screenshots/TC-VIS-006-chrome-dark-bars-actions.png) |
| `TC-VIS-007` | Поддержка RTL (`dir="rtl"`) | ✅ | В `Image Left` изображение зеркалируется вправо, кнопка `×` переносится к левому краю (`closeOnLeftHalf: true`), `overflowX: false` | ![RTL](./screenshots/TC-VIS-007-chrome-rtl.png) |

### INT — Функциональное поведение и переходы состояний

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Открытие с клавиатуры (`Enter`), закрытие (`Escape`, `×`, `classesWindow.close`, клик по скриму) и возврат фокуса | ✅ | Все 4 способа закрывают окно, снимают `inert`/`aria-hidden` с `#app` и возвращают фокус на `Open Basic Modal` (Chrome, Firefox, WebKit) | — |
| `TC-INT-002` | `persistent`, `closeOnEsc: false`, `autoClose`, `disabled` | ✅ | `persistent` игнорирует `Escape` и клик по скриму, закрывается явной кнопкой; `closeOnEsc: false` игнорирует `Escape`; `autoClose` закрывается кликом по телу; `disabled` не открывается | — |
| `TC-INT-003` | Управляемые модели (`v-model:open`, `v-model:model-open`) и Expose API | ✅ | Внешние кнопки `v-model:open`, `v-model:model-open`, а также `toOpen`, `toClose`, `setOpen`, `toggle`, `getId()`, `getOpen()`, `getControl()`, `getWindowElement()` синхронизируются корректно | — |
| `TC-INT-004` | Последовательность событий и отсутствие дублей | ✅ | Одиночная эмиссия без дублей: открытие → `update:open:true \| update:modelOpen:true \| window:{open:true}`; закрытие → `update:open:false \| update:modelOpen:false \| window:{open:false}`; все события `bars*` и `actions*` доставляются корректно | — |
| `TC-INT-005` | Вложенные модальные окна (изоляция `Escape` и счётчик `inert`) | ✅ | Chrome, Firefox, WebKit и встроенный браузер: при 2 открытых модалках первый `Escape` закрывает **только** внутреннюю (`openCount: 1`, `#app` остаётся `inert`), второй `Escape` закрывает внешнюю (`openCount: 0`, `inert` снят) | ![Nested Open](./screenshots/TC-INT-005-chrome-nested-open.png) |
| `TC-INT-006` | Реальный ввод (`D1Input`) и защита IME (`isComposing: true`) | ✅ | Ввод `"Nguyen Van A"` в `D1Input` внутри диалога успешен; `Escape` с `isComposing: true` (при активной CDP IME-композиции) не закрывает диалог (`openCount: 1`); обычный `Escape` закрывает | — |
| `TC-INT-007` | Покадровый анализ анимации (`rAF`), прерывание перехода и `prefers-reduced-motion` | ✅ | Собрано 33 кадра (`display → preparation → open → hide → close`, 6 промежуточных значений `opacity`, валидные размеры); серия прерываний через `40ms` чисто завершается (`remainingOpen: 0`, `appInert: false`); при `reducedMotion: 'reduce'` `transitionDuration: 0.0001s` | — |
| `TC-INT-008` | Подавление возврата фокуса (`disableFocusReturn`) | ✅ | После закрытия фокус остаётся на `document.body` и не возвращается на кнопку-триггер | — |
| `TC-INT-009` | `inDom: true` и условное монтирование `v-if` | ✅ | `In-DOM Modal` сохраняется в DOM после закрытия; `Unmount Modal` корректно удаляет экземпляр без `inert`-утечек, повторный `Mount Modal` восстанавливает работу | — |

### BND — Граничные случаи и устойчивость

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Длинный скроллируемый контент (18 параграфов) | ✅ | Внутренний `[data-window-body]` скроллится (`scrollHeight: 1032 > clientHeight: 704`, `scrollTop: 200`), заголовок и футер остаются на месте | ![Long Scroll](./screenshots/TC-BND-001-chrome-long-scroll.png) |
| `TC-BND-002` | Числовой `0` в `barsLabel` и `actionsList` | ✅ | `D1Bars` отображает `"0"`, `D1Actions` рендерит кнопки `["0", "OK"]` | — |
| `TC-BND-003` | XSS, Unicode и неразрывная строка (52 символа) | ✅ | `hasInjectedImg: false`, текст `<img src=x onerror=alert(1)>` экранирован, Unicode `Tiếng Việt / Кириллица / 🚀🔥✨` корректен, `overflowX: false` | — |
| `TC-BND-004` | Пробельный `barsLabel="   "` и узкий контейнер `240px` | ✅ | Пробельный `barsLabel` не создаёт пустой `D1Bars` (`hasBars: false`), триггер и модалка работают без переполнения | — |

### RSP — Адаптивность и устройства

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Матрица вьюпортов `1920`, `1440`, `1024`, `768`, `375`, `320` (Chrome, Firefox, WebKit) | ✅ | На всех 6 вьюпортах `pageOverflowX: false`, `modalFitsViewport: true` (`1920: 768px`, `1024: 768px`, `768: 736px`, `375: 351px`, `320: 296px`); Firefox и WebKit на `375×812` — `mobileFits: true` | ![Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png) ![Chrome 320](./screenshots/TC-RSP-001-chrome-320x568.png) ![Firefox 375](./screenshots/TC-RSP-001-firefox-375x812.png) ![WebKit 375](./screenshots/TC-RSP-001-webkit-375x812.png) |
| `TC-RSP-002` | Переключение адаптивного `imagePosition="adaptiveMd"` (`767px` vs `768px`) | ✅ | При `767px` `flexDirection: "column"` (изображение сверху), при `768px` `flexDirection: "row"` (изображение слева) | — |
| `TC-RSP-003` | WCAG 1.4.12 Text Spacing на `320×568` | ✅ | При увеличенных интервалах (`line-height: 1.5`, `letter-spacing: 0.12em`, `word-spacing: 0.16em`) `modalOverflowX: false`, `modalFitsViewport: true` | — |

### A11Y — Доступность и инклюзивное взаимодействие

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `axe-core` WCAG 2.2 AA (Light & Dark, закрытая страница и 3 открытых модальных окна) | ✅ | **0 нарушений компонента** на `Basic Modal` (`#title` слот), `Bars & Actions Modal` (Light & Dark) и `AlertDialog Role`. *(Предсуществующие проблемы самой демо-страницы `document-title` и `heading-order` на `#ui-10007` к компоненту не относятся.)* | — |
| `TC-A11Y-002` | Семантика ARIA и целостность ID (`role`, `aria-modal`, `aria-labelledby`, `aria-describedby`) | ✅ | `Basic Modal` (`#title`): `aria-labelledby="ui-10009"` (`labelledbyTargetExists: true`), `aria-describedby: null` (нет висящих ссылок); `Bars & Actions` и `AlertDialog`: оба ID существуют и связаны корректно | — |
| `TC-A11Y-003` | Фокус-трап (`Tab` / `Shift+Tab`), `inert` фона и возврат фокуса | ✅ | Начальный фокус внутри диалога, 8×`Tab` и `Shift+Tab` полностью зациклены внутри (`tabAllInside: true`, `shiftTabInside: true`), `#app` получает `inert` + `aria-hidden="true"`, возврат фокуса на триггер подтверждён в Chrome, Firefox и WebKit | — |
| `TC-A11Y-004` | Размер интерактивных целей (WCAG 2.2 SC 2.5.8 ≥ 24×24px) | ✅ | Кнопка закрытия `×`: `32×32px`; кнопка «Назад» и помощь в `Bars`: `32×32px`; кнопки `Actions`: `80–97×48px` — все ≥ `24×24px` | — |

### LOG — Консоль, события и здоровье рендеринга

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Консоль, ошибки JS, Vue warnings и сетевые запросы | ✅ | Chrome, Firefox, WebKit: **0 `console.error`, 0 Vue warnings, 0 `pageerror`, 0 `requestfailed`** | — |
| `TC-LOG-002` | Чистота teardown после закрытия всех окон | ✅ | Chrome, Firefox, WebKit: `remainingOpen: 0`, `remainingInert: 0`, `bodyOverflow: "visible"` | — |

---

## 3. Инженерный и UX-аудит

- Все критические и серьёзные дефекты (`width="auto"`, `imageAttrs`, двойная эмиссия `update:open`/`update:modelOpen`, висящие `aria-labelledby`/`aria-describedby` и `aria-dialog-name`) устранены на архитектурном уровне без костылей.
- Поведение `D1Modal` полностью консистентно в Chrome (Blink), Firefox (Gecko), WebKit и встроенном браузере, с нулём ошибок консоли, валидными ARIA-связями и чистым teardown `inert`.

---

## 4. Журнал дефектов и история регрессий

### ✅ Resolved (`2026-12-26 01:19 +07:00`)

1. **`TC-VIS-003` (`width="auto"` = `768px`):** исправлено в [`packages/d1/src/components/Ui/Modal/properties.json`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Modal/properties.json#L19-L24) + перегенерация `dxt-ui` и сборка `d1`. Регрессия: Chrome `607px`, Firefox `608px`, WebKit `608px` (fullscreen `1440×900` сохранён).
2. **`TC-VIS-004` (`imageAttrs` игнорировался):** исправлено в [`Modal.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/Modal.ts#L49) + сборка `constructor`/`d1`. Регрессия: `background-position: 50% 50%; background-size: auto 125%`.
3. **`TC-INT-004` (двойная эмиссия `update:open`/`update:modelOpen`):** исправлено в [`ModalAbstract.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts#L107-L113). Регрессия: строго по 1 событию `update:open` и `update:modelOpen` на открытие и на закрытие.
4. **`TC-A11Y-001` & `TC-A11Y-002` (`aria-dialog-name` и висящие ARIA ID):** исправлено в [`ModalAbstract.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts#L114-L135), [`ModalDesignAbstract.tsx`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalDesignAbstract.tsx#L164-L179) и [`Dialog.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog/Dialog.ts#L140-L155). Регрессия: `labelledbyTargetExists: true`, `ariaDescribedby: null`, `0` нарушений `axe-core` в Light и Dark.

Активных нерешённых дефектов нет (`0 ❌`).
