# Код-ревью сущности: `Mask` (`packages/constructor/src/constructors/Mask/`)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **100 / 100 (A)** (полный регрессионный прогон после исправлений `MaskData`, `Mask`, `MaskEmit`, `MaskEvent`, `MaskInclude` и `basicTypes.ts`)
- **Гейт:** **Fast Track** (`0` нерешённых `P0`, `0` нерешённых `P1`)

### Проверенные файлы (индивидуальные отчёты)
- [code_review_MaskSelection.md](./code_review_MaskSelection.md) — `100 / 100 (A)`
- [code_review_MaskFormat.md](./code_review_MaskFormat.md) — `100 / 100 (A)`
- [code_review_MaskEmit.md](./code_review_MaskEmit.md) — `95 → 100 / 100 (A)` (очистка `deferred*` при `reset` + автосортировка методов)
- [code_review_MaskControl.md](./code_review_MaskControl.md) — `100 / 100 (A)`
- [code_review_MaskData.md](./code_review_MaskData.md) — `85 → 100 / 100 (A)` (2 `P1` исправлены)
- [code_review_MaskEvent.md](./code_review_MaskEvent.md) — `95 → 100 / 100 (A)` (подавление no-op `input` + повторный `isBlocked` в `onPaste`)
- [code_review_MaskDesign.md](./code_review_MaskDesign.md) — `100 / 100 (A)`
- [code_review_Mask.ts.md](./code_review_Mask.ts.md) — `88 → 100 / 100 (A)` (`P1` исправлен)
- [code_review_MaskInclude.md](./code_review_MaskInclude.md) — `100 / 100 (A)` (`fullOnly` добавлен в `MaskPropsInclude` и `toBinds()`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | 25 ленивых хелперов под `DesignLogicAbstract`, чистый поток `Event -> Data -> Format/Character/Rubber -> Value -> Validation -> Emit -> Control` |
| Dependencies & Usages | A | Чистые границы слоёв; `MaskPropsInclude` теперь передаёт `fullOnly` во все дочерние инпуты (`Input`, `InputPhone`, `InputSocial`) |
| Modernity vs Legacy | A | `mergeProps`, `/* #__PURE__ */`, `Array.from`, `DesignLifecycleAbstract`, `GeoIntl.getInstance(language)` |
| Component / Class / Hook Design | A | Порядок членов и методов проверен и приведён к стандарту (`MaskEmit.ts`), правило автосортировки закреплено в `code-review-js-ts-architecture-security-and-quality.md` |
| Security | A | Безопасный рендеринг, защита `toText()` от непарных суррогатов, повторный `isBlocked` в async `onPaste` |
| Accessibility & ARIA | A | `.d1-mask__character` скрыт через `aria-hidden="true"`, нативный `<input>` сохраняет клавиатуру, `Backspace`/`Delete`, `Cut`/`Paste`, `IME` |
| SSR & Isomorphism | A | Проверено в `node` без браузерных глобалов (`Mask.ssr.test.ts`), `ServerStorage` изоляция |
| Memory Safety | A | Watcher/RAF очищаются в `onUnmounted`, `deferred*` очищаются при `reset`, `isPaste`/`skipChange` сбрасываются на всех ветках |
| Bugs & Edge Cases | A | Закрыты все `P1` и ранее отмеченные `P3` по `MaskEmit`, `MaskEvent`, `MaskInclude`/`basicTypes.ts` |
| Unit Tests | A | `68/68` файлов, `728/728` тестов (`Mask`, `Input`, `InputPhone`, `InputSocial`, `Field`) |
| Project Rules | A | Двуязычный JSDoc, строгие типы, без сокращений и алиасов, системные метки не нарушены |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`basicTypes.ts:105-106` и `MaskInclude.ts:154`** — добавлен и проброшен `fullOnly?: boolean` (детали в [code_review_MaskInclude.md](./code_review_MaskInclude.md)).
2. **`MaskEmit.ts`** — сброс `deferredType`/`deferredEvent` при `type === 'reset'` и автоматическая сортировка методов (детали в [code_review_MaskEmit.md](./code_review_MaskEmit.md)).
3. **`MaskEvent.ts`** — подавление no-op `input` в `onBeforeinput` с сохранением `eventStopPropagation(event)` и повторная проверка `isBlocked(event)` в `.then(...)` у `onPaste` (детали в [code_review_MaskEvent.md](./code_review_MaskEvent.md)).
4. **Ранее в этом цикле:** исправлены `MaskData.ts` (частичное выделение с `-`/`−`, автоподстановка `'0'` при ведущем `.`/`,`) и `Mask.ts` (смена `language` на пустом числовом поле).
5. **Правило код-ревью:** в `packages/functional-basic/ai-resources/code-review-js-ts-architecture-security-and-quality.md` (п. 2.5) зафиксирована обязательная автоматическая сортировка членов и методов классов.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **P3 (наблюдение):** `MaskFormat.ts:189-209` — намеренное различие `''` для `type = 'number'` и `'-0'` для `number-format`/`currency` при введённом одном знаке `-` (покрыто `MaskFormat.test.ts`).
- **P3 (наблюдение):** `MaskData.ts:156-163` — программный ввод некорректного `'--42'` повторно инвертирует знак в `add()`.
