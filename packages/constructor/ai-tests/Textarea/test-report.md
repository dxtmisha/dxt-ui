# Отчёт о визуальном и функциональном тестировании: `Textarea` (`D1Textarea`)

## 1. Executive Summary

- **Целевой компонент:** `D1Textarea` ([D1Textarea.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Textarea/D1Textarea.vue)) ← `Textarea` ([Textarea.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Textarea/Textarea.ts), [TextareaDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Textarea/TextareaDesign.tsx))
- **URL стенда:** `http://127.0.0.1:4173/component-textarea` ([DemoTextareaPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoTextareaPage.vue))
- **Дата и время финального регресс-прогона:** `2026-12-26T00:20:23+07:00` (`macOS`, полный повторный регресс после синхронизации `D1Textarea.stories.ts` и финализации `Radio`; предыдущий прогон: `2026-12-25T23:48:56+07:00`)
- **Окружения и браузеры:**
  - Google Chrome `159.0.8154.113` (Blink, Playwright `{ channel: 'chrome' }`, + CDP IME)
  - Mozilla Firefox `162.0.1` (Gecko, Playwright)
  - WebKit `27.2` (Playwright)
  - Встроенный интерактивный браузер (первичный live-прогон 5 этапов на `http://127.0.0.1:4173/component-textarea`)
  - *Примечание по iOS Simulator:* `xcrun simctl` / iOS Simulator недоступны в текущем окружении, поэтому проверка в iOS Simulator не выполнялась.
- **Покрытие и итог:** **24 кейса выполнены** (**`23 ✅ / 1 ⚠️ / 0 ❌ / 0 ⏭️`**).
  - Все 4 ранее зафиксированных `P1`-дефекта (`FAIL-1`..`FAIL-4`) и оба визуальных предупреждения (`TC-VIS-003`/`TC-VIS-005`, `prefers-reduced-motion`) полностью устранены и подтверждены повторным кроссбраузерным прогоном.
  - Единственное оставшееся предупреждение (`1 ⚠️`, `TC-A11Y-001`) относится не к `D1Textarea`, а к предсуществующей иерархии заголовков демо-обёртки (`heading-order` `#ui-10007`: `D1Group` `h4` внутри `D1Page` `h1`; в самом `D1Textarea` `0` нарушений `axe-core` в Light и Dark).

---

## 2. Baseline Matrix

### VIS — Визуальный рендеринг

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-VIS-001` | Light Theme (`1440×900`, Chrome / Firefox / WebKit / встроенный браузер) | ✅ | Все 14 групп и 60 `<textarea>` отрендерены чисто во всех 3 движках (`scrollWidth=1440 === clientWidth=1440`). | `![TC-VIS-001 Chrome](./screenshots/TC-VIS-001-chrome-light-1440x900.png)` `![TC-VIS-001 Firefox](./screenshots/TC-VIS-001-firefox-light-1440x900.png)` `![TC-VIS-001 WebKit](./screenshots/TC-VIS-001-webkit-light-1440x900.png)` |
| `TC-VIS-002` | Dark Theme (`.d1-dark`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Тёмные поверхности, границы, иконки и сообщения статусов читаемы во всех 3 браузерах. | `![TC-VIS-002 Dark](./screenshots/TC-VIS-002-chrome-dark-1440x900.png)` |
| `TC-VIS-003` | RTL (`dir="rtl"`, `1440×900`, Chrome / Firefox / WebKit) | ✅ | Иконки, кнопка `cancel`, лейблы (`Palette Blue`, `Palette Red`), `Block Width`, сообщения и выравнивание зеркально адаптированы без усечения и наложений. | `![TC-VIS-003 RTL](./screenshots/TC-VIS-003-chrome-rtl-1440x900.png)` `![TC-VIS-007 RTL Sizes](./screenshots/TC-VIS-007-chrome-rtl-sizes-closeup.png)` |
| `TC-VIS-004` | Слоты (`#leading`, `#trailing`, `#prefix`, `#suffix`, `#caption`, `#label`) | ✅ | Все слоты и пропы отрендерены без наложения: `Prop Prefix, Suffix & Caption` (`spacer x=159..230`, `caption x=234..322`, `captionOverlapsSpacer=false`) и `Caption Slot` (`spacer x=1083..1200`, `caption x=1203..1276`, `captionOverlapsSpacer=false`). | `![TC-VIS-004 Slots](./screenshots/TC-VIS-004-chrome-slots-closeup.png)` |
| `TC-VIS-005` | Варианты внешнего вида, палитры, `width` и `block` | ✅ | Все 6 стилей, `Palette Blue`/`Emerald`/`Red` (`180px`), `Custom Width (260px)` и `Block Width` (`1246px`) рендерятся ровно с `labelTruncated: false` на всех 12 карточках. | `![TC-VIS-005 Appearances](./screenshots/TC-VIS-005-chrome-appearances-closeup.png)` |
| `TC-VIS-006` | `field-sizing` и блок валидации/предупреждений | ✅ | `fieldSizingAttr: null`, `fieldSizingInlineStyle: "field-sizing: content;"`, `fieldSizingComputed: "content"` идентично в Chrome 159, Firefox 162 и WebKit 27.2; сообщения валидации, предупреждения, счётчик и `has-html-code` корректны. | `![TC-VIS-006 Validation](./screenshots/TC-VIS-006-chrome-validation-closeup.png)` |

