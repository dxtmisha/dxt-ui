import { asc, desc, type SQL } from 'drizzle-orm'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { permissions } from '../../../media/schema/permissions'
import { toOrderBy } from '../toOrderBy'

describe('toOrderBy', () => {
  describe('Standard functional requirements (Defaults, normalization & immutability)', () => {
    it('defaults to ascending table ID when orderBy is omitted or empty', () => {
      const fromUndefined = toOrderBy(permissions)
      expectTypeOf(fromUndefined).toEqualTypeOf<readonly SQL[]>()
      expect(fromUndefined).toEqual([asc(permissions.id)])
      expect(toOrderBy(permissions, undefined)).toEqual([asc(permissions.id)])
      expect(toOrderBy(permissions, [])).toEqual([asc(permissions.id)])
    })

    it('normalizes a single SQL expression and preserves multi-column arrays without mutating frozen inputs', () => {
      const singleOrder = desc(permissions.createdAt)
      expect(toOrderBy(permissions, singleOrder)).toEqual([singleOrder])

      const multiOrder = Object.freeze([desc(permissions.createdAt), asc(permissions.code)])
      const result = toOrderBy(permissions, multiOrder)
      expect(result).toEqual([desc(permissions.createdAt), asc(permissions.code)])
      expect(multiOrder).toHaveLength(2)
    })
  })
})
