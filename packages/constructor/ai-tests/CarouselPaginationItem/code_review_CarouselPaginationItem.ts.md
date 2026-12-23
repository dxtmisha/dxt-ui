# Код-ревью: `CarouselPaginationItem.ts`

Файл: [CarouselPaginationItem.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/CarouselPaginationItem/CarouselPaginationItem.ts) (196 строк)

## 1. Итог и оценка качества

**Оценка: A (98/100)** (начальная `98` → после проверок `98`, автоматические правки не требовались).

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Архитектура и модульность | A | Чистый оркестратор на `DesignLogicAbstract`, вся логика вынесена в `EnabledInclude`, `EventClickInclude`, `TextInclude` и `AriaStaticInclude` |
| Зависимости и использование | A | Корректная ленивая инициализация через `constructorItems`, `canCreate` для `text` |
| Современность (vs Legacy) | A | Строгий TypeScript, `readonly`, `??`, нет устаревших паттернов |
| Дизайн класса | A | Порядок членов и методов строго соблюдён (`constructorItems` → getters `aria`/`binds`/`expose`/`slotData` → public `getLabel`/`getTabindex` → protected `hasValue`/`getValue`) |
| Безопасность | A | Нет `v-html`/`innerHTML`/пользовательских RegExp; шаблон `applyTemplate` возвращает текст для `aria-label` |
| Доступность и ARIA | A | `role="tab"`, `aria-selected`, `aria-disabled` (учитывает `readonly` и `disabled`), `aria-label`, roving `tabindex` (`0` только для активного выбранного элемента со `scale !== 'none'`) |
| SSR и изоморфизм | A | Нет обращений к `window`/`document`/`navigator`; `TextInclude` изолирован через `ServerStorage` |
| Безопасность памяти | A | Нет слушателей, таймеров, наблюдателей или кэшей |
| Баги и граничные случаи | A | `value: 0` и `'0'` сохраняются (`this.props.value ?? this.props.index`, `!isNull(value) && value !== ''`); `href: undefined` исключает невалидный атрибут у `<button>` |
| Unit-тесты | A | `CarouselPaginationItem.unit.test.ts` (11 тестов), `CarouselPaginationItem.test.ts` (5 тестов), `CarouselPaginationItem.ssr.test.ts` (2 теста) — все PASS |
| Правила проекта | A | Двуязычный JSDoc/TSDoc, без `any`, без сокращений, `CarouselPaginationItemConstructors` объявлен в самом файле оркестратора |

## 2. Применённые автоматические исправления (`P2` и не поведенческие `P1`)

No automated fixes required (code is originally clean).

## 3. Подробные находки (`P0`–`P3`)

Блокирующих дефектов `P0`/`P1` и замечаний `P2` не обнаружено.

- **P3 (уточнение контракта и тестового покрытия `to` → `clickTo`)** — `CarouselPaginationItem.ts:101-104`, `EventClickInclude.ts:196-198`, `CarouselPaginationItem.unit.test.ts:207-211`.
  - В текущей реализации `EventClickInclude` (коммит `19d66d009`) при заданном `props.to` и активном элементе вызывается `RouterItemRef.push(to)`, выполняется `event.preventDefault()`, события `click`/`clickLite` **не** эмитятся, а вместо них эмитится **`clickTo`** с `this.getOptions(event)` (включая `value = props.value ?? props.index`).
  - Это **намеренное поведение** `EventClickInclude`, а не дефект `CarouselPaginationItem`, однако в предыдущей версии отчёта не было упомянуто событие `clickTo`. В `CarouselPaginationItem.unit.test.ts` также нет отдельного кейса, проверяющего проброс `clickTo` при `props.to` (проверен только `href: undefined`).
