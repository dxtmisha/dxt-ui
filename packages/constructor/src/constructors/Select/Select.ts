import { ref, type Ref } from 'vue'
import { type ConstrBind, type ConstrEmit, type ConstrItems, type DesignComp, type DesignName, isFunction } from '@dxtmisha/functional'

import { FieldInclude, type FieldPropsBasic } from '../Field'
import type { MenuProps } from '../Menu'

import { SelectAbstract, type SelectAbstractConstructors } from './SelectAbstract'
import { SelectInput } from './SelectInput'

import type { EventClickValue } from '../../types/eventClickTypes'
import type { SelectProps, SelectPropsBasic } from './props'
import type { SelectComponents, SelectEmits, SelectSlots } from './types'

/**
 * Select dependency constructors type.
 *
 * Тип конструкторов зависимостей Select.
 */
export type SelectConstructors = SelectAbstractConstructors & {
  /** Field include constructor / Конструктор включения поля */
  field: typeof FieldInclude
  /** Select input helper constructor / Конструктор помощника ввода выбора */
  input: typeof SelectInput
}

/**
 * Select orchestrator class for managing dropdown select components.
 * Coordinates field framing, native input handling, dropdown menu behavior, events, and validation.
 *
 * Класс-оркестратор Select для управления компонентами выпадающего списка.
 * Координирует каркас поля, обработку нативного ввода, поведение выпадающего меню, события и валидацию.
 */
export class Select<
  P extends SelectPropsBasic = SelectProps,
  CONSTRUCTORS extends SelectConstructors & Record<string, new (...parameters: never[]) => unknown> = SelectConstructors
> extends SelectAbstract<
    HTMLElement,
    SelectComponents,
    SelectEmits,
    SelectSlots,
    P,
    CONSTRUCTORS
  > {
  /** Active filter query typed in editValue mode / Активный поисковый запрос, введённый в режиме editValue */
  protected readonly searchQuery = ref<string | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CONSTRUCTORS>

  /**
   * Constructor for the Select component.
   *
   * Конструктор для компонента Select.
   * @param props input properties / входные свойства
   * @param element reference to input HTML element / ссылка на HTML-элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with sub-components / объект для работы с субкомпонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits event emitter function / функция отправки событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<P>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComp<SelectComponents, P>,
    slots?: SelectSlots,
    emits?: ConstrEmit<SelectEmits>,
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
    this.initializeField()
  }

  /**
   * Handles user input on the combobox input to filter options in editValue mode and open the dropdown menu.
   *
   * Обрабатывает пользовательский ввод в поле combobox для фильтрации опций в режиме editValue и открытия выпадающего меню.
   * @param event input event / событие ввода
   */
  readonly onInputValue = (event?: Event): void => {
    if (this.i('event').isEnabled()) {
      if (this.i('input').isEdit() && this.props.filterMode) {
        this.searchQuery.value = (event?.target as HTMLInputElement | null)?.value
      }

      this.i('menu').getElement()?.toOpen()
    }
  }

  /**
   * Builds extra properties passed to the Field sub-component.
   *
   * Формирует дополнительные свойства, передаваемые в субкомпонент Field.
   * @returns extra field properties / дополнительные свойства поля
   */
  protected getFieldExtra(): Partial<ConstrBind<FieldPropsBasic>> {
    return {
      iconTrailing: this.iconTrailing,
      maxlength: this.props.max,
      cancel: this.props.cancel ?? (this.props.multiple ? 'auto' : 'none'),
      spaceValue: this.getSpaceValue()
    }
  }

  /**
   * Extends shared menu properties with live combobox filter highlighting and query reset after option selection.
   *
   * Дополняет общие свойства меню подсветкой/фильтрацией ввода combobox и сбросом запроса после выбора опции.
   * @returns extra menu properties / дополнительные свойства меню
   */
  protected override getMenuExtra(): Partial<ConstrBind<MenuProps>> {
    const extra = super.getMenuExtra()
    const isEditFilter = this.i('input').isEdit() && Boolean(this.props.filterMode)

    return {
      ...extra,
      ...(isEditFilter && this.searchQuery.value !== undefined
        ? { highlight: this.searchQuery.value }
        : {}),
      onClick: (event: MouseEvent, options?: EventClickValue) => {
        this.searchQuery.value = undefined
        this.i('event').onSelect(event, options)
      }
    }
  }

  /**
   * Builds the Select dependency map including shared field and menu items.
   *
   * Собирает карту зависимостей Select, включая общие элементы поля и меню.
   * @returns select dependency map / карта зависимостей Select
   */
  protected getSelectItems(): {
    [K in keyof SelectConstructors]: {
      [Property in keyof ConstrItems<SelectConstructors>[K]]: ConstrItems<SelectConstructors>[K][Property]
    }
  } {
    return {
      ...this.getSharedItems(this.emits),
      field: {
        item: FieldInclude,
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => this.getFieldExtra(),
          undefined,
          () => this.i('value'),
          () => this.i('event'),
          undefined,
          undefined,
          () => this.i('menu').getElement()?.toggle(),
          () => this.i('menu').getElement()?.next(),
          () => this.i('menu').getElement()?.previous()
        ]
      },
      input: {
        item: SelectInput,
        parameters: () => [
          this.props,
          () => this.i('attributes'),
          () => this.i('event')
        ]
      }
    }
  }

  /**
   * Resolves the selected option display label for the Field scoreboard spacer when single-select mode is active.
   *
   * Возвращает отображаемую метку выбранной опции для распорки scoreboard поля в режиме одиночного выбора.
   * @returns display label string or undefined / строка отображаемой метки или undefined
   */
  protected getSpaceValue(): string | undefined {
    if (this.props.multiple) {
      return undefined
    }

    const menuElement = this.i('menu').getElement()
    const selectedName = menuElement && isFunction(menuElement.getSelectedNames)
      ? menuElement.getSelectedNames()?.[0]
      : undefined

    return selectedName !== undefined ? String(selectedName) : undefined
  }

  /**
   * Creates the complete dependency configuration map for the orchestrator.
   *
   * Создаёт полную карту конфигурации зависимостей для оркестратора.
   * @returns complete dependency map / полная карта зависимостей
   */
  protected createConstructorItems(): ConstrItems<CONSTRUCTORS> {
    return this.getSelectItems() as unknown as ConstrItems<CONSTRUCTORS>
  }
}
