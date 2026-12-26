// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, shallowRef, type App, type PropType } from 'vue'
import type { ListList } from '@dxtmisha/functional'

import { SelectValueDesign } from '../SelectValueDesign'
import type { SelectValueProps } from '../props'
import type { SelectValueClasses, SelectValueComponents, SelectValueExpose } from '../types'

const ChipStub = defineComponent({
  props: {
    label: { type: [String, Number], default: undefined },
    value: { type: [String, Number], default: undefined },
    icon: { type: [String, Object], default: undefined },
    iconAttrs: { type: Object, default: undefined },
    iconTrailing: { type: Object, default: undefined },
    disabled: { type: Boolean, default: undefined }
  },
  emits: ['click'],
  setup(props, { emit }) {
    return () => h('button', {
      'type': 'button',
      'class': 'd1-chip',
      'data-value': String(props.value ?? ''),
      'data-icon': props.icon ? String(props.icon) : '',
      'data-icon-attrs': props.iconAttrs ? JSON.stringify(props.iconAttrs) : '',
      'data-trailing': props.iconTrailing ? String(props.iconTrailing.icon ?? '') : '',
      'data-trailing-aria': props.iconTrailing ? String(props.iconTrailing.ariaLabel ?? '') : '',
      'data-disabled': String(Boolean(props.disabled)),
      'onClick': (event: MouseEvent) => emit('click', event, { type: 'cancel', value: props.value })
    }, String(props.label ?? ''))
  }
})

