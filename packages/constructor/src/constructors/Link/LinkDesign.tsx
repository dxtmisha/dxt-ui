import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Link } from './Link'

import type { LinkPropsBasic } from './props'
import type {
  LinkClasses,
  LinkComponents,
  LinkEmits,
  LinkExpose,
  LinkSlots
} from './types'

/**
 * LinkDesign constructor class responsible for assembling and rendering the Link component.
 * It renders a native `<a>` element with label and optional leading/trailing icons.
 *
 * Класс-конструктор LinkDesign, отвечающий за сборку и рендеринг компонента ссылки.
 * Рендерит нативный элемент `<a>` с меткой и необязательными ведущей и завершающей иконками.
 */
export class LinkDesign<
  COMP extends LinkComponents,
  EXPOSE extends LinkExpose,
  CLASSES extends LinkClasses,
  P extends LinkPropsBasic
> extends DesignConstructorAbstract<
    HTMLAnchorElement,
    COMP,
    LinkEmits,
    EXPOSE,
    LinkSlots,
    CLASSES,
    P
  > {
  /** Link logic orchestrator instance / Экземпляр оркестратора логики ссылки */
  protected readonly item: Link

  /**
   * Constructor for creating a LinkDesign instance.
   *
   * Конструктор для создания экземпляра дизайна ссылки.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor link item class / класс элемента ссылки
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, LinkEmits, P>,
    ItemConstructor: typeof Link = Link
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
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns custom classes object / объект пользовательских классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        label: this.naming.getSubClass('label'),
        icon: this.naming.getSubClass('icon'),
        trailing: this.naming.getSubClass('trailing')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties object / объект экспортируемых свойств
   */
  protected initExpose(): EXPOSE {
    return {
      ...this.item.i('event').expose
    } as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node / виртуальная нода
   */
  protected initRender(): VNode {
    return h(
      'a',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.item.callInstance('label', item => item.render(), []),
        ...this.item.callInstance('icon', item => item.render(), [])
      ]
    )
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns custom styles object / объект пользовательских стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
