import {
  type ConstrComponent,
  type ConstrConstructors,
  type ConstrItem,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled
} from '@dxtmisha/functional'

/**
 * Resolves the shared locale formatter for components with an optional language override.
 *
 * Выбирает общий форматтер локали для компонентов с необязательным указанием языка.
 */
export abstract class FormattedIntlAbstract<
  Root extends Element,
  Components extends ConstrComponent,
  Emits extends ConstrItem,
  Slots extends ConstrItem,
  Props extends ConstrItem & { language?: string },
  Constructors extends ConstrConstructors<Constructors>
> extends DesignLogicAbstract<Root, Components, Emits, Slots, Props, Constructors> {
  /**
   * Returns the GeoIntl instance for the configured language or reactive global locale.
   *
   * Возвращает экземпляр GeoIntl для указанного языка или реактивной глобальной локали.
   * @returns GeoIntl formatter instance / экземпляр форматировщика GeoIntl
   */
  protected getIntl(): GeoIntl {
    return GeoIntl.getInstance(
      isFilled(this.props.language)
        ? this.props.language
        : GeoRef.getLocation().value
    )
  }
}
