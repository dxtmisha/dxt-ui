import {
  ComponentStorage,
  type ComponentStorageList
} from '@dxtmisha/functional'

/**
 * List of UI components with modified appearance `props` for registration in `ComponentStorage`.
 * Resolves base components lazily via `ComponentStorage` so base overrides propagate automatically.
 *
 * Список UI-компонентов с модифицированными `props` внешнего вида для регистрации в `ComponentStorage`.
 * Лениво получает базовые компоненты через `ComponentStorage`, благодаря чему переопределения базовых компонентов применяются автоматически.
 */
export const cmsComponentAppearanceList: ComponentStorageList = [
  {
    name: 'actions-block',
    component: () => ComponentStorage.getComponent('actions'),
    props: {
      align: 'block',
      paddingByIndent: false
    }
  },
  {
    name: 'alert-error',
    component: () => ComponentStorage.getComponent('alert'),
    props: {
      palette: 'red'
    }
  },
  {
    name: 'alert-info',
    component: () => ComponentStorage.getComponent('alert'),
    props: {
      palette: 'blue'
    }
  },
  {
    name: 'alert-success',
    component: () => ComponentStorage.getComponent('alert'),
    props: {
      palette: 'green'
    }
  },
  {
    name: 'alert-warning',
    component: () => ComponentStorage.getComponent('alert'),
    props: {
      palette: 'amber'
    }
  },
  {
    name: 'button-outline',
    component: () => ComponentStorage.getComponent('button'),
    props: {
      outline: true
    }
  },
  {
    name: 'button-text',
    component: () => ComponentStorage.getComponent('button'),
    props: {
      text: true
    }
  },
  {
    name: 'cell-compact',
    component: () => ComponentStorage.getComponent('cell'),
    props: {
      padding: 'none'
    }
  },
  {
    name: 'header-h2',
    component: () => ComponentStorage.getComponent('header'),
    props: {
      tag: 'h2'
    }
  },
  {
    name: 'image-cover',
    component: () => ComponentStorage.getComponent('image'),
    props: {
      size: 'cover'
    }
  },
  {
    name: 'plate-inverse',
    component: () => ComponentStorage.getComponent('plate'),
    props: {
      inverse: true
    }
  },
  {
    name: 'segment-control-icon',
    component: () => ComponentStorage.getComponent('segment-control'),
    props: {
      itemAttrs: {
        adaptive: 'iconAlways'
      }
    }
  },
  {
    name: 'sidebar-navigation',
    component: () => ComponentStorage.getComponent('sidebar'),
    props: {
      adaptive: 'staticMd'
    }
  },
  {
    name: 'surface-card',
    component: () => ComponentStorage.getComponent('surface'),
    props: {
      elevation: 'lg'
    }
  },
  {
    name: 'text-description-sm',
    component: () => ComponentStorage.getComponent('text-description'),
    props: {
      size: 'sm'
    }
  }
]
