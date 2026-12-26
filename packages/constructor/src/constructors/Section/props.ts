import type { BlockPropsBasic } from '../Block'
import type { HeaderPropsBasic } from '../Header'
import type { IconPropsBasic } from '../Icon'

/** Token-generated properties for Section / Свойства из дизайн-токенов для Section */
type SectionPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic props interface for Section component.
 *
 * Базовый интерфейс свойств для компонента Section.
 */
export type SectionPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Header extends HeaderPropsBasic = HeaderPropsBasic
> = BlockPropsBasic<Icon, Header>

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SectionProps = SectionPropsBasic & SectionPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSection: SectionProps = {
  area: 'section',
  tag: 'section',
  tagHeader: 'h2',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
