import './testWarnings'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { reactive } from 'vue'
import { GeoIntl, ServerStorage } from '@dxtmisha/functional'
import { MediaFile } from '@dxtmisha/media'

import type { CropAreaCoordinator } from '../../CropArea'
import type { FieldFileValue } from '../../../types/fieldTypes'
import { InputFileItemFile } from '../InputFileItemFile'
import type { InputFileItemCrop } from '../InputFileItemCrop'
import type { InputFileItemPropsBasic } from '../props'

class TestInputFileItemFile extends InputFileItemFile {
  override getSource(): File | string | undefined {
    return super.getSource()
  }
}

describe('InputFileItemFile', () => {
  beforeEach(() => {
    const storage: Record<string, unknown> = {}
    ServerStorage.init(() => storage)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  const createMockCrop = (coordinator?: CropAreaCoordinator): InputFileItemCrop => {
    return { coordinator } as unknown as InputFileItemCrop
  }

  const createHelper = (
    props: Partial<InputFileItemPropsBasic> = {},
    crop: InputFileItemCrop = createMockCrop()
  ): InputFileItemFile => {
    return new InputFileItemFile(props as InputFileItemPropsBasic, () => crop)
  }

  const createTestHelper = (
    props: Partial<InputFileItemPropsBasic> = {},
    crop: InputFileItemCrop = createMockCrop()
  ): TestInputFileItemFile => {
    return new TestInputFileItemFile(props as InputFileItemPropsBasic, () => crop)
  }

  describe('Type contracts', () => {
    it('preserves exact return types for getters and methods', () => {
      const helper = createHelper({})

      expectTypeOf(helper.image).toEqualTypeOf<InputFileItemPropsBasic['image'] | File | undefined>()
      expectTypeOf(helper.imageOriginal).toEqualTypeOf<InputFileItemPropsBasic['image'] | File | undefined>()
      expectTypeOf(helper.name).toEqualTypeOf<string>()
      expectTypeOf(helper.size).toEqualTypeOf<number>()
      expectTypeOf(helper.sizeFormatted).toEqualTypeOf<string>()
      expectTypeOf(helper.src).toEqualTypeOf<string | undefined>()
      expectTypeOf(helper.thumbnail).toEqualTypeOf<string | undefined>()
      expectTypeOf(helper.isImage()).toEqualTypeOf<boolean>()
      expectTypeOf(helper.get()).toEqualTypeOf<FieldFileValue | undefined>()
      expectTypeOf(helper.getFile()).toEqualTypeOf<File | undefined>()
      expectTypeOf(helper.getIcon()).toEqualTypeOf<string | undefined>()
    })
  })

  describe('image', () => {
    it('returns props.image when set', () => {
      const helper = createHelper({ image: 'https://example.com/custom.png' })
      expect(helper.image).toBe('https://example.com/custom.png')
    })

    it('prioritizes props.image over thumbnail', () => {
      const helper = createHelper({
        image: 'https://example.com/custom.png',
        value: { thumbnail: 'https://example.com/thumb.png' }
      })
      expect(helper.image).toBe('https://example.com/custom.png')
    })

    it('returns props.value.thumbnail when thumbnail is set on value', () => {
      const helper = createHelper({ value: { thumbnail: 'https://example.com/value-thumb.png' } })
      expect(helper.image).toBe('https://example.com/value-thumb.png')
    })

    it('returns thumbnail even when file is not an image (e.g. PDF)', () => {
      const mockFile = new File([''], 'doc.pdf', { type: 'application/pdf' })
      const helper = createHelper({
        file: mockFile,
        value: { thumbnail: 'https://example.com/pdf-preview.png' }
      })
      expect(helper.image).toBe('https://example.com/pdf-preview.png')
    })

    it('returns src when available and is an image', () => {
      const helper = createHelper({ value: { value: 'https://example.com/photo.jpg' } })
      expect(helper.image).toBe('https://example.com/photo.jpg')
    })

    it('returns file instance when file is an image and no value is set', () => {
      const mockFile = new File([''], 'photo.png', { type: 'image/png' })
      const helper = createHelper({ file: mockFile })

      expect(helper.image).toBe(mockFile)
    })

    it('returns file icon when value or file is not an image and no thumbnail is set', () => {
      const helper = createHelper({ value: { value: 'https://example.com/doc.pdf' } })
      expect(helper.image).toBe(helper.getIcon())
    })

    it('falls back to file icon when image name has no src, file, or thumbnail', () => {
      const helper = createHelper({ value: { name: 'broken.png', size: 340000 } })
      expect(helper.isImage()).toBe(true)
      expect(helper.image).toBeDefined()
      expect(helper.image).toBe(helper.getIcon())
    })

    it('returns undefined when neither image, thumbnail, nor icon is available', () => {
      const helper = createHelper({})
      expect(helper.image).toBeUndefined()
    })
  })

  describe('imageOriginal', () => {
    it('returns props.image when set', () => {
      const helper = createHelper({ image: 'https://example.com/custom.png' })
      expect(helper.imageOriginal).toBe('https://example.com/custom.png')
    })

    it('prioritizes props.image over thumbnail', () => {
      const helper = createHelper({
        image: 'https://example.com/custom.png',
        value: { thumbnail: 'https://example.com/thumb.png' }
      })
      expect(helper.imageOriginal).toBe('https://example.com/custom.png')
    })

    it('returns props.value.thumbnail when thumbnail is set on value', () => {
      const helper = createHelper({ value: { thumbnail: 'https://example.com/value-thumb.png' } })
      expect(helper.imageOriginal).toBe('https://example.com/value-thumb.png')
    })

    it('returns src when available and is an image', () => {
      const helper = createHelper({ value: { value: 'https://example.com/photo.jpg' } })
      expect(helper.imageOriginal).toBe('https://example.com/photo.jpg')
    })

    it('returns file instance when file is an image and no value is set', () => {
      const mockFile = new File([''], 'photo.png', { type: 'image/png' })
      const helper = createHelper({ file: mockFile })

      expect(helper.imageOriginal).toBe(mockFile)
    })

    it('falls back to file instance when value.value is an empty string', () => {
      const mockFile = new File([''], 'photo.png', { type: 'image/png' })
      const helper = createHelper({
        file: mockFile,
        value: { value: '' }
      })

      expect(helper.imageOriginal).toBe(mockFile)
    })

    it('skips empty props.image and empty thumbnail to resolve real image source', () => {
      const mockFile = new File([''], 'photo.png', { type: 'image/png' })
      const helper = createHelper({
        image: '',
        file: mockFile,
        value: { thumbnail: '' }
      })

      expect(helper.imageOriginal).toBe(mockFile)
    })

    it('prefers full-resolution source over thumbnail in imageOriginal while keeping thumbnail in image', () => {
      const mockFile = new File([''], 'high-res.png', { type: 'image/png' })
      const helper = createHelper({
        file: mockFile,
        value: { thumbnail: 'https://example.com/small-thumb.png' }
      })

      expect(helper.image).toBe('https://example.com/small-thumb.png')
      expect(helper.imageOriginal).toBe(mockFile)
    })

    it('keeps PDF classified as non-image even when a PNG thumbnail is attached', () => {
      const pdfFile = new File([''], 'doc.pdf', { type: 'application/pdf' })
      const helper = createHelper({
        file: pdfFile,
        value: { thumbnail: 'https://example.com/pdf-preview.png' }
      })

      expect(helper.isImage()).toBe(false)
      expect(helper.image).toBe('https://example.com/pdf-preview.png')
      expect(helper.imageOriginal).toBe('https://example.com/pdf-preview.png')
    })

    it('returns undefined when file is not an image and no image or thumbnail is set', () => {
      const mockFile = new File([''], 'doc.pdf', { type: 'application/pdf' })
      const helper = createHelper({ file: mockFile })

      expect(helper.imageOriginal).toBeUndefined()
    })

    it('returns undefined when neither image, thumbnail, nor file is available', () => {
      const helper = createHelper({})
      expect(helper.imageOriginal).toBeUndefined()
    })
  })

  describe('thumbnail', () => {
    it('returns props.value.thumbnail when provided', () => {
      const helper = createHelper({ value: { thumbnail: 'https://example.com/val-thumb.webp' } })
      expect(helper.thumbnail).toBe('https://example.com/val-thumb.webp')
    })

    it('returns undefined when no thumbnail is set', () => {
      const helper = createHelper({})
      expect(helper.thumbnail).toBeUndefined()
    })
  })

  describe('name', () => {
    it('returns props.file.name when file is provided', () => {
      const mockFile = new File([''], 'file_name.png', { type: 'image/png' })
      const helper = createHelper({ file: mockFile })
      expect(helper.name).toBe('file_name.png')
    })

    it('falls back to props.value.name when file.name is empty', () => {
      const mockFile = new File([''], '', { type: 'image/png' })
      const helper = createHelper({
        file: mockFile,
        value: { name: 'fallback_name.png' }
      })
      expect(helper.name).toBe('fallback_name.png')
    })

    it('returns props.value.name when file is absent', () => {
      const helper = createHelper({ value: { name: 'item_name.txt' } })
      expect(helper.name).toBe('item_name.txt')
    })

    it('returns empty string when no name source is provided', () => {
      const helper = createHelper({})
      expect(helper.name).toBe('')
    })
  })

  describe('size', () => {
    it('returns size from props.file', () => {
      const mockFile = new File(['hello world'], 'text.txt', { type: 'text/plain' })
      const helper = createHelper({ file: mockFile })
      expect(helper.size).toBe(mockFile.size)
    })

    it('treats file size 0 as valid and does not fall back to props.value.size', () => {
      const emptyFile = new File([], 'empty.txt', { type: 'text/plain' })
      const helper = createHelper({
        file: emptyFile,
        value: { size: 4096 }
      })
      expect(helper.size).toBe(0)
    })

    it('returns size from props.value.size including 0', () => {
      expect(createHelper({ value: { size: 4096 } }).size).toBe(4096)
      expect(createHelper({ value: { size: 0 } }).size).toBe(0)
    })

    it('normalizes NaN and Infinity to 0', () => {
      expect(createHelper({ value: { size: Number.NaN } }).size).toBe(0)
      expect(createHelper({ value: { size: Number.POSITIVE_INFINITY } }).size).toBe(0)
    })

    it('returns 0 when no size is available', () => {
      const helper = createHelper({})
      expect(helper.size).toBe(0)
    })
  })

  describe('sizeFormatted', () => {
    it('returns formatted size when size is 0 or negative', () => {
      const helper = createHelper({})
      expect(helper.sizeFormatted).toBe(new GeoIntl().sizeFile(0))

      const negativeHelper = createHelper({ value: { size: -10 } })
      expect(negativeHelper.sizeFormatted).toBe(new GeoIntl().sizeFile(-10))
    })

    it('formats bytes correctly', () => {
      const helper = createHelper({ value: { size: 512 } })
      expect(helper.sizeFormatted).toBe(new GeoIntl().sizeFile(512))
    })

    it('formats kilobytes correctly', () => {
      const helperKb = createHelper({ value: { size: 150 * 1024 } })
      expect(helperKb.sizeFormatted).toBe(new GeoIntl().sizeFile(150 * 1024))
    })

    it('formats megabytes correctly', () => {
      const helperMb = createHelper({ value: { size: 72 * 1024 * 1024 } })
      expect(helperMb.sizeFormatted).toBe(new GeoIntl().sizeFile(72 * 1024 * 1024))
    })

    it('formats gigabytes correctly', () => {
      const helperGb = createHelper({ value: { size: 1.5 * 1024 * 1024 * 1024 } })
      expect(helperGb.sizeFormatted).toBe(new GeoIntl().sizeFile(1.5 * 1024 * 1024 * 1024))
    })
  })

  describe('src', () => {
    it('returns props.value.value when provided', () => {
      const helper = createHelper({ value: { value: 'https://example.com/item.svg' } })
      expect(helper.src).toBe('https://example.com/item.svg')
    })

    it('returns undefined when no URL is provided', () => {
      const helper = createHelper({})
      expect(helper.src).toBeUndefined()
    })
  })

  describe('mediaFile', () => {
    it('returns MediaFile instance when file or source is present', () => {
      const helper = createHelper({ value: { name: 'photo.png' } })
      expect(helper.mediaFile.value).toBeDefined()
      expect(helper.mediaFile.value?.extension).toBe('png')
    })

    it('forwards MIME type to MediaFile for extensionless URLs', () => {
      const helper = createHelper({
        value: {
          value: 'https://cdn.example.com/files/12345',
          type: 'application/pdf'
        }
      })

      expect(helper.mediaFile.value?.mime).toBe('application/pdf')
      expect(helper.getIcon()).toBe(new MediaFile('doc.pdf').icon)
    })

    it('returns undefined when no source is available', () => {
      const helper = createHelper({})
      expect(helper.mediaFile.value).toBeUndefined()
    })
  })

  describe('isImage', () => {
    it('detects image when file is present', () => {
      const mockFile = new File([''], 'photo.jpg', { type: 'image/jpeg' })
      const helper = createHelper({ file: mockFile })

      expect(helper.isImage()).toBe(true)
    })

    it('detects image extension from value.value including query and hash', () => {
      const helperPng = createHelper({ value: { value: 'https://example.com/picture.png' } })
      expect(helperPng.isImage()).toBe(true)

      const helperQuery = createHelper({ value: { value: 'https://example.com/picture.jpg?w=200#preview' } })
      expect(helperQuery.isImage()).toBe(true)

      const helperWebp = createHelper({ value: { value: 'picture.webp' } })
      expect(helperWebp.isImage()).toBe(true)

      const helperPdf = createHelper({ value: { value: 'document.pdf' } })
      expect(helperPdf.isImage()).toBe(false)
    })

    it('detects image extension from name resolved via value.name', () => {
      const helper = createHelper({ value: { name: 'photo.JPEG' } })
      expect(helper.isImage()).toBe(true)
    })

    it('detects image from MIME type case-insensitively including extensionless files and URLs', () => {
      const extensionlessFile = new File([''], 'upload_tmp_123', { type: 'image/jpeg' })
      expect(createHelper({ file: extensionlessFile }).isImage()).toBe(true)
      expect(createHelper({ value: { value: 'https://cdn.example.com/img/1', type: 'IMAGE/AVIF' } }).isImage()).toBe(true)
    })

    it('prioritizes file MIME type over stale value.type', () => {
      const pdfFile = new File([''], 'doc.pdf', { type: 'application/pdf' })
      const helper = createHelper({
        file: pdfFile,
        value: { type: 'image/png' }
      })

      expect(helper.isImage()).toBe(false)
    })

    it('returns false when no source or extension matches', () => {
      const helper = createHelper({})
      expect(helper.isImage()).toBe(false)
    })
  })

  describe('get', () => {
    it('returns undefined when neither file nor value is provided', () => {
      const helper = createHelper({})
      expect(helper.get()).toBeUndefined()
    })

    it('constructs FieldFileValue from props.file', () => {
      const mockFile = new File(['hello'], 'document.pdf', { type: 'application/pdf', lastModified: 123456789 })
      const helper = createHelper({ file: mockFile })

      expect(helper.get()).toStrictEqual({
        file: mockFile,
        name: 'document.pdf',
        size: 5,
        type: 'application/pdf',
        lastModified: 123456789
      })
    })

    it('returns props.value without injecting crop: undefined when crop is absent', () => {
      const value = {
        id: 'file-123',
        name: 'remote_photo.jpg',
        value: 'https://example.com/photo.jpg',
        size: 1024
      }
      const helper = createHelper({ value })
      const result = helper.get()

      expect(result).toStrictEqual(value)
      expect('crop' in result!).toBe(false)
    })

    it('does not overwrite existing value.crop with undefined when crop coordinator is undefined', () => {
      const value: FieldFileValue = {
        id: 'file-1',
        name: 'photo.jpg',
        crop: [10, 20, 30, 40]
      }
      const helper = createHelper({ value }, createMockCrop(undefined))

      expect(helper.get()).toStrictEqual({
        id: 'file-1',
        name: 'photo.jpg',
        crop: [10, 20, 30, 40]
      })
    })

    it('merges props.file and props.value correctly', () => {
      const mockCrop = createMockCrop([0, 100, 100, 0])
      const mockFile = new File(['test-data'], 'avatar.png', { type: 'image/png', lastModified: 987654321 })
      const value = {
        id: 'user-avatar',
        value: 'blob:http://localhost/1234'
      }
      const helper = createHelper({ file: mockFile, value }, mockCrop)

      expect(helper.get()).toEqual({
        id: 'user-avatar',
        value: 'blob:http://localhost/1234',
        crop: [0, 100, 100, 0],
        file: mockFile,
        name: 'avatar.png',
        size: 9,
        type: 'image/png',
        lastModified: 987654321
      })
    })

    it('extracts file from props.value.file if props.file is omitted', () => {
      const mockFile = new File(['data'], 'nested.txt', { type: 'text/plain', lastModified: 55555 })
      const helper = createHelper({ value: { id: 42, file: mockFile } })

      expect(helper.get()).toEqual({
        id: 42,
        file: mockFile,
        name: 'nested.txt',
        size: 4,
        type: 'text/plain',
        lastModified: 55555
      })
    })

    it('includes thumbnail from props.value in returned FieldFileValue', () => {
      const helper = createHelper({
        value: {
          id: 1,
          name: 'doc.pdf',
          thumbnail: 'https://example.com/thumb.jpg'
        }
      })

      expect(helper.get()).toEqual({
        id: 1,
        name: 'doc.pdf',
        thumbnail: 'https://example.com/thumb.jpg'
      })
    })

    it('merges thumbnail with file when file is provided and value has thumbnail', () => {
      const mockFile = new File([''], 'doc.pdf', { type: 'application/pdf', lastModified: 111 })
      const helper = createHelper({
        file: mockFile,
        value: {
          thumbnail: 'https://example.com/pdf-thumb.jpg'
        }
      })

      expect(helper.get()).toEqual({
        file: mockFile,
        name: 'doc.pdf',
        size: 0,
        type: 'application/pdf',
        lastModified: 111,
        thumbnail: 'https://example.com/pdf-thumb.jpg'
      })
    })

    it('preserves size 0 and falls back to props.value metadata when File fields are empty', () => {
      const mockFile = new File([], '', { type: '', lastModified: 0 })
      const helper = createHelper({
        file: mockFile,
        value: {
          name: 'fallback.bin',
          type: 'application/octet-stream',
          lastModified: 777
        }
      })

      expect(helper.get()).toStrictEqual({
        file: mockFile,
        name: 'fallback.bin',
        size: 0,
        type: 'application/octet-stream',
        lastModified: 777
      })
    })

    it('retrieves crop from crop manager instance and does not mutate props.value', () => {
      const mockCrop = createMockCrop([10, 20, 30, 40])
      const mockFile = new File(['data'], 'photo.jpg', { type: 'image/jpeg' })
      const value: FieldFileValue = { id: 'immutable-id', name: 'old.jpg' }
      const snapshot = { ...value }
      const helper = createHelper({ file: mockFile, value }, mockCrop)

      expect(helper.get()).toEqual(expect.objectContaining({
        crop: [10, 20, 30, 40]
      }))
      expect(value).toEqual(snapshot)
    })
  })

  describe('getFile', () => {
    it('returns props.file when provided', () => {
      const mockFile = new File([''], 'file.txt', { type: 'text/plain' })
      const helper = createHelper({ file: mockFile })
      expect(helper.getFile()).toBe(mockFile)
    })

    it('returns props.value.file when props.file is absent', () => {
      const mockFile = new File([''], 'value.png', { type: 'image/png' })
      const helper = createHelper({ value: { file: mockFile } })
      expect(helper.getFile()).toBe(mockFile)
    })

    it('returns undefined when no file is provided', () => {
      const helper = createHelper({})
      expect(helper.getFile()).toBeUndefined()
    })
  })

  describe('getIcon', () => {
    it('returns mediaFile icon when file has a registered icon', () => {
      const helper = createHelper({
        value: { name: 'document.pdf' }
      })
      expect(helper.getIcon()).toBe(helper.mediaFile.value?.icon)
    })

    it('returns undefined when no file or source is provided', () => {
      const helper = createHelper({})
      expect(helper.getIcon()).toBeUndefined()
    })
  })

  describe('getSource', () => {
    it('prioritizes file over thumbnail when both are provided', () => {
      const mockFile = new File([''], 'photo.jpg')
      const helper = createTestHelper({
        file: mockFile,
        value: {
          value: 'https://example.com/file.jpg',
          name: 'photo.jpg',
          thumbnail: 'https://example.com/thumb.png'
        }
      })
      expect(helper.getSource()).toBe(mockFile)
    })

    it('falls back to thumbnail when file, src, and name are absent', () => {
      const helper = createTestHelper({
        value: {
          thumbnail: 'https://example.com/thumb.png'
        }
      })
      expect(helper.getSource()).toBe('https://example.com/thumb.png')
    })

    it('returns props.file when thumbnail is absent or empty', () => {
      const mockFile = new File([''], 'photo.jpg')
      expect(createTestHelper({ file: mockFile }).getSource()).toBe(mockFile)
      expect(createTestHelper({ file: mockFile, value: { thumbnail: '' } }).getSource()).toBe(mockFile)
    })

    it('returns props.value.file when thumbnail and props.file are absent', () => {
      const mockFile = new File([''], 'value.png')
      const helper = createTestHelper({ value: { file: mockFile } })
      expect(helper.getSource()).toBe(mockFile)
    })

    it('returns src when thumbnail and file are absent', () => {
      const helper = createTestHelper({ value: { value: 'https://example.com/file.jpg' } })
      expect(helper.getSource()).toBe('https://example.com/file.jpg')
    })

    it('returns name when thumbnail, file, and src are absent or empty', () => {
      expect(createTestHelper({ value: { name: 'avatar.webp' } }).getSource()).toBe('avatar.webp')
      expect(createTestHelper({ value: { value: '', name: 'avatar.webp' } }).getSource()).toBe('avatar.webp')
    })

    it('returns undefined when no source is available', () => {
      const helper = createTestHelper({})
      expect(helper.getSource()).toBeUndefined()
    })
  })

  describe('Multilingual, Unicode, Reactivity, and Instance Isolation', () => {
    it.each([
      { filename: 'резюме_фото.png', expectedImage: true },
      { filename: 'Học_tiếng_Việt.webp', expectedImage: true },
      { filename: '履歴書.pdf', expectedImage: false },
      { filename: '🚀_avatar.jpg', expectedImage: true }
    ])('handles multilingual and Unicode filename "$filename"', ({ filename, expectedImage }) => {
      const helper = createHelper({ value: { name: filename } })

      expect(helper.name).toBe(filename)
      expect(helper.isImage()).toBe(expectedImage)
    })

    it('reactively updates mediaFile and derived getters when reactive props change', () => {
      const props = reactive<Partial<InputFileItemPropsBasic>>({
        value: { name: 'document.pdf', size: 1024 }
      })
      const helper = createHelper(props)

      expect(helper.isImage()).toBe(false)
      expect(helper.size).toBe(1024)

      props.value = { value: 'https://example.com/photo.png', size: 2048 }

      expect(helper.isImage()).toBe(true)
      expect(helper.image).toBe('https://example.com/photo.png')
      expect(helper.size).toBe(2048)
    })

    it('isolates state across separate InputFileItemFile instances', () => {
      const first = createHelper({ value: { name: 'first.png', size: 100 } })
      const second = createHelper({ value: { name: 'second.pdf', size: 200 } })

      expect(first.name).toBe('first.png')
      expect(first.isImage()).toBe(true)
      expect(second.name).toBe('second.pdf')
      expect(second.isImage()).toBe(false)
    })
  })
})
