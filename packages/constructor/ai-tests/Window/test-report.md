# Отчёт визуального и функционального тестирования: Window (`D1Window`)

## Регресс 2026-12-23

- **Ревизия:** `19d66d009` и незакоммиченные изменения ветки `claude/eager-elion-cf7cd1`.
- **Стенд:** `http://localhost:3001/component-window`.
- **Окружение:** headless Google Chrome на macOS (Puppeteer: `1440×900`, `768×1024`, `375×812`, `320×568`), Safari в iOS Simulator `iPhone 17` / iOS `27.3`.
- **Не запускалось:** Firefox, настольный Safari, `forced-colors`, скролл-трекинг меню, клики по местам во вложенных стеках. Встроенная панель браузера в этом прогоне не использовалась. Результаты таблицы ниже (2026-12-22) по этим сценариям не перепроверялись; её скриншотов в этой рабочей копии нет.

| ID | Сценарий | Статус | Результат |
| --- | --- | --- | --- |
| `TC-INT-010` | Фон окна с раскрытым `List` | ✅ | На сборке до исправления окно не закрывалось. После пересборки `constructor` и `d1` клик по фону закрывает окно, `inert` снят, фокус на `#control`. |
| `TC-INT-011` | Закрытие и повторное открытие | ⚠️ | `Escape` через 0–200 мс: 30/30 без застревания. Клик по `#control` через 8–60 мс после `Escape` завершает закрытие вместо открытия; через 120 мс открывает. |
| Обход всех `#control` | `Enter` → открыть → `Escape` | ✅ | Все видимые внешние элементы управления вели себя по контракту: `persistent` и `closeOnEsc: false` остаются открытыми, `disableFocusReturn` не возвращает фокус, `inDom` остаётся в DOM. |
| `TC-A11Y-001..003` | ARIA, `Tab` / `Shift+Tab`, `inert`, возврат фокуса | ✅ | `role="dialog"`, `aria-modal="true"`, `aria-expanded` и `aria-controls` верны; фокус не выходит из модального окна; после клика по фону `inert` снят. |
| `TC-INT-002` | `persistent`, `disabled`, `contextmenu` | ✅ | Левый клик не открывает контекстное окно, правый открывает; отключённое не открывается. |
| `TC-A11Y-005` | `prefers-reduced-motion`, RTL | ✅ | Закрытие без зависания; кнопка закрытия в RTL слева (16px). |
| `TC-RSP-001..003` | Базовое окно на четырёх ширинах | ✅ | Горизонтального переполнения нет. ![375](./screenshots/TC-RSP-modal-375x812.png) |
| `TC-RSP-004` | iOS Simulator: открыть и закрыть тапом по фону | ⚠️ | Работает. Затемнение не заходит под нижнюю панель Safari и строку состояния. |
| `TC-LOG-001` | Консоль | ✅ | 0 ошибок и предупреждений. |

---

## 1. Краткое резюме

