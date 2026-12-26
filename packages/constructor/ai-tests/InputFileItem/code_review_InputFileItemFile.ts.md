# Code Review: `InputFileItemFile.ts`

## 1. Executive Summary & Quality Score

- **Оценка**: **Grade A** (`76 -> 98 / 100`)
- **Файл**: `packages/constructor/src/constructors/InputFileItem/InputFileItemFile.ts`
- **Статус**: Повторная проверка (regression) пройдена. Исправлены `isImage()` на PDF с PNG-миниатюрой, приоритет `imageOriginal` и fallback на `getIcon()` для изображений без `src`/`file`/`thumbnail`; `new GeoIntl()` заменён на `GeoIntl.getInstance()`, `crop` переведён на фабрику; `InputFileItemFile.test.ts` (76/76) зелёный.

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | 10/10 | `mediaFile` — `computed` сразу после конструктора; фабрика `() => InputFileItemCrop`. |
| Dependencies & Usages | 10/10 | Переиспользует `GeoIntl.getInstance()`, `toNumber`, `MediaFile`. |
| Modernity vs Legacy | 10/10 | Строгая типизация, без `any`. |
| Component / Class / Hook Design | 10/10 | Канонический порядок членов и методов. |
| Security | 10/10 | Нет мутаций входных объектов и небезопасных операций. |
| Accessibility & ARIA | N/A | Не применимо. |
| SSR & Isomorphism | 10/10 | Использует `GeoIntl.getInstance()` с изоляцией `ServerStorage`. |
| Memory Safety | 10/10 | Вычисляемое свойство не создаёт утечек. |
| Bugs & Edge Cases | 9.5/10 | Исправлена классификация PDF с PNG-превью и выбор полного изображения для `ImageCrop`. |
| Unit Tests | 10/10 | 75 тестов включая type-check, Unicode, `0`, `NaN`, `Infinity` + `testWarnings`. |
| Project Rules | 9.5/10 | `Readonly<InputFileItemPropsBasic>`, двуязычный TSDoc. |

## 2. Applied Immediate Fixes

1. **`InputFileItemFile.ts` — `getSource`, `mediaFile`, `image`, `imageOriginal` (`P1`, Bugs & Edge Cases)**
   - **Причина**: `getSource()` ставил `this.thumbnail` первым, из-за чего PDF-файл с PNG-превью ошибочно классифицировался как изображение (`isImage() === true`), а `imageOriginal` отдавал мелкую миниатюру в `ImageCrop` вместо исходного `src`/`file`.
   - **Исправление**:
     - `getSource()` теперь приоритизирует сам файл: `this.getFile() || this.src || this.name || this.thumbnail || undefined`.
     - `mediaFile` упрощён без ветки `source === this.thumbnail`.
     - `image` сохраняет приоритет `props.image` -> `thumbnail` -> `src || file` (для изображений) -> `getIcon()`.
     - `imageOriginal` приоритизирует `props.image` -> `src || file` (для изображений) -> `thumbnail`.
   - **Проверка**: Добавлены регрессионные тесты в `InputFileItemFile.test.ts` (75/75 зелёные).

2. **`InputFileItemFile.ts` — `GeoIntl.getInstance()`, `Readonly<>` и фабрика `crop` (`P2`, Performance / Architecture)**
   - **Причина**: `new GeoIntl()` создавал новый экземпляр при каждом обращении к `sizeFormatted`; `crop` передавался как прямой экземпляр.
   - **Исправление**: Заменено на `GeoIntl.getInstance().sizeFile(this.size)`, `props: Readonly<InputFileItemPropsBasic>` и `crop: () => InputFileItemCrop`.
   - **Проверка**: `InputFileItemFile.test.ts` (75/75) прошёл с 0 предупреждений.

3. **`InputFileItemFile.ts` — `image` fallback на `getIcon()` (`P1`, Visual / Edge Case)**
   - **Причина**: Для файла с расширением изображения без `src`/`file`/`thumbnail` геттер `image` возвращал `undefined`, из-за чего в `tile` отображался пустой серый квадрат.
   - **Исправление**: Проверка `const source = this.src || this.getFile(); if (source) return source`, иначе переход к `return this.getIcon()`.
   - **Проверка**: `InputFileItemFile.test.ts` (76/76, включая `falls back to file icon when image name has no src, file, or thumbnail`).

## 3. Detailed Findings & Bugs

- **✅ P1 — `InputFileItemFile.ts`**: Неверный приоритет `thumbnail` в `getSource()` и `imageOriginal`. Воспроизведение: PDF + PNG-thumbnail -> `isImage()` возвращал `true`; фото + thumbnail -> `ImageCrop` получал уменьшенную миниатюру. Исправлено.
- **✅ P2 — `InputFileItemFile.ts`**: `new GeoIntl()` на каждом чтении `sizeFormatted`, raw-зависимость `crop`, отсутствие `Readonly<>`. Исправлено.
