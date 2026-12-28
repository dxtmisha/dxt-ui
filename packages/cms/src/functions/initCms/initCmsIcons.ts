import { CmsIcon } from '../../classes/CmsIcon'

import type { CmsIconList } from '../../types/cmsIconTypes'

/**
 * Initializes CMS logical icon mappings in `CmsIcon` with optional custom overrides.
 *
 * Инициализирует карту логических иконок CMS в `CmsIcon` с необязательными пользовательскими переопределениями.
 * @param icons Optional logical icon overrides / Необязательные переопределения логических иконок
 */
export function initCmsIcons(icons?: Readonly<CmsIconList>): void {
  if (icons) {
    CmsIcon.setList(icons)
  }
}
