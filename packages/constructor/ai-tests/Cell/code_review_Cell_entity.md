# Код-ревью: сущность `Cell`

- **Каталог**: [Cell](../../src/constructors/Cell) (UI-обёртка: [D1Cell](../../../d1/src/components/Ui/Cell))
- **Состав**: 3 файла с логикой (`Cell.ts`, `CellDesign.tsx`, `CellInclude.ts`), вспомогательные файлы (`basicTypes.ts`, `index.ts`, `properties.json`, `props.ts`, `style.scss`, `types.ts`) и 6 тестовых наборов (`__tests__/*`)

## 1. Итог и оценка качества

- **Оценка**: **`C (79/100)` → `A (100/100)`** (все открытые замечания из предыдущего цикла и нового аудита закрыты, статус `Fast Track`)
- **Вердикт**: Нерешённых `P0`–`P2` нет. Пакеты `@dxtmisha/constructor` и `@dxtmisha/d1` пересобраны без ошибок, все юнит-, интеграционные, SSR-тесты, тесты потребителей (`Accordion`, `Surface`) и кросс-браузерная проверка (Chromium, Firefox, WebKit) пройдены.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чёткое разделение: оркестратор `Cell`, рендерер `CellDesign`, адаптер встраивания `CellInclude`. |
| Dependencies & Usages | A | Прямые зависимости (`EnabledInclude`, `EventClickInclude`, `LabelInclude`, `DescriptionInclude`, `CaptionInclude`, `AriaStaticInclude`, `IconTrailingInclude`, `ProgressInclude`, `RippleInclude`, `SkeletonInclude`, `getClassTagAStatic`) проверены; потребители `Accordion` и `Surface` работают без регрессий. |
| Modernity vs Legacy | A | `ConstrItems`, `mergeProps`, `canCreate`, `callInstance`. |
| Component / Class / Hook Design | A | Порядок членов классов в `Cell.ts`, `CellDesign.tsx`, `CellInclude.ts` соответствует стандарту; ленивое создание `ripple` учитывает `isDynamic`. |
| Security | A | Нет небезопасных DOM-инъекций (`v-html`/`innerHTML`); XSS-последовательности в `label`/`description`/`caption` экранируются. |
| Accessibility & ARIA | A | Недоступные ссылки (`disabled`/`readonly`/`loading`) теряют `href` и получают `role="link"` + `aria-disabled="true"`; выбранные ячейки выставляют `aria-selected` (для ролей выбора) или `aria-current`; `axe-core` на стенде `D1Cell` подтвердил отсутствие нарушений компонента. |
| SSR & Isomorphism | A | `Cell.ssr.test.ts` (2/2) проходит в Node без DOM-глобалов. |
| Memory Safety | A | Утечек слушателей/таймеров/наблюдателей нет. |
| Bugs & Edge Cases | A | Убрано мёртвое правило `&--dividerLabel__context` в `style.scss`; проверены `0`, отрицательные числа, Unicode и перенос длинных строк. |
| Unit Tests | A | `Cell` (6 файлов, 51/51), `Accordion` + `Surface` (11 файлов, 74/74) — всего 17/17 файлов, 125/125 тестов. |
| Project Rules | A | `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`, `index.ts` соответствуют системным меткам и правилам нейминга/слотов (`any`). |

### Поток данных

`CellProps` + `CellSlots` → `Cell` (вычисление `tag`, `role`, `aria`, `binds`, `classes`, `classesSub` и ленивая координация `Include`-зависимостей) → `CellDesign` (сборка VNode корневого элемента, `icon`, `context` (`label` + `caption` + `description`), `contextTrailing`, `body`, `ripple`, `progress`). Встраивание в `Surface` идёт через `CellInclude` (маппинг `#label -> #default` и объединение `cellAttrs`), в `Accordion` — через `AccordionHead` и слот `head` в `MotionTransform`.

### Отчёты по файлам

| Файл | Оценка | Роль |
| --- | :---: | --- |
| [Cell.ts](./code_review_Cell.md) | 83 → 100 | оркестратор логики, ARIA, тегов и привязок |
| [CellDesign.tsx](./code_review_CellDesign.md) | 98 → 100 | рендерер VNode, классов и слотов |
| [CellInclude.ts](./code_review_CellInclude.md) | 98 → 100 | встраивание `Cell` в родительские компоненты |

