# Код-ревью: сущность `FieldCounter`

- **Каталог**: [FieldCounter](../../src/constructors/FieldCounter)
- **Состав**: 3 файла с логикой, `style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`

## 1. Итог и оценка качества

- **Оценка**: **`C (76/100)` → `A (99/100)`** (после исправлений)
- **Вердикт**: открытых `P0`–`P2` нет, есть замечания `P3`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Логика, рендер и подключение разделены на три класса. |
| Dependencies & Usages | A | `TextInclude` для текстов, `ComponentIncludeAbstract` для подключения. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Зависимости через `constructorItems`. |
| Security | A | `template` выводится как доверенный HTML по контракту пропа. |
| Accessibility & ARIA | A− | Дерево доступности Chrome проверено, скринридер нет. |
| SSR & Isomorphism | A | DOM не используется. |
| Memory Safety | A | Подписок и таймеров нет. |
| Bugs & Edge Cases | A− | Форма слова зависит от локали `Geo`, см. находки. |
| Unit Tests | A | 5 файлов, 31/31. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

### Поток данных

`counter`, `maxlength` → `FieldCounter` (`item`, `ariaText`) → `FieldCounterDesign` (видимый `span` и живая область). Поля подключают счётчик через `FieldCounterInclude`.

### Отчёты по файлам

| Файл | Оценка | Роль |
| --- | :---: | --- |
| [FieldCounter.ts](./code_review_FieldCounter.md) | 99 → 100 | вычисления и тексты |
| [FieldCounterDesign.tsx](./code_review_FieldCounterDesign.md) | 79 → 100 | разметка |
| [FieldCounterInclude.ts](./code_review_FieldCounterInclude.md) | 100 | подключение |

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

2. **`FieldMessage/style.scss:6` (`P1`, Bugs & Edge Cases, RTL)** — Счётчик у конца поля. В Input без сообщения он в RTL оставался справа.

   ```diff
   +  justify-content: flex-end;
      &__fieldCounter {
        flex-shrink: 0;
   -    margin-inline-start: auto;
   -    text-align: end;
   ```

   - **Тест**: `TC-VIS-004` в Chrome, пройден.

3. **`FieldCounter.ts:67` (`P3`, Bugs & Edge Cases)** — Согласование числа и слова. При остатке 1 выводилось `Remaining 1 characters`. Форму слова выбирает `TextInclude.getPlural()` (`GeoIntl.plural`), плейсхолдер `[left]` работает как раньше.

   ```diff
   @@ -64,3 +64,6 @@ export class FieldCounter extends DesignLogicAbstract<
                characterRemaining,
   -            { left: remaining }
   +            {
   +              left: remaining,
   +              count: this.i('text').getPlural(remaining, 'textCharacterWords') ?? remaining
   +            }
              )
   ```

   - **Тест**: `FieldCounter.test.ts`, пройдены. Коммит `c378f7cef`.

## 3. Подробные находки (`P0`–`P3`)

1. **`P3` (`style.scss:9`, RTL)**: без `dir` шаблон на языке с письмом справа налево переставляется. Задуманное поведение.

2. **`P3` (вне компонента, `@dxtmisha/styles`)**: при `dir="rtl"` на `<html>` функции `dirLeftAuto()` и `dirRightAuto()` дают `auto` с обеих сторон. Не исправлялось.

3. **`P3` (`FieldCounter.ts:67`, локализация)**: форма слова выбирается по локали `Geo`. При нелокализованных текстах и локали `ru` возможно `21 character`.

Границы проверки: код прочитан без комментариев, JSDoc и содержимое тестов построчно не аудировались. Скринридером не проверялось.
