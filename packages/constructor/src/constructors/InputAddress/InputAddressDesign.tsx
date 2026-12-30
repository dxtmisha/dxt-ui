import { mergeProps, type Ref, type VNode, type VNodeChild } from 'vue'
import {
  type ConstrEmit,
  type ConstrOptions,
  type DesignComp,
  type DesignName,
  isArray,
  isFunction
} from '@dxtmisha/functional'

import type { FieldControl } from '../Field'
import { InputPlaceDesign } from '../InputPlace'
import { InputAddress, type InputAddressConstructors } from './InputAddress'

import type { InputAddressPropsBasic } from './props'
import type {
  InputAddressClasses,
  InputAddressComponents,
  InputAddressEmits,
  InputAddressExpose,
  InputAddressSlots
} from './types'

/**
 * InputAddressDesign rendering and composition class.
 * Inherits InputPlaceDesign rendering and adds an optional trailing geolocation trigger button.
 *
 * Класс рендеринга и композиции InputAddressDesign.
 * Наследует рендеринг InputPlaceDesign и добавляет опциональную кнопку геолокации.
 */
export class InputAddressDesign<
  COMP extends InputAddressComponents,
  EXPOSE extends InputAddressExpose,
  CLASSES extends InputAddressClasses,
  P extends InputAddressPropsBasic,
  EMITS extends InputAddressEmits = InputAddressEmits
> extends InputPlaceDesign<
    COMP,
    EXPOSE,
    CLASSES,
    P,
    EMITS
  > {
  /** InputAddress logic orchestrator / Логический оркестратор InputAddress */
  declare protected readonly item: InputAddress<P, InputAddressConstructors, EMITS>

  /**
   * Constructor for InputAddressDesign.
   *
   * Конструктор для InputAddressDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, EMITS, P>,
    ItemConstructor: new (
      props: Readonly<P>,
      element: Ref<HTMLElement | undefined>,
      naming: DesignName,
      components?: DesignComp<InputAddressComponents, P>,
      slots?: InputAddressSlots,
      emits?: ConstrEmit<EMITS>
    ) => InputAddress<P, InputAddressConstructors, EMITS> = InputAddress
  ) {
    super(
      name,
      props,
      options,
      ItemConstructor
    )
  }

  /**
   * Renders the trailing geolocation trigger button when `showGeolocation` is enabled.
   *
   * Рендерит кнопку определения геолокации в слоте `trailing`, если включён `showGeolocation`.
   * @returns array of button VNodes / массив VNode кнопки
   */
  readonly renderGeolocationButton = (): VNode[] => {
    if (!this.props.showGeolocation) {
      return []
    }

    const buttonBinds = this.item.callInstance('geolocation', item => item.buttonBinds)

    if (!buttonBinds) {
      return []
    }

    return this.components?.render(
      'button',
      mergeProps(
        this.props.buttonAttrs ?? {},
        buttonBinds,
        {
          class: this.classes?.value.geolocation
        }
      ),
      undefined,
      'geolocation'
    ) ?? []
  }

  /**
   * Extends Field slots with the geolocation button in `trailing` when enabled.
   *
   * Дополняет слоты Field кнопкой геолокации в слоте `trailing`, когда функция включена.
   * @returns field slots map / карта слотов поля
   */
  protected override getFieldSlots(): Record<string, unknown> {
    const baseSlots = super.getFieldSlots()

    if (!this.props.showGeolocation || !this.components?.is('button')) {
      return baseSlots
    }

    const userTrailing = this.slots?.trailing

    return {
      ...baseSlots,
      trailing: (slotProps: FieldControl) => {
        const nodes: VNodeChild[] = []

        if (isFunction(userTrailing)) {
          const userNodes = userTrailing(slotProps)

          if (isArray(userNodes)) {
            nodes.push(...(userNodes as VNodeChild[]))
          } else if (userNodes !== undefined && userNodes !== null) {
            nodes.push(userNodes)
          }
        }

        nodes.push(...this.renderGeolocationButton())

        return nodes
      }
    }
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected override initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        input: this.naming.getSubClass('input'),
        menu: this.naming.getSubClass('menu'),
        geolocation: this.naming.getSubClass('geolocation')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }
}
