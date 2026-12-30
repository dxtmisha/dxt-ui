# Код-ревью: `Descriptions.ts`

## 1. Итоговая сводка и оценка качества

- **Оценка**: **91 → 99 / 100 (Grade A)**
- **Файл**: [Descriptions.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts)
- **Назначение**: Логический оркестратор компонента `Descriptions` на базе `DesignLogicAbstract` (колонки сетки, визуальные индексы строк `getItemRowIndices`, `--*-sys-columns`/`--*-sys-span`, ARIA `role="region"`, копирование, структурированный скелетон и контекст слотов).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Строгая оркестрация через `DesignLogicAbstract` и `constructorItems`; удалён пустой stub-геттер `get classes()`. |
| Dependencies & Usages | A | Все 6 зависимостей (`copy`, `description`, `label`, `schema`, `skeleton`, `text`) отсортированы по алфавиту, лениво инстанцируются через `canCreate` и передают скелетон в `label`/`description`. |
| Modernity vs Legacy | A | Системные CSS-переменные `this.naming.getStyle('columns' | 'span')`, `callInstance`/`callInstanceBoolean`, `AriaStaticInclude`. |
| Component / Class / Hook Design | A | Устранено дублирование расчёта `span` выделением `protected getItemSpan()`, расширен параметр `getItemRowIndices` до `readonly DescriptionsItem[]`, методы отсортированы строго по алфавиту. |
| Security | A | Сырой HTML и опасные конструкции отсутствуют. |
| Accessibility & ARIA | A | `get aria()` корректно сочетает `role="region"` с `aria-label` или `aria-labelledby` (исправлено прежнее нарушение WAI-ARIA 1.2 *Naming Prohibited*) и не создаёт безымянный landmark без заголовка. |
| SSR & Isomorphism | A | Прямых обращений к DOM и браузерным API нет; полностью безопасно в Node SSR. |
| Memory Safety | A | Жизненный цикл дочернего `DescriptionsCopy` автоматически очищается через `DesignLogicAbstract`. |
| Bugs & Edge Cases | A | Корректная нормализация `columns` (`1..6`, `NaN`/`Infinity`/дроби), расчёт строк `getItemRowIndices` при переносах `span`, сохранность `key: 0` и изоляция `#label` от `#default`. |
| Unit Tests | A | Покрыто выделенным набором `Descriptions.unit.test.ts` (6 тестов), интеграционными тестами в `Descriptions.test.ts` и SSR-тестами в `Descriptions.ssr.test.ts`. |
| Project Rules | A | Без `any`, без сокращений, без stub-геттеров, строгий порядок методов и двуязычный EN/RU TSDoc. |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`Descriptions.ts:153-160` (в паре с `DescriptionsDesign.tsx:248`)** — **`P2` (Project Rules — No Empty Stub Getters)**
   - **Причина**: После перехода на покомпонентные классы скелетона (`getSkeletonClass`) геттер `get classes(): ConstrClassObject { return {} }` остался пустой заглушкой, что прямо запрещено правилом `constructor-architecture-and-scaffolding.md` §4.5.
   - **Патч**:
```diff
-  /**
-   * Dynamic classes for the root element.
-   *
-   * Динамические классы для корневого элемента.
-   * @returns classes object / объект классов
-   */
-  get classes(): ConstrClassObject {
-    return {}
-  }
```
   - **Проверка**: `npx vitest run src/constructors/Descriptions/__tests__/` (`7/7` файлов, `38/38` тестов) и `npx eslint` (`0` ошибок).

2. **`Descriptions.ts:242-345`** — **`P2` (Typing Ergonomics, Deduplication & Member Ordering)**
   - **Причина**:
     1. Параметр `getItemRowIndices(items: DescriptionsItem[])` был сужен до изменяемого массива, хотя `props.items` имеет тип `readonly DescriptionsItem[]`.
     2. Логика нормализации и ограничения `span` (`isNull` -> `Math.floor(Number(...))` -> `Number.isFinite` -> `Math.min(..., columns)`) дублировалась в `getItemRowIndices` и `getItemStyles`.
     3. Метод `getItems` располагался перед `getItemRowIndices`, нарушая алфавитный порядок методов с префиксом `get*`.
   - **Патч**: параметр расширен до `readonly DescriptionsItem[]`, выделен общий метод `protected getItemSpan(item: DescriptionsItem, columns: number): number`, методы отсортированы строго по алфавиту (`getItemKey` -> `getItemRowIndices` -> `getItems` -> `getItemStyles`, `protected getItemSpan` -> `protected getLabelSlots`).
   - **Проверка**: `npx vitest run src/constructors/Descriptions/__tests__/` (`38/38` тестов) и `npx eslint` (`0` ошибок).

## 3. Подробные замечания и ошибки (`P0`–`P3`)

- **`P3` — Одинаковый `aria-label` у кнопок копирования разных записей** ([Descriptions.ts:207-220](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/Descriptions.ts#L207-L220)):
  - **Описание**: При нескольких записях с `copyable: true` все кнопки получают общее доступное имя `"Copy"` / `"Copied to the clipboard"` из `TextInclude` без уточнения `item.label`.
  - **Почему важно**: Уточнение имени (например, через `aria-describedby` со ссылкой на `<dt>`) дополнительно улучшило бы навигацию по кнопкам в скринридерах (WCAG 2.4.6).
