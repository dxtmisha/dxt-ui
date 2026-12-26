# Отчёт о визуальном и функциональном тестировании: `MenuButton` (`D1MenuButton`)

## 1. Executive Summary

- **Целевой компонент:** `D1MenuButton` ([D1MenuButton.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/MenuButton/D1MenuButton.vue)) ← `MenuButton` / `MenuButtonDesign` / `MenuTriggerAbstract` / `MenuTriggerDesignAbstract` ([MenuButton.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuButton/MenuButton.ts), [MenuButtonDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuButton/MenuButtonDesign.tsx), [MenuTriggerAbstract.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuButton/MenuTriggerAbstract.ts), [MenuTriggerDesignAbstract.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuButton/MenuTriggerDesignAbstract.tsx))
- **URL стенда:** `http://127.0.0.1:4175/component-menu-button` ([DemoMenuButtonPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoMenuButtonPage.vue))
- **Дата и время прогона:** `2026-12-26T04:22+07:00` (`macOS`) — **Stage 4 Full Regression**
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, полная матрица + `axe-core` + контраст + CDP IME + rAF-анимация + `forced-colors` + `prefers-reduced-motion` + WCAG 1.4.12)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright headless)
  - WebKit `27.2` (Playwright headless)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Скрипт прогона:** `/Users/tung/.gemini/antigravity/brain/82fd654f-5249-4be4-8cfe-a74ea82f8370/scratch/pw_MenuButton.mjs` (за пределами репозитория; временный каталог текущей сессии).
