import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockEvent } from 'nitro/h3'
import type { CmsDbInstance } from '@dxtmisha/cms-api'

const {
  mockApiCmsPermissionCreate,
  mockApiCmsPermissionDelete,
  mockApiCmsPermissionGet,
  mockApiCmsPermissionList,
  mockApiCmsPermissionUpdate
} = vi.hoisted(() => ({
  mockApiCmsPermissionCreate: vi.fn(),
  mockApiCmsPermissionDelete: vi.fn(),
  mockApiCmsPermissionGet: vi.fn(),
  mockApiCmsPermissionList: vi.fn(),
  mockApiCmsPermissionUpdate: vi.fn()
}))

vi.mock('@dxtmisha/cms-api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/cms-api')>()

  return {
    ...actual,
    apiCmsPermissionCreate: mockApiCmsPermissionCreate,
    apiCmsPermissionDelete: mockApiCmsPermissionDelete,
    apiCmsPermissionGet: mockApiCmsPermissionGet,
    apiCmsPermissionList: mockApiCmsPermissionList,
    apiCmsPermissionUpdate: mockApiCmsPermissionUpdate
  }
})

import { createCmsPermissionCreateHandler } from '../createCmsPermissionCreateHandler'
import { createCmsPermissionDeleteHandler } from '../createCmsPermissionDeleteHandler'
import { createCmsPermissionGetHandler } from '../createCmsPermissionGetHandler'
import { createCmsPermissionListHandler } from '../createCmsPermissionListHandler'
import { createCmsPermissionUpdateHandler } from '../createCmsPermissionUpdateHandler'

describe('CMS Nitro Permission Handlers', () => {
  const databaseInstance = {} as CmsDbInstance

  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('createCmsPermissionListHandler forwards list and createdOrigin query parameters', async () => {
    mockApiCmsPermissionList.mockResolvedValue({
      status: 'success',
      data: { items: [], total: 0 }
    })

    const handler = createCmsPermissionListHandler({ databaseInstance })
    const event = mockEvent('https://example.com/api/cms/permissions?search=read&createdOrigin=system&page=1&limit=50')
    const payload = await handler(event)

    expect(payload).toEqual({ status: 'success', data: { items: [], total: 0 } })
    expect(mockApiCmsPermissionList).toHaveBeenCalledWith(
      {
        search: 'read',
        createdOrigin: 'system',
        page: '1',
        limit: '50'
      },
      databaseInstance
    )
  })

  it('createCmsPermissionGetHandler forwards body payload directly', async () => {
    mockApiCmsPermissionGet.mockResolvedValue({
      status: 'success',
      data: { id: 3, code: 'users.read' }
    })

    const handler = createCmsPermissionGetHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/permissions', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 3 })
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsPermissionGet).toHaveBeenCalledWith({ id: 3 }, databaseInstance)
  })

  it('createCmsPermissionCreateHandler forwards body payload including createdOrigin', async () => {
    mockApiCmsPermissionCreate.mockResolvedValue({
      status: 'success',
      data: { id: 10, code: 'posts.write' }
    })

    const handler = createCmsPermissionCreateHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/permissions', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        code: 'posts.write',
        name: 'Write posts',
        createdOrigin: 'manual'
      })
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsPermissionCreate).toHaveBeenCalledWith(
      {
        code: 'posts.write',
        name: 'Write posts',
        createdOrigin: 'manual'
      },
      databaseInstance
    )
  })

  it('createCmsPermissionUpdateHandler forwards body payload including id', async () => {
    mockApiCmsPermissionUpdate.mockResolvedValue({
      status: 'success',
      data: { id: 4, name: 'Updated permission' }
    })

    const handler = createCmsPermissionUpdateHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/permissions', {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 4, name: 'Updated permission', createdOrigin: 'system' })
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsPermissionUpdate).toHaveBeenCalledWith(
      { id: 4, name: 'Updated permission', createdOrigin: 'system' },
      databaseInstance
    )
  })

  it('createCmsPermissionDeleteHandler forwards body payload including id', async () => {
    mockApiCmsPermissionDelete.mockResolvedValue({
      status: 'success',
      data: undefined
    })

    const handler = createCmsPermissionDeleteHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/permissions', {
      method: 'DELETE',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 11 })
    }))
    expect(response.status).toBe(200)
    expect(mockApiCmsPermissionDelete).toHaveBeenCalledWith({ id: 11 }, databaseInstance)
  })
})
