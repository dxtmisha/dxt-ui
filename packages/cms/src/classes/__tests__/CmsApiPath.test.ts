import { afterEach, describe, expect, it } from 'vitest'

import { CmsApiPath } from '../CmsApiPath'
import { DEFAULT_CMS_BASE_PATH } from '../../types/cmsApiPathTypes'

describe('CmsApiPath', () => {
  afterEach(() => {
    CmsApiPath.reset()
  })

  it('returns default base path, resolves endpoint codes, updates them, and restores via reset()', () => {
    expect(CmsApiPath.getBasePath()).toBe(DEFAULT_CMS_BASE_PATH)
    expect(CmsApiPath.getPath('auth:me')).toBe('/auth/me')
    expect(CmsApiPath.getUrl('auth:me')).toBe('/api/cms/auth/me')
    expect(CmsApiPath.getUrl('/custom/raw')).toBe('/api/cms/custom/raw')

    expect(CmsApiPath.setBasePath('/custom/cms')).toBe(CmsApiPath)
    expect(CmsApiPath.getBasePath()).toBe('/custom/cms')
    expect(CmsApiPath.getUrl('auth:me')).toBe('/custom/cms/auth/me')

    expect(CmsApiPath.setUrl('auth:me', '/v2/me')).toBe(CmsApiPath)
    expect(CmsApiPath.getUrl('auth:me')).toBe('/custom/cms/v2/me')

    expect(CmsApiPath.setList({ 'auth:login': '/v2/login' })).toBe(CmsApiPath)
    expect(CmsApiPath.getUrl('auth:login')).toBe('/custom/cms/v2/login')

    expect(CmsApiPath.reset()).toBe(CmsApiPath)
    expect(CmsApiPath.getBasePath()).toBe(DEFAULT_CMS_BASE_PATH)
    expect(CmsApiPath.getUrl('auth:me')).toBe('/api/cms/auth/me')
    expect(CmsApiPath.getPath('auth:login')).toBe('/auth/login')
  })

  it('normalizes boundary slashes and preserves absolute HTTP(S) URLs', () => {
    CmsApiPath.setBasePath('/api/cms/')
    expect(CmsApiPath.getUrl('auth:me')).toBe('/api/cms/auth/me')

    CmsApiPath.setBasePath('/api/cms')
    CmsApiPath.setUrl('auth:me', 'v2/me')
    expect(CmsApiPath.getUrl('auth:me')).toBe('/api/cms/v2/me')

    CmsApiPath.setUrl('auth:me', 'https://auth.example.com/me')
    expect(CmsApiPath.getUrl('auth:me')).toBe('https://auth.example.com/me')
  })

  it('ignores prototype keys on read and write', () => {
    expect(CmsApiPath.getPath('toString')).toBe('toString')

    CmsApiPath.setUrl('__proto__', '/polluted')
    CmsApiPath.setUrl('constructor', '/polluted')
    CmsApiPath.setList({ 'prototype': '/polluted', 'auth:login': '/login' })

    expect(CmsApiPath.getPath('__proto__')).toBe('__proto__')
    expect(CmsApiPath.getPath('constructor')).toBe('constructor')
    expect(CmsApiPath.getPath('prototype')).toBe('prototype')
    expect(CmsApiPath.getUrl('auth:login')).toBe('/api/cms/login')
  })
})
