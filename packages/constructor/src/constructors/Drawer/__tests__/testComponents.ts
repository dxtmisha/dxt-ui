import { computed, defineComponent, h, ref, watch } from 'vue'
import type { ConstrClasses, ConstrStyles } from '@dxtmisha/functional'

import type { WindowClassesList, WindowControlItem } from '../../Window'
import { DrawerDesign } from '../DrawerDesign'
import { defaultsDrawer, type DrawerProps } from '../props'
import type {
  DrawerClasses,
  DrawerComponents,
  DrawerExpose
} from '../types'

/** Mock Window CSS helper classes / Мок-список вспомогательных CSS-классов окна */
const MOCK_WINDOW_CLASSES: WindowClassesList = {
  block: 'd1-window--block',
  blockChildren: 'd1-window--blockChildren',
  blockOther: 'd1-window--blockOther',
  close: 'd1-window--close',
  static: 'd1-window--static',
  control: 'd1-window__control',
  controlId: 'd1-window--id-1',
  controlStatic: 'd1-window--controlStatic',
  controlOpenOnly: 'd1-window--controlOpenOnly',
  controlActive: 'd1-window--controlActive',
  persistent: 'd1-window--persistent'
}

/**
 * Mock Window component preserving slots, ARIA linkage, layout props, emits, and expose contract.
 *
 * Мок-компонент Window, сохраняющий слоты, ARIA-связи, свойства расположения, события и контракт expose.
 */
export const MockWindow = /* #__PURE__ */ defineComponent({
  name: 'MockWindow',
  inheritAttrs: false,
  props: {
    open: Boolean,
    dense: { type: Boolean, default: undefined },
    divider: { type: Boolean, default: undefined },
    alignment: String,
    origin: String,
    axis: String,
    adaptive: String,
    width: String,
    height: String,
    closeButton: { type: Boolean, default: undefined },
    ariaLabelledby: String,
    ariaDescribedby: String,
    disabled: { type: Boolean, default: undefined },
    autoClose: { type: Boolean, default: undefined },
    disableFocusReturn: { type: Boolean, default: undefined },
    persistent: Boolean,
    embedded: Boolean,
    inDom: Boolean,
    inert: Boolean,
    closeOnEsc: Boolean,
    preparation: Function,
    opening: Function,
    closing: Function
  },
  emits: ['window'],
  setup(properties, { attrs, slots, emit, expose }) {
    const openState = ref(Boolean(properties.open))

    watch(
      () => properties.open,
      (value) => {
        openState.value = Boolean(value)
      }
    )

    const setOpen = async (value: boolean): Promise<void> => {
      openState.value = value
      emit('window', {
        id: 'drawer-window-1',
        open: value
      })
    }

    const createControlData = (): WindowControlItem => ({
      class: MOCK_WINDOW_CLASSES.control,
      open: openState,
      classesWindow: MOCK_WINDOW_CLASSES,
      onClick: async () => setOpen(!openState.value),
      onKeydown: async () => {},
      onContextmenu: async () => {},
      binds: {
        'class': MOCK_WINDOW_CLASSES.control,
        'aria-expanded': openState.value ? 'true' : 'false',
        'aria-haspopup': 'dialog',
        'aria-controls': 'drawer-window-1',
        'onClick': async () => setOpen(!openState.value),
        'onKeydown': async () => {},
        'onContextmenu': async () => {}
      }
    })

    expose({
      getId: () => 'drawer-window-1',
      getOpen: () => openState.value,
      getControl: () => createControlData(),
      setOpen,
      toOpen: () => setOpen(true),
      toClose: () => setOpen(false),
      toggle: () => setOpen(!openState.value)
    })

    return () => {
      const controlData = createControlData()

      return h(
        'div',
        {
          ...attrs,
          'data-window-mock': 'true',
          'data-open': String(openState.value),
          'data-dense': properties.dense !== undefined ? String(properties.dense) : undefined,
          'data-divider': properties.divider !== undefined ? String(properties.divider) : undefined,
          'data-alignment': properties.alignment,
          'data-origin': properties.origin,
          'data-axis': properties.axis,
          'data-close-button': properties.closeButton !== undefined ? String(properties.closeButton) : undefined,
          'data-disabled': properties.disabled !== undefined ? String(properties.disabled) : undefined,
          'data-auto-close': properties.autoClose !== undefined ? String(properties.autoClose) : undefined,
          'data-disable-focus-return': properties.disableFocusReturn !== undefined
            ? String(properties.disableFocusReturn)
            : undefined,
          'aria-labelledby': properties.ariaLabelledby,
          'aria-describedby': properties.ariaDescribedby
        },
        [
          h('div', { class: 'window-control-slot' }, slots.control?.(controlData)),
          h('div', { class: 'd1-window__body__group' }, [
            slots.title ? h('div', { class: 'window-title-slot' }, slots.title(controlData)) : null,
            h('div', { 'class': 'window-default-slot', 'data-window-body': '1' }, slots.default?.(controlData)),
            slots.footer ? h('div', { class: 'window-footer-slot' }, slots.footer(controlData)) : null
          ])
        ]
      )
    }
  }
})

/**
 * Mock Bars component preserving heading IDs, action state, and click/navigation events.
 *
 * Мок-компонент Bars, сохраняющий идентификаторы заголовков, состояние action и события клика/навигации.
 */
