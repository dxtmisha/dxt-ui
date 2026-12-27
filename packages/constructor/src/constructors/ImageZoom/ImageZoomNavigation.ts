import { mergeProps } from 'vue'
import { type ConstrBind } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { TextInclude } from '../../classes/TextInclude'
import type { ButtonPropsBasic } from '../Button'
import type { IconValue } from '../Icon'

import type { ImageZoomProps } from './props'
import type { ImageZoomState } from './ImageZoomState'

/**
 * Builds the bindings of the zoom control buttons.
 * A button at a zoom limit gets `aria-disabled` instead of `disabled`, so it keeps the keyboard focus.
 *
 * Формирует привязки кнопок управления масштабом.
 * Кнопка на пределе масштаба получает `aria-disabled` вместо `disabled`, поэтому не теряет фокус клавиатуры.
 */
export class ImageZoomNavigation {
  /**
   * Constructor for ImageZoomNavigation.
   *
   * Конструктор для ImageZoomNavigation.
   * @param props component properties / свойства компонента
   * @param state lazy getter of the zoom state / ленивый геттер состояния масштаба
   * @param text lazy getter of the localized texts / ленивый геттер локализованных текстов
   * @param viewportId ID of the zoomable area for `aria-controls` / ID масштабируемой области
   */
  constructor(
    protected readonly props: Readonly<ImageZoomProps>,
    protected readonly state: () => ImageZoomState,
    protected readonly text: () => TextInclude,
    protected readonly viewportId: string
  ) {}

  /**
   * Returns the bindings of the zoom-in button.
   *
   * Возвращает привязки кнопки увеличения.
   * @returns button bindings / привязки кнопки
   */
  getZoomInBinds(): ConstrBind<ButtonPropsBasic> {
    return this.toBinds(
      this.text().zoomIn,
      this.props.iconZoomIn,
      this.state().isMax(),
      this.state().zoomIn,
      this.props.buttonZoomInAttrs
    )
  }

  /**
   * Returns the bindings of the zoom-out button.
   *
   * Возвращает привязки кнопки уменьшения.
   * @returns button bindings / привязки кнопки
   */
  getZoomOutBinds(): ConstrBind<ButtonPropsBasic> {
    return this.toBinds(
      this.text().zoomOut,
      this.props.iconZoomOut,
      !this.state().isZoomed(),
      this.state().zoomOut,
      this.props.buttonZoomOutAttrs
    )
  }

  /**
   * Returns the bindings of the reset button.
   *
   * Возвращает привязки кнопки сброса масштаба.
   * @returns button bindings / привязки кнопки
   */
  getZoomResetBinds(): ConstrBind<ButtonPropsBasic> {
    return this.toBinds(
      this.text().zoomReset,
      this.props.iconZoomReset,
      !this.state().isZoomed(),
      this.state().reset,
      this.props.buttonZoomResetAttrs
    )
  }

  /**
   * Builds the bindings of an icon button.
   *
   * Формирует привязки кнопки с иконкой.
   * @param label accessible button label / доступное название кнопки
   * @param icon button icon / иконка кнопки
   * @param limited whether the scale limit of the action is reached / достигнут ли предел масштаба действия
   * @param onClick click handler / обработчик клика
   * @param attrs additional button attributes / дополнительные атрибуты кнопки
   * @returns button bindings / привязки кнопки
   */
  protected toBinds(
    label: string | undefined,
    icon: IconValue | undefined,
    limited: boolean,
    onClick: () => void,
    attrs?: ConstrBind<ButtonPropsBasic>
  ): ConstrBind<ButtonPropsBasic> {
    return mergeProps(
      {
        icon,
        disabled: Boolean(this.props.disabled),
        hasLabelMinWidth: false,
        title: label,
        ...AriaStaticInclude.label(label),
        ...AriaStaticInclude.controls(this.viewportId),
        ...AriaStaticInclude.disabled(limited),
        onClick
      },
      (attrs ?? {}) as Record<string, unknown>
    ) as ConstrBind<ButtonPropsBasic>
  }
}
