# Код-ревью: `ModalAbstract.ts`

- **Файл:** [`packages/constructor/src/constructors/Modal/ModalAbstract.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts)
- **Статус:** ✅ **Пройдено (`Grade A — 100/100`)**

---

## 1. Executive Summary & Quality Score

- **Оценка:** **Grade A — `72/100 → 100/100`** *(все `P1` и `P2` замечания исправлены и подтверждены тестами)*
- **Применённые исправления:** `2 P1` + `2 P2`
- **Нерешённые блокеры:** `0 P0`, `0 P1`

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | Pass | Чистая оркестрация `DesignLogicAbstract` с DI-конструкторами и ленивой инициализацией |
| Dependencies & Usages | Pass | Корректные границы (`Actions`, `Bars`, `Window`, `ModelInclude`); согласовано с `Modal`, `Dialog`, `ActionSheet` |
| Modernity vs Legacy | Pass | Vue 3 `ref`/`watch`, строгая типизация без `any` |
| Component / Class / Hook Design | Pass | Исключена двойная синхронизация `ModelInclude` (`P1-1`), добавлены расширяемые хуки `getTitleId()`, `getAriaLabelledby()`, `getAriaDescribedby()` |
| Security | Pass | Нет небезопасных DOM/HTML операций |
| Accessibility & ARIA | Pass | `aria-labelledby`/`aria-describedby` передаются в `WindowInclude` только при наличии целевого элемента (Bars или `#title` слот); 0 нарушений `axe-core` |
| SSR & Isomorphism | Pass | Полная изоморфность, `watch` запускается только в `onMounted` |
| Memory Safety | Pass | `stopOpenWatch` очищается в `onUnmounted`; `i(...)` создаёт зависимости внутри `this.scope` |
| Bugs & Edge Cases | Pass | Одиночная эмиссия `update:open`/`update:modelOpen` на каждое открытие/закрытие, корректная работа `barsHide` и двойной развёртки `ComponentIncludeExtra` |
| Unit Tests | Pass | `ModalAbstract.test.ts` (6/6), `Modal.test.ts` (5/5), `Dialog` (16/16), `ActionSheet` (19/19) — 100% pass |
| Project Rules | Pass | Порядок членов класса, `/* #__PURE__ */`, двуязычный TSDoc, без сокращений |

---

## 2. Applied Immediate Fixes (`P1` & `P2`)

### Fix 1 (`P1-1` — Duplicate Emit): Удалена дублирующая подписка `this.open` в `ModelInclude`
- **Локация:** [`ModalAbstract.ts:107-113`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts#L107-L113)
- **Обоснование:** `WindowInclude.onWindow` уже явно вызывает `this.model?.().emit(options.open)`. Передача `this.open` третьим аргументом в `ModelInclude` вешала дополнительный `watch(this.open)`, который повторно эмитил `update:open` и `update:modelOpen` после обновления входящего пропа от родителя.
- **Diff:**
```diff
     model: {
       item: ModelInclude<boolean>,
       parameters: () => [
         'open',
-        this.emits,
-        this.open
+        this.emits
       ]
     },
```

### Fix 2 (`P1-2` — ARIA Integrity & WCAG 4.1.2): Условная реактивная передача `ariaLabelledby`/`ariaDescribedby` и `getTitleId()`
- **Локация:** [`ModalAbstract.ts:114-135, 180-262`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts#L114-L135)
- **Обоснование:** Вместо безусловной передачи `this.labelId`/`this.descriptionId` в `WindowInclude` (создававшей висящие ARIA-ссылки и `axe-core` violation `aria-dialog-name` на модалках со слотом `#title`) добавлены `getTitleId()`, `hasBarsLabel()`, `hasBarsDescription()`, `getAriaLabelledby()` и `getAriaDescribedby()`, согласованные с переопределениями в [`Dialog.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog/Dialog.ts#L140-L155).

### Fix 3 (`P2` — Boundary Hygiene): Учёт `barsHide` в `bars.canCreate`
- **Локация:** [`ModalAbstract.ts:88-95`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts#L88-L95)
- **Обоснование:** Ранний возврат `false` при `this.props.barsHide` предотвращает бесполезную инстанциацию `BarsInclude` при переданном `extraBars`.

### Fix 4 (`P2` — Boundary Hygiene & Light Optimization): Двойная развёртка `ComponentIncludeExtra` и кэширование локальных `ariaLabelledby`/`ariaDescribedby`
- **Локация:** [`ModalAbstract.ts:100-102, 126-139`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts#L100-L139)
- **Обоснование:** Унифицировано с `actions.canCreate` (`executeFunctionRef(executeFunctionRef(...))`), а `getAriaLabelledby()`/`getAriaDescribedby()` вычисляются один раз за пересчёт `window.parameters` вместо повторного вызова в тернарных выражениях.

- **Результат проверки:** Vitest `Modal`/`Dialog`/`ActionSheet` (`60/60`), Storybook (`22/22`), Chrome/Firefox/WebKit (`29/29`), `eslint`, `tsc --noEmit` — **0 ошибок**.

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет.
