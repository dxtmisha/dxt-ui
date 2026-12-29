// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import { InputCountryDesign } from '../InputCountryDesign'
import type { InputCountryProps } from '../props'
import type { InputCountryClasses, InputCountryComponents, InputCountryExpose } from '../types'

const mountedContainers: HTMLElement[] = []

const InteractiveField = defineComponent({
  name: 'InteractiveField',
  inheritAttrs: false,
  props: {
    icon: [String, Object],
    label: [String, Number]
  },
  setup(componentProps, { slots }) {
    return () => h(
      'div',
      {
        'class': 'interactive-field',
        'data-icon': typeof componentProps.icon === 'string' ? componentProps.icon : ''
      },
      slots.default?.({
        id: 'interactive-country-input',
        className: 'interactive-input',
        classHidden: 'interactive-hidden',
        classForFocus: 'interactive-focus',
        binds: { id: 'interactive-country-input' }
      })
    )
  }
})

const InteractiveMenu = defineComponent({
  name: 'InteractiveMenu',
  props: {
    list: { type: Array, default: () => [] },
    selected: { type: [String, Number, Boolean, Array], default: undefined },
    disabled: Boolean,
    showSearch: Boolean,
    onClick: { type: Function, default: undefined }
  },
  setup(componentProps, { slots, expose }) {
    const open = ref(false)

    expose({
      getOpen: () => open.value,
      toOpen: () => { open.value = true },
      toClose: () => { open.value = false },
      toggle: () => { open.value = !open.value },
      getSelectedNames: () => {
        const items = componentProps.list as Array<{ label: string, value: string }>
        const selectedValues = Array.isArray(componentProps.selected)
          ? componentProps.selected
          : componentProps.selected !== undefined && componentProps.selected !== ''
            ? [componentProps.selected]
            : []

        return items
          .filter(item => selectedValues.includes(item.value))
          .map(item => item.label)
      }
    })

    return () => {
      const items = componentProps.list as Array<{ label: string, value: string, icon?: string }>
      const selectedValues = Array.isArray(componentProps.selected)
        ? componentProps.selected
        : componentProps.selected !== undefined && componentProps.selected !== ''
          ? [componentProps.selected]
          : []
      const selectedList = ref(items.filter(item => selectedValues.includes(item.value)))
      const selectedNames = ref(selectedList.value.map(item => item.label))

      return h(
        'div',
        {
          'class': 'interactive-menu',
          'data-show-search': String(Boolean(componentProps.showSearch))
        },
        [
          slots.control?.({
            open,
            selectedList,
            selectedNames,
            binds: {
              onClick: () => {
                if (!componentProps.disabled) {
                  open.value = !open.value
                }
              }
            }
          }),
          h(
            'ul',
            { class: 'interactive-options' },
            items.map(option => h(
              'li',
              {
                'data-value': String(option.value),
                'data-icon': option.icon ?? '',
                'onClick': (event: MouseEvent) => {
                  if (!componentProps.disabled) {
                    componentProps.onClick?.(event, { value: option.value })
                  }
                }
              },
              option.label
            ))
          )
        ]
      )
    }
  }
})

const InteractiveSelectValue = defineComponent({
  name: 'InteractiveSelectValue',
  props: {
    value: { type: Array, default: () => [] },
    placeholder: String,
    iconShow: Boolean,
    multiple: Boolean
  },
  setup(componentProps, { attrs }) {
    return () => {
      const list = componentProps.value as Array<{ label: string, icon?: string }>
      return h(
        'div',
        {
          ...attrs,
          'class': 'interactive-select-value',
          'data-icon-show': String(Boolean(componentProps.iconShow))
        },
        list.length > 0 ? list.map(item => item.label).join(', ') : (componentProps.placeholder ?? '')
      )
    }
  }
})

/**
 * Mounts an interactive InputCountry harness for integration testing.
 *
 * Монтирует интерактивный стенд InputCountry для интеграционного тестирования.
 * @param properties initial props / начальные свойства
 * @returns harness helpers / помощники стенда
 */
