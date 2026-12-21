import {
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { BulletItemInclude } from '../BulletItem'
import { BulletHtml } from './BulletHtml'

import type { BulletProps } from './props'
import type {
  BulletComponents,
  BulletEmits,
  BulletSlots
} from './types'

/** Bullet dependency constructors type / Тип конструкторов зависимостей Bullet */
export type BulletConstructors = {
  /** BulletHtml sanitizer and transformer constructor / Конструктор санитизатора и трансформера BulletHtml */
  html: typeof BulletHtml
  /** BulletItem list include constructor / Конструктор подключения списка BulletItem */
  list: typeof BulletItemInclude
}

/**
 * Class representing the business logic and orchestrator of the Bullet component.
 * Coordinates `BulletItemInclude` list rendering and `BulletHtml` sanitized `<li>` HTML transformation.
 *
 * Класс, представляющий бизнес-логику и оркестратор компонента Bullet.
 * Координирует списочный рендеринг через `BulletItemInclude` и безопасную трансформацию HTML-разметки `<li>` через `BulletHtml`.
 */
export class Bullet extends DesignLogicAbstract<
  HTMLUListElement,
  BulletComponents,
  BulletEmits,
  BulletSlots,
  BulletProps,
  BulletConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<BulletConstructors> = {
    html: {
      item: BulletHtml,
      canCreate: () => BulletHtml.is(this.props),
      parameters: () => [
        this.props,
        () => this.callInstance('list', item => item)
      ]
    },
    list: {
      item: BulletItemInclude,
      canCreate: () => Boolean(BulletItemInclude.is(this.props) || BulletHtml.is(this.props)),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    }
  }

  /**
   * Returns sanitized HTML markup with `BulletItem` BEM classes injected into `<li>` elements.
   *
   * Возвращает санитизированную HTML-разметку с внедрением BEM-классов `BulletItem` в элементы `<li>`.
   * @returns processed HTML string or undefined / обработанная HTML-строка или undefined
   */
  getHtml(): string | undefined {
    return this.callInstance('html', item => item.get())
  }
}
