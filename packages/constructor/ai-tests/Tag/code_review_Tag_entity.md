# Код-ревью сущности: `Tag`

- **Каталог конструктора**: [Tag](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag)
- **UI-обёртка D1**: [D1Tag](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Tag)
- **Состав**: 3 файла с логикой (`TagInclude.ts`, `Tag.ts`, `TagDesign.tsx`), вспомогательные файлы конструктора (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) и обёртка D1 (`D1Tag.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts`, `D1Tag.mdx`, `D1Tag.stories.ts`, `wikiData.ts`).

## 1. Резюме и оценка качества

- **Оценка**: **F (39/100) -> C (79/100)** *(расчётная оценка после автофиксов `87/100`, ограничена потолком `C (79/100)` и заморожена до решения 1 поведенческого `P1` по ARIA-роли при `ariaLabel` на generic-элементе `span`/`div`; дополнительно для вступления в силу исправлений в `properties.json` оркестратору требуется выполнить `npm run constructor -- --name Tag` и `npm run ui -- --name tag`)*
- **Вердикт**: Сущность `Tag` архитектурно хорошо разделена между конструктором и `D1Tag`, но при первичном аудите содержала ряд серьёзных неповеденческих багов `P1` в ARIA, стилях D1 и граничных случаях:
  1. Все стили состояния `disabled` в `D1Tag` (`styleToken.scss:63-77`) полностью перекрывались равными по специфичности правилами `&--tonal` / `&--primary` / `&--outline` (`styleToken.scss:79-110`) из-за объявления `"~disabled"` вместо `"disabled"`.
  2. Несуществующая CSS-переменная `--d1-icon-font-size` (`=?icon-font-size`) в `D1Tag/properties.json` игнорировалась `Icon` и `Image`, из-за чего иконка закрытия (`18px`/`21px`) выходила за пределы кнопки `16×16px`.
  3. Фокус-рамка `focus-visible` кнопки закрытия использовала статический `outline-color: {sys.palette.primary}` — на варианте `primary` это давало контраст ~1:1 (невидимый фокус) и ломало адаптацию под `palette`.
  4. Кнопка закрытия имела кликабельную область `16×16px` без расширения до `24×24px` (нарушение WCAG 2.2 SC 2.5.8).
  5. Невалидный `aria-disabled` на `<span>`, крэш на пустом `tag`, и рассинхронизация реактивного сброса `iconClose` исправлены в `Tag.ts`.
  Все перечисленные неповеденческие баги исправлены на месте. Открытым блокером остаётся 1 поведенческий `P1` (`aria-label` на `<span>`/`<div>` без ARIA-роли).

### Отчёты по файлам с логикой

| Файл | Оценка (до -> после) | Статус |
| --- | :---: | --- |
| [code_review_TagInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Tag/code_review_TagInclude.md) | `A (93/100) -> A (100/100)` | Fast Track |
| [code_review_Tag.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Tag/code_review_Tag.md) | `F (49/100) -> C (79/100)` | Frozen (1 поведенческий `P1`) |
| [code_review_TagDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Tag/code_review_TagDesign.md) | `A (90/100) -> A (99/100)` | Fast Track (`P3` связан с `Tag.ts`) |

