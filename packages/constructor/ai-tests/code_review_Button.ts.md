# Code Review: `Button.ts`

**Файл:** [Button.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Button/Button.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **88 / 100 (`B`, Frozen) → 100 / 100 (`A`, Fast Track)**
- **Автофиксы / исправления:** применены (`P1`, `P2` по `aria`/`disabled`/`href` и `P2` по `d1-button--loading`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистый `DesignLogicAbstract` с 7 ленивыми зависимостями и `canCreate`. |
| Dependencies & Usages | A | Корректные `() => ...` и `callInstance()`. |
| Modernity vs Legacy | A | `ConstrItems`, строгий `ButtonConstructors`. |
| Component / Class / Hook Design | A | `binds.disabled` ограничен `this.tag === 'button'`; ветка `this.tag === 'a'` корректно выставляет `aria-disabled` и `tabindex`. |
| Security | A | Нет опасных операций. |
| Accessibility & ARIA | A | `<a>` при `!enabled.isEnabled` получает `aria-disabled="true"` (и `tabindex="-1"` при `disabled`); `<button readonly>` получает `aria-disabled="true"`. |
| SSR & Isomorphism | A | `Button.ssr.test.ts` (`4/4`). |
| Memory Safety | A | Нет слушателей/таймеров. |
| Bugs & Edge Cases | A | Невалидный `disabled` на `<span>`/`<a>` устранён. |
| Unit Tests | A | `Button.unit.test.ts` и `Button.test.ts` расширены и проходят (`31/31` файлов, `185/185` тестов в пакете проверки). |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`, порядок членов соблюдён. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`P1` (`Button.ts:153-187`):** `binds.disabled` выводится только при `this.tag === 'button'`; для `this.tag === 'a'` при `!enabled.isEnabled` добавлены `aria-disabled="true"` и (при `enabled.isDisabled`) `tabindex: '-1'`.
2. **`P2` (`Button.ts:167-172`):** для `<button readonly>` (когда `!enabled.isDisabled`) добавлен `aria-disabled="true"`.

3. **`P2` (`Button.ts:199-214`):** в `get classes()` добавлен `[this.naming.getStatusClass('loading')]: loading` (`this.callInstance('progress', item => item.is, false)`), активирующий `&--loading { cursor: default; }` и исключение hover/focus/active.

4. **`P1` (`Button.ts:222-227`):** `event.href` в `get eventList()` добавляется только при `this.i('enabled').isEnabled`, поэтому у `disabled`/`readonly`/`loading` ссылок `href` отсутствует в DOM.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых замечаний нет.
