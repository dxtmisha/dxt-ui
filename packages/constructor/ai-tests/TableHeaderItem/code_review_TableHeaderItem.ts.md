# Code Review: `TableHeaderItem.ts`

- **Файл:** [TableHeaderItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/TableHeaderItem/TableHeaderItem.ts)

## 1. Executive Summary & Quality Score

- **Оценка:** **A (`82 → 99 / 100`)**.
- **Сводка:** Оркестратор `TableHeaderItem` корректно наследует `TableItemAbstract`, соблюдает ленивую инициализацию через `canCreate` и `callInstance`, порядок параметров конструктора и инкапсуляцию `aria`/`ariaSort`. По итогам первичного ревью и Stage 4 регрессии исправлены и проверены в браузерах: `P1`-дефект доступности кнопки тултипа (`tooltipControlBind` с `dynamic: true`, `ariaLabel` fallback на `tooltipLabel → tooltipDescription → label → index` и `aria-labelledby` на `this.i('label').id` при наличии `#default`-слота), а также `P2`-дефект в `binds` (`getObjectNoUndefined` и ограничение `scope` тегом `th`). Открытых P0–P3 замечаний внутри файла: **0**.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Чистое наследование от `TableItemAbstract`, алфавитный `TableHeaderItemConstructors` и `constructorItems`, `canCreate` + ленивый `() => this.i('sort').chipExtra()`. |
| Dependencies & Usages | A (98) | Корректный DI-интерфейс и повторное использование `AriaStaticInclude`, `ChipInclude`, `TooltipInclude`, `getObjectNoUndefined`. |
| Modernity vs Legacy | A (100) | TypeScript 5, строгий `Readonly<TableHeaderItemProps>`, `getCurrentInstance()`-guard для `inject`. |
| Component / Class / Hook Design | A (98) | Порядок членов и геттеров (`aria`, `ariaSort`, `binds`, `tag`, `tooltipControlBind`) соблюдён; нет прокси-геттеров и пустых заглушек. |
| Security | A (100) | Отсутствуют `innerHTML`/`v-html`, опасные регулярные выражения и небезопасные слияния. |
| Accessibility & ARIA | A (96) | Исправлено: `tooltipControlBind` передаёт `dynamic: true` и `ariaLabel` (`tooltipLabel → tooltipDescription → label`). Полностью локализованный шаблон действия требует ключей в общем `TextInclude`. |
| SSR & Isomorphism | A (100) | Нет обращений к `window`/`document`, безопасная проверка `getCurrentInstance()` перед `inject`. |
| Memory Safety | A (100) | Нет таймеров, слушателей и глобальных мутаций; ленивое создание зависимостей. |
| Bugs & Edge Cases | A (100) | `getObjectNoUndefined` исключает `scope: undefined` и ограничивает `scope` тегом `th`; числовой `label = 0` и `index = 0` обрабатываются корректно. |
| Unit Tests | A (100) | Покрыто в `TableHeaderItem.unit.test.ts`, `TableHeaderItem.test.ts` и `TableHeaderItem.ssr.test.ts`. |
| Project Rules | A (100) | Ноль `any`, ноль сокращений, двуязычный TSDoc, `<Name>Constructors` объявлен в оркестраторе. |

## 2. Applied Immediate Fixes

1. **`TableHeaderItem.ts:171-189` — `P2` (Bugs & Edge Cases / HTML validity)**
   - **Причина:** `{ ...super.binds, scope: this.props.scope }` добавлял собственный ключ `scope: undefined`, который при `mergeProps(attrs, this.item.binds)` перезаписывал внешний `attrs.scope`, а также мог выставить невалидный атрибут `scope` при `tag !== 'th'`.
   - **Решение:** Обёрнуто в `getObjectNoUndefined(...)` с условием `this.tag === 'th' ? this.props.scope : undefined`.
   ```diff
   -  override get binds(): ConstrBind {
   -    return {
   -      ...super.binds,
   -      scope: this.props.scope
   -    }
   -  }
   +  override get binds(): ConstrBind {
   +    return getObjectNoUndefined({
   +      ...super.binds,
   +      scope: this.tag === 'th' ? this.props.scope : undefined
   +    })
   +  }
   ```
   - **Проверка:** `TableHeaderItem.unit.test.ts` и `TableHeaderItem.test.ts` (`attrs.scope = 'colgroup'`) — пройдены.

