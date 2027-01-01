import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { Ticker } from './Ticker'

import {
  type TickerPropsBasic
} from './props'
import {
  type TickerClasses,
  type TickerComponents,
  type TickerEmits,
  type TickerExpose,
  type TickerSlots
} from './types'

/**
 * TickerDesign rendering and composition class.
 *
 * Класс рендеринга и композиции TickerDesign.
 */
export class TickerDesign<
  COMP extends TickerComponents,
  EXPOSE extends TickerExpose,
  CLASSES extends TickerClasses,
  P extends TickerPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    TickerEmits,
    EXPOSE,
    TickerSlots,
    CLASSES,
    P
  > {
  /** Ticker logic constructor / Логический конструктор Ticker */
  protected readonly item: Ticker

  /**
   * Constructor for creating a TickerDesign instance.
   *
   * Конструктор для создания экземпляра TickerDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, TickerEmits, P>,
    ItemConstructor: typeof Ticker = Ticker
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the label before the news.
   *
   * Рендерит метку перед новостями.
   * @returns array of nodes / массив узлов
   */
  readonly renderLabel = (): VNode[] => {
    const slot = this.slots?.label
    const content = slot ? [slot({})] : this.props.label ? [this.props.label] : []

    return SlotStaticInclude.hasContent(content)
      ? [h('div', this.getKeyClass('label'), content)]
      : []
  }

  /**
   * Renders one copy of the list. The second copy makes the movement seamless
   * and is hidden from screen readers and the keyboard, but stays clickable because it is visible.
   *
   * Рендерит одну копию списка. Вторая копия делает движение бесшовным
   * и скрыта от программ чтения с экрана и клавиатуры, но остаётся кликабельной, так как видна.
   * @param copy whether this is the second copy / вторая ли это копия
   * @returns virtual node of the list / виртуальный узел списка
   */
  readonly renderList = (copy: boolean): VNode => {
    const slot = this.slots?.item

    return h(
      'ul',
      {
        'key': copy ? 'copy' : 'list',
        'class': this.classes?.value.list,
        'aria-hidden': copy ? 'true' : undefined
      },
      (this.props.list ?? []).map((item, index) => {
        const href = this.item.getHref(item)

        return h('li', { key: item.id ?? index, class: this.classes?.value.item }, [
          h(
            href ? 'a' : 'span',
            {
              class: [this.classes?.value.link, this.item.callInstance('skeleton', skeleton => skeleton.classes, {})],
              href,
              tabindex: copy && href ? -1 : undefined,
              onClick: (event: MouseEvent) => this.emits?.('click', event, item)
            },
            slot ? [slot(item)] : [item.label]
          )
        ])
      })
    )
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  /**
   * Returns the line to its place. The browser scrolls the viewport to show a focused link,
   * and this shift would stay after the focus leaves.
   *
   * Возвращает строку на место. Браузер прокручивает область, чтобы показать ссылку в фокусе,
   * и этот сдвиг остался бы после ухода фокуса.
   * @param event focus event / событие фокуса
   */
  readonly onFocusout = (event: FocusEvent): void => {
    const viewport = event.currentTarget as HTMLElement

    if (!viewport.contains(event.relatedTarget as Node | null)) {
      viewport.scrollLeft = 0
    }
  }

  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        label: this.naming.getSubClass('label'),
        viewport: this.naming.getSubClass('viewport'),
        track: this.naming.getSubClass('track'),
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item'),
        link: this.naming.getSubClass('link'),
        button: this.naming.getSubClass('button')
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
  protected override initStyles(): ConstrStyles {
    return {
      ...this.item.styles
    }
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        this.getRootBindings()
      ),
      [
        ...this.renderLabel(),
        h('div', { ...this.getKeyClass('viewport'), onFocusout: this.onFocusout }, [
          h('div', this.getKeyClass('track'), [
            this.renderList(false),
            this.renderList(true)
          ])
        ]),
        ...this.item.callInstanceArray('button', item => item.render(undefined, undefined, () => true))
      ]
    )
  }
}
