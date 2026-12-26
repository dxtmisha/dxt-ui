# Code Review: `Tabs.ts`

## 1. Executive Summary & Quality Score

- **Файл:** `packages/constructor/src/constructors/Tabs/Tabs.ts`
- **Итоговый грейд:** **A**
- **Оценка:** `95 -> 99 / 100` (после автоисправлений P2)
- **Статус:** ✅ Готово (0 нерешённых дефектов P0–P2; зафиксировано P3-наблюдение по контракту `expose`)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистый оркестратор на `DesignLogicAbstract`, ленивые геттеры, `canCreate` для `tabsNavigation`, нет прокси-геттеров и пустых заглушек. |
| Dependencies & Usages | A | Алфавитный порядок `TabsConstructors` и `constructorItems`, ключи без суффикса `Constructor`. `TabsConstructors` объявлен в `Tabs.ts`. |
| Modernity vs Legacy | A | Использует `DesignLogicAbstract`, `ConstrItems`, строгие ленивые фабрики `() => this.i(...)`. |
| Component / Class / Hook Design | A | `TabsProps` заменён на `TabsPropsBasic` (согласовано с `TabsDesign`); `protected`-методы отсортированы по алфавиту (`onClick` -> `onClickTo` -> `onUpdateSelected`). |
| Security | A | Нет DOM-инъекций, динамических `RegExp` или работы с внешним HTML/URL. |
| Accessibility & ARIA | N/A | ARIA-атрибуты инкапсулированы в `TabsNavigation`, `TabItem` и `TabsDesign`. |
| SSR & Isomorphism | A | Нет обращений к `window`/`document` или модульному состоянию. |
| Memory Safety | A | Нет ручных подписок, таймеров или наблюдателей; жизненный цикл координируется `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | Ленивое создание `event`/`model`/`selected`/`motionAxis`/`tabsNavigation` работает корректно, включая `canCreate` + `callInstance`. |
| Unit Tests | A | Покрыт `Tabs.unit.test.ts` (6 тестов) + `testWarnings.ts` (включая `onClickTo`, DI, `canCreate`, числовой `0`). |
| Project Rules | A | Ноль `any`, явные возвращаемые типы, двуязычный TSDoc `English / Russian`, соблюдён порядок членов класса. |

## 2. Applied Immediate Fixes

### 1. Унификация типа пропсов: `TabsProps` -> `TabsPropsBasic`
- **Локация:** `packages/constructor/src/constructors/Tabs/Tabs.ts:16,50`
- **Severity:** `P2`
- **Категория:** Architecture & Typing Consistency
- **Обоснование:** `TabsDesign` параметризуется как `P extends TabsPropsBasic`, а `Tabs` не использует токен-пропсы из `TabsPropsToken`. Переход на `TabsPropsBasic` предотвращает несовместимость при будущем добавлении полей в `TabsPropsToken` и соответствует `constructor-architecture-and-scaffolding.md`.
- **Diff:**
```diff
-import type { TabsProps } from './props'
+import type { TabsPropsBasic } from './props'
...
-  TabsProps,
+  TabsPropsBasic,
```
- **Результат проверки:** `npx vitest run src/constructors/Tabs` и `npx eslint --fix` — 0 ошибок, 0 предупреждений.

### 2. Алфавитная сортировка `protected`-методов
- **Локация:** `packages/constructor/src/constructors/Tabs/Tabs.ts:119-141`
- **Severity:** `P2`
- **Категория:** Project Rules (Class Member Ordering)
- **Обоснование:** Внутри группы `protected` оставшихся методов `onClickTo` располагался раньше `onClick`. Отсортировано по алфавиту: `onClick` -> `onClickTo` -> `onUpdateSelected`.
- **Diff:**
```diff
-  protected readonly onClickTo = (options: EventClickValue): void => {
-    this.i('event').onClickTo(options)
-  }
-
   protected readonly onClick = (
     event: MouseEvent,
     options?: EventClickValue
   ): void => {
     this.i('event').onClick(event, options)
   }
 
+  protected readonly onClickTo = (options: EventClickValue): void => {
+    this.i('event').onClickTo(options)
+  }
```
- **Результат проверки:** `npx vitest run src/constructors/Tabs` и `npx eslint --fix` — 0 ошибок, 0 предупреждений.

## 3. Detailed Findings & Bugs

- **✅ P2 (`Tabs.ts:16,50`):** Использование `TabsProps` вместо `TabsPropsBasic` — исправлено.
- **✅ P2 (`Tabs.ts:119-141`):** Нарушение алфавитного порядка `protected`-методов (`onClickTo` перед `onClick`) — исправлено.
- **ℹ️ P3 (`Tabs.ts:56-62, 111-116`):** `EventClickInclude` создаётся с `(undefined, undefined, this.emits)`, поэтому `expose.getValue()` и `expose.getDetail()` всегда возвращают `undefined`. Поведение соответствует текущему контракту и тестам (`Tabs.unit.test.ts`, `TabsDesign.test.ts`, а также аналогичному использованию в `TabsNavigation.ts`); менять без согласования контракта не следует.
