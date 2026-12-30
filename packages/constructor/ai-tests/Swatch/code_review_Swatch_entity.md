# Code Review (Entity): `Swatch`

Сводный пост-фикс аудит сущности `packages/constructor/src/constructors/Swatch/` (включая вспомогательные файлы `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts` и набор тестов `__tests__/`) и обёртки `packages/d1/src/components/Ui/Swatch/` (`D1Swatch.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `D1Swatch.mdx`, `D1Swatch.stories.ts`, `index.ts`).

Персональные отчёты по файлам с логикой:
- [code_review_SwatchState.md](./code_review_SwatchState.md)
- [code_review_SwatchInclude.md](./code_review_SwatchInclude.md)
- [code_review_Swatch.md](./code_review_Swatch.md)
- [code_review_SwatchDesign.md](./code_review_SwatchDesign.md)

## 1. Итоговая сводка и оценка качества

**Оценка:** **88 → 100 / 100 (Grade A)** *(все ранее зафиксированные блокеры конструктора и D1 закрыты; в ходе пост-фикс проверки устранены `aria-readonly` при `readonly: undefined`, скрытие `caption` в `aria-label`, `O(n^2)` roving `tabindex`, пустой `__check` без компонента `icon` и пропуск `&::after` в `prefers-reduced-motion`; создан полный комплект из 6 тестовых файлов / 29 тестов)*

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чёткий 4-файловый логический каркас (`SwatchState`, `SwatchInclude`, `Swatch`, `SwatchDesign`), чистые контракты в `basicTypes.ts` / `props.ts` / `types.ts` / `index.ts` и обёртка `D1Swatch.vue` с композицией `D1Icon` и `D1Image`. |
| Dependencies & Usages | A | Корректное использование `ModelProps`, `ModelEmits`, `ConstrExpose`, `AriaLabelPropsInclude`, `EnabledProps`, `LabelProps`, `SkeletonPropsInclude`, `TextUnavailablePropsInclude`; мёртвые зависимости из `SwatchConstructors` удалены. |
| Modernity vs Legacy | A | Vue 3.5+ (`defineOptions`, `defineRender`, `defineSlots`, `defineExpose`), `mergeProps`, строгий TypeScript без `any` (кроме возвращаемого типа слотов в `SwatchSlots` по правилам проекта). |
| Component / Class / Hook Design | A | Единый поток данных `props/v-model -> ModelValueInclude -> SwatchState -> Swatch -> SwatchDesign`; структурированный скелетон (`label` `classText`, `selectedLabel` `classTextVariant`, `item` `classBackground`); `D1Swatch/properties.json` с zero-shift `::after` выделением и адаптивным масштабированием `#check` (`sm`/`md`/`lg`). |
| Security | A | Сквозная санитизация `item.color` и `item.colorSecondary` через `Swatch.sanitizeColor()` согласована между `Swatch.ts`, `SwatchDesign.tsx`, `style.scss` и подтверждена DOM/SSR-тестами. |
| Accessibility & ARIA | A | `role="radiogroup"` + roving `tabindex` (`0`/`-1`) vs `role="group"` + `aria-pressed`, `aria-readonly` + фокус в `readonly`, видимый `caption` + локализованный `textUnavailable` в `aria-label`, RTL-стрелки + IME/`isMetaKey`, раздельные `::after` выделение и внешний `focus-visible` (`palette-outline`), контрастный `#check` (`inverseOnSurface` на `inverseSurface`), `forced-colors` (`forced-color-adjust: none` на образцах цвета) и полный сброс `prefers-reduced-motion` (включая `&::after`), цели касания `>= 28px` (`sm`/`md`/`lg`). |
| SSR & Isomorphism | A | Полный SSR-рендеринг в Node (без `window`/`document`), детерминированная разметка, SSR-санитизация цветов и изоляция запросов `ServerStorage` подтверждены в `Swatch.ssr.test.ts`. |
| Memory Safety | A | Нет глобального состояния, слушателей `window`/`document`, таймеров или мутации входных массивов; жизненный цикл реактивных сущностей управляется `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | Закрыты `aria-readonly` при `readonly: undefined`, `clear()`/`allowEmpty` + `getValue()`, `value: 0`/`'0'`, `caption: '0'`, `outOfStock:not(.??--disabled)` без двойной прозрачности, отступ `wrap: false` против обрезки `focus-visible`, и `prefers-reduced-motion` на `&__item::after`. |
| Unit Tests | A | 6 тестовых файлов (`29/29` тестов пройдено, 0 предупреждений консоли): `SwatchState.test.ts` (7), `SwatchInclude.test.ts` (2), `Swatch.unit.test.ts` (7), `SwatchDesign.test.ts` (4), `Swatch.test.ts` (7), `Swatch.ssr.test.ts` (2). |
| Project Rules | A | Полное разделение слоёв (`constructor/style.scss` — структура/a11y с документированными структурными исключениями; `d1/properties.json` — только токены и `@@palette`; `styleToken.scss` — чистый сгенерированный вывод без ручных правок вне `// :style [!]`, без неопределённых токенов); все системные метки `// :* [!]` сохранены; ESLint: 0 ошибок и 0 предупреждений. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Помимо исправлений в [Swatch.ts](./code_review_Swatch.md) и [SwatchDesign.tsx](./code_review_SwatchDesign.md), на уровне вспомогательных файлов сущности применены:

1. **`packages/constructor/src/constructors/Swatch/style.scss:155-162`** (`P2`, Accessibility & ARIA — WCAG 2.3.3 `prefers-reduced-motion`)
   - **Причина:** После перехода на zero-shift выделение через псевдоэлемент `&__item::after` в `D1Swatch/properties.json` (`styleToken.scss:65-66`) переходы `border-color, border-width` заданы на `&__item::after`. Поскольку `transition-*` не наследуется псевдоэлементами, правило `@include ui.mediaPrefersReducedMotion` на `&__item` не отключало анимацию рамки выбора на `&::after`.
   - **Дифф:**
```diff
     @include ui.mediaPrefersReducedMotion {
       @include ui.subclass('item') {
-        transition-duration: 0s;
-        transition-property: none;
+        &,
+        &::after {
+          transition-duration: 0s;
+          transition-property: none;
+        }
       }
     }
```
   - **Проверка:** Проверена согласованность с `packages/d1/src/components/Ui/Swatch/styleToken.scss:57-67`.

2. **`packages/constructor/src/constructors/Swatch/style.scss:20-21,128-129`** (`P2`, Project Rules / Layer Separation Documentation)
   - **Причина:** По правилам `constructor-component-styling-separation-and-consistency.md` структурные CSS-литералы, которые внешне выглядят как визуальные (`padding: 5px` на `&__list` для предотвращения обрезки внешнего `:focus-visible` внутри `overflow-x: auto` при `wrap: false`, и геометрия диагональной линии `height: 1.5px; opacity: 0.7` на `&__strike::after`), должны сопровождаться поясняющим комментарием `// Intentional exception:`.
   - **Дифф:** Добавлены поясняющие комментарии `// Intentional exception:` без изменения CSS-правил и без необходимости перегенерации токенов.

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет (`0`).

- **Дополнительные исправления:**
  - В `Swatch.ts` сырой литерал `'aria-label': ariaLabel` заменён на `...AriaStaticInclude.label(ariaLabel)` в соответствии с `packages/constructor/ai-git.md` (п. 1).
  - В `packages/wiki` добавлены `Swatch/{expose,slot}.{en,ru}.mdx` (`select`, `item`) и перегенерирован `D1Swatch.mdx`.
