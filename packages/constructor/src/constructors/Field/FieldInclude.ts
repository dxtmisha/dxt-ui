import { mergeProps, unref } from 'vue'
import {
  type ConstrBind,
  type DesignComponents,
  type DesignName,
  eventStopPropagation,
  getObjectNoUndefined,
  isEnter
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import type { FieldEventInclude } from '../../classes/Field/FieldEventInclude'
import type { FieldArrowInclude } from '../../classes/Field/FieldArrowInclude'

import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'
import type { EventClickValue } from '../../types/eventClickTypes'
import type { FieldArrowProps } from '../../types/fieldTypes'
import type { FieldComponentInclude, FieldPropsInclude } from './basicTypes'
import type { FieldExpose, FieldSlots } from './types'
import type { FieldPropsBasic } from './props'

/**
 * The class returns data for working with the Field framework.
 * It maps properties, bindings, and click/keyboard event listeners to the component attributes.
 *
 * Класс возвращает данные для работы с каркасом поля.
 * Связывает свойства, привязки и слушатели кликов/клавиатурных событий с атрибутами компонента.
 */
export class FieldInclude extends ComponentIncludeAbstract<
  FieldPropsInclude & FieldArrowProps,
  FieldPropsBasic,
  FieldExpose,
  FieldSlots
> {
  /** Component name / Название компонента */
  protected readonly name = 'field'

  /** Property name containing raw attributes to pass / Имя свойства, содержащего сырые атрибуты для передачи */
  protected readonly propsAttrsName = 'fieldAttrs'

  /**
   * Constructor for FieldInclude helper class.
   *
   * Конструктор для вспомогательного класса FieldInclude.
   * @param props input data / входные данные
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param extra additional parameter or property name / дополнительный параметр или имя свойства
   * @param index index identifier / идентификатор индекса
   * @param value function returning object for working with values / функция, возвращающая объект для работы со значениями
   * @param event function returning object for working with events / функция, возвращающая объект для работы с событиями
   * @param arrow function returning object for working with arrows / функция, возвращающая объект для работы со стрелками
   * @param onIcon Collection icon click handler / Обработчик клика по иконке коллекции
   * @param onTrailing Trailing icon click handler / Обработчик клика по иконке трейлинга
   * @param onNext Next arrow click handler / Обработчик клика по следующей стрелке
   * @param onPrevious Previous arrow click handler / Обработчик клика по предыдущей стрелке
   */
  constructor(
    props: ComponentIncludeProps<FieldPropsInclude & FieldArrowProps>,
    naming: DesignName,
    components?: DesignComponents<FieldComponentInclude, FieldPropsInclude & FieldArrowProps>,
    extra?: ComponentIncludeExtra<FieldPropsBasic>,
    index?: string,
    protected readonly value?: () => FieldValueInclude,
    protected readonly event?: () => FieldEventInclude,
    protected readonly arrow?: () => FieldArrowInclude,
    protected readonly onIcon?: () => void,
    protected readonly onTrailing?: () => void,
    protected readonly onNext?: () => void,
    protected readonly onPrevious?: () => void
  ) {
    super(
      props,
      naming,
      components,
      extra,
      index
    )
  }

  /**
   * Combines input attributes with internal component bindings.
   *
   * Объединяет входные атрибуты со внутренними привязками компонента.
   * @param attrs attributes to merge / атрибуты для объединения
   * @returns merged binding attributes / объединенные атрибуты привязки
   */
  protected override getAttrs(attrs?: FieldPropsBasic): Partial<ConstrBind<FieldPropsBasic>> {
    const value = this.value?.()
    const arrow = this.arrow?.()

    return {
      ...super.getAttrs(attrs),
      ...getObjectNoUndefined({
        isValue: value?.is(),
        value: value?.item.value,
        cancelShow: value?.boolean,

        counter: value?.length,

        disabledPrevious: arrow?.disabledPrevious,
        disabledNext: arrow?.disabledNext
      })
    }
  }

  /**
   * Resets focus back to the field's input element.
   *
   * Сбрасывает фокус обратно на элемент ввода поля.
   */
  protected resetFocus(): void {
    const element = unref(
      (this.element.value as { elementHtml?: HTMLLabelElement } | undefined)?.elementHtml
    )

    if (element) {
      element.querySelector<HTMLInputElement>('[data-input]')
        ?.focus()
    }
  }

  /**
   * Event listener handler for field-related user clicks and actions.
   *
   * Обработчик событий для кликов пользователей и действий с полем.
   * @param event event object / объект события
   * @param options clicked element configuration / конфигурация кликнутого элемента
   */
  protected readonly on = (
    event: MouseEvent,
    { type }: EventClickValue
  ): void => {
    const eventItem = this.event?.()

    if (
      (event.target as HTMLElement | null)?.closest?.('[data-element="scoreboard"]')
      && (eventItem?.isEnabled() ?? true)
    ) {
      switch (type) {
        case 'icon':
          this.onIcon?.()
          eventStopPropagation(event)
          break
        case 'icon-trailing':
          this.onTrailing?.()
          eventStopPropagation(event)
          break
        case 'cancel':
          eventItem?.onClear(event)
          this.resetFocus()
          eventStopPropagation(event)
          break
        case 'next':
          this.onNext?.()
          this.arrow?.().next()
          eventItem?.on(event)
          eventStopPropagation(event)
          break
        case 'previous':
          this.onPrevious?.()
          this.arrow?.().previous()
          eventItem?.on(event)
          eventStopPropagation(event)
          break
      }
    }
  }

  /**
   * Keydown event trigger function when pressing the space bar or enter key.
   *
   * Функция вызова события клавиш при нажатии на пробел или клавишу Enter.
   * @param event event object / объект события
   * @param options clicked element configuration / конфигурация кликнутого элемента
   */
  protected readonly onKeydown = (
    event: KeyboardEvent,
    options?: EventClickValue
  ): void => {
    if (event.isComposing) {
      return
    }

    if (isEnter(event)) {
      this.on(event as unknown as MouseEvent, options ?? {} as EventClickValue)
      event.preventDefault()
    }
  }

  /**
   * Translates internal component states into direct HTML/VNode bindings.
   *
   * Преобразует внутренние состояния компонента в прямые привязки HTML/VNode.
   * @returns merged binding attributes / объединенные атрибуты привязки
   */
  protected override toBinds(): Partial<ConstrBind<FieldPropsBasic>> {
    const props = this.getProps()
    const arrow = this.arrow?.()

    return mergeProps(
      getObjectNoUndefined({
        // Status
        focus: props.focus,
        selected: props.selected,
        readonly: props.readonly,
        disabled: props.disabled,
        warning: props.warning,

        loading: props.loading,
        forceShowMessage: props.forceShowMessage,
        hasHtmlCode: props.hasHtmlCode,

        // Value
        id: props.id,
        label: props.label,
        labelId: props.labelId,
        prefix: props.prefix,
        prefixId: props.prefixId,
        suffix: props.suffix,
        suffixId: props.suffixId,
        caption: props.caption,
        captionDecorative: props.captionDecorative,
        helperMessage: props.helperMessage,
        helperId: props.helperId,
        warningMessage: props.warningMessage,
        warningId: props.warningId,
        validationId: props.validationId,
        counterId: props.counterId,

        required: props.required,

        detail: props.detail,

        // Style
        cancel: props.cancel,
        counterShow: props.counterShow,

        icon: props.icon,
        iconTurn: props.iconTurn,
        iconHide: props.iconHide,
        iconDir: props.iconDir,
        iconPalette: props.iconPalette,
        iconTrailing: props.iconTrailing,
        iconTrailingTurnOnly: props.iconTrailingTurnOnly,
        iconTrailingDirOnly: props.iconTrailingDirOnly,
        iconTrailingPalette: props.iconTrailingPalette,
        iconAttrs: props.iconAttrs,

        align: props.align,

        arrowCarousel: arrow?.isCarousel() ?? props.arrow === 'carousel',
        arrowStepper: arrow?.isStepper() ?? props.arrow === 'stepper',
        arrowAlign: arrow?.align() ?? props.arrowAlign,

        isSkeleton: props.isSkeleton,
        textCancel: props.textCancel,

        fieldLabelAttrs: props.fieldLabelAttrs,
        fieldMessageAttrs: props.fieldMessageAttrs,
        fieldCounterAttrs: props.fieldCounterAttrs,

        onClick: this.on,
        onKeydown: this.onKeydown
      }),
      super.toBinds()
    ) as Partial<ConstrBind<FieldPropsBasic>>
  }
}
