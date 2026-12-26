# Отчёт о визуальном и функциональном тестировании: `NavigationRail` (`D1NavigationRail`)

## 1. Executive Summary

- **Целевой компонент:** `D1NavigationRail` ([D1NavigationRail.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/NavigationRail/D1NavigationRail.vue)) ← `NavigationRail` ([NavigationRail.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRail/NavigationRail.ts), [NavigationRailDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRail/NavigationRailDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-navigation-rail` ([DemoNavigationRailPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoNavigationRailPage.vue))
- **Дата и время прогона:** `2026-12-26T03:49:48+07:00` (`macOS`, Stage 4 Full Regression)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` Light/Dark closed/open + контраст + адаптив + `prefers-reduced-motion` + `forced-colors` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright, Light/Dark/RTL + интеракции + адаптив `1920×1080`..`320×568` + логи)
  - WebKit `27.2` (Playwright, Light/Dark/RTL + интеракции + адаптив `1920×1080`..`320×568` + логи)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении (`xcrun: error: unable to find utility "simctl"`), поэтому проверка в iOS Simulator не выполнялась.
- **Локальные проверки (Stage 1B):**
  - `npx vitest run src/constructors/NavigationRail`: **9 files, 63 tests passed, 0 warnings** (включая `NavigationRail` 5 files / 27 tests и `NavigationRailItem` 4 files / 36 tests).
  - Схема `#subtitle` синхронизирована в `types.ts` и `NavigationRailDesign.tsx` (`// :classes [!]`) — повторная регенерация конструктора не требуется.
- **Покрытие и итог:** **22 кейса выполнены** (**`20 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Критический регресс `TC-A11Y-001` (`FAIL-1` из предыдущего раунда) ЗАКРЫТ ✅:** во всех 4 сканах `axe-core` (`light-closed`, `light-open`, `dark-closed`, `dark-open`) зафиксировано **`0` нарушений внутри `D1NavigationRail` / `D1NavigationItem` / `D1Window[role="menu"]`**.
  - **2 предупреждения (`⚠️`):**
    1. `TC-INT-004` — при отсутствии `control: true` клавиша `Escape` по-прежнему не закрывает открытое подменю `Tools` (`toolsExpandedAfterEsc: "true"`, `toolsVisibleAfterEsc: true` во всех 3 движках) из-за `closeOnEsc: false` в общем [ListMenu.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts#L67-L74) (shared file — не редактировался, передан в `shared_fixes_needed`).
    2. `TC-VIS-005` — спиннер `loading` визуально перекрывает центр иконки/текста `Loading`, а `isSkeleton: true` не активируется без родительской обёртки `<D1Skeleton :active="true">`.
  - **Предсуществующие особенности демо-обёртки (не являются дефектами `D1NavigationRail`):** отсутствие `<title>` в `packages/demo/index.html` (`document-title` в `axe-core`), возможное уведомление Quirks Mode в Firefox и иерархия `D1Group` (`h4`) под `D1Page` (`h1`).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все `18` экземпляров `D1NavigationRail` рендерятся корректно без обрезаний и наложений (`docOverflow: false`, `scrollWidth: 1440 === clientWidth: 1440`, `railOverflows: []` во всех 3 движках). | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все поверхности, границы, иконки, подзаголовки, бейджи и выбранные пункты читаемы во всех 3 движках (`docOverflow: false`, `railOverflows: []`). | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Зеркальное выравнивание и отсутствие горизонтального переполнения во всех 3 браузерах (`docOverflow: false`, `railOverflows: []`). | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Подменю, вложенное подменю, `subtitle`, `line`, `space`, `html` (Chrome) | ✅ | Подзаголовок `Workspace Tools` (`title="Workspace Tools"`), слот `Rail Slot`, `<strong>Rail Footer</strong>`, подменю `Tools` и вложенное `Advanced` (`hasArrowIcon: true`, `nestedVisible: true`, `Profiler`/`Logs`) отображаются без перекрытий. | `![TC-VIS-004 Nested Submenu](./screenshots/TC-VIS-004-chrome-submenu-nested.png)` |
| `TC-VIS-005` | Состояния пунктов, палитры, `tag="a"` / `tag="button"` (Chrome) | ⚠️ | `Emerald` выделен зелёной палитрой, `Blue` (`2`) и `Rose` (dot) корректны, `Readonly` имеет класс `--readonly`, `locked` (`<a>`) без `href`. **Замечания:** `loading` спиннер перекрывает центр иконки/текста `Loading`; `isSkeleton: true` не активируется без `<D1Skeleton :active="true">`. | `![TC-VIS-005 States & Palettes](./screenshots/TC-VIS-005-chrome-states-palettes.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Одиночный выбор, кнопки и `focus` (Chrome / Firefox / WebKit) | ✅ | Клик `Explore` → `explore`; кнопка `Select Inbox` → `inbox`; клик по `Billing` (`disabled`) не меняет выбор (`inbox`); `Clear Single` → `""`; `Focus Explore` выставляет `d1-navigationRailItem--focus` (`focus: explore`) во всех 3 движках. | — |
| `TC-INT-002` | Множественный выбор (`aria-multiselectable="true"`, Chrome / Firefox / WebKit) | ✅ | `["home","inbox"]` → клик `Settings` (`["home","inbox","settings"]`) → клик `Home` (`["inbox","settings"]`) → `Clear Multiple` (`[]`) во всех 3 движках. | — |
| `TC-INT-003` | `Record`-список и `keyLabel`/`keyValue` (Chrome / Firefox / WebKit) | ✅ | `recordCount: 3`; клик `Files` обновляет `selectedCustomKey: files` во всех 3 браузерах. | — |
| `TC-INT-004` | Подменю, disabled-меню и `Escape` (Chrome / Firefox / WebKit) | ⚠️ | `Tools` открывается (`aria-expanded="true"`, `toolsMenuVisible: true`, дочерние элементы в `role="menu"` имеют `role="menuitem"`); `Restricted` (`disabled`) остаётся `aria-expanded="false"`. **Замечание (shared):** без `control: true` клавиша `Escape` не закрывает `Tools` (`toolsExpandedAfterEsc: "true"`, `toolsVisibleAfterEsc: true` во всех 3 движках) из-за `closeOnEsc: false` в `ListMenu.ts`. | — |
| `TC-INT-005` | Expose API и события (`click`, `clickLite`, Chrome / Firefox / WebKit) | ✅ | Начально `{"isSelected":true,"selectedList":["home"],"selectedNames":["Home"],"selectedValues":["home"]}`; клик `Settings` → `clickLite` (`{"value":"settings","type":"click"}`), `expose` обновляется на `["settings"]` во всех 3 движках. | — |
| `TC-INT-006` | Клавиатурное управление (`control: true`) и guard `disabled`-рельса (Chrome / Firefox / WebKit) | ✅ | `ArrowDown` → `End` фокусирует `Settings`, `Enter` выбирает `Settings`, `Escape` эмитит `close` и сбрасывает кнопку на `Enable Keyboard Control`; `Blocked Click Count: 0` во всех 3 движках. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Пустые списки, `0`, пустой `label` и disabled-ссылка (Chrome / Firefox / WebKit) | ✅ | `[]` и `undefined` рендерят `0` детей; элемент `0` (`labelText: "0"`) имеет `aria-selected="true"`; пустой пункт имеет `aria-label="Empty label item"`; disabled `<a href="#rail-locked">` рендерится без `href` (`lockedHref: null`, `lockedAriaDisabled: "true"`). | — |
| `TC-BND-002` | Узкий контейнер (`120px`), длинное слово и Unicode (Chrome) | ✅ | `Tiếng Việt / Кириллица`, длинная строка и `AAAA...` корректно переносятся (`narrowBoxWidth: 120`, `narrowRailScrollWidth: 86 === narrowRailClientWidth: 86`, `narrowOverflow: false`). | — |
| `TC-BND-003` | XSS-экранирование (Chrome) | ✅ | `<img src=x onerror=alert(1)>` отображается как буквальный текст (`xssImgs: 0`, `xssTextPresent: true`). | — |
| `TC-BND-004` | Жизненный цикл `v-if` (Chrome / Firefox / WebKit) | ✅ | `Toggle Mount`: `lifecycleUnmountedCount: 0` → `lifecycleRemountedCount: 1`, `0` ошибок консоли во всех 3 движках. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`..`375×812` (Chrome / Firefox / WebKit) | ✅ | `docOverflow: false`, `railOverflows: []` на всех разрешениях (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`) во всех 3 движках. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome / Firefox / WebKit) | ✅ | `scrollWidth: 320 === clientWidth: 320`, `docOverflow: false`, `railOverflows: []` во всех 3 движках. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (закрытое и открытое меню, Chrome) | ✅ | **`0` нарушений внутри `D1NavigationRail` / `D1NavigationItem` / `D1Window[role="menu"]`** во всех 4 состояниях (`light-closed`, `light-open`, `dark-closed`, `dark-open`). Проверка DOM подтверждает: `aria-multiselectable` отсутствует на `role="menu"`, `space`/`line`/`subtitle` внутри `role="listbox"` имеют `role="presentation"`, пункты внутри открытых `role="menu"` и триггер `Advanced` имеют `role="menuitem"`. Единственное нарушение на странице — предсуществующий `document-title` в `packages/demo/index.html`. | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `selected` `7.02:1`, `itemText` `11.65:1`, `badge` `6.10:1`, `subtitleListbox` `6.27:1`, `subtitleMenu` `6.27:1`. Dark (после завершения перехода темы): `selected` `6.50:1` (`rgba(2, 6, 23, 0.92)` на `rgba(96, 165, 250, 0.92)` / `rgb(30, 41, 59)`), `itemText` `9.44:1`, `badge` `11.02:1`, `subtitleListbox` `6.64:1`, `subtitleMenu` `6.64:1`. Все пары ≥ `4.5:1`. | — |
| `TC-A11Y-003` | `:focus-visible` и размеры целей (WCAG 2.4.7 / 2.5.8, Chrome) | ✅ | `matchesFocusVisible: true`, `outline: "4px solid rgba(30, 64, 175, 0.72)"`; `63` видимых интерактивных элемента, минимум `78×32px`, `below24Count: 0`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `reducedMotionDuration: "0s"`; `forced-colors` рисует чёткие рамки (solid на `selected`, dashed на `focus`, приглушённый `Billing`); WCAG 1.4.12 (`640px`): `docOverflow: false`, `railOverflows: []`. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests, `0` HTTP ≥ 400 во всех 3 движках. `document.compatMode === "CSS1Compat"` (Chrome). | — |

---

## 3. Engineering & UX Audit

- **Подтверждённая верификация исправлений `NavigationRail`:**
  - `aria-multiselectable` больше не утекает на `role="menu"` (`isMultiselectableAllowed()` в [NavigationRail.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRail/NavigationRail.ts)).
  - `space`, `line` и `subtitle` внутри `role="listbox"` получают `role="presentation"` (`isSeparatorRoleAllowed()` в [NavigationRailDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRail/NavigationRailDesign.tsx)).
  - Пункты в открытых подменю `ListMenu[role="menu"]` и триггеры вложенных меню (`Advanced`) корректно получают `role="menuitem"`.
  - В `// :classes [!]` конструктора (`types.ts` и `NavigationRailDesign.tsx`) после `dxt-constructor --name NavigationRail` присутствует `subtitle`.
- **Замечания в shared-файлах (вне изолированного скоупа, НЕ редактировались):**
  1. **`packages/constructor/src/constructors/ListMenu/ListMenu.ts:72`**: задаёт `closeOnEsc: false` в `get binds()`, из-за чего подменю `Tools` не закрывается по клавише `Escape` без `control: true` (`TC-INT-004` во всех 3 браузерах).
  2. **`packages/d1/src/components/Ui/NavigationRailItem`** (и/или `NavigationRailItem` конструктор): при `loading: true` круговой индикатор `D1Progress` перекрывает текст и иконку `Loading` (`TC-VIS-005`). Также `isSkeleton: true` не отображает скелетон без обёртки `<D1Skeleton :active="true">`.
  3. **`packages/demo/index.html`**: отсутствует `<title>` (предсуществующий `document-title` в `axe-core`) и возможное уведомление Quirks Mode в Firefox.
- **Мелкие улучшения (P3):**
  - В [NavigationRailDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/NavigationRail/NavigationRailDesign.tsx#L259) теперь можно заменить `this.naming.getSubClass('subtitle')` на `this.classes?.value.subtitle` при следующем изменении файла.
  - В `forced-colors` режиме рамка бейджа `5` на `Inbox` слегка сливается с пунктирной рамкой `focus`.
  - При `ripple` (`d1-ripple`): в Playwright отмечено `pointer-events: auto` (клик по вложенному `<span>` текста перехватывается оверлеем `d1-ripple`, хотя клик по родительскому элементу `.d1-navigationRailItem` срабатывает штатно; проверка `pointer-events: none` рекомендуется для `Ripple`).

---

## 4. Active Failure & Regression Log

### `[RESOLVED]` `FAIL-1` — `TC-A11Y-001` (`aria-allowed-attr`, `aria-required-children`, `role="option"` в `role="menu"`)
- **Статус:** ✅ **Закрыто** в Stage 4 Full Regression (`2026-12-26`).
- **Доказательство:** `axe-core` в Chrome `159.0.8154.113` вернул `0` нарушений компонента во всех 4 состояниях (`light-closed`, `light-open`, `dark-closed`, `dark-open`). DOM-проверка подтверждает валидные роли на `role="menu"`, `role="listbox"` и открытых подменю `D1Window[role="menu"]`.

### `[OPEN — SHARED]` `TC-INT-004` (`P2`, Minor/A11y) — Подменю не закрывается по `Escape` без `control: true`
- **Дата / окружения:** `2026-12-26`, Chrome `159.0.8154.113`, Firefox `162.0.1`, WebKit `27.2`.
- **Воспроизведение:**
  1. Открыть `http://127.0.0.1:4175/component-navigation-rail`.
  2. В группе `Sub-Menus, Subtitles, Dividers, Spaces & HTML Slot` нажать на пункт `Tools`.
  3. Убедиться, что `Tools` открылся (`aria-expanded="true"`), а окно подменю (`Console`, `Metrics`, `Advanced`) видимо.
  4. Нажать `Escape`.
- **Ожидаемое поведение:** подменю `Tools` закрывается (`aria-expanded="false"`, окно скрыто).
- **Фактическое поведение:** `toolsExpandedAfterEsc: "true"`, `toolsVisibleAfterEsc: true` во всех 3 движках.
- **Корневая причина (подтверждена):** [ListMenu.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts#L67-L74) жёстко возвращает `closeOnEsc: false` в `get binds(): ConstrBind<WindowProps>`.
- **Рекомендуемый фикс (shared):** изменить `closeOnEsc` в `ListMenu.ts` (включать `true` или сделать пропсом со значением по умолчанию `true` для соответствия WAI-ARIA APG Menu Pattern, убедившись, что при вложенных меню закрывается только верхнее и фокус возвращается на триггер).
- **Критерий закрытия:** после фикса в `ListMenu.ts` и пересборки повторить `TC-INT-004` в Chrome, Firefox и WebKit — `toolsExpandedAfterEsc === "false"`, `toolsVisibleAfterEsc === false`.
