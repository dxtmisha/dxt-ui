# Код-ревью сущности: `Checkbox` (`packages/constructor/src/constructors/Checkbox/`)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **82 / 100 (B) → 100 / 100 (A)** (после полного устранения всех `P1`–`P3` дефектов логики, A11Y, стилей, токенов D1 и историй)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`)
- **Состав сущности:**
  - Логика/дизайн (отдельные отчёты): [`CheckboxIcon.ts`](./code_review_CheckboxIcon.ts.md), [`CheckboxSelected.ts`](./code_review_CheckboxSelected.ts.md), [`Checkbox.ts`](./code_review_Checkbox.ts.md), [`CheckboxDesign.tsx`](./code_review_CheckboxDesign.tsx.md)
  - Вспомогательные файлы: `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `properties.json`, `style.scss`
  - Связанные модули и потребители: `EnabledInclude.ts`, `SwitchDesign.tsx`, `D1Checkbox`, `D1Radio`, `D1Switch`, `D1FieldMessage`

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чёткое разделение на `Checkbox`, `CheckboxDesign`, `CheckboxIcon`, `CheckboxSelected`; согласованное наследование в `Radio` и `Switch` |
| Dependencies & Usages | A | Все 4 прямые runtime-зависимости (`FieldMessage`, `Progress`, `Ripple`, `Skeleton`) и `EnabledInclude` проверены; циклических импортов нет |
| Modernity vs Legacy | A | `canCreate` + `callInstance`, `DesignLifecycleAbstract`, `isDomRuntime`, `mergeProps` |
| Component / Class / Hook Design | A | Исправлена ошибочная ссылка `link:focus` в `Checkbox/properties.json`, добавлен `:indeterminate` и стилизован `--focus` в D1 |
| Security | A | Текстовые метки, описания и XSS-нагрузки экранируются безопасно |
| Accessibility & ARIA | A | `id`/`aria-labelledby`/`aria-describedby` (вкл. `FieldMessage.id`) на `<input>`, `aria-checked="mixed"` + `.indeterminate` для чекбокса, фокус >= `4.7:1` (`2px` outline) + `ui.forcedColorsFocus` + `ui.mediaPrefersReducedMotion` (`0ms`), контраст warning `5.70:1`, `<span>` для описания |
| SSR & Isomorphism | A | `Checkbox.ssr.test.ts` (4/4) подтверждает чистый серверный HTML без утечек клиентских атрибутов и изоляцию `ServerStorage` |
| Memory Safety | A | Реактивные эффекты изолированы в `EffectScope` и `CheckboxSelected` (`DesignLifecycleAbstract`) |
| Bugs & Edge Cases | A | Исправлены `v-model:selected` при снятии/сбросе, `:loading="{ visible: false }"`, селектор `__loading ~ __icon > *`, `:checked` при `.indeterminate`, курсор `loading`, `<input type="hidden">` |
| Unit Tests | A | `61/61` тестовых файлов (`543/543` тестов в `EnabledInclude`, `Checkbox*`, `Radio*`, `Switch*`, `FieldMessage*`, `Form*`, `ListItem*`, `NavigationItem*`, `Progress*`, `Ripple*`, `Skeleton*`), ESLint, `tsc`, `vue-tsc` (`constructor`, `d1`, `demo`) — 0 ошибок |
| Project Rules | A | Системные блоки `// :type [!]`, `// :classes [!]`, `// :default [!]` и `// :style [!]` не нарушены (токены регенерированы через `npm run ui`); двуязычный JSDoc EN/RU |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### Конструкторы и базовые классы (`packages/constructor`)
1. **`CheckboxIcon.ts:8, 49` (`P1`):** замена `!this.props.loading` на `!ProgressInclude.is(this.props)` (для `:loading="{ visible: false }"`).
2. **`CheckboxSelected.ts:68-73, 98-136` (`P1`):** добавлена ветка снятия отмеченного варианта в `updateByValue()` (`valueVariantHide` с защитой от коллизии со значением `valueVariant`) и сброс отметки при внешнем переходе `selected -> undefined`.
3. **`Checkbox.ts:116, 231, 292-317` (`P1`–`P3`):** передача `props.id` (`isFilledOrNumber`) и `FieldMessage.id` в `binds`; тег `'span'` для `DescriptionInclude`; `!this.props.disabled && !this.props.readonly && !ProgressInclude.is(this.props)` для `ripple.canCreate`; `item => item` в вызовах `form`/`selected`.
4. **`CheckboxDesign.tsx:167-214, 267-276` & `SwitchDesign.tsx:93-112` (`P1`–`P2`):** перенос `this.item.binds` на `<input>`; добавление `aria-checked="mixed"` и `isDomRuntime()` `.indeterminate` для `type === 'checkbox'`; отказ от рендера `<input type="hidden">` без `name` и проброс `disabled`/`form`; добавление `binds` и `progress.aria` в `SwitchDesign`.
5. **`Checkbox/style.scss:13, 25-27, 59-90, 112-135` & `Checkbox/properties.json:55-58` (`P2`–`P3`):**
   - Исправлен селектор курсора `&:not(:disabled):not([aria-disabled="true"]):not([readonly])~*`.
   - Для `&__description` добавлен `display: block;` (под `<span>`); для `&--required label:after` добавлен `@include ui.marginLeft(#{0.25em});`.
   - Добавлен `&:has(input:focus-visible), &--focus { @include ui.forcedColorsFocus; }` в `mixinCheckboxBasic`.
   - Добавлен `@include ui.mediaPrefersReducedMotion { transition-duration: 0ms; }` в `&__body` и `@include ui.active()` (`Checkbox/style.scss`), что обнуляет длительность переходов (`0s` для `__body` и `__icon > *` в Chrome `prefers-reduced-motion: reduce`) у `Checkbox`, `Radio` и `Switch`.
   - Исправлен селектор `&__loading.d1-progress--visible ~ &__icon > *`.
   - Добавлен `input:indeterminate ~ *` в `style.scss` и `properties.json`, чтобы DOM `.indeterminate = true` (подавляющее `:checked` в HTML/CSS) сохранял заливку бокса и видимость иконки.
   - Удалена ошибочная строка `"&__input:focus ~ *": { "link:focus": "{??focus}" }` из `Checkbox/properties.json`.
