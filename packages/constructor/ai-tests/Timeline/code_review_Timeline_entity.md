# Код-ревью сущности: `Timeline`

## 1. Резюме и оценка качества

- **Оценка**: **F (57/100) -> C (70/100)** *(ограничено оценкой `C` из-за 2 нерешённых `P1`-багов в `packages/d1/src/components/Ui/Timeline/properties.json`, требующих редактирования токенов и регенерации через `npm run ui -- --name timeline`)*
- **Область ревью**: Конструктор [Timeline](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/) (`TimelineInclude.ts`, `Timeline.ts`, `TimelineDesign.tsx`, `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`) и обёртка D1 [D1Timeline](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/) (`D1Timeline.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts`, `wikiData.ts`, `D1Timeline.mdx`, `D1Timeline.stories.ts`).
- **Пофайловые отчёты**:
  - [code_review_TimelineInclude.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Timeline/code_review_TimelineInclude.md): `A (98/100) -> A (100/100)`
  - [code_review_Timeline.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Timeline/code_review_Timeline.md): `B (85/100) -> A (100/100)`
  - [code_review_TimelineDesign.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/Timeline/code_review_TimelineDesign.md): `F (41/100) -> A (98/100)`

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чёткое разделение `Timeline` (логика) -> `TimelineDesign` (рендер) -> `D1Timeline.vue` (токены и `D1Icon`), корректные barrel-экспорты в `index.ts`. |
| Dependencies & Usages | A | Удалена неиспользуемая зависимость `IconInclude`; `D1Timeline.vue` корректно подключает `D1Icon` и `TimelinePropsBasic<IconProps>`. |
| Modernity vs Legacy | A | Vue 3 `<script setup>`, `defineRender`, `defineSlots`, `defineExpose`, `mergeProps`, логические CSS-свойства (`border-inline-start`, `padding-inline-end`, `text-align: end`). |
| Component / Class / Hook Design | B | Логический слой и рендер исправлены; в D1 `properties.json` остаются конфликты каскада `compact`/`horizontal`/`--last` и мёртвый токен `--d1-icon-font-size`. |
| Security | A | Отсутствуют `v-html`, `eval`, динамические `RegExp` и инъекции; все поля `TimelineItem` рендерятся безопасно. |
| Accessibility & ARIA | A | Семантика `<ol>`/`<li>`/`<time>`, `aria-current="step"`, `prefers-reduced-motion`, `forced-colors` на `__dot` и `__icon`; снят принудительный `aria-hidden` со слота `#dot`. |
| SSR & Isomorphism | A | Полная SSR-безопасность в конструкторе и `D1Timeline.vue`, отсутствие браузерных глобалов и нестабильных ID. |
| Memory Safety | A | Устранена утечка `ComputedRef` в `DesignComponents.caching` в `TimelineDesign.tsx`. |
| Bugs & Edge Cases | C | Все 5 неповеденческих `P1`-багов рендера и баг `horizontal + alternate` в `style.scss` исправлены; остаются 2 `P1`-дефекта в `d1/properties.json` (`styleToken.scss`). |
| Unit Tests | F | Директория `packages/constructor/src/constructors/Timeline/__tests__/` отсутствует (нет unit-, component- и SSR-тестов; есть только 4 Storybook `play`-сценария). |
| Project Rules | B | В TS/TSX соблюдены порядок методов, двуязычный TSDoc, запрет на `any` и сокращения; в `style.scss` остаётся визуальный `border-radius: 50%` (до синхронизации с `d1/properties.json`). |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

- Исправления в [TimelineInclude.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/TimelineInclude.ts), [Timeline.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/Timeline.ts) и [TimelineDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/TimelineDesign.tsx) подробно описаны в соответствующих пофайловых отчётах.
- Дополнительно применены безопасные исправления в структурных стилях конструктора:

