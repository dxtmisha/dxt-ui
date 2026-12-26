# Code Review Entity: `Tabs`

## 1. Executive Summary & Quality Score

- **Сущность:** `packages/constructor/src/constructors/Tabs` + D1-обёртка `packages/d1/src/components/Ui/Tabs`
- **Файлы логики (отдельные отчёты):**
  - [code_review_Tabs.ts.md](./code_review_Tabs.ts.md) (`95 -> 99`, Grade **A**)
  - [code_review_TabsDesign.tsx.md](./code_review_TabsDesign.tsx.md) (`90 -> 98`, Grade **A**)
  - [code_review_TabsSelected.ts.md](./code_review_TabsSelected.ts.md) (`82 -> 98`, Grade **A**)
- **Вспомогательные файлы сущности:** `props.ts`, `types.ts`, `basicTypes.ts`, `index.ts`, `properties.json`, `style.scss`, `packages/d1/src/components/Ui/Tabs/*`
- **Итоговый грейд сущности:** **A**
- **Оценка сущности:** `88 -> 97 / 100`
- **Статус:** ✅ Готово (0 нерешённых дефектов P0–P2 внутри `Tabs`; 2 межконструкторных улучшения вынесены в `shared_fixes_needed`)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чёткое разделение `Tabs` (оркестратор), `TabsSelected` (выбор и жизненный цикл), `TabsDesign` (сборка VNode). |
| Dependencies & Usages | A | Полная ленивая инициализация подклассов через `this.i(...)` / `canCreate` + `callInstance`. `TabsConstructors` в `Tabs.ts`, отсортирован по алфавиту. |
| Modernity vs Legacy | A | `DesignLogicAbstract`, `DesignLifecycleAbstract`, `DesignConstructorAbstract`, `/* #__PURE__ */`, `hasKey`/`forOwn`/`isFilled`. |
| Component / Class / Hook Design | A | Порядок членов и методов классов приведён к стандарту; `TabsPropsBasic` используется единообразно. |
| Security | A | Закрыты прототипные векторы в `TabsDesign.renderSlides` и `TabsSelected.getFirstValue`. |
| Accessibility & ARIA | A | `role="tablist"` / `role="tab"` / `role="tabpanel"` + реактивный `aria-labelledby` с собственными ID. (Улучшение `aria-controls` зависит от `TabsNavigation` — см. `shared_fixes_needed`.) |
| SSR & Isomorphism | A | Проверено в `@vitest-environment node` с `ServerStorage.init` и `renderToString` без DOM-глобалов и предупреждений. |
| Memory Safety | A | Watcher `TabsSelected` регистрируется в `onMounted` через `registerWatch` и освобождается при размонтировании. |
| Bugs & Edge Cases | A | Исправлен приоритет `tabsNavigationAttrs` над `tabs`, fallback для `list: undefined` и `keyValue: ''`, защита `0`/`false`/`''` и Unicode. |
| Unit Tests | A | Добавлен `testWarnings.ts` (перехват `console.warn` и `console.error`), регрессии в `TabsSelected.test.ts`/`TabsDesign.test.ts`, тест цикла обратной связи `v-model` в `Tabs.test.ts` и тест `onClickTo` в `Tabs.unit.test.ts`. **16 файлов, 96 тестов пройдены** (`Tabs` + `TabsNavigation`). |
| Project Rules | A | Ноль `any` (в `TabsSlots = MotionAxisSlots` возвращаемый тип слота `any`), системные метки `// :* [!]` не затронуты, `properties.json`/`style.scss` структурные, D1-обёртка согласована. |

## 2. Applied Immediate Fixes

Подробные диффы по каждому файлу приведены в пер-файловых отчётах:
- `Tabs.ts:16,50` (`P2`) — переход с `TabsProps` на `TabsPropsBasic`.
- `Tabs.ts:119-141` (`P2`) — алфавитная сортировка `protected`-методов (`onClick`, `onClickTo`, `onUpdateSelected`).
- `TabsDesign.tsx:24-28, 96-119` (`P2`) — `FORBIDDEN_KEYS` для ключей слотов и `hasKey(ids, key)` вместо `item.ids?.[key]`.
- `TabsDesign.tsx:14-21, 96-175` (`P2`/`P3`) — перенос публичного `renderSlides` перед `protected`-методами, сортировка `initClasses` -> `initExpose` -> `initRender` -> `initStyles`, `import type`.
- `TabsSelected.ts:121-148` (`P1`) — согласован приоритет `tabsNavigationAttrs` над `tabs` с `ComponentIncludeAbstract.toBinds()`, обработка `list: undefined` и `keyValue: ''`.
- `TabsSelected.ts:21-26, 142-147` (`P2`) — защита `[valueKey]` через `FORBIDDEN_KEYS` и `hasKey(first, valueKey)`.
- `TabsSelected.ts:19, 36-47` (`P2`) — перенос `readonly item` перед `constructor`, переход на `Readonly<TabsPropsBasic>`.
- `__tests__/testWarnings.ts` и обновление всех 5 тест-файлов (`Tabs.unit.test.ts`, `Tabs.test.ts`, `TabsDesign.test.ts`, `TabsSelected.test.ts`, `Tabs.ssr.test.ts`) — централизованный контроль `console.warn`/`console.error`, тест цикла обратной связи `v-model` (включая числовой `0`), тест `onClickTo`, регрессии безопасности и приоритета пропсов.

