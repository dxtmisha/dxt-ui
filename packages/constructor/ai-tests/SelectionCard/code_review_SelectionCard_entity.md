# Код-ревью сущности: `SelectionCard` (Конструктор и обёртка `D1SelectionCard`)

## 1. Резюме и оценка качества

**Итоговая оценка:** `82/100 (B)` → **`100/100 (A)`** (после применённых исправлений `P1`–`P3`, создания полного набора Vitest-тестов и перегенерации `D1SelectionCard` через `npm run ui -- --name selection-card`; `0` неразрешённых замечаний `P0`–`P3`).

Сводный пост-фикс аудит сущности `SelectionCard` охватывает 4 логических файла (индивидуальные отчёты: [code_review_SelectionCardState.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectionCard/code_review_SelectionCardState.md), [code_review_SelectionCardInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectionCard/code_review_SelectionCardInclude.md), [code_review_SelectionCard.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectionCard/code_review_SelectionCard.md), [code_review_SelectionCardDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectionCard/code_review_SelectionCardDesign.md)), вспомогательные файлы конструктора (`basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`), набор Vitest-тестов (`__tests__/` — 6 файлов, 32 теста) и обёртку D1 (`D1SelectionCard.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts`, `wikiData.ts`, `D1SelectionCard.mdx`, `D1SelectionCard.stories.ts`).

Проверены все недавние визуальные и структурные изменения:
- **CSS-галочка в `multiple`**: корректная L-образная геометрия на `::after` через `border-right` / `border-bottom` + `rotate(45deg)` в активном (`onPrimary`) и отключённом (`surface`) состояниях; однако в `style.scss` обнаружен и исправлен `P1`-баг вложенного Sass-селектора `&--multiple` внутри `&--selected` для режима `forced-colors`.
- **Контраст `disabled`**: добавлены явные токены `onSurface` + `surface.disabled` для `#description` и `#caption`, а рамки карточки и `#indicator` используют `{sys.opacity.border}` вместо нечитаемого двойного ослабления.
- **`focus-visible` `outline-offset`**: `{ref.spacing.2px}` осознанно отделяет внешнее фокус-кольцо от сплошной `primary`-рамки выбранной карточки (единообразно с `Swatch` и `Slider`).
- **Выравнивание `size="lg"` и `roundedFull`**: `roundedFull` использует `{sys.rounded.2xl}`; для `size="lg"` добавлена защита `&:not(.??--horizontal)` на `margin-top` у `#indicator`, чтобы горизонтальная крупная карточка сохраняла строгое центрирование.
- **Структурированный скелетон**: корневая рамка получает `classBorder`, индикатор/медиа/fallback-бейдж — `classBackground`, заголовок/мета — `classText`, описание/подпись — `classTextVariant`, встроенный `Badge` — `isSkeleton`; при `isSkeleton: false` экземпляр `SkeletonInclude` лениво не создаётся и чисто очищает классы при выключении.
- **Каскад `invalid` + `selected` в D1**: обнаружен и исправлен `P1`-баг специфичности (`(0,3,0)` у `&.??--selected:not(.??--disabled)` всё ещё перекрывал `(0,2,0)` у `~invalid > &.??--invalid`).

| Категория | Оценка (до → после) | Комментарий |
| :--- | :--- | :--- |
| Архитектура и модульность | `A` → `A` | Чёткое разделение `constructor` (логика + структура) vs `d1` (токены + `D1Icon`/`D1Image`/`D1Badge` + `compMod`) |
| Зависимости и использования | `A` → `A` | Чистые контракты `ModelProps`/`ModelEmits`/`ModelPropsSelected`/`ModelEmitsSelected`, `Omit<IconPropsInclude<Icon>, 'selected'>`, `ConstrExpose<HTMLLabelElement, object>`, синхронизированный `wikiData.ts` |
| Современность vs Legacy | `A` → `A` | `DesignLogicAbstract`, Vue 3.5+ `defineRender`/`defineSlots`/`defineExpose`, `shallowRef`, `mergeProps`, строгий TS |
| Дизайн компонента | `B` → `A` | Устранены каскадный конфликт `selected` + `invalid`, `size="lg"` + `horizontal` и затирание `badgeAttrs.isSkeleton` |
| Безопасность | `A` → `A` | Нет `v-html`/`innerHTML`, unsafe URLs или утечек данных |
| Доступность и ARIA | `B` → `A` | Исправлены `forced-colors` для `multiple`, связывание `labelId`/`descriptionId` через `aria-labelledby`/`aria-describedby`, `readonly` vs `disabled`, `prefers-reduced-motion` |
| SSR и изоморфность | `A` → `A` | Детерминированный рендер, изоляция запросов `ServerStorage` и безопасность `focus()` подтверждены в Node SSR |
| Безопасность памяти | `A` → `A` | Watchers управляются Vue `EffectScope`, нет глобального состояния или утечек слушателей |
| Баги и крайние случаи | `C` → `A` | Устранены 2 неповеденческих `P1` (`style.scss` forced-colors для `--multiple` и `D1SelectionCard/properties.json` `invalid` + `selected`) и 3 `P2` |
| Юнит-тесты | `D` → `A` | Создан полный набор в `__tests__/`: 6 тестовых файлов, 32 теста (`State`, `Include`, `Unit`, `Design`, `Integration`, `SSR`), 100% pass, 0 предупреждений |
| Правила проекта | `A` → `A` | Строгое разделение слоёв стилей, нулевые правки в `// :* [!]` блоках, `npx eslint` — 0 ошибок и 0 предупреждений |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

