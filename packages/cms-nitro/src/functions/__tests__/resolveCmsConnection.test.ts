import { describe, expect, it } from 'vitest'

import { resolveCmsConnection } from '../resolveCmsConnection'

describe('resolveCmsConnection', () => {
  it('returns an object with trimmed connectionString when a non-empty string is provided', () => {
    expect(resolveCmsConnection('postgres://localhost:5432/cms')).toEqual({
      connectionString: 'postgres://localhost:5432/cms'
    })
    expect(resolveCmsConnection('  postgres://user:pass@localhost:5432/cms  ')).toEqual({
      connectionString: 'postgres://user:pass@localhost:5432/cms'
    })
  })

  it('returns an empty object when connectionString is omitted, null, empty, or whitespace-only', () => {
    expect(resolveCmsConnection()).toEqual({})
    expect(resolveCmsConnection(undefined)).toEqual({})
    expect(resolveCmsConnection(null)).toEqual({})
    expect(resolveCmsConnection('')).toEqual({})
    expect(resolveCmsConnection('   \t\n  ')).toEqual({})
  })
})
