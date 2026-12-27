// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp, defineComponent, h } from 'vue'

import { ActionsDesign } from '../../Actions/ActionsDesign'
import { DatePickerDesign } from '../DatePickerDesign'

/** Button that exposes its modification marker / Кнопка, показывающая метку модификации */
const Button = defineComponent({
  inheritAttrs: false,
  props: {
    label: { type: String, default: undefined },
    mark: { type: String, default: undefined }
  },
  setup: props => () => h('button', { 'data-mark': props.mark }, props.label)
})

const Actions = defineComponent({
  props: {
    list: { type: Array, default: undefined },
    buttonAttrs: { type: Object, default: undefined }
  },
  setup: (props) => {
    const design = new ActionsDesign('d.actions', props as never, {
      components: { button: Button },
      compMod: {
        cancel: { mark: 'cancel' },
        confirm: { mark: 'confirm' }
      }
    })

    return design.render()
  }
})

describe('DatePicker action buttons', () => {
  let destroy: (() => void) | undefined

  afterEach(() => destroy?.())

  const mount = () => {
    const DatePicker = defineComponent({
      setup: () => {
        const design = new DatePickerDesign('d.datePicker', { locale: 'en-US' } as never, {
          components: { actions: Actions, button: Button }
        })

        return design.render()
      }
    })

    const root = document.createElement('div')
    document.body.appendChild(root)

    const app = createApp(DatePicker)
    app.mount(root)

    destroy = () => {
      app.unmount()
      root.remove()
    }

    return (label: string) => Array.from(root.querySelectorAll('button'))
      .find(button => button.textContent === label)!.dataset.mark
  }

  it('should render cancel and confirm inside Actions under their own names', () => {
    const mark = mount()

    expect(mark('Cancel')).toBe('cancel')
    expect(mark('OK')).toBe('confirm')
  })
})