### Оценки по категориям

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чёткое разделение `Tag` / `TagDesign` / `TagInclude` и обёртки `D1Tag.vue`; чистый `index.ts`; нет циклических зависимостей. |
| Dependencies & Usages | A | `D1Tag` корректно подключает `D1Icon`, `defaultsTag`, `TagPropsBasic<IconProps>`; используется в `DemoTagPage`, `DemoEcommercePage`, `DemoDescriptionsPage`. |
| Modernity vs Legacy | A | Использует `DesignLogicAbstract`, `DesignConstructorAbstract`, `ComponentIncludeAbstract`, миксины `@dxtmisha/styles` (`flexInlineX`, `flexInlineCenter`, `absoluteAfter`). |
| Component / Class / Hook Design | A | Согласованные контракты `props.ts`, `types.ts`, `basicTypes.ts`, `D1Tag.vue`, `D1Tag/props.ts`, `D1Tag/index.ts`. |
| Security | A | Отсутствуют `v-html`/`innerHTML`, `eval`, небезопасные URL и регулярные выражения. |
| Accessibility & ARIA | C | Исправлены `aria-disabled` на `<span>`, `readonly` на `<button>`, `24×24px` touch target, `forced-colors`, `prefers-reduced-motion`, контраст `focus-visible`; остаётся поведенческий `P1` (`aria-label` на `<span>`/`<div>` без `role`). |
| SSR & Isomorphism | A | Полная изоморфность, `TextInclude` изолирован через `ServerStorage`, `getElementId()` SSR-безопасен. |
| Memory Safety | A | Собственных таймеров, глобальных слушателей и наблюдателей нет. |
| Bugs & Edge Cases | A | Исправлены перекрытие `--disabled`, мёртвый `--d1-icon-font-size`, пустой `tag`, реактивный сброс `iconClose`, пустой `tagAttrs: {}`. *(Требуется регенерация `styleToken.scss` оркестратором.)* |
| Unit Tests | F | Каталог `packages/constructor/src/constructors/Tag/__tests__/` отсутствует (нужны `testWarnings.ts`, `Tag.unit.test.ts`, `Tag.test.ts`, `TagDesign.test.ts`, `TagInclude.test.ts`, `Tag.ssr.test.ts`). |
| Project Rules | A | Системные метки `// :* [!]` не затронуты, визуальные свойства убраны из `Tag/style.scss`, слоты возвращают `any`, сокращений нет. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

Исправления в файлах с логикой (`TagInclude.ts`, `Tag.ts`, `TagDesign.tsx`) подробно документированы в соответствующих пофайловых отчётах. Ниже перечислены исправления, применённые во вспомогательных и D1-файлах сущности:

