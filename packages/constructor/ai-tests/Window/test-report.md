# Отчёт визуального и функционального тестирования: Window (`D1Window`)

## 1. Краткое резюме

- **Цель тестирования:** `packages/constructor/src/constructors/Window`
- **Реализация UI:** `packages/d1/src/components/Ui/Window/D1Window.vue` *(собранный бандл `packages/constructor/dist/window.js` от `2026-12-20T14:47`, т.к. пересборка не выполнялась по правилу Build Execution Guard)*
- **Демо-страница:** `http://localhost:3002/component-window` (`packages/demo/src/pages/components/DemoWindowPage.vue`)
- **Спецификация:** [test-cases.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Window/test-cases.md)
- **Дата и время прогона:** `2026-12-22T00:50–01:03+07:00`
- **Окружение:** встроенный Chromium-webview (macOS), светлая тема, `dir="ltr"`, viewport `1440×900`, `768×1024`, `375×812`, `320×568`. *(Firefox, WebKit и нативный Safari не запускались.)*
- **Примечание о среде:** при первом запуске dev-сервера внутри песочницы Nitro SSR получил `EPERM` (`HTTP 500`); после перезапуска сервера с разрешением локального порта страница загрузилась с `HTTP 200` (`0` ошибок сети из `50` запросов).
- **Сводка (18 кейсов, включая SSR):**
  - ✅ Пройдено: **13**
  - ⚠️ Частично / замечание: **4** (`TC-VIS-002` — `aria-controls` отсутствует в закрытом состоянии по контракту `open.inDom`, `TC-VIS-005` — текст лигатуры `"los"` в кнопке `×` без загрузки шрифта `Material Symbols` + `widthMatch` задаёт `min-width`, `TC-INT-003` — фикстура угловых триггеров частично перекрывает кнопки страницы, `TC-A11Y-001` — `aria-modal="true"` на `role="menu"`)
  - ❌ Провалено: **1** (`TC-INT-006` — `Escape` перестаёт работать после отменённого `beforeClosing`, подтверждает `P1` баг в `WindowEsc.ts:160-166`)

---

