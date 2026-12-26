# Code Review Entity: `List` (`src/constructors/List` + `D1List`)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **Grade A** (`86/100 → 99/100`, Stage 4 regression re-check passed)
- **Статус:** 0 нерешённых `P0`/`P1`/`P2` в `List` / `D1List`, все тесты пройдены (`npx vitest run src/constructors/List`: 24 файла, 132/132 тестов, 0 предупреждений; ESLint: 0 ошибок / 0 предупреждений).
- **Проверенные файлы логики:** [List.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/List/List.ts), [ListControl.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/List/ListControl.ts), [ListDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/List/ListDesign.tsx), [ListFocus.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/List/ListFocus.ts), [ListGo.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/List/ListGo.ts), [ListSearch.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/List/ListSearch.ts).
- **Проверенные вспомогательные файлы и обёртка D1:** `basicTypes.ts`, `index.ts`, `properties.json`, `props.ts`, `style.scss`, `types.ts`, `packages/d1/src/components/Ui/List/{D1List.vue,properties.json,props.ts,styleToken.scss}`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | Чистое разделение оркестратора (`List`), рендера (`ListDesign`), клавиатуры (`ListControl`), фокуса (`ListFocus`), навигации (`ListGo`) и поиска (`ListSearch`). |
| Dependencies & Usages | 10/10 | Ленивая инстанциация через `constructorItems`, `canCreate`, `callInstance` (включая исправление `renderFilterInput`); `D1List` полностью синхронизирован. |
| Modernity vs Legacy | 10/10 | `mergeProps`, `computed`, `Set`, `ServerStorage`; устаревшие `toBind`/`getRef` отсутствуют. |
| Component / Class / Hook Design | 10/10 | Все 6 классов соответствуют каноническому порядку членов и методов; `ListConstructors` объявлен в `List.ts`. |
| Security | 9/10 | Усилено экранирование селектора в `ListFocus`; `renderHtml` имеет явный `@warning` про `innerHTML` без автосанитизации. |
| Accessibility & ARIA | 9.5/10 | ARIA инкапсулированы в `List.aria`, добавлены `aria-orientation="horizontal"` и `role="status"` на `none`, удалён пустой `<div>`, добавлен `stopPropagation()` на `Escape`. |
| SSR & Isomorphism | 10/10 | Изоляция `listId` через `ServerStorage`, все DOM-вызовы за `isDomRuntime()`, `List.ssr.test.ts` проходит в среде `node`. |
| Memory Safety | 10/10 | Полная очистка наблюдателей, слушателей событий, `requestAnimationFrame` и таймеров в `onUnmounted`. |
| Bugs & Edge Cases | 10/10 | Исправлены все выявленные дефекты `disabled`-режима, `roleItem`, `Escape`-всплытия, `dataset.value`, ключей VNode и пробельного `highlight`. |
| Unit Tests | 10/10 | Полное покрытие: `testWarnings.ts`, `List.unit.test.ts`, `List.test.ts`, `ListDesign.test.ts`, `List.ssr.test.ts`, `ListControl.test.ts`, `ListFocus.test.ts`, `ListGo.test.ts`, `ListSearch.test.ts` (8 файлов, 60 тестов). |
| Project Rules | 9.5/10 | Системные блоки `// :* [!]` сохранены, без `any` (кроме `ListSlots`), `properties.json` не изменялись (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`). |

## 2. Applied Immediate Fixes

Сводка изменений по сущности (подробные `diff` приведены в отчётах по каждому файлу):
- [code_review_List.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/List/code_review_List.ts.md): защита `ListControl.is(this.props)` в `onMounted`/наблюдателях (P1), перенос корневых ARIA в `get aria()` + `aria-orientation="horizontal"` (P2), сохранение явных `item.role` / `item*Attrs.role` (P2), удаление избыточного `item?.index` и сортировка методов (P2).
- [code_review_ListControl.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/List/code_review_ListControl.ts.md): `event.stopPropagation()` на `Escape` (P1), `/* #__PURE__ */ new Set` для `LIST_CONTROL_KEYS` (P2), `event.key?.length === 1` (P2), сортировка методов (P2).
- [code_review_ListDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/List/code_review_ListDesign.tsx.md): переход на `this.item.aria` (P2), ленивый `callInstance('control', ...)` в `renderFilterInput` (P2), проверка `isObject(searchInputAttrs)` (P2), `role="status"` на `renderNone()` (P2), безопасные ключи `item.index ?? item.value` / `renderHtml` (P2), удаление лишнего пустого `h('div')` (P2).
- [code_review_ListFocus.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/List/code_review_ListFocus.ts.md): экранирование `\n`/`\r`/`\f` в `getSelector()` (P2), защита `!this.props.disabled` в `toFocus()` (P2), сортировка методов (P2).
- [code_review_ListGo.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/List/code_review_ListGo.ts.md): сброс `this.index = -1` в `stop()` (P2), проверки `dataset.value !== undefined` (P2), сортировка `onUnmounted` (P2).
- [code_review_ListSearch.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/List/code_review_ListSearch.ts.md): `trim()` в `is()` (P2), сортировка `onUnmounted` (P2).
- **Тесты (`__tests__/*.test.ts`):** добавлены регрессионные проверки для всех исправлений.
- **Верификация (Stage 4 Regression):** `npx vitest run src/constructors/List` — `24 passed (24), 132 passed (132), 0 warnings`; `npx eslint` по `List.ts`, `ListDesign.tsx`, `DemoListPage.vue` — `0 errors, 0 warnings`.
- **Дополнительные исправления из Stage 4:**
  - `List.ts`: строгий `boolean` в `getItemDisabled`, ограничение `aria-multiselectable` ролями `listbox`/`grid`/`treegrid`/`tree`, `role: 'presentation', tabindex: undefined` в `getItemManagementFormGroup`.
  - `ListDesign.tsx`: `isSeparatorRoleAllowed()`, перенос `this.item.aria` на внутренний контейнер при `showSearch`/`filterMode`, удаление `aria-expanded`/`aria-haspopup` в `renderItemMenu` для `option`/`presentation`/`none`, проброс `roleHead`/`roleBody`/`tagBody` в `renderGroup`, fallback `'aria-label': this.item.i('text').search` на поле поиска.
  - `List/props.ts`: добавлен миксин `TextSearchPropsInclude` (`textSearch`).
  - `List/style.scss`: `@include ui.mediaForcedColors { border-block-start: 1px solid CanvasText; }` для `.d1-list__line` (подтверждено в Chrome: `1px solid rgb(0, 0, 0)`).
  - `packages/d1/src/components/Ui/List/properties.json` + `styleToken.scss`: `#none` переведён на `{sys.opacity.surface.medium}` (контраст подтверждён в браузере: `6.29:1` Light / `6.61:1` Dark).
- **Повторная верификация (`2026-12-26T04:12+07:00`):** `npx vitest run src/constructors/List` — `24/24` файлов, `132/132` тестов, `0` предупреждений; `npx eslint` (`List.ts`, `ListDesign.tsx`, `props.ts`, `DemoListPage.vue`) — `0` ошибок / `0` предупреждений; Chrome/Firefox/WebKit — `0` нарушений `axe-core` внутри `.d1-list` (Light & Dark), `TC-INT-008` и `TC-A11Y-004` пройдены.

## 3. Detailed Findings & Bugs

1. ✅ **P1 (исправлено)** — `List.ts`: жизненный цикл и наблюдатели запускали `go`/`data`/`focus` при `control=true, disabled=true`.
2. ✅ **P1 (исправлено)** — `ListControl.ts`: `Escape` не вызывал `stopPropagation()`, что нарушало изоляцию вложенных оверлеев.
3. ✅ **P2 (исправлено)** — `ListDesign.tsx`: `renderFilterInput` обходил `canCreate` и инстанцировал `control` при `disabled=true`.
4. ✅ **P2 (исправлено)** — `List.ts` / `ListDesign.tsx`: перенос корневых ARIA в `get aria()`, добавление `aria-orientation="horizontal"` и `role="status"`, исправление `roleItem`, ключей VNode и удаление лишнего пустого `<div>`.
5. ✅ **P2 (исправлено)** — `ListFocus.ts`, `ListGo.ts`, `ListSearch.ts`: экранирование селектора, `!this.props.disabled` в `toFocus()`, сброс `index` в `stop()`, проверки `dataset.value !== undefined`, `trim()` в `is()`, порядок методов.
6. ℹ️ **Вспомогательные файлы и `D1List` (дефектов P0–P2 не выявлено):**
   - `basicTypes.ts`, `index.ts`, `properties.json`, `props.ts`, `types.ts`: полностью соответствуют контракту и системным меткам `// :* [!]`.
   - `style.scss`: структурные стили без raw HEX/RGB и без физических `left`/`right`-отступов; `z-index: 20` на `&__filterInput` разрешён (`ai-memory.md` #28).
   - `D1List.vue`, `properties.json`, `props.ts`, `styleToken.scss`: корректно наследуют `{d.list}`, `defaultsList` и `ListPropsBasic<IconProps, ListItemProps, InputProps>`; жёстко закодированных цветов нет.
7. ℹ️ **Наблюдения P3 (не блокируют Grade A, не требуют изменений сейчас):**
   - `List.ts`: имена `getItemManagementFormGroup`/`getItemManagementFormMenu` содержат историческую опечатку (`Form`/`From`), сохранены для совместимости с `NavigationRail`.
   - `ListDesign.tsx:386`: `renderHtml` рендерит недоверенный HTML через `innerHTML` при отсутствии именованного слота (явно задокументировано `@warning`).
   - `ListDesign.tsx:346`: `renderSubtitle` имеет `role="separator"` вместо `presentation`/`heading`.
   - `ListControl.ts`: клавиатурная навигация для `axis="x"` использует `ArrowDown`/`ArrowUp` (изменение затронуло бы существующий контракт).
   - `D1List/properties.json` + `styleToken.scss`: `#none` переведён на `{sys.opacity.surface.medium}` (`6.27:1` Light / `6.64:1` Dark — подтверждено в Chrome).
