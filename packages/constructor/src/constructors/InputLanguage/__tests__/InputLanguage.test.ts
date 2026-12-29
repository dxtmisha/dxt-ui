// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'

import { InputLanguageDesign } from '../InputLanguageDesign'
import type { InputLanguageProps } from '../props'
import type { InputLanguageClasses, InputLanguageComponents, InputLanguageExpose } from '../types'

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
        id: 'interactive-language-input',
        className: 'interactive-input',
        classHidden: 'interactive-hidden',
        classForFocus: 'interactive-focus',
        binds: { id: 'interactive-language-input' }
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

      return h('div', { class: 'interactive-menu' }, [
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
      ])
    }
  }
})

const InteractiveSelectValue = defineComponent({
  name: 'InteractiveSelectValue',
  props: {
    value: { type: Array, default: () => [] },
    placeholder: String,
    iconShow: Boolean
  },
  setup(componentProps, { attrs }) {
    return () => {
      const list = componentProps.value as Array<{ label: string }>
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
 * Mounts an interactive InputLanguage harness for integration testing.
 *
 * Монтирует интерактивный стенд InputLanguage для интеграционного тестирования.
 * @param properties initial props / начальные свойства
 * @returns harness helpers / помощники стенда
 */
function mountInteractiveInputLanguage(properties: InputLanguageProps = {}) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  mountedContainers.push(container)

  const props = reactive<InputLanguageProps>({
    list: ['en', 'vi', 'ru'],
    language: 'en',
    ...properties
  })

  const events: Array<{ name: string, payload: unknown[] }> = []
  let exposedApi: InputLanguageExpose | undefined

  const Component = defineComponent({
    setup() {
      const design = new InputLanguageDesign<
        InputLanguageComponents,
        InputLanguageExpose,
        InputLanguageClasses,
        InputLanguageProps
      >(
        'd1.inputLanguage',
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
    getExposed: () => exposedApi as InputLanguageExpose,
    unmount: () => app.unmount()
  }
}

afterEach(() => {
  while (mountedContainers.length > 0) {
    mountedContainers.pop()?.remove()
  }
})

describe('InputLanguage (Integration)', () => {
  it('should render language options, select a language, update flag icon, and emit field events', async () => {
    const { container, events, getExposed, unmount } = mountInteractiveInputLanguage({
      placeholder: 'Select language'
    })

    expect(container.querySelector('.interactive-select-value')?.textContent).toBe('Select language')

    const vietnameseItem = container.querySelector('[data-value="vi"]') as HTMLElement
    vietnameseItem.click()
    await nextTick()

    expect(getExposed().getValue()).toBe('vi')
    expect(container.querySelector('.interactive-field')?.getAttribute('data-icon')).toBe('f-vn')
    expect(container.querySelector('.interactive-select-value')?.textContent).toBe('Vietnamese')
    expect(events.some(entry => entry.name === 'input')).toBe(true)
    expect(events.some(entry => entry.name === 'change')).toBe(true)
    expect(events.some(entry => entry.name === 'update:modelValue')).toBe(true)

    unmount()
  })

  it('should support multiple selection, list filtering, and representation language switching', async () => {
    const { container, props, getExposed, unmount } = mountInteractiveInputLanguage({
      multiple: true
    })

    ;(container.querySelector('[data-value="en"]') as HTMLElement).click()
    await nextTick()
    ;(container.querySelector('[data-value="ru"]') as HTMLElement).click()
    await nextTick()

    expect(getExposed().getValue()).toEqual(['en', 'ru'])
    expect(container.querySelector('.interactive-field')?.getAttribute('data-icon')).toBe('')
    expect(container.querySelector('.interactive-select-value')?.getAttribute('data-icon-show')).toBe('true')

    props.list = ['vi']
    props.language = 'vi'
    await nextTick()

    const items = Array.from(container.querySelectorAll('.interactive-options li'))
    expect(items).toHaveLength(1)
    expect(items[0]?.getAttribute('data-value')).toBe('vi')

    unmount()
  })

  it('should clean up lifecycle watchers cleanly on unmount', async () => {
    const { props, events, unmount } = mountInteractiveInputLanguage({ modelValue: 'en' })
    const initialCount = events.length

    unmount()

    props.modelValue = 'vi'
    await nextTick()

    expect(events.length).toBe(initialCount)
  })
})
