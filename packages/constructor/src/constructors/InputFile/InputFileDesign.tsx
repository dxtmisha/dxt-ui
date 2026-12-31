import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { InputFile } from './InputFile'

import type { InputFilePropsBasic } from './props'
import type {
  InputFileClasses,
  InputFileComponents,
  InputFileEmits,
  InputFileExpose,
  InputFileSlots
} from './types'

/**
 * Design constructor class representing the visual assembly of the InputFile component:
 * label, drop zone, message and the list of files.
 *
 * Класс конструктора дизайна, представляющий визуальную сборку компонента InputFile:
 * метка, область сброса, сообщение и список файлов.
 */
export class InputFileDesign<
  COMP extends InputFileComponents,
  EXPOSE extends InputFileExpose,
  CLASSES extends InputFileClasses,
  P extends InputFilePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    InputFileEmits,
    EXPOSE,
    InputFileSlots,
    CLASSES,
    P
  > {
  /** Orchestrator item / Элемент оркестратора */
  protected readonly item: InputFile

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
    options?: ConstrOptions<COMP, InputFileEmits, P>,
    ItemConstructor: typeof InputFile = InputFile
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Rendering method for the list of files.
   *
   * Метод рендеринга списка файлов.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderList = (): VNode[] => {
    const list = this.item.i('list')

    if (!list.is) {
      return []
    }

    return [
      h(
        'div',
        {
          ...this.getKeyClass('list'),
          role: 'list'
        },
        list.render()
      )
    ]
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns expose object / объект экспонирования
   */
  protected override initExpose(): EXPOSE {
    return {
      ...this.item.i('value').expose(),
      ...this.item.i('validation').expose(),
      toFocus: () => this.item.focus(),
      open: this.item.i('eventItem').open,
      clear: this.item.clear
    } as EXPOSE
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
        dropzone: this.naming.getSubClass('dropzone'),
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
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
        this.getAttrs(),
        this.item.aria,
        this.getRootBindings()
      ),
      [
        ...this.item.i('label').render(this.slots?.label ? { label: this.slots.label } : undefined),
        ...this.item.i('dropzone').render(
          this.slots?.default ? { default: this.slots.default } : undefined,
          { class: this.classes?.value.dropzone }
        ),
        ...this.item.i('message').render(),
        ...this.renderList()
      ]
    )
  }
}
