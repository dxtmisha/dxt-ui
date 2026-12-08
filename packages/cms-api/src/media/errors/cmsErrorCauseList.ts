import type { ErrorCenterCauseList } from '@dxtmisha/functional-basic'
import { cmsAuthErrorCauseList } from './cmsAuthErrorCauseList'
import { cmsCreatedOriginErrorCauseList } from './cmsCreatedOriginErrorCauseList'
import { cmsDbErrorCauseList } from './cmsDbErrorCauseList'
import { cmsFileErrorCauseList } from './cmsFileErrorCauseList'
import { cmsPasswordErrorCauseList } from './cmsPasswordErrorCauseList'
import { cmsPermissionErrorCauseList } from './cmsPermissionErrorCauseList'
import { cmsRoleErrorCauseList } from './cmsRoleErrorCauseList'
import { cmsStorageErrorCauseList } from './cmsStorageErrorCauseList'
import { cmsUserErrorCauseList } from './cmsUserErrorCauseList'
import { cmsVerificationErrorCauseList } from './cmsVerificationErrorCauseList'

/**
 * Master list of default error cause definitions for CMS API operations.
 *
 * Главный список стандартных описаний причин ошибок для операций CMS API.
 */
export const cmsErrorCauseList: ErrorCenterCauseList = [
  ...cmsAuthErrorCauseList,
  ...cmsCreatedOriginErrorCauseList,
  ...cmsDbErrorCauseList,
  ...cmsFileErrorCauseList,
  ...cmsPasswordErrorCauseList,
  ...cmsPermissionErrorCauseList,
  ...cmsRoleErrorCauseList,
  ...cmsStorageErrorCauseList,
  ...cmsUserErrorCauseList,
  ...cmsVerificationErrorCauseList
]