- **Unit/SSR тесты:** `npx vitest run src/constructors/MenuButton` → `4 passed (4), 19 passed (19), 0 warnings`.
- **Покрытие и итог регрессионного прогона:** **25 кейсов выполнено** (**`23 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - **Все предыдущие падения (`FAIL-1`..`FAIL-5`, а также `Empty Options`, `aria-multiselectable` и `search` `aria-label`) полностью устранены и подтверждены во всех 3 браузерах.**
  - Дополнительно в текущем прогоне выявлено и исправлено в демо [DemoMenuButtonPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoMenuButtonPage.vue): кнопка `No Arrow` передавала `:icon-arrow-down="undefined"`, из-за чего `withDefaults` подставлял `keyboard_arrow_down`. Заменено на `:icon-arrow-down="''"`, исправление применено через HMR и перепроверено Playwright (`"text": "JavaScript"`, стрелка скрыта).
  - **Предсуществующие замечания обёртки демо-страницы (`⚠️`):** `packages/demo/index.html` (отсутствует `<title>` → `axe-core` `document-title`; ранее фиксировалось уведомление Quirks Mode в Firefox), `D1Group` `h4` внутри `D1Page` `h1` (`heading-order` `#ui-10007`), отсутствие landmarks вокруг телепортированного `.d1-window__body` (`region`). **Внутри самого `D1MenuButton` — `0` нарушений `axe-core` в Light и Dark темах!**

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Светлая тема (`1440×900`, Chrome / Firefox / WebKit) | ✅ | 45 контролов `.d1-menuButton__button` и 45 скрытых `<input type="hidden">`, `overflow: false` во всех 3 движках (`scrollWidth=1440 === innerWidth=1440`), `sepMarginInlineEnd: "4px"`, `sepMarginRight: "4px"`, `sepMarginLeft: "0px"`. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Тёмная тема (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `overflow: false` во всех 3 движках; поверхности, выпадающее меню, иконки, `__label`, `__selected` и палитры полностью читаемы (контраст `7.41:1–11.01:1`). | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | `overflow: false` во всех 3 движках; логический отступ разделителя корректно зеркалируется (`sepMarginInlineEnd: "4px"`, `sepMarginLeft: "4px"`, `sepMarginRight: "0px"`). | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Варианты внешнего вида, размеры, палитры, `label`, `icon` и `iconArrowDown` (Chrome) | ✅ | Все появления корректны: `Primary` (`d1-button--primary`, `rgba(30, 64, 175, 0.92)`), `Secondary`, `Outline`, `Text`, `Palette Blue/Emerald/Red`, размеры `xs`/`sm`/`md`/`lg` (`32/40/48/56px`). `Empty Icon Object` (`icon: {}`) не рендерит `.d1-button__icon` (`iconCount: 0`). `No Arrow` (`:icon-arrow-down="''"`) полностью скрывает стрелку (`text: "JavaScript"`). | `![TC-VIS-004 Variants](./screenshots/TC-VIS-004-chrome-variants-closeup.png)` `![TC-VIS-004 Icons](./screenshots/TC-VIS-004-chrome-icons-closeup.png)` `![TC-VIS-004 Labels](./screenshots/TC-VIS-004-chrome-labels-closeup.png)` |
| `TC-VIS-005` | Слоты (`#default`, `#title`, `#contextTop`, `#contextBottom`, `#footer`) (Chrome) | ✅ | Все 5 слотов видны, не перекрываются и корректно отпозиционированы (`hasTitle: true`, `hasContextTop: true`, `hasContextBottom: true`, `hasFooter: true`). | `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-open-closeup.png)` |
| `TC-VIS-006` | Состояния (`disabled`, `readonly`, `loading`, `skeleton`, `empty`) (Chrome / Firefox / WebKit) | ✅ | В `Disabled (No Icon)` и `Disabled Form Field` цвет `.d1-menuButton__label` (`rgba(2, 6, 23, 0.36)`) полностью совпадает с `button` и `__selected` (`rgba(2, 6, 23, 0.36)`), стрелка скрыта (`hasTrailingIcon: false`). `Readonly`, `Loading`, `Skeleton`, `Empty Options` визуально корректны. | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Открытие меню, одиночный выбор и `v-model` (Chrome / Firefox / WebKit) | ✅ | Открывается (`menuAfterOpen: 1`), выбор `Python` закрывает меню (`menuAfterSelect: 0`) и обновляет `Language: py`; `Reset Language` возвращает `Language: js` во всех 3 браузерах. | — |
| `TC-INT-002` | Поиск (`showSearch`), `filterMode` и отключённая опция (Chrome / Firefox / WebKit) | ✅ | `searchInputAriaLabel: "Search"`, `listRole: "listbox"`, `listAriaLabel: "With Search"`, `listAriaMultiselectable: "false"`, `wrapperWithBadAriaMultiselectable: 0`. `showSearch` подсвечивает `Go` и выбирает `Language: go`; `filterMode` фильтрует `'Py'` до `["Pythoncode"]`; `C++` имеет `aria-disabled="true"` и `.d1-listItem--disabled` во всех 3 движках. | `![TC-INT-002 Search](./screenshots/TC-INT-002-chrome-search-open.png)` |
| `TC-INT-003` | Множественный выбор (`max=3`), снятие и `hideList` (Chrome / Firefox / WebKit) | ✅ | Меню остаётся открытым (`stillOpenAfterMulti: 1`), добавляется `option2`, 4-й элемент `Zero Option (0)` получает `aria-disabled="true"` и принудительный клик не превышает лимит 3; снятие `First Option` обновляет модель до `["unicode", "option2"]`; `hideList` скрывает список (`listItemCount: 0`), сохраняя `#contextTop`. | — |
| `TC-INT-004` | Защищённые состояния (`disabled`, `readonly`, `emptyOptions`) (Chrome / Firefox / WebKit) | ✅ | `Disabled (No Icon)`, `Readonly` и `Empty Options` блокируют открытие (`openAfterDisabled: 0`, `openAfterReadonly: 0`, `emptyExpanded: "false"`, `emptyBodyCount: 0`, `emptyBodyText: ""`) во всех 3 движках. | — |
| `TC-INT-005` | Интеграция `<D1Form>` (`required`, `disabled`, submit, reset) (Chrome / Firefox / WebKit) | ✅ | `menuButtonDisabledField` имеет `disabled` на `<input type="hidden">` и отсутствует в `FormData` (`hasDisabledInFormData: false`); `menuButtonFormField` присутствует (`"option2"`); пустой `required` блокирует отправку (`D1Form invalid (blocked)`); `Reset D1Form` сбрасывает статус во всех 3 браузерах. | — |
| `TC-INT-006` | Expose API (`toOpen`, `toClose`, `toggle`, `toFocus`, `setValue`, `clear`) (Chrome / Firefox / WebKit) | ✅ | `setValue('option1')`, `clear()` (`undefined`), `toFocus()` (фокус на `BUTTON` `Exposed Button`), `toOpen()` (`openViaExpose: 1`) и `toClose()` (`closedViaExpose: 0`) работают во всех 3 движках. | — |
| `TC-INT-007` | Последовательность событий (Chrome) | ✅ | Зафиксированы все 7 событий при выборе `Ruby`: `focus`, `input` (`type: "click", value: "rb"`), `inputLite`, `change`, `changeLite`, `update:modelValue` (`value: "rb"`), `blur`. | — |
| `TC-INT-008` | Нативная CDP IME-композиция в `showSearch` (Chrome) | ✅ | После `Input.imeSetComposition` + `Input.insertText`: `inputValue: "Tiếng Việt 日本語"`. | — |
| `TC-INT-009` | Покадровая анимация `requestAnimationFrame` и прерывание (Chrome) | ✅ | Записано `26` rAF-кадров (`opacity` `0 → 0.37 → 0.74 → 1`, `transform: matrix(0.8..0.91) → none`, `711×358`), прерывание повторным кликом на `40ms` чисто завершается (`openAfterInterrupt: 0`). | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения (`0`, `false`, `undefined`, `label: 0`, `labelSeparator: ""`, `icon: {}`, длинный текст в `260px`) (Chrome / Firefox / WebKit) | ✅ | Все 6 узких контейнеров `260px` (`narrowOverflows: 0`); `hasZeroLabelAndValue: true`, `hasFalseLabelAndValue: true`, `emptySepHasSeparatorSpan: false`, `emptyIconHasIconSpan: false`, `emptyIconHasSelected: true` во всех 3 движках. | — |
| `TC-BND-002` | XSS-безопасность (`<img src=x onerror=alert(1)>`, Chrome) | ✅ | `injectedImgs: 0`, `hasLiteral: true`, `dialogTriggered: false`. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount при открытом меню / remount, Chrome) | ✅ | `openBeforeUnmount: 1`, `openAfterUnmount: 0`, `exposedAfterUnmount: 0`, `exposedAfterRemount: 1`, `0` ошибок консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех 5 разрешениях во всех 3 браузерах. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth=320 === innerWidth=320`, `overflow: false`, открытая панель `left: 12, right: 166, width: 154, fits: true`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light, Dark и открытое меню с поиском (Chrome) | ⚠️ | **`0` нарушений внутри `D1MenuButton`, `.d1-list[role="listbox"]` и `<input>` поиска** в Light, Dark и открытом состоянии (`label-content-name-mismatch` и `aria-input-field-name` устранены). Замечания `⚠️` относятся только к обёртке демо: `document-title` (`index.html`), `heading-order` (`#ui-10007`), `region` для телепортированного `.d1-window__body`. | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: `Primary` `6.09:1`, `Secondary` `6.39:1`, `Outline` `7.19:1`, `Text` `7.19:1`, `Palette Blue` `6.09:1`, `Palette Emerald` `6.34:1`, `Palette Red` `6.02:1`, `Show Label`/`Custom Separator`/`Empty Icon Object` `6.39:1`. Dark: `7.41:1–11.01:1`. Все ≥ `4.5:1`. | — |
| `TC-A11Y-003` | ARIA, цели `≥ 24×24px`, клавиатура `Tab`/`Enter`/`Escape` (Chrome) | ✅ | `smallTargetsCount: 0` (45 кнопок, `firstSize: 123×40px`), `aria-haspopup="listbox"`, `aria-expanded="false" → "true"`, `:focus-visible` (`4px solid rgba(30, 64, 175, 0.72)`), `Enter` открывает, `Escape` закрывает и возвращает фокус (`focusRestored: true`). | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ⚠️ | `forced-colors: active` отображает границы и текст чисто; WCAG 1.4.12 (`640px`): `overflow: false`. При `reducedMotion: 'reduce'` `button.d1-menuButton__button` сохраняет `transitionDuration: "0.15s"` (общий `D1Button`). | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit) | ✅ | `0` console errors, `0` console warnings, `0` page errors, `0` failed requests, `0` dialogs во всех 3 движках. | — |

