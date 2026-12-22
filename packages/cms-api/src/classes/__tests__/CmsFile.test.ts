import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { CmsFile } from '../CmsFile'

describe('CmsFile', () => {
  afterEach(() => {
    CmsFile.reset()
    vi.restoreAllMocks()
  })

  describe('Default no-op behavior when listeners are omitted', () => {
    it('does nothing and returns empty results when no listeners are configured', async () => {
      const addResult = await CmsFile.add('avatar-content', 'user:avatar')
      const getResult = await CmsFile.get('avatars/1.png', 'user:avatar')
      const removeResult = await CmsFile.remove('avatars/1.png', 'user:avatar')

      expectTypeOf(addResult).toEqualTypeOf<string | undefined>()
      expectTypeOf(getResult).toEqualTypeOf<string | undefined>()
      expectTypeOf(removeResult).toEqualTypeOf<boolean>()

      expect(addResult).toBeUndefined()
      expect(getResult).toBeUndefined()
      expect(removeResult).toBe(false)
    })
  })

  describe('Pluggable external listeners (init, group handling & reset)', () => {
    it('delegates add, get, and remove to registered listeners with normalized optional group', async () => {
      const addListener = vi.fn(async (_file: unknown, group?: string) => (
        group ? `/uploads/${group}/file.png` : '/uploads/file.png'
      ))
      const removeListener = vi.fn(async () => true)
      const getListener = vi.fn((file: unknown, group?: string) => (
        `https://cdn.example.com/${group ?? 'default'}/${String(file)}`
      ))

      const initReturn = CmsFile.init(addListener, removeListener, getListener)
      expect(initReturn).toBe(CmsFile)

      const blob = new Blob(['avatar-bytes'], { type: 'image/png' })
      expect(await CmsFile.add(blob, '  user:avatar  ')).toBe('/uploads/user:avatar/file.png')
      expect(addListener).toHaveBeenCalledWith(blob, 'user:avatar')

      const file = new File(['file-bytes'], 'avatar.png', { type: 'image/png' })
      expect(await CmsFile.add(file, null)).toBe('/uploads/file.png')
      expect(addListener).toHaveBeenLastCalledWith(file, undefined)

      expect(await CmsFile.add(new Uint8Array([1, 2, 3]), '   ')).toBe('/uploads/file.png')
      expect(addListener).toHaveBeenLastCalledWith(expect.any(Uint8Array), undefined)

      expect(await CmsFile.add(new ArrayBuffer(8), 'user:avatar')).toBe('/uploads/user:avatar/file.png')
      expect(addListener).toHaveBeenLastCalledWith(expect.any(ArrayBuffer), 'user:avatar')

      expect(await CmsFile.get('avatar.png', 'user:avatar')).toBe('https://cdn.example.com/user:avatar/avatar.png')
      expect(getListener).toHaveBeenCalledWith('avatar.png', 'user:avatar')

      expect(await CmsFile.remove('/uploads/user:avatar/file.png', '  user:avatar  ')).toBe(true)
      expect(removeListener).toHaveBeenCalledWith('/uploads/user:avatar/file.png', 'user:avatar')

      CmsFile.reset()
      expect(await CmsFile.add(blob, 'user:avatar')).toBeUndefined()
      expect(await CmsFile.get('avatar.png', 'user:avatar')).toBeUndefined()
      expect(await CmsFile.remove('/uploads/user:avatar/file.png')).toBe(false)
    })

    it('supports void, false, and null returns from removeListener and partial listener setup', async () => {
      const voidRemove = vi.fn(() => undefined)
      CmsFile.init(undefined, voidRemove)

      expect(await CmsFile.add('file-data', 'user:avatar')).toBeUndefined()
      expect(await CmsFile.get('file-id', null)).toBeUndefined()
      expect(await CmsFile.remove('file-id', '\t \n')).toBe(true)
      expect(voidRemove).toHaveBeenCalledWith('file-id', undefined)

      const falseRemove = vi.fn(async () => false)
      CmsFile.init(undefined, falseRemove)
      expect(await CmsFile.remove('missing-id')).toBe(false)

      const nullRemove = vi.fn(async () => null)
      CmsFile.init(undefined, nullRemove)
      expect(await CmsFile.remove('missing-id')).toBe(false)
    })

    it('replaces previously configured listeners on subsequent init calls', async () => {
      const firstGet = vi.fn(() => 'https://old.example.com/a.png')
      const secondAdd = vi.fn(() => '/new/a.png')

      CmsFile.init(undefined, undefined, firstGet)
      expect(await CmsFile.get('a.png')).toBe('https://old.example.com/a.png')

      CmsFile.init(secondAdd)
      expect(await CmsFile.add('payload')).toBe('/new/a.png')
      expect(await CmsFile.get('a.png')).toBeUndefined()
      expect(firstGet).toHaveBeenCalledTimes(1)
    })
  })

  describe('Boundary values, zero/falsy traps & empty normalization', () => {
    it('preserves numeric 0 and boolean false file identifiers in get and remove', async () => {
      const getListener = vi.fn((file: unknown) => `/files/${String(file)}`)
      const removeListener = vi.fn(() => true)

      CmsFile.init(undefined, removeListener, getListener)

      expect(await CmsFile.get(0, 'user:avatar')).toBe('/files/0')
      expect(await CmsFile.get(false)).toBe('/files/false')
      expect(await CmsFile.remove(0)).toBe(true)
      expect(await CmsFile.remove(false)).toBe(true)

      expect(getListener).toHaveBeenNthCalledWith(1, 0, 'user:avatar')
      expect(getListener).toHaveBeenNthCalledWith(2, false, undefined)
      expect(removeListener).toHaveBeenNthCalledWith(1, 0, undefined)
      expect(removeListener).toHaveBeenNthCalledWith(2, false, undefined)
    })

    it('skips calling listeners when file argument is nullish or empty and normalizes null/empty return values to undefined', async () => {
      const addListener = vi.fn(() => '' as string | null | undefined)
      const removeListener = vi.fn(() => true)
      const getListener = vi.fn(() => null as string | null | undefined)

      CmsFile.init(addListener, removeListener, getListener)

      expect(await CmsFile.add(undefined, 'user:avatar')).toBeUndefined()
      expect(await CmsFile.add(null, 'user:avatar')).toBeUndefined()
      expect(await CmsFile.add('', 'user:avatar')).toBeUndefined()
      expect(await CmsFile.get(undefined)).toBeUndefined()
      expect(await CmsFile.get(null)).toBeUndefined()
      expect(await CmsFile.get('')).toBeUndefined()
      expect(await CmsFile.remove(undefined)).toBe(false)
      expect(await CmsFile.remove(null)).toBe(false)
      expect(await CmsFile.remove('')).toBe(false)

      expect(addListener).not.toHaveBeenCalled()
      expect(removeListener).not.toHaveBeenCalled()
      expect(getListener).not.toHaveBeenCalled()

      expect(await CmsFile.add('valid-payload', 'user:avatar')).toBeUndefined()
      expect(await CmsFile.get('valid-id')).toBeUndefined()
      expect(addListener).toHaveBeenCalledTimes(1)
      expect(getListener).toHaveBeenCalledTimes(1)
    })

    it('propagates asynchronous listener errors without swallowing rejections', async () => {
      CmsFile.init(
        async () => {
          throw new Error('Storage upload failed')
        }
      )

      await expect(CmsFile.add('payload', 'user:avatar')).rejects.toThrow('Storage upload failed')
    })
  })

  describe('Immutability & multilingual groups', () => {
    it('supports Unicode group names and leaves caller descriptor objects unmutated', async () => {
      const descriptor = { key: 'doc.pdf', size: 512 }
      const snapshot = { ...descriptor }
      const addListener = vi.fn((_file: unknown, group?: string) => `/cdn/${group}/doc.pdf`)

      CmsFile.init(addListener)

      expect(await CmsFile.add(descriptor, '  профиль:аватар  ')).toBe('/cdn/профиль:аватар/doc.pdf')
      expect(await CmsFile.add(descriptor, ' người_dùng:ảnh ')).toBe('/cdn/người_dùng:ảnh/doc.pdf')
      expect(descriptor).toEqual(snapshot)
    })

    it('delegates directly to a CmsFileProvider instance passed to init() and clears on reset()', async () => {
      const provider = {
        add: vi.fn(async () => '/uploads/direct.png'),
        remove: vi.fn(async () => true),
        get: vi.fn(async () => 'https://cdn.example.com/direct.png'),
        toInitOptions: () => ({
          add: provider.add,
          remove: provider.remove,
          get: provider.get
        })
      }

      CmsFile.init(provider)
      expect(await CmsFile.add('bytes', '  user:avatar  ')).toBe('/uploads/direct.png')
      expect(await CmsFile.get('direct.png', '  user:avatar  ')).toBe('https://cdn.example.com/direct.png')
      expect(await CmsFile.remove('direct.png', '  user:avatar  ')).toBe(true)

      expect(provider.add).toHaveBeenCalledWith('bytes', '  user:avatar  ')
      expect(provider.get).toHaveBeenCalledWith('direct.png', '  user:avatar  ')
      expect(provider.remove).toHaveBeenCalledWith('direct.png', '  user:avatar  ')

      CmsFile.reset()
      expect(await CmsFile.get('direct.png', 'user:avatar')).toBeUndefined()
    })
  })
})
