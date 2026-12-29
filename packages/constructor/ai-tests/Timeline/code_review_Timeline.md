# Код-ревью: `Timeline.ts`

## 1. Резюме и оценка качества

- **Оценка**: **B (85/100) -> A (100/100)**
- **Файл**: [Timeline.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Timeline/Timeline.ts)
- **Назначение**: Логический оркестратор (`DesignLogicAbstract`) компонента `Timeline` — управление ARIA-атрибутами, классами, режимами `reverse` и `pending`, ленивой интеграцией `SkeletonInclude`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Убрана мёртвая несовместимая зависимость `icon: IconInclude`; ARIA и классы записей инкапсулированы в оркестраторе (`getItemAria`, `getPendingClasses`). |
| Dependencies & Usages | A | Только реально используемые импорты (`AriaStaticInclude`, `SkeletonInclude`, примитивы `@dxtmisha/functional`); `IconInclude` больше не тянется в бандл вхолостую. |
| Modernity vs Legacy | A | Чистый `DesignLogicAbstract` с ленивой инстанциацией `canCreate` + `callInstance`. |
| Component / Class / Hook Design | A | Порядок членов и методов класса строго соответствует стандарту (`get` -> `is...` -> `has...` -> `get...` по алфавиту); `getItems()` не мутирует `props.items`. |
| Security | A | Опасных операций и прямых DOM-манипуляций нет. |
| Accessibility & ARIA | A | Корневой `aria-label` через `AriaStaticInclude.label`, активный шаг `aria-current="step"` через `AriaStaticInclude.current('step')` в `getItemAria`. |
| SSR & Isomorphism | A | Полностью изоморфен, обращений к `window`/`document` и глобальному состоянию нет. |
| Memory Safety | A | Утечек памяти, подписок и таймеров нет; `SkeletonInclude` создаётся лениво. |
| Bugs & Edge Cases | A | Защита от не-массива в `getItems()` через `isArray`, корректная иммутабельность при `reverse`, проверка строки `pending` через `isString`. |
| Unit Tests | N/A | Файлы `Timeline.unit.test.ts` и `Timeline.ssr.test.ts` в `packages/constructor/src/constructors/Timeline/__tests__/` пока отсутствуют. |
| Project Rules | A | Нет `any`, нет сокращений, явные типы возврата, двуязычный TSDoc на всех членах и методах. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`Timeline.ts:9, 18-23, 38-46` — `P2` (Dead Code & Tree-Shaking)**
   - **Причина**: Запись `icon: typeof IconInclude` в `TimelineConstructors` и `constructorItems` нигде не вызывалась (`this.i('icon')` / `this.callInstance('icon', ...)` отсутствуют в `Timeline.ts` и `TimelineDesign.tsx`), противоречила контракту `IconInclude` (требует `props.icon`, которого нет в `TimelineProps`), а `import { IconInclude } from '../Icon'` создавал лишнюю runtime-зависимость. Проверено по всему монорепозиторию: внешних потребителей `TimelineConstructors` нет.
   - **Изменение**:
```diff
 import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
-import { IconInclude } from '../Icon'
 import { SkeletonInclude } from '../Skeleton'
...
 export type TimelineConstructors = {
-  /** Icon manager constructor / Конструктор менеджера иконок */
-  icon: typeof IconInclude
   /** Skeleton constructor / Конструктор скелетона */
   skeleton: typeof SkeletonInclude
 }
...
   protected override readonly constructorItems: ConstrItems<TimelineConstructors> = {
-    icon: {
-      item: IconInclude,
-      parameters: () => [
-        this.props,
-        this.naming,
-        this.components
-      ]
-    },
     skeleton: {
```

2. **`Timeline.ts:87-204` — `P2` (Project Rules / Порядок методов класса)**
   - **Причина**: Нарушение стандарта `ai-prompt.md` (`@dxtmisha/functional-basic`, раздел 1): `hasPending()` находился перед `isItemActive()` (`is...` обязан предшествовать `has...`), а в группе `get...` метод `getItemClasses` стоял после `getItems` и `getItemStatus` (нарушение алфавитной сортировки).
   - **Изменение**: Методы упорядочены строго по префиксам и алфавиту: `aria`, `binds`, `classes` -> `isItemActive` -> `hasPending` -> `getItemAria`, `getItemClasses`, `getItems`, `getItemStatus`, `getPendingClasses`, `getPendingLabel`, `getSlotData`. Также `get aria()` упрощён до прямого `return AriaStaticInclude.label(this.props.ariaLabel)`.

3. **`Timeline.ts:6-7, 152-155, 185-187` — `P2` (Project Rules / Примитивы и защита границ)**
   - **Причина**: Использовалась ручная проверка `typeof this.props.pending === 'string'` вместо проектного примитива `isString` (`ai-prompt.md`, раздел 4), а `const items = this.props.items ?? []` мог выбросить `TypeError` при передаче неитерируемого значения в JS-рантайме.
   - **Изменение**:
```diff
   getItems(): TimelineItem[] {
-    const items = this.props.items ?? []
+    const items = isArray(this.props.items) ? this.props.items : []
     return this.props.reverse ? [...items].reverse() : [...items]
   }
...
   getPendingLabel(): string {
-    return typeof this.props.pending === 'string' ? this.props.pending : ''
+    return isString(this.props.pending) ? this.props.pending : ''
   }
```

4. **`Timeline.ts:116-120, 175-179` — `P2` (Architecture / Инкапсуляция ARIA и классов `pending`)**
   - **Причина**: По правилу 15 `packages/constructor/ai-memory.md` ARIA-атрибуты должны инкапсулироваться в логическом классе, а не дублироваться в `*Design.tsx`. Дополнительно завершающий узел `pending` не получал класс-модификатор `--last`.
   - **Изменение**:
```diff
+  getItemAria(item: TimelineItem): AriaList {
+    return this.isItemActive(item)
+      ? AriaStaticInclude.current('step')
+      : {}
+  }
...
+  getPendingClasses(): ConstrClassObject {
+    return {
+      [this.naming.getStatusClass('last')]: true
+    }
+  }
```
   - **Проверка**: Централизованная проверка (`eslint`, `vue-tsc`, `vitest`) выполняется оркестратором; юнит-тесты `Timeline.unit.test.ts` и `Timeline.ssr.test.ts` ещё не созданы.

## 3. Детальные замечания и баги (P0–P3)

- Открытых багов `P0`–`P3` в `Timeline.ts` нет.
- **Примечание по тестам**: отсутствуют обязательные тесты `packages/constructor/src/constructors/Timeline/__tests__/Timeline.unit.test.ts` и `Timeline.ssr.test.ts` (включая проверку иммутабельности `reverse`, ленивого создания `skeleton`, `getItemAria`, `getItemClasses`, `getPendingClasses`, `getPendingLabel` и `hasPending`).
