import { isDangerousProtocol, MediaSocial, type InputSocialItem } from '@dxtmisha/media'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilledOrNumber,
  isFunction,
  type NumberOrString
} from '@dxtmisha/functional'

import { getClassTagAStatic } from '../../functions/getClassTagAStatic'
import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import { IconLiteInclude, type IconValue } from '../Icon'
import { SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { SocialItemProps } from './props'
import type {
  SocialItemComponents,
  SocialItemEmits,
  SocialItemSlots
} from './types'

/** Address with a protocol or a protocol-relative address / Адрес с протоколом или адрес относительно протокола */
const REGEX_ABSOLUTE_ADDRESS = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i

/** SocialItem dependency constructors type / Тип конструкторов зависимостей SocialItem */
export type SocialItemConstructors = {
  /** Icon lite constructor / Облегчённый конструктор иконки */
  icon: typeof IconLiteInclude
  /** Label constructor / Конструктор метки */
  label: typeof LabelInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Orchestrator class for the SocialItem component.
 * Resolves the profile link, name and icon of a social network through `MediaSocial`.
 *
 * Класс-оркестратор для компонента SocialItem.
 * Определяет ссылку на профиль, название и иконку социальной сети через `MediaSocial`.
 */
export class SocialItem extends DesignLogicAbstract<
  HTMLAnchorElement | HTMLSpanElement,
  SocialItemComponents,
  SocialItemEmits,
  SocialItemSlots,
  SocialItemProps,
  SocialItemConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<SocialItemConstructors> = {
    icon: {
      item: IconLiteInclude,
      canCreate: () => Boolean(this.icon),
      parameters: () => [
        () => ({ icon: this.icon }),
        this.naming,
        this.components,
        () => ({
          ...AriaStaticInclude.hidden(),
          ...(this.props.isSkeleton ? { isSkeleton: true } : {})
        })
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => isFilledOrNumber(this.label),
      parameters: () => [
        () => ({
          label: this.label,
          isSkeleton: this.props.isSkeleton
        }),
        this.naming,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        () => this.callInstance('skeleton', item => item)
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classTextVariant'])
  }

  /**
   * Returns the accessible name of a link that has no visible text and no default slot.
   *
   * Возвращает доступное имя ссылки без видимого текста и слота по умолчанию.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    if (isFilledOrNumber(this.label) || this.hasSlot()) {
      return {}
    }

    return {
      // A name is not allowed on a plain span
      ...(this.href || !(this.name || this.icon) ? {} : AriaStaticInclude.role('img')),
      ...AriaStaticInclude.label(this.name)
    }
  }

  /**
   * Returns the root element bindings.
   *
   * Возвращает привязки корневого элемента.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    const href = this.href

    if (!href) {
      return { ...this.aria }
    }

    const target = this.props.target

    return {
      href,
      target,
      rel: target === '_blank' ? 'noopener noreferrer' : undefined,
      ...this.aria
    }
  }

  /**
   * Returns computed CSS classes for the root element.
   *
   * Возвращает вычисляемые CSS-классы для корневого элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      [getClassTagAStatic(this.naming.getDesign())]: true
    }
  }

  /**
   * Configuration of the social network selected by `type`.
   *
   * Конфигурация социальной сети, выбранной через `type`.
   * @returns social network configuration / конфигурация социальной сети
   */
  get data(): InputSocialItem | undefined {
    return this.props.type ? MediaSocial.get(this.props.type) : undefined
  }

  /**
   * Link to the profile: `href`, or the absolute address built from `type` and `value`.
   * Addresses with a dangerous protocol (`javascript:`, `data:`, `vbscript:`) are rejected.
   *
   * Ссылка на профиль: `href` или абсолютный адрес, собранный из `type` и `value`.
   * Адреса с опасным протоколом (`javascript:`, `data:`, `vbscript:`) отклоняются.
   * @returns link address / адрес ссылки
   */
  get href(): string | undefined {
    if (this.props.href) {
      return isDangerousProtocol(this.props.href) ? undefined : this.props.href
    }

    if (this.props.type && this.props.value) {
      const url = MediaSocial.getUrl(this.props.type, this.props.value)

      // Networks without an address prefix return a bare username, which would become a relative link
      return REGEX_ABSOLUTE_ADDRESS.test(url) ? url : undefined
    }

    return undefined
  }

  /**
   * Icon from the properties, or the icon registered for the social network.
   *
   * Иконка из свойств или иконка, зарегистрированная для социальной сети.
   * @returns icon value / значение иконки
   */
  get icon(): IconValue | undefined {
    return this.props.icon || this.data?.icon
  }

  /**
   * Visible text: `label`, or the network name when there is no icon.
   *
   * Видимый текст: `label` или название сети, когда нет иконки.
   * @returns visible text / видимый текст
   */
  get label(): NumberOrString | undefined {
    if (isFilledOrNumber(this.props.label)) {
      return this.props.label
    }

    return this.icon ? undefined : this.name
  }

  /**
   * Network name for screen readers next to the default slot content, when there is no visible text.
   * Keeps the slot text in the accessible name, unlike `aria-label`.
   *
   * Название сети для программ чтения с экрана рядом с содержимым слота, когда нет видимого текста.
   * В отличие от `aria-label` сохраняет текст слота в доступном имени.
   * @returns hidden text / скрытый текст
   */
  get hiddenName(): string | undefined {
    return !isFilledOrNumber(this.label) && this.hasSlot() ? this.name : undefined
  }

  /**
   * Display name of the social network.
   *
   * Отображаемое название социальной сети.
   * @returns network name / название сети
   */
  get name(): string | undefined {
    return this.data?.name ?? this.props.type
  }

  /**
   * Root HTML tag: a link when there is an address.
   *
   * Корневой HTML-тег: ссылка, когда есть адрес.
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.href ? 'a' : 'span'
  }

  /**
   * Checks whether the default slot is passed.
   *
   * Проверяет, передан ли слот по умолчанию.
   * @returns true if the slot is passed / true, если слот передан
   */
  protected hasSlot(): boolean {
    return isFunction(this.slots?.default)
  }
}
