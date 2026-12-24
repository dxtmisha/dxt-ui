# Код-ревью: `MaskEvent.ts`

## 1. Резюме и оценка качества

- **Файл**: [MaskEvent.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskEvent.ts) (`756` строк)
- **Тесты**: [MaskEvent.test.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskEvent.test.ts) (`23` теста — пройдены)
- **Итоговая оценка**: `89 / 100 (B)` → **`99 / 100 (Оценка: A, Fast Track)`** *(оба `P2`-дефекта клавиатурной границы исправлены на месте; `-1` за `P3`-пробел прямых юнит-тестов на два новых пограничных кейса)*

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Чётко разделяет DOM-перехватчики и вспомогательные предикаты/действия. |
| Dependencies & Usages | A | Чистый DI из `9` ленивых геттеров в алфавитном порядке; использует проектные утилиты `@dxtmisha/functional`. |
| Modernity vs Legacy | A | Использует `Set` (`/* #__PURE__ */ new Set(...)`) для `ARROW_KEYS` и `NON_KEYBOARD_INPUT_TYPES`, Unicode-подсчёт через `Array.from`, `pasteToken`. |
| Component / Class / Hook Design | A | Строгий порядок публичных обработчиков (алфавитный) и защищённых методов (`is*` -> `get*` -> `reset*` -> остальные). |
| Security | A | Обрабатывает ошибки буфера обмена через `ErrorCenter.on(...)`; защищает `disabled`/`readonly` через `isBlocked()`. |
| Accessibility & ARIA | A | Не блокирует навигационные клавиши (`Tab`, стрелки), модификаторы (`isMetaKey`) и IME-композицию (`isComposing`, включая Safari fallback). |
| SSR & Isomorphism | A | Все методы — обработчики клиентских DOM-событий без доступа к `window`/`document` при инстанцировании класса. |
| Memory Safety | A | Не создаёт постоянных глобальных слушателей и таймеров; `pasteToken` отменяет устаревшие асинхронные вставки. |
| Bugs & Edge Cases | A | Исправлены оба `P2`: `isKeydown`/`skipChange` больше не зависают после `Backspace` на `(0, 0)` / неклавиатурного `beforeinput`, а одиночный `Delete` поверх `MASK_CHAR_DELETE` проверяет фактическое изменение значения. |
| Unit Tests | A | `23/23` теста в `MaskEvent.test.ts` (с `./testWarnings`); остаётся `P3` на явные юнит-кейсы новых пограничных ветвей. |
| Project Rules | A | `/* #__PURE__ */` на константах уровня модуля, без `any`, без сокращений, двуязычный JSDoc. |

---

## 2. Применённые немедленные исправления (`P2` и неповеденческие `P1`)

- **[MaskEvent.ts:35-40, 134, 385-401, 478-479](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskEvent.ts#L385-L401)** (`P2`, Bugs & Edge Cases):
  - Добавлен набор `NON_KEYBOARD_INPUT_TYPES` (`insertFromDrop`, `insertReplacementText`, `historyUndo`, `historyRedo`), исключённый из перехвата `isKeydown` в `onBeforeinput` (`MaskEvent.ts:134`).
  - `Backspace` в позиции `(0, 0)` вызывает `this.resetKeyState()`, не оставляя залипших `isKeydown`/`skipChange` без `beforeinput`.
  - В `onKeyup` добавлен сброс `this.isKeydown = false` и `this.skipChange = false`.
- **[MaskEvent.ts:421-428](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/MaskEvent.ts#L421-L428)** (`P2`, Bugs & Edge Cases):
  - В ветке одиночного `Delete` добавлена проверка `beforeValue === this.control().basic.value` для установки `this.skipChange`, исключающая ложные `input`/`change` события при повторном `Delete` поверх уже удалённого слота `MASK_CHAR_DELETE`.
- **[MaskEvent.test.ts:2](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskEvent.test.ts#L2)** (`P3`, Unit Tests): добавлен `import './testWarnings'`.
- **Проверка**: `npx eslint`, `npx vue-tsc --noEmit`, `MaskEvent.test.ts` (`23/23`) — **пройдены**.

---

## 3. Подробные замечания и ошибки (`P0`–`P3`)

- **P0 / P1 / P2**: не обнаружены.

### `P3` — Отсутствуют отдельные юнит-тесты в `MaskEvent.test.ts` для двух исправленных пограничных сценариев

- **Где**: [MaskEvent.test.ts:585-670](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Mask/__tests__/MaskEvent.test.ts#L585-L670)
- **Суть**: Все `23` существующих теста проходят с `./testWarnings`, но целевые юнит-сценарии «`Backspace` на `(0, 0)` без `beforeinput` -> `beforeinput(insertFromDrop)`» и «повторный `Delete` поверх слота `MASK_CHAR_DELETE` при `groupSave: true`» в `MaskEvent.test.ts` пока не добавлены.
