import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import { TextInclude } from '../../classes/TextInclude'
import { IconInclude, IconLiteInclude } from '../Icon'
import { SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { TagProps } from './props'
import type { TagComponents, TagEmits, TagSlots } from './types'

/** Tag dependency constructors type / Тип конструкторов зависимостей Tag */
export type TagConstructors = {
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Icon manager constructor / Конструктор менеджера иконки */
  icon: typeof IconInclude
  /** Close icon manager constructor / Конструктор иконки закрытия */
  iconClose: typeof IconLiteInclude
  /** Label manager constructor / Конструктор менеджера текста */
  label: typeof LabelInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * Tag orchestrator class for static status and promo labels with optional dot, icon, and close button.
 *
 * Класс-оркестратор Tag для статусных и промо-меток с точкой, иконкой и кнопкой закрытия.
 */
export class Tag extends DesignLogicAbstract<
  HTMLElement,
  TagComponents,
  TagEmits,
  TagSlots,
  TagProps,
  TagConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<TagConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    icon: {
      item: IconInclude,
      canCreate: () => IconInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    iconClose: {
      item: IconLiteInclude,
      canCreate: () => Boolean(this.props.closable && isFilled(this.props.iconClose)),
      parameters: () => [
        () => ({ icon: isFilled(this.props.iconClose) ? this.props.iconClose : undefined }),
        this.naming,
        this.components
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.slots),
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
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * ARIA attributes for the root element.
   *
   * ARIA-атрибуты для корневого элемента.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    if (this.props.hide) {
      return AriaStaticInclude.hidden()
    }

    const trimmedLabel = this.props.ariaLabel?.trim()

    if (!trimmedLabel) {
      return {}
    }

    const normalizedTag = this.tag.toLowerCase()
    const isGenericTag = normalizedTag === 'span' || normalizedTag === 'div'

    return {
      ...(isGenericTag ? AriaStaticInclude.role(this.props.closable ? 'group' : 'img') : {}),
      ...AriaStaticInclude.label(trimmedLabel)
    }
  }

  /**
   * Bindings for the root element.
   *
   * Привязки для корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return this.aria
  }

  /**
   * Dynamic classes for the root element.
   *
   * Динамические классы для корневого элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return this.callInstance('skeleton', item => item.classes, {})
  }

  /**
   * Root HTML tag name.
   *
   * Имя корневого HTML-тега.
   * @returns tag name / имя тега
   */
  get tag(): string {
    return this.props.tag?.trim() || 'span'
  }

  /**
   * Bindings for the close button element.
   *
   * Привязки для кнопки закрытия.
   * @returns close button bindings / привязки кнопки закрытия
   */
  getCloseBinds(): ConstrBind {
    const enabled = this.i('enabled')
    const closeLabel = this.i('text').close

    return {
      type: 'button',
      disabled: enabled.isDisabledOrUndefined,
      ...(enabled.isReadonly && !enabled.isDisabled ? AriaStaticInclude.disabled(true) : {}),
      ...AriaStaticInclude.label(closeLabel),
      onClick: this.onClose
    }
  }

  /**
   * Handles close button click and emits `close` when enabled.
   *
   * Обрабатывает клик по кнопке закрытия и испускает `close`, если компонент активен.
   * @param event mouse event / событие мыши
   */
  readonly onClose = (event: MouseEvent): void => {
    event.stopPropagation()

    if (!this.i('enabled').isEnabled) {
      return
    }

    this.emits?.('close', event)
  }
}
