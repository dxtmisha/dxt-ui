# Код-ревью: `ImageUint8Array.ts`

- **Файл**: [ImageUint8Array.ts](../../src/constructors/Image/ImageUint8Array.ts)
- **Сущность**: `Image` (изображение из байтов)
- **Зависимости**: `watch` (`vue`), `DesignLifecycleAbstract` (`@dxtmisha/functional`)

## 1. Итог и оценка качества

- **Оценка**: **`A (98/100)` → `A (100/100)`** (после исправлений)
- **Вердикт**: Исправления внесены и покрыты тестами, открытых находок нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Только преобразование байтов. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Наследует `DesignLifecycleAbstract`. |
| Security | A | SVG загружается как картинка, скрипты в нём не выполняются. |
| Accessibility & ARIA | N/A | Разметку и ARIA не формирует. |
| SSR & Isomorphism | A | Blob и `Image` используются только после монтирования. |
| Memory Safety | A | Blob-URL освобождается при замене, смене типа и unmount. |
| Bugs & Edge Cases | A | SVG распознаётся с BOM, пробелами, комментарием и doctype. |
| Unit Tests | A | `ImageUint8Array.test.ts`: 31/31. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

## 2. Применённые исправления

1. **`ImageUint8Array.ts:165` (`P3`, Bugs & Edge Cases)** — Распознавание SVG. SVG с BOM, пробелами, комментарием или doctype в начале определялся как `image/jpeg` и не отображался.

   ```diff
   @@ -8,2 +8,8 @@ import type { ImageProps } from './props'
    
   +/** Start of an SVG document: element, XML declaration, comment or doctype / Начало SVG-документа: элемент, объявление XML, комментарий или doctype */
   +const REGEX_SVG = /^\s*<(?:svg|\?xml|!--|!doctype\s+svg)/i
   +
   +/** Number of leading bytes inspected to recognise SVG / Количество начальных байт для распознавания SVG */
   +const SVG_DETECTION_LENGTH = 256
   +
    /**
   @@ -157,19 +163,4 @@ export class ImageUint8Array extends DesignLifecycleAbstract {
    
   -    if (
   -      (
   -        bytes.length >= 4
   -        && bytes[0] === 0x3C
   -        && bytes[1] === 0x73
   -        && bytes[2] === 0x76
   -        && bytes[3] === 0x67
   -      )
   -      || (
   -        bytes.length >= 5
   -        && bytes[0] === 0x3C
   -        && bytes[1] === 0x3F
   -        && bytes[2] === 0x78
   -        && bytes[3] === 0x6D
   -        && bytes[4] === 0x6C
   -      )
   -    ) {
   +    // TextDecoder drops the byte order mark, so the check starts at the first meaningful character
   +    if (REGEX_SVG.test(new TextDecoder().decode(bytes.subarray(0, SVG_DETECTION_LENGTH)))) {
          return 'image/svg+xml'
   ```

   - **Тест**: `ImageUint8Array.test.ts`, пройдены; Chrome декодирует все четыре варианта.

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