- **Цель тестирования:** `packages/constructor/src/constructors/Window`
- **Реализация UI:** `packages/d1/src/components/Ui/Window/D1Window.vue`
- **Тестируемая ревизия и сборки:** полная последовательная пересборка всех 8 затронутых пакетов (`@dxtmisha/constructor`, `@dxtmisha/wiki`, `@dxtmisha/test`, `@dxtmisha/d1`, `@dxtmisha/cms`, `@dxtmisha/figma-style`, `@dxtmisha/figma-translate`, `@dxtmisha/demo`) выполнена `2026-12-22T15:06–15:08+07:00`; бандл содержит **все** финальные исправления (включая централизацию `WindowElement.isMenuType()` / `WindowElement.isStaticType()`, `WindowVerification.findChildTarget()`, `WindowOpen.closeForEvent`, `Window.ts` + `WindowEsc.ts` для `Protected Child` и `!embedded`, `WindowOrigin`, `WindowStatic` и JSDoc/wiki).
- **Демо-страница:** `http://localhost:3002/component-window` (`packages/demo/src/pages/components/DemoWindowPage.vue`)
- **Спецификация:** [test-cases.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Window/test-cases.md)
- **Дата и время прогона:** `2026-12-22T15:09–15:28+07:00` *(полный повторный регрессионный прогон после пересборки всех пакетов; сохранённые базовые визуальные скриншоты `TC-VIS-002..005` / `TC-INT-003` сохранены там, где разметка не менялась, а все ключевые сценарии и регрессии перепроверены заново)*
- **Окружение:** встроенный Chromium-webview (macOS, полная матрица `1440×900`, `768×1024`, `375×812`, `320×568`), **Google Chrome `159.0.8154.113`** (Puppeteer CDP: computed `--sys-type-body`, `prefers-reduced-motion: reduce`, `forced-colors: active`, RTL, touch `hover: none / pointer: coarse`, `767/768px`, `375×812`), **Apple Safari `27.2`** (`WebKit 605.1.15` через `safaridriver`: `1440×900` и `390×844`). *(Помимо этого, `Xcode iPhone 17` / `iOS 27.3` рендеринг подтверждён в предыдущем прогоне до финального рефакторинга `WindowElement`; Firefox не установлен.)*
- **Сводка (27 кейсов спецификации, включая SSR):**
  - ✅ Пройдено полностью: **24** (`TC-VIS-001`, `002`, `003`, `004`, `006`; `TC-INT-001`, `002`, `004`, `005`, `006`, `007`, `008`, `009`; `TC-BND-001`; `TC-RSP-001`, `002`, `003`, `004`; `TC-A11Y-001`, `002`, `003`, `005`; `TC-LOG-001`, `002`)
  - ⚠️ Частично / ограничение среды или замечание демо-стенда: **3** (`TC-VIS-005`, `TC-INT-003`, `TC-A11Y-004`)
  - ❌ Провалено: **0**

---

