import { h, mergeProps, type Ref, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrOptions,
  type ConstrStyles,
  type DesignComp,
  DesignConstructorAbstract,
  type DesignName,
  isNumber,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { FieldControl, FieldPropsBasic } from '../Field'
import type { MenuControlItem } from '../Menu'
import { InputPlace, type InputPlaceConstructors } from './InputPlace'

import type { InputPlacePropsBasic } from './props'
import type {
  InputPlaceClasses,
  InputPlaceComponents,
  InputPlaceEmits,
  InputPlaceExpose,
  InputPlaceSlots
} from './types'

/**
 * InputPlaceDesign rendering and composition class.
 * Connects Field, Menu autocomplete dropdown, and the native combobox input.
 *
 * Класс рендеринга и композиции InputPlaceDesign.
 * Связывает Field, выпадающий список автодополнения Menu и нативный элемент ввода combobox.
 */
export class InputPlaceDesign<
  COMP extends InputPlaceComponents,
  EXPOSE extends InputPlaceExpose,
  CLASSES extends InputPlaceClasses,
  P extends InputPlacePropsBasic,
  EMITS extends InputPlaceEmits = InputPlaceEmits
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    EMITS,
    EXPOSE,
    InputPlaceSlots,
    CLASSES,
    P
  > {
  /** InputPlace logic orchestrator / Логический оркестратор InputPlace */
  protected readonly item: InputPlace<P, InputPlaceConstructors, EMITS>

  /**
   * Constructor for creating an InputPlaceDesign instance.
   *
   * Конструктор для создания экземпляра InputPlaceDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, EMITS, P>,
    ItemConstructor: new (
      props: Readonly<P>,
      element: Ref<HTMLElement | undefined>,
      naming: DesignName,
      components?: DesignComp<InputPlaceComponents, P>,
      slots?: InputPlaceSlots,
      emits?: ConstrEmit<EMITS>
    ) => InputPlace<P, InputPlaceConstructors, EMITS> = InputPlace
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders the native combobox `<input>` element.
   *
   * Рендерит нативный элемент `<input>` с ролью combobox.
   * @param input field control bindings / привязки элемента управления поля
   * @param controlProps optional menu control bindings / необязательные привязки элемента управления меню
   * @returns array of input VNodes / массив VNode ввода
   */
  readonly renderInput = (
    input: FieldControl,
    controlProps?: MenuControlItem
  ): VNode[] => {
    return [
      h(
        'input',
        mergeProps(
          this.item.binds,
          input.binds ?? {},
          {
            ref: this.element,
            id: input.id,
            class: [
              ...(input.binds?.class ? [] : [input.className]),
              controlProps?.class,
              controlProps?.classesWindow?.controlOpenOnly,
              this.classes?.value.input
            ]
          }
        )
      )
    ]
  }

  /**
   * Renders the embedded Menu autocomplete dropdown around the input control.
   *
   * Рендерит встроенный выпадающий список Menu вокруг элемента ввода.
   * @param input field control bindings / привязки элемента управления поля
   * @returns array of Menu or fallback input VNodes / массив VNode меню или поля ввода
   */
  readonly renderMenu = (input: FieldControl): VNode[] => {
    const attrs = this.getAttrs()
    const rawAriaLabel = attrs['aria-label']
    const ariaLabel = isString(rawAriaLabel) || isNumber(rawAriaLabel)
      ? String(rawAriaLabel)
      : (this.props.label !== undefined ? String(this.props.label) : undefined)
    const rawAriaLabelledby = attrs['aria-labelledby']
    const ariaLabelledby = isString(rawAriaLabelledby) ? rawAriaLabelledby : undefined

    const menuNodes = this.item.i('menu').render(
      {
        control: (controlProps: MenuControlItem) => this.renderInput(input, controlProps)
      },
      {
        class: this.classes?.value.menu,
        ...AriaStaticInclude.label(ariaLabel),
        ...AriaStaticInclude.labelledby(ariaLabelledby)
      }
    )

    if (menuNodes.length > 0) {
      return menuNodes
    }

    return this.renderInput(input)
  }

  /**
   * Collects Field slots passed to `FieldInclude.render()`.
   * Subclasses may override this hook to add trailing controls (e.g., geolocation trigger in InputAddress).
   *
   * Собирает слоты, передаваемые в `FieldInclude.render()`.
   * Наследники могут переопределить метод для добавления дополнительных элементов (например, кнопки геолокации).
   * @returns field slots map / карта слотов поля
   */
  protected getFieldSlots(): Record<string, unknown> {
    return {
      ...this.slots,
      default: this.renderMenu
    }
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        input: this.naming.getSubClass('input'),
        menu: this.naming.getSubClass('menu')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns array of VNodes / массив VNode
   */
  protected initRender(): VNode[] {
    return this.item.i('field').render(
      this.getFieldSlots(),
      mergeProps(
        this.getAttrs(),
        {
          focus: this.item.i('query').isMenuOpen(),
          class: this.classes?.value.main,
          style: this.styles?.value,
          validationMessage: this.item.i('validation').message
        }
      ) as Partial<ConstrBind<FieldPropsBasic>>
    )
  }
}
