import type { Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName,
  isFilled
} from '@dxtmisha/functional'

import { AreaInclude } from '../../classes/AreaInclude'

import type { PageMainProps } from './props'
import type {
  PageMainComponents,
  PageMainEmits,
  PageMainSlots
} from './types'

/** PageMain dependency constructors type / Тип конструкторов зависимостей PageMain */
export type PageMainConstructors = {
  /** Area context manager constructor / Конструктор менеджера контекста области */
  area: typeof AreaInclude
}

/**
 * Orchestrator class for the PageMain component.
 * Provides a lightweight `<main>` layout container with global padding/gap tokens and area context.
 *
 * Класс-оркестратор для компонента PageMain.
 * Предоставляет лёгкий контейнер `<main>` с глобальными отступами и контекстом области макета.
 */
export class PageMain extends DesignLogicAbstract<
  HTMLElement,
  PageMainComponents,
  PageMainEmits,
  PageMainSlots,
  PageMainProps,
  PageMainConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<PageMainConstructors> = {
    area: {
      item: AreaInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor for initializing the PageMain orchestrator and layout area injection context.
   *
   * Конструктор для инициализации оркестратора PageMain и контекста инъекции области макета.
   * @param props input data / входные данные
   * @param element root HTML element reference / ссылка на корневой HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits event emitter callback / функция обратного вызова при событиях
   * @param constructors dependency constructors override map / карта переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<PageMainProps>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComp<PageMainComponents, PageMainProps>,
    slots?: PageMainSlots,
    emits?: ConstrEmit<PageMainEmits>,
    constructors?: Partial<PageMainConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )

    this.i('area')
  }

  /**
   * Root HTML tag name.
   *
   * Имя корневого HTML-тега.
   * @returns tag name / имя тега
   */
  get tag(): string {
    return isFilled(this.props.tag) ? this.props.tag : 'main'
  }
}
