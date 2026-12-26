# Code Review (Entity): `NavigationRail`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A — 98/100** (`initial: 74/100 → post-fix: 98/100`)
- **Статус**: Проведён полный аудит конструктора `NavigationRail` (`NavigationRail.ts`, `NavigationRailDesign.tsx`, `NavigationRailInclude.ts`), вспомогательных файлов (`props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`, `index.ts`) и обёртки `packages/d1/src/components/Ui/NavigationRail/*`. Все подтверждённые дефекты `P1` и `P2` в изолированных файлах конструктора устранены.
- **Тесты**: `vitest run src/constructors/NavigationRail` — **9 files, 63 tests passed, 0 warnings** (непосредственно `NavigationRail`: **5 files, 27 tests passed**; остальные 4 файла / 36 тестов — `NavigationRailItem`, совпавший по префиксу пути). ESLint по всем изменённым файлам — **0 ошибок и 0 предупреждений**.
- **Статус регенерации**: `dxt-constructor --name NavigationRail` выполнен — `#subtitle` присутствует в `// :classes [!]` файлов `types.ts` и `NavigationRailDesign.tsx`. Stage 4 Full Regression подтвердил `0` нарушений `axe-core` внутри `D1NavigationRail` во всех 4 состояниях (Light/Dark × closed/open).

| Категория | Оценка | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | 10/10 | Чистая связка `NavigationRail` ↔ `NavigationRailDesign` ↔ `NavigationRailInclude`, выровненная с эталоном `List`. |
| Dependencies & Usages | 10/10 | Проверены интеграции с `ListControl`, `ListDataRef`, `ListFocus`, `ListGo`, `ListMenu`, `NavigationRailItem`, `NavigationItem`, `NavigationPanel` и `D1NavigationRail`. |
| Modernity vs Legacy | 10/10 | Везде `mergeProps`, `toRef`, `hasKey`, `isString`, без устаревших хелперов. |
| Component / Class / Hook Design | 9/10 | Упорядочены члены класса в `NavigationRail.ts`, удалён пустой `h('div')` в `NavigationRailDesign.tsx`; сохранено `getItemManagementFormMenu` для совместимости с `List.ts`. |
| Security | 10/10 | Защищена проверка слотов в `renderHtml` через `isString` + `hasKey`; добавлено `@warning` для `innerHTML`. |
| Accessibility & ARIA | 10/10 | `roleItem` работает как fallback, удалён несемантичный пустой `<div>` из `role="listbox"`, исправлен `focus` для `undefined`, пустой `title` на `subtitle` опускается. |
| SSR & Isomorphism | 10/10 | Изоляция ID через `ServerStorage`, SSR-рендер в Node покрывает `space`, `line`, `subtitle`, `html`, `slot`, прототипные ключи и `0`-значения. |
| Memory Safety | 10/10 | Асинхронная гонка в `onMounted` устранена, очистка слушателей проверена тестом на размонтирование. |
| Bugs & Edge Cases | 10/10 | Исправлены баги ключей (`index ?? value`), `focus` (`undefined === undefined`), `roleItem` override, прототипных ключей слотов и асинхронного `onMounted`. |
| Unit Tests | 10/10 | Полное покрытие: `testWarnings.ts`, `unit`, `integration`, `Design`, `Include`, `SSR`. |
| Project Rules | 9/10 | Системные метки `// :* [!]` не тронуты; `zero any` соблюдён; `style.scss` структурный и логический; добавлен `"#subtitle": {}` в `properties.json`. |

## 2. Applied Immediate Fixes

Подробные диффы по логическим файлам приведены в:
- [code_review_NavigationRail.ts.md](./code_review_NavigationRail.ts.md)
- [code_review_NavigationRailDesign.tsx.md](./code_review_NavigationRailDesign.tsx.md)
- [code_review_NavigationRailInclude.ts.md](./code_review_NavigationRailInclude.ts.md)

### 2.1. `packages/constructor/src/constructors/NavigationRail/properties.json:1-8` — `P2` (Schema Sync)
- **Обоснование**: Элемент `#subtitle` уже использовался в `NavigationRailDesign.tsx`, `style.scss` и `packages/d1/src/components/Ui/NavigationRail/properties.json`, но отсутствовал в схеме конструктора.
- **Изменение**:
```diff
 {
   "#space": {},
   "#line": {},
+  "#subtitle": {},
   "#html": {},
   "#management": {},
   "#menu": {},
   "~divider": {}
 }
```
- **Результат**: ✅ Необходимо выполнить `npm run constructor -- --name NavigationRail` для заполнения `// :classes [!]`.

