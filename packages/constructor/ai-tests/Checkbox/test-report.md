# Отчёт о визуальном и функциональном тестировании `Checkbox`

## 1. Краткое резюме (Executive Summary)

- **Компонент:** `Checkbox` ([`packages/constructor/src/constructors/Checkbox`](../../src/constructors/Checkbox)) -> [`D1Checkbox`](../../../d1/src/components/Ui/Checkbox/D1Checkbox.vue)
- **Демо-стенд:** [`DemoCheckboxPage.vue`](../../../demo/src/pages/components/DemoCheckboxPage.vue) (`http://127.0.0.1:4173/component-checkbox`)
- **Дата и время контрольного регресс-прогона:** `2026-12-25T21:15:23+07:00` (`2026-12-25T14:15:23Z`)
- **Стенд и матрица окружений:**
  - **OS:** macOS (`darwin`)
  - **Встроенный браузер-субагент (`c7d9d0f3-4d07-4576-80e4-717fb811d517`, ранее `3fcf7ecf-cfe6-403e-85cb-bb4b2c939f7d`):** полный интерактивный регресс (`50` запросов, `0` failed, `0` консольных/JS ошибок), проверена навигация `Back`, синхронизация `v-model:selected`, заполненные боксы `indeterminate`, заблокированные состояния, `Expose API`, `24` палитры в Light/Dark и `RTL`
  - **Chromium (`Chrome 159.0.8154.113`, Playwright):** полная матрица (`1920×1080`, `1440×900`, `1024×768`, `768×1024`, `375×812`, `320×568`, Light/Dark, LTR/RTL, `200%` масштаб / WCAG 1.4.12, `forced-colors`, `prefers-reduced-motion`, `axe-core` Light & Dark)
  - **Firefox (`162.0.1`, Gecko, Playwright):** визуал, клик/`Space`, `v-model:selected` (смена и снятие), `readonly`/`loading`, `1440×900` & `375×812`
  - **WebKit (`27.2`, Playwright):** визуал, клик/`Space`, `v-model:selected` (смена и снятие), `readonly`/`loading`, `1440×900` & `375×812`
  - **iOS Simulator:** не запускался, так как инструмент `xcrun simctl` / мобильный симулятор не использовался в текущей среде (требуется проверка на реальном/симулированном iOS Safari при целевом релизе).
- **Итог покрытия (`24` тест-кейса):**
  - ✅ **Пройдено (`Passed`):** `23 / 24` (`TC-VIS-001`–`006`, `TC-INT-001`–`006`, `TC-BND-001`–`003`, `TC-RSP-001`–`004`, `TC-A11Y-001`–`004`)
  - ⚠️ **Предупреждения (`Warning / Partial`):** `1 / 24` (`TC-LOG-001` — единственное предупреждение Firefox Quirks Mode из-за отсутствия `<!DOCTYPE html>` в HTML-шаблоне демо-приложения; у самого `D1Checkbox` ошибок и предупреждений `0`)
  - ❌ **Провалено (`Failed`):** `0 / 24`
  - ⏭️ **Пропущено (`Skipped`):** `0 / 24`
- **Ключевой вывод:** Все ранее выявленные дефекты (`TC-INT-002` с `v-model:selected`, `TC-A11Y-002` с `id`/`aria-*`/`FieldMessage`, `TC-A11Y-003` с `indeterminate`/`aria-checked="mixed"` и заливкой при `:indeterminate`, `TC-A11Y-004` с фокусом и `forced-colors`, `TC-VIS-003` со статичным `focus`/курсором/скрытием галочки при загрузке, `TC-VIS-004` со всеми 24 палитрами в Light и Dark, а также контраст warning в `TC-VIS-002`) исправлены и повторно подтверждены на реальной пересобранной библиотеке в Chromium, Firefox и WebKit.

---

## 2. Матрица результатов (Baseline Matrix)

