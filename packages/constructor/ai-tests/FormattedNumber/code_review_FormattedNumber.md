# Код-ревью: `FormattedNumber.ts`

- **Файл**: [FormattedNumber.ts](../../src/constructors/FormattedNumber/FormattedNumber.ts)
- **Сущность**: `FormattedNumber` (число, валюта или единица по локали)
- **Зависимости**: `DesignLogicAbstract`, `GeoIntl`, `GeoRef`, `isFilled`, `isNull` (`@dxtmisha/functional`), `toNumberOrUndefined` (`@dxtmisha/functional-basic`)

## 1. Итог и оценка качества

- **Оценка**: **`C (79/100)` → `A (98/100)`** (после исправлений)
- **Вердикт**: Открытых `P0`–`P2` нет, есть замечания `P3`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Один геттер `item`, форматирование делегировано `GeoIntl`. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | `constructorItems` пуст, зависимостей-классов нет. |
| Security | A | Возвращает строку, разметку не строит. |
| Accessibility & ARIA | N/A | Разметку и ARIA не формирует. |
| SSR & Isomorphism | A | Локаль берётся из пропа или `GeoRef`. |
| Memory Safety | A | Экземпляры `GeoIntl` берутся через `getInstance`. |
| Bugs & Edge Cases | A− | Ноль сохраняется; разбор строк с лишними символами описан в находках. |
| Unit Tests | A | `FormattedNumber.ssr.test.ts`, `FormattedNumber.test.ts`, `FormattedNumber.unit.test.ts`: 43/43. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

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

## 3. Подробные находки (`P0`–`P3`)

1. **`P3` (`FormattedNumber.ts:56`, Bugs & Edge Cases)**: суффикс валюты теряется без пропа `currency`: `250 USD` выводится как `250`.

2. **`P3` (`FormattedNumber.ts:50`, Bugs & Edge Cases)**: запятая читается как дробный разделитель: `1,234` при `en-US` выводится как `1.234` (поведение `toNumber`). Числа надёжнее передавать типом `number`.

3. **`P3` (`FormattedNumber.ts:50`, Bugs & Edge Cases)**: строка с цифрами считается числом (`12-34` → `12`, `1e5` → `15`). Решение разработчика: использовать `toNumberOrUndefined`.