export const MockBars = /* #__PURE__ */ defineComponent({
  name: 'MockBars',
  inheritAttrs: false,
  props: {
    label: [String, Number],
    description: String,
    labelId: String,
    descriptionId: String,
    backHide: Boolean,
    action: Boolean,
    bars: Array
  },
  emits: ['click', 'clickTo'],
  setup(properties, { attrs, emit }) {
    return () => h(
      'div',
      {
        ...attrs,
        'data-bars-mock': 'true',
        'data-back-hide': String(Boolean(properties.backHide)),
        'data-action': properties.action ? 'true' : undefined
      },
      [
        properties.label !== undefined
          ? h('h2', { id: properties.labelId }, String(properties.label))
          : null,
        properties.description !== undefined
          ? h('p', { id: properties.descriptionId }, properties.description)
          : null,
        h('button', {
          type: 'button',
          class: 'bars-back-button',
          onClick: (event: MouseEvent) => emit('click', event, { type: 'back', value: 'back' })
        }, 'Back'),
        ...((properties.bars as Array<{ label?: string | number, value?: unknown, to?: string }> | undefined) ?? []).map((item, index) =>
          h('button', {
            key: `bar-item-${index}`,
            type: 'button',
            class: 'bars-item-button',
            onClick: (event: MouseEvent) => {
              emit('click', event, { type: 'click', value: item.value })
              if (item.to) {
                emit('clickTo', { type: 'to', value: item.value, detail: { to: item.to } })
              }
            }
          }, String(item.label ?? '')))
      ]
    )
  }
})

/**
 * Mock Actions component preserving alignment, primary/secondary button lists, and events.
 *
 * Мок-компонент Actions, сохраняющий выравнивание, списки основных/вторичных кнопок и события.
 */
export const MockActions = /* #__PURE__ */ defineComponent({
  name: 'MockActions',
  inheritAttrs: false,
  props: {
    align: String,
    list: Array,
    listSecondary: Array
  },
  emits: ['click', 'clickTo'],
  setup(properties, { attrs, emit }) {
    return () => h(
      'div',
      {
        ...attrs,
        'data-actions-mock': 'true',
        'data-align': properties.align
      },
      [
        ...((properties.list as Array<{ label?: string | number, value?: unknown, to?: string }> | undefined) ?? []).map((item, index) =>
          h('button', {
            key: `primary-${index}`,
            type: 'button',
            class: 'actions-primary-button',
            onClick: (event: MouseEvent) => {
              emit('click', event, { type: 'click', value: item.value })
              if (item.to) {
                emit('clickTo', { type: 'to', value: item.value, detail: { to: item.to } })
              }
            }
          }, String(item.label ?? ''))),
        ...((properties.listSecondary as Array<{ label?: string | number, value?: unknown, to?: string }> | undefined) ?? []).map((item, index) =>
          h('button', {
            key: `secondary-${index}`,
            type: 'button',
            class: 'actions-secondary-button',
            onClick: (event: MouseEvent) => {
              emit('click', event, { type: 'click', value: item.value })
              if (item.to) {
                emit('clickTo', { type: 'to', value: item.value, detail: { to: item.to } })
              }
            }
          }, String(item.label ?? '')))
      ]
    )
  }
})

/** Supported Drawer position token values / Поддерживаемые значения позиции Drawer */
const DRAWER_POSITIONS = /* #__PURE__ */ new Set(['right', 'left', 'top', 'bottom'])

/** All declared prop names for TestDrawer / Все объявленные свойства для TestDrawer */
const drawerPropertyNames = [
  'open',
  'modelOpen',
  'position',
  'divider',
  'disabled',
  'autoClose',
  'disableFocusReturn',
  'windowAttrs',
  'barsLabel',
  'barsDescription',
  'barsBackHide',
  'barsList',
  'barsHide',
  'barsAttrs',
  'actionsList',
  'actionsSecondary',
  'actionsHide',
  'actionsAttrs'
] as const

/**
 * Test wrapper around DrawerDesign mirroring D1Drawer with defaults, token classes, emits, and expose.
 *
 * Тестовая обёртка над DrawerDesign, повторяющая D1Drawer со значениями по умолчанию, токен-классами, событиями и expose.
 */
export const TestDrawer = /* #__PURE__ */ defineComponent({
  name: 'TestDrawer',
  inheritAttrs: false,
  props: [...drawerPropertyNames],
  emits: [
    'window',
    'bars',
    'barsLite',
    'barsBack',
    'barsTo',
    'actions',
    'actionsLite',
    'actionsTo',
    'update:open',
    'update:modelOpen'
  ],
  setup(properties, { emit, expose }) {
    const mergedProperties = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsDrawer as Record<string, unknown>)[key]
    }) as Readonly<DrawerProps>

    const classesToken = computed<ConstrClasses>(() => ({
      main: {
        'd1-drawer': true,
        [`d1-drawer--position--${mergedProperties.position}`]: typeof mergedProperties.position === 'string'
          && DRAWER_POSITIONS.has(mergedProperties.position),
        'd1-drawer--divider': Boolean(mergedProperties.divider)
      }
    }))

    const stylesToken = computed<ConstrStyles>(() => ({}))

    const design = new DrawerDesign<
      DrawerComponents,
      DrawerExpose,
      DrawerClasses,
      DrawerProps
    >(
      'd1.drawer',
      mergedProperties,
      {
        classes: classesToken,
        styles: stylesToken,
        components: {
          window: MockWindow,
          bars: MockBars,
          actions: MockActions
        },
        emits: (event: string, ...parameters: unknown[]) => {
          const dispatch = emit as (name: string, ...payload: unknown[]) => void
          dispatch(event, ...parameters)
        }
      }
    )

    expose(design.expose())

    return design.render()
  }
})
