# Code Review Entity: `ListMenu` (`src/constructors/ListMenu/`)

- **Сущность:** [packages/constructor/src/constructors/ListMenu](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu) и обёртка [D1ListMenu.vue](file:///Users/tung/Documents/GitHub/dxt-ui/packages/d1/src/components/Ui/ListMenu/D1ListMenu.vue)
- **Пофайловые отчёты:**
  - [code_review_ListMenuOpen.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ListMenu/code_review_ListMenuOpen.ts.md) — **A (100 / 100)**
  - [code_review_ListMenu.ts.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ListMenu/code_review_ListMenu.ts.md) — **A (81 → 100 / 100)**
  - [code_review_ListMenuDesign.tsx.md](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/ai-tests/ListMenu/code_review_ListMenuDesign.tsx.md) — **A (94 → 100 / 100)**
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых `P0`–`P3` дефектов. Все замечания исправлены в изолированной директории `ListMenu`; общие файлы, `properties.json` и системные метки `// :* [!]` не затронуты.

## 1. Executive Summary & Quality Score

- **Итоговая оценка сущности:** **A (84 → 100 / 100)**.
- **Сводка проверок:**
  - Vitest (`src/constructors/ListMenu`): **`5` файлов, `20` тестов пройдено, `0` предупреждений** ✅.
  - ESLint (все изменённые и созданные `.ts`/`.tsx` файлы): **`0` ошибок, `0` предупреждений** ✅.
  - `properties.json` (constructor и D1): не изменялись (`needs_constructor_regen: false`, `needs_d1_ui_regen: false`).
  - Требуется пересборка пакета (`needs_d1_rebuild: true`) из-за правок исходников конструктора.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | `ListMenu` → `ListMenuOpen` (`DesignLifecycleAbstract`) + `WindowInclude`; `ListMenuDesign` → `DesignConstructorAbstract`. |
| Dependencies & Usages | A (100) | Убрана лишняя зависимость от `ListGroupOpen` и `MotionTransformEmitOptions`. Совместимость с `List`, `NavigationRail` и `D1ListMenu` сохранена. |
| Modernity vs Legacy | A (100) | `mergeProps`, Vue 3 Composition API, строгий TS без `as WindowProps` cast. |
| Component / Class / Hook Design | A (100) | Алфавитный порядок `ListMenuConstructors` / `constructorItems`, `public -> protected` и алфавитный `init*` в `ListMenuDesign`. |
| Security | A (100) | Нет небезопасных DOM/HTML/URL/RegExp операций. |
| Accessibility & ARIA | A (100) | `adaptive: 'menu'`, `role: 'menu'`, `ariaHaspopup: 'menu'`, намеренные `inert: false`, `autoTabIndex: false`, `closeOnEsc: false` для вложенных подменю (подтверждено `WindowEsc.ts`). |
| SSR & Isomorphism | A (100) | `ListMenu.ssr.test.ts` (`2/2`) проходит в Node без `window`/`document`, с `ServerStorage.init`. |
| Memory Safety | A (100) | Watcher в `ListMenuOpen` регистрируется в `onMounted` через `registerWatch` и снимается в `stopAll()`. |
| Bugs & Edge Cases | A (100) | Устранено залипание открытого меню при `props.open: true -> false` после ручного открытия и устаревшее `binds.open: true` при закрытии начально открытого меню. |
| Unit Tests | A (100) | Полное покрытие: `ListMenuOpen.test.ts`, `ListMenu.unit.test.ts`, `ListMenu.test.ts`, `ListMenuDesign.test.ts`, `ListMenu.ssr.test.ts` + `testWarnings.ts`. |
| Project Rules | A (100) | Проверены вспомогательные файлы `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts` и D1-обёртка `D1ListMenu.vue`/`props.ts`/`properties.json`/`styleToken.scss`. |

## 2. Applied Immediate Fixes

1. **`P1` — Выделен `ListMenuOpen` и заменено переиспользование `ListGroupOpen`:**
   - [ListMenuOpen.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuOpen.ts) — новый хелпер на `DesignLifecycleAbstract` с реактивной синхронизацией `props.open` в `onMounted` и сбросом состояния при `set({ open: false })`.
   - [ListMenu.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts#L7-L56) — подключён `ListMenuOpen` вместо `ListGroupOpen`, обновлён `onWindow`.
   - [index.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/index.ts#L3) — добавлен реэкспорт `export * from './ListMenuOpen'`.
2. **`P2` — Удалён cast `as WindowProps` и фиктивный payload `{ type: 'body' }`:** [ListMenu.ts:L48-L54](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts#L48-L54).
3. **`P2` — Упорядочены члены класса и добавлены `@template`-теги в `ListMenuDesign.tsx`:** [ListMenuDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuDesign.tsx).
4. **`P3` — Нормализованы пробелы в двуязычных TSDoc комментариях `basicTypes.ts`:** [basicTypes.ts:L1-L8](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/basicTypes.ts#L1-L8).
5. **Тесты:** добавлен [ListMenuOpen.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/__tests__/ListMenuOpen.test.ts), расширены [ListMenu.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/__tests__/ListMenu.unit.test.ts), [ListMenu.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/__tests__/ListMenu.test.ts), [ListMenuDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/__tests__/ListMenuDesign.test.ts) и [ListMenu.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/__tests__/ListMenu.ssr.test.ts).

## 3. Detailed Findings & Bugs

1. **✅ `P1` (Решено) — Залипание `open` при контролируемом и пользовательском закрытии** ([ListMenu.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts), [ListMenuOpen.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuOpen.ts)).
   - *Примечание по `ListGroupOpen.ts`:* сам `ListGroupOpen` не изменялся, так как его липкое поведение `this.open.value || Boolean(this.props.open)` является намеренным контрактом `ListGroup` (проверено `ListGroupOpen.test.ts:L38-L50`).
2. **✅ `P2` (Решено) — Небезопасный cast `as WindowProps` и избыточная связь с `ListGroup`/`MotionTransform`** ([ListMenu.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts)).
3. **✅ `P2` (Решено) — Порядок методов (`public` → `protected` / алфавитный `init*`) и `@template` в `ListMenuDesign.tsx`** ([ListMenuDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuDesign.tsx)).
4. **✅ `P3` (Решено) — Форматирование разделителя ` / ` в TSDoc `basicTypes.ts`** ([basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/basicTypes.ts)).
5. **Проверено без замечаний (вспомогательные файлы и D1):**
   - `props.ts`: корректный `WindowPropsInclude<Window>`, `defaultsListMenu = { autoClose: true }`, метки `// :type [!]` и `// :default [!]` не тронуты.
   - `types.ts`: `ListMenuSlots` возвращает `any` (`ai-developer.md` #9); конвенция `list?(props: any): any` совпадает с 20+ конструкторами репозитория и `D1ListMenu/wikiData.ts`; метки `// :classes [!]` не тронуты.
   - `properties.json` и `style.scss`: структурные абстрактные хуки без HEX/RGB/физических отступов/сырых `@media`.
   - `D1ListMenu.vue`, `D1ListMenu/props.ts`, `D1ListMenu/properties.json`, `D1ListMenu/styleToken.scss`: полное совпадение контракта с конструктором; `inheritAttrs: false`, `defineRender`, `defineSlots<ListMenuSlots>()`, `defineExpose(design.expose())`.
   - `divider`: в `ListMenu` является модификатором оформления (`d1-listMenu--divider`), а не проксированием в `ScrollbarBorder` внутри `Window`.
   - `inert: false`, `autoTabIndex: false`, `closeOnEsc: false`: намеренное поведение подменю (`WindowEsc.ts` явно оставляет `Escape` родительскому списку/меню).
