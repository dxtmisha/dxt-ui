# Code Review: `InputFile.ts`

- **Файл:** `src/constructors/InputFile/InputFile.ts`

## 1. Executive Summary & Quality Score

**Оценка: C (74) → A (99).** Оркестратор собран из готовых `Field*`-классов и include-классов, своей логики мало. Открытых `P0`–`P2` нет.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Только связывает зависимости через `constructorItems` |
| Dependencies & Usages | A | Переиспользует `Field*`, `FieldLabelInclude`, `FieldMessageInclude`, `InputFileDropzoneInclude` |
| Modernity vs Legacy | A | Vue 3; единственное обращение к DOM — поиск элемента для фокуса |
| Component / Class / Hook Design | A | Значение обновляется только через `FieldEventInclude.onValue` |
| Security | A | Нативный input не получает `name`, поэтому форма не отправит удалённые файлы |
| Accessibility & ARIA | A | `role="group"`, подпись и описание, фокус после удаления |
| SSR & Isomorphism | A | DOM читается только из обработчиков действий; id через `getElementId` |
| Memory Safety | A | Нет слушателей и таймеров |
| Bugs & Edge Cases | A | См. P3 про двойной `reject` |
| Unit Tests | A | Интеграционные тесты на настоящих `Dropzone` и `InputFileItem`, unit и SSR |
| Project Rules | A | Двуязычный JSDoc, порядок членов |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

### F1 · `InputFile.ts:289-300` · P1 · Accessibility — фокус терялся после удаления и повтора

Нажатая кнопка убирается из DOM, и `document.activeElement` становился `body`. Найдено в браузере.

```diff
+  readonly focusItem = async (index: number): Promise<void> => {
+    await nextTick()
+    const items = this.element.value?.querySelectorAll<HTMLElement>(`.${this.naming.getSubClass('item')}`)
+    const item = items?.[Math.min(index, items.length - 1)]
+    if (item) item.focus()
+    else this.focus()
+  }
```

### F2 · `InputFile.ts:335-354` · P1 · Data integrity — нативная отправка формы передавала удалённые файлы

Нативный input хранит только последний выбор, а не список.

```diff
+    delete attrs.name
     delete attrs.required
```

Вернуть атрибут можно через `dropzoneAttrs.inputAttrs`.

### F3 · `InputFile.ts:194-202, 266-268` · P2 · Bugs — общий пустой массив значения по умолчанию

```diff
-        []
+        undefined,
+        false
...
+  readonly clear = (): void => {
+    this.i('event').onValue([])
+  }
```

`clear` каждый раз ставит новый пустой список.

### F4 · `InputFile.ts:275-300` · P2 · Project Rules — `focus` перед `focusItem`

Методы переставлены по алфавиту, код не менялся.

Проверки после правок (2026-12-31): vitest `src/constructors/InputFile*` — 28 файлов, 276/276 (из них InputFile — 83); `vue-tsc --noEmit` — 0 ошибок; `eslint` папки InputFile — 0 замечаний; `vite build` — успешно.

## 3. Detailed Findings & Bugs (`P0`–`P3`)

### P3 · `InputFile.ts:320-321` — `reject` может прийти дважды за один выбор

Область сброса отклоняет файлы по `maxFileSize`, `InputFile` — по `maxlength`. Обработчик должен накапливать список, а не заменять его (демо так и делает). Объединение потребовало бы изменить контракт `InputFileDropzone`.

### P3 · `InputFile.ts:292` — поиск элементов по классу

`querySelectorAll` по `naming.getSubClass('item')` — чтение DOM только для фокуса. Альтернатива (ref на каждый элемент) потребовала бы менять `InputFileList`.
