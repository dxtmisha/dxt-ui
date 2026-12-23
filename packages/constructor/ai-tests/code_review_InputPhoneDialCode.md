# Entity Code Review: `InputPhoneDialCode`

**Директория:** [InputPhoneDialCode](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhoneDialCode)
**Дата прогона:** 2026-12-23 (UTC+7)
**Связанные отчёты:**
[InputPhoneDialCode.ts](./code_review_InputPhoneDialCode.ts.md) · [InputPhoneDialCodeDesign.tsx](./code_review_InputPhoneDialCodeDesign.md) · [InputPhoneDialCodeEvent.ts](./code_review_InputPhoneDialCodeEvent.md) · [InputPhoneDialCodeInclude.ts](./code_review_InputPhoneDialCodeInclude.md) · [InputPhoneDialCodeItem.ts](./code_review_InputPhoneDialCodeItem.md) · [InputPhoneDialCodeStatus.ts](./code_review_InputPhoneDialCodeStatus.md) · [test-report.md](./InputPhoneDialCode/test-report.md)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **74 / 100 (`C`, Frozen) → 98 / 100 (`A`, Fast Track)** *(все 5 замечаний 1–5 исправлены; 6 файлов `InputPhoneDialCode` добавлены в `packages/constructor/ai-review.md`)*
- **Quality Gate:** `eslint` — `0` ошибок/предупреждений, `vue-tsc --noEmit` (`packages/constructor/tsconfig.json`, `packages/d1/tsconfig.json`) — `0` ошибок, `vitest` (`InputPhoneDialCode`, `MenuCountry`, `InputPhone`) — **`29/29` файлов (`152/152` тестов)**, Chromium — **`15/15` ✅ / `0` ⚠️ / `0` ❌** (`1664` запросов, `0` ошибок/предупреждений консоли, `brokenIcons: 0`, `duplicateClassButtons: 0`).

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистая декомпозиция на оркестратор, `Design`, `Event`, `Include`, `Item`, `Status` с полным DI. |
| Dependencies & Usages | A | `Button`, `EventClickInclude`, `ModelValueInclude`, `InputPhone` проверены в `ai-review.md`. `MenuCountryInclude.ts` и `MenuCountryList.ts` синхронизированы для `[]` (отдельное ревью `MenuCountry` ещё не добавлено в `ai-review.md` — `P3`). |
| Modernity vs Legacy | A | `ConstrItems`, `mergeProps`, `import type`. |
| Component / Class / Hook Design | A | `selected?: ListSelectedList` объявлен в `InputPhoneDialCode/props.ts` (как в `List` и `TabsNavigation`) с `selected: undefined` в `defaultsInputPhoneDialCode`; `InputPhoneDialCodeEvent` напрямую проверяет `isBlocked()`. |
| Security | A | Нет `innerHTML`/`v-html`, ReDoS или опасных операций. |
| Accessibility & ARIA | A | `aria-label`, `aria-haspopup="listbox"`, `aria-expanded`, target size `32px` (`>= 24×24px`), `Escape` и `disableFocusReturn: false` подтверждены в Chromium (`focusReturned: true`). |
| SSR & Isomorphism | A | `InputPhoneDialCode.ssr.test.ts` (`2/2`) проходит в Node без DOM-глобалов. |
| Memory Safety | A | Нет ручных слушателей/таймеров. |
| Bugs & Edge Cases | A | Все 5 пунктов закрыты: `v-model:selected` (включая защиту от Vue-приведения отсутствующего `Boolean`-пропа к `false`), `countryList: []`, `'   '`/`'ZZ'` fallback с сохранением подкодов `'DO-1-829'`, прямой `isBlocked()` гвард в `Event`, устранено дублирование класса `d1-inputPhoneDialCode__button`. |
| Unit Tests | A | `29/29` файлов (`152/152` тестов) зелёные, добавлены проверки всех исправлений и `selected: false` / `true`. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`, системные метки не нарушены. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`props.ts:35-38, 59-61` и `InputPhoneDialCode.ts:106-112, 165-199` | `P1` (`FAIL-001`) + `P2` (`TC-BND-001`)** — добавлен `selected?: ListSelectedList` на уровне `InputPhoneDialCodePropsBasic` (без затрагивания общего `ModelPropsSelected` для 11 конструкторов) и `selected: undefined` в `defaultsInputPhoneDialCode`. Метод `resolveSelected()` перебирает `[selected, modelSelected, value]`, отбрасывает `undefined`/`null`/`''`/`false`/`true`, обрезает пробелы и валидирует `GeoPhone.get(trimmed) || GeoPhone.get(countryCode)` (сохраняя подкоды вроде `'DO-1-829'`), делая fallback на `Geo.getCountry()`.
2. **`InputPhoneDialCodeStatus.ts:74-81`, `MenuCountryInclude.ts:49`, `MenuCountryList.ts:3, 200-209` | `P1` (`FAIL-002`)** — изменено условие `countryList.length <= 1` → `countryList.length === 1` и синхронизирован `MenuCountry`, чтобы пустой `countryList: []` / `menuCountryAttrs: { list: [] }` трактовался как «без ограничения (все страны)», как в `InputPhoneCountryList.ts:31-36`.
3. **`InputPhoneDialCodeEvent.ts` и `InputPhoneDialCode.ts:84` | `P2`** — добавлен опциональный параметр `isBlocked?: () => boolean` в конструктор `InputPhoneDialCodeEvent` и прямые гварды в `onClick`/`onUpdate`.
4. **`InputPhoneDialCodeDesign.tsx:145-153` | `P3`** — убран дублирующийся `{ class: this.classes?.value.button }` в `renderControl` (`ComponentIncludeAbstract.getAttrs()` уже добавляет `d1-inputPhoneDialCode__button`).
5. **`InputPhoneDialCodeDesign.tsx:11-21` | `P2`** *(ранее)* — `import { type ... }` заменены на `import type { ... }`.
6. **Тесты:** обновлены `InputPhoneDialCodeStatus.test.ts`, `InputPhoneDialCodeDesign.test.ts`, `InputPhoneDialCodeEvent.test.ts`, `InputPhoneDialCode.unit.test.ts`, и `RealInputPhoneDialCode` в `InputPhone.test.ts:375-383` (`default: defaultsInputPhoneDialCode.selected / modelSelected`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых `P0`/`P1`/`P2` нет.

- **`P3` (вне объёма задачи):** полное ревью зависимости `MenuCountry` ещё не зафиксировано в `packages/constructor/ai-review.md` (в рамках задачи точечно обновлены только `MenuCountryInclude.ts` и `MenuCountryList.ts` для `countryList: []`).
