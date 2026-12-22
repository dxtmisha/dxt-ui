import type { CmsApiPathList } from '../types/cmsApiPathTypes'

/**
 * Default map of CMS API endpoint codes to relative paths /
 * Карта кодов конечных точек CMS API и их относительных путей по умолчанию
 */
export const cmsApiPathList: CmsApiPathList = {
  'auth:login': '/auth/login',
  'auth:logout': '/auth/logout',
  'auth:logoutAll': '/auth/logout-all',
  'auth:me': '/auth/me',
  'auth:passwordResetRequest': '/auth/password-reset/request',
  'auth:passwordResetVerify': '/auth/password-reset/verify',
  'auth:passwordResetConfirm': '/auth/password-reset/confirm'
}
