import { computed, shallowRef } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isArrow,
  isDomRuntime,
  isFilledOrNumber
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { IconInclude } from '../Icon'
import { ImageInclude } from '../Image'
import { type SkeletonClassesList, SkeletonInclude } from '../Skeleton'

import { SelectionCardState } from './SelectionCardState'

import type { AriaList } from '../../types/ariaTypes'
import type { SelectionCardSlotData, SelectionCardValue } from './basicTypes'
import type { SelectionCardProps } from './props'
import type {
  SelectionCardComponents,
  SelectionCardEmits,
  SelectionCardSlots
} from './types'

/** SelectionCard dependency constructors type / Тип конструкторов зависимостей SelectionCard */
export type SelectionCardConstructors = {
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Icon manager constructor / Конструктор менеджера иконки */
  icon: typeof IconInclude
  /** Image manager constructor / Конструктор менеджера изображения */
  image: typeof ImageInclude
  /** Standalone boolean model constructor / Конструктор булевой модели */
  model: typeof ModelValueInclude<boolean>
  /** Group selected model constructor / Конструктор групповой модели выбора */
  modelSelected: typeof ModelValueInclude<SelectionCardValue>
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Selection card state constructor / Конструктор состояния SelectionCard */
  state: typeof SelectionCardState
}

/**
 * SelectionCard orchestrator class for clickable radio/checkbox option cards (delivery, payment, plans).
 *
 * Класс-оркестратор SelectionCard для кликабельных карточек выбора (доставка, оплата, тарифы).
 */
export class SelectionCard extends DesignLogicAbstract<
  HTMLLabelElement,
  SelectionCardComponents,
  SelectionCardEmits,
  SelectionCardSlots,
  SelectionCardProps,
  SelectionCardConstructors
