# Код-ревью сущности: `Timeline`

Сводный пост-фикс аудит сущности [Timeline](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/) (`TimelineInclude.ts`, `Timeline.ts`, `TimelineDesign.tsx`, `basicTypes.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`, `__tests__/*`) и обёртки D1 [D1Timeline](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/Timeline/) (`D1Timeline.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts`, `D1Timeline.mdx`, `D1Timeline.stories.ts`, `wiki.ts`, `wikiData.ts`, `D1TimelineAiWiki.vue`).

Пофайловые отчёты:
- [code_review_TimelineInclude.md](./code_review_TimelineInclude.md): **A (98/100) → A (100/100)**
- [code_review_Timeline.md](./code_review_Timeline.md): **A (100/100)**
- [code_review_TimelineDesign.md](./code_review_TimelineDesign.md): **A (97/100) → A (99/100)**

## 1. Итоговая сводка и оценка качества

- **Оценка конструктора (`packages/constructor/src/constructors/Timeline/`)**: **A (100/100)** (`0` нерешённых `P0`–`P3`, полный набор из 37 Vitest-тестов и 0 ошибок ESLint).
- **Сводная оценка сущности с учётом обёртки D1 и Storybook**: **C (72/100) → A (100/100)** *(устаревший `play`-тест и документация слотов в `packages/wiki` синхронизированы, `D1Timeline` перегенерирован через `npm run ui -- --name timeline`)*.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чёткое разделение `TimelineInclude` / `Timeline` / `TimelineDesign` / `D1Timeline.vue`; корректные экспорты в `index.ts`, `src/library/timeline.ts`, `src/library/style.scss`, `package.json`. |
| Dependencies & Usages | A | Чистые зависимости (`AriaStaticInclude`, `SkeletonInclude`, `D1Icon`), отсутствие циклических импортов и мёртвого кода. |
| Modernity vs Legacy | A | Vue 3.5+ `defineRender`/`defineSlots`/`defineExpose`, `mergeProps`, `getBind`, логические CSS-свойства (`border-inline-start`, `padding-inline-end`, `text-align: start/end`). |
| Component / Class / Hook Design | A | Реализованы `reverse + pending` (узел сверху с соединителем), `horizontal` (`tabindex: 0`), `align="alternate"` с мобильным схлопыванием (`media-max\|sm`), различимые `default`/`muted` маркеры и скелетон. В `D1Timeline/properties.json` исправлен каскад `size="sm"` и выравнивание смешанных иконок/точек в `horizontal`; `styleToken.scss` перегенерирован и проверен. |
| Security | A | Отсутствуют `v-html`, `eval`, динамические `RegExp`, небезопасные URL и инъекции. |
| Accessibility & ARIA | A | Семантика `<ol>`/`<li>`/`<time>`, `aria-label`, `aria-current="step"`, `tabindex="0"` на горизонтальном контейнере, `aria-hidden="true"` только на декоративных элементах, `prefers-reduced-motion`, `forced-colors` на `__dot` и `__icon`. |
| SSR & Isomorphism | A | Полная SSR-безопасность без `window`/`document`, детерминированный HTML и изоляция запросов `ServerStorage` подтверждены в `Timeline.ssr.test.ts`. |
| Memory Safety | A | Ленивое создание `SkeletonInclude` через `canCreate`, отсутствие утечек в `DesignComponents.caching`, слушателей и таймеров. |
| Bugs & Edge Cases | A | Все дефекты в конструкторе, `D1Timeline/properties.json` (`styleToken.scss`) и Storybook `play`-тесте `TimelinePendingAndReverse` (`packages/wiki` -> `D1Timeline.stories.ts`) устранены и перегенерированы. |
| Unit Tests | A | Создан полный набор из 7 файлов в `__tests__/` (5 тестовых файлов, 37 тестов: `TimelineInclude.test.ts` 4, `Timeline.unit.test.ts` 16, `TimelineDesign.test.ts` 6, `Timeline.test.ts` 8, `Timeline.ssr.test.ts` 3) — 100% pass, 0 предупреждений. |
| Project Rules | A | Полное разделение слоёв (`style.scss` — только структура/a11y, `D1Timeline/properties.json` — только верифицированные токены D1 и `@@palette`), системные блоки `// :* [!]` не редактировались, ноль `any` (кроме возвращаемого типа в `TimelineSlots`), ноль сокращений, двуязычный TSDoc. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

Помимо исправлений, отражённых в [code_review_TimelineInclude.md](./code_review_TimelineInclude.md) (`TimelineInclude.ts:25`, `P2`) и [code_review_TimelineDesign.md](./code_review_TimelineDesign.md) (`TimelineDesign.tsx:212-218`, `P2`), выполнены следующие правки на уровне сущности:

1. **`packages/constructor/src/constructors/Timeline/types.ts:31` — `P2` (TSDoc Accuracy)**
   - **Причина**: Комментарий слота `default` утверждал *"appended after the list / после списка"*, хотя `TimelineDesign.tsx:307` вставляет слот внутрь `<ol>` после записей (`this.initSlot('default', children)`).
   - **Изменение**:
```diff
-  /** Default slot appended after the list / Основной слот после списка */
+  /** Default slot appended inside the list after items / Основной слот внутри списка после записей */
   default?(): any
```

