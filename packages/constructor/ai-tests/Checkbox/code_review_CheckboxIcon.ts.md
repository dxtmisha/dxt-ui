# Код-ревью: `CheckboxIcon` (`packages/constructor/src/constructors/Checkbox/CheckboxIcon.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **91 / 100 (B) → 99 / 100 (A)** (после безопасного не-поведенческого исправления `P1` и верификации тестами)
- **Гейт:** **Fast Track для файла** (`0` `P0`, `0` нерешённых `P1` в самом файле; уточнение по `indeterminate && !boolean` вынесено в `CheckboxDesign` / общую сущность как `P3`/вопрос)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Узкая ответственность: разрешение привязки иконки отмеченного/неопределённого состояния |
| Dependencies & Usages | A | Использует `ProgressInclude.is(this.props)` (статический предикат без циклов) и `import type` для соседей |
| Modernity vs Legacy | A | Использует `getBind` из `@dxtmisha/functional`, ленивый геттер `value: () => FieldValueInclude<boolean>` |
| Component / Class / Hook Design | A | Строгий порядок членов (`constructor` -> `get item` -> `protected getIcon`) |
| Security | A | Нет небезопасного рендеринга/инъекций |
| Accessibility & ARIA | N/A | Формирует данные декоративной иконки (визуальный контейнер скрыт `aria-hidden="true"` в `CheckboxDesign`) |
| SSR & Isomorphism | A | Нет обращений к браузерным глобалам |
| Memory Safety | A | Нет состояния, подписок и таймеров |
| Bugs & Edge Cases | A | Исправлен конфликт `:loading="{ visible: false }"` с `ProgressInclude.is(this.props)` |
| Unit Tests | A | `CheckboxIcon.test.ts`: 8/8 тестов пройдено (добавлен кейс `{ visible: false }`) |
| Project Rules | A | Двуязычный JSDoc EN/RU, без сокращений и `any` |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. **`packages/constructor/src/constructors/Checkbox/CheckboxIcon.ts:8, 49` (`P1` не-поведенческий баг, `Bugs & Edge Cases`):**
   - **Проблема:** `getIcon()` проверял `!this.props.loading`. При передаче объектного состояния загрузки `:loading="{ visible: false }"` (скрытый спиннер) `ProgressInclude.is(this.props)` возвращает `false` и `EnabledInclude.isEnabled` остаётся `true`, однако `!this.props.loading` вычислялся в `false`, скрывая иконку галочки у отмеченного чекбокса.
   - **Исправление:** проверка заменена на переиспользование канонического предиката `!ProgressInclude.is(this.props)`.
   - **Дифф:**
     ```diff
     +import { ProgressInclude } from '../Progress'
      import type { CheckboxProps } from './props'
     ...
          if (
            this.value().boolean
     -      && !this.props.loading
     +      && !ProgressInclude.is(this.props)
          ) {
     ```
   - **Проверка:** `CheckboxIcon.test.ts` дополнен кейсом `{ visible: false }` — 8/8 тестов пройдено, `tsc`/`vue-tsc`/ESLint — 0 ошибок. *(Примечание: `packages/demo` потребляет собранный `./dist/`, поэтому до пересборки пакета в демо остаётся поведение прежней сборки.)*

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (дизайн-вопрос к контракту, `CheckboxIcon.ts:48-57`):** при `indeterminate: true` и `value.boolean === false` (`modelValue: false`) `getIcon()` возвращает `undefined` (это явно зафиксировано в JSDoc и существующем тесте `CheckboxIcon.test.ts`), из-за чего в браузере компонент выглядит идентично обычному пустому чекбоксу. Не изменялось автоматически, так как меняет текущую логику и падает на существующем тесте `CheckboxIcon.test.ts`.
