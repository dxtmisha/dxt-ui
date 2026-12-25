# Code Review Entity: `Radio` (`src/constructors/Radio/`)

- **Сущность:** [packages/constructor/src/constructors/Radio](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio) и обёртка [D1Radio.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Radio/D1Radio.vue)
- **Пофайловые отчёты:**
  - [code_review_Radio.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Radio/code_review_Radio.ts.md) — **A (92 → 100/100)**
  - [code_review_RadioDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Radio/code_review_RadioDesign.tsx.md) — **A (80 → 100/100)**
- **Статус гейта:** **PASSED / FINALIZED** — все **5 `P1`-дефектов**, `P2`-документация и `P3`-замечание устранены, пересобраны пакеты `constructor` / `wiki` / `d1` (с регенерацией `D1Radio`, `D1Checkbox`, `D1Switch` через `npm --prefix packages/d1 run ui`), пройдены все автотесты и кросс-браузерный регресс (`0 ❌`). Сущность финализирована в [ai-review.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-review.md).

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (70 → 100 / 100)**.
- **Сводка проверки вспомогательных файлов (`props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `style.scss`, `properties.json`, `D1Radio/*`, `wikiDescriptionsRadio.ts`):**
  - Все вспомогательные файлы, регенерированные `D1Radio/styleToken.scss` и `D1Radio.stories.ts`, а также обновлённые базовые классы `Checkbox` (`properties.json`, `style.scss`, `CheckboxIcon.ts`, `CheckboxSelected.ts`, `Checkbox.ts`, `CheckboxDesign.tsx`) полностью согласованы.
  - Проверки: Vitest `33/33` файлов (`321/321` тестов по `Radio` / `Checkbox` / `Switch` / `Form`), Storybook `3/3` файлов (`25/25` play-тестов: `D1Radio` 8/8, `D1Checkbox` 8/8, `D1Switch` 9/9), `eslint` — 0 ошибок, `tsc --noEmit` & `vue-tsc --noEmit` — 0 ошибок, кросс-браузерный регресс (Chrome 159, Firefox 162, WebKit 27.2 + встроенный браузер) — `22 ✅ / 1 ⚠️ / 0 ❌`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистое наследование `Checkbox` с корректным разделением `checkbox` vs `radio` на уровне стилей (`[type="checkbox"]:indeterminate`), ARIA (`aria-readonly`), иконок (`CheckboxIcon`), `renderInputHidden` и группового `required`. |
| Dependencies & Usages | A (100) | Общие правки в `Checkbox` не сломали ни `D1Checkbox` (`8/8` Storybook), ни `D1Switch` (`9/9` Storybook), ни `Form`. |
| Modernity vs Legacy | A (100) | Современный Vue 3 / TypeScript / CSS-токены без костылей и шунтов. |
| Component / Class / Hook Design | A (100) | Все контракты `v-model`, `v-model:selected`, `v-model:modelSelected`, булевый `valueVariant`, `<form>` и `<D1Form>` согласованы. |
| Security | A (100) | XSS-пэйлоады в `label`/`description` безопасно экранируются (`xssInjectedImgCount === 0`). |
| Accessibility & ARIA | A (100) | `axe-core` Light & Dark: `0` нарушений в `D1Radio`; `:focus-visible` (`2px solid`), `40×40px` цель, контраст `5.69:1`–`11.68:1`. |
| SSR & Isomorphism | A (100) | `Radio.ssr.test.ts` (`4/4`) проходит без DOM-утечек и лишних hidden-полей. |
| Memory Safety | A (100) | Чистый mount/unmount цикл (`v-if`). |
| Bugs & Edge Cases | A (100) | Все 5 ранее найденных `P1` и `P3` (`indeterminate` icon) полностью устранены и подтверждены в 3 браузерных движках. |
| Unit Tests | A (100) | Добавлены регрессионные тесты для булевого `valueVariant`, группового `required`, отсутствия `input[type="hidden"]`, `aria-readonly` и `indeterminate`-иконки. |
| Project Rules | A (100) | Все правила `ai-prompt.md` и `ai-memory.md` соблюдены, генерация в `packages/d1` выполнена штатной командой `npm run ui`. |

## 2. Applied Immediate Fixes (`P1`–`P3` — Все устранены)

1. **CSS `:indeterminate` на `<input type="radio">` (`P1` — решено):** В [Checkbox/properties.json:L56](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/properties.json#L56) и [Checkbox/style.scss:L124](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/style.scss#L124) селектор сужен до `&__input[type="checkbox"]:indeterminate ~ *`, после чего через `npm --prefix packages/d1 run ui` перегенерирован [D1Radio/styleToken.scss:L271](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Radio/styleToken.scss#L271) (а также `D1Checkbox` и `D1Switch`). Невыбранные радиокнопки теперь рендерятся пустыми кольцами во всех 3 браузерах.
2. **WAI-ARIA `aria-readonly` на `radio` (`P1` — решено):** В [CheckboxDesign.tsx:L196-L202](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/CheckboxDesign.tsx#L196-L202) `aria-readonly` выставляется только при `this.item.type === 'checkbox'`. `axe-core` `aria-allowed-attr`: `3 → 0` критических нарушений в Light и Dark.
3. **Нативный `<form>` `FormData` (`P1` — решено):** В [RadioDesign.tsx:L55-L64](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio/RadioDesign.tsx#L55-L64) отключён `renderInputHidden()`. `FormData (delivery-tier)` стал `{"get":"standard","getAll":["standard"]}`.
4. **`<D1Form>` групповой `required` (`P1` — решено):** В [Checkbox.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/Checkbox.ts) добавлен хук `protected getAttributesProps()`, переопределённый в [Radio.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio/Radio.ts) с `isGroupSelected()`. `<D1Form>` успешно валидируется и переключается (`courier` → `pickup` → `reset`).
5. **Булевый `valueVariant` (`P1` — решено):** В [CheckboxSelected.ts:L107,L125,L134](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/CheckboxSelected.ts#L107) добавлен `{ isBooleanString: true }` в `anyToString(...)`. `Boolean valueVariant (true)` при `selected="true"` корректно отмечен (`checkedProp: true`).
6. **Иконка `indeterminate` (`remove`) на `Radio` (`P3` — решено):** В [CheckboxIcon.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/CheckboxIcon.ts) и [Checkbox.ts:L162](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Checkbox/Checkbox.ts#L162) передаётся `type`, поэтому `iconIndeterminate` отображается только для `checkbox`.
7. **TSDoc `@template` (`P2` — решено):** Добавлены двуязычные `@template` в [RadioDesign.tsx:L18-L27](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Radio/RadioDesign.tsx#L18-L27).
8. **Синхронизация Wiki/Storybook/Demo:** Обновлены [wikiDescriptionsRadio.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/wiki/src/media/descriptions/wikiDescriptionsRadio.ts), [D1Radio.stories.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Radio/D1Radio.stories.ts), [DemoRadioPage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/demo/src/pages/components/DemoRadioPage.vue) и юнит-тесты `Radio`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых замечаний `P0`–`P3` нет.

> **Примечание по `palette="white"` в Light-теме (by-design):** В [d1-palette.scss:L4-L18](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/styles/Ui/classes/d1-palette.scss#L4-L18) палитра `white` намеренно предназначена для тёмных поверхностей (`--sys-palette: white-500`, `--d1-sys-palette-onPrimary: slate-950`) и корректно контрастирует в Dark-теме; на белом фоне страницы светлая внешняя заливка закономерно сливается с фоном, оставляя тёмное внутреннее кольцо.
