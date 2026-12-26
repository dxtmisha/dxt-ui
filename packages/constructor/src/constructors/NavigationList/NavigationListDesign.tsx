import type { ConstrOptions } from '@dxtmisha/functional'

import { ListDesign } from '../List'
import { NavigationList } from './NavigationList'

import type { NavigationListPropsBasic } from './props'
import type {
  NavigationListClasses,
  NavigationListComponents,
  NavigationListEmits,
  NavigationListExpose
} from './types'

/**
 * Design constructor class for NavigationList component, rendering navigation list containers and binding orchestrator attributes.
 * Inherits all list container rendering functionality from ListDesign.
 *
 * Дизайн-класс конструктора для компонента NavigationList, выполняющий рендеринг контейнеров списка навигации и привязку атрибутов оркестратора.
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
}