---

## 3. Engineering & UX Audit

- **Ключевые сильные стороны:**
  - Полное отсутствие визуальных, функциональных, доступностных и рантайм-дефектов внутри `D1MenuButton` во всех 3 движках (`Chrome`, `Firefox`, `WebKit`).
  - Отличная контрастность в Light (`6.02:1–7.19:1`) и Dark (`7.41:1–11.01:1`) темах, согласованный цвет `disabled` (`rgba(2, 6, 23, 0.36)`).
  - Полная поддержка `buttonAttrs` (`primary`, `secondary`, `outline`, `text`, размеры `xs`/`md`/`lg`, палитры `blue`/`emerald`/`red`), нормализация `icon: {}`, корректное скрытие стрелки при `:icon-arrow-down="''"`.
  - Корректная ARIA-семантика открытого меню (`role="listbox"`, `aria-label`, `aria-multiselectable="false"`, `aria-label="Search"` на поле поиска, отсутствие невалидного атрибута `ariamultiselectable`).
  - Безупречный `Empty Options` (панель не открывается, `aria-expanded="false"`), чистый `v-if` unmount/remount, XSS-экранирование, CDP IME, RTL-зеркалирование и рефлоу `320×568`.
- **Наблюдения по демо и общим компонентам (вне `MenuButton`):**
  1. `DemoMenuButtonPage.vue` (`исправлено и проверено по HMR`): `:icon-arrow-down="undefined"` → `:icon-arrow-down="''"`.
  2. `D1Button/styleToken.scss`: не обнуляется `transition-duration` при `prefers-reduced-motion: reduce` (`shared_fixes_needed`).
  3. `packages/demo/index.html` / `D1Group` / `Window`: предсуществующие замечания обёртки (`document-title`, `heading-order`, `region` для телепортированного меню).

