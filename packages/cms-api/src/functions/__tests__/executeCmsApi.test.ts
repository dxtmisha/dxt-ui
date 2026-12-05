import { afterEach, beforeEach, describe, expect, expectTypeOf, it } from 'vitest'
import {
  ErrorCenter,
  ErrorCenterError,
  ErrorCenterThrow,
  isApiSuccess
} from '@dxtmisha/functional-basic'

import { CmsVerification } from '../../classes/CmsVerification'
import { registerCmsErrorCauses } from '../registerCmsErrorCauses'
import { executeCmsApi } from '../executeCmsApi'
import type {
  CmsApiErrorResponse,
  CmsApiSuccessResponse
} from '../../types/cmsApiTypes'

describe('executeCmsApi', () => {
  let capturedErrors: Array<{ group?: string, code: string, message?: string }>

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
    capturedErrors = []
    ErrorCenter.addCallback((cause) => {
      capturedErrors.push({
        group: cause.group,
        code: cause.code,
        message: cause.message
      })
    })
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  describe('Standard functional requirements (Sync/Async callbacks & type inference)', () => {
    it('executes sync functions, async functions, and promises, wrapping results in { status: "success", data } and preserving types', async () => {
      const syncResult = await executeCmsApi(() => ({ id: 1, name: 'Admin' }))
      expectTypeOf(syncResult).toEqualTypeOf<
        CmsApiSuccessResponse<{ id: number, name: string }> | CmsApiErrorResponse
      >()
      expect(syncResult).toEqual({
        status: 'success',
        data: { id: 1, name: 'Admin' }
      })
      expect(isApiSuccess<unknown>(syncResult)).toBe(true)
      if (syncResult.status === 'success') {
        expectTypeOf(syncResult.data).toEqualTypeOf<{ id: number, name: string }>()
      }

      const asyncResult = await executeCmsApi(async () => [{ id: 10 }, { id: 20 }])
      expect(asyncResult).toEqual({
        status: 'success',
        data: [{ id: 10 }, { id: 20 }]
      })
      expect(isApiSuccess<unknown>(asyncResult)).toBe(true)

      const promiseResult = await executeCmsApi(Promise.resolve('ok'))
      expect(promiseResult).toEqual({
        status: 'success',
        data: 'ok'
      })
      expect(isApiSuccess<unknown>(promiseResult)).toBe(true)

      const zeroResult = await executeCmsApi(() => 0)
      expect(zeroResult).toEqual({ status: 'success', data: 0 })
      expect(isApiSuccess<unknown>(zeroResult)).toBe(true)

      const falseResult = await executeCmsApi(() => false)
      expect(falseResult).toEqual({ status: 'success', data: false })
      expect(isApiSuccess<unknown>(falseResult)).toBe(true)

      const emptyResult = await executeCmsApi(() => undefined)
      expect(emptyResult).toEqual({ status: 'success', data: undefined })
      expect(isApiSuccess<unknown>(emptyResult)).toBe(true)

      expect(capturedErrors).toEqual([])
    })
  })

  describe('ErrorCenterThrow & ErrorCenterError handling', () => {
    it('adapts CmsVerification / ErrorCenterThrow errors into standard API error response without double-reporting', async () => {
      const verificationResult = await executeCmsApi(() => CmsVerification.normalizeEmail('invalid-email'))

      expect(verificationResult).toEqual({
        status: 'error',
        code: 'invalidEmail',
        message: 'Valid email address is required.'
      })
      expect(isApiSuccess<unknown>(verificationResult)).toBe(false)

      const throwResult = await executeCmsApi(() => {
        ErrorCenterThrow.on({
          group: 'cms-user',
          code: 'notFound',
          details: { id: 42 }
        })
      })

      expect(throwResult).toEqual({
        status: 'error',
        code: 'notFound',
        message: 'Requested CMS user was not found.'
      })
      expect(isApiSuccess<unknown>(throwResult)).toBe(false)
      expect(capturedErrors).toEqual([
        {
          group: 'cms-verification',
          code: 'invalidEmail',
          message: 'Valid email address is required.'
        },
        {
          group: 'cms-user',
          code: 'notFound',
          message: 'Requested CMS user was not found.'
        }
      ])
    })

    it('uses error code as fallback message when direct ErrorCenterError has no explicit message', async () => {
      const errorWithoutMessage = new ErrorCenterError({
        group: 'cms-user',
        code: 'notFound'
      })

      const result = await executeCmsApi(() => {
        throw errorWithoutMessage
      })

      expect(result).toEqual({
        status: 'error',
        code: 'notFound',
        message: 'notFound'
      })
      expect(capturedErrors).toEqual([])
    })
  })

  describe('Standard errors, objects, primitives & boundary cases', () => {
    it('converts standard Error instances using default SERVER_ERROR code and reports through ErrorCenter', async () => {
      const simpleResult = await executeCmsApi(async () => {
        throw new Error('Database connection timed out')
      })

      expect(simpleResult).toEqual({
        status: 'error',
        code: 'SERVER_ERROR',
        message: 'Database connection timed out'
      })
      expect(isApiSuccess<unknown>(simpleResult)).toBe(false)

      const emptyErrorResult = await executeCmsApi(() => {
        throw new Error()
      })

      expect(emptyErrorResult).toEqual({
        status: 'error',
        code: 'SERVER_ERROR',
        message: 'Internal server error'
      })

      expect(capturedErrors).toEqual([
        { group: 'api', code: 'SERVER_ERROR', message: 'Database connection timed out' },
        { group: 'api', code: 'SERVER_ERROR', message: 'Internal server error' }
      ])
    })

    it('handles thrown strings, plain objects, nullish values, and Unicode messages with defaults', async () => {
      const unicodeResult = await executeCmsApi(() => {
        throw 'Lỗi xác thực / Ошибка доступа 🔒'
      })

      expect(unicodeResult).toEqual({
        status: 'error',
        code: 'SERVER_ERROR',
        message: 'Lỗi xác thực / Ошибка доступа 🔒'
      })

      const nullResult = await executeCmsApi(() => {
        throw null
      })

      expect(nullResult).toEqual({
        status: 'error',
        code: 'SERVER_ERROR',
        message: 'Internal server error'
      })

      expect(capturedErrors).toEqual([
        { group: 'api', code: 'SERVER_ERROR', message: 'Lỗi xác thực / Ошибка доступа 🔒' },
        { group: 'api', code: 'SERVER_ERROR', message: 'Internal server error' }
      ])
    })
  })
})
