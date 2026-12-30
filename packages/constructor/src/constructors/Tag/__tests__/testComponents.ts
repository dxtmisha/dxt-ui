import { computed, defineComponent, h } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { TagDesign } from '../TagDesign'
import { defaultsTag } from '../props'

/** Supported size token values matching D1Tag / Поддерживаемые размеры D1Tag */
const tagSizeValues = ['sm', 'md', 'lg'] as const

/** Supported palette token values matching D1Tag / Поддерживаемые палитры D1Tag */
const tagPaletteValues = [
  'white',
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'black'
] as const

/** Default props combining constructor defaultsTag and D1 visual defaults / Дефолты конструктора Tag и D1Tag */
const testTagDefaults: Record<string, unknown> = {
  ...defaultsTag,
  tonal: true,
  size: 'md'
}

/**
 * Resolves icon name string from string or object icon payload.
 *
 * Извлекает строковое имя иконки из строки или объекта конфигурации.
 * @param icon icon prop value / значение свойства иконки
 * @returns normalized icon name / нормализованное имя иконки
 */
const resolveIconName = (icon: unknown): string => {
  if (typeof icon === 'string') {
    return icon
  }

  if (icon && typeof icon === 'object' && 'icon' in icon) {
    return String((icon as { icon?: unknown }).icon ?? '')
  }

  return ''
}

/** Mock Icon preserving IconInclude and IconLiteInclude bindings / Мок Icon, сохраняющий привязки IconInclude и IconLiteInclude */
export const MockIcon = defineComponent({
  name: 'MockIcon',
  props: {
    icon: [String, Object],
    active: Boolean,
    turn: Boolean,
    hide: Boolean,
    asPalette: Boolean,
    dir: Boolean,
    animationType: String
  },
  setup(props) {
    return () => h('i', {
      'class': 'mock-icon',
      'data-icon': resolveIconName(props.icon),
      'data-active': props.active ? 'true' : undefined,
      'data-turn': props.turn ? 'true' : undefined,
      'data-hide': props.hide ? 'true' : undefined,
      'data-palette': props.asPalette ? 'true' : undefined,
      'data-dir': props.dir ? 'true' : undefined,
      'data-animation-type': props.animationType
    })
  }
})

/** Declared prop names for TestTag / Список свойств TestTag */
const tagPropNames = [
  'ariaLabel',
  'closable',
  'disabled',
  'dot',
  'hide',
  'icon',
  'iconAttrs',
  'iconClose',
  'iconDir',
  'iconHide',
  'iconPalette',
  'iconTurn',
  'isSkeleton',
  'label',
  'labelId',
  'outline',
  'palette',
  'primary',
  'readonly',
  'roundedFull',
  'selected',
  'size',
  'tag',
  'textClose',
  'tonal'
] as const

/** Test wrapper around TagDesign mirroring D1Tag / Тестовая обёртка над TagDesign, повторяющая D1Tag */
export const TestTag = defineComponent({
  name: 'TestTag',
  inheritAttrs: false,
  props: [...tagPropNames],
  emits: ['close'],
  setup(properties, { emit, expose }) {
    const merged = new Proxy(properties as Record<string, unknown>, {
      get: (target, key: string) => target[key] !== undefined
        ? target[key]
        : testTagDefaults[key]
    })

    const classes = computed<ConstrClasses>(() => ({
      main: {
        'd1-tag': true,
        'd1-tag--disabled': Boolean(merged.disabled),
        'd1-tag--dot': Boolean(merged.dot),
        'd1-tag--closable': Boolean(merged.closable),
        'd1-tag--hide': Boolean(merged.hide),
        'd1-tag--tonal': Boolean(merged.tonal) && !merged.primary && !merged.outline,
        'd1-tag--primary': Boolean(merged.primary),
        'd1-tag--outline': Boolean(merged.outline),
        [`d1-tag--size--${String(merged.size)}`]: typeof merged.size === 'string'
          && (tagSizeValues as readonly string[]).includes(merged.size),
        'd1-tag--roundedFull': Boolean(merged.roundedFull),
        [`d1-palette d1-palette--${String(merged.palette)}`]: typeof merged.palette === 'string'
          && (tagPaletteValues as readonly string[]).includes(merged.palette)
      }
    }))

    const design = new TagDesign('d1.tag', merged, {
      components: {
        icon: MockIcon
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
