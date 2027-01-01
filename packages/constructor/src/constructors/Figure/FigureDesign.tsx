import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrClass,
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { Figure } from './Figure'

import {
  type FigurePropsBasic
} from './props'
import {
  type FigureClasses,
  type FigureComponents,
  type FigureEmits,
  type FigureExpose,
  type FigureSlots
} from './types'

/**
 * FigureDesign rendering and composition class.
 *
 * Класс рендеринга и композиции FigureDesign.
 */
export class FigureDesign<
  COMP extends FigureComponents,
  EXPOSE extends FigureExpose,
  CLASSES extends FigureClasses,
  P extends FigurePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    FigureEmits,
    EXPOSE,
    FigureSlots,
    CLASSES,
    P
  > {
  /** Figure logic constructor / Логический конструктор Figure */
  protected readonly item: Figure

  /**
   * Constructor for creating a FigureDesign instance.
   *
   * Конструктор для создания экземпляра FigureDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FigureEmits, P>,
    ItemConstructor: typeof Figure = Figure
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the media area: the slot or the image.
   *
   * Рендерит медиаобласть: слот или изображение.
   * @returns array of nodes / массив узлов
   */
  readonly renderMedia = (): VNode[] => {
    const slot = this.slots?.default
    const content = slot ? [slot({})] : this.item.callInstanceArray('image', item => item.render())

    return SlotStaticInclude.hasContent(content)
      ? [h(
          'div',
          {
            ...this.getKeyClass('media'),
            class: [this.classes?.value.media, this.item.callInstance('skeleton', item => item.classesSkeleton.classBackground)]
          },
          content
        )]
      : []
  }

  /**
   * Renders the caption with the source.
   *
   * Рендерит подпись с источником.
   * @returns array of nodes / массив узлов
   */
  readonly renderCaption = (): VNode[] => {
    const slot = this.slots?.caption
    const text = slot ? [slot({})] : this.props.caption ? [this.props.caption] : []
    const content: VNode[] = []

    if (SlotStaticInclude.hasContent(text)) {
      content.push(h('span', this.getKeyClass('text'), text))
    }

    if (this.props.source) {
      const href = this.item.getSourceHref()

      content.push(h('span', this.getKeyClass('source'), [
        `${this.item.i('text').source}: `,
        href
          ? h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, this.props.source)
          : this.props.source
      ]))
    }

    return content.length > 0
      ? [h(
          'figcaption',
          { ...this.getKeyClass('caption'), class: [this.classes?.value.caption, this.getSkeletonClasses()] },
          content
        )]
      : []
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
        media: this.naming.getSubClass('media'),
        image: this.naming.getSubClass('image'),
        caption: this.naming.getSubClass('caption'),
        text: this.naming.getSubClass('text'),
        source: this.naming.getSubClass('source')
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
    const children: VNode[] = [
      ...this.renderMedia(),
      ...this.renderCaption()
    ]

    return h(
      'figure',
      mergeProps(
        this.getAttrs(),
        this.getRootBindings()
      ),
      children
    )
  }
}
