import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockEvent } from 'nitro/h3'
import type { CmsDbInstance } from '@dxtmisha/cms-api'

const {
  mockApiCmsRoleCreate,
  mockApiCmsRoleDelete,
  mockApiCmsRoleGet,
  mockApiCmsRoleList,
  mockApiCmsRoleUpdate
} = vi.hoisted(() => ({
  mockApiCmsRoleCreate: vi.fn(),
  mockApiCmsRoleDelete: vi.fn(),
  mockApiCmsRoleGet: vi.fn(),
  mockApiCmsRoleList: vi.fn(),
  mockApiCmsRoleUpdate: vi.fn()
}))

vi.mock('@dxtmisha/cms-api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/cms-api')>()

  return {
    ...actual,
    apiCmsRoleCreate: mockApiCmsRoleCreate,
    apiCmsRoleDelete: mockApiCmsRoleDelete,
    apiCmsRoleGet: mockApiCmsRoleGet,
    apiCmsRoleList: mockApiCmsRoleList,
    apiCmsRoleUpdate: mockApiCmsRoleUpdate
  }
})

import { createCmsRoleCreateHandler } from '../createCmsRoleCreateHandler'
import { createCmsRoleDeleteHandler } from '../createCmsRoleDeleteHandler'
import { createCmsRoleGetHandler } from '../createCmsRoleGetHandler'
import { createCmsRoleListHandler } from '../createCmsRoleListHandler'
import { createCmsRoleUpdateHandler } from '../createCmsRoleUpdateHandler'

describe('CMS Nitro Role Handlers', () => {
  const databaseInstance = {} as CmsDbInstance

  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('createCmsRoleListHandler forwards list and createdOrigin query parameters', async () => {
    mockApiCmsRoleList.mockResolvedValue({
      status: 'success',
      data: { items: [], total: 0 }
    })

    const handler = createCmsRoleListHandler({ databaseInstance })
    const event = mockEvent('https://example.com/api/cms/roles?search=admin&createdOrigin=system&page=1&limit=10')
    const payload = await handler(event)

    expect(payload).toEqual({ status: 'success', data: { items: [], total: 0 } })
    expect(mockApiCmsRoleList).toHaveBeenCalledWith(
      {
        search: 'admin',
        createdOrigin: 'system',
        page: '1',
        limit: '10'
      },
      databaseInstance
    )
  })

  it('createCmsRoleGetHandler forwards body payload directly', async () => {
    mockApiCmsRoleGet.mockResolvedValue({
      status: 'success',
      data: { id: 1, code: 'admin' }
    })

    const handler = createCmsRoleGetHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/roles', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 1 })
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsRoleGet).toHaveBeenCalledWith({ id: 1 }, databaseInstance)
  })

  it('createCmsRoleCreateHandler forwards body payload including createdOrigin', async () => {
    mockApiCmsRoleCreate.mockResolvedValue({
      status: 'success',
      data: { id: 2, code: 'editor' }
    })

    const handler = createCmsRoleCreateHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/roles', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        code: 'editor',
        name: 'Editor',
        createdOrigin: 'manual'
      })
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsRoleCreate).toHaveBeenCalledWith(
      {
        code: 'editor',
        name: 'Editor',
        createdOrigin: 'manual'
      },
      databaseInstance
    )
  })

  it('createCmsRoleUpdateHandler forwards body payload including id', async () => {
    mockApiCmsRoleUpdate.mockResolvedValue({
      status: 'success',
      data: { id: 2, name: 'Chief Editor' }
    })

    const handler = createCmsRoleUpdateHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/roles', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 2, name: 'Chief Editor' })
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsRoleUpdate).toHaveBeenCalledWith(
      { id: 2, name: 'Chief Editor' },
      databaseInstance
    )
  })

  it('createCmsRoleDeleteHandler forwards body payload including id', async () => {
    mockApiCmsRoleDelete.mockResolvedValue({
      status: 'success',
      data: undefined
    })

    const handler = createCmsRoleDeleteHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/roles', {
      method: 'DELETE',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 2 })
    }))
    expect(response.status).toBe(200)
    expect(mockApiCmsRoleDelete).toHaveBeenCalledWith({ id: 2 }, databaseInstance)
  })
})
