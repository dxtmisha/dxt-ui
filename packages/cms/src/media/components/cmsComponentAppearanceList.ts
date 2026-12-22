import type { ComponentStorageList } from '@dxtmisha/functional'
import { D1Alert } from '@dxtmisha/d1/D1Alert'
import { D1Header } from '@dxtmisha/d1/D1Header'

/**
 * List of UI components with modified appearance `props` for registration in `ComponentStorage`.
 *
 * Список UI-компонентов с модифицированными `props` внешнего вида для регистрации в `ComponentStorage`.
 */
export const cmsComponentAppearanceList: ComponentStorageList = [
  {
    name: 'alert-error',
    component: D1Alert,
    props: {
      palette: 'red'
    }
  },
  {
    name: 'header-h2',
    component: D1Header,
    props: {
      tag: 'h2'
    }
  }
]