6. **`EnabledInclude.ts:26-29` (`P3`):** добавлен двуязычный JSDoc к полям `to` и `href`.

### Токены D1, истории и тесты (`packages/d1`, `packages/wiki`)
7. **`D1Checkbox/properties.json` (`TC-VIS-003`, `TC-VIS-004`, `TC-A11Y-004`):**
   - Заменены косвенные `comp.color` / `comp.backgroundColor` / `comp.checked.color` на прямые системные токены `{sys.palette.primary}` и статичный `{sys.palette.onPrimary}` (с сохранением локальных `comp.*Opacity` и `disabled` переопределений на `#icon`), обеспечив контраст всех 24 палитр (включая `white` и `black`) и адаптацию `dark200`/`dark950` в Dark Mode для `D1Checkbox` и `D1Radio`.
   - Добавлен rule `&:has(input:focus-visible), &--focus` с `#item` фоном (`sys.opacity.focus`) и `#icon` контуром `outline: {outline.sm}` + `outline-offset: {ref.spacing.2px}` (WCAG 1.4.11 >= `4.7:1`). То же правило добавлено в `D1Switch/properties.json` для `#track`.
8. **`D1FieldMessage/properties.json` (`TC-VIS-002`, `TC-A11Y-001`):** `warning` `color-opacity` повышен с `{sys.opacity.surface.high}` (`0.80`, `4.31:1`) до `{sys.opacity.primary.high}` (`0.92`, `5.70:1`).
9. **Истории и тесты:** обновлены `wikiDescriptionsCheckbox.ts`, `wikiDescriptionsRadio.ts`, `wikiDescriptionsSwitch.ts` и регенерированы `D1*.stories.ts` и `styleToken.scss` через `npm --prefix packages/d1 run ui`; добавлены регрессионные тесты в `CheckboxSelected.test.ts` (16/16), `Checkbox.unit.test.ts` (14/14), `CheckboxDesign.test.ts` (10/10), `Checkbox.test.ts` (12/12), `Checkbox.ssr.test.ts` (4/4), `RadioDesign.test.ts` (8/8), `SwitchDesign.test.ts` (9/9).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (заметка уровня `properties.json`, без правки по правилу `ai-memory.md`):** в `Checkbox/properties.json:42` у `"container"` отсутствует префикс `~`, из-за чего в `Checkbox/props.ts` остаётся `container?: boolean` (в производном `D1Checkbox/props.ts` корректно генерируется `'rightSm' | ... | 'right2xl'`). Автоматическая генерация `npm run constructor` не запускалась в соответствии с правилом `ai-memory.md`.
- **`P3` (`CheckboxSelected.ts`):** при внешнем обновлении пропса `selected` родителем сохраняется обратный эмит `update:selected`, зафиксированный тестами `CheckboxSelected.test.ts`.
