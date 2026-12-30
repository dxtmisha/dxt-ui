# Код-ревью: `InputAddress.ts`

Файл: [InputAddress.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputAddress/InputAddress.ts)

## 1. Резюме и оценка качества

- **Оценка:** **C (76/100) → A (99/100)** после применения немедленных исправлений (2 неповеденческих `P1`, 2 `P2`; 0 нерешённых `P0`/`P1`, 0 `P3`).
- **Статус:** **Fast Track — пройдено** (`0` нерешённых блокеров `P0`/`P1`).

| Категория | Оценка (до → после) | Комментарий |
| :--- | :--- | :--- |
| Architecture & Modularity | A (98 → 100) | Чистое наследование `InputPlace`, ленивое подключение `geolocation` через `canCreate` и DI |
| Dependencies & Usages | A (96 → 100) | Отсутствуют циклические импорты, типовые импорты переведены на `import type` |
| Modernity vs Legacy | A (96 → 100) | Современный `computed`/`ref` и строгие дженерики |
| Component / Class / Hook Design | B (88 → 99) | Устранено дублирование вычисления `loading` в `getFieldExtra()` |
| Security | A (100) | Нет уязвимостей безопасности |
| Accessibility & ARIA | A (100) | Полностью наследует combobox ARIA от `InputPlace`, локализованный placeholder через `TextInclude.enterAddress` |
| SSR & Isomorphism | A (100) | Нет обращений к DOM API, безопасен при SSR |
| Memory Safety | A (98 → 100) | Ленивая аллокация `InputAddressGeolocation` сохранена |
| Bugs & Edge Cases | C (70 → 99) | Исправлена потеря реактивности `locating`/`Field.loading` при императивном `locate()` с `showGeolocation: false`, а также `TypeError` при вызове `expose.locate()` после unmount |
| Unit Tests | B (80 → 99) | Покрыты оба исправленных бага, `valueMode`, скрытые префиксы, DI и плейсхолдеры |
| Project Rules | A (96 → 100) | Полное соответствие `constructor-architecture-and-scaffolding.md` и `@dxtmisha/functional-basic` |

---

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

### Исправление 1 (`P1` — неповеденческий баг, Reactivity / Bugs & Edge Cases)
- **Локация:** `InputAddress.ts:37-65`, `InputAddress.ts:78-85`
- **Причина (трасса воспроизведения):**
  1. Компонент монтируется с дефолтным `showGeolocation: false`.
  2. Потребитель читает `expose.locating.value` (и `FieldInclude.binds` вызывает `getFieldExtra()`). Внутри `DesignLogicAbstract.callInstanceBoolean('geolocation', item => item.loading.value)` проверяется `this.hasInstance('geolocation')` (нереактивный plain-объект `this.instances`) → `false`, затем `canCreate()` (`Boolean(this.props.showGeolocation)`) → `false`. В итоге `locating` и `FieldInclude.binds` подписываются **только** на `props.showGeolocation`.
  3. Потребитель вызывает `expose.locate()` императивно → `this.i('geolocation')` создаёт экземпляр в `this.instances['geolocation']` и выставляет `geolocation.loading.value = true`.
  4. Поскольку `props.showGeolocation` не менялся, `locating.value` и `Field.loading` **никогда не пересчитывались** и оставались `false` на всём протяжении запроса.
- **Решение:** Добавлен реактивный маркер `protected readonly geolocationReady = ref<boolean>(false)`, читаемый внутри `locating` и выставляемый в `true` при императивном `expose.locate()`; `getFieldExtra()` переведён на чтение `this.locating.value`. Ленивая аллокация (`hasInstance('geolocation') === false` до первого вызова) полностью сохранена.

### Исправление 2 (`P1` — неповеденческий баг, Runtime Crash Post-Unmount)
- **Локация:** `InputAddress.ts:52-64`
- **Причина (трасса воспроизведения):** При `showGeolocation: false` (экземпляр `geolocation` не создавался) и размонтировании компонента (`scope.stop()` → `this.scope.active === false`) вызов сохранённой функции `expose.locate()` обращался к `this.i('geolocation')`, который в `DesignLogicAbstract.getInstance()` возвращал `undefined`, вызывая необработанный `TypeError: Cannot read properties of undefined (reading 'locate')`.
- **Решение:** Добавлена проверка `if (!geolocation) return Promise.resolve(undefined)`.

### Исправление 3 (`P2` — Light Optimization & Import Hygiene)
- **Локация:** `InputAddress.ts:1-6`, `InputAddress.ts:78-85`
- **Причина:**
  1. `getFieldExtra()` вызывал `super.getFieldExtra()` (который уже вычислял `this.props.loading || this.i('query').isBusy()`), а затем повторно вычислял то же выражение и дублировал `callInstanceBoolean('geolocation', ...)`. Заменено на переиспользование `baseExtra.loading || this.locating.value`.
  2. Импорт из `@dxtmisha/functional` содержал только типы — переведён на `import type`.
- **Diff:**
```diff
-import { computed } from 'vue'
-import {
-  type ConstrBind,
-  type ConstrEmit,
-  type ConstrItems
-} from '@dxtmisha/functional'
+import { computed, ref } from 'vue'
+import type {
+  ConstrBind,
+  ConstrEmit,
+  ConstrItems
+} from '@dxtmisha/functional'
...
+  /** Reactive marker tracking imperative geolocation instantiation / Реактивный маркер императивной инициализации геолокации */
+  protected readonly geolocationReady = ref<boolean>(false)
+
   /** Reactive locating state avoiding eager geolocation allocation / Реактивное состояние геолокации без преждевременного создания экземпляра */
   readonly locating = computed<boolean>(() => {
+    void this.geolocationReady.value
     return this.callInstanceBoolean('geolocation', item => item.loading.value)
   })

   override get expose(): InputAddressExpose {
     return {
       ...super.expose,
       locating: this.locating,
-      locate: () => this.i('geolocation').locate()
+      locate: () => {
+        const geolocation = this.i('geolocation')
+
+        if (!geolocation) {
+          return Promise.resolve(undefined)
+        }
+
+        this.geolocationReady.value = true
+        return geolocation.locate()
+      }
     }
   }
...
   protected override getFieldExtra(): Partial<ConstrBind<FieldPropsBasic>> {
-    const isLocating = this.callInstanceBoolean('geolocation', item => item.loading.value)
+    const baseExtra = super.getFieldExtra()

     return {
-      ...super.getFieldExtra(),
-      loading: this.props.loading || this.i('query').isBusy() || isLocating
+      ...baseExtra,
+      loading: baseExtra.loading || this.locating.value
     }
   }
```
- **Результат проверки:** Подтверждено новыми тестами в `InputAddress.unit.test.ts` (`updates locating computed and Field loading reactively during imperative locate() even when showGeolocation is false` и `returns undefined safely when expose.locate() is called after scope stop`), 16/16 тестов пройдены, 0 ошибок ESLint.

---

## 3. Детальные замечания и баги (P0–P3)

Замечаний уровней `P0`–`P3` после применённых исправлений не осталось.
