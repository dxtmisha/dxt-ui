import { createCmsPlugin } from './functions/createCmsPlugin'

/**
 * Nitro runtime plugin entry point for CMS initialization, seeding, and optional CSRF protection.
 *
 * Точка входа runtime-плагина Nitro для инициализации CMS, сидинга и опциональной CSRF-защиты.
 */
export default /* #__PURE__ */ createCmsPlugin()