2. **`packages/d1/src/components/Ui/Timeline/properties.json:141-151` — `P1` (Неповеденческий CSS-баг: `size="sm"` всегда перекрывался правилом `md` той же специфичности)**
   - **Причина**: В `~size > sm` селекторы `&:not(.??--direction--horizontal):has(.??__icon) .??__rail` `(0,4,0)` и `&:not(.??--direction--horizontal) .??__item:has(> .??__rail > .??__icon) .??__content` `(0,6,0)` компилировались в `styleToken.scss:176-182` раньше, чем базовые правила `md` на строках `185-191` с идентичной специфичностью `(0,4,0)` и `(0,6,0)`. Из-за этого в `<D1Timeline size="sm" />` ширина рейла `__rail` при наличии иконки всегда оставалась `1.75rem` (`md`) вместо `1.5rem` (`sm`).
   - **Изменение**: Префикс селекторов в `~size > sm` усилен до `&.??--size--sm:not(...)` (специфичность `(0,5,0)` и `(0,7,0)`), по аналогии с `&.??--direction--horizontal` в том же файле.

3. **`packages/d1/src/components/Ui/Timeline/properties.json:73-75, 147-149` — `P2` (Выравнивание смешанных иконок и точек в `direction="horizontal"`)**
   - **Причина**: В вертикальном режиме при смешивании записей с иконками и точками `__rail` получал `min-width` (`ref.spacing.7` / `ref.spacing.6`), чтобы ось оставалась ровной. В горизонтальном режиме аналогичный `min-height` отсутствовал, из-за чего соединитель от иконки (`28px`, центр `14px`) и точка следующего элемента (`12px`, центр `6px`) смещались по вертикали на `8px`.
   - **Изменение**: Добавлен `&:has(.??__icon) .??__rail { min-height: {ref.spacing.7} }` в `~direction > horizontal` и `&.??--direction--horizontal:has(.??__icon) .??__rail { min-height: {ref.spacing.6} }` в `~size > sm`.

4. **`packages/d1/src/components/Ui/Timeline/properties.json:198-200` — `P2` (Консистентность `--status--muted` для `#icon`)**
   - **Причина**: Модификатор `--status--muted` приглушал `#dot` и `#label`, но оставлял `#icon` с базовой непрозрачностью `surface.high`.
   - **Изменение**: Добавлено `"& .??__icon": { "color-opacity": "{sys.opacity.surface.medium}" }`.

```diff
       "&.??--direction--horizontal .??__dot": {
         "margin-top": "0"
       },
+      "&:has(.??__icon) .??__rail": {
+        "min-height": "{ref.spacing.7}"
+      },
...
-      "&:not(.??--direction--horizontal):has(.??__icon) .??__rail": {
+      "&.??--size--sm:not(.??--direction--horizontal):has(.??__icon) .??__rail": {
         "min-width": "{ref.spacing.6}"
       },
-      "&:not(.??--direction--horizontal) .??__item:has(> .??__rail > .??__icon) .??__content": {
+      "&.??--size--sm:not(.??--direction--horizontal) .??__item:has(> .??__rail > .??__icon) .??__content": {
         "padding-top": "calc(({ref.spacing.6} - {sys.lineHeight.xs}) / 2)"
+      },
+      "&.??--direction--horizontal:has(.??__icon) .??__rail": {
+        "min-height": "{ref.spacing.6}"
       }
...
   "& .??__item.??--status--muted": {
     "& .??__dot": {
       "background-color": "{sys.palette.outline}",
       "background-opacity": "{sys.opacity.outlineMedium}"
     },
+    "& .??__icon": {
+      "color-opacity": "{sys.opacity.surface.medium}"
+    },
     "& .??__label": {
       "color-opacity": "{sys.opacity.surface.medium}"
     }
   },
```

5. **`packages/wiki/src/media/descriptions/wikiDescriptionsTimeline.ts:111-113` → `packages/d1/src/components/Ui/Timeline/D1Timeline.stories.ts:117-118` — `P1` (Синхронизация Storybook `play`-теста для `reverse + pending`)**
   - **Причина**: После переноса узла `pending` наверх при `reverse + pending` (`li[0]` = pending, `li[1]` = `'Ready for pickup'`) старая проверка `li[0]` падала.
   - **Изменение**: Обновлены проверки `li[0]` (`'Waiting for courier pickup...'`) и `li[1]` (`'Ready for pickup'`), пересобран `@dxtmisha/wiki` и перегенерирован `D1Timeline` (`npm run ui -- --name timeline` — синхронизированы `styleToken.scss` и `D1Timeline.stories.ts`).

6. **Добавлен полный набор тестов (`packages/constructor/src/constructors/Timeline/__tests__/`)**
   - `testWarnings.ts`, `testComponents.ts`, `TimelineInclude.test.ts` (4), `Timeline.unit.test.ts` (16), `TimelineDesign.test.ts` (6), `Timeline.test.ts` (8), `Timeline.ssr.test.ts` (3).
   - **Проверка**: `cd packages/constructor && npx vitest run src/constructors/Timeline/__tests__/` → **5/5 файлов, 37/37 тестов passed**; `npx eslint packages/constructor/src/constructors/Timeline/` → **0 ошибок, 0 предупреждений**.

## 3. Подробные замечания и баги (`P0`–`P3`)

Нерешённых замечаний `P0`–`P3` нет (`0`).

- **Устранённые `P3`:**
  - **Булевый `pending: true` без текста/слота (`Timeline.ts`, `Timeline/props.ts`, `TimelineDesign.tsx`):** пустая обёртка `__content` больше не рендерится; на элемент `<li>` добавляется доступная подпись через `TextInclude` (`textLoading` / `'Loading'`) и `AriaStaticInclude.label(...)`, обновлены тесты.
  - **Документация слотов (`packages/wiki` → `D1Timeline.mdx`):** добавлен `Timeline/slot.{en,ru}.mdx` (`item`, `dot`, `timestamp`, `pending`) и перегенерирован `D1Timeline.mdx`.
