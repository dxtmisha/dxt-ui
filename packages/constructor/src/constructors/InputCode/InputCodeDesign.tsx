import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilled
} from '@dxtmisha/functional'

import { InputCode } from './InputCode'

import {
  defaultsInputCode,
  type InputCodeProps
} from './props'
import {
  type InputCodeClasses,
  type InputCodeComponents,
  type InputCodeEmits,
  type InputCodeExpose,
  type InputCodeSlots
} from './types'

/**
 * Design constructor class for the InputCode component.
 * It instantiates the logical InputCode manager, initializes exposes (getValue, set, reset, focus),
 * and handles rendering of label, items, and validation messages in the DOM.
 *
 * Класс конструктора дизайна для компонента InputCode.
 * Создает экземпляр логического менеджера InputCode, инициализирует доступные методы (getValue, set, reset, focus)
 * и управляет рендерингом метки, элементов ввода и сообщений валидации в DOM.
 */
export class InputCodeDesign<
  COMP extends InputCodeComponents,
  EXPOSE extends InputCodeExpose,
  CLASSES extends InputCodeClasses,
  P extends InputCodeProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    InputCodeEmits,
    EXPOSE,
    InputCodeSlots,
    CLASSES,
    P
  > {
  /** InputCode manager instance / Экземпляр менеджера InputCode */
  protected readonly item: InputCode

  /**
   * Constructor
   *
   * Конструктор
   * @param name base CSS class name / базовое имя CSS-класса
   * @param props component properties / свойства компонента
   * @param options optional setup properties / дополнительные параметры настройки
   * @param ItemConstructor class constructor for the logical manager / конструктор класса логического менеджера
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, InputCodeEmits, P>,
    ItemConstructor: typeof InputCode = InputCode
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
   * Renders the container of the input code fields.
   *
   * Выполняет рендеринг контейнера полей ввода кода.
   * @returns rendered virtual node / отрендеренный виртуальный узел
   */
  readonly renderContext = (): VNode => {
    return h(
      'div',
      this.getKeyClass('context'),
      this.renderItems()
    )
  }

  /**
   * Renders the hidden input element for native HTML form submission.
   *
   * Выполняет рендеринг скрытого элемента input для нативной отправки HTML-формы.
   * @returns array of rendered virtual nodes / массив отрендеренных виртуальных узлов
   */
  readonly renderInput = (): VNode[] => {
    if (isFilled(this.props.name)) {
      return [
        h(
          'input',
          {
            key: 'input',
            type: 'hidden',
            name: this.props.name,
            value: this.item.value.value,
            disabled: this.props.disabled
          }
        )
      ]
    }

    return []
  }

  /**
   * Renders the list of individual code input item nodes.
   *
   * Выполняет рендеринг списка отдельных узлов ввода кода.
   * @returns array of rendered virtual nodes / массив отрендеренных виртуальных узлов
   */
  readonly renderItems = (): VNode[] => {
    const children: VNode[] = []
    const inputCodeItem = this.item.i('inputCodeItem')
    const length = this.props.length ?? defaultsInputCode.length
    const validation = this.item.isValidation()

    inputCodeItem.reset()

    for (let index = 0; index < length; index++) {
      children.push(
        ...inputCodeItem.renderItem(
          index,
          true,
          this.props.success,
          validation
        )
      )
    }

    return children
  }

  /**
   * Resolves and modifies CSS classes for the component.
   *
   * Получает и дорабатывает список классов для компонента.
   * @returns partial map of class names / частичная карта имен классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        context: this.naming.getSubClass('context')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes exposed methods and properties of the component.
   *
   * Инициализирует методы и свойства компонента, доступные извне.
   * @returns object with exposed methods / объект с открытыми методами
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Renders the root virtual DOM node of the component.
   *
   * Выполняет рендеринг корневого узла виртуального DOM компонента.
   * @returns rendered virtual node / отрендеренный виртуальный узел
   */
  protected initRender(): VNode {
    const children: VNode[] = [
      ...this.item.callInstance(
        'fieldLabel',
        item => item.render(
          this.slots,
          undefined,
          () => item.is || Boolean(this.slots?.label) || Boolean(this.props.loading)
        ),
        []
      ),
      this.renderContext(),
      ...this.item.callInstance('fieldMessage', item => item.render(), []),
      ...this.renderInput()
    ]

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.aria,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
    )
  }

  /**
   * Resolves and modifies inline styles for the component.
   *
   * Получает и дорабатывает список стилей для компонента.
   * @returns map of inline styles / карта встроенных стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
