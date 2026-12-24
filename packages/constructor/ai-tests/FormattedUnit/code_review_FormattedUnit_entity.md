# Код-ревью: сущность `FormattedUnit`

- **Каталог**: [FormattedUnit](../../src/constructors/FormattedUnit)
- **Состав**: 2 файла с логикой, `style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`

## 1. Итог и оценка качества

- **Оценка**: **`A (95/100)`**
- **Вердикт**: открытых `P0` и `P1` нет, есть замечания `P3`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Класс логики и класс разметки. |
| Dependencies & Usages | A− | `GeoUnit` и `toNumberOrUndefined` переиспользуются. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Контракт `formatting` и `valueInvalid` прозрачен. |
| Security | A | Только текстовый вывод. |
| Accessibility & ARIA | A− | Текст доступен; именование `span` в демо некорректно. |
| SSR & Isomorphism | A | SSR-тесты пройдены. |
| Memory Safety | A | Подписок нет. |
| Bugs & Edge Cases | B | Разбор строк с суффиксами и запятой, см. находки. |
| Unit Tests | A | 4 файла, 57/57. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

### Поток данных

`value` → `FormattedUnit.item` (проверка числа → `GeoUnit`) → `FormattedUnitDesign` → `span`.

### Отчёты по файлам

| Файл | Оценка | Роль |
| --- | :---: | --- |
| [FormattedUnit.ts](./code_review_FormattedUnit.md) | 96 | форматирование |
| [FormattedUnitDesign.tsx](./code_review_FormattedUnitDesign.md) | 100 | разметка |

## 2. Применённые исправления

1. **`FormattedUnit.ts:50` (`P1`, Bugs & Edge Cases, по решению разработчика)** — Проп `valueInvalid` (по умолчанию `--`). Значение без числа выводилось как есть или форматировалось неверно. Пока `formatting` не равен `false`, вместо значения без числа выводится `valueInvalid`. Меняет поведение и для пустого значения.

   ```diff
   @@ -8,3 +8,3 @@ import {
    } from '@dxtmisha/functional'
   -import { canFormatNumber } from '@dxtmisha/functional-basic'
   +import { toNumberOrUndefined } from '@dxtmisha/functional-basic'
    
   @@ -36,4 +36,6 @@ export class FormattedUnit extends DesignLogicAbstract<
       * Returns the formatted string value according to locale and unit conversion settings.
   +   * A value that is not a number is replaced with `valueInvalid` while formatting is enabled.
       *
       * Возвращает отформатированное строковое значение с учётом настроек локали и конвертации единиц измерения.
   +   * Значение, не являющееся числом, заменяется на `valueInvalid`, пока форматирование включено.
       * @returns formatted value / отформатированное значение
   @@ -43,4 +45,8 @@ export class FormattedUnit extends DesignLogicAbstract<
    
   -    if (isNull(value)) {
   -      return ''
   +    if (this.props.formatting === false) {
   +      return isNull(value) ? '' : value.toString()
   +    }
   +
   +    if (isNull(value) || toNumberOrUndefined(value) === undefined) {
   +      return this.props.valueInvalid ?? ''
        }
   @@ -49,6 +55,3 @@ export class FormattedUnit extends DesignLogicAbstract<
    
   -    if (
   -      canFormatNumber(value, this.props.formatting)
   -      && isFilled(unitKey)
   -    ) {
   +    if (isFilled(unitKey)) {
          return this.getUnit().format(value, unitKey)

   @@ -16,2 +16,4 @@ export type FormattedUnitPropsBasic = {
      formatting?: boolean
   +  /** Text shown instead of a value that is not a number / Текст вместо значения, не являющегося числом */
   +  valueInvalid?: string
    
   @@ -35,2 +37,3 @@ export const defaultsFormattedUnit = {
      formatting: true,
   +  valueInvalid: '--',
      ...{
   ```

   - **Тест**: тесты конструктора, пройдены; `TC-BND-001`, `TC-BND-003` в браузере.

2. **`style.scss:4` (`P2`, RTL)** — Порядок символов в RTL-контейнере. Числа из LTR-локали переставлялись (`-4,567.89` → `4,567.89-`). `plaintext` берёт направление из самого текста, арабский вывод остаётся RTL.

   ```diff
   @@ -3,3 +3,3 @@
    @mixin mixinFormattedUnit {
   -
   +  unicode-bidi: plaintext;
    }
   ```

   - **Тест**: порядок символов в Chrome, вид в iOS Simulator, сборки constructor и d1.

## 3. Подробные находки (`P0`–`P3`)

1. **`P3` (`FormattedUnit.ts:57`, Bugs & Edge Cases)**: суффикс в строке не учитывается: `5 kg` с `unit="gram"` выводится как 5 граммов, `250 USD` как 250 граммов.

2. **`P3` (`FormattedUnit.ts:50`, Bugs & Edge Cases)**: запятая перед тремя цифрами читается как десятичная (`1,234` → `1.234`), это поведение `toNumber`.

3. **`P3` (`FormattedUnit.ts:50`, Bugs & Edge Cases)**: строка с цифрами считается числом (`12-34` → `12`, `1e5` → `15`). Решение разработчика: использовать `toNumberOrUndefined`.

4. **`P3` (демо и тесты, Accessibility)**: `aria-label` задаётся на `span` без роли, ARIA не разрешает именовать такой элемент.

5. **`P3` (`d1` `wikiData.ts`)**: файл генерируется скриптом, `valueInvalid` появится в списке пропов Storybook после `npm run ui`.

Границы проверки: код прочитан без комментариев, JSDoc и содержимое тестов построчно не аудировались. Скринридером не проверялось.
