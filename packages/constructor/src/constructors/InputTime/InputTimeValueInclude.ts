import { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import { TimePickerValue } from '../TimePicker'

/**
 * Field value of InputTime. Values like `9:30` or an ISO datetime are passed to
 * validation and forms as canonical HH:mm, because the native `time` type rejects them.
 *
 * Значение поля InputTime. Значения вида `9:30` или ISO datetime передаются в валидацию
 * и формы в каноническом виде HH:mm, так как нативный тип `time` их не принимает.
 */
export class InputTimeValueInclude extends FieldValueInclude<string> {
  /**
   * Returns the value as an array of canonical times.
   *
   * Возвращает значение массивом канонических времён.
   * @returns list of values / список значений
   */
  override getToArray(): string[] {
    return super.getToArray().map((value) => {
      const parts = TimePickerValue.parse(value)

      return parts ? TimePickerValue.serialize(parts, parts.second > 0) : value
    })
  }
}