## 2. Базовая матрица

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Обзор страницы (`1440×900`) | ✅ | `HTTP 200`, `h1="Window"` (`114.19×40`), `html`/`body` `1425×4594`, горизонтального переполнения нет, все секции отображены ровно. | ![TC-VIS-001](./screenshots/TC-VIS-001-overview-chromium-1440x900.png) |
| `TC-VIS-002` | Базовый `Window` и слоты (`1440×900`) | ⚠️ | `.d1-window[data-status="open"]`: `role="dialog"`, `aria-modal="true"`, тело `768×204` (`md`), затемнённый скрим, `#title`/`#default`/`#footer` присутствуют, фон получил `inert` + `aria-hidden`. Замечание: в закрытом состоянии `aria-controls` равен `null` (ставится только пока окно `inDom`, согласно `Window.ts:414`). | ![TC-VIS-002](./screenshots/TC-VIS-002-modal-chromium-1440x900.png) |
| `TC-VIS-003` | Адаптивные режимы (`menu`, `modalDynamic`, `actionSheetRight`, `actionSheetBottom`, `fullscreen`, `static`) | ✅ | `menu` открывается под триггером (`menuSizeMultiplier: 0.5` → `384px` для `md`) без скрима; `modalDynamic` `768×172` на `y=774`; `actionSheetRight` `768×1232` справа; `actionSheetBottom` `1129×172` снизу; `fullscreen` `1129×1232`; `static` `768×96` в потоке документа. | ![menu](./screenshots/TC-VIS-003-menu-chromium-1440x900.png) ![drawer](./screenshots/TC-VIS-003-drawer-chromium-1440x900.png) |
| `TC-VIS-004` | Размеры (`auto`/`sm`/`md`/`lg`/`max`/`420×260px`) и `alignment` | ✅ | `auto=344.10×52.48`, `sm=512×256`, `md=768×384`, `lg=1022.63×511.32`, `max=1079.56×1182.42`, `custom=420×260`. Все 6 проверенных выравниваний (`topLeft`, `topFull`, `rightFull`, `bottomFull`, `leftFull`, `bottomRight`) спозиционированы корректно. | — |
| `TC-VIS-005` | Анатомия: `divider`, `closeButton`, `dense`, `scrollbar`, `image`, `widthMatch` | ⚠️ | Тело `768×198`, кнопка закрытия `32×32` (`aria-label="Dismiss"`), `imagePosition="left"` (`128×96`), `imageSize="half"` (`384×120`). **Визуальное наблюдение (подтверждено на скриншоте):** внутри круглой кнопки `×` текст лигатуры `close` шрифта `Material Symbols Outlined` обрезан до `"los"` (шрифт не загрузился/не применился в webview-среде). Также `widthMatch` задаёт `min-width`, поэтому меню может расширяться шире триггера (`296.15px`). | ![TC-VIS-005](./screenshots/TC-VIS-005-anatomy-chromium-1440x900.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Вложенные окна, каскадное меню (3 уровня), `Escape` LIFO | ✅ | `Nested Windows`: `Escape` закрыл сначала дочернее (`2 → 1`), затем родительское (`1 → 0`). `Cascade Menu`: открыты 3 уровня (`openL3=3`), клик по `Keep L2 Open (block)` удержал меню (`openAfterBlock=2`), `Escape` закрыл оставшиеся (`0`). | — |
| `TC-INT-002` | `persistent`, `autoClose`, `contextmenu`, `disabled` | ✅ | `persistent`: клик по скриму добавил `.d1-window--persistent` и не закрыл окно, `Escape` заблокирован, `Explicit Close` закрыл. `autoClose`: клик внутри закрыл меню. `contextmenu`: левый клик не открыл, правый клик открыл, `Escape` закрыл. `disabled`: клик не открыл окно. | — |
| `TC-INT-003` | Угловое позиционирование меню (флипы у краёв) | ⚠️ | Все 5 угловых меню (`Top-Left Y`, `Top-Right Y/X`, `Bottom-Left Y`, `Bottom-Right Y`) развернулись внутрь вьюпорта и не вышли за границы. Замечание по демо-странице: слой `.demo-window-page__corners` (`z-index: 20`) визуально перекрывает кнопки под ним (`focus + Enter` открыл все триггеры чисто). | ![TC-INT-003](./screenshots/TC-INT-003-corner-chromium-1440x900.png) |
| `TC-INT-004` | Трекинг скролла страницы и вложенного контейнера | ✅ | При прокрутке страницы на `150px` триггер сместился `y=688 → 538` (`-150px`); при прокрутке `.demo-window-page__scroll-box` на `100px` — `y=592 → 492` (`-100px`). Меню в обоих случаях осталось привязанным к триггеру. | — |
| `TC-INT-005` | `embedded`, `inDom`, `v-if`, переключение `staticMode` | ✅ | `embedded`: рендерится внутри родителя (`embInParent=2`, `embInTeleport=0`). `inDom`: DOM-узел остаётся в `[data-window-teleport]` после закрытия (`1 → 1 → 1`). `v-if`: `1 → 0 → 1`. `staticMode` переключается между inline и overlay. | — |
| `TC-INT-006` | Хуки, `v-model:open`, `expose`, события | ❌ | **Дефект (`WindowEsc.ts:160-166`):** при `Allow Close: false` нажатие `Escape` оставило `Guarded Window` открытым, но после переключения на `Allow Close: true` (кнопка `Allow & Close`) повторное нажатие `Escape` **не закрыло окно** (`visAfterEscWhenTrue=true`); закрылось только по клику `Try Close`. `v-model:open`, `expose` (`toOpen`, `toggle`, `getId`, `getOpen`, `hasControl`) и события (`window`) отработали корректно. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые значения, `0`, длинный текст, Unicode/emoji, XSS, узкий контейнер | ✅ | `0` отображается; Unicode/emoji (`Привет / Học tiếng Việt / 🚀`) и 80 `'A'` переносятся корректно; `<img src=x onerror=alert(1)>` экранирован как текст (`xssImgCount=0`, `xssScriptCount=0`); узкое статическое окно `206×296` внутри `240px` контейнера без переполнения. | ![TC-BND-001](./screenshots/TC-RSP-003-narrow-chromium-320x568.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет (`768×1024`) | ✅ | `htmlBox.width=753 <= 768` (переполнения нет); `Adaptive: actionSheet` `753×1024`. | — |
| `TC-RSP-002` | Мобильный (`375×812`) | ✅ | `htmlBox.width=360 <= 375`; `actionSheet` открывается снизу (`360×172`, `y=644.22`) со скруглённым верхом; `Open Modal` `336×276`; `Adaptive: menu` помещается во вьюпорт. | ![TC-RSP-002](./screenshots/TC-RSP-002-mobile-chromium-375x812.png) |
| `TC-RSP-003` | Узкий мобильный (`320×568`) | ✅ | `htmlBox.width=305 <= 320` в закрытом и открытом состояниях; длинный/XSS-диалог `279.43×373.89` аккуратно вписан в экран. | ![TC-RSP-003](./screenshots/TC-RSP-003-narrow-chromium-320x568.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | ARIA роли и `aria-modal` (`dialog`, `alertdialog`, `menu`) | ⚠️ | `dialog` и `alertdialog` (`aria-labelledby`, `aria-describedby`, блокировка `Escape`) работают корректно. **Дефект (`Window.ts:367`):** окно с `role="menu"` выставляет `aria-modal="true"` при `bodyInertCount=0` (фон интерактивен). | — |
| `TC-A11Y-002` | Клавиатура, focus trap, возврат фокуса, `disableFocusReturn`, `ArrowDown` | ✅ | Открытие по `Enter`, циклическая ловушка `Tab` (`Confirm → Cancel → Confirm → Cancel`), возврат фокуса на триггер по `Escape`. `disableFocusReturn` отключает возврат фокуса. `ArrowDown` открывает меню с клавиатуры. | — |
| `TC-A11Y-003` | `inert` и `aria-hidden` на фоне | ✅ | В `Open Modal` фон получает `inert` и `aria-hidden`; в `Non-Inert Background` и `role="menu"` `inert` отсутствует. *(Отдельный P1-кейс модального окна с `<input>` как первым фокусируемым элементом не представлен в демо и подтверждён статически в `WindowHidden.ts:149`.)* | — |

### LOG — Консоль, сеть и SSR

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, ошибки JS и сеть | ✅ | После перезапуска сервера без `EPERM`: `0` ошибок консоли (`ConsoleErrors: 0`), `0` упавших сетевых запросов из `50`. *(Отдельно `console.warn` изолированный webview API не выводит.)* | — |
| `TC-LOG-002` | SSR-изоморфизм (`Window.ssr.test.ts`) | ✅ | `5/5` passed в окружении `node` без `window`/`document`/`requestAnimationFrame`. | — |

---

## 3. Инженерный и UX-аудит

- **Компонент (`Window` / `D1Window`):**
  - Вёрстка, тени, скругления, отступы, адаптивность (`1440`/`768`/`375`/`320`), перенос неразрывного текста, Unicode и экранирование XSS работают чисто.
  - Два реальных бага из код-ревью **воспроизведены вживую в Chromium**:
    1. `WindowEsc.ts:160-166` — потеря обработчика `Escape` после отклонённого `beforeClosing` (`TC-INT-006`).
    2. `Window.ts:367` — `aria-modal="true"` на немодальном `role="menu"` (`TC-A11Y-001`).
  - В `TC-VIS-005` кнопка `×` в `32×32` обрезает raw-лигатуру `"close"` до `"los"`, поскольку шрифт `Material Symbols Outlined` не подгрузился/не отрендерился в среде (рекомендуется проверить загрузку локальных шрифтов/fallback SVG-иконок и отсутствие риска показа сырого текста лигатуры при сбое внешнего Google Fonts CDN).
- **Демо-стенд (`DemoWindowPage.vue`):**
  - Фиксированные угловые триггеры (`.demo-window-page__corners`, `z-index: 20`) перекрывают основные кнопки страницы при включённом режиме углов — это дефект демо-фикстуры, не компонента.
  - Не хватает демо-сценария модального окна с `<input>` как первым фокусируемым элементом (для живой проверки `WindowHidden.ts:149`), а также сценария `adaptive="autoStaticMd"` с `staticMode: true` на `375px` (`Window.ts:360`).

---

## 4. Журнал активных дефектов и регрессий

1. **`TC-INT-006` (`P1`, подтверждено вживую):** `packages/constructor/src/constructors/Window/WindowEsc.ts:160-166`
   - **Воспроизведение:** `Allow Close: false` → открыть `Guarded Window` → `Escape` → кликнуть `Allow & Close` → `Escape`.
   - **Ожидалось:** второе нажатие `Escape` закрывает окно.
   - **Фактически:** окно остаётся открытым до клика по `Try Close`.
   - **Корень:** `this.stop()` вызывается синхронно после `this.on()` даже при отменённом закрытии.
   - **Повторный прогон после исправления:** `TC-INT-006`, `TC-INT-001` (вложенные окна LIFO), `WindowEsc.test.ts`.
2. **`TC-A11Y-001` (`P1`, подтверждено вживую):** `packages/constructor/src/constructors/Window/Window.ts:367`
   - **Воспроизведение:** открыть `role: menu + ariaHaspopup: menu`.
   - **Ожидалось:** `aria-modal` отсутствует при `role="menu"` / `inert: false` / `--MENU--`.
   - **Фактически:** `aria-modal="true"` при `bodyInertCount=0`.
   - **Повторный прогон после исправления:** `TC-A11Y-001`, `Window.unit.test.ts`, `Window.ssr.test.ts`.
3. **`TC-VIS-005` (замечание среды/иконок, `P2`):** при недоступности `Material Symbols Outlined` круглая кнопка `×` показывает обрезанный текст `"los"` из строки `"close"`. Рекомендуется использовать встроенный SVG или проверять загрузку иконочного шрифта локально.
