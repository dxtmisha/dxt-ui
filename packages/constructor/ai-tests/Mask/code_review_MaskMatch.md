# Код-ревью: `MaskMatch.ts`

## 1. Резюме и оценка качества

- **Оценка**: `94 / 100 (A)` → **`98 / 100 (Оценка: A, Fast Track)`** *(устранено `P2` дублирование `resolveMatcher`; сохраняются 2 минорных `P3`-наблюдения)*
- **Проверяемый файл**: [MaskMatch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskMatch.ts) (`154` строки)
- **Связанные тесты**: [MaskMatch.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskMatch.test.ts) — `11/11` тестов пройдено (`vitest run`). ESLint: `0` ошибок и предупреждений.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Устранено дублирование: разрешение `RegExp` вынесено в единый `protected resolveMatcher()`, переиспользуемый в `is()` и `filter()`. |
| Dependencies & Usages | A | Использует `isRegExp`, `isString` из `@dxtmisha/functional` и ленивый геттер `() => MaskSpecial`. |
| Modernity vs Legacy | A | `Map` с лимитом `REGEXP_CACHE_LIMIT = 64`, `Array.from(text)` для суррогатных пар, `try/catch` вокруг `new RegExp`. |
| Component / Class / Hook Design | A | Строгий порядок членов (`regExpCache` -> `constructor` -> `is` -> `get` -> `filter` -> `protected normalizeRegExp`, `resolveMatcher`, `toRegExp`), явные возвращаемые типы. |
| Security | A | Проверки всегда выполняются по одному символу (исключён ReDoS), невалидные строковые шаблоны безопасно перехватываются. |
| Accessibility & ARIA | N/A | Логический класс сопоставления символов без UI/DOM/ARIA. |
| SSR & Isomorphism | A | Нет браузерных API; `regExpCache` изолирован в экземпляре. |
| Memory Safety | A | `regExpCache` ограничен `64` записями и сбрасывается при достижении лимита. |
| Bugs & Edge Cases | A | Удаление флагов `g`/`y` защищает от сбоя `lastIndex`, корректная работа с Unicode и невалидными паттернами. |
| Unit Tests | A | `11/11` тестов с `./testWarnings`, покрывают `expectTypeOf`, `/g`, Unicode/Emoji, невалидные regex и изоляцию. |
| Project Rules | A | Полное соблюдение порядка членов, двуязычного JSDoc (`English / Russian`), нулевого `any` и запрета сокращений. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **[MaskMatch.ts:46-52, 76-85, 118-132](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskMatch.ts#L118-L132)** (`P2`, Architecture & Modularity): из `is()` и `filter()` выделен общий защищённый метод `resolveMatcher(groupName?: string): RegExp | undefined`, устраняющий дублирование логики `isRegExp`/`isString`/`MATCH_DEFAULT`.
- **[MaskMatch.test.ts:1](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskMatch.test.ts#L1)** (`P3`, Unit Tests): добавлен `import './testWarnings'` и расширено покрытие (`11/11` тестов).
- **Проверка**: `npx eslint`, `npx vue-tsc --noEmit`, `MaskMatch.test.ts` (`11/11`) — **пройдены**.

## 3. Детальные замечания и ошибки (`P0`–`P3`)

- **P0 / P1 / P2**: не обнаружены.

### `P3` — Повторная компиляция `new RegExp` при передаче `RegExp` с флагами `g`/`y` в `is()` (`-1`)
- **Файл и строки**: [MaskMatch.ts:104-110](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskMatch.ts#L104-L110)
- **Суть**: `normalizeRegExp()` при наличии флага `global` или `sticky` создаёт новый `RegExp` на каждый вызов; при необходимости можно дополнительно кэшировать его в `WeakMap<RegExp, RegExp>`.

### `P3` — Тестовые граничные случаи для `/y` и очистки `regExpCache` (`-1`)
- **Файл и строки**: [MaskMatch.ts:11-12, 146-148](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskMatch.ts#L146-L148), [MaskMatch.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskMatch.test.ts)
- **Суть**: Проверен флаг `/g`, но отсутствуют отдельные тест-кейсы на sticky-флаг `/y` и вытеснение кэша при `>= 64` различных строковых паттернах.
