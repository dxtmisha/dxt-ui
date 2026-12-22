import type { ComponentStorageList } from '@dxtmisha/functional'
import { D1Alert } from '@dxtmisha/d1/D1Alert'
import { D1Block } from '@dxtmisha/d1/D1Block'
import { D1Button } from '@dxtmisha/d1/D1Button'
import { D1Form } from '@dxtmisha/d1/D1Form'
import { D1Header } from '@dxtmisha/d1/D1Header'
import { D1Input } from '@dxtmisha/d1/D1Input'
import { D1Section } from '@dxtmisha/d1/D1Section'

import { CmsAuthorizationForm } from '../../components/CmsAuthorizationForm'

/**
 * Standard list of basic UI components for registration in `ComponentStorage`.
 *
 * Стандартный список базовых UI-компонентов для регистрации в `ComponentStorage`.
 */
export const cmsComponentBasicList: ComponentStorageList = [
  {
    name: 'alert',
    component: D1Alert
  },
  {
    name: 'authorization-form',
    component: CmsAuthorizationForm
  },
  {
    name: 'block',
    component: D1Block
  },
  {
    name: 'button',
    component: D1Button
  },
  {
    name: 'form',
    component: D1Form
  },
  {
    name: 'header',
    component: D1Header
  },
  {
    name: 'input',
    component: D1Input
  },
  {
    name: 'section',
    component: D1Section
  }
]
