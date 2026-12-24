# Код-ревью: `ImageInclude.ts`

- **Файл**: [ImageInclude.ts](../../src/constructors/Image/ImageInclude.ts)
- **Сущность**: `Image` (подключение изображения в другие компоненты)
- **Зависимости**: `mergeProps` (`vue`), `getBind`, `isFile`, `isFilled`, `isNull` (`@dxtmisha/functional`), `ComponentIncludeAbstract` (`../../classes/ComponentIncludeAbstract`)

## 1. Итог и оценка качества

- **Оценка**: **`A (85/100)` → `A (100/100)`** (после исправлений)
- **Вердикт**: Исправления внесены и покрыты тестами, открытых находок нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Наследует `ComponentIncludeAbstract`. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | `is` проверяет наличие источника любого вида. |
| Security | A | Значения передаются пропами. |
| Accessibility & ARIA | N/A | Разметку и ARIA не формирует. |
| SSR & Isomorphism | A | Браузерных API при импорте нет. |
| Memory Safety | A | Подписок не создаёт. |
| Bugs & Edge Cases | A | `File` и `ArrayBuffer` распознаются как заданный источник. |
| Unit Tests | A | `ImageInclude.test.ts`: 13/13. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

## 2. Применённые исправления

1. **`ImageInclude.ts:33` (`P1`, Bugs & Edge Cases)** — `File` и `ArrayBuffer` снова отображаются. Регрессия коммита `15221b2b1`: у них нет собственных ключей, и `isFilled` считает их пустыми.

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

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
