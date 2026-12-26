# Код-ревью сущности: `TabItem`

Директория: [TabItem](../../src/constructors/TabItem)

## 1. Executive Summary & Quality Score

**Оценка: A (98/100)**, до исправлений: **C (68/100)**.

Все подтверждённые дефекты уровней `P1`–`P3` в изолированных файлах `TabItem` исправлены, набор тестов Vitest расширен и проходит на 100% без предупреждений (`4 files, 58 tests passed, 0 warnings`), ESLint по изменённым файлам — `0` ошибок и предупреждений. Слой D1 ([D1TabItem.vue](../../../d1/src/components/Ui/TabItem/D1TabItem.vue)) проверен и полностью согласован с конструктором.

Пофайловые отчёты:

| Файл | До | После |
| --- | :---: | :---: |
| [TabItem.ts](./code_review_TabItem.ts.md) | 68 (cap C) | 98 |
| [TabItemDesign.tsx](./code_review_TabItemDesign.tsx.md) | 98 | 99 |

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чистое разделение `TabItem` (оркестратор `DesignLogicAbstract`), `TabItemDesign` (адаптер рендеринга), `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss` |
| Dependencies & Usages | A | Используется в `Tabs`, `TabsNavigation` и наследуется в `SegmentControlItem`; обратных или циклических зависимостей нет |
| Modernity vs Legacy | A | `mergeProps`, ленивое инстанцирование `canCreate`/`callInstanceBoolean`, `/* #__PURE__ */`, строгие дженерики и `import type` |
| Component / Class / Hook Design | A | Системные метки `// :* [!]` в `props.ts`, `types.ts`, `TabItemDesign.tsx`, `D1TabItem/*` сохранены; `properties.json` не содержит дизайн-токенов |
| Security | A | Безопасный рендеринг без `v-html`/ReDoS; для отключённых ссылок удаляется `href` |
| Accessibility & ARIA | A | `aria-selected` ограничен поддерживаемыми ролями WAI-ARIA 1.2; `aria-labelledby` точно отражает видимый бейдж с учётом `badgeAttrs`; сохранены `mediaPrefersReducedMotion`, `forcedColorsSelected/Disabled/Focus` и физическая координата `left` для `--item-sys-left` в RTL-индикаторе |
| SSR & Isomorphism | A | Node SSR тесты (`3/3` PASS) с `ServerStorage.reset()`, детерминированные ID, ленивое выделение `badgeIdDefault` |
| Memory Safety | A | Нет утечек, слушателей, таймеров или наблюдателей |
| Bugs & Edge Cases | A | Покрыты `0`/`'0'`/`''`/`false`/пробелы, `badgeAttrs` override, `badgeDot`, `disabled`/`readonly`/`loading` на ссылках, fallback в CSS `calc(...)` |
| Unit Tests | A | `4/4` тестовых файлов (`58/58` PASS, `0` warnings/errors): `TabItem.unit.test.ts` (32), `TabItem.test.ts` (18), `TabItemDesign.test.ts` (5), `TabItem.ssr.test.ts` (3) |
| Project Rules | A | `testWarnings.ts` подключён во всех тестах, двуязычный JSDoc/TSDoc, без сокращений и без `any` в логике (`LabelSlots` возвращает `any` по правилу #9) |

## 2. Applied Immediate Fixes

| Файл:строки | Уровень | Категория | Обоснование | Результат тестов |
| --- | :---: | --- | --- | --- |
| [TabItem.ts:48-57,173,179](../../src/constructors/TabItem/TabItem.ts#L48-L57) | `P1` | Accessibility & ARIA | Ограничена генерация `aria-selected` ролями из `ARIA_SELECTED_ROLES` (WAI-ARIA 1.2), чтобы не генерировать невалидный атрибут на `role="menuitem"` и подобных | `56/56` PASS |
| [TabItem.ts:255-296](../../src/constructors/TabItem/TabItem.ts#L255-L296) | `P1` | Accessibility & ARIA / Bugs | `hasVisibleBadgeLabel()` приведён к точному приоритету `badgeAttrs` → `badgeDot` → `badge` и `effectiveAriaLabel.trim()` (согласовано с `BadgeInclude` и `Badge.ts`) | `56/56` PASS |
| [TabItem.ts:198-212](../../src/constructors/TabItem/TabItem.ts#L198-L212) | `P1` | Accessibility & ARIA / Bugs | Убран `href` для `disabled`/`readonly`/`loading` ссылок с сохранением ленивости `enabled` на обычных вкладках | `56/56` PASS |
| [TabItem.ts:74-75,327-328](../../src/constructors/TabItem/TabItem.ts#L74-L75) | `P2` | SSR / Performance | Ленивая инициализация `badgeIdDefault` через `??= getElementId()` | `56/56` PASS |
| [TabItem.ts:176](../../src/constructors/TabItem/TabItem.ts#L176) | `P2` | Bugs & Edge Cases | Fallback `tabindex: ''` → `-1` | `56/56` PASS |
| [style.scss:25,29](../../src/constructors/TabItem/style.scss#L25-L29) | `P2` | Styles / CSS Validity | Добавлены fallback-значения `0px` для `ui.v('?item.sys.left', 0px)` и `100%` для `ui.v('?item.sys.width', 100%)` внутри `calc(...)`, чтобы выражение оставалось валидным при неустановленных CSS-переменных; физический `left` сохранён намеренно под `--item-sys-left` из `TabsNavigationIndicator` | `56/56` PASS |
| [TabItem.ts:222](../../src/constructors/TabItem/TabItem.ts#L222) | `P3` | Project Rules | Использован `this.callInstanceBoolean('progress', item => item.is)` | `56/56` PASS |
| [TabItemDesign.tsx:10-17](../../src/constructors/TabItem/TabItemDesign.tsx#L10-L17) | `P3` | Project Rules | Заменён `import { type ... }` на `import type { ... }` | `ESLint` `0` |
| [props.ts:2,33](../../src/constructors/TabItem/props.ts#L2) | `P1` | Contract / Bugs | Stage 4: `TabItem.ts` использует `IconTrailingInclude`, но `props.ts` объявлял `IconPropsInclude<Icon>`, из-за чего `icon-trailing` утекал в DOM и не рендерил завершающие иконки. Заменено на `IconTrailingPropsInclude<Icon>` | `57/57` PASS |
| [style.scss:17-24](../../src/constructors/TabItem/style.scss#L17-L24) | `P2` | Styles / Visual | Stage 4: добавлен `text-decoration: none` (включая `@include ui.hover`) по аналогии с `Button/style.scss`, чтобы полиморфные `<a>` вкладки не отображали браузерное подчёркивание | `57/57` PASS |
| [TabItem.ts:107-116](../../src/constructors/TabItem/TabItem.ts#L107-L116) | `P2` | Visual / Parity | Stage 4 регрессия: в `IconTrailingInclude` добавлен 4-й параметр `() => ({ disabled: this.props.disabled })` (по аналогии с `Button.ts:75-83`), чтобы `D1Icon` → `D1Image` получал `.d1-image--disabled` (`background-color: currentColor`) и приглушал SVG-маску `check` в `.d1-tabItem--selected.d1-tabItem--disabled` | `58/58` PASS |
| `__tests__/{TabItem.unit,TabItem,TabItem.ssr}.test.ts` | `P2` | Unit Tests | Добавлены регрессионные тесты для ролей `aria-selected`, приоритета `badgeAttrs`, обрезки `ariaLabel`, сброса `href` на заблокированных ссылках, `tabindex: ''`, ленивого `enabled`, `iconTrailing` без утечки DOM-атрибута и проброса `disabled` в обе иконки | `58/58` PASS, `0` warnings |

```diff
--- a/packages/constructor/src/constructors/TabItem/style.scss
+++ b/packages/constructor/src/constructors/TabItem/style.scss
-    left: calc(#{ui.v('??paddingX', 0px)} + #{ui.v('?item.sys.left')});
+    left: calc(#{ui.v('??paddingX', 0px)} + #{ui.v('?item.sys.left', 0px)});
     pointer-events: none;
     opacity: 0;
 
-    width: calc(#{ui.v('?item.sys.width')} - (2 * #{ui.v('??paddingX', 0px)}));
+    width: calc(#{ui.v('?item.sys.width', 100%)} - (2 * #{ui.v('??paddingX', 0px)}));
```

## 3. Detailed Findings & Bugs

- ✅ Все находки `P1`–`P3` внутри `packages/constructor/src/constructors/TabItem/` закрыты и подтверждены тестами (`4/4` файлов, `58/58` тестов PASS, `0` предупреждений).
- ✅ Вспомогательные файлы (`index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`) и обёртка `packages/d1/src/components/Ui/TabItem/` проверены — расхождений и ошибок не обнаружено (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`, `needs_d1_rebuild: true` из-за правки `TabItem.ts`).
- ✅ Исключение `ai-memory.md` #28 (`z-index: 4` на `&__label`) и физический `left` для `--d1-item-sys-left` в `style.scss` сохранены намеренно.
- ✅ Общий файл `packages/constructor/src/classes/EventClickInclude.ts` (`onKeydown`) уже обновлён: при `this.isDisabled()` для `Enter` на `a[href]` вызывается `event.preventDefault()`.
- ✅ Ранее отложенное замечание по `Selected + Disabled` SVG-маске (`check`) оказалось **не** багом `Image/style.scss`: `Image/style.scss:50-53` уже содержит `.d1-image--type--public.d1-image--background.d1-image--disabled { background-color: currentcolor; }`, а причина была в отсутствии `() => ({ disabled: this.props.disabled })` в `TabItem.ts` (исправлено по образцу `Button.ts:75-83`).
- ⚠️ **Опциональное общее улучшение (`shared_fixes_needed`, P2 a11y)**: `packages/constructor/src/constructors/Image/style.scss` — отсутствует `@include ui.mediaForcedColors` для `&--type--public &--background`, из-за чего SVG-маска (`check`) теряет видимость в режиме `forced-colors: active`.
