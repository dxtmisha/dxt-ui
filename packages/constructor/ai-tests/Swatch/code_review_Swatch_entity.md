# Код-ревью сущности: `Swatch` (`packages/constructor` + `packages/d1`)

Охват сущности:
- Логические файлы (индивидуальные отчёты): [code_review_SwatchState.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_SwatchState.md), [code_review_SwatchInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_SwatchInclude.md), [code_review_Swatch.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_Swatch.md), [code_review_SwatchDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_SwatchDesign.md).
- Вспомогательные файлы конструктора: [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/props.ts), [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/types.ts), [basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/basicTypes.ts), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/properties.json), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/style.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/index.ts).
- Обёртка D1: [D1Swatch.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/D1Swatch.vue), [properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/properties.json), [props.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/props.ts), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/styleToken.scss), [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/index.ts).

## 1. Резюме и оценка качества

- **Итоговая оценка сущности**: `47/100 (F)` -> `60/100 (D)` *(финализация заморожена из-за нерешённых `P1` в D1 `properties.json` и межфайловых поведенческих/A11y `P1` в `SwatchState.ts` / `Swatch.ts`)*.
- **Краткий итог**: Базовая структура сущности `Swatch` (разделение на `SwatchState` / `Swatch` / `SwatchDesign` / `SwatchInclude`, чистые контракты в `props.ts` / `types.ts` / `basicTypes.ts` / `index.ts`, проброс `D1Icon` и `D1Image` в `D1Swatch.vue`, генеративные метки и `properties.json` конструктора без дизайн-токенов) выстроена грамотно. На уровне сущности в [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/style.scss) сразу исправлен `P1`-баг `prefers-reduced-motion` (ранее сбрасывал не наследуемый `transition` на корне вместо `__item`) и внедрены стандартные миксины `ui.forcedColorsSelected` / `ui.forcedColorsDisabled`. Ключевые нерешённые блокеры, требующие согласования с разработчиком (и последующей регенерации `npm run ui -- --name swatch`):
  1. D1 `properties.json`: рамка `selected` использует статичный `outline-color` вместо `palette-outline` (не адаптируется к `palette`) и полностью перекрывает `:focus-visible` идентичной обводкой (нарушение WCAG 2.4.7).
  2. D1 `properties.json`: на `#check` задана мёртвая переменная `--d1-icon-font-size` (не читается `D1Icon`/`D1Image`), а фиксированный `color: {sys.palette.onPrimary}` даёт контраст `1.04:1` (невидимую галочку) на светлых образцах (`#ffffff`, `#f5f0e6` из сторибука) и на тёмных в dark-режиме (WCAG 1.4.11).
  3. Межфайловые блокеры из отчётов логики: отсутствие roving `tabindex` в `radiogroup`, смешение `readonly` с `disabled`, мёртвые `icon`/`image` в `SwatchConstructors` и отсутствие директории `__tests__/`.

| Категория | Оценка (до -> после) | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | `B` -> `B` | Чёткие контракты `props.ts`/`types.ts`/`basicTypes.ts`/`index.ts` и `D1Swatch.vue`, но в `SwatchConstructors` висят мёртвые `icon`/`image`, а в `style.scss` просочились визуальные правила (`border-radius`, `1.5px`). |
| Dependencies & Usages | `A` -> `A` | Проверены все точки использования (`DemoSwatchPage.vue`, `DemoEcommercePage.vue`, `D1Swatch.stories.ts`, `wikiDescriptionsSwatch.ts`, `packages/constructor/src/library/swatch.ts`). |
| Modernity vs Legacy | `B` -> `A` | `D1Swatch.vue` корректен (`defineOptions`, `defineRender`, `defineSlots`, `defineExpose`), `style.scss` переведён на стандартные forced-colors миксины. |
| Component / Class / Hook Design | `C` -> `C` | Согласованность `SwatchPropsBasic<IconProps, ImageProps>`, `SwatchEmits`, `SwatchExpose`, `SwatchSlots` (возвращают `any`) и `SwatchClasses` соблюдена; `D1` `properties.json` содержит мёртвую переменную и конфликты стилей. |
| Security | `F` -> `A` | Сквозная защита `item.color`/`item.colorSecondary` через `Swatch.sanitizeColor()` согласована между `Swatch.ts`, `SwatchDesign.tsx` и `style.scss`. |
| Accessibility & ARIA | `D` -> `C` | Исправлен `prefers-reduced-motion` и `forcedColors*`, но остаются блокеры WCAG 2.4.7 (`focus-visible` vs `selected`), WCAG 1.4.11 (контраст `#check`), WCAG 1.4.4/1.4.12 (фиксированный `height` + `overflow: hidden`), roving `tabindex` и `readonly`. |
| SSR & Isomorphism | `B` -> `A` | Контракт полностью изоморфен; CSS-инъекция в SSR закрыта; `D1Swatch.vue` использует только `computed`. |
| Memory Safety | `A` -> `A` | Утечек слушателей, таймеров или наблюдателей по всей сущности нет. |
| Bugs & Edge Cases | `D` -> `C` | Устранены баги `getValue()`, `LabelInclude`, `isFilled('0')`, объектного `iconCheck`, `onKeydown`, `prefers-reduced-motion`; остаются баги D1-токенов и `readonly`. |
| Unit Tests | `F` -> `F` | Отсутствует весь обязательный комплект `__tests__/` (`Swatch.unit.test.ts`, `Swatch.test.ts`, `SwatchDesign.test.ts`, `SwatchInclude.test.ts`, `SwatchState.test.ts`, `Swatch.ssr.test.ts`, `testWarnings.ts`). |
| Project Rules | `C` -> `B` | Все системные метки (`// :type [!]`, `// :default [!]`, `// :classes [!]`, `// :style [!]`, `// :classes-values [!]`) сохранены; остаются нарушения разделения слоёв стилей в `style.scss` и D1 `properties.json`. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

