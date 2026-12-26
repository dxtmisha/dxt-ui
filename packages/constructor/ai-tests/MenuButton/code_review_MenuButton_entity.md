# Code Review Entity: `MenuButton`

## 1. Executive Summary & Quality Score

- **Оценка**: **A** (`87 -> 98 / 100`)
- **Сущность**: `packages/constructor/src/constructors/MenuButton/` (+ сверка обёртки `packages/d1/src/components/Ui/MenuButton/`)
- **Этап**: Stage 4 Full Regression (повторная проверка после исправлений визуального прогона и пересборки `d1`)
- **Проверенные логические файлы**:
  - [code_review_MenuButton.ts.md](code_review_MenuButton.ts.md) (`98 -> 99`)
  - [code_review_MenuButtonDesign.tsx.md](code_review_MenuButtonDesign.tsx.md) (`95 -> 98`)
  - [code_review_MenuTriggerAbstract.ts.md](code_review_MenuTriggerAbstract.ts.md) (`95 -> 98`)
  - [code_review_MenuTriggerDesignAbstract.tsx.md](code_review_MenuTriggerDesignAbstract.tsx.md) (`80 -> 97`)
- **Вспомогательные файлы**: `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`.
- **Сверка D1-обёртки**: `D1MenuButton.vue` (`isSecondaryDefault` `computed`, корректно разворачивается в `DesignComponents.computeModification` через `getRef`), `properties.json` (`{sys.opacity.primary.high}`), `styleToken.scss` (`--d1-sys-opacity-primary-high` и `button:disabled &__label` с `--d1-sys-opacity-surface-disabled`), `props.ts`, `index.ts`.
- **Тесты**: `npx vitest run src/constructors/MenuButton` — `4 passed (4), 19 passed (19), 0 warnings`.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | 99/100 | Чистое разделение общих классов `MenuTriggerAbstract` / `MenuTriggerDesignAbstract` и конкретных адаптеров `MenuButton` / `MenuButtonDesign`. |
| Dependencies & Usages | 97/100 | Все контракты согласованы с `SelectAbstract`, `ButtonInclude`, `MenuInclude` и `MenuChip`. Проверен `DesignComponents.computeModification` — `ComputedRef<boolean>` в `compMod.button.secondary` разворачивается реактивно. |
| Modernity vs Legacy | 100/100 | Используются `shallowRef`, `mergeProps`, `isFilled`, реактивный `computed` в `D1MenuButton.vue`; нет `toBind`/`toBinds`/`getRef`. |
| Component / Class / Hook Design | 100/100 | Канонический порядок свойств, параметров конструкторов и методов во всех классах сущности; системные метки `// :* [!]` сохранены. |
| Security | N/A | Пользовательские строки выводятся через VNode текстовые узлы без `innerHTML`/`v-html`; XSS-регресс в браузере подтвердил `injectedImgs: 0`. |
| Accessibility & ARIA | 99/100 | Контраст Light `6.02:1–7.19:1`, Dark `7.41:1–11.01:1`; `aria-haspopup`/`aria-expanded`/`aria-label`/`aria-multiselectable` корректны; `0` нарушений `axe-core` внутри компонента. |
| SSR & Isomorphism | 100/100 | Node SSR проходит без DOM-глобалов и утечек `ServerStorage` между запросами. |
| Memory Safety | 100/100 | `shallowRef` на `triggerElement`; проверено чистое размонтирование `v-if` при открытом меню. |
| Bugs & Edge Cases | 100/100 | Исправлены и подтверждены в браузере: `disabled`/`form` на скрытом `<input>`, пустой `labelSeparator`, `icon: {}`, `isSecondaryDefault`, Light `__label` контраст, `disabled &__label` opacity. |
| Unit Tests | 96/100 | 4 тестовых файла, 19 тестов (`MenuButton.unit.test.ts` + регресс-тест на `icon: {}`), `testWarnings.ts` — `0` предупреждений. |
| Project Rules | 100/100 | Ноль `any` (кроме возвращаемого типа `any` в `MenuButtonSlots.default`), полная двуязычная TSDoc, RTL-безопасные стили (`marginRight` → `margin-inline-end`), `0` ошибок ESLint. |

## 2. Applied Immediate Fixes

### Сводка подтверждённых исправлений (раунды 1–4)
1. **`MenuTriggerDesignAbstract.tsx:133-147` (`P1`)** — добавлены `disabled: this.props.disabled || undefined` и `form: this.props.form` на скрытый `<input type="hidden">`.
2. **`MenuButton.ts:1,49` (`P1`)** — нормализация `icon: isFilled(this.props.icon) ? this.props.icon : undefined` + регрессионный тест в `MenuButton.unit.test.ts`.
3. **`D1MenuButton.vue:39-44,58-63` (`P1`)** — реактивный `isSecondaryDefault` вместо безусловного `secondary: true` в `compMod.button`.
4. **`D1MenuButton/properties.json` + `styleToken.scss` (`P1`/`P2`)** — повышен контраст `&__label` до `{sys.opacity.primary.high}` и выровнен цвет `button:disabled &__label` через `--d1-sys-opacity-surface-disabled`.
5. **`MenuTriggerDesignAbstract.tsx:88-115` (`P2`)** — `isFilled(this.props.icon)` и гард `labelSeparator !== undefined && labelSeparator !== ''`.
6. **`MenuTriggerAbstract.ts:1,22` (`P2`)** — `triggerElement` переведён на `shallowRef(undefined)`.
7. **`MenuButtonDesign.tsx:72-105` & `MenuTriggerDesignAbstract.tsx:42-49,190-230` (`P2`/`P3`)** — алфавитный порядок `protected`-методов и очистка контракта `item`.
8. **`basicTypes.ts` & `props.ts` (`P2`)** — опечатки и двуязычный TSDoc.
9. **`DemoMenuButtonPage.vue:192` (`P2`, текущий прогон)** — `:icon-arrow-down="undefined"` заменён на `:icon-arrow-down="''"`, чтобы кнопка `No Arrow` действительно скрывала стрелку (`withDefaults` подставлял `'keyboard_arrow_down'` при `undefined`).

- **Проверка**:
  - `npx vitest run src/constructors/MenuButton`: `4 passed (4), 19 passed (19), 0 warnings`.
  - `npx eslint --fix packages/demo/src/pages/components/DemoMenuButtonPage.vue`: `0` ошибок/предупреждений.

## 3. Detailed Findings & Bugs

- **Открытых дефектов `P0`–`P3` в области `MenuButton` / `D1MenuButton` нет.**
- **Незначительное замечание по `styleToken.scss`**: правило `&__label` продублировано в блоке пользовательских стилей после регенерации системной метки `// :style [!]`, функционального влияния не оказывает.
- **Отложенные межкомпонентные улучшения (`shared_fixes_needed`, вне изоляции `MenuButton`)**:
  - `MenuButton/types.ts` + `MenuTriggerDesignAbstract.tsx` + `MenuChip/types.ts`: тип `elementHtml` (`HTMLDivElement` → `HTMLInputElement`).
  - `D1Button/styleToken.scss`: обнуление `transition-duration` при `prefers-reduced-motion: reduce`.
  - `Menu` fragment class forwarding: корневой класс `.d1-menuButton` отсутствует в DOM (`rootClassCount: 0`).
