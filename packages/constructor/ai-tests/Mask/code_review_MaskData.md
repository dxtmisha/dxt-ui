# Код-ревью: `MaskData.ts`

## 1. Резюме и оценка качества

- **Файл**: [MaskData.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskData.ts) (`426` строк)
- **Тесты**: [MaskData.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskData.test.ts) (`15` тестов — пройдены)
- **Итоговая оценка**: `98 / 100 (A)` → **`100 / 100 (Оценка: A, Fast Track)`**

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Координирует пайплайн ввода (`add`, `reset`, `extra`, `pop`, `flushBuffer`, `goSelection`, `syncSelection`), не смешивая DOM-обработчики с логикой буфера символов. |
| Dependencies & Usages | A | Все `15` зависимостей передаются строго ленивыми фабриками `() => ...` в алфавитном порядке без ранних вызовов в конструкторе (`MaskData.ts:54-73`). |
| Modernity vs Legacy | A | Unicode-безопасная итерация через `Array.from`, `DesignLifecycleAbstract.startAnimationFrame` вместо ручных таймеров. |
| Component / Class / Hook Design | A | Порядок членов и префиксов (`add` -> `reset` -> `extra`, `flushBuffer`, `goSelection`, `onUnmounted`, `pop`, `syncSelection` -> protected `goBuffer`) полностью соблюдён. |
| Security | A | `extra()` копирует входной `readonly string[]` (`[...chars]`), не мутируя аргументы вызывающей стороны (`MaskData.ts:206-210`). |
| Accessibility & ARIA | N/A | Управляет данными маски и смещением выделения без прямой генерации DOM/ARIA. |
| SSR & Isomorphism | A | Проверяет `typeof requestAnimationFrame !== 'undefined'` перед планированием кадра (`MaskData.ts:288`); не обращается к DOM при отсутствии фокуса/рантайма. |
| Memory Safety | A | Очищает кадры анимации и сбрасывает `pendingUpdateBuffer` в `reset()`, `flushBuffer()` и `onUnmounted()` (`MaskData.ts:172-173, 259-266, 317-319`). |
| Bugs & Edge Cases | A | Корректно обрабатывает однократный прыжок при `rubberTransition`, автоподстановку `'0'`, знак `-`/`\u2212`, коалесцирование `pendingUpdateBuffer` и принудительное выравнивание курсора в `syncSelection(force)`. |
| Unit Tests | A | `15/15` тестов в `MaskData.test.ts` (включая `import './testWarnings'` и тест `syncSelection(true)`/`syncSelection(false)`). |
| Project Rules | A | Без `any`, без сокращений, полный двуязычный JSDoc. |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **[MaskData.ts:302, 390-407](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskData.ts#L390-L407)** (`P1` / `P2` совместно с `MaskControl.ts`): из `goSelection()` выделен публичный метод `syncSelection(force: boolean = false): this`, устраняющий дублирование расчёта каретки и позволяющий `MaskControl.clear()` синхронно выровнять каретку даже до распространения события `focus`.
- **[MaskData.test.ts:2, 518-532](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskData.test.ts#L518-L532)** (`P2` / `P3`, Unit Tests): добавлен `import './testWarnings'` и модульный тест `syncSelection(false)` vs `syncSelection(true)`.
- **Проверка**: `npx eslint`, `npx vue-tsc --noEmit` и `vitest run` (`15/15`) — **пройдены**.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

Замечаний уровня `P0`, `P1`, `P2` и `P3` не выявлено.
