# Код-ревью: сущность `Image`

- **Каталог**: [Image](../../src/constructors/Image)
- **Состав**: 22 файла с логикой, `style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`

## 1. Итог и оценка качества

- **Оценка**: **`A (85/100)` → `A (99/100)`** (после исправлений)
- **Вердикт**: открытых `P0`–`P2` нет, остаётся один принятый `P3`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Оркестратор `Image` + рендер `ImageDesign` + 20 узких классов; подключение через `ImageInclude`. |
| Dependencies & Usages | A | Циклов времени выполнения не найдено; `textInclude` назван отдельно, потому что `text` занят `ImageText`. |
| Modernity vs Legacy | A | `computed`, `shallowRef`, `computedAsync`; устаревших приёмов нет. |
| Component / Class / Hook Design | A | Зависимости создаются по типу источника; контракт ошибок общий (`ErrorCenter`). |
| Security | A | Фон и маска экранируются, цвет и позиция с `;` отклоняются, PDF только `http(s)` или `application/pdf`. |
| Accessibility & ARIA | A− | Имя или `aria-hidden` есть всегда; значок `two-tone` в тёмной теме почти не виден. |
| SSR & Isomorphism | A | Общее состояние в `ServerStorage`; бинарные типы определяются после монтирования. |
| Memory Safety | A | Наблюдатели, watch, `resize` и blob-URL освобождаются. |
| Bugs & Edge Cases | A | Найденные дефекты исправлены. |
| Unit Tests | A | 31 файлов, 697/697. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

### Поток данных

`props.value` → `ImageType` (тип) → `ImageData` (данные: `ImageFile`, `ImagePdf`, `ImageUint8Array`, `Icons`) → `ImageBackground` / `ImageImg` / `ImageText` → `ImageDesign`. Размеры считают `ImageAdaptiveItem` → `ImageAdaptiveGroup` → `ImageCalculationList`; `ImageCoordinator` и `ImagePosition` задают кадр. Событие `load` эмитит `ImageEvent` или `ImageResponsive`.

### Отчёты по файлам

| Файл | Оценка | Роль |
| --- | :---: | --- |
| [ImageAdaptiveGroup.ts](./code_review_ImageAdaptiveGroup.md) | 100 | согласованный расчёт адаптивных изображений одной группы |
| [ImageAdaptiveItem.ts](./code_review_ImageAdaptiveItem.md) | 100 | расчёт размера одного адаптивного изображения |
| [ImageBackground.ts](./code_review_ImageBackground.md) | 100 | стили фона и маски |
| [ImageCalculation.ts](./code_review_ImageCalculation.md) | 100 | минимумы и максимумы размеров группы |
| [ImageCalculationList.ts](./code_review_ImageCalculationList.md) | 100 | список расчётов по группам |
| [ImageCoordinator.ts](./code_review_ImageCoordinator.md) | 99 → 100 | обрезка по четырём отступам |
| [ImageData.ts](./code_review_ImageData.md) | 98 → 100 | получение данных источника |
| [ImageDesign.tsx](./code_review_ImageDesign.md) | 99 → 100 | разметка компонента |
| [ImageEvent.ts](./code_review_ImageEvent.md) | 100 | событие `load` |
| [ImageFile.ts](./code_review_ImageFile.md) | 100 | чтение файла и загрузка изображения |
| [ImageImg.ts](./code_review_ImageImg.md) | 100 | атрибуты `img` и `picture` |
| [ImageInclude.ts](./code_review_ImageInclude.md) | 85 → 100 | подключение изображения в другие компоненты |
| [ImageLazy.ts](./code_review_ImageLazy.md) | 100 | отложенная загрузка |
| [ImagePdf.ts](./code_review_ImagePdf.md) | 100 | проверка и адрес PDF |
| [ImagePosition.ts](./code_review_ImagePosition.md) | 100 | позиция фона |
| [ImagePositionValue.ts](./code_review_ImagePositionValue.md) | 100 | нормализация значения позиции |
| [ImageResponsive.ts](./code_review_ImageResponsive.md) | 100 | выбранный браузером источник |
| [ImageSource.ts](./code_review_ImageSource.md) | 100 | префикс `image:` |
| [ImageText.ts](./code_review_ImageText.md) | 100 | имя иконки, код флага, адрес PDF |
| [ImageType.ts](./code_review_ImageType.md) | 100 | определение типа источника |
| [ImageUint8Array.ts](./code_review_ImageUint8Array.md) | 98 → 100 | изображение из байтов |
| [Image.ts](./code_review_Image.md) | 95 → 100 | главный класс компонента |

## 2. Применённые исправления

1. **`Image.ts:306` (`P2`, Security)** — Цвет с `;` не попадает в `style`. Значение вида `#000;position:fixed` при SSR добавляло лишние объявления.

   ```diff
   -          if (isString(value)) {
   +          if (isString(value) && !value.includes(';')) {
   ```

   - **Тест**: `Image.unit.test.ts`, пройдены.

2. **`Image.ts:192` (`P3`, Accessibility, по решению разработчика)** — PDF не скрыт от вспомогательных технологий. `<object>` лежал внутри `role="img"`, а без `alt` ещё и `aria-hidden`.

   ```diff
   +    if (this.i('type').get() === ImageTypeValue.pdf) {
   +      return {}
   +    }
   ```

   - **Тест**: `Image.test.ts`, пройдены; DOM проверен в Chrome, скринридер не проверялся.

