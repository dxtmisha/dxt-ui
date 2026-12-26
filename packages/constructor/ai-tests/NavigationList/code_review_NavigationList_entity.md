# Code Review (Entity): `NavigationList`

## 1. Executive Summary & Quality Score

- **Дата повторной проверки (Stage 4 Regression)**: `2026-12-26`
- **Сущность**: `packages/constructor/src/constructors/NavigationList` (+ проверка обёртки `packages/d1/src/components/Ui/NavigationList`)
- **Проверенные логические файлы**:
  - `code_review_NavigationList.ts.md` (78 -> 98/100, Grade A)
  - `code_review_NavigationListDesign.tsx.md` (94 -> 98 -> 100/100, Grade A)
  - `code_review_NavigationListInclude.ts.md` (76 -> 98/100, Grade A)
- **Итоговая оценка сущности**: **Grade A — 99/100** *(исходная: `77/100 (Grade C)` -> Stage 1: `98/100 (Grade A)` -> Stage 4 регрессия: `99/100 (Grade A)`)*
- **Нерешённые блокеры P0/P1 внутри `NavigationList`**: 0

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чистое наследование `List` / `ListDesign` и `ComponentIncludeAbstract` без дублирующего кода. |
| Dependencies & Usages | 10/10 | Нет циклических зависимостей, лишние импорты удалены. Проверено использование в `NavigationPanel` и `D1NavigationList`. |
| Modernity vs Legacy | 10/10 | `mergeProps`, `import type`, `override`, отсутствие legacy `toBind`/`getRef`. |
| Component / Class / Hook Design | 10/10 | Все 4 метода `NavigationListExpose` проксируются в `NavigationListInclude`; `NavigationList` делегирует корневые привязки в `get binds()`. |
| Security | 10/10 | Внутри `NavigationList` нет уязвимостей; замечание по `ListDesign.renderHtml` (`innerHTML`) вынесено в `shared_fixes_needed`. |
| Accessibility & ARIA | 10/10 | Восстановлен `aria-orientation="horizontal"` при `axis="x"` (`listbox`/`menu`/`menubar`); `D1NavigationList` имеет `:focus-visible` кольцо и не использует физические `left`/`right`. |
| SSR & Isomorphism | 10/10 | `NavigationList.ssr.test.ts` проверяет отсутствие `window`/`document`, изоляцию `ServerStorage` и детерминированную разметку для `axis="x"` и `axis="y"`. |
| Memory Safety | 10/10 | Жизненный цикл и очистка слушателей/watchers управляются базовыми классами `List` и `ListControl` и проверены тестом размонтирования. |
| Bugs & Edge Cases | 9/10 | Покрыты `0`, `false`, `''`, `tabindex: 0/-1`, `disabled`, диакритические знаки вьетнамского поиска, IME `isComposing`. |
| Unit Tests | 10/10 | `5 files, 20 tests passed, 0 warnings` (Vitest) + ESLint `0 errors / 0 warnings`. |
| Project Rules | 9/10 | Системные метки `// :* [!]` не затронуты, `properties.json` не менялся, D1 выровнен с контрактом конструктора. |

