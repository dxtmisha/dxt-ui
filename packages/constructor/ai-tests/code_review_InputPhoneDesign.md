# Code Review: `InputPhoneDesign.tsx`

**Файл:** [InputPhoneDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputPhone/InputPhoneDesign.tsx)

## 1. Executive Summary & Quality Score

- **Оценка:** **95 / 100 (`A`) → 98 / 100 (`A`) → 99 / 100 (`A`)** *(после P2 и P3 фиксов)*
- **Автофиксы / правки по запросу:** 2 (`P2` гигиена `import type`, `P3` удаление `inputBinds.class` перед передачей в `Mask`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Корректное наследование `DesignConstructorAbstract`, чистые `render*`-хелперы. |
| Dependencies & Usages | A | Не дублирует логику; безопасно пробрасывает `attrs`/`class`/`style` через `mergeProps`. |
| Modernity vs Legacy | A | `import type`, `mergeProps`, нет `toBind`/`getRef`. |
| Component / Class / Hook Design | A | `initRender` — `protected`, `render*` — публичные arrow-свойства; нет пустых обёрток. |
| Security | A | Нет `innerHTML`/`v-html`; в браузере `<img src=x onerror=alert(1)>` безопасно экранирован. |
| Accessibility & ARIA | A | Пробрасывает `input.binds` (`id`, `aria-invalid`, `aria-describedby`), `autocomplete="tel"`, `inputMode="tel"`. |
| SSR & Isomorphism | A | Проверено `InputPhone.ssr.test.ts` (3/3), нет обращений к DOM в `initRender`. |
| Memory Safety | A | Нет ручных слушателей/таймеров. |
| Bugs & Edge Cases | A | Проблема `placeholder: ''` воспроизводится в `Mask.ts:380`, не в `InputPhoneDesign.tsx`. |
| Unit Tests | A | `InputPhoneDesign.test.ts` (5 тестов) проходит. *(Примечание: `MockMask` не моделирует `placeholder: ''` из реального `Mask.ts`.)* |
| Project Rules | A | Двуязычный TSDoc EN/RU, системные метки `// :classes [!]` сохранены. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **`InputPhoneDesign.tsx:12-19` | `P2` | Modernity / Project Rules**
  - **Обоснование:** Замена `import { type ... }` на `import type { ... }` для единообразия со всеми остальными файлами `InputPhone/` и исключения лишних синтаксических обёрток.
  - **Diff:**
    ```diff
    -import {
    -  type InputPhonePropsBasic
    -} from './props'
    -import {
    -  type InputPhoneClasses,
    -  type InputPhoneComponents,
    -  type InputPhoneEmits,
    -  type InputPhoneExpose,
    -  type InputPhoneSlots
    +import type { InputPhonePropsBasic } from './props'
    +import type {
    +  InputPhoneClasses,
    +  InputPhoneComponents,
    +  InputPhoneEmits,
    +  InputPhoneExpose,
    +  InputPhoneSlots
     } from './types'
    ```
  - **Проверка:** ESLint, `vue-tsc --noEmit`, `InputPhoneDesign.test.ts` — проверяются общим прогоном.

- **`InputPhoneDesign.tsx:214-215, 230` | `P3` (исправлено по запросу разработчика)**
  - **Обоснование:** Устраняет дублирование классов `d1-field__body__input d1-skeleton__text` на внутреннем `<input class="d1-mask__input">`.
  - **Проверка:** ESLint (`0`), `vue-tsc --noEmit` (`0`), `vitest` (`66/66`, `573/573`), Chromium (`innerInputClass === "d1-mask__input"`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`[RESOLVED 2026-12-23]` `P3` (кросс-компонентное, `Mask.ts:372-380`) — `inputAttrs.placeholder` больше не затирается в `Mask` (см. [code_review_Mask.ts.md](./code_review_Mask.ts.md)).**
- **`[RESOLVED 2026-12-23]` `P3` — Дублирование `input.binds.class` на `.d1-mask__input` устранено.**
- **`P3` — Небольшое дублирование `{ autocomplete: 'tel', inputMode: 'tel' }` (`InputPhoneDesign.tsx:187-188, 220-221`):** не критично, оставлено ради читаемости.
