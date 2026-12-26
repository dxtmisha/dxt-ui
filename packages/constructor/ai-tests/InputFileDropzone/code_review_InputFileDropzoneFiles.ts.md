# Code Review: `InputFileDropzoneFiles.ts`

- **Файл:** [InputFileDropzoneFiles.ts](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputFileDropzone/InputFileDropzoneFiles.ts)

## 1. Executive Summary & Quality Score

- **Итоговая оценка:** **A (82 → 100 / 100)**
- **Сводка:** Исправлено тихое отклонение всех файлов при `maxFileSize: NaN` или отрицательном значении, а также устранена дублирующаяся аллокация `Array.from(files)` (заменено на один проход по индексу с защитой от пропущенных элементов).

| Категория | Оценка | Комментарий |
|---|---|---|
| Architecture & Modularity | A (100) | Изолированная фильтрация по `maxFileSize` и отправка `add`/`reject`. |
| Dependencies & Usages | A (100) | Минимальные зависимости (`ConstrEmit`, типы пропсов/эмитов). |
| Modernity vs Legacy | A (100) | Строгая типизация `Readonly<InputFileDropzoneProps>` и явный возвращаемый тип `File[]`. |
| Component / Class / Hook Design | A (100) | Один метод `setFiles`, без лишнего состояния. |
| Security | A (100) | Безопасная обработка границ чисел и разреженных списков файлов. |
| Accessibility & ARIA | N/A | Не рендерит DOM/ARIA. |
| SSR & Isomorphism | A (100) | Чистая логика без браузерных глобалов. |
| Memory Safety | A (100) | Устранено лишнее копирование `Array.from(files)`. |
| Bugs & Edge Cases | A (100) | Проверены `undefined`, `[]`, `0`, `NaN`, `-1`, `Infinity`, разреженные массивы, отсутствие `emits`. |
| Unit Tests | A (100) | `InputFileDropzoneFiles.test.ts` (11/11 ✅). |
| Project Rules | A (100) | Двуязычный TSDoc, без сокращений и без `any`. |

## 2. Applied Immediate Fixes

1. **`InputFileDropzoneFiles.ts:39-61` — `P1` — Bugs & Edge Cases:** добавлена проверка `!Number.isNaN(maxFileSize) && maxFileSize >= 0`, сохранён порог `maxFileSize = 0` и `Infinity`, цикл переведён на один индексный проход с пропуском `undefined`-элементов.

```diff
     const maxFileSize = this.props.maxFileSize
+    const hasMaxFileSize = (
+      maxFileSize !== undefined
+      && !Number.isNaN(maxFileSize)
+      && maxFileSize >= 0
+    )
     const validFiles: File[] = []
     const rejectedFiles: File[] = []
+    const length = files.length
 
-    if (maxFileSize !== undefined) {
-      for (const file of Array.from(files)) {
-        if (file.size <= maxFileSize) {
-          validFiles.push(file)
-        } else {
-          rejectedFiles.push(file)
-        }
+    for (let index = 0; index < length; index++) {
+      const file = files[index]
+
+      if (!file) {
+        continue
       }
-    } else {
-      validFiles.push(...Array.from(files))
+
+      if (!hasMaxFileSize || file.size <= maxFileSize) {
+        validFiles.push(file)
+      } else {
+        rejectedFiles.push(file)
+      }
     }
```

- **Результат верификации:** `InputFileDropzoneFiles.test.ts` (11/11 ✅), ESLint `0 errors, 0 warnings`.

## 3. Detailed Findings & Bugs

- **✅ `P1` — `InputFileDropzoneFiles.ts:43-49` (`maxFileSize: NaN` / `< 0`):** ранее `file.size <= NaN` всегда возвращало `false`, молча отклоняя все файлы. Исправлено проверкой `hasMaxFileSize`.
- **✅ `P2` — `InputFileDropzoneFiles.ts:44-52` (лишний `Array.from(files)` и разреженные массивы):** заменён на один индексный цикл с кэшированием `files.length` и пропуском пустых элементов.