### VIS — Визуальное соответствие

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-VIS-001` | Базовый рендеринг вариантов, иконок и слотов (Chromium / Firefox / WebKit) | ✅ | Во всех 3 движках (`1440×900`) контуры, галочки, `-` (`Indeterminate checked`), кастомные иконки `home` / `verified` / `close` (`Custom Indeterminate Icon`: `iconBg: rgba(30,64,175,0.92)`, `opacity: 1`) / `null` и слоты рендерятся ровно без артефактов. | `![TC-VIS-001](./screenshots/TC-VIS-001-chromium-1440x900-light.png)` `![Icons](./screenshots/TC-VIS-001-chromium-icons-slots.png)` `![Firefox](./screenshots/TC-VIS-001-firefox-1440x900.png)` `![WebKit](./screenshots/TC-VIS-001-webkit-1440x900.png)` |
| `TC-VIS-002` | Оформление описаний, сообщений и `required` индикатора | ✅ | Звёздочка `*` отделена логическим отступом (`marginInlineStart: 4px`); `With Warning Message` (`rgba(133, 77, 14, 0.92)`, контраст `5.70:1` >= `4.5:1`) и все 9 вариантов читаемы и выровнены. | `![TC-VIS-002](./screenshots/TC-VIS-002-chromium-appearances.png)` |
| `TC-VIS-003` | Состояния `disabled`, `readonly`, `focus`, `loading` и `skeleton` | ✅ | `Focus` (`.d1-checkbox--focus`) отображает контур `2px solid rgba(30, 64, 175, 0.72)` + ореол `rgba(30, 64, 175, 0.12)`; `Loading (boolean)` имеет `cursor: default`; `Loading (object)` скрывает галочку за спиннером (`opacity: 0`). | `![TC-VIS-003](./screenshots/TC-VIS-003-chromium-states.png)` |
| `TC-VIS-004` | 24 палитры в светлой и тёмной темах | ✅ | В Light и Dark все 24 палитры контрастны: в Light `white` даёт тёмную галочку `rgba(2, 6, 23, 0.92)` на белом фоне `rgba(255, 255, 255, 0.92)` (сливается с белым фоном демо-страницы по контракту палитры `white`) и `black` — светлую `rgba(248, 250, 252, 0.92)`; в Dark `red`..`stone` используют пастельные тона `dark200` (`red`: `254,202,202`) с тёмной галочкой, `white` — тёмную, `black` — светлую на `#000`; `axeDark` контрастных ошибок `0`. | `![Light](./screenshots/TC-VIS-004-chromium-palettes-light.png)` `![Dark](./screenshots/TC-VIS-004-chromium-palettes-dark.png)` |
| `TC-VIS-005` | Направление RTL (`Direction: RTL`) | ✅ | `dir="rtl"`, `scrollWidth: 1440 === clientWidth: 1440`, бокс зеркально справа (`itemLeft: 1320`, `infoLeft: 80`). | `![TC-VIS-005](./screenshots/TC-VIS-005-chromium-rtl.png)` |
| `TC-VIS-006` | Анимация отметки (`rAF`) и клавиатурный фокус-ореол | ✅ | `15` кадров (`t: 15ms` `inset(0px 100% 0px 0px)` -> `t: 131ms` `inset(0px 0.019% 0px 0px)` -> `t: 247ms` `inset(0px)`); при фокусе с клавиатуры видны ореол `40×40px` (`rgba(30, 64, 175, 0.12)`) и контур `2px solid rgba(30, 64, 175, 0.72)`. | `![TC-VIS-006](./screenshots/TC-VIS-006-chromium-focus-halo.png)` |

