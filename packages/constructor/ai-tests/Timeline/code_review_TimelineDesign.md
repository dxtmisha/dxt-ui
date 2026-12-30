# Код-ревью: `TimelineDesign.tsx`

## 1. Итоговая сводка и оценка качества

- **Оценка**: **A (97/100) → A (99/100)**
- **Файл**: [TimelineDesign.tsx](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/TimelineDesign.tsx)
- **Назначение**: Класс рендеринга (`DesignConstructorAbstract`) семантического списка `<ol>` с записями `<li>`, маркерами/иконками, соединителями, `<time>`, слотами (`item`, `dot`, `label`, `description`, `timestamp`, `pending`, `default`), скелетон-классами и поддержкой `reverse + pending`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Чёткая декомпозиция на публичные стрелочные методы `renderItem` и `renderPending`, делегирование логики и ARIA в `Timeline`. |
| Dependencies & Usages | A | Используются канонические хелперы `mergeProps`, `getBind`, `isFilled`, `isNull`, `AriaStaticInclude`. |
| Modernity vs Legacy | A | Современный Vue `h()` + `mergeProps()`, без устаревших `toBind` и `getRef`. |
| Component / Class / Hook Design | A | Строгий порядок членов и методов; корректный рендер строковых и объектных `IconValue`, непересекающиеся ключи (`item-${id}`, `index-${index}`, `'pending'`), корректное размещение `pending` сверху при `reverse` с соединителем. |
| Security | A | `v-html` и небезопасной вставки DOM нет; весь контент рендерится через безопасные VNode. |
| Accessibility & ARIA | A | Семантика `<ol>`/`<li>`/`<time>`, `aria-current="step"`, `aria-hidden="true"` только на декоративных маркерах/иконках/соединителях (без принудительного `aria-hidden` на слоте `#dot`). |
| SSR & Isomorphism | A | Полностью детерминированный серверный рендер без браузерных API; проверен в `Timeline.ssr.test.ts`. |
| Memory Safety | A | Отсутствуют динамические ключи кэша `DesignComponents`; утечек памяти нет. |
| Bugs & Edge Cases | A | Исправлен пропуск `classBorder` на соединителе узла `pending` в режиме `reverse + pending + isSkeleton`; граничные случаи (`id: 0`, `id: 'pending'`, пробельная иконка, пустой список при `reverse + pending`) корректно обработаны. |
| Unit Tests | A | Покрыто [TimelineDesign.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/__tests__/TimelineDesign.test.ts) (6 тестов), [Timeline.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/__tests__/Timeline.test.ts) (8 тестов) и [Timeline.ssr.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/__tests__/Timeline.ssr.test.ts) (3 теста). |
| Project Rules | A | Ноль `any`, ноль сокращений, системные маркеры `// :classes [!]` не затронуты, полный двуязычный TSDoc (`EN / RU`). |

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

1. **`packages/constructor/src/constructors/Timeline/TimelineDesign.tsx:212-218` — `P2` (Bugs & Edge Cases / Skeleton Consistency)**
   - **Причина**: В `renderItem` (`TimelineDesign.tsx:167`) соединитель `__connector` получает скелетон-класс `this.item.getSkeletonClass('classBorder')`, а в `renderPending` (`TimelineDesign.tsx:214`) при `isLast === false` (режим `reverse + pending` с элементами) класс `classBorder` не добавлялся. В результате при `reverse + pending + isSkeleton` верхний соединитель оставался с обычной рамкой вместо скелетонного цвета.
   - **Изменение**:
```diff
             ...(isLast
               ? []
-              : [h('span', { class: this.classes?.value.connector, ...AriaStaticInclude.hidden() })])
+              : [h('span', {
+                  class: [this.classes?.value.connector, this.item.getSkeletonClass('classBorder')],
+                  ...AriaStaticInclude.hidden()
+                })])
```
   - **Проверка**: Подтверждено тестами в `TimelineDesign.test.ts` и `Timeline.test.ts` (`npx vitest run src/constructors/Timeline/__tests__/`: 5 файлов, 37/37 тестов; `npx eslint`: 0 ошибок/предупреждений).

## 3. Подробные замечания и баги (`P0`–`P3`)

1. **`P3` (Accessibility / UX) — Булевый `pending: true` без строки и без слота `#pending`**
   - **Файл и строки**: [TimelineDesign.tsx:194-224](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/TimelineDesign.tsx#L194-L224)
   - **Суть**: При `<D1Timeline :items="items" pending />` (`pending === true` без слота `#pending`) рендерится `<li>` с декоративной точкой (`aria-hidden="true"`) и пустым `<div class="...__content"></div>`. Для лучшего опыта пользователей скринридеров рекомендуется передавать строку в `pending` или заполнять слот `#pending` (либо в отдельной задаче добавить локализованный fallback через `TextInclude`).
