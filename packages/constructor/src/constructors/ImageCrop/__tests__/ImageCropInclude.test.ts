// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect, vi } from 'vitest'
import { h, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { ImageCropInclude } from '../ImageCropInclude'

describe('ImageCropInclude', () => {
  it('should resolve binds from imageCropAttrs without ref injection and render component', () => {
    const mockComp = vi.fn(() => h('div', { class: 'mock-image-crop' }))
    const include = new ImageCropInclude(
      {
        imageCropAttrs: {
          alt: 'Avatar crop',
          disabled: true,
          readonly: false,
          value: [0, 0, 0, 0]
        }
      },
      new DesignName('parent.class'),
      {
        is: () => true,
        get: () => mockComp,
        render: (_name: string, props: Record<string, unknown>, children: unknown, index?: string) => [
          h(mockComp, { ...props, key: index }, children as never)
        ]
      } as never
    )

    expect(include.is).toBe(true)
    expect(include.binds.value.ref).toBeUndefined()
    expect(include.binds.value.class).toBe('parent-class__imageCrop')
    expect(include.binds.value.alt).toBe('Avatar crop')
    expect(include.binds.value.disabled).toBe(true)
    expect(include.binds.value.readonly).toBe(false)
    expect(include.binds.value.value).toEqual([0, 0, 0, 0])

    const rendered = include.render()
    expect(rendered).toHaveLength(1)
  })

  it('should preserve falsy boundary values and react to imageCropAttrs updates', () => {
    const props = reactive<{
      imageCropAttrs?: {
        alt?: string
        disabled?: boolean
        readonly?: boolean
      }
    }>({
      imageCropAttrs: {
        alt: '',
        disabled: false,
        readonly: false
      }
    })
    const include = new ImageCropInclude(props, new DesignName('parent.box'))

    expect(include.binds.value.alt).toBe('')
    expect(include.binds.value.disabled).toBe(false)
    expect(include.binds.value.readonly).toBe(false)
    expect(include.render()).toEqual([])

    props.imageCropAttrs = {
      alt: 'Updated',
      disabled: true,
      readonly: true
    }

    expect(include.binds.value.alt).toBe('Updated')
    expect(include.binds.value.disabled).toBe(true)
    expect(include.binds.value.readonly).toBe(true)
  })
})
