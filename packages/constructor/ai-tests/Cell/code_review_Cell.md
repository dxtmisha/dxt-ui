# Код-ревью: `Cell.ts`

- **Файл**: [Cell.ts](../../src/constructors/Cell/Cell.ts)
- **Сущность**: `Cell` (оркестратор логики компонента)
- **Зависимости**: `DesignLogicAbstract` (`@dxtmisha/functional`), `getClassTagAStatic` (`../../functions/getClassTagAStatic`), `AriaStaticInclude` (`../../classes/AriaStaticInclude`), `CaptionInclude` (`../../classes/CaptionInclude`), `DescriptionInclude` (`../../classes/DescriptionInclude`), `EnabledInclude` (`../../classes/EnabledInclude`), `EventClickInclude` (`../../classes/EventClickInclude`), `LabelInclude` (`../../classes/LabelInclude`), `IconTrailingInclude` (`../Icon`), `ProgressInclude` (`../Progress`), `RippleInclude` (`../Ripple`), `SkeletonInclude` (`../Skeleton`)

## 1. Итог и оценка качества

- **Оценка**: **`B (83/100)` → `A (100/100)`** (после исправлений)
- **Вердикт**: Исправлены `P1` (ARIA-роль недоступной ссылки `<a>` без `href`) и `P2` (ленивое создание `RippleInclude` только при активном `isDynamic`), открытых находок `P0`–`P2` нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Оркестратор `DesignLogicAbstract`: вся логика делегирована `Include`-классам через DI (`CellConstructors`). |
| Dependencies & Usages | A | Импорты и ключи `constructorItems` отсортированы по алфавиту, циклических зависимостей нет. |
| Modernity vs Legacy | A | Использует `ConstrItems`, ленивые геттеры `() => this.i(...)` и `callInstance`. |
| Component / Class / Hook Design | A | Порядок членов класса соблюдён (`constructorItems`, `constructor`, публичные геттеры, защищённые методы `is*` -> `get*`). |
| Security | A | Входящие данные не интерпретируются как HTML; небезопасных DOM-операций нет. |
| Accessibility & ARIA | A | Недоступная ссылка (`to`/`href` + `disabled`/`readonly`/`loading`) без `href` получает `role="link"` и `aria-disabled="true"`; `selected` даёт `aria-selected` для ролей выбора и `aria-current` для остальных. |
| SSR & Isomorphism | A | Классы, теги и ARIA вычисляются без обращения к браузерным API (`Cell.ssr.test.ts`). |
| Memory Safety | A | Собственных таймеров, слушателей и наблюдателей не создаёт. |
| Bugs & Edge Cases | A | Поведение `tag`, `role`, `aria` и `binds` проверено на граничных состояниях. |
| Unit Tests | A | `Cell.unit.test.ts` (6/6) и `Cell.aria.test.ts` (10/10) проходят после правок. |
| Project Rules | A | Двуязычный TSDoc EN/RU, нет `any`, нет сокращений, нет прокси-геттеров подклассов. |

## 2. Применённые исправления (`P2` и не поведенческие `P1`)

1. **`src/constructors/Cell/Cell.ts:254-258` (`P1`, Accessibility / ARIA)** — Недоступная ссылка (`to` или `href` с `disabled`/`readonly`/`loading`) теряет атрибут `href` в `binds` для блокировки открытия средней кнопкой/контекстным меню, при этом `role` оставался `undefined`, что превращало `<a>` без `href` в элемент с ролью `generic` и невалидным `aria-disabled="true"`. Для такого случая возвращается `role="link"`.

   ```diff
   -    if (this.tag === 'a') {
   -      return undefined
   -    }
   +    if (this.tag === 'a') {
   +      return (this.props.to || this.props.href) && !this.i('enabled').isEnabled
   +        ? 'link'
   +        : undefined
   +    }
   ```

   - **Тест**: `Cell.aria.test.ts` (10/10), пройдены.

2. **`src/constructors/Cell/Cell.ts:142` (`P2`, Lazy Instantiation / Performance)** — `canCreate` для `ripple` проверял только `RippleInclude.is(this.props)` (`!disabled && !readonly && !loading`), из-за чего на каждой статической ячейке (`dynamic: false`) при рендере создавался экземпляр `RippleInclude`, сразу возвращающий `[]`. Добавлена проверка `this.i('enabled').isDynamic`.

   ```diff
        ripple: {
          item: RippleInclude,
   -      canCreate: () => RippleInclude.is(this.props),
   +      canCreate: () => RippleInclude.is(this.props) && this.i('enabled').isDynamic,
          parameters: () => [
   ```

   - **Тест**: `Cell.unit.test.ts` (6/6), пройдены.

## 3. Подробные находки (`P0`–`P3`)

- **`P3` (`src/constructors/Cell/Cell.ts:260-262, 290-303`)**: При `tag="button"` и `dynamic: true` на нативный `<button>` добавляются избыточные `role="button"` и `tabindex="0"`. Не изменялось как штатное поведение `dynamic`-режима.
