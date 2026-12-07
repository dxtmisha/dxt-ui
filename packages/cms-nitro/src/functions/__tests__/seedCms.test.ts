import { afterEach, describe, expect, it, vi } from 'vitest'

const mockDbInstance = { id: 'db' }
const mockGetCmsDb = vi.fn(() => mockDbInstance)
const mockSetCmsDbConnectionString = vi.fn()
const mockSeedCmsDatabase = vi.fn()

vi.mock('@dxtmisha/cms-api', () => ({
  useCmsDb: () => ({
    getCmsDb: mockGetCmsDb,
    setCmsDbConnectionString: mockSetCmsDbConnectionString
  }),
  seedCmsDatabase: (...args: unknown[]) => mockSeedCmsDatabase(...args)
}))

import { seedCms } from '../seedCms'

describe('seedCms', () => {
  afterEach(() => {
    mockGetCmsDb.mockClear()
    mockSetCmsDbConnectionString.mockClear()
    mockSeedCmsDatabase.mockReset()
    vi.restoreAllMocks()
  })

  it('sets trimmed connectionString when provided and delegates seeding to seedCmsDatabase', async () => {
    const expectedResult = {
      createdOrigins: ['system'],
      permissions: ['cms.read'],
      roles: ['admin']
    }
    mockSeedCmsDatabase.mockResolvedValue(expectedResult)

    const result = await seedCms({
      connectionString: '  postgres://user:pass@localhost:5432/cms  '
    })

    expect(mockSetCmsDbConnectionString).toHaveBeenCalledTimes(1)
    expect(mockSetCmsDbConnectionString).toHaveBeenCalledWith('postgres://user:pass@localhost:5432/cms')
    expect(mockGetCmsDb).toHaveBeenCalledTimes(1)
    expect(mockSeedCmsDatabase).toHaveBeenCalledWith(mockDbInstance)
    expect(result).toEqual(expectedResult)
  })

  it('skips setCmsDbConnectionString when connectionString is omitted, empty, or whitespace-only', async () => {
    const expectedResult = { createdOrigins: [], permissions: [], roles: [] }
    mockSeedCmsDatabase.mockResolvedValue(expectedResult)

    await seedCms()
    await seedCms({ connectionString: '' })
    await seedCms({ connectionString: '   \t\n  ' })

    expect(mockSetCmsDbConnectionString).not.toHaveBeenCalled()
    expect(mockSeedCmsDatabase).toHaveBeenCalledTimes(3)
  })
})
