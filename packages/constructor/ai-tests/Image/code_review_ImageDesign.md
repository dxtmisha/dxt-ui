# Код-ревью: `ImageDesign.tsx`

- **Файл**: [ImageDesign.tsx](../../src/constructors/Image/ImageDesign.tsx)
- **Сущность**: `Image` (разметка компонента)
- **Зависимости**: `h`, `mergeProps` (`vue`), `DesignConstructorAbstract` (`@dxtmisha/functional`), `Image` (`./Image`), `ImageTypeValue` (`./basicTypes`)

## 1. Итог и оценка качества

- **Оценка**: **`A (99/100)` → `A (100/100)`** (после исправлений)
- **Вердикт**: Исправления внесены и покрыты тестами, открытых находок нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Только рендеринг, логика в `Image`. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Выбор между `img`, `picture` и `span` однозначен. |
| Security | A | Вывод через `h()`, без `v-html`; `href` флага экранирует Vue. |
| Accessibility & ARIA | A | `svg` флага находится внутри `role="img"`, имя задаётся на корне. |
| SSR & Isomorphism | A | Флаг есть в серверном HTML. |
| Memory Safety | A | Подписок не создаёт. |
| Bugs & Edge Cases | A | Пока источник флага не загружен, `svg` не выводится. |
| Unit Tests | A | `ImageDesign.test.ts`, `Image.ssr.test.ts`: 24/24. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

## 2. Применённые исправления

1. **`ImageDesign.tsx:196` (`P3`, Visual, по решению разработчика)** — `flag-*` растягивается по контейнеру, как `f-*`. CSS-фон сохраняет пропорции SVG, а фрагмент `#svgView` не работает в iOS Safari. Поведение меняется: флаг больше не фон.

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

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
