# Code Review: `Bars.ts`

## 1. Executive Summary & Quality Score

- **Файл:** [Bars.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bars/Bars.ts)
- **Оценка:** **98 → 100 / 100 (`A`)**
- **Автоисправления:** исправлена проверка `icon` в `initItem` (по запросу пользователя).
- **Статус финализации:** Fast Track (`0` нерешённых `P0`/`P1`).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | 10/10 | Чистый оркестратор на `DesignLogicAbstract` с полным DI через `constructorItems` (`BarsConstructors`). |
| Dependencies & Usages | 10/10 | Корректные импорты из `@dxtmisha/functional`, внутренних `classes/` и соседних конструкторов. |
| Modernity vs Legacy | 10/10 | Актуальный синтаксис TypeScript и Vue 3 (`computed`, `mergeProps`, `Readonly`). |
| Component / Class / Hook Design | 9.5/10 | Хорошее разделение `initList`/`initItem`/`onClickBack`; `backBinds`, `barsBinds`, `actionBarsBinds` реактивны. |
| Security | 10/10 | Нет небезопасных DOM-операций, `v-html`, `eval` или пользовательских RegExp. |
| Accessibility & ARIA | 10/10 | `aria` getter возвращает `aria-live="polite"` только при `action.isPossible()`; кнопка «Назад» получает `aria-label` из `TextInclude`. |
| SSR & Isomorphism | 10/10 | Нет прямых обращений к `window`/`document`, глобального состояния или таймеров. |
| Memory Safety | 10/10 | Нет ручных слушателей, таймеров или наблюдателей. |
| Bugs & Edge Cases | 9.5/10 | Небольшая тонкость в `initItem` с проверкой `'icon' in item` (см. P3). |
| Unit Tests | 10/10 | Покрыт `Bars.test.ts` (6), `Bars.unit.test.ts` (12), `Bars.ssr.test.ts` (3) — все зелёные. |
| Project Rules | 10/10 | Двуязычный JSDoc, порядок членов класса соблюдён, сокращения отсутствуют, `any` нет. |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

- **[Bars.ts:280](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bars/Bars.ts#L280)** (`P3`, Edge Case): заменена проверка `item && 'icon' in item ? item.icon : this.props.buttonAttrs?.icon` на `item?.icon ?? this.props.buttonAttrs?.icon`, чтобы `{ icon: undefined }` не блокировал фолбэк. Проверка: `vitest` (`39/39`), `eslint`, `vue-tsc` — OK.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **P3 (Nit) — [Bars.ts:290](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Bars/Bars.ts#L290):**
  `key: \`${isAction ? 'action' : 'main'}Bar-${item?.value ?? key}\`` — при одинаковых `value` у двух кнопок в одном массиве `bars` возникнут дублирующиеся VNode-ключи. На практике обычно `value` уникальны.
