# Code Review Entity: `MenuChip`

## 1. Executive Summary & Quality Score

- **Оценка**: **A** (`89 -> 98 / 100`)
- **Сущность**: `packages/constructor/src/constructors/MenuChip/` (+ сверка обёртки `packages/d1/src/components/Ui/MenuChip/`)
- **Проверенные логические файлы**:
  - [code_review_MenuChip.ts.md](code_review_MenuChip.ts.md) (`98 -> 98`)
  - [code_review_MenuChipDesign.tsx.md](code_review_MenuChipDesign.tsx.md) (`93 -> 98`)
- **Вспомогательные файлы**: `basicTypes.ts` (пуст), `props.ts`, `types.ts`, `properties.json`, `style.scss`, `index.ts`.
- **Сверка D1-обёртки**: `D1MenuChip.vue`, `props.ts`, `properties.json`, `styleToken.scss`, `index.ts` — полностью согласованы с контрактом конструктора, дефектов в D1 не найдено.
- **Тесты**: `4 files, 21 tests passed, 0 warnings` (unit, integration с parent feedback loop, design, SSR).

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | 99/100 | Чистое переиспользование `MenuTriggerAbstract` и `MenuTriggerDesignAbstract` совместно с `MenuButton`, локальный `MenuChipConstructors` в `MenuChip.ts`. |
| Dependencies & Usages | 98/100 | Все локальные контракты согласованы с `ChipInclude`, `MenuInclude` и `SelectAbstract`. Ранее зафиксированные межкомпонентные фиксы (`MenuInclude.ts`, `FieldElementInclude.ts`, `WindowOpen.ts`, `SelectAbstract.ts`) подтверждены в браузерной регрессии. |
| Modernity vs Legacy | 100/100 | Нет `toBind`/`toBinds`/`getRef`, используется `shallowRef` для `triggerElement` в базовом классе и чистая фабрика параметров. |
| Component / Class / Hook Design | 100/100 | Канонический порядок `protected` методов в `MenuChipDesign.tsx` (`trigger` -> `initClasses` -> `initExpose`), синхронный порядок spread в `initExpose()`. |
| Security | N/A | Текстовые узлы VNode без `v-html`/`innerHTML`, отсутствуют опасные URL и динамические `RegExp`. |
| Accessibility & ARIA | 98/100 | `props.binds` из `Menu`/`Window` пробрасывает `aria-haspopup`/`aria-expanded`, `onFocus`/`onBlur` и `disabled`/`form` на `<input type="hidden">` подключены. Блокировка меню при `readonly: true`, перенос фокуса `toFocus()` и отсутствие невалидного `ariamultiselectable` подтверждены в Chrome/Firefox/WebKit (`0` нарушений `axe-core` внутри компонента). |
| SSR & Isomorphism | 100/100 | Node SSR проходит без DOM-глобалов, с проверкой `disabled`, `form`, `value="0"`, пустого `labelSeparator` и изоляции `ServerStorage`. |
| Memory Safety | 100/100 | Нет утечек слушателей/таймеров; тест проверяет остановку реактивных эмитов после `unmount()`. |
| Bugs & Edge Cases | 98/100 | Открытых дефектов P0–P3 нет. Ранее выявленные общие баги (`MenuInclude.ts`, `FieldElementInclude.ts`, `WindowOpen.ts`, `SelectAbstract.ts`) устранены и перепроверены в регрессии. |
| Unit Tests | 97/100 | Расширены все 4 файла (`MenuChip.unit.test.ts`, `MenuChip.test.ts`, `MenuChipDesign.test.ts`, `MenuChip.ssr.test.ts`), добавлен parent feedback loop для `v-model`, тесты `readonly`/`disabled`, `toFocus()`, `initClasses()`, `initExpose()` и falsy-границ. |
| Project Rules | 100/100 | Ноль `any` (кроме возвращаемого типа `any` в `MenuChipSlots.default`), полная двуязычная TSDoc, системные метки `// :* [!]` сохранены, RTL-безопасные стили в D1 (`ui.marginRight`), ESLint `0` ошибок/предупреждений. |

## 2. Applied Immediate Fixes

1. **`packages/constructor/src/constructors/MenuChip/MenuChipDesign.tsx:72-104` (`P2`)** — переставлен `protected initClasses()` выше `protected initExpose()` по алфавиту и выровнен порядок spread в `initExpose()` (`value` -> `validation` -> `menu` -> `toFocus`) по образцу `MenuButtonDesign.tsx`.
2. **`packages/constructor/src/constructors/MenuChip/props.ts:15-19` (`P2`)** — добавлен отсутствующий двуязычный TSDoc комментарий для `MenuChipPropsBasic`.
   ```diff
   +/**
   + * Basic incoming properties for the MenuChip component.
   + *
   + * Базовые входящие свойства для компонента MenuChip.
   + */
    export type MenuChipPropsBasic<
   ```
