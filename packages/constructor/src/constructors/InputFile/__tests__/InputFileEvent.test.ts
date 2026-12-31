// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { reactive, ref } from 'vue'

import type { FieldEventInclude } from '../../../classes/Field/FieldEventInclude'
import type { FieldValueInclude } from '../../../classes/Field/FieldValueInclude'
import type { InputFileDropzoneInclude } from '../../InputFileDropzone'
import { InputFileEvent } from '../InputFileEvent'
import { InputFileFiles } from '../InputFileFiles'
import type { InputFileValue } from '../basicTypes'
import type { InputFileProps } from '../props'

describe('InputFileEvent', () => {
  const create = (initial: InputFileProps = { multiple: true }, value: InputFileValue = []) => {
    const props = reactive<InputFileProps>(initial)
    const item = ref<InputFileValue>(value)
    const open = vi.fn()
    const emits = vi.fn()
    const focusItem = vi.fn()
    const onValue = vi.fn((list: InputFileValue) => {
      item.value = list
    })
    const files = new InputFileFiles(props, () => ({ item } as unknown as FieldValueInclude<InputFileValue>), 'id')
    const event = new InputFileEvent(
      () => ({ expose: { open } } as unknown as InputFileDropzoneInclude),
      () => ({
        isEnabled: () => !props.disabled && !props.readonly,
        onValue
      } as unknown as FieldEventInclude),
      () => files,
      focusItem,
      emits
    )

    return { event, item, open, emits, onValue, focusItem }
  }

  const file = (name: string) => new File(['data'], name)

  it('updates the value before emitting add with the items of that value', () => {
    const { event, item, emits, onValue } = create()

    event.onAdd([file('a.txt')])

    expect(onValue.mock.invocationCallOrder[0]).toBeLessThan(emits.mock.invocationCallOrder[0]!)
    expect(emits).toHaveBeenCalledExactlyOnceWith('add', [item.value[0]])
    expect(emits.mock.calls[0]?.[1][0]).toBe(item.value[0])
  })

  it('reports files over the limit after adding the rest', () => {
    const { event, emits } = create({ multiple: true, maxlength: 1 })
    const extra = file('b.txt')

    event.onAdd([file('a.txt'), extra])

    expect(emits.mock.calls.map(([name]) => name)).toEqual(['add', 'reject'])
    expect(emits).toHaveBeenLastCalledWith('reject', [extra])
  })

  it('keeps the value untouched when nothing fits', () => {
    const { event, emits, onValue } = create({ multiple: true, maxlength: 1 }, [{ id: 1 }])

    event.onAdd([file('a.txt')])

    expect(onValue).not.toHaveBeenCalled()
    expect(emits).toHaveBeenCalledExactlyOnceWith('reject', [expect.any(File)])
  })

  it('removes an existing file and emits delete once', () => {
    const { event, item, emits } = create({ multiple: true }, [{ id: 1 }, { id: 2 }])
    const removed = item.value[0]!

    event.onDelete(removed)
    event.onDelete(removed)

    expect(item.value).toEqual([{ id: 2 }])
    expect(emits).toHaveBeenCalledExactlyOnceWith('delete', removed)
  })

  it('asks to focus the position of the removed or retried file', () => {
    const { event, item, focusItem } = create({ multiple: true }, [{ id: 1 }, { id: 2 }])

    event.onRetry(item.value[1]!)
    event.onDelete(item.value[1]!)
    event.onDelete({ id: 404 })

    expect(focusItem.mock.calls).toEqual([[1], [1]])
  })

  it('keeps the focus position when the retry handler replaces an item without an identifier', () => {
    const { event, item, emits, focusItem } = create({ multiple: true }, [{ name: 'first.txt' }, { name: 'second.txt' }])

    emits.mockImplementation(() => {
      item.value = [item.value[0]!, { name: 'second.txt', status: 'uploading' }]
    })
    event.onRetry(item.value[1]!)

    expect(focusItem).toHaveBeenCalledWith(1)
  })

  it('saves the crop area and emits the changed item of the new value', () => {
    const { event, item, emits } = create({ multiple: true }, [{ id: 1 }])

    event.onCrop(item.value[0]!, [1, 2, 3, 4])

    expect(item.value[0]?.crop).toEqual([1, 2, 3, 4])
    expect(emits).toHaveBeenCalledExactlyOnceWith('crop', item.value[0])
  })

  it('ignores a crop of a file that is no longer listed', () => {
    const { event, emits, onValue } = create({ multiple: true }, [{ id: 1 }])

    event.onCrop({ id: 404 }, [1, 2, 3, 4])

    expect(onValue).not.toHaveBeenCalled()
    expect(emits).not.toHaveBeenCalled()
  })

  it('emits retry and opens the file dialog while enabled', () => {
    const { event, open, emits } = create()

    event.onRetry({ id: 1 })
    event.open()

    expect(emits).toHaveBeenCalledExactlyOnceWith('retry', { id: 1 })
    expect(open).toHaveBeenCalledTimes(1)
  })

  it.each(['disabled', 'readonly'] as const)('does nothing while %s', (state) => {
    const { event, item, open, emits, onValue } = create({ [state]: true }, [{ id: 1 }])

    event.onAdd([file('a.txt')])
    event.onDelete(item.value[0]!)
    event.onCrop(item.value[0]!, [1, 2, 3, 4])
    event.onRetry(item.value[0]!)
    event.open()

    expect(onValue).not.toHaveBeenCalled()
    expect(emits).not.toHaveBeenCalled()
    expect(open).not.toHaveBeenCalled()
  })

  it('passes files rejected by the drop zone to the emit', () => {
    const { event, emits } = create()
    const rejected = [file('big.txt')]

    event.onReject(rejected)

    expect(emits).toHaveBeenCalledExactlyOnceWith('reject', rejected)
  })
})
