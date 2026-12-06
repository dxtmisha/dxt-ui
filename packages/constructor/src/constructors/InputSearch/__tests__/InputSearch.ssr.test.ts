/** @vitest-environment node */
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, reactive } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { type ConstrClasses, ServerStorage } from '@dxtmisha/functional'

import { InputSearchDesign } from '../InputSearchDesign'
import { defaultsInputSearch, type InputSearchProps } from '../props'
import type { InputSearchClasses, InputSearchComponents, InputSearchExpose } from '../types'

const SsrField = defineComponent({
  name: 'SsrField',
  inheritAttrs: false,
  props: {
    value: { type: String, default: undefined },
    validationMessage: { type: String, default: undefined },
    placeholder: { type: String, default: undefined }
  },
  setup(componentProps, { attrs, slots }) {
    return () => h(
      'div',
      {
        'class': ['d1-field', attrs.class],
        'data-validation': componentProps.validationMessage ?? ''
      },
      slots.default
        ? slots.default({
            id: 'ssr-search-1',
            className: 'd1-field__input',
            classHidden: 'd1-field__hidden',
            classForFocus: 'd1-field__focus',
            binds: {
              'id': 'ssr-search-1',
              'class': 'd1-field__input',
              'data-input': 'ssr-search-1'
            }
          })
        : undefined
    )
  }
})

/**
 * Renders InputSearchDesign in a Node SSR environment without browser globals.
 *
 * Рендерит InputSearchDesign в серверном окружении Node без браузерных глобальных объектов.
 * @param properties component properties / свойства компонента
 * @returns server-rendered HTML string / отрендеренная на сервере HTML-строка
 */
async function renderInputSearchSsr(
  properties: InputSearchProps = {}
): Promise<string> {
  const props = reactive<InputSearchProps>({
    ...(defaultsInputSearch as InputSearchProps),
    ...properties
  })

  const SsrComponent = defineComponent({
    setup(_props, { expose }) {
      const classesToken = computed<ConstrClasses>(() => ({
        main: { 'd1-inputSearch': true }
      }))

      const design = new InputSearchDesign<
        InputSearchComponents,
        InputSearchExpose,
        InputSearchClasses,
        InputSearchProps
      >(
        'd1.inputSearch',
        props,
        {
          classes: classesToken,
          components: {
            field: SsrField as never
          }
        }
      )

      expose(design.expose())
      return design.render()
    }
  })

  return renderToString(createSSRApp({ render: () => h(SsrComponent) }))
}

describe('InputSearch (SSR)', () => {
  beforeEach(() => {
    ServerStorage.reset()
    const request: Record<string, unknown> = {}
    ServerStorage.init(() => request)
  })

  afterEach(() => {
    ServerStorage.reset()
  })

  it('renders valid SSR HTML with search attributes and initial value without DOM globals', async () => {
    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')

    const html = await renderInputSearchSsr({
      value: 'typescript',
      textSearch: 'Search docs'
    })

    expect(html).toContain('class="d1-field d1-inputSearch d1-inputSearch__field"')
    expect(html).toContain('type="search"')
    expect(html).toContain('value="typescript"')
    expect(html).toContain('inputmode="search"')
    expect(html).toContain('enterkeyhint="search"')
    expect(html).toContain('placeholder="Search docs"')
  })

  it('renders explicit placeholder, text type, Unicode values, and validationMessage deterministically', async () => {
    const html = await renderInputSearchSsr({
      type: 'text',
      placeholder: 'Find anything',
      value: 'Học tiếng Việt & Кириллица',
      validationMessage: 'Query required'
    })

    expect(html).toContain('type="text"')
    expect(html).toContain('placeholder="Find anything"')
    expect(html).toContain('value="Học tiếng Việt &amp; Кириллица"')
    expect(html).toContain('data-validation="Query required"')
  })

  it('isolates ServerStorage across separate SSR requests', async () => {
    ServerStorage.reset()
    const requestA: Record<string, unknown> = {}
    ServerStorage.init(() => requestA)
    const htmlA = await renderInputSearchSsr({
      value: 'request-alpha',
      textSearch: 'Search A'
    })

    ServerStorage.reset()
    const requestB: Record<string, unknown> = {}
    ServerStorage.init(() => requestB)
    const htmlB = await renderInputSearchSsr({
      value: 'request-beta',
      textSearch: 'Search B'
    })

    expect(htmlA).toContain('value="request-alpha"')
    expect(htmlA).toContain('placeholder="Search A"')
    expect(htmlA).not.toContain('request-beta')

    expect(htmlB).toContain('value="request-beta"')
    expect(htmlB).toContain('placeholder="Search B"')
    expect(htmlB).not.toContain('request-alpha')
  })
})