function mountInteractiveInputCountry(properties: InputCountryProps = {}) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  mountedContainers.push(container)

  const props = reactive<InputCountryProps>({
    list: ['VN', 'US', 'JP'],
    language: 'en',
    ...properties
  })

  const events: Array<{ name: string, payload: unknown[] }> = []
  let exposedApi: InputCountryExpose | undefined

  const Component = defineComponent({
    setup() {
      const design = new InputCountryDesign<
        InputCountryComponents,
        InputCountryExpose,
        InputCountryClasses,
        InputCountryProps
      >(
        'd1.inputCountry',
        props,
        {
          emits: ((name: string, ...payload: unknown[]) => {
            events.push({ name, payload })
          }) as never,
          components: {
            field: InteractiveField,
            menu: InteractiveMenu,
            selectValue: InteractiveSelectValue
          }
        }
      )

      exposedApi = design.expose()
      return design.render()
    }
  })

  const app = createApp(Component)
  app.mount(container)

  return {
    container,
    props,
    events,
    getExposed: () => exposedApi as InputCountryExpose,
    unmount: () => app.unmount()
  }
}

afterEach(() => {
  while (mountedContainers.length > 0) {
    mountedContainers.pop()?.remove()
  }
})

describe('InputCountry (Integration)', () => {
  it('should render country list, select a country, show its flag icon in Field, and emit field events', async () => {
    const { container, events, getExposed, unmount } = mountInteractiveInputCountry({
      placeholder: 'Select country'
    })

    expect(container.querySelector('.interactive-select-value')?.textContent).toBe('Select country')
    expect(container.querySelector('.interactive-field')?.getAttribute('data-icon')).toBe('')
    expect(container.querySelector('.interactive-menu')?.getAttribute('data-show-search')).toBe('true')

    const vietnamItem = container.querySelector('[data-value="VN"]') as HTMLElement
    expect(vietnamItem.getAttribute('data-icon')).toBe('f-vn')

    vietnamItem.click()
    await nextTick()

    expect(getExposed().getValue()).toBe('VN')
    expect(container.querySelector('.interactive-field')?.getAttribute('data-icon')).toBe('f-vn')
    expect(container.querySelector('.interactive-select-value')?.textContent).toBe('Vietnam')
    expect(events.some(entry => entry.name === 'input')).toBe(true)
    expect(events.some(entry => entry.name === 'change')).toBe(true)
    expect(events.some(entry => entry.name === 'update:modelValue')).toBe(true)

    unmount()
  })

  it('should toggle flag icon display via iconShow in both single and multiple modes', async () => {
    const { container, props, getExposed, unmount } = mountInteractiveInputCountry({
      modelValue: 'US'
    })

    expect(container.querySelector('.interactive-field')?.getAttribute('data-icon')).toBe('f-us')
    expect(container.querySelector('.interactive-select-value')?.getAttribute('data-icon-show')).toBe('true')

    props.iconShow = false
    await nextTick()

    expect(container.querySelector('.interactive-field')?.getAttribute('data-icon')).toBe('')
    expect(container.querySelector('.interactive-select-value')?.getAttribute('data-icon-show')).toBe('false')

    props.multiple = true
    props.iconShow = true
    props.modelValue = ['VN', 'JP']
    await nextTick()

    expect(getExposed().getValue()).toEqual(['VN', 'JP'])
    expect(container.querySelector('.interactive-field')?.getAttribute('data-icon')).toBe('')
    expect(container.querySelector('.interactive-select-value')?.getAttribute('data-icon-show')).toBe('true')

    unmount()
  })

  it('should reactively update filtered list and representation language and respect disabled/readonly guards', async () => {
    const { container, props, getExposed, unmount } = mountInteractiveInputCountry({
      modelValue: 'VN'
    })

    props.list = ['VN', 'JP']
    props.language = 'vi'
    await nextTick()

    const items = Array.from(container.querySelectorAll('.interactive-options li'))
    expect(items).toHaveLength(2)
    expect(container.querySelector('.interactive-select-value')?.textContent).toBe('Việt Nam')

    props.disabled = true
    await nextTick()
    ;(container.querySelector('[data-value="JP"]') as HTMLElement).click()
    await nextTick()
    expect(getExposed().getValue()).toBe('VN')

    props.disabled = false
    props.readonly = true
    await nextTick()
    ;(container.querySelector('[data-value="JP"]') as HTMLElement).click()
    await nextTick()
    expect(getExposed().getValue()).toBe('VN')

    props.readonly = false
    await nextTick()
    ;(container.querySelector('[data-value="JP"]') as HTMLElement).click()
    await nextTick()
    expect(getExposed().getValue()).toBe('JP')
    expect(container.querySelector('.interactive-field')?.getAttribute('data-icon')).toBe('f-jp')

    unmount()
  })

  it('should clean up lifecycle watchers cleanly on unmount', async () => {
    const { props, events, unmount } = mountInteractiveInputCountry({ modelValue: 'VN' })
    const initialCount = events.length

    unmount()

    props.modelValue = 'US'
    await nextTick()

    expect(events.length).toBe(initialCount)
  })
})
