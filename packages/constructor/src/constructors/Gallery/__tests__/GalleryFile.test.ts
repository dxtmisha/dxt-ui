import { beforeAll, describe, expect, it } from 'vitest'
import { registerFileIcons } from '@dxtmisha/media/files'

import { GalleryFile } from '../GalleryFile'

describe('GalleryFile', () => {
  beforeAll(() => registerFileIcons())

  it('recognizes files by the extension of the path only', () => {
    expect(GalleryFile.is({ image: '/a/Report.PDF?x=1#2' })).toBe(true)
    expect(GalleryFile.is({ image: 'https://site.com/a.zip' })).toBe(true)
    expect(GalleryFile.is({ image: 'https://site.com/photo?name=a.pdf' })).toBe(false)
    expect(GalleryFile.is({ image: 'https://picsum.photos/id/10/1600/1000' })).toBe(false)
    expect(GalleryFile.is({ image: 'photo.svg' })).toBe(false)
    expect(GalleryFile.is({ image: 'photo.avif' })).toBe(false)
    expect(GalleryFile.is()).toBe(false)
  })

  it('takes the icon and the name of the file from MediaFile', () => {
    expect(GalleryFile.getIcon({ image: 'a.pdf' })).toBeTruthy()
    expect(GalleryFile.getIcon({ image: 'a.pdf' })).not.toBe(GalleryFile.getIcon({ image: 'a.zip' }))
    expect(GalleryFile.getIcon({ image: 'a.png' })).toBeUndefined()
    expect(GalleryFile.getName({ image: '/files/My%20report.pdf?v=2' })).toBe('My report.pdf')
  })

  it('prefers download and falls back to the file itself', () => {
    expect(GalleryFile.getDownload({ image: 'a.pdf' })).toBe('a.pdf')
    expect(GalleryFile.getDownload({ image: 'a.pdf', download: 'b.zip' })).toBe('b.zip')
    expect(GalleryFile.getDownload({ image: 'a.png' })).toBeUndefined()
  })

  it('gives files without a preview an icon thumbnail', () => {
    const list = [{ image: 'a.pdf' }, { image: 'b.pdf', thumbnail: 'b.png' }, { image: 'c.png' }]

    expect(GalleryFile.getThumbnails(list)?.map(item => item.thumbnail))
      .toEqual([GalleryFile.getIcon(list[0]), 'b.png', undefined])
  })
})