## 2. Применённые исправления (`P2` и не поведенческие `P1`)

1. **`src/constructors/Cell/Cell.ts:254-258` (`P1`, Accessibility / ARIA)** — Недоступной ссылке (`to`/`href` + `disabled`/`readonly`/`loading`), у которой удалён `href`, добавлен `role="link"`, чтобы `aria-disabled="true"` не висел на элементе с неявной ролью `generic`.
2. **`src/constructors/Cell/Cell.ts:142` (`P2`, Lazy Instantiation)** — В `canCreate` для `ripple` добавлена проверка `&& this.i('enabled').isDynamic`, чтобы статические ячейки (`dynamic: false`) не создавали `RippleInclude` при рендере.
3. **`src/constructors/Cell/CellDesign.tsx:75-217` (`P2`, Project Rules)** — Публичные методы `renderContext`, `renderTrailing`, `renderBody` перенесены выше защищённых методов `init*`.
4. **`src/constructors/Cell/CellInclude.ts:191-194` (`P2`, Hygiene)** — Удалены избыточные `?? (superBinds.* as string | undefined)` в `toBinds()`.
5. **`src/constructors/Cell/style.scss:4-25` (`P2`, Dead Code & Button Reset)** — Удалён нерабочий вложенный селектор `&--dividerLabel { &__context { ... } }` (ранее строки `104-110`, компилировался в несуществующий класс `.d1-cell--dividerLabel__context`, тогда как реальные модификаторы `dividerLabel` генерируются из `properties.json`), а также добавлен сброс нативных стилей `<button>` (`box-sizing: border-box`, `background-color: transparent`, `border-width: 0` и `&:where(button)` с `width: 100%`, `padding: 0`, `font: inherit`, `letter-spacing: inherit`, `text-align: inherit`, `appearance: none`) без повышения специфичности.
6. **`src/constructors/Cell/properties.json:34` (`P3`, Hygiene)** — Удалён лишний символ `'` в значении `"border-color": "{??borderColor}"`.
7. **Тесты и стенд**:
   - `src/constructors/Cell/__tests__/Cell.aria.test.ts` — добавлена проверка `role="link"`, `aria-disabled="true"` и отсутствия `href` для `disabled`/`readonly`/`loading` ссылок.
   - `src/constructors/Cell/__tests__/Cell.unit.test.ts` — добавлена проверка ленивого создания `ripple` при `dynamic: false` vs `dynamic: true`.
   - `packages/demo/src/pages/components/DemoCellPage.vue` — добавлены `Blocked Disabled Link`, `Blocked Loading Link`, `Selected Role Option` (`role="option"` + `selected`), обёрнуты `listitem`/`menuitem`/`option` в семантические контейнеры `list`/`menu`/`listbox`, устранено расхождение `label-content-name-mismatch` у примера с `labelId`/`descriptionId`.

### Quality Gate

- `npx eslint packages/constructor/src/constructors/Cell packages/demo/src/pages/components/DemoCellPage.vue` — `0` ошибок/предупреждений.
- `npx vitest run packages/constructor/src/constructors/Cell packages/constructor/src/constructors/Accordion packages/constructor/src/constructors/Surface` — `17/17` файлов, `125/125` тестов.
- `npm --prefix packages/constructor run build` (`vue-tsc -b && vite build`) — успешно (exit `0`).
- `NODE_OPTIONS=--max-old-space-size=8192 npm --prefix packages/d1 run build` (`vue-tsc -b && vite build`) — успешно (exit `0`).
- Визуальный и функциональный прогон: [test-report.md](./test-report.md) (`16/16` ✅, Chromium + Firefox + WebKit).

## 3. Подробные находки (`P0`–`P3`)

Нерешённых `P0`–`P2` нет.

- **`P3` (`src/constructors/Cell/Cell.ts:260-262`)**: При одновременных `tag="button"` и `dynamic: true` выставляются избыточные `role="button"` и `tabindex="0"`.