describe('SelectValueDesign', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
  })

  const mountDesign = (props: SelectValueProps, withChip = true) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const emitsSpy = vi.fn()
    const exposedRef = shallowRef<SelectValueExpose>()

    const Component = defineComponent({
      props: {
        placeholder: { type: String, default: undefined },
        value: { type: Array as PropType<ListList>, default: undefined },
        multiple: { type: Boolean, default: false },
        iconShow: { type: Boolean, default: false },
        iconCancel: { type: [String, Object, null] as PropType<SelectValueProps['iconCancel']>, default: undefined },
        iconAttrs: { type: Object as PropType<SelectValueProps['iconAttrs']>, default: undefined },
        chipAttrs: { type: Object as PropType<SelectValueProps['chipAttrs']>, default: undefined },
        textCancel: { type: String, default: undefined },
        disabled: { type: Boolean, default: undefined },
        readonly: { type: Boolean, default: undefined }
      },
      setup(componentProps, { expose }) {
        const design = new SelectValueDesign<
          SelectValueComponents,
          SelectValueExpose,
          SelectValueClasses,
          SelectValueProps
        >(
          'd1.selectValue',
          componentProps as Readonly<SelectValueProps>,
          {
            emits: emitsSpy as never,
            classes: computed(() => ({
              main: { 'd1-selectValue': true },
              item: 'd1-selectValue__item',
              trailing: 'd1-selectValue__trailing'
            })),
            components: withChip
              ? { chip: ChipStub as never }
              : {}
          } as never
        )

        const exposed = design.expose()
        exposedRef.value = exposed
        expose(exposed)
        return design.render()
      }
    })

    const app = createApp({
      render: () => h(Component as never, props as never)
    })
    app.mount(container)
    mountedApps.push({ app, container })

    return { container, emitsSpy, exposedRef }
  }

  it('binds elementHtml ref and initializes classes and expose', async () => {
    const view = mountDesign({ placeholder: 'Select item' })
    await nextTick()

    expect(view.exposedRef.value?.elementHtml?.value).toBeInstanceOf(HTMLDivElement)
    expect(view.container.firstElementChild).toBe(view.exposedRef.value?.elementHtml?.value)
  })

  it('renders placeholder, single value (including 0, "0", "false", "null"), and skips NaN/empty', async () => {
    const placeholderView = mountDesign({ placeholder: 'Select item' })
    await nextTick()
    expect(placeholderView.container.textContent).toBe('Select item')
    expect(placeholderView.container.firstElementChild?.classList.contains('d1-selectValue--placeholder')).toBe(true)

    const zeroView = mountDesign({ value: [{ label: 0 as unknown as string, value: 0, index: '0', type: 'item' }] })
    await nextTick()
    expect(zeroView.container.textContent).toBe('0')

    const zeroStringView = mountDesign({ value: [{ label: '0', value: 0, index: '0', type: 'item' }] })
    await nextTick()
    expect(zeroStringView.container.textContent).toBe('0')

    const falseStringView = mountDesign({ value: [{ label: 'false', value: 'false', index: 'f', type: 'item' }] })
    await nextTick()
    expect(falseStringView.container.textContent).toBe('false')

    const nullStringView = mountDesign({ value: [{ label: 'null', value: 'null', index: 'n', type: 'item' }] })
    await nextTick()
    expect(nullStringView.container.textContent).toBe('null')

    const nanView = mountDesign({ value: [{ label: Number.NaN as unknown as string, value: Number.NaN, index: 'nan', type: 'item' }] })
    await nextTick()
    expect(nanView.container.textContent).toBe('')
  })

  it('renders multiple chips with unique fallback keys and avoids undefined clobbering of chipAttrs', async () => {
    const view = mountDesign({
      multiple: true,
      iconShow: true,
      iconCancel: 'close',
      iconAttrs: { size: 'sm' },
      textCancel: 'Remove',
      chipAttrs: {
        disabled: true,
        icon: 'default-icon',
        iconAttrs: { active: true }
      },
      value: [
        { label: 'Alpha', value: 'a', icon: 'star', index: 'a', type: 'item' },
        { value: 'beta', index: 'beta', type: 'item' },
        { label: 'Gamma', index: 'gamma', type: 'item' }
      ]
    })
    await nextTick()

    const chips = view.container.querySelectorAll('.d1-chip')
    expect(chips.length).toBe(3)
    expect(chips[0]?.textContent).toBe('Alpha')
    expect(chips[0]?.getAttribute('data-icon')).toBe('star')
    expect(chips[0]?.getAttribute('data-disabled')).toBe('true')
    expect(chips[0]?.getAttribute('data-trailing')).toBe('close')
    expect(chips[0]?.getAttribute('data-trailing-aria')).toBe('Remove')
    expect(JSON.parse(chips[0]?.getAttribute('data-icon-attrs') ?? '{}')).toEqual({
      active: true,
      size: 'sm'
    })

    expect(chips[1]?.textContent).toBe('beta')
    expect(chips[1]?.getAttribute('data-icon')).toBe('default-icon')
    expect(chips[1]?.getAttribute('data-value')).toBe('beta')

    expect(chips[2]?.textContent).toBe('Gamma')
  })

  it('falls back to item.value when label is missing in both single and multiple modes without chip', async () => {
    const valueFallbackView = mountDesign({
      value: [{ value: 'fallback-val', index: 'fb', type: 'item' }]
    })
    await nextTick()
    expect(valueFallbackView.container.textContent).toBe('fallback-val')

    const multiNoChipView = mountDesign({
      multiple: true,
      value: [
        { value: 'first', index: 'first', type: 'item' },
        { label: 0 as unknown as string, value: 0, index: '0', type: 'item' }
      ]
    }, false)
    await nextTick()
    expect(multiNoChipView.container.textContent).toBe('first0')

    const emptyView = mountDesign({ value: [] })
    await nextTick()
    expect(emptyView.container.textContent).toBe('')
    expect(emptyView.container.firstElementChild?.classList.contains('d1-selectValue--placeholder')).toBe(false)
  })

  it('falls back to item.value when item.label is an empty string in single and multiple modes', async () => {
    const singleView = mountDesign({
      value: [{ label: '', value: 'fallback-val', index: 'fb', type: 'item' }]
    })
    await nextTick()
    expect(singleView.container.textContent).toBe('fallback-val')

    const multipleView = mountDesign({
      multiple: true,
      value: [{ label: '', value: 'chip-fallback', index: 'cf', type: 'item' }]
    })
    await nextTick()
    expect(multipleView.container.querySelector('.d1-chip')?.textContent).toBe('chip-fallback')
  })
})
