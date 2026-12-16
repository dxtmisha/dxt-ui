import { h, mergeProps, type VNode } from 'vue'
import type { ConstrOptions } from '@dxtmisha/functional'

import { ListDesign } from '../List'
import { NavigationList } from './NavigationList'

import {
  type NavigationListPropsBasic
} from './props'
import {
  type NavigationListClasses,
  type NavigationListComponents,
  type NavigationListEmits,
  type NavigationListExpose
} from './types'

/**
 * Design constructor class for NavigationList component, rendering navigation list containers and applying visual layout styles.
 * Inherits all list container rendering functionality from ListDesign.
 *
 * Дизайн-класс конструктора для компонента NavigationList, выполняющий рендеринг контейнеров списка навигации и применение визуальных стилей макета.
 * Наследует всю функциональность рендеринга контейнера списка от ListDesign.
 */
export class NavigationListDesign<
  COMP extends NavigationListComponents,
  EXPOSE extends NavigationListExpose,
  CLASSES extends NavigationListClasses,
  P extends NavigationListPropsBasic
> extends ListDesign<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /** NavigationList logic orchestrator instance / Экземпляр логического оркестратора NavigationList */
  protected declare readonly item: NavigationList

  /**
   * Constructor
   *
   * Конструктор
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor item constructor class / класс конструктора элемента
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, NavigationListEmits, P>,
    ItemConstructor: typeof NavigationList = NavigationList
  ) {
    super(
      name,
      props,
      options,
      ItemConstructor
    )
  }

  /**
   * Renders the navigation list root container with centralized bindings and ARIA attributes.
   *
   * Выполняет рендеринг корневого контейнера навигационного списка с централизованными привязками и ARIA-атрибутами.
   * @returns component virtual node / виртуальный узел компонента
   */
  protected override initRender(): VNode {
    return h(
      'div',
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
        ...this.renderFilterInput(),
        ...this.renderData()
      ]
    )
  }
}
