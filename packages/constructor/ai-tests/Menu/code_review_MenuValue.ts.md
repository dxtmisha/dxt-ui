# Code Review: `MenuValue.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`92 -> 98 / 100`)
- **Статус**: Все замечания P2 исправлены на месте; 0 нерешённых проблем.
- **Область**: `packages/constructor/src/constructors/Menu/MenuValue.ts`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 98/100 | Наследует `DesignLifecycleAbstract`, watcher зарегистрирован строго в `onMounted` через `this.registerWatch`. |
| Dependencies & Usages | 98/100 | Переведён на `MenuPropsBasic`; ленивый геттер `() => ModelInclude<...>`. |
| Modernity vs Legacy | 98/100 | Чистая реактивность Vue 3 с `computed` и `watch`. |
| Component / Class / Hook Design | 98/100 | Конструктор без side-effects (только начальная синхронизация при `isSelectedByValue`); порядок членов соблюдён. |
| Security | N/A | Управление выбранным значением без DOM/внешних запросов. |
| Accessibility & ARIA | N/A | Состояние данных без прямого ARIA. |
| SSR & Isomorphism | 100/100 | Безопасно работает в Node без DOM-API. |
| Memory Safety | 100/100 | `this.stopWatch()` перед повторной регистрацией и автоматическая очистка через `DesignLifecycleAbstract.stopAll()`. |
| Bugs & Edge Cases | 98/100 | Добавлена защита от повторного эмита при `NaN`; корректно обрабатываются `0`, `false`, `''`, массивы и объекты. |
| Unit Tests | 98/100 | `MenuValue.test.ts` (4/4) покрывает pass-through и controlled режимы, `0`/`false`/`''`, массивы, `NaN`, sync и `stopWatch()`. |
| Project Rules | 98/100 | Ноль `any`, явные возвращаемые типы, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

### Фикс 1: `packages/constructor/src/constructors/Menu/MenuValue.ts:15,35,92` — P2 (Edge Case `NaN` & Typing)
- **Причина**: Сравнение `this.value.value !== value` возвращает `true` при `NaN !== NaN`, вызывая повторную эмиссию событий `update:selected`, `update:modelSelected` и `updateValue`. Кроме того, тип параметра `props` переведён на `MenuPropsBasic`.
- **Изменение**:
```diff
-import type { MenuProps } from './props'
+import type { MenuPropsBasic } from './props'
...
   constructor(
-    protected readonly props: Readonly<MenuProps>,
+    protected readonly props: Readonly<MenuPropsBasic>,
...
       && this.value.value !== value
+      && !(Number.isNaN(this.value.value) && Number.isNaN(value))
```
- **Результат тестов**: `MenuValue.test.ts` (4/4) — первый `setValue(Number.NaN, true)` эмитит 3 события, повторный `setValue(Number.NaN, true)` не эмитит ничего.

## 3. Detailed Findings & Bugs

1. ✅ **P2 — Повторный эмит при `setValue(NaN)` (`MenuValue.ts:92`)**:
   - *Статус*: Исправлено проверкой `!(Number.isNaN(this.value.value) && Number.isNaN(value))`.
2. ✅ **P2 — Использование `MenuProps` вместо `MenuPropsBasic` (`MenuValue.ts:15,35`)**:
   - *Статус*: Исправлено.