3. **`Image.ts:327` (`P3`, Accessibility, по решению разработчика)** — Имя PDF без `alt`. Текст берётся из `TextInclude`, новый проп `textPdf`, по умолчанию `PDF document`.

   ```diff
   -      data: this.i('data').image.value
   +      data: this.i('data').image.value,
   +      ...(isPdf ? AriaStaticInclude.label(this.props.alt || this.i('textInclude').pdf) : {})
   ```

   - **Тест**: `Image.test.ts`, `TextInclude.test.ts`, пройдены.

4. **`Image.ts:302` (`P3`, Visual, по решению разработчика)** — Убраны стили фона для `flag-*`. Флаг теперь рисует `ImageDesign.renderFlag`.

   ```diff
   -        case ImageTypeValue.flag:
   -          return {
   -            'background-image': this.i('background').image,
   -            'background-size': 'contain'
   -          }
   ```

   - **Тест**: `Image.unit.test.ts`, пройдены.

5. **`ImageBackground.ts:59` (`P3`, Component Design)** — Добавлена проверка, нужны ли размеры изображения. Её использует `ImageData`, чтобы не предзагружать `value` зря.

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

6. **`ImageCoordinator.ts:92` (`P3`, Bugs & Edge Cases)** — Размер ограничен нулём. При сумме противоположных отступов больше 100 получался отрицательный `background-size`, и браузер его отбрасывал.

   ```diff
   @@ -91,4 +91,4 @@ export class ImageCoordinator {
        return {
   -      width: 100 - coordinator[1] - coordinator[3],
   -      height: 100 - coordinator[2] - coordinator[0]
   +      width: Math.max(0, 100 - coordinator[1] - coordinator[3]),
   +      height: Math.max(0, 100 - coordinator[2] - coordinator[0])
        }
   ```

   - **Тест**: `ImageCoordinator.test.ts`, пройдены.

7. **`ImageData.ts:141` (`P3`, Performance)** — Убрана лишняя загрузка `value` при `picture`/`srcset`. Браузер сам выбирает источник, поэтому предзагрузка не нужна, если размеры не используются.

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

8. **`ImageDesign.tsx:196` (`P3`, Visual, по решению разработчика)** — `flag-*` растягивается по контейнеру, как `f-*`. CSS-фон сохраняет пропорции SVG, а фрагмент `#svgView` не работает в iOS Safari. Поведение меняется: флаг больше не фон.

   ```diff
   @@ -172,2 +172,6 @@ export class ImageDesign<
    
   +    if (type === ImageTypeValue.flag) {
   +      return this.renderFlag()
   +    }
   +
        if (type === ImageTypeValue.flagCompressed) {
   @@ -182,2 +186,25 @@ export class ImageDesign<
    
   +  /**
   +   * Rendering the flag stretched to the container.
   +   * A CSS background keeps the aspect ratio of SVG images, `preserveAspectRatio` of the nested image overrides it.
   +   *
   +   * Рендеринг флага, растянутого по контейнеру.
   +   * CSS-фон сохраняет пропорции SVG-изображений, `preserveAspectRatio` вложенного изображения это отменяет.
   +   * @returns rendered flag VNode or undefined while the source is loading /
   +   * отрендеренный VNode флага либо undefined, пока источник загружается
   +   */
   +  readonly renderFlag = (): VNode | undefined => {
   +    const href = this.item.i('background').imageSrc
   +
   +    if (!href) {
   +      return undefined
   +    }
   +
   +    return h(
   +      'svg',
   +      { width: '100%', height: '100%' },
   +      h('image', { href, width: '100%', height: '100%', preserveAspectRatio: 'none' })
   +    )
   +  }
   +
      /**
   ```

   - **Тест**: `Image.test.ts`, `Image.ssr.test.ts`, пройдены; проверено в Chrome и iOS Safari.

9. **`ImageInclude.ts:33` (`P1`, Bugs & Edge Cases)** — `File` и `ArrayBuffer` снова отображаются. Регрессия коммита `15221b2b1`: у них нет собственных ключей, и `isFilled` считает их пустыми.

   ```diff
   @@ -3,3 +3,3 @@
    import { mergeProps } from 'vue'
   -import { type ConstrBind, type ConstrEmit, type DesignComponents, type DesignName, getBind, isFilled, isNull } from '@dxtmisha/functional'
   +import { type ConstrBind, type ConstrEmit, type DesignComponents, type DesignName, getBind, isFile, isFilled, isNull } from '@dxtmisha/functional'
    
   @@ -33,3 +33,8 @@ export class ImageInclude extends ComponentIncludeAbstract<
      static is(props?: ImagePropsInclude): boolean {
   -    return isFilled(props?.image)
   +    const image: unknown = props?.image
   +
   +    // File and ArrayBuffer have no own keys, so `isFilled` treats them as empty
   +    return isFile(image)
   +      || image instanceof ArrayBuffer
   +      || isFilled(image)
      }
   ```

   - **Тест**: `ImageInclude.test.ts`, пройдены.

10. **`ImageUint8Array.ts:165` (`P3`, Bugs & Edge Cases)** — Распознавание SVG. SVG с BOM, пробелами, комментарием или doctype в начале определялся как `image/jpeg` и не отображался.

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

1. **`P3` (`style.scss:137`, Accessibility)**: шрифт `material-icons-two-tone` имеет собственный чёрный цвет, в тёмной теме значок почти не виден. По решению разработчика не меняется.

Границы проверки: код прочитан без комментариев, JSDoc и содержимое тестов построчно не аудировались.
