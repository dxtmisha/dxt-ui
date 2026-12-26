# Code Review: `DropzoneInput.ts`

## 1. Executive Summary & Quality Score

- **Оценка:** **A (74 → 100 / 100)**
- **Файл:** [DropzoneInput.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts)
- **Сводка проверок:** `eslint --fix` — `0` ошибок/предупреждений; Vitest `DropzoneInput.test.ts` — `12/12` тестов, `0` warnings/errors.

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Инкапсулирует нативный `<input type="file">`, фильтрацию `accept`/`multiple` и события. |
| Dependencies & Usages | A (100) | Переиспользует `createFileList`, `getObjectNoUndefined`, `setElementValue`, `mergeProps`, `toRaw`. |
| Modernity vs Legacy | A (100) | `shallowRef`, `mergeProps` (вместо `toBind`), `Set` для дедупликации `aria-describedby`. |
| Component / Class / Hook Design | A (100) | Канонический порядок: `setFiles` → `clear` → `open`; `isAcceptedFile` → `getAcceptTokens` → `getDescribedBy` → `filterFiles` → `on*`. |
| Security | A (100) | Нет инъекций, строгая фильтрация по `accept`. |
| Accessibility & ARIA | A (100) | Корректно объединяет внутренний `descriptionId` и внешний `inputAttrs['aria-describedby']`. |
| SSR & Isomorphism | A (100) | Все DOM-вызовы защищены проверкой `this.element.value`. |
| Memory Safety | A (100) | Нет глобальных слушателей, таймеров или наблюдателей. |
| Bugs & Edge Cases | A (100) | Исправлен критический баг `accept="*/*"`, добавлен `try/catch` в `clear()`. |
| Unit Tests | A (100) | `DropzoneInput.test.ts` (12 тестов) покрывает все ветки и регрессии. |
| Project Rules | A (100) | Двуязычный TSDoc, нет `any`, нет сокращений. |

## 2. Applied Immediate Fixes

1. **`P1` — `accept="*/*"` отклонял абсолютно все файлы:** [DropzoneInput.ts:L164-L168](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts#L164-L168)
   - **Категория:** Bugs & Edge Cases
   - **Обоснование:** Ветка `token.endsWith('/*')` преобразовывала `'*/*'` в `baseMime = '*/'`, после чего `fileMime.startsWith('*/')` всегда возвращал `false` — любой файл при drop и change отклонялся.
   ```diff
   +      if (token === '*/*') {
   +        return true
   +      }
   +
          if (token.startsWith('.')) {
   ```
   - **Тест:** пройдено (`DropzoneInput.test.ts`, `Dropzone.test.ts`).

2. **`P1` — Защита `clear()` от WebIDL `TypeError` на `input.files = null`:** [DropzoneInput.ts:L117-L127](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts#L117-L127)
   - **Категория:** Bugs & Edge Cases
   - **Обоснование:** В строгих DOM-реализациях/старых браузерах присваивание `files = null` может бросать `TypeError`. Обёртка `try/catch` выровнена с `setFiles()` при сохранении сброса `value = ''` и совместимости с моками.
   ```diff
      readonly clear = (): void => {
        if (this.element.value) {
          this.element.value.value = ''
   -      this.element.value.files = null
   +
   +      try {
   +        this.element.value.files = null
   +      } catch {
   +        // Ignore WebIDL TypeError in strict DOM runtimes where files rejects null
   +      }
        }
      }
   ```
   - **Тест:** пройдено (`DropzoneInput.test.ts`).

3. **`P2` — Объединение `aria-describedby` на `<input type="file">`:** [DropzoneInput.ts:L32-L70](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts#L32-L70), [L197-L221](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/Dropzone/DropzoneInput.ts#L197-L221)
   - **Категория:** Accessibility & ARIA
   - **Обоснование:** Добавлен опциональный коллбэк `descriptionId` (5-й параметр конструктора после `emits` согласно порядку кастомных опций) и метод `getDescribedBy()`, объединяющий внешние и внутренние ID через `Set` без дубликатов.
   - **Тест:** пройдено (`DropzoneInput.test.ts`, `Dropzone.test.ts`).

## 3. Detailed Findings & Bugs

- ✅ **`P1` (`DropzoneInput.ts:164-168`):** `accept="*/*"` отклонял все файлы. Исправлено ранним `return true`.
- ✅ **`P1` (`DropzoneInput.ts:117-127`):** `input.files = null` в `clear()` не был защищён от WebIDL `TypeError`. Исправлено через `try/catch`.
- ✅ **`P2` (`DropzoneInput.ts:32-70`, `197-221`):** `<input type="file">` не получал `aria-describedby` для описания Dropzone. Исправлено.
- ℹ️ **Примечание (`onClick` → `clear()`):** вызов `clear()` перед открытием системного диалога позволяет повторно выбрать тот же файл (`change` сработает), но при отмене диалога нативный `input.files` очищается, тогда как `DropzoneFiles` сохраняет прежний список. Поведение сохранено намеренно согласно существующему контрактному тесту `DropzoneInput.test.ts`.
