// ai-none

import { type ConstrBind, getBind } from '@dxtmisha/functional'

import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'

import type { IconValue } from '../Icon'
import type { ImagePropsBasic } from '../Image'
import { ProgressInclude } from '../Progress'
import type { CheckboxProps } from './props'

/**
 * Class for resolving the active icon binding for a checkbox control.
 * Returns the checked or indeterminate icon binding when the checkbox is checked and not loading,
 * or an empty binding object otherwise.
 *
 * Класс для разрешения активной привязки иконки для элемента checkbox.
 * Возвращает привязку отмеченной или неопределённой иконки, когда флажок отмечен и не находится в состоянии загрузки,
 * либо пустой объект привязки в остальных случаях.
 */
export class CheckboxIcon {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param value function returning object for working with values / функция, возвращающая объект для работы со значениями
   * @param type input element type / тип элемента ввода
   */
  constructor(
    protected readonly props: Readonly<CheckboxProps>,
    protected readonly value: () => FieldValueInclude<boolean>,
    protected readonly type: string = 'checkbox'
  ) {
  }

  /**
   * Returns data for the icon.
   *
   * Возвращает данные для иконки.
   * @returns icon binding data / данные привязки иконки
   */
  get item(): ConstrBind<ImagePropsBasic> {
    return getBind(this.getIcon(), 'value')
  }

  /**
   * Returns the name of the icon.
   *
   * Возвращает название иконки.
   * @returns icon value or undefined / значение иконки или undefined
   */
  protected getIcon(): IconValue | undefined {
    if (
      this.value().boolean
      && !ProgressInclude.is(this.props)
    ) {
      if (
        this.props.indeterminate
        && this.type === 'checkbox'
      ) {
        return this.props.iconIndeterminate
      }

      return this.props.iconCheckbox
    }

    return undefined
  }
}
