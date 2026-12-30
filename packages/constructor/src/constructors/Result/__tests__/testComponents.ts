import { computed, defineComponent, h, type PropType } from 'vue'
import type { ConstrBind, ConstrClasses } from '@dxtmisha/functional'

import { ResultDesign } from '../ResultDesign'
import { defaultsResult } from '../props'
import type { ButtonPropsBasic } from '../../Button'
import type { ImageEventData } from '../../Image'

/**
 * Mock Actions component preserving align, primary/secondary lists, button attrs, skeleton flags, and click/clickTo emits.
 *
 * Мок-компонент Actions, сохраняющий align, основной/вторичный списки, атрибуты кнопок, флаги скелетона и события click/clickTo.
 */
export const MockActions = defineComponent({
  name: 'MockActions',
  props: {
    align: String,
    list: Array as PropType<ConstrBind<ButtonPropsBasic>[]>,
    listSecondary: Array as PropType<ConstrBind<ButtonPropsBasic>[]>,
    buttonAttrs: Object as PropType<ConstrBind<ButtonPropsBasic>>,
    buttonSecondaryAttrs: Object as PropType<ConstrBind<ButtonPropsBasic>>,
    paddingByIndent: Boolean
  },
  emits: ['click', 'clickTo'],
  setup(props, { emit }) {
    const renderButton = (
      item: ConstrBind<ButtonPropsBasic>,
      sharedAttrs: ConstrBind<ButtonPropsBasic> | undefined,
      group: 'primary' | 'secondary',
      index: number
    ) => {
      const merged = {
        ...sharedAttrs,
        ...item
      }

      return h(
        'button',
        {
          'key': `${group}-${index}`,
          'type': 'button',
          'class': group === 'primary' ? 'd1-actions__list' : 'd1-actions__secondary',
          'data-group': group,
          'data-skeleton': merged.isSkeleton ? 'true' : undefined,
          'data-primary': merged.primary ? 'true' : undefined,
          'data-outline': merged.outline ? 'true' : undefined,
          'onClick': (event: MouseEvent) => {
            const payload = {
              type: 'click',
              value: merged.value ?? merged.label,
              detail: merged.detail
            }

            emit('click', event, payload)

            if (merged.to) {
              emit('clickTo', payload)
            }
          }
        },
        merged.label !== undefined ? String(merged.label) : ''
      )
    }

    return () => h(
      'div',
      {
        'class': [
          'd1-actions',
          props.align ? `d1-actions--align--${props.align}` : undefined
        ],
        'data-align': props.align,
        'data-padding-by-indent': props.paddingByIndent === false ? 'false' : undefined
      },
      [
        ...(props.listSecondary ?? []).map((item, index) => renderButton(item, props.buttonSecondaryAttrs, 'secondary', index)),
        ...(props.list ?? []).map((item, index) => renderButton(item, props.buttonAttrs, 'primary', index))
      ]
    )
  }
})

/**
 * Mock Icon component preserving icon value, hide, active, turn, dir, asPalette, dynamic, and ariaLabel props.
 *
 * Мок-компонент Icon, сохраняющий значение иконки, hide, active, turn, dir, asPalette, dynamic и ariaLabel.
 */
export const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: [String, Object],
    active: Boolean,
    hide: Boolean,
    turn: Boolean,
    dir: Boolean,
    asPalette: Boolean,
    dynamic: Boolean,
    animationType: String,
    ariaLabel: String
  },
  setup(props) {
    return () => h(
      'span',
      {
        'class': [
          'd1-icon',
          props.hide ? 'd1-icon--hide' : undefined,
          props.dynamic ? 'd1-icon--dynamic' : undefined
        ],
        'role': props.dynamic ? 'button' : undefined,
        'tabindex': props.dynamic ? '0' : undefined,
        'aria-label': props.ariaLabel,
        'data-icon': typeof props.icon === 'string' ? props.icon : 'custom-object',
        'data-active': props.active ? 'true' : undefined,
        'data-hide': props.hide ? 'true' : undefined,
        'data-turn': props.turn ? 'true' : undefined,
        'data-dir': props.dir ? 'true' : undefined,
        'data-as-palette': props.asPalette ? 'true' : undefined,
        'data-dynamic': props.dynamic ? 'true' : undefined
      },
      typeof props.icon === 'string' ? props.icon : ''
    )
  }
})

