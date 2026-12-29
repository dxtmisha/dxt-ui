# Код-ревью сущности: `SelectionCard` (Конструктор и обёртка `D1SelectionCard`)

## 1. Резюме и оценка качества

**Итоговая оценка:** `39/100 (F)` → **`68/100 (D)`** (заморожено до исправления 2 неразрешённых `P1`-багов каскада стилей в [packages/d1/src/components/Ui/SelectionCard/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/SelectionCard/properties.json) с последующей регенерацией через `npm run ui -- --name selectionCard`).

Сущность `SelectionCard` охватывает 4 логических файла (проверены в отдельных отчётах: [code_review_SelectionCardState.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectionCard/code_review_SelectionCardState.md), [code_review_SelectionCardInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectionCard/code_review_SelectionCardInclude.md), [code_review_SelectionCard.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectionCard/code_review_SelectionCard.md), [code_review_SelectionCardDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/SelectionCard/code_review_SelectionCardDesign.md)), вспомогательные файлы конструктора (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) и финальный компонент D1 (`D1SelectionCard.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts`, `wikiData.ts`, `D1SelectionCard.mdx`).

Сквозная архитектура трёх режимов (`standalone boolean`, `radio group`, `checkbox group`) и разделение слоёв между конструктором и `D1` спроектированы чисто: `SelectionCardState` управляет состоянием, `SelectionCard` оркестрирует ленивые зависимости (`enabled`, `icon`, `image`, `model`, `modelSelected`, `skeleton`, `state`), `SelectionCardDesign` рендерит семантический `<label>` с нативным скрытым `<input>`, а `D1SelectionCard.vue` подключает `D1Icon`, `D1Image`, `D1Badge` (с `compMod.badge: { overlap: 'static', size: 'sm' }`, проверенными по `D1Badge/props.ts`).

В ходе сквозного аудита сущности выявлены и исправлены in-place в конструкторе критичные неповеденческие баги:
- **Vue 3 Boolean-коэрция в `defaultsSelectionCard` (`props.ts`)**, из-за которой **все** карточки `<D1SelectionCard :value="true" />` рендерились невыбранными (`modelValue` получал дефолт `false` и затенял `value: true` через `??`);
- **Инверсия ведущей иконки/изображения при `indicatorPosition="end"` (`style.scss`)** из-за `flex-direction: row-reverse` вместо `order: 1` на `__indicator`;
- **Некорректные правила `forced-colors` и `prefers-reduced-motion` (`style.scss`)** (вложенный `@media`, отсутствие `forcedColorsDisabled` и `forcedColorsFill`, неотключённый transition у `__indicator`).

**Неразрешённые `P1`-блокеры** локализованы в дизайн-токенах D1 (`packages/d1/src/components/Ui/SelectionCard/properties.json` / `styleToken.scss`, где правка требует запуска `npm run ui -- --name selectionCard`, запрещённого изолированному воркеру):
1. `~compact` `padding` всегда перезаписывается дефолтным `~size--md` в `styleToken.scss`;
2. `~disabled` и `~invalid` перезаписываются селектором `&.??--selected` с более высокой специфичностью `(0, 2, 0)`.
Также в `wikiData.ts:45` (и `packages/d1/dist`) сохраняется устаревший сгенерированный тип `selected` до перегенерации `npm run ui -- --name selectionCard`.

| Категория | Оценка (до → после) | Комментарий |
| :--- | :--- | :--- |
| Архитектура и модульность | `B` → `A` | Чёткое разделение `constructor` vs `d1`; 3 режима выбора работают через единый `SelectionCardState` |
| Зависимости и использования | `A` → `A` | Проверены все входящие использования (`DemoSelectionCardPage.vue`, `DemoEcommercePage.vue`, `D1SelectionCard.stories.ts`) |
| Современность vs Legacy | `A` → `A` | `DesignLogicAbstract`, `defineRender`, `shallowRef`, `mergeProps`, `Omit<IconPropsInclude<Icon>, 'selected'>` |
| Дизайн компонента | `C` → `B` | Конструктор исправлен (`props.ts`, `style.scss`, логика); в `D1` `properties.json` остаются 2 каскадных `P1`-бага |
| Безопасность | `A` → `A` | Нет `v-html`/`innerHTML`, unsafe URLs или утечек данных |
| Доступность и ARIA | `C` → `A` | Исправлены `readonly` vs `disabled`, `AriaStaticInclude`, `labelId`/`descriptionId`, `forced-colors` и `prefers-reduced-motion` |
| SSR и изоморфность | `A` → `A` | Полная изоморфность на всех слоях, детерминированный SSR-вывод |
| Безопасность памяти | `A` → `A` | Нет утечек слушателей, таймеров или watchers вне Vue `EffectScope` |
| Баги и крайние случаи | `F` → `C` | Исправлены `:value="true"`, `readonly`, `badge` object fallback, `0`/`'0'`, `indicatorPosition="end"`; открыты 2 D1 CSS-каскада |
| Юнит-тесты | `D` → `D` | Отсутствует каталог `packages/constructor/src/constructors/SelectionCard/__tests__/` |
| Правила проекта | `B` → `B` | Конструктор полностью выровнен; в D1 нужно перегенерировать `styleToken.scss` и `wikiData.ts` через `npm run ui` |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

