# Код-ревью файла: `InputImageEvent.ts` (`packages/constructor/src/constructors/InputImage/InputImageEvent.ts`)

## 1. Executive Summary & Quality Score

- **Оценка:** **88 → 100 / 100 (A)**
- **Гейт:** **Fast Track** (`0` `P0`, `0` `P1`, `0` `P2`)

| Категория | Оценка | Комментарий |
| --- | --- | --- |
| Architecture & Modularity | A | Компактный класс обработчиков событий с DI-геттерами |
| Dependencies & Usages | A | Чистые `import type` зависимости, без циклических импортов |
| Modernity vs Legacy | A | `readonly`-стрелки сохраняют `this` при передаче в коллбэки |
| Component / Class / Hook Design | A | Порядок членов соблюдён (`constructor` → `onCropResize`, `onDropzoneInput`, `open`) |
| Security | A | Нет небезопасных DOM/URL-операций |
| Accessibility & ARIA | N/A | Обработка событий |
| SSR & Isomorphism | A | Нет обращений к браузерным глобалам |
| Memory Safety | A | Нет подписок и таймеров |
| Bugs & Edge Cases | A | `onAndChange(event)` вызывается только при успешном `setFiles`; `onCropResize` проверяет `isEnabled()` |
| Unit Tests | A | `InputImageEvent.test.ts` (`8/8` зелёные) |
| Project Rules | A | Двуязычный JSDoc, без `any`, без сокращений |

## 2. Applied Immediate Fixes (`P2` & Non-Behavioral `P1`)

1. [InputImageEvent.ts:33-57](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageEvent.ts#L33-L57) — **`P1` & `P3` RESOLVED (2026-12-22):** `onDropzoneInput` вызывает `onAndChange(event)` только когда `setFiles` вернул не-`undefined`; `onCropResize` проверяет `this.event().isEnabled()`. Проверено: `vitest` (`8/8`), `eslint`, `vue-tsc`, Puppeteer (`invalid.txt` не эмитит событие).

## 3. Detailed Findings & Bugs (`P0`–`P3`)

- **`P1` (гонка и ложный эмит событий в `onDropzoneInput`):** [InputImageEvent.ts:45-51](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageEvent.ts#L45-L51)
  - **Трассировка:**
    1. Пользователь выбирает большой файл `A` → `onDropzoneInput(eventA, listA)` ждёт `this.files().setFiles(listA)` (`activeFileRequest = 1`).
    2. До завершения `A` пользователь выбирает маленький файл `B` → `setFiles(listB)` (`activeFileRequest = 2`), обновляет изображение на `B`, вызывает `onAndChange(eventB)`.
    3. `setFiles(listA)` завершается с `undefined` (проверка `1 !== 2` отбрасывает результат), **но строка 50 всё равно вызывает `this.event().onAndChange(eventA)`**.
    4. Аналогично при выборе невалидного файла (`.txt` или превышающего `maxFileSize`) `setFiles` возвращает `undefined`, но `input` / `change` / `update:modelValue` всё равно эмитятся (подтверждено в Chromium: выбор `invalid.txt` после `valid.png`).
  - **Ожидаемый контракт:** вызывать `onAndChange(event)` только когда `setFiles` успешно обновил изображение (либо явно согласовать поведение для пустого `FileList` в `InputImageEvent.test.ts:120-127`).
- **`P3` (порядок проверки `disabled`/`readonly` в `onCropResize`):** [InputImageEvent.ts:33-36](file:///Users/tung/Documents/GitHub/dxt-ui/packages/constructor/src/constructors/InputImage/InputImageEvent.ts#L33-L36) — `this.files().setCrop(event.coordinator)` вызывается до проверки `isEnabled()` внутри `this.event().onValue()`. При обходе UI-флагов на `ImageCrop` координаты изменятся без эмита.
