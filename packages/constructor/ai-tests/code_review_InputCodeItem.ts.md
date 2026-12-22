# Код-ревью файла: `InputCodeItem.ts` (`packages/constructor/src/constructors/InputCodeItem/InputCodeItem.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **100 / 100 (A)**
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `0` `P2`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый оркестратор `DesignLogicAbstract` из 6 ленивых зависимостей |
| Dependencies & Usages | A | `InputCodeItemConstructors` и `constructorItems` строго по алфавиту; DI через `constructors?: Partial<InputCodeItemConstructors>` |
| Modernity vs Legacy | A | `canCreate` + `callInstance` для `skeleton` и `text`; единый `expose.toFocus` |
| Component / Class / Hook Design | A | Порядок членов соблюдён (`constructorItems` → `constructor` → геттеры → `getName` → `focus`) |
| Security | A | Безопасные привязки DOM-атрибутов без `v-html` |
| Accessibility & ARIA | A | `aria` инкапсулирован в геттере (`disabled`, `invalid`, локализованный `label` с 1-based индексом через `[index]`) |
| SSR & Isomorphism | A | Проверено `InputCodeItem.ssr.test.ts` (`2/2`) |
| Memory Safety | A | Управляемый жизненный цикл зависимостей через `DesignLogicAbstract` |
| Bugs & Edge Cases | A | Корректно обрабатывает числовой `0`, строковые индексы и `index === undefined` (не создаёт `TextInclude`) |
| Unit Tests | A | `InputCodeItem.unit.test.ts` (`3/3`), `InputCodeItem.test.ts` (`5/5`) |
| Project Rules | A | Двуязычный JSDoc, без `any`, без сокращений и алиасов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

Автоматические исправления не потребовались (код изначально чист).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **Заметка `P3` — RESOLVED (2026-12-22):** `maxLength: 1` удалён из `InputCodeItem.ts` (многосимвольный `input`, например `insertText("5678")` или мобильное SMS-автозаполнение `one-time-code`, теперь передаётся целиком в `InputCodeItemEvent.commit()` и эмитит `paste(index, text)` без усечения браузером). Тест `InputCodeItemDesign.test.ts` обновлён (`expect(input.getAttribute('maxlength')).toBeNull()`), подтверждено полным регрессом в браузере (`/component-input-code-item?cb=3` и `/component-input-code?cb=4`).
- **Заметка `P3` (крайний случай `hide` + `disabled`) — RESOLVED (2026-12-22):** при `hide: true` сохраняется пробельный `placeholder=" "` (когда `disabled: true` или `placeholder` пустой), чтобы `:not(:placeholder-shown)` не показывал `•` на пустой ячейке.
- **Заметка `P3` (крайний случай быстрого ввода в заполненную ячейку) — RESOLVED (2026-12-22):** в `InputCodeItemEvent.ts` для `insertText` используется `event.data`, а после `value.set(text)` выполняется проверка `if (input.value !== value.get()) input.value = value.get()`.
