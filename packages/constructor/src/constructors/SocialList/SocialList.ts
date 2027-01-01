import {
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { SocialItemInclude } from '../SocialItem'

import type { AriaList } from '../../types/ariaTypes'
import type { SocialListProps } from './props'
import type {
  SocialListComponents,
  SocialListEmits,
  SocialListSlots
} from './types'

/** SocialList dependency constructors type / Тип конструкторов зависимостей SocialList */
export type SocialListConstructors = {
  /** SocialItem list include constructor / Конструктор подключения списка SocialItem */
  list: typeof SocialItemInclude
}

/**
 * Orchestrator class for the SocialList component.
 * Renders social network links from `list` through `SocialItemInclude`.
 *
 * Класс-оркестратор для компонента SocialList.
 * Выводит ссылки на социальные сети из `list` через `SocialItemInclude`.
 */
export class SocialList extends DesignLogicAbstract<
  HTMLDivElement,
  SocialListComponents,
  SocialListEmits,
  SocialListSlots,
  SocialListProps,
  SocialListConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<SocialListConstructors> = {
    list: {
      item: SocialItemInclude,
      canCreate: () => SocialItemInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    }
  }

  /**
   * Returns ARIA attributes of the link group.
   * The default `group` role is set only for a named group.
   *
   * Возвращает ARIA-атрибуты группы ссылок.
   * Роль `group` по умолчанию задаётся только группе с именем.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    const { role, ariaLabel, ariaLabelledby } = this.props
    const isNamed = Boolean(ariaLabel || ariaLabelledby)

    return {
      ...AriaStaticInclude.role(isNamed || role !== 'group' ? role : undefined),
      ...AriaStaticInclude.label(ariaLabel),
      ...AriaStaticInclude.labelledby(ariaLabelledby)
    }
  }
}
