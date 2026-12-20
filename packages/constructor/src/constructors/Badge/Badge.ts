import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { LabelNumberInclude } from '../../classes/LabelNumberInclude'

import { IconInclude } from '../Icon'
import { SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { BadgeProps } from './props'
import type { BadgeComponents, BadgeEmits, BadgeSlots } from './types'

/** Badge dependency constructors type / Тип конструкторов зависимостей Badge */
export type BadgeConstructors = {
  /** Icon constructor / Конструктор иконки */
  icon: typeof IconInclude
  /** Label constructor / Конструктор метки */
  label: typeof LabelNumberInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * The Badge class implements a badge constructor with icon support and auto-hide logic.
 *
 * Класс Badge реализует конструктор бейджа с поддержкой иконок и авто-скрытия.
 */
export class Badge extends DesignLogicAbstract<
  HTMLSpanElement,
  BadgeComponents,
  BadgeEmits,
  BadgeSlots,
  BadgeProps,
  BadgeConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<BadgeConstructors> = {
    icon: {
      item: IconInclude,
      canCreate: () => IconInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    label: {
      item: LabelNumberInclude,
      canCreate: () => LabelNumberInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classBackground']
      ]
    }
  }

  /**
   * Returns ARIA attributes for the inner label element.
   * Hides the visible label from screen readers when an accessible `ariaLabel` is provided on a visible badge.
   *
   * Возвращает ARIA-атрибуты для внутреннего элемента метки.
   * Скрывает видимую метку от скринридеров при наличии доступного `ariaLabel` на видимом бейдже.
   * @returns list of ARIA properties / список свойств ARIA
   */
  get aria(): AriaList {
    if (
      !(this.props.hide || this.autoHide)
      && this.props.ariaLabel?.trim()
    ) {
      return AriaStaticInclude.hidden()
    }

    return {}
  }

  /**
   * Computes if the badge should auto-hide when there is no dot, icon, or label.
   *
   * Вычисляет, должен ли бейдж автоматически скрываться, если нет точки, иконки и текста.
   * @returns true if badge should auto-hide / true, если бейдж должен автоматически скрываться
   */
  get autoHide(): boolean {
    return !this.props.dot
      && !this.callInstanceBoolean('icon', item => item.isIcon())
      && !this.callInstanceBoolean('label', item => item.is)
  }

  /**
   * Returns attributes for the main badge element.
   * Marks hidden badges with `aria-hidden="true"` and assigns a default `role="img"` when `ariaLabel` is provided
   * so `aria-label` is valid on the root `<span>` (callers may override `role` via element attributes).
   *
   * Возвращает атрибуты для главного элемента бейджа.
   * Помечает скрытые бейджи через `aria-hidden="true"` и задаёт `role="img"` по умолчанию при наличии `ariaLabel`,
   * чтобы атрибут `aria-label` был валиден на корневом `<span>` (вызывающий код может переопределить `role`).
   * @returns main element properties / свойства главного элемента
   */
  get binds(): ConstrBind {
    if (this.props.hide || this.autoHide) {
      return AriaStaticInclude.hidden()
    }

    const ariaLabel = this.props.ariaLabel?.trim()

    if (ariaLabel) {
      return {
        ...AriaStaticInclude.role('img'),
        ...AriaStaticInclude.label(ariaLabel)
      }
    }

    return {}
  }

  /**
   * Classes for controlling badge visibility and skeleton state.
   *
   * Классы для управления видимостью бейджа и состоянием скелетона.
   * @returns classes values / значения классов
   */
  get classes(): ConstrClassObject {
    const classes: ConstrClassObject = {
      [this.naming.getStatusClass('hideAuto')]: this.autoHide
    }
    const skeletonClasses = this.callInstance('skeleton', item => item.classes)

    if (skeletonClasses) {
      Object.assign(classes, skeletonClasses)
    }

    return classes
  }
}
