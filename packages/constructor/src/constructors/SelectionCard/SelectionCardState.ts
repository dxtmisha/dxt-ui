import { type ConstrEmit, isArray } from '@dxtmisha/functional'

import type { EnabledInclude } from '../../classes/EnabledInclude'
import type { ModelValueInclude } from '../../classes/ModelValueInclude'

import type { SelectionCardEventData, SelectionCardValue } from './basicTypes'
import type { SelectionCardProps } from './props'
import type { SelectionCardEmits } from './types'

/**
 * Manages standalone boolean, single radio group, and multi-select checkbox group state for SelectionCard.
 *
 * Управляет независимым булевым выбором, радио-группой и чекбокс-группой для SelectionCard.
 */
export class SelectionCardState {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param enabled enabled state getter / геттер состояния активности
   * @param model standalone boolean model getter / геттер булевой модели
   * @param modelSelected group selection model getter / геттер групповой модели
   * @param emits event emitter / функция отправки событий
   */
  constructor(
    protected readonly props: Readonly<SelectionCardProps>,
    protected readonly enabled: () => EnabledInclude,
    protected readonly model: () => ModelValueInclude<boolean>,
    protected readonly modelSelected: () => ModelValueInclude<SelectionCardValue>,
    protected readonly emits?: ConstrEmit<SelectionCardEmits>
  ) {
  }

  /**
   * Whether the card operates in group mode (via `valueVariant`).
   *
   * Работает ли карточка в режиме группы (через `valueVariant`).
   * @returns true in group mode / true в режиме группы
   */
  isGroup(): boolean {
    return this.props.valueVariant !== undefined
  }

  /**
   * Whether multi-select checkbox semantics are active.
   *
   * Включён ли режим множественного выбора (checkbox).
   * @returns true when multiple / true при multiple
   */
  isMultiple(): boolean {
    return Boolean(this.props.multiple) || !this.isGroup()
  }

  /**
   * Whether the card is currently selected.
   *
   * Выбрана ли карточка в данный момент.
   * @returns true if selected / true, если выбрана
   */
  isSelected(): boolean {
    const variant = this.props.valueVariant

    if (this.isGroup() && variant !== undefined) {
      const selected = this.getSelectedValue()

      if (this.props.multiple) {
        return isArray<string | number>(selected) && selected.includes(variant)
      }

      return selected === variant
    }

    return Boolean(this.model().get() ?? this.props.modelValue ?? this.props.value)
  }

  /**
   * Returns the current group selection value.
   *
   * Возвращает текущее значение группового выбора.
   * @returns group value / групповое значение
   */
  getSelectedValue(): SelectionCardValue {
    return this.modelSelected().get() ?? this.props.modelSelected ?? this.props.selected
  }

  /**
   * Toggles or selects the card depending on mode.
   *
   * Переключает или выбирает карточку в зависимости от режима.
   * @returns resulting selected state / итоговое состояние выбора
   */
  toggle(): boolean {
    const current = this.isSelected()

    if (!this.enabled().isEnabled) {
      return current
    }

    const variant = this.props.valueVariant

    if (this.isGroup() && variant !== undefined) {
      if (this.props.multiple) {
        const currentSelected = this.getSelectedValue()
        const list = isArray<string | number>(currentSelected) ? currentSelected : []
        const hasVariant = list.includes(variant)
        const nextList = hasVariant
          ? list.filter(item => item !== variant)
          : [...list, variant]
        const nextSelected = !hasVariant

        this.modelSelected().set(nextList)
        this.emitChange(nextSelected, nextList)
        return nextSelected
      }

      if (current) {
        return true
      }

      this.modelSelected().set(variant)
      this.emitChange(true, variant)
      return true
    }

    const next = !current
    this.model().set(next)
    this.emitChange(next, next)
    return next
  }

  /**
   * Emits the normalized `change` event.
   *
   * Отправляет нормализованное событие `change`.
   * @param selected new selected flag / новый флаг выбора
   * @param value resulting value / итоговое значение
   */
  protected emitChange(selected: boolean, value: SelectionCardValue | boolean): void {
    const data: SelectionCardEventData = {
      selected,
      value,
      valueVariant: this.props.valueVariant
    }

    this.emits?.('change', selected, data)
  }
}
