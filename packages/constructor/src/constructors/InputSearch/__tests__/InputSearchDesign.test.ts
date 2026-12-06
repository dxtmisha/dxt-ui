// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, ref, type App } from 'vue'

import { InputSearch } from '../InputSearch'
import { InputSearchDesign } from '../InputSearchDesign'
import type { InputSearchProps } from '../props'
import type { InputSearchClasses, InputSearchComponents, InputSearchExpose } from '../types'

const FieldStub = defineComponent({
  inheritAttrs: false,
  props: {
    loading: { type: Boolean, default: false },
    validationMessage: { type: String, default: undefined },
    value: { type: String, default: undefined }
  },
  setup(props, { attrs, slots }) {
    return () => h(
      'div',
      {
        'class': ['d1-field', attrs.class],
        'style': attrs.style,
        'data-custom': attrs['data-custom'],
        'data-loading': String(props.loading),
        'data-validation': props.validationMessage
      },
      [
        slots.label ? h('div', { class: 'slot-label' }, slots.label({})) : null,
        slots.prefix ? h('div', { class: 'slot-prefix' }, slots.prefix({})) : null,
        slots.default
          ? slots.default({
              id: 'field-input-id',
              className: 'd1-field__input',
              classHidden: 'd1-field__hidden',
              classForFocus: 'd1-field__focus',
              binds: {
                'id': 'field-input-id',
                'class': 'd1-field__input',
                'data-input': 'field-input-id',
                'aria-describedby': 'field-msg'
              }
            })
          : null,
        slots.suffix ? h('div', { class: 'slot-suffix' }, slots.suffix({})) : null,
        slots.caption ? h('div', { class: 'slot-caption' }, slots.caption({})) : null
      ]
    )
  }
})

describe('InputSearchDesign', () => {
  const mountedApps: Array<{ app: App, container: HTMLElement }> = []

  afterEach(() => {
    while (mountedApps.length > 0) {
      const entry = mountedApps.pop()
      entry?.app.unmount()
      entry?.container.remove()
    }
    vi.restoreAllMocks()
  })

  it('renders Field with search input, forwards slots, merges attrs/classes/styles, and exposes full API', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const exposedRef = ref<InputSearchExpose | undefined>()

    const Component = defineComponent({
      inheritAttrs: false,
      props: {
        value: { type: String, default: 'shoes' },
        validationMessage: { type: String, default: 'Required field' },
        type: { type: String, default: 'search' }
      },
      setup(props, { expose }) {
        const design = new InputSearchDesign<
          InputSearchComponents,
          InputSearchExpose,
          InputSearchClasses,
          InputSearchProps
        >(
          'd1.inputSearch',
          props as Readonly<InputSearchProps>,
          {
            classes: computed(() => ({
              main: { 'd1-inputSearch': true }
            })),
            styles: computed(() => ({
              '--search-gap': '8px'
            })),
            components: {
              field: FieldStub as never
            }
          } as never
        )

        expose(design.expose())
        return design.render()
      }
    })

    const app = createApp({
      render: () => h(
        Component as never,
        {
          'ref': exposedRef,
          'data-custom': 'search-attr'
        },
        {
          label: () => h('span', 'Search label'),
          prefix: () => h('span', 'tag:'),
          suffix: () => h('span', 'K'),
          caption: () => h('span', 'Hint text')
        }
      )
    })
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    const field = container.querySelector<HTMLDivElement>('.d1-field')
    expect(field?.classList.contains('d1-inputSearch')).toBe(true)
    expect(field?.getAttribute('data-custom')).toBe('search-attr')
    expect(field?.getAttribute('data-validation')).toBe('Required field')
    expect(field?.style.getPropertyValue('--search-gap')).toBe('8px')

    expect(container.querySelector('.slot-label')?.textContent).toBe('Search label')
    expect(container.querySelector('.slot-prefix')?.textContent).toBe('tag:')
    expect(container.querySelector('.slot-suffix')?.textContent).toBe('K')
    expect(container.querySelector('.slot-caption')?.textContent).toBe('Hint text')

    const input = container.querySelector<HTMLInputElement>('input[data-input="field-input-id"]')
    expect(input).not.toBeNull()
    expect(input?.getAttribute('id')).toBe('field-input-id')
    expect(input?.getAttribute('type')).toBe('search')
    expect(input?.getAttribute('aria-describedby')).toBe('field-msg')
    expect(input?.value).toBe('shoes')

    expect(exposedRef.value?.getValue()).toBe('shoes')
    expect(exposedRef.value?.checkValidity()).toBe(false)
    expect(exposedRef.value?.getValidationMessage()).toBe('Required field')
    expect(exposedRef.value?.isChanged()).toBe(true)

    exposedRef.value?.setValue('boots')
    await nextTick()
    expect(exposedRef.value?.getValue()).toBe('boots')
    expect(input?.value).toBe('boots')

    exposedRef.value?.clear()
    await nextTick()
    expect(exposedRef.value?.getValue()).toBeUndefined()
  })

  it('exposes public renderInput method and supports ItemConstructor dependency injection', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    let capturedDesign!: InputSearchDesign<
      InputSearchComponents,
      InputSearchExpose,
      InputSearchClasses,
      InputSearchProps
    >
    const customSpy = vi.fn()

    class CustomInputSearch extends InputSearch {
      override get binds() {
        customSpy()
        return {
          ...super.binds,
          'data-custom-item': 'yes'
        }
      }
    }

    const Component = defineComponent({
      setup() {
        capturedDesign = new InputSearchDesign<
          InputSearchComponents,
          InputSearchExpose,
          InputSearchClasses,
          InputSearchProps
        >(
          'd1.inputSearch',
          { value: 'injected' } as Readonly<InputSearchProps>,
          {
            classes: computed(() => ({
              main: { 'd1-inputSearch': true }
            })),
            components: {
              field: FieldStub as never
            }
          } as never,
          CustomInputSearch
        )

        return capturedDesign.render()
      }
    })

    const app = createApp({ render: () => h(Component) })
    app.mount(container)
    mountedApps.push({ app, container })
    await nextTick()

    expect(customSpy).toHaveBeenCalled()
    expect(container.querySelector('input[data-custom-item="yes"]')).not.toBeNull()

    const directNodes = capturedDesign.renderInput({
      id: 'direct-id',
      className: 'direct-class',
      classHidden: 'hidden',
      classForFocus: 'focus',
      binds: {
        'id': 'direct-id',
        'class': 'direct-class',
        'data-input': 'direct-id'
      }
    })
    expect(directNodes).toHaveLength(1)
    expect(directNodes[0]?.type).toBe('input')
    expect(directNodes[0]?.props?.['data-custom-item']).toBe('yes')
    expect(directNodes[0]?.props?.id).toBe('direct-id')
  })
})
