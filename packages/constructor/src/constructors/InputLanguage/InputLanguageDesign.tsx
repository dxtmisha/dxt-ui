import type { Ref } from 'vue'
import type {
  ConstrEmit,
  ConstrOptions,
  DesignComp,
  DesignName
} from '@dxtmisha/functional'

import { InputCountryDesign } from '../InputCountry'
import { InputLanguage } from './InputLanguage'

import type { InputLanguagePropsBasic } from './props'
import type {
  InputLanguageClasses,
  InputLanguageComponents,
  InputLanguageEmits,
  InputLanguageExpose,
  InputLanguageSlots
} from './types'

/**
 * Design constructor class for the InputLanguage component.
 * Inherits InputCountryDesign rendering, flag icon synchronization, and SelectValue wiring.
 *
 * Класс-конструктор дизайна для компонента InputLanguage.
 * Наследует рендеринг InputCountryDesign, синхронизацию иконки флага и привязку SelectValue.
 */
export class InputLanguageDesign<
  COMP extends InputLanguageComponents,
  EXPOSE extends InputLanguageExpose,
  CLASSES extends InputLanguageClasses,
  P extends InputLanguagePropsBasic
> extends InputCountryDesign<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /**
   * Constructor for InputLanguageDesign.
   *
   * Конструктор для InputLanguageDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, InputLanguageEmits, P>,
    ItemConstructor: new (
      props: Readonly<P>,
      element: Ref<HTMLElement | undefined>,
      naming: DesignName,
      components?: DesignComp<InputLanguageComponents, P>,
      slots?: InputLanguageSlots,
      emits?: ConstrEmit<InputLanguageEmits>
    ) => InputLanguage<P> = InputLanguage
  ) {
    super(
      name,
      props,
      options,
      ItemConstructor
    )
  }
}
