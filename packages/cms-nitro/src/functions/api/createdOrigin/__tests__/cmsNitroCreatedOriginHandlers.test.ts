import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockEvent } from 'nitro/h3'
import type { CmsDbInstance } from '@dxtmisha/cms-api'

const {
  mockApiCmsCreatedOriginCreate,
  mockApiCmsCreatedOriginDelete,
  mockApiCmsCreatedOriginGet,
  mockApiCmsCreatedOriginList,
  mockApiCmsCreatedOriginUpdate
} = vi.hoisted(() => ({
  mockApiCmsCreatedOriginCreate: vi.fn(),
  mockApiCmsCreatedOriginDelete: vi.fn(),
  mockApiCmsCreatedOriginGet: vi.fn(),
  mockApiCmsCreatedOriginList: vi.fn(),
  mockApiCmsCreatedOriginUpdate: vi.fn()
}))

vi.mock('@dxtmisha/cms-api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@dxtmisha/cms-api')>()

  return {
    ...actual,
    apiCmsCreatedOriginCreate: mockApiCmsCreatedOriginCreate,
    apiCmsCreatedOriginDelete: mockApiCmsCreatedOriginDelete,
    apiCmsCreatedOriginGet: mockApiCmsCreatedOriginGet,
    apiCmsCreatedOriginList: mockApiCmsCreatedOriginList,
    apiCmsCreatedOriginUpdate: mockApiCmsCreatedOriginUpdate
  }
})

import { createCmsCreatedOriginCreateHandler } from '../createCmsCreatedOriginCreateHandler'
import { createCmsCreatedOriginDeleteHandler } from '../createCmsCreatedOriginDeleteHandler'
import { createCmsCreatedOriginGetHandler } from '../createCmsCreatedOriginGetHandler'
import { createCmsCreatedOriginListHandler } from '../createCmsCreatedOriginListHandler'
import { createCmsCreatedOriginUpdateHandler } from '../createCmsCreatedOriginUpdateHandler'

describe('CMS Nitro CreatedOrigin Handlers', () => {
  const databaseInstance = {} as CmsDbInstance

  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('createCmsCreatedOriginListHandler forwards query parameters', async () => {
    mockApiCmsCreatedOriginList.mockResolvedValue({
      status: 'success',
      data: { items: [], total: 0 }
    })

    const handler = createCmsCreatedOriginListHandler({ databaseInstance })
    const event = mockEvent('https://example.com/api/cms/created-origins?search=sys&systemStatus=active&page=2&limit=20&offset=10')
    const payload = await handler(event)

    expect(payload).toEqual({ status: 'success', data: { items: [], total: 0 } })
    expect(mockApiCmsCreatedOriginList).toHaveBeenCalledWith(
      {
        search: 'sys',
        systemStatus: 'active',
        page: '2',
        limit: '20',
        offset: '10'
      },
      databaseInstance
    )
  })

  it('createCmsCreatedOriginGetHandler forwards body payload directly', async () => {
    mockApiCmsCreatedOriginGet.mockResolvedValue({
      status: 'success',
      data: { id: 1, code: 'system' }
    })

    const handler = createCmsCreatedOriginGetHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/created-origins', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 12 })
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsCreatedOriginGet).toHaveBeenCalledWith({ id: 12 }, databaseInstance)
  })

  it('createCmsCreatedOriginCreateHandler forwards body payload directly', async () => {
    mockApiCmsCreatedOriginCreate.mockResolvedValue({
      status: 'success',
      data: { id: 5, code: 'custom' }
    })

    const handler = createCmsCreatedOriginCreateHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/created-origins', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        code: 'custom',
        name: 'Custom',
        description: 'Desc',
        systemStatus: 'active'
      })
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsCreatedOriginCreate).toHaveBeenNthCalledWith(
      1,
      {
        code: 'custom',
        name: 'Custom',
        description: 'Desc',
        systemStatus: 'active'
      },
      databaseInstance
    )

    await handler.fetch(new Request('https://example.com/api/cms/created-origins', {
      method: 'POST'
    }))
    expect(mockApiCmsCreatedOriginCreate).toHaveBeenNthCalledWith(
      2,
      {},
      databaseInstance
    )
  })

  it('createCmsCreatedOriginUpdateHandler forwards body payload including id', async () => {
    mockApiCmsCreatedOriginUpdate.mockResolvedValue({
      status: 'success',
      data: { id: 7, name: 'Updated' }
    })

    const handler = createCmsCreatedOriginUpdateHandler({ databaseInstance })
    const response = await handler.fetch(new Request('https://example.com/api/cms/created-origins', {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 7, name: 'Updated', description: null })
    }))

    expect(response.status).toBe(200)
    expect(mockApiCmsCreatedOriginUpdate).toHaveBeenCalledWith(
      { id: 7, name: 'Updated', description: null },
      databaseInstance
    )
  })

  it('createCmsCreatedOriginDeleteHandler forwards body payload including id', async () => {
    mockApiCmsCreatedOriginDelete.mockResolvedValue({
      status: 'success',
      data: undefined
    })

    const handler = createCmsCreatedOriginDeleteHandler({ databaseInstance })
    const deleteResponse = await handler.fetch(new Request('https://example.com/api/cms/created-origins', {
      method: 'DELETE',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 15 })
    }))
    expect(deleteResponse.status).toBe(200)
    expect(mockApiCmsCreatedOriginDelete).toHaveBeenCalledWith({ id: 15 }, databaseInstance)
  })
})
