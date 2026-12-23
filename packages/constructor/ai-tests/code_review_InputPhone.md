# Entity Code Review: `InputPhone`

**Директория:** [InputPhone](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone)
**Дата финального прогона:** 2026-12-23 (UTC+7)
**Связанные отчёты:**
[InputPhone.ts](./code_review_InputPhone.ts.md) · [InputPhoneAutofill.ts](./code_review_InputPhoneAutofill.md) · [InputPhoneCountry.ts](./code_review_InputPhoneCountry.md) · [InputPhoneCountryList.ts](./code_review_InputPhoneCountryList.md) · [InputPhoneData.ts](./code_review_InputPhoneData.md) · [InputPhoneDesign.tsx](./code_review_InputPhoneDesign.md) · [InputPhoneEvent.ts](./code_review_InputPhoneEvent.md) · [InputPhoneFormat.ts](./code_review_InputPhoneFormat.md) · [InputPhoneMask.ts](./code_review_InputPhoneMask.md) · [InputPhonePaste.ts](./code_review_InputPhonePaste.md) · [InputPhoneValidation.ts](./code_review_InputPhoneValidation.md) · [InputPhoneValue.ts](./code_review_InputPhoneValue.md) · [Mask.ts](./code_review_Mask.ts.md) · [ResizeObserverInstance.ts](./code_review_ResizeObserverInstance.md) · [FieldSize.ts](./code_review_FieldSize.md) · [test-report.md](./InputPhone/test-report.md)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **78 / 100 (`C`) → 95 / 100 (`A`) → 98 / 100 (`A`) → 99 / 100 (`A`, Fast Track)** *(повторный полный регресс `InputPhone`: перечитаны все 12 файлов исходников, исправлен 1 `P2` TSDoc `@param activeCountry` в `InputPhoneData.ts`, все 6 `P1` и 8 пунктов обзора закрыты и подтверждены)*
- **Quality Gate:** `eslint` — `0` ошибок/предупреждений, `vue-tsc --noEmit -p packages/constructor/tsconfig.app.json` — `0` ошибок, `vitest` — **`55/55` файлов (`498/498` тестов, включая SSR, `InputPhone`, `InputPhoneDialCode`, `Mask`, `FieldSize`, `WindowEsc`, `ResizeObserverInstance`)**, Chromium-регресс — **`26/26` ✅ (`0` ⚠️, `0` ❌)**.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Единый источник правды для `countryBlock` (`InputPhoneData.isCompletePhone()` / `getDetail()`), `InputPhoneFormat` делегирует в `InputPhoneData`, общий `ResizeObserverInstance`. |
| Dependencies & Usages | A | Дублирование `countryBlock`-логики устранено; `InputPhoneDialCode` ещё не проходил отдельное полное ревью в `packages/constructor/ai-review.md`, `ResizeObserverInstance.ts` не добавлен в `src/library.ts` (`npm run library` не запрашивался). |
| Modernity vs Legacy | A | `ConstrItems`, `mergeProps`, `import type`, `DesignLifecycleAbstract`, `:dir(rtl)`/`:dir(ltr)` в `Button/style.scss`. |
| Component / Class / Hook Design | A | Дедупликация эмитов в `InputPhoneEvent`, чистый `inputBinds` без дублирования `input.binds.class` в `InputPhoneDesign`, сохранённый `placeholder` в `Mask.ts`. |
| Security | A | `hasKey` (`Object.hasOwn`), `try/catch` в `new RegExp(rule)`, XSS-строка экранирована в Chromium (`xssImgCount: 0`), `appendedPlus` без ReDoS (`lastIndexOf`). |
| Accessibility & ARIA | A | RTL не переворачивает цифры, `Escape` закрывает меню стран, target size `<input>` `128.84×24px`, кнопка кода `56.06×32px`, `placeholder` сохраняется в DOM и скрыт визуально через `::placeholder`. |
| SSR & Isomorphism | A | `InputPhone.ssr.test.ts` (`3/3`) в Node без DOM-глобалов. |
| Memory Safety | A | `ResizeObserverInstance` очищает `targets`/`observer`/`rAF`; `InputPhonePaste.applyFullPaste` защищён счётчиком `applySequence` и сверкой `this.value().item.value`. |
| Bugs & Edge Cases | A | Все `P1`/`P2` (включая `Mask.ts:380`, двойной эмит в `InputPhoneEvent`, расхождение `RU` `7900123456` / `'   '` и `clear()` в `countryBlock`) закрыты. |
| Unit Tests | A | `66/66` файлов (`573/573` тестов) проходят, добавлены регресс-тесты для всех правок (`Mask`, `InputPhoneEvent`, `InputPhoneData`, `InputPhoneFormat`, `InputPhoneValue`). |
| Project Rules | A | `index.ts`, `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss` соответствуют стандартам `@dxtmisha/constructor`; двуязычный TSDoc EN/RU, системные метки не нарушены. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **Повторный полный регресс `InputPhone` (2026-12-23):** перечитаны все 12 файлов (`InputPhone.ts`, `InputPhoneAutofill.ts`, `InputPhoneCountry.ts`, `InputPhoneCountryList.ts`, `InputPhoneData.ts`, `InputPhoneDesign.tsx`, `InputPhoneEvent.ts`, `InputPhoneFormat.ts`, `InputPhoneMask.ts`, `InputPhonePaste.ts`, `InputPhoneValidation.ts`, `InputPhoneValue.ts`, `style.scss`) — добавлен пропущенный `@param activeCountry` в `InputPhoneData.ts:220` (`P2` TSDoc).
- **Закрытые 8 оставшихся пунктов (2026-12-23, по запросу разработчика):**
  1. **`Mask.ts:372-380` & `Mask/style.scss:47-50` (`P1`, см. [code_review_Mask.ts.md](./code_review_Mask.ts.md))** — `{ placeholder: '' }` перенесён перед `this.props.inputAttrs ?? {}`; для `&::placeholder` заданы `color: transparent !important` и `-webkit-text-fill-color: transparent !important`. В Chromium: `placeholder === "Enter phone number"`, `placeholderColor === "rgba(0, 0, 0, 0)"`.
  2. **`InputPhoneEvent.ts:25-40, 82-126, 149-170` (`P2`, см. [code_review_InputPhoneEvent.md](./code_review_InputPhoneEvent.md))** — флаги `hasEmitted*` и кэш `lastEmitted*` устраняют двойной эмит `update:*`; `emitModel()` читает `data().e164`/`digits` только при наличии `modelE164`/`modelDigits`.
  3. **`InputPhoneData.ts:124-141, 222-250, 261-296, 338-343` ↔ `InputPhoneFormat.ts:39-40` (`P2`, см. [code_review_InputPhoneData.md](./code_review_InputPhoneData.md), [code_review_InputPhoneFormat.md](./code_review_InputPhoneFormat.md))** — добавлены `isCompletePhone()`, параметр `partial` в `getPhoneInfo()`, защита `RU` `7900123456` от удвоения `'7'` в `isPrefixedFullPhone(..., activeCountry)`; `formatByCountry()` удалён, `InputPhoneFormat` делегирует в `this.data().getDetail(currentValue).format`.
  4. **`InputPhoneValue.ts:118-126` (`P2`, см. [code_review_InputPhoneValue.md](./code_review_InputPhoneValue.md))** — удалён неиспользуемый импорт `GeoPhone`; `override clear()` делегирует в `this.data().isCompletePhone(currentValue)`.
  5. **`Mask/style.scss:130-133` (`P3`)** — удалён избыточный блок `&:autofill` / `&:-webkit-autofill` без `!important` внутри `&--value, &:focus-within`.
  6. **`Button/style.scss:99-130` (`P3`)** — дублирующиеся блоки swap-отступов объединены в один селектор `&--labelDir--ltr:dir(rtl), .dir-rtl &--labelDir--ltr, &--labelDir--rtl:dir(ltr), .dir-ltr &--labelDir--rtl`. В Chromium RTL: `Country Readonly` и `Single Country List` имеют `paddingLeft: 8.192px`, `paddingRight: 12.8px`.
  7. **`InputPhoneDesign.tsx:214-215, 230` (`P3`, см. [code_review_InputPhoneDesign.md](./code_review_InputPhoneDesign.md))** — копия `inputBinds` с `delete inputBinds.class` убирает дублирование `d1-field__body__input d1-skeleton__text` на `.d1-mask__input` (в Chromium: `className === "d1-mask__input"`).
  8. **`Field/style.scss:462` & `DemoInputPhonePage.vue:484-497` (`P3`)** — `sys.title.shift` для `Filled` увеличен с `1.25` до `1.625` (перекрытие 3px устранено: `leafBottom: 2202.5`, `maskTop: 2202.5`, `overlaps: false`); `Block Width` вынесен в `<DemoFlex direction="column">` (`264px` → `1246px`). Вырез `Outlined` работает чисто (`borderTopColor: rgba(0,0,0,0)`), скрытие label у `Tonal`/`Boxed`/`Basic` — штатное поведение `@include textHide` в `Field/style.scss:428-457`.
- **Ранее исправленные `P1` в `InputPhone/` (2026-12-23):** `InputPhoneCountry.ts` (`isEnabled`, `countryBlock`, `countryReadonly`, `updateDefault`), `InputPhoneData.ts` (`onMounted` + двусторонний `syncFullState`), `InputPhoneAutofill.ts` (`lastIndexOf('+')`), `InputPhoneValue.ts` (`getOriginal` → `undefined`), `InputPhonePaste.ts` (`applySequence`).
- **Ранее в сессии:** `ResizeObserverInstance.ts` (`targets = new WeakMap()` в `disconnect()`, сортировка методов), `FieldSize.ts` (`appliedElement`), `InputPhoneValidation.ts`, `InputPhoneMask.ts`, `InputPhoneDesign.tsx` (`import type`), `InputPhone.ts`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых `P0`, `P1` и `P2` замечаний не осталось.

### Оставшиеся информационные `P3`-заметки

- **`P3` (`ResizeObserverInstance.ts`):** не экспортирован из `packages/constructor/src/library.ts` (`npm run library` не запрашивался).
- **`P3` (`InputPhoneDialCode`):** отдельный полный обзор в `packages/constructor/ai-review.md` ещё не проводился.