### INT — Функциональность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-INT-001` | Переключение `v-model` (клик, `Space`, `Set True`/`False`/`Toggle`) | ✅ | В Chromium (`false -> true -> false -> true -> false -> true`), Firefox `162.0.1` и WebKit `27.2` DOM и `Default Value` синхронизированы. | — |
| `TC-INT-002` | Синхронизация `v-model:selected` и снятие отметки (Chromium / Firefox / WebKit) | ✅ | В Chromium (`alpha -> beta -> alpha -> click alpha uncheck: none -> кнопка Select Alpha: checked: true, readout: alpha`), а также в Firefox `162.0.1` и WebKit `27.2` (`alpha -> uncheck: false, readout: none`) синхронизация полностью работает. | `![TC-INT-002](./screenshots/TC-INT-002-chromium-selected-synced.png)` |
| `TC-INT-003` | Защитные состояния (`Disabled`, `Readonly`, `Loading`) и `Blocked` счётчик | ✅ | После снятия скелетона `Dynamic Target` переключается, а при активных `disabled`/`readonly`/`loading` ни клик, ни `Space` (вкл. Firefox/WebKit) не меняют `checked`; `Blocked Trigger Count: 0`. | — |
| `TC-INT-004` | `Expose` (`setValue`, `clear`, `checkValidity`, `toFocus`) и `Events` | ✅ | `Check Validity` -> `valid: false`, `Set True` -> `valid: true`, `Set False` -> `valid: false`, `Clear` -> сброс, `toFocus()` -> `activeElement === input` (`true`); события `focus -> update:modelValue -> blur` фиксируются. | — |
| `TC-INT-005` | Интеграция с нативной `<form>` и `<D1Form>` | ✅ | Нативная форма: `Not submitted -> Form submitted (valid) -> Form reset` (показывает ошибку `required`); `<D1Form>`: `Invalid -> Valid ({ "newsletter": true }) -> Reset ({ "newsletter": false })`. | `![TC-INT-005](./screenshots/TC-INT-005-chromium-forms.png)` |
| `TC-INT-006` | Жизненный цикл (`Toggle Mount`) | ✅ | При скрытии счётчик в DOM `0`, при повторном монтировании восстанавливается `checked: true` без ошибок. | — |

### BND — Граничные значения

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-BND-001` | Пустые, пробельные и числовые (`0`, `-42`, `3.14`) значения | ✅ | Числовой `0` отображается как `'0'` в `label` и `description`; `'-42'` и `'3.14'` без потерь. | `![TC-BND-001](./screenshots/TC-BND-001-chromium-boundaries.png)` |
| `TC-BND-002` | Юникод, эмодзи, XSS-строки и перенос длинных слов (`220px`) | ✅ | `Tiếng Việt / Кириллица / 🚀 & <>` без искажений; `<img src=x onerror=alert(1)>` экранирован как текст (`0` тегов `<img>`/`<script>`); `AAAA...`/`BBB...` переносятся в `220px` (`narrowOverflow: false`). | `![TC-BND-001](./screenshots/TC-BND-001-chromium-boundaries.png)` |
| `TC-BND-003` | Серия из 5 быстрых кликов по чекбоксу | ✅ | Итог `checked: true` и `Default Value: true`, анимация и состояние модели не ломаются. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-RSP-001` | Десктоп (`1920×1080`, `1440×900`, `1024×768`), `Adaptive` и `Container` | ✅ | `1920×1080` и `1440×900`: `scrollWidth === clientWidth`, `Container` и `Adaptive` работают корректно. | — |
| `TC-RSP-002` | Кросс-браузерный лэйаут Firefox и WebKit (`1440×900`, `375×812`) | ✅ | На обоих движках `scrollWidth: 375 === clientWidth: 375`, визуальных поломок нет. | — |
| `TC-RSP-003` | Планшет и мобильный рефлоу (`768×1024`, `375×812`, `320×568`) | ✅ | На `768×1024` (`rightSm` `order: 0`) и `375×812` / `320×568` (`rightSm` `order: 4`) переполнение `0` (`scrollW === clientW`). | `![768x1024](./screenshots/TC-RSP-003-chromium-768x1024.png)` `![320x568](./screenshots/TC-RSP-003-chromium-320x568.png)` |
| `TC-RSP-004` | Масштаб `200%` (`fontSize: 32px`) и WCAG 1.4.12 на `1280×720` | ✅ | Текст переносится без наложений и обрезания (`scrollW: 1280 === clientW: 1280`). | `![TC-RSP-004](./screenshots/TC-RSP-004-chromium-zoom-text-spacing.png)` |

