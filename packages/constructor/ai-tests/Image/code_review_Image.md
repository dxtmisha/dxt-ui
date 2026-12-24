# Код-ревью: `Image.ts`

- **Файл**: [Image.ts](../../src/constructors/Image/Image.ts)
- **Сущность**: `Image` (главный класс компонента)
- **Зависимости**: `DesignLogicAbstract`, `isFilled`, `isString` (`@dxtmisha/functional`), `AriaStaticInclude` (`../../classes/AriaStaticInclude`), `TextInclude` (`../../classes/TextInclude`), `ImageAdaptiveItem` (`./ImageAdaptiveItem`), `ImageBackground` (`./ImageBackground`), `ImageCoordinator` (`./ImageCoordinator`), `ImageData` (`./ImageData`), `ImageEvent` (`./ImageEvent`), `ImageImg` (`./ImageImg`), `ImageLazy` (`./ImageLazy`), `ImagePosition` (`./ImagePosition`), `ImageResponsive` (`./ImageResponsive`), `ImageText` (`./ImageText`), `ImageType` (`./ImageType`), `ImageUint8Array` (`./ImageUint8Array`), `ImageTypeValue` (`./basicTypes`)

## 1. Итог и оценка качества

- **Оценка**: **`A (95/100)` → `A (100/100)`** (после исправлений)
- **Вердикт**: Исправления внесены и покрыты тестами, открытых находок нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Оркестратор: все задачи вынесены в зависимости. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Зависимости создаются по условиям через `constructorItems`. |
| Security | A | Цвет с `;` не попадает в `style`. |
| Accessibility & ARIA | A | `role="img"`, имя или `aria-hidden`; для PDF имя на `<object>`. |
| SSR & Isomorphism | A | Классы и стили формируются без DOM. |
| Memory Safety | A | Жизненный цикл зависимостей ведёт базовый класс. |
| Bugs & Edge Cases | A | Для `flag-*` фон не задаётся, его рисует `ImageDesign`. |
| Unit Tests | A | `Image.test.ts`, `Image.unit.test.ts`, `Image.ssr.test.ts`, `Image.types.test.ts`: 98/98. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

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

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
