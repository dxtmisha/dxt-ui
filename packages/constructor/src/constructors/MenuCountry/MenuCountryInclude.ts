// ai-none

import { mergeProps, type Ref } from 'vue'
import { type ConstrBind, getObjectNoUndefined } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import { MENU_EXPOSE_ITEMS } from '../Menu/basicTypes'

import type { MenuCountryExposeInclude, MenuCountryPropsInclude } from './basicTypes'
import type { MenuCountryExpose, MenuCountrySlots } from './types'
import type { MenuCountryProps } from './props'

/**
 * MenuCountryInclude class provides functionality for conditionally rendering MenuCountry components
 * within other components. It manages the logic for determining when to display MenuCountry
 * and configures the appropriate properties.
 *
 * Класс MenuCountryInclude предоставляет функциональность для условного рендеринга компонентов
 * выбора страны MenuCountry внутри других компонентов. Он управляет логикой определения необходимости
 * отображения MenuCountry и настраивает соответствующие свойства.
 */
export class MenuCountryInclude extends ComponentIncludeAbstract<
  MenuCountryPropsInclude,
  MenuCountryProps,
  MenuCountryExposeInclude,
  MenuCountrySlots
> {
  /** List of methods to expose from the sub-component / Список методов для экспорта из субкомпонента */
  protected override readonly exposeItems = MENU_EXPOSE_ITEMS

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'menuCountry'
  /** Property name containing raw attributes to pass / Имя свойства, содержащего сырые атрибуты для передачи */
  protected override readonly propsAttrsName = 'menuCountryAttrs'

  /**
   * Builds and resolves all HTML attributes and classes for binding.
   *
   * Создает и разрешает все HTML-атрибуты и классы для привязки.
   * @returns resolved bindings / разрешенные привязки
   */
  protected override toBinds(): Partial<ConstrBind<MenuCountryProps>> {
    const props = this.getProps()
    const mappedProps: Partial<ConstrBind<MenuCountryProps>> = {
      ...(props.disabled !== undefined ? { disabled: props.disabled } : {}),
      ...(props.disableFocusReturn !== undefined ? { disableFocusReturn: props.disableFocusReturn } : {}),
      ...(props.countryList !== undefined && props.countryList.length > 0 ? { list: props.countryList } : {}),
      ...(props.highlightLengthStart !== undefined ? { highlightLengthStart: props.highlightLengthStart } : {}),
      ...(props.showSearch !== undefined ? { showSearch: props.showSearch } : {}),
      ...(props.filterMode !== undefined ? { filterMode: props.filterMode } : {})
    }

    const binds = mergeProps(
      getObjectNoUndefined(this.getPropsAttrs() ?? {}),
      mappedProps,
      getObjectNoUndefined(this.getExtra() ?? {}),
      { class: this.getClassName() }
    ) as Partial<ConstrBind<MenuCountryProps>>

    if (this.hasInitElement) {
      return {
        ref: this.element,
        ...binds
      }
    }

    return binds
  }

  /**
   * Collects and exposes defined proxy methods of the sub-component.
   *
   * Собирает и экспортирует определенные прокси-методы субкомпонента.
   * @returns exposed API object / объект экспортируемого API
   */
  protected override toExpose(): MenuCountryExposeInclude {
    return {
      ...super.toExpose(),
      getMenuCountryElement: () => this.element as Ref<ConstrBind<MenuCountryExpose> | undefined>
    }
  }
}
