# Код-ревью: `FieldCounterDesign.tsx`

- **Файл**: [FieldCounterDesign.tsx](../../src/constructors/FieldCounter/FieldCounterDesign.tsx)
- **Сущность**: `FieldCounter` (разметка счётчика и живой области)
- **Зависимости**: `h`, `mergeProps` (`vue`), `DesignConstructorAbstract` (`@dxtmisha/functional`), `AriaStaticInclude` (`../../classes/AriaStaticInclude`), `FieldCounter` (`./FieldCounter`)

## 1. Итог и оценка качества

- **Оценка**: **`C (79/100)` → `A (100/100)`** (после исправлений)
- **Вердикт**: Исправления внесены и покрыты тестами, открытых находок нет.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Только рендеринг, вычисления в `FieldCounter`. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Возвращает пару узлов: видимый счётчик и живую область. |
| Security | A | `innerHTML` на строке 157 выводит `template` как доверенный HTML: это задокументированный контракт пропа. Счётчик и максимум перед подстановкой проходят `toNumber`. |
| Accessibility & ARIA | A | `role="status"`, `aria-live="polite"`, `aria-atomic="true"`. Скринридером не проверялось. |
| SSR & Isomorphism | A | Разметка строится без DOM. |
| Memory Safety | A | Подписок не создаёт. |
| Bugs & Edge Cases | A | Без `counter` и `maxlength` ничего не выводит. |
| Unit Tests | A | `FieldCounterDesign.test.ts`: 3/3. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

## 2. Применённые исправления

1. **`FieldCounterDesign.tsx:84` (`P1`, Accessibility & ARIA, по запросу разработчика)** — Живая область существует заранее. Она создавалась вместе с текстом, и скринридер мог пропустить объявление. Теперь узел с `role="status"` и `aria-atomic` остаётся, пока задан `maxlength`.

   ```diff
   @@ -76,5 +76,7 @@ export class FieldCounterDesign<
      /**
   -   * Render hidden element for screen reader.
   +   * Render hidden live region for screen reader. It stays in the DOM while a maximum length is set,
   +   * so that changes of its text are announced.
       *
   -   * Рендер скрытого элемента для скринридера.
   +   * Рендер скрытой живой области для скринридера. Она остаётся в DOM, пока задана максимальная длина,
   +   * чтобы изменения её текста озвучивались.
       * @returns list of virtual nodes / список виртуальных узлов
   @@ -82,5 +84,3 @@ export class FieldCounterDesign<
      readonly renderAria = (): VNode[] => {
   -    const ariaText = this.item.ariaText
   -
   -    if (ariaText) {
   +    if (this.item.isMax()) {
          return [
   @@ -90,13 +90,7 @@ export class FieldCounterDesign<
                class: this.classes?.value.aria,
   -            ...AriaStaticInclude.live('polite')
   +            ...AriaStaticInclude.role('status'),
   +            ...AriaStaticInclude.live('polite'),
   +            ...AriaStaticInclude.atomic(true)
              },
   -          [
   -            h(
   -              'span',
   -              {
   -                ...AriaStaticInclude.role('img'),
   -                ...AriaStaticInclude.label(ariaText)
   -              }
   -            )
   -          ]
   +          this.item.ariaText
            )
   ```

   - **Тест**: `FieldCounterDesign.test.ts`, пройдены; дерево доступности проверено в Chrome. Коммит `c378f7cef`.

## 3. Подробные находки (`P0`–`P3`)

Открытых находок нет.
