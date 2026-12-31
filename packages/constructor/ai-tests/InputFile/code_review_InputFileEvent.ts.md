# Code Review: `InputFileEvent.ts`

- **Файл:** `src/constructors/InputFile/InputFileEvent.ts`

## 1. Executive Summary & Quality Score

**Оценка: A (95) → A (100).** Узкий класс действий пользователя; все действия, меняющие значение, проверяют `isEnabled`.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Одна ответственность: действия пользователя |
| Dependencies & Usages | A | Зависимости передаются геттерами; только `import type` |
| Modernity vs Legacy | A | Без устаревших приёмов |
| Component / Class / Hook Design | A | Стрелочные поля для передачи обработчиками |
| Security | A | Пользовательских строк не интерпретирует |
| Accessibility & ARIA | A | Просит перевести фокус после удаления и повтора |
| SSR & Isomorphism | A | Вызывается только из действий пользователя |
| Memory Safety | A | Ресурсов не держит |
| Bugs & Edge Cases | A | `disabled`/`readonly` и отсутствующий элемент покрыты |
| Unit Tests | A | `InputFileEvent.test.ts` |
| Project Rules | A | Двуязычный JSDoc, порядок членов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### F1 · `InputFileEvent.ts:124-131` · P2 · Bugs — позиция фокуса вычислялась после `retry`

Если обработчик `retry` заменял элемент без `id` новым объектом, `getIndex` возвращал `-1` и фокус уходил на поле выбора.

```diff
     if (this.event().isEnabled()) {
+      const index = this.files().getIndex(item)
+
       this.emits?.('retry', item)
-      this.focusItem(this.files().getIndex(item))
+      this.focusItem(index)
     }
```

Добавлен тест «keeps the focus position when the retry handler replaces an item without an identifier».

### F2 · `InputFileEvent.ts:124-140` · P2 · Project Rules — `open` перемещён после `onRetry`

Только порядок членов.

Проверки после правок (2026-12-31): vitest `src/constructors/InputFile*` — 28 файлов, 276/276 (из них InputFile — 83); `vue-tsc --noEmit` — 0 ошибок; `eslint` папки InputFile — 0 замечаний; `vite build` — успешно.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

Открытых замечаний нет.
