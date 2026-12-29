import { mergeProps } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  getElementId,
  isFilled,
  isFilledOrNumber,
  toNumberOrUndefined
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { TextInclude } from '../../classes/TextInclude'
import { ImageInclude } from '../Image'
import { PriceInclude } from '../Price'
import { SkeletonInclude } from '../Skeleton'

import { CartItemEvent } from './CartItemEvent'

import type { AriaList } from '../../types/ariaTypes'
import type { CartItemSlotData } from './basicTypes'
import type { CartItemProps } from './props'
import type {
  CartItemComponents,
  CartItemEmits,
  CartItemSlots
} from './types'

/** CartItem dependency constructors type / Тип конструкторов зависимостей CartItem */
export type CartItemConstructors = {
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** CartItem interaction constructor / Конструктор обработчиков взаимодействий CartItem */
  event: typeof CartItemEvent
  /** Product link click constructor / Конструктор клика по ссылке товара */
  eventClick: typeof EventClickInclude
  /** Thumbnail image constructor / Конструктор миниатюры изображения */
  image: typeof ImageInclude
  /** Price constructor / Конструктор цены */
  price: typeof PriceInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * CartItem orchestrator: compact cart, checkout, and order-history row built on Cell
 * with leading selection checkbox & thumbnail, product title/meta/status, Price, Quantity,
 * and favorite/remove actions.
 *
 * Оркестратор CartItem: компактная строка позиции в корзине, чекауте и истории заказов
 * на базе Cell с чекбоксом выбора и мини-фото в слоте `leading`, названием/метой/статусом,
 * Price, Quantity и действиями избранного и удаления.
 */
export class CartItem extends DesignLogicAbstract<
  HTMLDivElement,
  CartItemComponents,
  CartItemEmits,
  CartItemSlots,
  CartItemProps,
  CartItemConstructors
> {
  /** Unique identifier of the item title / Уникальный идентификатор заголовка позиции */
  readonly titleId: string = getElementId()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CartItemConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    event: {
      item: CartItemEvent,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    eventClick: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getImageExtra()
      ]
    },
    price: {
      item: PriceInclude,
      canCreate: () => PriceInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getPriceExtra()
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
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...(isFilled(this.props.ariaLabel)
        ? AriaStaticInclude.label(this.props.ariaLabel)
        : (isFilledOrNumber(this.props.label) || this.slots?.title
            ? AriaStaticInclude.labelledby(this.titleId)
            : {})),
      ...AriaStaticInclude.disabled(this.i('enabled').isDisabled),
      ...AriaStaticInclude.readonly(this.i('enabled').isReadonly)
    }
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns bindings object / объект привязок
   */
  get binds(): ConstrBind {
    return {
      'data-divider': this.props.divider !== false ? 'active' : undefined,
      ...this.aria
    }
  }

  /**
   * Computed dynamic classes for the root element.
   *
   * Вычисляемые динамические классы корневого элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('link')]: this.isLink()
    }
  }

  /**
   * Data passed to component slots.
   *
   * Данные, передаваемые в слоты компонента.
   * @returns slot data object / объект данных слота
   */
  get slotData(): CartItemSlotData {
    const event = this.i('event')

    return {
      value: this.props.value,
      label: this.props.label,
      description: this.props.description,
      meta: this.props.meta,
      status: this.getStatusText(),
      price: this.props.price,
      priceOld: this.props.priceOld,
      currency: this.props.currency,
      quantity: this.props.quantity,
      selected: Boolean(this.props.selected),
      favorite: Boolean(this.props.favorite),
      unavailable: Boolean(this.props.unavailable),
      readonly: this.i('enabled').isReadonly,
      disabled: this.i('enabled').isDisabled,
      compact: Boolean(this.props.compact),
      remove: event.onRemove,
      toggleFavorite: event.onFavorite,
      toggleSelected: event.toggleSelected
    }
  }

  /**
   * Whether the favorite toggle button should be shown.
   *
   * Должна ли отображаться кнопка избранного.
   * @returns true if favorite button is enabled / true, если кнопка избранного включена
   */
  isFavoriteShown(): boolean {
    return Boolean(this.props.favoriteShow)
  }

  /**
   * Whether any leading content (checkbox, media, or custom slot) is present.
   *
   * Присутствует ли содержимое левой области (чекбокс, миниатюра или слот).
   * @returns true if leading area should render / true, если нужно отрендерить левую область
   */
  isLeading(): boolean {
    return Boolean(
      this.slots?.leading
      || this.isSelectable()
      || this.isMedia()
    )
  }

  /**
   * Whether the title and thumbnail act as links.
   *
   * Являются ли название и миниатюра ссылками.
   * @returns true when href or to is set / true, если задан href или to
   */
  isLink(): boolean {
    return isFilled(this.props.href) || isFilled(this.props.to)
  }

  /**
   * Whether the thumbnail media area should render.
   *
   * Нужно ли рендерить область миниатюры.
   * @returns true if image prop or media slot is present / true, если задано фото или слот media
   */
  isMedia(): boolean {
    return Boolean(this.slots?.media) || ImageInclude.is(this.props)
  }

  /**
   * Whether the embedded interactive Quantity stepper should be displayed.
   *
   * Должен ли отображаться интерактивный счётчик Quantity.
   * @returns true when quantity is interactive / true, если счётчик интерактивен
   */
  isQuantityInteractive(): boolean {
    return isFilledOrNumber(this.props.quantity)
      && !this.i('enabled').isReadonly
      && !this.props.unavailable
  }

  /**
   * Whether a static read-only quantity summary should be displayed.
   *
   * Должно ли отображаться статичное значение количества в режиме readonly.
   * @returns true when static summary should render / true, если нужно статичное количество
   */
  isQuantityStatic(): boolean {
    return isFilledOrNumber(this.props.quantity)
      && this.i('enabled').isReadonly
      && !this.props.unavailable
  }

  /**
   * Whether the remove action button should be shown.
   *
   * Должна ли отображаться кнопка удаления.
   * @returns true if removable and not readonly / true, если удаление разрешено и не readonly
   */
  isRemovable(): boolean {
    return this.props.removable !== false
      && !this.i('enabled').isReadonly
  }

  /**
   * Whether the selection checkbox should be shown.
   *
   * Должен ли отображаться чекбокс выбора.
   * @returns true when selectable is enabled / true, если выбор включён
   */
  isSelectable(): boolean {
    return Boolean(this.props.selectable)
  }

  /**
   * Whether any trailing content (price, quantity, actions, or custom slot) is present.
   *
   * Присутствует ли содержимое правой области (цена, количество, действия или слот).
   * @returns true if trailing area should render / true, если нужно отрендерить правую область
   */
  isTrailing(): boolean {
    return Boolean(
      this.slots?.price
      || PriceInclude.is(this.props)
      || this.slots?.quantity
      || this.isQuantityInteractive()
      || this.isQuantityStatic()
      || this.slots?.actions
      || this.isFavoriteShown()
      || this.isRemovable()
      || this.slots?.trailing
    )
  }

  /**
   * Bindings for the favorite toggle button.
   *
   * Привязки для кнопки избранного.
   * @returns button bindings / привязки кнопки
   */
  getButtonFavoriteBinds(): ConstrBind {
    const isActive = Boolean(this.props.favorite)
    const icon = isActive
      ? this.props.iconFavoriteActive
      : this.props.iconFavorite

    return {
      ...(isFilled(icon) ? { icon } : {}),
      'ariaLabel': this.i('text').favorite,
      'aria-pressed': isActive ? 'true' : 'false',
      'selected': isActive,
      'disabled': this.i('enabled').isDisabled,
      'isSkeleton': this.props.isSkeleton,
      'onClick': this.i('event').onFavorite
    }
  }

  /**
   * Bindings for the remove action button.
   *
   * Привязки для кнопки удаления.
   * @returns button bindings / привязки кнопки
   */
  getButtonRemoveBinds(): ConstrBind {
    return {
      ...(isFilled(this.props.iconDelete) ? { icon: this.props.iconDelete } : {}),
      ariaLabel: this.i('text').delete,
      disabled: this.i('enabled').isDisabled,
      isSkeleton: this.props.isSkeleton,
      onClick: this.i('event').onRemove
    }
  }

  /**
   * Bindings for the embedded Cell layout component.
   *
   * Привязки для встроенного компонента строки Cell.
   * @returns cell bindings / привязки Cell
   */
  getCellBinds(): ConstrBind {
    return mergeProps(
      {
        divider: this.props.divider !== false,
        iconTop: true,
        selected: Boolean(this.props.selected),
        disabled: this.i('enabled').isDisabled,
        readonly: this.i('enabled').isReadonly,
        isSkeleton: this.props.isSkeleton
      },
      this.props.cellAttrs ?? {}
    )
  }

  /**
   * Bindings for the selection Checkbox inside Cell's leading slot.
   *
   * Привязки для чекбокса выбора внутри левого слота Cell.
   * @returns checkbox bindings / привязки чекбокса
   */
  getCheckboxBinds(): ConstrBind {
    const label = isFilledOrNumber(this.props.label)
      ? `${this.i('text').selectItem}: ${String(this.props.label)}`
      : this.i('text').selectItem

    return mergeProps(
      {
        'modelValue': Boolean(this.props.selected),
        'block': false,
        'disabled': this.i('enabled').isDisabled || Boolean(this.props.unavailable),
        'readonly': this.i('enabled').isReadonly,
        'isSkeleton': this.props.isSkeleton,
        'inputAttrs': {
          'aria-label': label
        },
        'onUpdate:modelValue': this.i('event').onSelect
      },
      this.props.checkboxAttrs ?? {}
    )
  }

  /**
   * Bindings for the embedded Quantity component.
   *
   * Привязки для встроенного компонента Quantity.
   * @returns quantity bindings / привязки Quantity
   */
  getQuantityBinds(): ConstrBind {
    const event = this.i('event')

    return mergeProps(
      {
        'ref': event.quantityElement,
        'modelValue': this.props.quantity,
        'alwaysOpen': true,
        'removable': this.props.removable !== false,
        'disabled': this.i('enabled').isDisabled || Boolean(this.props.unavailable),
        'readonly': this.i('enabled').isReadonly,
        'language': this.props.language,
        'isSkeleton': this.props.isSkeleton,
        'onUpdate:modelValue': event.onQuantityUpdate,
        'onChange': event.onQuantityChange,
        'onRemove': event.onQuantityRemove
      },
      this.props.quantityAttrs ?? {}
    )
  }

  /**
   * Formats the read-only quantity summary string (e.g. "× 2 pcs").
   *
   * Форматирует строку статичного количества для режима readonly (например «× 2 шт»).
   * @returns formatted quantity summary / отформатированное количество
   */
  getQuantityStaticText(): string {
    const parsed = toNumberOrUndefined(this.props.quantity)
    const formatted = parsed !== undefined
      ? GeoIntl.getInstance(this.props.language).number(parsed)
      : String(this.props.quantity ?? '')
    const suffix = isFilled(this.props.unit) ? ` ${this.props.unit}` : ''

    return `× ${formatted}${suffix}`
  }

  /**
   * Returns the resolved status text (explicit status prop or default unavailable text).
   *
   * Возвращает итоговый текст статуса (явный проп status или текст недоступности по умолчанию).
   * @returns status text or undefined / текст статуса или undefined
   */
  getStatusText(): string | undefined {
    if (isFilled(this.props.status)) {
      return this.props.status
    }

    if (this.props.unavailable) {
      return this.i('text').unavailable
    }

    return undefined
  }

  /**
   * Extra attributes passed to the embedded Image component.
   *
   * Дополнительные атрибуты, передаваемые во встроенный компонент Image.
   * @returns image extra attributes / дополнительные атрибуты изображения
   */
  protected getImageExtra(): ConstrBind {
    return {
      alt: isFilledOrNumber(this.props.label) ? String(this.props.label) : '',
      size: 'cover'
    }
  }

  /**
   * Extra attributes passed to the embedded Price component.
   *
   * Дополнительные атрибуты, передаваемые во встроенный компонент Price.
   * @returns price extra attributes / дополнительные атрибуты цены
   */
  protected getPriceExtra(): ConstrBind {
    return {
      ...(this.props.language ? { language: this.props.language } : {}),
      ...(this.props.isSkeleton ? { isSkeleton: true } : {})
    }
  }
}
