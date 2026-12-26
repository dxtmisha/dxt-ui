import { isFilled, type ConstrItems } from '@dxtmisha/functional'

import { ButtonInclude } from '../Button'
import { MenuTriggerAbstract } from './MenuTriggerAbstract'

import type { SelectAbstractConstructors } from '../Select/SelectAbstract'
import type { MenuButtonProps } from './props'
import type { MenuButtonComponents, MenuButtonSlots } from './types'

/**
 * MenuButton dependency constructors type.
 *
 * Тип конструкторов зависимостей MenuButton.
 */
export type MenuButtonConstructors = SelectAbstractConstructors & {
  /** Trigger button include constructor / Конструктор включения кнопки-триггера */
  button: typeof ButtonInclude
}

/**
 * Orchestrator class for creating and managing a MenuButton component.
 * Coordinates selection state, validation, form registration, trigger button bindings, and dropdown menu behavior.
 *
 * Класс-оркестратор для создания и управления компонентом MenuButton.
 * Координирует состояние выбора, валидацию, регистрацию в форме, привязки кнопки-триггера и поведение выпадающего меню.
 */
export class MenuButton extends MenuTriggerAbstract<
  MenuButtonComponents,
  MenuButtonSlots,
  MenuButtonProps,
  MenuButtonConstructors
> {
  /**
   * Registers the menu trigger alongside the shared field dependencies.
   *
   * Регистрирует элемент управления меню вместе с общими зависимостями поля.
   * @returns complete dependency map / полная карта зависимостей
   */
  protected override createConstructorItems(): ConstrItems<MenuButtonConstructors> {
    return {
      ...this.getSharedItems(this.emits),
      button: {
        item: ButtonInclude,
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => ({
            icon: isFilled(this.props.icon) ? this.props.icon : undefined,
            disabled: this.props.disabled,
            readonly: this.props.readonly,
            iconTrailing: this.iconTrailing
          })
        ]
      }
    }
  }
}