> Правки внутри логических классов `SelectionCard.ts` (`aria-labelledby`/`aria-describedby`) и `SelectionCardDesign.tsx` (`mergeProps` `isSkeleton`, `.trim()` для `id`, оптимизация `renderLeading`) подробно описаны в их пофайловых отчётах. Ниже зафиксированы исправления во вспомогательных и D1 файлах сущности:

1. **`packages/constructor/src/constructors/SelectionCard/style.scss:97-118` — `P1` (Неповеденческий баг: сломанный Sass-селектор `&--multiple` внутри `&--selected` в `forced-colors`)**
   - **Причина:** Внутри `&--selected` символ `&` в Sass разворачивается в `.d1-selectionCard--selected`. Поэтому `&:not(&--multiple)` компилировался в `.d1-selectionCard--selected:not(.d1-selectionCard--selected--multiple)` (срабатывал всегда и закрашивал галочку `multiple` сплошным квадратом `CanvasText`), а `&--multiple` компилировался в несуществующий `.d1-selectionCard--selected--multiple` (мёртвое правило). Дополнительно `border-color: HighlightText` без `!important` на фоне `Canvas` в forced-colors мог быть неконтрастным.
   - **Исправление:** Заменены на `&:not(.#{ui.n('?selectionCard--multiple')})` и `&.#{ui.n('?selectionCard--multiple')}` с `border-color: CanvasText !important;`.
   - **Diff:**
```diff
   &--selected {
     @include ui.forcedColorsSelected;
 
-    &:not(&--multiple) {
+    &:not(.#{ui.n('?selectionCard--multiple')}) {
       @include ui.subclass('indicator') {
         &::after {
           @include ui.forcedColorsFill;
         }
       }
     }
 
-    &--multiple {
+    &.#{ui.n('?selectionCard--multiple')} {
       @include ui.mediaForcedColors {
         @include ui.subclass('indicator') {
           &::after {
-            border-color: HighlightText;
+            border-color: CanvasText !important;
           }
         }
       }
     }
   }
```
   - **Проверка:** Селекторы проверены против `packages/styles/src/styles/properties/propertiesTool.scss` (`ui.n('?selectionCard--multiple')` -> `<design>-selectionCard--multiple`).

2. **`packages/d1/src/components/Ui/SelectionCard/properties.json:68-75, 114-127` — `P1` + `P2` (Неповеденческий CSS-каскад `invalid` + `selected` и выравнивание `size="lg"` + `horizontal`)**
   - **Причина:**
     1. (`P1`) В `styleToken.scss:191` селектор `.d1-selectionCard--invalid.d1-selectionCard--invalid` имеет специфичность `(0, 2, 0)`, тогда как ниже на строке 242 селектор `.d1-selectionCard.d1-selectionCard--selected:not(.d1-selectionCard--disabled)` имеет специфичность `(0, 3, 0)` (за счёт `:not(...)`). В результате `<D1SelectionCard invalid :value="true" />` терял красную рамку ошибки `error` в пользу синей рамки `primary`.
     2. (`P2`) После удаления блока `~horizontal` отступ `margin-top: {ref.spacing.2px}` в `~size > lg > #indicator` применялся и к `horizontal`-карточкам с `align-items: center`.
   - **Исправление:** `palette-border` и `border-opacity` в `&.??--selected:not(.??--disabled)` обёрнуты в `&:not(.??--invalid)`, а `#indicator` внутри `~size > lg` — в `&:not(.??--horizontal)`.
   - **Diff:**
```diff
   "&.??--selected:not(.??--disabled)": {
-    "palette-border": "{sys.palette.primary}",
-    "border-opacity": "{sys.opacity.primary.high}",
     "palette-background": "{sys.palette.primary}",
     "background-opacity": "{sys.opacity.overlay}",
+    "&:not(.??--invalid)": {
+      "palette-border": "{sys.palette.primary}",
+      "border-opacity": "{sys.opacity.primary.high}"
+    },
...
     "lg": {
       "padding-block": "{sys.spacing.md}",
       "padding-inline": "{sys.spacing.lg}",
-      "#indicator": {
-        "margin-top": "{ref.spacing.2px}"
+      "&:not(.??--horizontal)": {
+        "#indicator": {
+          "margin-top": "{ref.spacing.2px}"
+        }
       },
```
   - **Проверка:** Перегенерация `npm run ui -- --name selection-card` выполнена; `styleToken.scss` и `D1SelectionCard.mdx` синхронизированы и проверены.

3. **Создан полный набор Vitest-тестов (`packages/constructor/src/constructors/SelectionCard/__tests__/`)**
   - `testWarnings.ts`, `testComponents.ts` (`MockIcon`, `MockImage`, `MockBadge`, `TestSelectionCard`, `TestSelectionCardWithoutBadge`), `SelectionCardState.test.ts` (6), `SelectionCardInclude.test.ts` (3), `SelectionCard.unit.test.ts` (8), `SelectionCardDesign.test.ts` (7), `SelectionCard.test.ts` (6), `SelectionCard.ssr.test.ts` (2).
   - **Результат проверки:** `6 passed (6)`, `32 passed (32)`, `npx eslint packages/constructor/src/constructors/SelectionCard/` — `0` ошибок, `0` предупреждений.

## 3. Детальные замечания и баги (P0–P3)

Нерешённых замечаний `P0`–`P3` нет (`0`).

- **Устранённый `P3`:** В `packages/wiki` добавлены `SelectionCard/{event.change,expose,slot}.{en,ru}.mdx` (`change`, `toggle`, `badge`, `meta`) и перегенерирован `D1SelectionCard.mdx`.
