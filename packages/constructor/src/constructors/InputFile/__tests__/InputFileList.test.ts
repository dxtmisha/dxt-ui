// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, reactive, type VNode } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import type { InputFileEvent } from '../InputFileEvent'
import type { InputFileFiles } from '../InputFileFiles'
import { InputFileList } from '../InputFileList'
import type { InputFileValue } from '../basicTypes'
import type { InputFileProps } from '../props'
import type { InputFileComponents } from '../types'

describe('InputFileList', () => {
  const Item = defineComponent({ setup: () => () => null })

  const create = (initial: InputFileProps, list: InputFileValue) => {
    const props = reactive<InputFileProps>(initial)
    const items = reactive<InputFileValue>(list)
    const event = {
      onCrop: vi.fn(),
      onDelete: vi.fn(),
      onRetry: vi.fn()
    }
    const include = new InputFileList(
      props,
      new DesignName('d1.inputFile'),
      new DesignComponents<InputFileComponents, InputFileProps>({ inputFileItem: Item } as never),
      () => event as unknown as InputFileEvent,
      () => ({
        get list() {
          return items
        },
        hasFiles: () => items.length > 0,
        isImage: (item: { type?: string }) => item.type === 'image/png'
      } as unknown as InputFileFiles)
    )
    const render = () => include.render() as VNode[]

    return { include, items, event, render }
  }

  it('renders nothing for an empty list', () => {
    const { include, render } = create({}, [])

    expect(include.is).toBe(false)
    expect(render()).toEqual([])
  })

  it('renders one keyed list item per file with the shared state', () => {
    const { render } = create(
      { appearance: 'tile', disabled: true, confirmDelete: false },
      [{ id: 1, name: 'a', status: 'error' }, { id: 2, name: 'b', loading: true }]
    )

    const nodes = render()

    expect(nodes.map(node => node.key)).toEqual([
      expect.stringContaining('inputFileItem-1'),
      expect.stringContaining('inputFileItem-2')
    ])
    expect(nodes[0]?.props).toMatchObject({
      appearance: 'tile',
      disabled: true,
      confirmDelete: false,
      role: 'listitem',
      tabindex: -1,
      class: 'd1-inputFile__item',
      status: 'error'
    })
    expect(nodes[1]?.props).toMatchObject({ loading: true })
  })

  it('keeps the generated key of an item without an identifier', () => {
    const { items, render } = create({}, [{ name: 'a' }, { name: 'b' }])

    const [first, second] = render().map(node => node.key)

    items.splice(0, 1)

    expect(first).not.toBe(second)
    expect(render().map(node => node.key)).toEqual([second])
  })

  it.each([
    ['crop is enabled and the file is an image', true, 'image/png', true],
    ['crop is enabled and the file is not an image', true, 'text/plain', false],
    ['crop is not enabled', undefined, 'image/png', false]
  ])('passes the crop flag when %s', (_, crop, type, expected) => {
    const { render } = create({ crop }, [{ id: 1, type }])

    expect(render()[0]?.props?.crop).toBe(expected)
  })

  it('binds item events to the file they belong to', () => {
    const { items, event, render } = create({}, [{ id: 1 }, { id: 2 }])

    const props = render()[1]?.props as Record<string, (...parameters: unknown[]) => void>

    props.onDelete?.()
    props.onRetry?.()
    props.onCrop?.({ crop: [1, 2, 3, 4] })

    expect(event.onDelete).toHaveBeenCalledExactlyOnceWith(items[1])
    expect(event.onRetry).toHaveBeenCalledExactlyOnceWith(items[1])
    expect(event.onCrop).toHaveBeenCalledExactlyOnceWith(items[1], [1, 2, 3, 4])
  })

  it('merges custom item attributes from inputFileItemAttrs', () => {
    const { render } = create({ inputFileItemAttrs: { iconDelete: 'trash', class: 'custom' } }, [{ id: 1 }])

    expect(render()[0]?.props).toMatchObject({
      iconDelete: 'trash',
      class: 'd1-inputFile__item custom'
    })
  })
})
