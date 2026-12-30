import { mergeProps } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled,
  isFunction
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import { ActionsInclude, type ActionsPropsInclude } from '../Actions'
import { IconInclude, type IconValue } from '../Icon'
import { ImageInclude } from '../Image'
import { type SkeletonClassesList, SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { LabelAlternativeSlots } from '../../types/labelTypes'
import type { ResultStatus } from './basicTypes'
import type { ResultProps } from './props'
import type { ResultComponents, ResultEmits, ResultSlots } from './types'

/** Result dependency constructors type / Тип конструкторов зависимостей Result */
export type ResultConstructors = {
  /** Actions manager constructor / Конструктор менеджера действий */
  actions: typeof ActionsInclude
  /** Description manager constructor / Конструктор менеджера описания */
  description: typeof DescriptionInclude
  /** Icon manager constructor / Конструктор менеджера иконки */
  icon: typeof IconInclude
  /** Image manager constructor / Конструктор менеджера изображения */
  image: typeof ImageInclude
  /** Label manager constructor / Конструктор менеджера заголовка */
  label: typeof LabelInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Result orchestrator class for semantic outcome screens (order success, error, warning, info, empty).
 *
 * Класс-оркестратор Result для семантических экранов результата (успех, ошибка, предупреждение, информация, пусто).
 */
export class Result extends DesignLogicAbstract<
  HTMLDivElement,
  ResultComponents,
  ResultEmits,
  ResultSlots,
  ResultProps,
  ResultConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ResultConstructors> = {
    actions: {
      item: ActionsInclude,
      canCreate: () => ActionsInclude.is(this.props),
      parameters: () => [
        () => this.getActionsProps(),
        this.naming,
        this.components,
        () => ({
          align: ActionsInclude.isSecondary(this.props)
            ? 'right'
            : 'center'
        }),
        undefined,
        this.emits
      ]
    },
    description: {
      item: DescriptionInclude,
      canCreate: () => DescriptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item)
      ]
    },
    icon: {
      item: IconInclude,
      canCreate: () => !this.hasImage() && isFilled(this.getStatusIcon()),
      parameters: () => [
        () => ({
          icon: this.getStatusIcon(),
          iconAttrs: this.props.isSkeleton
            ? mergeProps(
                this.props.iconAttrs ?? {},
                {
                  class: this.getSkeletonClass('classBackground')
                }
              )
            : this.props.iconAttrs,
          iconDir: this.props.iconDir,
          iconHide: this.props.iconHide,
          iconPalette: this.props.iconPalette,
          iconTurn: this.props.iconTurn,
          selected: this.props.selected
        }),
        this.naming,
        this.components
      ]
    },
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        this.emits
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.getLabelSlots()),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        true,
        () => this.callInstance('skeleton', item => item)
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classText']
      ]
    }
  }

  /**
   * ARIA attributes announcing the result role, live status, and linked headings.
   *
   * ARIA-атрибуты роли результата, live-статуса и связанных заголовков.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    const isError = (this.props.status ?? 'info') === 'error'
    const labelId = this.callInstance('label', item => (item.is ? item.id : undefined))
    const descriptionId = this.callInstance('description', item => (item.is ? item.id : undefined))

    return {
      ...AriaStaticInclude.role(isError ? 'alert' : 'status'),
      ...AriaStaticInclude.live(isError ? 'assertive' : 'polite'),
      ...AriaStaticInclude.atomic(true),
      ...AriaStaticInclude.labelledby(labelId),
      ...AriaStaticInclude.describedby(descriptionId)
    }
  }

  /**
   * Bindings for the root element.
   *
   * Привязки для корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Dynamic classes for the root element.
   *
   * Динамические классы для корневого элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return this.props.bordered
      ? this.getSkeletonClass('classBorder')
      : {}
  }

  /**
   * Whether an image prop or `#image` slot overrides the default status icon.
   *
   * Переопределяет ли проп изображения или слот `#image` стандартную иконку статуса.
   * @returns true when an image is present / true при наличии изображения
   */
  hasImage(): boolean {
    return ImageInclude.is(this.props) || isFunction(this.slots?.image)
  }

  /**
   * Returns a specific skeleton utility class when skeleton mode is enabled.
   *
   * Возвращает указанный служебный класс скелетона при активном режиме скелетона.
   * @param type skeleton class key / ключ класса скелетона
   * @returns classes object / объект классов
   */
  getSkeletonClass(type: keyof SkeletonClassesList): ConstrClassObject {
    return this.callInstance(
      'skeleton',
      item => (this.props.isSkeleton ? { [item.classesSkeleton[type]]: true } : {}),
      {}
    )
  }

  /**
   * Resolves the effective icon for the current semantic status.
   *
   * Определяет итоговую иконку для текущего семантического статуса.
   * @returns icon value or undefined / значение иконки или undefined
   */
  getStatusIcon(): IconValue | undefined {
    if (isFilled(this.props.icon)) {
      return this.props.icon
    }

    const status: ResultStatus = this.props.status ?? 'info'

    switch (status) {
      case 'success':
        return this.props.iconSuccess
      case 'error':
        return this.props.iconError
      case 'warning':
        return this.props.iconWarning
      case 'empty':
        return this.props.iconEmpty
      default:
        return this.props.iconInfo
    }
  }

  /**
   * Returns actions inclusion props with skeleton button flags merged when skeleton mode is active.
   *
   * Возвращает свойства подключения действий со слитыми флагами скелетона кнопок при активном режиме скелетона.
   * @returns actions inclusion properties / свойства подключения действий
   */
  protected getActionsProps(): ActionsPropsInclude {
    if (!this.props.isSkeleton) {
      return this.props
    }

    return {
      actionsList: this.props.actionsList,
      actionsSecondary: this.props.actionsSecondary,
      actionsHide: this.props.actionsHide,
      actionsAttrs: {
        ...this.props.actionsAttrs,
        buttonAttrs: {
          ...this.props.actionsAttrs?.buttonAttrs,
          isSkeleton: true
        },
        buttonSecondaryAttrs: {
          ...this.props.actionsAttrs?.buttonSecondaryAttrs,
          isSkeleton: true
        }
      }
    }
  }

  /**
   * Returns an isolated slots view containing only the `#label` slot for `LabelInclude.is()`.
   *
   * Возвращает изолированный объект слотов только со слотом `#label` для `LabelInclude.is()`.
   * @returns label slot map or undefined / карта слота label или undefined
   */
  protected getLabelSlots(): LabelAlternativeSlots | undefined {
    return isFunction(this.slots?.label)
      ? { label: this.slots.label }
      : undefined
  }
}
