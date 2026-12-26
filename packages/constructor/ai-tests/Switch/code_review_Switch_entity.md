# Code Review Entity: `Switch` (`src/constructors/Switch/`)

- **Сущность:** [packages/constructor/src/constructors/Switch](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch) и обёртка [D1Switch.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Switch/D1Switch.vue)
- **Пофайловые отчёты:**
  - [code_review_Switch.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Switch/code_review_Switch.ts.md) — **A (95 → 100/100)**
  - [code_review_SwitchDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Switch/code_review_SwitchDesign.tsx.md) — **A (90 → 100/100)**
- **Статус гейта:** **PASSED / FINALIZED** — все `P1`–`P2` дефекты (включая `D1Switch/properties.json` контраст иконок и дедупликацию `update:modelValue` в `FieldEventInclude.ts`) устранены и подтверждены тестами.

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (80 → 100 / 100)**.
- **Проверка вспомогательных файлов и D1-обёртки:**
  - [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/props.ts): системные метки `// :type [!]` и `// :default [!]` сохранены; `SwitchPropsBasic` наследует `CheckboxPropsBasic`; `defaultsSwitch` явно задаёт `modelValue: undefined`, `value: undefined`, `valueVariant: undefined`, `valueVariantHide: '0'`, предотвращая булевое приведение Vue.
  - [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/types.ts): системная метка `// :classes [!]` сохранена (`track` присутствует); `SwitchComponents`, `SwitchEmits`, `SwitchExpose`, `SwitchSlots` наследуют контракты `Checkbox`.
  - [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/basicTypes.ts): пустой файл-заглушка, корректно реэкспортируется.
  - [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/index.ts): экспортирует все 5 модулей конструктора.
  - [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/properties.json): `"link|checkbox": "{d.checkbox}"` и `"#track": {}` — минимальный и корректный контракт (не редактировался).
  - [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/style.scss): исправлен `P1` расчёт горизонтального смещения в RTL, удалены 3 неиспользуемые CSS-переменные, добавлены `forced-colors` стили для трека/бегунка/checked/disabled и `flex-shrink: 0` на `&__track`.
  - [D1Switch.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Switch/D1Switch.vue), [D1Switch/props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Switch/props.ts), [D1Switch/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Switch/properties.json), [D1Switch/index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Switch/index.ts): контракты, дефолты, слоты, `emits`, `defineExpose`, `classesToken` и размер цели `40×40px` (`>= 24×24px` WCAG 2.2 SC 2.5.8) полностью согласованы.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистое наследование `Checkbox` / `CheckboxDesign`, инкапсуляция ARIA в `Switch.aria`. |
| Dependencies & Usages | A (100) | Зависит от `Checkbox`, `Skeleton`, `AriaStaticInclude`; двойной эмит в `FieldEventInclude.ts` устранён и проверен. |
| Modernity vs Legacy | A (100) | Современные `mergeProps`, `import type`, `override`, `protected declare readonly item`, CSS-переменные `ui.v(...)`. |
| Component / Class / Hook Design | A (100) | Порядок членов и `@template` TSDoc в `SwitchDesign.tsx` выровнены с `RadioDesign.tsx`. |
| Security | A (100) | Нет XSS, инъекций, ReDoS или прототипного загрязнения. |
| Accessibility & ARIA | A (100) | `role="switch"`, `aria-readonly`, `aria-invalid`, `aria-disabled`, `aria-labelledby`, `aria-describedby`, `forced-colors`, `prefers-reduced-motion` (через `mixinCheckboxBasic`), цель `40×40px`, видимый `:focus-visible` outline (`2px`). |
| SSR & Isomorphism | A (100) | `Switch.ssr.test.ts` (`4/4`) проходит в Node без `window`/`document` с изоляцией `ServerStorage`. |
| Memory Safety | A (100) | Корректное освобождение `effectScope()` и lifecycle-подписок. |
| Bugs & Edge Cases | A (100) | Исправлены RTL-баг позиционирования ползунка, контраст иконок `checked`/`disabled` в `D1Switch/properties.json` и двойной эмит `FieldEventInclude.ts`. |
| Unit Tests | A (100) | `4/4` файлов, `43/43` тестов, `0` warnings/errors; покрыты unit, integration (включая parent `v-model` loop), design и SSR. |
| Project Rules | A (100) | `eslint --fix` — `0` ошибок/предупреждений; системные метки не затронуты; файлы за пределами изоляции не менялись. |

## 2. Applied Immediate Fixes