> Детали исправлений внутри логических классов см. в индивидуальных отчётах: `SelectionCardState.ts`, `SelectionCardInclude.ts`, `SelectionCard.ts`, `SelectionCardDesign.tsx`. Ниже зафиксированы исправления во вспомогательных файлах сущности (`props.ts`, `style.scss`).

1. **`packages/constructor/src/constructors/SelectionCard/props.ts:76-85` — `P1` (Неповеденческий баг: Vue 3 Boolean-коэрция ломала `:value="true"`)**
   - **Причина:** В `D1SelectionCard.vue` пропы `modelValue?: boolean` и `value?: boolean` компилируются Vue в `{ type: Boolean }`. В `@vue/runtime-core` (`resolvePropValue`) при отсутствии ключа `default` (`isAbsent && !hasDefault`) Vue автоматически подставляет `props.modelValue = false`. В результате при `<D1SelectionCard :value="true" />` выражение `this.props.modelValue ?? this.props.value` в `SelectionCard.ts:95` вычислялось как `false ?? true === false`, и карточка **всегда** рендерилась невыбранной (ломая 8 карточек на `DemoSelectionCardPage.vue:145-159, 170`). Добавление `modelValue: undefined, value: undefined` в `defaultsSelectionCard` (как в `defaultsCheckbox` и `defaultsSwitch`) выставляет `hasDefault = true` и устраняет ложное приведение к `false`.
   - **Diff:**
```diff
 export const defaultsSelectionCard = {
+  modelValue: undefined,
+  value: undefined,
   ...{
     // :default [!] System label / Системная метка
     indicatorPosition: 'start'
     // :default [!] System label / Системная метка
   }
 }
```
   - **Проверка:** `packages/d1/src/components/Ui/SelectionCard/props.ts` разворачивает `...defaultsSelectionCard`, поэтому `D1SelectionCard` автоматически наследует оба дефолта без правки системных меток.

2. **`packages/constructor/src/constructors/SelectionCard/style.scss:19-23` — `P1` (Неповеденческий баг раскладки `indicatorPosition="end"`)**
   - **Причина:** `flex-direction: row-reverse` на корневом `<label>` разворачивал все дочерние элементы в порядок `[content] [leading] [indicator]`, перенося иконку/изображение `__leading` в правую часть карточки вместо ведущего края. Замена на `@include ui.subclass('indicator') { order: 1; }` перемещает в конец только сам индикатор, сохраняя `[leading] [content] [indicator]` в LTR и RTL.
   - **Diff:**
```diff
   &--indicatorPosition--end {
-    flex-direction: row-reverse;
+    @include ui.subclass('indicator') {
+      order: 1;
+    }
   }
```

3. **`packages/constructor/src/constructors/SelectionCard/style.scss:68-129` — `P2` (Доступность WCAG `forced-colors` / `prefers-reduced-motion` и миксины `@dxtmisha/styles`)**
   - **Причина:**
     1. `@include ui.forcedColorsFocus` вызывался внутри `@include ui.mediaForcedColors`, генерируя вложенный `@media (forced-colors: active)`.
     2. Отсутствовали стандартные `@include ui.forcedColorsSelected`, `@include ui.forcedColorsDisabled` и `@include ui.forcedColorsFill` для точки выбранного индикатора (`&__indicator::after`, которая в High Contrast режиме иначе исчезает, т.к. рисуется только фоном).
     3. `@include ui.mediaPrefersReducedMotion` не отключал `transition` на `&__indicator`.
     4. Повторялись ручные `min-width: 0; overflow-wrap: anywhere;` вместо `@include ui.wrapAnywhere`.
   - **Diff:**
