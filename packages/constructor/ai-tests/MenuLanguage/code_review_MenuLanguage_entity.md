# Code Review Entity: `MenuLanguage` (`src/constructors/MenuLanguage/`)

- **Сущность:** [packages/constructor/src/constructors/MenuLanguage](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage) и обёртка [D1MenuLanguage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/MenuLanguage/D1MenuLanguage.vue)
- **Пофайловые отчёты:**
  - [code_review_MenuLanguage.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MenuLanguage/code_review_MenuLanguage.ts.md) — **A (74 → 100/100)**
  - [code_review_MenuLanguageDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MenuLanguage/code_review_MenuLanguageDesign.tsx.md) — **A (97 → 100/100)**
  - [code_review_MenuLanguageInclude.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/MenuLanguage/code_review_MenuLanguageInclude.ts.md) — **A (85 → 100/100)**
- **Статус гейта:** **PASSED / FAST TRACK** — все **4 `P1`-дефекта** и `P2`-правка в пределах `MenuLanguage` устранены на месте; дефекты в общем родительском файле `MenuCountryList.ts` (`flag.countryCode` вместо `flag.value`, удаление спреда `...flag`) также закрыты в предыдущем цикле пересборки. В `MenuCountryList.ts:55-68` остаётся незначительный nit (сдвоенный JSDoc перед `getBaseItem`, вынесен в `shared_fixes_needed`). `properties.json` не изменялись (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`, `needs_d1_rebuild: false`).

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (70 → 100 / 100)** *(повторный ревью-чек регрессии Stage 4: `0` открытых дефектов P0–P3 в `MenuLanguage` и `D1MenuLanguage`)*.
- **Сводка проверок:**
  - Vitest (`src/constructors/MenuLanguage`): **`6/6` файлов, `25/25` тестов, `0` предупреждений и `0` ошибок** ✅.
  - ESLint (все изменённые `.ts` / `.tsx` файлы `MenuLanguage`): **`0` ошибок и `0` предупреждений** ✅.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Полное наследование `MenuLanguage` → `MenuCountry`, `MenuLanguageDesign` → `MenuCountryDesign`, `MenuLanguageList` → `MenuCountryList`, `MenuLanguage/style.scss` → `MenuCountry/style.scss`. |
| Dependencies & Usages | A (100) | Родительский `MenuCountryList.ts` исправлен (`flag.countryCode`, убран спред `...flag`). |
| Modernity vs Legacy | A (100) | Vue 3 `computed`, `mergeProps`, `getObjectNoUndefined`, строгий TS 5. |
| Component / Class / Hook Design | A (100) | Восстановлен паритет с `MenuCountry` (`list: []`, приоритет `toBinds()`, защита `{ list: undefined }`). |
| Security | A (100) | Нет `v-html`/`innerHTML`, динамических `RegExp` или небезопасных ссылок. |
| Accessibility & ARIA | A (100) | ARIA/клавиатура наследуются через `MenuCountry` / `Menu`; исправлена RTL bidi-изоляция телефонных кодов. |
| SSR & Isomorphism | A (100) | `MenuLanguage.ssr.test.ts` (`2/2`, включая `list: []`) проходит в Node без DOM-глобалов. |
| Memory Safety | A (100) | Нет утечек слушателей, таймеров или наблюдателей. |
| Bugs & Edge Cases | A (100) | Закрыты все 4 подтверждённых `P1` внутри `MenuLanguage`. |
| Unit Tests | A (100) | `6` файлов, `25` тестов: покрыты `list: []`, `{ list: undefined }`, приоритет `MenuLanguageInclude.toBinds()`, `hasInitElement`, `showPhoneCode` и SSR. |
| Project Rules | A (100) | Системные метки `// :* [!]` не затронуты, `any` только в возвращаемых типах слотов родителя, `D1MenuLanguage` полностью согласован. |

### Проверка вспомогательных файлов и обёртки D1

- [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/props.ts) — `MenuLanguagePropsBasic` переиспользует `MenuCountryPropsBasic<Menu>`, `defaultsMenuLanguage` расширяет `defaultsMenuCountry`; системные метки `// :type [!]` и `// :default [!]` сохранены.
- [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/types.ts) — `MenuLanguageComponents`, `MenuLanguageEmits`, `MenuLanguageExpose`, `MenuLanguageSlots` наследуют контракты `MenuCountry`; системная метка `// :classes [!]` сохранена.
- [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/basicTypes.ts) — `MenuLanguageComponentInclude`, `MenuLanguageExposeInclude`, `MenuLanguagePropsInclude` размещены корректно, без `any`.
- [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/index.ts) — реэкспортирует все 6 модулей сущности.
- [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/properties.json) — `{}` (без изменений).
- [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/style.scss) — подключён `@include menuCountry.mixinMenuCountry;` для RTL bidi-изоляции.
- [D1MenuLanguage.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/MenuLanguage/D1MenuLanguage.vue), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/MenuLanguage/props.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/MenuLanguage/properties.json), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/MenuLanguage/styleToken.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/MenuLanguage/index.ts) — полностью согласованы с `D1MenuCountry` и конструктором; специфических багов D1 не обнаружено, `styleToken.scss` уже вызывает `@include MenuLanguage.mixinMenuLanguage;`.