**Верификация:**
- `cd packages/constructor && npx vitest run src/constructors/Tabs` → **16 passed (16), 96 passed (96), 0 warnings, 0 errors** (включает 5 файлов `Tabs` + 11 файлов `TabsNavigation`).
- `npx eslint --fix` на всех изменённых `.ts`/`.tsx` файлах внутри `src/constructors/Tabs/` → **exit code 0, 0 ошибок, 0 предупреждений**.

## 3. Detailed Findings & Bugs

### Решённые находки
- **✅ P1 (`TabsSelected.ts:121-148`):** Расхождение приоритета `tabs` vs `tabsNavigationAttrs` с `ComponentIncludeAbstract.toBinds()` и edge cases `list: undefined`, `keyValue: ''` — исправлено.
- **✅ P2 (`TabsDesign.tsx:24-28, 96-119`, `TabsSelected.ts:21-26, 142-147`):** Прототипная безопасность при динамических ключах слотов и `keyValue` — исправлено.
- **✅ P2 (`Tabs.ts`, `TabsDesign.tsx`, `TabsSelected.ts`):** Порядок членов/методов классов и переход на `TabsPropsBasic` — исправлено.
- **✅ P2 (`__tests__/`):** Отсутствовал `testWarnings.ts` (и проверки `console.error`), отсутствовал тест родительской обратной связи `v-model` и тест `onClickTo` — добавлено.

### Проверка вспомогательных файлов и D1-обёртки
- `props.ts`: системные метки `// :type [!]` и `// :default [!]` сохранены; `defaultsTabs` задаёт `modelSelected: undefined`, `selected: undefined`.
- `types.ts`: `TabsComponents`, `TabsEmits`, `TabsExpose`, `TabsSlots` (`MotionAxisSlots` с возвращаемым `any`), `TabsClasses` с нетронутой меткой `// :classes [!]`.
- `basicTypes.ts`: пуст (корректно, `TabsConstructors` размещён в `Tabs.ts`).
- `index.ts`: экспортирует `Tabs`, `TabsDesign`, `TabsSelected`, `props`, `types`, `basicTypes`.
- `properties.json`: `{ "#slide": {} }` — только структурный хук.
- `style.scss`: `@use "@dxtmisha/styles/properties" as ui;` + пустой `@mixin mixinTabs`, нет сырых цветов или физических отступов.
- `packages/d1/src/components/Ui/Tabs/*`: `D1Tabs.vue`, `properties.json` (`"main": "{d.tabs}"`, `#slide.paddingY: "{layout.paddingY}"`), `props.ts`, `styleToken.scss` (`@include ui.paddingY(...)`) полностью согласованы с конструктором, правки не требуются.

### Отложено в `shared_fixes_needed` (вне границ изоляции `Tabs`)
- **⏳ P2 (`packages/constructor/src/constructors/MotionAxis/basicTypes.ts` + `MotionAxisInclude.ts`):** `MotionAxisPropsInclude.selected` жёстко типизирован как `string | undefined`. При пересечении в `TabsPropsBasic` с `TabsNavigationPropsInclude` и `ModelPropsSelected<ListSelectedList>` это сужает проп `selected` у `Tabs` до `string | undefined` (хотя `TabsSelected` и `TabsNavigation` поддерживают `ListSelectedList`, включая числовой `0` и `boolean`). Требуется разрешить `Omit<MotionAxisPropsInclude, 'selected'>` / дженерик `Selected` в `MotionAxisPropsInclude` и `MotionAxisInclude`, после чего в `Tabs/props.ts` можно будет явно типизировать `selected?: ListSelectedList`.
- **⏳ P3 (`packages/constructor/src/constructors/TabsNavigation/TabsNavigationDesignAbstract.tsx`):** Для полного соответствия WAI-ARIA APG вкладки (`role="tab"`) могут дополнительно получать `aria-controls="<tabpanelId>"`, сопоставленный с `id` панели `role="tabpanel"` в `TabsDesign`.

### Наблюдения по контракту (`P3`)
- **ℹ️ P3 (`Tabs.ts:56-62, 111-116`):** `EventClickInclude` создаётся с `(undefined, undefined, this.emits)`, поэтому `expose.getValue()`/`getDetail()` возвращают `undefined` (совпадает с тестами и `TabsNavigation`).
- **ℹ️ P3 (`TabsDesign.tsx:160-165`):** Фрагментный рендер `VNode[]` оставляет `elementHtml` равным `undefined` и не пробрасывает внешние атрибуты (`D1Tabs.vue` имеет `inheritAttrs: false`).
- **ℹ️ P3 (`TabsSelected.ts:103-111, 124-126`):** Обработка `tabs` с ключом `'list'` совпадает с `getBind` в `TabsNavigationInclude`; асинхронное заполнение `tabs` после монтирования не вызывает автовыбор (аналогично `TabsNavigationSelected`).