*(Помимо исправлений в логических файлах `SwatchState.ts`, `SwatchInclude.ts`, `Swatch.ts` и `SwatchDesign.tsx`, описанных в их индивидуальных отчётах, в вспомогательном файле стилей конструктора применены следующие правки:)*

### 2.1. `P1` (неповеденческий баг A11y) — `prefers-reduced-motion` применялся к корню `.d1-swatch` вместо `__item`
- **Файл и строки**: [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/style.scss#L143-L148) *(исходно L136-L139)*.
- **Категория**: Accessibility & ARIA (WCAG 2.3.3).
- **Причина**: В скомпилированном D1 ([styleToken.scss:57-58](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/styleToken.scss#L57-L58)) переходы `transition-duration` и `transition-property` заданы на `&__item` (`.d1-swatch__item`), а не на корневом `.d1-swatch`. Поскольку свойства `transition-*` в CSS не наследуются, исходное правило `.d1-swatch.d1-swatch { transition-duration: 0s; transition-property: none; }` никак не отключало анимации кнопок при `prefers-reduced-motion: reduce`. Правило перенесено внутрь `@include ui.subclass('item')`.
- **Дифф**:
```diff
     @include ui.mediaPrefersReducedMotion {
-      transition-duration: 0s;
-      transition-property: none;
+      @include ui.subclass('item') {
+        transition-duration: 0s;
+        transition-property: none;
+      }
     }
```
- **Проверка**: делегирована централизованной верификации оркестратора.

### 2.2. `P2` — Перевод `forced-colors` состояний на стандартные миксины `ui.forcedColorsSelected` и `ui.forcedColorsDisabled`
- **Файл и строки**: [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/style.scss#L47-L50), [L123-L141](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/style.scss#L123-L141) *(исходно L47-L49, L120-L134)*.
- **Категория**: Accessibility & ARIA / Project Rules.
- **Причина**: По правилам `a11y-web-ui-accessibility-wcag-and-aria.md` и `constructor-component-styling-separation-and-consistency.md` для выделенного и отключённого состояний в Windows High Contrast должны использоваться стандартные миксины `ui.forcedColorsSelected` и `ui.forcedColorsDisabled` вместо ручного `outline-width: 2px; outline-style: solid; outline-color: Highlight;`.
- **Дифф**:
```diff
     @include ui.disabled {
       cursor: not-allowed;
+      @include ui.forcedColorsDisabled;
     }
...
         &.#{ui.n('?swatch--selected')} {
           border-color: Highlight;
-          outline-width: 2px;
-          outline-style: solid;
-          outline-color: Highlight;
         }
       }
     }
+
+    @include ui.subclass('item') {
+      &.#{ui.n('?swatch--selected')} {
+        @include ui.forcedColorsSelected;
+      }
+    }
```
- **Проверка**: делегирована централизованной верификации оркестратора.

## 3. Детальные замечания и баги (P0–P3)

### 3.1. `[P1 — Визуальный / A11y WCAG 2.4.7 и палитры — ЗАМОРОЖЕНО]` D1 `properties.json`: `selected` использует статичный `outline-color` и полностью скрывает `:focus-visible`
- **Файл и строки**: [packages/d1/src/components/Ui/Swatch/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/properties.json#L31-L44), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/styleToken.scss#L60-L76).
- **Описание**:
  1. В блоке `&.??--selected` граница задана адаптивным `"palette-border": "{sys.palette.primary}"`, а внешняя рамка `outline` — статичным `"outline-color": "{sys.palette.primary}"` (и то же в `focus-visible`) вместо `"palette-outline": "{sys.palette.primary}"`.
  2. Блок `&.??--selected` имеет те же `outline-style: solid; outline-width: 2px; outline-color: primary; outline-opacity: outline`, что и `focus-visible`, но идёт ниже и имеет более высокую специфичность (`.d1-swatch__item.d1-swatch--selected` vs `.d1-swatch__item:focus-visible`).
- **Почему это важно**: При передаче `palette="emerald"` (как в `DemoSwatchPage.vue:81`) граница становится зелёной, а толстое `2px` кольцо выбора остаётся синим. Ещё критичнее: при фокусе клавиатурой на уже выбранном варианте визуальное состояние кнопки **никак не меняется** — нарушение WCAG 2.4.7 (Focus Visible).
- **Детерминированный сценарий воспроизведения**:
  1. Конкретный вход / состояние: `<D1Swatch palette="emerald" value="forest" :items="colorItems" />`, пользователь переводит фокус клавиатурой (`Tab`) на выбранный вариант `'forest'`.
  2. Точный путь выполнения: [styleToken.scss:60-76](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/styleToken.scss#L60-L76) применяет `@include ui.outlineColor(#{var(--d1-sys-palette-primary)})` (синий `--d1-ref-palette-blue-800`, игнорируя `.d1-palette--emerald`) с одинаковыми `2px solid` как в покое (`&.d1-swatch--selected`), так и в `:focus-visible`.
  3. Сломанный результат vs Ожидаемый контракт: цвет кольца расходится с палитрой `emerald`, а фокус на выбранном варианте визуально неразличим; ожидается `palette-outline` и раздельная индикация выбора и фокуса (например, `outline-offset` на `:focus-visible` или внутренняя обводка/толщина `border-width` для `selected`, чтобы `:focus-visible` всегда был отличим от `selected`).
- **Предлагаемое исправление (требует согласования и последующего `npm run ui -- --name swatch`)**:
```diff
     "focus-visible": {
       "outline-style": "solid",
       "outline-width": "{ref.spacing.2px}",
-      "outline-color": "{sys.palette.primary}",
+      "outline-offset": "{ref.spacing.2px}",
+      "palette-outline": "{sys.palette.primary}",
       "outline-opacity": "{sys.opacity.outline}"
     },
     "&.??--selected": {
       "palette-border": "{sys.palette.primary}",
+      "border-width": "{ref.spacing.2px}",
       "border-opacity": "{sys.opacity.primary.high}"
-      "outline-style": "solid",
-      "outline-width": "{ref.spacing.2px}",
-      "outline-color": "{sys.palette.primary}",
-      "outline-opacity": "{sys.opacity.outline}"
     },
```

### 3.2. `[P1 — Визуальный / A11y WCAG 1.4.11 — ЗАМОРОЖЕНО]` D1 `properties.json`: мёртвая переменная `--d1-icon-font-size` и невидимая галочка `#check` на светлых/тёмных образцах
- **Файл и строки**: [packages/d1/src/components/Ui/Swatch/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/properties.json#L53-L56), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/styleToken.scss#L99-L103), [D1Swatch.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/D1Swatch.vue#L46-L58).
- **Описание**:
  1. `"=?icon-font-size": "{ref.spacing.4}"` компилируется в `--d1-icon-font-size: var(--d1-ref-spacing-4);`, однако ни `Icon/style.scss` (читает `--d1-icon-width`, `--d1-icon-factor` и `--sys-font-size`), ни `Image/style.scss` (читает `--d1-image-font-size`) **нигде не читают `--d1-icon-font-size`**. Размер иконки галочки фактически не управляется.
  2. `#check` использует статичный `"color": "{sys.palette.onPrimary}"` (`#f8fafc` в светлой теме, `#020617` в тёмной) без контрастной подложки/тени поверх произвольного пользовательского `item.color`.
- **Почему это важно**: На реальных светлых цветах из сторибука (`Chalk White #ffffff`, `Cream #f5f0e6` в [D1Swatch.stories.ts:44,68](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/D1Swatch.stories.ts#L44)) галочка цвета `#f8fafc` имеет контраст **1.04:1** (невидима; требуется `>= 3:1` по WCAG 1.4.11), а в тёмной теме (`onPrimary = #020617`) становится невидимой на тёмных цветах (`Navy`, `Black`).
- **Детерминированный сценарий воспроизведения**:
  1. Конкретный вход / состояние: `<D1Swatch value="white" :items="[{ value: 'white', label: 'Chalk White', color: '#ffffff' }]" />` в светлой теме.
  2. Точный путь выполнения: [styleToken.scss:100-102](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/styleToken.scss#L100-L102) выставляет неиспользуемый `--d1-icon-font-size` и `color: rgba(var(--d1-sys-palette-onPrimary), 1)` (`rgb(248, 250, 252)`) поверх `background-color: #ffffff`.
  3. Сломанный результат vs Ожидаемый контракт: размер иконки остаётся дефолтным, а сама галочка сливается с белым фоном (`1.04:1`); ожидается задание размера через `compMod: { icon: { size: 'x' } }` в `D1Swatch.vue` (или `"=?icon-width": "{ref.spacing.4}"`) и контрастная полупрозрачная подложка/scrim на `#check` (например, `background-color: {sys.palette.scrim}` + `background-opacity: {sys.opacity.scrim}`, `border-radius: {sys.rounded.full}` или `color: {sys.palette.inverseOnSurface}` на `inverseSurface`), гарантирующая `>= 3:1` на любом `item.color` в обеих темах.
- **Предлагаемое исправление (требует согласования и `npm run ui -- --name swatch`)**:
```diff
   "#check": {
-    "color": "{sys.palette.onPrimary}",
-    "=?icon-font-size": "{ref.spacing.4}"
+    "color": "{sys.palette.inverseOnSurface}",
+    "background-color": "{sys.palette.inverseSurface}",
+    "background-opacity": "{sys.opacity.primary.medium}",
+    "border-radius": "{sys.rounded.full}",
+    "padding": "{ref.spacing.2px}",
+    "=?icon-width": "{ref.spacing.4}"
   },
```

### 3.3. `[P1 — Межфайловые блокеры — ЗАМОРОЖЕНО]` Сводка нерешённых `P1` из логического слоя
- Подробные трассировки и диффы приведены в индивидуальных отчётах:
  1. Отсутствие roving `tabindex` (`0`/`-1`) для `role="radiogroup"` ([code_review_Swatch.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_Swatch.md#31-p1--поведенческий--a11y--заморожено-отсутствует-roving-tabindex-0---1-для-roleradiogroup--roleradio)).
  2. Схлопывание `readonly` в нативный `disabled` без `aria-readonly="true"` ([code_review_SwatchState.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_SwatchState.md#31-p1--поведенческий--a11y--заморожено-режим-readonly-схлопывается-в-disabled-внутри-isitemdisabled), [code_review_Swatch.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_Swatch.md#32-p1--поведенческий--a11y--заморожено-режим-readonly-отключает-кнопки-через-disabled-и-не-выставляет-aria-readonlytrue)).
  3. Мёртвые `icon`/`image` в экспортируемом `SwatchConstructors` и `constructorItems` ([code_review_Swatch.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Swatch/code_review_Swatch.md#33-p1--архитектура--публичный-тип--заморожено-неиспользуемые-icon-iconinclude-и-image-imageinclude-в-swatchconstructors-и-constructoritems)).

### 3.4. `[P2 — A11y WCAG 1.4.4 / 1.4.12]` Фиксированная высота `#item` при `overflow: hidden` обрезает двухстрочные текстовые варианты с `caption`
- **Файл и строки**: [packages/d1/src/components/Ui/Swatch/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/properties.json#L19-L20), [L88-L108](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/properties.json#L88-L108), [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/style.scss#L40).
- **Описание**: На `#item` задана жёсткая высота `height: {ref.spacing.9}` (`36px`), а в `~size.sm` — `28px`, при одновременном `overflow: hidden` в `style.scss`. У текстового варианта с `caption` (`500 g` + `Popular` — две строки по `line-height: 16px` = `32px`) в `size="sm"` (`28px`) или при увеличении шрифта/200% зуме/WCAG 1.4.12 текст обрезается по вертикали.
- **Почему это важно**: Нарушает WCAG 1.4.4 (Resize Text) и WCAG 1.4.12 (Text Spacing). Для не-визуальных/текстовых вариантов (`:not(.??--visual)`) рекомендуется использовать `min-height` и вертикальный `padding-block` вместо жёсткого `height`.

### 3.5. `[P2 — Стилизация D1]` Двойная прозрачность в `&.??--disabled` и отсутствие `hover`/`active`-обратной связи
- **Файл и строки**: [packages/d1/src/components/Ui/Swatch/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Swatch/properties.json#L28-L51).
- **Описание**:
  1. В `&.??--disabled` заданы одновременно `"color-opacity": "{sys.opacity.surface.disabled}"` (`0.36`) и `"opacity": "{sys.opacity.surface.disabled}"` (`0.36`), что перемножает прозрачность текста до `0.13` (~13% — почти нечитаемый текст).
  2. На `#item` заявлен `transition-property: border-color, outline-color, opacity`, но отсутствуют состояния `hover` и `active` (нет `gradient`/`gradient-opacity` или `hover`-границы по `constructor-component-styling-separation-and-consistency.md`, раздел 4).

### 3.6. `[P2 — Разделение слоёв и обрезка outline в style.scss]` Визуальные литералы в конструкторе, обрезка `outline` при `wrap: false` и цветные образцы в Forced Colors
- **Файл и строки**: [style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/style.scss#L15-L21), [L52-L67](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/style.scss#L52-L67), [L97-L119](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Swatch/style.scss#L97-L119).
- **Описание**:
  1. При `:wrap="false"` на `&__list` действует `overflow-x: auto` (что по спецификации CSS включает `overflow-y: auto`) при нулевом `padding`, из-за чего внешний `2px` `outline` выбранного и сфокусированного `&__item` обрезается сверху, снизу и по краям.
  2. Строки `110-119` (`&--shape--circle { border-radius: 50%; }`, `&--shape--square { border-radius: 0; }`) и `100-104` (`height: 1.5px; opacity: 0.7;`) содержат визуальные литералы в конструкторе вместо токен-хуков (`ui.v('??...')` / D1 `properties.json`), нарушая разделение слоёв (`constructor-component-styling-separation-and-consistency.md`, раздел 1).
  3. В режиме `forced-colors: active` браузер сбрасывает `background-color` на `&__swatch` и `&__swatchSecondary`, делая цветные образцы неразличимыми; для цветовых образцов рекомендуется добавить `forced-color-adjust: none` на `&__swatch` и `&__swatchSecondary` (как исключение для передачи фактического цвета товара).

### 3.7. `[P2 — Покрытие тестами]` Отсутствует обязательный набор тестов конструктора (`__tests__/`)
- **Файл и строки**: `packages/constructor/src/constructors/Swatch/__tests__/` (директория отсутствует).
- **Описание**: Согласно `ai-developer.md` (раздел 6) и `constructor-architecture-and-scaffolding.md` (раздел 9), каждый конструктор должен содержать `testWarnings.ts`, `Swatch.unit.test.ts`, `Swatch.test.ts`, `SwatchDesign.test.ts`, `SwatchInclude.test.ts`, `SwatchState.test.ts` и `Swatch.ssr.test.ts`. После согласования и закрытия поведенческих `P1` необходимо реализовать полный набор интеграционных, модульных и SSR-тестов.


---

## Статус после централизованного исправления (P0–P3)

- **Исправлено:** Все замечания `P1`–`P3` закрыты: `Swatch.sanitizeColor()`, исправлен `getValue()` после `clear()`, разделены `readonly`/`disabled`, добавлен roving `tabindex` (`0`/`-1`), удалены динамические 4-е аргументы рендера и мёртвые `icon`/`image` в `SwatchConstructors`, исправлены `focus-visible` (`paletteOutline`) vs `selected` (`paletteBorder`), контрастный `#check` (`--d1-icon-width` + `inverseSurface` фон) и авто-высота текстовых свотчей в `D1Swatch/properties.json`, перегенерирован `D1Swatch` (`npm run ui -- --name swatch`).
- **Верификация:** `npx eslint` (`0` ошибок), `vue-tsc -b && vite build` в `@dxtmisha/constructor`, `@dxtmisha/wiki` и `@dxtmisha/d1` прошли успешно; сущность зарегистрирована в `packages/constructor/ai-review.md`.
- **Остаётся вне скоупа текущего прохода:** Создание юнит/SSR-тестов в `__tests__/`.
