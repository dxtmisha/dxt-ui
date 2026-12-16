import type { Ref } from 'vue'
import type { ConstrEmit, ConstrItems, DesignComp, DesignName, ListSelectedList } from '@dxtmisha/functional'

import { FieldAttributesInclude } from '../../classes/Field/FieldAttributesInclude'
import { FieldChangeInclude } from '../../classes/Field/FieldChangeInclude'
import { FieldCodeInclude } from '../../classes/Field/FieldCodeInclude'
import { FieldElementInclude } from '../../classes/Field/FieldElementInclude'
import { FieldEventInclude } from '../../classes/Field/FieldEventInclude'
import { FieldFormInclude } from '../../classes/Field/FieldFormInclude'
import { FieldValidationInclude } from '../../classes/Field/FieldValidationInclude'
import { FieldValueInclude } from '../../classes/Field/FieldValueInclude'

import { type MenuComponentInclude, MenuInclude, type MenuSlotInclude } from '../Menu'
import { SelectAbstract, type SelectAbstractConstructors, type SelectAbstractProps } from '../Select/SelectAbstract'

import type { FieldBasicEmits } from '../../types/fieldTypes'

/**
 * Shares field dependencies and initialization between button and chip menus.
 *
 * Объединяет зависимости поля и инициализацию меню с кнопкой или чипом.
 */
export abstract class MenuTriggerAbstract<
  COMP extends MenuComponentInclude,
  SLOTS extends MenuSlotInclude,
  P extends SelectAbstractProps,
  CONSTRUCTORS extends SelectAbstractConstructors & Record<string, new (...parameters: never[]) => unknown>
> extends SelectAbstract<HTMLElement, COMP, FieldBasicEmits, SLOTS, P, CONSTRUCTORS> {
  /** Complete dependency map / Полная карта зависимостей */
  protected override readonly constructorItems: ConstrItems<CONSTRUCTORS>

  /**
   * Initializes all required sub-controllers and includes for menu triggers.
   *
   * Инициализирует все необходимые суб-контроллеры и включения для элементов управления меню.
   * @param props input properties / входные свойства
   * @param element reference to the hidden input or root HTML element / ссылка на скрытый input или корневой HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components sub-components configuration object / объект конфигурации субкомпонентов
   * @param slots slot rendering functions / функции рендеринга слотов
   * @param emits event emission function / функция отправки событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<P>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComp<COMP, P>,
    slots?: SLOTS,
    emits?: ConstrEmit<FieldBasicEmits>,
    constructors?: Partial<CONSTRUCTORS>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )

    this.constructorItems = this.createConstructorItems()
    this.i('event')
    this.i('validation')
    this.callInstance('form', item => item)
  }

  /**
   * Builds the field and menu dependencies.
   *
   * Собирает зависимости поля и меню.
   * @returns shared dependency map / общая карта зависимостей
   */
  protected getSharedItems(): {
    [K in keyof SelectAbstractConstructors]: {
      [Property in keyof ConstrItems<SelectAbstractConstructors>[K]]: ConstrItems<SelectAbstractConstructors>[K][Property]
    }
  } {
    return {
      attributes: {
        item: FieldAttributesInclude,
        parameters: () => [this.props]
      },
      change: {
        item: FieldChangeInclude,
        parameters: () => [this.props]
      },
      code: {
        item: FieldCodeInclude,
        parameters: () => [this.props]
      },
      elementItem: {
        item: FieldElementInclude,
        parameters: () => [
          this.props,
          this.element
        ]
      },
      event: {
        item: FieldEventInclude,
        parameters: () => [
          this.props,
          () => this.i('change'),
          () => this.i('value'),
          () => this.i('validation'),
          this.emits,
          () => this.callInstance('form', item => item)
        ]
      },
      form: {
        item: FieldFormInclude,
        canCreate: () => FieldFormInclude.is(this.props),
        parameters: () => [
          this.props,
          () => this.i('value'),
          () => this.i('validation')
        ]
      },
      menu: {
        item: MenuInclude,
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => this.getMenuExtra()
        ]
      },
      validation: {
        item: FieldValidationInclude,
        parameters: () => [
          this.props,
          () => this.i('attributes'),
          () => this.i('value'),
          () => this.i('change'),
          () => this.i('code'),
          undefined,
          this.isMounted
        ]
      },
      value: {
        item: FieldValueInclude<ListSelectedList>,
        parameters: () => [
          this.props,
          () => this.i('elementItem'),
          undefined,
          true,
          false,
          true
        ]
      }
    }
  }

  /**
   * Adds the trigger to the shared dependencies before field initialization.
   *
   * Добавляет элемент управления к общим зависимостям до инициализации поля.
   * @returns complete dependency map / полная карта зависимостей
   */
  protected abstract createConstructorItems(): ConstrItems<CONSTRUCTORS>
}