### A11Y — Доступность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-A11Y-001` | `axe-core` (Light/Dark) и размер цели (`WCAG 2.5.8`) | ✅ | Размер цели `.d1-checkbox__item` `40×40px` (>= `24×24px`); `0` нарушений на `D1Checkbox` и `D1FieldMessage` в Light и Dark (остаются 2 фоновых замечания оболочки демо-страницы: `document-title` и `heading-order`). | — |
| `TC-A11Y-002` | Ассоциация `id`, `aria-labelledby`, `aria-describedby` и `FieldMessage` на `<input>` | ✅ | `#demo-checkbox-a11y` найден на `<input>`; `aria-labelledby="demo-checkbox-label-id"`, `aria-describedby="demo-checkbox-desc-id demo-checkbox-helper-id"`; описание рендерится тегом `SPAN`. | — |
| `TC-A11Y-003` | Семантика `indeterminate` (`aria-checked="mixed"`) | ✅ | `input.indeterminate === true`, `aria-checked="mixed"`, `ariaSnapshot` сообщает `- checkbox "Indeterminate checked" [checked=mixed]`, бокс визуально заполнен с иконкой `-` (`close` на кастомном примере). | `![TC-RSP-003](./screenshots/TC-RSP-003-chromium-768x1024.png)` `![Icons](./screenshots/TC-VIS-001-chromium-icons-slots.png)` |
| `TC-A11Y-004` | Контраст фокус-индикатора (`WCAG 1.4.11`), `forced-colors` и `reduced-motion` | ✅ | Клавиатурный фокус отображает контур `2px solid rgba(30, 64, 175, 0.72)` (`4.7:1` в Light / `> 7:1` в Dark >= `3:1`) и ореол; при `forced-colors: active` виден `2px dashed rgb(0, 0, 0)` (иконка/граница `rgb(0, 0, 0)`); при `prefers-reduced-motion: reduce` `transitionDuration` равен `0s` для `__body` и `__icon > *`. | `![TC-VIS-006](./screenshots/TC-VIS-006-chromium-focus-halo.png)` |

### LOG — Стабильность и сеть

| ID | Сценарий | Статус | Фактический результат | Скриншот |
| --- | --- | :---: | --- | --- |
| `TC-LOG-001` | Логи консоли, ошибки JS и сетевые запросы (Chromium / Firefox / WebKit) | ⚠️ | Chromium и WebKit: `0` ошибок/предупреждений консоли, `0` `pageerror`, `0` failed requests. Firefox: `0` `pageerror`, но сохраняется 1 предупреждение оболочки демо о Quirks Mode (`no <!DOCTYPE html>`). | — |

---

## 3. Инженерный и UX-аудит

1. **Двусторонняя синхронизация `v-model:selected`:** исправлена ветка снятия отмеченного варианта и сброса `selected -> undefined` в `CheckboxSelected.ts`; многократные циклы выбора/снятия/кнопочного выбора работают идентично в Chromium, Firefox и WebKit.
2. **Доступность (`WCAG 2.2 AA` & `forced-colors`):**
   - `props.id`, `aria-labelledby`, `aria-describedby` (объединяющий `description.id` и `FieldMessage.id`) привязаны напрямую к нативному `<input>`.
   - `DescriptionInclude` в `Checkbox` рендерит `<span>` (`display: block`) для валидной вложенности в `<label>`.
   - `indeterminate` выставляет `aria-checked="mixed"` и DOM `.indeterminate` (строго для `type === 'checkbox'`), а CSS-правила расширены на `:indeterminate`, так как в Blink/Gecko/WebKit свойство `.indeterminate = true` отключает матчинг `:checked`.
   - Контур фокуса `2px solid {sys.palette.primary}` (`4.7:1` в Light) + `ui.forcedColorsFocus` решают WCAG 1.4.11 и Windows High Contrast.
   - Warning-токен `D1FieldMessage` (`0.92`, `5.70:1`) снял нарушение `color-contrast` в Light `axe-core`.