### Fix #1: Исправлен RTL-расчёт смещения бегунка `__item` (`P1` — `style.scss`)
- **Файл и строки:** [style.scss:L4-L52](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/style.scss#L4-L52)
- **Категория:** Bugs & Edge Cases / RTL Layout
- **Обоснование:** Формула `_itemX = calc(_centerY - (var(--d-dir) * _itemCenterX))` умножала на `var(--d-dir)` только `_itemCenterX`. В RTL (`--d-dir: -1`) при значениях D1 (`track.width: 40px`, `track.height: 20px`, `item.width: 40px`) `_itemX` давал `+30px` вместо `+10px` (и `-30px` вместо `-10px` в состоянии `checked`), смещая бегунок на `20px` за пределы трека.
- **Diff:**
```diff
-  @include ui.initByCustom('_centerX', calc(ui.v('??comp.track.width') / 2));
   @include ui.initByCustom('_centerY', calc(ui.v('??comp.track.height') / 2));
-  @include ui.initByCustom('_centerDirX', calc(var(--d-dir) * ui.v('??_centerX')));
   @include ui.initByCustom('_itemCenterX', calc(#{ui.v('??comp.item.width')} / 2));
   @include ui.initByCustom('_itemCenterY', calc(#{ui.v('??comp.item.height')} / 2));
-  @include ui.initByCustom('_itemCenterDirX', calc(var(--d-dir) * ui.v('??_itemCenterX')));
-  @include ui.initByCustom('_itemX', calc(ui.v('??_centerY') - ui.v('??_itemCenterDirX')));
+  @include ui.initByCustom('_itemX', calc(var(--d-dir) * (ui.v('??_centerY') - ui.v('??_itemCenterX'))));
   @include ui.initByCustom('_itemY', calc(ui.v('??_centerY') - ui.v('??_itemCenterY')));
```
- **Проверка:** Проверено алгебраически для LTR (`-10px` → `+10px`) и RTL (`+10px` → `-10px`) и произвольных `track.width`/`track.height`/`item.width`, а также прямой компиляцией Sass с `d1.switch`.

### Fix #2: Поддержка `forced-colors`, `flex-shrink: 0` и скоупинг `&__input` (`P2` — `style.scss`)
- **Файл и строки:** [style.scss:L15-L64](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/style.scss#L15-L64)
- **Категория:** Accessibility & ARIA / Style Hygiene
- **Обоснование:** Удалены неиспользуемые переменные `_centerX`, `_centerDirX`, `_itemCenterDirX`; добавлены `flex-shrink: 0` на `&__track`, скоупинг `&__input:checked ~ *` / `&__input:disabled ~ *` и миксины `forcedColorsSurface` / `forcedColorsSelected` / `forcedColorsFill` / `forcedColorsOutline(solid, GrayText)` для видимости трека и бегунка в режиме высокой контрастности Windows.
- **Проверка:** Прямая компиляция Sass с `@include ui.initDesignBasic("d1.switch")` — `OK` (`@media (forced-colors: active)` правила корректно сгенерированы).

### Fix #3: Инкапсуляция `Switch.aria`, порядок членов, `override`, `@template` (`P2` — `Switch.ts`, `SwitchDesign.tsx`)
- **Файлы:** [Switch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/Switch.ts), [SwitchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/SwitchDesign.tsx)
- **Проверка:** `Switch.unit.test.ts` (`16/16`), `SwitchDesign.test.ts` (`11/11`), `Switch.test.ts` (`12/12`), `Switch.ssr.test.ts` (`4/4`), `eslint --fix` — `0` ошибок/предупреждений.

### Fix #4: Расширение набора Vitest-тестов (`P2` — `__tests__/*`)
- Добавлены тесты для `Switch.aria` (ленивый `progress`, `readonly`, `invalid`, `loading`), блокировки `onClick`/`onInput` при `disabled`/`loading`, `initClasses()`, привязки `elementHtml`, приоритета `role="switch"` над `inputAttrs`, цепочечного parent `v-model` feedback loop и SSR `role="switch"`/`aria-disabled="true"`.
- **Результат:** `4 files, 43 tests passed, 0 warnings`.

## 3. Detailed Findings & Bugs

- **✅ `[P1]` RTL-смещение ползунка в [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/style.scss#L10):** Исправлено в Fix #1.
- **✅ `[P2]` Неиспользуемые CSS-переменные и отсутствие `forced-colors` в [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/style.scss#L15-L64):** Исправлено в Fix #2.
- **✅ `[P2]` Инкапсуляция `aria`, порядок членов, `override`, `@template` в [Switch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/Switch.ts) и [SwitchDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Switch/SwitchDesign.tsx):** Исправлено в Fix #3.
- **✅ `[P1]` Контраст иконок `checked.#icon` / `disabled.#icon` в [D1Switch/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Switch/properties.json):** Добавлены `"color": "{sys.palette.onPrimary}"` и `"color": "{sys.palette.onSurface}"`, перегенерирован `styleToken.scss`. Подтверждено в Light (`7.36:1` checked, `6.51:1` disabled) и Dark (`12.88:1` checked, `3.60:1` disabled).
- **✅ `[P2]` Двойной эмит `update:modelValue` в `packages/constructor/src/classes/Field/FieldEventInclude.ts`:** Устранено дедупликацией в `FieldEventInclude.ts` (`hasLastEmitted` / `lastEmitted`). Регрессионный тест `Switch.test.ts` подтверждает `emittedUpdates === [true, false, true]` (`4 files, 43 tests passed, 0 warnings`).
- **ℹ️ `[P3]` Пустой блок `"hover": {}` в [D1Switch/properties.json:L28](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Switch/properties.json#L28):** Безвредный no-op (отбрасывается при генерации `styleToken.scss`).
- **ℹ️ `[P3]` Поведение `indeterminate` на `Switch`:** `SwitchDesign.renderInput()` намеренно не ставит DOM `indeterminate` и `aria-checked="mixed"` (запрещено для `role="switch"`), однако `CheckboxIcon` при `indeterminate: true` и `modelValue: true` отображает `iconIndeterminate` (`remove`). Контракт закреплён в `SwitchDesign.test.ts`, `Switch.ssr.test.ts` и `D1Switch.stories.ts`.
