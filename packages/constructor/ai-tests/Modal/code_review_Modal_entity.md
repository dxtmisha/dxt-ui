# Код-ревью сущности: `Modal` (Constructor + `D1Modal`)

- **Сущность:** [`packages/constructor/src/constructors/Modal/`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal) + [`packages/d1/src/components/Ui/Modal/`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Modal)
- **Пофайловые отчёты:**
  - [`code_review_ModalAbstract.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Modal/code_review_ModalAbstract.md) — `Grade A (72 → 100/100)`
  - [`code_review_Modal.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Modal/code_review_Modal.md) — `Grade A (88 → 100/100)`
  - [`code_review_ModalDesignAbstract.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Modal/code_review_ModalDesignAbstract.md) — `Grade A (75 → 100/100)`
  - [`code_review_ModalDesign.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Modal/code_review_ModalDesign.md) — `Grade A (97 → 100/100)`
- **Зависимости (все `Grade A` и визуально протестированы `0 ❌`):** `Actions`, `Bars`, `Window`, `Image` *(type)*
- **Статус финализации:** ✅ **Финализировано (`Grade A — 100/100`)** — внесено в [`packages/constructor/ai-review.md`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-review.md).

---

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **Grade A — `70/100 → 100/100`** *(все 4 `P1`, 4 `P2` и `P3-2` исправлены, пересобраны и подтверждены в Vitest, Storybook и Chrome/Firefox/WebKit)*
- **Тесты и статические проверки:**
  - Vitest (`Modal`, `Dialog`, `ActionSheet`): **14 файлов / 60 тестов — 100% pass** (включая `Modal`: 6 файлов / 25 тестов и SSR-тесты)
  - Storybook play tests (`D1Modal`, `D1Dialog`, `D1ActionSheet`): **3 файла / 22 теста — 100% pass**
  - ESLint (`Modal` + `Dialog.ts` + `D1Modal` + `DemoModalPage.vue`): **0 ошибок**
  - `tsc --noEmit` (`constructor`) и `vue-tsc --noEmit` (`d1`, `demo`): **0 ошибок**
  - Кроссбраузерное визуальное и функциональное тестирование (`Chrome 159`, `Firefox 162`, `WebKit 27.2` + встроенный браузер): **29 ✅ / 0 ⚠️ / 0 ❌**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | Pass | Чистая композиция `Window + Bars + Actions`, согласованное наследование в `Modal`, `Dialog` и `ActionSheet` |
| Dependencies & Usages | Pass | Нет циклов; убрана лишняя регистрация `D1Image` из `D1Modal.vue` |
| Modernity vs Legacy | Pass | Vue 3, `mergeProps`, строгая типизация, генерация SCSS-токенов через `dxt-ui` |
| Component / Class / Hook Design | Pass | Исправлена двойная эмиссия `update:open` (`P1-1`), проброс `imageAttrs`, и токен `width="auto"` в `D1Modal` (`P1-3`) |
| Security | Pass | XSS-строки безопасно экранируются в SSR и браузере (`TC-BND-003`) |
| Accessibility & ARIA | Pass | Валидные `aria-labelledby`/`aria-describedby` для `Bars`, `#title` и `Dialog`; `0` нарушений `axe-core` в Light и Dark |
| SSR & Isomorphism | Pass | Полная изоляция запросов `ServerStorage`, 0 обращений к DOM на сервере |
| Memory Safety | Pass | Watchers/listeners и `inert` полностью очищаются при закрытии и размонтировании |
| Bugs & Edge Cases | Pass | Все подтверждённые баги (`imageAttrs`, двойной emit, висящие ARIA ID, `width="auto"`) устранены и проверены регрессией |
| Unit Tests | Pass | Добавлены регрессионные тесты на одиночную эмиссию `v-model`, `imageAttrs`, `#title` ARIA linkage и `barsHide` |
| Project Rules | Pass | Полное соответствие стандартам `ai-prompt.md`, `ai-developer.md` и `ai-memory.md` |

---

## 2. Applied Fixes (`P1`–`P3`)

1. **[`ModalAbstract.ts:107-113`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts#L107-L113) (`P1-1`):** удалён третий аргумент `this.open` из `ModelInclude`, устранив двойную эмиссию `update:open` и `update:modelOpen` при каждом открытии/закрытии.
2. **[`ModalAbstract.ts:114-135, 180-262`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts#L114-L135), [`ModalDesignAbstract.tsx:164-179`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalDesignAbstract.tsx#L164-L179), [`Dialog.ts:140-155, 315-355`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dialog/Dialog.ts#L140-L155) (`P1-2`):** добавлены `getTitleId()`, `getAriaLabelledby()`, `getAriaDescribedby()` и привязка `id` к `.d1-modal__title`, устранив висящие ARIA-ссылки и `axe-core` `aria-dialog-name`.
3. **[`packages/d1/src/components/Ui/Modal/properties.json:19-24`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Modal/properties.json#L19-L24) + `npm run ui -- --name modal` (`P1-3`):** для `width="auto"` добавлены `=?window-width: auto` и `&:not(.?window--fullscreen) .?window__body { width: auto }`; `D1Modal` с `width="auto"` теперь подстраивается под контент (`607px` в Chrome, `608px` в Firefox/WebKit вместо `768px`), не ломая `fullscreen`.
4. **[`Modal.ts:49`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/Modal.ts#L49) (`P1` non-behavioral):** добавлен проброс `props.imageAttrs` в `WindowInclude` (`coordinator: [10, 10, 10, 10]` теперь применяет `background-size: auto 125%`).
5. **[`ModalAbstract.ts`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalAbstract.ts#L88-L127), [`ModalDesignAbstract.tsx`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalDesignAbstract.tsx#L76-L236), [`ModalDesign.tsx`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Modal/ModalDesign.tsx#L34-L70) (`P2`):** `barsHide` guard, двойной `executeFunctionRef`, сортировка методов класса, опечатка в TSDoc, `callInstanceArray`.
6. **[`packages/d1/src/components/Ui/Modal/D1Modal.vue`](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Modal/D1Modal.vue#L13-L55) (`P3-2`):** удалён неиспользуемый импорт и регистрация `image: D1Image`.

*(Примечание по `P3-1`: структура `~imagePosition` / `group|adaptive` в `Modal/properties.json` идентична `Dialog/properties.json` и намеренно используется генератором `dxt-ui` для автоматического формирования юниона `adaptiveSm..adaptive2xl` в `props.ts`; пустые `@media` блоки вырезаются компилятором Sass.)*

---

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет.
