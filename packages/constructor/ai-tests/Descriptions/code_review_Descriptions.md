# Код-ревью: `Descriptions.ts`

## 1. Резюме и оценка качества

- **Оценка**: **D (64/100) -> A (96/100)**
- **Файл**: [Descriptions.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts)
- **Назначение**: Логический оркестратор компонента `Descriptions` (управление зависимостями, колонками сетки, объединением колонок, ARIA-привязками, копированием и контекстом слотов).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Удалена мёртвая зависимость `icon: IconInclude`; оркестратор строго следует `DesignLogicAbstract`. |
| Dependencies & Usages | A | Устранён лишний рантайм-импорт `IconInclude`; все зависимости в `DescriptionsConstructors` и `constructorItems` отсортированы по алфавиту и реально используются. |
| Modernity vs Legacy | A | Используются `DesignLogicAbstract`, `callInstance`/`callInstanceBoolean`, CSS-переменные `this.naming.getStyle(...)`. |
| Component / Class / Hook Design | A | Порядок членов и методов соблюдён (`constructorItems` -> геттеры `aria`/`binds`/`classes`/`styles` -> `isItemCopied` -> `get*` -> `protected getLabelSlots`). |
| Security | A | Сырой HTML и опасные конструкции отсутствуют. |
| Accessibility & ARIA | B | Исправлена работа `#label` для `aria-labelledby`, но остаётся `P2`-замечание по `aria-label`/`aria-labelledby` на `<div>` без `role` и `P3` по одноимённым кнопкам копирования. |
| SSR & Isomorphism | A | Прямых обращений к DOM/браузерным API нет. |
| Memory Safety | A | Жизненный цикл дочерних зависимостей (`DescriptionsCopy`) управляется `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | Исправлены 2 объективных `P1`-бага: неработающий слот `#label` с дублированием `#default` и инлайн `gridColumn`, ломавший адаптивный сброс `@container`. |
| Unit Tests | C | `Descriptions.test.ts` проверяет только ленивость `schema`; нет `Descriptions.unit.test.ts` на `getColumns`, `getItemStyles`, `getCopyBinds`, `aria`, `#label`/`#default`. |
| Project Rules | A | Магические числа `1`/`6` вынесены в константы `MIN_COLUMNS`/`MAX_COLUMNS`, применены `isFunction`/`isNull`, двуязычный TSDoc, без `any` и сокращений. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`Descriptions.ts:81-91,280-294`** — **`P1` (Bugs & Edge Cases — сломанный слот `#label` и дублирование `#default`)**
   - **Причина**: `LabelInclude` создавался без 7-го параметра `alternativeSlots = true`, а `canCreate` передавал полный объект `this.slots` в `LabelInclude.is(this.props, this.slots)`. Поскольку `LabelInclude` при `alternativeSlots = undefined` читает `slots.default` вместо `slots.label`:
     - задокументированный слот `#label` (`types.ts:40`, `D1Descriptions.mdx:49`) никогда не рендерился (и `aria-labelledby` не проставлялся);
     - слот `#default` рендерился дважды — сначала ошибочно внутри `__header > __heading > __label` (причём `aria-labelledby` ссылался на содержимое нижнего слота), а затем повторно под `<dl>` через `this.initSlot('default', children)` в `DescriptionsDesign.tsx:274`.
   - **Патч**:
```diff
     label: {
       item: LabelInclude,
-      canCreate: () => LabelInclude.is(this.props, this.slots),
+      canCreate: () => LabelInclude.is(this.props, this.getLabelSlots()),
       parameters: () => [
         this.props,
         this.naming,
         undefined,
-        this.slots
+        this.slots,
+        undefined,
+        undefined,
+        true
       ]
     },
...
+  protected getLabelSlots(): LabelAlternativeSlots | undefined {
+    return isFunction(this.slots?.label)
+      ? { label: this.slots.label }
+      : undefined
+  }
```
   - **Проверка**: локальный прогон `vitest run src/constructors/Descriptions/__tests__/` — `2/2` файла, `4/4` теста пройдены.