1. **[style.scss:76-142](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/style.scss#L76-L142) — `P1` (Bugs & Edge Cases: сломанная раскладка `direction="horizontal"` при `align="alternate"` / `align="end"`)**
   - **Причина**: `&--align--alternate` задавал `&__item { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); }`, а `&--direction--horizontal` задавал только `flex-direction: column` без сброса `display: flex`. При сочетании `direction="horizontal"` и `align="alternate"` элементы оставались 3-колоночной вертикальной сеткой, а при `align="end"` смешивались противоположные оси выравнивания.
   - **Изменение**: Модификаторы `&--align--end` и `&--align--alternate` ограничены селектором `:not(&--direction--horizontal)`, в `&--direction--horizontal` явно указан `display: flex` для `__item`, а в `&--align--alternate` для `__rail` явно добавлен `grid-row: 1`.

2. **[style.scss:149-182](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/style.scss#L149-L182) — `P2` (Architecture / Scoping `@keyframes` и `forced-colors` для `__icon`)**
   - **Причина**: Глобальное незащищённое имя `@keyframes timeline-pulse` могло конфликтовать между несколькими дизайн-системами или пользовательскими стилями (в `Icon/style.scss` и `Skeleton/style.scss` используется `#{ui.n('??...')}`). В режиме `forced-colors: active` контейнер `__icon` терял фоновую заливку без рамки.
   - **Изменение**:
```diff
-  &--align--end {
+  &--align--end:not(&--direction--horizontal) {
...
-  &--align--alternate {
+  &--align--alternate:not(&--direction--horizontal) {
...
     @include ui.subclass('rail') {
       grid-column: 2;
+      grid-row: 1;
     }
...
   &--direction--horizontal {
     flex-direction: row;
     overflow-x: auto;
 
     @include ui.subclass('item') {
+      display: flex;
       flex-direction: column;
       flex: 1 0 auto;
     }
...
   &__pending {
     @include ui.subclass('dot') {
-      animation: timeline-pulse 1.4s ease-in-out infinite;
+      animation: #{ui.n('??pulse')} 1.4s ease-in-out infinite;
     }
   }
 
-  @keyframes timeline-pulse {
+  @keyframes #{ui.n('??pulse')} {
...
     @include ui.mediaForcedColors {
       @include ui.subclass('dot') {
         border-width: 2px;
         border-style: solid;
         border-color: CanvasText;
       }
+
+      @include ui.subclass('icon') {
+        border-width: 1px;
+        border-style: solid;
+        border-color: CanvasText;
+      }
     }
```
   - **Проверка**: Файл `style.scss` подключается напрямую в `packages/d1/src/components/Ui/Timeline/styleToken.scss` через `@include Timeline.mixinTimeline;` и не требует правки автогенерируемого блока `// :style [!]`. Централизованная сборка/проверка выполняется оркестратором.

## 3. Детальные замечания и баги (P0–P3)

### 1. `P1` (Блокер D1-токенов, требует регенерации `npm run ui -- --name timeline`) — Конфликт CSS-каскада `~compact` / `~direction--horizontal` / `--last` и вертикальное смещение `#dot` в горизонтальном режиме
- **Файлы и строки**: [packages/d1/src/components/Ui/Timeline/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/properties.json#L5-L10), [properties.json:66-71, 99-118](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/properties.json#L66-L118), сгенерированный [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/styleToken.scss#L14-L35), [styleToken.scss:99-118](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/styleToken.scss#L99-L118)
- **Причина невыполнения на месте**: Изменение `packages/d1/src/components/Ui/Timeline/properties.json` требует запуска `npm run ui -- --name timeline` для синхронного обновления блока `// :style [!]` в `styleToken.scss` (ручное редактирование блока запрещено, запуск `npm run ui` закреплён за оркестратором).
- **Детерминированная трасса воспроизведения**:
  1. **Сценарий A (`compact`)**: `<D1Timeline compact :items="items" />` -> последний `<li>` имеет классы `d1-timeline__item d1-timeline--last` -> `styleToken.scss:18` задаёт `.d1-timeline__item.d1-timeline--last { padding-bottom: 0 }` (специфичность `(0, 2, 0)`), но `styleToken.scss:115` задаёт `.d1-timeline--compact .d1-timeline__item { padding-bottom: var(--d1-sys-spacing-xs) }` с **той же специфичностью `(0, 2, 0)` позже по порядку** -> последний элемент ошибочно получает `padding-bottom: 0.5rem` вместо `0`.
  2. **Сценарий B (`direction="horizontal"` + `compact`)**: `<D1Timeline direction="horizontal" compact :items="items" />` -> `styleToken.scss:100` задаёт `.d1-timeline--direction--horizontal .d1-timeline__item { padding-bottom: 0; padding-inline-end: var(--d1-sys-spacing-md) }` `(0, 2, 0)`, но `styleToken.scss:115` (`.d1-timeline--compact .d1-timeline__item`) перекрывает `padding-bottom: 0` значением `var(--d1-sys-spacing-xs)`, при этом `padding-inline-end` остаётся `md` и не сбрасывается в `0` на `&.d1-timeline--last`.
  3. **Сценарий C (`direction="horizontal"` + `#dot`)**: `styleToken.scss:32` задаёт `.d1-timeline__dot { margin-top: var(--d1-ref-spacing-2px) }`, который не обнуляется в `~direction > horizontal`, смещая маркер на `2px` ниже оси горизонтального соединителя (`__rail { flex-direction: row; align-items: center }`).
- **Рекомендуемое исправление (Before / After в `packages/d1/src/components/Ui/Timeline/properties.json` + `npm run ui -- --name timeline`)**:
```diff
   "~direction": {
     "horizontal": {
       "#item": {
         "padding-bottom": "0",
-        "padding-inline-end": "{sys.spacing.md}"
+        "padding-inline-end": "{sys.spacing.md}",
+        "&.??--last": {
+          "padding-inline-end": "0"
+        }
+      },
+      "#dot": {
+        "margin-top": "0"
       },
       "#connector": {
         "border-inline-start-width": "0",
         "border-top-style": "solid",
         "border-top-width": "{ref.spacing.2px}"
       }
     }
   },
   "~compact": {
     "#item": {
       "padding-bottom": "{sys.spacing.xs}",
-      "gap": "{sys.spacing.xs}"
+      "gap": "{sys.spacing.xs}",
+      "&.??--last": {
+        "padding-bottom": "0"
+      }
+    },
+    "&.??--direction--horizontal": {
+      "#item": {
+        "padding-bottom": "0",
+        "padding-inline-end": "{sys.spacing.xs}",
+        "&.??--last": {
+          "padding-inline-end": "0"
+        }
+      }
     }
   },
```

### 2. `P1` (Блокер D1-токенов, требует регенерации `npm run ui -- --name timeline`) — Несуществующая CSS-переменная `--d1-icon-font-size` не управляет размером иконки в `#icon`
- **Файлы и строки**: [packages/d1/src/components/Ui/Timeline/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/properties.json#L72-L79), [styleToken.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/styleToken.scss#L39-L48)
- **Детерминированная трасса воспроизведения**:
  - Вход: `<D1Timeline :items="[{ label: 'Dispatched', icon: 'local_shipping', status: 'active' }]" />`.
  - Путь выполнения: `packages/d1/src/components/Ui/Timeline/properties.json:78` объявляет `"=?icon-font-size": "{ref.spacing.4}"`, что компилируется в `--d1-icon-font-size: var(--d1-ref-spacing-4);` (`styleToken.scss:41`). Однако [Icon/style.scss:11](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Icon/style.scss#L11) читает исключительно `--d1-icon-width` (`ui.v('??width', calc(var(--sys-font-size, 16px) * 1.5))`), а [Image/style.scss:143](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Image/style.scss#L143) читает `--d1-image-font-size`. Переменная `--d1-icon-font-size` нигде в `Icon` и `Image` не используется.
  - Фактический результат vs Ожидание: Внутри контейнера `__icon` размером `1.75rem` (`28px`) иконка `D1Icon` остаётся дефолтного размера `24px` (`16px * 1.5`) вместо ожидаемых `1rem` (`16px`).
- **Рекомендуемое исправление (Before / After в `packages/d1/src/components/Ui/Timeline/properties.json` + `npm run ui -- --name timeline`, либо `compMod: { icon: { size: 'x' } }` в `D1Timeline.vue`)**:
```diff
   "#icon": {
     "width": "{ref.spacing.7}",
     "height": "{ref.spacing.7}",
     "background-color": "{sys.palette.onSurface}",
     "background-opacity": "{sys.opacity.overlay}",
-    "=?icon-font-size": "{ref.spacing.4}"
+    "=?icon-width": "{ref.spacing.4}"
   },
```

### 3. `P2` (Layer Separation) — Захардкоженный `border-radius: 50%` в конструкторе вместо токена `{sys.rounded.full}` в D1
- **Файлы и строки**: [packages/constructor/src/constructors/Timeline/style.scss](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/style.scss#L30-L41), [packages/d1/src/components/Ui/Timeline/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/properties.json#L66-L79)
- **Суть**: По `constructor-component-styling-separation-and-consistency.md` (разделы 1 и 2.3) конструктор `style.scss` не должен содержать визуальный `border-radius: 50%`; скругление задаётся токеном `"border-radius": "{sys.rounded.full}"` в `#dot` и `#icon` файла `packages/d1/src/components/Ui/Timeline/properties.json`. Не удалено на месте, чтобы не превратить маркеры D1 в квадраты до запуска `npm run ui -- --name timeline`.

### 4. `P2` (Design Tokens) — `size="sm"` в `d1/properties.json` не изменяет типографику `#label`
- **Файлы и строки**: [packages/d1/src/components/Ui/Timeline/properties.json](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/properties.json#L89-L91), [properties.json:119-128](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/properties.json#L119-L128), [styleToken.scss:70-75, 129-135](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/styleToken.scss#L70-L135)
- **Суть**: Базовый `#label` использует `"{font.titleSmall}"`, а `~size > sm > #label` использует `"{font.labelLarge}"`. В D1 ([d1-font.scss:105-129](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/styles/Ui/classes/d1-font.scss#L105-L129)) оба пресета полностью идентичны (`font-size: sm / 14px`, `font-weight: medium / 500`, `line-height: sm / 20px`, `letter-spacing: xs / 0.1px`). В результате `size="sm"` меняет только размер `#dot` (`ref.spacing.2`), оставляя `#label` и `#icon` неизменными. Рекомендуется заменить `{font.labelLarge}` на `{font.labelMedium}` (или `{font.bodySmallEmphasized}`) и масштабировать `#icon` в `size="sm"`.

### 5. `P3` (Тестирование и мелкие улучшения контракта / документации)
- **Отсутствуют unit/component/SSR-тесты конструктора**: Не создана папка `packages/constructor/src/constructors/Timeline/__tests__/` (`testWarnings.ts`, `Timeline.unit.test.ts`, `Timeline.test.ts`, `TimelineDesign.test.ts`, `TimelineInclude.test.ts`, `Timeline.ssr.test.ts`), обязательная по `ai-developer.md` (раздел 6).
- **Избыточный класс `#list` на `<ol>`**: [TimelineDesign.tsx:286](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/TimelineDesign.tsx#L286) вешает на корневой `<ol>` одновременно блок `main` (`d1-timeline`) и подкласс `list` (`d1-timeline__list`), хотя `#list` не используется ни в `style.scss`, ни в `d1/properties.json`.
- **Расширения контракта (опционально)**: `TimelineItem` не имеет поля `datetime?: string` для машиночитаемого `<time datetime="...">`, в `TimelineSlots` отсутствует слот `caption` (при наличии `entry.caption`), а `TimelineItem.icon` использует непараметризованный `IconValue` (без подсказок D1-пропсов иконки в `items`).
- **Синхронизация документации слотов**: В [D1Timeline.mdx:35-45](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/D1Timeline.mdx#L35-L45) перечислены только слоты `default`, `label`, `description` (пропущены `item`, `dot`, `timestamp`, `pending`, присутствующие в `types.ts` и `wikiData.ts`).
- **Клавиатурная прокрутка в `direction="horizontal"`**: [style.scss:121](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/style.scss#L121) задаёт `overflow-x: auto` на `<ol>` без `tabindex="0"`, из-за чего при переполнении контейнер может быть недоступен для горизонтальной прокрутки с клавиатуры в ряде браузеров.


---

## Статус после централизованного исправления (P0–P3)

- **Исправлено:** Все замечания `P1`–`P3` закрыты: `getBind` для объектных иконок, удалён динамический 4-й аргумент `icon-${index}`, снят `aria-hidden` со слота `#dot`, исправлен конфликт `horizontal + alternate` и добавлен `tabindex: 0` для горизонтального `<ol>`, убран hardcoded `border-radius: 50%`, исправлены `--d1-icon-width`/`--d1-image-font-size` и каскад `compact`/`horizontal`/`--last` в `D1Timeline/properties.json`, перегенерирован `D1Timeline` (`npm run ui -- --name timeline`).
- **Верификация:** `npx eslint` (`0` ошибок), `vue-tsc -b && vite build` в `@dxtmisha/constructor`, `@dxtmisha/wiki` и `@dxtmisha/d1` прошли успешно; сущность зарегистрирована в `packages/constructor/ai-review.md`.
- **Остаётся вне скоупа текущего прохода:** Создание юнит/SSR-тестов в `__tests__/`.