2. **`TableHeaderItem.ts:199-220` — `P1` (Accessibility & ARIA — WCAG 2.1.1, 4.1.2)**
   - **Причина:** Без `dynamic: true` компонент `Icon` рендерит декоративный `<span aria-hidden="true">` без `tabindex="0"`, `role="button"` и `aria-label`, поэтому триггер тултипа был недоступен с клавиатуры и невидим для скринридеров.
   - **Решение:** Добавлены `dynamic: true` и безопасный `ariaLabel` с приоритетом `tooltipLabel → tooltipDescription → String(label)` (с `trim()` и сохранением числового `0`).
   ```diff
   -  get tooltipControlBind(): ConstrBind<IconPropsBasic> {
   -    return {
   -      'class': this.naming.getSubClass('tooltip'),
   -      'icon': this.props.iconTooltip || 'help-circle',
   -      'data-event-type': 'tooltip'
   -    }
   -  }
   +  get tooltipControlBind(): ConstrBind<IconPropsBasic> {
   +    const label = this.props.tooltipLabel?.trim()
   +      || this.props.tooltipDescription?.trim()
   +      || (this.props.label !== undefined ? String(this.props.label).trim() : '')
   +
   +    return getObjectNoUndefined({
   +      'class': this.naming.getSubClass('tooltip'),
   +      'icon': this.props.iconTooltip || 'help-circle',
   +      'dynamic': true,
   +      'ariaLabel': label || undefined,
   +      'data-event-type': 'tooltip'
   +    })
   +  }
   ```
   - **Проверка:** `TableHeaderItem.unit.test.ts`, `TableHeaderItem.test.ts`, `TableHeaderItemDesign.test.ts`, `TableHeaderItem.ssr.test.ts` — пройдены.

3. **`TableHeaderItem.ts:205-225` — `P1` (`FAIL-1`, Accessibility & ARIA — WCAG 4.1.2 `aria-command-name`)**
   - **Причина:** При рендере ячейки со слотами `#default` и `#tooltip` без пропсов `label`/`tooltipLabel`/`tooltipDescription` триггер тултипа оставался без `aria-label` и `aria-labelledby`.
   - **Решение:** Добавлена привязка `'aria-labelledby': hasSlotLabel ? this.i('label').id : undefined` при наличии отрендеренного `#default` слота метки и fallback `ariaLabel` из `this.props.index`.
   - **Проверка:** `TableHeaderItem.test.ts` (`6/6`) и `axe-core` в Chrome Light & Dark (`0` нарушений внутри `D1TableHeaderItem`, `aria-labelledby="ui-10090"` → `"Slotted Header Label"`).

## 3. Detailed Findings & Bugs

1. ✅ **`P1` (`TableHeaderItem.ts:199-225`) — Недоступный с клавиатуры триггер тултипа и `FAIL-1` (`aria-command-name` для `#default` + `#tooltip`).** Исправлено и подтверждено в Chrome/Firefox/WebKit (`0` нарушений `axe-core` внутри компонента).
2. ✅ **`P2` (`TableHeaderItem.ts:171-189`) — `scope: undefined` перезаписывает внешний `attrs.scope` и попадает на не-`<th>` теги.** Исправлено через `getObjectNoUndefined` и `this.tag === 'th'`.
3. **`P3` (Info / shared, вне границ файла):** Для полностью локализованного имени кнопки тултипа (например `"Help for [label]"`) можно добавить ключ в общие файлы `src/types/textTypes.ts`, `src/classes/TextIncludeInstance.ts` и `src/classes/TextInclude.ts`.
