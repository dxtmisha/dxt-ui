# Код-ревью сущности: `Mask` (`packages/constructor/src/constructors/Mask/`)

**Дата полного регресса:** 2026-12-23 (UTC+7)
**Связанные отчёты:**
[Mask.ts](./code_review_Mask.ts.md) · [MaskControl.md](./code_review_MaskControl.md) · [MaskData.md](./code_review_MaskData.md) · [MaskDesign.md](./code_review_MaskDesign.md) · [MaskEmit.md](./code_review_MaskEmit.md) · [MaskEvent.md](./code_review_MaskEvent.md) · [MaskFormat.md](./code_review_MaskFormat.md) · [MaskInclude.md](./code_review_MaskInclude.md) · [MaskSelection.md](./code_review_MaskSelection.md) · [test-report.md](./Mask/test-report.md)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **97 / 100 (`A`) → 88 / 100 (`B`, Frozen)** *(перечитаны все `28` файлов с логикой + `style.scss` + `props.ts` / `basicTypes.ts` / `types.ts` / `properties.json`; применены 2 `P2`-автофикса в `Mask.ts` и `MaskMatch.ts`; открыт `P1` поведенческий/демо-конфликт `defaultValue: '0'` + `pattern: '[0-9]{2}'` в `MaskValue.ts:68-69` ↔ `DemoMaskPage.vue:76-80`)*
- **Гейт:** **Frozen** (ожидается решение разработчика по вариантам 1–3 для `defaultValue` + `pattern` ниже; `MaskValue.ts` и `DemoMaskPage.vue` не изменялись)
- **Quality Gate:** `eslint` (`Mask`) — `0` ошибок/предупреждений, `vue-tsc --noEmit` (`constructor`, `d1`) — `0` ошибок, `vitest` (`Mask`, `Input`, `InputPhone`, `InputPhoneDialCode`, `InputSocial`, `InputCode`, `Field`) — **`130/130` файлов (`1037/1037` тестов)**, Chromium — `Mask` (**`13` ✅ / `1` ⚠️ / `0` ❌**, `63/63` масок `diffLeft=0`/`diffRight=0`, `1664` запросов, `0` ошибок/предупреждений), `InputPhone` (**`26/26` ✅**, `96/96` масок, `3327` + `1664` запросов, `0` ошибок/предупреждений).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | 25 ленивых хелперов под `DesignLogicAbstract`; чистый поток `Event -> Data -> Format/Character/Rubber -> Value -> Validation -> Emit -> Control`. |
| Dependencies & Usages | A | Чистые границы слоёв; все зависимые конструкторы (`130/130` тест-файлов, `1037/1037` тестов) зелёные. |
| Modernity vs Legacy | A | `mergeProps`, `/* #__PURE__ */`, `Array.from`, `Object.hasOwn`, безопасная компиляция `RegExp` вне цикла в `MaskMatch.ts`. |
| Component / Class / Hook Design | A | Поточный inline-рендер `.d1-mask__character` (`display: block`), `d1-mask--ltr` для чисел/валют/дат/времени, `spellcheck: false` по умолчанию. |
| Security | A | Защита от ReDoS/`SyntaxError` при невалидном `match`, `toText()` заменяет непарные суррогаты, XSS-тест (`imgCount: 0`). |
| Accessibility & ARIA | A | `63/63` `.d1-mask__character` имеют `aria-hidden="true"`, `0` дубликатов `id`. |
| SSR & Isomorphism | A | `Mask.ssr.test.ts` (`5/5`) проходит в Node. |
| Memory Safety | A | Watcher/RAF очищаются в `onUnmounted`, `deferred*` очищаются при `reset`. |
| Bugs & Edge Cases | B | `FAIL-001` (RTL реверс) и `FAIL-002` (`spellcheck`) закрыты. Остаётся поведенческий конфликт `defaultValue: '0'` + `pattern: '[0-9]{2}'` (красная `8` при `rubberValue: 877-80`). |
| Unit Tests | A | `130/130` файлов (`1037/1037` тестов) зелёные; добавлены тесты на `d1-mask--ltr`, `spellcheck: false` и невалидный string regex в `MaskMatch`. |
| Project Rules | A | Двуязычный TSDoc EN/RU, строгие типы, без сокращений и алиасов, системные метки не нарушены. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`Mask.ts:376-380` | `P2` (`FAIL-002`)** — добавлен `spellcheck: false` перед `this.props.inputAttrs ?? {}` (убирает красную волнистую линию под `Привет` в `TC-BND-001`; вызывающий код может переопределить через `inputAttrs: { spellcheck: true }`). Подтверждено в Chromium (`unicodeSpellcheck: "false"` и скриншот `TC-BND-001-chromium-boundaries.png`).
2. **`MaskMatch.ts:40-120` | `P2`** — добавлен метод `protected toRegExp(pattern: string): RegExp | undefined` с `try/catch` (не бросает `SyntaxError` при невалидном шаблоне) и вынесена компиляция регулярных выражений за цикл по символам в `filter()`. Добавлен тест в `MaskMatch.test.ts`.
3. **Ранее в этом цикле (`P1` `FAIL-001`):** `Mask.ts:406-416` (`d1-mask--ltr`), `Mask/style.scss:96-119, 149-197` (`display: block` + `&--ltr` + синхронный `text-align`), `Mask.unit.test.ts`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### Нерешённый `P1` (Frozen — требуется решение разработчика)

1. **`P1` — Нестыковка `defaultValue` + `pattern` при проверке неполной группы (`MaskValue.ts:68-69` ↔ `MaskValidation.ts:34-43` ↔ `DemoMaskPage.vue:76-80`)**
   - **Воспроизведение:** на `/component-mask` в `Rubber mask` (`mask="*-##"`, `#` с `defaultValue: '0'`, `pattern: '[0-9]{2}'`) ввести `877-8`.
   - **Фактический путь:** `MaskValue.ts:68` устанавливает `value.full = true` из-за `isDefault('#')`, но `value.value` равно `'8'` (без подстановки `'0'`). `valueFinal` (`MaskValue.ts:106-115`) подставляет `'0'` → `rubberValue: 877-80`. `MaskValidation.ts:34-43` проверяет `'8'` по `'[0-9]{2}'` → ошибка (`8` подсвечена красным).
   - **Почему Frozen:** `MaskValue.test.ts:154-169` явно проверяет `isDefault -> full: true, item.value: '1200'`.
   - **Варианты решения:**
     1. В `DemoMaskPage.vue:79` заменить `pattern: '[0-9]{2}'` на `pattern: '[0-9]{1,2}'` (или убрать `pattern` у демо-примера с `defaultValue: '0'`).
     2. В `MaskValue.ts:69` дополнять `value.value` значениями `defaultValue` для незаполненных позиций группы, когда `value.chars.length > 0`.
     3. В `MaskValidation.ts:34` проверять `pattern` группы только при `item.end` (не по `defaultValue`).

### Прочие заметки (`P3`)

- **`P3` (`type="text"` в RTL):** телефонные маски вне `InputPhone` (без явного `dir="ltr"`) следуют нативному Unicode Bidi (`123-45-67 )900( 7+`); следует передавать `dir="ltr"` явно (как в `InputPhoneMask.ts:93`).
- **`P3` (`TC-INT-002`):** при `currencyHide: true` у `currHidden` `inputValue: "123,456.7"` при `overlayText: "123,456.70"`.
- **`P3` (ранее отмеченные):** `MaskFormat.ts:189-209` (`''` vs `'-0'`); `MaskData.ts:156-163` (`'--42'` при программном вводе).
