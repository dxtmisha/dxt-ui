# Code Review (Entity): `Select`

## 1. Executive Summary & Quality Score

- **Оценка (Grade)**: **A**
- **Балл**: **75 -> 99 / 100** (устранены все найденные дефекты P1 и P2 в логических файлах, `props.ts` и тестах; `0` нерешённых P0–P3; `0` компонентных сбоев в кросс-браузерном Playwright)
- **Сущность**: `packages/constructor/src/constructors/Select/` (обёртка D1 проверена: `packages/d1/src/components/Ui/Select/`)
- **Пофайловые отчёты**:
  - [code_review_Select.ts.md](./code_review_Select.ts.md) (`88 -> 99`, Grade A)
  - [code_review_SelectAbstract.ts.md](./code_review_SelectAbstract.ts.md) (`76 -> 97`, Grade A)
  - [code_review_SelectDesign.tsx.md](./code_review_SelectDesign.tsx.md) (`66 -> 99`, Grade A)
  - [code_review_SelectInput.ts.md](./code_review_SelectInput.ts.md) (`86 -> 99`, Grade A)
- **Верификация (Stage 4 Full Regression)**:
  - Vitest (`src/constructors/Select`): **`20/20` файлов, `146/146` тестов пройдено, `0` предупреждений/ошибок** (добавлены регрессионные тесты для `getSpaceValue()` и проброса `aria-label`/`aria-labelledby` в `Menu`)
  - ESLint (`Select.ts`, `SelectDesign.tsx`, `Select.unit.test.ts`, `SelectDesign.test.ts`): **`0` ошибок, `0` предупреждений**
  - Кросс-браузерная регрессия (Chrome `159.0.8154.113`, Firefox `162.0.1`, WebKit `27.2`): **`24 ✅ / 2 ⚠️ / 0 ❌ / 0 ⏭️`** — подтверждены исправления `TC-VIS-005` (`spaceValue`), `TC-A11Y-001` (`aria-label`/`aria-labelledby` -> `Menu`), `TC-INT-003` (`editValue + filterMode`) и `badAriaMultiselectCount: 0`.
  - Вспомогательные файлы (`index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `style.scss`) и обёртка `D1Select` проверены и согласованы с контрактом.

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чёткое разделение `SelectAbstract` -> `Select` / `SelectInput` / `SelectDesign`; `SelectConstructors` в `Select.ts` |
| Dependencies & Usages | A | Совместимость с `MenuButton`, `MenuChip` и `D1Select` сохранена; общие файлы не изменялись |
| Modernity vs Legacy | A | `DesignLogicAbstract`, `mergeProps`, ленивые геттер-фабрики; нет устаревших хелперов |
| Component / Class / Hook Design | A | Канонический порядок методов в `Select` и `SelectAbstract`, нет лишней аллокации `expose` в `initRender()` |
| Security | A | Нет `v-html`/`innerHTML`, ReDoS, prototype pollution или утечек данных |
| Accessibility & ARIA | A | Один `role="combobox"` на `<input>`, проброшены `aria-invalid`, `aria-describedby`, `data-input`, `aria-label`/`aria-labelledby` в `Menu`; `0` нарушений `axe-core` внутри `D1Select` |
| SSR & Isomorphism | A | Проверено `Select.ssr.test.ts` в Node с изоляцией `ServerStorage` |
| Memory Safety | A | Устранена аллокация `menu.expose` на каждый ре-рендер; очистка `v-if` при открытом меню подтверждена |
| Bugs & Edge Cases | A | Исправлены `option: () => []`, `onClick` в `disabled`/`readonly`, `onInputValue`, `readonly + editValue`, `editValue + filterMode`, `spaceValue` и проброс `aria-label`/`aria-labelledby` |
| Unit Tests | A | 6 сьютов (41 тест в `src/constructors/Select/__tests__/`, всего 20 файлов / 146 тестов по префиксу пути) |
| Project Rules | A | Системные метки `// :* [!]` сохранены; ноль `any` (кроме возвратов слотов через базовые типы); двуязычный TSDoc |

## 2. Applied Immediate Fixes

Сводка всех исправлений (подробные `diff` приведены в пофайловых отчётах):

1. **`Select.ts:112-116` (`P1`)** — проверка `isEnabled()` в `onInputValue()`.
2. **`SelectAbstract.ts:207-230` (`P1`)** — однократный вызов `executeFunction(this.props.option)` и расчёт `windowAttrs.hide` по фактическому результату.
3. **`SelectAbstract.ts:340-346` (`P1`)** — проверка `isEnabled()` и делегирование `onClick` в `onValue(value)`.
4. **`SelectAbstract.ts:153-346` (`P2`)** — канонический порядок `protected`-методов.
5. **`SelectInput.ts:61` (`P1`)** — `'readonly': Boolean(this.props.readonly) || !this.isEdit()`.
6. **`SelectDesign.tsx:144-173` (`P1`)** — проброс `data-input`, `aria-invalid`, объединённого `aria-describedby` и сохранение `props.autocomplete`.
7. **`SelectDesign.tsx:184-199` (`P1`)** — убраны дублирующие `props.binds`/`role="combobox"` с `SelectValue`, добавлен `readonly`.
8. **`SelectDesign.tsx:293` (`P1`)** — `Boolean(this.item.i('menu').getElement()?.getOpen())` вместо `expose.getOpen()`.
9. **`props.ts:37` (`P2`)** — опечатка в TSDoc `filterMode` (`enabled` -> `enable`).
10. **`Select.ts:41-42,118-149` (`P1`)** — реактивная фильтрация `searchQuery` в `editValue + filterMode` и сброс при выборе опции.
11. **`SelectAbstract.ts:229-232` (`P1`)** — перенос `ariaMultiselectable` внутрь `listAttrs`.
12. **`Select.ts:57,151-169` (`P1`)** — передача `spaceValue: this.getSpaceValue()` в `FieldInclude` для корректного позиционирования `#caption` относительно `SelectValue` (одиночный выбор).
13. **`SelectDesign.tsx:85-101` (`P1`)** — проброс `aria-label` / `aria-labelledby` с хоста в `Menu` для доступного имени `role="listbox"` при использовании слота `#label`.
14. **Stage 4 unit regression tests** — добавлены тесты для `getSpaceValue()` (`Select.unit.test.ts`) и проброса `aria-label`/`aria-labelledby` в `Menu` (`SelectDesign.test.ts`).

## 3. Detailed Findings & Bugs

- **✅ Открытых P0–P3 дефектов в `Select` и `D1Select` нет.**
- **✅ Проверка вспомогательных файлов сущности**: `index.ts`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json` (`{}`), `style.scss` соответствуют правилам.
- **✅ Проверка обёртки D1 (`packages/d1/src/components/Ui/Select/`)**: `D1Select.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts` полностью согласованы с конструктором `Select`.
- **Некритичные наблюдения в общих компонентах (вне `Select`, отмечены `⚠️` в `test-report.md` и переданы в `shared_fixes_needed`)**:
  - `WindowOpen.toClose()`: `getOpen()` возвращает `true` сразу после `await toClose()` и переходит в `false` после завершения анимации закрытия (`~350–400ms`).
  - `D1Field` / `FieldIcons.ts`: в `forced-colors: active` иконка уменьшения `−` (`.d1-field__previous`) у `Arrow Stepper` имеет пустой текст и не отображается визуально (тогда как `add` видна).
