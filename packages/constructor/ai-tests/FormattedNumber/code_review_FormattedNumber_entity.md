# Код-ревью: сущность `FormattedNumber`

- **Каталог**: [FormattedNumber](../../src/constructors/FormattedNumber)
- **Состав**: 2 файла с логикой, `style.scss`, `props.ts`, `types.ts`, `basicTypes.ts`, `properties.json`

## 1. Итог и оценка качества

- **Оценка**: **`C (79/100)` → `A (98/100)`** (после исправлений)
- **Вердикт**: открытых `P0` и `P1` нет, есть замечания `P3`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Класс логики и класс разметки. |
| Dependencies & Usages | A− | `GeoIntl` и `toNumberOrUndefined` переиспользуются. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | Контракт `formatting` и `valueInvalid` прозрачен. |
| Security | A | Только текстовый вывод. |
| Accessibility & ARIA | A− | Текст доступен; именование `span` в демо некорректно. |
| SSR & Isomorphism | A | SSR-тесты пройдены. |
| Memory Safety | A | Подписок нет. |
| Bugs & Edge Cases | A− | Разбор строк с суффиксами и запятой, см. находки. |
| Unit Tests | A | 4 файла, 47/47. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

### Поток данных

`value` → `FormattedNumber.item` (проверка числа → `GeoIntl`) → `FormattedNumberDesign` → `span`.

### Отчёты по файлам

| Файл | Оценка | Роль |
| --- | :---: | --- |
| [FormattedNumber.ts](./code_review_FormattedNumber.md) | 79 → 98 | форматирование |
| [FormattedNumberDesign.tsx](./code_review_FormattedNumberDesign.md) | 100 | разметка |

## 2. Применённые исправления

1. **`FormattedNumber.ts:50` (`P1`, Bugs & Edge Cases, по решению разработчика)** — Проп `valueInvalid` (по умолчанию `--`). Нечисловая строка с валютой выводилась как ноль (`N/A` → `$0.00`). Пока `formatting` не равен `false`, вместо значения без числа выводится `valueInvalid`. Меняет поведение и для пустого значения.

   ```diff
   @@ -8,3 +8,3 @@ import {
    } from '@dxtmisha/functional'
   -import { canFormatNumber } from '@dxtmisha/functional-basic'
   +import { toNumberOrUndefined } from '@dxtmisha/functional-basic'
    
   @@ -36,4 +36,6 @@ export class FormattedNumber extends DesignLogicAbstract<
       * Returns the formatted string value according to locale, currency, and unit settings.
   +   * A value that is not a number is replaced with `valueInvalid` while formatting is enabled.
       *
       * Возвращает отформатированное строковое значение с учётом настроек локали, валюты и единицы измерения.
   +   * Значение, не являющееся числом, заменяется на `valueInvalid`, пока форматирование включено.
       * @returns formatted value / отформатированное значение
   @@ -43,21 +45,21 @@ export class FormattedNumber extends DesignLogicAbstract<
    
   -    if (isNull(value)) {
   -      return ''
   +    if (this.props.formatting === false) {
   +      return isNull(value) ? '' : value.toString()
        }
    
   -    if (canFormatNumber(value, this.props.formatting)) {
   -      const intl = this.getIntl()
   +    if (isNull(value) || toNumberOrUndefined(value) === undefined) {
   +      return this.props.valueInvalid ?? ''
   +    }
    
   -      if (isFilled(this.props.currency)) {
   -        return intl.currency(value, this.props.currency)
   -      }
   +    const intl = this.getIntl()
    
   -      if (isFilled(this.props.unit)) {
   -        return intl.unit(value, this.props.unit)
   -      }
   +    if (isFilled(this.props.currency)) {
   +      return intl.currency(value, this.props.currency)
   +    }
    
   -      return intl.number(value)
   +    if (isFilled(this.props.unit)) {
   +      return intl.unit(value, this.props.unit)
        }
    
   -    return value.toString()
   +    return intl.number(value)
      }

   @@ -21,2 +21,5 @@ export type FormattedNumberPropsBasic = {
      language?: string
   +
   +  /** Text shown instead of a value that is not a number / Текст вместо значения, не являющегося числом */
   +  valueInvalid?: string
    }
   @@ -37,2 +40,3 @@ export const defaultsFormattedNumber = {
      formatting: true,
   +  valueInvalid: '--',
      ...{
   ```

   - **Тест**: тесты конструктора, пройдены; `TC-BND-001`, `TC-BND-003` в браузере.

2. **`style.scss:4` (`P2`, RTL)** — Порядок символов в RTL-контейнере. Числа из LTR-локали переставлялись (`-4,567.89` → `4,567.89-`). `plaintext` берёт направление из самого текста, арабский вывод остаётся RTL.

   ```diff
   @@ -3,3 +3,3 @@
    @mixin mixinFormattedNumber {
   -
   +  unicode-bidi: plaintext;
    }
   ```

   - **Тест**: порядок символов в Chrome, вид в iOS Simulator, сборки constructor и d1.

## 3. Подробные находки (`P0`–`P3`)

1. **`P3` (`FormattedNumber.ts:56`, Bugs & Edge Cases)**: суффикс валюты теряется без пропа `currency`: `250 USD` выводится как `250`.

2. **`P3` (`FormattedNumber.ts:50`, Bugs & Edge Cases)**: запятая читается как дробный разделитель: `1,234` при `en-US` выводится как `1.234` (поведение `toNumber`). Числа надёжнее передавать типом `number`.

3. **`P3` (`FormattedNumber.ts:50`, Bugs & Edge Cases)**: строка с цифрами считается числом (`12-34` → `12`, `1e5` → `15`). Решение разработчика: использовать `toNumberOrUndefined`.

4. **`P3` (демо и тесты, Accessibility)**: `aria-label` задаётся на `span` без роли, ARIA не разрешает именовать такой элемент.

Границы проверки: код прочитан без комментариев, JSDoc и содержимое тестов построчно не аудировались. Скринридером не проверялось.
