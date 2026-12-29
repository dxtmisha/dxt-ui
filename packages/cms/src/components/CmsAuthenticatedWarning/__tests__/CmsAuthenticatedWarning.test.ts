// @vitest-environment jsdom
import { createApp, defineComponent, h } from 'vue'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'
import { Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'

import translateEn from '../../../media/translate/translate-en'

import CmsAuthenticatedWarning from '../CmsAuthenticatedWarning.vue'

const cleanups: Array<() => void> = []

function registerAlertWarningStub(): void {
  ComponentStorage.addList([
    {
      name: 'alert-warning',
      component: defineComponent({
        props: ['label'],
        setup(alertProps) {
          return () => h('div', { class: 'test-alert-warning' }, alertProps.label)
        }
      })
    }
  ])
}

function mountWarning(props?: { label?: string }): HTMLDivElement {
  const host = document.createElement('div')
  document.body.appendChild(host)

  const app = createApp({
    render() {
      return h(CmsAuthenticatedWarning, props)
    }
  })

  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return host
}

describe('CmsAuthenticatedWarning', () => {
  beforeEach(() => {
    Translate.addSyncByLocation({
      [TRANSLATE_GLOBAL_PREFIX]: translateEn
    })
    registerAlertWarningStub()
  })

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  it('renders the default localized warning via alert-warning outlet with status role', () => {
    const host = mountWarning()
    const alert = host.querySelector('.test-alert-warning')

    expect(alert).not.toBeNull()
    expect(alert?.classList.contains('cms-authenticated-warning')).toBe(true)
    expect(alert?.getAttribute('role')).toBe('status')
    expect(alert?.getAttribute('aria-live')).toBe('polite')
    expect(alert?.textContent).toBe(translateEn['cms-auth-already_authenticated'])
  })

  it('renders a custom label when provided and falls back to default on empty string', () => {
    const customHost = mountWarning({ label: 'Custom warning' })
    expect(customHost.querySelector('.test-alert-warning')?.textContent).toBe('Custom warning')

    const emptyHost = mountWarning({ label: '' })
    expect(emptyHost.querySelector('.test-alert-warning')?.textContent).toBe(
      translateEn['cms-auth-already_authenticated']
    )
  })
})
