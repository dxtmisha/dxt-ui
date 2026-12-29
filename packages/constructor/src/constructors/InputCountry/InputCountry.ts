import { toRef } from 'vue'
import {
  type ConstrBind,
  type ConstrItems,
  GeoFlagRef,
  isFilled
} from '@dxtmisha/functional'

import type { FieldPropsBasic } from '../Field'
import type { MenuProps } from '../Menu'
import { MenuCountryList } from '../MenuCountry'
import { Select, type SelectConstructors } from '../Select'
import { InputCountryItem } from './InputCountryItem'

import type { InputCountryProps, InputCountryPropsBasic } from './props'

/**
 * InputCountry dependency constructors type.
 *
 * Тип конструкторов зависимостей InputCountry.
 */
export type InputCountryConstructors = SelectConstructors & {
  /** Flag reference constructor / Конструктор ссылки на флаги */
  flag: typeof GeoFlagRef
  /** Selected country item resolver constructor / Конструктор определения выбранного элемента страны */
  item: typeof InputCountryItem
  /** Country list builder constructor / Конструктор формирователя списка стран */
  list: typeof MenuCountryList
}

/**
 * InputCountry orchestrator class extending Select for country selection with flags and search.
 * Reuses MenuCountryList and GeoFlagRef to populate dropdown options and synchronize selected flag icons.
 *
 * Класс-оркестратор InputCountry, расширяющий Select для выбора стран с флагами и поиском.
 * Использует MenuCountryList и GeoFlagRef для формирования опций меню и синхронизации иконки выбранного флага.
 */
export class InputCountry<
  P extends InputCountryPropsBasic = InputCountryProps,
  CONSTRUCTORS extends InputCountryConstructors & Record<string, new (...parameters: never[]) => unknown> = InputCountryConstructors
> extends Select<P, CONSTRUCTORS> {
  /**
   * Extends field properties with the selected country flag icon in single-select mode.
   *
   * Дополняет свойства поля иконкой флага выбранной страны в режиме одиночного выбора.
   * @returns extra field properties / дополнительные свойства поля
   */
  protected override getFieldExtra(): Partial<ConstrBind<FieldPropsBasic>> {
    const icon = this.callInstance('item', item => item.icon)

    return {
      ...super.getFieldExtra(),
      ...(icon !== undefined ? { icon } : {})
    }
  }

  /**
   * Builds the InputCountry dependency map adding flag, item, and list constructors to Select.
   *
   * Собирает карту зависимостей InputCountry, добавляя конструкторы flag, item и list к Select.
   * @returns InputCountry dependency map / карта зависимостей InputCountry
   */
  protected getInputCountryItems(): {
    [K in keyof InputCountryConstructors]: {
      [Property in keyof ConstrItems<InputCountryConstructors>[K]]: ConstrItems<InputCountryConstructors>[K][Property]
    }
  } {
    return {
      ...this.getSelectItems(),
      flag: {
        item: GeoFlagRef,
        parameters: () => [toRef(this.props as Readonly<InputCountryPropsBasic>, 'language')]
      },
      item: {
        item: InputCountryItem,
        canCreate: () => !this.props.multiple,
        parameters: () => [
          this.props,
          () => this.i('list'),
          () => this.i('value')
        ]
      },
      list: {
        item: MenuCountryList,
        parameters: () => [
          this.props,
          () => this.i('flag')
        ]
      }
    }
  }

  /**
   * Extends menu properties with the generated country list and search defaults.
   *
   * Дополняет свойства меню сгенерированным списком стран и настройками поиска по умолчанию.
   * @returns extra menu properties / дополнительные свойства меню
   */
  protected override getMenuExtra(): Partial<ConstrBind<MenuProps>> {
    const extra = super.getMenuExtra()
    const list = this.i('list').items.value

    return {
      ...extra,
      windowAttrs: {
        ...extra.windowAttrs,
        hide: !isFilled(list) && !this.isSlot()
      },
      list,
      highlightLengthStart: this.props.highlightLengthStart ?? 1,
      showSearch: this.props.showSearch ?? true,
      filterMode: this.props.filterMode ?? false
    }
  }

  /**
   * Resolves the selected country display label for the Field scoreboard spacer,
   * falling back to the resolved item label during SSR before Menu mounts.
   *
   * Возвращает отображаемую метку выбранной страны для распорки scoreboard поля,
   * используя метку выбранного элемента при SSR до монтирования Menu.
   * @returns display label string or undefined / строка отображаемой метки или undefined
   */
  protected override getSpaceValue(): string | undefined {
    return super.getSpaceValue() ?? this.callInstance('item', item => item.label)
  }

  /**
   * Creates the complete dependency configuration map for the orchestrator.
   *
   * Создаёт полную карту конфигурации зависимостей для оркестратора.
   * @returns complete dependency map / полная карта зависимостей
   */
  protected override createConstructorItems(): ConstrItems<CONSTRUCTORS> {
    return this.getInputCountryItems() as unknown as ConstrItems<CONSTRUCTORS>
  }
}
