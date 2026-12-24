# Код-ревью: `ImageData.ts`

- **Файл**: [ImageData.ts](../../src/constructors/Image/ImageData.ts)
- **Сущность**: `Image` (получение данных источника)
- **Зависимости**: `computed` (`vue`), `computedAsync`, `ErrorCenter`, `Icons`, `inArray`, `isString`, `skipFrame` (`@dxtmisha/functional`), `ImageBackground` (`./ImageBackground`), `ImageFile` (`./ImageFile`), `ImageLazy` (`./ImageLazy`), `ImagePdf` (`./ImagePdf`), `ImageSource` (`./ImageSource`), `CONSTRUCTOR_ERROR_GROUP` (`../../types/errorTypes`), `ImageTypeValue` (`./basicTypes`)

## 1. Итог и оценка качества

- **Оценка**: **`A (98/100)` → `A (100/100)`** (после исправлений)
- **Вердикт**: Исправления внесены и покрыты тестами, открытых находок нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Маршрутизирует источник к `ImageFile`, `ImagePdf`, `Icons`, `ImageUint8Array`. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | `computedAsync` с отдельным начальным значением для SSR. |
| Security | A | PDF проходит проверку протокола в `ImagePdf`. |
| Accessibility & ARIA | N/A | Разметку и ARIA не формирует. |
| SSR & Isomorphism | A | `initSsr` не использует браузерные API. |
| Memory Safety | A | Blob-URL байтов освобождает `ImageUint8Array`. |
| Bugs & Edge Cases | A | Предыдущее изображение не показывается как PDF во время загрузки. |
| Unit Tests | A | `ImageData.test.ts`: 64/64. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

## 2. Применённые исправления

1. **`ImageData.ts:141` (`P3`, Performance)** — Убрана лишняя загрузка `value` при `picture`/`srcset`. Браузер сам выбирает источник, поэтому предзагрузка не нужна, если размеры не используются.

   ```diff
   @@ -12,2 +12,3 @@ import {
    
   +import { ImageBackground } from './ImageBackground'
    import { ImageFile } from './ImageFile'
   @@ -133,2 +134,15 @@ export class ImageData {
    
   +  /**
   +   * Checks whether the browser selects the displayed source itself and the intrinsic size of `value` is not used.
   +   *
   +   * Проверяет, выбирает ли браузер отображаемый источник сам и не используется ли исходный размер `value`.
   +   * @returns true if preloading is not needed / true, если предзагрузка не нужна
   +   */
   +  protected isSelectedByBrowser(): boolean {
   +    // `picture` and `srcset` are read first, so that other properties do not restart loading of plain images
   +    return Boolean(this.props.picture || this.props.srcset)
   +      && Boolean(this.props.tagImg)
   +      && !ImageBackground.isImageSizeRequired(this.props)
   +  }
   +
      /**
   @@ -162,2 +176,7 @@ export class ImageData {
                  )
   +              // `picture` and `srcset` load their own source, preloading `value` would be a wasted request
   +              || (
   +                isString(image)
   +                && this.isSelectedByBrowser()
   +              )
                ) {
   ```

   - **Тест**: `ImageData.test.ts`, `Image.test.ts`, пройдены; в Chrome лишних запросов нет.

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
