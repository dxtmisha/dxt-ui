import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Dropzone } from './Dropzone'

import type { DropzonePropsBasic } from './props'
import type {
  DropzoneClasses,
  DropzoneComponents,
  DropzoneEmits,
  DropzoneExpose,
  DropzoneSlots
} from './types'

/**
 * DropzoneDesign constructor class responsible for assembling and rendering the Dropzone component.
 * It coordinates root bindings, file input rendering, optional visual inclusions, and exposed controls.
 *
 * Класс-конструктор DropzoneDesign, отвечающий за сборку и рендеринг компонента Dropzone.
 * Координирует привязки корневого элемента, рендеринг файлового инпута, опциональные визуальные включения и экспортируемые методы управления.
 * @template COMP sub-components contract / контракт подключаемых субкомпонентов
 * @template EXPOSE exposed API contract / контракт экспортируемого API
 * @template CLASSES BEM classes contract / контракт BEM-классов
 * @template P component props contract / контракт свойств компонента
 */
export class DropzoneDesign<
  COMP extends DropzoneComponents,
  EXPOSE extends DropzoneExpose,
  CLASSES extends DropzoneClasses,
  P extends DropzonePropsBasic
> extends DesignConstructorAbstract<
    HTMLLabelElement,
    COMP,
    DropzoneEmits,
    EXPOSE,
    DropzoneSlots,
    CLASSES,
    P
  > {
  /** Dropzone logic orchestrator instance / Экземпляр оркестратора логики Dropzone */
  protected readonly item: Dropzone

  /**
   * Constructor for creating a DropzoneDesign instance.
   *
   * Конструктор для создания экземпляра дизайна Dropzone.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, DropzoneEmits, P>,
    ItemConstructor: typeof Dropzone = Dropzone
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
   * Rendering method for the file input element.
   *
   * Метод рендеринга для элемента ввода файла.
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  readonly renderInput = (): VNode[] => [
    h(
      'input',
      mergeProps(
        this.item.i('input').binds,
        {
          class: this.classes?.value.input
        }
      )
    )
  ]

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        input: this.naming.getSubClass('input')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns expose object / объект экспонирования
   */
  protected initExpose(): EXPOSE {
    return {
      open: () => this.item.i('input').open(),
      clear: this.item.clear
    } as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered virtual node / сгенерированный виртуальный узел
   */
  protected initRender(): VNode {
    const children: VNode[] = [
      ...this.renderInput(),
      ...this.item.callInstance('icon', item => item.renderIcon(), []),
      ...this.item.callInstance('label', item => item.render(), []),
      ...this.item.callInstance('description', item => item.render(), [])
    ]

    return h(
      'label',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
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
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
