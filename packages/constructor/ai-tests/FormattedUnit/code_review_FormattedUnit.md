# Код-ревью: `FormattedUnit.ts`

- **Файл**: [FormattedUnit.ts](../../src/constructors/FormattedUnit/FormattedUnit.ts)
- **Сущность**: `FormattedUnit` (пересчёт единиц по локали)
- **Зависимости**: `DesignLogicAbstract`, `GeoRef`, `GeoUnit`, `isFilled`, `isNull` (`@dxtmisha/functional`), `toNumberOrUndefined` (`@dxtmisha/functional-basic`)

## 1. Итог и оценка качества

- **Оценка**: **`A (96/100)`**
- **Вердикт**: Открытых `P0`–`P2` нет, есть замечания `P3`.

| Категория | Оценка | Комментарий |
| --- | :---: | --- |
| Architecture & Modularity | A | Один геттер `item`, форматирование делегировано `GeoUnit`. |
| Dependencies & Usages | A | Импорты перечислены в шапке, циклов времени выполнения не найдено. |
| Modernity vs Legacy | A | ES2022+, без устаревших приёмов и обходных путей. |
| Component / Class / Hook Design | A | `constructorItems` пуст, зависимостей-классов нет. |
| Security | A | Возвращает строку, разметку не строит. |
| Accessibility & ARIA | N/A | Разметку и ARIA не формирует. |
| SSR & Isomorphism | A | Локаль берётся из пропа или `GeoRef`. |
| Memory Safety | A | Экземпляры `GeoUnit` берутся через `getInstance`. |
| Bugs & Edge Cases | A− | Ноль сохраняется; разбор строк с лишними символами описан в находках. |
| Unit Tests | A | `FormattedUnit.ssr.test.ts`, `FormattedUnit.test.ts`, `FormattedUnit.unit.test.ts`: 53/53. |
| Project Rules | A | Нет `any` и сокращений; комментарии и JSDoc построчно не проверялись. |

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

## 3. Подробные находки (`P0`–`P3`)

1. **`P3` (`FormattedUnit.ts:57`, Bugs & Edge Cases)**: суффикс в строке не учитывается: `5 kg` с `unit="gram"` выводится как 5 граммов, `250 USD` как 250 граммов.

2. **`P3` (`FormattedUnit.ts:50`, Bugs & Edge Cases)**: запятая перед тремя цифрами читается как десятичная (`1,234` → `1.234`), это поведение `toNumber`.

3. **`P3` (`FormattedUnit.ts:50`, Bugs & Edge Cases)**: строка с цифрами считается числом (`12-34` → `12`, `1e5` → `15`). Решение разработчика: использовать `toNumberOrUndefined`.
