# Код-ревью: `ImageBackground.ts`

- **Файл**: [ImageBackground.ts](../../src/constructors/Image/ImageBackground.ts)
- **Сущность**: `Image` (стили фона и маски)
- **Зависимости**: `computed` (`vue`), `inArray`, `isFilled`, `isString` (`@dxtmisha/functional`), `ImageAdaptiveItem` (`./ImageAdaptiveItem`), `ImageCoordinator` (`./ImageCoordinator`), `ImageTypeValue` (`./basicTypes`)

## 1. Итог и оценка качества

- **Оценка**: **`A (100/100)`**
- **Вердикт**: Исправления внесены и покрыты тестами, открытых находок нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Только вычисление CSS-значений. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | `size` вычисляется через `computed`, зависимости передаются фабриками. |
| Security | A | Кавычки, обратная косая черта и переводы строк в `url("…")` кодируются. |
| Accessibility & ARIA | N/A | Разметку и ARIA не формирует. |
| SSR & Isomorphism | A | Не обращается к браузерным API. |
| Memory Safety | A | Ручной очистки не требует. |
| Bugs & Edge Cases | A | Приоритет `coordinator` → `adaptive` → `size` соблюдается. |
| Unit Tests | A | `ImageBackground.test.ts`: 33/33. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

## 2. Применённые исправления

1. **`ImageBackground.ts:59` (`P3`, Component Design)** — Добавлена проверка, нужны ли размеры изображения. Её использует `ImageData`, чтобы не предзагружать `value` зря.

   ```diff
   @@ -51,2 +51,15 @@ export class ImageBackground {
    
   +  /**
   +   * Checks whether the background size is calculated from the dimensions of the loaded image.
   +   *
   +   * Проверяет, вычисляется ли размер фона по размерам загруженного изображения.
   +   * @param props image properties / свойства изображения
   +   * @returns true if the image dimensions are required / true, если нужны размеры изображения
   +   */
   +  static isImageSizeRequired(props: ImageProps): boolean {
   +    return ImageAdaptiveItem.is(props)
   +      || ImageCoordinator.is(props)
   +      || REGEXP_PERCENT.test(String(props.size ?? ''))
   +  }
   +
      /**
   ```

   - **Тест**: `ImageData.test.ts`, пройдены.

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