2. **`Descriptions.ts:248-262` (в паре с `style.scss:33-39`)** — **`P1` (Bugs & Edge Cases — инлайн `gridColumn` блокировал адаптивный сброс `@container`)**
   - **Причина**: `getItemStyles()` возвращал инлайн-стиль `{ gridColumn: 'span N' }`, который по каскаду CSS перебивал правило `@container (max-width: calc(640px - 1px)) { & .d1-descriptions__item { grid-column: span 1; } }` в `packages/d1/src/components/Ui/Descriptions/styleToken.scss:189-197`. В узких контейнерах (`< 640px`, например карточки `360px` в `DemoDescriptionsPage.vue:64` или мобильные экраны `375px`) элемент с `span: 2` создавал неявную вторую колонку CSS Grid, ломая одноколоночную раскладку.
   - **Патч**: переведено на стандартную системную CSS-переменную `[this.naming.getStyle('span')]` (`--<name>-sys-span`, аналогично `columns` в `get styles()` и правилам `packages/constructor/ai-memory.md` #6–#7) + `grid-column: span ui.v('??sys.span', 1);` в `style.scss`, а также использован `isNull(item.span)` и `Number(item.span)` для безопасной нормализации.
```diff
   getItemStyles(item: DescriptionsItem): ConstrStyles {
     const columns = this.getColumns()
-    const rawSpan = item.span !== undefined ? Math.floor(item.span) : 1
+    const spanValue = isNull(item.span) ? 1 : Math.floor(Number(item.span))

-    if (!Number.isFinite(rawSpan) || rawSpan <= 1 || columns <= 1) {
+    if (!Number.isFinite(spanValue) || spanValue <= 1 || columns <= 1) {
       return {}
     }

     return {
-      gridColumn: `span ${Math.min(rawSpan, columns)}`
+      [this.naming.getStyle('span')]: String(Math.min(spanValue, columns))
     }
   }
```
   - **Проверка**: `vitest run src/constructors/Descriptions/__tests__/` — `4/4` теста пройдены.

3. **`Descriptions.ts:13,35,73-80`** — **`P2` (Dead Code & Bundle Hygiene)**
   - **Причина**: `IconInclude` импортировался в рантайме и был зарегистрирован под ключом `icon` в `DescriptionsConstructors` и `constructorItems`, но нигде в `Descriptions.ts`, `DescriptionsDesign.tsx` и по всему монорепозиторию не вызывался (иконки копирования рендерятся напрямую через `this.components?.render('icon', ...)`, а `DescriptionsProps` не реализует `IconPropsInclude`). Мёртвый импорт и запись удалены.
   - **Проверка**: `vitest run src/constructors/Descriptions/__tests__/` — `4/4` теста пройдены.

4. **`Descriptions.ts:29-33,121-131,195-204`** — **`P2` (Light Optimizations & Clean Code)**
   - **Причина**:
     - В `get aria()` проверка `this.props.ariaLabel` перенесена до вызова `this.callInstance('label', ...)`, исключая лишнее обращение к подконструктору `label` и лишнее выделение объекта при заданном `ariaLabel`.
     - Магические границы `1` и `6` в `getColumns()` вынесены в константы `MIN_COLUMNS` и `MAX_COLUMNS`, локальные переменные уточнены (`columnsValue`, `spanValue`).
   - **Проверка**: `vitest run src/constructors/Descriptions/__tests__/` — `4/4` теста пройдены.

## 3. Детальные замечания и баги (P0–P3)

- **`P2` — `aria-label` / `aria-labelledby` на корневом `<div>` без явной роли** ([Descriptions.ts:121-131](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts#L121-L131)):
  - **Описание**: `get aria()` возвращает `aria-label` или `aria-labelledby` для корневого `<div>` (`DescriptionsDesign.tsx:280`), у которого неявная роль `generic`. По WAI-ARIA 1.2 (*Naming Prohibited*) эти атрибуты запрещены на элементах с ролью `generic` (axe-core: `aria-prohibited-attr`) и игнорируются частью скринридеров.
  - **Почему не исправлено автоматически**: В других конструкторах репозитория (`Placeholder`, `Swatch`) применяется аналогичный паттерн, а Storybook-тест `D1Descriptions.stories.ts:204` ожидает `aria-label` на корневом узле. Добавление `role="group"` (при наличии имени) либо перенос атрибутов на `<dl>`/`<section>` изменяет дерево доступности и требует согласования.

- **`P3` — Одинаковый `aria-label` у кнопок копирования разных записей** ([Descriptions.ts:212-225](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts#L212-L225)):
  - **Описание**: При нескольких записях с `copyable: true` все кнопки получают одинаковое доступное имя `"Copy"` / `"Copied to clipboard"` без привязки к `item.label` (например, через `aria-describedby` или шаблон с названием характеристики).
  - **Почему важно**: Пользователю скринридера при навигации по кнопкам сложно отличить, какое именно значение копирует текущая кнопка (WCAG 2.4.6).

- **`P3` — Неполное покрытие unit-тестами** ([Descriptions.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts)):
  - **Описание**: Отсутствует `Descriptions.unit.test.ts` с проверками `getColumns` (границы `<1`, `>6`, `NaN`, дроби), `getItemStyles` (`span` > `columns`, `columns === 1`, `null`), `getItems` (`hide`), `getItemKey` (`key: 0`), `aria`, `getCopyBinds` и изоляции `#label`/`#default`.
  - **Почему важно**: Основные расчётные и связующие методы оркестратора не имеют прямых юнит-проверок.