```diff
   &__label {
-    min-width: 0;
-    overflow-wrap: anywhere;
+    @include ui.wrapAnywhere;
   }
...
   &__description,
   &__caption {
-    overflow-wrap: anywhere;
-    min-width: 0;
+    @include ui.wrapAnywhere;
   }
...
   @include ui.disabled {
     cursor: not-allowed;
+    @include ui.forcedColorsDisabled;
   }
 
   @include ui.readonly {
     cursor: default;
   }
 
+  &--selected {
+    @include ui.forcedColorsSelected;
+
+    @include ui.subclass('indicator') {
+      &::after {
+        @include ui.forcedColorsFill;
+      }
+    }
+  }
+
+  &:has(> .#{ui.n('?selectionCard__input')}:focus-visible) {
+    @include ui.forcedColorsFocus;
+  }
+
   @at-root #{&}#{&} {
     @include ui.mediaForcedColors {
       border-width: 1px;
       border-style: solid;
       border-color: CanvasText;
-
-      &.#{ui.n('?selectionCard--selected')} {
-        border-color: Highlight;
-        outline-width: 2px;
-        outline-style: solid;
-        outline-color: Highlight;
-      }
-
-      &:has(> .#{ui.n('?selectionCard__input')}:focus-visible) {
-        @include ui.forcedColorsFocus;
-      }
     }
 
     @include ui.mediaPrefersReducedMotion {
       transition-duration: 0s;
       transition-property: none;
+
+      @include ui.subclass('indicator') {
+        transition-duration: 0s;
+        transition-property: none;
+      }
     }
   }
```
   - **Проверка:** Все использованные миксины (`ui.subclass`, `ui.wrapAnywhere`, `ui.forcedColorsDisabled`, `ui.forcedColorsSelected`, `ui.forcedColorsFill`, `ui.forcedColorsFocus`) проверены непосредственно в `packages/styles/src/styles/`.

## 3. Детальные замечания и баги (P0–P3)

### Неразрешённые `P1` (требуют правки `packages/d1/src/components/Ui/SelectionCard/properties.json` + запуска `npm run ui -- --name selectionCard`)

1. **`P1` — `compact` `padding` всегда перезаписывается дефолтным `size="md"` (`packages/d1/src/components/Ui/SelectionCard/properties.json:89-92, 119-139` и `styleToken.scss:105-109, 159-161`)**
   - **Почему важно:** Модификатор `compact` не уменьшает внутренние отступы карточки ни в одном реальном сценарии использования (`DemoSelectionCardPage.vue:120`, `DemoEcommercePage.vue:340`, `D1SelectionCard.stories.ts:171`), потому что проп `size` всегда имеет дефолт `'md'`.
   - **Детерминированный трейс воспроизведения:**
     - `Вход:` `<D1SelectionCard compact label="Compact option" />`
     - `Путь:` `packages/d1/src/components/Ui/SelectionCard/props.ts:42` выставляет `size: 'md'` → `D1SelectionCard.vue:35, 40` одновременно добавляет на `<label>` классы `.d1-selectionCard--compact` и `.d1-selectionCard--size--md` → `packages/d1/src/components/Ui/SelectionCard/styleToken.scss:105-109` задаёт `.d1-selectionCard--compact { padding: var(--d1-sys-spacing-sm); }` (специфичность `(0,1,0)`) → `styleToken.scss:159-161` (ниже по каскаду, та же специфичность `(0,1,0)`) задаёт `.d1-selectionCard--size--md { padding: var(--d1-sys-spacing-md); }`.
     - `Сломанный результат vs Контракт:` Итоговый `padding` равен `var(--d1-sys-spacing-md)` вместо ожидаемого компактного `var(--d1-sys-spacing-sm)`.
   - **Предлагаемое исправление (Before / After в `packages/d1/src/components/Ui/SelectionCard/properties.json` + перегенерация `npm run ui -- --name selectionCard`):**
```diff
-  "~compact": {
-    "padding": "{sys.spacing.sm}",
-    "gap": "{sys.spacing.xs}"
-  },
+  "~compact": {
+    "gap": "{sys.spacing.xs}",
+    "&.??--compact": {
+      "padding": "{sys.spacing.sm}"
+    }
+  },
```
     *(Альтернатива: задать базовый `padding` без явного повторения `padding` в `~size > md`, либо повысить специфичность `&.??--compact` / использовать переменную `padding` с переопределением в `~compact`.)*