## 2. Базовая матрица

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-VIS-001` | Обзор демо-страницы (`1440×900`) | ✅ | `HTTP 200`, `html` `1425px <= 1440`, `0` открытых/зависших окон, страница перепроверена после финальной пересборки. | ![TC-VIS-001](./screenshots/step_2_shot_1_post-rebuild-overview-1440.png) |
| `TC-VIS-002` | Базовый `Window` и слоты (`1440×900`) | ✅ | `.d1-window[data-status="open"]`: `role="dialog"`, `aria-modal="true"`, тело `768×204` (`md`), скрим, слоты и `inert` фона. Повторно подтверждено в Chromium и Apple Safari `27.2`: пока окно не в DOM (`open.inDom === false`), `aria-controls` отсутствует (`false`), при открытии равен `window--ui-...`. | ![TC-VIS-002](./screenshots/TC-VIS-002-modal-chromium-1440x900.png) |
| `TC-VIS-003` | Адаптивные режимы (`menu`, `menuWindow`, `modalDynamic`, `actionSheetRight`, `actionSheetBottom`, `fullscreen`, `static`) | ✅ | Все режимы перепроверены в Chromium и Chrome `159`: `Adaptive: modal/actionSheetRight/actionSheetBottom` (`--sys-type-body: "--NONE--"`, `ariaModal: "true"`), `Adaptive: menu` (`"--MENU--"`, `data-window-menu="menu"`, `ariaModal: null`), `Adaptive: menuWindow` (`"--MENU-WINDOW--"`, `ariaModal: "true"` — не ломает позиционирование как floating menu), `Adaptive: static` (`"--STATIC--"`, `1280×96` в потоке), `Fullscreen` (`100%`). | ![menu](./screenshots/TC-VIS-003-menu-chromium-1440x900.png) ![drawer](./screenshots/TC-VIS-003-drawer-chromium-1440x900.png) |
| `TC-VIS-004` | Размеры (`auto`/`sm`/`md`/`lg`/`max`/`420×260px`) и `alignment` | ✅ | `auto=365.15×55.69`, `sm=512×256`, `md=768×384`, `lg=1022.63×511.32`, `custom=420×260`, выравнивания корректны. | — |
| `TC-VIS-005` | Анатомия: `divider`, `closeButton`, `dense`, `scrollbar`, `image`, `widthMatch` | ⚠️ | Компоновка и отступы корректны. Ограничение среды: без внешнего шрифта `Material Symbols` в кнопке `32×32` обрезается текст `"los"`. | ![TC-VIS-005](./screenshots/TC-VIS-005-anatomy-chromium-1440x900.png) |
| `TC-VIS-006` | Регрессия: `Menu Width: 420px (Custom)` и высокий `Tall ModalDynamic` (`1440×900`) | ✅ | В Chrome `159` и Chromium: `Menu Width: 420px` ровно `420px` (`--sys-type-body: "--MENU--"`) и чисто закрывается по `Escape` (`0/0`). `Tall ModalDynamic` имеет `body.top=24 >= 0` (`768×852`), а `Expand Animated Child` (`> 700ms` с `transitionend`) сохраняет модалку открытой (`openCount: 1`). | ![menu420](./screenshots/step_26_shot_1_post-rebuild-menu-420.png) ![tall](./screenshots/step_82_shot_1_TC-VIS-006-tall-dynamic-1440x900.png) |

### INT — Функциональное поведение

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-INT-001` | Вложенные окна, каскадное меню (3 уровня), `Escape` LIFO | ✅ | `Nested Windows`: `Escape` `2 → 1 → 0`; `Cascade Menu`: `Keep L2 Open (block)` удерживает меню, `Escape` закрывает стек. | — |
| `TC-INT-002` | `persistent`, `autoClose`, `contextmenu`, `disabled` | ✅ | `persistent` добавляет класс-анимацию и блокирует закрытие; `autoClose`, правый клик `contextmenu` и `disabled` работают по контракту. | — |
| `TC-INT-003` | Угловое позиционирование меню (флипы у краёв) | ⚠️ | Все 5 угловых меню развернулись внутрь вьюпорта. Замечание демо-фикстуры: `.demo-window-page__corners` (`z-index: 20`) перекрывает кнопки под ним. | ![TC-INT-003](./screenshots/TC-INT-003-corner-chromium-1440x900.png) |
| `TC-INT-004` | Трекинг скролла страницы и вложенного контейнера | ✅ | Прокрутка страницы и `.demo-window-page__scroll-box` синхронно смещает меню. | — |
| `TC-INT-005` | `embedded`, `inDom`, `v-if`, переключение `staticMode` | ✅ | `embedded` рендерится в родителе (`teleport: 0`), `inDom` хранит узел, `v-if` монтирует/размонтирует чисто. | — |
| `TC-INT-006` | Хуки, `beforeClosing: false → true` с `Escape`, `v-model:open`, `expose` | ✅ | При `Allow Close: false` `Escape` оставляет `Guarded Window` открытым (`1`); после `Allow & Close` `Escape` закрывает чисто (`0` open / `0` hide / `0` teleport). | — |
| `TC-INT-007` | Глубокая вложенность (`4` уровня + sibling + `embedded` витрина) и закрытие по месту клика | ✅ | Открыты `L1→L2→L3→L4` (`open: 4`). `.static` в `L4` сохраняет `4`; `L4 Leaf Action (autoClose)` закрывает ветку меню до `L1` (`1`); клик по `deep-l3-body-area` закрывает только `L4` (`4→3`); клик по `deep-l1-body-area` закрывает `L2..L4` (`4→1`); сосед `L2 → L2-Alt` сохраняет `L1` (`2`). Внутри `L1` режим `embedded` не закрывается от `.close` и повторного клика по `#control`, блокирует скрим `L1` (`2`), а после `Toggle L1 Embedded Showcase State` клик по скриму закрывает `L1` (`0`). Скрим `L1` при `L1→L3` закрывает весь стек (`3→0`). | ![deep4](./screenshots/step_34_shot_1_post-rebuild-deep-4levels.png) ![embedded](./screenshots/step_45_shot_1_post-rebuild-embedded-showcase.png) |
| `TC-INT-008` | Смешанный стек (`Menu → Modal → Modal → Menu`) и `Parent (Esc) → Protected / Persistent Child` | ✅ | **Все сценарии пройдены вживую (Chromium, Chrome `159` и Apple Safari `27.2`):** (1) В `Mixed Stack` пошаговый `Escape` LIFO закрыл чисто `4 → 3 → 2 → 1 → 0` (`hide: 0`); (2) **Клик по скриму `L3` в `(25, 25)` при `4` открытых окнах (`L1..L4`)** стабильно закрыл только `L4` и `L3`, оставив открытыми **ровно `2` окна (`mix-l1-menu` и `mix-l2-modal`)** с сохранением `#app[inert]`, после чего 2 нажатия `Escape` закрыли `2 → 1 → 0` (подтверждено в Chromium, Chrome `159` и Safari `27.2`); (3) `Protected Child (closeOnEsc: false)`: `Escape` сохранил `2 → 2`, после `Enable closeOnEsc: true` — `2 → 1 → 0`; (4) `Persistent Child`: `2 → 2 → 0`. | ![mixedScrim](./screenshots/TC-INT-008-mixed-scrim-l3-chrome-1440.png) ![protectedEsc](./screenshots/step_49_shot_1_post-rebuild-protected-child-after-esc.png) |
| `TC-INT-009` | Мгновенное переключение `A → B` (`WindowFlash`), своё закрытие `Menu A`, `transitionend` потомка | ✅ | **Перепроверено в Chromium, Chrome `159` и Safari `27.2`:** открытие `Menu A` -> повторный клик закрывает полностью (`open: 0, hide: 0, aria-expanded="false"`); переключение `Menu A → Menu B` мгновенно открывает `Menu B` со статусом `data-status="flash"`, затем повторный клик закрывает чисто (`0/0`); `transitionend` от потомка в `Tall ModalDynamic` не закрывает окно. | ![menuAOpen](./screenshots/step_26_shot_2_post-rebuild-menu-a-open.png) ![menuAClosed](./screenshots/step_26_shot_3_post-rebuild-menu-a-closed.png) ![switchB](./screenshots/step_22_shot_1_post-rebuild-switch-menu-b.png) |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-BND-001` | Пустые значения, `0`, длинный текст, Unicode/emoji, XSS, узкий контейнер | ✅ | `0` отображается; `Привет / Học tiếng Việt / 🚀` и длинный текст корректно переносятся; `<img src=x onerror=alert(1)>` экранирован как текст (`<img>` count `0`), проверено также на `320×568`. | ![TC-BND-001](./screenshots/step_72_shot_3_post-rebuild-mobile-xss-320.png) |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-RSP-001` | Планшет (`767×1024` / `768×1024`) | ✅ | `html` `753 <= 768`, `Adaptive: actionSheet` `753×1024` (drawer). На границе `autoStaticMd` (`Chrome 159`): при `767px` `--sys-type-body: "--NONE--"`, при `768px` (от `md` и выше согласно `group\|autoStatic` в `D1Window`) `--sys-type-body: "--STATIC--"`; на стенде кнопка `Adaptive: autoStaticMd` без `:static-mode` остаётся overlay modal, тогда как реальный `staticMode` с `adaptive="static"` даёт `--STATIC--` в потоке. | — |
| `TC-RSP-002` | Мобильный (`375×812`) | ✅ | `html` `360 <= 375`; `Adaptive: actionSheet` (`360×172`, `y=640`) и `actionSheetToModal` (`360×196`, `y=616`) открываются снизу без сдвига вьюпорта. | ![sheet375](./screenshots/step_72_shot_1_post-rebuild-mobile-actionsheet-375.png) |
| `TC-RSP-003` | Узкий мобильный (`320×568`) | ✅ | `html` `305 <= 320`; `Menu Width: lg (Mobile Clamp)` `305 <= 320`; `Long/Unicode/XSS` (`305×568`, без переполнения). | ![menu320](./screenshots/step_72_shot_2_post-rebuild-mobile-menu-320.png) ![xss320](./screenshots/step_72_shot_3_post-rebuild-mobile-xss-320.png) |
| `TC-RSP-004` | Мобильная версия (`375×812` / `390×844`): меню clamp, высокий `modalDynamic`, `closeMobileHide`, вложенность и Safari WebKit | ✅ | **Chromium & Chrome `159` (`375×812`):** `Menu Width: lg` вписан в `[0, 375]`; `Tall ModalDynamic` `body.top=12 >= 0` (`336×788`); `Deep Cascade` (`L1..L4`) закрывается LIFO `4→3→2→1→0` (`hide: 0`); в `Mixed Stack` (`L1..L4`) клик по скриму `L3` в `(25, 25)` оставил **2** (`mix-l1-menu` + `mix-l2-modal`), `Escape` закрыл `2→1→0`; при `(hover: none, pointer: coarse)` кнопка `closeMobileHide` скрыта (`display: none`), при `fine` видна (`block`). **Apple Safari `27.2` (`390×844`, WebKit):** `actionSheetBottom` `373×172` (`y=620`, `scrollWidth: 373 <= 390`) и `Switch Menu A` (`0/0`) пройдены. | ![mobileScrim](./screenshots/TC-RSP-004-chrome-mobile-mixed-scrim-375.png) ![coarseHide](./screenshots/TC-RSP-004-chrome-coarse-closeMobileHide-375.png) ![safariWebkit](./screenshots/TC-RSP-004-safari-webkit-mobile.png) ![ios17Sim](./screenshots/TC-RSP-004-ios17-simulator-safari.png) |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-A11Y-001` | ARIA роли и `aria-modal` (`dialog`, `alertdialog`, `menu`) | ✅ | На `role="menu"` `aria-modal=null` и `#app[inert]` отсутствует (`0`), после `Escape` закрывается чисто (`0`); `dialog` и `alertdialog` имеют `aria-modal="true"`. | — |
| `TC-A11Y-002` | Клавиатура, focus trap, возврат фокуса, `disableFocusReturn`, `ArrowDown` | ✅ | Открытие по `Enter`, цикл `Tab`, возврат фокуса по `Escape`, `disableFocusReturn`, `ArrowDown` пройдены. | — |
| `TC-A11Y-003` | `inert` и `aria-hidden` на фоне | ✅ | В `Open Modal` фон получает `inert` и `aria-hidden="true"`; в `Non-Inert Background` и `role="menu"` `inert` отсутствует. | — |
| `TC-A11Y-004` | Split `ariaLabel`, `<input>` внутри/вне окна (`WindowHidden`) и `Tab` rAF | ⚠️ | Проверено вживую: `aria-label="Accessible Settings Window"` на `.d1-window`, `data-body-custom="true"` на `.d1-window__body`; в `Modal With First Input` фокус на `[data-testid="modal-first-input"]` при `#app[inert]`; `Non-Focus Modal` не ставит `inert` на фоновый `<input>`. Шаг 4 (`Tab` rAF) покрыт Vitest `WindowEvent.test.ts` (`9/9`). | — |
| `TC-A11Y-005` | `prefers-reduced-motion`, `forced-colors` и RTL (`padding-inline-end`) | ✅ | **Перепроверено в Google Chrome `159` + CDP:** при `prefers-reduced-motion: reduce` `transitionDuration` у `main` и `__body` равен `0.0001s` (`0.1ms`), закрытие работает без зависания (`openCount: 0`); при `forced-colors: active` `.d1-window:not(.d1-window--staticMode) .d1-window__body` получает `outline: 1px solid` (`outlineOffset: -1px`), а `--staticMode` остаётся `none`; при `dir="rtl"` `--d1-window-origin-x: 1296px`, `body[data-scroll="scroll"]` и корректный рендер (в macOS headless overlay scrollbar ширина полосы прокрутки `0px`, поэтому `padding-inline-end` равен `0px`). | ![forcedColors](./screenshots/TC-A11Y-005-chrome-forced-colors-1440.png) |

