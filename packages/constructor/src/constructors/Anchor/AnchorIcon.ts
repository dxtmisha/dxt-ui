// ai-none

import { type ConstrBind, getBind, isString } from '@dxtmisha/functional'

import type { IconProps, IconValue } from '../Icon'
import type { AnchorEvent } from './AnchorEvent'
import type { AnchorProps } from './props'

/**
 * Class for working with the anchor icon.
 *
 * Класс для работы с иконкой якоря.
 */
export class AnchorIcon {
  /**
   * Checks whether an anchor icon should be displayed for the given properties.
   *
   * Проверяет, должна ли отображаться иконка якоря для заданных свойств.
   * @param props input properties / входные свойства
   * @returns true if icon is configured and not hidden / true, если иконка задана и не скрыта
   */
  static is(props?: Readonly<AnchorProps>): boolean {
    return Boolean(AnchorIcon.resolveIcon(props))
  }

  /**
   * Resolves the active icon value from anchor properties.
   *
   * Определяет активное значение иконки из свойств якоря.
   * @param props input properties / входные свойства
   * @returns resolved icon value or undefined / разрешённое значение иконки или undefined
   */
  protected static resolveIcon(props?: Readonly<AnchorProps>): IconValue | undefined {
    if (!props || props.hide) {
      return undefined
    }

    return props.isCopy ? props.iconTag : props.iconLink
  }

  /**
   * Constructor for initializing AnchorIcon.
   *
   * Конструктор для инициализации AnchorIcon.
   * @param props input data / входные данные
   * @param event function returning event handler / функция, возвращающая обработчик событий
   */
  constructor(
    protected readonly props: Readonly<AnchorProps>,
    protected readonly event: () => AnchorEvent
  ) {
  }

  /**
   * Computed bindings for the icon component.
   *
   * Вычисляемые привязки для компонента иконки.
   * @returns icon component bindings / привязки компонента иконки
   */
  get binds(): ConstrBind<IconProps> {
    const iconActive = this.props.isCopy
      ? (isString(this.props.iconContentCopy) ? this.props.iconContentCopy : this.props.iconContentCopy?.icon)
      : undefined

    return getBind(
      this.icon ?? undefined,
      {
        iconActive,
        active: this.props.isCopy ? this.event().isCopy() : false
      },
      'icon'
    )
  }

  /**
   * Resolved icon value to display.
   *
   * Вычисленное значение иконки для отображения.
   * @returns icon value or undefined / значение иконки или undefined
   */
  get icon(): IconValue | undefined {
    return AnchorIcon.resolveIcon(this.props)
  }

  /**
   * Check if the icon is set.
   *
   * Проверяет, установлена ли иконка.
   * @returns true if icon is present / true, если иконка задана
   */
  is(): boolean {
    return Boolean(this.icon)
  }
}