## 2. Applied Immediate Fixes

1. **`P1` — [MenuLanguage.ts:1,26-34](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/MenuLanguage.ts#L26-L34):** `MenuLanguageList.initFlagList()` нормализует пустой массив `list: []` в `undefined` через `computed(...)`, возвращая полный список языков (паритет с `MenuCountryList.ts:204-212`).
   - *Тест:* `MenuLanguageList.test.ts`, `MenuLanguage.test.ts`, `MenuLanguageDesign.test.ts`, `MenuLanguage.ssr.test.ts` — ✅.
2. **`P1` — [MenuLanguage.ts:75-78](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/MenuLanguage.ts#L75-L78):** `{ ...constructors, list: constructors?.list ?? MenuLanguageList }` предотвращает скрытый откат `MenuLanguage` на `MenuCountryList` при `{ list: undefined }`.
   - *Тест:* `MenuLanguage.unit.test.ts` — ✅.
3. **`P1` — [MenuLanguageInclude.ts:4,43-64](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/MenuLanguageInclude.ts#L43-L64):** исправлен инвертированный приоритет привязок в `toBinds()` (`extra > direct props > menuLanguageAttrs`, очистка `undefined` через `getObjectNoUndefined`, явная обработка `hasInitElement` для `ref`).
   - *Тест:* `MenuLanguageInclude.test.ts` (`6/6`) — ✅.
4. **`P1` — [style.scss:1-6](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/style.scss#L1-L6):** подключён `@use "../MenuCountry/style" as menuCountry;` и `@include menuCountry.mixinMenuCountry;` внутри `@mixin mixinMenuLanguage` для RTL bidi-изоляции телефонных кодов (`direction: ltr; unicode-bidi: isolate;`) по эталону `Chip/style.scss` и `Dialog/style.scss`.
   - *Diff:*
```diff
 @use "@dxtmisha/styles/properties" as ui;
+@use "../MenuCountry/style" as menuCountry;
 
 @mixin mixinMenuLanguage {
-
+  @include menuCountry.mixinMenuCountry;
 }
```
   - *Статус:* исправлено; вступит в силу в `packages/d1/dist` после пересборки (`needs_d1_rebuild: true`).
5. **`P2` — [MenuLanguageDesign.tsx:14-24](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MenuLanguage/MenuLanguageDesign.tsx#L14-L24):** добавлены двуязычные теги `@template` в TSDoc класса.
6. **`P2` — `__tests__/`:** расширены 6 тестовых файлов (`19` → `25` тестов, `0` предупреждений).

## 3. Detailed Findings & Bugs

1. **✅ `P1` — `MenuLanguage.ts:26-34` — `list: []` рендерил пустой список языков.**
   - *Трасса:* `props = { list: [] }` → `toRef(this.props, 'list')` → `GeoFlag.getCodes([])` → `[]` вместо полного списка. Исправлено на `computed(...)`.
2. **✅ `P1` — `MenuLanguage.ts:75-78` — `{ list: undefined }` в `constructors` откатывал `list` на `MenuCountryList`.**
   - *Трасса:* `{ list: MenuLanguageList, ...{ list: undefined } }` → `DesignLogicAbstract.getConstructor('list')` → `MenuCountryList`. Исправлено на `list: constructors?.list ?? MenuLanguageList`.
3. **✅ `P1` — `MenuLanguageInclude.ts:43-52` — `menuLanguageAttrs.disabled` перезаписывал прямой проп `props.disabled`.**
   - *Трасса:* `mergeProps({ disabled: false }, super.toBinds())` → `binds.disabled === true`. Исправлено по образцу `MenuCountryInclude.ts` (коммит `8ed4a032f`).
4. **✅ `P1` — `style.scss:1-5` — отсутствовало `@include menuCountry.mixinMenuCountry;` (сломанная RTL bidi-изоляция при `showPhoneCode: true`).**
   - *Трасса:* `dir="rtl"` + `showPhoneCode: true` → `D1MenuLanguage/styleToken.scss` вызывает только `mixinMenuLanguage`, который был пуст → `+44`/`+84` не получали `direction: ltr; unicode-bidi: isolate;` (в отличие от `MenuCountry` `FAIL-001`). Исправлено подключением `menuCountry.mixinMenuCountry`.
5. **✅ `P2` — `MenuLanguageDesign.tsx:14-24` — отсутствовали теги `@template` в TSDoc.** Исправлено.
6. **✅ `P2` (закрыт в общем `MenuCountryList.ts`) — `packages/constructor/src/constructors/MenuCountry/MenuCountryList.ts:111`:** `GeoPhone.getCodes(flag.countryCode)` заменил `flag.value`, спред `...flag` заменён на `getBaseItem(flag)`. *(Мелкий nit: перед `getBaseItem` остались два подряд блока JSDoc, второй из которых относится к `getCountryItem` — вынесено в `shared_fixes_needed`.)*
7. **ℹ️ `P3` — `MenuLanguagePropsInclude` (`basicTypes.ts`) и `MenuLanguageList` (`MenuLanguage.ts`):** описаны в соответствующих пофайловых отчётах; изменений публичного API не требуется.
