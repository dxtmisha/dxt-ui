import type { ConstrItems } from '@dxtmisha/functional'

import { ChipInclude } from '../Chip'
import { MenuTriggerAbstract } from '../MenuButton/MenuTriggerAbstract'

import type { SelectAbstractConstructors } from '../Select/SelectAbstract'
import type { MenuChipProps } from './props'
import type { MenuChipComponents, MenuChipSlots } from './types'

/**
 * MenuChip dependency constructors type.
 *
 * Тип конструкторов зависимостей MenuChip.
 */
export type MenuChipConstructors = SelectAbstractConstructors & {
  /** Trigger chip include constructor / Конструктор включения чипа-триггера */
  chip: typeof ChipInclude
}

/**
 * Orchestrator class for creating and managing a MenuChip component.
 * Coordinates selection state, validation, form registration, trigger chip bindings, and dropdown menu behavior.
 *
 * Класс-оркестратор для создания и управления компонентом MenuChip.
 * Координирует состояние выбора, валидацию, регистрацию в форме, привязки чипа-триггера и поведение выпадающего меню.
 */
export class MenuChip extends MenuTriggerAbstract<
  MenuChipComponents,
  MenuChipSlots,
  MenuChipProps,
  MenuChipConstructors
> {
  /**
   * Registers the menu trigger alongside the shared field dependencies.
   *
   * Регистрирует элемент управления меню вместе с общими зависимостями поля.
   * @returns complete dependency map / полная карта зависимостей
   */
  protected override createConstructorItems(): ConstrItems<MenuChipConstructors> {
    return {
      ...this.getSharedItems(this.emits),
      chip: {
        item: ChipInclude,
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => ({
            icon: this.props.icon,
            disabled: this.props.disabled,
            readonly: this.props.readonly,
            iconTrailing: this.iconTrailing
          })
        ]
      }
    }
  }
}
