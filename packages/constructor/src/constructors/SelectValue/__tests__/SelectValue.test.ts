// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, ref, type App, type PropType } from 'vue'
import type { ListList } from '@dxtmisha/functional'

import { SelectValueDesign } from '../SelectValueDesign'
import type { SelectValueProps } from '../props'
import type { SelectValueClasses, SelectValueComponents, SelectValueExpose } from '../types'

const ChipInteractiveStub = defineComponent({
  props: {
    label: { type: [String, Number], default: undefined },
    value: { type: [String, Number], default: undefined },
    detail: { type: Object, default: undefined },
    iconTrailing: { type: Object, default: undefined },
    disabled: { type: Boolean, default: false }
  },
  emits: ['click'],
  setup(props, { emit }) {
    return () => h(
      'div',
      { 'class': 'test-chip', 'data-disabled': String(props.disabled) },
      [
        h('span', { class: 'test-chip-label' }, String(props.label ?? '')),
        props.iconTrailing
          ? h('button', {
              'type': 'button',
              'class': 'test-chip-remove',
              'aria-label': String(props.iconTrailing.ariaLabel ?? ''),
              'onClick': (event: MouseEvent) => emit('click', event, {
                type: 'icon-trailing',
                value: props.value,
                detail: props.detail
              })
            }, 'x')
          : null
      ]
    )
  }
})

describe('SelectValue (Integration)', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
  })

  it('emits click events from chip cancel without bubbling and updates parent selection loop', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const parentClickSpy = vi.fn()
    const emittedClick = vi.fn()
    const emittedClickLite = vi.fn()

    const SelectValueHost = defineComponent({
      props: {
        multiple: { type: Boolean, default: true },
        disabled: { type: Boolean, default: undefined },
        readonly: { type: Boolean, default: undefined },
        iconCancel: { type: String, default: 'close' },
        placeholder: { type: String, default: 'Pick items' },
        value: { type: Array as PropType<ListList>, default: () => [] }
      },
      emits: ['click', 'clickLite'],
      setup(props, { emit }) {
        const forwardEmit = (name: string, ...args: unknown[]) => {
          if (name === 'click') {
            emittedClick(...args)
          } else if (name === 'clickLite') {
            emittedClickLite(...args)
          }
          emit(name as 'click', ...(args as [MouseEvent, never]))
        }

        const design = new SelectValueDesign<
          SelectValueComponents,
          SelectValueExpose,
          SelectValueClasses,
          SelectValueProps
        >(
          'd1.selectValue',
          props as Readonly<SelectValueProps>,
          {
            emits: forwardEmit as never,
            classes: computed(() => ({
              main: { 'd1-selectValue': true },
              item: 'd1-selectValue__item',
              trailing: 'd1-selectValue__trailing'
            })),
            components: {
              chip: ChipInteractiveStub as never
            }
          } as never
        )

        return design.render()
      }
    })

    const Parent = defineComponent({
      setup() {
        const selected = ref<ListList>([
          { label: 'Vue', value: 'vue', index: 'vue', type: 'item', detail: { id: 1 } },
          { label: 'Vite', value: 'vite', index: 'vite', type: 'item', detail: { id: 2 } }
        ])

        const handleRemove = (payload: { value?: unknown }) => {
          selected.value = selected.value.filter(item => item.value !== payload.value)
        }

        return () => h('div', { onClick: parentClickSpy }, [
          h(SelectValueHost as never, {
            value: selected.value,
            onClickLite: handleRemove
          })
        ])
      }
    })

    const app = createApp(Parent)
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    const firstRemove = container.querySelector<HTMLButtonElement>('.test-chip-remove')
    expect(firstRemove?.getAttribute('aria-label')).toBe('Cancel')
    firstRemove?.click()
    await nextTick()

    expect(parentClickSpy).not.toHaveBeenCalled()
    expect(emittedClick).toHaveBeenCalledTimes(1)
    expect(emittedClickLite).toHaveBeenCalledWith(expect.objectContaining({
      type: 'icon-trailing',
      value: 'vue',
      detail: { id: 1 }
    }))
    expect(container.querySelectorAll('.test-chip').length).toBe(1)
    expect(container.textContent).toContain('Vite')

    container.querySelector<HTMLButtonElement>('.test-chip-remove')?.click()
    await nextTick()
    expect(container.querySelectorAll('.test-chip').length).toBe(0)
    expect(container.textContent).toBe('Pick items')
  })

  it('hides cancel button when disabled, readonly, or iconCancel is omitted', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const disabled = ref(true)
    const readonly = ref(false)
    const iconCancel = ref<string | undefined>('close')

    const SelectValueHost = defineComponent({
      props: {
        multiple: { type: Boolean, default: true },
        disabled: { type: Boolean, default: undefined },
        readonly: { type: Boolean, default: undefined },
        iconCancel: { type: String, default: undefined },
        value: { type: Array as PropType<ListList>, default: () => [] }
      },
      setup(props) {
        const design = new SelectValueDesign<
          SelectValueComponents,
          SelectValueExpose,
          SelectValueClasses,
          SelectValueProps
        >(
          'd1.selectValue',
          props as Readonly<SelectValueProps>,
          {
            classes: computed(() => ({
              main: { 'd1-selectValue': true },
              item: 'd1-selectValue__item',
              trailing: 'd1-selectValue__trailing'
            })),
            components: {
              chip: ChipInteractiveStub as never
            }
          } as never
        )

        return design.render()
      }
    })

    const Component = defineComponent({
      setup() {
        return () => h(SelectValueHost as never, {
          multiple: true,
          disabled: disabled.value,
          readonly: readonly.value,
          iconCancel: iconCancel.value,
          value: [{ label: 'Locked', value: 'locked', index: 'locked', type: 'item' }]
        })
      }
    })

    const app = createApp(Component)
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    expect(container.querySelector('.test-chip-remove')).toBeNull()

    disabled.value = false
    readonly.value = true
    await nextTick()
    expect(container.querySelector('.test-chip-remove')).toBeNull()

    readonly.value = false
    iconCancel.value = undefined
    await nextTick()
    expect(container.querySelector('.test-chip-remove')).toBeNull()
  })
})
