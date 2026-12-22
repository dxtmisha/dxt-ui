# Код-ревью файла: `InputImageDesign.tsx` (`packages/constructor/src/constructors/InputImage/InputImageDesign.tsx`)

## 1. Executive Summary & Quality Score

- **Оценка:** **96 → 100 / 100 (A)**
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `0` `P2`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Чистая сборка VNode через `DesignConstructorAbstract` |
| Dependencies & Usages | A | Только `InputImage` и типы |
| Modernity vs Legacy | A | `mergeProps`, единый `expose.toFocus` |
| Component / Class / Hook Design | A | Порядок членов соблюдён (`renderBody` → `initClasses`, `initExpose`, `initRender`, `initStyles`) |
| Security | A | Безопасный рендеринг |
| Accessibility & ARIA | B | Пробрасывает `this.item.aria` (дефект внутри `InputImage.ts:311` и `style.scss`) |
| SSR & Isomorphism | A | Проверено `InputImage.ssr.test.ts` (`1/1`) |
| Memory Safety | A | `expose.clear` делегирует в `this.item.clear`, освобождая `files.file.value` |
| Bugs & Edge Cases | A | Повторно проверяет `hasImage()`/`disabled`/`readonly` в `renderBody` и `initRender` |
| Unit Tests | A | `InputImageDesign.test.ts` (`2/2` зелёные) |
| Project Rules | A | Системные метки `// :classes [!]` не нарушены, двуязычный JSDoc |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. [InputImageDesign.tsx:137](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageDesign.tsx#L137) — **`P3` RESOLVED (2026-12-22):** `clear: this.item.clear`.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P3` (удержание ссылки `File` в памяти при `clear()`):** [InputImageDesign.tsx:137](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageDesign.tsx#L137) — `clear: () => this.item.i('event').onClear()` очищает `value.item.value`, но не вызывает `this.item.i('files').file.value = undefined`.
- **`P3` (дублирование условия показа `actions`):** проверка `hasImage() && !disabled && !readonly` дублируется в `InputImage.ts:92` и `InputImageDesign.tsx:165-167`. Оставлено намеренно, так как `canCreate` выполняется один раз, а `initRender` — реактивно.