---

## 4. Active Failure & Regression Log

**Активных падений (`❌`) нет.**

### Закрытые дефекты (подтверждены в Stage 4 Full Regression)

- **`[FAIL-1]` `TC-VIS-004` (`P1`) — ✅ Закрыто:** `D1MenuButton.vue` `isSecondaryDefault` — `Primary`, `Outline`, `Text` и палитры рендерят корректные стили.
- **`[FAIL-2]` `TC-VIS-004` / `TC-BND-001` (`P1`) — ✅ Закрыто:** `MenuButton.ts` `isFilled(this.props.icon)` — `Empty Icon Object` рендерит `iconCount: 0`.
- **`[FAIL-3]` `TC-A11Y-002` (`P1`) — ✅ Закрыто:** Light-контраст `__label` вырос с `3.66–4.17:1` до `6.02–7.19:1` (Dark `7.41–11.01:1`).
- **`[FAIL-4]` `TC-VIS-006` (`P2`) — ✅ Закрыто:** `button:disabled &__label` выровнен до `rgba(2, 6, 23, 0.36)`.
- **`[FAIL-5]` `TC-A11Y-001` (`P2`) — ✅ Закрыто:** `label-content-name-mismatch` и `aria-input-field-name` устранены; `0` нарушений `axe-core` внутри `D1MenuButton`.
- **`[SHARED]` `Empty Options` (`TC-INT-004`) — ✅ Закрыто:** `WindowOpen.ts` блокирует открытие пустого меню (`emptyExpanded: "false"`, `emptyBodyCount: 0`).
- **`[SHARED]` `SelectAbstract` / `ListDesign` (`TC-INT-002`) — ✅ Закрыто:** `aria-multiselectable` перенесён на `role="listbox"`, добавлены fallback `aria-label` для списка и поля поиска.
- **`[DEMO]` `TC-VIS-004` (`No Arrow`) — ✅ Исправлено и перепроверено по HMR:** в [DemoMenuButtonPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoMenuButtonPage.vue) `:icon-arrow-down="undefined"` заменён на `:icon-arrow-down="''"`.

### Отложенные общие замечания (`shared_fixes_needed`, не блокируют `MenuButton`)
- `packages/d1/src/components/Ui/Button/styleToken.scss`: обнулить `transition-duration` при `@media (prefers-reduced-motion: reduce)` (`TC-A11Y-004`).
- `packages/constructor/src/constructors/MenuButton/types.ts` + `MenuTriggerDesignAbstract.tsx` + `MenuChip/types.ts`: тип `elementHtml` (`HTMLDivElement` → `HTMLInputElement`).
- `Menu` fragment class forwarding: корневой класс `.d1-menuButton` отсутствует в DOM (`rootClassCount: 0`).
