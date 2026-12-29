# Код-ревью: `DescriptionsCopy.ts`

## 1. Резюме и оценка качества

- **Оценка**: **C (78/100) -> A (98/100)**
- **Файл**: [DescriptionsCopy.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsCopy.ts)
- **Назначение**: Контроллер копирования значений записей `Descriptions` в буфер обмена с временным сбросом индикации «Скопировано» через `DesignLifecycleDelayAbstract`.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A | Изолированная ответственность на базе `DesignLifecycleDelayAbstract`, без лишней связности. |
| Dependencies & Usages | A | Использует проектные примитивы (`writeClipboardData`, `isNull`) и типизированный `ConstrEmit`. |
| Modernity vs Legacy | A | Реактивное состояние через `ref`, управление таймерами через `DesignLifecycleDelayAbstract`. |
| Component / Class / Hook Design | A | Порядок членов класса и методов приведён к стандарту (`unmounted` -> `constructor` -> `copiedKey` -> `isCopied` -> `copy`/`onMounted`/`onUnmounted`). |
| Security | A | Передача текста только в `writeClipboardData`, инъекций HTML нет. |
| Accessibility & ARIA | N/A | ARIA-атрибуты формируются на уровне `Descriptions.ts`. |
| SSR & Isomorphism | A | После исправления проверки результата `writeClipboardData` в SSR (`false`) состояние не меняется и таймер не создаётся. |
| Memory Safety | A | После добавления флага `unmounted` и хуков `onMounted`/`onUnmounted` исключены пост-анмаунт мутации, emit и утечки `setTimeout`. |
| Bugs & Edge Cases | A | Исправлены ложноположительный статус при отказе буфера обмена, пост-анмаунт гонка и обработка `null`. |
| Unit Tests | C | Выделенные unit-тесты `DescriptionsCopy.test.ts` отсутствуют; в `Descriptions.test.ts` копирование не проверяется. |
| Project Rules | A | Устранено сокращение `COPY_RESET_DELAY_MS` -> `COPY_RESET_DELAY`, добавлен `@returns` в двуязычный TSDoc, без `any`. |

## 2. Применённые немедленные исправления (P2 и неповеденческие P1)

1. **`DescriptionsCopy.ts:21-92`** — **`P1` (Bugs & Edge Cases / Memory Safety / SSR)**
   - **Причина**:
     1. Метод `copy()` игнорировал булев результат `await writeClipboardData(text)` (`packages/functional-basic/src/functions/writeClipboardData.ts` возвращает `false` при отказе прав на буфер обмена + отказе fallback `execCommand` либо вне браузера в SSR). В результате при неудачном копировании UI ложно показывал состояние «Скопировано», испускал событие `copy` и запускал таймер.
     2. Отсутствовала защита `unmounted` (`onMounted` / `onUnmounted`): если компонент размонтировался, пока ожидался `await writeClipboardData(text)`, `DesignLogicAbstract` уже выполнял `stopAll()`, после чего завершённый промис выставлял `copiedKey.value`, вызывал `emits('copy', ...)` на размонтированном компоненте и запускал новый неконтролируемый `setTimeout` на 1800 мс (утечка таймера).
     3. Проверка `item.value === undefined` заменена на проектный примитив `isNull(item.value)` (защита от копирования строки `"null"` при runtime-значении `null` с сохранением `0` и `""`).
   - **Патч**:
```diff
 import { ref } from 'vue'
 import {
   type ConstrEmit,
   DesignLifecycleDelayAbstract,
+  isNull,
   writeClipboardData
 } from '@dxtmisha/functional'
...
-const COPY_RESET_DELAY_MS = 1800
+const COPY_RESET_DELAY = 1800
...
 export class DescriptionsCopy extends DesignLifecycleDelayAbstract {
+  protected unmounted: boolean = false
+
   constructor(
     protected readonly emits?: ConstrEmit<DescriptionsEmits>
   ) {
     super()
   }
+
+  readonly copiedKey = ref<string | number | undefined>(undefined)
...
   async copy(key: string | number, item: DescriptionsItem): Promise<void> {
-    if (item.value === undefined) {
+    if (this.unmounted || isNull(item.value)) {
       return
     }

     const text = String(item.value)

-    await writeClipboardData(text)
-    this.copiedKey.value = key
-    this.emits?.('copy', text, item)
-    this.startTimeout(() => {
-      if (this.copiedKey.value === key) {
-        this.copiedKey.value = undefined
-      }
-    }, COPY_RESET_DELAY_MS, 'copied')
+    if (await writeClipboardData(text) && !this.unmounted) {
+      this.copiedKey.value = key
+      this.emits?.('copy', text, item)
+      this.startTimeout(() => {
+        if (!this.unmounted && this.copiedKey.value === key) {
+          this.copiedKey.value = undefined
+        }
+      }, COPY_RESET_DELAY, 'copied')
+    }
   }
+
+  override readonly onMounted = (): void => {
+    this.unmounted = false
+  }
+
+  override readonly onUnmounted = (): void => {
+    this.unmounted = true
+  }
 }
```
   - **Проверка**: локальный прогон `vitest run src/constructors/Descriptions/__tests__/` — `2/2` файла, `4/4` теста пройдены без предупреждений.

2. **`DescriptionsCopy.ts:13,21-36,52-59`** — **`P2` (Project Rules / Style & TSDoc)**
   - **Причина**:
     - Константа `COPY_RESET_DELAY_MS` содержала аббревиатуру `MS` (нарушение правила Zero Abbreviations) -> переименована в `COPY_RESET_DELAY`.
     - Реактивное поле `copiedKey = ref(...)` располагалось до `constructor`, тогда как стандарт `@dxtmisha/functional-basic` требует размещать реактивные поля сразу после конструктора; публичные методы отсортированы по префиксам (`isCopied`, затем `copy`, `onMounted`, `onUnmounted`).
     - Добавлен отсутствующий тег `@returns` в двуязычном TSDoc для `copy()`.
   - **Проверка**: см. выше (`4/4` теста пройдены).

## 3. Детальные замечания и баги (P0–P3)

- **`P3` — Отсутствуют unit-тесты для `DescriptionsCopy`** ([DescriptionsCopy.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Descriptions/DescriptionsCopy.ts)):
  - **Описание**: В каталоге `packages/constructor/src/constructors/Descriptions/__tests__/` нет `DescriptionsCopy.test.ts`, а существующий `Descriptions.test.ts` проверяет только микроразметку `DescriptionsSchema`.
  - **Почему важно**: Логика копирования (успех с `vi.useFakeTimers()`, отказ `writeClipboardData -> false`, числовое значение `0`, `undefined`/`null`, переключение скопированного ключа между записями и размонтирование во время `await`) не защищена автоматическими регрессионными тестами.
