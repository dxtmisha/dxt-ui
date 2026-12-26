# Отчёт о визуальном и функциональном тестировании: `ListMenu` (`D1ListMenu`)

## 1. Executive Summary

- **Целевой компонент:** `D1ListMenu` ([D1ListMenu.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ListMenu/D1ListMenu.vue)) ← `ListMenu` ([ListMenu.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts), [ListMenuOpen.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuOpen.ts), [ListMenuDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-list-menu` ([DemoListMenuPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoListMenuPage.vue))
- **Дата и время прогона:** `2026-12-26T02:26:09+07:00` (`macOS`, STAGE 4 Full Regression после исправления `WindowVerification.ts` и `DemoListMenuPage.vue`, пересборки `constructor` и `d1`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` + contrast + rAF motion + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Код-ревью регрессия (Step 1B):** [code_review_ListMenu_entity.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ListMenu/code_review_ListMenu_entity.md) — **Grade A (100/100)**, `0` открытых `P0–P3`; `npx vitest run src/constructors/ListMenu`: **`5` файлов, `20` тестов пройдено, `0` предупреждений** (`708ms`).
- **Покрытие и итог:** **27 кейсов выполнены** (**`26 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Закрыты ВСЕ дефекты прошлых раундов:**
    - `TC-INT-004` (`windowAttrs.persistent=true` — исправление `WindowVerification.ts` с `isControl()`): клик вне оставляет меню открытым (`Open`), повторный клик по триггеру `Persistent Window` **корректно закрывает меню** (`Closed`) и повторно переключает его (`Open` → `Closed`) во всех 3 движках (`Chrome`, `Firefox`, `WebKit`)!
    - `TC-INT-002` (контролируемый `:open` + `@window="onControlledWindow"`) — ✅ во всех 3 движках.
    - `TC-BND-002` (узкий контейнер `240px`, Unicode/emoji, 72×`A`) — ✅ во всех 3 движках (`overflow: false`, триггер `232px`, пункты `230px`).
    - `TC-A11Y-001` (`axe-core` в Light и Dark, закрытое и открытое меню) — **`0` нарушений WCAG 2.2 AA внутри `D1ListMenu`**!
  - **Обёртка демо-страницы (`⚠️`, не дефект компонента):** `document-title` (`packages/demo/index.html`), `heading-order` (`D1Group` `h4` `#ui-10007` внутри `D1Page` `h1`) и `region` (`best-practice` на телепортированных в `<body>` окнах меню `div[data-window=...]`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все экземпляры `D1ListMenu` отрендерены чисто без горизонтального переполнения (`1440/1440`, `overflow: false`, `listMenuCount: 2`, `hasEmbeddedText: true`) во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Поверхности (`rgb(30, 41, 59)`), границы, иконки и встроенные открытые меню контрастны и читаемы во всех 3 движках (`darkActive: true`, `overflow: false`). | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Триггеры, иконки и открытое окно `File Options` корректно зеркалятся без обрезки и переполнения (`newFileVisible: true`, `overflow: false`) во всех 3 движках. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Оси позиционирования `axis="y"` и `axis="x"` (Chrome) | ✅ | `axis="y"`: `trigger: x=101, y=430..470`, `popup: x=101, y=474..568` (зазор `4px` снизу). `axis="x"`: `trigger: x=443..739, y=430`, `popup: x=743..1127, y=430` (зазор `4px` справа). Посторонних открытых меню на фоне нет. | `![TC-VIS-004 Axis Y](./screenshots/TC-VIS-004-chrome-axis-y-closeup.png)` `![TC-VIS-004 Axis X](./screenshots/TC-VIS-004-chrome-axis-x-closeup.png)` |
| `TC-VIS-005` | `divider` и начально открытое `embedded` меню (Chrome) | ✅ | При открытии `Menu with Divider` в DOM присутствует класс `d1-listMenu--divider` (`dividerCount: 1`, `d1-listMenu d1-listMenu--divider d1-listMenu__window`); класс `d1-listMenu--open` присутствует; `Initially Open Embedded Menu` отрендерено внутри контейнера без клиппинга. | `![TC-VIS-005 Embedded](./screenshots/TC-VIS-005-chrome-embedded-closeup.png)` |
| `TC-VIS-006` | Вложенные подменю (`Nested Submenus`, Chrome) | ✅ | `Parent Menu` (`axis="y"`) и `Nested Submenu` (`axis="x"`) одновременно видимы без перекрытий, `Submenu Item A/B` кликабельны. | `![TC-VIS-006 Nested](./screenshots/TC-VIS-006-chrome-nested-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Базовое открытие/клик по пункту (`autoClose`)/повторное открытие (Chrome / Firefox / WebKit) | ✅ | `Closed → Open` (`newFileVisible: true`) → клик `New File` → `Closed` → повторное открытие `Open` → закрытие `Closed` во всех 3 движках. | — |
| `TC-INT-002` | Контролируемый `:open` и цепочка переходов (Chrome / Firefox / WebKit) | ✅ | `Closed` → `Set open=true` (`Open`, `open: true`) → клик вне (`Closed`, `open: false`) → `Set open=true` (`Open`) → `Set open=false` (`Closed`) → ручное открытие (`Open`, `open: true`) → `Set open=false` (`Closed`) во всех 3 движках. | — |
| `TC-INT-003` | `autoClose=false` и `windowAttrs.inDom=true` (Chrome / Firefox / WebKit) | ✅ | `stillOpenAfterItemClick: true`, `closedAfterTrigger: true`, `stillInDomCount: 1` во всех 3 движках. | — |
| `TC-INT-004` | `windowAttrs.persistent=true` (Chrome / Firefox / WebKit) | ✅ | **Исправлено!** Открытие: `Open` (`persItemVisibleInitial: true`) → клик вне `(20, 20)`: `Open` (`persItemVisibleAfterOutside: true`) → клик по триггеру `Persistent Window`: `Closed` (`persItemVisibleAfterTrigger: false`) → повторное открытие/закрытие триггером: `Open → Closed` во всех 3 движках (`Chrome`, `Firefox`, `WebKit`). | — |
| `TC-INT-005` | Защищённое состояние `disabled` (Chrome / Firefox / WebKit) | ✅ | `isDisabled: true`, `blockedWindowEvents: 0`, `unreachableVisible: 0` во всех 3 движках. | — |
| `TC-INT-006` | Возврат фокуса по умолчанию и `disableFocusReturn` (Chrome) | ✅ | По умолчанию после закрытия фокус возвращается на триггер `File Options` (`defaultFocusReturned: true`); при `disableFocusReturn` фокус не возвращается на триггер (`activeElement.tagName: "BODY"`). | — |
| `TC-INT-007` | Событие `@window` и его payload (Chrome / Firefox / WebKit) | ✅ | `eventName: window`, `payload: id=window--ui-10048, open=true` → `open=false` во всех 3 движках. | — |
| `TC-INT-008` | Expose API (`setOpen`, `toOpen`, `toClose`, `toggle`, `Check Expose`) (Chrome / Firefox / WebKit) | ✅ | `setOpen(true): Open`, `readout: id=window--ui-10058, open=true, hasControl=true, hasWindow=true`, `setOpen(false): Closed`, `toOpen(): Open`, `toClose(): Closed`, `toggle(): Open → Closed` во всех 3 движках. | — |
| `TC-INT-009` | Покадровая rAF-анимация и прерывание (Chrome) | ✅ | `totalFrames: 32`, `hasNaN: false`, `sampleFirst: 0×0, opacity: 0`, `sampleMid: 375×135, opacity: 1, matrix(0.97533, 0, 0, 0.97533, 0, 0)`, `sampleLast: 384×138, opacity: 1, transform: none`, `finalOpen: true`. | — |
| `TC-INT-010` | Вложенное подменю: открытие и клик по пункту (Chrome / Firefox / WebKit) | ✅ | `nestedVisible: true`, `subItemVisible: true` во всех 3 движках; клик по `Submenu Item A` отрабатывает без ошибок. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Пустой слот `#list` (Chrome / Firefox / WebKit) | ✅ | Клик и закрытие без ошибок во всех 3 движках. | — |
| `TC-BND-002` | Узкий контейнер `240px`, Unicode/emoji, 72-символьное слово (Chrome / Firefox / WebKit) | ✅ | `containerWidth: 240`, `scrollWidth: 240`, `overflow: false`, триггер `width: 232px` (`triggerOverflowRight: false`), все 3 пункта `width: 230px` (`rightOverflow: false`), Unicode/emoji и 72×`A` сохранены и корректно перенесены во всех 3 движках. | `![TC-BND-002 Narrow](./screenshots/TC-BND-002-chrome-narrow-closeup.png)` |
| `TC-BND-003` | XSS-экранирование (`<img src=x onerror=alert(1)>`, Chrome) | ✅ | `literalPreserved: true`, `injectedImgs: 0`, `dialogs: []`. | — |
| `TC-BND-004` | Жизненный цикл `v-if` unmount/remount (Chrome) | ✅ | `openedBeforeUnmount: true` → `triggerCountAfterUnmount: 0`, `orphanOpenMenus: 0` → `triggerCountAfterRemount: 1`, `openedAfterRemount: true`. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех 5 разрешениях во всех 3 движках. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome / Firefox / WebKit) | ✅ | `scrollWidth=320 === clientWidth=320`, `overflow: false` во всех 3 движках. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark, закрытое и открытое меню (Chrome) | ⚠️ | **`0` нарушений WCAG 2.2 AA внутри `D1ListMenu`** в Light и Dark (закрытое и открытое меню `Accessible Menu Trigger`). Только предсуществующие замечания обёртки демо-страницы: `document-title` (`packages/demo/index.html`), `heading-order` (`#ui-10007` `D1Group` `h4` внутри `D1Page` `h1`) и `region` (`best-practice` на телепортированных в `<body>` окнах меню `div[data-window="window--ui-10044"]`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: текст триггера/пунктов `11.68:1` (`rgba(2, 6, 23, 0.8)` на `rgb(255, 255, 255)`), подпись `6.29:1`. Dark: текст триггера/пунктов `9.46:1` (`rgba(248, 250, 252, 0.8)` на `rgb(30, 41, 59)`), подпись `6.61:1` (все `>= 4.5:1`). | — |
| `TC-A11Y-003` | ARIA, клавиатура (`Tab`, `Enter`, `Space`, `Escape`), `:focus-visible`, цели `>= 24×24px` (Chrome) | ✅ | `role: null` (чистый `<button>`), `aria-haspopup="menu"`, `tabindex="0"`, `aria-label: null`; `Tab` (4 шага) → `:focus-visible` (`outline: 4px solid rgba(30, 64, 175, 0.72)`); `Enter` открывает (`aria-expanded="true"`, `aria-controls="window--ui-10009"`); `Escape` намеренно оставляет открытым (`closeOnEsc: false`); `Space` закрывает (`false`); `targetSizes`: `17` кнопок, мин. `190×40px` (`below24: []`). | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce`: `listItemTransition: "0s"`, `windowTransition: "0.0001s"`; `forced-colors: active` чётко контрастен (видимые границы на триггерах, контейнерах и встроенном меню); WCAG 1.4.12 (`640px`): `scrollWidth=640 === clientWidth=640`, `overflow: false`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Конструктор `ListMenu` и обёртка `D1ListMenu`:** полностью чисты — все `20/20` unit/integration/SSR тестов проходят с `0` предупреждений, `0` замечаний код-ревью (`Grade A 100/100`), `0` WCAG 2.2 AA нарушений внутри `D1ListMenu` в Light/Dark (закрытое и открытое меню), корректный рефлоу `240px`/`320px`/`375px`..`1920px`, RTL, контраст `6.29:1`–`11.68:1`, `forced-colors`, `prefers-reduced-motion`, WCAG 1.4.12, XSS-экранирование, плавная rAF-анимация с прерыванием и `0` ошибок рантайма во всех 3 движках (`Chrome 159`, `Firefox 162`, `WebKit 27.2`).
- **Визуальная проверка скриншотов:** проверены все 11 PNG-скриншотов (`VIS-001..006`, `BND-002`, `RSP-001..002`, `A11Y-004`) — наложений, клиппинга, сломанных иконок, невидимого текста или посторонних открытых окон нет.
- **Обёртка демо-страницы (вне зоны ответственности компонента):**
  - `packages/demo/index.html` вызывает `document-title` в `axe-core` (и заметку Quirks Mode в Firefox).
  - `D1Group` (`h4`) внутри `D1Page` (`h1`) вызывает `heading-order` в `axe-core`.
  - Телепортированные в `<body>` окна меню вызывают `region` (`best-practice`) в `axe-core`.

---

## 4. Active Failure & Regression Log

Активных сбоев нет (**`0` открытых дефектов `P0–P3`**).

### Закрытые замечания прошлых раундов
- **✅ `FAIL-1` (`TC-INT-004`, `P1`, Shared `WindowVerification.ts`):** добавлен хелпер `isControl()`, переиспользуемый в `isContextmenu()`, и разрешено переключение `persistent`-окна по клику на собственный контрол в ветках `!this.focus` и `!this.isFocus()` при сохранении блокировки внешних кликов. Подтверждено во всех 3 движках (`Chrome 159`, `Firefox 162`, `WebKit 27.2`): клик вне оставляет меню открытым (`Open`), клик по триггеру закрывает (`Closed`), повторные переключения работают (`Open → Closed`).
- **✅ `FAIL-2` (`TC-A11Y-001`, Demo):** исправлены `role`/`tabindex`/`type="button"` и удалён конфликтующий `aria-label` на `Accessible Menu Trigger`; `0` нарушений WCAG 2.2 AA внутри `D1ListMenu`.
- **✅ `FAIL-3` (`TC-INT-002`, Demo):** `@window="onControlledWindow"` работает во всех 3 движках.
- **✅ `TC-BND-002` (Shared `ListItem/style.scss`):** переполнение триггера в контейнере `240px` устранено во всех 3 движках.
