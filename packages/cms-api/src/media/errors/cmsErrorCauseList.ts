import type { ErrorCenterCauseList } from '@dxtmisha/functional-basic'
import { cmsAuthErrorCauseList } from './cmsAuthErrorCauseList'
import { cmsCreatedOriginErrorCauseList } from './cmsCreatedOriginErrorCauseList'
import { cmsDbErrorCauseList } from './cmsDbErrorCauseList'
import { cmsEmailErrorCauseList } from './cmsEmailErrorCauseList'
import { cmsFileErrorCauseList } from './cmsFileErrorCauseList'
import { cmsPasswordErrorCauseList } from './cmsPasswordErrorCauseList'
import { cmsPermissionErrorCauseList } from './cmsPermissionErrorCauseList'
import { cmsRoleErrorCauseList } from './cmsRoleErrorCauseList'
import { cmsSmsErrorCauseList } from './cmsSmsErrorCauseList'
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
  ...cmsEmailErrorCauseList,
  ...cmsFileErrorCauseList,
  ...cmsPasswordErrorCauseList,
  ...cmsPermissionErrorCauseList,
  ...cmsRoleErrorCauseList,
  ...cmsSmsErrorCauseList,
  ...cmsStorageErrorCauseList,
  ...cmsUserErrorCauseList,
  ...cmsVerificationErrorCauseList
]
