import { isFilledOrNumber } from '@dxtmisha/functional'

import { Checkbox } from '../Checkbox'
import type { CheckboxProps } from '../Checkbox/props'

/**
 * Class representing the Radio component business logic and state management.
 * Coordinates radio input type and group-aware required constraint validation.
 *
 * Класс, представляющий бизнес-логику и управление состоянием компонента Radio.
 * Координирует тип элемента ввода radio и групповую валидацию обязательности выбора.
 */
export class Radio extends Checkbox {
  /** Input element type / Тип элемента ввода */
  override readonly type: string = 'radio'

  /**
   * Checks whether the radio group already has a selected option via this control,
   * controlled `selected`/`modelSelected`, or parent `Form` group value.
   *
   * Проверяет, выбрана ли уже опция в группе радиокнопок через текущий элемент,
   * управляемое свойство `selected`/`modelSelected` или значение группы в родительской `Form`.
   * @returns true if the group requirement is satisfied / true, если требование группы выполнено
   */
  protected isGroupSelected(): boolean {
    if (this.i('value').boolean) {
      return true
    }

    const selected = this.props.modelSelected ?? this.props.selected
    if (isFilledOrNumber(selected)) {
      return true
    }

    if (this.props.name) {
      const formValue = this.callInstance('form', item => item.getValue(this.props.name!))
      if (isFilledOrNumber(formValue)) {
        return true
      }
    }

    return false
  }

  /**
   * Returns effective props for `FieldAttributesInclude`, clearing `required` on unselected sibling
   * radio inputs once another option in the same group is selected.
   *
   * Возвращает эффективные свойства для `FieldAttributesInclude`, снимая `required` с невыбранного
   * соседнего элемента radio, когда в этой же группе уже выбрана другая опция.
   * @returns effective radio properties / эффективные свойства radio
   */
  protected override getAttributesProps(): Readonly<CheckboxProps> {
    if (
      this.props.required
      && this.isGroupSelected()
    ) {
      return {
        ...this.props,
        required: false
      }
    }

    return this.props
  }
}
