import { h, mergeProps, Transition, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { NavigationPanel } from './NavigationPanel'
import {
  NAVIGATION_PANEL_MAIN,
  NAVIGATION_PANEL_VIEW_COMPACT,
  NAVIGATION_PANEL_VIEW_FULL
} from './NavigationPanelState'

import {
  type NavigationPanelPropsBasic
} from './props'
import {
  type NavigationPanelClasses,
  type NavigationPanelComponents,
  type NavigationPanelEmits,
  type NavigationPanelExpose,
  type NavigationPanelSlots
} from './types'

/**
 * NavigationPanelDesign rendering and composition class.
 *
 * Класс рендеринга и композиции NavigationPanelDesign.
 */
export class NavigationPanelDesign<
  COMP extends NavigationPanelComponents,
  EXPOSE extends NavigationPanelExpose,
  CLASSES extends NavigationPanelClasses,
  P extends NavigationPanelPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    NavigationPanelEmits,
    EXPOSE,
    NavigationPanelSlots,
    CLASSES,
    P
  > {
  /** NavigationPanel logic constructor / Логический конструктор NavigationPanel */
  protected readonly item: NavigationPanel

  /**
   * Constructor for creating a NavigationPanelDesign instance.
   *
   * Конструктор для создания экземпляра NavigationPanelDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, NavigationPanelEmits, P>,
    ItemConstructor: typeof NavigationPanel = NavigationPanel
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
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        motionFade: this.naming.getSubClass('motionFade'),
        motionAxis: this.naming.getSubClass('motionAxis'),
        navigationList: this.naming.getSubClass('navigationList'),
        navigationRail: this.naming.getSubClass('navigationRail'),
        view: this.naming.getSubClass('view'),
        body: this.naming.getSubClass('body'),
        views: this.naming.getSubClass('views'),
        list: this.naming.getSubClass('list'),
        header: this.naming.getSubClass('header'),
        footer: this.naming.getSubClass('footer'),
        content: this.naming.getSubClass('content'),
        top: this.naming.getSubClass('top'),
        bottom: this.naming.getSubClass('bottom'),
        menu: this.naming.getSubClass('menu'),
        menuBody: this.naming.getSubClass('menuBody')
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
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      this.item.tag,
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
        this.renderView(),
        this.renderMenu()
      ]
    )
  }

  /**
   * Renders the column with the menu lists of the current view.
   *
   * Рендерит колонку со списками меню текущего вида.
   * @returns view VNode / VNode вида
   */
  readonly renderView = (): VNode => {
    return h(
      'div',
      { key: 'view', class: this.classes?.value.view },
      [
        h('div', { class: this.classes?.value.body }, [
          ...this.renderSlotBlock('header'),
          h('div', { class: this.classes?.value.views }, this.renderViews()),
          ...this.renderSlotBlock('footer')
        ])
      ]
    )
  }

  /**
   * Renders both views as slides of MotionFade, which fades one into the other.
   *
   * Рендерит оба вида слайдами MotionFade, который плавно сменяет один другим.
   * @returns array of VNodes / массив VNode
   */
  readonly renderViews = (): VNode[] => {
    return this.item.i('motionFade').render({
      [NAVIGATION_PANEL_VIEW_FULL]: () => this.renderViewList(false),
      [NAVIGATION_PANEL_VIEW_COMPACT]: () => this.renderViewList(true)
    }, { key: this.item.i('adaptive').getViewsKey() })
  }

  /**
   * Renders the menu lists of one view with their own width, so the fading ones do not change their layout.
   *
   * Рендерит списки меню одного вида с их собственной шириной, чтобы исчезающие не меняли макет.
   * @param compact true for the compact view / true для компактного вида
   * @returns lists VNode / VNode списков
   */
  readonly renderViewList = (compact: boolean): VNode => {
    return h(
      'div',
      {
        class: [
          this.classes?.value.list,
          { [this.naming.getSubClass('list--compact')]: compact }
        ]
      },
      compact ? this.renderRail() : this.renderList()
    )
  }

  /**
   * Renders the menu lists of the full view and its additional menus inside MotionAxis.
   *
   * Рендерит списки меню полного вида и его дополнительные меню внутри MotionAxis.
   * @returns array of VNodes / массив VNode
   */
  readonly renderList = (): VNode[] => {
    const slides: Record<string, () => VNode> = {
      [NAVIGATION_PANEL_MAIN]: () => h('div', { class: this.classes?.value.content }, [
        ...this.item.i('navigationListTop').render(
          undefined,
          undefined,
          () => this.item.isList(this.props.listTop)
        ),
        ...this.item.i('navigationListBottom').render(
          undefined,
          undefined,
          () => this.item.isList(this.props.listBottom)
        )
      ])
    }

    Object.keys(this.slots ?? {}).forEach((name) => {
      if (this.item.i('state').isMenuSlot(name)) {
        slides[name] = () => this.renderMenuBody(name)
      }
    })

    return this.item.i('motionAxis').render(slides)
  }

  /**
   * Renders the menu lists of the compact view.
   *
   * Рендерит списки меню компактного вида.
   * @returns array of VNodes / массив VNode
   */
  readonly renderRail = (): VNode[] => {
    return [
      ...this.item.i('navigationRailTop').render(
        undefined,
        undefined,
        () => this.item.isList(this.item.i('list').getTopCompact())
      ),
      ...this.item.i('navigationRailBottom').render(
        undefined,
        undefined,
        () => this.item.isList(this.item.i('list').getBottomCompact())
      )
    ]
  }

  /**
   * Renders the additional menu of the compact view. The wrapper stays in the DOM,
   * so its width can be animated.
   *
   * Рендерит дополнительное меню компактного вида. Обёртка остаётся в DOM,
   * чтобы можно было анимировать её ширину.
   * @returns menu VNode / VNode меню
   */
  readonly renderMenu = (): VNode => {
    const state = this.item.i('state')
    const menu = state.isCompact() ? state.getMenu() : undefined

    return h(
      'div',
      {
        key: 'menu',
        class: [
          this.classes?.value.menu,
          { [this.naming.getSubClass('menu--open')]: Boolean(menu) }
        ]
      },
      [
        h(
          Transition,
          { name: this.naming.getSubClass('menuBody'), css: !this.item.i('adaptive').isInstant() },
          { default: () => this.renderMenuBody(menu) }
        )
      ]
    )
  }

  /**
   * Renders the content of the additional menu from the slot with its name.
   *
   * Рендерит содержимое дополнительного меню из слота с его названием.
   * @param menu menu name / название меню
   * @returns menu content VNode / VNode содержимого меню
   */
  readonly renderMenuBody = (menu?: string): VNode => {
    return h(
      'div',
      // It can take the focus of the lists which it replaces
      { key: menu ?? '', class: this.classes?.value.menuBody, tabindex: -1 },
      menu ? [this.initSlot(menu, undefined, this.item.i('state').getSlotProps())] : []
    )
  }

  /**
   * Renders the header or footer block when its slot is passed.
   *
   * Рендерит блок шапки или подвала, если передан его слот.
   * @param name slot and block name / название слота и блока
   * @returns array of VNodes / массив VNode
   */
  readonly renderSlotBlock = (name: 'header' | 'footer'): VNode[] => {
    if (!this.slots?.[name]) {
      return []
    }

    return [
      h(
        'div',
        { class: this.classes?.value[name] },
        [this.initSlot(name, undefined, this.item.i('state').getSlotProps())]
      )
    ]
  }
}
