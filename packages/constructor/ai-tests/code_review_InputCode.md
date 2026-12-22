# Код-ревью сущности: `InputCode` (`packages/constructor/src/constructors/InputCode`)

## 1. Executive Summary & Quality Score

- **Оценка сущности:** **99 → 100 / 100 (A)** (автоматическая сортировка методов в `InputCodeDesign.tsx`)
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `1` `P2` исправлен)

| Файл | Оценка | Примечание |
| --- | --- | --- |
| [InputCode.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCode/InputCode.ts) | 100 / 100 (A) | Оркестратор с 4 зависимостями, `aria`, `expose.toFocus` |
| [InputCodeDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCode/InputCodeDesign.tsx) | 98 → 100 / 100 (A) | `protected` методы отсортированы по алфавиту |

| Категория сущности | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактная обёртка над `InputCodeItemInclude`, `FieldLabelInclude`, `FieldMessageInclude` и `ModelInclude` |
| Dependencies & Usages | A | Зависимость `InputCodeItem` прошла ревью (`100 / 100 (A)`); `index.ts`, `props.ts`, `types.ts`, `properties.json`, `style.scss` и `D1InputCode.vue` согласованы |
| Modernity vs Legacy | A | `mergeProps`, `DesignLogicAbstract`, единый `toFocus(): void` |
| Component / Class / Hook Design | A | Системные метки `// :classes [!]`, `// :type [!]`, `// :style [!]` не нарушены |
| Security | A | Безопасный VNode-рендеринг; нативная отправка одного агрегированного скрытого поля `name` |
| Accessibility & ARIA | A | `role="group"`, корректные `aria-labelledby` (не пустой при `loading`-only) и `aria-describedby` |
| SSR & Isomorphism | A | Проверено `InputCode.ssr.test.ts` (`2/2`) |
| Memory Safety | A | Остановка `stopWatch`/`stopWatchLength` и сброс `items` при размонтировании |
| Bugs & Edge Cases | A | Покрыты `Backspace` с уплотнением без дублей событий, динамический `length`, `FormData`, `#label` слот |
| Unit Tests | A | `InputCode` (`4/4` файла) + `InputCodeItem` (`9/9` файлов) — **`13/13`, `87/87` тестов зелёные** |
| Project Rules | A | `eslint` (`0` ошибок), `vue-tsc -b packages/constructor packages/d1` (`0` ошибок) |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. [InputCodeDesign.tsx:147-220](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCode/InputCodeDesign.tsx#L147-L220) — защищённые методы отсортированы по алфавиту (`initClasses`, `initExpose`, `initRender`, `initStyles`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **Заметка `P3`:** [InputCode/basicTypes.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputCode/basicTypes.ts) пустой (стандартная заглушка `dxt-constructor`, оставлен без изменений).