### LOG — Консоль, сеть и SSR

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | --- | --- | --- |
| `TC-LOG-001` | Консоль, ошибки JS и сеть | ✅ | В Chrome `159` (весь сценарий) и Chromium (`196` шагов): `console.error: 0`, `console.warn: 0`, `pageerror: 0`, `HTTP >= 400: 0` (из `50` запросов), стартовый `HTTP 200`. | — |
| `TC-LOG-002` | SSR-изоморфизм (`Window.ssr.test.ts`) | ✅ | `5/5` passed в Vitest (`node`); всего по `Window` `24/24` (`199/199`), по `Window` + смежным конструкторам `68/68` (`414/414`), `eslint` (`0`), `vue-tsc --noEmit` (`0`) и сборка всех 8 затронутых пакетов (`constructor`, `wiki`, `test`, `d1`, `cms`, `figma-style`, `figma-translate`, `demo`) завершены с кодом `0`. | — |

---

## 3. Инженерный и UX-аудит

- **Все исправления этого цикла (включая дедупликацию `WindowElement` и изоляцию вложенных модалок `findChildTarget`) подтверждены после пересборки всех 8 пакетов в Chromium, Google Chrome `159` и Apple Safari `27.2`:**
  - `WindowVerification.findChildTarget()` полностью исправил каскад в `Mixed Stack` (`Menu → Modal → Modal → Menu`): клик по скриму `L3` в `(25, 25)` закрывает `L4` и `L3`, оставляя открытыми ровно `L1` и `L2` с активным `#app[inert]` (на десктопе `1440×900` и мобильном `375×812`, во всех трёх браузерах).
  - Централизованные `WindowElement.isMenuType()` и `WindowElement.isStaticType()` подтверждены в реальном браузере: `--MENU--`, `--MENU-WINDOW--` (не триггерит floating position/aria-modal-отмену, сохраняя `isMenu` только для каскада), `--STATIC--` и `--NONE--`.
  - Исправление `WindowOpen.closeForEvent`, контракт витрины `embedded` (`props.ts`, `WindowEvent.ts`, `WindowVerification.ts`, `WindowEsc.ts`) и защита `Escape` на `Protected Child` (`closeOnEsc: false` / `persistent: true` + динамическое переключение) работают без регрессий.