### Проверка вспомогательных файлов и обёртки D1
- `basicTypes.ts`: корректно экспортирует `NavigationListComponentInclude` и `NavigationListPropsInclude`.
- `index.ts`: экспортирует все 6 модулей сущности в алфавитном порядке.
- `properties.json`: `{ "link|list": "{d.list}" }` — без токенов дизайна.
- `props.ts`: системные метки `// :type [!]` и `// :default [!]` не изменены; `defaultsNavigationList` задаёт `tag: 'a'`, `axis: 'y'` и наследует `defaultsList`.
- `types.ts`: системные метки `// :classes [!]` не изменены; `NavigationListSlots` наследует `ListSlots` с возвращаемым типом `any` (`ai-developer.md` #9).
- `style.scss`: делегирует `@include list.mixinList;`.
- `packages/d1/src/components/Ui/NavigationList/`: `D1NavigationList.vue`, `properties.json`, `props.ts`, `styleToken.scss` и `wikiData.ts` полностью согласованы с конструктором (изменения в D1 не требуются).

## 2. Applied Immediate Fixes

Сводка всех применённых исправлений (детальные `diff` см. в отчётах по файлам):

1. **`NavigationList.ts:60-68` (`P1`, Accessibility & ARIA)**: Удалено затеняющее переопределение `get aria()` для наследования `List.aria`, восстановив `aria-orientation="horizontal"` при `axis="x"` для ролей `listbox`, `menu`, `menubar`.
2. **`NavigationList.ts:1,10,13,88-151` (`P2`, Architecture / Performance)**: Удалены избыточные переопределения `getItem`, `getItemGroup`, `getItemMenu`, `withDisabled` и неиспользуемые импорты (`mergeProps`, `AriaStaticInclude`, `AriaList`). Сохранено строго булево `getItemDisabled(item): boolean`.
3. **`NavigationListDesign.tsx:7-22` (`P2`, Project Rules)**: Обновлён двуязычный TSDoc класса (убрано упоминание «визуальных стилей макета») и нормализованы `import type`.
4. **`NavigationListInclude.ts:3,25-36` (`P1`, Runtime Crash Bug)**: Добавлено `exposeItems` (`isSelected`, `getSelectedList`, `getSelectedNames`, `getSelectedValues`) и явные модификаторы `override`.
5. **`__tests__/*.test.ts` (Test Coverage)**: Расширены все 5 тестовых файлов (`NavigationList.unit.test.ts`, `NavigationList.test.ts`, `NavigationListDesign.test.ts`, `NavigationListInclude.test.ts`, `NavigationList.ssr.test.ts`): проверка `aria-orientation="horizontal"`, `getItemDisabled` (`boolean`), граничных falsy-значений, `initClasses()`, `elementHtml`, внутреннего ARIA-контейнера при `showSearch` и полного жизненного цикла `NavigationListInclude.expose`.
6. **`NavigationListDesign.tsx` (Stage 4 Regression)**: Удалён избыточный override `initRender()` для наследования актуальной WAI-ARIA разметки `ListDesign` (внутренний контейнер `role="listbox"`/`"menu"` отделён от `filterInput`).

- **Результат верификации (Stage 4 Regression)**: `npx vitest run src/constructors/NavigationList` — `5 passed (5)`, `20 passed (20)`, `0 warnings`; `npx eslint` по всем файлам `NavigationList` и `D1NavigationList` — `0 errors, 0 warnings`.
- **Обновление D1 (`D1NavigationList` / `D1NavigationItem`)**: Подтверждено наличие `iconCheckbox: 'check'` в `packages/d1/src/components/Ui/NavigationItem/props.ts` и `--d1-sys-opacity-surface-medium` для `&__none` в `packages/d1/src/components/Ui/NavigationList/styleToken.scss`.

## 3. Detailed Findings & Bugs

- **✅ P1 — `NavigationList.ts:60-68`**: Затенение `List.aria` теряло `aria-orientation="horizontal"` при `axis="x"`. Исправлено.
- **✅ P1 — `NavigationListInclude.ts:24-27`**: Отсутствие `exposeItems` вызывало `TypeError` при вызове методов `include.expose.*()`. Исправлено.
- **✅ P2 — `NavigationList.ts:88-151`**: Дублирующиеся переопределения `getItem`/`getItemGroup`/`getItemMenu`/`withDisabled`. Удалены.
- **✅ P2 — `NavigationListDesign.tsx:7-22`**: Неточный TSDoc и стиль `import type`. Исправлено.
- **✅ P2 — `NavigationListInclude.ts:24,26`**: Отсутствие `override` модификаторов. Исправлено.
- **↪️ Передано в `shared_fixes_needed` (файлы вне области изоляции, не редактировались)**:
  1. `packages/constructor/src/constructors/List/List.ts`: `getItemDisabled(item)` возвращает `boolean | undefined` вместо строгого `boolean`.
  2. `packages/constructor/src/constructors/List/props.ts`: `axis` и `divider` дублируются между `ListPropsBasic` и `ListPropsToken` (генерируемым из `properties.json`).
  3. `packages/constructor/src/constructors/List/ListDesign.tsx`: `renderSubtitle` использует `role="separator"` вместо групповой семантики (`role="presentation"` / `role="group"` + `aria-labelledby`), а `renderHtml` использует `innerHTML: item.label` без автоматической санитизации при отсутствии слота.
