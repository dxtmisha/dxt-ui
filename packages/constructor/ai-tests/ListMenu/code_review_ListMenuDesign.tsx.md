# Code Review: `ListMenuDesign.tsx`

- **Файл:** [ListMenuDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuDesign.tsx)
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых `P0`–`P3` замечаний.

## 1. Executive Summary & Quality Score

- **Итоговая оценка файла:** **A (94 → 100 / 100)**.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистый адаптер `DesignConstructorAbstract`, делегирующий рендер в `this.item.i('window').render(...)`. |
| Dependencies & Usages | A (100) | Корректно использует `mergeProps`, `ListMenu`, `WindowControlItem` и локальные типы. |
| Modernity vs Legacy | A (100) | Использует `mergeProps` вместо устаревших `toBind`/`toBinds`. |
| Component / Class / Hook Design | A (100) | Публичные `readonly renderHead` / `renderList` вынесены перед `protected initClasses` / `initExpose` / `initRender` / `initStyles`. |
| Security | N/A | Не содержит `v-html`/`innerHTML` или динамической генерации HTML. |
| Accessibility & ARIA | A (100) | Пробрасывает `WindowControlItem` (с ARIA-привязками контрола) в слот `#head` и атрибуты через `mergeProps` в `Window`. |
| SSR & Isomorphism | A (100) | Проверено `ListMenu.ssr.test.ts` (`2/2`) через `renderToString`. |
| Memory Safety | A (100) | Нет подписок, таймеров или наблюдателей; `ref` управляется внутри `WindowInclude`. |
| Bugs & Edge Cases | A (100) | Безопасно рендерится при отсутствии компонента `window`; не дублирует `ref: this.element` на обёртке `Window`. |
| Unit Tests | A (100) | `ListMenuDesign.test.ts` (`3/3`) проверяет `initClasses`, `initExpose`, `initRender` и отсутствие `window`. |
| Project Rules | A (100) | Блоки `// :classes [!]` не затронуты; добавлены `@template`-теги в TSDoc; строгий порядок членов класса. |

## 2. Applied Immediate Fixes

1. **`P2` — Упорядочивание членов класса и сортировка `protected init*`:** [ListMenuDesign.tsx:L76-L162](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuDesign.tsx#L76-L162)
   - **Категория:** Project Rules (Class Member Ordering)
   - **Обоснование:** Публичные arrow-свойства `renderHead` и `renderList` находились после `protected`-методов `init*`, а `initExpose` шёл перед `initClasses` и `initStyles` перед `initRender`.
   - **Diff:**
     ```diff
     -  protected initExpose(): EXPOSE { ... }
     -  protected initClasses(): Partial<CLASSES> { ... }
     -  protected initStyles(): ConstrStyles { ... }
     -  protected initRender(): VNode[] { ... }
     -  readonly renderHead = ...
     -  readonly renderList = ...
     +  readonly renderHead = ...
     +  readonly renderList = ...
     +  protected initClasses(): Partial<CLASSES> { ... }
     +  protected initExpose(): EXPOSE { ... }
     +  protected initRender(): VNode[] { ... }
     +  protected initStyles(): ConstrStyles { ... }
     ```
   - **Тесты:** `ListMenuDesign.test.ts` — `3/3 passed`, `npx eslint` — `0` ошибок.

2. **`P2` — Добавлены `@template`-теги в двуязычный TSDoc класса `ListMenuDesign`:** [ListMenuDesign.tsx:L20-L31](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuDesign.tsx#L20-L31)
   - **Категория:** Documentation (TSDoc)
   - **Обоснование:** Приведение TSDoc generic-класса к единому стандарту репозитория (аналогично `InputSearchDesign.tsx`).
   - **Тесты:** `npx eslint` — `0` ошибок.

## 3. Detailed Findings & Bugs

1. **✅ `P2` (Решено) — Нарушение порядка видимости методов (`public` после `protected`) и алфавитного порядка `init*`** ([ListMenuDesign.tsx:L76-L162](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuDesign.tsx#L76-L162)).
2. **✅ `P2` (Решено) — Отсутствовали `@template`-описания в TSDoc класса** ([ListMenuDesign.tsx:L20-L31](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenuDesign.tsx#L20-L31)).
