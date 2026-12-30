# Код-ревью: `MapControlGeolocation.ts`

## 1. Резюме и оценка качества

- **Оценка**: **A — 94 → 100 / 100** (применены 2 улучшения `P2`)
- **Статус**: Fast Track (`0` нерешённых `P0`, `0` нерешённых `P1`)
- **Файл**: [MapControlGeolocation.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocation.ts)

| Категория | Оценка | Комментарий |
| :--- | :---: | :--- |
| Architecture & Modularity | A | Чистый оркестратор на базе `DesignLogicAbstract`; корректная передача суженного объекта параметров в `MapContextInclude` (не смешивает целевой `zoom` с `MapContextProps.zoom`) |
| Dependencies & Usages | A | Алфавитный порядок в `MapControlGeolocationConstructors` и `constructorItems`, фабрика `() => this.i('context')` в `action` |
| Modernity vs Legacy | A | Строгий TS, без избыточных `computed()`, реактивное отслеживание `action.loading` сохранено |
| Component / Class / Hook Design | A | Устранён избыточный вызов `callInstanceBoolean` без `canCreate` и двойное чтение `isLoading()` в `buttonBinds` |
| Security | A | Нет уязвимостей |
| Accessibility & ARIA | A | Локализованный `aria-label` через `TextInclude`, `type="button"`, добавлен `aria-busy="true"` во время активной геолокации |
| SSR & Isomorphism | A | Полностью SSR-безопасен |
| Memory Safety | A | Жизненный цикл `action` управляется через `DesignLogicAbstract` |
| Bugs & Edge Cases | A | Корректная реактивная синхронизация `isLoading()` как с локальным `action.loading`, так и с родительским `context.isLocating()` |
| Unit Tests | A | Создан [MapControlGeolocation.unit.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/MapControlGeolocation/__tests__/MapControlGeolocation.unit.test.ts) (1/1 пройдено) |
| Project Rules | A | Двуязычный JSDoc, отсутствие сокращений, алфавитный порядок членов класса |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

### Исправление 1 — Добавление `aria-busy="true"` в `buttonBinds` и кеширование `isLoading()`
- **Файл и строки**: `packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocation.ts:112-124`
- **Критичность**: `P2`
- **Категория**: Accessibility & ARIA / Performance
- **Обоснование**: Во время асинхронного запроса геолокации кнопка блокировалась и показывала индикатор загрузки, но не выставляла `aria-busy="true"` для скринридеров (включая `ProgressInclude` в `Button`, который добавляет только `aria-disabled`). Также устранён двойной вызов `this.isLoading()` в `buttonBinds`.
- **Diff**:
```diff
   get buttonBinds(): ConstrBind {
+    const loading = this.isLoading()
+
     return {
       ...AriaStaticInclude.label(this.i('text').mapGeolocation),
+      ...(loading ? AriaStaticInclude.busy(true) : {}),
       type: 'button',
       icon: this.props.iconGeolocation,
-      loading: this.isLoading(),
-      disabled: this.isDisabled() || this.isLoading(),
+      loading,
+      disabled: this.isDisabled() || loading,
       onClick: this.onLocate
     }
   }
```
- **Результат проверки**: Подтверждено тестами в `MapControlGeolocation.unit.test.ts` и `MapControlGeolocation.test.ts`.

### Исправление 2 — Упрощение `isLoading()` без избыточного `callInstanceBoolean` и повторного вызова `context.isLocating()`
- **Файл и строки**: `packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocation.ts:154-156`
- **Критичность**: `P2`
- **Категория**: Dead Code & Light Optimization
- **Обоснование**: Поскольку для `action` не задан `canCreate`, `this.callInstanceBoolean('action', item => item.isLoading())` всегда создавал экземпляр `action` (что также необходимо для подписки Vue-эффекта рендера на `action.loading.value`), а `action.isLoading()` уже проверяет `this.loading.value || this.context().isLocating()`. Повторная проверка `|| this.i('context').isLocating()` была избыточной.
- **Diff**:
```diff
   isLoading(): boolean {
-    return this.callInstanceBoolean('action', item => item.isLoading()) || this.i('context').isLocating()
+    return this.i('action').isLoading()
   }
```
- **Результат проверки**: Vitest и ESLint пройдены без ошибок.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

### `P3` — Заметка по `expose.loading`
- **Файл**: `packages/constructor/src/constructors/MapControlGeolocation/MapControlGeolocation.ts:132-139`
- **Пояснение**: `expose.loading` возвращает `action.loading` (`Ref<boolean>`), чтобы сохранить публичный контракт `MapControlGeolocationExpose.loading: Ref<boolean>`. При запуске геолокации извне непосредственно через `Map.locateUser()` реактивная кнопка внутри `MapControlGeolocation` корректно переходит в состояние загрузки через `isLoading()`, тогда как `expose.loading` отражает локальный вызов контрола. Изменение типа `MapControlGeolocationExpose.loading` на `ComputedRef<boolean>` затронуло бы публичный тип `Ref<boolean>`, поэтому оставлено без изменений.