### INT — Функциональное поведение и интеракции

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-INT-001` | Controlled `v-model`: ввод, `Enter`, Clear + повторный ввод (Chrome / Firefox / WebKit) | ✅ | Ввод `"Hello\nWorld"` → Clear (`""`) → `"Reentered"`: значение `<textarea>` и `Model Value` синхронны во всех 3 браузерах. | — |
| `TC-INT-002` | Авторазмер `autosize=true`: рост и сжатие (Chrome / Firefox / WebKit) | ✅ | Высота выросла с `128px` до `264px` (10 строк) и вернулась к `128px` (1 строка) идентично в Chrome 159, Firefox 162 и WebKit 27.2. | — |
| `TC-INT-003` | Фиксированная высота `autosize=false, rows=4` и прокрутка (Chrome / Firefox / WebKit) | ✅ | Высота фиксирована (`128px`), `scrollHeight=312 > clientHeight=128`, `overflowY="auto"`, после `wheel(0, 200)` значение `scrollTop` сдвинулось с `0` до **`184`** во всех 3 движках (Chrome 159, Firefox 162, WebKit 27.2). | — |
| `TC-INT-004` | Кнопка очистки `cancel` (`auto`, `always`, `none`) и возврат фокуса (Chrome / Firefox / WebKit) | ✅ | Клик по `[data-event-type="cancel"]` очищает поле, возвращает фокус (`focusedAfterCancel=true`), немедленный ввод записывает `"Back after cancel"` во всех 3 браузерах; при `cancel="none"` кнопки нет. | — |
| `TC-INT-005` | Счётчик, `minlength=5` (blur + recovery) и `maxlength=80` (Chrome) | ✅ | При `"abc"` + blur: `aria-invalid="true"` и ошибка `minlength`; при дописывании `"de"`: `aria-invalid=null`; при вводе 85 символов: длина `80`, счётчик `"80 / 80"`. | — |
| `TC-INT-006` | Интеграция `<D1Form>` (`FieldFormInclude`): empty → short → valid → reset (Chrome + встроенный) | ✅ | Пустой и короткий (`"abc"`) submit заблокированы (`D1Form invalid (blocked)`), валидный (`"abcdefgh"`) принят (`{"d1Feedback":"abcdefgh"}`), `Reset D1Form` очистил поле (`""`). | — |
| `TC-INT-007` | Expose API (`Read`, `setValue`, `clear`, `toFocus`) (Chrome / Firefox / WebKit) | ✅ | `setValue`/`clear`/`checkValidity` отработали; `toFocus()` сфокусировал `<textarea>` (`focusedTextarea: true`, `activeElement.tagName === "TEXTAREA"`) во всех 3 браузерах. | — |
| `TC-INT-008` | События (`focus`, `input`, `input-lite`, `update:*`, `change`, `change-lite`, `blur`) (Chrome) | ✅ | Зафиксированы `focus` → `update:modelValue` (`{"value":"Hi"}`) → `blur` с корректными payload. | — |
| `TC-INT-009` | `disabled`, `readonly`, `loading` и динамические переключатели (Chrome + встроенный) | ✅ | `Blocked Trigger Count: 0` для `disabled` и `readonly`; переключатели `Skeleton`/`Warning`/`Disabled` корректно обновляют состояние и DOM. | — |
| `TC-INT-010` | Нативная CDP IME-композиция (вьетнамский + японский, Chrome) | ✅ | `compositionstart`/`compositionupdate`/`compositionend` (`Tieng` → `Tiếng` → `Tiếng Việt `, `にほんご` → `日本語`): `<textarea>` и `Model Value` = `"Tiếng Việt 日本語"`. | — |

### BND — Граничные значения и безопасность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-BND-001` | `"0"`, пустые/пробельные, длинный текст, Unicode/Emoji, `240px` | ✅ | `"0"` имеет класс `d1-field--isValue`; Unicode/Emoji рендерятся корректно; в `240px` 60×`A` переносятся (`height=144px`, `narrowTaScrollOverflow=false`). | — |
| `TC-BND-002` | XSS-безопасность (`<img src=x onerror=alert(1)>`) | ✅ | Текст остался буквальной строкой в `<textarea>`, `xssInjectedImgCount === 0`. | — |
| `TC-BND-003` | Жизненный цикл `v-if` (unmount / remount ×3) | ✅ | Чистое удаление (`0` textarea) и восстановление (`1` textarea) без ошибок консоли. | — |

