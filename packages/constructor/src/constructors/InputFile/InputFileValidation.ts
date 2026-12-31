import { isArray } from '@dxtmisha/functional'

import { FieldValidationInclude } from '../../classes/Field/FieldValidationInclude'

import type { FieldValidationItem } from '../../types/fieldTypes'

/**
 * Validation of the InputFile value.
 * A hidden file input can only confirm items that carry a File or a URL, so any listed file
 * satisfies the field, including a file that was saved earlier and is known only by its name.
 *
 * Валидация значения InputFile.
 * Скрытое файловое поле может подтвердить только элементы с File или URL, поэтому любой файл из списка
 * удовлетворяет поле, в том числе сохранённый ранее и известный только по имени.
 */
export class InputFileValidation extends FieldValidationInclude {
  /**
   * Checks the field constraints when the list is empty.
   *
   * Проверяет ограничения поля, когда список пуст.
   * @returns validation item or undefined / элемент валидации или undefined
   */
  protected override checkItem(): FieldValidationItem | undefined {
    const value = this.value().item.value

    if (
      isArray(value)
      && value.length > 0
    ) {
      return undefined
    }

    return super.checkItem()
  }
}
