import { computed, mergeProps } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import { FormattedNumberInclude } from '../FormattedNumber'
import { SkeletonInclude } from '../Skeleton'

import { QuantityEvent } from './QuantityEvent'
import { QuantityState } from './QuantityState'

import type { AriaList } from '../../types/ariaTypes'
import type { QuantitySlotData } from './basicTypes'
import type { QuantityProps } from './props'
import type {
  QuantityComponents,
  QuantityEmits,
  QuantitySlots
} from './types'

/** Quantity dependency constructors type / Тип конструкторов зависимостей Quantity */
export type QuantityConstructors = {
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Pointer and keyboard interaction constructor / Конструктор обработки событий и клавиатуры */
  event: typeof QuantityEvent
  /** Formatted number constructor / Конструктор форматированного числа */
  formattedNumber: typeof FormattedNumberInclude
  /** Model value synchronizer constructor / Конструктор синхронизации значения модели */
  model: typeof ModelValueInclude<number>
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Numeric quantity state constructor / Конструктор числового состояния количества */
  state: typeof QuantityState
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * Quantity orchestrator: collapsible add-to-cart button and minus/plus quantity stepper
 * with decimal steps, remove threshold, and optional manual keyboard editing.
 *
 * Оркестратор Quantity: сворачиваемая кнопка добавления в корзину и степпер «− / +»
 * с поддержкой дробного шага, порога удаления и опционального ручного ввода с клавиатуры.
 */
export class Quantity extends DesignLogicAbstract<
  HTMLDivElement,
  QuantityComponents,
  QuantityEmits,
  QuantitySlots,
  QuantityProps,
  QuantityConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<QuantityConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    event: {
      item: QuantityEvent,
      parameters: () => [
        this.element,
        () => this.i('enabled'),
        () => this.i('state')
      ]
    },
    formattedNumber: {
      item: FormattedNumberInclude,
      canCreate: () => !this.props.editable,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getFormatting(),
        'formattedNumber'
      ]
    },
    model: {
      item: ModelValueInclude<number>,
      parameters: () => [
        'value',
        this.emits,
        undefined,
        computed(() => QuantityState.toModelValue(this.props.modelValue ?? this.props.value)),
        () => this.props.readonly
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classBackground']
      ]
    },
    state: {
      item: QuantityState,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        () => this.i('model'),
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * ARIA attributes for the root container.
   *
   * ARIA-атрибуты для корневого контейнера.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.label(this.getAccessibleLabel()),
      ...AriaStaticInclude.disabled(this.i('enabled').isDisabled),
      ...AriaStaticInclude.readonly(this.i('enabled').isReadonly)
    }
  }

  /**
   * ARIA attributes for the editable spinbutton input.
   *
   * ARIA-атрибуты для редактируемого поля ввода spinbutton.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get ariaInput(): AriaList {
    const state = this.i('state')
    const min = state.isRemovable() ? 0 : state.getMin()

    return {
      ...AriaStaticInclude.role('spinbutton'),
      ...AriaStaticInclude.label(this.getAccessibleLabel()),
      ...AriaStaticInclude.valueMinMax(state.getValue(), min, state.getMax()),
      ...AriaStaticInclude.disabled(this.i('enabled').isDisabled),
      ...AriaStaticInclude.readonly(this.i('enabled').isReadonly)
    }
  }

  /**
   * ARIA attributes for the non-editable live value display.
   *
   * ARIA-атрибуты для нередактируемого отображения значения.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get ariaValue(): AriaList {
    return {
      ...AriaStaticInclude.live('polite'),
      ...AriaStaticInclude.atomic(true)
    }
  }

  /**
   * Computed state classes for the root element.
   *
   * Вычисляемые классы состояний корневого элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    const state = this.i('state')

    return {
      [this.naming.getStatusClass('active')]: state.isActive(),
      [this.naming.getStatusClass('collapsed')]: state.isCollapsed(),
      [this.naming.getStatusClass('remove')]: state.isAtRemoveThreshold()
    }
  }

  /**
   * Data passed to component slots.
   *
   * Данные, передаваемые в слоты компонента.
   * @returns slot data object / объект данных слота
   */
  get slotData(): QuantitySlotData {
    const state = this.i('state')
    const enabled = this.i('enabled')

    return {
      value: state.getValue(),
      min: state.getMin(),
      max: state.getMax(),
      step: state.getStep(),
      active: state.isActive(),
      collapsed: state.isCollapsed(),
      removable: state.isRemovable(),
      atRemoveThreshold: state.isAtRemoveThreshold(),
      editable: Boolean(this.props.editable),
      disabled: enabled.isDisabled,
      readonly: enabled.isReadonly,
      add: () => state.add(),
      increment: () => state.increment(),
      decrement: () => state.decrement(),
      remove: () => state.remove(),
      setValue: (value: number) => state.setValue(value)
    }
  }

  /**
   * Computed skeleton classes for the central value element.
   *
   * Вычисляемые классы скелетона для центрального элемента значения.
   * @returns classes object / объект классов
   */
  get valueClasses(): ConstrClassObject {
    return this.callInstance('skeleton', item => item.classes, {})
  }

  /**
   * Bindings for the collapsed add-to-cart button.
   *
   * Привязки для свёрнутой кнопки добавления в корзину.
   * @returns button bindings / привязки кнопки
   */
  getButtonAddBinds(): ConstrBind {
    const state = this.i('state')
    const text = this.i('text')
    const label = text.addToCart

    return {
      ...(this.props.labelHide
        ? { ariaLabel: label }
        : { label }),
      ...(isFilled(this.props.iconAdd) ? { icon: this.props.iconAdd } : {}),
      disabled: state.isAddDisabled(),
      isSkeleton: this.props.isSkeleton,
      onClick: this.i('event').onAdd
    }
  }

  /**
   * Bindings for the decrement or delete button.
   *
   * Привязки для кнопки уменьшения или удаления.
   * @returns button bindings / привязки кнопки
   */
  getButtonDecrementBinds(): ConstrBind {
    const state = this.i('state')
    const text = this.i('text')
    const isRemove = state.isAtRemoveThreshold()
    const icon = isRemove ? this.props.iconDelete : this.props.iconDecrement
    const ariaLabel = isRemove ? text.delete : text.decrement

    return {
      ...(isFilled(icon) ? { icon } : {}),
      ariaLabel,
      disabled: state.isDecrementDisabled(),
      isSkeleton: this.props.isSkeleton,
      onClick: this.i('event').onDecrement
    }
  }

  /**
   * Bindings for the increment button.
   *
   * Привязки для кнопки увеличения.
   * @returns button bindings / привязки кнопки
   */
  getButtonIncrementBinds(): ConstrBind {
    const state = this.i('state')
    const text = this.i('text')

    return {
      ...(isFilled(this.props.iconIncrement) ? { icon: this.props.iconIncrement } : {}),
      ariaLabel: text.increment,
      disabled: state.isIncrementDisabled(),
      isSkeleton: this.props.isSkeleton,
      onClick: this.i('event').onIncrement
    }
  }

  /**
   * Bindings for the native fallback editable numeric input.
   *
   * Привязки для нативного запасного редактируемого поля ввода.
   * @returns input bindings / привязки поля ввода
   */
  getInputBinds(): ConstrBind {
    const event = this.i('event')
    const state = this.i('state')

    return {
      ...this.getEditableInputAttrs(),
      value: state.getInputValue(),
      onBlur: event.onBlur,
      onInput: event.onInput,
      onKeydown: event.onKeydown
    }
  }

  /**
   * Bindings for the embedded Mask component in editable mode.
   *
   * Привязки для встроенного компонента Mask в редактируемом режиме.
   * @returns mask component bindings / привязки компонента Mask
   */
  getMaskBinds(): ConstrBind {
    const event = this.i('event')
    const state = this.i('state')
    const fraction = state.getMaskFraction()

    return {
      ref: event.maskElement,
      type: fraction > 0 ? 'number-format' : 'number',
      value: String(state.getValue()),
      fraction,
      align: 'center',
      visible: fraction > 0,
      visiblePartly: true,
      outlineNone: true,
      language: this.props.language,
      inputAttrs: mergeProps(
        this.getEditableInputAttrs(),
        this.props.inputAttrs ?? {}
      ),
      onKeydown: event.onKeydown,
      onInput: event.onMaskInput,
      onBlur: event.onMaskBlur
    }
  }

  /**
   * Returns the accessible name for the root group and spinbutton input.
   *
   * Возвращает доступное имя для корневой группы и поля ввода spinbutton.
   * @returns accessible label / доступная метка
   */
  protected getAccessibleLabel(): string | undefined {
    return isFilled(this.props.ariaLabel)
      ? this.props.ariaLabel
      : this.i('text').quantity
  }

  /**
   * Returns shared input attributes including mobile keyboard hints and spinbutton ARIA.
   *
   * Возвращает общие атрибуты поля ввода, включая подсказки мобильной клавиатуры и ARIA spinbutton.
   * @returns shared input attributes / общие атрибуты поля ввода
   */
  protected getEditableInputAttrs(): ConstrBind {
    const enabled = this.i('enabled')
    const event = this.i('event')
    const state = this.i('state')
    const inputMode = state.getInputMode()

    return {
      type: 'text',
      inputmode: inputMode,
      ...(inputMode === 'numeric' ? { pattern: '[0-9]*' } : {}),
      enterkeyhint: 'done',
      autocomplete: 'off',
      disabled: enabled.isDisabled,
      readonly: enabled.isReadonly,
      ...this.ariaInput,
      onFocus: event.onFocus,
      onBeforeinput: event.onBeforeinput
    }
  }

  /**
   * Properties passed to the embedded FormattedNumber component.
   *
   * Свойства, передаваемые встроенному компоненту FormattedNumber.
   * @returns formatted number props / свойства форматированного числа
   */
  protected getFormatting(): Pick<QuantityProps, 'value' | 'unit' | 'language'> {
    return {
      value: this.i('state').getValue(),
      unit: this.props.unit,
      language: this.props.language
    }
  }
}
