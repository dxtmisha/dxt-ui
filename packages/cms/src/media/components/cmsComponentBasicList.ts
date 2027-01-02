import type { ComponentStorageList } from '@dxtmisha/functional'
import { D1Actions } from '@dxtmisha/d1/D1Actions'
import { D1Alert } from '@dxtmisha/d1/D1Alert'
import { D1Block } from '@dxtmisha/d1/D1Block'
import { D1Button } from '@dxtmisha/d1/D1Button'
import { D1Cell } from '@dxtmisha/d1/D1Cell'
import { D1Footer } from '@dxtmisha/d1/D1Footer'
import { D1Form } from '@dxtmisha/d1/D1Form'
import { D1Header } from '@dxtmisha/d1/D1Header'
import { D1Image } from '@dxtmisha/d1/D1Image'
import { D1Input } from '@dxtmisha/d1/D1Input'
import { D1InputCode } from '@dxtmisha/d1/D1InputCode'
import { D1InputPhone } from '@dxtmisha/d1/D1InputPhone'
import { D1Link } from '@dxtmisha/d1/D1Link'
import { D1MotionAxis } from '@dxtmisha/d1/D1MotionAxis'
import { D1NavigationPanel } from '@dxtmisha/d1/D1NavigationPanel'
import { D1Page } from '@dxtmisha/d1/D1Page'
import { D1PageMain } from '@dxtmisha/d1/D1PageMain'
import { D1Plate } from '@dxtmisha/d1/D1Plate'
import { D1Section } from '@dxtmisha/d1/D1Section'
import { D1SegmentControl } from '@dxtmisha/d1/D1SegmentControl'
import { D1Sidebar } from '@dxtmisha/d1/D1Sidebar'
import { D1Surface } from '@dxtmisha/d1/D1Surface'
import { D1TextDescription } from '@dxtmisha/d1/D1TextDescription'

import { CmsAuthorizationForm } from '../../components/CmsAuthorizationForm'
import { CmsNavigation } from '../../components/CmsNavigation'
import { CmsPasswordResetForm } from '../../components/CmsPasswordResetForm'
import { CmsThemeSwitch } from '../../components/CmsThemeSwitch'

/**
 * Standard list of basic UI components for registration in `ComponentStorage`.
 *
 * Стандартный список базовых UI-компонентов для регистрации в `ComponentStorage`.
 */
export const cmsComponentBasicList: ComponentStorageList = [
  {
    name: 'actions',
    component: D1Actions
  },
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
    name: 'cell',
    component: D1Cell
  },
  {
    name: 'footer',
    component: D1Footer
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
    name: 'image',
    component: D1Image
  },
  {
    name: 'input',
    component: D1Input
  },
  {
    name: 'input-code',
    component: D1InputCode
  },
  {
    name: 'input-phone',
    component: D1InputPhone
  },
  {
    name: 'link',
    component: D1Link
  },
  {
    name: 'motion-axis',
    component: D1MotionAxis
  },
  {
    name: 'navigation',
    component: CmsNavigation
  },
  {
    name: 'navigation-panel',
    component: D1NavigationPanel
  },
  {
    name: 'page',
    component: D1Page
  },
  {
    name: 'page-main',
    component: D1PageMain
  },
  {
    name: 'plate',
    component: D1Plate
  },
  {
    name: 'password-reset-form',
    component: CmsPasswordResetForm
  },
  {
    name: 'section',
    component: D1Section
  },
  {
    name: 'segment-control',
    component: D1SegmentControl
  },
  {
    name: 'sidebar',
    component: D1Sidebar
  },
  {
    name: 'surface',
    component: D1Surface
  },
  {
    name: 'text-description',
    component: D1TextDescription
  },
  {
    name: 'theme-switch',
    component: CmsThemeSwitch
  }
]