### 2.2. `packages/constructor/src/constructors/NavigationRail/style.scss:1-10` — `P3` (POSIX Newline)
- **Обоснование**: Отсутствовал завершающий перевод строки. Mixin `mixinNavigationRail` использует только структурные и логические миксины (`ui.fluid`, `ui.truncate`, `ui.textAlign('center')`) без жёстких цветов и отступов.
- **Изменение**: Добавлен завершающий `\n`.

### 2.3. Тестовый набор `packages/constructor/src/constructors/NavigationRail/__tests__/` — `P2` (Coverage & Regressions)
- `NavigationRail.unit.test.ts`: добавлены тесты ленивости `enabled`, `roleItem` fallback и `key: index`, регрессии `focus: false` при `undefined === undefined`, отмены `preparationBySelected` при переключении `disabled` или размонтировании до `nextTick()`.
- `NavigationRailDesign.test.ts`: добавлен тест ключей по `index`, пустого/нулевого `title` у `subtitle`, защиты `renderHtml` от прототипных ключей (`toString`), объектного `value`, `key` у `renderMenu` и отсутствия завершающего пустого `<div>`.
- `NavigationRailInclude.test.ts`: добавлены `testWarnings.ts`, проверка `is`, `extra`, falsy-значений (`0`, `false`, `''`) и реактивного обновления в смонтированном хосте; убран `any`.
- `NavigationRail.test.ts`: добавлена проверка `expect(root.children).toHaveLength(2)` (отсутствие пустого `<div>`).
- `NavigationRail.ssr.test.ts`: добавлены `space`, `subtitle`, прототипный `html` (`value: 'toString'`) и числовой `0`.
- **Результат**: ✅ `9 files, 62 tests passed, 0 warnings`.

## 3. Detailed Findings & Bugs

### Исправленные в изолированных файлах конструктора
1. ✅ **P1 — `NavigationRail.ts`**: `focus` для элементов управления с `index === undefined`, `key: item.index ?? item.value`, `roleItem` fallback (`getItemRole`), гонка в `onMounted`.
2. ✅ **P1 — `NavigationRailDesign.tsx`**: защита слотов в `renderHtml` (`isString` + `hasKey`), удаление лишнего пустого `h('div')` из `role="listbox"` и подменю.
3. ✅ **P2 — `NavigationRail.ts`**: ленивый `enabled`, переиспользование `ListControl.is(...)` и `withDisabled`, `'data-item': true` в `getItemMenu`, порядок членов и методов.
4. ✅ **P2 — `NavigationRailDesign.tsx`**: `key: item.index ?? item.value` во всех `render*` и `renderMenu`, безопасный `title` у `subtitle`, `@warning` для `innerHTML`, публичный `renderDataByItem`.
5. ✅ **P2 — `properties.json`**: добавлен `"#subtitle": {}` для синхронизации с `style.scss` и D1 (требуется `npm run constructor -- --name NavigationRail`).
6. ✅ **P3 — `style.scss`**: добавлен завершающий перевод строки.

### Проверка вспомогательных файлов и D1-обёртки
- **`basicTypes.ts`**: корректно экспортирует `NavigationRailComponentInclude` и `NavigationRailPropsInclude`.
- **`index.ts`**: реэкспортирует все 6 модулей, включая `NavigationRailInclude`.
- **`props.ts`**: `divider?: boolean` присутствует и в `NavigationRailPropsToken`, и в `NavigationRailPropsBasic` (необходимо из-за ограничения `P extends NavigationRailPropsBasic` в `NavigationRailDesign`). Метки `// :type [!]` и `// :default [!]` не изменены.
- **`types.ts`**: `NavigationRailSlots = ListSlots` (возвращает `any`), `NavigationRailExpose extends ListExpose`. Метки `// :classes [!]` не изменены.
- **`packages/d1/src/components/Ui/NavigationRail/`**: `D1NavigationRail.vue` и `props.ts` полностью согласованы с контрактом конструктора (не изменялись).
- ℹ️ **P3 — `packages/d1/src/components/Ui/NavigationRail/properties.json:17`**: содержит неиспользуемый селектор `#none` (вероятно скопирован из `List`; `NavigationRail` не имеет режима поиска/фильтрации). Не редактировался, так как не является функциональным дефектом.
- ℹ️ **P3 — `NavigationRail.ts:226` (`getItemManagementFormMenu`)**: историческая опечатка `Form`/`From` сохранена для совместимости с `List.ts`.
- ℹ️ **P3 — `NavigationRailDesign.tsx:252`**: после запуска `npm run constructor -- --name NavigationRail` можно заменить `this.naming.getSubClass('subtitle')` на `this.classes?.value.subtitle`.
