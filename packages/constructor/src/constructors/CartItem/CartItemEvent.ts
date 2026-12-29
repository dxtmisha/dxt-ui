import { ref } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import type { EnabledInclude } from '../../classes/EnabledInclude'
import type { QuantityEventData, QuantityExpose } from '../Quantity'

import type { CartItemProps } from './props'
import type { CartItemEmits } from './types'

/**
 * Handles selection, favorite, quantity, and removal interactions for CartItem.
 *
 * Обрабатывает выбор, избранное, изменение количества и удаление позиции для CartItem.
 */
export class CartItemEvent {
  /** Exposed instance reference of the embedded Quantity component / Ссылка на экземпляр встроенного компонента Quantity */
  readonly quantityElement = ref<QuantityExpose | undefined>(undefined)

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param enabled enabled state getter / геттер состояния активности
   * @param emits component event emitter / функция отправки событий
   */
  constructor(
    protected readonly props: Readonly<CartItemProps>,
    protected readonly enabled: () => EnabledInclude,
    protected readonly emits?: ConstrEmit<CartItemEmits>
  ) {
  }

  /**
   * Moves focus to the embedded Quantity component when mounted.
   *
   * Переводит фокус на встроенный компонент Quantity, если он смонтирован.
   */
  focusQuantity(): void {
    this.quantityElement.value?.focus()
  }

  /**
   * Handles favorite button clicks and emits updated favorite state.
   *
   * Обрабатывает клик по кнопке избранного и испускает обновлённое состояние.
   */
  readonly onFavorite = (): void => {
    if (this.props.disabled) {
      return
    }

    const next = !this.props.favorite

    this.emits?.('update:favorite', next)
    this.emits?.('favorite', next)
  }

  /**
   * Forwards committed quantity change events from the embedded Quantity component.
   *
   * Пробрасывает события изменения количества от встроенного компонента Quantity.
   * @param value updated quantity / новое количество
   * @param data event payload / данные события
   */
  readonly onQuantityChange = (value: number, data: QuantityEventData): void => {
    this.emits?.('quantityChange', value, data)
  }

  /**
   * Forwards removal emitted when Quantity drops to zero.
   *
   * Пробрасывает удаление при сбросе встроенного Quantity в ноль.
   */
  readonly onQuantityRemove = (): void => {
    this.onRemove()
  }

  /**
   * Forwards v-model updates from the embedded Quantity component.
   *
   * Пробрасывает обновления v-model от встроенного компонента Quantity.
   * @param value updated quantity / новое количество
   */
  readonly onQuantityUpdate = (value: number): void => {
    this.emits?.('update:quantity', value)
  }

  /**
   * Handles remove button clicks when removal is allowed.
   *
   * Обрабатывает клик по кнопке удаления при разрешённом удалении.
   */
  readonly onRemove = (): void => {
    if (
      this.props.disabled
      || this.props.readonly
      || this.props.removable === false
    ) {
      return
    }

    this.emits?.('remove')
  }

  /**
   * Handles checkbox selection changes.
   *
   * Обрабатывает изменение состояния чекбокса выбора.
   * @param value next selected state / новое состояние выбора
   */
  readonly onSelect = (value: boolean): void => {
    if (
      !this.enabled().isEnabled
      || this.props.unavailable
    ) {
      return
    }

    this.emits?.('update:selected', value)
    this.emits?.('select', value)
  }

  /**
   * Programmatically toggles the selected state.
   *
   * Программно переключает состояние выбора.
   */
  readonly toggleSelected = (): void => {
    this.onSelect(!this.props.selected)
  }
}
