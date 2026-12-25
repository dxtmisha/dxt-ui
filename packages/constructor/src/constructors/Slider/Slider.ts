import { computed } from 'vue'
import {
  type ConstrClassObject,
  type ConstrItems,
  type ConstrStyles,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import { RippleInclude } from '../Ripple'
import { SkeletonInclude } from '../Skeleton'

import { SliderDragEvent } from './SliderDragEvent'
import { SliderElement } from './SliderElement'
import { SliderEmit } from './SliderEmit'
import { SliderEvent } from './SliderEvent'
import { SliderFocus } from './SliderFocus'
import { SliderGo } from './SliderGo'
import { SliderMarks } from './SliderMarks'
import { SliderMarksData } from './SliderMarksData'
import { SliderThumbMax } from './SliderThumbMax'
import { SliderThumbMin } from './SliderThumbMin'
import { SliderTouch } from './SliderTouch'
import { SliderValue } from './SliderValue'

import type { AriaList } from '../../types/ariaTypes'
import type { SliderValueType } from './basicTypes'
import type { SliderProps } from './props'
import type { SliderComponents, SliderEmits, SliderSlots } from './types'

/** Slider dependency constructors type / Тип конструкторов зависимостей Slider */
export type SliderConstructors = {
  /** Slider drag event manager constructor / Конструктор менеджера событий перетаскивания слайдера */
  dragEvent: typeof SliderDragEvent
  /** Slider emit manager constructor / Конструктор менеджера событий слайдера */
  emit: typeof SliderEmit
  /** Enabled include helper constructor / Конструктор помощника состояния активности */
  enabled: typeof EnabledInclude
  /** Slider keyboard and pointer event manager constructor / Конструктор менеджера событий клавиатуры и указателя слайдера */
  event: typeof SliderEvent
  /** Slider focus manager constructor / Конструктор менеджера фокуса слайдера */
  focus: typeof SliderFocus
  /** Slider navigation and step manager constructor / Конструктор менеджера навигации и шагов слайдера */
  go: typeof SliderGo
  /** Slider marks manager constructor / Конструктор менеджера меток слайдера */
  marks: typeof SliderMarks
  /** Slider marks data manager constructor / Конструктор менеджера данных меток слайдера */
  marksData: typeof SliderMarksData
  /** Model value include helper constructor / Конструктор помощника значения модели */
  model: typeof ModelValueInclude<SliderValueType>
  /** Ripple include helper constructor / Конструктор помощника эффекта волны */
  ripple: typeof RippleInclude
  /** Skeleton include helper constructor / Конструктор помощника скелетона */
  skeleton: typeof SkeletonInclude
  /** Slider element manager constructor / Конструктор менеджера элементов слайдера */
  sliderElement: typeof SliderElement
  /** Text include helper constructor / Конструктор помощника локализованных текстов */
  text: typeof TextInclude
  /** Max thumb handle manager constructor / Конструктор менеджера максимального ползунка */
  thumbMax: typeof SliderThumbMax
  /** Min thumb handle manager constructor / Конструктор менеджера минимального ползунка */
  thumbMin: typeof SliderThumbMin
  /** Touch gesture helper constructor / Конструктор помощника жеста касания */
  touch: typeof SliderTouch
  /** Slider value bounds manager constructor / Конструктор менеджера значений слайдера */
  value: typeof SliderValue
}

/**
 * Slider orchestrator class.
 * Manages slider value state, range handling, drag interaction, keyboard navigation, and ARIA attributes.
 *
 * Оркестраторный класс слайдера.
 * Управляет состоянием значения слайдера, обработкой диапазона, перетаскиванием, клавиатурной навигацией и ARIA-атрибутами.
 */
export class Slider extends DesignLogicAbstract<
  HTMLDivElement,
  SliderComponents,
  SliderEmits,
  SliderSlots,
  SliderProps,
  SliderConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<SliderConstructors> = {
    dragEvent: {
      item: SliderDragEvent,
      parameters: () => [
        this.props,
        () => this.i('emit'),
        () => this.i('go'),
        () => this.i('value')
      ]
    },
    emit: {
      item: SliderEmit,
      parameters: () => [
        this.props,
        () => this.i('thumbMax'),
        () => this.i('thumbMin'),
        () => this.i('model'),
        () => this.i('value'),
        this.emits
      ]
    },
    enabled: {
      item: EnabledInclude,
      parameters: () => [
        this.props
      ]
    },
    event: {
      item: SliderEvent,
      parameters: () => [
        this.props,
        () => this.i('dragEvent'),
        () => this.i('emit'),
        () => this.i('enabled'),
        () => this.i('focus'),
        () => this.i('go'),
        () => this.i('marksData'),
        () => this.i('thumbMax'),
        () => this.i('thumbMin'),
        () => this.i('sliderElement'),
        () => this.i('touch'),
        () => this.i('value')
      ]
    },
    focus: {
      item: SliderFocus,
      parameters: () => []
    },
    go: {
      item: SliderGo,
      parameters: () => [
        () => this.i('emit'),
        () => this.i('enabled'),
        () => this.i('focus'),
        () => this.i('marks'),
        () => this.i('sliderElement'),
        () => this.i('value')
      ]
    },
    marks: {
      item: SliderMarks,
      parameters: () => [
        this.props,
        () => this.i('marksData')
      ]
    },
    marksData: {
      item: SliderMarksData,
      parameters: () => [
        this.props,
        this.naming
      ]
    },
    model: {
      item: ModelValueInclude<SliderValueType>,
      parameters: () => [
        'value',
        this.emits,
        undefined,
        computed<SliderValueType | undefined>(previous => SliderValue.toModelValue(
          this.props.modelValue ?? this.props.value,
          previous
        )),
        () => this.props.readonly,
        () => this.props.multiple
      ]
    },
    ripple: {
      item: RippleInclude,
      canCreate: () => !this.props.isSkeleton && RippleInclude.is(this.props),
      parameters: () => [
        this.naming,
        () => this.i('enabled'),
        this.components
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
    sliderElement: {
      item: SliderElement,
      parameters: () => [
        this.props,
        this.element,
        () => this.i('thumbMax'),
        () => this.i('thumbMin')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [
        this.props
      ]
    },
    thumbMax: {
      item: SliderThumbMax,
      parameters: () => [
        this.props,
        () => this.i('marks'),
        () => this.i('marksData'),
        () => this.i('value'),
        () => this.i('text')
      ]
    },
    thumbMin: {
      item: SliderThumbMin,
      canCreate: () => SliderThumbMin.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('marks'),
        () => this.i('marksData'),
        () => this.i('value'),
        () => this.i('text')
      ]
    },
    touch: {
      item: SliderTouch,
      parameters: () => [
        this.props,
        () => this.i('dragEvent')
      ]
    },
    value: {
      item: SliderValue,
      parameters: () => [
        this.props,
        () => this.i('focus'),
        () => this.i('marks'),
        () => this.i('marksData'),
        () => this.i('model')
      ]
    }
  }

  /**
   * Returns ARIA attributes of a thumb that depend on the slider state: a readonly thumb is not disabled.
   *
   * Возвращает ARIA-атрибуты ползунка, зависящие от состояния: ползунок только для чтения не отключён.
   * @returns ARIA attributes list / список ARIA-атрибутов
   */
  get aria(): AriaList {
    return AriaStaticInclude.disabled(this.i('enabled').isDisabled)
  }

  /**
   * Computed class list for root element.
   *
   * Вычисляемый список классов для корневого элемента.
   * @returns computed classes / вычисленные классы
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('mark')]: this.i('marksData').is(),
      [this.naming.getStatusClass('readonly')]: Boolean(this.props.readonly)
    }
  }

  /**
   * Computed CSS custom property styles.
   *
   * Вычисляемые стили пользовательских переменных CSS.
   * @returns style dictionary / словарь стилей
   */
  get styles(): ConstrStyles {
    const marksData = this.i('marksData')
    const valueItem = this.i('value')

    return {
      [this.naming.getStyle('thumb-min-x')]: `${marksData.toPercent(valueItem.min)}%`,
      [this.naming.getStyle('thumb-max-x')]: `${marksData.toPercent(valueItem.max)}%`
    }
  }

  /**
   * Returns tabindex of a thumb: a readonly slider stays reachable so that its value can be read.
   *
   * Возвращает tabindex ползунка: слайдер только для чтения остаётся в порядке Tab, чтобы значение можно было прочитать.
   * @returns tabindex number (0 if reachable, -1 if disabled) / значение tabindex (0 если доступен, -1 если отключён)
   */
  get tabindex(): number {
    return this.i('enabled').isDisabled ? -1 : 0
  }
}