3. **Палитры Light & Dark и состояния загрузки:** замена косвенного маппинга `comp.color`/`comp.backgroundColor`/`comp.checked.color` на `{sys.palette.primary}` и `{sys.palette.onPrimary}` устранила коллизии в палитрах `white`, `black`, а также падение контраста в `Dark Mode` на всех 24 палитрах.
4. **Инфраструктурные заметки демо-оболочки:** 2 предупреждения `axe-core` (`document-title`, `heading-order`) и Quirks Mode warning в Firefox относятся к корневой обвязке демо-приложения, а не к `D1Checkbox`; `isDynamicSkeleton` по умолчанию стартует в `true` (переключается кнопкой `Toggle Skeleton`).

---

## 4. Активный журнал дефектов и регрессий

Активных открытых дефектов компонента `Checkbox` / `D1Checkbox` нет (`0 ❌`).

| Case ID | Статус | Исходная проблема | Дата закрытия и подтверждение |
| --- | :---: | --- | --- |
| `TC-INT-002` | **Закрыт** | `v-model:selected` оставался `'alpha'` после снятия галочки | `2026-12-25`: исправлено в `CheckboxSelected.ts`; подтверждено в Chromium, Firefox `162.0.1`, WebKit `27.2` + `CheckboxSelected.test.ts` (16/16) / `Checkbox.test.ts` (12/12). |
| `TC-A11Y-002` | **Закрыт** | Потерянный `props.id`, `aria-*` на `<label>`, без `FieldMessage.id` | `2026-12-25`: исправлено в `Checkbox.ts` & `CheckboxDesign.tsx` & `SwitchDesign.tsx`; подтверждено в DOM (`#demo-checkbox-a11y`, `aria-describedby="demo-checkbox-desc-id demo-checkbox-helper-id"`). |
| `TC-A11Y-003` | **Закрыт** | Отсутствовал `aria-checked="mixed"`, `.indeterminate`, и заливка при `:indeterminate` | `2026-12-25`: исправлено в `CheckboxDesign.tsx`, `Checkbox/style.scss`, `Checkbox/properties.json`; подтверждено `[checked=mixed]` и залитыми боксами `-` и `close`. |
| `TC-A11Y-004` | **Закрыт** | Слабый контраст ореола `~1.24:1`, не было фокуса в `forced-colors` | `2026-12-25`: добавлены `2px solid` outline в `D1Checkbox`/`D1Switch` и `ui.forcedColorsFocus` в `Checkbox/style.scss`; подтверждено (`4.7:1`, `2px dashed`). |
| `TC-VIS-003` | **Закрыт** | `link:focus`, статический `focus` не виден, `cursor: pointer` и галочка при `loading` | `2026-12-25`: исправлено в `Checkbox/properties.json`, `Checkbox/style.scss`, `D1Checkbox/properties.json`; подтверждено (`loadingCursor: default`, `loadingCheckedIconOpacity: 0`, видимый `Focus`). |
| `TC-VIS-004` | **Закрыт** | Коллизии `white` / `black` / Dark Mode палитр | `2026-12-25`: переведено на `{sys.palette.primary}` и `{sys.palette.onPrimary}` в `D1Checkbox/properties.json`; подтверждены все 24 палитры в Light & Dark (`axeDark` = 0 контрастных ошибок). |
| `TC-VIS-002` / `TC-A11Y-001` | **Закрыт** | Warning контраст `4.31:1` (< `4.5:1`), `*` без отступа | `2026-12-25`: `D1FieldMessage` (`5.70:1`) + `marginLeft(0.25em)` (`4px`); `axe-core` Light без контрастных ошибок. |