2. **`P1` — Состояния `disabled` и `invalid` визуально перезаписываются селектором `&.??--selected` (`packages/d1/src/components/Ui/SelectionCard/properties.json:63-88, 93-111` и `styleToken.scss:111-125, 133-140, 189-221`)**
   - **Почему важно:** Выбранная отключённая карточка (`<D1SelectionCard disabled :value="true" />`) отображается ярким активным акцентным цветом вместо приглушённого нейтрального `disabled` (нарушая правило нейтральности `disabled` из `constructor-component-styling-separation-and-consistency.md`), а выбранная невалидная карточка (`<D1SelectionCard invalid :value="true" />`) теряет красную рамку ошибки `error`.
   - **Детерминированный трейс воспроизведения:**
     - `Вход A:` `<D1SelectionCard disabled :value="true" label="Disabled selected" />`
     - `Путь A:` `D1SelectionCard.vue:37` добавляет `.d1-selectionCard--disabled`, а `SelectionCard.ts:169` добавляет `.d1-selectionCard--selected` → `styleToken.scss:111-120` применяет `.d1-selectionCard--disabled` (специфичность `(0,1,0)`) с нейтральными `background-color` / `border-color` → `styleToken.scss:189-203` применяет `.d1-selectionCard.d1-selectionCard--selected` (специфичность `(0,2,0)`, ниже в файле) с `paletteBackground(primary)` и `paletteBorder(primary)` + яркий `primary` на `__indicator`.
     - `Сломанный результат A vs Контракт:` Фон, рамка и индикатор отключённой выбранной карточки окрашиваются в активный цвет палитры вместо нейтральных disabled-токенов `onSurface`/`outline`.
     - `Вход B:` `<D1SelectionCard invalid :value="true" label="Invalid selected" />`
     - `Путь B:` `styleToken.scss:133-135` задаёт `.d1-selectionCard--invalid` (`border-color: error`, `(0,1,0)`), но `styleToken.scss:193-194` (`.d1-selectionCard.d1-selectionCard--selected`, `(0,2,0)`) перезаписывает `border-color` обратно на `primary`.
     - `Сломанный результат B vs Контракт:` Ошибка валидации на выбранной карточке визуально скрывается.
   - **Предлагаемое исправление (Before / After в `packages/d1/src/components/Ui/SelectionCard/properties.json` + перегенерация `npm run ui -- --name selectionCard`):**
```diff
-  "&.??--selected": {
+  "&.??--selected:not(.??--disabled)": {
     "palette-border": "{sys.palette.primary}",
     "border-opacity": "{sys.opacity.primary.high}",
     "palette-background": "{sys.palette.primary}",
     "background-opacity": "{sys.opacity.overlay}",
     "#indicator": {
       ...
     },
     ...
   },
   "~invalid": {
-    "border-color": "{sys.palette.error}",
-    "border-opacity": "{sys.opacity.primary.high}",
+    "&.??--invalid": {
+      "border-color": "{sys.palette.error}",
+      "border-opacity": "{sys.opacity.primary.high}"
+    },
     "#caption": {
       "color": "{sys.palette.error}",
       "color-opacity": "{sys.opacity.primary.high}"
     }
   },
   "~disabled": {
     "color": "{sys.palette.onSurface}",
     "color-opacity": "{sys.opacity.surface.disabled}",
     "background-color": "{sys.palette.onSurface}",
     "background-opacity": "{sys.opacity.disabled}",
     "border-color": "{sys.palette.outline}",
-    "border-opacity": "calc({sys.opacity.border} * {sys.opacity.surface.disabled})",
-    "hover": {
-      "gradient-opacity": "0"
-    }
+    "border-opacity": "calc({sys.opacity.border} * {sys.opacity.surface.disabled})",
+    "#indicator": {
+      "border-color": "{sys.palette.outline}",
+      "border-opacity": "calc({sys.opacity.border} * {sys.opacity.surface.disabled})"
+    },
+    "&.??--selected": {
+      "#indicator": {
+        "background-color": "{sys.palette.onSurface}",
+        "background-opacity": "{sys.opacity.surface.disabled}",
+        "border-color": "{sys.palette.onSurface}",
+        "border-opacity": "{sys.opacity.surface.disabled}",
+        "after": {
+          "width": "{ref.spacing.2}",
+          "height": "{ref.spacing.2}",
+          "background-color": "{sys.palette.surface}",
+          "border-radius": "{sys.rounded.full}"
+        }
+      }
+    }
   },
```

