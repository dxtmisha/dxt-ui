import { afterEach, describe, expect, expectTypeOf, it } from 'vitest'
import {
  ErrorCenter,
  type ErrorCenterCauseList,
  ErrorCenterInstance
} from '@dxtmisha/functional-basic'
import { CMS_PERMISSION_ERROR_GROUP } from '../../media/errors/cmsPermissionErrorCauseList'
import { CMS_ROLE_ERROR_GROUP } from '../../media/errors/cmsRoleErrorCauseList'
import { CMS_USER_ERROR_GROUP } from '../../media/errors/cmsUserErrorCauseList'
import { registerCmsErrorCauses } from '../registerCmsErrorCauses'

describe('registerCmsErrorCauses', () => {
  afterEach(() => {
    ErrorCenter.reset()
  })

  describe('Standard functional requirements (Registration, non-overwrite & defaults)', () => {
    it('registers default CMS causes into the provided ErrorCenterInstance without overwriting existing entries', () => {
      const errorCenter = new ErrorCenterInstance()
      errorCenter.add({
        group: CMS_USER_ERROR_GROUP,
        code: 'notFound',
        label: 'Custom Label',
        message: 'Custom Message'
      })

      const returnValue = registerCmsErrorCauses(errorCenter)
      expectTypeOf(returnValue).toEqualTypeOf<void>()
      expect(returnValue).toBeUndefined()

      expect(errorCenter.get('notFound', CMS_USER_ERROR_GROUP)).toEqual({
        group: CMS_USER_ERROR_GROUP,
        code: 'notFound',
        label: 'Custom Label',
        message: 'Custom Message'
      })
      expect(errorCenter.has('notFound', CMS_ROLE_ERROR_GROUP)).toBe(true)
      expect(errorCenter.has('notFound', CMS_PERMISSION_ERROR_GROUP)).toBe(true)
    })

    it('defaults to global ErrorCenter and supports custom causes list', () => {
      const customCauses: ErrorCenterCauseList = [
        {
          group: 'cms-custom',
          code: 'customCode',
          message: 'Custom error.'
        }
      ]

      registerCmsErrorCauses(undefined, customCauses)

      expect(ErrorCenter.get('customCode', 'cms-custom')).toEqual({
        group: 'cms-custom',
        code: 'customCode',
        message: 'Custom error.'
      })
      expect(customCauses).toHaveLength(1)
    })
  })

  describe('Boundary values, idempotency & instance isolation', () => {
    it('handles empty cause lists, repeated idempotent calls, and isolates separate ErrorCenterInstance containers', () => {
      const first = new ErrorCenterInstance()
      const second = new ErrorCenterInstance()

      registerCmsErrorCauses(first, [])
      expect(first.has('notFound', CMS_USER_ERROR_GROUP)).toBe(false)

      registerCmsErrorCauses(first)
      registerCmsErrorCauses(first)

      expect(first.has('notFound', CMS_USER_ERROR_GROUP)).toBe(true)
      expect(second.has('notFound', CMS_USER_ERROR_GROUP)).toBe(false)
    })
  })
})
