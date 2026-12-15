/** @vitest-environment node */
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { ServerStorage } from '@dxtmisha/functional'

import { InputCodeDesign } from '../InputCodeDesign'
import type { InputCodeProps } from '../props'
import type { InputCodeClasses, InputCodeComponents, InputCodeExpose } from '../types'
import { InputCodeItemDesign } from '../../InputCodeItem/InputCodeItemDesign'
import type { InputCodeItemProps } from '../../InputCodeItem/props'
import type {
  InputCodeItemClasses,
  InputCodeItemComponents,
  InputCodeItemExpose
} from '../../InputCodeItem/types'

const SsrInputCodeItem = defineComponent({
  props: {
    disabled: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    hide: { type: Boolean, default: false },
    isSkeleton: { type: Boolean, default: false },
    index: { type: [Number, String], default: 0 },
    value: { type: [String, Number], default: '' },
    tabindex: { type: [Number, String], default: undefined }
  },
  setup(props, { expose }) {
    const design = new InputCodeItemDesign<
      InputCodeItemComponents,
      InputCodeItemExpose,
      InputCodeItemClasses,
      InputCodeItemProps
    >(
      'd1.inputCodeItem',
      props as Readonly<InputCodeItemProps>,
      {
        classes: computed(() => ({
          main: { 'd1-inputCodeItem': true }
        }))
      }
    )

    expose(design.expose())
    return design.render()
  }
})

const SsrFieldLabel = defineComponent({
  props: {
    label: { type: [String, Number], default: undefined },
    labelId: { type: String, default: undefined },
    loading: { type: Boolean, default: false }
  },
  setup(props, { slots }) {
    return () => h('label', { 'class': 'd1-fieldLabel', 'data-loading': String(Boolean(props.loading)) }, [
      h('span', { id: props.labelId, class: 'd1-fieldLabel__label' }, slots.label ? slots.label() : props.label)
    ])
  }
})

const SsrFieldMessage = defineComponent({
  props: {
    helperMessage: { type: String, default: undefined },
    validationMessage: { type: String, default: undefined },
    helperId: { type: String, default: undefined },
    validationId: { type: String, default: undefined }
  },
  setup(props) {
    return () => h(
      'div',
      {
        class: 'd1-fieldMessage',
        id: props.validationId || props.helperId
      },
      props.validationMessage || props.helperMessage
    )
  }
})

/**
 * Renders InputCodeDesign in a server-side Node environment without browser globals.
 *
 * Рендерит InputCodeDesign в серверном окружении Node без браузерных глобальных объектов.
 * @param properties component properties / свойства компонента
 * @param slots optional slots / опциональные слоты
 * @returns server-rendered HTML string / отрендеренная на сервере HTML-строка
 */
async function renderInputCodeSsr(
  properties: InputCodeProps = {},
  slots?: Record<string, () => unknown>
): Promise<string> {
  const SsrComponent = defineComponent({
    setup(_, { expose }) {
      const design = new InputCodeDesign<
        InputCodeComponents,
        InputCodeExpose,
        InputCodeClasses,
        InputCodeProps
      >(
        'd1.inputCode',
        properties as Readonly<InputCodeProps>,
        {
          classes: computed(() => ({
            main: { 'd1-inputCode': true },
            context: 'd1-inputCode__context'
          })),
          components: {
            inputCodeItem: SsrInputCodeItem as never,
            fieldLabel: SsrFieldLabel as never,
            fieldMessage: SsrFieldMessage as never
          }
        }
      )

      expose(design.expose())
      return design.render()
    }
  })

  return renderToString(createSSRApp({ render: () => h(SsrComponent, null, slots as never) }))
}

beforeEach(() => {
  ServerStorage.reset()
  const request: Record<string, unknown> = {}
  ServerStorage.init(() => request)
})

afterEach(() => {
  ServerStorage.reset()
})

describe('InputCode (SSR)', () => {
  it('should render valid SSR HTML with group role, matching aria-labelledby, aria-describedby, length, and states without browser globals', async () => {
    const html = await renderInputCodeSsr({
      length: 6,
      name: 'ssr-otp',
      value: '123456',
      label: 'OTP Code',
      labelId: 'ssr-otp-label',
      validationMessage: 'Invalid OTP',
      disabled: true,
      forceShowMessage: true,
      isSkeleton: true
    })

    expect(typeof window).toBe('undefined')
    expect(typeof document).toBe('undefined')
    expect(html).toContain('d1-inputCode')
    expect(html).toContain('role="group"')
    expect(html).toContain('aria-labelledby="ssr-otp-label"')
    expect(html).toContain('id="ssr-otp-label"')
    expect(html).toContain('aria-describedby="')
    expect(html).toContain('OTP Code')
    expect(html).toContain('Invalid OTP')
    expect(html).toContain('d1-skeleton__background')
    expect(html).toContain('aria-disabled="true"')
    expect(html).toContain('type="hidden"')
    expect(html).toContain('name="ssr-otp"')
    expect(html).toContain('value="123456"')
    expect(html).not.toContain('name="ssr-otp__0"')
    expect(html.match(/class="d1-inputCodeItem/g)?.length).toBe(6)
  })

  it('should render #label slot and isolate ServerStorage across separate SSR requests', async () => {
    const firstRequest: Record<string, unknown> = {}
    ServerStorage.init(() => firstRequest)
    const firstHtml = await renderInputCodeSsr(
      { length: 4 },
      { label: () => h('strong', 'Request One Label') }
    )

    const secondRequest: Record<string, unknown> = {}
    ServerStorage.init(() => secondRequest)
    const secondHtml = await renderInputCodeSsr({
      length: 4,
      label: 'Request Two Label'
    })

    expect(firstHtml).toContain('Request One Label')
    expect(firstHtml).toContain('aria-labelledby="')
    expect(secondHtml).toContain('Request Two Label')
    expect(secondHtml).not.toContain('Request One Label')
  })
})