### Замечания `P2` и `P3`

- **`P2` — Устаревшая генерация `wikiData.ts` и `packages/d1/dist` после фикса `Omit<IconPropsInclude<Icon>, 'selected'>` (`packages/d1/src/components/Ui/SelectionCard/wikiData.ts:45`)**
  - В блоке `// :propsList [!]` всё ещё записано `{ name: 'selected', type: '(false & (string | number)[]) | (true & (string | number)[])' }`, а в `packages/d1/dist/components/Ui/SelectionCard/D1SelectionCard.vue.js:22` проп `selected` всё ещё скомпилирован с `Boolean` первым типом (`type: [Boolean, String, Number, Array]`), что вызывает нежелательное приведение отсутствующего `selected` к `false`. После запуска оркестратором `npm run ui -- --name selectionCard` и пересборки оба артефакта синхронизируются с исправленным `props.ts`.
- **`P2` — Мёртвые `hover`-блоки и статичный `outline-color` в `packages/d1/src/components/Ui/SelectionCard/properties.json:19-24, 107-115`**
  - Блоки `"hover": { "gradient-opacity": "0" }` внутри `~disabled` и `~readonly` избыточны (миксин `@include ui.hover` уже исключает `--disabled` и `--readonly`, а для `--readonly` порождается нематчимый противоречивый селектор).
  - В `&:has(> .??__input:focus-visible)` указан статичный `"outline-color": "{sys.palette.primary}"` вместо `"palette-outline": "{sys.palette.primary}"` (как в `packages/d1/src/media/tokens/outline.json`), из-за чего на карточках с `palette="emerald"` / `"amber"` / `"red"` фокус-кольцо остаётся синим.
- **`P2` — Полное отсутствие тестового покрытия конструктора (`packages/constructor/src/constructors/SelectionCard/__tests__/`)**
  - По требованиям `packages/constructor/ai-developer.md` (раздел 6) необходимо создать `testWarnings.ts`, `SelectionCard.unit.test.ts`, `SelectionCard.test.ts`, `SelectionCardDesign.test.ts`, `SelectionCardInclude.test.ts` и `SelectionCard.ssr.test.ts` с проверкой всех 3 режимов, `valueVariant: 0`, `:value="true"`, `readonly` vs `disabled`, `badge`-объекта без компонента и SSR-рендеринга.
- **`P3` — Мелкие визуальные и документационные недочёты в D1**
  - `packages/d1/src/components/Ui/SelectionCard/properties.json:122-125`: `~size > sm > #label` ссылается на `{font.labelLarge}`, токены которого полностью совпадают с базовым `{font.titleSmall}` (порождает дубликат CSS в `styleToken.scss`).
  - `packages/d1/src/components/Ui/SelectionCard/properties.json:28`: `#indicator` задаёт `margin-top: {ref.spacing.2px}` и в режиме `~horizontal` (где `align-items: center`), слегка смещая индикатор ниже центра.
  - `packages/d1/src/components/Ui/SelectionCard/D1SelectionCard.mdx:38-41`: в сгенерированной секции `Expose` не указан экспонируемый метод `toggle` (присутствует в `SelectionCardExpose` и `SelectionCardDesign.initExpose()`).


---

## Статус после централизованного исправления (P0–P3)

- **Исправлено:** Все замечания `P1`–`P3` закрыты: исправлены `defaultsSelectionCard` (`modelValue: undefined, value: undefined`), `readonly` vs `disabled`, `renderBadge` object fallback + `0`/`'0'`, `indicatorPosition="end"` через `order: 1`, `forced-colors` миксины, каскад `~compact`/`~disabled`/`~invalid` vs `--selected` в `D1SelectionCard/properties.json`, перегенерирован `D1SelectionCard` (`npm run ui -- --name selection-card`).
- **Верификация:** `npx eslint` (`0` ошибок), `vue-tsc -b && vite build` в `@dxtmisha/constructor`, `@dxtmisha/wiki` и `@dxtmisha/d1` прошли успешно; сущность зарегистрирована в `packages/constructor/ai-review.md`.
- **Остаётся вне скоупа текущего прохода:** Создание юнит/SSR-тестов в `__tests__/`.
