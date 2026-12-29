import type { Ref } from 'vue'
import type {
  ConstrEmit,
  DesignComp,
  DesignName
} from '@dxtmisha/functional'

import { InputCountry, type InputCountryConstructors } from '../InputCountry'
import { MenuLanguageList } from '../MenuLanguage'

import type { InputLanguageProps, InputLanguagePropsBasic } from './props'
import type { InputLanguageComponents, InputLanguageEmits, InputLanguageSlots } from './types'

/**
 * InputLanguage orchestrator class extending InputCountry for language selection with flags and search.
 * Overrides the list builder with MenuLanguageList to populate localized language items.
 *
 * Класс-оркестратор InputLanguage, расширяющий InputCountry для выбора языков с флагами и поиском.
 * Переопределяет формирователь списка на MenuLanguageList для генерации локализованного списка языков.
 */
export class InputLanguage<
  P extends InputLanguagePropsBasic = InputLanguageProps,
  CONSTRUCTORS extends InputCountryConstructors & Record<string, new (...parameters: never[]) => unknown> = InputCountryConstructors
> extends InputCountry<P, CONSTRUCTORS> {
  /**
   * Constructor for InputLanguage.
   *
   * Конструктор для InputLanguage.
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
    components?: DesignComp<InputLanguageComponents, P>,
    slots?: InputLanguageSlots,
    emits?: ConstrEmit<InputLanguageEmits>,
    constructors?: Partial<CONSTRUCTORS>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      {
        ...constructors,
        list: constructors?.list ?? MenuLanguageList
      } as Partial<CONSTRUCTORS>
    )
  }
}
