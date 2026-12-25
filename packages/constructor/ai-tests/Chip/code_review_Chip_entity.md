# Код-ревью: сущность `Chip`

- **Каталог**: [Chip](../../src/constructors/Chip) (UI-обёртка: [D1Chip](../../../d1/src/components/Ui/Chip))
- **Состав**: 3 файла с логикой (`Chip.ts`, `ChipDesign.tsx`, `ChipInclude.ts`), вспомогательные файлы (`basicTypes.ts`, `index.ts`, `properties.json`, `props.ts`, `style.scss`, `types.ts`) и 6 тестовых файлов (`__tests__/*`)

## 1. Итог и оценка качества

- **Оценка**: **`A (100/100)`** (`Fast Track`, открытых `P0`–`P3` нет)
- **Вердикт**: `Chip` образцово наследует `Button` (`Chip extends Button`, `ChipDesign extends ButtonDesign`, `style.scss` -> `@include button.mixinButton`, `properties.json` -> `link|button: "{d.button}"`, `defaultsChip` -> `tag: 'span'`). Все тесты, линтер и кросс-браузерные проверки пройдены.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Полное переиспользование `Button` без дублирования. |
| Dependencies & Usages | A | Зависимость `Button` проверена (`A 98/100`); потребители `ChipGroup`, `MenuChip`, `TableHeaderItem` проходят все тесты. |
| Modernity vs Legacy | A | Дженерики `ChipPropsBasic<Icon, Progress>`, `ComponentIncludeAbstract`. |
| Component / Class / Hook Design | A | `ChipInclude` сохраняет `ref` родителя (`hasInitElement = false`). |
| Security | A | XSS в `label` экранируется (`<img>`/`<script>` = `0`). |
| Accessibility & ARIA | A | `role="button"`, `tabindex="0"`, `aria-disabled="true"` на `span`, корректные `a`/`button`, `0` нарушений `axe-core` на `Chip` после правки стенда. |
| SSR & Isomorphism | A | `Chip.ssr.test.ts` (4/4) проходит в Node. |
| Memory Safety | A | Собственных таймеров/слушателей/observers нет. |
| Bugs & Edge Cases | A | Проверены `0`, `-42`, `3.14`, Unicode, XSS, узкий контейнер `180px`, IME composition. |
| Unit Tests | A | `Chip`, `ChipGroup`, `MenuChip`, `TableHeaderItem` — `19/19` файлов, `106/106` тестов. |
| Project Rules | A | `// :type [!]`, `// :default [!]`, `// :classes [!]` не нарушены, двуязычный TSDoc EN/RU, нет `any`. |

### Поток данных

`ChipProps` (по умолчанию `tag: 'span'`) + `ChipSlots` → `Chip` (унаследованная оркестрация `Button`: `label`, `icon`, `progress`, `ripple`, `skeleton`, `enabled`, `event`) → `ChipDesign` (наследует `ButtonDesign`). Встраивание в `MenuChip`, `TableHeaderItem` и `TableFlexHeaderItem` выполняется через `ChipInclude`.

### Отчёты по файлам

| Файл | Оценка | Роль |
| --- | :---: | --- |
| [Chip.ts](./code_review_Chip.md) | 100 | оркестратор (`extends Button`) |
| [ChipDesign.tsx](./code_review_ChipDesign.md) | 100 | рендерер (`extends ButtonDesign`) |
| [ChipInclude.ts](./code_review_ChipInclude.md) | 100 | встраивание в родительские конструкторы |

## 2. Применённые исправления (`P2` и не поведенческие `P1`)

1. **`src/constructors/Button/style.scss:19-30` (`P1`, Visual / Contrast — наследуется `Chip`)** — В `mixinButton` добавлены `color: inherit;` и `&:where(button) { font: inherit; letter-spacing: inherit; appearance: none; }`, чтобы `Chip` с `tag="button"` и `tag="a"` не получал системные цвета браузера (`#000000` и `#0000ee`), нечитаемые в тёмной теме.

На демо-стенде [DemoChipPage.vue](../../../demo/src/pages/components/DemoChipPage.vue) устранены 2 нарушения `axe-core`:
1. Добавлен `:aria-label="\`Container ${containerMode}\`"` на чипы в группе `Container Modes (All 10)` (`aria-command-name`).
2. Убран конфликтующий `aria-label="Custom labeled chip"` на чипе `Labeled Slot Chip` (`label-content-name-mismatch`).

### Quality Gate

- `npx eslint packages/constructor/src/constructors/Chip packages/demo/src/pages/components/DemoChipPage.vue` — `0` ошибок/предупреждений.
- `npx vitest run packages/constructor/src/constructors/Chip packages/constructor/src/constructors/ChipGroup packages/constructor/src/constructors/MenuChip packages/constructor/src/constructors/TableHeaderItem` — `19/19` файлов, `106/106` тестов.
- Визуальный и функциональный прогон: [test-report.md](./test-report.md) (`13/13` ✅, Chromium + Firefox + WebKit).

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