3. **`packages/constructor/src/constructors/MenuChip/__tests__/*.test.ts`** — расширено покрытие:
   - `MenuChip.unit.test.ts`: добавлены тесты falsy-границ (`false`, `''`, `undefined`), реактивной конфигурации `Menu` (`autoClose`, `selectionStyle`, `readonly`/`disabled` при `disabled === undefined`) и `focus()`.
   - `MenuChip.test.ts`: добавлен `expose({ elementHtml })` в `InteractiveChip`, тест parent feedback loop для контролируемого `modelValue` (выбор -> `clear()` -> повторный выбор -> `toFocus()`) и тест блокировки событий/выбора при `disabled` и `readonly`.
   - `MenuChipDesign.test.ts`: добавлены тесты пустого `labelSeparator: ''`, пустого объекта `icon: {}`, атрибутов `disabled`/`form` и `elementHtml` на скрытом `<input type="hidden">`, методов `initExpose()` и `initClasses()` (смонтировано в `createApp`, чтобы не было предупреждения `useAttrs()`).
   - `MenuChip.ssr.test.ts`: добавлена проверка `disabled`, `form`, `value="0"` и отсутствия `.d1-menuChip__separator` при `labelSeparator: ''` в Node SSR.

- **Проверка**:
  - `npx vitest run src/constructors/MenuChip`: `4 passed (4), 21 passed (21), 0 warnings`.
  - `npx eslint --fix` по всем изменённым файлам `MenuChip`: `0` ошибок/предупреждений.

## 3. Detailed Findings & Bugs

### Состояние вспомогательных файлов и D1-обёртки
- **`properties.json`**: содержит только структурные подклассы `#label`, `#separator`, `#selected` (`needs_constructor_regen: false`).
- **`style.scss`**: пустой каркас `@mixin mixinMenuChip {}` с `@use "@dxtmisha/styles/properties" as ui;`.
- **`types.ts`**: `MenuChipExpose` наследует `ConstrExpose<HTMLDivElement, object>` (согласовано с `MenuTriggerDesignAbstract` и `MenuButtonExpose`; `renderInput()` привязывает `ref: this.element` к скрытому `<input type="hidden">`); `MenuChipSlots.default?(props: MenuControlItem): any` соответствует `ai-developer.md` #9; блок `// :classes [!]` синхронизирован с `properties.json`.
- **`index.ts`**: реэкспортирует `MenuChip`, `MenuChipDesign`, `props`, `types`, `basicTypes`.
- **`basicTypes.ts`**: пуст (нет дополнительных локальных типов или `*Include` контрактов).
- **`packages/d1/src/components/Ui/MenuChip/`**: `D1MenuChip.vue` корректно связывает `D1Menu`, `D1Chip`, `emits`, `classesToken`, `stylesToken` и `defineExpose(design.expose())`. `properties.json` наследует `main: "{d.menuChip}"`, использует токены `{sys.spacing.x}` и `{sys.opacity.primary.medium}`, `styleToken.scss` применяет RTL-безопасный `@include ui.marginRight` (`needs_d1_ui_regen: false`).

### Закрытые находки (0 открытых P0–P3)
- **✅ `P2` (`MenuChipDesign.tsx:72-104`)**: порядок методов `initClasses`/`initExpose` и spread в `initExpose()`. Исправлено.
- **✅ `P2` (`props.ts:15-19`)**: отсутствовал двуязычный TSDoc на `MenuChipPropsBasic`. Исправлено.
- **✅ `P1` (`packages/constructor/src/constructors/Menu/MenuInclude.ts`)**: приоритет `extra.disabled` при `readonly: true`. Исправлено и подтверждено в Chrome/Firefox/WebKit (`aria-expanded="false"`, `0` окон).
- **✅ `P1` (`packages/constructor/src/classes/Field/FieldElementInclude.ts:10`)**: `DIRECT_FOCUS_SELECTOR` расширен `[role="button"]` и `[tabindex]:not([tabindex="-1"])`. `toFocus()` подтверждён в Chrome, Firefox и WebKit.
- **✅ `P2` (`packages/constructor/src/constructors/Window/WindowOpen.ts:336`)**: guard `toOpen && this.props.hide` блокирует открытие пустой оболочки при `option=[]`. Подтверждено в Chrome, Firefox и WebKit (`aria-expanded="false"`, `0` окон).
- **✅ `P2` (`packages/constructor/src/constructors/Select/SelectAbstract.ts`)**: `ariaMultiselectable` перенесён в `listAttrs`. Отсутствие lowercase-атрибута `ariamultiselectable` и корректность `aria-multiselectable` на `role="listbox"` подтверждены в Chrome.
- **Регрессионный прогон Vitest (2026-12-26)**: `npx vitest run src/constructors/MenuChip` — `4 passed (4), 21 passed (21), 0 warnings`.
