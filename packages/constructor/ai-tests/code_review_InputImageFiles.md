# Код-ревью файла: `InputImageFiles.ts` (`packages/constructor/src/constructors/InputImage/InputImageFiles.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **84 → 100 / 100 (A)**
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `0` `P2`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Изолированная работа с `File`, `FileList`, ресайзом и `crop` |
| Dependencies & Usages | A | Использует `ImageFile` и `resizeImage` из пакета |
| Modernity vs Legacy | A | Монотонный счётчик `activeFileRequest` защищает от устаревших ответов |
| Component / Class / Hook Design | A | Исправлен порядок членов (`file` → `activeFileRequest` → `constructor` → методы) |
| Security | A | Проверка `ImageFile.isImage(file)` и `maxFileSize` до чтения `Data URL` |
| Accessibility & ARIA | N/A | Логика файлов |
| SSR & Isomorphism | A | Нет прямого обращения к DOM вне `ImageFile` |
| Memory Safety | A | `clear()` освобождает `file.value` |
| Bugs & Edge Cases | A | `file.value` обновляется только после успешных `processFile` и `getDimensions`; `getDimensions` обёрнут в `try/catch` |
| Unit Tests | A | `InputImageFiles.test.ts` (`24/24` зелёные) |
| Project Rules | A | Двуязычный JSDoc, без `any`, без сокращений |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. [InputImageFiles.ts:22-41](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageFiles.ts#L22-L41) — **`P2` (порядок членов класса):** `readonly file` перенесён выше `private activeFileRequest` и `constructor(...)`.
2. [InputImageFiles.ts:119-203](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageFiles.ts#L119-L203) — **`P1` RESOLVED (2026-12-22):** `this.file.value = file` присваивается только после успешных `processFile` и `getDimensions`; `getDimensions` обёрнут в `try/catch`. Проверено: `vitest` (`24/24`), `eslint`, `vue-tsc`, Puppeteer (`valid.png` `70B` сохраняет `"70 / 2097152"` после `invalid.txt` и `large.png`).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P1` (уничтожение ссылки `this.file.value` при загрузке невалидного файла и отсутствие `try/catch` в `getDimensions`):**
  1. [InputImageFiles.ts:121-156](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageFiles.ts#L121-L156):
     - **Трассировка:** загружен `valid.png` (`file.value = validFile`, `value.item.value = { value: dataUrl, size: validFile.size, ... }`). Пользователь выбирает `invalid.txt` или файл больше `maxFileSize`. Строка 121 сразу ставит `this.file.value = invalidFile`, строка 127 возвращает `undefined`, строка 155 сбрасывает `this.file.value = undefined` — **старая картинка остаётся в `value.item.value`, но `file.value` потерян**, что сбрасывает `InputImageSize.fileSize` с реального размера `File` на приблизительную оценку base64 (или `undefined` для URL).
     - **Рекомендуемый фикс:** присваивать `this.file.value = file` только после успешного `processFile` (либо восстанавливать предыдущее значение при ошибке), сохраняя сброс при `file === undefined`.
  2. [InputImageFiles.ts:184-199](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageFiles.ts#L184-L199): `ImageFile.createImage(source)` при исключении логирует ошибку в `ErrorCenter` и **пробрасывает её дальше** (`ImageFile.ts:116`). В отличие от `InputImageSize.setSize`, `getDimensions` не имеет `try/catch`, поэтому при сбое декодирования `setFile` завершится необработанным rejection, оставив `this.file.value` на новом файле без обновления `value.item.value`.
- **`P3` (заглушка `setFile(undefined)`):** [InputImageFiles.ts:121-125](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageFiles.ts#L121-L125) сбрасывает `this.file.value`, но не трогает `value.item.value`.
