import type { BulletItemPropsBasic, BulletItemPropsInclude } from '../BulletItem'
import type { SkeletonPropsInclude } from '../Skeleton'

/** Token properties generated from properties.json / Токен-свойства, сгенерированные из properties.json */
type BulletPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/** Base properties for Bullet component / Базовые свойства для компонента Bullet */
export type BulletPropsBasic<
  BulletItem extends BulletItemPropsBasic = BulletItemPropsBasic
> = BulletItemPropsInclude<BulletItem>
  & SkeletonPropsInclude
  & {
    /** Raw HTML list markup (`<li>...</li>`) rendered with injected BulletItem classes / HTML-разметка списка (`<li>...</li>`) с внедрением классов BulletItem */
    html?: string
    /** Enables XSS sanitization for raw `html` markup (disabled by default) / Включает XSS-санитизацию для сырой HTML-разметки (по умолчанию выключено) */
    sanitizeHtml?: boolean
  }

/**
 * Type describing incoming properties /
 * Тип, описывающий входящие свойства
 */
export type BulletProps = BulletPropsBasic & BulletPropsToken

/**
 * Default value for property /
 * Значение по умолчанию для свойства
 */
export const defaultsBullet: BulletProps = {
  sanitizeHtml: false,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