/**
 * Mock Image component preserving value, alt, and load event emission.
 *
 * Мок-компонент Image, сохраняющий value, alt и генерацию события load.
 */
export const MockImage = defineComponent({
  name: 'MockImage',
  props: {
    value: [String, Object],
    alt: String
  },
  emits: ['load'],
  setup(props, { emit }) {
    return () => h(
      'span',
      {
        'class': 'd1-image',
        'data-value': typeof props.value === 'string' ? props.value : 'object-image',
        'data-alt': props.alt,
        'onLoad': () => {
          const payload: ImageEventData = {
            type: 'image',
            image: {
              src: typeof props.value === 'string' ? props.value : '',
              width: 128,
              height: 128
            }
          } as ImageEventData

          emit('load', payload)
        }
      }
    )
  }
})

/** All declared prop names for TestResult / Все объявленные имена пропсов для TestResult */
const resultPropNames = [
  'status',
  'compact',
  'bordered',
  'size',
  'palette',
  'label',
  'labelId',
  'subtitle',
  'description',
  'descriptionId',
  'icon',
  'iconAttrs',
  'iconDir',
  'iconEmpty',
  'iconError',
  'iconHide',
  'iconInfo',
  'iconPalette',
  'iconSuccess',
  'iconTurn',
  'iconWarning',
  'selected',
  'image',
  'imageAttrs',
  'actionsList',
  'actionsSecondary',
  'actionsHide',
  'actionsAttrs',
  'isSkeleton'
] as const

/**
 * Test wrapper around ResultDesign mirroring D1Result props, classes, slots, emits, and expose contract.
 *
 * Тестовая обёртка над ResultDesign, повторяющая контракт пропсов, классов, слотов, событий и expose компонента D1Result.
 */
export const TestResult = defineComponent({
  name: 'TestResult',
  inheritAttrs: false,
  props: [...resultPropNames],
  emits: [
    'actions',
    'actionsLite',
    'actionsTo',
    'load'
  ],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsResult as Record<string, unknown>)[key]
    })

    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-result': true,
        [`d1-result--status--${String(merged.status)}`]: typeof merged.status === 'string',
        'd1-result--compact': Boolean(merged.compact),
        'd1-result--bordered': Boolean(merged.bordered),
        [`d1-result--size--${String(merged.size)}`]: typeof merged.size === 'string',
        [`d1-palette d1-palette--${String(merged.palette)}`]: typeof merged.palette === 'string'
      }
    }))

    const design = new ResultDesign('d1.result', merged, {
      components: {
        actions: MockActions,
        icon: MockIcon,
        image: MockImage
      },
      compMod: {
        actions: {
          paddingByIndent: false
        }
      },
      classes,
      emits: (event: string, ...args: unknown[]) => {
        const dispatch = emit as (name: string, ...payload: unknown[]) => void
        dispatch(event, ...args)
      }
    })

    expose(design.expose())

    return design.render()
  }
})

/**
 * Test wrapper around ResultDesign without child components registered to verify empty-nodes guards.
 *
 * Тестовая обёртка над ResultDesign без зарегистрированных дочерних компонентов для проверки защиты от пустых узлов.
 */
export const TestResultWithoutComponents = defineComponent({
  name: 'TestResultWithoutComponents',
  inheritAttrs: false,
  props: [...resultPropNames],
  emits: [
    'actions',
    'actionsLite',
    'actionsTo',
    'load'
  ],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : (defaultsResult as Record<string, unknown>)[key]
    })

    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-result': true
      }
    }))

    const design = new ResultDesign('d1.result', merged, {
      classes,
      emits: (event: string, ...args: unknown[]) => {
        const dispatch = emit as (name: string, ...payload: unknown[]) => void
        dispatch(event, ...args)
      }
    })

    expose(design.expose())

    return design.render()
  }
})
