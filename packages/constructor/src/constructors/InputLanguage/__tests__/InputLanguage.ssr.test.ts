// @vitest-environment node
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { InputLanguageDesign } from '../InputLanguageDesign'
import type { InputLanguageProps } from '../props'
import type { InputLanguageClasses, InputLanguageComponents, InputLanguageExpose } from '../types'

const SsrField = defineComponent({
  name: 'SsrField',
  inheritAttrs: false,
  props: {
    label: [String, Number],
    icon: [String, Object],
    spaceValue: String
  },
  setup(componentProps, { attrs, slots }) {
    return () => h(
      'div',
      {
        'class': ['ssr-field', attrs.class],
        'data-label': String(componentProps.label ?? ''),
        'data-icon': typeof componentProps.icon === 'string' ? componentProps.icon : '',
        'data-space': componentProps.spaceValue ?? ''
      },
      slots.default?.({
        id: 'ssr-language-1',
        className: 'd1-field__body__input',
        classHidden: 'd1-field__body__hidden',
        classForFocus: 'd1-field__body__focus',
        binds: { id: 'ssr-language-1' }
      })
    )
  }
})

const SsrMenu = defineComponent({
  name: 'SsrMenu',
  inheritAttrs: false,
  props: {
    selected: [String, Number, Boolean, Array],
    list: [Array, Object]
  },
  setup(componentProps, { slots }) {
    const items = (componentProps.list as Array<{ label: string, value: string, icon?: string }> | undefined) ?? []
    const matched = items.find(item => item.value === componentProps.selected)
    const selectedList = ref(matched ? [matched] : [])

    return () => h(
      'div',
      { 'class': 'ssr-menu', 'data-selected': String(componentProps.selected ?? '') },
      slots.control?.({
        open: ref(false),
        selectedList,
        selectedNames: ref(selectedList.value.map(item => item.label)),
        binds: { 'aria-haspopup': 'listbox' }
      })
    )
  }
})

const SsrSelectValue = defineComponent({
  name: 'SsrSelectValue',
  inheritAttrs: false,
  props: {
    value: Array,
    iconShow: Boolean
  },
  setup(componentProps, { attrs }) {
    return () => h(
      'div',
      {
        ...attrs,
        'class': 'ssr-select-value',
        'data-icon-show': String(Boolean(componentProps.iconShow))
      },
      ((componentProps.value as Array<{ label: string }> | undefined) ?? []).map(item => item.label).join(', ')
    )
  }
})

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

/**
 * Renders InputLanguageDesign in a server-side Node environment.
 *
 * Рендерит InputLanguageDesign в серверном окружении Node.
 * @param properties component properties / свойства компонента
 * @returns rendered HTML string / отрендеренная HTML-строка
 */
async function renderInputLanguageSsr(properties: InputLanguageProps = {}): Promise<string> {
  const props = reactive<InputLanguageProps>({ ...properties })

  const Component = defineComponent({
    setup() {
      const classesToken = computed<ConstrClasses>(() => ({
        main: { 'd1-inputLanguage': true }
      }))

      const design = new InputLanguageDesign<
        InputLanguageComponents,
        InputLanguageExpose,
        InputLanguageClasses,
        InputLanguageProps
      >(
        'd1.inputLanguage',
        props,
        {
          classes: classesToken,
          components: {
            field: SsrField,
            menu: SsrMenu,
            selectValue: SsrSelectValue
          }
        }
      )

      return design.render()
    }
  })

  return renderToString(createSSRApp(Component))
}

describe('InputLanguage (SSR)', () => {
  it('should render language input with flag icon and label safely in Node without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderInputLanguageSsr({
      label: 'Language',
      name: 'language',
      value: 'vi',
      list: ['en', 'vi', 'ru'],
      language: 'en'
    })

    expect(html).toContain('class="ssr-field d1-inputLanguage d1-inputLanguage__field"')
    expect(html).toContain('data-label="Language"')
    expect(html).toContain('data-icon="f-vn"')
    expect(html).toContain('data-space="Vietnamese"')
    expect(html).toContain('data-icon-show="true"')
    expect(html).toContain('role="combobox"')
    expect(html).toContain('value="vi"')
    expect(html).toContain('Vietnamese')
  })

  it('should isolate ServerStorage across independent SSR requests', async () => {
    ServerStorage.reset()
    const requestFirst: Record<string, unknown> = {}
    ServerStorage.init(() => requestFirst)
    const htmlFirst = await renderInputLanguageSsr({ value: 'vi', list: ['en', 'vi'], language: 'en' })

    ServerStorage.reset()
    const requestSecond: Record<string, unknown> = {}
    ServerStorage.init(() => requestSecond)
    const htmlSecond = await renderInputLanguageSsr({ value: 'en', list: ['en', 'vi'], language: 'en' })

    expect(htmlFirst).toContain('data-icon="f-vn"')
    expect(htmlFirst).not.toContain('value="en"')
    expect(htmlSecond).toContain('value="en"')
    expect(htmlSecond).not.toContain('data-icon="f-vn"')
  })
})
