import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrClass,
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { TableOfContents } from './TableOfContents'

import {
  type TableOfContentsPropsBasic
} from './props'
import {
  type TableOfContentsClasses,
  type TableOfContentsComponents,
  type TableOfContentsEmits,
  type TableOfContentsExpose,
  type TableOfContentsSlots
} from './types'

/**
 * TableOfContentsDesign rendering and composition class.
 *
 * Класс рендеринга и композиции TableOfContentsDesign.
 */
export class TableOfContentsDesign<
  COMP extends TableOfContentsComponents,
  EXPOSE extends TableOfContentsExpose,
  CLASSES extends TableOfContentsClasses,
  P extends TableOfContentsPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    TableOfContentsEmits,
    EXPOSE,
    TableOfContentsSlots,
    CLASSES,
    P
  > {
  /** TableOfContents logic constructor / Логический конструктор TableOfContents */
  protected readonly item: TableOfContents

  /**
   * Constructor for creating a TableOfContentsDesign instance.
   *
   * Конструктор для создания экземпляра TableOfContentsDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, TableOfContentsEmits, P>,
    ItemConstructor: typeof TableOfContents = TableOfContents
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the title above the list.
   *
   * Рендерит заголовок над списком.
   * @returns array of nodes / массив узлов
   */
  readonly renderTitle = (): VNode[] => {
    const slot = this.slots?.label
    const content = slot ? [slot({})] : this.props.label ? [this.props.label] : []

    return SlotStaticInclude.hasContent(content)
      ? [h('div', { ...this.getKeyClass('title'), id: this.item.titleId }, content)]
      : []
  }

  /**
   * Renders the list of links to the headings.
   *
   * Рендерит список ссылок на заголовки.
   * @returns virtual node of the list / виртуальный узел списка
   */
  readonly renderList = (): VNode => {
    const selected = this.item.getSelected()
    const slot = this.slots?.item

    return h('ol', this.getKeyClass('list'), (this.props.list ?? []).map(item => h(
      'li',
      {
        'key': item.id,
        'class': this.classes?.value.item,
        'data-level': item.level ?? 1,
        'style': { '--sys-level': Math.max(0, (item.level ?? 1) - 1) }
      },
      [
        h(
          'a',
          {
            'class': [this.classes?.value.link, this.getSkeletonClasses()],
            'href': `#${item.id}`,
            'aria-current': selected === item.id ? 'location' : undefined,
            'onClick': (event: MouseEvent) => this.item.onClick(event, item)
          },
          slot ? [slot(item)] : [item.label]
        )
      ]
    )))
  }

  /**
   * Skeleton classes of the text parts.
   *
   * Классы скелетона для текстовых частей.
   * @returns classes / классы
   */
  protected getSkeletonClasses(): ConstrClass {
    return this.item.callInstance('skeleton', item => item.classes, {})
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
        title: this.naming.getSubClass('title'),
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item'),
        link: this.naming.getSubClass('link')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'nav',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        this.getRootBindings()
      ),
      [
        ...this.renderTitle(),
        this.renderList()
      ]
    )
  }
}
