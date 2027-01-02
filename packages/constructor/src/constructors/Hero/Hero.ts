import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isFilledOrNumber,
  isFunction
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import { ActionsInclude, type ActionsProps, type ActionsPropsInclude } from '../Actions'
import { ImageInclude } from '../Image'
import { type SkeletonClassesList, SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { LabelAlternativeSlots } from '../../types/labelTypes'
import type { HeroProps } from './props'
import type { HeroComponents, HeroEmits, HeroSlots } from './types'

/** Hero dependency constructors type / Тип конструкторов зависимостей Hero */
export type HeroConstructors = {
  /** Actions manager constructor / Конструктор менеджера действий */
  actions: typeof ActionsInclude
  /** Description manager constructor / Конструктор менеджера описания */
  description: typeof DescriptionInclude
  /** Image manager constructor / Конструктор менеджера изображения */
  image: typeof ImageInclude
  /** Label manager constructor / Конструктор менеджера заголовка */
  label: typeof LabelInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Hero orchestrator class for the first screen of a page: headline, title, description, actions and media.
 *
 * Класс-оркестратор Hero для первого экрана страницы: надзаголовок, заголовок, описание, действия и медиа.
 */
export class Hero extends DesignLogicAbstract<
  HTMLElement,
  HeroComponents,
  HeroEmits,
  HeroSlots,
  HeroProps,
  HeroConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<HeroConstructors> = {
    actions: {
      item: ActionsInclude,
      canCreate: () => ActionsInclude.is(this.props),
      parameters: () => [
        () => this.getActionsProps(),
        this.naming,
        this.components,
        () => ({
          align: this.getActionsAlign(),
          wrap: true
        }),
        undefined,
        this.emits
      ]
    },
    description: DescriptionInclude.getConstrItem(
      this.props,
      this.naming,
      this.slots,
      () => this.callInstance('skeleton', item => item)
    ),
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        this.emits,
        // A real image tag is indexed by search engines and read by screen readers
        () => ({ tagImg: true })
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
        () => this.callInstance('skeleton', item => item),
        () => this.getHeadingTag()
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classText'])
  }

  /**
   * ARIA attributes linking the section to its title and description.
   *
   * ARIA-атрибуты, связывающие секцию с её заголовком и описанием.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    // A generic `div` must not be named, so only other tags are linked to the title
    const labelId = this.tag === 'div'
      ? undefined
      : this.callInstance('label', item => (item.is ? item.id : undefined))
    const descriptionId = this.callInstance('description', item => (item.is ? item.id : undefined))

    return {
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
   * State classes of the root element.
   *
   * Классы состояний корневого элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('media')]: this.hasMedia()
    }
  }

  /**
   * Root HTML tag name.
   *
   * Имя корневого HTML-тега.
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.props.tag?.trim() || 'section'
  }

  /**
   * Whether the media stands before the content: on the start side or on top.
   *
   * Стоит ли медиа перед содержимым: с начальной стороны или сверху.
   * @returns true when the media is rendered first / true, если медиа рендерится первым
   */
  isMediaFirst(): boolean {
    return this.props.mediaPosition === 'start' || this.props.mediaPosition === 'top'
  }

  /**
   * Whether the headline prop or slot is provided.
   *
   * Задан ли проп или слот надзаголовка.
   * @returns true when a headline exists / true, если надзаголовок есть
   */
  isHeadline(): boolean {
    return isFunction(this.slots?.headline) || isFilledOrNumber(this.props.headline)
  }

  /**
   * Whether an image prop or the `#media` slot fills the media area.
   *
   * Заполняет ли проп изображения или слот `#media` медиаобласть.
   * @returns true when media is present / true при наличии медиа
   */
  hasMedia(): boolean {
    return ImageInclude.is(this.props) || isFunction(this.slots?.media)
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
   * Alignment of the action buttons that follows the alignment of the content.
   *
   * Выравнивание кнопок действий, повторяющее выравнивание содержимого.
   *
   * Centered actions hide the secondary list, so with it the buttons are aligned to the start.
   *
   * Выравнивание по центру скрывает вторичный список, поэтому с ним кнопки прижимаются к началу.
   * @returns alignment of actions / выравнивание действий
   */
  protected getActionsAlign(): ActionsProps['align'] {
    if (this.props.align === 'end') {
      return 'right'
    }

    if (
      this.props.align === 'center'
      && !ActionsInclude.isSecondary(this.props)
    ) {
      return 'center'
    }

    return 'left'
  }

  /**
   * Returns the button props, with skeleton buttons in the loading state.
   *
   * Возвращает свойства кнопок, в состоянии загрузки — с кнопками-скелетонами.
   * @returns actions inclusion properties / свойства подключения действий
   */
  protected getActionsProps(): ActionsPropsInclude {
    return this.props.isSkeleton
      ? ActionsInclude.getSkeletonProps(this.props)
      : this.props
  }

  /**
   * Semantic tag of the title.
   *
   * Семантический тег заголовка.
   * @returns heading tag name / название тега заголовка
   */
  protected getHeadingTag(): string {
    return this.props.tagHeader?.trim() || 'h1'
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
