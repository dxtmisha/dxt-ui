# Code Review: `MenuRequest.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`76 -> 98 / 100`)
- **Статус**: Устранена P1 гонка состояний при конкурентных асинхронных запросах и утечка обновления состояния после размонтирования; 0 нерешённых проблем.
- **Область**: `packages/constructor/src/constructors/Menu/MenuRequest.ts`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 98/100 | Наследует `DesignLifecycleAbstract` для синхронного жизненного цикла; строгий порядок членов класса. |
| Dependencies & Usages | 98/100 | Переведён на `MenuPropsBasic`; использует `Api`, `executePromise`, `isFunction`. |
| Modernity vs Legacy | 98/100 | Явный дженерик `computed<ListRecord>`, современный async/await с `requestId`. |
| Component / Class / Hook Design | 98/100 | Чистая инкапсуляция загрузки и кэша; `public -> protected -> private`. |
| Security | 98/100 | Использует проектный `Api.request`, без небезопасных eval/конструкций. |
| Accessibility & ARIA | N/A | Логика загрузки данных без прямого DOM/ARIA. |
| SSR & Isomorphism | 100/100 | Не обращается к браузерным глобалов; безопасно работает в Node. |
| Memory Safety | 98/100 | `onUnmounted` аннулирует ожидающие запросы и сбрасывает `progress.value = false`; `onMounted` сбрасывает `isDestroyed`. |
| Bugs & Edge Cases | 98/100 | Исправлены оба порядка гонки запросов (A после B и A раньше B), защита `ajax` от перезаписи `request.path: undefined`. |
| Unit Tests | 98/100 | `MenuRequest.test.ts` (11/11) покрывает статический список, кэш, ошибки, `request.path` override/undefined, оба сценария гонки и unmount/remount. |
| Project Rules | 98/100 | Ноль `any`, явные возвращаемые типы, двуязычный TSDoc, без сокращений. |

## 2. Applied Immediate Fixes

### Фикс 1: `packages/constructor/src/constructors/Menu/MenuRequest.ts:19-155` — P1 (Concurrency Race Condition & Unmount Lifecycle)
- **Причина**: При двух перекрывающихся вызовах `update()`/`preparation()` устаревший запрос A мог перезаписать `buffer.value` свежими данными запроса B или преждевременно сбросить `progress.value = false`, пока B ещё выполнялся. При размонтировании незавершённый запрос продолжал мутировать `buffer.value`.
- **Изменение**:
```diff
-export class MenuRequest {
+export class MenuRequest extends DesignLifecycleAbstract {
   readonly progress = ref<boolean>(false)
   protected readonly buffer = ref<ListRecord>()
+  private isDestroyed = false
+  private requestId = 0
...
+  override readonly onMounted = (): void => {
+    this.isDestroyed = false
+  }
+
+  override readonly onUnmounted = (): void => {
+    this.isDestroyed = true
+    this.requestId++
+    this.progress.value = false
+  }
...
-      this.progress.value = true
+      const currentRequestId = ++this.requestId
+      this.progress.value = true
 
       try {
-        callback(await this.getAjax())
+        const data = await this.getAjax()
+
+        if (!this.isDestroyed && currentRequestId === this.requestId) {
+          callback(data)
+        }
       } finally {
-        this.progress.value = false
+        if (currentRequestId === this.requestId) {
+          this.progress.value = false
+        }
       }
```
- **Результат тестов**: `MenuRequest.test.ts` (11/11) — все сценарии гонки (A раньше B, B раньше A) и unmount/remount зелёные.

### Фикс 2: `packages/constructor/src/constructors/Menu/MenuRequest.ts:116-122` — P2 (Undefined Property Override)
- **Причина**: `{ path: this.props.ajax, ...this.props.request }` позволяло `{ path: undefined, global: true }` затереть `ajax`.
- **Изменение**:
```diff
+    const requestConfig = this.props.request
+    const path = requestConfig?.path ?? this.props.ajax
+
     return await Api.request<ListRecord>({
-      path: this.props.ajax,
-      ...this.props.request
+      ...requestConfig,
+      ...(path !== undefined ? { path } : {})
     })
```
- **Результат тестов**: Проверено сохранение `ajax` при `request.path: undefined` и приоритет явного `request.path: '/override/items'`.

### Фикс 3: `packages/constructor/src/constructors/Menu/MenuRequest.ts:12,39,49` — P2 (Typing)
- **Причина**: Переход с `MenuProps` на `MenuPropsBasic` и явный дженерик `computed<ListRecord>`.
- **Результат тестов**: `MenuRequest.test.ts` (11/11) и ESLint — 0 ошибок/предупреждений.

## 3. Detailed Findings & Bugs

1. ✅ **P1 — Гонка состояний при конкурентных запросах и запись в `buffer` после размонтирования (`MenuRequest.ts:141-154`)**:
   - *Воспроизведение*: `p1 = request.update()`, `p2 = request.update()` -> `p2` завершается со свежими данными -> `p1` завершается со старыми -> `buffer.value` перезаписывается устаревшим ответом; либо `p1` завершается раньше `p2` и сбрасывает `progress.value` в `false` во время активного `p2`.
   - *Статус*: Исправлено монотонным `requestId`, флагом `isDestroyed` и хуками `onMounted`/`onUnmounted` от `DesignLifecycleAbstract`.
2. ✅ **P2 — `request.path: undefined` перезаписывал `props.ajax` (`MenuRequest.ts:116-122`)**:
   - *Статус*: Исправлено вычислением `const path = requestConfig?.path ?? this.props.ajax`.
3. ✅ **P2 — Отсутствие явного типа `computed<ListRecord>` и привязка к `MenuProps` (`MenuRequest.ts:12,49`)**:
   - *Статус*: Исправлено.
