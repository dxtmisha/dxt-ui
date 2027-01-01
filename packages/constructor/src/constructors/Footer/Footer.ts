import type { Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AreaInclude } from '../../classes/AreaInclude'

import type { FooterProps } from './props'
import type {
  FooterComponents,
  FooterEmits,
  FooterSlots
} from './types'

/** Footer dependency constructors type / Тип конструкторов зависимостей Footer */
export type FooterConstructors = {
  /** Area context manager constructor / Конструктор менеджера контекста области */
  area: typeof AreaInclude
}

/**
 * Orchestrator class for the Footer component.
 * Provides a `<footer>` layout container with padding/gap tokens and area context.
 *
 * Класс-оркестратор для компонента Footer.
 * Предоставляет контейнер `<footer>` с отступами и контекстом области макета.
 */
export class Footer extends DesignLogicAbstract<
  HTMLElement,
  FooterComponents,
  FooterEmits,
  FooterSlots,
  FooterProps,
  FooterConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FooterConstructors> = {
    area: {
      item: AreaInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor for initializing the Footer orchestrator and layout area context.
   *
   * Конструктор для инициализации оркестратора Footer и контекста области макета.
   * @param props input data / входные данные
   * @param element root HTML element reference / ссылка на корневой HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits event emitter callback / функция обратного вызова при событиях
   * @param constructors dependency constructors override map / карта переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<FooterProps>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComp<FooterComponents, FooterProps>,
    slots?: FooterSlots,
    emits?: ConstrEmit<FooterEmits>,
    constructors?: Partial<FooterConstructors>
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
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.props.tag?.trim() || 'footer'
  }
}