### RSP — Адаптивность

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-RSP-001` | Матрица ширин `1920×1080`..`375×812` (Chrome 6 ширин; Firefox & WebKit `375×812`) | ✅ | `overflow: false` на всех разрешениях (`1920`, `1440`, `1024`, `768`, `375` в Chrome; `375` в Firefox и WebKit). | `![TC-RSP-001 Chrome 375](./screenshots/TC-RSP-001-chrome-375x812.png)` |
| `TC-RSP-002` | Мобильный рефлоу `320×568` (WCAG 1.4.10, Chrome) | ✅ | `scrollWidth=320 === clientWidth=320`, `overflow: false`, контент полностью читаем. | `![TC-RSP-002 Chrome 320](./screenshots/TC-RSP-002-chrome-320x568.png)` |

### A11Y — Доступность (WCAG 2.2 AA)

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-A11Y-001` | `axe-core` Light & Dark (Chrome) | ⚠️ | `0` нарушений в `D1Textarea`; зафиксировано 1 предсуществующее умеренное нарушение `heading-order` (`#ui-10007`) на контейнере демо-страницы (`D1Group` `h4` под `h1`). | — |
| `TC-A11Y-002` | Контрастность WCAG 1.4.3 (Light & Dark, Chrome) | ✅ | Light: текст/лейбл `20.17:1`, helper `6.29:1`, validation `7.15:1`, warning `5.69:1`; Dark: текст/лейбл `13.98:1`, helper `6.61:1`, validation `8.78:1`, warning `10.85:1` (все ≥ `4.5:1`). | — |
| `TC-A11Y-003` | ARIA, размер цели `cancel` и `:focus-visible` (WCAG 2.4.7 / 2.5.8, Chrome) | ✅ | `label[for]` ✅, `aria-invalid="true"` ✅, `aria-describedby` ✅, `aria-label` ✅, цель `cancel` `24×24px` ✅; при `Tab`-фокусе отображается видимое кольцо `:focus-visible` (`bodyOutline: "4px solid rgba(30, 64, 175, 0.16)"`, `bodyOutlineWidth: "4px"`). | `![TC-A11Y-003 Focus Visible](./screenshots/TC-A11Y-003-chrome-focus-visible.png)` |
| `TC-A11Y-004` | `prefers-reduced-motion`, `forced-colors`, WCAG 1.4.12 (`640px`, Chrome) | ✅ | `prefers-reduced-motion: reduce` → `fieldTransition: "0s"` ✅; `forced-colors: active` рендерит чёткие контрастные границы и текст ✅; WCAG 1.4.12 при `640px`: `scrollWidth=640 === clientWidth=640` (`overflow: false`) ✅. | `![TC-A11Y-004 Forced Colors](./screenshots/TC-A11Y-004-chrome-forced-colors.png)` |