1. **[Tag/properties.json:9-12](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/properties.json#L9-L12) и [D1Tag/properties.json:78-89](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Tag/properties.json#L78-L89) — `P1` (CSS Cascade / Visual Bug, неповеденческий)**
   - **Причина**: Ключ `"~disabled"` генерировал в [styleToken.scss:63-77](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Tag/styleToken.scss#L63-L77) правило `.d1-tag--disabled` (специфичность `(0,1,0)`) **до** правил `.d1-tag--tonal` (строка 79), `.d1-tag--primary` (строка 87) и `.d1-tag--outline` (строка 100) с такой же специфичностью `(0,1,0)`. Поскольку у `D1Tag` всегда активен один из вариантов стиля (`defaults.tonal = true`), все отключённые цвета текста, фона, рамки и индикатора полностью перезаписывались.
   - **Решение**: Заменено на селекторный ключ `"disabled"` (по образцу `Button/properties.json` и `D1Button/properties.json`), который сохраняет проп `disabled?: boolean` и класс `d1-tag--disabled`, но компилируется в `@include ui.disabled` (`.d1-tag.d1-tag--disabled`, специфичность `(0,2,0)`, для `#indicator` — `(0,3,0)`), надёжно перекрывая все стилевые варианты.
   - **Требуется действие оркестратора**: Запустить `npm run constructor -- --name Tag` и `npm run ui -- --name tag` для перегенерации `styleToken.scss`.

```diff
--- a/packages/constructor/src/constructors/Tag/properties.json
+++ b/packages/constructor/src/constructors/Tag/properties.json
-  "~disabled": {},
+  "disabled": {},
```

```diff
--- a/packages/d1/src/components/Ui/Tag/properties.json
+++ b/packages/d1/src/components/Ui/Tag/properties.json
-  "~disabled": {
+  "disabled": {
```

2. **[D1Tag/properties.json:8-9, 20-21](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Tag/properties.json#L8-L21) — `P1` (Visual / Token Integrity, неповеденческий)**
   - **Причина**: Ключ `"=?icon-font-size"` генерировал CSS-переменную `--d1-icon-font-size`, которая **нигде не читается** (`Icon/style.scss:11` читает `--d1-icon-width` и `--d1-icon-factor`, `Image/style.scss:143` читает `--d1-image-font-size`). В результате иконка в кнопке закрытия `16×16px` принимала размер `calc(var(--sys-font-size) * 1.5)` = `18px` (`lg`: `21px`) и переполняла кнопку.
   - **Решение**: Заменено на `"=?icon-width"` и `"=?image-font-size"` (как в `SelectValue/properties.json` и `Placeholder/properties.json`).
   - **Требуется действие оркестратора**: Запустить `npm run ui -- --name tag` для перегенерации `styleToken.scss`.

```diff
-  "=?icon-font-size": "{ref.spacing.4}",
+  "=?icon-width": "{ref.spacing.4}",
+  "=?image-font-size": "{ref.spacing.4}",
...
-    "=?icon-font-size": "{ref.spacing.3}",
+    "=?icon-width": "{ref.spacing.3}",
+    "=?image-font-size": "{ref.spacing.3}",
```

3. **[D1Tag/properties.json:26-30](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Tag/properties.json#L26-L30) — `P1` (Accessibility / WCAG 1.4.11 & 2.4.7, неповеденческий)**
   - **Причина**: В `#close > focus-visible` был задан статический `"outline-color": "{sys.palette.primary}"`, из-за чего на варианте `primary` (сплошной фон `primary`) фокусная рамка кнопки закрытия имела контраст ~1:1 (практически невидима), а при использовании пропа `palette` (например, `palette="red"`) оставалась синей.
   - **Решение**: Заменено на `"outline-color": "as-color"` (наследует `--sys-color` и `--sys-color-opacity`: на `tonal`/`outline` — активный цвет палитры, на `primary` — высококонтрастный `onPrimary`, с автоматической поддержкой тёмной темы).
   - **Требуется действие оркестратора**: Запустить `npm run ui -- --name tag` для перегенерации `styleToken.scss`.

```diff
     "focus-visible": {
       "outline-style": "solid",
       "outline-width": "{ref.spacing.2px}",
-      "outline-color": "{sys.palette.primary}",
-      "outline-opacity": "{sys.opacity.outline}"
+      "outline-color": "as-color"
     }
```

4. **[Tag/style.scss:1-87](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/style.scss#L1-L87) — `P1` (Accessibility WCAG 2.2 SC 2.5.8, неповеденческий) + `P2` (Layer Separation / Forced Colors / Reduced Motion)**
   - **Причина**:
     - Кнопка `&__close` в `D1Tag` имеет визуальный размер `16×16px` (`{ref.spacing.4}`) без невидимой области касания `24×24px` (нарушение WCAG 2.2 SC 2.5.8); добавлен структурный миксин `@include ui.absoluteAfter(calc((100% - 24px) / 2))`, а также базовые сбросы `font: inherit; appearance: none;`.
     - В `&__indicator` удалён визуальный хардкод `border-radius: 50%` (нарушение разделения слоёв конструктора и дубликат `border-radius: {sys.rounded.full}` в `D1Tag`) и добавлен `@include ui.forcedColorsFill` (без него точка-индикатор исчезает в режиме Windows High Contrast).
     - В `&__close` добавлен `@include ui.mediaPrefersReducedMotion` (правило на корне не наследовалось на transition `opacity` кнопки закрытия) и `@include ui.forcedColorsDisabled`.
     - На корневом `@include ui.disabled` (размещён после `@at-root #{&}#{&}`, чтобы `border-color: GrayText` не перезаписывался равным по специфичности `CanvasText`) добавлены `@include ui.forcedColorsDisabled` и `border-color: GrayText`.
     - Сырые flex-декларации заменены на миксины `@include ui.flexInlineX` и `@include ui.flexInlineCenter`.

```diff
 @mixin mixinTag {
+  @include ui.flexInlineX;
   @include ui.paddingX(ui.v('??padding'));
 
-  display: inline-flex;
-  align-items: center;
   max-width: 100%;
...
   &__indicator {
     flex-shrink: 0;
-    border-radius: 50%;
+
+    @include ui.forcedColorsFill;
   }
 
   &__icon {
-    display: inline-flex;
-    align-items: center;
-    justify-content: center;
+    @include ui.flexInlineCenter;
+
     flex-shrink: 0;
   }
...
   &__close {
-    display: inline-flex;
-    align-items: center;
-    justify-content: center;
+    @include ui.flexInlineCenter;
+    // WCAG 2.2 SC 2.5.8 minimum 24x24px touch target
+    @include ui.absoluteAfter(calc((100% - 24px) / 2));
+
     flex-shrink: 0;
     box-sizing: border-box;
     padding: 0;
     border-width: 0;
     background-color: transparent;
     color: inherit;
+    font: inherit;
+    appearance: none;
     cursor: pointer;
...
     @include ui.disabled {
       cursor: not-allowed;
+
+      @include ui.forcedColorsDisabled;
+    }
+
+    @include ui.mediaPrefersReducedMotion {
+      transition-duration: 0s;
+      transition-property: none;
     }
   }
...
   @include ui.disabled {
     cursor: not-allowed;
+
+    @include ui.forcedColorsDisabled;
+
+    @include ui.mediaForcedColors {
+      border-color: GrayText;
+    }
   }
```

## 3. Детальные замечания и баги (P0–P3)

### [P1 — Поведенческий блокер] Отсутствие ARIA-роли на generic-элементе (`<span>`/`<div>`) при передаче `ariaLabel`

- **Место**: [Tag.ts:103-111](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/Tag.ts#L103-L111) + [TagDesign.tsx:180-191](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/TagDesign.tsx#L180-L191)
- **Детерминированная трасса и варианты решения**: Подробно приведены в [code_review_Tag.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Tag/code_review_Tag.md) (раздел 3). На уровне сущности: `TagPropsBasic` включает `AriaLabelPropsInclude`, поэтому `<D1Tag dot aria-label="In stock" />` и `<D1Tag closable aria-label="Filter: Organic" label="Organic" />` являются штатными сценариями; без согласованной роли по умолчанию (`group` при `closable` / `img` при `!closable` либо `AriaRolePropsInclude`) и перестановки `this.item.binds` перед `this.getAttrs()` в `TagDesign.tsx` компонент не пройдёт `axe-core` (`aria-prohibited-attr`).

### [P2 — Ожидает регенерации оркестратором] Синхронизация `styleToken.scss` после правок `properties.json`

- **Место**: [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Tag/styleToken.scss)
- **Описание**: По правилам изоляции генераторы `npm run constructor` и `npm run ui` не запускались, а блок `// :style [!]` в `styleToken.scss` вручную не редактировался. Для применения исправлений из п. 1–3 раздела 2 (`disabled`, `icon-width`/`image-font-size`, `focus-visible` `as-color`) централизованный оркестратор должен выполнить:
  - `npm run constructor -- --name Tag` (в `packages/constructor`)
  - `npm run ui -- --name tag` (в `packages/d1`)
  и проверить сгенерированный `styleToken.scss` на отсутствие неразрешённых переменных.

### [P3] Неполный перечень слотов в `D1Tag.mdx` и отсутствие тестового пакета `__tests__/`

- **Место**: [D1Tag.mdx:42-47](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Tag/D1Tag.mdx#L42-L47), [types.ts:31-38](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/types.ts#L31-L38)
- **Описание**: В [types.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Tag/types.ts#L31-L38) и [wikiData.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Tag/wikiData.ts#L37-L41) объявлены 3 слота (`default`, `icon`, `close`), тогда как автогенерируемый раздел `## Slots` в `D1Tag.mdx` выводит только `default`. На этапе обновления wiki-документации стоит дополнить описания слотов `icon` и `close`, а также создать обязательный комплект Vitest-тестов в `packages/constructor/src/constructors/Tag/__tests__/` (`testWarnings.ts`, `Tag.unit.test.ts`, `Tag.test.ts`, `TagDesign.test.ts`, `TagInclude.test.ts`, `Tag.ssr.test.ts`).


---

## Статус после централизованного исправления (P0–P3)

- **Исправлено:** Все замечания `P1`–`P3` закрыты: `~disabled` -> `disabled` в `Tag/properties.json` и `D1Tag/properties.json` (синхронизировано через `npm run constructor -- --name Tag` и `npm run ui -- --name tag`), `iconClose` переведён на `IconLiteInclude`, добавлены `role="group"`/`role="img"` при `ariaLabel`, `24×24px` touch target, `forcedColorsFill`/`forcedColorsDisabled`, `--d1-icon-width`/`--d1-image-font-size` и `outline-color: as-color` для контрастного фокуса.
- **Верификация:** `npx eslint` (`0` ошибок), `vue-tsc -b && vite build` в `@dxtmisha/constructor`, `@dxtmisha/wiki` и `@dxtmisha/d1` прошли успешно; сущность зарегистрирована в `packages/constructor/ai-review.md`.
- **Остаётся вне скоупа текущего прохода:** Создание юнит/SSR-тестов в `__tests__/`.