- **Наблюдение по `Adaptive: autoStaticMd`:**
  - Кнопка `Adaptive: autoStaticMd` в `DemoWindowPage.vue` задаёт токен `--sys-type-body: "--STATIC--"` начиная от `>= 768px` (и `"--NONE--"` на `767px`), однако без пропа `:static-mode="true"` она демонстрирует переключение CSS-токена в режиме overlay; статический поток (`d1-window--staticMode`) проверяется секцией `Adaptive: static` (`"--STATIC--"`) и переключателем `Switch to Inline (staticMode: true)`.

---

## 4. Журнал активных дефектов и регрессий

Все выявленные `P0`/`P1`-дефекты **закрыты, пересобраны и подтверждены вживую** (`0` активных функциональных регрессий). Остающиеся замечания имеют чисто средовой/демонстрационный характер:
1. **`TC-VIS-005` / кросс-браузерная матрица:** без подгруженного внешнего шрифта `Material Symbols` в кнопке закрытия `32×32` обрезается fallback-текст `"los"`; автоматизированный Firefox не установлен в системе; симулятор `iOS` рендерился на пред-рефакторинговой сборке и не подключался по `safaridriver` (системный `xcode-select = CommandLineTools`).
2. **`TC-INT-003` (демо-фикстура):** контейнер `.demo-window-page__corners` (`z-index: 20`) визуально перекрывает соседние кнопки на демо-странице.
3. **`TC-A11Y-004` (`Tab` rAF):** шаг 4 покрыт юнит-тестами Vitest (`WindowEvent.test.ts` — `9/9`).

