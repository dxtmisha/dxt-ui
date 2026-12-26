import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { InputFileDropzone } from './InputFileDropzone'

import type { InputFileDropzonePropsBasic } from './props'
import type {
  InputFileDropzoneClasses,
  InputFileDropzoneComponents,
  InputFileDropzoneEmits,
  InputFileDropzoneExpose,
  InputFileDropzoneSlots
} from './types'

/**
 * Design constructor class representing the visual assembly of the InputFileDropzone component.
 * It manages class lists, style lists, exposure options, and h-rendering.
 *
 * Класс конструктора дизайна, представляющий визуальную сборку компонента InputFileDropzone.
 * Управляет списками классов, стилей, экспортом свойств и рендерингом виртуальных узлов.
 * @template COMP sub-components contract / контракт подключаемых субкомпонентов
 * @template EXPOSE exposed API contract / контракт экспортируемого API
 * @template CLASSES BEM classes contract / контракт BEM-классов
 * @template P component props contract / контракт свойств компонента
 */
export class InputFileDropzoneDesign<
  COMP extends InputFileDropzoneComponents,
  EXPOSE extends InputFileDropzoneExpose,
  CLASSES extends InputFileDropzoneClasses,
  P extends InputFileDropzonePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    InputFileDropzoneEmits,
    EXPOSE,
    InputFileDropzoneSlots,
    CLASSES,
    P
  > {
  /** Orchestrator item / Элемент оркестратора */
  protected readonly item: InputFileDropzone

  /**
   * Constructor.
   *
   * Конструктор.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, InputFileDropzoneEmits, P>,
    ItemConstructor: typeof InputFileDropzone = InputFileDropzone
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
   * Rendering method for the main body content.
   *
   * Метод рендеринга для основного содержимого.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderBody = (): VNode[] => {
    return [
      h(
        'div',
        this.getKeyClass('body'),
        this.renderDropzone()
      )
    ]
  }

  /**
   * Rendering method for the dropzone component.
   *
   * Метод рендеринга для компонента области загрузки.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderDropzone = (): VNode[] => {
    return this.item.i('dropzone').render(
      this.slots?.default ? { default: this.slots.default } : undefined,
      {
        class: this.classes?.value.dropzone
      }
    )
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
        body: this.naming.getSubClass('body'),
        dropzone: this.naming.getSubClass('dropzone')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns object of exported properties / объект экспортируемых свойств
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered virtual node / отрендеренная виртуальная нода
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.item.aria,
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.item.callInstance(
          'label',
          item => item.render(this.slots?.label ? { label: this.slots.label } : undefined),
          []
        ),
        ...this.renderBody(),
        ...this.item.callInstance('message', item => item.render(), [])
      ]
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
