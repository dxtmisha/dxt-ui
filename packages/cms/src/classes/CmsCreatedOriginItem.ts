import { CmsCodeItemAbstract } from './CmsCodeItemAbstract'
import type { CmsCreatedOrigin } from '../types/cmsCreatedOriginTypes'

/**
 * Frontend item wrapper for working with a single CMS created origin (`createdOriginData`) record.
 *
 * Клиентский класс-обёртка для работы с одной записью источника создания CMS (`createdOriginData`).
 */
export class CmsCreatedOriginItem extends CmsCodeItemAbstract<CmsCreatedOrigin> {
  /**
   * Checks whether the created origin represents the built-in system origin.
   *
   * Проверяет, относится ли источник создания к системному источнику.
   * @returns True if `code === 'system'` / True, если `code === 'system'`
   */
  override isSystem(): boolean {
    return this.isCode('system')
  }
}
