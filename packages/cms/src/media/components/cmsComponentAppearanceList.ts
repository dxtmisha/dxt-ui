import type { ComponentStorageList } from '@dxtmisha/functional'
import { D1Actions } from '@dxtmisha/d1/D1Actions'
import { D1Alert } from '@dxtmisha/d1/D1Alert'
import { D1Button } from '@dxtmisha/d1/D1Button'
import { D1Cell } from '@dxtmisha/d1/D1Cell'
import { D1Header } from '@dxtmisha/d1/D1Header'
import { D1Image } from '@dxtmisha/d1/D1Image'
import { D1SegmentControl } from '@dxtmisha/d1/D1SegmentControl'
import { D1Surface } from '@dxtmisha/d1/D1Surface'

/**
 * List of UI components with modified appearance `props` for registration in `ComponentStorage`.
 *
 * Список UI-компонентов с модифицированными `props` внешнего вида для регистрации в `ComponentStorage`.
 */
export const cmsComponentAppearanceList: ComponentStorageList = [
  {
    name: 'actions-block',
    component: D1Actions,
    props: {
      align: 'block',
      paddingByIndent: false
    }
  },
  {
    name: 'alert-error',
    component: D1Alert,
    props: {
      palette: 'red'
    }
  },
  {
    name: 'alert-info',
    component: D1Alert,
    props: {
      palette: 'blue'
    }
  },
  {
    name: 'alert-success',
    component: D1Alert,
    props: {
      palette: 'green'
    }
  },
  {
    name: 'alert-warning',
    component: D1Alert,
    props: {
      palette: 'amber'
    }
  },
  {
    name: 'button-outline',
    component: D1Button,
    props: {
      outline: true
    }
  },
  {
    name: 'button-text',
    component: D1Button,
    props: {
      text: true
    }
  },
  {
    name: 'cell-compact',
    component: D1Cell,
    props: {
      padding: 'none'
    }
  },
  {
    name: 'header-h2',
    component: D1Header,
    props: {
      tag: 'h2'
    }
  },
  {
    name: 'image-cover',
    component: D1Image,
    props: {
      size: 'cover'
    }
  },
  {
    name: 'segment-control-icon',
    component: D1SegmentControl,
    props: {
      itemAttrs: {
        adaptive: 'iconAlways'
      }
    }
  },
  {
    name: 'surface-card',
    component: D1Surface,
    props: {
      elevation: 'lg'
    }
  }
]