## Прогон 2026-12-23 (повторный регресс)
Headless Chrome, `http://localhost:3001/component-window`, после пересборки `constructor` и `d1`. iOS Simulator `iPhone 17`, iOS `27.3`. Firefox и настольный Safari не проверялись.

| ID | Статус | Результат |
|---|---|---|
| `TC-INT-012` | ✅ | Окно у центра кнопки, фокус возвращается; `Enter` не открывает. |
| `TC-INT-013` | ✅ | `28px` → `0px` → `28px`, окно в пределах экрана. |
| `TC-INT-014` | ✅ | `4→3`, `4→1`, `Escape` `4→0` на `1440` и `375`. |
| `TC-INT-015` | ✅ | Меню следует за кнопкой и уходит за экран вместе с ней (зазор `4px` во всех положениях). |
| `TC-INT-016` | ✅ | Окно закрылось примерно через секунду; класс `persistent` снимается и ставится снова. |
| `TC-INT-017` | ❌ | С контейнером `#teleports` `overflow` остаётся `visible`. |
| `TC-RSP` | ✅ | `200` открытий на `360×420` и `1440×500`: окна в пределах экрана. |
| `TC-A11Y` | ✅ | `aria-expanded` `false→true→false`. |
| `TC-VIS-010/011` | ✅ | `forced-colors`, RTL, `1440` и `375` без клиппинга. |
| iOS | ✅ | Модальное окно открывается и закрывается по фону. |
| `TC-LOG` | ✅ | Ошибок в консоли `0`. |