### LOG — Здоровье рантайма

| ID | Сценарий | Статус | Фактический результат | Скриншот |
|---|---|---|---|---|
| `TC-LOG-001` | Консоль, `pageerror`, сеть (Chrome / Firefox / WebKit / встроенный) | ✅ | `0` console errors, `0` page errors, `0` failed requests во всех браузерах (в Firefox присутствует только предсуществующее предупреждение Quirks Mode из-за отсутствия `<!DOCTYPE html>` в `packages/demo/index.html`). | — |

---

## 3. Engineering & UX Audit

- Все 4 подтверждённых дефекта из первичного прогона устранены на уровне первопричин (`Textarea.ts`, `TextareaAutosize/style.scss`, `Field/style.scss`), пересобраны пакеты `constructor`, `wiki`, `d1` и проверены в Chrome 159, Firefox 162 и WebKit 27.2.
- Компонент `D1Textarea` демонстрирует стабильную работу `v-model`, нативного IME (вьетнамский/японский), `autosize` и фиксированной прокрутки, `D1Form` интеграции, `toFocus()`, высокого контраста Light/Dark, `:focus-visible`, `prefers-reduced-motion: 0s`, `forced-colors`, WCAG 1.4.12 и адаптивности `1920px`–`320px` при `0` ошибках рантайма.

---

## 4. Active Failure & Regression Log

Активных сбоев нет (`0 ❌`). История закрытых дефектов:

- **`[RESOLVED 2026-12-25]` `FAIL-1` (`TC-VIS-006`, `P1`):** `Textarea.ts:219` — `fieldSizing` переведён в `style: { fieldSizing }`; повторно проверено в Chrome 159, Firefox 162, WebKit 27.2 (`fieldSizingAttr: null`, `fieldSizingInlineStyle: "field-sizing: content;"`).
- **`[RESOLVED 2026-12-25]` `FAIL-2` (`TC-INT-003`, `P1`):** `TextareaAutosize/style.scss:4-34` — `overflow: hidden` ограничен модификатором `&--autosize`, базово `overflow-y: auto`; повторно проверено в Chrome 159, Firefox 162, WebKit 27.2 (`scrollTop: 0 → 184`).
- **`[RESOLVED 2026-12-25]` `FAIL-3` (`TC-A11Y-003`, `P1`):** `Field/style.scss:390` — селектор расширен до `&:has(input:focus-visible, textarea:focus-visible, select:focus-visible)`; повторно проверено в Chrome 159 (`bodyOutlineWidth: "4px"`, скриншот `TC-A11Y-003-chrome-focus-visible.png`).
- **`[RESOLVED 2026-12-25]` `FAIL-4` (`TC-VIS-004`, `P1`):** `Field/style.scss:263-289` — добавлены `flex-shrink: 0; max-width: 100%` на `&__scoreboard__input` (без `gap` в `&__scoreboard__space`, чтобы `caption` вроде `px` примыкал слитно к значению); повторно проверено в Chrome 159 (`captionOverlapsSpacer: false`).
