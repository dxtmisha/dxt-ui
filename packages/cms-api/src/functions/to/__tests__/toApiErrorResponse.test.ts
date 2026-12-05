import { describe, expect, expectTypeOf, it } from 'vitest'
import { ErrorCenterError, isApiSuccess } from '@dxtmisha/functional-basic'

import { toApiErrorResponse } from '../toApiErrorResponse'
import type { CmsApiErrorResponse } from '../../../types/cmsApiTypes'

describe('toApiErrorResponse', () => {
  it('converts ErrorCenterError with and without explicit message and satisfies isApiSuccess', () => {
    const withMessage = toApiErrorResponse(new ErrorCenterError({
      group: 'cms-verification',
      code: 'invalidEmail',
      message: 'Valid email address is required.'
    }))
    expectTypeOf(withMessage).toEqualTypeOf<CmsApiErrorResponse>()
    expect(withMessage).toEqual({
      status: 'error',
      code: 'invalidEmail',
      message: 'Valid email address is required.'
    })
    expect(isApiSuccess(withMessage)).toBe(false)

    const withoutMessage = toApiErrorResponse(new ErrorCenterError({
      group: 'cms-user',
      code: 'notFound'
    }))
    expect(withoutMessage).toEqual({
      status: 'error',
      code: 'notFound',
      message: 'notFound'
    })
    expect(isApiSuccess(withoutMessage)).toBe(false)
  })

  it('converts standard Error instances, strings, and empty/nullish values with fallbacks', () => {
    expect(toApiErrorResponse(new Error('Database error'))).toEqual({
      status: 'error',
      code: 'SERVER_ERROR',
      message: 'Database error'
    })

    expect(toApiErrorResponse(new Error())).toEqual({
      status: 'error',
      code: 'SERVER_ERROR',
      message: 'Internal server error'
    })

    expect(toApiErrorResponse('Lỗi xác thực / Ошибка 🔒')).toEqual({
      status: 'error',
      code: 'SERVER_ERROR',
      message: 'Lỗi xác thực / Ошибка 🔒'
    })

    expect(toApiErrorResponse()).toEqual({
      status: 'error',
      code: 'SERVER_ERROR',
      message: 'Internal server error'
    })

    expect(toApiErrorResponse('')).toEqual({
      status: 'error',
      code: 'SERVER_ERROR',
      message: 'Internal server error'
    })

    expect(toApiErrorResponse(null)).toEqual({
      status: 'error',
      code: 'SERVER_ERROR',
      message: 'Internal server error'
    })
  })

  it('is deterministic and does not mutate caller-passed objects', () => {
    const input = { code: 'IGNORED', nested: { flag: true } }
    const snapshot = { code: 'IGNORED', nested: { flag: true } }

    const first = toApiErrorResponse(input)
    const second = toApiErrorResponse(input)

    expect(first).toEqual({
      status: 'error',
      code: 'SERVER_ERROR',
      message: 'Internal server error'
    })
    expect(second).toEqual(first)
    expect(first).not.toBe(second)
    expect(input).toEqual(snapshot)
  })
})
