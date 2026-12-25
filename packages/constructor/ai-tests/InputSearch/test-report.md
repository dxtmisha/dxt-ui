# Отчёт о визуальном и функциональном тестировании: `InputSearch` (`D1InputSearch`)

## 1. Executive Summary

- **Целевой компонент:** `D1InputSearch` ([D1InputSearch.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/InputSearch/D1InputSearch.vue)) ← `InputSearch` ([InputSearch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearch.ts), [InputSearchQuery.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearchQuery.ts), [InputSearchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearchDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4173/component-input-search` ([DemoInputSearchPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoInputSearchPage.vue))
- **Дата и время регресс-прогона:** `2026-12-26T00:49:31+07:00` (`macOS`, полный регресс после снятия зазора `#caption` в `Field/style.scss`; первичный прогон: `2026-12-26T00:26:28+07:00`, пост-фикс прогон: `2026-12-26T00:35:56+07:00`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + CDP IME + `axe-core`)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - Встроенный интерактивный браузер (живая верификация всех 4 исправлений на `http://127.0.0.1:4173/component-input-search`)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог регресса:** **24 кейса выполнены** (**`23 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**; ранее `19 ✅ / 1 ⚠️ / 4 ❌`).
  - **Все 4 ранее открытых `P1`-дефекта (`FAIL-1`..`FAIL-4`) полностью устранены и подтверждены во всех 3 браузерах и во встроенном браузере.**
  - **Единственное предупреждение (`1 ⚠️`, `TC-A11Y-001`):** относится не к `D1InputSearch`, а к предсуществующей иерархии заголовков обёртки демо-страницы (`heading-order` `#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`; в самом `D1InputSearch` `0` нарушений `axe-core` в Light и Dark).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit) | ✅ | Все 36 `D1InputSearch` без переполнения (`overflow: false`), `type="search"`, `inputmode="search"`, `enterkeyhint="search"`, системный `::-webkit-search-cancel-button` скрыт во всех 3 движках. | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Все поверхности, границы, иконки и тексты читаемы во всех 3 движках. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Иконки поиска/очистки, лейблы и текст зеркально выровнены без наложений. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` |
| `TC-VIS-004` | Варианты внешнего вида, палитры, `width` и `block` (Chrome) | ✅ | `Classic`, `Filled`, `Outlined`, `Tonal`, `Boxed`, `Basic`, `Palette Blue`/`Emerald`/`Red`, `260px` и `Block Width` отображаются чисто. | `![TC-VIS-004 Appearances](./screenshots/TC-VIS-004-chrome-appearances-closeup.png)` |
| `TC-VIS-005` | Слоты (`#label`, `#leading`, `#prefix`, `#suffix`, `#trailing`, `#caption`) (Chrome + встроенный) | ✅ | Все 6 слотов отрендерены чисто: **`Custom #label` отображается над полем и связан через `<label for="ui-10122">`** (`customLabelLinked: true`), `#caption` примыкает слитно без зазора и без перекрытия (`spacerRight=339.48 === captionLeft=339.48`, `gap: 0px`, `overlaps: false`). | `![TC-VIS-005 Slots](./screenshots/TC-VIS-005-chrome-slots-closeup.png)` |
| `TC-VIS-006` | Состояния, `counter-show + maxlength`, `warning`, `loading`, `skeleton` (Chrome / Firefox / WebKit / встроенный) | ✅ | Все состояния чисты; **`Counter & Maxlength` отображает `"5 / 32"`** (`counterMaxAttr: "32"`) во всех 3 движках и встроенном браузере. | `![TC-VIS-006 States](./screenshots/TC-VIS-006-chrome-states-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Интерактивный `v-model`, `cancel`, повторный ввод и пресеты (Chrome / Firefox / WebKit) | ✅ | Клик `cancel` очищает поле и возвращает фокус (`focusedAfterCancel: true`); повторный ввод `"Grid"` и пресет `"Typography tokens"` синхронны во всех 3 браузерах. | — |
| `TC-INT-002` | Debounce (`minQuery=3, delay=500ms`): `Backspace` ниже `minQuery`, `Enter` и race (Chrome / Firefox / WebKit / встроенный) | ✅ | При `"ab"` (`< minQuery`) модель не триггерится и кнопка `cancel` видна (`belowMinCancelCount: 1`); после `"abc"` + немедленного `Backspace` **текст сохраняется (`afterBackspaceInputVal: "ab"`)** во всех 3 браузерах; `Enter` на `"abcd"` отправляет немедленно (`Debounced model: abcd`); `Clear External` во время debounce не перезаписывается (`afterRaceInputVal: ""`). | — |
| `TC-INT-003` | Мгновенный поиск (`delay=0, minQuery=0, type="text"`) (Chrome / Firefox / WebKit) | ✅ | Ввод `"q"` мгновенно обновляет `Instant model: q` во всех 3 браузерах. | — |
| `TC-INT-004` | Защищённые состояния (`disabled`, `readonly`) и динамические переключатели (Chrome) | ✅ | Ввод заблокирован; динамические состояния переключаются корректно. | — |
| `TC-INT-005` | Интеграция `<D1Form>` и нативного `<form>` (Chrome / Firefox / WebKit) | ✅ | Пустой и короткий (`"ab"`) submit заблокированы (`D1Form invalid (blocked)`), валидный `"query"` принят (`{"d1Search":"query"}`), `Reset D1Form` сбрасывает поле во всех 3 браузерах. | — |
| `TC-INT-006` | Expose API (`setValue`, `clear`, `toFocus`, `checkValidity`) (Chrome / Firefox / WebKit) | ✅ | `setValue('Programmatic')` → `value=Programmatic, valid=true`; `toFocus()` фокусирует `<input type="search">` (`focusedInput: true`) во всех 3 браузерах. | — |
| `TC-INT-007` | События (`focus`, `input`, `update:*`, `blur`) (Chrome) | ✅ | Зафиксированы `update:modelValue` (`{"value":"Hi"}`) и `blur`. | — |
| `TC-INT-008` | Нативная CDP IME-композиция (вьетнамский + японский, Chrome) | ✅ | После `compositionstart`/`compositionupdate`/`insertText`: `<input>` и `Debounced model` = `"Tiếng Việt 日本語"`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | Граничные значения: `""`, `"   "`, `"0"`, Unicode в `220px` (Chrome / Firefox / WebKit / встроенный) | ✅ | **`Numeric Zero String` (`value="0"`) имеет `d1-field--isValue` (`true`) и видимую кнопку `cancel` (`zeroHasCancelVisible: true`, `opacity: "1"`)** во всех 3 движках; узкий контейнер `220px` без переполнения (`narrowFieldOverflow: false`). | — |
| `TC-BND-002` | XSS-безопасность (`<img src=x onerror=alert(1)>`, Chrome) | ✅ | Значение сохранено буквально (`xssLiteralPreserved: true`), `xssInjectedImgCount === 0`. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount при активном debounce / remount, Chrome) | ✅ | `countUnmounted: 0`, `countRemounted: 1`, `0` ошибок консоли после истечения таймера. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица `1920×1080`..`375×812` (Chrome / Firefox / WebKit) | ✅ | `overflow: false` на всех разрешениях во всех 3 движках. | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth=320 === clientWidth=320`, `overflow: false`. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | **`0` нарушений в `D1InputSearch`** в Light и Dark (`serious: label-title-only` `#ui-10122` полностью устранён!). Остаётся только предсуществующее умеренное нарушение `heading-order` (`#ui-10007`) на обёртке демо-страницы (`D1Group` `h4` под `D1Page` `h1`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: текст/лейбл `20.17:1`, helper `6.29:1`, validation `7.15:1`, warning `5.69:1`; Dark: текст/лейбл `13.98:1`, helper `6.61:1`, validation `8.78:1`, warning `10.85:1` (все ≥ `4.5:1`). | — |
| `TC-A11Y-003` | ARIA, клавиатурный `:focus-visible` и цель `cancel` (WCAG 2.4.7 / 2.5.8, Chrome) | ✅ | `labelForLinked: true`, `aria-describedby` задан, `aria-label` пробрасывается, `cancel` = `24×24px`, при `Tab`/`Shift+Tab` `focusVisible: true` и `bodyOutline: "2px solid ..."`. | — |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce` → `fieldTransition: "0s"` ✅; `forced-colors: active` контрастен ✅; WCAG 1.4.12 (`640px`): `overflow: false` ✅. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit / встроенный) | ✅ | `0` console errors, `0` page errors, `0` failed requests во всех 3 движках (в Firefox только предсуществующее предупреждение Quirks Mode из `packages/demo/index.html`). | — |

---

## 3. Engineering & UX Audit

- Все 4 подтверждённых дефекта устранены на уровне первопричин (`InputSearchQuery.ts`, `InputSearch.ts`, `Field.ts`) без костылей, пересобраны пакеты `constructor` и `d1` и подтверждены в Chrome 159, Firefox 162, WebKit 27.2 и встроенном браузере.
- Компонент `D1InputSearch` обеспечивает предсказуемое редактирование с debounce и `minQuery`, отображение лимита счётчика, корректную работу `"0"` и слота `#label`, полную совместимость с `<D1Form>`, IME и WCAG 2.2 AA при `0` ошибках рантайма.

---

## 4. Failure & Regression History

Все активные сбои закрыты (`0` открытых).

- **`[FAIL-1]` `TC-INT-002` (`P1`) — ✅ Закрыт `2026-12-26T00:35:56+07:00`:** [InputSearchQuery.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearchQuery.ts) сохраняет `draft.value` при `0 < value.length < minQuery` и сбрасывает таймер при внешнем изменении `value.item`; [InputSearch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearch.ts#L255-L275) синхронизирует `FieldInclude` через `getFieldValue()`. Верифицировано в Chrome 159, Firefox 162, WebKit 27.2 и встроенном браузере (`afterBackspaceInputVal: "ab"`, `belowMinCancelCount: 1`).
- **`[FAIL-2]` `TC-VIS-006` (`P1`) — ✅ Закрыт `2026-12-26T00:35:56+07:00`:** [InputSearch.ts:L110-L114](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearch.ts#L110-L114) пробрасывает `maxlength: this.props.maxlength` в `FieldInclude`. В 3 браузерах счётчик отображает `"5 / 32"`.
- **`[FAIL-3]` `TC-BND-001` (`P1`) — ✅ Закрыт `2026-12-26T00:35:56+07:00`:** [InputSearch.ts:L152-L163](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputSearch/InputSearch.ts#L152-L163) передаёт `isZeroTrue = true` в `FieldValueInclude`. В 3 браузерах `zeroHasIsValueClass: true`, `zeroHasCancelVisible: true`.
- **`[FAIL-4]` `TC-VIS-005` / `TC-A11Y-001` (`P1`) — ✅ Закрыт `2026-12-26T00:35:56+07:00`:** [Field.ts:L118](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Field/Field.ts#L118) передаёт `this.slots` в `FieldLabelInclude.is(...)`. `Custom #label` отображается со связью `<label for>`, `axe-core` `label-title-only`: `0` нарушений в Light и Dark.