> {
  /** Native input element reference / Ссылка на нативный элемент input */
  readonly inputElement = shallowRef<HTMLInputElement | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<SelectionCardConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    icon: {
      item: IconInclude,
      canCreate: () => IconInclude.is(this.props),
      parameters: () => [
        () => ({
          icon: this.props.icon,
          selected: this.i('state').isSelected(),
          iconTurn: this.props.iconTurn,
          iconHide: this.props.iconHide,
          iconDir: this.props.iconDir,
          iconPalette: this.props.iconPalette,
          iconAttrs: this.props.iconAttrs
        }),
        this.naming,
        this.components
      ]
    },
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    model: {
      item: ModelValueInclude<boolean>,
      parameters: () => [
        'value',
        this.emits,
        undefined,
        computed(() => {
          const raw = this.props.modelValue ?? this.props.value
          return raw !== undefined ? Boolean(raw) : undefined
        }),
        () => this.props.readonly
      ]
    },
    modelSelected: {
      item: ModelValueInclude<SelectionCardValue>,
      parameters: () => [
        'selected',
        this.emits,
        undefined,
        computed(() => this.props.modelSelected ?? this.props.selected),
        () => this.props.readonly
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming
      ]
    },
    state: {
      item: SelectionCardState,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        () => this.i('model'),
        () => this.i('modelSelected'),
        this.emits
      ]
    }
  }

  /**
   * ARIA attributes for the native radio/checkbox input element.
   *
   * ARIA-атрибуты для нативного элемента input (radio/checkbox).
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    const ariaLabel = this.props.ariaLabel?.trim()
    const hasLabel = Boolean(this.slots?.label) || isFilledOrNumber(this.props.label)
    const hasDescription = Boolean(this.slots?.description) || isFilledOrNumber(this.props.description)
    const labelId = !ariaLabel && hasLabel ? this.props.labelId?.trim() : undefined
    const descriptionId = hasDescription ? this.props.descriptionId?.trim() : undefined

    return {
      ...AriaStaticInclude.label(ariaLabel),
      ...AriaStaticInclude.labelledby(labelId),
      ...AriaStaticInclude.describedby(descriptionId),
      ...AriaStaticInclude.invalid(Boolean(this.props.invalid)),
      ...(this.i('state').isMultiple() ? AriaStaticInclude.readonly(this.i('enabled').isReadonly) : {})
    }
  }

  /**
   * Dynamic classes for the root label element.
   *
   * Динамические классы для корневого элемента label.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    const state = this.i('state')

    return {
      [this.naming.getStatusClass('selected')]: state.isSelected(),
      [this.naming.getStatusClass('multiple')]: state.isMultiple(),
      [this.naming.getStatusClass('indicatorHide')]: Boolean(this.props.indicatorHide),
      ...this.getSkeletonClass('classBorder')
    }
  }

  /**
   * Slot data passed to SelectionCard slots.
   *
   * Данные, передаваемые в слоты SelectionCard.
   * @returns slot data object / объект данных слота
   */
  get slotData(): SelectionCardSlotData {
    const state = this.i('state')
    const enabled = this.i('enabled')

    return {
      selected: state.isSelected(),
      disabled: enabled.isDisabled,
      readonly: enabled.isReadonly,
      multiple: state.isMultiple(),
      toggle: () => state.toggle()
    }
  }

  /**
   * Returns bindings for the hidden native radio/checkbox input.
   *
   * Возвращает привязки для скрытого нативного радио/чекбокса.
   * @returns input bindings / привязки поля ввода
   */
  getInputBinds(): ConstrBind {
    const state = this.i('state')
    const enabled = this.i('enabled')

    return {
      ref: this.inputElement,
      type: state.isMultiple() ? 'checkbox' : 'radio',
      name: this.props.name,
      value: this.props.valueVariant !== undefined ? String(this.props.valueVariant) : undefined,
      checked: state.isSelected(),
      disabled: enabled.isDisabled,
      ...this.aria,
      onClick: this.onInputClick,
      onKeydown: this.onInputKeydown,
      onChange: this.onInputChange
    }
  }

  /**
   * Returns a specific skeleton utility class when skeleton mode is enabled.
   *
   * Возвращает указанный служебный класс скелетона при активном режиме скелетона.
   * @param type skeleton class key / ключ класса скелетона
   * @returns classes object / объект классов
   */
  getSkeletonClass(type: keyof SkeletonClassesList): ConstrClassObject {
    return this.callInstance(
      'skeleton',
      item => (this.props.isSkeleton ? { [item.classesSkeleton[type]]: true } : {}),
      {}
    )
  }

  /**
   * Moves keyboard focus to the hidden native input element.
   *
   * Переводит фокус на скрытый нативный элемент input.
   */
  focus(): void {
    if (!isDomRuntime()) {
      return
    }

    this.inputElement.value?.focus()
  }

  /**
   * Handles native input change events and keeps DOM checked state synchronized with logical state.
   *
   * Обрабатывает нативное событие change у input и синхронизирует DOM-состояние checked с логическим состоянием.
   * @param event change event object / объект события change
   */
  protected readonly onInputChange = (event: Event): void => {
    const state = this.i('state')
    const enabled = this.i('enabled')
    const target = typeof HTMLInputElement !== 'undefined' && event.target instanceof HTMLInputElement
      ? event.target
      : undefined

    if (!enabled.isEnabled) {
      if (target) {
        target.checked = state.isSelected()
      }

      return
    }

    state.toggle()

    if (target) {
      target.checked = state.isSelected()
    }
  }

  /**
   * Prevents native input toggling on click or Space activation when disabled or read-only.
   *
   * Предотвращает нативное переключение input по клику или клавише Space в состоянии disabled или readonly.
   * @param event mouse click event / событие клика мыши
   */
  protected readonly onInputClick = (event: MouseEvent): void => {
    if (!this.i('enabled').isEnabled) {
      event.preventDefault()
    }
  }

  /**
   * Prevents arrow-key radio group switching when the radio input is read-only.
   *
   * Предотвращает переключение радио-группы стрелками клавиатуры в состоянии readonly.
   * @param event keyboard event / событие клавиатуры
   */
  protected readonly onInputKeydown = (event: KeyboardEvent): void => {
    if (
      this.i('enabled').isReadonly
      && !this.i('state').isMultiple()
      && isArrow(event)
    ) {
      event.preventDefault()
    }
  }
}
