# Code Review: `TableFlex.ts`

- **Файл:** [TableFlex.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableFlex/TableFlex.ts)
- **Сущность:** `TableFlex` (контроллер флекс-таблицы, наследник `Table`)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (`88 → 100 / 100`)**.
- **Сводка проверок:**
  - Vitest (`src/constructors/TableFlex/__tests__`): **`4` файла, `22` теста пройдено, `0` предупреждений/ошибок** ✅.
  - ESLint (`--max-warnings=0`): **`0` ошибок, `0` предупреждений** ✅.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистое наследование от `Table` с переопределением тегов (`div` / `undefined`), ARIA-ролей и `captionBinds` без дублирования конвейера данных. |
| Dependencies & Usages | A (100) | Переиспользует `AriaStaticInclude`, `CaptionInclude`, `getElementId` из `@dxtmisha/functional` и базовый `Table`; циклических зависимостей нет. |
| Modernity vs Legacy | A (100) | Строгие TS-контракты, чистые геттеры без прокси и без устаревших хелперов. |
| Component / Class / Hook Design | A (100) | Порядок членов и геттеров строго соблюдён: `protected readonly captionElementId` → `aria` → `ariaSection` → `binds` → `bindsSection` → `captionBinds` → `captionId` → `tag*`. |
| Security | A (100) | Нет небезопасных DOM-операций, `v-html`, ReDoS и прототипных записей. |
| Accessibility & ARIA | A (100) | `role="table"` связывается с недекоративной подписью через `aria-labelledby`, а подпись получает `id` и `role="caption"`; `captionDecorative` корректно снимает связь. |
| SSR & Isomorphism | A (100) | `getElementId()` вызывается в инициализаторе поля (в фазе `setup()`), совместим с `initGetElementId(() => useId())` и `ServerStorage`; проверено в Node SSR. |
| Memory Safety | A (100) | Новых слушателей, таймеров или наблюдателей не создаётся; жизненный цикл полностью наследуется от `Table`. |
| Bugs & Edge Cases | A (100) | Корректно обрабатываются `caption: ''`, `undefined`, числовой `0`, слот `#caption`, `captionDecorative: true`; возвращаемые объекты `aria`/`binds`/`captionBinds` свежие. |
| Unit Tests | A (100) | `TableFlex.unit.test.ts` (`7/7`) покрывает теги, `defaultsTableFlex`, ленивость, `captionId`/`captionBinds`/`aria-labelledby`, все `8` DI-конструкторов, конвейер данных и изоляцию экземпляров. |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc `English / Russian`, проверка `CaptionInclude.is(...)` без лишней инстанциации `caption`. |

## 2. Applied Immediate Fixes

1. **`TableFlex.ts:1-118` — `P1` (Accessibility / WCAG 2.2 AA 1.3.1, 4.1.2 & SSR):**
   - **Проблема:** В `<div role="table">` дочерний `<div class="...__caption">` не даёт таблице доступного имени (в отличие от нативного `<table><caption>`). Ранее `get aria()` возвращал только `{ role: 'table' }` без `aria-labelledby`, а подпись не получала `id` и `role="caption"`.
   - **Решение:** Добавлено поле `protected readonly captionElementId: string = getElementId()` (безопасный вызов в `setup()`), геттеры `get captionId()` и `get captionBinds()`, а `get aria()` дополнен `...AriaStaticInclude.labelledby(this.captionId)`. Проверка наличия подписи использует статический предикат `CaptionInclude.is(this.props, this.slots)` с защитой от `this.props.captionDecorative`, не вызывая преждевременную инстанциацию `CaptionInclude`.
   ```diff
   -import type { ConstrBind } from '@dxtmisha/functional'
   +import { type ConstrBind, getElementId } from '@dxtmisha/functional'

    import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
   +import { CaptionInclude } from '../../classes/CaptionInclude'
    import { Table } from '../Table'
   @@
    export class TableFlex extends Table {
   +  /** Unique element ID for linking the caption to the flex table / Уникальный идентификатор элемента для связи подписи с флекс-таблицей */
   +  protected readonly captionElementId: string = getElementId()
   +
      get aria(): AriaList {
   -    return AriaStaticInclude.role('table')
   +    return {
   +      ...AriaStaticInclude.role('table'),
   +      ...AriaStaticInclude.labelledby(this.captionId)
   +    }
      }
   @@
   +  get captionBinds(): ConstrBind {
   +    const captionId = this.captionId
   +
   +    if (!captionId) {
   +      return {}
   +    }
   +
   +    return {
   +      id: captionId,
   +      ...AriaStaticInclude.role('caption')
   +    }
   +  }
   +
   +  get captionId(): string | undefined {
   +    if (
   +      CaptionInclude.is(this.props, this.slots)
   +      && !this.props.captionDecorative
   +    ) {
   +      return this.captionElementId
   +    }
   +
   +    return undefined
   +  }
   ```
   - **Тест:** `TableFlex.unit.test.ts` (`7/7`), `TableFlex.test.ts` (`7/7`), `TableFlexDesign.test.ts` (`4/4`), `TableFlex.ssr.test.ts` (`4/4`) — все пройдены ✅.

## 3. Detailed Findings & Bugs

1. ✅ **`P1` (`TableFlex.ts:1-118`, Accessibility / ARIA)** — Устранено отсутствие доступного имени у `<div role="table">` при наличии подписи (`caption` / `#caption`): добавлена SSR-безопасная связь `aria-labelledby` ↔ `id` + `role="caption"` с исключением для `captionDecorative: true` и поддержкой числового `0`.
2. **`P3` (Shared / `shared_fixes_needed` — `packages/constructor/src/types/roleTypes.ts`)** — Литерал `'caption'` (ARIA 1.2) отсутствует в объединении `RoleType` (работает за счёт `string` в типе); рекомендуется добавить `'caption'` в список литералов `RoleType`.

---

## Регрессия 2026-12-26

- Подключены `columnsWidth` → `--<design>-tableFlex-sys-columns` (CSS Grid `grid-template-columns`, fallback `minmax(0, 1fr)`) и `rowspan` → `--<design>-tableFlex-sys-columnsCount` (через `TableColumns.hasRowspan()`).
- В `TableFlex/style.scss` добавлен сброс `--??sys.columns: initial; --??sys.columnsCount: initial;` для вложенных таблиц и `display: grid` + `display: contents` для `[role="row"]` при наличии `data-rowspan >= 2`.
- **Проверки:** ESLint `0`, Vitest `TableFlex.unit.test.ts` **`10/10` ✅**. Оценка: **`A — 100 / 100`**.
