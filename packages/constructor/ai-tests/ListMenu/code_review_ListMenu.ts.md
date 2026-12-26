# Code Review: `ListMenu.ts`

- **Файл:** [ListMenu.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts)
- **Статус гейта:** **PASSED / FINALIZED** — `0` открытых `P0`–`P3` замечаний. Все выявленные дефекты устранены в корне.

## 1. Executive Summary & Quality Score

- **Итоговая оценка файла:** **A (81 → 100 / 100)**.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистый оркестратор `DesignLogicAbstract` с ленивыми `open` и `window` и DI через `ListMenuConstructors`. |
| Dependencies & Usages | A (100) | Удалена кросс-зависимость от `ListGroupOpen`; используется локальный `ListMenuOpen` и `WindowInclude`. |
| Modernity vs Legacy | A (100) | Убран некорректный cast `as WindowProps`; чистый TypeScript. |
| Component / Class / Hook Design | A (100) | Ключи `ListMenuConstructors` и `constructorItems` отсортированы по алфавиту (`open`, `window`), без прокси-геттеров и пустых заглушек. |
| Security | N/A | Не обрабатывает пользовательский HTML, URL или регулярные выражения. |
| Accessibility & ARIA | A (100) | Корректно передаёт `adaptive: 'menu'`, `role: 'menu'`, `ariaHaspopup: 'menu'`, `inert: false`, `autoTabIndex: false`, `closeOnEsc: false` для вложенного подменю. |
| SSR & Isomorphism | A (100) | `ListMenu.ssr.test.ts` (`2/2`) проходит без DOM-глобалов и предупреждений. |
| Memory Safety | A (100) | Жизненный цикл `ListMenuOpen` полностью управляется `DesignLogicAbstract`. |
| Bugs & Edge Cases | A (100) | Исправлено залипание открытого меню при контролируемом закрытии `props.open: true -> false` и устаревшее `binds.open: true` после закрытия начально открытого меню. |
| Unit Tests | A (100) | `ListMenu.unit.test.ts` (`6/6`) и `ListMenu.test.ts` (`4/4`) — 100% pass, `0` предупреждений. |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc `English / Russian`. |

## 2. Applied Immediate Fixes

1. **`P1` — Исправлено залипание `open` через замену `ListGroupOpen` на `ListMenuOpen`:** [ListMenu.ts:L7-L56](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts#L7-L56)
   - **Категория:** Bugs & Edge Cases
   - **Обоснование:** При `props.open = false` → ручное открытие (`onWindow({ open: true })`) → `props.open = true` → `props.open = false`, метод `ListGroupOpen.is()` возвращал `true || false = true`, из-за чего `Window` не получал `open: false` и не закрывался. Также при начальном `props.open = true` и закрытии пользователем `binds.open` оставался `true`.
   - **Diff:**
     ```diff
     -import { ListGroupOpen } from '../ListGroup'
      import { type WindowEmitOptions, WindowInclude, type WindowProps } from '../Window'
     +import { ListMenuOpen } from './ListMenuOpen'
     
      export type ListMenuConstructors = {
     -  open: typeof ListGroupOpen<ListMenuProps>
     +  open: typeof ListMenuOpen<ListMenuProps>
        window: typeof WindowInclude
      }
     
      open: {
     -  item: ListGroupOpen<ListMenuProps>,
     +  item: ListMenuOpen<ListMenuProps>,
        parameters: () => [this.props]
      },
      window: {
        item: WindowInclude,
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => ({
            adaptive: 'menu',
            axis: this.props.axis,
            role: 'menu',
            ariaHaspopup: 'menu',
     -      onWindow: (options: WindowEmitOptions) => this.i('open').onOpen({
     -        type: 'body',
     -        open: options.open
     -      })
     -    } as WindowProps),
     +      onWindow: (options: WindowEmitOptions) => this.i('open').set(options)
     +    }),
          undefined,
          this.emits
        ]
      }
     ```
   - **Тесты:** `ListMenu.unit.test.ts` (`6/6 passed`) и `ListMenu.test.ts` (`4/4 passed`).

2. **`P2` — Удалён небезопасный cast `as WindowProps` и фиктивный `{ type: 'body' }`:** [ListMenu.ts:L48-L54](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts#L48-L54)
   - **Категория:** Strict TS / Clean Code
   - **Обоснование:** `onWindow` не является полем `WindowProps` — каст `as WindowProps` маскировал несоответствие типов, тогда как `ComponentIncludeExtra<WindowProps>` уже принимает `Partial<ConstrBind<WindowProps>>`. Вызов `this.i('open').set(options)` также убирает лишнюю аллокацию `{ type: 'body', open: options.open }`.
   - **Тесты:** `npx eslint` — `0` ошибок; `vitest` — `100% pass`.

## 3. Detailed Findings & Bugs

1. **✅ `P1` (Решено) — Залипание `binds.open: true` при контролируемом и пользовательском закрытии** ([ListMenu.ts:L38-L56](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts#L38-L56)):
   - **Трассировка:** `props.open = false` → `onWindow({ open: true })` → `ListGroupOpen.open.value = true` → `props.open = true` → `props.open = false` → `ListMenu.binds.open` (`ListGroupOpen.is()`) возвращает `true || false = true` → `WindowOpen` watcher не видит перехода `true -> false` → окно остаётся открытым.
   - **Решение:** Введён `ListMenuOpen` (`DesignLifecycleAbstract`), синхронизирующий `open` с `props.open` через `watch` в `onMounted` и корректно сбрасывающий состояние при `set({ open: false })`.
2. **✅ `P2` (Решено) — Небезопасный cast `as WindowProps` и кросс-конструкторная зависимость от `ListGroupOpen`/`MotionTransformEmitOptions`** ([ListMenu.ts:L7-L55](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/ListMenu/ListMenu.ts#L7-L55)).
