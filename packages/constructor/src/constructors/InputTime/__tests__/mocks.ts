import { defineComponent, h, ref } from 'vue'

/** Minimal Field passing the control slot / Минимальный Field, передающий слот контрола */
export const MockField = defineComponent({
  props: {
    validationMessage: { type: String, default: '' }
  },
  setup(props, { slots }) {
    return () => h('div', { class: 'mock-field' }, [
      slots.default?.({
        id: 'time-input-id',
        className: 'mock-input',
        classHidden: 'mock-hidden',
        classForFocus: 'mock-focus',
        binds: { id: 'time-input-id', class: 'mock-input' }
      }),
      h('span', { class: 'mock-message' }, props.validationMessage)
    ])
  }
})

/**
 * Creates a Window stub which records closing.
 *
 * Создаёт заглушку Window, запоминающую закрытие.
 * @param toClose close handler / обработчик закрытия
 * @returns component / компонент
 */
export const createMockWindow = (toClose: () => void = () => {}) => defineComponent({
  setup(_props, { slots, expose }) {
    expose({
      getId: () => 'win-1',
      getOpen: () => false,
      getControl: () => undefined,
      setOpen: () => {},
      toOpen: () => {},
      toClose,
      toggle: () => {}
    })

    return () => h('div', { class: 'mock-window' }, [
      slots.control?.({
        class: 'mock-control',
        open: ref(false),
        binds: { class: 'mock-control', onClick: async () => {}, onKeydown: async () => {}, onContextmenu: async () => {} },
        onClick: async () => {},
        onKeydown: async () => {},
        onContextmenu: async () => {},
        classesWindow: {
          block: '',
          blockChildren: '',
          blockOther: '',
          close: '',
          static: '',
          control: '',
          controlId: '',
          controlStatic: '',
          controlOpenOnly: '',
          controlActive: '',
          persistent: ''
        }
      }),
      slots.default?.()
    ])
  }
})
