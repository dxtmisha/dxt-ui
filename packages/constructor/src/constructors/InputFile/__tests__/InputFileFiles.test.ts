// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'

import type { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import { InputFileFiles } from '../InputFileFiles'
import type { InputFileValue } from '../basicTypes'
import type { InputFileProps } from '../props'

describe('InputFileFiles', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  const create = (initial: InputFileProps = { multiple: true }, value?: unknown) => {
    const props = reactive<InputFileProps>(initial)
    const item = ref(value)
    const field = { item } as unknown as FieldValueInclude<InputFileValue>
    const files = new InputFileFiles(props, () => field, 'field')

    return { files, item, props }
  }

  const file = (name: string, type = 'text/plain') => new File(['data'], name, { type, lastModified: 5 })

  it.each([
    ['undefined', undefined],
    ['null', null],
    ['a string', 'photo.png'],
    ['an object', { name: 'photo.png' }]
  ])('treats %s as an empty list', (_, value) => {
    const { files } = create({ multiple: true }, value)

    expect(files.list).toEqual([])
    expect(files.hasFiles()).toBe(false)
  })

  it('creates items with the file data and unique identifiers', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(1000))
    const { files } = create()
    const first = file('first.txt')

    const result = files.add([first, file('second.txt')])

    expect(result.added[0]).toEqual({
      id: `field-${(1000).toString(36)}-0`,
      name: 'first.txt',
      size: 4,
      type: 'text/plain',
      lastModified: 5,
      file: first
    })
    expect(result.added[1]?.id).toBe(`field-${(1000).toString(36)}-1`)
  })

  it('appends files to a new list without changing the current one', () => {
    const current = [{ id: 1, name: 'saved.txt' }]
    const { files } = create({ multiple: true }, current)

    const { list, added, rejected } = files.add([file('new.txt')])

    expect(list.map(item => item.name)).toEqual(['saved.txt', 'new.txt'])
    expect(added).toHaveLength(1)
    expect(rejected).toEqual([])
    expect(current).toHaveLength(1)
  })

  it('replaces the file in single mode and rejects the extra ones', () => {
    const { files } = create({ multiple: false }, [{ id: 1, name: 'saved.txt' }])
    const extra = file('extra.txt')

    const { list, rejected } = files.add([file('new.txt'), extra])

    expect(list.map(item => item.name)).toEqual(['new.txt'])
    expect(rejected).toEqual([extra])
  })

  it.each([
    ['below the limit', 3, ['a', 'b'], []],
    ['exactly at the limit', 2, ['a'], ['b']],
    ['already over the limit', 1, [], ['a', 'b']],
    ['without a limit for 0', 0, ['a', 'b'], []],
    ['with a string limit', '2', ['a'], ['b']]
  ])('applies maxlength %s', (_, maxlength, accepted, refused) => {
    const { files } = create({ multiple: true, maxlength: maxlength as number }, [{ id: 1, name: 'saved' }])

    const { added, rejected } = files.add([file('a'), file('b')])

    expect(added.map(item => item.name)).toEqual(accepted)
    expect(rejected.map(item => item.name)).toEqual(refused)
  })

  it('returns items of the current list by identifier', () => {
    const { files } = create({ multiple: true }, [{ id: 1, name: 'first' }, { id: 2, name: 'second' }])

    expect(files.getByItems([{ id: 2 }])).toEqual([{ id: 2, name: 'second' }])
  })

  it.each([
    ['the file MIME type', { type: 'text/plain', file: new File([''], 'a.png', { type: 'image/png' }) }, true],
    ['the item MIME type in any case', { type: 'IMAGE/JPEG' }, true],
    ['a text type', { type: 'text/plain' }, false],
    ['no type', { name: 'photo.png' }, false]
  ])('detects images by %s', (_, item, expected) => {
    expect(create().files.isImage(item)).toBe(expected)
  })

  it('removes only the passed item among equal identifiers', () => {
    const { files, item } = create({ multiple: true }, [{ id: 1, name: 'first' }, { id: 1, name: 'copy' }])

    const list = files.remove((item.value as InputFileValue)[1]!)

    expect(list?.map(entry => entry.name)).toEqual(['first'])
  })

  it('removes an item by identifier when the reference is outdated', () => {
    const { files } = create({ multiple: true }, [{ id: 1, name: 'first' }, { id: 2, name: 'second' }])

    expect(files.remove({ id: 1 })?.map(item => item.name)).toEqual(['second'])
  })

  it('does not remove anything for an unknown item', () => {
    const { files } = create({ multiple: true }, [{ name: 'without identifier' }])

    expect(files.remove({ name: 'without identifier' })).toBeUndefined()
    expect(files.remove({ id: 404 })).toBeUndefined()
  })

  it('saves crop coordinates in a copy of the item', () => {
    const current = [{ id: 1, name: 'first' }, { id: 2, name: 'second' }]
    const { files } = create({ multiple: true }, current)

    const result = files.setCrop({ id: 2 }, [1, 2, 3, 4])

    expect(result?.index).toBe(1)
    expect(result?.list[1]).toEqual({ id: 2, name: 'second', crop: [1, 2, 3, 4] })
    expect(current[1]).toEqual({ id: 2, name: 'second' })
    expect(files.setCrop({ id: 404 }, [1, 2, 3, 4])).toBeUndefined()
  })
})
